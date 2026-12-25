//! Copies of a project.
//!
//! Two kinds, for two needs:
//!
//! * [`duplicate`] makes a new project from an existing one: fresh document,
//!   layer and asset ids, an empty history, the assets copied and checked
//!   against their hashes. The copy renders exactly as the source does and
//!   shares no id with it, so both can live in one workspace (1.16.0). A
//!   project with several pages is copied with all of them (1.17.1).
//! * [`export_copy`] writes a plain copy with the same ids, for a folder that
//!   is kept outside the workspace, for example in Git. It never copies the
//!   lock file. It copies every page of a multi-page project (1.17.1).

use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

use crate::document::Document;
use crate::history::HISTORY_DIR;
use crate::ids::{AssetId, DocumentId, IdSource, LayerId};
use crate::storage::{self, FolderNotFree, StorageError, ASSETS_DIR, DOCUMENT_FILE};

/// The export folder of a project. Not a document file.
pub const EXPORTS_DIR: &str = "exports";

/// The source document with fresh ids, and version 0.
///
/// Every document, layer and asset id is replaced, and every place that names
/// one of them follows: slots, a background image, image and SVG layers,
/// group children, and any key in an `extra` map that holds the id. The
/// replacement is on the serialised document, so a field this build does not
/// know follows too. Ids are long random strings, so a match is a reference.
pub fn duplicate_document(
    source: &Document,
    ids: &mut dyn IdSource,
) -> Result<Document, StorageError> {
    let mut mapping: BTreeMap<String, String> = BTreeMap::new();
    mapping.insert(
        source.id.as_str().to_owned(),
        DocumentId::generate(ids).as_str().to_owned(),
    );
    source.walk_layers(&mut |layer| {
        mapping.insert(
            layer.id.as_str().to_owned(),
            LayerId::generate(ids).as_str().to_owned(),
        );
    });
    for asset in &source.assets {
        mapping.insert(
            asset.id.as_str().to_owned(),
            AssetId::generate(ids).as_str().to_owned(),
        );
    }

    let mut value = serde_json::to_value(source).map_err(|error| malformed(&error))?;
    replace_ids(&mut value, &mapping);
    let mut copy: Document = serde_json::from_value(value).map_err(|error| malformed(&error))?;
    // A new project starts its own count, as its history does.
    copy.version = 0;
    Ok(copy)
}

/// Makes a new project at `target_dir` from the project at `source_dir`.
///
/// [`duplicate_document`], then [`copy_assets`], then a new history with the
/// copy as its base. `name` replaces the document name when given. The
/// source is only read, so a project open in another process can still be
/// copied. The target must have no project files. The copy is built in a
/// folder of its own inside the target and moved into place when it is
/// complete ([`Staging`]), so no one can open or edit half a copy. Of two
/// copies to one target at the same time one wins and the other is refused.
/// On a failure, what this copy wrote is removed again.
pub fn duplicate(
    source_dir: &Path,
    target_dir: &Path,
    name: Option<String>,
    now: Option<u64>,
    ids: &mut dyn IdSource,
) -> Result<Document, crate::SessionError> {
    let staging = Staging::claim(target_dir, now)?;
    let copy = unchanged_during(source_dir, || {
        staging.clear()?;
        duplicate_into(source_dir, &staging.dir, name.clone(), now, &mut *ids)
    })?;
    staging.publish()?;
    Ok(copy)
}

fn duplicate_into(
    source_dir: &Path,
    dir: &Path,
    name: Option<String>,
    now: Option<u64>,
    ids: &mut dyn IdSource,
) -> Result<Document, crate::SessionError> {
    let source = committed_root(source_dir)?;
    let mut copy = duplicate_document(&source, ids)?;
    if name.is_some() {
        copy.name.clone_from(&name);
    }
    copy_assets(&copy, source_dir, dir)?;
    // The session, and with it the lock, ends here: the pages are copied
    // under a lock of their own.
    crate::Session::create(dir, copy, now).map(drop)?;
    #[cfg(test)]
    tests::between_root_and_pages();
    let names = source.name.as_deref().zip(name.as_deref());
    crate::pages::duplicate_named_pages(source_dir, dir, names, now, ids)
        .map_err(StorageError::from)?;
    Ok(storage::load(dir)?)
}

/// The folder inside the target where a copy is built.
pub(crate) const STAGING_DIR: &str = ".assemblash-copy";

/// A copy that is not finished yet.
///
/// The files are written into [`STAGING_DIR`] in the target and moved into
/// the target when all of them are there, `document.json` last. Without
/// `document.json` the target is not a project, so no other process can edit
/// the copy before it is complete.
///
/// The project lock of the target is held from the claim to the last move, and
/// while a failure is taken back. Creating a project and every edit need that
/// lock, so all project files in the target are files of this copy.
struct Staging {
    lock: Option<crate::session::ProjectLock>,
    target: PathBuf,
    dir: PathBuf,
    existed: bool,
}

impl Staging {
    /// Claims `target`. The lock decides between two copies.
    fn claim(target: &Path, now: Option<u64>) -> Result<Self, StorageError> {
        let existed = target.exists();
        std::fs::create_dir_all(target)
            .map_err(|error| StorageError::io("creating", target, error))?;
        let lock =
            crate::session::ProjectLock::acquire(target, now).map_err(|error| match error {
                crate::SessionError::Storage(error) => error,
                _ => claimed(target),
            })?;
        let dir = target.join(STAGING_DIR);
        std::fs::create_dir(&dir).map_err(|error| match error.kind() {
            std::io::ErrorKind::AlreadyExists => not_free(target, FolderNotFree::UnfinishedCopy),
            _ => StorageError::io("creating", &dir, error),
        })?;
        let staging = Self {
            lock: Some(lock),
            target: target.to_path_buf(),
            dir,
            existed,
        };
        for name in [
            DOCUMENT_FILE,
            ASSETS_DIR,
            HISTORY_DIR,
            crate::pages::PAGES_DIR,
            crate::pages::PAGE_INDEX_FILE,
            "document.json.tmp",
            "pages.json.tmp",
        ] {
            staging.require_free(name.as_ref())?;
        }
        Ok(staging)
    }

    fn require_free(&self, name: &std::ffi::OsStr) -> Result<(), StorageError> {
        if !is_there(&self.target.join(name)) {
            return Ok(());
        }
        let reason = if is_there(&self.target.join(DOCUMENT_FILE)) {
            FolderNotFree::Project
        } else {
            FolderNotFree::Leftovers
        };
        Err(not_free(&self.target, reason))
    }

    /// Makes the staging folder empty, for a new attempt.
    fn clear(&self) -> Result<(), StorageError> {
        std::fs::remove_dir_all(&self.dir)
            .and_then(|()| std::fs::create_dir(&self.dir))
            .map_err(|error| StorageError::io("clearing", &self.dir, error))
    }

    /// Moves the finished copy into the target. On a failure, takes back
    /// what it moved.
    fn publish(self) -> Result<(), StorageError> {
        let mut moved = Vec::new();
        let result = self.move_all(&mut moved);
        if result.is_err() {
            for name in moved {
                let _ = move_entry(&self.target.join(&name), &self.dir.join(&name));
            }
        }
        result
    }

    fn move_all(&self, moved: &mut Vec<std::ffi::OsString>) -> Result<(), StorageError> {
        let entries = std::fs::read_dir(&self.dir)
            .and_then(Iterator::collect::<std::io::Result<Vec<_>>>)
            .map_err(|error| StorageError::io("reading", &self.dir, error))?;
        let mut names: Vec<_> = entries.iter().map(std::fs::DirEntry::file_name).collect();
        names.sort_by_key(|name| (name == DOCUMENT_FILE, name.clone()));
        for name in names {
            #[cfg(test)]
            tests::before_move(&name);
            self.require_free(&name)?;
            let to = self.target.join(&name);
            move_entry(&self.dir.join(&name), &to)
                .map_err(|error| StorageError::io("writing", &to, error))?;
            moved.push(name);
        }
        Ok(())
    }
}

impl Drop for Staging {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir_all(&self.dir);
        drop(self.lock.take());
        if !self.existed {
            // Removes an empty folder only: the copy failed, and no one else
            // put a file there.
            let _ = std::fs::remove_dir(&self.target);
        }
    }
}

pub(crate) fn not_free(folder: &Path, reason: FolderNotFree) -> StorageError {
    StorageError::FolderNotFree {
        folder: folder.to_path_buf(),
        reason,
    }
}

/// Why another owner has the lock of a folder that was to take a project.
pub(crate) fn claimed(folder: &Path) -> StorageError {
    let reason = if is_there(&folder.join(DOCUMENT_FILE)) {
        FolderNotFree::Project
    } else if is_there(&folder.join(STAGING_DIR)) {
        FolderNotFree::UnfinishedCopy
    } else {
        FolderNotFree::Claimed
    };
    not_free(folder, reason)
}

/// Whether a file, a folder or a link has this path. A link that leads
/// nowhere counts: a write would go through it.
pub(crate) fn is_there(path: &Path) -> bool {
    path.symlink_metadata().is_ok()
}

/// `rename` that waits for a short Windows file lock to clear: a virus
/// scanner can hold a file that was just written.
pub fn move_entry(from: &Path, to: &Path) -> std::io::Result<()> {
    let mut left = if cfg!(windows) { 20 } else { 0 };
    loop {
        match std::fs::rename(from, to) {
            Err(error) if left > 0 && error.kind() == std::io::ErrorKind::PermissionDenied => {
                left -= 1;
                std::thread::sleep(std::time::Duration::from_millis(50));
            }
            result => return result,
        }
    }
}

/// How often a copy starts again when the source changes under it.
const COPY_ATTEMPTS: usize = 5;

/// Runs a copy, and runs it again if the source changed in the meantime.
///
/// A copy takes no lock, because the editor can have the project open. A
/// change during the copy could give a mix of two states, or a page without
/// its files. `attempt` starts from nothing each time.
fn unchanged_during<T, E: From<StorageError>>(
    source_dir: &Path,
    mut attempt: impl FnMut() -> Result<T, E>,
) -> Result<T, E> {
    for _ in 0..COPY_ATTEMPTS {
        let before = source_stamp(source_dir)?;
        let result = attempt();
        if source_stamp(source_dir)? == before {
            return result;
        }
    }
    Err(StorageError::io(
        "copying",
        source_dir,
        std::io::Error::new(
            std::io::ErrorKind::ResourceBusy,
            "the project changed during each attempt; try again when no one edits it",
        ),
    )
    .into())
}

/// The size and the time of each file that a change of the project writes.
type SourceStamp = Vec<(
    std::path::PathBuf,
    Option<(u64, Option<std::time::SystemTime>)>,
)>;

fn source_stamp(source_dir: &Path) -> Result<SourceStamp, StorageError> {
    let journal = Path::new(HISTORY_DIR).join(crate::history::JOURNAL_FILE);
    let pages = source_dir.join(crate::pages::PAGES_DIR);
    let mut files = vec![
        source_dir.join(DOCUMENT_FILE),
        source_dir.join(&journal),
        source_dir.join(crate::pages::PAGE_INDEX_FILE),
        pages.join(crate::pages::PAGE_JOURNAL_FILE),
    ];
    if pages.is_dir() {
        let entries = std::fs::read_dir(&pages)
            .and_then(Iterator::collect::<std::io::Result<Vec<_>>>)
            .map_err(|error| StorageError::io("reading", &pages, error))?;
        for entry in entries {
            files.push(entry.path().join(DOCUMENT_FILE));
            files.push(entry.path().join(&journal));
        }
    }
    files.sort();
    Ok(files
        .into_iter()
        .map(|file| {
            let stamp = std::fs::metadata(&file)
                .ok()
                .map(|metadata| (metadata.len(), metadata.modified().ok()));
            (file, stamp)
        })
        .collect())
}

/// The root page at the state of its history, read without the lock.
///
/// An interrupted write can leave `document.json` behind the history. With a
/// history that cannot be read, the file itself is the best there is: a copy
/// is then the way to rescue the project.
fn committed_root(source_dir: &Path) -> Result<Document, StorageError> {
    match crate::Session::open_read_only(source_dir) {
        Ok(session) => Ok(session.document().clone()),
        Err(crate::SessionError::Storage(error)) => Err(error),
        Err(_) => storage::load(source_dir),
    }
}

/// Replaces every string, and every object key, that is exactly an old id.
fn replace_ids(value: &mut serde_json::Value, mapping: &BTreeMap<String, String>) {
    match value {
        serde_json::Value::String(text) => {
            if let Some(new) = mapping.get(text.as_str()) {
                new.clone_into(text);
            }
        }
        serde_json::Value::Array(items) => {
            for item in items {
                replace_ids(item, mapping);
            }
        }
        serde_json::Value::Object(object) => {
            let entries = std::mem::take(object);
            for (key, mut item) in entries {
                replace_ids(&mut item, mapping);
                let key = mapping.get(&key).cloned().unwrap_or(key);
                object.insert(key, item);
            }
        }
        serde_json::Value::Null | serde_json::Value::Bool(_) | serde_json::Value::Number(_) => {}
    }
}

fn malformed(error: &serde_json::Error) -> StorageError {
    StorageError::Io {
        operation: "copying",
        path: PathBuf::from(DOCUMENT_FILE),
        source: std::io::Error::new(std::io::ErrorKind::InvalidData, error.to_string()),
    }
}

/// Copies the asset files of `document` from `source_dir` to `target_dir`,
/// and checks each against its recorded hash.
///
/// Only the files the document lists: an orphan in the source stays there.
/// A file that does not match its hash is refused, so a copy never carries a
/// silent edit into a new project.
pub fn copy_assets(
    document: &Document,
    source_dir: &Path,
    target_dir: &Path,
) -> Result<(), StorageError> {
    if document.assets.is_empty() {
        return Ok(());
    }
    let target_assets = target_dir.join(ASSETS_DIR);
    std::fs::create_dir_all(&target_assets)
        .map_err(|error| StorageError::io("creating", &target_assets, error))?;
    for asset in &document.assets {
        let from = storage::asset_path(source_dir, asset);
        let bytes = std::fs::read(&from).map_err(|error| match error.kind() {
            std::io::ErrorKind::NotFound => StorageError::MissingAssetFile {
                asset: asset.id.clone(),
                path: from.clone(),
            },
            _ => StorageError::io("reading", &from, error),
        })?;
        let actual = storage::hash_bytes(&bytes);
        if actual != asset.hash {
            return Err(StorageError::AssetHashMismatch {
                asset: asset.id.clone(),
                expected: asset.hash.clone(),
                actual,
            });
        }
        let to = storage::asset_path(target_dir, asset);
        // An asset path may name a subfolder of `assets/`.
        if let Some(parent) = to.parent() {
            std::fs::create_dir_all(parent)
                .map_err(|error| StorageError::io("creating", parent, error))?;
        }
        std::fs::write(&to, &bytes).map_err(|error| StorageError::io("writing", &to, error))?;
    }
    Ok(())
}

/// What [`export_copy`] copies besides the document and its assets.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct ExportCopyOptions {
    /// Also copy `exports/`.
    pub exports: bool,
    /// Also copy `history/`, so the copy keeps its undo steps.
    pub history: bool,
}

/// Writes a plain copy of the project at `source_dir` into `target_dir`.
///
/// The ids stay the same: this is the same project in another folder, not a
/// duplicate. `document.json` and every asset the document lists are copied
/// and the assets are checked against their hashes; `exports/` and
/// `history/` only when `options` asks. The lock file is never copied. The
/// target must not exist, or must be an empty directory, and must not be
/// inside the project. On a failure, the target is left as it was: removed,
/// or empty. Answers the files written, relative to `target_dir`,
/// `/`-separated and sorted.
pub fn export_copy(
    source_dir: &Path,
    target_dir: &Path,
    options: ExportCopyOptions,
) -> Result<Vec<String>, StorageError> {
    if target_dir.exists() {
        let mut entries = std::fs::read_dir(target_dir)
            .map_err(|error| StorageError::io("reading", target_dir, error))?;
        if entries.next().is_some() {
            return Err(not_free(target_dir, FolderNotFree::NotEmpty));
        }
    }
    let staging = Staging::claim(target_dir, None)?;
    let written = unchanged_during(source_dir, || {
        staging.clear()?;
        let document = committed_root(source_dir)?;
        export_into(source_dir, &staging.dir, &document, options)
    })?;
    staging.publish()?;
    Ok(written)
}

/// [`export_copy`] after the checks: the target exists and is empty.
fn export_into(
    source_dir: &Path,
    target_dir: &Path,
    document: &Document,
    options: ExportCopyOptions,
) -> Result<Vec<String>, StorageError> {
    // A copy inside the project would copy itself with `--exports` or
    // `--history`, one level deeper each time.
    let source = std::fs::canonicalize(source_dir)
        .map_err(|error| StorageError::io("reading", source_dir, error))?;
    let target = std::fs::canonicalize(target_dir)
        .map_err(|error| StorageError::io("reading", target_dir, error))?;
    if target.starts_with(&source) {
        return Err(StorageError::io(
            "copying into",
            target_dir,
            std::io::Error::new(
                std::io::ErrorKind::InvalidInput,
                "the folder is inside the project; give a folder outside it",
            ),
        ));
    }

    let mut written = Vec::new();
    // The file as it is, unless an interrupted write left it behind the
    // history and the copy has no history to repair it from.
    let mut file = storage::load(source_dir)?;
    file.version = document.version;
    if options.history || file == *document {
        copy_file(
            &source_dir.join(DOCUMENT_FILE),
            &target_dir.join(DOCUMENT_FILE),
        )?;
    } else {
        storage::save(document, target_dir)?;
    }
    written.push(DOCUMENT_FILE.to_owned());
    copy_assets(document, source_dir, target_dir)?;
    for asset in &document.assets {
        written.push(format!("{ASSETS_DIR}/{}", asset.path));
    }
    if options.exports {
        copy_tree(source_dir, target_dir, Path::new(EXPORTS_DIR), &mut written)?;
    }
    if options.history {
        copy_tree(source_dir, target_dir, Path::new(HISTORY_DIR), &mut written)?;
    }
    written.extend(crate::pages::export_pages(
        source_dir,
        target_dir,
        options.history,
    )?);
    #[cfg(test)]
    tests::between_root_and_pages();
    if options.history {
        // A redo can need an asset that the current state does not list.
        // Last, because a copied file keeps its permissions.
        copy_tree(source_dir, target_dir, Path::new(ASSETS_DIR), &mut written)?;
    }
    written.sort();
    written.dedup();
    Ok(written)
}

fn copy_file(from: &Path, to: &Path) -> Result<(), StorageError> {
    std::fs::copy(from, to)
        .map(|_| ())
        .map_err(|error| StorageError::io("copying", from, error))
}

/// Copies the folder `relative` of `source_root` into `target_root`, if it
/// exists. Symbolic links are not followed: a link in a project is not part
/// of it.
pub(crate) fn copy_tree(
    source_root: &Path,
    target_root: &Path,
    relative: &Path,
    written: &mut Vec<String>,
) -> Result<(), StorageError> {
    let from = source_root.join(relative);
    let metadata = match std::fs::symlink_metadata(&from) {
        Ok(metadata) => metadata,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(()),
        Err(error) => return Err(StorageError::io("reading", &from, error)),
    };
    if !metadata.is_dir() {
        return Ok(());
    }
    let to = target_root.join(relative);
    std::fs::create_dir_all(&to).map_err(|error| StorageError::io("creating", &to, error))?;
    let mut entries: Vec<_> = std::fs::read_dir(&from)
        .map_err(|error| StorageError::io("reading", &from, error))?
        .collect::<Result<_, _>>()
        .map_err(|error| StorageError::io("reading", &from, error))?;
    entries.sort_by_key(std::fs::DirEntry::file_name);
    for entry in entries {
        let name = entry.file_name();
        let child = relative.join(&name);
        let kind = entry
            .file_type()
            .map_err(|error| StorageError::io("reading", entry.path(), error))?;
        if kind.is_dir() {
            copy_tree(source_root, target_root, &child, written)?;
        } else if kind.is_file() {
            copy_file(&source_root.join(&child), &target_root.join(&child))?;
            written.push(
                child
                    .components()
                    .map(|part| part.as_os_str().to_string_lossy().into_owned())
                    .collect::<Vec<_>>()
                    .join("/"),
            );
        }
    }
    Ok(())
}

#[cfg(test)]
#[allow(clippy::unwrap_used)]
pub(crate) mod tests {
    thread_local! {
        static BETWEEN: std::cell::RefCell<Option<Box<dyn FnOnce()>>> =
            const { std::cell::RefCell::new(None) };
    }

    /// Runs `change` once in the middle of the next copy.
    pub(crate) fn during_copy(change: impl FnOnce() + 'static) {
        BETWEEN.with(|cell| *cell.borrow_mut() = Some(Box::new(change)));
    }

    thread_local! {
        static MOVES: std::cell::RefCell<Option<MoveCheck>> =
            const { std::cell::RefCell::new(None) };
    }

    type MoveCheck = Box<dyn FnMut(&std::ffi::OsStr)>;

    /// Runs `check` before each file or folder that a copy moves into place.
    pub(crate) fn on_each_move(check: Option<MoveCheck>) {
        MOVES.with(|cell| *cell.borrow_mut() = check);
    }

    pub(super) fn before_move(name: &std::ffi::OsStr) {
        MOVES.with(|cell| {
            if let Some(check) = cell.borrow_mut().as_mut() {
                check(name);
            }
        });
    }

    pub(super) fn between_root_and_pages() {
        if let Some(change) = BETWEEN.with(|cell| cell.borrow_mut().take()) {
            change();
        }
    }

    use super::*;
    use crate::document::{Extras, GroupLayer, Transform};
    use crate::ids::SequentialIdSource;
    use crate::{Layer, LayerKind};

    #[test]
    fn a_duplicate_has_fresh_ids_and_keeps_every_reference() {
        let mut ids = SequentialIdSource::new();
        let mut source = Document::new(&mut ids, 100.0, 100.0);
        let child = Layer::new(
            LayerId::generate(&mut ids),
            Transform::new(0.0, 0.0, 10.0, 10.0),
            LayerKind::Group(GroupLayer {
                children: Vec::new(),
                extra: Extras::new(),
            }),
        );
        let child_id = child.id.clone();
        // A reference this build does not know: it follows the id too.
        let mut extra = Extras::new();
        extra.insert(
            "assemblash.note".to_owned(),
            serde_json::json!({ "points": child_id.as_str() }),
        );
        source.layers.push(Layer::new(
            LayerId::generate(&mut ids),
            Transform::new(0.0, 0.0, 50.0, 50.0),
            LayerKind::Group(GroupLayer {
                children: vec![child],
                extra,
            }),
        ));

        let mut fresh = ids;
        let copy = duplicate_document(&source, &mut fresh).unwrap();
        assert_ne!(copy.id, source.id);
        assert_eq!(copy.version, 0);
        assert_ne!(copy.layers[0].id, source.layers[0].id);
        let LayerKind::Group(group) = &copy.layers[0].kind else {
            unreachable!()
        };
        let new_child = &group.children[0].id;
        assert_ne!(new_child, &child_id);
        assert_eq!(group.extra["assemblash.note"]["points"], new_child.as_str());
        let text = serde_json::to_string(&copy).unwrap();
        assert!(!text.contains(child_id.as_str()), "{text}");
    }

    /// A copy never writes over a project that is already at the target,
    /// also when the caller did not check first.
    #[test]
    fn a_copy_refuses_a_target_that_holds_a_project_and_leaves_it_alone() {
        let scratch = tempfile::tempdir().unwrap();
        let mut ids = SequentialIdSource::new();
        let source_dir = scratch.path().join("source");
        let target_dir = scratch.path().join("target");
        crate::Session::create(&source_dir, Document::new(&mut ids, 10.0, 10.0), None).unwrap();
        crate::Session::create(&target_dir, Document::new(&mut ids, 20.0, 20.0), None).unwrap();
        let before = std::fs::read(target_dir.join(DOCUMENT_FILE)).unwrap();

        assert!(duplicate(&source_dir, &target_dir, None, None, &mut ids).is_err());
        assert_eq!(
            std::fs::read(target_dir.join(DOCUMENT_FILE)).unwrap(),
            before
        );
        assert!(
            target_dir.join(HISTORY_DIR).is_dir(),
            "the history was removed"
        );
    }
}
