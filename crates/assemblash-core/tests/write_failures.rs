//! A write that fails: a refused edit leaves the journal, the history and the
//! document as they were, whichever file could not be written.
//!
//! A folder at the place of a file makes the write fail on each platform.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};

use assemblash_core::history::{Actor, ActorKind};
use assemblash_core::ids::SequentialIdSource;
use assemblash_core::ops::{Operation, UpdateCanvas};
use assemblash_core::{Document, Session, SessionError};
use serde_json::{json, Value};

fn human() -> Actor {
    Actor::named(ActorKind::Human, "test")
}

fn canvas(fields: Value) -> Operation {
    let request: UpdateCanvas = serde_json::from_value(fields).unwrap();
    Operation::UpdateCanvas(request)
}

fn guide(position: f64) -> Operation {
    canvas(json!({ "guides": [{ "axis": "vertical", "position": position }] }))
}

struct Project {
    _directory: tempfile::TempDir,
    path: PathBuf,
    ids: SequentialIdSource,
}

/// The journal, the document file, and what an open session says.
#[derive(Debug, PartialEq)]
struct State {
    journal: String,
    file: String,
    document: Document,
    position: u64,
    head: u64,
    entries: usize,
    revision: String,
}

impl Project {
    fn new() -> (Self, Session) {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("project");
        let mut ids = SequentialIdSource::new();
        let document = Document::new(&mut ids, 600.0, 800.0);
        let session = Session::create(&path, document, Some(1)).unwrap();
        let project = Self {
            _directory: directory,
            path,
            ids,
        };
        (project, session)
    }

    fn apply(&mut self, session: &mut Session, operation: &Operation) -> Result<(), SessionError> {
        session
            .apply(operation, &human(), Some(3), None, &mut self.ids)
            .map(|_| ())
    }

    fn state(&self, session: &Session) -> State {
        let read = |name: &Path| std::fs::read_to_string(self.path.join(name)).unwrap_or_default();
        State {
            journal: read(&Path::new("history").join("journal.jsonl")),
            file: read(Path::new("document.json")),
            document: session.document().clone(),
            position: session.history().position(),
            head: session.history().head(),
            entries: session.history().entries().len(),
            revision: session.revision(),
        }
    }

    fn snapshot(&self, name: &str) -> PathBuf {
        self.path.join("history").join("snapshots").join(name)
    }
}

/// Puts a folder with a file in it at `path`, and gives back what was there.
struct Blocked {
    path: PathBuf,
    aside: PathBuf,
}

impl Blocked {
    fn at(path: PathBuf) -> Self {
        let mut aside = path.clone().into_os_string();
        aside.push(".aside");
        let aside = PathBuf::from(aside);
        if path.exists() {
            std::fs::rename(&path, &aside).unwrap();
        }
        std::fs::create_dir_all(path.join("in-the-way")).unwrap();
        Self { path, aside }
    }

    fn clear(self) {
        std::fs::remove_dir_all(&self.path).unwrap();
        if self.aside.exists() {
            std::fs::rename(&self.aside, &self.path).unwrap();
        }
    }
}

/// The files that an edit to `position` writes, in the order of the writes.
fn places(project: &Project, position: u64) -> Vec<PathBuf> {
    vec![
        project.snapshot(&format!("{position:012}.json.tmp")),
        project.snapshot("cache-index.json.tmp"),
        project.path.join("history").join("journal.jsonl"),
        project.snapshot(&format!("{position:012}.json")),
        project.path.join("document.json.tmp"),
    ]
}

fn name(path: &Path) -> String {
    path.file_name().unwrap().to_string_lossy().into_owned()
}

#[test]
fn a_refused_guide_edit_does_not_come_back() {
    for at in 0..5 {
        let (mut project, mut session) = Project::new();
        project.apply(&mut session, &guide(10.0)).unwrap();
        project.apply(&mut session, &guide(20.0)).unwrap();
        let place = places(&project, 3).remove(at);
        let step = name(&place);

        let before = project.state(&session);
        let blocked = Blocked::at(place);
        assert!(project.apply(&mut session, &guide(35.0)).is_err(), "{step}");
        blocked.clear();
        assert_eq!(project.state(&session), before, "{step}");

        // The same session goes on, and no later step meets the refused edit.
        project
            .apply(&mut session, &canvas(json!({ "height": 700 })))
            .unwrap();
        assert_eq!(session.document().version, 3, "{step}");
        let edited = session.document().clone();
        drop(session);
        let mut session = Session::open(&project.path, Some(4)).unwrap();
        assert_eq!(session.document(), &edited, "{step}");
        session.undo(&human(), Some(5), &mut project.ids).unwrap();
        assert_eq!(session.document(), &before.document, "{step}");
        session.redo(&human(), Some(6), &mut project.ids).unwrap();
        assert_eq!(session.document(), &edited, "{step}");
    }
}

/// The same for the snapshot of position 1 and for a batch. Releases before
/// 1.17.5 kept such an edit too.
#[test]
fn a_refused_edit_without_guides_does_not_come_back() {
    for at in 0..5 {
        let (mut project, mut session) = Project::new();
        let place = places(&project, 1).remove(at);
        let step = name(&place);
        let before = project.state(&session);
        let blocked = Blocked::at(place);
        let edit = canvas(json!({ "background": "#ff0000" }));
        assert!(project.apply(&mut session, &edit).is_err(), "{step}");
        let batch = session.apply_batch(
            "two",
            &[edit.clone(), canvas(json!({ "width": 500 }))],
            &human(),
            Some(3),
            None,
            &mut project.ids,
        );
        assert!(batch.is_err(), "{step}");
        blocked.clear();
        assert_eq!(project.state(&session), before, "{step}");
        assert!(!session.history().can_undo() && !session.history().can_redo());
        drop(session);
        let session = Session::open(&project.path, Some(4)).unwrap();
        assert_eq!(project.state(&session), before, "{step}");
    }
}

#[test]
fn a_refused_undo_or_redo_moves_nothing() {
    for at in 0..5 {
        let (mut project, mut session) = Project::new();
        project.apply(&mut session, &guide(10.0)).unwrap();
        for height in [500, 600, 700] {
            project
                .apply(&mut session, &canvas(json!({ "height": height })))
                .unwrap();
        }
        session.undo(&human(), Some(4), &mut project.ids).unwrap();

        // The undo to 2 and the redo to 4 both start at 3. Neither position
        // has a snapshot yet, so both write one.
        let before = project.state(&session);
        let place = places(&project, 2).remove(at);
        let step = name(&place);
        let blocked = Blocked::at(place);
        assert!(session.undo(&human(), Some(5), &mut project.ids).is_err());
        blocked.clear();
        assert_eq!(project.state(&session), before, "undo, {step}");

        let blocked = Blocked::at(places(&project, 4).remove(at));
        assert!(session.redo(&human(), Some(5), &mut project.ids).is_err());
        blocked.clear();
        assert_eq!(project.state(&session), before, "redo, {step}");

        session.redo(&human(), Some(6), &mut project.ids).unwrap();
        assert_eq!(session.document().canvas.height, 700.0, "{step}");
    }
}

/// A snapshot that was swapped in for a refused edit is never a source for a
/// later rebuild, also when an old branch had a snapshot at that position.
#[test]
fn the_snapshot_of_a_refused_edit_is_not_used() {
    let (mut project, mut session) = Project::new();
    project.apply(&mut session, &guide(10.0)).unwrap();
    project.apply(&mut session, &guide(20.0)).unwrap();
    session.undo(&human(), Some(4), &mut project.ids).unwrap();
    let before = project.state(&session);
    // The last step fails: the snapshot of the new branch is in place then.
    let blocked = Blocked::at(project.path.join("document.json.tmp"));
    assert!(project.apply(&mut session, &guide(35.0)).is_err());
    blocked.clear();
    assert_eq!(project.state(&session), before);
    // The old branch is still there to redo.
    session.redo(&human(), Some(5), &mut project.ids).unwrap();
    let twenty = serde_json::to_value(session.document()).unwrap();
    assert_eq!(twenty["canvas"]["guides"][0]["position"], 20.0);
}

/// The file beside a snapshot is a second copy of the index. An edit does not
/// fail without it.
#[test]
fn an_edit_works_without_the_file_beside_its_snapshot() {
    let (mut project, mut session) = Project::new();
    project.apply(&mut session, &guide(10.0)).unwrap();
    let blocked = Blocked::at(project.snapshot("000000000002.association.json.tmp"));
    project.apply(&mut session, &guide(20.0)).unwrap();
    project.apply(&mut session, &guide(30.0)).unwrap();
    let last = session.document().clone();
    session.undo(&human(), Some(4), &mut project.ids).unwrap();
    session.redo(&human(), Some(5), &mut project.ids).unwrap();
    assert_eq!(session.document(), &last);
    blocked.clear();
}

/// A repeated edit with the guides that the page already has needs no
/// snapshot: a release that ignores `guides` gives the same result.
#[test]
fn an_edit_that_changes_no_guide_writes_no_snapshot() {
    let (mut project, mut session) = Project::new();
    for position in [10.0, 20.0, 20.0, 20.0, 30.0] {
        project.apply(&mut session, &guide(position)).unwrap();
    }
    let there = |at: u64| project.snapshot(&format!("{at:012}.json")).exists();
    let found: Vec<u64> = (0..=5).filter(|at| there(*at)).collect();
    assert_eq!(found, [0, 1, 2, 5]);
}
