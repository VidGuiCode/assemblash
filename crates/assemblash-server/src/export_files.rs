//! Every file that an export writes: over HTTP and MCP, and on the command
//! line. No other code writes one.
//!
//! # May I write here
//!
//! [`ExportFolder::check`] answers this, before a file or a folder is made.
//! It looks at the *real* path, with each link followed.
//!
//! 1. HTTP and MCP write into `exports/` of one project. The folder and the
//!    file must be inside the project folder. [`ExportFolder::read`] has the
//!    same rule. The command line writes where the person says.
//! 2. An output is never a file of a project: `document.json`, `pages.json`,
//!    `history/`, `pages/`, `assets/` and the lock
//!    ([`assemblash_core::storage::is_project_file`]). This holds for each
//!    project, also through a link. A second name of such a file (a hard
//!    link) is refused for the projects that the export reads, on Unix.
//! 3. An output that is there is a normal file. A pipe or a device is
//!    permitted in one case only: a person gives it as the one output on the
//!    command line, such as `/dev/stdout`.
//!
//! # How
//!
//! 1. The bytes go to a new file beside the output, and a rename puts it in
//!    place ([`ExportFolder::write`]). A full disk or a stopped process
//!    leaves the earlier export complete. If that is not possible, the export
//!    fails. It never writes into the old file instead.
//! 2. The files of one export with several files are all new, or none is
//!    ([`FileSet`]).
//! 3. A pipe or a device takes the bytes directly.
//! 4. On the command line, an export without a page selection writes into the
//!    file that is there ([`write_in_place`]), as each version before 1.17.3
//!    does. Its hard links and its folder stay as they are.
//!
//! A link in the folder is replaced by the new file. The one output that a
//! person gives is different: its link stays, and the file behind it changes.
//!
//! The rules hold against a wrong path and a prepared project. They are not a
//! defence against a program that changes the folder in the same moment and
//! can already write into it.

use std::ffi::OsStr;
use std::io::{Error, ErrorKind, Write as _};
use std::path::{Component, Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Mutex, PoisonError};

use assemblash_core::copy::{move_entry, EXPORTS_DIR};
use assemblash_core::storage::is_project_file;

/// Why an export did not write, or read, a file.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum OutputError {
    /// Rule 1.
    #[error("{} is outside the project folder, or a link leads there", path.display())]
    OutsideProject {
        /// The output as the caller named it.
        path: PathBuf,
    },
    /// Rule 2.
    #[error("{} is, or links to, a file of a project; give another output", path.display())]
    ProjectFile {
        /// The output as the caller named it.
        path: PathBuf,
    },
    /// Rule 3.
    #[error("{} is not a normal file, for example a pipe or a device", path.display())]
    SpecialFile {
        /// The output as the caller named it.
        path: PathBuf,
    },
    /// The file system refused.
    #[error("{operation} {}: {source}", path.display())]
    Io {
        /// What was tried.
        operation: &'static str,
        /// The file or the folder.
        path: PathBuf,
        /// Why.
        source: Error,
    },
}

type Result<T> = std::result::Result<T, OutputError>;

fn io(operation: &'static str, path: &Path, source: Error) -> OutputError {
    OutputError::Io {
        operation,
        path: path.to_path_buf(),
        source,
    }
}

/// Who chose the folder, and which projects the export reads.
#[derive(Debug, Clone)]
enum Owner {
    /// `exports/` of this project.
    Project(PathBuf),
    /// A person, on the command line.
    Person { projects: Vec<PathBuf> },
}

/// The folder that the files of one export go to.
#[derive(Debug, Clone)]
pub struct ExportFolder {
    path: PathBuf,
    owner: Owner,
}

impl ExportFolder {
    /// `exports/` of a project, for HTTP and MCP.
    pub fn in_project(project_dir: &Path) -> Self {
        Self {
            path: project_dir.join(EXPORTS_DIR),
            owner: Owner::Project(project_dir.to_path_buf()),
        }
    }

    /// The folder and the file name of an output that a person gave.
    ///
    /// A path that ends with a separator or with `.` names a folder. It is
    /// refused, as the system does when a program opens it.
    pub fn of_output<'a>(output: &'a Path, projects: &[PathBuf]) -> Result<(Self, &'a OsStr)> {
        let text = output.to_string_lossy();
        let ends_as_folder = text.ends_with(std::path::is_separator)
            || text
                .strip_suffix('.')
                .is_some_and(|rest| rest.ends_with(std::path::is_separator));
        match output.file_name() {
            Some(name) if !ends_as_folder => Ok((
                Self {
                    path: output.parent().map(Path::to_path_buf).unwrap_or_default(),
                    owner: Owner::Person {
                        projects: projects.to_vec(),
                    },
                },
                name,
            )),
            _ => Err(io("writing", output, ErrorKind::IsADirectory.into())),
        }
    }

    /// The path of a file in this folder, as the caller named it.
    pub fn path_of(&self, name: impl AsRef<OsStr>) -> PathBuf {
        self.path.join(name.as_ref())
    }

    /// Whether something has this name already. A link that leads nowhere
    /// counts.
    pub fn has(&self, name: impl AsRef<OsStr>) -> bool {
        self.path_of(name).symlink_metadata().is_ok()
    }

    /// May each of these files be written here? See the rules of this module.
    /// `names` are the files of one export. Nothing is written.
    pub fn check<N: AsRef<OsStr>>(&self, names: &[N]) -> Result<()> {
        for name in names {
            let path = self.path_of(name);
            self.check_path(&path, false)?;
        }
        Ok(())
    }

    /// Answers the real path.
    fn check_path(&self, path: &Path, special_is_good: bool) -> Result<PathBuf> {
        let real = real_path(path).map_err(|error| io("finding", path, error))?;
        let projects = match &self.owner {
            Owner::Project(project) => {
                let inside = std::fs::canonicalize(project)
                    .map_err(|error| io("finding", project, error))?;
                if !real.starts_with(&inside) || real == inside {
                    return Err(OutputError::OutsideProject {
                        path: path.to_path_buf(),
                    });
                }
                std::slice::from_ref(project)
            }
            Owner::Person { projects } => projects,
        };
        if is_project_file(&real) || has_name_in(&real, projects) {
            return Err(OutputError::ProjectFile {
                path: path.to_path_buf(),
            });
        }
        match std::fs::metadata(&real).or_else(|_| std::fs::metadata(path)) {
            Ok(found) if found.is_dir() => Err(io("writing", path, ErrorKind::IsADirectory.into())),
            Ok(found) if !found.is_file() && !special_is_good => Err(OutputError::SpecialFile {
                path: path.to_path_buf(),
            }),
            _ => Ok(real),
        }
    }

    fn create(&self) -> Result<()> {
        if self.path.as_os_str().is_empty() {
            return Ok(());
        }
        std::fs::create_dir_all(&self.path).map_err(|error| io("creating", &self.path, error))
    }

    /// Writes the one file of an export.
    pub fn write(&self, name: impl AsRef<OsStr>, bytes: &[u8]) -> Result<()> {
        let path = self.path_of(name);
        let person = matches!(self.owner, Owner::Person { .. });
        let real = self.check_path(&path, person)?;
        self.create()?;
        if person && takes_bytes_directly(&path) {
            return std::fs::write(&path, bytes).map_err(|error| io("writing", &path, error));
        }
        let target = if person { &real } else { &path };
        let staged = stage(target, bytes).map_err(|error| io("writing", &path, error))?;
        move_entry(&staged.temporary, target).map_err(|error| io("writing", &path, error))
    }

    /// Starts the files of one export with several files. They must pass
    /// [`ExportFolder::check`] first.
    pub fn start_set(&self) -> Result<FileSet<'_>> {
        self.create()?;
        Ok(FileSet {
            folder: self,
            staged: Mutex::default(),
        })
    }

    /// Reads one export back. `None` when there is no such file.
    pub fn read(&self, name: &str) -> Result<Option<Vec<u8>>> {
        let path = self.path_of(name);
        if !self.has(name) {
            return Ok(None);
        }
        match self.check_path(&path, false) {
            Ok(real) => match std::fs::read(real) {
                Ok(bytes) => Ok(Some(bytes)),
                Err(error) if error.kind() == ErrorKind::NotFound => Ok(None),
                Err(error) => Err(io("reading", &path, error)),
            },
            // A folder or a pipe is not an export.
            Err(OutputError::SpecialFile { .. } | OutputError::Io { .. }) => Ok(None),
            Err(error) => Err(error),
        }
    }
}

/// Writes an export without a page selection on the command line: into the
/// file that is there, as each version before 1.17.3 does.
///
/// A write that fails in the middle can leave a part of the file.
/// `projects` are the projects that the export reads.
pub fn write_in_place(output: &Path, bytes: &[u8], projects: &[PathBuf]) -> Result<()> {
    if let Ok((folder, _)) = ExportFolder::of_output(output, projects) {
        folder.check_path(output, true)?;
        folder.create()?;
    }
    std::fs::write(output, bytes).map_err(|error| io("writing", output, error))
}

/// One written file that is not in place yet. Dropped, it is gone.
#[derive(Debug)]
struct Staged {
    temporary: PathBuf,
    target: PathBuf,
}

impl Drop for Staged {
    fn drop(&mut self) {
        // Nothing is there after a rename.
        let _ = std::fs::remove_file(&self.temporary);
    }
}

/// Writes `bytes` to a new file beside `target`, with the permissions of the
/// file that is there.
fn stage(target: &Path, bytes: &[u8]) -> std::io::Result<Staged> {
    let old = target
        .symlink_metadata()
        .ok()
        .filter(std::fs::Metadata::is_file);
    // A rename does not ask for the permission of the file it replaces. A
    // write did, and a file that a person protected stays protected.
    if old.as_ref().is_some_and(|old| old.permissions().readonly()) {
        return Err(Error::new(
            ErrorKind::PermissionDenied,
            "the file is read-only",
        ));
    }
    let (temporary, mut file) = create_beside(target)?;
    let staged = Staged {
        temporary,
        target: target.to_path_buf(),
    };
    file.write_all(bytes)?;
    drop(file);
    if let Some(old) = old {
        std::fs::set_permissions(&staged.temporary, old.permissions())?;
    }
    Ok(staged)
}

/// The files of one export, written but not in place yet.
///
/// Dropping the set without [`FileSet::publish`] removes what it wrote and
/// changes no output file.
#[derive(Debug)]
pub struct FileSet<'a> {
    folder: &'a ExportFolder,
    staged: Mutex<Vec<Staged>>,
}

impl FileSet<'_> {
    /// Writes one file beside its target. Several threads can do this at the
    /// same time.
    pub fn stage(&self, name: &str, bytes: &[u8]) -> Result<()> {
        let path = self.folder.path_of(name);
        self.folder.check_path(&path, false)?;
        let staged = stage(&path, bytes).map_err(|error| io("writing", &path, error))?;
        self.staged
            .lock()
            .unwrap_or_else(PoisonError::into_inner)
            .push(staged);
        Ok(())
    }

    /// Puts every file in place. When one cannot be put there, the files
    /// before it go back to what they were.
    pub fn publish(self) -> Result<()> {
        let staged = self
            .staged
            .into_inner()
            .unwrap_or_else(PoisonError::into_inner);
        // The render took time. A name can be something else now.
        for file in &staged {
            self.folder.check_path(&file.target, false)?;
        }
        let mut kept = Kept::default();
        // One rename is complete or did not happen, so one file needs no way
        // back.
        if staged.len() > 1 {
            for file in &staged {
                kept.keep(&file.target)
                    .map_err(|error| io("writing", &file.target, error))?;
            }
        }
        for (index, file) in staged.iter().enumerate() {
            if let Err(error) = move_entry(&file.temporary, &file.target) {
                kept.restore(index);
                return Err(io("writing", &file.target, error));
            }
        }
        Ok(())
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
    fn keep(&mut self, target: &Path) -> std::io::Result<()> {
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
        for path in self.files.iter().filter_map(|(_, second)| second.as_ref()) {
            let _ = std::fs::remove_file(path);
        }
    }
}

/// Gives the file at `target` a second name beside it: a hard link, or a copy
/// on a file system without hard links.
fn second_name(target: &Path) -> std::io::Result<PathBuf> {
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

fn create_beside(target: &Path) -> std::io::Result<(PathBuf, std::fs::File)> {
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

/// Where a write to `path` arrives: each link is followed, also one that
/// leads to a file that is not there yet. Folders that are not there yet stay
/// as they are named.
fn real_path(path: &Path) -> std::io::Result<PathBuf> {
    fn follow(path: &Path, links_left: u32) -> std::io::Result<PathBuf> {
        if let Ok(real) = std::fs::canonicalize(path) {
            return Ok(real);
        }
        let mut real = PathBuf::new();
        for part in std::path::absolute(path)?.components() {
            match part {
                Component::CurDir => {}
                Component::ParentDir => {
                    real.pop();
                }
                Component::Normal(name) => {
                    let next = real.join(name);
                    real = if let Ok(there) = std::fs::canonicalize(&next) {
                        there
                    } else if let Ok(to) = std::fs::read_link(&next) {
                        let left = links_left
                            .checked_sub(1)
                            .ok_or_else(|| Error::other("too many links"))?;
                        follow(&real.join(to), left)?
                    } else {
                        next
                    };
                }
                root => real.push(root),
            }
        }
        Ok(real)
    }
    follow(path, 40)
}

/// Whether the file is one of the files of these projects under a second
/// name. The standard library compares two files on Unix only.
#[cfg(unix)]
fn has_name_in(real: &Path, projects: &[PathBuf]) -> bool {
    use assemblash_core::storage::project_files;
    use std::os::unix::fs::MetadataExt as _;
    let Ok(output) = std::fs::metadata(real) else {
        return false;
    };
    output.nlink() > 1
        && projects
            .iter()
            .flat_map(|project| project_files(project))
            .filter_map(|file| std::fs::metadata(file).ok())
            .any(|file| (file.dev(), file.ino()) == (output.dev(), output.ino()))
}

#[cfg(not(unix))]
fn has_name_in(_real: &Path, _projects: &[PathBuf]) -> bool {
    false
}

/// Whether a path that a person gave is a pipe or a device, or a name for an
/// open file of this process, such as `/dev/stdout`. There is no file to
/// replace then.
fn takes_bytes_directly(path: &Path) -> bool {
    if std::fs::metadata(path).is_ok_and(|found| !found.is_file()) {
        return true;
    }
    let Ok(path) = std::path::absolute(path) else {
        return false;
    };
    if cfg!(unix) {
        return ["/dev/stdout", "/dev/stderr"]
            .iter()
            .any(|name| path == Path::new(name))
            || path.starts_with("/dev/fd")
            || path.starts_with("/proc");
    }
    // `NUL`, `CON` and `\\.\pipe\…`: the absolute path of a device starts
    // with `\\.\`.
    matches!(
        path.components().next(),
        Some(Component::Prefix(prefix)) if matches!(prefix.kind(), std::path::Prefix::DeviceNS(_))
    )
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    /// A project with an open `exports/` folder that has `a.png`.
    fn project() -> (tempfile::TempDir, ExportFolder) {
        let directory = tempfile::tempdir().unwrap();
        let folder = ExportFolder::in_project(directory.path());
        std::fs::create_dir(directory.path().join(EXPORTS_DIR)).unwrap();
        std::fs::write(folder.path_of("a.png"), b"old").unwrap();
        (directory, folder)
    }

    fn read(folder: &ExportFolder, name: &str) -> Vec<u8> {
        std::fs::read(folder.path_of(name)).unwrap()
    }

    fn names(folder: &ExportFolder) -> Vec<String> {
        let mut names: Vec<_> = std::fs::read_dir(&folder.path)
            .unwrap()
            .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
            .collect();
        names.sort();
        names
    }

    fn set<'a>(folder: &'a ExportFolder, names: &[&str]) -> FileSet<'a> {
        let set = folder.start_set().unwrap();
        for name in names {
            set.stage(name, b"new").unwrap();
        }
        set
    }

    #[test]
    fn a_file_is_replaced_and_nothing_else_stays() {
        let (_directory, folder) = project();
        folder.write("a.png", b"new").unwrap();
        assert_eq!(read(&folder, "a.png"), b"new");
        assert_eq!(names(&folder), ["a.png"]);
    }

    #[test]
    fn a_set_that_is_not_published_changes_nothing() {
        let (_directory, folder) = project();
        drop(set(&folder, &["a.png", "b.png"]));
        assert_eq!(read(&folder, "a.png"), b"old");
        assert_eq!(names(&folder), ["a.png"]);
    }

    /// The third file cannot be put in place. The first two go back.
    #[test]
    fn a_set_that_fails_in_the_middle_goes_back() {
        let (_directory, folder) = project();
        let set = set(&folder, &["a.png", "b.png", "c.png"]);
        let third = set.staged.lock().unwrap()[2].temporary.clone();
        std::fs::remove_file(third).unwrap();
        set.publish().unwrap_err();
        assert_eq!(read(&folder, "a.png"), b"old");
        assert_eq!(names(&folder), ["a.png"]);
    }

    /// A folder took the name of the third file after the files were written.
    #[test]
    fn a_set_with_a_blocked_name_changes_nothing() {
        let (_directory, folder) = project();
        let set = set(&folder, &["a.png", "b.png", "c.png"]);
        std::fs::create_dir(folder.path_of("c.png")).unwrap();
        set.publish().unwrap_err();
        assert_eq!(read(&folder, "a.png"), b"old");
        assert_eq!(names(&folder), ["a.png", "c.png"]);
    }

    /// A link took a name after the files were written.
    #[cfg(unix)]
    #[test]
    fn a_set_checks_its_names_again_before_it_is_in_place() {
        let (directory, folder) = project();
        let document = directory.path().join("document.json");
        std::fs::write(&document, br#"{"schemaVersion":1}"#).unwrap();
        for (to, project_file) in [(document.as_path(), true), (Path::new("/tmp"), false)] {
            let set = set(&folder, &["a.png", "b.png"]);
            std::os::unix::fs::symlink(to, folder.path_of("b.png")).unwrap();
            let error = set.publish().unwrap_err();
            assert_eq!(
                matches!(error, OutputError::ProjectFile { .. }),
                project_file,
                "{error}"
            );
            std::fs::remove_file(folder.path_of("b.png")).unwrap();
            assert_eq!(read(&folder, "a.png"), b"old");
            assert_eq!(names(&folder), ["a.png"]);
        }
    }

    #[test]
    fn a_complete_set_replaces_old_files_and_removes_their_second_names() {
        let (_directory, folder) = project();
        set(&folder, &["a.png", "b.png"]).publish().unwrap();
        assert_eq!(read(&folder, "a.png"), b"new");
        assert_eq!(read(&folder, "b.png"), b"new");
        assert_eq!(names(&folder), ["a.png", "b.png"]);
    }

    #[test]
    fn a_read_only_file_and_a_folder_are_refused() {
        let (_directory, folder) = project();
        let path = folder.path_of("a.png");
        let open = std::fs::metadata(&path).unwrap().permissions();
        let mut closed = open.clone();
        closed.set_readonly(true);
        std::fs::set_permissions(&path, closed).unwrap();
        folder.write("a.png", b"new").unwrap_err();
        assert_eq!(read(&folder, "a.png"), b"old");
        std::fs::set_permissions(&path, open).unwrap();
        std::fs::create_dir(folder.path_of("b.png")).unwrap();
        folder.write("b.png", b"new").unwrap_err();
        assert_eq!(names(&folder), ["a.png", "b.png"]);
    }

    /// Windows keeps a file that a program has open. The export fails or
    /// takes its place, and never leaves a part.
    #[test]
    fn a_file_that_is_open_is_whole_after_an_export() {
        let (_directory, folder) = project();
        let open = std::fs::File::open(folder.path_of("a.png")).unwrap();
        let done = folder.write("a.png", b"new").is_ok();
        drop(open);
        let wanted: &[u8] = if done { b"new" } else { b"old" };
        assert_eq!(read(&folder, "a.png"), wanted);
        assert_eq!(names(&folder), ["a.png"]);
    }

    /// The link of a person stays, and the file behind it changes. In
    /// `exports/`, the new file takes the place of the link.
    #[cfg(unix)]
    #[test]
    fn a_link_is_followed_only_for_the_one_output_of_a_person() {
        use std::os::unix::fs::symlink;
        let (_directory, folder) = project();
        symlink("a.png", folder.path_of("link.png")).unwrap();
        symlink("later.png", folder.path_of("nowhere.png")).unwrap();
        for (link, real) in [("link.png", "a.png"), ("nowhere.png", "later.png")] {
            let output = folder.path_of(link);
            let (given, name) = ExportFolder::of_output(&output, &[]).unwrap();
            given.write(name, b"person").unwrap();
            assert!(output.is_symlink(), "{link}");
            assert_eq!(read(&folder, real), b"person", "{link}");
            folder.write(link, b"server").unwrap();
            assert!(!output.is_symlink(), "{link}");
            assert_eq!(read(&folder, real), b"person", "{link}");
        }
        let null = Path::new("/dev/null");
        let (given, name) = ExportFolder::of_output(null, &[]).unwrap();
        given.write(name, b"new").unwrap();
        assert!(!null.metadata().unwrap().is_file());
    }

    /// Two links that lead to each other are an error, not an endless loop.
    #[cfg(unix)]
    #[test]
    fn links_in_a_circle_are_refused() {
        let (_directory, folder) = project();
        std::os::unix::fs::symlink("y.png", folder.path_of("x.png")).unwrap();
        std::os::unix::fs::symlink("x.png", folder.path_of("y.png")).unwrap();
        folder.write("x.png", b"new").unwrap_err();
        assert_eq!(names(&folder), ["a.png", "x.png", "y.png"]);
    }

    #[test]
    fn an_output_that_ends_as_a_folder_has_no_file_name() {
        for name in ["plain/", "plain/.", "a/plain/", "..", "/", ""] {
            ExportFolder::of_output(Path::new(name), &[]).unwrap_err();
        }
        for (name, file) in [("plain", "plain"), ("a/b.png", "b.png"), ("a.", "a.")] {
            let (_, found) = ExportFolder::of_output(Path::new(name), &[]).unwrap();
            assert_eq!(found, file);
        }
        if cfg!(windows) {
            ExportFolder::of_output(Path::new("plain\\"), &[]).unwrap_err();
            for device in ["NUL", r"\\.\pipe\x"] {
                assert!(takes_bytes_directly(Path::new(device)), "{device}");
            }
        }
    }
}
