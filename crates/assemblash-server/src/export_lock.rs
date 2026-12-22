//! One export at a time puts its files into a folder.
//!
//! The files of one export belong together. Two exports with several files
//! each could otherwise mix. The lock is held for the last check and the
//! renames, never for a render.
//!
//! The system releases the lock with the process, so a process that is killed
//! stops no later export. Nothing has to be cleaned:
//!
//! - Unix locks the folder itself. No file is made.
//! - Windows cannot lock a folder. There it is a file in the folder that one
//!   program can open at a time, and that the system deletes when it closes.
//!   A file of a person with this name is only opened. It never changes and it
//!   stays.
//!
//! Some network file systems have no such lock. An export goes on without it
//! there, and each file on its own is still complete. The promise not to
//! replace a file does not need the lock.

use std::fs::File;
use std::io::{Error, ErrorKind, Result};
use std::path::Path;
use std::time::{Duration, Instant};

/// The renames of the largest set take less than a second. This is for a
/// process that is stopped in the middle, and for another program that locks
/// the folder for itself.
const LONGEST_WAIT: Duration = Duration::from_secs(30);

/// Held until it is dropped.
#[derive(Debug)]
pub(crate) struct FolderLock {
    _file: Option<File>,
}

enum Refused {
    /// Another export has it.
    Busy,
    /// This file system or this folder has no lock.
    NoLock,
}

impl FolderLock {
    /// Waits until no other export writes into the real folder `folder`.
    pub(crate) fn take(folder: &Path) -> Result<Self> {
        Self::take_within(folder, LONGEST_WAIT)
    }

    fn take_within(folder: &Path, longest: Duration) -> Result<Self> {
        let start = Instant::now();
        loop {
            match lock(folder) {
                Ok(file) => return Ok(Self { _file: Some(file) }),
                Err(Refused::NoLock) => return Ok(Self { _file: None }),
                Err(Refused::Busy) if start.elapsed() < longest => {
                    std::thread::sleep(Duration::from_millis(5));
                }
                Err(Refused::Busy) => {
                    return Err(Error::new(
                        ErrorKind::TimedOut,
                        "another program keeps this folder locked; try again when it is done",
                    ));
                }
            }
        }
    }
}

#[cfg(unix)]
fn lock(folder: &Path) -> std::result::Result<File, Refused> {
    let file = File::open(folder).map_err(|_| Refused::NoLock)?;
    match file.try_lock() {
        Ok(()) => Ok(file),
        Err(std::fs::TryLockError::WouldBlock) => Err(Refused::Busy),
        Err(std::fs::TryLockError::Error(_)) => Err(Refused::NoLock),
    }
}

/// The file that Windows uses as the lock of a folder.
#[cfg(windows)]
const LOCK_FILE: &str = ".export-lock.tmp";

#[cfg(windows)]
fn lock(folder: &Path) -> std::result::Result<File, Refused> {
    use std::os::windows::fs::OpenOptionsExt as _;
    const GENERIC_WRITE: u32 = 0x4000_0000;
    const DELETE: u32 = 0x0001_0000;
    const FILE_FLAG_DELETE_ON_CLOSE: u32 = 0x0400_0000;
    // The file is open in another process, or was closed a moment ago and the
    // system still deletes it.
    const ERROR_ACCESS_DENIED: i32 = 5;
    const ERROR_SHARING_VIOLATION: i32 = 32;
    let path = folder.join(LOCK_FILE);
    let refused = |error: Error| match error.raw_os_error() {
        // Never a file that can be opened, so there is nothing to wait for.
        _ if path.is_dir() || path.is_symlink() => Refused::NoLock,
        Some(ERROR_ACCESS_DENIED | ERROR_SHARING_VIOLATION) => Refused::Busy,
        // The file of another export went away between the two steps.
        _ if error.kind() == ErrorKind::NotFound => Refused::Busy,
        _ => Refused::NoLock,
    };
    // Only a file that this call makes is deleted when it closes.
    let made = std::fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .access_mode(GENERIC_WRITE | DELETE)
        .share_mode(0)
        .custom_flags(FILE_FLAG_DELETE_ON_CLOSE)
        .open(&path);
    match made {
        Err(error) if error.kind() == ErrorKind::AlreadyExists => std::fs::OpenOptions::new()
            .read(true)
            .share_mode(0)
            .open(&path)
            .map_err(refused),
        made => made.map_err(refused),
    }
}

#[cfg(not(any(unix, windows)))]
fn lock(_folder: &Path) -> std::result::Result<File, Refused> {
    Err(Refused::NoLock)
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    #[test]
    fn one_at_a_time_has_the_folder_and_nothing_stays_in_it() {
        let folder = tempfile::tempdir().unwrap();
        let short = Duration::from_millis(50);
        for _ in 0..3 {
            let lock = FolderLock::take(folder.path()).unwrap();
            let error = FolderLock::take_within(folder.path(), short).unwrap_err();
            assert_eq!(error.kind(), ErrorKind::TimedOut);
            // Another folder is free.
            let other = tempfile::tempdir().unwrap();
            FolderLock::take_within(other.path(), short).unwrap();
            drop(lock);
        }
        FolderLock::take(folder.path()).unwrap();
        assert_eq!(std::fs::read_dir(folder.path()).unwrap().count(), 0);
    }

    /// A person can have a file with the name of the lock.
    #[cfg(windows)]
    #[test]
    fn a_file_with_the_name_of_the_lock_stays_as_it_is() {
        let folder = tempfile::tempdir().unwrap();
        let short = Duration::from_millis(50);
        let path = folder.path().join(LOCK_FILE);
        std::fs::write(&path, b"mine").unwrap();
        for _ in 0..3 {
            let lock = FolderLock::take(folder.path()).unwrap();
            assert!(lock._file.is_some());
            // It is a lock like the other one.
            let error = FolderLock::take_within(folder.path(), short).unwrap_err();
            assert_eq!(error.kind(), ErrorKind::TimedOut);
            drop(lock);
            assert_eq!(std::fs::read(&path).unwrap(), b"mine");
        }
        // A folder with this name is no lock, and no reason to wait.
        std::fs::remove_file(&path).unwrap();
        std::fs::create_dir(&path).unwrap();
        FolderLock::take_within(folder.path(), short).unwrap();
        assert!(path.is_dir());
    }
}
