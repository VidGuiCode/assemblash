//! History: an append-only journal, periodic snapshots, and undo.
//!
//! The journal is `history/journal.jsonl` — one JSON object per line, never
//! rewritten. That shape is deliberate (PRD §10.5): it is the audit trail, so
//! it must be greppable by a human, appendable without rewriting anything a
//! crash could truncate, and impossible for a later edit to quietly revise.
//!
//! # Positions, not line numbers
//!
//! Every entry records the *logical position* of the document after it: 1
//! after the first operation, 2 after the second. Undo moves the position
//! back; a new operation after an undo writes the position it replaces. So a
//! position can appear twice in the file, and **the last entry wins** — the
//! earlier one stays as history of what was undone.
//!
//! The current position is the position of the last entry. The furthest
//! position that can be redone to is the position of the last *applied*
//! entry, which is why a new operation after an undo makes the old redo tail
//! unreachable without anything being deleted.
//!
//! # Undo is replay, not inversion
//!
//! Rebuilding a state means taking the nearest snapshot at or before it and
//! replaying operations forward. Inverse operations would be cheaper and
//! would drift; the exit test for this milestone is that undo produces a
//! byte-identical document, and replay is the only way to promise that.

use std::collections::BTreeMap;
use std::io::Write as _;
use std::path::{Path, PathBuf};

use schemars::JsonSchema;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};

use crate::document::Document;
use crate::ids::{DocumentId, IdSource, TransactionId};
use crate::ops::{OpError, OpOutcome, Operation};

/// Directory holding history, inside a project.
pub const HISTORY_DIR: &str = "history";

/// The append-only journal file, inside [`HISTORY_DIR`].
pub const JOURNAL_FILE: &str = "journal.jsonl";

/// Replay semantics for new operations with authoritative text-run behavior.
pub const STYLED_RUNS_SEMANTICS: &str = "styledRunsV1";

/// Directory of snapshots, inside [`HISTORY_DIR`].
pub const SNAPSHOTS_DIR: &str = "snapshots";

/// Index associating cache files with the operation state they contain.
const SNAPSHOT_INDEX_FILE: &str = "cache-index.json";
const SNAPSHOT_ASSOCIATION_SUFFIX: &str = ".association.json";

/// How many operations may pass before a snapshot is written.
///
/// Replay is fast and documents are small, so this trades a little disk for a
/// bounded rebuild.
const SNAPSHOT_INTERVAL: u64 = 20;

/// Who performed a mutation (PRD §10.5).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub enum ActorKind {
    /// A person, working directly.
    Human,
    /// An AI agent, usually over MCP.
    Agent,
    /// An automated script or batch job.
    Script,
    /// A provider or downstream adapter.
    Adapter,
}

/// Who performed a mutation, and optionally which one.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Actor {
    /// The kind of actor.
    pub kind: ActorKind,
    /// Which one, when the caller knows: a client name, a script name.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub detail: Option<String>,
}

impl Actor {
    /// An actor of the given kind, unnamed.
    pub fn new(kind: ActorKind) -> Self {
        Self { kind, detail: None }
    }

    /// An actor of the given kind, named.
    pub fn named(kind: ActorKind, detail: impl Into<String>) -> Self {
        Self {
            kind,
            detail: Some(detail.into()),
        }
    }
}

/// What one journal entry records.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(tag = "kind", rename_all = "camelCase")]
#[non_exhaustive]
pub enum EntryKind {
    /// An operation was applied.
    Applied {
        /// What was asked for.
        ///
        /// Boxed because a create operation carries a whole layer request,
        /// which would otherwise make every undo entry as large as the
        /// largest operation.
        operation: Box<Operation>,
        /// What it did.
        outcome: OpOutcome,
    },
    /// Several ordinary operations applied as one user-visible transaction.
    ///
    /// The operation API remains the only mutation language. This wrapper is
    /// journal metadata: replay runs the stored operations in order, while
    /// undo moves back one logical position for the whole command.
    BatchApplied {
        /// Human-readable description shown by history clients.
        label: String,
        /// The validated operations, in execution order.
        operations: Vec<Operation>,
        /// Their aggregate result.
        outcome: OpOutcome,
    },
    /// The document was moved back to an earlier position.
    Undone {
        /// The transaction that was undone.
        ///
        /// Named `target` rather than `transaction` because this variant is
        /// flattened into [`JournalEntry`], which has a `transaction` of its
        /// own — two fields of the same name would write a duplicate key and
        /// make the line unreadable.
        target: TransactionId,
    },
    /// The document was moved forward again.
    Redone {
        /// The transaction that was redone. See [`EntryKind::Undone`] for why
        /// it is not called `transaction`.
        target: TransactionId,
    },
}

/// One line of the journal.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct JournalEntry {
    /// Id of this transaction, so a write can be undone by id (FR-13).
    pub transaction: TransactionId,
    /// Logical position of the document after this entry.
    pub position: u64,
    /// Who did it (PRD §10.5).
    pub actor: Actor,
    /// When, in milliseconds since the Unix epoch, if the caller recorded it.
    ///
    /// Supplied by the caller rather than read from a clock here: the same
    /// reason the renderer takes its timestamp as an argument, so that a test
    /// can produce the same journal twice.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub recorded_at: Option<u64>,
    /// Operation behavior used by this writer. Omission selects legacy behavior.
    /// Unsupported markers receive a typed error before replay or snapshot selection.
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "read_semantics"
    )]
    pub operation_semantics: Option<serde_json::Value>,
    /// What happened.
    #[serde(flatten)]
    pub kind: EntryKind,
}

impl JournalEntry {
    fn semantics(&self) -> Result<crate::ops::OperationSemantics, HistoryError> {
        operation_semantics(
            self.operation_semantics.as_ref(),
            Some(self.transaction.clone()),
        )
    }
    /// The operation, if this entry applied one.
    pub fn operation(&self) -> Option<&Operation> {
        match &self.kind {
            EntryKind::Applied { operation, .. } => Some(operation),
            _ => None,
        }
    }

    /// The operations applied by this entry, if it is a mutation.
    pub fn operations(&self) -> &[Operation] {
        match &self.kind {
            EntryKind::Applied { operation, .. } => std::slice::from_ref(operation.as_ref()),
            EntryKind::BatchApplied { operations, .. } => operations,
            _ => &[],
        }
    }

    fn is_applied(&self) -> bool {
        !self.operations().is_empty()
    }
}

fn read_semantics<'de, D: serde::Deserializer<'de>>(
    deserializer: D,
) -> Result<Option<serde_json::Value>, D::Error> {
    serde_json::Value::deserialize(deserializer).map(Some)
}

fn operation_semantics(
    marker: Option<&serde_json::Value>,
    transaction: Option<TransactionId>,
) -> Result<crate::ops::OperationSemantics, HistoryError> {
    match marker {
        None => Ok(crate::ops::OperationSemantics::Legacy),
        Some(serde_json::Value::String(marker)) if marker == STYLED_RUNS_SEMANTICS => {
            Ok(crate::ops::OperationSemantics::StyledRunsV1)
        }
        Some(marker) => Err(HistoryError::UnsupportedOperationSemantics {
            transaction,
            marker: marker.clone(),
        }),
    }
}

fn transaction_prefix(transaction: &Option<TransactionId>) -> String {
    transaction.as_ref().map_or_else(
        || "journal entry ".into(),
        |id| format!("transaction {id} "),
    )
}

/// Something that went wrong reading or writing history.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum HistoryError {
    /// This build cannot replay the behavior named by a journal entry.
    #[error(
        "{}uses unsupported operation semantics {marker}",
        transaction_prefix(transaction)
    )]
    UnsupportedOperationSemantics {
        /// The entry that names the unsupported behavior, when its id is present.
        transaction: Option<TransactionId>,
        /// Exact marker supplied by the writer.
        marker: serde_json::Value,
    },
    /// A history file could not be read or written.
    #[error("{operation} {}: {source}", crate::storage::shown(.path))]
    Io {
        /// What was being attempted.
        operation: &'static str,
        /// File involved.
        path: PathBuf,
        /// Underlying cause.
        source: std::io::Error,
    },

    /// A journal line that is not the last one is unreadable.
    ///
    /// The last line is allowed to be a fragment — that is what a crash
    /// during an append looks like, and it is recovered from. A broken line
    /// in the middle means the file was damaged some other way, and guessing
    /// would be worse than stopping.
    #[error("{} line {line} is corrupt: {source}", crate::storage::shown(.path))]
    CorruptJournal {
        /// File involved.
        path: PathBuf,
        /// 1-based line number.
        line: usize,
        /// Underlying cause.
        source: serde_json::Error,
    },

    /// A snapshot file could not be read.
    #[error("snapshot {} is unreadable: {source}", crate::storage::shown(.path))]
    CorruptSnapshot {
        /// File involved.
        path: PathBuf,
        /// Underlying cause.
        source: serde_json::Error,
    },

    /// The cache index could not be read.
    #[error("snapshot index {} is corrupt: {source}", crate::storage::shown(.path))]
    CorruptSnapshotIndex {
        /// File involved.
        path: PathBuf,
        /// Underlying cause.
        source: serde_json::Error,
    },

    /// A snapshot could belong to an abandoned branch without its metadata.
    #[error("snapshot {path} at position {position} has no reliable journal association")]
    UnassociatedSnapshot {
        /// The document position represented by the snapshot.
        position: u64,
        /// The snapshot whose branch cannot be identified.
        path: PathBuf,
    },

    /// The history of a page leads to the document of another page; see
    /// [`History::expect_document`].
    #[error("the history of page {page} holds the document of page {found}")]
    WrongDocument {
        /// The page of this history.
        page: DocumentId,
        /// The id in the rebuilt document.
        found: DocumentId,
    },

    /// History refers to a position with no snapshot at or before it.
    #[error("cannot rebuild position {position}: no snapshot at or before it")]
    NoBaseSnapshot {
        /// The position that was asked for.
        position: u64,
    },

    /// Replaying a recorded operation failed.
    ///
    /// This means the journal and the snapshots disagree, which is a bug or a
    /// damaged project — not something a caller did wrong.
    #[error("replaying transaction {transaction} failed: {source}")]
    ReplayFailed {
        /// The entry that would not replay.
        transaction: TransactionId,
        /// Why.
        source: OpError,
    },

    /// There is nothing to undo.
    #[error("nothing to undo")]
    NothingToUndo,

    /// There is nothing to redo.
    #[error("nothing to redo")]
    NothingToRedo,
}

/// Internal metadata for a derived snapshot file.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SnapshotAssociation {
    /// The applied transaction represented at this position, or `None` for
    /// the base state.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    transaction: Option<TransactionId>,
    /// Hash of the exact snapshot bytes. A mismatch means an older writer
    /// replaced the file, so the association is treated as legacy.
    sha256: String,
}

impl HistoryError {
    fn io(operation: &'static str, path: impl Into<PathBuf>, source: std::io::Error) -> Self {
        Self::Io {
            operation,
            path: path.into(),
            source,
        }
    }
}

/// The history of one project.
#[derive(Debug)]
pub struct History {
    dir: PathBuf,
    entries: Vec<JournalEntry>,
    /// Highest applied position in the journal, including abandoned redo tails.
    max_applied_position: u64,
    /// The document of this history, when it is a page of a project.
    document: Option<DocumentId>,
    /// The length of the journal before its newest entry, while that entry can
    /// still be taken back.
    before_last: Option<u64>,
    /// A length that the journal file must be cut back to before the next
    /// entry: an earlier cut did not work.
    unsettled: Option<u64>,
}

/// A snapshot that is written and flushed beside its place.
struct PreparedSnapshot {
    position: u64,
    temporary: PathBuf,
    path: PathBuf,
    association: SnapshotAssociation,
}

impl History {
    /// Opens, or starts, the history of a project.
    ///
    /// A project with no history directory — one written by an older build —
    /// opens with an empty history rather than failing.
    pub fn open(project_dir: &Path) -> Result<Self, HistoryError> {
        let dir = project_dir.join(HISTORY_DIR);
        let entries = read_journal(&dir.join(JOURNAL_FILE))?;
        let max_applied_position = entries
            .iter()
            .filter(|entry| entry.is_applied())
            .map(|entry| entry.position)
            .max()
            .unwrap_or(0);
        Ok(Self {
            dir,
            entries,
            max_applied_position,
            document: None,
            before_last: None,
            unsettled: None,
        })
    }

    /// Names the page that this history belongs to.
    ///
    /// No operation gives a document another id. So a rebuild that gives
    /// another one read a file of another page, which a person or a program
    /// put here. From now on [`History::rebuild`] refuses it. Every state
    /// that comes out of a history comes from there, and an undo or a redo
    /// rebuilds before it writes.
    pub(crate) fn expect_document(&mut self, document: DocumentId) {
        self.document = Some(document);
    }

    /// Every entry, in the order they were written.
    pub fn entries(&self) -> &[JournalEntry] {
        &self.entries
    }

    /// Logical position of the document as history has it.
    pub fn position(&self) -> u64 {
        self.entries.last().map_or(0, |entry| entry.position)
    }

    /// The furthest position that could be redone to.
    ///
    /// The last *applied* entry, which is why an operation applied after an
    /// undo puts the old redo tail out of reach without deleting anything.
    pub fn head(&self) -> u64 {
        self.entries
            .iter()
            .rev()
            .find(|entry| entry.is_applied())
            .map_or(0, |entry| entry.position)
    }

    /// Whether there is anything to undo.
    pub fn can_undo(&self) -> bool {
        self.position() > 0
    }

    /// Whether there is anything to redo.
    pub fn can_redo(&self) -> bool {
        self.position() < self.head()
    }

    /// The entry that produced the current position, if any.
    pub fn current_transaction(&self) -> Option<&JournalEntry> {
        self.effective(self.position())
    }

    /// The last applied entry at a position — later entries replace earlier
    /// ones, which is how a branch after an undo works.
    fn effective(&self, position: u64) -> Option<&JournalEntry> {
        self.entries
            .iter()
            .rev()
            .find(|entry| entry.position == position && entry.is_applied())
    }

    /// Records that an operation was applied, and snapshots when due.
    pub fn record_applied(
        &mut self,
        operation: &Operation,
        outcome: &OpOutcome,
        (before, document): (&Document, &Document),
        actor: &Actor,
        recorded_at: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<TransactionId, HistoryError> {
        let position = self.position() + 1;
        let transaction = TransactionId::generate(ids);
        let entry = JournalEntry {
            transaction: transaction.clone(),
            position,
            actor: actor.clone(),
            recorded_at,
            operation_semantics: Some(serde_json::Value::String(STYLED_RUNS_SEMANTICS.into())),
            kind: EntryKind::Applied {
                operation: Box::new(operation.clone()),
                outcome: outcome.clone(),
            },
        };
        self.associate_branch_snapshots(position)?;
        let snapshot = snapshot_is_due(position, before, document).then_some(document);
        self.commit(entry, snapshot)?;
        Ok(transaction)
    }

    /// Records a validated sequence as one logical history position.
    pub fn record_applied_batch(
        &mut self,
        batch: (&str, &[Operation]),
        outcome: &OpOutcome,
        (before, document): (&Document, &Document),
        actor: &Actor,
        recorded_at: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<TransactionId, HistoryError> {
        let position = self.position() + 1;
        let transaction = TransactionId::generate(ids);
        self.associate_branch_snapshots(position)?;
        let snapshot = snapshot_is_due(position, before, document).then_some(document);
        let entry = JournalEntry {
            transaction: transaction.clone(),
            position,
            actor: actor.clone(),
            recorded_at,
            operation_semantics: Some(serde_json::Value::String(STYLED_RUNS_SEMANTICS.into())),
            kind: EntryKind::BatchApplied {
                label: batch.0.to_owned(),
                operations: batch.1.to_vec(),
                outcome: outcome.clone(),
            },
        };
        self.commit(entry, snapshot)?;
        Ok(transaction)
    }

    /// Writes an entry, and the snapshot of its result when there is one.
    ///
    /// The steps, and what a failure or a stop at each one leaves:
    ///
    /// 1. The snapshot goes to a temporary file, and its hash to the index.
    ///    Nothing reads them for another entry, because no entry has this
    ///    transaction yet.
    /// 2. The entry goes to the journal. From here on, a stop keeps the edit:
    ///    the next open rebuilds the document.
    /// 3. The snapshot takes its place.
    ///
    /// A failure is a refusal: the journal is cut back to its old length. The
    /// caller saves the document next, and calls [`History::take_back`] when
    /// that fails. When the journal cannot be cut back, the entry stands, so
    /// the edit is not refused.
    fn commit(
        &mut self,
        entry: JournalEntry,
        snapshot: Option<&Document>,
    ) -> Result<(), HistoryError> {
        self.settle()?;
        let position = entry.position;
        let transaction = if entry.is_applied() {
            Some(entry.transaction.clone())
        } else {
            self.transaction_at(position).cloned()
        };
        let prepared = snapshot
            .map(|document| self.prepare_snapshot(position, transaction, document))
            .transpose()?
            .flatten();
        crate::crash_point("snapshot-prepared");
        if let Err(error) = self.append(entry) {
            discard(prepared.as_ref());
            return Err(error);
        }
        let Some(prepared) = prepared else {
            return Ok(());
        };
        crate::crash_point("before-snapshot");
        if let Err(error) = self.install_snapshot(&prepared) {
            discard(Some(&prepared));
            if self.take_back() {
                return Err(error);
            }
        }
        crate::crash_point("snapshot-installed");
        Ok(())
    }

    /// Takes the newest entry out of the journal, because the edit is refused
    /// after all. Answers `false` when the entry had to stay: then the edit
    /// stands, and the caller must not refuse it.
    ///
    /// A snapshot of the entry can stay in its place. No rebuild uses it,
    /// because it names a transaction that the journal does not have.
    pub(crate) fn take_back(&mut self) -> bool {
        let Some(length) = self.before_last.take() else {
            return false;
        };
        if !self.cut(length) {
            return false;
        }
        self.entries.pop();
        self.max_applied_position = self
            .entries
            .iter()
            .filter(|entry| entry.is_applied())
            .map(|entry| entry.position)
            .max()
            .unwrap_or(0);
        true
    }

    /// Cuts the journal file. `true` when the file has that length now. When
    /// the cut is not flushed to the disk, the next entry does it again.
    fn cut(&mut self, length: u64) -> bool {
        let path = self.dir.join(JOURNAL_FILE);
        let cut = cut_file(&path, length);
        if cut.is_err() {
            self.unsettled = Some(length);
        }
        let shorter =
            cut.is_ok() || std::fs::metadata(&path).is_ok_and(|metadata| metadata.len() == length);
        if !shorter {
            self.unsettled = None;
        }
        shorter
    }

    /// Completes a cut of the journal that did not work before.
    fn settle(&mut self) -> Result<(), HistoryError> {
        if let Some(length) = self.unsettled {
            let path = self.dir.join(JOURNAL_FILE);
            cut_file(&path, length)
                .map_err(|source| HistoryError::io("repairing", &path, source))?;
            self.unsettled = None;
        }
        Ok(())
    }

    /// Whether the entry of a position sets the canvas guides.
    ///
    /// Releases 1.4.0 to 1.17.4 replay such an entry without the guides. With
    /// a snapshot of its result, no release replays it: a rebuild starts at
    /// the snapshot, or before the entry.
    fn sets_guides(&self, position: u64) -> bool {
        self.effective(position)
            .is_some_and(|entry| entry.operations().iter().any(Operation::sets_guides))
    }

    /// Writes the snapshot that an interrupted write of a guide edit did not
    /// reach. `document` is the rebuilt state of the current position.
    pub(crate) fn complete_guide_snapshot(&self, document: &Document) -> Result<(), HistoryError> {
        let position = self.position();
        if self.sets_guides(position)
            && !matches!(self.base_snapshot(position)?, Some((at, _)) if at == position)
        {
            self.write_snapshot(position, document)?;
        }
        Ok(())
    }

    /// Records the state a project starts from.
    pub fn record_base(&mut self, document: &Document) -> Result<(), HistoryError> {
        self.write_snapshot(0, document)
    }

    /// Records the document as the state at a position, replacing any
    /// snapshot already there.
    ///
    /// For a document that was edited outside the journal: history has never
    /// seen that state, so a rebuild would land on the last one it did see.
    /// Writing it down is what makes a later undo return to what the user
    /// actually last had.
    pub fn snapshot_at(&mut self, position: u64, document: &Document) -> Result<(), HistoryError> {
        self.write_snapshot(position, document)
    }

    /// Records a base snapshot if the project has none.
    ///
    /// `Session::create` writes one, but a project can arrive without ever
    /// having been through it: a directory someone assembled by hand, which
    /// FR-9 supports, or one whose `history/` was deleted. Rebuilding needs
    /// somewhere to start, so the first mutation establishes it from the state
    /// *before* that mutation — which is exactly what undoing it must return
    /// to.
    pub fn ensure_base(&mut self, document: &Document) -> Result<(), HistoryError> {
        if self.snapshots()?.is_empty() {
            self.record_base(document)?;
        }
        Ok(())
    }

    /// Moves back one position, returning the rebuilt document.
    pub fn undo(
        &mut self,
        actor: &Actor,
        recorded_at: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<(Document, TransactionId), HistoryError> {
        if !self.can_undo() {
            return Err(HistoryError::NothingToUndo);
        }
        let current = self.position();
        let undone = self
            .effective(current)
            .map(|entry| entry.transaction.clone())
            .unwrap_or_else(|| TransactionId::new("txn_unknown"));

        let target = current - 1;
        let document = self.rebuild(target)?;

        let transaction = TransactionId::generate(ids);
        let entry = JournalEntry {
            transaction: transaction.clone(),
            position: target,
            actor: actor.clone(),
            recorded_at,
            operation_semantics: None,
            kind: EntryKind::Undone { target: undone },
        };
        // Snapshot every undo and redo: it costs one small file and means a
        // rebuild never has to reason about what an undo entry meant.
        self.commit(entry, Some(&document))?;
        Ok((document, transaction))
    }

    /// Moves forward one position, returning the rebuilt document.
    pub fn redo(
        &mut self,
        actor: &Actor,
        recorded_at: Option<u64>,
        ids: &mut dyn IdSource,
    ) -> Result<(Document, TransactionId), HistoryError> {
        if !self.can_redo() {
            return Err(HistoryError::NothingToRedo);
        }
        let target = self.position() + 1;
        let document = self.rebuild(target)?;
        let redone = self
            .effective(target)
            .map(|entry| entry.transaction.clone())
            .unwrap_or_else(|| TransactionId::new("txn_unknown"));

        let transaction = TransactionId::generate(ids);
        let entry = JournalEntry {
            transaction: transaction.clone(),
            position: target,
            actor: actor.clone(),
            recorded_at,
            operation_semantics: None,
            kind: EntryKind::Redone { target: redone },
        };
        self.commit(entry, Some(&document))?;
        Ok((document, transaction))
    }

    /// Rebuilds the document as it was at a position.
    pub fn rebuild(&self, position: u64) -> Result<Document, HistoryError> {
        let (base_position, path) = self
            .base_snapshot(position)?
            .ok_or(HistoryError::NoBaseSnapshot { position })?;

        let bytes =
            std::fs::read(&path).map_err(|source| HistoryError::io("reading", &path, source))?;
        let mut document: Document =
            serde_json::from_slice(&bytes).map_err(|source| HistoryError::CorruptSnapshot {
                path: path.clone(),
                source,
            })?;

        for step in (base_position + 1)..=position {
            let Some(entry) = self.effective(step) else {
                continue;
            };
            // Replayed with the ids the journal recorded, not fresh ones: a
            // rebuilt document has to equal the original byte for byte, and
            // newly minted ids would defeat that before anything else did.
            let mut ids = ReplayIds::from_outcome(entry);
            let semantics = entry.semantics()?;
            for operation in entry.operations() {
                crate::ops::apply_with_semantics(&mut document, operation, &mut ids, semantics)
                    .map_err(|source| HistoryError::ReplayFailed {
                        transaction: entry.transaction.clone(),
                        source,
                    })?;
            }
        }

        if let Some(page) = self.document.as_ref().filter(|id| **id != document.id) {
            return Err(HistoryError::WrongDocument {
                page: page.clone(),
                found: document.id,
            });
        }
        document.version = position;
        Ok(document)
    }

    /// The transaction that gave the state at `position`, applied or undone.
    pub(crate) fn transaction_at(&self, position: u64) -> Option<&TransactionId> {
        self.effective(position).map(|entry| &entry.transaction)
    }

    fn append(&mut self, entry: JournalEntry) -> Result<(), HistoryError> {
        let path = self.dir.join(JOURNAL_FILE);
        if let Some(parent) = path.parent() {
            std::fs::create_dir_all(parent)
                .map_err(|source| HistoryError::io("creating", parent, source))?;
        }
        let mut line = serde_json::to_string(&entry).unwrap_or_default();
        line.push('\n');

        self.before_last = None;
        end_last_line(&path).map_err(|source| HistoryError::io("repairing", &path, source))?;
        let mut file = std::fs::OpenOptions::new()
            .create(true)
            .append(true)
            .open(&path)
            .map_err(|source| HistoryError::io("opening", &path, source))?;
        let length = file
            .metadata()
            .map_err(|source| HistoryError::io("reading", &path, source))?
            .len();
        // Flushed to disk before the caller is told it happened: a journal
        // that lives only in the page cache is not an audit trail.
        let written = write_line(&mut file, line.as_bytes())
            .and_then(|()| file.sync_all())
            .map_err(|source| HistoryError::io("appending to", &path, source));
        drop(file);
        if let Err(error) = written {
            // The line can be there in part, or in full but not flushed. If
            // it cannot go now, it goes before the next entry.
            if cut_file(&path, length).is_err() {
                self.unsettled = Some(length);
            }
            return Err(error);
        }
        self.before_last = Some(length);

        if entry.is_applied() {
            self.max_applied_position = self.max_applied_position.max(entry.position);
        }
        self.entries.push(entry);
        Ok(())
    }

    /// Associates legacy cache files with the current branch before replacing
    /// one of their positions. The cache files remain available if the append
    /// fails. After a successful append, rebuild rejects a file when its
    /// transaction no longer matches the journal's effective entry.
    fn associate_branch_snapshots(&self, position: u64) -> Result<(), HistoryError> {
        if self.max_applied_position < position {
            return Ok(());
        }

        let snapshots = self.snapshots()?;
        if snapshots.range(position..).next().is_none() {
            return Ok(());
        }

        let mut index = self.read_snapshot_index()?;
        let mut changed = false;
        for (snapshot_position, path) in snapshots.range(position..) {
            let bytes =
                std::fs::read(path).map_err(|source| HistoryError::io("reading", path, source))?;
            let sha256 = snapshot_hash(&bytes);
            let association = self.snapshot_association(&index, *snapshot_position, &sha256)?;
            if let Some(association) = association.filter(|value| value.sha256 == sha256) {
                self.write_snapshot_association(*snapshot_position, &association)?;
                if index.get(snapshot_position) != Some(&association) {
                    index.insert(*snapshot_position, association);
                    changed = true;
                }
                continue;
            }
            if !self.legacy_snapshot_is_unambiguous(*snapshot_position) {
                return Err(HistoryError::UnassociatedSnapshot {
                    position: *snapshot_position,
                    path: path.clone(),
                });
            }

            let transaction = self
                .effective(*snapshot_position)
                .map(|entry| entry.transaction.clone());
            let association = SnapshotAssociation {
                transaction,
                sha256,
            };
            self.write_snapshot_association(*snapshot_position, &association)?;
            index.insert(*snapshot_position, association);
            changed = true;
        }

        if changed {
            self.write_snapshot_index(&index)?;
        }
        Ok(())
    }

    fn read_snapshot_index(&self) -> Result<BTreeMap<u64, SnapshotAssociation>, HistoryError> {
        let path = self.dir.join(SNAPSHOTS_DIR).join(SNAPSHOT_INDEX_FILE);
        match std::fs::read(&path) {
            Ok(bytes) => Ok(serde_json::from_slice(&bytes).unwrap_or_default()),
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => Ok(BTreeMap::new()),
            Err(source) => Err(HistoryError::io("reading", &path, source)),
        }
    }

    fn snapshot_association(
        &self,
        index: &BTreeMap<u64, SnapshotAssociation>,
        position: u64,
        sha256: &str,
    ) -> Result<Option<SnapshotAssociation>, HistoryError> {
        let central = index.get(&position);
        let current = self.effective(position).map(|entry| &entry.transaction);
        if central
            .is_some_and(|value| value.sha256 == sha256 && value.transaction.as_ref() == current)
        {
            return Ok(central.cloned());
        }
        let path = self
            .dir
            .join(SNAPSHOTS_DIR)
            .join(format!("{position:012}{SNAPSHOT_ASSOCIATION_SUFFIX}"));
        let sidecar = match std::fs::read(&path) {
            Ok(bytes) => serde_json::from_slice::<SnapshotAssociation>(&bytes).ok(),
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => None,
            Err(source) => return Err(HistoryError::io("reading", &path, source)),
        };
        // Prefer metadata that matches the actual file when sync delivers
        // the combined index and individual files in a different order.
        if sidecar.as_ref().is_some_and(|value| value.sha256 == sha256) {
            return Ok(sidecar);
        }
        Ok(central.cloned().or(sidecar))
    }

    fn write_snapshot_association(
        &self,
        position: u64,
        association: &SnapshotAssociation,
    ) -> Result<(), HistoryError> {
        let path = self
            .dir
            .join(SNAPSHOTS_DIR)
            .join(format!("{position:012}{SNAPSHOT_ASSOCIATION_SUFFIX}"));
        let json = serde_json::to_vec(association).unwrap_or_default();
        if std::fs::read(&path).is_ok_and(|current| current == json) {
            return Ok(());
        }
        write_snapshot_metadata(&path, &json)
    }

    fn write_snapshot_index(
        &self,
        index: &BTreeMap<u64, SnapshotAssociation>,
    ) -> Result<(), HistoryError> {
        let dir = self.dir.join(SNAPSHOTS_DIR);
        std::fs::create_dir_all(&dir)
            .map_err(|source| HistoryError::io("creating", &dir, source))?;
        let path = dir.join(SNAPSHOT_INDEX_FILE);
        let json = serde_json::to_vec(index).unwrap_or_default();
        write_snapshot_metadata(&path, &json)
    }

    fn write_snapshot(&self, position: u64, document: &Document) -> Result<(), HistoryError> {
        let transaction = self.transaction_at(position).cloned();
        let Some(prepared) = self.prepare_snapshot(position, transaction, document)? else {
            return Ok(());
        };
        self.install_snapshot(&prepared)
            .inspect_err(|_| discard(Some(&prepared)))
    }

    /// Writes a snapshot beside its place, and says in the index what it is.
    ///
    /// Until the snapshot takes its place, the file of an older snapshot can
    /// be there. The index names the new one then, and the file beside the
    /// older one still names that. So each release can tell, after a stop at
    /// any step, which of the two is in place.
    ///
    /// `None` when the snapshot is there already, as after most undo steps.
    fn prepare_snapshot(
        &self,
        position: u64,
        transaction: Option<TransactionId>,
        document: &Document,
    ) -> Result<Option<PreparedSnapshot>, HistoryError> {
        let dir = self.dir.join(SNAPSHOTS_DIR);
        std::fs::create_dir_all(&dir)
            .map_err(|source| HistoryError::io("creating", &dir, source))?;
        let path = dir.join(format!("{position:012}.json"));
        let mut json = serde_json::to_string(document).unwrap_or_default();
        json.push('\n');

        let association = SnapshotAssociation {
            transaction,
            sha256: snapshot_hash(json.as_bytes()),
        };
        let mut index = self.read_snapshot_index()?;
        let old = match std::fs::read(&path) {
            Ok(bytes) => {
                let sha256 = snapshot_hash(&bytes);
                self.snapshot_association(&index, position, &sha256)?
                    .filter(|old| old.sha256 == sha256)
            }
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => None,
            Err(source) => return Err(HistoryError::io("reading", &path, source)),
        };
        if old.as_ref() == Some(&association) && index.get(&position) == Some(&association) {
            return Ok(None);
        }

        let prepared = PreparedSnapshot {
            position,
            temporary: path.with_extension("json.tmp"),
            path,
            association: association.clone(),
        };
        write_and_flush(&prepared.temporary, json.as_bytes())?;
        let announced = old
            .map_or(Ok(()), |old| {
                self.write_snapshot_association(position, &old)
            })
            .and_then(|()| {
                index.insert(position, association);
                self.write_snapshot_index(&index)
            });
        if let Err(error) = announced {
            discard(Some(&prepared));
            return Err(error);
        }
        Ok(Some(prepared))
    }

    /// Moves a prepared snapshot to its place.
    fn install_snapshot(&self, prepared: &PreparedSnapshot) -> Result<(), HistoryError> {
        let path = &prepared.path;
        #[cfg(test)]
        if tests::fails(tests::Fault::Install) {
            let source = std::io::Error::other("a test stopped the rename");
            return Err(HistoryError::io("replacing", path, source));
        }
        std::fs::rename(&prepared.temporary, path)
            .map_err(|source| HistoryError::io("replacing", path, source))?;
        sync_parent_directory(path)
            .map_err(|source| HistoryError::io("flushing directory for", path, source))?;
        crate::crash_point("snapshot-renamed");
        // A second copy of what the index says already. The snapshot is good
        // without it, so a failure here does not refuse the edit.
        let _ = self.write_snapshot_association(prepared.position, &prepared.association);
        Ok(())
    }

    fn snapshots(&self) -> Result<BTreeMap<u64, PathBuf>, HistoryError> {
        let dir = self.dir.join(SNAPSHOTS_DIR);
        let mut found = BTreeMap::new();
        let entries = match std::fs::read_dir(&dir) {
            Ok(entries) => entries,
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(found),
            Err(source) => return Err(HistoryError::io("reading", &dir, source)),
        };
        for entry in entries {
            let entry = entry.map_err(|source| HistoryError::io("reading", &dir, source))?;
            let path = entry.path();
            if path.extension().and_then(|e| e.to_str()) != Some("json") {
                continue;
            }
            let Some(position) = path
                .file_stem()
                .and_then(|stem| stem.to_str())
                .and_then(|stem| stem.parse::<u64>().ok())
            else {
                continue;
            };
            found.insert(position, path);
        }
        Ok(found)
    }

    /// The newest snapshot at or before a position that a rebuild can start
    /// from. It reads the files from the newest one back, and stops at the
    /// first good one: an older snapshot has nothing more to say.
    fn base_snapshot(&self, position: u64) -> Result<Option<(u64, PathBuf)>, HistoryError> {
        let snapshots = self.snapshots()?;
        let index = self.read_snapshot_index()?;
        for (at, path) in snapshots.into_iter().rev() {
            if at > position {
                continue;
            }
            let bytes = std::fs::read(&path)
                .map_err(|source| HistoryError::io("reading", &path, source))?;
            let sha256 = snapshot_hash(&bytes);
            let association = self
                .snapshot_association(&index, at, &sha256)?
                .filter(|association| association.sha256 == sha256);
            let good = match association {
                Some(association) => association.transaction.as_ref() == self.transaction_at(at),
                None if self.legacy_snapshot_is_unambiguous(at) => true,
                // Nothing newer holds the state that a replay needs. Without
                // it, a replay could lose imported metadata or revive a branch.
                None => return Err(HistoryError::UnassociatedSnapshot { position: at, path }),
            };
            if good {
                return Ok(Some((at, path)));
            }
        }
        Ok(None)
    }

    fn legacy_snapshot_is_unambiguous(&self, position: u64) -> bool {
        let mut seen = std::collections::BTreeSet::new();
        for entry in self
            .entries
            .iter()
            .filter(|entry| entry.is_applied() && entry.position <= position)
        {
            if !seen.insert(entry.position) {
                return false;
            }
        }
        true
    }
}

/// Whether the state after an entry gets a snapshot.
fn snapshot_is_due(position: u64, before: &Document, after: &Document) -> bool {
    // On the interval, and always at position 1, so a rebuild never has to
    // start from nothing.
    position == 1
        || position.is_multiple_of(SNAPSHOT_INTERVAL)
        // Releases 1.4.0 to 1.17.4 replay the entry without the guides. With a
        // snapshot of its result, no release replays it: a rebuild starts at
        // the snapshot, or before the entry. An entry that leaves the guides
        // as they were gives them the same result.
        || before.canvas.guides != after.canvas.guides
}

/// Removes the temporary file of a snapshot that is not used. A file that
/// stays is harmless: nothing reads it, and the next one replaces it.
fn discard(prepared: Option<&PreparedSnapshot>) {
    if let Some(prepared) = prepared {
        let _ = std::fs::remove_file(&prepared.temporary);
    }
}

fn write_line(file: &mut std::fs::File, line: &[u8]) -> std::io::Result<()> {
    #[cfg(test)]
    if tests::fails(tests::Fault::HalfALine) {
        file.write_all(&line[..line.len() / 2])?;
        return Err(std::io::Error::other("a test stopped the write"));
    }
    file.write_all(line)
}

/// Cuts a file back to a length that it had, and flushes that.
fn cut_file(path: &Path, length: u64) -> std::io::Result<()> {
    #[cfg(test)]
    if tests::fails(tests::Fault::Cut) {
        return Err(std::io::Error::other("a test stopped the cut"));
    }
    let file = std::fs::OpenOptions::new().write(true).open(path)?;
    if file.metadata()?.len() > length {
        file.set_len(length)?;
    }
    file.sync_all()
}

fn write_and_flush(path: &Path, bytes: &[u8]) -> Result<(), HistoryError> {
    std::fs::write(path, bytes).map_err(|source| HistoryError::io("writing", path, source))?;
    std::fs::OpenOptions::new()
        .write(true)
        .open(path)
        .and_then(|file| file.sync_all())
        .map_err(|source| HistoryError::io("flushing", path, source))
}

fn write_snapshot_metadata(path: &Path, bytes: &[u8]) -> Result<(), HistoryError> {
    let temporary = path.with_extension("json.tmp");
    write_and_flush(&temporary, bytes)?;
    std::fs::rename(&temporary, path)
        .map_err(|source| HistoryError::io("replacing", path, source))?;
    sync_parent_directory(path)
        .map_err(|source| HistoryError::io("flushing directory for", path, source))?;
    Ok(())
}

fn snapshot_hash(bytes: &[u8]) -> String {
    let digest = Sha256::digest(bytes);
    let mut hex = String::with_capacity(7 + digest.len() * 2);
    hex.push_str("sha256:");
    for byte in digest {
        use std::fmt::Write as _;
        let _ = write!(hex, "{byte:02x}");
    }
    hex
}

/// Flushes the rename on filesystems that expose directory handles through
/// the standard library. Windows keeps the atomic rename without opening a
/// directory handle, which is not supported by `std` on that target.
fn sync_parent_directory(path: &Path) -> std::io::Result<()> {
    #[cfg(unix)]
    {
        let parent = path.parent().unwrap_or_else(|| Path::new("."));
        std::fs::File::open(parent)?.sync_all()
    }
    #[cfg(not(unix))]
    {
        let _ = path;
        Ok(())
    }
}

/// Hands back the ids an operation minted the first time it ran.
///
/// Replay has to reproduce them exactly. If it minted new ones, a rebuilt
/// document would differ from the original in every id, and undo could never
/// be byte-identical.
#[derive(Debug)]
struct ReplayIds {
    bodies: std::vec::IntoIter<String>,
}

impl ReplayIds {
    fn from_outcome(entry: &JournalEntry) -> Self {
        let bodies = match &entry.kind {
            EntryKind::Applied { outcome, .. } | EntryKind::BatchApplied { outcome, .. } => outcome
                .created
                .iter()
                .map(|id| {
                    id.as_str()
                        .split_once('_')
                        .map_or_else(|| id.to_string(), |(_, body)| body.to_owned())
                })
                .collect::<Vec<_>>(),
            _ => Vec::new(),
        };
        Self {
            bodies: bodies.into_iter(),
        }
    }
}

impl IdSource for ReplayIds {
    fn next_raw(&mut self) -> String {
        // Running out means the journal and the operation disagree about how
        // many layers were created. Returning a placeholder makes the rebuild
        // fail validation with a duplicate id, which is reported as
        // `ReplayFailed` — better than panicking inside a replay.
        self.bodies
            .next()
            .unwrap_or_else(|| "replay-id-exhausted".to_owned())
    }
}

/// Makes the journal end with a line end, so that the next entry gets a line
/// of its own. A complete last entry gets its line end. A half-written one,
/// which reading drops, is removed.
fn end_last_line(path: &Path) -> std::io::Result<()> {
    use std::io::{Read as _, Seek as _, SeekFrom};
    let mut file = match std::fs::File::open(path) {
        Ok(file) => file,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(()),
        Err(error) => return Err(error),
    };
    if file.metadata()?.len() == 0 {
        return Ok(());
    }
    // The usual case reads one byte, however long the journal is.
    let mut last = [0; 1];
    file.seek(SeekFrom::End(-1))?;
    file.read_exact(&mut last)?;
    if last == *b"\n" {
        return Ok(());
    }
    drop(file);
    let bytes = std::fs::read(path)?;
    let start = bytes
        .iter()
        .rposition(|byte| *byte == b'\n')
        .map_or(0, |at| at + 1);
    let mut file = std::fs::OpenOptions::new().write(true).open(path)?;
    if serde_json::from_slice::<JournalEntry>(&bytes[start..]).is_ok() {
        file.seek(SeekFrom::End(0))?;
        file.write_all(b"\n")
    } else {
        file.set_len(start as u64)
    }
}

/// Reads a journal, tolerating a truncated last line.
fn read_journal(path: &Path) -> Result<Vec<JournalEntry>, HistoryError> {
    let mut bytes = match std::fs::read(path) {
        Ok(bytes) => bytes,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(Vec::new()),
        Err(source) => return Err(HistoryError::io("reading", path, source)),
    };
    // A write can stop inside a character. Only the last line can be torn.
    if !bytes.ends_with(b"\n") && std::str::from_utf8(&bytes).is_err() {
        let end = bytes
            .iter()
            .rposition(|byte| *byte == b'\n')
            .map_or(0, |at| at + 1);
        bytes.truncate(end);
    }
    let text = String::from_utf8(bytes).map_err(|error| {
        let source = std::io::Error::new(std::io::ErrorKind::InvalidData, error);
        HistoryError::io("reading", path, source)
    })?;

    let lines: Vec<&str> = text.lines().collect();
    let mut entries = Vec::with_capacity(lines.len());
    let ends_cleanly = text.ends_with('\n');

    for (index, line) in lines.iter().enumerate() {
        if line.trim().is_empty() {
            continue;
        }
        match serde_json::from_str::<JournalEntry>(line) {
            Ok(entry) => {
                entry.semantics()?;
                entries.push(entry);
            }
            Err(source) => {
                // A future operation fails the typed parse. Its explicit
                // semantics give the clearer error. A complete unknown-marker
                // tail is not a partial append.
                if let Ok(raw) = serde_json::from_str::<serde_json::Value>(line) {
                    let transaction = raw
                        .get("transaction")
                        .and_then(serde_json::Value::as_str)
                        .map(TransactionId::new);
                    operation_semantics(raw.get("operationSemantics"), transaction)?;
                }
                let is_last = index + 1 == lines.len();
                // A half-written last line is what a crash mid-append looks
                // like. Dropping it takes the project back to the state
                // before that operation, which is consistent with everything
                // else on disk. Anywhere else, the file is damaged.
                if is_last && !ends_cleanly {
                    break;
                }
                return Err(HistoryError::CorruptJournal {
                    path: path.to_path_buf(),
                    line: index + 1,
                    source,
                });
            }
        }
    }
    Ok(entries)
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

    use super::*;
    use std::cell::Cell;

    /// A failure that no file on the disk can cause on each platform.
    #[derive(Debug, Clone, Copy, PartialEq, Eq)]
    pub(super) enum Fault {
        /// Half of a journal line is written.
        HalfALine,
        /// The snapshot does not get to its place.
        Install,
        /// The journal cannot be cut back.
        Cut,
    }

    thread_local! {
        static FAULTS: Cell<[Option<Fault>; 2]> = const { Cell::new([None; 2]) };
    }

    pub(super) fn fails(fault: Fault) -> bool {
        FAULTS.get().contains(&Some(fault))
    }

    fn canvas(fields: serde_json::Value) -> Operation {
        Operation::UpdateCanvas(serde_json::from_value(fields).unwrap())
    }

    fn guide(position: f64) -> Operation {
        canvas(serde_json::json!({ "guides": [{ "axis": "vertical", "position": position }] }))
    }

    fn apply(
        session: &mut crate::Session,
        operation: &Operation,
        ids: &mut crate::ids::SequentialIdSource,
    ) -> Result<(), crate::SessionError> {
        let actor = Actor::new(ActorKind::Human);
        session
            .apply(operation, &actor, None, None, ids)
            .map(|_| ())
    }

    fn with_one_guide() -> (
        tempfile::TempDir,
        crate::Session,
        crate::ids::SequentialIdSource,
    ) {
        let dir = tempfile::tempdir().unwrap();
        let mut ids = crate::ids::SequentialIdSource::new();
        let document = Document::new(&mut ids, 600.0, 800.0);
        let mut session = crate::Session::create(&dir.path().join("p"), document, None).unwrap();
        apply(&mut session, &guide(20.0), &mut ids).unwrap();
        (dir, session, ids)
    }

    /// Half a line in the journal: refused, and gone before the next entry,
    /// also when it could not be cut away at once.
    #[test]
    fn half_a_journal_line_goes_before_the_next_entry() {
        for faults in [
            [Some(Fault::HalfALine), None],
            [Some(Fault::HalfALine), Some(Fault::Cut)],
        ] {
            let (dir, mut session, mut ids) = with_one_guide();
            let path = dir.path().join("p");
            let journal = path.join(HISTORY_DIR).join(JOURNAL_FILE);
            let before = (std::fs::read(&journal).unwrap(), session.document().clone());
            FAULTS.set(faults);
            assert!(apply(&mut session, &guide(35.0), &mut ids).is_err());
            // It is still not possible to write: refused again.
            assert!(apply(&mut session, &guide(36.0), &mut ids).is_err());
            FAULTS.set([None; 2]);
            assert_eq!(session.document(), &before.1);
            assert_eq!(session.history().entries().len(), 1);
            let opened = crate::Session::open_read_only(&path).unwrap();
            assert_eq!(opened.document(), &before.1, "another reader");
            if faults[1].is_none() {
                assert_eq!(std::fs::read(&journal).unwrap(), before.0);
            }
            apply(
                &mut session,
                &canvas(serde_json::json!({ "height": 700 })),
                &mut ids,
            )
            .unwrap();
            let last = session.document().clone();
            drop(session);
            let session = crate::Session::open(&path, None).unwrap();
            assert_eq!(session.document(), &last);
            assert_eq!(session.history().entries().len(), 2);
        }
    }

    /// The document cannot be saved, and the journal cannot be cut back. The
    /// entry stands, so the edit is not refused, and the next open completes it.
    #[test]
    fn an_entry_that_cannot_be_taken_back_is_an_edit_that_was_made() {
        for fault in [None, Some(Fault::Install)] {
            let (dir, mut session, mut ids) = with_one_guide();
            let path = dir.path().join("p");
            let block = path.join("document.json.tmp");
            std::fs::create_dir_all(&block).unwrap();
            FAULTS.set([fault, Some(Fault::Cut)]);
            apply(&mut session, &guide(35.0), &mut ids).unwrap();
            FAULTS.set([None; 2]);
            std::fs::remove_dir_all(&block).unwrap();
            let after = session.document().clone();
            assert_eq!(after.version, 2);
            assert_eq!(session.history().entries().len(), 2);
            drop(session);
            let mut session = crate::Session::open(&path, None).unwrap();
            assert_eq!(session.document(), &after);
            let actor = Actor::new(ActorKind::Human);
            session.undo(&actor, None, &mut ids).unwrap();
            session.redo(&actor, None, &mut ids).unwrap();
            assert_eq!(session.document(), &after);
        }
    }

    #[test]
    fn a_snapshot_that_does_not_get_to_its_place_refuses_the_edit() {
        let (dir, mut session, mut ids) = with_one_guide();
        let journal = dir.path().join("p").join(HISTORY_DIR).join(JOURNAL_FILE);
        let before = (std::fs::read(&journal).unwrap(), session.document().clone());
        FAULTS.set([Some(Fault::Install), None]);
        assert!(apply(&mut session, &guide(35.0), &mut ids).is_err());
        FAULTS.set([None; 2]);
        assert_eq!(std::fs::read(&journal).unwrap(), before.0);
        assert_eq!(session.document(), &before.1);
        assert_eq!(session.history().head(), 1);
        apply(&mut session, &guide(40.0), &mut ids).unwrap();
        assert_eq!(session.document().version, 2);
    }

    #[test]
    fn a_missing_journal_reads_as_empty() {
        let dir = tempfile::tempdir().unwrap();
        let history = History::open(dir.path()).unwrap();
        assert_eq!(history.position(), 0);
        assert!(!history.can_undo());
        assert!(!history.can_redo());
    }

    #[test]
    fn a_truncated_last_line_is_dropped_not_fatal() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join(HISTORY_DIR).join(JOURNAL_FILE);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();

        let good = serde_json::json!({
            "transaction": "txn_1",
            "position": 1,
            "actor": { "kind": "human" },
            "kind": "undone",
            "transactionUndone": "txn_0"
        });
        let _ = good;
        // Build a real entry so the shape is whatever the type actually
        // serialises to.
        let entry = JournalEntry {
            transaction: TransactionId::new("txn_1"),
            position: 1,
            actor: Actor::new(ActorKind::Human),
            recorded_at: None,
            operation_semantics: None,
            kind: EntryKind::Undone {
                target: TransactionId::new("txn_0"),
            },
        };
        let mut text = serde_json::to_string(&entry).unwrap();
        text.push('\n');
        text.push_str("{\"transaction\":\"txn_2\",\"posi");
        std::fs::write(&path, text).unwrap();

        let history = History::open(dir.path()).unwrap();
        assert_eq!(history.entries().len(), 1);
        assert_eq!(history.position(), 1);
    }

    #[test]
    fn a_corrupt_line_in_the_middle_is_an_error() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join(HISTORY_DIR).join(JOURNAL_FILE);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(&path, "not json\n{\"also\":\"not an entry\"}\n").unwrap();

        assert!(matches!(
            History::open(dir.path()),
            Err(HistoryError::CorruptJournal { line: 1, .. })
        ));
    }
}
