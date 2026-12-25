//! Document guides: the operation, the file, and the history that a release
//! before 1.17.5 can also use.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};

use assemblash_core::history::{Actor, ActorKind};
use assemblash_core::ids::SequentialIdSource;
use assemblash_core::ops::{OpError, Operation, UpdateCanvas};
use assemblash_core::{Document, Session, SessionError, ValidationError, MAX_CANVAS_GUIDES};
use serde_json::{json, Value};

fn human() -> Actor {
    Actor::named(ActorKind::Human, "test")
}

/// The operation as a client sends it.
fn canvas(fields: Value) -> Operation {
    let request: UpdateCanvas = serde_json::from_value(fields).unwrap();
    Operation::UpdateCanvas(request)
}

fn guides(list: Value) -> Operation {
    canvas(json!({ "guides": list }))
}

fn v(position: f64) -> Value {
    json!({ "axis": "vertical", "position": position })
}

fn h(position: f64) -> Value {
    json!({ "axis": "horizontal", "position": position })
}

struct Project {
    _directory: tempfile::TempDir,
    path: PathBuf,
    ids: SequentialIdSource,
}

impl Project {
    /// A project of 600 x 800 with `canvas` keys added to the file by hand.
    fn new(extra: Value) -> Self {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("project");
        let mut ids = SequentialIdSource::new();
        let document = Document::new(&mut ids, 600.0, 800.0);
        drop(Session::create(&path, document, Some(1)).unwrap());
        let project = Self {
            _directory: directory,
            path,
            ids,
        };
        if let Some(extra) = extra.as_object() {
            let mut json = project.json();
            for (key, value) in extra {
                json["canvas"][key] = value.clone();
            }
            std::fs::write(
                project.file(),
                serde_json::to_string_pretty(&json).unwrap() + "\n",
            )
            .unwrap();
        }
        project
    }

    fn file(&self) -> PathBuf {
        self.path.join(assemblash_core::storage::DOCUMENT_FILE)
    }

    fn bytes(&self) -> Vec<u8> {
        std::fs::read(self.file()).unwrap()
    }

    fn json(&self) -> Value {
        serde_json::from_slice(&self.bytes()).unwrap()
    }

    fn guides(&self) -> Value {
        self.json()["canvas"]["guides"].clone()
    }

    fn open(&self) -> Session {
        Session::open(&self.path, Some(2)).unwrap()
    }

    fn apply(&mut self, operation: &Operation) -> Result<(), SessionError> {
        self.open()
            .apply(operation, &human(), Some(3), None, &mut self.ids)
            .map(|_| ())
    }

    fn undo(&mut self) {
        self.open().undo(&human(), Some(4), &mut self.ids).unwrap();
    }

    fn redo(&mut self) {
        self.open().redo(&human(), Some(5), &mut self.ids).unwrap();
    }

    fn refused(&mut self, list: Value) -> Vec<ValidationError> {
        let before = self.bytes();
        let entries = self.open().history().entries().len();
        let error = self.apply(&guides(list)).unwrap_err();
        assert_eq!(self.bytes(), before, "a refusal changes nothing");
        assert_eq!(self.open().history().entries().len(), entries);
        match error {
            SessionError::Operation(OpError::Invalid(errors)) => errors.into_inner(),
            other => panic!("expected a validation refusal, got {other}"),
        }
    }
}

/// Removes `guides` from each recorded operation. This is what a release
/// before 1.17.5 reads: it does not know the field and drops it.
fn forget_guides_in_the_journal(project: &Path) {
    let path = project.join("history").join("journal.jsonl");
    let mut text = String::new();
    for line in std::fs::read_to_string(&path).unwrap().lines() {
        let mut entry: Value = serde_json::from_str(line).unwrap();
        if let Some(operation) = entry.get_mut("operation").and_then(Value::as_object_mut) {
            operation.remove("guides");
        }
        for operation in entry
            .get_mut("operations")
            .and_then(Value::as_array_mut)
            .into_iter()
            .flatten()
        {
            operation.as_object_mut().unwrap().remove("guides");
        }
        text.push_str(&format!("{entry}\n"));
    }
    std::fs::write(&path, text).unwrap();
}

#[test]
fn guides_are_set_kept_and_cleared_and_undo_restores_the_bytes() {
    let mut project = Project::new(Value::Null);
    let before = project.bytes();
    assert!(!String::from_utf8_lossy(&before).contains("guides"));

    // Both edges, a fraction, and the given order.
    let list = json!([v(600.0), h(0.0), v(0.0), h(33.333333333333336), h(800.0)]);
    project.apply(&guides(list.clone())).unwrap();
    assert_eq!(project.guides(), list);
    let with = project.bytes();

    // Absent keeps them.
    project
        .apply(&canvas(json!({ "background": "#ffffff" })))
        .unwrap();
    assert_eq!(project.guides(), list);

    // An empty list and null remove the field.
    for clear in [json!([]), Value::Null] {
        project.apply(&guides(clear)).unwrap();
        assert!(project.json()["canvas"].get("guides").is_none());
        project.undo();
        assert_eq!(project.guides(), list);
    }

    project.undo();
    assert_eq!(project.bytes(), with);
    project.undo();
    assert_eq!(project.bytes(), before);
    project.redo();
    assert_eq!(project.bytes(), with);
}

#[test]
fn a_dry_run_and_a_stale_version_write_nothing() {
    let mut project = Project::new(Value::Null);
    project.apply(&guides(json!([v(10.0)]))).unwrap();
    let before = project.bytes();
    let mut session = project.open();
    let entries = session.history().entries().len();
    let replace = guides(json!([v(20.0)]));
    session
        .dry_run(&replace, None, &mut SequentialIdSource::new())
        .unwrap();
    let stale = session.apply(
        &replace,
        &human(),
        Some(3),
        Some(0),
        &mut SequentialIdSource::new(),
    );
    assert!(matches!(stale, Err(SessionError::VersionConflict { .. })));
    assert_eq!(session.history().entries().len(), entries);
    drop(session);
    assert_eq!(project.bytes(), before);
}

#[test]
fn bad_guides_are_refused_with_their_reason() {
    let mut project = Project::new(Value::Null);
    for (list, wanted) in [
        (json!([v(-0.5)]), "vertical guide at -0.5 is outside"),
        (json!([v(600.5)]), "use 0 to 600"),
        (json!([h(800.5)]), "use 0 to 800"),
        (
            json!([v(10.0), v(10.0)]),
            "more than one vertical guide at 10",
        ),
        (
            json!([v(1.0), { "axis": "diagonal", "position": 1 }]),
            "guide 2 must have",
        ),
        (json!([{ "axis": "vertical" }]), "guide 1 must have"),
        (
            json!([{ "axis": "vertical", "position": "10" }]),
            "guide 1 must have",
        ),
        (json!([7]), "guide 1 must have"),
    ] {
        let errors = project.refused(list.clone());
        assert!(
            errors
                .iter()
                .any(|error| error.to_string().contains(wanted)),
            "{list}: {errors:?}"
        );
    }
    // The same position on the other axis is another guide.
    project.apply(&guides(json!([v(10.0), h(10.0)]))).unwrap();

    let many = |count: usize| -> Value { (0..count).map(|at| v(at as f64)).collect() };
    project.apply(&guides(many(MAX_CANVAS_GUIDES))).unwrap();
    let errors = project.refused(many(MAX_CANVAS_GUIDES + 1));
    assert!(matches!(
        errors.as_slice(),
        [ValidationError::TooManyCanvasGuides { .. }]
    ));
}

#[test]
fn negative_zero_and_whole_numbers_have_one_form() {
    let mut project = Project::new(Value::Null);
    project
        .apply(&guides(json!([{ "axis": "vertical", "position": -0.0 }])))
        .unwrap();
    assert!(!String::from_utf8(project.bytes()).unwrap().contains("-0"));
}

#[test]
fn a_resize_keeps_every_guide_and_one_guide_can_still_change() {
    let mut project = Project::new(Value::Null);
    project
        .apply(&guides(json!([v(100.0), v(500.0), h(700.0)])))
        .unwrap();
    project
        .apply(&canvas(json!({ "width": 300, "anchor": "center" })))
        .unwrap();
    assert_eq!(project.guides(), json!([v(100.0), v(500.0), h(700.0)]));

    // The guide at 500 is outside now. Another guide moves beside it.
    project
        .apply(&guides(json!([v(120.0), v(500.0), h(700.0)])))
        .unwrap();
    assert_eq!(project.guides()[0], v(120.0));
    // But a guide cannot go there.
    assert!(matches!(
        project
            .refused(json!([v(120.0), v(500.0), v(501.0)]))
            .as_slice(),
        [ValidationError::CanvasGuideOutside { .. }]
    ));
    // The size of the same operation counts.
    project
        .apply(&canvas(json!({ "width": 1000, "guides": [v(1000.0)] })))
        .unwrap();
}

#[test]
fn unknown_guide_data_stays_and_never_blocks_a_project() {
    let future = json!([
        { "axis": "vertical", "position": 120.0, "label": "column", "deep": { "a": [1, null] } },
        { "axis": "diagonal", "angle": 45 },
        "text",
        { "axis": "vertical", "position": 9000.0 },
        { "axis": "vertical", "position": 9000.0 }
    ]);
    let mut project = Project::new(json!({ "guides": future, "zzNext": { "b": 1 } }));
    project
        .apply(&canvas(json!({ "background": "#ffffff" })))
        .unwrap();
    assert_eq!(project.guides(), future);
    assert_eq!(project.json()["canvas"]["zzNext"], json!({ "b": 1 }));

    // One more guide, with all the rest as it was.
    let mut more = future.clone();
    more.as_array_mut().unwrap().push(h(5.0));
    project.apply(&guides(more.clone())).unwrap();
    assert_eq!(project.guides(), more);
    project.undo();
    assert_eq!(project.guides(), future);

    // Any other value of another program.
    for value in [json!("grid"), json!({ "columns": 12 }), json!(7), json!([])] {
        let mut project = Project::new(json!({ "guides": value }));
        project
            .apply(&canvas(json!({ "background": "#ffffff" })))
            .unwrap();
        assert_eq!(project.guides(), value);
        if !value.is_array() {
            assert!(matches!(
                project.refused(json!([v(1.0)])).as_slice(),
                [ValidationError::UnreadableCanvasGuides]
            ));
        }
        project.apply(&guides(json!([]))).unwrap();
        assert!(project.json()["canvas"].get("guides").is_none());
    }
}

/// The journal of each guide edit also has a snapshot of its result, so a
/// release that ignores `guides` in a replay never replays one.
#[test]
fn a_release_that_ignores_guides_in_the_journal_keeps_them_through_undo() {
    let mut project = Project::new(Value::Null);
    let mut states = vec![project.json()];
    let steps = [
        json!({ "background": "#111111" }),
        json!({ "guides": [v(120.0), h(33.5)] }),
        json!({ "background": "#222222" }),
        json!({ "guides": [v(120.0)], "background": "#333333" }),
        json!({ "background": "#444444" }),
        json!({ "guides": [] }),
        json!({ "background": "#555555" }),
    ];
    for step in &steps {
        project.apply(&canvas(step.clone())).unwrap();
        states.push(project.json());
    }
    // A batch, too.
    project
        .open()
        .apply_batch(
            "two steps",
            &[
                canvas(json!({ "background": "#666666" })),
                guides(json!([h(7.0)])),
            ],
            &human(),
            Some(3),
            None,
            &mut SequentialIdSource::new(),
        )
        .unwrap();
    states.push(project.json());
    project
        .apply(&canvas(json!({ "background": "#777777" })))
        .unwrap();
    states.push(project.json());

    forget_guides_in_the_journal(&project.path);
    for wanted in states.iter().rev().skip(1) {
        project.undo();
        assert_eq!(&project.json(), wanted);
    }
    for wanted in &states[1..] {
        project.redo();
        assert_eq!(&project.json(), wanted);
    }
}

/// After an undo, a new guide edit takes the place of an old entry.
#[test]
fn a_guide_edit_after_an_undo_replaces_the_snapshot_of_the_old_branch() {
    let mut project = Project::new(Value::Null);
    project.apply(&guides(json!([v(1.0)]))).unwrap();
    project.apply(&guides(json!([v(2.0)]))).unwrap();
    project.undo();
    project.apply(&guides(json!([v(3.0)]))).unwrap();
    project
        .apply(&canvas(json!({ "background": "#ffffff" })))
        .unwrap();
    forget_guides_in_the_journal(&project.path);
    project.undo();
    assert_eq!(project.guides(), json!([v(3.0)]));
    project.undo();
    assert_eq!(project.guides(), json!([v(1.0)]));
    project.redo();
    assert_eq!(project.guides(), json!([v(3.0)]));
}

/// JavaScript has one kind of number. It reads `45.0` and writes `45`, so a
/// client that sends the list back must not be refused for that.
#[test]
fn an_entry_that_went_through_javascript_is_still_the_same_entry() {
    let stored = json!([
        { "axis": "diagonal", "position": 45.0 },
        { "kind": "polar", "deep": { "a": [1.0, { "b": -0.0 }], "c": 9007199254740991.0 } },
        { "axis": "vertical", "position": 9000.0, "weight": 2.0 },
        7.0,
        { "id": 9007199254740993_u64 }
    ]);
    let sent = json!([
        { "axis": "diagonal", "position": 45 },
        { "kind": "polar", "deep": { "a": [1, { "b": 0 }], "c": 9007199254740991_u64 } },
        { "axis": "vertical", "position": 9000, "weight": 2 },
        7,
        { "id": 9007199254740993_u64 },
        v(10.0)
    ]);
    let mut project = Project::new(json!({ "guides": stored }));
    let before = project.bytes();
    project.apply(&guides(sent.clone())).unwrap();
    // The entries are stored as they were sent: a replay does the same.
    assert_eq!(project.guides()[0], sent[0]);
    assert_eq!(project.guides()[1], sent[1]);
    assert_eq!(project.guides()[2]["weight"], json!(2));
    assert_eq!(project.guides()[5], v(10.0));
    let with = project.bytes();
    project.undo();
    assert_eq!(project.bytes(), before);
    project.redo();
    assert_eq!(project.bytes(), with);
}

#[test]
fn another_value_is_never_the_same_entry() {
    for (stored, sent) in [
        // What JavaScript makes of this integer is another number.
        (json!(9007199254740993_u64), json!(9007199254740992_u64)),
        // An integer above 2^53 - 1 comes back as a float near it.
        (json!(u64::MAX), json!(18446744073709552000.0)),
        (json!(i64::MIN + 1), json!(-9223372036854775808.0)),
        (json!(9007199254740993_u64), json!(9007199254740992.0)),
        (json!(9007199254740992_u64), json!(9007199254740992.0)),
        (json!(9007199254740992.0), json!(9007199254740993_u64)),
        (
            json!([{ "id": u64::MAX }]),
            json!([{ "id": 18446744073709552000.0 }]),
        ),
        (json!(45.5), json!(45)),
        (json!(45.0), json!("45")),
        (json!(1.0), json!(true)),
        (json!([1.0]), json!([1, 1])),
        (json!({ "a": 1.0 }), json!({ "a": 1, "b": 2 })),
        (json!({ "a": 1.0 }), json!({ "b": 1 })),
    ] {
        let entry = |value: &Value| json!({ "axis": "diagonal", "position": value });
        let mut project = Project::new(json!({ "guides": [entry(&stored)] }));
        assert!(
            matches!(
                project.refused(json!([entry(&sent)])).as_slice(),
                [ValidationError::InvalidCanvasGuide { number: 1 }]
            ),
            "{stored} and {sent}"
        );
    }
    // One stored entry permits one entry of the list.
    let mut project = Project::new(json!({ "guides": [{ "x": 1.0 }] }));
    project.refused(json!([{ "x": 1 }, { "x": 1.0 }]));
}
