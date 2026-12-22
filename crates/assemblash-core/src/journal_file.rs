//! The file of an append-only journal: the history of a document
//! ([`crate::history`]) and the project journal ([`crate::pages`]).
//!
//! # The answer agrees with the file
//!
//! A caller answers an edit from what the journal has after it:
//!
//! - "Success" only when the entry stays.
//! - "Refused, nothing changed" only when the entry is gone.
//! - When neither can be known, a different error says that the edit may have
//!   been saved ([`crate::history::HistoryError::Uncertain`]).
//!
//! An entry is there when its line can be read: the length of the file
//! decides, not the result of the last call. A cut whose flush fails did take
//! the entry out. The next open drops a line that is there only in part.
//!
//! Each cut that did not work, or that was not flushed, is made again before
//! the next entry. Without it, nothing is written.
//!
//! Every write to the two files goes through [`JournalFile`], except the
//! repair of the last line when a journal is read, and the replacement of the
//! full project journal in one rename.

use std::io::Write as _;
use std::path::Path;

/// What the file has of an entry that had to go.
#[derive(Debug)]
pub(crate) enum Fate {
    /// The entry is gone: the edit is refused.
    Gone,
    /// The entry was written and flushed, and it is still there: the edit
    /// stands.
    Stays,
    /// The length of the file cannot be read.
    Unknown(std::io::Error),
}

/// An entry that was not appended.
#[derive(Debug)]
pub(crate) enum AppendError {
    /// The file has no such entry. The text says what did not work.
    Refused(&'static str, std::io::Error),
    /// The entry can be in the file, but the disk did not confirm it.
    Uncertain(std::io::Error),
}

/// What must be known to append to a journal file and to cut it back.
#[derive(Debug, Default)]
pub(crate) struct JournalFile {
    /// The lengths before and after the newest entry, while that entry can
    /// still be taken back.
    newest: Option<(u64, u64)>,
    /// The length that the file must be cut back to before the next entry.
    owed: Option<u64>,
}

impl JournalFile {
    /// A file that was just made with all its entries, which can go together.
    pub(crate) fn made(length: u64) -> Self {
        Self {
            newest: Some((0, length)),
            owed: None,
        }
    }

    /// Makes a cut that did not work before.
    pub(crate) fn settle(&mut self, path: &Path) -> std::io::Result<()> {
        if let Some(length) = self.owed {
            cut_file(path, length)?;
            self.owed = None;
        }
        Ok(())
    }

    /// Appends one line, with its line end, and flushes it to the disk before
    /// the caller is told: a journal that lives only in the page cache is not
    /// an audit trail. When that fails, the file is cut back.
    pub(crate) fn append(&mut self, path: &Path, line: &str) -> Result<(), AppendError> {
        let refused = |what| move |error| AppendError::Refused(what, error);
        self.newest = None;
        self.settle(path).map_err(refused("repairing"))?;
        if let Some(parent) = path.parent() {
            std::fs::create_dir_all(parent).map_err(refused("creating the folder of"))?;
        }
        let mut file = std::fs::OpenOptions::new()
            .create(true)
            .append(true)
            .open(path)
            .map_err(refused("opening"))?;
        let before = file.metadata().map_err(refused("reading"))?.len();
        let after = before + line.len() as u64;
        let written = write_line(&mut file, line.as_bytes(), path)
            .map_err(|error| ("appending to", error))
            .and_then(|()| flush(&file, path).map_err(|error| ("flushing", error)));
        drop(file);
        let Err((what, error)) = written else {
            self.newest = Some((before, after));
            return Ok(());
        };
        match self.cut(path, before, after) {
            Fate::Gone => Err(AppendError::Refused(what, error)),
            Fate::Stays | Fate::Unknown(_) => Err(AppendError::Uncertain(error)),
        }
    }

    /// Takes the newest entry out again, because a later step of the edit did
    /// not work.
    pub(crate) fn take_back(&mut self, path: &Path) -> Fate {
        let Some((before, after)) = self.newest.take() else {
            return Fate::Stays;
        };
        let fate = self.cut(path, before, after);
        if matches!(fate, Fate::Stays) {
            self.owed = None;
        }
        fate
    }

    /// Cuts the file back to `before`, from an entry that ends at `after`.
    fn cut(&mut self, path: &Path, before: u64, after: u64) -> Fate {
        if cut_file(path, before).is_ok() {
            return Fate::Gone;
        }
        self.owed = Some(before);
        match length_of(path) {
            // An entry without its line end is an entry too.
            Ok(length) if length + 1 < after => Fate::Gone,
            Ok(_) => Fate::Stays,
            Err(error) => Fate::Unknown(error),
        }
    }
}

fn write_line(file: &mut std::fs::File, line: &[u8], path: &Path) -> std::io::Result<()> {
    if faults::fails(faults::Fault::Write, path) {
        file.write_all(&line[..line.len() / 2])?;
        return Err(faults::error());
    }
    file.write_all(line)
}

fn flush(file: &std::fs::File, path: &Path) -> std::io::Result<()> {
    if faults::fails(faults::Fault::Flush, path) {
        return Err(faults::error());
    }
    file.sync_all()
}

/// Cuts a file back to a length that it had, and flushes that.
fn cut_file(path: &Path, length: u64) -> std::io::Result<()> {
    if faults::fails(faults::Fault::Cut, path) {
        return Err(faults::error());
    }
    let file = match std::fs::OpenOptions::new().write(true).open(path) {
        Ok(file) => file,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(()),
        Err(error) => return Err(error),
    };
    if file.metadata()?.len() > length {
        file.set_len(length)?;
    }
    if faults::fails(faults::Fault::CutFlush, path) {
        return Err(faults::error());
    }
    file.sync_all()
}

fn length_of(path: &Path) -> std::io::Result<u64> {
    if faults::fails(faults::Fault::Length, path) {
        return Err(faults::error());
    }
    Ok(std::fs::metadata(path)?.len())
}

/// Failures that no file on the disk can cause on each platform. Only unit
/// tests can set them.
pub(crate) mod faults {
    use std::path::Path;

    #[derive(Debug, Clone, Copy, PartialEq, Eq)]
    pub(crate) enum Fault {
        /// Half of a journal line is written.
        Write,
        /// A journal line is written in full, and not flushed.
        Flush,
        /// The journal is not cut.
        Cut,
        /// The journal is cut, and that is not flushed.
        CutFlush,
        /// The length of the journal cannot be read.
        Length,
        /// The snapshot does not get to its place.
        Install,
    }

    pub(crate) fn error() -> std::io::Error {
        std::io::Error::other("a test stopped this")
    }

    #[cfg(not(test))]
    pub(crate) const fn fails(_: Fault, _: &Path) -> bool {
        false
    }

    #[cfg(test)]
    thread_local! {
        static SET: std::cell::RefCell<Vec<(&'static str, Fault)>> =
            const { std::cell::RefCell::new(Vec::new()) };
    }

    /// Makes `faults`, and no others, happen for the files directly in a
    /// folder of this name.
    #[cfg(test)]
    pub(crate) fn set(folder: &'static str, faults: &[Fault]) {
        SET.take();
        also(folder, faults);
    }

    #[cfg(test)]
    pub(crate) fn also(folder: &'static str, faults: &[Fault]) {
        SET.with_borrow_mut(|set| set.extend(faults.iter().map(|fault| (folder, *fault))));
    }

    #[cfg(test)]
    pub(crate) fn fails(fault: Fault, path: &Path) -> bool {
        SET.with_borrow(|set| {
            set.iter().any(|(folder, set)| {
                *set == fault && path.parent().is_some_and(|dir| dir.ends_with(folder))
            })
        })
    }
}

#[cfg(test)]
mod tests;
