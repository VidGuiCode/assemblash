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
//! A cut takes out only the line that it is for, or a beginning of it. A sync
//! program can replace the file after the failure. When something else is
//! there, nothing is cut and nothing is written:
//! [`crate::history::HistoryError::Changed`].
//!
//! Every write to the two files goes through [`JournalFile`], except the
//! repair of the last line when a journal is read, and the replacement of the
//! full project journal in one rename.

use std::io::{Read as _, Seek as _, SeekFrom, Write as _};
use std::path::Path;

/// What the file has of an entry that had to go.
#[derive(Debug)]
pub(crate) enum Fate {
    /// The entry is gone: the edit is refused.
    Gone,
    /// The entry was written and flushed, and it is still there: the edit
    /// stands.
    Stays,
    /// Another program changed the file.
    Changed,
    /// The length of the file cannot be read.
    Unknown(std::io::Error),
}

/// An entry that was not appended, or a cut that was not made.
#[derive(Debug)]
pub(crate) enum AppendError {
    /// The file has no such entry. The text says what did not work.
    Refused(&'static str, std::io::Error),
    /// Another program changed the file, so nothing was written.
    Changed,
    /// The entry can be in the file, but the disk did not confirm it.
    Uncertain(std::io::Error),
}

/// A line of a journal, and where it starts.
#[derive(Debug, Clone)]
pub(crate) struct Line {
    pub(crate) start: u64,
    pub(crate) bytes: Vec<u8>,
}

/// What must be known to append to a journal file and to cut it back.
#[derive(Debug, Default)]
pub(crate) struct JournalFile {
    /// The newest entry, while it can still be taken back.
    newest: Option<Line>,
    /// The line that must go before the next entry.
    owed: Option<Line>,
}

impl JournalFile {
    /// A file that was just made with all its entries, which can go together.
    pub(crate) fn made(text: String) -> Self {
        Self {
            newest: Some(Line {
                start: 0,
                bytes: text.into_bytes(),
            }),
            owed: None,
        }
    }

    /// Whether a line has to be cut off first.
    pub(crate) fn owes(&self) -> bool {
        self.owed.is_some()
    }

    /// Names a half-written last line that reading dropped.
    pub(crate) fn owe(&mut self, line: Line) {
        self.owed = Some(line);
    }

    /// Makes a cut that did not work before.
    pub(crate) fn settle(&mut self, path: &Path) -> Result<(), AppendError> {
        if let Some(line) = &self.owed {
            cut_file(path, line)?;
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
        self.settle(path)?;
        if let Some(parent) = path.parent() {
            std::fs::create_dir_all(parent).map_err(refused("creating the folder of"))?;
        }
        let mut file = std::fs::OpenOptions::new()
            .create(true)
            .append(true)
            .open(path)
            .map_err(refused("opening"))?;
        let start = file.metadata().map_err(refused("reading"))?.len();
        let written = write_line(&mut file, line.as_bytes(), path)
            .map_err(|error| ("appending to", error))
            .and_then(|()| flush(&file, path).map_err(|error| ("flushing", error)));
        drop(file);
        let line = Line {
            start,
            bytes: line.as_bytes().to_vec(),
        };
        let Err((what, error)) = written else {
            self.newest = Some(line);
            return Ok(());
        };
        match self.cut(path, line) {
            Fate::Gone => Err(AppendError::Refused(what, error)),
            Fate::Changed => Err(AppendError::Changed),
            Fate::Stays | Fate::Unknown(_) => Err(AppendError::Uncertain(error)),
        }
    }

    /// Takes the newest entry out again, because a later step of the edit did
    /// not work.
    pub(crate) fn take_back(&mut self, path: &Path) -> Fate {
        let Some(line) = self.newest.take() else {
            return Fate::Stays;
        };
        let fate = self.cut(path, line);
        if matches!(fate, Fate::Stays) {
            self.owed = None;
        }
        fate
    }

    /// Cuts `line` out of the end of the file.
    fn cut(&mut self, path: &Path, line: Line) -> Fate {
        if cut_file(path, &line).is_ok() {
            return Fate::Gone;
        }
        let fate = match rest_of(path, &line) {
            // An entry without its line end is an entry too.
            Ok(Some(rest)) if rest + 1 < line.bytes.len() => Fate::Gone,
            Ok(Some(_)) => Fate::Stays,
            Ok(None) => Fate::Changed,
            Err(error) => Fate::Unknown(error),
        };
        self.owed = Some(line);
        fate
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

/// Cuts a file back to the start of `line`, and flushes that. Only `line`, or
/// a beginning of it, can go.
fn cut_file(path: &Path, line: &Line) -> Result<(), AppendError> {
    let refused = |error| AppendError::Refused("repairing", error);
    if faults::fails(faults::Fault::Cut, path) {
        return Err(refused(faults::error()));
    }
    let mut file = match std::fs::OpenOptions::new()
        .read(true)
        .write(true)
        .open(path)
    {
        Ok(file) => file,
        // The journal of the first page change goes as a file.
        Err(error) if error.kind() == std::io::ErrorKind::NotFound && line.start == 0 => {
            return Ok(());
        }
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => {
            return Err(AppendError::Changed);
        }
        Err(error) => return Err(refused(error)),
    };
    match rest_in(&mut file, line).map_err(refused)? {
        None => return Err(AppendError::Changed),
        Some(0) => {}
        Some(_) => file.set_len(line.start).map_err(refused)?,
    }
    if faults::fails(faults::Fault::CutFlush, path) {
        return Err(refused(faults::error()));
    }
    file.sync_all().map_err(refused)
}

fn rest_of(path: &Path, line: &Line) -> std::io::Result<Option<usize>> {
    if faults::fails(faults::Fault::Length, path) {
        return Err(faults::error());
    }
    rest_in(&mut std::fs::File::open(path)?, line)
}

/// How much of `line` the file ends with. `None` when the file is shorter
/// than before `line`, or when something else is there.
fn rest_in(file: &mut std::fs::File, line: &Line) -> std::io::Result<Option<usize>> {
    if file.metadata()?.len() < line.start {
        return Ok(None);
    }
    file.seek(SeekFrom::Start(line.start))?;
    let mut rest = Vec::new();
    file.take(line.bytes.len() as u64 + 1)
        .read_to_end(&mut rest)?;
    Ok(line.bytes.starts_with(&rest).then_some(rest.len()))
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
