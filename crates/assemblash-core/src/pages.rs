//! Several pages in one project.
//!
//! A project with one page is unchanged: `document.json`, `history/`,
//! `assets/`. Additional pages are added beside it:
//!
//! ```text
//! my-project/
//!   document.json                 the root page; its page id is its document id
//!   history/                      the root page's history only
//!   assets/                       shared by every page
//!   pages.json                    the page index: the order of the pages
//!   pages/
//!     journal.jsonl               the project journal: page changes and undo
//!     <pageId>/document.json      an additional page, a normal document
//!     <pageId>/history/           that page's history
//! ```
//!
//! # Compatibility with older builds
//!
//! An older build opens the root page only. It writes `document.json`,
//! `history/` and new asset files, and nothing else, so the other pages stay
//! as they were. Its copy and export functions copy the root page only. The
//! root page therefore carries a marker (the `pageIndex` key, which older
//! builds keep as an unknown key) that names the pages. When a project has
//! the marker but no page index, [`ProjectPages::open`] reports the missing
//! pages instead of opening a silently shortened project.
//!
//! # Commit order and recovery
//!
//! A page change writes new page files first, then appends to the project
//! journal, then replaces `pages.json`, then updates the marker. The journal
//! append is the commit point:
//!
//! * interrupted before it, the new page folder is an orphan: reported, kept,
//!   never deleted;
//! * interrupted after it, [`ProjectPages::open`] rewrites `pages.json` and
//!   the marker from the journal.
//!
//! Removing a page removes it from the index only. Its folder stays, so undo
//! can restore it. No function in this module deletes a page folder.
//!
//! # One undo across pages
//!
//! The project journal records page changes and points to the transactions
//! of page edits. Undo takes the newest entry. A page edit is undone only
//! while that page's own history is still at the recorded transaction. If
//! another process (for example an older build) edited the page since, undo
//! stops there with [`PagesError::PageHistoryChanged`] instead of undoing
//! someone else's work.

use std::borrow::BorrowMut;
use std::collections::{BTreeMap, HashSet};
use std::io::Write as _;
use std::path::{Path, PathBuf};

use serde::{Deserialize, Serialize};

use crate::document::{Document, Extras};
use crate::history::{Actor, EntryKind, History, HistoryError, JournalEntry};
use crate::ids::{DocumentId, IdSource, LayerId, TransactionId};
use crate::journal_file::{AppendError, Fate, JournalFile};
use crate::ops::{OpOutcome, Operation};
use crate::session::{Session, SessionError};
use crate::storage::{self, StorageError, DOCUMENT_FILE};

/// The page index, at the root of a project.
pub const PAGE_INDEX_FILE: &str = "pages.json";

/// The folder holding additional pages and the project journal.
pub const PAGES_DIR: &str = "pages";

/// The project journal, inside [`PAGES_DIR`].
pub const PAGE_JOURNAL_FILE: &str = "journal.jsonl";

/// The key of the page marker in the root page's `document.json`.
pub const PAGE_MARKER_KEY: &str = "pageIndex";

/// The page index version this build reads and writes.
pub const PAGE_INDEX_VERSION: u32 = 1;

/// The contents of `pages.json`.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PageIndex {
    /// Version of this file's format.
    pub page_index_version: u32,
    /// The page in `document.json`, which older builds open.
    pub root: DocumentId,
    /// The project journal position this index shows.
    pub position: u64,
    /// The pages, in order.
    pub pages: Vec<DocumentId>,
    /// Keys this build does not know about, preserved.
    #[serde(flatten)]
    pub extra: Extras,
}

/// The marker in the root page, under [`PAGE_MARKER_KEY`].
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PageMarker {
    /// Version of the page index this marker belongs to.
    pub page_index_version: u32,
    /// The pages, in order, when the marker was written.
    pub pages: Vec<DocumentId>,
}

/// One line of the project journal.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PageJournalEntry {
    /// Id of this entry.
    pub transaction: TransactionId,
    /// Position of the project after this entry.
    pub position: u64,
    /// The pages, in order, after this entry.
    pub pages: Vec<DocumentId>,
    /// Who made the change.
    pub actor: Actor,
    /// When, in milliseconds since the Unix epoch.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub recorded_at: Option<u64>,
    /// What the entry records.
    #[serde(flatten)]
    pub kind: PageEntryKind,
    /// The page history this entry left behind, when it changed a page.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub page_state: Option<PageState>,
}

/// Where one page's own history stood after a project journal entry.
///
/// [`ProjectPages`] compares it with the page's history to see whether the
/// page was changed outside the project journal since.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PageState {
    /// The page.
    pub page: DocumentId,
    /// Its history position.
    pub position: u64,
    /// The number of entries in its history journal.
    pub journal_len: u64,
}

/// What a project journal entry records.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "camelCase")]
pub enum PageEntryKind {
    /// The state the journal starts from.
    Base,
    /// The page list changed: add, insert, duplicate, remove or move.
    Structure {
        /// What changed, for people: `insertPage`, `removePage`, ...
        label: String,
    },
    /// An operation changed one page.
    #[serde(rename_all = "camelCase")]
    PageEdit {
        /// The page.
        page: DocumentId,
        /// The transaction in that page's history.
        page_transaction: TransactionId,
        /// That page's history position after the transaction.
        page_position: u64,
    },
    /// An entry was undone.
    Undone {
        /// The entry.
        target: TransactionId,
    },
    /// An entry was redone.
    Redone {
        /// The entry.
        target: TransactionId,
    },
}

impl PageJournalEntry {
    fn is_applied(&self) -> bool {
        matches!(
            self.kind,
            PageEntryKind::Base | PageEntryKind::Structure { .. } | PageEntryKind::PageEdit { .. }
        )
    }
}

/// One step that undo takes back or redo brings back.
#[derive(Debug, Clone, PartialEq)]
pub struct HistoryStep {
    /// The transaction that the answer of the change gave: the transaction
    /// of the page for an edit, the one of the project journal for a change
    /// of the page list. It stays the same after an undo and a redo, and when
    /// a project gets its second page. No other step gets it.
    pub transaction: TransactionId,
    /// The page that the edit changed. `None` for a change of the page list.
    pub page: Option<DocumentId>,
    /// The operation name, `batch`, or the label of a change of the page
    /// list, such as `removePage`. `None` when the history of the page
    /// cannot be read.
    pub operation: Option<String>,
    /// The label of a batch.
    pub label: Option<String>,
    /// Who made the change.
    pub actor: Actor,
}

impl HistoryStep {
    /// A step from the history of one page.
    fn of_page(page: &DocumentId, entry: &JournalEntry) -> Self {
        let (operation, label) = named(entry);
        Self {
            transaction: entry.transaction.clone(),
            page: Some(page.clone()),
            operation,
            label,
            actor: entry.actor.clone(),
        }
    }
}

/// The operation name of a journal entry, and the label of a batch.
fn named(entry: &JournalEntry) -> (Option<String>, Option<String>) {
    match &entry.kind {
        EntryKind::Applied { operation, .. } => (Some(operation.name().to_owned()), None),
        EntryKind::BatchApplied { label, .. } => (Some("batch".to_owned()), Some(label.clone())),
        _ => (None, None),
    }
}

/// What [`ProjectPages::open`] found and repaired.
#[derive(Debug, Clone, Default, PartialEq)]
pub struct OpenReport {
    /// Pages the index or the marker names, whose files are not there.
    pub missing: Vec<DocumentId>,
    /// True when the marker names pages but the project has no page index:
    /// a copy made by a build without page support.
    pub incomplete_copy: bool,
    /// Page folders that no journal entry names. Kept, never deleted.
    pub orphans: Vec<PathBuf>,
    /// True when `pages.json` was rewritten from the journal.
    pub index_repaired: bool,
    /// True when a half-written last journal line was removed.
    pub torn_journal_line: bool,
    /// Pages with one step that reached the page but not the project
    /// journal (an interrupted write, or one step by an older build). The
    /// step was added to the project journal, so undo reaches it.
    pub adopted: Vec<DocumentId>,
}

/// Something that went wrong with the pages of a project.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum PagesError {
    /// Opening, saving or changing a page document failed.
    #[error(transparent)]
    Session(#[from] SessionError),
    /// A file could not be read or written.
    #[error(transparent)]
    Storage(#[from] StorageError),
    /// `pages.json` is not readable.
    #[error("{} is not a readable page index: {source}", crate::storage::shown(.path))]
    CorruptIndex {
        /// File involved.
        path: PathBuf,
        /// Why.
        source: serde_json::Error,
    },
    /// `pages.json` was written by a newer build.
    #[error("page index version {found} is newer than this build reads ({PAGE_INDEX_VERSION})")]
    NewerIndex {
        /// The version in the file.
        found: u32,
    },
    /// A project journal line that is not the last one is unreadable.
    #[error("{} line {line} is corrupt: {source}", crate::storage::shown(.path))]
    CorruptJournal {
        /// File involved.
        path: PathBuf,
        /// 1-based line number.
        line: usize,
        /// Why.
        source: serde_json::Error,
    },
    /// The index names a different root page than `document.json` holds.
    #[error("pages.json names root page {index}, but document.json holds {document}")]
    RootMismatch {
        /// Root page in the index.
        index: DocumentId,
        /// Id in `document.json`.
        document: DocumentId,
    },
    /// The page is not in the project.
    #[error("page {0} is not in this project")]
    UnknownPage(DocumentId),
    /// The page id cannot name a folder.
    #[error("{0} is not a valid page id")]
    InvalidPageId(String),
    /// The folder of a page holds the document of another page. A person or a
    /// program copied or renamed files by hand: each page is made in a folder
    /// with its own id, and no change gives a page another id.
    #[error("the folder of page {page} holds the document of page {found}")]
    WrongDocument {
        /// The page asked for, which is the name of the folder.
        page: DocumentId,
        /// The id in the document there.
        found: DocumentId,
    },
    /// The page id is already in the project.
    #[error("page {0} is already in this project")]
    DuplicatePage(DocumentId),
    /// A project must keep one page.
    #[error("a project must keep at least one page")]
    LastPage,
    /// The position is outside the page list.
    #[error("position {at} is outside the page list (0 to {len})")]
    PositionOutOfRange {
        /// Position asked for.
        at: usize,
        /// Number of pages.
        len: usize,
    },
    /// There is nothing to undo.
    #[error("nothing to undo")]
    NothingToUndo,
    /// There is nothing to redo.
    #[error("nothing to redo")]
    NothingToRedo,
    /// Undo or redo would take another step than the caller expected.
    #[error("the next step is not the expected step {expected:?}; nothing was changed")]
    StepChanged {
        /// The transaction that the caller expected.
        expected: String,
        /// The step that is next now. `None` when there is none.
        actual: Option<Box<HistoryStep>>,
    },
    /// A page was edited outside this project journal since the entry.
    #[error(
        "page {page} was changed outside this project's history; \
         undo and redo stop here to keep that change"
    )]
    PageHistoryChanged {
        /// The page.
        page: DocumentId,
    },
    /// An operation names a layer that is on another page than the one asked for.
    #[error("layer {layer} is on page {on}, not on page {page}")]
    LayerOnOtherPage {
        /// The layer.
        layer: LayerId,
        /// The page asked for.
        page: DocumentId,
        /// The page the layer is on.
        on: DocumentId,
    },
    /// An operation without a page names layers on more than one page.
    #[error("the operation names layers on several pages; give a pageId")]
    LayersOnSeveralPages {
        /// The pages, in the order found.
        pages: Vec<DocumentId>,
    },
    /// The operation names no layer, and the root page is not in the page
    /// list, so there is no default page.
    #[error("give a pageId: the first page of this project was removed")]
    PageIdRequired,
    /// The page list is not the one the caller read.
    #[error("the page list changed since it was read")]
    PageListChanged {
        /// The list the caller expected.
        expected: Vec<DocumentId>,
        /// The list now.
        actual: Vec<DocumentId>,
    },
    /// A page that holds a protected, locked or read-only layer cannot be removed, as
    /// the layer itself cannot be deleted.
    #[error("page {page} holds the protected, locked or read-only layer {layer}")]
    PageHasProtectedLayer {
        /// The page.
        page: DocumentId,
        /// The first such layer found.
        layer: LayerId,
    },
    /// The folder of an additional page was opened as a project.
    #[error(
        "{page} is a page of the project {}; open that project and name the page",
        project.display()
    )]
    PageFolder {
        /// The project the page belongs to.
        project: PathBuf,
        /// The page.
        page: DocumentId,
    },
    /// An image page needs a size, and the asset has none.
    #[error("asset {0} has no pixel size; an SVG cannot become a page in this release")]
    AssetWithoutSize(crate::ids::AssetId),
    /// No current page lists the asset.
    #[error("no page of this project lists asset {0}")]
    UnknownAsset(crate::ids::AssetId),
    /// A test stopped the write at a named point, as a crash would.
    #[error("interrupted at {0}")]
    Interrupted(&'static str),
}

impl From<HistoryError> for PagesError {
    fn from(error: HistoryError) -> Self {
        Self::Session(SessionError::History(error))
    }
}

impl From<PagesError> for StorageError {
    /// Keeps a storage error as it is, so a caller that only knows
    /// [`StorageError`] still sees, for example, a missing asset file.
    fn from(error: PagesError) -> Self {
        match error {
            PagesError::Storage(inner) | PagesError::Session(SessionError::Storage(inner)) => inner,
            other => StorageError::Pages(Box::new(other)),
        }
    }
}

impl PagesError {
    fn io(operation: &'static str, path: impl Into<PathBuf>, source: std::io::Error) -> Self {
        Self::Storage(StorageError::Io {
            operation,
            path: path.into(),
            source,
        })
    }
}

/// A named point in a page write, where a test can stop it.
///
/// [`crate::crash_point`] aborts the process there in a fault-injection
/// build. Unit tests stop with [`PagesError::Interrupted`] instead and leave
/// the files exactly as a crash would: no step after it runs, and nothing is
/// rolled back.
fn step(name: &'static str) -> Result<(), PagesError> {
    crate::crash_point(name);
    #[cfg(test)]
    if test_hooks::should_stop(name) {
        return Err(PagesError::Interrupted(name));
    }
    Ok(())
}

#[cfg(test)]
pub(crate) mod test_hooks {
    use std::cell::RefCell;

    thread_local! {
        static STOP_AT: RefCell<Option<&'static str>> = const { RefCell::new(None) };
    }

    pub(crate) fn stop_at(name: Option<&'static str>) {
        STOP_AT.with(|cell| *cell.borrow_mut() = name);
    }

    pub(super) fn should_stop(name: &str) -> bool {
        STOP_AT.with(|cell| cell.borrow().is_some_and(|at| at == name))
    }
}

/// Whether a page id can name a folder: `doc_` and letters and digits.
pub fn is_valid_page_id(id: &DocumentId) -> bool {
    id.as_str()
        .strip_prefix("doc_")
        .is_some_and(|body| !body.is_empty() && body.chars().all(|c| c.is_ascii_alphanumeric()))
}

/// The folder of an additional page.
pub fn page_dir(project_dir: &Path, page: &DocumentId) -> PathBuf {
    project_dir.join(PAGES_DIR).join(page.as_str())
}

/// The page list of a project, read without the project lock: the page
/// index, or the root page alone. `root` is the document in
/// `document.json`. For read-only commands; a writer uses [`ProjectPages`].
pub fn read_page_list(project_dir: &Path, root: &Document) -> Result<Vec<DocumentId>, PagesError> {
    read_page_ids(project_dir, &root.id)
}

/// [`read_page_list`] with the id of the root page only.
pub fn read_page_ids(project_dir: &Path, root: &DocumentId) -> Result<Vec<DocumentId>, PagesError> {
    Ok(match committed_index(project_dir, root)? {
        Some(index) => index.pages,
        None => vec![root.clone()],
    })
}

/// One page of the list [`read_page_list`] reads, without the lock.
pub fn read_page_document(
    project_dir: &Path,
    root: &Document,
    page: &DocumentId,
) -> Result<Document, PagesError> {
    if !is_valid_page_id(page) {
        return Err(PagesError::InvalidPageId(page.as_str().to_owned()));
    }
    if page == &root.id {
        return Ok(root.clone());
    }
    if !read_page_list(project_dir, root)?.contains(page) {
        return Err(PagesError::UnknownPage(page.clone()));
    }
    load_page(project_dir, page).map(|(document, _)| document)
}

/// [`read_page_document`] for a page of a list that the caller has just
/// read. It does not read the list again.
///
/// Nothing is written, also not a repair. So an export can use it, with or
/// without the project lock.
pub fn read_listed_page(
    project_dir: &Path,
    root: &Document,
    page: &DocumentId,
) -> Result<Document, PagesError> {
    if page == &root.id {
        return Ok(root.clone());
    }
    read_listed_page_at_revision(project_dir, page).map(|(document, _)| document)
}

/// [`read_listed_page`] for a page that is not the root page, with the
/// revision of the same read. [`Session::revision`] has the one of the root
/// page.
pub fn read_listed_page_at_revision(
    project_dir: &Path,
    page: &DocumentId,
) -> Result<(Document, String), PagesError> {
    if !is_valid_page_id(page) {
        return Err(PagesError::InvalidPageId(page.as_str().to_owned()));
    }
    load_page(project_dir, page)
}

/// Reads `pages.json`, if the project has one.
pub fn read_index(project_dir: &Path) -> Result<Option<PageIndex>, PagesError> {
    let path = project_dir.join(PAGE_INDEX_FILE);
    let text = match std::fs::read_to_string(&path) {
        Ok(text) => text,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(None),
        Err(error) => return Err(PagesError::io("reading", path, error)),
    };
    let index: PageIndex =
        serde_json::from_str(&text).map_err(|source| PagesError::CorruptIndex {
            path: path.clone(),
            source,
        })?;
    if index.page_index_version > PAGE_INDEX_VERSION {
        return Err(PagesError::NewerIndex {
            found: index.page_index_version,
        });
    }
    for page in &index.pages {
        if !is_valid_page_id(page) {
            return Err(PagesError::InvalidPageId(page.as_str().to_owned()));
        }
    }
    Ok(Some(index))
}

fn write_index(project_dir: &Path, index: &PageIndex) -> Result<(), PagesError> {
    let path = project_dir.join(PAGE_INDEX_FILE);
    let mut text = serde_json::to_string_pretty(index).unwrap_or_default();
    text.push('\n');
    let temporary = project_dir.join(format!("{PAGE_INDEX_FILE}.tmp"));
    std::fs::write(&temporary, text).map_err(|e| PagesError::io("writing", &temporary, e))?;
    step("page-index-tmp-written")?;
    std::fs::rename(&temporary, &path).map_err(|e| PagesError::io("replacing", &path, e))?;
    Ok(())
}

/// How the last line of the project journal ends.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum JournalEnd {
    /// With a line end: the next append starts on a line of its own.
    Clean,
    /// The last entry is complete, but its line end is missing.
    Unterminated,
    /// The last line was half written. It is dropped.
    Torn,
}

/// Every page id in an entry names a folder, so each one is checked before
/// it is used as a path, as for `pages.json`.
fn check_entry_ids(entry: &PageJournalEntry) -> Result<(), PagesError> {
    let edited = match &entry.kind {
        PageEntryKind::PageEdit { page, .. } => Some(page),
        _ => None,
    };
    let state = entry.page_state.as_ref().map(|state| &state.page);
    for page in entry.pages.iter().chain(edited).chain(state) {
        if !is_valid_page_id(page) {
            return Err(PagesError::InvalidPageId(page.as_str().to_owned()));
        }
    }
    Ok(())
}

/// Reads the project journal, and says how its last line ends.
fn read_journal(path: &Path) -> Result<(Vec<PageJournalEntry>, JournalEnd), PagesError> {
    use std::io::ErrorKind;
    let mut bytes = match std::fs::read(path) {
        Ok(bytes) => bytes,
        // `NotADirectory`: a file of the person is named `pages`.
        Err(error) if matches!(error.kind(), ErrorKind::NotFound | ErrorKind::NotADirectory) => {
            return Ok((Vec::new(), JournalEnd::Clean))
        }
        Err(error) => return Err(PagesError::io("reading", path, error)),
    };
    // A write can stop inside a character. Only the last line can be torn.
    let mut cut = false;
    if std::str::from_utf8(&bytes).is_err() && !bytes.ends_with(b"\n") {
        let end = bytes
            .iter()
            .rposition(|b| *b == b'\n')
            .map_or(0, |at| at + 1);
        bytes.truncate(end);
        cut = true;
    }
    let text = String::from_utf8(bytes).map_err(|error| {
        PagesError::io(
            "reading",
            path,
            std::io::Error::new(ErrorKind::InvalidData, error),
        )
    })?;
    let ends_cleanly = text.ends_with('\n');
    let lines: Vec<&str> = text.lines().collect();
    let mut entries = Vec::with_capacity(lines.len());
    let mut end = if ends_cleanly || lines.is_empty() {
        JournalEnd::Clean
    } else {
        JournalEnd::Unterminated
    };
    for (index, line) in lines.iter().enumerate() {
        if line.trim().is_empty() {
            continue;
        }
        match serde_json::from_str::<PageJournalEntry>(line) {
            Ok(entry) => {
                check_entry_ids(&entry)?;
                entries.push(entry);
            }
            Err(_) if index + 1 == lines.len() && !ends_cleanly => end = JournalEnd::Torn,
            Err(source) => {
                return Err(PagesError::CorruptJournal {
                    path: path.to_path_buf(),
                    line: index + 1,
                    source,
                })
            }
        }
    }
    Ok((entries, if cut { JournalEnd::Torn } else { end }))
}

/// Replaces the journal in one step: all of `entries`, or the old file. The
/// next append starts on a line of its own. Answers the new text.
fn rewrite_journal(path: &Path, entries: &[PageJournalEntry]) -> Result<String, PagesError> {
    let mut text = String::new();
    for entry in entries {
        text.push_str(&serde_json::to_string(entry).unwrap_or_default());
        text.push('\n');
    }
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent).map_err(|e| PagesError::io("creating", parent, e))?;
    }
    let temporary = path.with_extension("jsonl.tmp");
    let mut file =
        std::fs::File::create(&temporary).map_err(|e| PagesError::io("creating", &temporary, e))?;
    file.write_all(text.as_bytes())
        .map_err(|e| PagesError::io("writing", &temporary, e))?;
    file.sync_all()
        .map_err(|e| PagesError::io("flushing", &temporary, e))?;
    drop(file);
    step("page-journal-tmp-written")?;
    std::fs::rename(&temporary, path).map_err(|e| PagesError::io("replacing", path, e))?;
    Ok(text)
}

/// The answer to an edit whose entry may be in a journal.
fn uncertain(source: std::io::Error) -> PagesError {
    PagesError::Session(SessionError::History(HistoryError::Uncertain { source }))
}

pub(crate) fn is_uncertain(error: &PagesError) -> bool {
    matches!(
        error,
        PagesError::Session(SessionError::History(HistoryError::Uncertain { .. }))
    )
}

pub(crate) fn is_changed(error: &PagesError) -> bool {
    matches!(
        error,
        PagesError::Session(SessionError::History(HistoryError::Changed))
    )
}

fn marker_of(document: &Document) -> Option<PageMarker> {
    document
        .extra
        .get(PAGE_MARKER_KEY)
        .and_then(|value| serde_json::from_value(value.clone()).ok())
}

fn state_of(page: &DocumentId, history: &crate::history::History) -> PageState {
    PageState {
        page: page.clone(),
        position: history.position(),
        journal_len: history.entries().len() as u64,
    }
}

/// The last applied entry at `position`. Later entries replace earlier ones.
fn effective(entries: &[PageJournalEntry], position: u64) -> Option<&PageJournalEntry> {
    entries
        .iter()
        .rev()
        .find(|entry| entry.position == position && entry.is_applied())
}

/// The steps that undo reaches from `position`, and redo up to `head`.
/// `steps` has the applied entries in the order of the journal: a later one
/// replaces an earlier one at its position. Undo stops at a `None`.
fn reachable<'a>(
    steps: impl Iterator<Item = (u64, Option<&'a TransactionId>)>,
    position: u64,
    head: u64,
) -> Vec<TransactionId> {
    let steps: BTreeMap<u64, Option<&TransactionId>> = steps.collect();
    let below = steps.range(..=position).rev();
    let below = below.map_while(|(_, transaction)| *transaction);
    let above = steps
        .iter()
        .filter(|(at, _)| **at > position && **at <= head)
        .filter_map(|(_, transaction)| *transaction);
    below.chain(above).cloned().collect()
}

/// The page index the project journal stands for. The journal is the
/// authority, because it is written first; without one, the index as it is.
fn index_of_journal(
    root: &DocumentId,
    index: Option<PageIndex>,
    journal: &[PageJournalEntry],
) -> Option<PageIndex> {
    let Some(last) = journal.last() else {
        return index;
    };
    let pages = effective(journal, last.position)
        .map(|entry| entry.pages.clone())
        .unwrap_or_else(|| vec![root.clone()]);
    Some(PageIndex {
        page_index_version: PAGE_INDEX_VERSION,
        root: root.clone(),
        position: last.position,
        pages,
        extra: index.map(|index| index.extra).unwrap_or_default(),
    })
}

/// The committed page index, read without the lock and without a repair.
/// An interrupted write can leave `pages.json` behind the journal, so a
/// reader or a copy that takes `pages.json` alone can lose a page.
fn committed_index(project_dir: &Path, root: &DocumentId) -> Result<Option<PageIndex>, PagesError> {
    let index = read_index(project_dir)?;
    if let Some(index) = index.as_ref().filter(|index| index.root != *root) {
        return Err(PagesError::RootMismatch {
            index: index.root.clone(),
            document: root.clone(),
        });
    }
    let (journal, _) = read_journal(&project_dir.join(PAGES_DIR).join(PAGE_JOURNAL_FILE))?;
    Ok(index_of_journal(root, index, &journal))
}

/// Whether the project has a page index or a project journal.
pub(crate) fn has_pages(project_dir: &Path) -> bool {
    list_files(project_dir).iter().any(|path| path.is_file())
}

/// The two files that say which pages a project has.
pub(crate) fn list_files(project_dir: &Path) -> [PathBuf; 2] {
    [
        project_dir.join(PAGE_INDEX_FILE),
        project_dir.join(PAGES_DIR).join(PAGE_JOURNAL_FILE),
    ]
}

/// The project a folder is an additional page of, if it is one.
///
/// The folder of a page looks like a project. A write that opens it alone
/// takes no project lock and misses the project journal.
pub(crate) fn project_of_page_folder(dir: &Path) -> Option<(PathBuf, DocumentId)> {
    // The path as given finds a page folder that is a link to another place;
    // the resolved path finds a link that leads to a page folder.
    let given = std::path::absolute(dir).ok();
    let resolved = std::fs::canonicalize(dir).ok();
    given
        .into_iter()
        .chain(resolved)
        .find_map(|dir| page_folder_parts(&dir))
}

fn page_folder_parts(dir: &Path) -> Option<(PathBuf, DocumentId)> {
    let page = DocumentId::new(dir.file_name()?.to_str()?.to_owned());
    let pages = dir.parent()?;
    let project = pages.parent()?;
    (is_valid_page_id(&page)
        && pages.file_name()? == PAGES_DIR
        && project.join(DOCUMENT_FILE).is_file()
        && has_pages(project))
    .then(|| (project.to_path_buf(), page))
}

/// Reads an additional page as its next writer sees it: at the state and
/// the version of its history, without writing a repair. The text is its
/// [`Session::revision`].
fn load_page(project_dir: &Path, page: &DocumentId) -> Result<(Document, String), PagesError> {
    match Session::read_page(&page_dir(project_dir, page), project_dir) {
        Ok(page) => Ok(page),
        Err(SessionError::Storage(error)) => Err(error.into()),
        Err(error) => Err(error.into()),
    }
}

/// An open project with its pages.
///
/// `R` is the root page's session: owned ([`ProjectPages::open`]), or
/// borrowed from a caller that already holds the project open
/// ([`ProjectPages::attach`]), for example the HTTP server. The root
/// session holds the project lock either way.
#[derive(Debug)]
pub struct ProjectPages<R = Session> {
    project_dir: PathBuf,
    /// The root page.
    root: R,
    /// Which page each layer of the other pages is on. Built when an
    /// operation without a page names a layer the root page does not have,
    /// and dropped when another page changes.
    layer_pages: Option<BTreeMap<LayerId, DocumentId>>,
    /// `None` while the project has never had a second page.
    index: Option<PageIndex>,
    journal: Vec<PageJournalEntry>,
    file: JournalFile,
    /// The history of a page can have a step that the journal does not have.
    /// [`ProjectPages::settle`] adopts it.
    unsettled: bool,
    report: OpenReport,
}

impl ProjectPages {
    /// Opens a project, repairs an interrupted page change, and reports
    /// missing and orphaned pages.
    pub fn open(project_dir: &Path, now: Option<u64>) -> Result<Self, PagesError> {
        let root = Session::open(project_dir, now)?;
        Self::attach(root, project_dir, now)
    }
}

impl<R: BorrowMut<Session>> ProjectPages<R> {
    /// [`ProjectPages::open`] on a root page session the caller already has.
    ///
    /// Reads the page index and the project journal again, repairs them if
    /// needed, and adopts one trailing page edit. Cheap for a project
    /// without pages: it reads two absent files.
    pub fn attach(mut root: R, project_dir: &Path, now: Option<u64>) -> Result<Self, PagesError> {
        let mut report = OpenReport::default();
        // This can write a repair, and it reads what a step is made from.
        root.borrow().writable()?;
        // The project is read again: if the disk works again, its state is
        // certain again. If not, the next step tries it once more.
        let _ = root.borrow_mut().settle();
        let root_id = root.borrow().document().id.clone();

        let journal_path = project_dir.join(PAGES_DIR).join(PAGE_JOURNAL_FILE);
        let (journal, end) = read_journal(&journal_path)?;
        if end != JournalEnd::Clean {
            rewrite_journal(&journal_path, &journal)?;
            report.torn_journal_line = end == JournalEnd::Torn;
        }
        let mut index = read_index(project_dir)?;

        if let Some(found) = &index {
            if found.root != root_id {
                return Err(PagesError::RootMismatch {
                    index: found.root.clone(),
                    document: root_id,
                });
            }
        }

        // The journal is the authority: it was written first.
        let wanted = index_of_journal(&root_id, index.clone(), &journal);
        if index != wanted {
            if let Some(wanted) = &wanted {
                write_index(project_dir, wanted)?;
                report.index_repaired = true;
            }
            index = wanted;
        }

        let mut pages = Self {
            project_dir: project_dir.to_path_buf(),
            root,
            layer_pages: None,
            index,
            journal,
            file: JournalFile::default(),
            unsettled: false,
            report,
        };

        match pages.index.clone() {
            Some(index) => {
                pages.root.borrow_mut().expect_document(index.root.clone());
                if pages.journal.is_empty() {
                    // An index without a journal: a copy without history.
                    // Start the journal from the index as it is.
                    let base = PageJournalEntry {
                        transaction: TransactionId::new(format!("txn_base_{}", index.position)),
                        position: index.position,
                        pages: index.pages.clone(),
                        actor: Actor::new(crate::history::ActorKind::Human),
                        recorded_at: now,
                        kind: PageEntryKind::Base,
                        page_state: None,
                    };
                    pages.append(base).map_err(|e| pages.append_error(e))?;
                }
                for page in &index.pages {
                    if !pages.page_document_path(page).is_file() {
                        pages.report.missing.push(page.clone());
                    }
                }
                pages.report.orphans = pages.find_orphans()?;
                pages.adopt_trailing_edits()?;
                pages.update_marker()?;
            }
            None => {
                if let Some(marker) = marker_of(pages.root.borrow().document()) {
                    let missing: Vec<DocumentId> = marker
                        .pages
                        .into_iter()
                        .filter(|page| *page != root_id)
                        .collect();
                    if !missing.is_empty() {
                        pages.report.incomplete_copy = true;
                        pages.report.missing = missing;
                    }
                }
            }
        }
        Ok(pages)
    }

    /// What opening found and repaired.
    pub fn report(&self) -> &OpenReport {
        &self.report
    }

    /// The pages, in order.
    pub fn pages(&self) -> Vec<DocumentId> {
        match &self.index {
            Some(index) => index.pages.clone(),
            None => vec![self.root.borrow().document().id.clone()],
        }
    }

    /// Whether the project has a page index: it had a second page once.
    pub fn is_paged(&self) -> bool {
        self.index.is_some()
    }

    /// The root page's session.
    pub fn root_session(&self) -> &Session {
        self.root.borrow()
    }

    /// The project journal entry that [`ProjectPages::undo`] would undo
    /// next. `None` for a project without a page index, or at the start.
    pub fn latest_entry(&self) -> Option<&PageJournalEntry> {
        self.index.as_ref()?;
        effective(&self.journal, self.position())
            .filter(|entry| !matches!(entry.kind, PageEntryKind::Base))
    }

    /// The project journal entry that [`ProjectPages::redo`] would redo
    /// next.
    pub fn next_redo_entry(&self) -> Option<&PageJournalEntry> {
        if self.index.is_none() || !self.can_redo() {
            return None;
        }
        effective(&self.journal, self.position() + 1)
    }

    /// The steps that [`ProjectPages::undo`] and [`ProjectPages::redo`]
    /// would take next, in this order.
    pub fn next_steps(&self) -> (Option<HistoryStep>, Option<HistoryStep>) {
        if self.index.is_none() {
            let history = self.root.borrow().history();
            let step = |entry: Option<&JournalEntry>| {
                entry.map(|entry| HistoryStep::of_page(self.root_id(), entry))
            };
            return (
                step(history.current_transaction()),
                step(history.next_redo()),
            );
        }
        // Undo and redo are often on the same page: read its history once.
        let mut read: Option<(DocumentId, Option<History>)> = None;
        let mut step = |entry: Option<&PageJournalEntry>| {
            entry.map(|entry| match &entry.kind {
                PageEntryKind::PageEdit {
                    page,
                    page_transaction,
                    ..
                } => {
                    let find = |history: &History| {
                        history
                            .entries()
                            .iter()
                            .rev()
                            .find(|one| one.transaction == *page_transaction)
                            .map(named)
                    };
                    let found = if page == self.root_id() {
                        find(self.root.borrow().history())
                    } else {
                        if read.as_ref().is_none_or(|(known, _)| known != page) {
                            let history = History::open(&page_dir(&self.project_dir, page));
                            read = Some((page.clone(), history.ok()));
                        }
                        read.as_ref()
                            .and_then(|(_, history)| history.as_ref())
                            .and_then(find)
                    };
                    let (operation, label) = found.unwrap_or_default();
                    HistoryStep {
                        transaction: page_transaction.clone(),
                        page: Some(page.clone()),
                        operation,
                        label,
                        actor: entry.actor.clone(),
                    }
                }
                kind => HistoryStep {
                    transaction: entry.transaction.clone(),
                    page: None,
                    operation: match kind {
                        PageEntryKind::Structure { label } => Some(label.clone()),
                        _ => None,
                    },
                    label: None,
                    actor: entry.actor.clone(),
                },
            })
        };
        let undo = step(self.latest_entry());
        let redo = step(self.next_redo_entry());
        (undo, redo)
    }

    /// The transaction of each step that undo and redo can reach, as
    /// [`ProjectPages::next_steps`] names it. The order has no meaning.
    pub fn step_transactions(&self) -> Vec<TransactionId> {
        if self.index.is_none() {
            let history = self.root.borrow().history();
            let steps = history.entries().iter().filter(|entry| entry.is_applied());
            let steps = steps.map(|entry| (entry.position, Some(&entry.transaction)));
            return reachable(steps, history.position(), history.head());
        }
        let steps = self.journal.iter().filter(|entry| entry.is_applied());
        let steps = steps.map(|entry| {
            let transaction = match &entry.kind {
                PageEntryKind::Base => None,
                PageEntryKind::PageEdit {
                    page_transaction, ..
                } => Some(page_transaction),
                _ => Some(&entry.transaction),
            };
            (entry.position, transaction)
        });
        reachable(steps, self.position(), self.head())
    }

    /// Whether the project has this transaction: an edit, a change of the
    /// page list, an undo or a redo. An undone one is still there.
    ///
    /// For a step on a page, the history of that page must have it too: a
    /// backup can put back the files of one page only.
    pub fn has_transaction(&self, transaction: &str) -> bool {
        let root = self.root.borrow().history();
        let is = |one: &TransactionId| one.as_str() == transaction;
        if root.entries().iter().any(|entry| is(&entry.transaction)) {
            return true;
        }
        let Some(step) = self.journal.iter().find(|entry| {
            is(&entry.transaction)
                || matches!(&entry.kind, PageEntryKind::PageEdit { page_transaction, .. }
                    if is(page_transaction))
        }) else {
            return false;
        };
        let has = |page: &DocumentId, found: &dyn Fn(&[JournalEntry]) -> bool| {
            if page == self.root_id() {
                return found(root.entries());
            }
            History::open(&page_dir(&self.project_dir, page))
                .is_ok_and(|history| found(history.entries()))
        };
        match (&step.kind, &step.page_state) {
            (
                PageEntryKind::PageEdit {
                    page,
                    page_transaction,
                    ..
                },
                _,
            ) => has(page, &|entries| {
                let mut entries = entries.iter();
                entries.any(|entry| entry.transaction == *page_transaction)
            }),
            // The page has its own entry for an undo, made with this one.
            (PageEntryKind::Undone { .. } | PageEntryKind::Redone { .. }, Some(state)) => {
                has(&state.page, &|entries| {
                    let last = (state.journal_len as usize).checked_sub(1);
                    last.and_then(|last| entries.get(last)).is_some_and(|own| {
                        !own.is_applied()
                            && own.recorded_at == step.recorded_at
                            && own.actor == step.actor
                    })
                })
            }
            _ => true,
        }
    }

    /// Refuses an undo (`undoing`) or a redo when the step that it would
    /// take is not `expected`. Use it with the project held, before the
    /// change.
    ///
    /// The same transaction on top means the same steps below it: no step
    /// gets the transaction of another one, and a step stays on the steps
    /// that it was made on.
    pub fn check_step(&self, undoing: bool, expected: &str) -> Result<(), PagesError> {
        let project_entry = if undoing {
            self.latest_entry()
        } else {
            self.next_redo_entry()
        };
        let history = self.root.borrow().history();
        let actual = match project_entry.map(|entry| (&entry.kind, &entry.transaction)) {
            Some((
                PageEntryKind::PageEdit {
                    page_transaction, ..
                },
                _,
            )) => Some(page_transaction),
            Some((_, transaction)) => Some(transaction),
            None if self.index.is_some() => None,
            None if undoing => history.current_transaction().map(|e| &e.transaction),
            None => history.next_redo().map(|e| &e.transaction),
        };
        if actual.is_some_and(|actual| actual.as_str() == expected) {
            return Ok(());
        }
        let (undo, redo) = self.next_steps();
        Err(PagesError::StepChanged {
            expected: expected.to_owned(),
            actual: if undoing { undo } else { redo }.map(Box::new),
        })
    }

    /// The root page: the one in `document.json`.
    pub fn root_id(&self) -> &DocumentId {
        &self.root.borrow().document().id
    }

    /// The project journal position.
    pub fn position(&self) -> u64 {
        self.journal.last().map_or(0, |entry| entry.position)
    }

    /// The position of the newest change. A change after an undo ends the
    /// steps that were undone: they are not a redo any more.
    fn head(&self) -> u64 {
        self.journal
            .iter()
            .rev()
            .find(|entry| entry.is_applied())
            .map_or(0, |entry| entry.position)
    }

    /// Whether [`ProjectPages::undo`] has an entry to undo.
    pub fn can_undo(&self) -> bool {
        if self.index.is_none() {
            return self.root.borrow().history().can_undo();
        }
        effective(&self.journal, self.position())
            .is_some_and(|entry| !matches!(entry.kind, PageEntryKind::Base))
    }

    /// Whether [`ProjectPages::redo`] has an entry to redo.
    pub fn can_redo(&self) -> bool {
        if self.index.is_none() {
            return self.root.borrow().history().can_redo();
        }
        self.position() < self.head()
    }

    fn page_document_path(&self, page: &DocumentId) -> PathBuf {
        if page == self.root_id() {
            self.project_dir.join(DOCUMENT_FILE)
        } else {
            page_dir(&self.project_dir, page).join(DOCUMENT_FILE)
        }
    }

    /// Reads one page.
    pub fn page_document(&self, page: &DocumentId) -> Result<Document, PagesError> {
        if page == self.root_id() {
            return Ok(self.root.borrow().document().clone());
        }
        self.page_at_revision(page).map(|(document, _)| document)
    }

    /// Reads one page with its [`Session::revision`]: the content and the
    /// name of that content, from one read.
    pub fn page_at_revision(&self, page: &DocumentId) -> Result<(Document, String), PagesError> {
        if page == self.root_id() {
            let root: &Session = self.root.borrow();
            return Ok((root.document().clone(), root.revision()));
        }
        self.require_known(page)?;
        load_page(&self.project_dir, page)
    }

    /// The version and the [`Session::revision`] of one page, without a copy
    /// of its content.
    pub fn page_revision(&self, page: &DocumentId) -> Result<(u64, String), PagesError> {
        if page == self.root_id() {
            let root: &Session = self.root.borrow();
            return Ok((root.version(), root.revision()));
        }
        self.page_at_revision(page)
            .map(|(document, revision)| (document.version, revision))
    }

    /// Refuses a change that was made for other content than the page has
    /// now. Use it with the project held, before the change.
    pub fn check_revision(
        &self,
        page: &DocumentId,
        expected: Option<&str>,
    ) -> Result<(), PagesError> {
        let Some(expected) = expected else {
            return Ok(());
        };
        let (_, actual) = self.page_revision(page)?;
        if actual == expected {
            return Ok(());
        }
        Err(PagesError::Session(SessionError::RevisionConflict {
            expected: expected.to_owned(),
            actual,
        }))
    }

    fn require_known(&self, page: &DocumentId) -> Result<(), PagesError> {
        // The page list first: the usual page is there, and the journal is long.
        let listed = |index: &PageIndex| index.pages.contains(page);
        let known = page == self.root_id()
            || self.index.as_ref().is_some_and(listed)
            || self.journal.iter().any(|entry| entry.pages.contains(page));
        if known {
            Ok(())
        } else {
            Err(PagesError::UnknownPage(page.clone()))
        }
    }

    fn require_current(&self, page: &DocumentId) -> Result<(), PagesError> {
        if self.pages().contains(page) {
            Ok(())
        } else {
            Err(PagesError::UnknownPage(page.clone()))
        }
    }

    /// Inserts new pages at `at` (0 is before the first page). One undo
    /// step removes them all again. Answers their ids.
    pub fn insert_documents(
        &mut self,
        at: usize,
        documents: Vec<Document>,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<Vec<DocumentId>, PagesError> {
        let mut pages = self.pages();
        if at > pages.len() {
            return Err(PagesError::PositionOutOfRange {
                at,
                len: pages.len(),
            });
        }
        let mut added = Vec::with_capacity(documents.len());
        for document in &documents {
            let id = document.id.clone();
            if !is_valid_page_id(&id) {
                return Err(PagesError::InvalidPageId(id.as_str().to_owned()));
            }
            if pages.contains(&id) || added.contains(&id) || self.require_known(&id).is_ok() {
                return Err(PagesError::DuplicatePage(id));
            }
            added.push(id);
        }

        // 1. Page files. An interruption leaves orphan folders only.
        for document in documents {
            let dir = page_dir(&self.project_dir, &document.id);
            Session::create_page(&dir, &self.project_dir, document, self.root.borrow())?;
            step("page-files-written")?;
        }

        // 2. The commit point.
        for (offset, id) in added.iter().enumerate() {
            pages.insert(at + offset, id.clone());
        }
        let label = if added.len() == 1 {
            "insertPage"
        } else {
            "insertPages"
        };
        self.commit_structure(label, pages, actor, now, ids)?;
        Ok(added)
    }

    /// Inserts one blank white page at `at`, with the given size.
    pub fn insert_blank(
        &mut self,
        at: usize,
        width: f64,
        height: f64,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<DocumentId, PagesError> {
        let mut document = Document::new(ids, width, height);
        document.canvas.background = Some(crate::Color::new("#ffffff"));
        let mut added = self.insert_documents(at, vec![document], actor, now, ids)?;
        Ok(added.remove(0))
    }

    /// Copies a page, with fresh document, layer and asset ids, and inserts
    /// the copy directly after it. The asset files are shared.
    pub fn duplicate_page(
        &mut self,
        page: &DocumentId,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<DocumentId, PagesError> {
        self.require_current(page)?;
        let source = self.page_document(page)?;
        let mut copy = crate::copy::duplicate_document(&source, ids)?;
        // The marker belongs to the root page only.
        copy.extra.remove(PAGE_MARKER_KEY);
        let at = self.pages().iter().position(|p| p == page).unwrap_or(0) + 1;
        let mut added = self.insert_documents(at, vec![copy], actor, now, ids)?;
        Ok(added.remove(0))
    }

    /// Removes a page from the page list. Its files stay, for undo.
    pub fn remove_page(
        &mut self,
        page: &DocumentId,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<TransactionId, PagesError> {
        self.require_current(page)?;
        let pages: Vec<DocumentId> = self.pages().into_iter().filter(|p| p != page).collect();
        if pages.is_empty() {
            return Err(PagesError::LastPage);
        }
        self.check_removable(page)?;
        self.commit_structure("removePage", pages, actor, now, ids)
    }

    /// Refuses to remove a page that holds a protected, locked or read-only layer:
    /// removing a page removes its layers from the project, so it is
    /// refused where deleting one of those layers would be.
    pub fn check_removable(&self, page: &DocumentId) -> Result<(), PagesError> {
        self.require_current(page)?;
        if self.pages().len() < 2 {
            return Err(PagesError::LastPage);
        }
        let mut kept = None;
        self.page_document(page)?.walk_layers(&mut |layer| {
            if kept.is_none() && (layer.protected || layer.locked || layer.read_only) {
                kept = Some(layer.id.clone());
            }
        });
        match kept {
            Some(layer) => Err(PagesError::PageHasProtectedLayer {
                page: page.clone(),
                layer,
            }),
            None => Ok(()),
        }
    }

    /// Moves a page to position `to` in the page list.
    pub fn move_page(
        &mut self,
        page: &DocumentId,
        to: usize,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<TransactionId, PagesError> {
        self.require_current(page)?;
        let mut pages: Vec<DocumentId> = self.pages().into_iter().filter(|p| p != page).collect();
        if to > pages.len() {
            return Err(PagesError::PositionOutOfRange {
                at: to,
                len: pages.len(),
            });
        }
        pages.insert(to, page.clone());
        self.commit_structure("movePage", pages, actor, now, ids)
    }

    /// Refuses a change written against another page list than the one
    /// now: the version check of a page list change.
    pub fn check_pages(&self, expected: &[DocumentId]) -> Result<(), PagesError> {
        let actual = self.pages();
        if actual == expected {
            Ok(())
        } else {
            Err(PagesError::PageListChanged {
                expected: expected.to_vec(),
                actual,
            })
        }
    }

    /// The asset with this id, from the first current page that lists it.
    pub fn find_asset(&self, asset: &crate::ids::AssetId) -> Result<crate::Asset, PagesError> {
        for page in self.pages() {
            let document = self.page_document(&page)?;
            if let Some(found) = document.assets.iter().find(|a| &a.id == asset) {
                return Ok(found.clone());
            }
        }
        Err(PagesError::UnknownAsset(asset.clone()))
    }

    /// Inserts one page for each image asset at `at`, in the given order,
    /// as one undo step (D64). Each page has the pixel size of its image,
    /// and one image layer that fills it. Answers the new page ids.
    pub fn insert_image_pages(
        &mut self,
        at: usize,
        assets: Vec<crate::Asset>,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<Vec<DocumentId>, PagesError> {
        let mut documents = Vec::with_capacity(assets.len());
        for asset in assets {
            let (Some(width), Some(height)) = (asset.width, asset.height) else {
                return Err(PagesError::AssetWithoutSize(asset.id));
            };
            let (width, height) = (f64::from(width), f64::from(height));
            let mut document = Document::new(ids, width, height);
            let layer = crate::Layer::new(
                LayerId::generate(ids),
                crate::document::Transform::new(0.0, 0.0, width, height),
                crate::LayerKind::Image(crate::document::ImageLayer {
                    asset: asset.id.clone(),
                    fit: crate::document::ImageFit::Fill,
                    crop: None,
                    extra: Extras::new(),
                }),
            );
            document.assets.push(asset);
            document.layers.push(layer);
            documents.push(document);
        }
        self.insert_documents(at, documents, actor, now, ids)
    }

    /// The page an operation goes to (D61).
    ///
    /// * With `page`: that page. A layer the operations name that is on
    ///   another page is refused with [`PagesError::LayerOnOtherPage`].
    /// * Without: the page of the layers the operations name. Layers on more
    ///   than one page are refused with [`PagesError::LayersOnSeveralPages`].
    /// * Without, and no named layer is found: the root page, which is what
    ///   every build before 1.17.1 changes. An unknown layer then fails in
    ///   the operation itself, as before. If the root page was removed from
    ///   the page list, [`PagesError::PageIdRequired`].
    pub fn target_page(
        &mut self,
        page: Option<&DocumentId>,
        operations: &[Operation],
    ) -> Result<DocumentId, PagesError> {
        let layers: Vec<LayerId> = operations
            .iter()
            .flat_map(Operation::layer_refs)
            .cloned()
            .collect();
        self.target_page_of(page, &layers)
    }

    /// [`ProjectPages::target_page`] for a write that names its layers
    /// directly, such as a layer tree inserted into a group.
    pub fn target_page_of(
        &mut self,
        page: Option<&DocumentId>,
        layers: &[LayerId],
    ) -> Result<DocumentId, PagesError> {
        if let Some(page) = page {
            self.require_current(page)?;
        }
        let mut found: Vec<DocumentId> = Vec::new();
        for layer in layers {
            let Some(on) = self.page_of_layer(layer)? else {
                continue;
            };
            if let Some(page) = page {
                if on != *page {
                    return Err(PagesError::LayerOnOtherPage {
                        layer: layer.clone(),
                        page: page.clone(),
                        on,
                    });
                }
            }
            if !found.contains(&on) {
                found.push(on);
            }
        }
        if let Some(page) = page {
            return Ok(page.clone());
        }
        match found.len() {
            0 => {
                let root = self.root_id().clone();
                if self.pages().contains(&root) {
                    Ok(root)
                } else {
                    Err(PagesError::PageIdRequired)
                }
            }
            1 => Ok(found.remove(0)),
            _ => Err(PagesError::LayersOnSeveralPages { pages: found }),
        }
    }

    /// The page a layer is on, among the current pages.
    pub fn page_of_layer(&mut self, layer: &LayerId) -> Result<Option<DocumentId>, PagesError> {
        let root = self.root_id().clone();
        if self.pages().contains(&root) && self.root.borrow().document().find_layer(layer).is_some()
        {
            return Ok(Some(root));
        }
        if self.layer_pages.is_none() {
            let mut map = BTreeMap::new();
            for page in self.pages() {
                if page == root {
                    continue;
                }
                let document = self.page_document(&page)?;
                document.walk_layers(&mut |found| {
                    map.insert(found.id.clone(), page.clone());
                });
            }
            self.layer_pages = Some(map);
        }
        Ok(self
            .layer_pages
            .as_ref()
            .and_then(|map| map.get(layer).cloned()))
    }

    /// Applies an operation to one page and records it in the project
    /// journal, so that [`ProjectPages::undo`] can undo it in order.
    pub fn apply(
        &mut self,
        page: &DocumentId,
        operation: &Operation,
        actor: &Actor,
        now: Option<u64>,
        expected_version: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<(OpOutcome, TransactionId), PagesError> {
        self.record_edit(page, actor, now, ids, |session, ids| {
            session.apply(operation, actor, now, expected_version, ids)
        })
    }

    /// [`ProjectPages::apply`] on the page [`ProjectPages::target_page`]
    /// chooses. Answers the page too.
    pub fn apply_to(
        &mut self,
        page: Option<&DocumentId>,
        operation: &Operation,
        actor: &Actor,
        now: Option<u64>,
        expected_version: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<(DocumentId, OpOutcome, TransactionId), PagesError> {
        let page = self.target_page(page, std::slice::from_ref(operation))?;
        let (outcome, transaction) =
            self.apply(&page, operation, actor, now, expected_version, ids)?;
        Ok((page, outcome, transaction))
    }

    /// Applies several operations to one page as one undo step. The page is
    /// chosen as for [`ProjectPages::apply_to`], for all of them together.
    #[allow(clippy::too_many_arguments)]
    pub fn apply_batch(
        &mut self,
        page: Option<&DocumentId>,
        label: &str,
        operations: &[Operation],
        actor: &Actor,
        now: Option<u64>,
        expected_version: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<(DocumentId, OpOutcome, TransactionId), PagesError> {
        let page = self.target_page(page, operations)?;
        let (outcome, transaction) = self.record_edit(&page, actor, now, ids, |session, ids| {
            session.apply_batch(label, operations, actor, now, expected_version, ids)
        })?;
        Ok((page, outcome, transaction))
    }

    /// Reports what an operation would do on the page it would go to.
    pub fn dry_run(
        &mut self,
        page: Option<&DocumentId>,
        operation: &Operation,
        expected_version: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<(DocumentId, OpOutcome), PagesError> {
        let page = self.target_page(page, std::slice::from_ref(operation))?;
        let outcome = self.with_page_session(&page, |session| {
            Ok(session.dry_run(operation, expected_version, ids)?)
        })?;
        Ok((page, outcome))
    }

    /// Runs one edit on a page's session and records it.
    ///
    /// A project that never had a second page keeps its single history: the
    /// edit goes to the root page and the project journal is not started.
    fn record_edit(
        &mut self,
        page: &DocumentId,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
        edit: impl FnOnce(
            &mut Session,
            &mut dyn IdSource,
        ) -> Result<(OpOutcome, TransactionId), SessionError>,
    ) -> Result<(OpOutcome, TransactionId), PagesError> {
        self.require_current(page)?;
        self.settle()?;
        if self.index.is_none() {
            return Ok(edit(self.root.borrow_mut(), ids)?);
        }
        let (outcome, transaction, state) = self.with_page_session(page, |session| {
            let (outcome, transaction) = edit(session, ids)?;
            Ok((outcome, transaction, state_of(page, session.history())))
        })?;
        let page_position = state.position;
        step("page-edit-applied")?;
        let pages = self.pages();
        self.append_page_step(PageJournalEntry {
            transaction: TransactionId::generate(ids),
            position: self.position() + 1,
            pages,
            actor: actor.clone(),
            recorded_at: now,
            kind: PageEntryKind::PageEdit {
                page: page.clone(),
                page_transaction: transaction.clone(),
                page_position,
            },
            page_state: Some(state),
        });
        Ok((outcome, transaction))
    }

    /// Imports a file into the shared `assets/` and lists it in one page.
    ///
    /// Like [`Session::register_asset`] this is not an operation and not
    /// undoable. The layer that uses the asset goes through
    /// [`ProjectPages::apply`].
    pub fn import_asset(
        &mut self,
        page: &DocumentId,
        file: &Path,
        ids: &mut dyn IdSource,
    ) -> Result<crate::Asset, PagesError> {
        self.require_current(page)?;
        self.root.borrow().writable()?;
        let asset = storage::import_asset(&self.project_dir, file, ids)?;
        let registered = asset.clone();
        self.with_page_session(page, |session| {
            session.register_asset(registered)?;
            Ok(())
        })?;
        Ok(asset)
    }

    /// Lists an asset already imported into the shared `assets/` in one
    /// page. For a caller that imported the file itself.
    pub fn register_asset(
        &mut self,
        page: &DocumentId,
        asset: crate::Asset,
    ) -> Result<(), PagesError> {
        self.require_current(page)?;
        self.with_page_session(page, |session| {
            session.register_asset(asset)?;
            Ok(())
        })
    }

    /// Undoes the newest entry of the project journal.
    pub fn undo(
        &mut self,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<TransactionId, PagesError> {
        self.settle()?;
        if self.index.is_none() {
            return Ok(self.root.borrow_mut().undo(actor, now, ids)?);
        }
        if !self.can_undo() {
            return Err(PagesError::NothingToUndo);
        }
        let current = self.position();
        let Some(entry) = effective(&self.journal, current).cloned() else {
            return Err(PagesError::NothingToUndo);
        };
        let before = effective(&self.journal, current - 1)
            .map(|e| e.pages.clone())
            .unwrap_or_else(|| vec![self.root_id().clone()]);
        // This undo takes pages out of the list. Work on them that the
        // project journal does not know would go out of sight with them.
        for page in entry.pages.iter().filter(|page| !before.contains(page)) {
            if self.has_steps_of_its_own(page)? {
                return Err(PagesError::PageHistoryChanged { page: page.clone() });
            }
        }
        let mut page_state = None;
        if let PageEntryKind::PageEdit {
            page,
            page_transaction,
            page_position,
        } = &entry.kind
        {
            let recorded = self.last_state(page).cloned();
            page_state = Some(self.with_page_session(page, |session| {
                let at_entry = recorded.as_ref() == Some(&state_of(page, session.history()))
                    && session.history().position() == *page_position
                    && session
                        .history()
                        .current_transaction()
                        .is_some_and(|t| t.transaction == *page_transaction);
                if !at_entry {
                    return Err(PagesError::PageHistoryChanged { page: page.clone() });
                }
                session.undo(actor, now, ids)?;
                Ok(state_of(page, session.history()))
            })?);
            step("page-history-moved")?;
        }
        let transaction = TransactionId::generate(ids);
        let entry = PageJournalEntry {
            transaction: transaction.clone(),
            position: current - 1,
            pages: before,
            actor: actor.clone(),
            recorded_at: now,
            kind: PageEntryKind::Undone {
                target: entry.transaction,
            },
            page_state,
        };
        self.commit_step(entry)?;
        Ok(transaction)
    }

    /// Redoes the entry that was undone last.
    pub fn redo(
        &mut self,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<TransactionId, PagesError> {
        self.settle()?;
        if self.index.is_none() {
            return Ok(self.root.borrow_mut().redo(actor, now, ids)?);
        }
        if !self.can_redo() {
            return Err(PagesError::NothingToRedo);
        }
        let target = self.position() + 1;
        let Some(entry) = effective(&self.journal, target).cloned() else {
            return Err(PagesError::NothingToRedo);
        };
        let mut page_state = None;
        if let PageEntryKind::PageEdit {
            page,
            page_transaction,
            page_position,
        } = &entry.kind
        {
            let recorded = self.last_state(page).cloned();
            page_state = Some(self.with_page_session(page, |session| {
                let ready = recorded.as_ref() == Some(&state_of(page, session.history()))
                    && session.history().position() + 1 == *page_position
                    && session.history().transaction_at(*page_position) == Some(page_transaction)
                    && session.history().can_redo();
                if !ready {
                    return Err(PagesError::PageHistoryChanged { page: page.clone() });
                }
                session.redo(actor, now, ids)?;
                Ok(state_of(page, session.history()))
            })?);
            step("page-history-moved")?;
        }
        let transaction = TransactionId::generate(ids);
        let entry = PageJournalEntry {
            transaction: transaction.clone(),
            position: target,
            pages: entry.pages,
            actor: actor.clone(),
            recorded_at: now,
            kind: PageEntryKind::Redone {
                target: entry.transaction,
            },
            page_state,
        };
        self.commit_step(entry)?;
        Ok(transaction)
    }

    /// Whether a page has steps that the project journal does not undo first.
    ///
    /// Asked when the project is back at the step that added the page. All
    /// its edits in the project journal are undone then, so a page that is
    /// not at its first state holds other work. The recorded state alone
    /// does not show this: a later edit records the position of the page,
    /// with the unknown steps below it.
    fn has_steps_of_its_own(&self, page: &DocumentId) -> Result<bool, PagesError> {
        let recorded = self.last_state(page).cloned().unwrap_or(PageState {
            page: page.clone(),
            position: 0,
            journal_len: 0,
        });
        let actual = if page == self.root_id() {
            state_of(page, self.root.borrow().history())
        } else {
            let history = crate::history::History::open(&page_dir(&self.project_dir, page))
                .map_err(|e| PagesError::Session(SessionError::History(e)))?;
            state_of(page, &history)
        };
        Ok(actual != recorded || actual.position != 0)
    }

    /// The newest recorded state of a page's history.
    fn last_state(&self, page: &DocumentId) -> Option<&PageState> {
        self.journal
            .iter()
            .rev()
            .filter_map(|entry| entry.page_state.as_ref())
            .find(|state| state.page == *page)
    }

    /// Adds one step that reached a page but not the project journal.
    ///
    /// Exactly one new entry in the page's history is adopted: an edit, an
    /// undo or a redo that was interrupted before its project journal entry,
    /// or one such step by an older build. An undo is adopted only when the
    /// edit it undid is the newest project step, and a redo only when it is
    /// the next one, so the project order stays true. Anything more is left
    /// alone, and undo stops at that page with
    /// [`PagesError::PageHistoryChanged`].
    fn adopt_trailing_edits(&mut self) -> Result<(), PagesError> {
        let mut seen: HashSet<&DocumentId> = HashSet::new();
        let mut recorded: Vec<PageState> = Vec::new();
        let states = self.journal.iter().rev();
        for state in states.filter_map(|entry| entry.page_state.as_ref()) {
            if seen.insert(&state.page) {
                recorded.push(state.clone());
            }
        }
        recorded.reverse();
        // A page without a recorded state had an empty history when the
        // journal first named it. Its first edit can be interrupted too.
        let root = std::iter::once(self.root_id());
        for page in root.chain(self.journal.iter().flat_map(|entry| &entry.pages)) {
            if seen.insert(page) {
                recorded.push(PageState {
                    page: page.clone(),
                    position: 0,
                    journal_len: 0,
                });
            }
        }
        for state in recorded {
            let page = state.page.clone();
            let history;
            let history = if page == *self.root_id() {
                self.root.borrow().history()
            } else {
                let dir = page_dir(&self.project_dir, &page);
                if !dir.join(DOCUMENT_FILE).is_file() {
                    continue;
                }
                // The usual case for a page without edits: nothing to read.
                if state.journal_len == 0
                    && !dir
                        .join(crate::history::HISTORY_DIR)
                        .join(crate::history::JOURNAL_FILE)
                        .exists()
                {
                    continue;
                }
                let mut own = crate::history::History::open(&dir)
                    .map_err(|e| PagesError::Session(SessionError::History(e)))?;
                own.expect_document(page.clone());
                history = own;
                &history
            };
            let actual = state_of(&page, history);
            if actual == state || actual.journal_len != state.journal_len + 1 {
                continue;
            }
            let Some(last) = history.entries().last() else {
                continue;
            };
            let id = last.transaction.as_str().trim_start_matches("txn_");
            let mut entry = PageJournalEntry {
                transaction: TransactionId::new(format!("txn_adopted_{id}")),
                position: self.position() + 1,
                pages: self.pages(),
                actor: last.actor.clone(),
                recorded_at: last.recorded_at,
                kind: PageEntryKind::Base,
                page_state: Some(actual.clone()),
            };
            let is_edit_at = |step: Option<&PageJournalEntry>, at: u64, of: &TransactionId| {
                matches!(step.map(|s| &s.kind), Some(PageEntryKind::PageEdit {
                    page: edited,
                    page_transaction,
                    page_position,
                }) if *edited == page && *page_position == at && page_transaction == of)
            };
            match &last.kind {
                crate::history::EntryKind::Undone { target: of } => {
                    let step = self.latest_entry();
                    if actual.position + 1 != state.position
                        || !is_edit_at(step, state.position, of)
                    {
                        continue;
                    }
                    let Some(target) = step.map(|s| s.transaction.clone()) else {
                        continue;
                    };
                    entry.position = self.position() - 1;
                    entry.kind = PageEntryKind::Undone { target };
                }
                crate::history::EntryKind::Redone { target: of } => {
                    let step = self.next_redo_entry();
                    if actual.position != state.position + 1
                        || !is_edit_at(step, actual.position, of)
                    {
                        continue;
                    }
                    let Some(target) = step.map(|s| s.transaction.clone()) else {
                        continue;
                    };
                    entry.kind = PageEntryKind::Redone { target };
                }
                _ => {
                    if actual.position != state.position + 1
                        || last.position != actual.position
                        || last.operations().is_empty()
                    {
                        continue;
                    }
                    entry.kind = PageEntryKind::PageEdit {
                        page: page.clone(),
                        page_transaction: last.transaction.clone(),
                        page_position: actual.position,
                    };
                }
            }
            // The step of another page is no step of this one.
            if matches!(
                history.rebuild(actual.position),
                Err(crate::history::HistoryError::WrongDocument { .. })
            ) {
                continue;
            }
            self.append(entry).map_err(|e| self.append_error(e))?;
            self.report.adopted.push(page);
        }
        Ok(())
    }

    /// Removes the marker after an incomplete copy, so that the project is
    /// an ordinary single-page project. The person decides this.
    pub fn accept_single_page(&mut self) -> Result<(), PagesError> {
        if self.index.is_none() {
            self.root.borrow_mut().set_extra(PAGE_MARKER_KEY, None)?;
            self.report.incomplete_copy = false;
            self.report.missing.clear();
        }
        Ok(())
    }

    fn with_page_session<T>(
        &mut self,
        page: &DocumentId,
        f: impl FnOnce(&mut Session) -> Result<T, PagesError>,
    ) -> Result<T, PagesError> {
        if page == self.root_id() {
            let result = f(self.root.borrow_mut());
            if result.is_ok() {
                // An undo of the root page can rebuild a state from before
                // the marker. Put it back. The step is made: if this does
                // not work, the next open puts the marker back.
                let _ = self.update_marker();
            }
            result
        } else {
            let mut session = Session::open_held(
                &page_dir(&self.project_dir, page),
                &self.project_dir,
                self.root.borrow(),
            )?;
            let result = f(&mut session);
            // The next step reads this history again, and adopts what it has.
            self.unsettled |= result.as_ref().is_err_and(is_uncertain);
            result
        }
    }

    /// The entries that start the journal, the first time a project gets a
    /// page change.
    fn first_entries(&self, now: Option<u64>) -> Vec<PageJournalEntry> {
        let root = self.root_id().clone();
        // The root page's undo steps so far become the first project steps,
        // so that undo after the first new page still reaches them.
        let imported: Vec<(u64, crate::history::JournalEntry)> = {
            let history = self.root.borrow().history();
            (1..=history.position())
                .filter_map(|position| {
                    history
                        .entries()
                        .iter()
                        .rev()
                        .find(|e| e.position == position && !e.operations().is_empty())
                        .map(|e| (position, e.clone()))
                })
                .collect()
        };
        let state = state_of(&root, self.root.borrow().history());
        let mut entries = vec![PageJournalEntry {
            transaction: TransactionId::new("txn_base_0"),
            position: 0,
            pages: vec![root.clone()],
            actor: Actor::new(crate::history::ActorKind::Human),
            recorded_at: now,
            kind: PageEntryKind::Base,
            // With no step to import, the base says where the root history
            // stands: it can hold steps that were all undone.
            page_state: imported.is_empty().then(|| state.clone()),
        }];
        let last = imported.len();
        for (count, (position, entry)) in imported.into_iter().enumerate() {
            entries.push(PageJournalEntry {
                transaction: TransactionId::new(format!(
                    "txn_imported_{}",
                    entry.transaction.as_str().trim_start_matches("txn_")
                )),
                position,
                pages: vec![root.clone()],
                actor: entry.actor,
                recorded_at: entry.recorded_at,
                kind: PageEntryKind::PageEdit {
                    page: root.clone(),
                    page_transaction: entry.transaction,
                    page_position: position,
                },
                // Only the newest step says where the root history stands.
                page_state: (count + 1 == last).then(|| state.clone()),
            });
        }
        entries
    }

    fn commit_structure(
        &mut self,
        label: &str,
        pages: Vec<DocumentId>,
        actor: &Actor,
        now: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<TransactionId, PagesError> {
        self.settle()?;
        let start = if self.journal.is_empty() {
            self.first_entries(now)
        } else {
            Vec::new()
        };
        let position = start.last().map_or(self.position(), |entry| entry.position) + 1;
        let transaction = TransactionId::generate(ids);
        let entry = PageJournalEntry {
            transaction: transaction.clone(),
            position,
            pages,
            actor: actor.clone(),
            recorded_at: now,
            kind: PageEntryKind::Structure {
                label: label.to_owned(),
            },
            page_state: None,
        };
        if start.is_empty() {
            self.commit_step(entry)?;
        } else {
            // The imported steps and this change, or nothing. With only a
            // part of them, the rest of the undo and redo steps are lost.
            let mut entries = start;
            let pages = entry.pages.clone();
            entries.push(entry);
            let path = self.journal_path();
            self.file = JournalFile::made(rewrite_journal(&path, &entries)?);
            self.layer_pages = None;
            step("page-journal-appended")?;
            if let Err(error) = self.write_index_of(&pages, position) {
                if matches!(error, PagesError::Interrupted(_)) {
                    return Err(error);
                }
                self.take_back(error).inspect_err(|error| {
                    // The project had no journal. An empty one is the same.
                    if !is_uncertain(error) && !is_changed(error) {
                        let _ = std::fs::remove_file(&path);
                    }
                })?;
            }
            self.journal = entries;
            self.publish(pages, position)?;
        }
        Ok(transaction)
    }

    /// Appends the entry of a step and publishes its page list.
    ///
    /// When that fails, the step is refused, and its entry goes out of the
    /// journal again. A step that is already in the history of a page stands:
    /// see [`ProjectPages::append_page_step`].
    fn commit_step(&mut self, entry: PageJournalEntry) -> Result<(), PagesError> {
        let (pages, position) = (entry.pages.clone(), entry.position);
        if entry.page_state.is_some() {
            self.append_page_step(entry);
            step("page-journal-appended")?;
            // The page list did not change.
            return self.publish(pages, position);
        }
        self.append(entry).map_err(|error| match error {
            AppendError::Uncertain(source) => uncertain(source),
            refused => self.append_error(refused),
        })?;
        step("page-journal-appended")?;
        if let Err(error) = self.write_index_of(&pages, position) {
            if matches!(error, PagesError::Interrupted(_)) {
                return Err(error);
            }
            // If the entry stays, the step stands. The next open writes the
            // index from the journal.
            if let Err(error) = self.take_back(error) {
                self.journal.pop();
                return Err(error);
            }
        }
        self.publish(pages, position)
    }

    /// Appends the entry of a step that the history of a page already has.
    ///
    /// Without the entry, the project is as after a stop at this place: the
    /// next step or the next open adopts the step of the page.
    fn append_page_step(&mut self, entry: PageJournalEntry) {
        if self.append(entry).is_err() {
            self.unsettled = true;
        }
    }

    /// [`JournalFile::take_back`], as an answer: `Ok` when the entry stays.
    fn take_back(&mut self, error: PagesError) -> Result<(), PagesError> {
        match self.file.take_back(&self.journal_path()) {
            Fate::Stays => Ok(()),
            Fate::Gone => Err(error),
            Fate::Changed => Err(HistoryError::Changed.into()),
            Fate::Unknown(source) => Err(uncertain(source)),
        }
    }

    /// Completes both journals after a write that did not work. Without it,
    /// no step is made.
    fn settle(&mut self) -> Result<(), PagesError> {
        self.root.borrow_mut().settle()?;
        let path = self.journal_path();
        let settled = self.file.settle(&path);
        settled.map_err(|e| self.append_error(e))?;
        if self.unsettled {
            self.adopt_trailing_edits()?;
            self.unsettled = false;
        }
        Ok(())
    }

    fn journal_path(&self) -> PathBuf {
        self.project_dir.join(PAGES_DIR).join(PAGE_JOURNAL_FILE)
    }

    /// Publishes the page list of a step that the journal has. The journal
    /// is the authority: the next open repairs a file that is behind it.
    fn publish(&mut self, pages: Vec<DocumentId>, position: u64) -> Result<(), PagesError> {
        let index = self.index_of(pages, position);
        if let Err(error @ PagesError::Interrupted(_)) = write_index(&self.project_dir, &index) {
            return Err(error);
        }
        // The open session can be older than the first page list.
        self.root.borrow_mut().expect_document(index.root.clone());
        self.index = Some(index);
        step("page-index-written")?;
        let _ = self.update_marker();
        Ok(())
    }

    fn write_index_of(&self, pages: &[DocumentId], position: u64) -> Result<(), PagesError> {
        write_index(&self.project_dir, &self.index_of(pages.to_vec(), position))
    }

    fn index_of(&self, pages: Vec<DocumentId>, position: u64) -> PageIndex {
        PageIndex {
            page_index_version: PAGE_INDEX_VERSION,
            root: self.root_id().clone(),
            position,
            pages,
            extra: self
                .index
                .as_ref()
                .map(|i| i.extra.clone())
                .unwrap_or_default(),
        }
    }

    fn update_marker(&mut self) -> Result<(), PagesError> {
        let Some(index) = &self.index else {
            return Ok(());
        };
        let marker = PageMarker {
            page_index_version: PAGE_INDEX_VERSION,
            pages: index.pages.clone(),
        };
        let value = serde_json::to_value(marker).ok();
        self.root.borrow_mut().set_extra(PAGE_MARKER_KEY, value)?;
        Ok(())
    }

    fn append(&mut self, entry: PageJournalEntry) -> Result<(), AppendError> {
        self.layer_pages = None;
        let mut line = serde_json::to_string(&entry).unwrap_or_default();
        line.push('\n');
        self.file.append(&self.journal_path(), &line)?;
        self.journal.push(entry);
        Ok(())
    }

    /// The error of an entry that no person asked for: a step that this
    /// project already has. No edit is uncertain then.
    fn append_error(&self, error: AppendError) -> PagesError {
        let (what, source) = match error {
            AppendError::Refused(what, source) => (what, source),
            AppendError::Changed => return HistoryError::Changed.into(),
            AppendError::Uncertain(source) => ("flushing", source),
        };
        PagesError::io(what, self.journal_path(), source)
    }

    fn find_orphans(&self) -> Result<Vec<PathBuf>, PagesError> {
        let dir = self.project_dir.join(PAGES_DIR);
        let Ok(entries) = std::fs::read_dir(&dir) else {
            return Ok(Vec::new());
        };
        let named: HashSet<&str> = self
            .journal
            .iter()
            .flat_map(|entry| entry.pages.iter().map(DocumentId::as_str))
            .collect();
        let mut orphans = Vec::new();
        for entry in entries.filter_map(Result::ok) {
            if !entry.file_type().is_ok_and(|kind| kind.is_dir()) {
                continue;
            }
            let name = entry.file_name().to_string_lossy().into_owned();
            if !named.contains(name.as_str()) {
                orphans.push(entry.path());
            }
        }
        orphans.sort();
        Ok(orphans)
    }
}

/// Copies the additional pages of `source_dir` into the new project at
/// `target_dir`, with fresh ids, after [`crate::copy::duplicate`] made its
/// root page. Does nothing for a project without a page index.
///
/// The page order is kept. A page removed from the list is not copied,
/// except the root page, which every project has.
pub fn duplicate_pages(
    source_dir: &Path,
    target_dir: &Path,
    now: Option<u64>,
    ids: &mut dyn IdSource,
) -> Result<(), PagesError> {
    duplicate_named_pages(source_dir, target_dir, None, now, ids)
}

/// [`duplicate_pages`] for a copy with a new name. `names` has the name of the
/// source and the one of the copy: a page that has the name of its project
/// gets the new one. A page with a name of its own, or without a name, keeps
/// it.
pub(crate) fn duplicate_named_pages(
    source_dir: &Path,
    target_dir: &Path,
    names: Option<(&str, &str)>,
    now: Option<u64>,
    ids: &mut dyn IdSource,
) -> Result<(), PagesError> {
    let source_root = storage::load(source_dir)?.id;
    let Some(index) = committed_index(source_dir, &source_root)? else {
        return Ok(());
    };
    let mut target = ProjectPages::open(target_dir, now)?;
    let new_root = target.root_id().clone();
    let mut copies = Vec::new();
    let mut order = Vec::new();
    for page in &index.pages {
        if *page == source_root {
            order.push(new_root.clone());
            continue;
        }
        let (document, _) = load_page(source_dir, page)?;
        let mut copy = crate::copy::duplicate_document(&document, ids)?;
        copy.extra.remove(PAGE_MARKER_KEY);
        if let Some((_, new)) = names.filter(|(old, _)| copy.name.as_deref() == Some(*old)) {
            copy.name = Some(new.to_owned());
        }
        crate::copy::copy_assets(&copy, source_dir, target_dir)?;
        order.push(copy.id.clone());
        copies.push(copy);
    }
    let actor = Actor::named(crate::history::ActorKind::Human, "duplicate");
    target.insert_documents(1, copies, &actor, now, ids)?;
    let current = target.pages();
    if current != order {
        // Insert put the copies after the root page; the source order may
        // differ (the root page moved or was removed). Set it in one step,
        // then start the history of the copy from that state.
        target.commit_structure("copyOrder", order, &actor, now, ids)?;
    }
    target.rebase(now)
}

impl<R: BorrowMut<Session>> ProjectPages<R> {
    /// Replaces the project journal with one base entry at the current state.
    /// For a new copy: its history starts empty, like a duplicated root page.
    fn rebase(&mut self, now: Option<u64>) -> Result<(), PagesError> {
        let pages = self.pages();
        let base = PageJournalEntry {
            transaction: TransactionId::new("txn_base_0"),
            position: 0,
            pages: pages.clone(),
            actor: Actor::new(crate::history::ActorKind::Human),
            recorded_at: now,
            kind: PageEntryKind::Base,
            page_state: None,
        };
        let path = self.project_dir.join(PAGES_DIR).join(PAGE_JOURNAL_FILE);
        rewrite_journal(&path, std::slice::from_ref(&base))?;
        self.journal = vec![base];
        self.publish(pages, 0)
    }
}

/// Copies the page index, the page folders and their assets into an export
/// copy made by [`crate::copy::export_copy`]. Ids stay the same. With
/// `history`, the project journal and every page it names are copied, so the
/// copy can still undo; without it, only the current pages, and the copy
/// starts a new journal when it is first opened. Answers the files written,
/// relative to `target_dir`.
pub fn export_pages(
    source_dir: &Path,
    target_dir: &Path,
    history: bool,
) -> Result<Vec<String>, PagesError> {
    let root = storage::load(source_dir)?.id;
    let Some(mut index) = committed_index(source_dir, &root)? else {
        return Ok(Vec::new());
    };
    let journal_path = source_dir.join(PAGES_DIR).join(PAGE_JOURNAL_FILE);
    let (journal, _) = read_journal(&journal_path)?;
    let mut pages: Vec<DocumentId> = index.pages.clone();
    if history {
        for entry in &journal {
            for page in &entry.pages {
                if !pages.contains(page) {
                    pages.push(page.clone());
                }
            }
        }
    }
    let mut written = Vec::new();
    for page in pages.iter().filter(|p| **p != index.root) {
        let from = page_dir(source_dir, page);
        let to = page_dir(target_dir, page);
        let (document, _) = load_page(source_dir, page)?;
        std::fs::create_dir_all(&to).map_err(|e| PagesError::io("creating", &to, e))?;
        if history {
            // Its history comes with it and repairs an interrupted save.
            std::fs::copy(from.join(DOCUMENT_FILE), to.join(DOCUMENT_FILE))
                .map_err(|e| PagesError::io("copying", from.join(DOCUMENT_FILE), e))?;
        } else {
            storage::save_page(&document, &to)?;
        }
        written.push(format!("{PAGES_DIR}/{}/{DOCUMENT_FILE}", page.as_str()));
        crate::copy::copy_assets(&document, source_dir, target_dir)?;
        for asset in &document.assets {
            written.push(format!("{}/{}", storage::ASSETS_DIR, asset.path));
        }
        if history {
            crate::copy::copy_tree(
                source_dir,
                target_dir,
                &Path::new(PAGES_DIR)
                    .join(page.as_str())
                    .join(crate::history::HISTORY_DIR),
                &mut written,
            )?;
        }
    }
    if history {
        if journal_path.is_file() {
            std::fs::create_dir_all(target_dir.join(PAGES_DIR))
                .map_err(|e| PagesError::io("creating", target_dir.join(PAGES_DIR), e))?;
            std::fs::copy(
                &journal_path,
                target_dir.join(PAGES_DIR).join(PAGE_JOURNAL_FILE),
            )
            .map_err(|e| PagesError::io("copying", &journal_path, e))?;
            written.push(format!("{PAGES_DIR}/{PAGE_JOURNAL_FILE}"));
        }
    } else {
        index.position = 0;
    }
    write_index(target_dir, &index)?;
    written.push(PAGE_INDEX_FILE.to_owned());
    Ok(written)
}

#[cfg(test)]
#[path = "pages/tests.rs"]
mod tests;
