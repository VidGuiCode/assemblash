#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};

use super::test_hooks::stop_at;
use super::*;
use crate::document::{ImageFit, ShapeKind, Transform};
use crate::history::ActorKind;
use crate::ids::{AssetId, SequentialIdSource, UlidIdSource};
use crate::ops::{CreateLayer, LayerPosition, NewLayerKind};
use crate::{Color, LayerKind};

const A4_W: f64 = 2480.0;
const A4_H: f64 = 3508.0;

fn human() -> Actor {
    Actor::named(ActorKind::Human, "test")
}

fn agent() -> Actor {
    Actor::named(ActorKind::Agent, "test-agent")
}

fn photo(name: &str) -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../../assets")
        .join(name)
}

fn rect(x: f64) -> Operation {
    Operation::Create(CreateLayer {
        position: LayerPosition::Root { index: None },
        transform: Transform::new(x, 10.0, 60.0, 40.0),
        name: None,
        kind: NewLayerKind::Shape {
            shape: ShapeKind::Rect {
                corner_radius: 0.0,
                extra: Default::default(),
            },
            fill: Some(Color::new("#3366cc")),
            stroke: None,
        },
    })
}

fn image(asset: AssetId) -> Operation {
    Operation::Create(CreateLayer {
        position: LayerPosition::Root { index: None },
        transform: Transform::new(0.0, 0.0, A4_W, A4_H),
        name: None,
        kind: NewLayerKind::Image {
            asset,
            fit: ImageFit::Cover,
        },
    })
}

/// A single-page project, made the way every build before 1.17.1 makes one.
fn single_page(dir: &Path) -> DocumentId {
    let document = Document::new(&mut UlidIdSource, A4_W, A4_H);
    let id = document.id.clone();
    drop(Session::create(dir, document, Some(1)).unwrap());
    id
}

fn image_assets(pages: &ProjectPages, page: &DocumentId) -> Vec<String> {
    let document = pages.page_document(page).unwrap();
    let mut names = Vec::new();
    document.walk_layers(&mut |layer| {
        if let LayerKind::Image(image) = &layer.kind {
            let asset = document
                .assets
                .iter()
                .find(|a| a.id == image.asset)
                .unwrap();
            names.push(asset.hash.clone());
        }
    });
    names
}

fn layer_count(pages: &ProjectPages, page: &DocumentId) -> usize {
    pages.page_document(page).unwrap().layers.len()
}

#[test]
fn opening_a_single_page_project_writes_nothing() {
    let dir = tempfile::tempdir().unwrap();
    single_page(dir.path());
    let before = std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap();
    let pages = ProjectPages::open(dir.path(), Some(2)).unwrap();
    assert_eq!(pages.pages().len(), 1);
    assert_eq!(pages.report(), &OpenReport::default());
    drop(pages);
    assert_eq!(
        std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap(),
        before
    );
    assert!(!dir.path().join(PAGE_INDEX_FILE).exists());
    assert!(!dir.path().join(PAGES_DIR).exists());
}

#[test]
fn two_photo_acceptance_example() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), Some(2)).unwrap();

    // A photo on Page 1.
    let first = pages.import_asset(&root, &photo("hero.png"), ids).unwrap();
    pages
        .apply(&root, &image(first.id.clone()), &human(), None, None, ids)
        .unwrap();
    let page1_before = std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap();

    // Add page once: Page 2, blank, below. A different photo on it.
    let second_page = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    let second = pages
        .import_asset(&second_page, &photo("pipeline.png"), ids)
        .unwrap();
    pages
        .apply(
            &second_page,
            &image(second.id.clone()),
            &human(),
            None,
            None,
            ids,
        )
        .unwrap();
    assert_eq!(image_assets(&pages, &root), vec![first.hash.clone()]);
    assert_eq!(
        image_assets(&pages, &second_page),
        vec![second.hash.clone()]
    );

    // Page 1 only gained the marker.
    let mut page1_now: serde_json::Value =
        serde_json::from_slice(&std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap()).unwrap();
    page1_now.as_object_mut().unwrap().remove(PAGE_MARKER_KEY);
    let page1_was: serde_json::Value = serde_json::from_slice(&page1_before).unwrap();
    assert_eq!(page1_now, page1_was);

    // Insert a page between them: the second photo moves to Page 3.
    let between = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    assert_eq!(
        pages.pages(),
        vec![root.clone(), between.clone(), second_page.clone()]
    );

    // Undo the insertion and reopen.
    pages.undo(&human(), None, ids).unwrap();
    drop(pages);
    let pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    assert_eq!(pages.pages(), vec![root.clone(), second_page.clone()]);
    assert_eq!(image_assets(&pages, &root), vec![first.hash]);
    assert_eq!(image_assets(&pages, &second_page), vec![second.hash]);
    assert_eq!(pages.report().missing, Vec::<DocumentId>::new());
    // The undone page's folder is kept, and is not an orphan: the journal
    // names it, so redo can bring it back.
    assert!(page_dir(dir.path(), &between).is_dir());
    assert!(pages.report().orphans.is_empty());
}

#[test]
fn one_undo_history_across_pages_in_order() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut SequentialIdSource::new();
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    pages
        .apply(&root, &rect(1.0), &human(), None, None, ids)
        .unwrap();
    let p2 = pages
        .insert_blank(1, 100.0, 100.0, &human(), None, ids)
        .unwrap();
    pages
        .apply(&p2, &rect(2.0), &human(), None, None, ids)
        .unwrap();
    pages
        .apply(&root, &rect(3.0), &human(), None, None, ids)
        .unwrap();

    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(
        (layer_count(&pages, &root), layer_count(&pages, &p2)),
        (1, 1)
    );
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(
        (layer_count(&pages, &root), layer_count(&pages, &p2)),
        (1, 0)
    );
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(pages.pages(), vec![root.clone()]);
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &root), 0);
    assert!(matches!(
        pages.undo(&human(), None, ids),
        Err(PagesError::NothingToUndo)
    ));

    for _ in 0..4 {
        pages.redo(&human(), None, ids).unwrap();
    }
    assert_eq!(pages.pages(), vec![root.clone(), p2.clone()]);
    assert_eq!(
        (layer_count(&pages, &root), layer_count(&pages, &p2)),
        (2, 1)
    );
    assert!(matches!(
        pages.redo(&human(), None, ids),
        Err(PagesError::NothingToRedo)
    ));
}

#[test]
fn an_edit_during_a_reorder_reaches_the_intended_page() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    let p3 = pages
        .insert_blank(2, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    // The agent read the project while p3 was third, then a person moved it.
    pages.move_page(&p3, 0, &human(), None, ids).unwrap();
    pages
        .apply(&p3, &rect(5.0), &agent(), None, None, ids)
        .unwrap();
    assert_eq!(pages.pages(), vec![p3.clone(), root.clone(), p2.clone()]);
    assert_eq!(layer_count(&pages, &p3), 1);
    assert_eq!(layer_count(&pages, &root), 0);
    assert_eq!(layer_count(&pages, &p2), 0);
}

#[test]
fn add_images_as_pages_is_one_undo_step() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let documents: Vec<Document> = (0..3).map(|_| Document::new(ids, A4_W, A4_H)).collect();
    let wanted: Vec<DocumentId> = documents.iter().map(|d| d.id.clone()).collect();
    let added = pages
        .insert_documents(1, documents, &human(), None, ids)
        .unwrap();
    assert_eq!(added, wanted);
    assert_eq!(pages.pages().len(), 4);
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(pages.pages(), vec![root]);
}

#[test]
fn removing_the_root_page_keeps_its_file_and_undo_restores_it() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    pages.remove_page(&root, &human(), None, ids).unwrap();
    assert_eq!(pages.pages(), vec![p2.clone()]);
    assert!(dir.path().join(DOCUMENT_FILE).is_file());
    assert!(matches!(
        pages.remove_page(&p2, &human(), None, ids),
        Err(PagesError::LastPage)
    ));
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(pages.pages(), vec![root, p2]);
}

#[test]
fn duplicate_page_shares_assets_and_gets_fresh_ids() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let asset = pages.import_asset(&root, &photo("hero.png"), ids).unwrap();
    pages
        .apply(&root, &image(asset.id), &human(), None, None, ids)
        .unwrap();
    let copy = pages.duplicate_page(&root, &human(), None, ids).unwrap();
    assert_eq!(pages.pages(), vec![root.clone(), copy.clone()]);
    let source = pages.page_document(&root).unwrap();
    let duplicate = pages.page_document(&copy).unwrap();
    assert_ne!(source.layers[0].id, duplicate.layers[0].id);
    assert_eq!(source.assets[0].path, duplicate.assets[0].path);
    assert!(!duplicate.extra.contains_key(PAGE_MARKER_KEY));
    // Editing the copy leaves the source unchanged.
    pages
        .apply(&copy, &rect(9.0), &human(), None, None, ids)
        .unwrap();
    assert_eq!(pages.page_document(&root).unwrap(), source);
}

// --- interrupted writes -------------------------------------------------

fn interrupted_insert(at: &'static str) -> (tempfile::TempDir, DocumentId) {
    let dir = tempfile::tempdir().unwrap();
    single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let second = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    stop_at(Some(at));
    let result = pages.insert_blank(2, A4_W, A4_H, &human(), None, ids);
    stop_at(None);
    assert!(matches!(result, Err(PagesError::Interrupted(name)) if name == at));
    // The lock goes with the process, as after a crash.
    drop(pages);
    let new_page = std::fs::read_dir(dir.path().join(PAGES_DIR))
        .unwrap()
        .filter_map(Result::ok)
        .filter(|e| e.path().is_dir())
        .map(|e| DocumentId::new(e.file_name().to_string_lossy().into_owned()))
        // Two ids of one millisecond have no order.
        .find(|page| *page != second)
        .unwrap();
    (dir, new_page)
}

#[test]
fn interrupted_before_the_journal_leaves_an_orphan_and_loses_no_page() {
    let (dir, new_page) = interrupted_insert("page-files-written");
    let pages = ProjectPages::open(dir.path(), None).unwrap();
    assert_eq!(pages.pages().len(), 2);
    assert_eq!(
        pages.report().orphans,
        vec![page_dir(dir.path(), &new_page)]
    );
    assert!(pages.report().missing.is_empty());
    assert!(page_dir(dir.path(), &new_page).is_dir(), "orphans are kept");
}

#[test]
fn interrupted_after_the_journal_repairs_the_index_and_marker() {
    for at in [
        "page-journal-appended",
        "page-index-tmp-written",
        "page-index-written",
    ] {
        let (dir, new_page) = interrupted_insert(at);
        let pages = ProjectPages::open(dir.path(), None).unwrap();
        assert_eq!(pages.pages().len(), 3, "{at}");
        assert_eq!(pages.pages()[2], new_page, "{at}");
        assert_eq!(
            pages.report().index_repaired,
            at != "page-index-written",
            "{at}"
        );
        let marker = marker_of(pages.page_document(pages.root_id()).as_ref().unwrap()).unwrap();
        assert_eq!(marker.pages, pages.pages(), "{at}");
        assert_eq!(
            read_index(dir.path()).unwrap().unwrap().pages,
            pages.pages()
        );
    }
}

#[test]
fn a_torn_journal_line_is_dropped_and_the_journal_stays_appendable() {
    let dir = tempfile::tempdir().unwrap();
    single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    drop(pages);
    let journal = dir.path().join(PAGES_DIR).join(PAGE_JOURNAL_FILE);
    let mut text = std::fs::read_to_string(&journal).unwrap();
    text.push_str("{\"transaction\":\"txn_half");
    std::fs::write(&journal, text).unwrap();

    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    assert!(pages.report().torn_journal_line);
    assert_eq!(pages.pages().len(), 2);
    pages
        .insert_blank(2, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    drop(pages);
    let pages = ProjectPages::open(dir.path(), None).unwrap();
    assert_eq!(pages.pages().len(), 3);
    assert!(!pages.report().torn_journal_line);
}

#[test]
fn an_edit_interrupted_before_the_project_journal_is_adopted() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    pages
        .apply(&p2, &rect(1.0), &human(), None, None, ids)
        .unwrap();
    stop_at(Some("page-edit-applied"));
    let result = pages.apply(&p2, &rect(2.0), &human(), None, None, ids);
    stop_at(None);
    assert!(result.is_err());
    drop(pages);

    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    assert_eq!(layer_count(&pages, &p2), 2, "the edit is saved");
    assert_eq!(pages.report().adopted, vec![p2.clone()]);
    // Undo reaches the adopted edit, then the one before it, then the page.
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &p2), 1);
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &p2), 0);
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(pages.pages(), vec![root.clone()]);
    // Redo brings all three back, and a reopen adopts nothing more.
    for _ in 0..3 {
        pages.redo(&human(), None, ids).unwrap();
    }
    assert_eq!(layer_count(&pages, &p2), 2);
    drop(pages);
    let pages = ProjectPages::open(dir.path(), None).unwrap();
    assert!(pages.report().adopted.is_empty());
    assert_eq!(layer_count(&pages, &root), 0);
}

// --- older builds -------------------------------------------------------

#[test]
fn one_root_page_edit_by_an_older_build_is_adopted() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    pages
        .apply(&root, &rect(1.0), &human(), None, None, ids)
        .unwrap();
    drop(pages);

    // What 1.17.0 does: open document.json as a project and edit it.
    {
        let mut old = Session::open(dir.path(), None).unwrap();
        old.apply(&rect(2.0), &agent(), None, None, ids).unwrap();
    }

    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    assert_eq!(pages.report().adopted, vec![root.clone()]);
    assert_eq!(pages.pages(), vec![root.clone(), p2.clone()]);
    assert_eq!(layer_count(&pages, &root), 2);
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &root), 1);
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &root), 0);
    // The marker survived the older build's edit and both undos.
    let marker = marker_of(&pages.page_document(&root).unwrap()).unwrap();
    assert_eq!(marker.pages, vec![root, p2]);
}

#[test]
fn several_root_page_edits_by_an_older_build_stop_undo_at_that_page() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    pages
        .apply(&root, &rect(1.0), &human(), None, None, ids)
        .unwrap();
    pages
        .apply(&p2, &rect(1.0), &human(), None, None, ids)
        .unwrap();
    drop(pages);

    {
        let mut old = Session::open(dir.path(), None).unwrap();
        old.apply(&rect(2.0), &human(), None, None, ids).unwrap();
        old.undo(&human(), None, ids).unwrap();
        old.apply(&rect(3.0), &human(), None, None, ids).unwrap();
    }

    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    assert!(pages.report().adopted.is_empty());
    assert_eq!(
        layer_count(&pages, &root),
        2,
        "the older build's edit stays"
    );
    // The page 2 edit is newest and still undoes.
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &p2), 0);
    // The root page edit before the outside changes does not.
    assert!(matches!(
        pages.undo(&human(), None, ids),
        Err(PagesError::PageHistoryChanged { page }) if page == root
    ));
    assert_eq!(layer_count(&pages, &root), 2);
}

#[test]
fn a_copy_made_by_an_older_build_reports_its_missing_pages() {
    let dir = tempfile::tempdir().unwrap();
    let source = dir.path().join("source");
    let root = single_page(&source);
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(&source, None).unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    let p3 = pages
        .insert_blank(2, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    drop(pages);

    // What `copy::duplicate` did up to 1.17.0: the root page only.
    let copy = dir.path().join("copy");
    let copied = {
        let document = crate::storage::load(&source).unwrap();
        let copied = crate::copy::duplicate_document(&document, ids).unwrap();
        std::fs::create_dir_all(&copy).unwrap();
        crate::copy::copy_assets(&copied, &source, &copy).unwrap();
        Session::create(&copy, copied, None)
            .unwrap()
            .document()
            .clone()
    };
    assert_ne!(copied.id, root);

    let mut pages = ProjectPages::open(&copy, None).unwrap();
    assert!(pages.report().incomplete_copy);
    assert_eq!(pages.report().missing, vec![p2, p3]);
    assert_eq!(pages.pages(), vec![copied.id.clone()]);

    pages.accept_single_page().unwrap();
    drop(pages);
    let pages = ProjectPages::open(&copy, None).unwrap();
    assert_eq!(pages.report(), &OpenReport::default());
}

#[test]
fn a_missing_page_folder_is_reported() {
    let dir = tempfile::tempdir().unwrap();
    single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    drop(pages);
    std::fs::remove_dir_all(page_dir(dir.path(), &p2)).unwrap();
    let pages = ProjectPages::open(dir.path(), None).unwrap();
    assert_eq!(pages.report().missing, vec![p2]);
}

// --- copies -------------------------------------------------------------

fn three_page_project(dir: &Path) -> (DocumentId, DocumentId, DocumentId) {
    let root = single_page(dir);
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir, None).unwrap();
    let a = pages.import_asset(&root, &photo("hero.png"), ids).unwrap();
    pages
        .apply(&root, &image(a.id), &human(), None, None, ids)
        .unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    let b = pages
        .import_asset(&p2, &photo("pipeline.png"), ids)
        .unwrap();
    pages
        .apply(&p2, &image(b.id), &human(), None, None, ids)
        .unwrap();
    let p3 = pages.duplicate_page(&p2, &human(), None, ids).unwrap();
    pages.move_page(&root, 2, &human(), None, ids).unwrap();
    (root, p2, p3)
}

#[test]
fn duplicating_a_project_copies_every_page_with_fresh_ids() {
    let dir = tempfile::tempdir().unwrap();
    let source = dir.path().join("source");
    let (root, p2, p3) = three_page_project(&source);
    let ids = &mut UlidIdSource;

    let target = dir.path().join("copy");
    crate::copy::duplicate(&source, &target, None, None, ids).unwrap();

    let original = ProjectPages::open(&source, None).unwrap();
    let copy = ProjectPages::open(&target, None).unwrap();
    assert_eq!(copy.report(), &OpenReport::default());
    assert_eq!(copy.pages().len(), 3);
    assert!(!copy.can_undo(), "a copy starts with an empty history");
    let mut all_layers = Vec::new();
    for (from, to) in original.pages().iter().zip(copy.pages().iter()) {
        assert_ne!(from, to);
        assert_eq!(image_assets(&original, from), image_assets(&copy, to));
        for page in [from, to] {
            for layer in &original
                .page_document(page)
                .or_else(|_| copy.page_document(page))
                .unwrap()
                .layers
            {
                all_layers.push(layer.id.clone());
            }
        }
    }
    let unique: std::collections::BTreeSet<_> = all_layers.iter().collect();
    assert_eq!(unique.len(), all_layers.len(), "layer ids are unique");
    assert_eq!(original.pages(), vec![p2, p3, root]);
    assert_eq!(copy.pages()[2], copy.root_id().clone());
}

#[test]
fn exporting_a_project_copies_every_page_with_the_same_ids() {
    for history in [false, true] {
        let dir = tempfile::tempdir().unwrap();
        let source = dir.path().join("source");
        three_page_project(&source);
        let target = dir.path().join("export");
        crate::copy::export_copy(
            &source,
            &target,
            crate::copy::ExportCopyOptions {
                exports: false,
                history,
            },
        )
        .unwrap();

        let original = ProjectPages::open(&source, None).unwrap();
        let mut copy = ProjectPages::open(&target, None).unwrap();
        assert_eq!(copy.pages(), original.pages());
        assert!(copy.report().missing.is_empty());
        for page in original.pages() {
            let (mut a, mut b) = (
                copy.page_document(&page).unwrap(),
                original.page_document(&page).unwrap(),
            );
            if !history {
                // Without history the version restarts at 0, as for a
                // single-page export.
                (a.version, b.version) = (0, 0);
            }
            assert_eq!(a, b);
        }
        assert_eq!(copy.can_undo(), history);
        if history {
            // The move of the root page is the newest entry.
            copy.undo(&human(), None, &mut UlidIdSource).unwrap();
            assert_eq!(copy.pages()[0], copy.root_id().clone());
        }
    }
}

#[test]
fn a_newer_or_damaged_index_is_refused_not_guessed() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let index = |version: u32, page: &str| {
        format!(
            "{{\"pageIndexVersion\":{version},\"root\":\"{}\",\"position\":0,\"pages\":[\"{page}\"]}}",
            root.as_str()
        )
    };
    std::fs::write(dir.path().join(PAGE_INDEX_FILE), index(2, root.as_str())).unwrap();
    assert!(matches!(
        ProjectPages::open(dir.path(), None),
        Err(PagesError::NewerIndex { found: 2 })
    ));
    std::fs::write(dir.path().join(PAGE_INDEX_FILE), index(1, "doc_../../etc")).unwrap();
    assert!(matches!(
        ProjectPages::open(dir.path(), None),
        Err(PagesError::InvalidPageId(_))
    ));
    std::fs::write(dir.path().join(PAGE_INDEX_FILE), "{ not json").unwrap();
    assert!(matches!(
        ProjectPages::open(dir.path(), None),
        Err(PagesError::CorruptIndex { .. })
    ));
}

/// Writes a multi-page project for a check with a released older binary.
/// Run with `ASSEMBLASH_PAGES_FIXTURE=<new folder> cargo test -- --ignored`.
#[test]
#[ignore = "writes a fixture for a manual check with an older binary"]
fn write_fixture_for_an_older_build() {
    let Ok(dir) = std::env::var("ASSEMBLASH_PAGES_FIXTURE") else {
        return;
    };
    let dir = PathBuf::from(dir);
    three_page_project(&dir);
}

/// Opens the fixture after the older binary edited it.
#[test]
#[ignore = "reads a fixture after a manual check with an older binary"]
fn read_fixture_after_an_older_build() {
    let Ok(dir) = std::env::var("ASSEMBLASH_PAGES_FIXTURE") else {
        return;
    };
    let mut pages = ProjectPages::open(Path::new(&dir), None).unwrap();
    println!("report: {:?}", pages.report());
    println!("pages: {:?}", pages.pages());
    for page in pages.pages() {
        println!("{} layers: {}", page.as_str(), layer_count(&pages, &page));
    }
    let undo = pages.undo(&human(), None, &mut UlidIdSource);
    println!("first undo: {undo:?}");
}

// --- choosing the page of an operation (D61) ------------------------------

fn move_layer(id: &crate::LayerId) -> Operation {
    Operation::Move {
        id: id.clone(),
        dx: 5.0,
        dy: 0.0,
    }
}

/// Root and page 2, each with one rectangle. Answers both layer ids.
fn two_pages_with_layers(
    dir: &Path,
) -> (
    ProjectPages,
    DocumentId,
    DocumentId,
    crate::LayerId,
    crate::LayerId,
) {
    let root = single_page(dir);
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir, None).unwrap();
    let p2 = pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    let (on_root, _) = pages
        .apply(&root, &rect(1.0), &human(), None, None, ids)
        .unwrap();
    let (on_p2, _) = pages
        .apply(&p2, &rect(2.0), &human(), None, None, ids)
        .unwrap();
    (
        pages,
        root,
        p2,
        on_root.created[0].clone(),
        on_p2.created[0].clone(),
    )
}

#[test]
fn an_operation_without_a_page_goes_to_the_page_of_its_layer() {
    let dir = tempfile::tempdir().unwrap();
    let (mut pages, root, p2, on_root, on_p2) = two_pages_with_layers(dir.path());
    let ids = &mut UlidIdSource;
    let (page, ..) = pages
        .apply_to(None, &move_layer(&on_p2), &agent(), None, None, ids)
        .unwrap();
    assert_eq!(page, p2);
    let (page, ..) = pages
        .apply_to(None, &move_layer(&on_root), &agent(), None, None, ids)
        .unwrap();
    assert_eq!(page, root);
    // A create names no layer: the root page, as before 1.17.1.
    let (page, ..) = pages
        .apply_to(None, &rect(3.0), &agent(), None, None, ids)
        .unwrap();
    assert_eq!(page, root);
    // After a move of page 2 to the front, its layer still finds it.
    pages.move_page(&p2, 0, &human(), None, ids).unwrap();
    let (page, ..) = pages
        .apply_to(None, &move_layer(&on_p2), &agent(), None, None, ids)
        .unwrap();
    assert_eq!(page, p2);
}

#[test]
fn a_page_id_is_checked_against_the_layers_the_operation_names() {
    let dir = tempfile::tempdir().unwrap();
    let (mut pages, root, p2, on_root, on_p2) = two_pages_with_layers(dir.path());
    let ids = &mut UlidIdSource;
    let (page, ..) = pages
        .apply_to(Some(&p2), &rect(4.0), &agent(), None, None, ids)
        .unwrap();
    assert_eq!(page, p2);
    let refused = pages.apply_to(Some(&p2), &move_layer(&on_root), &agent(), None, None, ids);
    assert!(matches!(
        refused,
        Err(PagesError::LayerOnOtherPage { layer, page, on })
            if layer == on_root && page == p2 && on == root
    ));
    let both = Operation::Align {
        ids: vec![on_root, on_p2],
        edge: crate::ops::AlignEdge::Left,
    };
    assert!(matches!(
        pages.apply_to(None, &both, &agent(), None, None, ids),
        Err(PagesError::LayersOnSeveralPages { pages }) if pages == vec![root.clone(), p2.clone()]
    ));
    let unknown = DocumentId::new("doc_0000");
    assert!(matches!(
        pages.apply_to(Some(&unknown), &rect(1.0), &agent(), None, None, ids),
        Err(PagesError::UnknownPage(_))
    ));
}

#[test]
fn an_unknown_layer_fails_in_the_operation_on_the_root_page() {
    let dir = tempfile::tempdir().unwrap();
    let (mut pages, ..) = two_pages_with_layers(dir.path());
    let missing = crate::LayerId::new("layer_0000");
    let result = pages.apply_to(
        None,
        &move_layer(&missing),
        &agent(),
        None,
        None,
        &mut UlidIdSource,
    );
    assert!(matches!(
        result,
        Err(PagesError::Session(SessionError::Operation(_)))
    ));
}

#[test]
fn a_create_needs_a_page_id_when_the_root_page_was_removed() {
    let dir = tempfile::tempdir().unwrap();
    let (mut pages, root, p2, ..) = two_pages_with_layers(dir.path());
    let ids = &mut UlidIdSource;
    pages.remove_page(&root, &human(), None, ids).unwrap();
    assert!(matches!(
        pages.apply_to(None, &rect(1.0), &agent(), None, None, ids),
        Err(PagesError::PageIdRequired)
    ));
    let (page, ..) = pages
        .apply_to(Some(&p2), &rect(1.0), &agent(), None, None, ids)
        .unwrap();
    assert_eq!(page, p2);
}

#[test]
fn a_batch_goes_to_one_page_as_one_undo_step() {
    let dir = tempfile::tempdir().unwrap();
    let (mut pages, _root, p2, _on_root, on_p2) = two_pages_with_layers(dir.path());
    let ids = &mut UlidIdSource;
    let (page, outcome, _) = pages
        .apply_batch(
            None,
            "two moves and a rectangle",
            &[move_layer(&on_p2), move_layer(&on_p2), rect(7.0)],
            &agent(),
            None,
            None,
            ids,
        )
        .unwrap();
    assert_eq!(page, p2);
    assert_eq!(outcome.created.len(), 1);
    assert_eq!(layer_count(&pages, &p2), 2);
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &p2), 1);
    let x = pages.page_document(&p2).unwrap().layers[0].transform.x;
    assert!((x - 2.0).abs() < f64::EPSILON, "both moves undone, x = {x}");
}

#[test]
fn a_single_page_project_edited_through_pages_stays_single_page() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let (page, ..) = pages
        .apply_to(None, &rect(1.0), &agent(), None, None, ids)
        .unwrap();
    assert_eq!(page, root);
    pages.dry_run(None, &rect(2.0), None, ids).unwrap();
    pages.undo(&human(), None, ids).unwrap();
    pages.redo(&human(), None, ids).unwrap();
    drop(pages);
    assert!(!dir.path().join(PAGE_INDEX_FILE).exists());
    assert!(!dir.path().join(PAGES_DIR).exists());
    let document = crate::storage::load(dir.path()).unwrap();
    assert!(!document.extra.contains_key(PAGE_MARKER_KEY));
    assert_eq!(document.layers.len(), 1);
}

#[test]
fn undo_after_the_first_new_page_reaches_earlier_root_edits() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    {
        // Edits before the project had pages, through a plain session.
        let mut session = Session::open(dir.path(), None).unwrap();
        session
            .apply(&rect(1.0), &human(), None, None, ids)
            .unwrap();
        session
            .apply(&rect(2.0), &human(), None, None, ids)
            .unwrap();
    }
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    pages
        .insert_blank(1, A4_W, A4_H, &human(), None, ids)
        .unwrap();
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(pages.pages(), vec![root.clone()]);
    pages.undo(&human(), None, ids).unwrap();
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &root), 0);
    assert!(matches!(
        pages.undo(&human(), None, ids),
        Err(PagesError::NothingToUndo)
    ));
    for _ in 0..3 {
        pages.redo(&human(), None, ids).unwrap();
    }
    assert_eq!(layer_count(&pages, &root), 2);
    assert_eq!(pages.pages().len(), 2);
}

// --- defects found in the review before the 1.17.1 release ------------------

/// A project with its root page and one added page.
fn two_pages(dir: &Path) -> (DocumentId, DocumentId) {
    let root = single_page(dir);
    let mut pages = ProjectPages::open(dir, Some(2)).unwrap();
    let second = pages
        .insert_blank(1, 400.0, 300.0, &human(), None, &mut UlidIdSource)
        .unwrap();
    (root, second)
}

fn add_rect(pages: &mut ProjectPages, page: &DocumentId, x: f64) {
    pages
        .apply(page, &rect(x), &human(), None, None, &mut UlidIdSource)
        .unwrap();
}

fn journal_file(dir: &Path) -> PathBuf {
    dir.join(PAGES_DIR).join(PAGE_JOURNAL_FILE)
}

#[test]
fn a_new_change_after_undo_ends_the_old_redo_steps() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), Some(2)).unwrap();
    for at in 1..=2 {
        pages
            .insert_blank(at, 400.0, 300.0, &human(), None, ids)
            .unwrap();
    }
    pages.undo(&human(), None, ids).unwrap();
    pages.undo(&human(), None, ids).unwrap();
    assert!(pages.can_redo());
    let fourth = pages
        .insert_blank(1, 400.0, 300.0, &human(), None, ids)
        .unwrap();
    assert!(!pages.can_redo());
    assert!(matches!(
        pages.redo(&human(), None, ids),
        Err(PagesError::NothingToRedo)
    ));
    assert_eq!(pages.pages(), vec![root, fourth]);
}

#[test]
fn a_failed_duplicate_leaves_the_files_of_the_target_alone() {
    let source = tempfile::tempdir().unwrap();
    two_pages(source.path());
    let target = tempfile::tempdir().unwrap();
    let keep = target.path().join(PAGES_DIR).join("keep");
    std::fs::create_dir_all(keep.parent().unwrap()).unwrap();
    std::fs::write(&keep, "mine").unwrap();
    std::fs::write(target.path().join(PAGE_INDEX_FILE), "{bad").unwrap();
    crate::copy::duplicate(source.path(), target.path(), None, None, &mut UlidIdSource)
        .unwrap_err();
    assert_eq!(std::fs::read_to_string(&keep).unwrap(), "mine");
    assert_eq!(
        std::fs::read_to_string(target.path().join(PAGE_INDEX_FILE)).unwrap(),
        "{bad"
    );
    assert!(!target.path().join(DOCUMENT_FILE).exists());
}

#[test]
fn an_export_with_history_can_redo_an_image() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    add_rect(&mut pages, &second, 1.0);
    let asset = pages
        .import_asset(&second, &photo("hero.png"), ids)
        .unwrap();
    pages
        .apply(&second, &image(asset.id), &human(), None, None, ids)
        .unwrap();
    pages.undo(&human(), None, ids).unwrap();
    pages.undo(&human(), None, ids).unwrap();
    drop(pages);

    let out = tempfile::tempdir().unwrap();
    let written = crate::copy::export_copy(
        dir.path(),
        out.path(),
        crate::copy::ExportCopyOptions {
            history: true,
            ..Default::default()
        },
    )
    .unwrap();
    assert!(written.iter().any(|file| file.starts_with("assets/")));
    let mut copy = ProjectPages::open(out.path(), Some(4)).unwrap();
    copy.redo(&human(), None, ids).unwrap();
    copy.redo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&copy, &second), 2);
}

#[test]
fn the_first_edit_of_a_page_is_adopted_after_an_interruption() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    stop_at(Some("page-edit-applied"));
    let stopped = pages.apply(&second, &rect(1.0), &human(), None, None, ids);
    stop_at(None);
    assert!(stopped.is_err());
    drop(pages);

    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    assert_eq!(pages.report().adopted, vec![second.clone()]);
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(pages.pages().len(), 2, "undo takes the edit, not the page");
    assert_eq!(layer_count(&pages, &second), 0);
}

#[test]
fn the_first_root_edit_outside_the_page_journal_is_adopted() {
    let dir = tempfile::tempdir().unwrap();
    let (root, _) = two_pages(dir.path());
    let ids = &mut UlidIdSource;
    let mut session = Session::open(dir.path(), Some(3)).unwrap();
    session
        .apply(&rect(1.0), &human(), None, None, ids)
        .unwrap();
    drop(session);

    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(pages.pages().len(), 2);
    assert_eq!(layer_count(&pages, &root), 0);
}

#[test]
fn an_interrupted_undo_or_redo_is_completed_on_the_next_open() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    add_rect(&mut pages, &second, 1.0);

    stop_at(Some("page-history-moved"));
    assert!(pages.undo(&human(), None, ids).is_err());
    stop_at(None);
    drop(pages);
    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    assert_eq!(layer_count(&pages, &second), 0);
    assert_eq!(pages.pages().len(), 2);
    assert!(pages.can_redo());

    stop_at(Some("page-history-moved"));
    assert!(pages.redo(&human(), None, ids).is_err());
    stop_at(None);
    drop(pages);
    let mut pages = ProjectPages::open(dir.path(), Some(5)).unwrap();
    assert_eq!(layer_count(&pages, &second), 1);
    assert!(!pages.can_redo());
    pages.undo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &second), 0);
    assert_eq!(pages.pages().len(), 2);
}

#[test]
fn a_journal_without_its_last_line_end_stays_readable() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let path = journal_file(dir.path());
    let text = std::fs::read_to_string(&path).unwrap();
    std::fs::write(&path, text.trim_end()).unwrap();

    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    assert!(!pages.report().torn_journal_line);
    add_rect(&mut pages, &second, 1.0);
    drop(pages);
    let pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    assert_eq!(layer_count(&pages, &second), 1);
}

#[test]
fn copies_and_reads_use_the_committed_page_list() {
    let (dir, second) = interrupted_insert("page-journal-appended");
    let root = storage::load(dir.path()).unwrap();
    assert!(read_page_list(dir.path(), &root).unwrap().contains(&second));

    let copy = tempfile::tempdir().unwrap();
    crate::copy::duplicate(dir.path(), copy.path(), None, None, &mut UlidIdSource).unwrap();
    assert_eq!(
        ProjectPages::open(copy.path(), None).unwrap().pages().len(),
        3
    );
    for history in [false, true] {
        let out = tempfile::tempdir().unwrap();
        crate::copy::export_copy(
            dir.path(),
            out.path(),
            crate::copy::ExportCopyOptions {
                history,
                ..Default::default()
            },
        )
        .unwrap();
        assert_eq!(
            ProjectPages::open(out.path(), None).unwrap().pages().len(),
            3
        );
    }
}

#[test]
fn a_page_folder_does_not_open_as_a_project() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let error = Session::open(&page_dir(dir.path(), &second), Some(3)).unwrap_err();
    assert!(error.to_string().contains("is a page of the project"));
}

#[test]
fn a_page_read_and_its_next_write_agree_on_the_version() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    add_rect(&mut pages, &second, 1.0);
    add_rect(&mut pages, &second, 2.0);
    drop(pages);
    let out = tempfile::tempdir().unwrap();
    crate::copy::export_copy(dir.path(), out.path(), Default::default()).unwrap();
    let mut copy = ProjectPages::open(out.path(), Some(4)).unwrap();
    let version = copy.page_document(&second).unwrap().version;
    copy.apply(&second, &rect(3.0), &human(), None, Some(version), ids)
        .unwrap();
}

#[test]
fn a_page_behind_its_history_is_read_at_the_newest_state() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    add_rect(&mut pages, &second, 1.0);
    let file = page_dir(dir.path(), &second).join(DOCUMENT_FILE);
    let old = std::fs::read(&file).unwrap();
    add_rect(&mut pages, &second, 2.0);
    drop(pages);
    std::fs::write(&file, old).unwrap();

    let root = {
        let document = storage::load(dir.path()).unwrap();
        assert_eq!(document.id, root);
        document
    };
    let read = read_page_document(dir.path(), &root, &second).unwrap();
    assert_eq!((read.layers.len(), read.version), (2, 2));
    let pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    assert_eq!(layer_count(&pages, &second), 2);
}

#[test]
fn a_page_with_a_read_only_layer_is_not_removed() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    add_rect(&mut pages, &second, 1.0);
    drop(pages);
    let file = page_dir(dir.path(), &second).join(DOCUMENT_FILE);
    let mut document: serde_json::Value =
        serde_json::from_slice(&std::fs::read(&file).unwrap()).unwrap();
    document["layers"][0]["readOnly"] = serde_json::Value::Bool(true);
    std::fs::write(&file, serde_json::to_vec(&document).unwrap()).unwrap();
    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    assert!(matches!(
        pages.remove_page(&second, &human(), None, ids),
        Err(PagesError::PageHasProtectedLayer { .. })
    ));
}

#[test]
fn a_journal_with_an_invalid_page_id_is_refused() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let path = journal_file(dir.path());
    let text = std::fs::read_to_string(&path).unwrap();
    std::fs::write(&path, text.replace(second.as_str(), "doc_../../x")).unwrap();
    assert!(matches!(
        ProjectPages::open(dir.path(), Some(3)),
        Err(PagesError::InvalidPageId(_))
    ));
}

#[test]
fn an_interrupted_journal_start_keeps_the_earlier_undo_steps() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut session = Session::open(dir.path(), Some(2)).unwrap();
    for x in [1.0, 2.0] {
        session.apply(&rect(x), &human(), None, None, ids).unwrap();
    }
    drop(session);
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    stop_at(Some("page-journal-tmp-written"));
    assert!(pages
        .insert_blank(1, 400.0, 300.0, &human(), None, ids)
        .is_err());
    stop_at(None);
    drop(pages);
    assert!(!journal_file(dir.path()).exists());
    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    for left in [1, 0] {
        pages.undo(&human(), None, ids).unwrap();
        assert_eq!(layer_count(&pages, &root), left);
    }
}

#[test]
fn a_blank_page_is_white() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    let canvas = pages.page_document(&second).unwrap().canvas;
    assert_eq!(canvas.background, Some(Color::new("#ffffff")));
}

// --- defects found in the second review -------------------------------------

fn copy_with(dir: &Path, history: bool) -> tempfile::TempDir {
    let out = tempfile::tempdir().unwrap();
    crate::copy::export_copy(
        dir,
        out.path(),
        crate::copy::ExportCopyOptions {
            history,
            ..Default::default()
        },
    )
    .unwrap();
    out
}

fn layers_in(dir: &Path) -> Vec<usize> {
    let pages = ProjectPages::open(dir, None).unwrap();
    pages
        .pages()
        .iter()
        .map(|page| layer_count(&pages, page))
        .collect()
}

#[test]
fn a_duplicate_never_replaces_a_file_of_the_target() {
    let source = tempfile::tempdir().unwrap();
    two_pages(source.path());
    for name in [
        "assets/mine.png",
        "document.json.tmp",
        "history/x",
        "pages/x",
    ] {
        let target = tempfile::tempdir().unwrap();
        let mine = target.path().join(name);
        std::fs::create_dir_all(mine.parent().unwrap()).unwrap();
        std::fs::write(&mine, "mine").unwrap();
        crate::copy::duplicate(source.path(), target.path(), None, None, &mut UlidIdSource)
            .unwrap_err();
        assert_eq!(std::fs::read_to_string(&mine).unwrap(), "mine", "{name}");
        assert!(!target.path().join(DOCUMENT_FILE).exists(), "{name}");
    }
}

#[test]
fn an_undo_whose_save_was_interrupted_is_completed() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    for page in [&root, &second] {
        let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
        add_rect(&mut pages, page, 1.0);
        let folder = if *page == root {
            dir.path().to_path_buf()
        } else {
            page_dir(dir.path(), page)
        };
        // A stop after the journal entry of the undo and before the save: the
        // file still has the state before the undo.
        let file = folder.join(DOCUMENT_FILE);
        let before = std::fs::read(&file).unwrap();
        stop_at(Some("page-history-moved"));
        pages.undo(&human(), None, &mut UlidIdSource).unwrap_err();
        stop_at(None);
        drop(pages);
        std::fs::write(&file, before).unwrap();

        let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
        assert_eq!(layer_count(&pages, page), 0);
        pages.redo(&human(), None, &mut UlidIdSource).unwrap();
        assert_eq!(layer_count(&pages, page), 1);
        pages.undo(&human(), None, &mut UlidIdSource).unwrap();
        assert_eq!(layer_count(&pages, page), 0);
    }
}

#[test]
fn a_change_during_a_copy_gives_a_copy_of_one_state() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    let change = |x: f64| {
        let (path, root, second) = (dir.path().to_path_buf(), root.clone(), second.clone());
        move || {
            let mut pages = ProjectPages::open(&path, None).unwrap();
            add_rect(&mut pages, &root, x);
            add_rect(&mut pages, &second, x);
            pages
                .insert_blank(2, 40.0, 30.0, &human(), None, &mut UlidIdSource)
                .unwrap();
        }
    };
    for (count, history) in [(1, false), (2, true)] {
        crate::copy::tests::during_copy(change(count as f64));
        let out = copy_with(dir.path(), history);
        assert_eq!(layers_in(out.path()), layers_in(dir.path()));
        assert_eq!(layers_in(out.path())[..2], [count, count]);
    }
    crate::copy::tests::during_copy(change(3.0));
    let out = tempfile::tempdir().unwrap();
    crate::copy::duplicate(dir.path(), out.path(), None, None, &mut UlidIdSource).unwrap();
    assert_eq!(layers_in(out.path()), layers_in(dir.path()));
}

#[test]
fn copies_hold_a_root_edit_whose_save_was_interrupted() {
    let dir = tempfile::tempdir().unwrap();
    let (root, _) = two_pages(dir.path());
    let file = dir.path().join(DOCUMENT_FILE);
    let old = std::fs::read(&file).unwrap();
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    add_rect(&mut pages, &root, 1.0);
    drop(pages);
    std::fs::write(&file, old).unwrap();

    let copy = tempfile::tempdir().unwrap();
    crate::copy::duplicate(dir.path(), copy.path(), None, None, &mut UlidIdSource).unwrap();
    assert_eq!(layers_in(copy.path()), [1, 0]);
    for history in [false, true] {
        assert_eq!(layers_in(copy_with(dir.path(), history).path()), [1, 0]);
    }
}

#[test]
fn a_page_journal_without_its_last_line_end_stays_readable() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    for page in [&root, &second] {
        let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
        add_rect(&mut pages, page, 1.0);
        drop(pages);
        let folder = if *page == root {
            dir.path().to_path_buf()
        } else {
            page_dir(dir.path(), page)
        };
        let path = folder
            .join(crate::history::HISTORY_DIR)
            .join(crate::history::JOURNAL_FILE);
        let text = std::fs::read_to_string(&path).unwrap();
        std::fs::write(&path, text.trim_end()).unwrap();
        let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
        add_rect(&mut pages, page, 2.0);
        drop(pages);
        let pages = ProjectPages::open(dir.path(), Some(5)).unwrap();
        assert_eq!(layer_count(&pages, page), 2);
    }
}

#[test]
fn a_journal_torn_inside_a_character_is_repaired() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let actor = Actor::named(ActorKind::Human, "Mélanie");
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    pages
        .apply(&second, &rect(1.0), &actor, None, None, &mut UlidIdSource)
        .unwrap();
    drop(pages);
    let path = journal_file(dir.path());
    let bytes = std::fs::read(&path).unwrap();
    let at = bytes.windows(2).rposition(|w| w == "é".as_bytes()).unwrap();
    std::fs::write(&path, &bytes[..=at]).unwrap();
    let pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    assert!(pages.report().torn_journal_line);
    assert_eq!(pages.report().adopted, vec![second.clone()]);
    assert_eq!(layer_count(&pages, &second), 1);
}

#[test]
fn undo_does_not_hide_unrecorded_work_on_a_page() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let journal = std::fs::read(journal_file(dir.path())).unwrap();
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    add_rect(&mut pages, &second, 1.0);
    add_rect(&mut pages, &second, 2.0);
    drop(pages);
    std::fs::write(journal_file(dir.path()), journal).unwrap();
    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    assert!(matches!(
        pages.undo(&human(), None, &mut UlidIdSource),
        Err(PagesError::PageHistoryChanged { page }) if page == second
    ));
    assert_eq!(pages.pages().len(), 2);
}

#[test]
fn redo_refuses_a_page_with_another_history() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let other = copy_with(dir.path(), true);
    for path in [dir.path(), other.path()] {
        let mut pages = ProjectPages::open(path, Some(3)).unwrap();
        add_rect(&mut pages, &second, 1.0);
        pages.undo(&human(), None, &mut UlidIdSource).unwrap();
    }
    let journal = |root: &Path| {
        page_dir(root, &second)
            .join(crate::history::HISTORY_DIR)
            .join(crate::history::JOURNAL_FILE)
    };
    std::fs::copy(journal(other.path()), journal(dir.path())).unwrap();
    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    assert!(matches!(
        pages.redo(&human(), None, &mut UlidIdSource),
        Err(PagesError::PageHistoryChanged { .. })
    ));
}

#[test]
fn an_interrupted_first_page_keeps_the_redo_steps() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let ids = &mut UlidIdSource;
    let mut session = Session::open(dir.path(), Some(2)).unwrap();
    session
        .apply(&rect(1.0), &human(), None, None, ids)
        .unwrap();
    session.undo(&human(), None, ids).unwrap();
    drop(session);
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    stop_at(Some("page-journal-tmp-written"));
    assert!(pages
        .insert_blank(1, 40.0, 30.0, &human(), None, ids)
        .is_err());
    stop_at(None);
    drop(pages);
    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    pages.redo(&human(), None, ids).unwrap();
    assert_eq!(layer_count(&pages, &root), 1);
}

#[test]
fn readers_and_copies_refuse_an_index_of_another_project() {
    let dir = tempfile::tempdir().unwrap();
    let (root, _) = two_pages(dir.path());
    let path = dir.path().join(PAGE_INDEX_FILE);
    let text = std::fs::read_to_string(&path).unwrap();
    let root_line = format!("\"root\": \"{}\"", root.as_str());
    std::fs::write(&path, text.replace(&root_line, "\"root\": \"doc_WRONG\"")).unwrap();
    let document = storage::load(dir.path()).unwrap();
    assert!(matches!(
        read_page_list(dir.path(), &document),
        Err(PagesError::RootMismatch { .. })
    ));
    let out = tempfile::tempdir().unwrap();
    crate::copy::export_copy(dir.path(), out.path(), Default::default()).unwrap_err();
    crate::copy::duplicate(dir.path(), out.path(), None, None, &mut UlidIdSource).unwrap_err();
}

#[test]
fn a_file_named_pages_does_not_stop_a_single_page_project() {
    let dir = tempfile::tempdir().unwrap();
    single_page(dir.path());
    std::fs::write(dir.path().join(PAGES_DIR), "notes of a person").unwrap();
    assert_eq!(layers_in(dir.path()), [0]);
    copy_with(dir.path(), true);
}

#[cfg(unix)]
#[test]
fn links_and_read_only_images_keep_the_rules() {
    use std::os::unix::fs::{symlink, PermissionsExt as _};
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let ids = &mut UlidIdSource;
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    let asset = pages
        .import_asset(&second, &photo("hero.png"), ids)
        .unwrap();
    drop(pages);
    let file = storage::asset_path(dir.path(), &asset);
    std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o444)).unwrap();
    copy_with(dir.path(), true);

    let elsewhere = tempfile::tempdir().unwrap();
    let folder = page_dir(dir.path(), &second);
    std::fs::rename(&folder, elsewhere.path().join("moved")).unwrap();
    symlink(elsewhere.path().join("moved"), &folder).unwrap();
    assert!(Session::open(&folder, Some(4)).is_err());
}

// --- defects found in the third review --------------------------------------

#[test]
fn a_page_history_torn_inside_a_character_is_repaired() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    let actor = Actor::named(ActorKind::Human, "Mélanie");
    for page in [&root, &second] {
        let folder = if *page == root {
            dir.path().to_path_buf()
        } else {
            page_dir(dir.path(), page)
        };
        let document = std::fs::read(folder.join(DOCUMENT_FILE)).unwrap();
        let project_journal = std::fs::read(journal_file(dir.path())).unwrap();
        let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
        pages
            .apply(page, &rect(1.0), &actor, None, None, &mut UlidIdSource)
            .unwrap();
        drop(pages);
        // The crash: half the history entry, and nothing after it.
        let path = folder
            .join(crate::history::HISTORY_DIR)
            .join(crate::history::JOURNAL_FILE);
        let bytes = std::fs::read(&path).unwrap();
        let at = bytes.windows(2).rposition(|w| w == "é".as_bytes()).unwrap();
        std::fs::write(&path, &bytes[..=at]).unwrap();
        std::fs::write(folder.join(DOCUMENT_FILE), document).unwrap();
        std::fs::write(journal_file(dir.path()), project_journal).unwrap();

        let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
        assert_eq!(layer_count(&pages, page), 0);
        add_rect(&mut pages, page, 2.0);
        drop(pages);
        let pages = ProjectPages::open(dir.path(), Some(5)).unwrap();
        assert_eq!(layer_count(&pages, page), 1);
    }
}

#[test]
fn a_new_edit_does_not_let_undo_hide_unrecorded_work() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let journal = std::fs::read(journal_file(dir.path())).unwrap();
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    add_rect(&mut pages, &second, 1.0);
    add_rect(&mut pages, &second, 2.0);
    drop(pages);
    std::fs::write(journal_file(dir.path()), journal).unwrap();
    let mut pages = ProjectPages::open(dir.path(), Some(4)).unwrap();
    add_rect(&mut pages, &second, 3.0);
    pages.undo(&human(), None, &mut UlidIdSource).unwrap();
    assert!(matches!(
        pages.undo(&human(), None, &mut UlidIdSource),
        Err(PagesError::PageHistoryChanged { page }) if page == second
    ));
    assert_eq!(pages.pages().len(), 2);
    assert_eq!(layer_count(&pages, &second), 2);
}

/// Nobody can edit a copy before it is complete, and a copy that starts
/// again removes no file but its own.
#[test]
fn a_copy_is_not_a_project_before_it_is_complete() {
    for duplicate in [false, true] {
        for existed in [false, true] {
            let dir = tempfile::tempdir().unwrap();
            let (root, _) = two_pages(dir.path());
            let place = tempfile::tempdir().unwrap();
            let target = place.path().join("copy");
            if existed {
                std::fs::create_dir(&target).unwrap();
            }
            let (source, out) = (dir.path().to_path_buf(), target.clone());
            crate::copy::tests::during_copy(move || {
                assert!(Session::open(&out, None).is_err());
                std::fs::write(out.join("mine.txt"), "mine").unwrap();
                let mut pages = ProjectPages::open(&source, None).unwrap();
                add_rect(&mut pages, &root, 1.0);
            });
            if duplicate {
                crate::copy::duplicate(dir.path(), &target, None, None, &mut UlidIdSource).unwrap();
            } else {
                crate::copy::export_copy(dir.path(), &target, Default::default()).unwrap();
            }
            assert_eq!(layers_in(&target), [1, 0]);
            assert_eq!(
                std::fs::read_to_string(target.join("mine.txt")).unwrap(),
                "mine"
            );
            assert!(!target.join(".assemblash-copy").exists());
        }
    }
}

/// The copy owns its target from the start to the last file. No other writer
/// gets in, so a failure takes back only files of the copy.
#[test]
fn nobody_can_make_a_project_in_the_target_of_a_copy() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let mut pages = ProjectPages::open(dir.path(), Some(3)).unwrap();
    pages
        .import_asset(&second, &photo("hero.png"), &mut UlidIdSource)
        .unwrap();
    drop(pages);
    for duplicate in [false, true] {
        for block in [None, Some(PAGE_INDEX_FILE)] {
            let place = tempfile::tempdir().unwrap();
            let target = place.path().join("copy");
            let intrude = |out: PathBuf| {
                let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
                assert!(Session::create(&out, document, None).is_err());
                let other = tempfile::tempdir().unwrap();
                single_page(other.path());
                assert!(
                    crate::copy::duplicate(other.path(), &out, None, None, &mut UlidIdSource)
                        .is_err()
                );
            };
            let out = target.clone();
            crate::copy::tests::during_copy(move || intrude(out));
            let out = target.clone();
            let moves = std::rc::Rc::new(std::cell::Cell::new(0));
            let seen = std::rc::Rc::clone(&moves);
            crate::copy::tests::on_each_move(Some(Box::new(move |name| {
                seen.set(seen.get() + 1);
                let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
                assert!(Session::create(&out, document, None).is_err());
                // A file of a person in the way stops the copy.
                if block.is_some_and(|block| name == block) {
                    std::fs::write(out.join(name), "mine").unwrap();
                }
            })));
            let result = if duplicate {
                crate::copy::duplicate(dir.path(), &target, None, None, &mut UlidIdSource)
                    .map(drop)
                    .is_ok()
            } else {
                crate::copy::export_copy(dir.path(), &target, Default::default()).is_ok()
            };
            crate::copy::tests::on_each_move(None);
            assert!(moves.get() >= 3);
            assert_eq!(result, block.is_none());
            let mut left: Vec<_> = std::fs::read_dir(&target)
                .unwrap()
                .map(|entry| entry.unwrap().file_name().into_string().unwrap())
                .collect();
            left.sort();
            if result {
                assert_eq!(layers_in(&target), [0, 0]);
                assert!(!left.iter().any(|name| name.starts_with('.')), "{left:?}");
            } else {
                assert_eq!(left, [PAGE_INDEX_FILE]);
                let mine = std::fs::read_to_string(target.join(PAGE_INDEX_FILE)).unwrap();
                assert_eq!(mine, "mine");
            }
        }
    }
}

#[test]
fn a_new_project_never_replaces_a_project() {
    let dir = tempfile::tempdir().unwrap();
    single_page(dir.path());
    let before = std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap();
    let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
    assert!(Session::create(dir.path(), document, None).is_err());
    assert_eq!(
        std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap(),
        before
    );
}

/// What an interrupted copy leaves is not a place for a new project: the old
/// history would replace it on the next open.
#[test]
fn a_new_project_refuses_the_leftovers_of_a_copy() {
    for name in ["history", ".assemblash-copy"] {
        let dir = tempfile::tempdir().unwrap();
        std::fs::create_dir(dir.path().join(name)).unwrap();
        let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
        assert!(Session::create(dir.path(), document, None).is_err());
        assert!(!dir.path().join(DOCUMENT_FILE).exists());
        assert!(!dir.path().join(crate::session::LOCK_FILE).exists());
    }
}

/// The page data of another project is not a place for a new one: the new
/// project then had pages that it could not read.
#[test]
fn a_new_project_refuses_the_page_data_of_another_one() {
    let source = tempfile::tempdir().unwrap();
    three_page_project(source.path());
    let journal = Path::new(PAGES_DIR).join(PAGE_JOURNAL_FILE);
    for names in [
        vec![PathBuf::from(PAGE_INDEX_FILE)],
        vec![journal.clone()],
        vec![PathBuf::from(PAGE_INDEX_FILE), journal],
    ] {
        let dir = tempfile::tempdir().unwrap();
        std::fs::create_dir(dir.path().join(PAGES_DIR)).unwrap();
        for name in &names {
            std::fs::copy(source.path().join(name), dir.path().join(name)).unwrap();
        }
        let before = files_in(dir.path());
        let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
        let error = Session::create(dir.path(), document, None).unwrap_err();
        assert!(
            matches!(
                &error,
                SessionError::Storage(StorageError::FolderNotFree {
                    reason: crate::storage::FolderNotFree::Leftovers,
                    ..
                })
            ),
            "{names:?}: {error:?}"
        );
        assert_eq!(files_in(dir.path()), before, "{names:?}");
        assert!(!dir.path().join(crate::session::LOCK_FILE).exists());
    }
}

/// A link that leads nowhere has no old pages: the project starts, as before
/// 1.17.10. A folder with the name, or a link to old pages, stops it.
#[cfg(unix)]
#[test]
fn a_new_project_starts_beside_a_link_that_leads_nowhere() {
    let source = tempfile::tempdir().unwrap();
    three_page_project(source.path());
    let journal = Path::new(PAGES_DIR).join(PAGE_JOURNAL_FILE);
    for name in [PathBuf::from(PAGE_INDEX_FILE), journal] {
        for (case, starts) in [("nowhere", true), ("old pages", false), ("folder", false)] {
            let dir = tempfile::tempdir().unwrap();
            let path = dir.path().join(&name);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            match case {
                "folder" => std::fs::create_dir(&path).unwrap(),
                "nowhere" => std::os::unix::fs::symlink("unused", &path).unwrap(),
                _ => std::os::unix::fs::symlink(source.path().join(&name), &path).unwrap(),
            }
            let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
            let created = Session::create(dir.path(), document, None);
            assert_eq!(created.is_ok(), starts, "{name:?}, {case}: {created:?}");
            assert_eq!(dir.path().join(DOCUMENT_FILE).exists(), starts);
        }
    }
}

/// Old pages that cannot be read are not "no old pages".
#[cfg(unix)]
#[test]
fn a_new_project_does_not_start_over_page_data_that_cannot_be_read() {
    use std::os::unix::fs::PermissionsExt as _;
    let mode = |path: &Path, mode| {
        std::fs::set_permissions(path, std::fs::Permissions::from_mode(mode)).unwrap();
    };
    let source = tempfile::tempdir().unwrap();
    three_page_project(source.path());
    for list in [true, false] {
        let dir = tempfile::tempdir().unwrap();
        let project = dir.path().join("project");
        let closed = if list {
            // A list in a folder of its own, and a link to it.
            let archive = dir.path().join("archive");
            std::fs::create_dir_all(&project).unwrap();
            std::fs::create_dir(&archive).unwrap();
            std::fs::copy(source.path().join(PAGE_INDEX_FILE), archive.join("list")).unwrap();
            std::os::unix::fs::symlink(archive.join("list"), project.join(PAGE_INDEX_FILE))
                .unwrap();
            archive
        } else {
            let pages = project.join(PAGES_DIR);
            std::fs::create_dir_all(&pages).unwrap();
            let journal = Path::new(PAGES_DIR).join(PAGE_JOURNAL_FILE);
            std::fs::copy(source.path().join(&journal), project.join(&journal)).unwrap();
            pages
        };
        mode(&closed, 0o600);
        // The administrator can read each folder.
        let everything = std::fs::metadata(closed.join("list")).is_ok()
            || std::fs::metadata(closed.join(PAGE_JOURNAL_FILE)).is_ok();
        let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
        let created = Session::create(&project, document, None);
        mode(&closed, 0o700);
        if everything {
            return;
        }
        assert!(
            matches!(
                created,
                Err(SessionError::Storage(StorageError::FolderNotFree { .. }))
            ),
            "{list}: {created:?}"
        );
        assert!(!project.join(DOCUMENT_FILE).exists());
    }
}

/// A folder that a person prepared still takes a new project.
#[test]
fn a_new_project_starts_beside_files_of_a_person() {
    let dir = tempfile::tempdir().unwrap();
    std::fs::create_dir(dir.path().join("assets")).unwrap();
    std::fs::write(dir.path().join("assets/logo.svg"), "<svg/>").unwrap();
    std::fs::write(dir.path().join(PAGES_DIR), "my list").unwrap();
    std::fs::write(dir.path().join("notes.txt"), "mine").unwrap();
    let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
    drop(Session::create(dir.path(), document, None).unwrap());
    let read = |name: &str| std::fs::read_to_string(dir.path().join(name)).unwrap();
    assert_eq!(read(PAGES_DIR), "my list");
    assert_eq!(read("assets/logo.svg"), "<svg/>");
}

/// Each page that had the name of the project gets the name of the copy.
#[test]
fn every_page_of_a_copy_has_its_name() {
    let names = |root: Option<&str>, name: Option<&str>| {
        let ids = &mut UlidIdSource;
        let dir = tempfile::tempdir().unwrap();
        let source = dir.path().join("source");
        let mut document = Document::new(ids, A4_W, A4_H);
        document.name = root.map(str::to_owned);
        let first = document.id.clone();
        drop(Session::create(&source, document, None).unwrap());
        let mut pages = ProjectPages::open(&source, None).unwrap();
        // A copy of the first page, a blank page without a name, and a page
        // with a name of its own.
        pages.duplicate_page(&first, &human(), None, ids).unwrap();
        pages
            .insert_blank(2, A4_W, A4_H, &human(), None, ids)
            .unwrap();
        let mut other = Document::new(ids, A4_W, A4_H);
        other.name = Some("Back cover".to_owned());
        pages
            .insert_documents(3, vec![other], &human(), None, ids)
            .unwrap();
        // The root page is the second page now.
        pages.move_page(&first, 1, &human(), None, ids).unwrap();
        drop(pages);
        let target = dir.path().join("copy");
        crate::copy::duplicate(&source, &target, name.map(str::to_owned), None, ids).unwrap();
        let copy = ProjectPages::open(&target, None).unwrap();
        assert!(!copy.can_undo(), "a copy starts with an empty history");
        assert_eq!(copy.pages()[1], copy.root_id().clone());
        copy.pages()
            .iter()
            .map(|page| copy.page_document(page).unwrap().name)
            .collect::<Vec<_>>()
    };
    let some = |name: &str| Some(name.to_owned());
    let back = some("Back cover");
    assert_eq!(
        names(Some("Poster"), Some("Flyer")),
        [some("Flyer"), some("Flyer"), None, back.clone()]
    );
    assert_eq!(
        names(Some("Poster"), None),
        [some("Poster"), some("Poster"), None, back.clone()]
    );
    // Without a name in the source, only the root page gets one, as before.
    assert_eq!(
        names(None, Some("Flyer")),
        [None, some("Flyer"), None, back]
    );
}

// --- a page folder with the document of another page -------------------------

/// Each file under `dir`, but not the lock, with its content.
fn files_in(dir: &Path) -> std::collections::BTreeMap<PathBuf, Vec<u8>> {
    let mut found = std::collections::BTreeMap::new();
    for entry in std::fs::read_dir(dir).unwrap() {
        let path = entry.unwrap().path();
        if path.is_dir() {
            found.extend(files_in(&path));
        } else if path.file_name().unwrap() != crate::session::LOCK_FILE {
            found.insert(path.clone(), std::fs::read(&path).unwrap());
        }
    }
    found
}

fn assert_wrong_document(error: PagesError, asked: &DocumentId, other: &DocumentId, what: &str) {
    let inner = match error {
        PagesError::Session(SessionError::Storage(StorageError::Pages(inner)))
        | PagesError::Storage(StorageError::Pages(inner)) => *inner,
        direct => direct,
    };
    assert!(
        matches!(&inner, PagesError::WrongDocument { page, found } if page == asked && found == other),
        "{what}: {inner:?}"
    );
}

/// `run` changes no file of the project.
fn writes_nothing(dir: &Path, what: &str, run: impl FnOnce()) {
    let before = files_in(dir);
    run();
    let after = files_in(dir);
    let changed: Vec<&PathBuf> = (after.keys().chain(before.keys()))
        .filter(|path| after.get(*path) != before.get(*path))
        .collect();
    assert!(changed.is_empty(), "{what} wrote {changed:?}");
}

/// Each read and each edit of `asked` refuses, and no file changes.
fn refuses_the_document_of(dir: &Path, root: &DocumentId, asked: &DocumentId, other: &DocumentId) {
    let is_refused = |error, what| assert_wrong_document(error, asked, other, what);
    writes_nothing(dir, "a refusal", || {
        let mut pages = ProjectPages::open(dir, None).unwrap();
        is_refused(pages.page_document(asked).unwrap_err(), "read");
        is_refused(pages.page_at_revision(asked).unwrap_err(), "revision");
        is_refused(
            pages
                .apply(asked, &rect(1.0), &human(), None, None, &mut UlidIdSource)
                .unwrap_err(),
            "edit",
        );
        drop(pages);
        let root_document = Session::open_read_only(dir).unwrap().document().clone();
        assert_eq!(&root_document.id, root);
        is_refused(
            read_page_document(dir, &root_document, asked).unwrap_err(),
            "read without the lock",
        );
    });
}

#[test]
fn a_page_folder_with_the_document_of_another_page_is_refused() {
    let dir = tempfile::tempdir().unwrap();
    let (root, asked, other) = three_page_project(dir.path());
    let [to, from] = [&asked, &other].map(|page| page_dir(dir.path(), page));
    let kept = std::fs::read(to.join(DOCUMENT_FILE)).unwrap();
    std::fs::copy(from.join(DOCUMENT_FILE), to.join(DOCUMENT_FILE)).unwrap();
    refuses_the_document_of(dir.path(), &root, &asked, &other);

    // The page is as before when its document is back.
    std::fs::write(to.join(DOCUMENT_FILE), kept).unwrap();
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    add_rect(&mut pages, &asked, 1.0);
    assert_eq!(pages.page_document(&asked).unwrap().id, asked);
}

#[test]
fn a_page_with_the_history_of_another_page_is_not_rebuilt_from_it() {
    let dir = tempfile::tempdir().unwrap();
    let (root, asked, other) = three_page_project(dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    // One step more than the project journal knows for `asked`, as after an
    // interruption: the open must not take it for a step of that page.
    for x in [1.0, 2.0] {
        add_rect(&mut pages, &other, x);
    }
    drop(pages);
    // An open writes the position of the last edits in `pages.json`.
    drop(ProjectPages::open(dir.path(), None).unwrap());
    // The history is newer than the document of the page, so a read rebuilds.
    let [to, from] =
        [&asked, &other].map(|page| page_dir(dir.path(), page).join(crate::history::HISTORY_DIR));
    std::fs::remove_dir_all(&to).unwrap();
    for (path, bytes) in files_in(&from) {
        let copy = to.join(path.strip_prefix(&from).unwrap());
        std::fs::create_dir_all(copy.parent().unwrap()).unwrap();
        std::fs::write(copy, bytes).unwrap();
    }
    refuses_the_document_of(dir.path(), &root, &asked, &other);
}

/// The files of the snapshot at `position` in the history of a page: the
/// snapshot, and the file that ties it to the journal.
fn snapshot_files(page: &Path, position: u64) -> [PathBuf; 2] {
    let dir = page
        .join(crate::history::HISTORY_DIR)
        .join(crate::history::SNAPSHOTS_DIR);
    [
        dir.join(format!("{position:012}.json")),
        dir.join(format!("{position:012}.association.json")),
    ]
}

/// Puts the first snapshot of the page in `from`, with its association,
/// into the history of the page in `to`.
fn take_first_snapshot(from: &Path, to: &Path) {
    for (from, to) in snapshot_files(from, 0).iter().zip(&snapshot_files(to, 0)) {
        std::fs::copy(from, to).unwrap();
    }
}

/// A project with a root page and two blank pages.
fn blank_pages(dir: &Path) -> (DocumentId, DocumentId, DocumentId) {
    let (root, second) = two_pages(dir);
    let mut pages = ProjectPages::open(dir, None).unwrap();
    let third = pages
        .insert_blank(2, 100.0, 100.0, &human(), None, &mut UlidIdSource)
        .unwrap();
    (root, second, third)
}

fn undo(pages: &mut ProjectPages) -> Result<TransactionId, PagesError> {
    pages.undo(&human(), None, &mut UlidIdSource)
}

fn redo(pages: &mut ProjectPages) -> Result<TransactionId, PagesError> {
    pages.redo(&human(), None, &mut UlidIdSource)
}

#[test]
fn undo_and_redo_refuse_a_snapshot_of_another_page() {
    for on_root in [false, true] {
        let dir = tempfile::tempdir().unwrap();
        let (root, second, other) = blank_pages(dir.path());
        let asked = if on_root { root } else { second };
        let folder = |page: &DocumentId| match on_root && *page == asked {
            true => dir.path().to_path_buf(),
            false => page_dir(dir.path(), page),
        };
        let own = snapshot_files(&folder(&asked), 0).map(|file| std::fs::read(file).unwrap());
        let mut pages = ProjectPages::open(dir.path(), None).unwrap();
        add_rect(&mut pages, &asked, 1.0);
        drop(pages);
        drop(ProjectPages::open(dir.path(), None).unwrap());
        let edited = files_in(dir.path());

        // The undo goes back to the first state of the page.
        take_first_snapshot(&folder(&other), &folder(&asked));
        writes_nothing(dir.path(), "a refused undo", || {
            let mut pages = ProjectPages::open(dir.path(), None).unwrap();
            assert_wrong_document(undo(&mut pages).unwrap_err(), &asked, &other, "undo");
            // The open session is as before too.
            assert_eq!(layer_count(&pages, &asked), 1);
            assert_wrong_document(undo(&mut pages).unwrap_err(), &asked, &other, "undo again");
        });

        // With its own snapshot back, the same undo works.
        for (file, bytes) in snapshot_files(&folder(&asked), 0).iter().zip(&own) {
            std::fs::write(file, bytes).unwrap();
        }
        assert!(files_in(dir.path()) == edited);
        let mut pages = ProjectPages::open(dir.path(), None).unwrap();
        undo(&mut pages).unwrap();
        assert_eq!(layer_count(&pages, &asked), 0);
        drop(pages);
        drop(ProjectPages::open(dir.path(), None).unwrap());

        // The redo reads the snapshot at its target.
        let [snapshot, association] = snapshot_files(&folder(&asked), 1);
        let kept = [&snapshot, &association].map(|file| std::fs::read(file).unwrap());
        std::fs::copy(&snapshot_files(&folder(&other), 0)[0], &snapshot).unwrap();
        writes_nothing(dir.path(), "a refused redo", || {
            let mut pages = ProjectPages::open(dir.path(), None).unwrap();
            assert_wrong_document(redo(&mut pages).unwrap_err(), &asked, &other, "redo");
            assert_eq!(layer_count(&pages, &asked), 0);
        });
        // Without that snapshot it replays the step on the first one.
        std::fs::remove_file(&snapshot).unwrap();
        std::fs::remove_file(&association).unwrap();
        take_first_snapshot(&folder(&other), &folder(&asked));
        writes_nothing(dir.path(), "a refused replay", || {
            let mut pages = ProjectPages::open(dir.path(), None).unwrap();
            assert_wrong_document(redo(&mut pages).unwrap_err(), &asked, &other, "replay");
        });

        for (file, bytes) in snapshot_files(&folder(&asked), 0).iter().zip(&own) {
            std::fs::write(file, bytes).unwrap();
        }
        for (file, bytes) in [&snapshot, &association].iter().zip(&kept) {
            std::fs::write(file, bytes).unwrap();
        }
        let mut pages = ProjectPages::open(dir.path(), None).unwrap();
        redo(&mut pages).unwrap();
        assert_eq!(layer_count(&pages, &asked), 1);
        assert_eq!(pages.page_document(&asked).unwrap().id, asked);
    }
}

#[test]
fn an_interrupted_undo_is_not_completed_from_another_page() {
    let dir = tempfile::tempdir().unwrap();
    let (root, asked, other) = blank_pages(dir.path());
    let folder = page_dir(dir.path(), &asked);
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    add_rect(&mut pages, &asked, 1.0);
    let edited = std::fs::read(folder.join(DOCUMENT_FILE)).unwrap();
    undo(&mut pages).unwrap();
    drop(pages);
    drop(ProjectPages::open(dir.path(), None).unwrap());
    // The save after the undo did not finish, and the state it goes to is
    // the one of another page.
    std::fs::write(folder.join(DOCUMENT_FILE), edited).unwrap();
    take_first_snapshot(&page_dir(dir.path(), &other), &folder);
    refuses_the_document_of(dir.path(), &root, &asked, &other);
}

/// Puts back the `document.json` from before the newest edit of the root
/// page, and removes the snapshot of that edit: the edit is in the journal,
/// and its save did not finish. The next open rebuilds the page.
fn interrupt_root_save(dir: &Path, before: &[u8]) {
    std::fs::write(dir.join(DOCUMENT_FILE), before).unwrap();
    for file in snapshot_files(dir, 1) {
        std::fs::remove_file(file).unwrap();
    }
}

/// The page list says which document the root page is. Without it, the
/// document of the root page says so.
#[test]
fn a_root_page_without_a_page_list_is_not_rebuilt_from_another_page() {
    for index in [None, Some("{"), Some("")] {
        for damaged in [true, false] {
            let what = format!("{index:?}, damaged: {damaged}");
            let dir = tempfile::tempdir().unwrap();
            let (root, second, other) = blank_pages(dir.path());
            let mut pages = ProjectPages::open(dir.path(), None).unwrap();
            let before = std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap();
            add_rect(&mut pages, &root, 1.0);
            drop(pages);
            interrupt_root_save(dir.path(), &before);
            let list = dir.path().join(PAGE_INDEX_FILE);
            let kept = std::fs::read(&list).unwrap();
            match index {
                Some(text) => std::fs::write(&list, text).unwrap(),
                None => std::fs::remove_file(&list).unwrap(),
            }
            if damaged {
                take_first_snapshot(&page_dir(dir.path(), &other), dir.path());
                writes_nothing(dir.path(), &what, || {
                    let error = ProjectPages::open(dir.path(), None).unwrap_err();
                    assert_wrong_document(error, &root, &other, &what);
                    let error = Session::open_read_only(dir.path()).unwrap_err();
                    assert_wrong_document(error.into(), &root, &other, &what);
                });
                continue;
            }
            // The same interruption in a healthy project is repaired.
            assert_eq!(Session::open(dir.path(), None).unwrap().document().id, root);
            if index.is_some() {
                assert!(ProjectPages::open(dir.path(), None).is_err(), "{what}");
                std::fs::write(&list, kept).unwrap();
            }
            let mut pages = ProjectPages::open(dir.path(), None).unwrap();
            assert_eq!(pages.pages(), [&root, &second, &other].map(Clone::clone));
            assert_eq!(layer_count(&pages, &root), 1, "{what}");
            undo(&mut pages).unwrap();
            assert_eq!(layer_count(&pages, &root), 0, "{what}");
        }
    }
}

/// A project gets its page list while it is open.
#[test]
fn the_first_page_list_names_the_root_page_for_the_open_session() {
    let dir = tempfile::tempdir().unwrap();
    let root = single_page(dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let other = pages
        .insert_blank(1, 100.0, 100.0, &human(), None, &mut UlidIdSource)
        .unwrap();
    add_rect(&mut pages, &root, 1.0);
    take_first_snapshot(&page_dir(dir.path(), &other), dir.path());
    writes_nothing(dir.path(), "a refused undo", || {
        assert_wrong_document(undo(&mut pages).unwrap_err(), &root, &other, "undo");
    });
    assert_eq!(pages.page_document(&root).unwrap().id, root);
    assert_eq!(layer_count(&pages, &root), 1);
}

/// Opens a project, and undoes and redoes its newest edit of the root page.
fn opens_and_steps(dir: &Path, root: &DocumentId, layers: usize) {
    let mut pages = ProjectPages::open(dir, None).unwrap();
    assert_eq!(pages.page_document(root).unwrap().id, *root);
    assert_eq!(layer_count(&pages, root), layers);
    undo(&mut pages).unwrap();
    assert_eq!(layer_count(&pages, root), layers - 1);
    redo(&mut pages).unwrap();
    assert_eq!(layer_count(&pages, root), layers);
}

#[test]
fn each_healthy_project_opens_and_keeps_its_steps() {
    let copied = crate::copy::ExportCopyOptions {
        history: true,
        ..Default::default()
    };
    for paged in [false, true] {
        let dir = tempfile::tempdir().unwrap();
        let root = if paged {
            blank_pages(dir.path()).0
        } else {
            single_page(dir.path())
        };
        let before = std::fs::read(dir.path().join(DOCUMENT_FILE)).unwrap();
        // A build before 1.17.1 edits the root page only.
        let mut session = Session::open(dir.path(), None).unwrap();
        session
            .apply(&rect(1.0), &human(), None, None, &mut UlidIdSource)
            .unwrap();
        drop(session);
        interrupt_root_save(dir.path(), &before);
        opens_and_steps(dir.path(), &root, 1);
        assert_eq!(dir.path().join(PAGE_INDEX_FILE).exists(), paged);

        let parent = tempfile::tempdir().unwrap();
        let copy = parent.path().join("copy");
        crate::copy::export_copy(dir.path(), &copy, copied).unwrap();
        opens_and_steps(&copy, &root, 1);

        // A duplicate has a new id, and a history of its own.
        let twin = parent.path().join("twin");
        crate::copy::duplicate(dir.path(), &twin, None, None, &mut UlidIdSource).unwrap();
        let mut pages = ProjectPages::open(&twin, None).unwrap();
        let id = pages.root_session().document().id.clone();
        assert_ne!(id, root);
        add_rect(&mut pages, &id, 9.0);
        drop(pages);
        opens_and_steps(&twin, &id, 2);
    }
}

/// A person can put another document into a project with one page. An undo
/// goes back to that document, and never further.
#[test]
fn a_document_that_a_person_put_in_place_is_the_start_of_its_steps() {
    let dir = tempfile::tempdir().unwrap();
    let old = single_page(dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    add_rect(&mut pages, &old, 1.0);
    drop(pages);
    let mut document = Document::new(&mut UlidIdSource, 300.0, 200.0);
    document.version = 1;
    let new = document.id.clone();
    storage::save(&document, dir.path()).unwrap();

    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    add_rect(&mut pages, &new, 2.0);
    drop(pages);
    opens_and_steps(dir.path(), &new, 1);
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    undo(&mut pages).unwrap();
    assert_eq!(pages.page_document(&new).unwrap().canvas.width, 300.0);
    writes_nothing(dir.path(), "an undo behind the new document", || {
        assert_wrong_document(undo(&mut pages).unwrap_err(), &new, &old, "undo");
    });
}

// --- the revision of a page ----------------------------------------------

/// The revisions that a page had, for a test that none of them comes back.
struct Revisions {
    page: DocumentId,
    seen: Vec<(String, Document)>,
}

impl Revisions {
    fn of(page: &DocumentId) -> Self {
        Self {
            page: page.clone(),
            seen: Vec::new(),
        }
    }

    /// The page has a revision that it never had before.
    fn is_new<R: BorrowMut<Session>>(&mut self, pages: &ProjectPages<R>, what: &str) {
        let (document, revision) = pages.page_at_revision(&self.page).unwrap();
        assert!(
            self.seen.iter().all(|(old, _)| *old != revision),
            "{what}: {revision} came back"
        );
        self.seen.push((revision, document));
    }

    /// The page has its last revision, and the content of that revision.
    fn is_same<R: BorrowMut<Session>>(&self, pages: &ProjectPages<R>, what: &str) {
        let now = pages.page_at_revision(&self.page).unwrap();
        let (last, document) = self.seen.last().unwrap();
        assert_eq!(now.0.layers, document.layers, "{what}: the content");
        assert_eq!(now.1, *last, "{what}: the revision");
    }
}

#[test]
fn a_page_revision_never_comes_back() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    for page in [&root, &second] {
        let mut pages = ProjectPages::open(dir.path(), None).unwrap();
        let mut revisions = Revisions::of(page);
        // The second page has no entry in its history yet.
        revisions.is_new(&pages, "the first state");
        for x in [1.0, 2.0] {
            add_rect(&mut pages, page, x);
            revisions.is_new(&pages, "an edit");
        }
        pages.undo(&human(), None, &mut UlidIdSource).unwrap();
        revisions.is_new(&pages, "an undo");
        pages.redo(&human(), None, &mut UlidIdSource).unwrap();
        revisions.is_new(&pages, "a redo");
        for x in [3.0, 4.0] {
            pages.undo(&human(), None, &mut UlidIdSource).unwrap();
            revisions.is_new(&pages, "an undo before other content");
            add_rect(&mut pages, page, x);
            revisions.is_new(&pages, "other content at the same version");
        }
        let versions: Vec<u64> = revisions.seen.iter().map(|(_, doc)| doc.version).collect();
        assert_eq!(
            versions[2..],
            [2, 1, 2, 1, 2, 1, 2],
            "the versions do come back"
        );

        pages
            .import_asset(page, &photo("hero.png"), &mut UlidIdSource)
            .unwrap();
        revisions.is_new(&pages, "a registered asset");
        drop(pages);
        let pages = ProjectPages::open(dir.path(), None).unwrap();
        revisions.is_same(&pages, "a new open");
    }
}

#[test]
fn an_edit_of_another_page_keeps_the_revision() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    for (page, other) in [(&root, &second), (&second, &root)] {
        let mut revisions = Revisions::of(page);
        revisions.is_new(&pages, "the first state");
        add_rect(&mut pages, other, 5.0);
        revisions.is_same(&pages, "an edit of the other page");
    }
    // The page list is in the file of the root page, but it is not content.
    let mut revisions = Revisions::of(&root);
    revisions.is_new(&pages, "before a new page");
    pages
        .insert_blank(2, 100.0, 100.0, &human(), None, &mut UlidIdSource)
        .unwrap();
    revisions.is_same(&pages, "a new page");
}

#[test]
fn an_interrupted_write_has_the_revision_of_the_completed_write() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    add_rect(&mut pages, &root, 1.0);
    add_rect(&mut pages, &second, 1.0);
    for (page, folder) in [
        (&second, page_dir(dir.path(), &second)),
        (&root, dir.path().to_path_buf()),
    ] {
        for undo in [false, true] {
            let mut revisions = Revisions::of(page);
            revisions.is_new(&pages, "before the write");
            let file = folder.join(DOCUMENT_FILE);
            let before = std::fs::read(&file).unwrap();
            if undo {
                pages.undo(&human(), None, &mut UlidIdSource).unwrap();
            } else {
                add_rect(&mut pages, page, 2.0);
            }
            revisions.is_new(&pages, "the write");
            // The journal has the entry, and the save did not finish.
            std::fs::write(&file, before).unwrap();
            if *page == second {
                revisions.is_same(&pages, "a read before the repair");
            }
            drop(pages);
            pages = ProjectPages::open(dir.path(), None).unwrap();
            revisions.is_same(&pages, "the repaired write");
        }
    }
}

#[test]
fn a_torn_journal_line_does_not_bring_a_page_revision_back() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    add_rect(&mut pages, &second, 1.0);
    let mut revisions = Revisions::of(&second);
    revisions.is_new(&pages, "before the torn line");
    let journal = page_dir(dir.path(), &second)
        .join(crate::history::HISTORY_DIR)
        .join(crate::history::JOURNAL_FILE);
    let mut file = std::fs::OpenOptions::new()
        .append(true)
        .open(journal)
        .unwrap();
    file.write_all(b"{\"transaction\":\"txn_").unwrap();
    revisions.is_same(&pages, "a line that was never committed");
    pages.undo(&human(), None, &mut UlidIdSource).unwrap();
    revisions.is_new(&pages, "an undo after the torn line");
    add_rect(&mut pages, &second, 2.0);
    revisions.is_new(&pages, "an edit after the torn line");
}

#[test]
fn an_edit_of_the_file_by_hand_gives_a_new_page_revision() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    add_rect(&mut pages, &second, 1.0);
    let mut revisions = Revisions::of(&second);
    revisions.is_new(&pages, "before the edit by hand");
    let file = page_dir(dir.path(), &second).join(DOCUMENT_FILE);
    let text = std::fs::read_to_string(&file).unwrap();
    std::fs::write(&file, text.replace("#3366cc", "#cc3366")).unwrap();
    revisions.is_new(&pages, "the edit by hand");
}

/// A folder that is not free gives a typed reason. The message names the
/// folder. It does not send the person to `unlock`, and it does not name the
/// internal files, which a person could then remove.
#[test]
fn a_folder_that_is_not_free_says_why_without_an_internal_file_name() {
    use crate::storage::FolderNotFree;
    let source = tempfile::tempdir().unwrap();
    single_page(source.path());
    let other = r#"{"pid":1,"host":"elsewhere"}"#;
    for (found, reason) in [
        (vec![DOCUMENT_FILE], FolderNotFree::Project),
        (vec!["history/journal.jsonl"], FolderNotFree::Leftovers),
        (vec![".assemblash-copy/a"], FolderNotFree::UnfinishedCopy),
        (
            vec![".assemblash-copy/a", crate::session::LOCK_FILE],
            FolderNotFree::UnfinishedCopy,
        ),
        (vec![crate::session::LOCK_FILE], FolderNotFree::Claimed),
    ] {
        let scratch = tempfile::tempdir().unwrap();
        let target = scratch.path().join("poster");
        for name in &found {
            let path = target.join(name);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            std::fs::write(path, other).unwrap();
        }
        let document = Document::new(&mut UlidIdSource, 10.0, 10.0);
        let created = match Session::create(&target, document, None) {
            Err(crate::SessionError::Storage(error)) => error,
            other => panic!("{found:?}: {other:?}"),
        };
        let copied =
            match crate::copy::duplicate(source.path(), &target, None, None, &mut UlidIdSource) {
                Err(crate::SessionError::Storage(error)) => error,
                other => panic!("{found:?}: {other:?}"),
            };
        for error in [created, copied] {
            let text = error.to_string();
            assert!(
                matches!(&error, StorageError::FolderNotFree { folder, reason: found }
                    if *folder == target && *found == reason),
                "{found:?}: {error:?}"
            );
            assert!(text.contains("poster"), "{text}");
            for hidden in [".assemblash", "unlock", "another process"] {
                assert!(!text.contains(hidden), "{text}");
            }
        }
        for name in &found {
            assert_eq!(std::fs::read_to_string(target.join(name)).unwrap(), other);
        }
    }
}

/// Removes the block that a failure test put in the place of a file.
struct Block(PathBuf);

impl Block {
    fn at(path: PathBuf) -> Self {
        std::fs::create_dir(&path).unwrap();
        Self(path)
    }

    fn instead_of(path: &Path) -> (Self, Vec<u8>) {
        let bytes = std::fs::read(path).unwrap();
        std::fs::remove_file(path).unwrap();
        (Self::at(path.to_path_buf()), bytes)
    }
}

impl Drop for Block {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir(&self.0);
    }
}

#[test]
fn a_page_change_whose_index_cannot_be_written_is_refused() {
    let dir = tempfile::tempdir().unwrap();
    single_page(dir.path());
    let mut one = ProjectPages::open(dir.path(), None).unwrap();
    let before = one.pages();
    let block = Block::at(dir.path().join("pages.json.tmp"));
    one.insert_blank(1, 40.0, 30.0, &human(), None, &mut UlidIdSource)
        .unwrap_err();
    assert!(one.index.is_none() && one.pages() == before);
    drop(block);
    drop(one);
    let mut one = ProjectPages::open(dir.path(), None).unwrap();
    assert_eq!(one.pages(), before);
    one.insert_blank(1, 40.0, 30.0, &human(), None, &mut UlidIdSource)
        .unwrap();

    // The same with a project that has a journal, for a page and its undo.
    let two = one.pages();
    let block = Block::at(dir.path().join("pages.json.tmp"));
    one.insert_blank(2, 40.0, 30.0, &human(), None, &mut UlidIdSource)
        .unwrap_err();
    one.undo(&human(), None, &mut UlidIdSource).unwrap_err();
    assert_eq!(one.pages(), two);
    drop(block);
    drop(one);
    let mut one = ProjectPages::open(dir.path(), None).unwrap();
    assert_eq!(one.pages(), two);
    one.undo(&human(), None, &mut UlidIdSource).unwrap();
    assert_eq!(one.pages(), before);
}

#[test]
fn a_page_step_without_its_project_entry_stands_and_can_be_undone() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    let journal = dir.path().join(PAGES_DIR).join(PAGE_JOURNAL_FILE);
    for page in [&root, &second] {
        for reopen in [false, true] {
            let mut pages = ProjectPages::open(dir.path(), None).unwrap();
            let (block, bytes) = Block::instead_of(&journal);
            add_rect(&mut pages, page, 1.0);
            assert_eq!(layer_count(&pages, page), 1);
            // Not one more step before the journal is correct again.
            pages.undo(&human(), None, &mut UlidIdSource).unwrap_err();
            assert_eq!(layer_count(&pages, page), 1);
            drop(block);
            std::fs::write(&journal, bytes).unwrap();
            if reopen {
                drop(pages);
                pages = ProjectPages::open(dir.path(), None).unwrap();
            }
            add_rect(&mut pages, page, 2.0);
            let (block, bytes) = Block::instead_of(&journal);
            pages.undo(&human(), None, &mut UlidIdSource).unwrap();
            assert_eq!(layer_count(&pages, page), 1);
            drop(block);
            std::fs::write(&journal, bytes).unwrap();
            if reopen {
                drop(pages);
                pages = ProjectPages::open(dir.path(), None).unwrap();
            }
            pages.redo(&human(), None, &mut UlidIdSource).unwrap();
            assert_eq!(layer_count(&pages, page), 2);
            for left in [1, 0] {
                pages.undo(&human(), None, &mut UlidIdSource).unwrap();
                assert_eq!(layer_count(&pages, page), left);
            }
        }
    }
}

// --- the name of a step (1.17.7) --------------------------------------------

/// The steps that an older build or an interruption left are adopted. Each
/// keeps the transaction that its writer answered with.
#[test]
fn an_adopted_step_keeps_its_transaction() {
    let dir = tempfile::tempdir().unwrap();
    let (root, second) = two_pages(dir.path());
    let ids = &mut UlidIdSource;
    let transaction = {
        // A build without pages edits `document.json`.
        let mut session = Session::open(dir.path(), None).unwrap();
        let (_, transaction) = session
            .apply(&rect(1.0), &agent(), None, None, ids)
            .unwrap();
        transaction
    };
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    let step = pages.next_steps().0.unwrap();
    assert_eq!(step.transaction, transaction);
    assert_eq!(step.page, Some(root));
    assert_eq!(step.operation.as_deref(), Some("create"));
    pages.check_step(true, transaction.as_str()).unwrap();

    add_rect(&mut pages, &second, 1.0);
    let (undo, redo) = pages.next_steps();
    let edit = undo.unwrap();
    assert_eq!((edit.page.as_ref(), redo), (Some(&second), None));
    assert!(matches!(
        pages.check_step(true, transaction.as_str()),
        Err(PagesError::StepChanged { actual: Some(actual), .. }) if *actual == edit
    ));
    assert!(matches!(
        pages.check_step(false, transaction.as_str()),
        Err(PagesError::StepChanged { actual: None, .. })
    ));
    pages.undo(&human(), None, ids).unwrap();
    let (undo, redo) = pages.next_steps();
    assert_eq!(undo.unwrap().transaction, transaction);
    assert_eq!(redo.unwrap(), edit);
    pages.check_step(false, edit.transaction.as_str()).unwrap();
}

/// A step whose page history cannot be read still has its name and page.
#[test]
fn a_step_without_a_readable_history_has_a_name() {
    let dir = tempfile::tempdir().unwrap();
    let (_, second) = two_pages(dir.path());
    let mut pages = ProjectPages::open(dir.path(), None).unwrap();
    add_rect(&mut pages, &second, 1.0);
    let whole = pages.next_steps().0.unwrap();
    let history = page_dir(dir.path(), &second).join("history");
    std::fs::rename(&history, history.with_extension("away")).unwrap();
    std::fs::write(&history, "not a folder").unwrap();
    let step = pages.next_steps().0.unwrap();
    assert_eq!(step.operation, None);
    assert_eq!(
        (step.transaction, step.page),
        (whole.transaction, whole.page)
    );
}
