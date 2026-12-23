//! A folder that a program works in, and not only its path.
//!
//! A path can lead to another folder while a program runs: a link gets
//! another target, or a folder gets a new name and another one takes its old
//! name. The program would then write what it read in one folder into the
//! other. So it remembers which folder it opened, and asks [`Folder::check`]
//! before it uses the path again.
//!
//! A folder that only gets a new name is still the same folder, so a program
//! that names it `.` goes on.
//!
//! A refusal needs a proof. Where the number of a folder is not known to stay
//! the same, there is no check, as before 1.17.7.

use std::fs::File;
use std::path::{Path, PathBuf};
use std::sync::Arc;

/// The path of the workspace leads to another folder now, or to none.
#[derive(Debug, Clone, Copy, PartialEq, Eq, thiserror::Error)]
#[error(
    "the workspace folder was replaced while Assemblash used it. Nothing was changed. \
     Put the folder back, or start Assemblash again"
)]
pub struct FolderReplaced;

/// The path of an open project leads to another folder now, or to none.
#[derive(Debug, Clone, Copy, PartialEq, Eq, thiserror::Error)]
#[error(
    "the folder of the project was replaced while the project was open. Nothing was changed. \
     Read the document again: Assemblash then opens the new folder. The earlier changes are in \
     the old folder"
)]
pub struct ProjectReplaced;

/// A folder, as it was when a program opened it.
#[derive(Debug, Clone)]
pub struct Folder {
    path: PathBuf,
    /// `None` when the file system does not say which folder it is, or can
    /// give the same folder another number. Then there is no check.
    id: Option<(u64, u64)>,
    /// On Unix, the open folder: its number belongs to no other folder until
    /// this is closed. On Windows, an open folder could not be removed. An
    /// open project is not held, because a program can have more projects open
    /// than the system permits files: its session looks at the files too, see
    /// `Session::writable`. An export holds the project while it runs.
    _open: Option<Arc<File>>,
    /// The folder of the workspace that this project is in.
    workspace: Option<Arc<Folder>>,
}

impl Folder {
    /// The folder that `path` leads to now.
    pub fn open(path: &Path) -> Self {
        let (id, open) = match read(path) {
            Ok((Some(id), file)) if crate::liveness::folder_ids_last(&file) && is_local(path) => {
                (Some(id), Some(Arc::new(file)).filter(|_| cfg!(unix)))
            }
            _ => (None, None),
        };
        Self {
            path: path.to_path_buf(),
            id,
            _open: open,
            workspace: None,
        }
    }

    /// This project folder, in `workspace`: see [`Folder::check_workspace`].
    #[must_use]
    pub fn within(mut self, workspace: &Folder) -> Self {
        self.workspace = Some(Arc::new(workspace.clone()));
        self
    }

    /// Refuses when the path of the workspace leads to another folder now. The
    /// project folder can be the same one there: it was moved.
    pub fn check_workspace(&self) -> Result<(), FolderReplaced> {
        self.workspace.as_ref().map_or(Ok(()), |one| one.check())
    }

    /// [`Folder::open`] for a project that stays open, without an open file.
    pub(crate) fn of_project(path: &Path) -> Self {
        Self {
            _open: None,
            ..Self::open(path)
        }
    }

    /// The path that the folder was opened with.
    pub fn path(&self) -> &Path {
        &self.path
    }

    /// The same text in each program on this computer that has this folder
    /// open. It has no other meaning.
    pub fn id(&self) -> Option<String> {
        let (volume, number) = self.id?;
        Some(format!("{volume:x}-{number:x}"))
    }

    /// Refuses when the path leads to another folder now. A path that cannot
    /// be read for another reason passes: the next use of it says why.
    pub fn check(&self) -> Result<(), FolderReplaced> {
        let Some(id) = self.id else { return Ok(()) };
        match now(&self.path) {
            Ok(Some(now)) if now != id => Err(FolderReplaced),
            Err(error)
                if matches!(
                    error.kind(),
                    std::io::ErrorKind::NotFound | std::io::ErrorKind::NotADirectory
                ) =>
            {
                Err(FolderReplaced)
            }
            _ => Ok(()),
        }
    }
}

/// On Windows, a share says that it is NTFS when the disk behind it is.
fn is_local(path: &Path) -> bool {
    use std::path::{Component, Prefix};
    !cfg!(windows)
        || std::fs::canonicalize(path).is_ok_and(|real| {
            matches!(
                real.components().next(),
                Some(Component::Prefix(prefix)) if matches!(prefix.kind(), Prefix::VerbatimDisk(_))
            )
        })
}

impl From<&Path> for Folder {
    /// The folder of a project that `path` leads to now, for one export.
    fn from(path: &Path) -> Self {
        Self::open(path)
    }
}

impl From<&PathBuf> for Folder {
    fn from(path: &PathBuf) -> Self {
        Self::open(path)
    }
}

impl From<&Folder> for Folder {
    fn from(folder: &Folder) -> Self {
        folder.clone()
    }
}

fn read(path: &Path) -> std::io::Result<(Option<(u64, u64)>, File)> {
    let mut options = std::fs::OpenOptions::new();
    options.read(true);
    #[cfg(windows)]
    {
        use std::os::windows::fs::OpenOptionsExt as _;
        // Without this flag, Windows opens no folder. No right to the content
        // is necessary.
        const FILE_FLAG_BACKUP_SEMANTICS: u32 = 0x0200_0000;
        options
            .access_mode(0)
            .custom_flags(FILE_FLAG_BACKUP_SEMANTICS);
    }
    let file = options.open(path)?;
    Ok((crate::liveness::folder_id(&file)?, file))
}

/// One question to the system, because each write asks it.
#[cfg(unix)]
fn now(path: &Path) -> std::io::Result<Option<(u64, u64)>> {
    use std::os::unix::fs::MetadataExt as _;
    let found = std::fs::metadata(path)?;
    Ok((found.ino() != 0).then(|| (found.dev(), found.ino())))
}

#[cfg(not(unix))]
fn now(path: &Path) -> std::io::Result<Option<(u64, u64)>> {
    read(path).map(|(id, _)| id)
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    /// Windows and macOS must have the number on their own disk: without it,
    /// each test here says nothing. A container on Linux can have an overlay.
    fn numbered(path: &Path) -> bool {
        let found = Folder::open(path).id().is_some();
        assert!(found || cfg!(target_os = "linux"), "no number for {path:?}");
        found
    }

    #[test]
    fn a_path_that_leads_to_another_folder_is_refused() {
        let scratch = tempfile::tempdir().unwrap();
        let (path, away) = (scratch.path().join("deck"), scratch.path().join("away"));
        std::fs::create_dir(&path).unwrap();
        if !numbered(&path) {
            return;
        }
        let folder = Folder::open(&path);
        assert_eq!(folder.check(), Ok(()));
        assert_eq!(
            Folder::open(&path.join("..").join("deck")).id(),
            folder.id()
        );
        assert_ne!(Folder::open(scratch.path()).id(), folder.id());
        std::fs::write(path.join("file"), "x").unwrap();
        assert_eq!(folder.check(), Ok(()));

        std::fs::rename(&path, &away).unwrap();
        assert_eq!(folder.check(), Err(FolderReplaced));
        std::fs::create_dir(&path).unwrap();
        assert_eq!(folder.check(), Err(FolderReplaced));
        std::fs::remove_dir(&path).unwrap();
        std::fs::write(&path, "a file").unwrap();
        assert_eq!(folder.check(), Err(FolderReplaced));
        std::fs::remove_file(&path).unwrap();
        std::fs::rename(&away, &path).unwrap();
        assert_eq!(folder.check(), Ok(()));
    }

    /// A file system can give the number of a removed folder to a new one.
    #[test]
    fn a_folder_that_is_made_again_is_another_folder() {
        let scratch = tempfile::tempdir().unwrap();
        let path = scratch.path().join("deck");
        // On Windows, no open folder keeps the number.
        if cfg!(windows) || !numbered(scratch.path()) {
            return;
        }
        for _ in 0..20 {
            std::fs::create_dir(&path).unwrap();
            let folder = Folder::open(&path);
            std::fs::remove_dir(&path).unwrap();
            std::fs::create_dir(&path).unwrap();
            assert_eq!(folder.check(), Err(FolderReplaced));
            std::fs::remove_dir(&path).unwrap();
        }
    }

    /// No refusal without a proof.
    #[test]
    fn a_folder_without_a_number_passes() {
        let scratch = tempfile::tempdir().unwrap();
        let mut folder = Folder::open(scratch.path());
        folder.id = None;
        assert_eq!((folder.check(), folder.id()), (Ok(()), None));
        folder.path = scratch.path().join("missing");
        assert_eq!(folder.check(), Ok(()));
        assert_eq!(Folder::open(&folder.path).check(), Ok(()));
    }
}
