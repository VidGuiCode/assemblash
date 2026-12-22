//! Writing export files so that a failure leaves the old files as they were.
//!
//! The bytes go to a temporary file beside the output, and a rename puts it
//! in place. A full disk, a stopped process or a refused rename then leaves
//! the earlier export complete. [`FileSet`] does the same for the files of
//! one export together: all of them are new, or none is.

use std::io::{Error, ErrorKind, Result, Write as _};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Mutex, PoisonError};

use assemblash_core::copy::move_entry;

/// Writes `bytes` to `path`, in place of a file that is there.
///
/// A link at `path` is replaced and not followed, so a link in an `exports/`
/// folder cannot send a file out of the project.
pub fn replace_file(path: &Path, bytes: &[u8]) -> Result<()> {
    let set = FileSet::default();
    set.stage(path, bytes)?;
    set.publish()
}

/// Writes `bytes` to a path that a person gave, for example on the command
/// line.
///
/// A link is followed, and a device or a pipe such as `/dev/stdout` is written
/// directly, as every program does with such a path. A file is replaced with
/// [`replace_file`]. Where the folder does not permit that, for example with
/// one file mounted into a container, the file itself is written.
pub fn write_output(path: &Path, bytes: &[u8]) -> Result<()> {
    let is_link = path.is_symlink();
    let target = match std::fs::canonicalize(path) {
        Ok(target) if is_link => target,
        _ => path.to_path_buf(),
    };
    let old = std::fs::metadata(&target).ok();
    let not_a_file = old.as_ref().is_some_and(|old| !old.is_file());
    if not_a_file || (old.is_none() && is_link) {
        return std::fs::write(path, bytes);
    }
    match replace_file(&target, bytes) {
        Err(error)
            if old.is_some()
                && matches!(
                    error.kind(),
                    ErrorKind::PermissionDenied
                        | ErrorKind::ReadOnlyFilesystem
                        | ErrorKind::ResourceBusy
                        | ErrorKind::CrossesDevices
                ) =>
        {
            std::fs::write(path, bytes)
        }
        result => result,
    }
}

/// One written file that is not in place yet.
#[derive(Debug)]
struct Staged {
    temporary: PathBuf,
    target: PathBuf,
}

/// The files of one export, written but not in place yet.
///
/// Dropping the set without [`FileSet::publish`] removes what it wrote and
/// changes no output file.
#[derive(Debug, Default)]
pub struct FileSet {
    staged: Mutex<Vec<Staged>>,
}

impl FileSet {
    /// Writes one file beside its target. Several threads can do this at the
    /// same time.
    pub fn stage(&self, target: &Path, bytes: &[u8]) -> Result<()> {
        let old = target.symlink_metadata().ok();
        if let Some(old) = &old {
            if old.is_dir() {
                return Err(Error::new(
                    ErrorKind::IsADirectory,
                    "a folder has this name",
                ));
            }
            // A rename does not ask for the permission of the file it
            // replaces. A write did, and a file that a person protected
            // stays protected.
            if old.is_file() && old.permissions().readonly() {
                return Err(Error::new(
                    ErrorKind::PermissionDenied,
                    "the file is read-only",
                ));
            }
        }
        let (temporary, mut file) = create_beside(target)?;
        // Recorded before the bytes, so that a failed write is removed too.
        self.staged
            .lock()
            .unwrap_or_else(PoisonError::into_inner)
            .push(Staged {
                temporary: temporary.clone(),
                target: target.to_path_buf(),
            });
        file.write_all(bytes)?;
        drop(file);
        if let Some(old) = old.filter(std::fs::Metadata::is_file) {
            std::fs::set_permissions(&temporary, old.permissions())?;
        }
        Ok(())
    }

    /// Puts every file in place. When one cannot be put there, the files
    /// before it go back to what they were.
    pub fn publish(self) -> Result<()> {
        let staged =
            std::mem::take(&mut *self.staged.lock().unwrap_or_else(PoisonError::into_inner));
        // One rename is complete or did not happen, so one file needs no way
        // back.
        let mut kept = Kept::default();
        if staged.len() > 1 {
            for file in &staged {
                if let Err(error) = kept.keep(&file.target) {
                    remove_all(staged.iter().map(|file| &file.temporary));
                    return Err(error);
                }
            }
        }
        for (index, file) in staged.iter().enumerate() {
            if let Err(error) = move_entry(&file.temporary, &file.target) {
                kept.restore(index);
                remove_all(staged.iter().map(|file| &file.temporary));
                return Err(error);
            }
        }
        Ok(())
    }
}

impl Drop for FileSet {
    fn drop(&mut self) {
        let staged = self
            .staged
            .get_mut()
            .unwrap_or_else(PoisonError::into_inner);
        remove_all(staged.iter().map(|file| &file.temporary));
    }
}

/// The old files of a set, under second names, until the set is in place.
///
/// The old files also stay under their own names. A process that stops in the
/// middle leaves each output file complete: the old one or the new one.
#[derive(Default)]
struct Kept {
    files: Vec<(PathBuf, Option<PathBuf>)>,
}

impl Kept {
    fn keep(&mut self, target: &Path) -> Result<()> {
        let second = match target.symlink_metadata() {
            Err(error) if error.kind() == ErrorKind::NotFound => None,
            Err(error) => return Err(error),
            Ok(_) => Some(second_name(target)?),
        };
        self.files.push((target.to_path_buf(), second));
        Ok(())
    }

    /// Takes back the first `count` files.
    fn restore(&mut self, count: usize) {
        for (target, second) in self.files.iter_mut().take(count) {
            match second {
                Some(path) => {
                    if move_entry(path, target).is_ok() {
                        *second = None;
                    }
                }
                None => {
                    let _ = std::fs::remove_file(target);
                }
            }
        }
    }
}

impl Drop for Kept {
    fn drop(&mut self) {
        remove_all(self.files.iter().filter_map(|(_, second)| second.as_ref()));
    }
}

/// Gives the file at `target` a second name beside it: a hard link, or a copy
/// on a file system without hard links.
fn second_name(target: &Path) -> Result<PathBuf> {
    loop {
        let path = beside(target);
        match std::fs::hard_link(target, &path) {
            Ok(()) => return Ok(path),
            Err(error) if error.kind() == ErrorKind::AlreadyExists => {}
            Err(_) => {
                let (path, file) = create_beside(target)?;
                drop(file);
                if let Err(error) = std::fs::copy(target, &path) {
                    let _ = std::fs::remove_file(&path);
                    return Err(error);
                }
                return Ok(path);
            }
        }
    }
}

fn create_beside(target: &Path) -> Result<(PathBuf, std::fs::File)> {
    loop {
        let path = beside(target);
        match std::fs::OpenOptions::new()
            .write(true)
            .create_new(true)
            .open(&path)
        {
            Ok(file) => return Ok((path, file)),
            // A stopped process with the same number left it.
            Err(error) if error.kind() == ErrorKind::AlreadyExists => {}
            Err(error) => return Err(error),
        }
    }
}

/// A new name in the folder of `target`.
fn beside(target: &Path) -> PathBuf {
    static NEXT: AtomicU64 = AtomicU64::new(0);
    let number = NEXT.fetch_add(1, Ordering::Relaxed);
    target.with_file_name(format!(".export-{}-{number}.tmp", std::process::id()))
}

fn remove_all<'a>(paths: impl Iterator<Item = &'a PathBuf>) {
    for path in paths {
        let _ = std::fs::remove_file(path);
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    fn names(directory: &Path) -> Vec<String> {
        let mut names: Vec<_> = std::fs::read_dir(directory)
            .unwrap()
            .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
            .collect();
        names.sort();
        names
    }

    #[test]
    fn a_file_is_replaced_and_nothing_else_stays() {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("a.png");
        replace_file(&path, b"one").unwrap();
        replace_file(&path, b"two").unwrap();
        assert_eq!(std::fs::read(&path).unwrap(), b"two");
        assert_eq!(names(directory.path()), ["a.png"]);
    }

    #[test]
    fn a_set_that_is_not_published_changes_nothing() {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("a.png");
        std::fs::write(&path, b"old").unwrap();
        let set = FileSet::default();
        set.stage(&path, b"new").unwrap();
        set.stage(&directory.path().join("b.png"), b"new").unwrap();
        drop(set);
        assert_eq!(std::fs::read(&path).unwrap(), b"old");
        assert_eq!(names(directory.path()), ["a.png"]);
    }

    /// The third file cannot be put in place. The first two go back.
    #[test]
    fn a_set_that_fails_in_the_middle_goes_back() {
        let directory = tempfile::tempdir().unwrap();
        let at = |name: &str| directory.path().join(name);
        std::fs::write(at("a.png"), b"old").unwrap();
        let set = FileSet::default();
        for name in ["a.png", "b.png", "c.png"] {
            set.stage(&at(name), b"new").unwrap();
        }
        let third = set.staged.lock().unwrap()[2].temporary.clone();
        std::fs::remove_file(third).unwrap();
        set.publish().unwrap_err();
        assert_eq!(std::fs::read(at("a.png")).unwrap(), b"old");
        assert_eq!(names(directory.path()), ["a.png"]);
    }

    /// A folder took the name of the third file after the files were written.
    #[test]
    fn a_set_with_a_blocked_name_changes_nothing() {
        let directory = tempfile::tempdir().unwrap();
        let at = |name: &str| directory.path().join(name);
        std::fs::write(at("a.png"), b"old").unwrap();
        let set = FileSet::default();
        for name in ["a.png", "b.png", "c.png"] {
            set.stage(&at(name), b"new").unwrap();
        }
        std::fs::create_dir(at("c.png")).unwrap();
        set.publish().unwrap_err();
        assert_eq!(std::fs::read(at("a.png")).unwrap(), b"old");
        assert_eq!(names(directory.path()), ["a.png", "c.png"]);
    }

    #[test]
    fn a_complete_set_replaces_old_files_and_removes_their_second_names() {
        let directory = tempfile::tempdir().unwrap();
        let at = |name: &str| directory.path().join(name);
        std::fs::write(at("a.png"), b"old").unwrap();
        let set = FileSet::default();
        set.stage(&at("a.png"), b"new a").unwrap();
        set.stage(&at("b.png"), b"new b").unwrap();
        set.publish().unwrap();
        assert_eq!(std::fs::read(at("a.png")).unwrap(), b"new a");
        assert_eq!(std::fs::read(at("b.png")).unwrap(), b"new b");
        assert_eq!(names(directory.path()), ["a.png", "b.png"]);
    }

    #[test]
    fn a_read_only_file_and_a_folder_are_refused() {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("a.png");
        std::fs::write(&path, b"old").unwrap();
        let mut permissions = std::fs::metadata(&path).unwrap().permissions();
        let open = permissions.clone();
        permissions.set_readonly(true);
        std::fs::set_permissions(&path, permissions).unwrap();
        replace_file(&path, b"new").unwrap_err();
        assert_eq!(std::fs::read(&path).unwrap(), b"old");
        std::fs::set_permissions(&path, open).unwrap();
        std::fs::create_dir(directory.path().join("b.png")).unwrap();
        replace_file(&directory.path().join("b.png"), b"new").unwrap_err();
        assert_eq!(names(directory.path()), ["a.png", "b.png"]);
    }

    /// A path that a person gave keeps its meaning: the link stays, and the
    /// file behind it changes.
    #[cfg(unix)]
    #[test]
    fn a_given_link_and_a_device_are_written_through() {
        let directory = tempfile::tempdir().unwrap();
        let real = directory.path().join("real.png");
        std::fs::write(&real, b"old").unwrap();
        let link = directory.path().join("link.png");
        std::os::unix::fs::symlink(&real, &link).unwrap();
        write_output(&link, b"new").unwrap();
        assert!(link.is_symlink());
        assert_eq!(std::fs::read(&real).unwrap(), b"new");
        let nowhere = directory.path().join("nowhere.png");
        std::os::unix::fs::symlink(directory.path().join("later.png"), &nowhere).unwrap();
        write_output(&nowhere, b"new").unwrap();
        assert!(nowhere.is_symlink());
        write_output(Path::new("/dev/null"), b"new").unwrap();
        assert!(!Path::new("/dev/null").metadata().unwrap().is_file());
    }

    /// A link in the folder never sends the bytes to another place.
    #[cfg(unix)]
    #[test]
    fn a_link_is_replaced_and_its_target_is_not_written() {
        let directory = tempfile::tempdir().unwrap();
        let outside = tempfile::tempdir().unwrap();
        let secret = outside.path().join("secret");
        std::fs::write(&secret, b"keep").unwrap();
        let path = directory.path().join("a.png");
        std::os::unix::fs::symlink(&secret, &path).unwrap();
        replace_file(&path, b"new").unwrap();
        assert_eq!(std::fs::read(&secret).unwrap(), b"keep");
        assert_eq!(std::fs::read(&path).unwrap(), b"new");
    }
}
