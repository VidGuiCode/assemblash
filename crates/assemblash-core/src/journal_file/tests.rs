//! Each failure of a journal write, for each kind of step: the answer, the
//! open session and the next open must agree.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::Path;

use super::faults::{self, Fault};
use crate::history::{Actor, ActorKind};
use crate::ids::{DocumentId, UlidIdSource};
use crate::ops::Operation;
use crate::pages::{is_uncertain, PagesError, ProjectPages};
use crate::session::LOCK_FILE;
use crate::{Document, Session};

fn human() -> Actor {
    Actor::new(ActorKind::Human)
}

fn canvas(fields: serde_json::Value) -> Operation {
    Operation::UpdateCanvas(serde_json::from_value(fields).unwrap())
}

fn height(height: u64) -> Operation {
    canvas(serde_json::json!({ "height": height }))
}

fn guide(position: u64) -> Operation {
    canvas(serde_json::json!({ "guides": [{ "axis": "vertical", "position": position }] }))
}

/// The pages in order, each with its document.
type State = Vec<(DocumentId, Document)>;

fn state(pages: &ProjectPages) -> State {
    let ids = pages.pages().into_iter();
    ids.map(|id| {
        let mut document = pages.page_document(&id).unwrap();
        // The page marker follows the page list; the next open puts it back.
        document.extra.clear();
        (id, document)
    })
    .collect()
}

/// Copies a project without its lock and without files that block a write.
fn copy(from: &Path, to: &Path) {
    std::fs::create_dir_all(to).unwrap();
    for entry in std::fs::read_dir(from).unwrap() {
        let entry = entry.unwrap();
        let name = entry.file_name();
        let target = to.join(&name);
        if name == LOCK_FILE || name.to_string_lossy().ends_with(".tmp") {
            continue;
        }
        if entry.file_type().unwrap().is_dir() {
            copy(&entry.path(), &target);
        } else {
            std::fs::copy(entry.path(), target).unwrap();
        }
    }
}

/// What a new process finds. It opens a copy, because the session holds the
/// project.
fn reopened(project: &Path) -> State {
    let other = tempfile::tempdir().unwrap();
    copy(project, other.path());
    let pages = ProjectPages::open(other.path(), None).unwrap();
    state(&pages)
}

#[derive(Debug, Clone, Copy, PartialEq)]
enum Step {
    Edit,
    Guide,
    Undo,
    Redo,
    Add,
    Remove,
    Reorder,
}

/// The project before the step. `page` is the page that the step changes.
#[derive(Debug, Clone, Copy, PartialEq)]
enum Project {
    /// One page, and no project journal.
    Single,
    /// Several pages; the step is on the root page.
    Root,
    /// Several pages; the step is on another page.
    Other,
    /// Several pages; the undo or redo is of a page that was added.
    Structure,
}

fn prepare(dir: &Path, project: Project, step: Step) -> DocumentId {
    let ids = &mut UlidIdSource;
    let document = Document::new(ids, 600.0, 800.0);
    let mut page = document.id.clone();
    drop(Session::create(dir, document, None).unwrap());
    let mut pages = ProjectPages::open(dir, None).unwrap();
    if project != Project::Single {
        for _ in 0..2 {
            let added = pages
                .insert_blank(1, 600.0, 800.0, &human(), None, ids)
                .unwrap();
            if project == Project::Other {
                page = added;
            }
        }
    }
    if project != Project::Structure {
        for operation in [guide(20), height(700)] {
            pages
                .apply(&page, &operation, &human(), None, None, ids)
                .unwrap();
        }
    }
    if step == Step::Redo {
        pages.undo(&human(), None, ids).unwrap();
    }
    page
}

fn make(pages: &mut ProjectPages, page: &DocumentId, step: Step) -> Result<(), PagesError> {
    let (ids, by) = (&mut UlidIdSource, &human());
    match step {
        Step::Edit => pages
            .apply(page, &height(650), by, None, None, ids)
            .map(drop),
        Step::Guide => pages.apply(page, &guide(35), by, None, None, ids).map(drop),
        Step::Undo => pages.undo(by, None, ids).map(drop),
        Step::Redo => pages.redo(by, None, ids).map(drop),
        Step::Add => pages.insert_blank(1, 40.0, 30.0, by, None, ids).map(drop),
        Step::Remove => pages.remove_page(page, by, None, ids).map(drop),
        Step::Reorder => pages.move_page(page, 2, by, None, ids).map(drop),
    }
}

#[derive(Debug, Clone, Copy, PartialEq)]
enum Answer {
    Made,
    Refused,
    Uncertain,
}

/// What happens to the disk, and the answer when the entry decides.
/// `later`: the entry is written, and the file after it cannot be.
const FAILURES: [(&[Fault], bool, Answer); 12] = {
    use Answer::{Made, Refused, Uncertain};
    use Fault::{Cut, CutFlush, Flush, Length, Write};
    [
        (&[], false, Made),
        (&[Write], false, Refused),
        // Half a line is no entry, and the next open drops it.
        (&[Write, Cut], false, Refused),
        (&[Write, CutFlush], false, Refused),
        (&[Flush], false, Refused),
        (&[Flush, Cut], false, Uncertain),
        (&[Flush, CutFlush], false, Refused),
        (&[Flush, Cut, Length], false, Uncertain),
        (&[], true, Refused),
        (&[Cut], true, Made),
        (&[CutFlush], true, Refused),
        (&[Cut, Length], true, Uncertain),
    ]
};

/// One step with one failure of the journal in `folder`.
fn check(
    (from, page): (&Path, &DocumentId),
    (project, step): (Project, Step),
    folder: &'static str,
    failure: (&[Fault], bool, Answer),
) {
    let (set, later, wanted) = failure;
    let case = format!("{project:?} {step:?}, {folder}: {set:?}, later {later}");
    let dir = tempfile::tempdir().unwrap();
    copy(from, dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let before = state(&pages);

    let structure = folder == "pages";
    let block = match (structure, project) {
        (true, _) => dir.path().join("pages.json.tmp"),
        (false, Project::Other) => dir
            .path()
            .join("pages")
            .join(page.as_str())
            .join("document.json.tmp"),
        (false, _) => dir.path().join("document.json.tmp"),
    };
    if later {
        std::fs::create_dir(&block).unwrap();
    }
    faults::set(folder, set);
    let made = make(&mut pages, page, step);
    faults::set("", &[]);

    let answer = match &made {
        Ok(()) => Answer::Made,
        Err(error) if is_uncertain(error) => Answer::Uncertain,
        Err(_) => Answer::Refused,
    };
    // The step of a page is in the history of that page already, so it is
    // made, whatever happens to the project journal.
    let of_a_page = structure && matches!(project, Project::Root | Project::Other);
    let wanted = if of_a_page { Answer::Made } else { wanted };
    assert_eq!(answer, wanted, "{case}: {made:?}");

    let session = state(&pages);
    let disk = reopened(dir.path());
    match answer {
        Answer::Made => {
            assert_ne!(session, before, "{case}");
            assert_eq!(disk, session, "{case}");
        }
        Answer::Refused => {
            assert_eq!(session, before, "{case}");
            assert_eq!(disk, before, "{case}");
        }
        Answer::Uncertain => {
            // This is why no other answer is true.
            assert_ne!(disk, before, "{case}");
            if project != Project::Other {
                assert_eq!(session, before, "{case}");
            }
        }
    }

    // While the disk does not work, nothing goes on top of the entry.
    let journals = || {
        let own = dir.path().join("pages").join(page.as_str());
        [
            dir.path().join("pages"),
            dir.path().join("history"),
            own.join("history"),
        ]
        .map(|dir| std::fs::read(dir.join("journal.jsonl")).unwrap_or_default())
    };
    // The history of another page is read again from the disk. An entry that
    // was flushed is certain then, so only the other cases are refused.
    let read_again = project == Project::Other && later;
    if answer == Answer::Uncertain && !read_again {
        let written = journals();
        faults::set("history", set);
        faults::also("pages", set);
        for step in [Step::Edit, Step::Add] {
            make(&mut pages, page, step).unwrap_err();
            let now = journals();
            assert_eq!(now[1..], written[1..], "{case}: {step:?} on top");
            // The project journal can get the entry of a page that was read
            // again.
            if project != Project::Other {
                assert_eq!(now[0], written[0], "{case}: {step:?} on top");
            }
        }
        faults::set("", &[]);
        assert_eq!(state(&pages), session, "{case}");
    }

    // The disk works again: the next step, and its undo, agree with the disk.
    if later {
        std::fs::remove_dir(&block).unwrap();
    }
    let ids = &mut UlidIdSource;
    let first = pages.pages()[0].clone();
    let unchanged = state(&pages);
    pages
        .apply(&first, &height(610), &human(), None, None, ids)
        .unwrap_or_else(|error| panic!("{case}: {error}"));
    assert_eq!(reopened(dir.path()), state(&pages), "{case}");
    pages
        .undo(&human(), None, ids)
        .unwrap_or_else(|error| panic!("{case}: {error}"));
    assert_eq!(state(&pages), unchanged, "{case}");
    drop(pages);
    let pages = ProjectPages::open(dir.path(), None).unwrap();
    assert_eq!(state(&pages), unchanged, "{case}");
}

fn check_all(project: Project, steps: &[Step], folder: &'static str) {
    for step in steps {
        let from = tempfile::tempdir().unwrap();
        let page = prepare(from.path(), project, *step);
        for failure in FAILURES {
            check((from.path(), &page), (project, *step), folder, failure);
        }
    }
}

const OF_A_PAGE: [Step; 4] = [Step::Edit, Step::Guide, Step::Undo, Step::Redo];

#[test]
fn the_answer_agrees_with_the_history_of_a_single_page() {
    check_all(Project::Single, &OF_A_PAGE, "history");
}

#[test]
fn the_answer_agrees_with_the_history_of_the_root_page() {
    check_all(Project::Root, &OF_A_PAGE, "history");
}

#[test]
fn the_answer_agrees_with_the_history_of_another_page() {
    check_all(Project::Other, &OF_A_PAGE, "history");
}

#[test]
fn a_step_of_the_root_page_stands_without_the_project_journal() {
    check_all(Project::Root, &OF_A_PAGE, "pages");
}

#[test]
fn a_step_of_another_page_stands_without_the_project_journal() {
    check_all(Project::Other, &OF_A_PAGE, "pages");
}

#[test]
fn the_answer_agrees_with_the_project_journal_for_a_page_change() {
    let steps = [Step::Add, Step::Remove, Step::Reorder];
    check_all(Project::Structure, &steps, "pages");
}

#[test]
fn the_answer_agrees_with_the_project_journal_for_its_undo_and_redo() {
    check_all(Project::Structure, &[Step::Undo, Step::Redo], "pages");
}

/// The first page that a project gets makes the journal in one rename, so
/// only the steps after it can fail here.
#[test]
fn the_answer_agrees_with_a_project_journal_that_was_just_made() {
    let from = tempfile::tempdir().unwrap();
    let page = prepare(from.path(), Project::Single, Step::Add);
    for failure in FAILURES.into_iter().filter(|failure| failure.1) {
        let kind = (Project::Single, Step::Add);
        check((from.path(), &page), kind, "pages", failure);
    }
}

/// The snapshot is the step between the journal and the document.
#[test]
fn the_answer_agrees_when_the_snapshot_does_not_get_to_its_place() {
    for (cut, wanted) in [(None, Answer::Refused), (Some(Fault::Cut), Answer::Made)] {
        let dir = tempfile::tempdir().unwrap();
        let page = prepare(dir.path(), Project::Single, Step::Guide);
        let mut pages = ProjectPages::open(dir.path(), None).unwrap();
        let before = state(&pages);
        // The snapshot folder is in the history folder, so both get faults.
        faults::set("snapshots", &[Fault::Install]);
        faults::also("history", cut.as_slice());
        let made = make(&mut pages, &page, Step::Guide);
        faults::set("", &[]);
        assert_eq!(made.is_ok(), wanted == Answer::Made, "{cut:?}: {made:?}");
        assert_eq!(state(&pages) == before, wanted == Answer::Refused);
        assert_eq!(reopened(dir.path()), state(&pages), "{cut:?}");
        make(&mut pages, &page, Step::Edit).unwrap();
        assert_eq!(reopened(dir.path()), state(&pages), "{cut:?}");
    }
}
