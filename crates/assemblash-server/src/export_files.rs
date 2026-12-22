//! Every file that an export writes: over HTTP and MCP, and on the command
//! line. No other code writes one.
//!
//! # May I write here
//!
//! [`ExportFolder::check`] answers this, before a file or a folder is made.
//! It asks the file system where the path leads and what is there, and never
//! goes by the text of a path; see [`crate::export_target`].
//!
//! 1. HTTP and MCP write into `exports/` of one project. The real folder must
//!    be inside the project folder, and so must the file behind a link in it.
//!    [`ExportFolder::read`] has the same rule. The command line writes where
//!    the person says.
//! 2. An output is never a file of a project: `document.json`, `pages.json`,
//!    `history/`, `pages/`, `assets/` and the lock, or the file behind one of
//!    them that is a link. This holds for each project. A second name of such
//!    a file (a hard link) is refused on Unix, for the projects that the
//!    export reads and the ones that the output is in.
//! 3. An output that is there is a normal file. A pipe or a device is
//!    permitted in one case only: a person gives it as the one output on the
//!    command line, such as `/dev/stdout`.
//!
//! # How
//!
//! 1. The folder is resolved one time. The check, the new file and the rename
//!    all use that real folder.
//! 2. The bytes go to a new file beside the output, and a rename puts it in
//!    place ([`ExportFolder::write`]). A full disk or a stopped process
//!    leaves the earlier export complete. If that is not possible, the export
//!    fails. It never writes into the old file instead.
//! 3. The files of one export with several files are all new, or none is
//!    ([`FileSet`]).
//! 4. Only a pipe or a device takes the bytes directly.
//! 5. On the command line, an export without a page selection writes into the
//!    file that is there ([`write_in_place`]), as each version before 1.17.3
//!    does. Its hard links and its folder stay as they are.
//!
//! A link in the folder is replaced by the new file. The one output that a
//! person gives is different: its link stays, and the file behind it changes.
//!
//! The rules hold against a wrong path and a prepared project. They are not a
//! defence against a program that changes the folder in the same moment and
//! can already write into it.

use std::ffi::{OsStr, OsString};
use std::hash::{BuildHasher as _, Hasher as _};
use std::io::{Error, ErrorKind, Write as _};
use std::path::{Path, PathBuf};
use std::sync::{Mutex, PoisonError};

use assemblash_core::copy::{move_entry, EXPORTS_DIR};

use crate::export_target::{first_of_a_project, names_folder, Folder, Target, There};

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
        match output.file_name() {
            Some(name) if !names_folder(output) => Ok((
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
        let folder = self.folder()?;
        for (name, target) in names.iter().zip(self.targets(&folder, names)?) {
            self.replaceable(name.as_ref(), &target)?;
        }
        Ok(())
    }

    fn outside(&self, path: PathBuf) -> OutputError {
        OutputError::OutsideProject { path }
    }

    /// The real folder. For a project, it is inside the project folder.
    fn folder(&self) -> Result<Folder> {
        match (&self.owner, Folder::resolve(&self.path)) {
            (Owner::Project(project), Ok(folder)) if !folder.is_in(project) => {
                Err(self.outside(self.path.clone()))
            }
            // `exports` is a link that leads nowhere.
            (Owner::Project(_), Err(_)) if self.path.is_symlink() => {
                Err(self.outside(self.path.clone()))
            }
            (_, folder) => folder.map_err(|error| io("finding", &self.path, error)),
        }
    }

    /// [`ExportFolder::folder`], made when it is not there. The answer is the
    /// real path that each later step uses.
    fn make(&self) -> Result<PathBuf> {
        let path = self.folder()?.path();
        std::fs::create_dir_all(&path).map_err(|error| io("creating", &self.path, error))?;
        Ok(path)
    }

    /// Where the files lead, after the rules 1 and 2.
    fn targets<N: AsRef<OsStr>>(&self, folder: &Folder, names: &[N]) -> Result<Vec<Target>> {
        let real = folder.path();
        let mut targets = Vec::with_capacity(names.len());
        for name in names {
            let path = self.path_of(name);
            let target = Target::resolve(&real.join(name.as_ref()));
            let target = target.map_err(|error| io("finding", &path, error))?;
            if matches!(&self.owner, Owner::Project(project) if !target.is_in(project)) {
                return Err(self.outside(path));
            }
            targets.push(target);
        }
        let projects = match &self.owner {
            Owner::Project(project) => std::slice::from_ref(project),
            Owner::Person { projects } => projects,
        };
        match first_of_a_project(&targets, projects).and_then(|index| names.get(index)) {
            Some(name) => Err(OutputError::ProjectFile {
                path: self.path_of(name),
            }),
            None => Ok(targets),
        }
    }

    /// Rule 3, for a file that is replaced.
    fn replaceable(&self, name: &OsStr, target: &Target) -> Result<()> {
        let path = self.path_of(name);
        match target.there {
            There::Nothing | There::File => Ok(()),
            There::Folder => Err(io("writing", &path, ErrorKind::IsADirectory.into())),
            There::Special => Err(OutputError::SpecialFile { path }),
        }
    }

    /// Writes the one file of an export.
    pub fn write(&self, name: impl AsRef<OsStr>, bytes: &[u8]) -> Result<()> {
        let name = name.as_ref();
        let path = self.path_of(name);
        let failed = |error| io("writing", &path, error);
        if let Owner::Person { projects } = &self.owner {
            let target = Target::resolve(&path).map_err(failed)?;
            if first_of_a_project(std::slice::from_ref(&target), projects).is_some() {
                return Err(OutputError::ProjectFile { path });
            }
            if target.there == There::Special {
                return write_to_special(&path, bytes).map_err(failed);
            }
            self.replaceable(name, &target)?;
            // The file behind the links of the person. The links stay.
            let end = target.end().unwrap_or_else(|| path.clone());
            if let Some(folder) = end.parent() {
                std::fs::create_dir_all(folder).map_err(|error| io("creating", folder, error))?;
            }
            return Staged::new(end, bytes, &[])
                .and_then(|staged| move_entry(&staged.temporary, &staged.target))
                .map_err(failed);
        }
        self.check(&[name])?;
        let set = self.start_set(&[name])?;
        set.stage(name, bytes)?;
        set.publish()
    }

    /// Starts an export with the files `names`. They must pass
    /// [`ExportFolder::check`] first.
    pub fn start_set<N: AsRef<OsStr>>(&self, names: &[N]) -> Result<FileSet<'_>> {
        Ok(FileSet {
            folder: self,
            real: self.make()?,
            names: names.iter().map(|name| name.as_ref().to_owned()).collect(),
            staged: Mutex::default(),
        })
    }

    /// Reads one export back. `None` when there is no such file.
    pub fn read(&self, name: &str) -> Result<Option<Vec<u8>>> {
        let folder = self.folder()?;
        let target = match self.targets(&folder, &[name]) {
            Ok(mut targets) => targets.pop(),
            // A link that leads to itself is not an export.
            Err(OutputError::Io { .. }) => None,
            Err(error) => return Err(error),
        };
        // A folder or a pipe is not an export.
        let Some(end) = target
            .filter(|target| target.there == There::File)
            .and_then(|target| target.end())
        else {
            return Ok(None);
        };
        match std::fs::read(end) {
            Ok(bytes) => Ok(Some(bytes)),
            Err(error) if error.kind() == ErrorKind::NotFound => Ok(None),
            Err(error) => Err(io("reading", &self.path_of(name), error)),
        }
    }
}

/// Writes an export without a page selection on the command line: into the
/// file that is there, as each version before 1.17.3 does. Only a file of a
/// project is refused.
///
/// A write that fails in the middle can leave a part of the file.
/// `projects` are the projects that the export reads.
pub fn write_in_place(output: &Path, bytes: &[u8], projects: &[PathBuf]) -> Result<()> {
    // For a path that cannot be followed, the write below has the error.
    if !names_folder(output) {
        if let Ok(target) = Target::resolve(output) {
            if first_of_a_project(&[target], projects).is_some() {
                return Err(OutputError::ProjectFile {
                    path: output.to_path_buf(),
                });
            }
        }
    }
    if let Some(folder) = output.parent().filter(|path| !path.as_os_str().is_empty()) {
        std::fs::create_dir_all(folder).map_err(|error| io("creating", folder, error))?;
    }
    std::fs::write(output, bytes).map_err(|error| io("writing", output, error))
}

/// Gives the bytes to a pipe or a device. The open file is asked again: a
/// normal file that took the place in the meantime is not touched.
fn write_to_special(path: &Path, bytes: &[u8]) -> std::io::Result<()> {
    let mut open = std::fs::OpenOptions::new().write(true).open(path)?;
    if open.metadata().is_ok_and(|found| found.is_file()) {
        return Err(Error::other("the output changed during the export"));
    }
    open.write_all(bytes)?;
    open.flush()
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

impl Staged {
    /// Writes `bytes` to a new file beside `target`, with the permissions of
    /// the file that is there. `names` are the other files of the export.
    fn new(target: PathBuf, bytes: &[u8], names: &[OsString]) -> std::io::Result<Self> {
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
        let (temporary, mut file) = create_beside(&target, names)?;
        let staged = Self { temporary, target };
        file.write_all(bytes)?;
        drop(file);
        if let Some(old) = old {
            std::fs::set_permissions(&staged.temporary, old.permissions())?;
        }
        Ok(staged)
    }
}

/// The files of one export, written but not in place yet.
///
/// Dropping the set without [`FileSet::publish`] removes what it wrote and
/// changes no output file.
#[derive(Debug)]
pub struct FileSet<'a> {
    folder: &'a ExportFolder,
    /// The real folder. No step resolves it again.
    real: PathBuf,
    names: Vec<OsString>,
    staged: Mutex<Vec<Staged>>,
}

impl FileSet<'_> {
    /// Writes one file beside its target. Several threads can do this at the
    /// same time.
    pub fn stage(&self, name: impl AsRef<OsStr>, bytes: &[u8]) -> Result<()> {
        let name = name.as_ref();
        let staged = Staged::new(self.real.join(name), bytes, &self.names)
            .map_err(|error| io("writing", &self.folder.path_of(name), error))?;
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
        let failed = |file: &Staged, error| {
            let name = file.target.file_name().unwrap_or_default();
            io("writing", &self.folder.path_of(name), error)
        };
        // The render took time. A name can be something else now.
        let real =
            Folder::resolve(&self.real).map_err(|error| io("finding", &self.folder.path, error))?;
        for (name, target) in self
            .names
            .iter()
            .zip(self.folder.targets(&real, &self.names)?)
        {
            self.folder.replaceable(name, &target)?;
        }
        let mut kept = Kept::default();
        // One rename is complete or did not happen, so one file needs no way
        // back.
        if staged.len() > 1 {
            for file in &staged {
                kept.keep(&file.target, &self.names)
                    .map_err(|error| failed(file, error))?;
            }
        }
        for (index, file) in staged.iter().enumerate() {
            if let Err(error) = move_entry(&file.temporary, &file.target) {
                kept.restore(index);
                return Err(failed(file, error));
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
    fn keep(&mut self, target: &Path, names: &[OsString]) -> std::io::Result<()> {
        let second = match target.symlink_metadata() {
            Err(error) if error.kind() == ErrorKind::NotFound => None,
            Err(error) => return Err(error),
            Ok(_) => Some(second_name(target, names)?),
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
fn second_name(target: &Path, names: &[OsString]) -> std::io::Result<PathBuf> {
    loop {
        let path = beside(target, names);
        match std::fs::hard_link(target, &path) {
            Ok(()) => return Ok(path),
            Err(error) if error.kind() == ErrorKind::AlreadyExists => {}
            Err(_) => {
                let (path, file) = create_beside(target, names)?;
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

fn create_beside(target: &Path, names: &[OsString]) -> std::io::Result<(PathBuf, std::fs::File)> {
    loop {
        let path = beside(target, names);
        match std::fs::OpenOptions::new()
            .write(true)
            .create_new(true)
            .open(&path)
        {
            Ok(file) => return Ok((path, file)),
            Err(error) if error.kind() == ErrorKind::AlreadyExists => {}
            Err(error) => return Err(error),
        }
    }
}

/// A new name in the folder of `target`. It is random, and never the name of
/// a file of this export.
fn beside(target: &Path, names: &[OsString]) -> PathBuf {
    loop {
        let random = std::hash::RandomState::new().build_hasher().finish();
        let name = OsString::from(format!(".export-{}-{random:016x}.tmp", std::process::id()));
        let own = target.file_name().unwrap_or_default();
        if !name.eq_ignore_ascii_case(own)
            && !names.iter().any(|other| name.eq_ignore_ascii_case(other))
        {
            return target.with_file_name(name);
        }
    }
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
        let set = folder.start_set(names).unwrap();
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

    /// The name of an output can look like the name of a temporary file.
    #[test]
    fn an_output_can_have_a_name_like_a_temporary_file() {
        let (_directory, folder) = project();
        let names: Vec<String> = (0..1200)
            .map(|number| format!(".export-{}-{number}.tmp", std::process::id()))
            .collect();
        // Two ways down, one step apart: a counter in the names meets one.
        let (low, high) = names.split_at(400);
        let between = "a.png".to_owned();
        for name in low.iter().rev().chain([&between]).chain(high.iter().rev()) {
            folder.write(name, b"one").unwrap();
            assert_eq!(read(&folder, name), b"one", "{name}");
        }
        for name in &names {
            std::fs::remove_file(folder.path_of(name)).unwrap();
        }
        let set = folder.start_set(&names).unwrap();
        for name in &names {
            set.stage(name, b"new").unwrap();
        }
        set.publish().unwrap();
        for name in &names {
            assert_eq!(read(&folder, name), b"new", "{name}");
        }
        assert_eq!(super::tests::names(&folder).len(), names.len() + 1);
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
            // The system says that these are devices.
            for device in ["NUL", "nul"] {
                let target = Target::resolve(Path::new(device)).unwrap();
                assert_eq!(target.there, There::Special, "{device}");
            }
        }
    }
}
