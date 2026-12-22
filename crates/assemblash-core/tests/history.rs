//! v0.3.0 exit tests, parts one and two.
//!
//! 1. apply then undo produces a **byte-identical** document;
//! 2. mutating a protected layer is rejected.
//!
//! Part three — surviving a hard kill mid-write — needs a real process to
//! kill, so it lives in the CLI crate's tests.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::Path;

use assemblash_core::document::{Asset, BackgroundImage, ImageFit, TextAlign, Transform};
use assemblash_core::history::{Actor, ActorKind, EntryKind};
use assemblash_core::ids::{AssetId, LayerId, SequentialIdSource};
use assemblash_core::ops::{
    CanvasAnchor, CreateLayer, LayerPosition, NewLayerKind, OpError, Operation, UpdateCanvas,
};
use assemblash_core::storage::DOCUMENT_FILE;
use assemblash_core::{Color, Document, Session, SessionError};
use proptest::prelude::*;

fn human() -> Actor {
    Actor::named(ActorKind::Human, "test")
}

fn agent() -> Actor {
    Actor::named(ActorKind::Agent, "test-agent")
}

fn new_text(text: &str) -> Operation {
    Operation::Create(CreateLayer {
        position: LayerPosition::Root { index: None },
        transform: Transform::new(10.0, 10.0, 100.0, 40.0),
        name: None,
        kind: NewLayerKind::Text {
            text: text.to_owned(),
            font_family: "Inter".to_owned(),
            font_size: 16.0,
            color: Some(Color::new("#000000")),
            align: TextAlign::Left,
            line_height: 1.2,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: assemblash_core::FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: assemblash_core::VerticalAlign::Top,
            runs: Vec::new(),
        },
    })
}

fn set_background_image(image: BackgroundImage) -> Operation {
    Operation::UpdateCanvas(UpdateCanvas {
        width: None,
        height: None,
        background: None,
        background_image: Some(image),
        clear_background_image: false,
        anchor: None,
        bleed: None,
        margins: None,
        guides: None,
    })
}

fn clear_background_image() -> Operation {
    Operation::UpdateCanvas(UpdateCanvas {
        width: None,
        height: None,
        background: None,
        background_image: None,
        clear_background_image: true,
        anchor: None,
        bleed: None,
        margins: None,
        guides: None,
    })
}

fn set_canvas_width(width: f64) -> Operation {
    Operation::UpdateCanvas(UpdateCanvas {
        width: Some(width),
        height: None,
        background: None,
        background_image: None,
        clear_background_image: false,
        anchor: None,
        bleed: None,
        margins: None,
        guides: None,
    })
}

fn background_image(asset: &str, fit: ImageFit) -> BackgroundImage {
    BackgroundImage {
        asset: AssetId::new(asset),
        fit,
        extra: Default::default(),
    }
}

struct Project {
    _dir: tempfile::TempDir,
    session: Session,
    ids: SequentialIdSource,
}

impl Project {
    fn new() -> Self {
        let dir = tempfile::tempdir().unwrap();
        let mut ids = SequentialIdSource::new();
        let document = Document::new(&mut ids, 400.0, 400.0);
        let session = Session::create(dir.path(), document, Some(1)).unwrap();
        Self {
            _dir: dir,
            session,
            ids,
        }
    }

    fn with_background_asset() -> Self {
        let dir = tempfile::tempdir().unwrap();
        let mut ids = SequentialIdSource::new();
        let mut document = Document::new(&mut ids, 400.0, 400.0);
        document.assets.push(Asset {
            id: AssetId::new("asset_background"),
            path: "background.png".to_owned(),
            hash: format!("sha256:{}", "0".repeat(64)),
            media_type: "image/png".to_owned(),
            width: Some(4),
            height: Some(4),
            extra: Default::default(),
        });
        let session = Session::create(dir.path(), document, Some(1)).unwrap();
        std::fs::write(dir.path().join("assets/background.png"), b"test asset").unwrap();
        Self {
            _dir: dir,
            session,
            ids,
        }
    }

    fn path(&self) -> &Path {
        self.session.project_dir()
    }

    fn apply(&mut self, operation: Operation) -> Vec<LayerId> {
        self.session
            .apply(&operation, &human(), Some(1), None, &mut self.ids)
            .unwrap()
            .0
            .created
    }

    fn document_bytes(&self) -> Vec<u8> {
        std::fs::read(self.path().join(DOCUMENT_FILE)).unwrap()
    }
}

fn reopen_project(project: Project) -> Project {
    let Project { _dir, session, ids } = project;
    let path = session.project_dir().to_path_buf();
    drop(session);
    let session = Session::open(&path, Some(9)).unwrap();
    Project { _dir, session, ids }
}

/// Closes a project, edits the document on disk, and reopens it.
///
/// Needed because a session holds the lock: the old one has to be dropped
/// before a new one can be taken. Returns the temporary directory's guard
/// alive inside the tuple so the project is not deleted early.
fn reopen_with(
    project: Project,
    edit: impl FnOnce(&mut Document),
) -> (std::path::PathBuf, Session, SequentialIdSource) {
    let Project { _dir, session, ids } = project;
    let path = session.project_dir().to_path_buf();
    let mut document = session.document().clone();
    edit(&mut document);
    drop(session);
    assemblash_core::storage::save(&document, &path).unwrap();
    let session = Session::open(&path, Some(9)).unwrap();
    // The temporary directory must outlive the session; leaking its guard is
    // the simplest way to say so in a test process that is about to exit.
    std::mem::forget(_dir);
    (path, session, ids)
}

/// **Exit test 1.** The whole milestone rests on this: if undo cannot put the
/// document back exactly, nothing built on undo can be trusted.
#[test]
fn apply_then_undo_gives_a_byte_identical_document() {
    let mut project = Project::new();
    let before = project.document_bytes();

    project.apply(new_text("hello"));
    assert_ne!(project.document_bytes(), before, "the edit did something");

    project
        .session
        .undo(&human(), Some(2), &mut project.ids)
        .unwrap();

    assert_eq!(
        project.document_bytes(),
        before,
        "undo must restore the file byte for byte"
    );
    assert!(project.session.document().layers.is_empty());
}

#[test]
fn canvas_update_undoes_and_redoes_byte_identically() {
    let mut project = Project::new();
    project.apply(new_text("anchored"));
    let before = project.document_bytes();

    project.apply(Operation::UpdateCanvas(UpdateCanvas {
        width: Some(600.0),
        height: Some(500.0),
        background: Some(Some(Color::new("#12345678"))),
        anchor: Some(CanvasAnchor::Center),
        ..UpdateCanvas::default()
    }));
    let after = project.document_bytes();
    assert_ne!(after, before);

    project
        .session
        .undo(&human(), Some(2), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), before);
    project
        .session
        .redo(&human(), Some(3), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), after);
}

#[test]
fn canvas_bleed_and_margins_undo_and_redo_byte_identically() {
    let mut project = Project::new();
    project.apply(new_text("print"));
    let before = project.document_bytes();

    project.apply(Operation::UpdateCanvas(UpdateCanvas {
        bleed: Some(Some(assemblash_core::Insets::uniform(9.0))),
        margins: Some(Some(assemblash_core::Insets::uniform(12.0))),
        ..UpdateCanvas::default()
    }));
    let after = project.document_bytes();
    assert_ne!(after, before);

    project
        .session
        .undo(&human(), Some(2), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), before);
    project
        .session
        .redo(&human(), Some(3), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), after);
}

#[test]
fn canvas_background_image_set_and_clear_undo_redo_byte_identically() {
    let mut project = Project::with_background_asset();
    let before = project.document_bytes();
    let background = BackgroundImage {
        asset: AssetId::new("asset_background"),
        fit: ImageFit::Cover,
        extra: Default::default(),
    };

    project.apply(Operation::UpdateCanvas(UpdateCanvas {
        background_image: Some(background.clone()),
        ..UpdateCanvas::default()
    }));
    let after_set = project.document_bytes();
    assert_ne!(after_set, before);

    project.apply(Operation::UpdateCanvas(UpdateCanvas {
        clear_background_image: true,
        ..UpdateCanvas::default()
    }));
    let after_clear = project.document_bytes();
    assert_ne!(after_clear, after_set);

    project
        .session
        .undo(&human(), Some(3), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), after_set);
    project
        .session
        .undo(&human(), Some(4), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), before);

    project
        .session
        .redo(&human(), Some(5), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), after_set);
    project
        .session
        .redo(&human(), Some(6), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), after_clear);
}
/// The 1.6.0 form of exit test 1: a new layer kind, and the two properties
/// that can be *cleared* rather than only set, have to undo as exactly as
/// everything else does.
#[test]
fn shape_edits_undo_to_a_byte_identical_document() {
    use assemblash_core::document::{ShapeKind, Stroke};
    use assemblash_core::ops::UpdateLayer;

    let mut project = Project::new();
    let empty = project.document_bytes();

    let created = project.apply(Operation::Create(CreateLayer {
        position: LayerPosition::Root { index: None },
        transform: Transform::new(10.0, 10.0, 60.0, 40.0),
        name: Some("badge".to_owned()),
        kind: NewLayerKind::Shape {
            shape: ShapeKind::Rect {
                corner_radius: 6.0,
                extra: Default::default(),
            },
            fill: Some(Color::new("#3366cc")),
            stroke: Some(Stroke {
                color: Color::new("#112233"),
                width: 2.0,
                dash_array: None,
                line_cap: None,
                line_join: None,
                extra: Default::default(),
            }),
        },
    }));
    let id = created.first().expect("a layer was created").clone();
    let after_create = project.document_bytes();
    assert_ne!(after_create, empty);

    // Clearing a paint is the interesting undo: `Some(None)` has to restore
    // the value it replaced, not merely stop being sent.
    project.apply(Operation::Update(UpdateLayer {
        fill: Some(None),
        corner_radius: Some(12.0),
        ..UpdateLayer::new(id)
    }));
    let after_update = project.document_bytes();
    assert_ne!(after_update, after_create);

    project
        .session
        .undo(&human(), Some(3), &mut project.ids)
        .unwrap();
    assert_eq!(
        project.document_bytes(),
        after_create,
        "undo must put the cleared fill back byte for byte"
    );

    project
        .session
        .undo(&human(), Some(4), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), empty);

    project
        .session
        .redo(&human(), Some(5), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), after_create);
}

#[test]
fn a_batch_replays_and_undoes_as_one_transaction() {
    let mut project = Project::new();
    let before = project.document_bytes();
    let operations = vec![new_text("heading"), new_text("body")];

    let (outcome, transaction) = project
        .session
        .apply_batch(
            "Add two text layers",
            &operations,
            &human(),
            Some(2),
            Some(0),
            &mut project.ids,
        )
        .unwrap();
    assert_eq!(outcome.created.len(), 2);
    assert!(transaction.as_str().starts_with("txn_"));
    assert_eq!(project.session.version(), 1);
    assert!(matches!(
        project.session.history().entries()[0].kind,
        EntryKind::BatchApplied { .. }
    ));

    project
        .session
        .undo(&human(), Some(3), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), before);

    project
        .session
        .redo(&human(), Some(4), &mut project.ids)
        .unwrap();
    assert_eq!(project.session.document().layers.len(), 2);
    assert_eq!(project.session.version(), 1);
}

#[test]
fn a_refused_batch_changes_neither_document_nor_history() {
    let mut project = Project::new();
    let before = project.document_bytes();
    let operations = vec![
        new_text("temporary"),
        Operation::Delete {
            id: LayerId::new("layer_missing"),
        },
    ];

    let error = project
        .session
        .apply_batch(
            "Must roll back",
            &operations,
            &human(),
            Some(2),
            Some(0),
            &mut project.ids,
        )
        .unwrap_err();
    assert!(matches!(
        error,
        SessionError::Operation(OpError::NoSuchLayer { .. })
    ));
    assert_eq!(project.document_bytes(), before);
    assert_eq!(project.session.history().position(), 0);
}

#[test]
fn undo_and_redo_walk_the_whole_history() {
    let mut project = Project::new();
    let empty = project.document_bytes();
    project.apply(new_text("one"));
    let after_one = project.document_bytes();
    project.apply(new_text("two"));
    let after_two = project.document_bytes();

    for _ in 0..2 {
        project
            .session
            .undo(&human(), Some(3), &mut project.ids)
            .unwrap();
    }
    assert_eq!(project.document_bytes(), empty);
    assert!(!project.session.history().can_undo());

    project
        .session
        .redo(&human(), Some(4), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), after_one);

    project
        .session
        .redo(&human(), Some(5), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), after_two);
    assert!(!project.session.history().can_redo());
}

#[test]
fn a_new_operation_after_an_undo_makes_the_redo_tail_unreachable() {
    let mut project = Project::new();
    project.apply(new_text("one"));
    project.apply(new_text("two"));

    project
        .session
        .undo(&human(), Some(3), &mut project.ids)
        .unwrap();
    assert!(project.session.history().can_redo());

    project.apply(new_text("different"));
    assert!(
        !project.session.history().can_redo(),
        "the abandoned branch must not be redoable"
    );

    // But it is still in the journal: the audit trail keeps what happened
    // even when the document no longer reflects it.
    let abandoned = project
        .session
        .history()
        .entries()
        .iter()
        .filter_map(|entry| match &entry.kind {
            EntryKind::Applied { operation, .. } => Some(operation),
            _ => None,
        })
        .filter(|operation| format!("{operation:?}").contains("two"))
        .count();
    assert_eq!(abandoned, 1);
}

fn move_to_branch_with_a_stale_future_snapshot(project: &mut Project) {
    project.apply(set_background_image(background_image(
        "asset_background",
        ImageFit::Contain,
    )));
    project.apply(set_canvas_width(500.0));
    project.apply(set_background_image(background_image(
        "asset_background",
        ImageFit::Cover,
    )));

    project
        .session
        .undo(&human(), Some(2), &mut project.ids)
        .unwrap();
    project
        .session
        .redo(&human(), Some(3), &mut project.ids)
        .unwrap();
    project
        .session
        .undo(&human(), Some(4), &mut project.ids)
        .unwrap();
}

#[test]
fn repeated_branches_discard_stale_future_snapshots_after_reopen() {
    let mut project = Project::with_background_asset();
    move_to_branch_with_a_stale_future_snapshot(&mut project);
    // Reopen so max_applied_position must be recovered from the append-only
    // journal before the old future snapshot is invalidated.
    project = reopen_project(project);

    project.apply(set_background_image(background_image(
        "asset_background",
        ImageFit::Fill,
    )));
    let expected = project.document_bytes();
    project = reopen_project(project);
    project.apply(clear_background_image());
    project
        .session
        .undo(&human(), Some(5), &mut project.ids)
        .unwrap();

    assert_eq!(
        project.document_bytes(),
        expected,
        "undo must rebuild from the new branch, not an abandoned snapshot"
    );

    project
        .session
        .undo(&human(), Some(6), &mut project.ids)
        .unwrap();
    project.apply(set_background_image(background_image(
        "asset_background",
        ImageFit::Cover,
    )));
    let expected_second_branch = project.document_bytes();
    project = reopen_project(project);
    project.apply(clear_background_image());
    project
        .session
        .undo(&human(), Some(7), &mut project.ids)
        .unwrap();
    assert_eq!(
        project.document_bytes(),
        expected_second_branch,
        "a later branch must discard the snapshot written for the first branch"
    );

    assert_eq!(
        project.session.history().entries().len(),
        13,
        "branching must retain the append-only journal"
    );
}

#[test]
fn a_batch_branch_discards_a_stale_future_snapshot_before_append() {
    let mut project = Project::with_background_asset();
    move_to_branch_with_a_stale_future_snapshot(&mut project);

    let operations = [
        set_background_image(background_image("asset_background", ImageFit::Fill)),
        set_canvas_width(640.0),
    ];
    project
        .session
        .apply_batch(
            "change canvas background",
            &operations,
            &human(),
            Some(5),
            None,
            &mut project.ids,
        )
        .unwrap();
    let expected = project.document_bytes();
    project.apply(clear_background_image());
    project
        .session
        .undo(&human(), Some(6), &mut project.ids)
        .unwrap();

    assert_eq!(
        project.document_bytes(),
        expected,
        "undo must rebuild from the new batch branch"
    );
}

#[test]
fn a_refused_branch_append_preserves_future_asset_snapshots_for_redo() {
    let mut project = Project::new();
    project.apply(new_text("first"));
    project.apply(set_canvas_width(500.0));

    let source = project._dir.path().join("source.png");
    std::fs::write(&source, b"asset bytes").unwrap();
    let project_path = project.path().to_path_buf();
    let asset =
        assemblash_core::storage::import_asset(&project_path, &source, &mut project.ids).unwrap();
    project.session.register_asset(asset).unwrap();

    // Model a snapshot write by an older build: the bytes change, but the
    // cache index hash is not updated to associate them with the transaction.
    let snapshot_path = project
        .path()
        .join(assemblash_core::history::HISTORY_DIR)
        .join(assemblash_core::history::SNAPSHOTS_DIR)
        .join("000000000002.json");
    let mut snapshot: serde_json::Value =
        serde_json::from_slice(&std::fs::read(&snapshot_path).unwrap()).unwrap();
    snapshot["futureSnapshotMetadata"] = serde_json::json!({ "revision": 3 });
    let mut snapshot_bytes = serde_json::to_vec_pretty(&snapshot).unwrap();
    snapshot_bytes.push(b'\n');
    std::fs::write(&snapshot_path, snapshot_bytes).unwrap();

    project
        .session
        .undo(&human(), Some(2), &mut project.ids)
        .unwrap();

    let journal_path = project
        .path()
        .join(assemblash_core::history::HISTORY_DIR)
        .join(assemblash_core::history::JOURNAL_FILE);
    let journal = std::fs::read(&journal_path).unwrap();
    std::fs::remove_file(&journal_path).unwrap();
    std::fs::create_dir(&journal_path).unwrap();

    let refused = project.session.apply(
        &new_text("branch"),
        &human(),
        Some(3),
        None,
        &mut project.ids,
    );
    assert!(refused.is_err(), "the directory must refuse journal append");

    std::fs::remove_dir(&journal_path).unwrap();
    std::fs::write(&journal_path, journal).unwrap();
    project
        .session
        .redo(&human(), Some(4), &mut project.ids)
        .unwrap();

    assert_eq!(project.session.document().assets.len(), 1);
    assert_eq!(
        project
            .session
            .document()
            .extra
            .get("futureSnapshotMetadata"),
        Some(&serde_json::json!({ "revision": 3 })),
        "a legacy snapshot replacement must remain available for old redo"
    );
}

#[test]
fn a_missing_snapshot_index_preserves_legacy_assets_and_discards_old_branch_state() {
    let mut project = Project::new();
    project.apply(new_text("first"));
    project.apply(set_canvas_width(500.0));

    let source = project._dir.path().join("source.png");
    std::fs::write(&source, b"asset bytes").unwrap();
    let project_path = project.path().to_path_buf();
    let asset =
        assemblash_core::storage::import_asset(&project_path, &source, &mut project.ids).unwrap();
    project.session.register_asset(asset).unwrap();

    let snapshots = project
        .path()
        .join(assemblash_core::history::HISTORY_DIR)
        .join(assemblash_core::history::SNAPSHOTS_DIR);
    let index_path = snapshots.join("cache-index.json");
    assert!(index_path.is_file());
    std::fs::remove_file(&index_path).unwrap();
    project = reopen_project(project);
    assert!(!index_path.exists());

    project
        .session
        .undo(&human(), Some(2), &mut project.ids)
        .unwrap();
    project
        .session
        .redo(&human(), Some(3), &mut project.ids)
        .unwrap();
    assert_eq!(
        project.session.document().assets.len(),
        1,
        "a snapshot without an index must retain imported asset metadata"
    );

    project
        .session
        .undo(&human(), Some(4), &mut project.ids)
        .unwrap();
    std::fs::remove_file(&index_path).unwrap();
    project.apply(set_canvas_width(600.0));
    assert_eq!(project.session.document().canvas.width, 600.0);
    assert!(project.session.document().assets.is_empty());

    project = reopen_project(project);
    project
        .session
        .undo(&human(), Some(5), &mut project.ids)
        .unwrap();
    project
        .session
        .redo(&human(), Some(6), &mut project.ids)
        .unwrap();
    assert_eq!(project.session.document().canvas.width, 600.0);
    assert!(
        project.session.document().assets.is_empty(),
        "redo must replay the new branch instead of the old asset snapshot"
    );
}

#[test]
fn a_deleted_or_corrupt_index_does_not_revive_abandoned_snapshots() {
    for corrupt in [false, true] {
        let mut project = Project::with_background_asset();
        move_to_branch_with_a_stale_future_snapshot(&mut project);
        project.apply(set_background_image(background_image(
            "asset_background",
            ImageFit::Fill,
        )));
        let expected = project.document_bytes();
        project.apply(clear_background_image());
        let index = project
            .path()
            .join(assemblash_core::history::HISTORY_DIR)
            .join(assemblash_core::history::SNAPSHOTS_DIR)
            .join("cache-index.json");
        if corrupt {
            std::fs::write(&index, b"invalid JSON").unwrap();
        } else {
            std::fs::remove_file(&index).unwrap();
        }
        project = reopen_project(project);
        project
            .session
            .undo(&human(), Some(8), &mut project.ids)
            .unwrap();
        assert_eq!(project.document_bytes(), expected);
    }
}

#[test]
fn snapshot_sidecars_preserve_imported_assets_after_index_loss_on_a_branch() {
    for corrupt in [false, true] {
        let mut project = Project::with_background_asset();
        move_to_branch_with_a_stale_future_snapshot(&mut project);
        project.apply(set_background_image(background_image(
            "asset_background",
            ImageFit::Fill,
        )));
        let source = project._dir.path().join("second.png");
        std::fs::write(&source, b"second imported asset").unwrap();
        let asset = assemblash_core::storage::import_asset(
            project.path(),
            &source,
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        project.session.register_asset(asset).unwrap();
        let expected = project.document_bytes();
        project.apply(clear_background_image());
        let index = project
            .path()
            .join(assemblash_core::history::HISTORY_DIR)
            .join(assemblash_core::history::SNAPSHOTS_DIR)
            .join("cache-index.json");
        if corrupt {
            std::fs::write(&index, b"invalid JSON").unwrap();
        } else {
            std::fs::remove_file(&index).unwrap();
        }
        project = reopen_project(project);
        project
            .session
            .undo(&human(), Some(8), &mut project.ids)
            .unwrap();
        assert_eq!(project.document_bytes(), expected);
        assert_eq!(project.session.document().assets.len(), 2);
        project
            .session
            .redo(&human(), Some(9), &mut project.ids)
            .unwrap();
        assert_eq!(project.session.document().assets.len(), 2);
    }
}

#[test]
fn losing_all_associations_refuses_ambiguous_branch_snapshots_atomically() {
    let mut project = Project::with_background_asset();
    move_to_branch_with_a_stale_future_snapshot(&mut project);
    project.apply(set_background_image(background_image(
        "asset_background",
        ImageFit::Fill,
    )));
    project.apply(clear_background_image());
    let snapshots = project
        .path()
        .join(assemblash_core::history::HISTORY_DIR)
        .join(assemblash_core::history::SNAPSHOTS_DIR);
    std::fs::remove_file(snapshots.join("cache-index.json")).unwrap();
    for entry in std::fs::read_dir(&snapshots).unwrap() {
        let path = entry.unwrap().path();
        if path
            .file_name()
            .unwrap()
            .to_str()
            .unwrap()
            .ends_with(".association.json")
        {
            std::fs::remove_file(path).unwrap();
        }
    }
    let before = project.document_bytes();
    let entries = project.session.history().entries().len();
    let refused = project
        .session
        .undo(&human(), Some(8), &mut project.ids)
        .unwrap_err();
    assert!(matches!(
        refused,
        SessionError::History(assemblash_core::history::HistoryError::UnassociatedSnapshot { .. })
    ));
    assert_eq!(project.document_bytes(), before);
    assert_eq!(project.session.history().entries().len(), entries);
}

#[test]
fn a_later_verified_snapshot_covers_an_ambiguous_older_snapshot() {
    let mut project = Project::with_background_asset();
    move_to_branch_with_a_stale_future_snapshot(&mut project);
    project.apply(set_background_image(background_image(
        "asset_background",
        ImageFit::Fill,
    )));
    project.apply(clear_background_image());
    project
        .session
        .undo(&human(), Some(8), &mut project.ids)
        .unwrap();
    project
        .session
        .redo(&human(), Some(9), &mut project.ids)
        .unwrap();
    let expected = project.document_bytes();
    let snapshots = project
        .path()
        .join(assemblash_core::history::HISTORY_DIR)
        .join(assemblash_core::history::SNAPSHOTS_DIR);
    let index_path = snapshots.join("cache-index.json");
    let mut index: serde_json::Value =
        serde_json::from_slice(&std::fs::read(&index_path).unwrap()).unwrap();
    index.as_object_mut().unwrap().remove("3");
    std::fs::write(&index_path, serde_json::to_vec(&index).unwrap()).unwrap();
    std::fs::remove_file(snapshots.join("000000000003.association.json")).unwrap();
    project.apply(set_canvas_width(650.0));
    project
        .session
        .undo(&human(), Some(10), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), expected);
}

#[test]
fn a_stale_sidecar_does_not_replace_a_matching_central_association() {
    let mut project = Project::with_background_asset();
    move_to_branch_with_a_stale_future_snapshot(&mut project);
    let snapshots = project
        .path()
        .join(assemblash_core::history::HISTORY_DIR)
        .join(assemblash_core::history::SNAPSHOTS_DIR);
    let sidecar = snapshots.join("000000000003.association.json");
    let stale = std::fs::read(&sidecar).unwrap();
    project.apply(set_background_image(background_image(
        "asset_background",
        ImageFit::Fill,
    )));
    let source = project._dir.path().join("second.png");
    std::fs::write(&source, b"second imported asset").unwrap();
    let asset = assemblash_core::storage::import_asset(
        project.path(),
        &source,
        &mut SequentialIdSource::new(),
    )
    .unwrap();
    project.session.register_asset(asset).unwrap();
    let expected = project.document_bytes();
    std::fs::write(sidecar, stale).unwrap();
    project.apply(clear_background_image());
    project
        .session
        .undo(&human(), Some(8), &mut project.ids)
        .unwrap();
    assert_eq!(project.document_bytes(), expected);
    assert_eq!(project.session.document().assets.len(), 2);
}

#[test]
fn a_second_branch_cannot_associate_ambiguous_legacy_snapshots() {
    let mut project = Project::with_background_asset();
    move_to_branch_with_a_stale_future_snapshot(&mut project);
    project.apply(set_background_image(background_image(
        "asset_background",
        ImageFit::Fill,
    )));
    project
        .session
        .undo(&human(), Some(8), &mut project.ids)
        .unwrap();
    let snapshots = project
        .path()
        .join(assemblash_core::history::HISTORY_DIR)
        .join(assemblash_core::history::SNAPSHOTS_DIR);
    std::fs::remove_file(snapshots.join("cache-index.json")).unwrap();
    for entry in std::fs::read_dir(&snapshots).unwrap() {
        let path = entry.unwrap().path();
        if path
            .file_name()
            .unwrap()
            .to_str()
            .unwrap()
            .ends_with(".association.json")
        {
            std::fs::remove_file(path).unwrap();
        }
    }
    let before = project.document_bytes();
    let entries = project.session.history().entries().len();
    let refused = project
        .session
        .apply(
            &set_canvas_width(650.0),
            &human(),
            Some(9),
            None,
            &mut project.ids,
        )
        .unwrap_err();
    assert!(matches!(
        refused,
        SessionError::History(assemblash_core::history::HistoryError::UnassociatedSnapshot { .. })
    ));
    assert_eq!(project.document_bytes(), before);
    assert_eq!(project.session.history().entries().len(), entries);
}

#[test]
fn undo_survives_closing_and_reopening_the_project() {
    let dir = tempfile::tempdir().unwrap();
    let mut ids = SequentialIdSource::new();

    let before = {
        let document = Document::new(&mut ids, 400.0, 400.0);
        let mut session = Session::create(dir.path(), document, Some(1)).unwrap();
        let before = std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap();
        session
            .apply(&new_text("persisted"), &human(), Some(2), None, &mut ids)
            .unwrap();
        before
    };

    // Reopened in a new session: undo has to work from what is on disk, which
    // is the point of a journal rather than an in-memory stack.
    let mut session = Session::open(dir.path(), Some(3)).unwrap();
    assert!(session.history().can_undo());
    session.undo(&human(), Some(4), &mut ids).unwrap();
    assert_eq!(
        std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap(),
        before
    );
}

#[test]
fn the_journal_records_who_did_what() {
    let mut project = Project::new();
    let created = project
        .session
        .apply(
            &new_text("audited"),
            &agent(),
            Some(42),
            None,
            &mut project.ids,
        )
        .unwrap();

    let entry = project.session.history().entries().last().unwrap();
    assert_eq!(entry.actor.kind, ActorKind::Agent);
    assert_eq!(entry.actor.detail.as_deref(), Some("test-agent"));
    assert_eq!(entry.recorded_at, Some(42));
    assert_eq!(entry.transaction, created.1);
    match &entry.kind {
        EntryKind::Applied { outcome, .. } => {
            assert_eq!(outcome.created.len(), 1);
        }
        other => panic!("expected an applied entry, got {other:?}"),
    }

    // And it is on disk as one greppable line per operation.
    let journal = std::fs::read_to_string(
        project
            .path()
            .join(assemblash_core::history::HISTORY_DIR)
            .join(assemblash_core::history::JOURNAL_FILE),
    )
    .unwrap();
    assert_eq!(journal.lines().count(), 1);
    assert!(journal.contains("\"kind\":\"applied\""), "{journal}");
    assert!(journal.contains("test-agent"), "{journal}");
}

/// **Exit test 2.** MVP criterion 11: a protected layer cannot be modified
/// through normal tools.
#[test]
fn protected_layers_reject_every_mutation() {
    let mut project = Project::new();
    let id = project.apply(new_text("precious"))[0].clone();

    // Protection is set directly here: it is a property of the document, and
    // v0.3 does not yet expose an operation for it.
    let (path, mut session, mut ids) = reopen_with(project, |document| {
        document.layers[0].protected = true;
    });

    let mutations = [
        Operation::Delete { id: id.clone() },
        Operation::Move {
            id: id.clone(),
            dx: 1.0,
            dy: 1.0,
        },
        Operation::Resize {
            id: id.clone(),
            width: 5.0,
            height: 5.0,
        },
        Operation::Rotate {
            id: id.clone(),
            degrees: 10.0,
        },
        Operation::Rename {
            id: id.clone(),
            name: Some("renamed".to_owned()),
        },
        Operation::SetVisible {
            id: id.clone(),
            visible: false,
        },
        Operation::SetLocked {
            id: id.clone(),
            locked: true,
        },
        Operation::Group {
            ids: vec![id.clone()],
            name: None,
        },
        Operation::Reorder {
            id: id.clone(),
            to: LayerPosition::Root { index: Some(0) },
        },
    ];

    for operation in mutations {
        let before = std::fs::read(path.join(DOCUMENT_FILE)).unwrap();
        let error = session
            .apply(&operation, &agent(), Some(10), None, &mut ids)
            .unwrap_err();
        assert!(
            matches!(
                error,
                SessionError::Operation(OpError::LayerProtected { .. })
            ),
            "{operation:?} was not refused: {error:?}"
        );
        assert_eq!(
            std::fs::read(path.join(DOCUMENT_FILE)).unwrap(),
            before,
            "{operation:?} changed the document despite being refused"
        );
    }
}

#[test]
fn a_protected_child_stops_its_group_being_deleted() {
    let mut project = Project::new();
    let child = project.apply(new_text("precious"))[0].clone();
    let group = project.apply(Operation::Group {
        ids: vec![child.clone()],
        name: None,
    })[0]
        .clone();

    let (_path, mut session, mut ids) = reopen_with(project, |document| {
        if let assemblash_core::LayerKind::Group(inner) = &mut document.layers[0].kind {
            inner.children[0].protected = true;
        }
    });

    let error = session
        .apply(
            &Operation::Delete { id: group },
            &agent(),
            Some(10),
            None,
            &mut ids,
        )
        .unwrap_err();
    assert!(
        matches!(
            error,
            SessionError::Operation(OpError::LayerProtected { .. })
        ),
        "{error:?}"
    );
}

#[test]
fn a_protected_child_stops_its_group_being_ungrouped() {
    // Ungrouping rebases every child's transform into the parent's coordinate
    // space, so it changes each child. Checking only the group let a protected
    // layer be modified by dissolving the container around it.
    let mut project = Project::new();
    let child = project.apply(new_text("precious"))[0].clone();
    let group = project.apply(Operation::Group {
        ids: vec![child.clone()],
        name: None,
    })[0]
        .clone();

    let (_path, mut session, mut ids) = reopen_with(project, |document| {
        if let assemblash_core::LayerKind::Group(inner) = &mut document.layers[0].kind {
            inner.children[0].protected = true;
        }
    });

    let error = session
        .apply(
            &Operation::Ungroup { id: group },
            &agent(),
            Some(10),
            None,
            &mut ids,
        )
        .unwrap_err();
    assert!(
        matches!(
            error,
            SessionError::Operation(OpError::LayerProtected { .. })
        ),
        "{error:?}"
    );
}

#[test]
fn a_project_made_by_hand_can_still_be_undone() {
    // A directory someone assembled themselves — document.json and nothing
    // else — has no snapshot to rebuild from, so its very first undo used to
    // fail. Hand-editing is supported (FR-9), so hand-making one is too.
    let directory = tempfile::tempdir().unwrap();
    let document = Document::new(&mut SequentialIdSource::new(), 100.0, 100.0);
    assemblash_core::storage::save(&document, directory.path()).unwrap();
    let before = std::fs::read(directory.path().join("document.json")).unwrap();

    let mut ids = SequentialIdSource::new();
    let mut session = Session::open(directory.path(), Some(1)).unwrap();
    session
        .apply(&new_text("added"), &agent(), Some(2), None, &mut ids)
        .unwrap();
    assert_ne!(
        std::fs::read(directory.path().join("document.json")).unwrap(),
        before
    );

    session.undo(&agent(), Some(3), &mut ids).unwrap();
    assert_eq!(
        std::fs::read(directory.path().join("document.json")).unwrap(),
        before,
        "undo must restore a hand-made project byte for byte"
    );
}

#[test]
fn a_hand_edit_survives_a_later_undo() {
    // Up to 0.8.0 this destroyed work: history rebuilds from a snapshot, and a
    // hand edit is a state no snapshot had ever seen, so the first undo after
    // one restored the pre-edit document instead. Hand editing is supported
    // (FR-9), so undo has to return to what the user last saw.
    let mut project = Project::new();
    let id = project.apply(new_text("before"))[0].clone();

    // The user edits document.json themselves. This is not a corner case:
    // hand editing is how `protected` and `readOnly` get set at all, because
    // deliberately no operation sets them.
    let (path, mut session, mut ids) = reopen_with(project, |document| {
        document.name = Some("edited by hand".to_owned());
        document.layers[0].opacity = 0.5;
    });
    let hand_edited = std::fs::read(path.join("document.json")).unwrap();

    // An agent then does something, and undoes it.
    session
        .apply(
            &Operation::Rename {
                id,
                name: Some("agent was here".to_owned()),
            },
            &agent(),
            Some(20),
            None,
            &mut ids,
        )
        .unwrap();
    assert_ne!(
        std::fs::read(path.join("document.json")).unwrap(),
        hand_edited
    );

    session.undo(&agent(), Some(21), &mut ids).unwrap();
    assert_eq!(
        std::fs::read(path.join("document.json")).unwrap(),
        hand_edited,
        "undo must return to the hand-edited state, not to before it"
    );
    assert_eq!(session.document().name.as_deref(), Some("edited by hand"));
    assert_eq!(session.document().layers[0].opacity, 0.5);
}

#[test]
fn opening_read_only_never_writes() {
    // The divergence snapshot is a write, and a reader must not perform one:
    // `open_read_only` does not hold the lock, so writing would race whoever
    // does.
    let mut project = Project::new();
    project.apply(new_text("something"));
    let (path, session, _ids) = reopen_with(project, |document| {
        document.name = Some("edited by hand".to_owned());
    });
    drop(session);

    let snapshots = path.join("history/snapshots");
    let index_path = snapshots.join("cache-index.json");
    let index_before = std::fs::read(&index_path).unwrap();
    let before: Vec<_> = std::fs::read_dir(&snapshots)
        .map(|entries| {
            entries
                .filter_map(Result::ok)
                .map(|e| e.file_name())
                .collect()
        })
        .unwrap_or_default();

    let reader = Session::open_read_only(&path).unwrap();
    assert_eq!(reader.document().name.as_deref(), Some("edited by hand"));
    drop(reader);

    let after: Vec<_> = std::fs::read_dir(&snapshots)
        .map(|entries| {
            entries
                .filter_map(Result::ok)
                .map(|e| e.file_name())
                .collect()
        })
        .unwrap_or_default();
    assert_eq!(before, after, "a read-only open must not write a snapshot");
    assert_eq!(
        std::fs::read(index_path).unwrap(),
        index_before,
        "a read-only open must not write snapshot associations"
    );
}

#[test]
fn undo_works_after_an_image_import() {
    // Importing an asset changes the document but is not an operation, so
    // history never saw it — and undo, which replays operations onto the
    // nearest snapshot, then replayed the image layer onto a snapshot with no
    // such asset and failed with a dangling reference. Undo was broken for
    // every project containing an imported image whose snapshot predated the
    // import. Found by the §17 smoke test.
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    let mut ids = SequentialIdSource::new();
    let document = Document::new(&mut ids, 200.0, 200.0);
    let mut session = Session::create(&project, document, Some(1)).unwrap();

    // One operation first, so the image layer does not land on the base
    // snapshot — which is what hid this.
    session
        .apply(&new_text("first"), &agent(), Some(2), None, &mut ids)
        .unwrap();
    let source = dir.path().join("swatch.png");
    std::fs::write(&source, b"pretend png").unwrap();
    let asset = assemblash_core::storage::import_asset(&project, &source, &mut ids).unwrap();
    let asset_id = asset.id.clone();
    session.register_asset(asset).unwrap();
    // After the import, not before: importing is deliberately not undoable
    // (undoing a file copy would mean deciding whether to delete the user's
    // file), so the asset entry is what undo should land back on.
    let before = std::fs::read(project.join("document.json")).unwrap();

    session
        .apply(
            &Operation::Create(assemblash_core::ops::CreateLayer {
                position: assemblash_core::ops::LayerPosition::Root { index: None },
                transform: Transform::new(0.0, 0.0, 50.0, 50.0),
                name: None,
                kind: assemblash_core::ops::NewLayerKind::Image {
                    asset: asset_id,
                    fit: assemblash_core::document::ImageFit::Contain,
                },
            }),
            &agent(),
            Some(3),
            None,
            &mut ids,
        )
        .unwrap();

    session.undo(&agent(), Some(4), &mut ids).unwrap();
    assert_eq!(
        std::fs::read(project.join("document.json")).unwrap(),
        before,
        "undo after an image import must restore the document exactly"
    );
    // The layer is gone and the asset entry stays: undo reverses operations,
    // and importing is not one.
    assert_eq!(session.document().layers.len(), 1);
    assert_eq!(session.document().assets.len(), 1);
}

#[test]
fn read_only_layers_reject_mutations_too() {
    let mut project = Project::new();
    let id = project.apply(new_text("frozen"))[0].clone();
    let (_path, mut session, mut ids) = reopen_with(project, |document| {
        document.layers[0].read_only = true;
    });

    let error = session
        .apply(
            &Operation::Move {
                id,
                dx: 1.0,
                dy: 0.0,
            },
            &human(),
            Some(10),
            None,
            &mut ids,
        )
        .unwrap_err();
    assert!(
        matches!(
            error,
            SessionError::Operation(OpError::LayerReadOnly { .. })
        ),
        "{error:?}"
    );
}

#[test]
fn a_stale_expected_version_is_refused() {
    let mut project = Project::new();
    project.apply(new_text("first"));
    assert_eq!(project.session.version(), 1);

    let error = project
        .session
        .apply(
            &new_text("second"),
            &agent(),
            Some(5),
            // The caller thinks it is still working against the empty
            // document it read a moment ago.
            Some(0),
            &mut project.ids,
        )
        .unwrap_err();

    assert!(
        matches!(
            error,
            SessionError::VersionConflict {
                expected: 0,
                actual: 1
            }
        ),
        "{error:?}"
    );

    // The right version is accepted.
    project
        .session
        .apply(
            &new_text("second"),
            &agent(),
            Some(6),
            Some(1),
            &mut project.ids,
        )
        .unwrap();
}

#[test]
fn a_second_process_cannot_open_a_locked_project() {
    let project = Project::new();
    let error = Session::open(project.path(), Some(2)).unwrap_err();
    assert!(matches!(error, SessionError::Locked { .. }), "{error:?}");

    // Read-only access is still possible, and says so by not taking the lock.
    let reader = Session::open_read_only(project.path()).unwrap();
    assert_eq!(reader.document(), project.session.document());
}

#[test]
fn the_lock_is_released_when_the_session_ends() {
    let dir = tempfile::tempdir().unwrap();
    let mut ids = SequentialIdSource::new();
    {
        let document = Document::new(&mut ids, 100.0, 100.0);
        let _session = Session::create(dir.path(), document, Some(1)).unwrap();
        assert!(dir
            .path()
            .join(assemblash_core::session::LOCK_FILE)
            .exists());
    }
    assert!(!dir
        .path()
        .join(assemblash_core::session::LOCK_FILE)
        .exists());
    // And so the project opens again.
    Session::open(dir.path(), Some(2)).unwrap();
}

#[test]
fn force_unlock_clears_a_lock_left_behind() {
    let dir = tempfile::tempdir().unwrap();
    let mut ids = SequentialIdSource::new();
    let document = Document::new(&mut ids, 100.0, 100.0);
    Session::create(dir.path(), document, Some(1)).unwrap();
    // Simulate a process that died without releasing.
    std::fs::write(
        dir.path().join(assemblash_core::session::LOCK_FILE),
        "{\"pid\":999999}",
    )
    .unwrap();

    assert!(matches!(
        Session::open(dir.path(), Some(2)),
        Err(SessionError::Locked { .. })
    ));
    assert!(assemblash_core::session::force_unlock(dir.path()).unwrap());
    Session::open(dir.path(), Some(3)).unwrap();
}

#[test]
fn conditional_unlock_never_removes_a_changed_claim() {
    let dir = tempfile::tempdir().unwrap();
    let lock = dir.path().join(assemblash_core::session::LOCK_FILE);
    std::fs::write(&lock, "{\"pid\":123}").unwrap();

    let error = assemblash_core::session::force_unlock_if_pid(dir.path(), 122).unwrap_err();
    assert!(matches!(error, SessionError::Locked { pid: 123, .. }));
    assert!(lock.exists());

    assert!(assemblash_core::session::force_unlock_if_pid(dir.path(), 123).unwrap());
    assert!(!lock.exists());
    assert!(!assemblash_core::session::force_unlock_if_pid(dir.path(), 123).unwrap());
}

/// The v0.3 guarantee has to hold for the operations added in v0.4 too.
#[test]
fn layout_operations_undo_to_a_byte_identical_document() {
    use assemblash_core::ops::{AlignEdge, Axis};

    let mut project = Project::new();
    let a = project.apply(new_text("one"))[0].clone();
    let b = project.apply(new_text("two"))[0].clone();
    project
        .session
        .apply(
            &Operation::Move {
                id: b.clone(),
                dx: 137.0,
                dy: 61.0,
            },
            &human(),
            Some(3),
            None,
            &mut project.ids,
        )
        .unwrap();

    for operation in [
        Operation::Align {
            ids: vec![a.clone(), b.clone()],
            edge: AlignEdge::Left,
        },
        Operation::CenterOnCanvas {
            ids: vec![a.clone(), b.clone()],
            axis: Axis::Both,
        },
        Operation::Distribute {
            ids: vec![a.clone(), b.clone()],
            axis: Axis::Horizontal,
        },
    ] {
        let before = project.document_bytes();
        project
            .session
            .apply(&operation, &human(), Some(4), None, &mut project.ids)
            .unwrap();
        project
            .session
            .undo(&human(), Some(5), &mut project.ids)
            .unwrap();
        assert_eq!(
            project.document_bytes(),
            before,
            "{operation:?} did not undo cleanly"
        );
    }
}

proptest! {
    /// Undo is exact however long the history is, and whatever mix of edits
    /// went into it.
    #[test]
    fn undoing_every_operation_returns_to_the_start(steps in 1usize..8) {
        let mut project = Project::new();
        let start = project.document_bytes();

        let mut checkpoints = vec![start.clone()];
        for step in 0..steps {
            project.apply(new_text(&format!("layer {step}")));
            checkpoints.push(project.document_bytes());
        }

        for expected in checkpoints.iter().rev().skip(1) {
            project
                .session
                .undo(&human(), Some(99), &mut project.ids)
                .unwrap();
            prop_assert_eq!(&project.document_bytes(), expected);
        }
        prop_assert_eq!(project.document_bytes(), start);
    }
}
