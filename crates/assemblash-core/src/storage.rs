//! Project persistence: a directory, not a database.
//!
//! A project is a plain directory (FR-9):
//!
//! ```text
//! my-project/
//!   document.json
//!   assets/
//!     3f8a…c1.png
//! ```
//!
//! Everything is a readable file the user owns. Assets are *copied* in and
//! named by content hash, so importing the same file twice costs one copy and
//! a document can never point at something outside the project (PRD §10.1).

use std::path::{Path, PathBuf};

use sha2::{Digest, Sha256};

use crate::document::{Asset, Document, Extras, LayerKind};
use crate::error::ValidationErrors;
use crate::ids::{AssetId, IdSource};
use crate::validate::validate;
use crate::SCHEMA_VERSION;

/// File holding the document, at the root of a project directory.
pub const DOCUMENT_FILE: &str = "document.json";

/// Directory holding imported assets, at the root of a project directory.
pub const ASSETS_DIR: &str = "assets";

/// Something that went wrong reading or writing a project.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum StorageError {
    /// The directory has no `document.json`.
    #[error("{} is not an Assemblash project: no {DOCUMENT_FILE}", shown(.path))]
    NotAProject {
        /// Directory that was opened.
        path: PathBuf,
    },

    /// A file could not be read or written.
    #[error("{operation} {}: {source}", shown(.path))]
    Io {
        /// What was being attempted, e.g. `reading` or `writing`.
        operation: &'static str,
        /// File involved.
        path: PathBuf,
        /// Underlying cause.
        source: std::io::Error,
    },

    /// `document.json` is not valid JSON, or does not match the schema.
    #[error("{} is not a readable document: {source}{hint}", shown(.path))]
    MalformedDocument {
        /// File involved.
        path: PathBuf,
        /// Underlying cause.
        source: serde_json::Error,
        /// Appended to the message: [`NEWER_BUILD_HINT`] when the file is
        /// valid JSON with a `schemaVersion` this build supports, otherwise
        /// empty.
        hint: &'static str,
    },

    /// The document parsed, but is not valid.
    #[error("{}: {source}", shown(.path))]
    InvalidDocument {
        /// File involved.
        path: PathBuf,
        /// What was wrong.
        source: ValidationErrors,
    },

    /// The folder for a new project is not free.
    ///
    /// Nothing in the folder was changed. The HTTP and MCP transports name
    /// the project in place of the folder.
    #[error("{} cannot take a new project: {reason}", folder.display())]
    FolderNotFree {
        /// The folder that was to hold the project.
        folder: PathBuf,
        /// What is in the way.
        reason: FolderNotFree,
    },

    /// The pages of a multi-page project could not be read or copied.
    #[error(transparent)]
    Pages(Box<crate::pages::PagesError>),

    /// An asset entry has no file behind it.
    #[error("asset {asset} is missing its file at {path}")]
    MissingAssetFile {
        /// Asset entry that dangles.
        asset: AssetId,
        /// Where the file should have been.
        path: PathBuf,
    },

    /// An asset file's contents no longer match the hash recorded for it.
    #[error("asset {asset} changed on disk: recorded {expected}, found {actual}")]
    AssetHashMismatch {
        /// Asset entry involved.
        asset: AssetId,
        /// Hash recorded in the document.
        expected: String,
        /// Hash of the file as it is now.
        actual: String,
    },

    /// An imported SVG could not be made safe.
    #[error("cannot import {path}: {source}")]
    UnsafeSvg {
        /// The file that was to be imported.
        path: PathBuf,
        /// What was wrong with it.
        source: crate::svg_import::SvgImportError,
    },

    /// An imported file is not valid UTF-8 where text was expected.
    #[error("cannot import {path}: an SVG must be text")]
    NotText {
        /// The file that was to be imported.
        path: PathBuf,
    },

    /// An import source has no usable file extension.
    #[error("cannot import {path}: a file extension is required to record the media type")]
    UnknownAssetType {
        /// The file that was to be imported.
        path: PathBuf,
    },
}

/// Why a folder cannot take a new project.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
#[non_exhaustive]
pub enum FolderNotFree {
    /// It holds a project.
    Project,
    /// It holds some files of a project, without a document.
    Leftovers,
    /// It holds a part of a copy: one that was interrupted, or one that runs
    /// now.
    UnfinishedCopy,
    /// Another program claimed it and has not made a project yet, or was
    /// interrupted before it did.
    Claimed,
    /// It has files, and this copy needs an empty folder.
    NotEmpty,
}

impl FolderNotFree {
    /// Stable machine-readable name of the reason.
    pub fn code(self) -> &'static str {
        match self {
            Self::Project => "project",
            Self::Leftovers => "leftovers",
            Self::UnfinishedCopy => "unfinishedCopy",
            Self::Claimed => "claimed",
            Self::NotEmpty => "notEmpty",
        }
    }
}

impl std::fmt::Display for FolderNotFree {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str(match self {
            Self::Project => "a project is already there; give another folder",
            Self::Leftovers => {
                "the folder already has project files without a document; give another folder"
            }
            Self::UnfinishedCopy => {
                "a copy into this folder was interrupted, or is not finished; give another folder"
            }
            Self::Claimed => {
                "another program uses this folder, or was interrupted there; give another folder"
            }
            Self::NotEmpty => "the folder is not empty; give a new folder or an empty one",
        })
    }
}

/// A path as an error message shows it.
///
/// The lock file and the working folder of a copy are internal. A person or
/// an agent that reads their names in a message can remove them while a
/// program uses them. The message names the project folder instead.
pub(crate) fn shown(path: &Path) -> String {
    let internal = |part: &std::path::Component<'_>| {
        part.as_os_str() == crate::session::LOCK_FILE
            || part.as_os_str() == crate::copy::STAGING_DIR
    };
    if path.components().any(|part| internal(&part)) {
        let kept: PathBuf = path.components().filter(|part| !internal(part)).collect();
        return kept.display().to_string();
    }
    path.display().to_string()
}

/// The names in a project folder that belong to the project.
///
/// `exports/` is not one of them: an export goes there, and the project does
/// not need it.
const PROJECT_NAMES: [&str; 9] = [
    DOCUMENT_FILE,
    "document.json.tmp",
    crate::pages::PAGE_INDEX_FILE,
    "pages.json.tmp",
    crate::pages::PAGES_DIR,
    crate::history::HISTORY_DIR,
    ASSETS_DIR,
    crate::session::LOCK_FILE,
    crate::copy::STAGING_DIR,
];

/// Whether `path` is a file of a project, or a place where a project keeps
/// files. Any project counts.
///
/// `path` is a real path, without a link in it. The file does not have to be
/// there.
pub fn is_project_file(path: &Path) -> bool {
    path.ancestors().skip(1).any(|folder| {
        let first = path
            .strip_prefix(folder)
            .ok()
            .and_then(|rest| rest.components().next());
        first.is_some_and(|name| is_project_name(name.as_os_str())) && is_project_folder(folder)
    })
}

/// A file system can take `Document.JSON` as `document.json`, so the case
/// does not count. Windows also ignores dots and spaces at the end.
fn is_project_name(name: &std::ffi::OsStr) -> bool {
    let name = name.to_string_lossy();
    let name = if cfg!(windows) {
        name.trim_end_matches(['.', ' '])
    } else {
        &name
    };
    PROJECT_NAMES
        .iter()
        .any(|known| known.eq_ignore_ascii_case(name))
}

/// Whether a folder holds a project, or what is left of one.
///
/// Another program can have a file `document.json` too, beside a folder
/// `assets`. So the file must have a schema version, or a history or a lock
/// must be there.
fn is_project_folder(folder: &Path) -> bool {
    let journal = |parent: &str| {
        folder
            .join(parent)
            .join(crate::history::JOURNAL_FILE)
            .is_file()
    };
    journal(crate::history::HISTORY_DIR)
        || journal(crate::pages::PAGES_DIR)
        || crate::copy::is_there(&folder.join(crate::session::LOCK_FILE))
        || std::fs::read(folder.join(DOCUMENT_FILE))
            .is_ok_and(|bytes| String::from_utf8_lossy(&bytes).contains("\"schemaVersion\""))
}

/// The files of the project in `project_dir`, for a caller that compares a
/// file with each of them. A folder that cannot be read gives no file.
pub fn project_files(project_dir: &Path) -> Vec<PathBuf> {
    let mut files = Vec::new();
    let mut open: Vec<PathBuf> = PROJECT_NAMES
        .iter()
        .map(|name| project_dir.join(name))
        .collect();
    while let Some(path) = open.pop() {
        match path.symlink_metadata() {
            Ok(found) if found.is_dir() => open.extend(
                std::fs::read_dir(&path)
                    .into_iter()
                    .flatten()
                    .filter_map(|entry| Some(entry.ok()?.path())),
            ),
            Ok(_) => files.push(path),
            Err(_) => {}
        }
    }
    files
}

impl StorageError {
    pub(crate) fn io(
        operation: &'static str,
        path: impl Into<PathBuf>,
        source: std::io::Error,
    ) -> Self {
        Self::Io {
            operation,
            path: path.into(),
            source,
        }
    }
}

/// Writes a document to a project directory, creating it if needed.
///
/// The write goes to a temporary file and is then renamed over the old one:
/// an interrupted save leaves the previous document intact rather than a
/// half-written file.
pub fn save(document: &Document, project_dir: &Path) -> Result<(), StorageError> {
    validate(document).map_err(|source| StorageError::InvalidDocument {
        path: project_dir.join(DOCUMENT_FILE),
        source,
    })?;
    std::fs::create_dir_all(project_dir.join(ASSETS_DIR))
        .map_err(|e| StorageError::io("creating", project_dir.join(ASSETS_DIR), e))?;
    write_document(document, project_dir)
}

/// Writes a document into `document_dir` without an `assets/` folder there.
///
/// For a page of a multi-page project ([`crate::pages`]): the page document
/// lives in its own folder, and its assets live in the project's `assets/`.
pub fn save_page(document: &Document, document_dir: &Path) -> Result<(), StorageError> {
    validate(document).map_err(|source| StorageError::InvalidDocument {
        path: document_dir.join(DOCUMENT_FILE),
        source,
    })?;
    std::fs::create_dir_all(document_dir)
        .map_err(|e| StorageError::io("creating", document_dir, e))?;
    write_document(document, document_dir)
}

/// The atomic write shared by [`save`] and [`save_page`]. Validation is done.
fn write_document(document: &Document, project_dir: &Path) -> Result<(), StorageError> {
    let document_path = project_dir.join(DOCUMENT_FILE);

    let mut json = serde_json::to_string_pretty(document).map_err(|source| {
        StorageError::MalformedDocument {
            path: document_path.clone(),
            source,
            hint: "",
        }
    })?;
    json.push('\n');

    let temporary = project_dir.join(format!("{DOCUMENT_FILE}.tmp"));
    std::fs::write(&temporary, json).map_err(|e| StorageError::io("writing", &temporary, e))?;
    crate::crash_point("document-tmp-written");
    std::fs::rename(&temporary, &document_path)
        .map_err(|e| StorageError::io("replacing", &document_path, e))?;

    Ok(())
}

/// Reads a document from a project directory.
///
/// Checks, in order: the file exists, it parses, it is valid (which includes
/// the `schemaVersion` check), and every asset entry has a file. Asset
/// contents are not hashed here — that is [`verify_assets`], which costs a
/// full read of every asset.
pub fn load(project_dir: &Path) -> Result<Document, StorageError> {
    load_with_assets(project_dir, project_dir)
}

/// Reads the document in `document_dir`, and checks its asset files under
/// `assets_root/assets/`.
///
/// [`load`] is this with both folders the same. A page of a multi-page
/// project ([`crate::pages`]) has its own folder and shares the project's
/// assets.
pub fn load_with_assets(document_dir: &Path, assets_root: &Path) -> Result<Document, StorageError> {
    let project_dir = assets_root;
    let document_path = document_dir.join(DOCUMENT_FILE);
    if !document_path.is_file() {
        return Err(StorageError::NotAProject {
            path: document_dir.to_path_buf(),
        });
    }

    let json = std::fs::read_to_string(&document_path)
        .map_err(|e| StorageError::io("reading", &document_path, e))?;

    let document: Document =
        serde_json::from_str(&json).map_err(|source| StorageError::MalformedDocument {
            path: document_path.clone(),
            source,
            hint: newer_build_hint(&json),
        })?;

    validate(&document).map_err(|source| StorageError::InvalidDocument {
        path: document_path.clone(),
        source,
    })?;

    for asset in &document.assets {
        let path = asset_path(project_dir, asset);
        if !path.is_file() {
            return Err(StorageError::MissingAssetFile {
                asset: asset.id.clone(),
                path,
            });
        }
    }

    Ok(document)
}

/// What a load error adds when a newer build probably wrote the file.
pub const NEWER_BUILD_HINT: &str = "; it may have been written by a newer Assemblash";

/// [`NEWER_BUILD_HINT`] when `json` is valid JSON whose `schemaVersion` this
/// build supports, so only the typed parse failed; otherwise empty.
///
/// A newer build adds fields and kinds within the same `schemaVersion`, and
/// this build cannot read them. Damaged JSON, or another schema version, has
/// another cause and gets no hint.
fn newer_build_hint(json: &str) -> &'static str {
    let supported = serde_json::from_str::<serde_json::Value>(json)
        .ok()
        .and_then(|value| value.get("schemaVersion")?.as_u64())
        == Some(u64::from(crate::SCHEMA_VERSION));
    if supported {
        NEWER_BUILD_HINT
    } else {
        ""
    }
}

/// Re-hashes every asset file and reports the first that no longer matches
/// the document.
///
/// Silent edits to an asset would change rendered output without changing the
/// document, which is exactly the class of surprise determinism is supposed to
/// rule out.
pub fn verify_assets(document: &Document, project_dir: &Path) -> Result<(), StorageError> {
    for asset in &document.assets {
        let path = asset_path(project_dir, asset);
        let bytes =
            std::fs::read(&path).map_err(|e| StorageError::io("reading", path.clone(), e))?;
        let actual = hash_bytes(&bytes);
        if actual != asset.hash {
            return Err(StorageError::AssetHashMismatch {
                asset: asset.id.clone(),
                expected: asset.hash.clone(),
                actual,
            });
        }
    }
    Ok(())
}

/// Copies a file into the project's `assets/` directory and returns the entry
/// to add to the document.
///
/// The stored name is the content hash, so re-importing identical bytes
/// overwrites an identical file instead of accumulating copies.
pub fn import_asset(
    project_dir: &Path,
    source_file: &Path,
    ids: &mut dyn IdSource,
) -> Result<Asset, StorageError> {
    import_asset_reporting(project_dir, source_file, ids).map(|(asset, _)| asset)
}

/// Imports an asset and also reports what an SVG sanitiser removed.
///
/// Callers that can tell a user "three external references were stripped from
/// that logo" should use this one; the rest can use [`import_asset`].
pub fn import_asset_reporting(
    project_dir: &Path,
    source_file: &Path,
    ids: &mut dyn IdSource,
) -> Result<(Asset, Option<crate::svg_import::SvgImportReport>), StorageError> {
    let bytes =
        std::fs::read(source_file).map_err(|e| StorageError::io("reading", source_file, e))?;
    let extension = source_file
        .extension()
        .and_then(|e| e.to_str())
        .map(|e| e.to_ascii_lowercase())
        .filter(|e| !e.is_empty())
        .ok_or_else(|| StorageError::UnknownAssetType {
            path: source_file.to_path_buf(),
        })?;
    import_bytes_reporting(project_dir, bytes, &extension, source_file, ids)
}

/// Imports an asset from bytes in memory, for example an SVG that a
/// generator made.
///
/// The same path as a file import: an SVG goes through the sanitiser, the
/// file is named by its hash, and the entry is returned for the caller to
/// register. `extension` is the file type without the dot, such as `svg`.
pub fn import_asset_bytes(
    project_dir: &Path,
    bytes: Vec<u8>,
    extension: &str,
    ids: &mut dyn IdSource,
) -> Result<(Asset, Option<crate::svg_import::SvgImportReport>), StorageError> {
    let extension = extension.to_ascii_lowercase();
    let label = PathBuf::from(format!("generated.{extension}"));
    if extension.is_empty() {
        return Err(StorageError::UnknownAssetType { path: label });
    }
    import_bytes_reporting(project_dir, bytes, &extension, &label, ids)
}

fn import_bytes_reporting(
    project_dir: &Path,
    mut bytes: Vec<u8>,
    extension: &str,
    source_file: &Path,
    ids: &mut dyn IdSource,
) -> Result<(Asset, Option<crate::svg_import::SvgImportReport>), StorageError> {
    let mut import_report = None;

    let is_svg = extension == "svg";
    if is_svg {
        // Sanitised before it is stored, not when it is rendered: that way
        // everything under assets/ is safe by construction, and no future
        // reader has to remember to check (PRD §10.1).
        let source = String::from_utf8(bytes).map_err(|_| StorageError::NotText {
            path: source_file.to_path_buf(),
        })?;
        let (clean, report) =
            crate::svg_import::sanitize(&source).map_err(|source| StorageError::UnsafeSvg {
                path: source_file.to_path_buf(),
                source,
            })?;
        bytes = clean.into_bytes();
        import_report = Some(report);
    }

    // Hashed after sanitising, so the recorded hash is the hash of what is
    // actually stored.
    let hash = hash_bytes(&bytes);

    // The pixel size, read from the raster's own header while the bytes are
    // already in hand. A vector has no pixel size, and an image format this
    // build does not know answers `None` — both are recorded as unknown
    // rather than guessed at.
    let (width, height) = if is_svg {
        (None, None)
    } else {
        match crate::image_size::raster_dimensions(&bytes) {
            Some((width, height)) => (Some(width), Some(height)),
            None => (None, None),
        }
    };

    let hex = hash.trim_start_matches("sha256:");
    let relative = format!("{hex}.{extension}");
    let assets_dir = project_dir.join(ASSETS_DIR);
    std::fs::create_dir_all(&assets_dir)
        .map_err(|e| StorageError::io("creating", &assets_dir, e))?;
    let destination = assets_dir.join(&relative);
    std::fs::write(&destination, &bytes)
        .map_err(|e| StorageError::io("writing", &destination, e))?;

    Ok((
        Asset {
            id: AssetId::generate(ids),
            path: relative,
            hash,
            media_type: media_type_for(extension).to_owned(),
            width,
            height,
            extra: Extras::new(),
        },
        import_report,
    ))
}

/// Removes asset files under `assets/` that no layer or canvas background refers to.
///
/// Returns the paths removed. Assets are copied in, so an orphan is a real
/// waste of disk rather than someone else's file.
///
/// Every layer kind that names an asset has to be counted here. A kind that is
/// missed does not make this cautious, it makes it destructive: the asset an
/// `svg` layer draws would be read as an orphan and deleted out from under a
/// document that still needs it.
pub fn prune_unused_assets(
    document: &Document,
    project_dir: &Path,
) -> Result<Vec<PathBuf>, StorageError> {
    let mut referenced = Vec::new();
    document.walk_layers(&mut |layer| match &layer.kind {
        LayerKind::Image(image) => referenced.push(image.asset.clone()),
        LayerKind::Svg(svg) => referenced.push(svg.asset.clone()),
        // A shape draws itself; it has nothing in `assets/` to keep alive.
        LayerKind::Text(_) | LayerKind::Group(_) | LayerKind::Shape(_) => {}
    });
    if let Some(background) = &document.canvas.background_image {
        referenced.push(background.asset.clone());
    }

    let mut removed = Vec::new();
    for asset in &document.assets {
        if !referenced.contains(&asset.id) {
            let path = asset_path(project_dir, asset);
            if path.is_file() {
                std::fs::remove_file(&path)
                    .map_err(|e| StorageError::io("removing", path.clone(), e))?;
                removed.push(path);
            }
        }
    }
    Ok(removed)
}

/// Absolute path of an asset's file inside a project.
pub fn asset_path(project_dir: &Path, asset: &Asset) -> PathBuf {
    let mut path = project_dir.join(ASSETS_DIR);
    // Asset paths are stored `/`-separated regardless of platform; validation
    // has already rejected anything that could escape the directory.
    for segment in asset.path.split('/') {
        path.push(segment);
    }
    path
}

/// Hashes bytes into the `sha256:<hex>` form the document records.
pub fn hash_bytes(bytes: &[u8]) -> String {
    let digest = Sha256::digest(bytes);
    let mut out = String::with_capacity(7 + digest.len() * 2);
    out.push_str("sha256:");
    for byte in digest {
        use std::fmt::Write as _;
        let _ = write!(out, "{byte:02x}");
    }
    out
}

fn media_type_for(extension: &str) -> &'static str {
    match extension {
        "png" => "image/png",
        "jpg" | "jpeg" => "image/jpeg",
        "webp" => "image/webp",
        "gif" => "image/gif",
        "svg" => "image/svg+xml",
        _ => "application/octet-stream",
    }
}

/// The schema version this build writes, exposed for callers reporting it.
pub const WRITTEN_SCHEMA_VERSION: u32 = SCHEMA_VERSION;

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

    use super::*;
    use crate::document::{Extras, ImageFit, ImageLayer, Layer, SvgLayer, Transform};
    use crate::ids::{LayerId, SequentialIdSource};

    fn project() -> (tempfile::TempDir, Document) {
        let dir = tempfile::tempdir().unwrap();
        let document = Document::new(&mut SequentialIdSource::new(), 640.0, 480.0);
        (dir, document)
    }

    fn write_source_image(dir: &Path, name: &str, bytes: &[u8]) -> PathBuf {
        let path = dir.join(name);
        std::fs::write(&path, bytes).unwrap();
        path
    }

    #[test]
    fn save_then_load_returns_the_same_document() {
        let (dir, mut document) = project();
        document.name = Some("poster".to_owned());
        save(&document, dir.path()).unwrap();
        assert_eq!(load(dir.path()).unwrap(), document);
    }

    #[test]
    fn saving_twice_writes_identical_bytes() {
        let (dir, document) = project();
        save(&document, dir.path()).unwrap();
        let first = std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap();
        save(&document, dir.path()).unwrap();
        let second = std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap();
        assert_eq!(first, second);
    }

    #[test]
    fn opening_a_directory_without_a_document_is_a_typed_error() {
        let dir = tempfile::tempdir().unwrap();
        assert!(matches!(
            load(dir.path()),
            Err(StorageError::NotAProject { .. })
        ));
    }

    #[test]
    fn a_document_this_build_cannot_read_names_a_newer_build() {
        let (dir, document) = project();
        save(&document, dir.path()).unwrap();
        let path = dir.path().join(DOCUMENT_FILE);
        let mut value: serde_json::Value =
            serde_json::from_str(&std::fs::read_to_string(&path).unwrap()).unwrap();
        // A field this build cannot read, inside a supported schemaVersion.
        value["canvas"]["width"] = serde_json::json!("wide");
        std::fs::write(&path, value.to_string()).unwrap();
        let error = load(dir.path()).unwrap_err();
        assert!(matches!(error, StorageError::MalformedDocument { .. }));
        assert!(error.to_string().ends_with(NEWER_BUILD_HINT), "{error}");

        // Damaged JSON has another cause: no hint.
        std::fs::write(&path, "{ not json").unwrap();
        let error = load(dir.path()).unwrap_err();
        assert!(!error.to_string().contains("newer Assemblash"), "{error}");

        // Another schemaVersion: no hint either.
        value["schemaVersion"] = serde_json::json!(99);
        std::fs::write(&path, value.to_string()).unwrap();
        let error = load(dir.path()).unwrap_err();
        assert!(!error.to_string().contains("newer Assemblash"), "{error}");
    }

    #[test]
    fn corrupt_json_is_a_typed_error() {
        let (dir, document) = project();
        save(&document, dir.path()).unwrap();
        std::fs::write(dir.path().join(DOCUMENT_FILE), "{ not json").unwrap();
        assert!(matches!(
            load(dir.path()),
            Err(StorageError::MalformedDocument { .. })
        ));
    }

    #[test]
    fn a_future_schema_version_is_a_typed_error() {
        let (dir, document) = project();
        save(&document, dir.path()).unwrap();
        let path = dir.path().join(DOCUMENT_FILE);
        let json = std::fs::read_to_string(&path)
            .unwrap()
            .replace("\"schemaVersion\": 1", "\"schemaVersion\": 999");
        std::fs::write(&path, json).unwrap();

        let error = load(dir.path()).unwrap_err();
        let StorageError::InvalidDocument { source, .. } = &error else {
            panic!("expected InvalidDocument, got {error:?}");
        };
        assert!(matches!(
            source.errors(),
            [crate::error::ValidationError::UnsupportedSchemaVersion { found: 999, .. }]
        ));
    }

    #[test]
    fn importing_copies_the_file_and_records_its_hash() {
        let (dir, mut document) = project();
        let source_dir = tempfile::tempdir().unwrap();
        let source = write_source_image(source_dir.path(), "logo.PNG", b"pretend png");

        let mut ids = SequentialIdSource::new();
        let asset = import_asset(dir.path(), &source, &mut ids).unwrap();

        assert_eq!(asset.media_type, "image/png");
        assert_eq!(asset.hash, hash_bytes(b"pretend png"));
        assert!(asset_path(dir.path(), &asset).is_file());

        document.layers.push(Layer::new(
            LayerId::new("layer_1"),
            Transform::new(0.0, 0.0, 10.0, 10.0),
            LayerKind::Image(ImageLayer {
                asset: asset.id.clone(),
                fit: ImageFit::Contain,
                crop: None,
                extra: Extras::new(),
            }),
        ));
        document.assets.push(asset);

        save(&document, dir.path()).unwrap();
        let reloaded = load(dir.path()).unwrap();
        assert_eq!(reloaded, document);
        verify_assets(&reloaded, dir.path()).unwrap();
    }

    #[test]
    fn importing_the_same_bytes_twice_reuses_one_file() {
        let dir = tempfile::tempdir().unwrap();
        let source_dir = tempfile::tempdir().unwrap();
        let a = write_source_image(source_dir.path(), "a.png", b"same");
        let b = write_source_image(source_dir.path(), "b.png", b"same");

        let mut ids = SequentialIdSource::new();
        let first = import_asset(dir.path(), &a, &mut ids).unwrap();
        let second = import_asset(dir.path(), &b, &mut ids).unwrap();

        assert_eq!(first.path, second.path);
        assert_ne!(first.id, second.id);
        let files = std::fs::read_dir(dir.path().join(ASSETS_DIR))
            .unwrap()
            .count();
        assert_eq!(files, 1);
    }

    #[test]
    fn a_missing_asset_file_is_a_typed_error() {
        let (dir, mut document) = project();
        let source_dir = tempfile::tempdir().unwrap();
        let source = write_source_image(source_dir.path(), "a.png", b"bytes");
        let asset = import_asset(dir.path(), &source, &mut SequentialIdSource::new()).unwrap();
        let file = asset_path(dir.path(), &asset);
        document.assets.push(asset);
        save(&document, dir.path()).unwrap();

        std::fs::remove_file(&file).unwrap();
        assert!(matches!(
            load(dir.path()),
            Err(StorageError::MissingAssetFile { .. })
        ));
    }

    #[test]
    fn an_edited_asset_file_is_detected_by_hash() {
        let (dir, mut document) = project();
        let source_dir = tempfile::tempdir().unwrap();
        let source = write_source_image(source_dir.path(), "a.png", b"original");
        let asset = import_asset(dir.path(), &source, &mut SequentialIdSource::new()).unwrap();
        let file = asset_path(dir.path(), &asset);
        document.assets.push(asset);
        save(&document, dir.path()).unwrap();

        std::fs::write(&file, b"tampered").unwrap();
        // Loading still succeeds: the file is there. Verification is what
        // notices, and it says exactly which asset changed.
        let reloaded = load(dir.path()).unwrap();
        assert!(matches!(
            verify_assets(&reloaded, dir.path()),
            Err(StorageError::AssetHashMismatch { .. })
        ));
    }

    #[test]
    fn an_invalid_document_is_never_written() {
        let (dir, mut document) = project();
        document.canvas.width = 0.0;
        assert!(matches!(
            save(&document, dir.path()),
            Err(StorageError::InvalidDocument { .. })
        ));
        assert!(!dir.path().join(DOCUMENT_FILE).exists());
    }

    #[test]
    fn extensionless_imports_are_rejected() {
        let dir = tempfile::tempdir().unwrap();
        let source_dir = tempfile::tempdir().unwrap();
        let source = write_source_image(source_dir.path(), "noextension", b"x");
        assert!(matches!(
            import_asset(dir.path(), &source, &mut SequentialIdSource::new()),
            Err(StorageError::UnknownAssetType { .. })
        ));
    }

    #[test]
    fn pruning_removes_only_unreferenced_assets() {
        let (dir, mut document) = project();
        let source_dir = tempfile::tempdir().unwrap();
        let used = write_source_image(source_dir.path(), "used.png", b"used");
        let unused = write_source_image(source_dir.path(), "unused.png", b"unused");
        let mut ids = SequentialIdSource::new();
        let used_asset = import_asset(dir.path(), &used, &mut ids).unwrap();
        let unused_asset = import_asset(dir.path(), &unused, &mut ids).unwrap();

        document.layers.push(Layer::new(
            LayerId::new("layer_1"),
            Transform::new(0.0, 0.0, 10.0, 10.0),
            LayerKind::Image(ImageLayer {
                asset: used_asset.id.clone(),
                fit: ImageFit::Fill,
                crop: None,
                extra: Extras::new(),
            }),
        ));
        let used_file = asset_path(dir.path(), &used_asset);
        document.assets.push(used_asset);
        document.assets.push(unused_asset);

        let removed = prune_unused_assets(&document, dir.path()).unwrap();
        assert_eq!(removed.len(), 1);
        assert!(used_file.is_file());
    }

    #[test]
    fn pruning_keeps_the_asset_an_svg_layer_draws() {
        let (dir, mut document) = project();
        let source_dir = tempfile::tempdir().unwrap();
        let source = write_source_image(
            source_dir.path(),
            "logo.svg",
            br#"<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>"#,
        );
        let asset = import_asset(dir.path(), &source, &mut SequentialIdSource::new()).unwrap();

        document.layers.push(Layer::new(
            LayerId::new("layer_1"),
            Transform::new(0.0, 0.0, 10.0, 10.0),
            LayerKind::Svg(SvgLayer {
                asset: asset.id.clone(),
                fit: ImageFit::Fill,
                extra: Extras::new(),
            }),
        ));
        let file = asset_path(dir.path(), &asset);
        document.assets.push(asset);

        let removed = prune_unused_assets(&document, dir.path()).unwrap();
        assert!(removed.is_empty(), "nothing is unreferenced: {removed:?}");
        assert!(file.is_file(), "the layer still draws it");
    }

    #[test]
    fn pruning_keeps_a_canvas_background_image_and_removes_it_after_clear() {
        let (dir, mut document) = project();
        let source_dir = tempfile::tempdir().unwrap();
        let source = write_source_image(source_dir.path(), "background.png", b"background");
        let asset = import_asset(dir.path(), &source, &mut SequentialIdSource::new()).unwrap();
        let file = asset_path(dir.path(), &asset);
        document.canvas.background_image = Some(crate::document::BackgroundImage {
            asset: asset.id.clone(),
            fit: crate::document::ImageFit::Contain,
            extra: Extras::new(),
        });
        document.assets.push(asset);

        let removed = prune_unused_assets(&document, dir.path()).unwrap();
        assert!(removed.is_empty(), "the canvas still draws the asset");
        assert!(file.is_file());

        document.canvas.background_image = None;
        let removed = prune_unused_assets(&document, dir.path()).unwrap();
        assert_eq!(removed, vec![file.clone()]);
        assert!(!file.exists());
    }
}
