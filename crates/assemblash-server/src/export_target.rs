//! Which file an output path means, and whether a project needs that file.
//!
//! Nothing here goes by the text of a path. The file system answers three
//! questions: where the path leads with its links followed ([`Target`]), what
//! is there ([`There`]), and whether two paths are the same file or folder
//! ([`Id`]). So `Assets` and `assets` are two folders on Linux and one on
//! Windows and macOS, and a linked `document.json` protects the file behind
//! the link.

use std::collections::hash_map::{Entry, HashMap};
use std::ffi::{OsStr, OsString};
use std::io::{Error, ErrorKind, Result};
use std::path::{Component, Path, PathBuf};

use assemblash_core::pages::PAGES_DIR;
use assemblash_core::storage::{is_project_folder, PROJECT_NAMES};

/// The most links that one path can go through, as on Linux.
const MAX_LINKS: usize = 40;

/// How many times a name is asked for that comes while it is asked for.
const MAX_TRIES: usize = 3;

/// What makes a file or a folder the same one under two paths.
///
/// Unix has a number for each file, which also finds a second name (a hard
/// link). Elsewhere it is the real path that the system gives: the standard
/// library cannot find a second name there.
#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub(crate) struct Id(#[cfg(unix)] (u64, u64), #[cfg(not(unix))] PathBuf);

impl Id {
    /// Of what `path` leads to. `None` when nothing is there.
    pub(crate) fn of(path: &Path) -> Option<Self> {
        #[cfg(unix)]
        {
            use std::os::unix::fs::MetadataExt as _;
            let found = std::fs::metadata(path).ok()?;
            Some(Self((found.dev(), found.ino())))
        }
        #[cfg(not(unix))]
        {
            std::fs::canonicalize(path).ok().map(Self)
        }
    }
}

/// A real folder. The last parts of its path can be missing.
#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct Folder {
    /// The part that is there, without a link in it.
    there: PathBuf,
    missing: Vec<OsString>,
}

impl Folder {
    /// Follows each link of `path`. A link that leads nowhere is an error: no
    /// folder can be made there.
    pub(crate) fn resolve(path: &Path) -> Result<Self> {
        let path = if path.as_os_str().is_empty() {
            Path::new(".")
        } else {
            path
        };
        let mut folder = Self {
            there: PathBuf::new(),
            missing: Vec::new(),
        };
        for part in std::path::absolute(path)?.components() {
            match part {
                Component::Prefix(_) => folder.there.push(part),
                Component::RootDir => {
                    folder.there.push(part);
                    folder.there = std::fs::canonicalize(&folder.there)?;
                }
                Component::CurDir => {}
                Component::ParentDir => {
                    if folder.missing.pop().is_none() {
                        folder.there.pop();
                    }
                }
                Component::Normal(name) if folder.missing.is_empty() => {
                    let next = folder.there.join(name);
                    match real_path(&next, |path| std::fs::canonicalize(path))? {
                        Some(real) => folder.there = real,
                        None => folder.missing.push(name.to_owned()),
                    }
                }
                Component::Normal(name) => folder.missing.push(name.to_owned()),
            }
        }
        Ok(folder)
    }

    /// The real path.
    pub(crate) fn path(&self) -> PathBuf {
        let mut path = self.there.clone();
        path.extend(&self.missing);
        path
    }

    /// Whether the folder is `other`, or is in it at any depth.
    pub(crate) fn is_in(&self, other: &Path) -> bool {
        let other = Id::of(other);
        other.is_some() && self.there.ancestors().any(|folder| Id::of(folder) == other)
    }
}

/// The real path of `path`, or `None` when nothing has this name.
///
/// Another export can make the folder between the two questions, so a name
/// that is there after all is asked again. It then follows the same rules as
/// a name that was there from the start. A link that leads nowhere has no
/// real path each time, and stays an error.
fn real_path(
    path: &Path,
    mut follow: impl FnMut(&Path) -> Result<PathBuf>,
) -> Result<Option<PathBuf>> {
    let mut left = MAX_TRIES;
    loop {
        left -= 1;
        match follow(path) {
            Ok(real) => return Ok(Some(real)),
            Err(error) if error.kind() != ErrorKind::NotFound => return Err(error),
            Err(_) if path.symlink_metadata().is_err() => return Ok(None),
            Err(error) if left == 0 => return Err(error),
            Err(_) => {}
        }
    }
}

/// A name in a real folder.
#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct Place {
    pub(crate) folder: Folder,
    name: OsString,
}

impl Place {
    pub(crate) fn path(&self) -> PathBuf {
        self.folder.path().join(&self.name)
    }

    /// The first part that is not there, or the name itself.
    fn next(&self) -> &OsStr {
        self.folder.missing.first().unwrap_or(&self.name)
    }

    /// The place that `path` names. Only its last part can be a link.
    fn of(path: &Path) -> Result<Self> {
        // `absolute` also gives the name that Windows uses: without the dots
        // and spaces at its end.
        let path = std::path::absolute(path)?;
        let (Some(folder), Some(name)) = (path.parent(), path.file_name()) else {
            return Err(ErrorKind::IsADirectory.into());
        };
        Ok(Self {
            folder: Folder::resolve(folder)?,
            name: name.to_owned(),
        })
    }
}

/// What a path leads to.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum There {
    Nothing,
    File,
    Folder,
    /// A pipe, a device or a socket. It takes bytes and has no old content.
    Special,
}

impl There {
    /// Asks the file system. Each link is followed.
    fn at(path: &Path) -> Result<Self> {
        match std::fs::metadata(path) {
            Ok(found) if found.is_file() => Ok(Self::File),
            Ok(found) if found.is_dir() => Ok(Self::Folder),
            Ok(_) => Ok(Self::Special),
            Err(error) if error.kind() == ErrorKind::NotFound => Ok(Self::Nothing),
            // Windows opens a device such as `NUL`, and has no information
            // about it as a file.
            Err(error) if cfg!(windows) => match std::fs::OpenOptions::new().write(true).open(path)
            {
                Ok(open) if open.metadata().is_err() => Ok(Self::Special),
                _ => Err(error),
            },
            Err(error) => Err(error),
        }
    }
}

/// An output, with each link on the way to it.
#[derive(Debug, Clone)]
pub(crate) struct Target {
    /// The place that the path names, then the place that each link leads to.
    places: Vec<Place>,
    pub(crate) there: There,
}

impl Target {
    pub(crate) fn resolve(path: &Path) -> Result<Self> {
        let there = There::at(path)?;
        let mut target = Self {
            places: Vec::new(),
            there,
        };
        let mut place = match Place::of(path) {
            Ok(place) => place,
            // A device has no folder on Windows.
            Err(_) if there == There::Special => return Ok(target),
            Err(error) => return Err(error),
        };
        loop {
            let at = place.path();
            let folder = place.folder.path();
            target.places.push(place);
            // What is behind a pipe has no path.
            if there == There::Special {
                return Ok(target);
            }
            let Ok(to) = std::fs::read_link(&at) else {
                break;
            };
            if target.places.len() > MAX_LINKS {
                return Err(Error::other("too many links"));
            }
            if names_folder(&to) && there != There::Folder {
                return Err(ErrorKind::IsADirectory.into());
            }
            place = match Place::of(&folder.join(to)) {
                Ok(place) => place,
                // A link to `/`, for example.
                Err(_) if there == There::Folder => return Ok(target),
                Err(error) => return Err(error),
            };
        }
        // `/dev/stdout` can lead to an open file that has no name any more.
        // Its text is then no place for a file.
        if there == There::File && Id::of(path) != Id::of(&target.end().unwrap_or_default()) {
            return Err(Error::new(
                ErrorKind::NotFound,
                "the open file has no name, so it cannot be replaced",
            ));
        }
        Ok(target)
    }

    /// Where a write through each link arrives.
    pub(crate) fn end(&self) -> Option<PathBuf> {
        self.places.last().map(Place::path)
    }

    /// Whether each place on the way is inside `folder`.
    pub(crate) fn is_in(&self, folder: &Path) -> bool {
        self.places.iter().all(|place| place.folder.is_in(folder))
    }
}

/// Whether a path names a folder by its form: `plain/` or `plain/.`. The
/// system refuses such a path for a file.
pub(crate) fn names_folder(path: &Path) -> bool {
    let text = path.to_string_lossy();
    path.file_name().is_none()
        || text.ends_with(std::path::is_separator)
        || text
            .strip_suffix('.')
            .is_some_and(|rest| rest.ends_with(std::path::is_separator))
}

/// The first of `targets` that is a file of a project, or a place where a
/// project keeps files: anything in [`PROJECT_NAMES`], and what is behind a
/// link in there. `projects` count, and each project that a target is in.
pub(crate) fn first_of_a_project(targets: &[Target], projects: &[PathBuf]) -> Option<usize> {
    let mut wanted: HashMap<Id, usize> = HashMap::new();
    let mut folders: Vec<(Option<Id>, PathBuf)> = Vec::new();
    let mut add_folder = |folder: &Path, any: bool| {
        let id = Id::of(folder);
        if !folders.iter().any(|(known, _)| *known == id) && (any || is_project_folder(folder)) {
            folders.push((id, folder.to_path_buf()));
        }
    };
    for project in projects {
        add_folder(project, true);
    }
    for project in projects.iter().flat_map(|project| page_folders(project)) {
        add_folder(&project, true);
    }
    for (index, target) in targets.iter().enumerate() {
        for place in &target.places {
            for folder in place.folder.there.ancestors() {
                let Some(id) = Id::of(folder) else {
                    continue;
                };
                // The other files of a set are in the same folder.
                if let Entry::Vacant(entry) = wanted.entry(id) {
                    entry.insert(index);
                    add_folder(folder, false);
                }
            }
            if let Some(id) = Id::of(&place.path()) {
                wanted.entry(id).or_insert(index);
            }
        }
    }
    // A second name is only worth a search when a target has one.
    let second_names = targets.iter().any(has_second_name);
    let found = |path: &Path| Id::of(path).and_then(|id| wanted.get(&id).copied());
    folders.iter().find_map(|(id, project)| {
        PROJECT_NAMES.iter().find_map(|name| {
            let path = project.join(name);
            if let Some(index) = found(&path) {
                return Some(index);
            }
            if path.exists() {
                return found_in(&path, second_names, &found);
            }
            // Not there yet: the project will make it here.
            let own = Target::resolve(&path).ok()?.places.pop()?;
            let same_folder = |place: &Place| {
                place.folder == own.folder
                    || (own.folder.missing.is_empty() && Id::of(&place.folder.there) == *id)
            };
            targets.iter().position(|target| {
                target
                    .places
                    .iter()
                    .any(|place| same_folder(place) && same_name(project, place.next(), own.next()))
            })
        })
    })
}

/// The linked folders of pages. Each has the files of one page, with the same
/// names as in a project folder.
fn page_folders(project: &Path) -> Vec<PathBuf> {
    std::fs::read_dir(project.join(PAGES_DIR))
        .into_iter()
        .flatten()
        .flatten()
        .map(|entry| entry.path())
        .filter(|path| path.is_symlink() && path.is_dir())
        .collect()
}

/// Looks for a wanted file behind the links in a folder of a project, and
/// with `second_names` for each file. Everything else in the folder is
/// already known by the folder.
///
/// It does not go into a linked folder, which can be a whole disk. The linked
/// folder of a page is an exception; see [`page_folders`].
fn found_in(
    folder: &Path,
    second_names: bool,
    found: &impl Fn(&Path) -> Option<usize>,
) -> Option<usize> {
    let mut open = vec![folder.to_path_buf()];
    while let Some(folder) = open.pop() {
        for entry in std::fs::read_dir(folder).into_iter().flatten().flatten() {
            let Ok(kind) = entry.file_type() else {
                continue;
            };
            if kind.is_dir() {
                open.push(entry.path());
            } else if kind.is_symlink() || second_names {
                if let Some(index) = found(&entry.path()) {
                    return Some(index);
                }
            }
        }
    }
    None
}

#[cfg(unix)]
fn has_second_name(target: &Target) -> bool {
    use std::os::unix::fs::MetadataExt as _;
    target
        .end()
        .and_then(|path| std::fs::metadata(path).ok())
        .is_some_and(|found| found.is_file() && found.nlink() > 1)
}

#[cfg(not(unix))]
fn has_second_name(_target: &Target) -> bool {
    false
}

/// Whether the folder of a project takes two names as one. It shows this
/// with a file that is there: is `DOCUMENT.JSON` the same as `document.json`?
fn same_name(project: &Path, one: &OsStr, other: &OsStr) -> bool {
    one == other
        || (one.eq_ignore_ascii_case(other)
            && PROJECT_NAMES.iter().any(|name| {
                let id = Id::of(&project.join(name));
                id.is_some() && id == Id::of(&project.join(name.to_ascii_uppercase()))
            }))
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    /// Asks for `exports`, and `between` runs directly after the first
    /// question found nothing. Also answers the number of questions.
    fn asked(between: impl Fn(&Path)) -> (tempfile::TempDir, Result<Option<PathBuf>>, usize) {
        let directory = tempfile::tempdir().unwrap();
        let mut count = 0;
        let found = real_path(&directory.path().join("exports"), |path| {
            count += 1;
            let answer = std::fs::canonicalize(path);
            if count == 1 {
                between(path);
            }
            answer
        });
        (directory, found, count)
    }

    #[test]
    fn a_folder_that_comes_between_two_questions_is_used() {
        let (directory, found, _) = asked(|path| std::fs::create_dir(path).unwrap());
        let real = std::fs::canonicalize(directory.path().join("exports")).unwrap();
        assert_eq!(found.unwrap(), Some(real));
        assert_eq!(asked(|_| {}).1.unwrap(), None);
    }

    /// The rules see where the link leads, as if it was there from the start.
    #[cfg(unix)]
    #[test]
    fn a_link_that_comes_between_two_questions_is_followed_or_refused() {
        use std::os::unix::fs::symlink;
        let outside = tempfile::tempdir().unwrap();
        let (_directory, found, _) = asked(|path| symlink(outside.path(), path).unwrap());
        let real = std::fs::canonicalize(outside.path()).unwrap();
        assert_eq!(found.unwrap(), Some(real));

        let nowhere = outside.path().join("later");
        let (_directory, found, count) = asked(|path| symlink(&nowhere, path).unwrap());
        assert_eq!(found.unwrap_err().kind(), ErrorKind::NotFound);
        assert_eq!(count, MAX_TRIES);
    }
}
