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
    std::fs::OpenOptions::new()
        .write(true)
        .create(true)
        .truncate(false)
        .access_mode(GENERIC_WRITE | DELETE)
        .share_mode(0)
        .custom_flags(FILE_FLAG_DELETE_ON_CLOSE)
        .open(folder.join(".export-lock.tmp"))
        .map_err(|error| match error.raw_os_error() {
            Some(ERROR_ACCESS_DENIED | ERROR_SHARING_VIOLATION) => Refused::Busy,
            _ => Refused::NoLock,
        })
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
}
