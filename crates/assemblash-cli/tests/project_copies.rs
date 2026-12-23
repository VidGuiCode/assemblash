//! Project copies (1.16.0), through the shipped binary.
//!
//! * `assemblash new <P> --from <SOURCE>`: a new project with fresh ids and an
//!   empty history that exports the same PNG as its source, apart from the
//!   document id.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};
use std::process::Command;

use serde_json::Value;

fn binary() -> &'static str {
    env!("CARGO_BIN_EXE_assemblash")
}

#[track_caller]
fn run(args: &[&str]) -> String {
    let output = Command::new(binary())
        .args(args)
        .output()
        .expect("the binary runs");
    assert!(
        output.status.success(),
        "assemblash {args:?} failed: {}",
        String::from_utf8_lossy(&output.stderr)
    );
    String::from_utf8(output.stdout).expect("stdout is UTF-8")
}

fn document(project: &Path) -> Value {
    serde_json::from_str(&std::fs::read_to_string(project.join("document.json")).unwrap()).unwrap()
}

/// Every layer id in the document, depth first.
fn layer_ids(document: &Value) -> Vec<String> {
    fn walk(layers: &Value, out: &mut Vec<String>) {
        for layer in layers.as_array().into_iter().flatten() {
            out.push(layer["id"].as_str().unwrap().to_owned());
            walk(&layer["children"], out);
        }
    }
    let mut out = Vec::new();
    walk(&document["layers"], &mut out);
    out
}

/// A project with a rectangle and an SVG asset layer, changed twice so its
/// history is not empty.
fn source_project(scratch: &Path) -> PathBuf {
    let project = scratch.join("p1");
    let project_arg = project.to_str().unwrap();
    run(&[
        "new",
        project_arg,
        "--width",
        "120",
        "--height",
        "80",
        "--background",
        "#f0e0d0",
        "--name",
        "Source",
    ]);
    run(&[
        "add-rect",
        project_arg,
        "--x",
        "10",
        "--y",
        "10",
        "--width",
        "50",
        "--height",
        "30",
    ]);
    let svg = scratch.join("mark.svg");
    std::fs::write(
        &svg,
        "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\">\
         <circle cx=\"10\" cy=\"10\" r=\"9\" fill=\"#1060c0\"/></svg>",
    )
    .unwrap();
    run(&[
        "add-svg",
        project_arg,
        svg.to_str().unwrap(),
        "--x",
        "70",
        "--y",
        "20",
        "--width",
        "40",
        "--height",
        "40",
    ]);
    project
}

/// The chunks of a PNG, without the `assemblash:documentId` text chunk.
fn chunks_without_document_id(png: &[u8]) -> Vec<&[u8]> {
    let mut chunks = Vec::new();
    let mut rest = &png[8..];
    while rest.len() >= 12 {
        let length = u32::from_be_bytes(rest[..4].try_into().unwrap()) as usize;
        let chunk = &rest[..12 + length];
        let is_document_id =
            &chunk[4..8] == b"tEXt" && chunk[8..].starts_with(b"assemblash:documentId\0");
        if !is_document_id {
            chunks.push(chunk);
        }
        rest = &rest[12 + length..];
    }
    chunks
}

fn export_png(project: &Path, out: &Path) -> Vec<u8> {
    run(&["export", project.to_str().unwrap(), out.to_str().unwrap()]);
    std::fs::read(out).unwrap()
}

#[test]
fn new_from_a_project_renders_the_same_with_fresh_ids_and_no_history() {
    let scratch = tempfile::tempdir().unwrap();
    let source = source_project(scratch.path());
    let copy = scratch.path().join("p2");

    let printed = run(&[
        "new",
        copy.to_str().unwrap(),
        "--from",
        source.to_str().unwrap(),
    ]);
    let source_document = document(&source);
    let copy_document = document(&copy);
    assert_eq!(printed.trim(), copy_document["id"].as_str().unwrap());
    assert_ne!(copy_document["id"], source_document["id"]);
    assert_eq!(copy_document["name"], "Source");
    assert_eq!(copy_document["version"], 0);

    // Fresh layer and asset ids, none shared with the source.
    let source_layers = layer_ids(&source_document);
    let copy_layers = layer_ids(&copy_document);
    assert_eq!(copy_layers.len(), source_layers.len());
    for id in &copy_layers {
        assert!(!source_layers.contains(id), "{id} is in both projects");
    }
    let source_asset = &source_document["assets"][0];
    let copy_asset = &copy_document["assets"][0];
    assert_ne!(copy_asset["id"], source_asset["id"]);
    assert_eq!(copy_asset["hash"], source_asset["hash"]);
    assert!(copy
        .join("assets")
        .join(copy_asset["path"].as_str().unwrap())
        .is_file());
    // The SVG layer draws the copy's own asset.
    let svg_layer = copy_document["layers"]
        .as_array()
        .unwrap()
        .iter()
        .find(|layer| layer["type"] == "svg")
        .unwrap();
    assert_eq!(svg_layer["asset"], copy_asset["id"]);

    // An empty history: nothing to undo, and the source's steps are not there.
    assert!(!run(&["history", source.to_str().unwrap()]).starts_with("position 0 of 0"));
    assert_eq!(
        run(&["history", copy.to_str().unwrap()]).trim(),
        "position 0 of 0"
    );
    let refused = Command::new(binary())
        .args(["undo", copy.to_str().unwrap()])
        .output()
        .unwrap();
    assert!(!refused.status.success(), "a new copy has nothing to undo");

    // The same PNG apart from the document id. Every PNG export records the
    // document id in one text chunk, and the copy has a new document id, so
    // that chunk is the one difference; every other byte is the same.
    let from_source = export_png(&source, &scratch.path().join("source.png"));
    let from_copy = export_png(&copy, &scratch.path().join("copy.png"));
    assert_ne!(from_copy, from_source, "the document id chunk differs");
    assert_eq!(
        chunks_without_document_id(&from_copy),
        chunks_without_document_id(&from_source),
        "the copy renders differently"
    );

    // A taken target is refused, and the source is unchanged.
    let before = std::fs::read(source.join("document.json")).unwrap();
    let taken = Command::new(binary())
        .args(["new", copy.to_str().unwrap(), "--from"])
        .arg(&source)
        .output()
        .unwrap();
    assert!(!taken.status.success());
    assert_eq!(std::fs::read(source.join("document.json")).unwrap(), before);

    // --from does not combine with a canvas size.
    let mixed = Command::new(binary())
        .args(["new"])
        .arg(scratch.path().join("p3"))
        .args(["--width", "10", "--from"])
        .arg(&source)
        .output()
        .unwrap();
    assert!(!mixed.status.success());
    assert!(!scratch.path().join("p3").exists());
}

#[test]
fn project_export_writes_a_plain_copy_without_the_lock() {
    let scratch = tempfile::tempdir().unwrap();
    let source = source_project(scratch.path());
    // As if an editor had the project open.
    std::fs::write(source.join(".assemblash-lock"), "{}").unwrap();
    std::fs::create_dir_all(source.join("exports")).unwrap();
    std::fs::write(source.join("exports").join("old.png"), b"png").unwrap();

    let target = scratch.path().join("git").join("poster");
    let printed = run(&[
        "project",
        "export",
        source.to_str().unwrap(),
        "--to",
        target.to_str().unwrap(),
    ]);
    let source_document = document(&source);
    let asset = source_document["assets"][0]["path"].as_str().unwrap();
    assert_eq!(
        printed.lines().collect::<Vec<_>>(),
        ["assets/".to_owned() + asset, "document.json".to_owned()]
    );
    // The same project: the same bytes and the same ids.
    assert_eq!(
        std::fs::read(target.join("document.json")).unwrap(),
        std::fs::read(source.join("document.json")).unwrap()
    );
    assert!(!target.join(".assemblash-lock").exists());
    assert!(!target.join("exports").exists());
    assert!(!target.join("history").exists());
    // It opens and exports.
    let from_copy = export_png(&target, &scratch.path().join("copy.png"));
    let from_source = export_png(&source, &scratch.path().join("source.png"));
    assert_eq!(from_copy, from_source);

    // A folder that is not empty is refused.
    let refused = Command::new(binary())
        .args(["project", "export"])
        .arg(&source)
        .arg("--to")
        .arg(&target)
        .output()
        .unwrap();
    assert!(!refused.status.success());
    assert!(String::from_utf8_lossy(&refused.stderr).contains("not empty"));

    // --exports and --history add those folders.
    let full = scratch.path().join("full");
    let printed = run(&[
        "project",
        "export",
        source.to_str().unwrap(),
        "--to",
        full.to_str().unwrap(),
        "--exports",
        "--history",
    ]);
    assert!(
        printed.lines().any(|line| line == "exports/old.png"),
        "{printed}"
    );
    assert!(
        printed.lines().any(|line| line.starts_with("history/")),
        "{printed}"
    );
    assert!(!full.join(".assemblash-lock").exists());
    assert!(run(&["history", full.to_str().unwrap()]).trim() != "position 0 of 0");
}

#[test]
fn project_export_refuses_a_folder_inside_the_project_and_cleans_up_a_failure() {
    let scratch = tempfile::tempdir().unwrap();
    let source = source_project(scratch.path());
    std::fs::create_dir_all(source.join("exports")).unwrap();
    std::fs::write(source.join("exports").join("old.png"), b"png").unwrap();

    // A folder inside the project would copy itself with --exports.
    let inside = source.join("exports").join("snap");
    let refused = Command::new(binary())
        .args(["project", "export"])
        .arg(&source)
        .arg("--to")
        .arg(&inside)
        .arg("--exports")
        .output()
        .unwrap();
    assert!(!refused.status.success());
    assert!(String::from_utf8_lossy(&refused.stderr).contains("inside the project"));
    assert!(!inside.exists(), "the refused copy left a folder");

    // An asset that changed on disk fails the copy, and the target is gone,
    // so the next run is not refused as "not empty".
    let document = document(&source);
    let asset = source
        .join("assets")
        .join(document["assets"][0]["path"].as_str().unwrap());
    let original = std::fs::read(&asset).unwrap();
    std::fs::write(&asset, b"<svg xmlns=\"http://www.w3.org/2000/svg\"/>").unwrap();
    let target = scratch.path().join("out");
    let failed = Command::new(binary())
        .args(["project", "export"])
        .arg(&source)
        .arg("--to")
        .arg(&target)
        .output()
        .unwrap();
    assert!(!failed.status.success());
    assert!(!target.exists(), "a failed copy left a partial folder");

    std::fs::write(&asset, original).unwrap();
    run(&[
        "project",
        "export",
        source.to_str().unwrap(),
        "--to",
        target.to_str().unwrap(),
    ]);
    assert!(target.join("document.json").is_file());
}

/// A project with three pages, made through the core page API.
fn paged_project(scratch: &Path) -> (PathBuf, Vec<String>) {
    use assemblash_core::history::{Actor, ActorKind};
    use assemblash_core::ids::UlidIdSource;
    use assemblash_core::pages::ProjectPages;

    let project = source_project(scratch);
    let actor = Actor::named(ActorKind::Human, "test");
    let mut pages = ProjectPages::open(&project, None).unwrap();
    let root = pages.root_id().clone();
    let second = pages
        .insert_blank(1, 120.0, 80.0, &actor, None, &mut UlidIdSource)
        .unwrap();
    pages
        .duplicate_page(&root, &actor, None, &mut UlidIdSource)
        .unwrap();
    pages
        .move_page(&second, 0, &actor, None, &mut UlidIdSource)
        .unwrap();
    let order = pages
        .pages()
        .iter()
        .map(|p| p.as_str().to_owned())
        .collect();
    (project, order)
}

fn page_order(project: &Path) -> Vec<String> {
    let index: Value =
        serde_json::from_str(&std::fs::read_to_string(project.join("pages.json")).unwrap())
            .unwrap();
    index["pages"]
        .as_array()
        .unwrap()
        .iter()
        .map(|p| p.as_str().unwrap().to_owned())
        .collect()
}

#[test]
fn new_from_and_project_export_copy_every_page() {
    let scratch = tempfile::tempdir().unwrap();
    let (source, order) = paged_project(scratch.path());
    assert_eq!(order.len(), 3);

    let copy = scratch.path().join("copy");
    run(&[
        "new",
        copy.to_str().unwrap(),
        "--from",
        source.to_str().unwrap(),
    ]);
    let copied = page_order(&copy);
    assert_eq!(copied.len(), 3);
    for page in &copied {
        assert!(!order.contains(page), "the copy has fresh page ids");
    }
    // The root page keeps its place: second, after the moved page.
    let source_root = document(&source)["id"].as_str().unwrap().to_owned();
    let root = document(&copy)["id"].as_str().unwrap().to_owned();
    assert_eq!(order[1], source_root);
    assert_eq!(copied[1], root);
    for page in [&copied[0], &copied[2]] {
        assert!(copy
            .join("pages")
            .join(page)
            .join("document.json")
            .is_file());
    }
    assert_eq!(page_order(&source), order, "the source is unchanged");

    for history in [false, true] {
        let out = scratch.path().join(format!("export-{history}"));
        let mut args = vec![
            "project",
            "export",
            source.to_str().unwrap(),
            "--to",
            out.to_str().unwrap(),
        ];
        if history {
            args.push("--history");
        }
        let listed = run(&args);
        assert_eq!(page_order(&out), order);
        assert!(listed.contains("pages.json"), "{listed}");
        assert_eq!(
            out.join("pages/journal.jsonl").is_file(),
            history,
            "the project journal travels with --history only"
        );
    }
}

fn page_layer_ids(project: &Path, page: &str, root: &str) -> Vec<String> {
    if page == root {
        return layer_ids(&document(project));
    }
    let path = project.join("pages").join(page).join("document.json");
    layer_ids(&serde_json::from_str(&std::fs::read_to_string(path).unwrap()).unwrap())
}

#[test]
fn page_option_sends_edits_and_undo_through_the_project_pages() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, order) = paged_project(scratch.path());
    let project_arg = project.to_str().unwrap();
    let root = document(&project)["id"].as_str().unwrap().to_owned();
    let blank = order[0].clone();
    let root_before = page_layer_ids(&project, &root, &root);
    assert!(page_layer_ids(&project, &blank, &root).is_empty());

    let rect = [
        "add-rect",
        project_arg,
        "--x",
        "1",
        "--y",
        "1",
        "--width",
        "5",
        "--height",
        "5",
    ];
    let mut on_blank = rect.to_vec();
    on_blank.extend(["--page", blank.as_str()]);
    run(&on_blank);
    assert_eq!(page_layer_ids(&project, &blank, &root).len(), 1);
    assert_eq!(page_layer_ids(&project, &root, &root), root_before);

    // Without --page, an operation that names no layer goes to the root page.
    run(&rect);
    assert_eq!(
        page_layer_ids(&project, &root, &root).len(),
        root_before.len() + 1
    );

    // Undo steps back through the project, newest edit first, on any page.
    run(&["undo", project_arg]);
    assert_eq!(page_layer_ids(&project, &root, &root), root_before);
    assert_eq!(page_layer_ids(&project, &blank, &root).len(), 1);
    run(&["undo", project_arg]);
    assert!(page_layer_ids(&project, &blank, &root).is_empty());
    run(&["redo", project_arg]);
    assert_eq!(page_layer_ids(&project, &blank, &root).len(), 1);

    // An id that cannot name a page is refused before the project opens.
    let output = Command::new(binary())
        .args(["add-rect", project_arg, "--page", "../escape"])
        .output()
        .unwrap();
    assert_eq!(output.status.code(), Some(2));
    // A valid id that is not a page of the project is refused too.
    let output = Command::new(binary())
        .args([&rect[..], &["--page", "doc_NOSUCHPAGE"]].concat())
        .output()
        .unwrap();
    assert!(!output.status.success());
    assert!(
        String::from_utf8_lossy(&output.stderr).contains("doc_NOSUCHPAGE"),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
}

#[test]
fn page_commands_add_duplicate_move_remove_and_undo() {
    let scratch = tempfile::tempdir().unwrap();
    let project = source_project(scratch.path());
    let p = project.to_str().unwrap();
    let root = document(&project)["id"].as_str().unwrap().to_owned();

    let listed = run(&["page", "list", p]);
    assert_eq!(listed.trim(), format!("{root}\t120x80\troot"));

    let blank = run(&["page", "add", p, "--width", "300", "--height", "200"]);
    let blank = blank.trim().to_owned();
    assert_eq!(page_order(&project), vec![root.clone(), blank.clone()]);
    let copy = run(&["page", "duplicate", p, &root]).trim().to_owned();
    assert_eq!(
        page_order(&project),
        vec![root.clone(), copy.clone(), blank.clone()]
    );
    run(&["page", "move", p, &blank, "--to", "0"]);
    assert_eq!(
        page_order(&project),
        vec![blank.clone(), root.clone(), copy.clone()]
    );

    // Images as pages: one page per file, in order, one undo step.
    let image = scratch.path().join("photo.png");
    {
        let file = std::fs::File::create(&image).unwrap();
        let mut encoder = png::Encoder::new(file, 4, 3);
        encoder.set_color(png::ColorType::Rgba);
        encoder.set_depth(png::BitDepth::Eight);
        let mut writer = encoder.write_header().unwrap();
        writer.write_image_data(&[200; 4 * 4 * 3]).unwrap();
    }
    let image_arg = image.to_str().unwrap();
    let added = run(&["page", "add-images", p, image_arg, image_arg, "--at", "1"]);
    let added: Vec<&str> = added.lines().collect();
    assert_eq!(added.len(), 2);
    assert_eq!(page_order(&project)[1..3], [added[0], added[1]]);
    let listed = run(&["page", "list", p]);
    assert!(listed.contains(&format!("{}\t4x3", added[0])), "{listed}");
    run(&["undo", p]);
    assert_eq!(page_order(&project).len(), 3);

    let json: Value = serde_json::from_str(&run(&["page", "list", p, "--json"])).unwrap();
    assert_eq!(json["root"], root.as_str());
    assert_eq!(json["pages"].as_array().unwrap().len(), 3);

    run(&["page", "remove", p, &root]);
    assert_eq!(page_order(&project), vec![blank.clone(), copy.clone()]);
    assert!(
        project.join("document.json").is_file(),
        "the root file stays"
    );
    run(&["undo", p]);
    assert_eq!(page_order(&project), vec![blank, root, copy]);

    let output = Command::new(binary())
        .args(["page", "remove", p, "doc_NOSUCHPAGE"])
        .output()
        .unwrap();
    assert!(!output.status.success());
}

#[test]
fn page_option_reads_and_exports_one_page_and_a_pdf_holds_every_page() {
    let scratch = tempfile::tempdir().unwrap();
    let project = source_project(scratch.path());
    let p = project.to_str().unwrap();
    let small = run(&["page", "add", p, "--width", "30", "--height", "20"])
        .trim()
        .to_owned();
    run(&[
        "add-rect", p, "--x", "1", "--y", "2", "--width", "3", "--height", "4", "--page", &small,
    ]);

    let shown: Value = serde_json::from_str(&run(&["show", p, "--page", &small])).unwrap();
    assert_eq!(shown["id"], small.as_str());
    assert_eq!(shown["canvas"]["width"], 30.0);
    let root: Value = serde_json::from_str(&run(&["show", p])).unwrap();
    assert_eq!(root["canvas"]["width"], 120.0);
    assert_eq!(run(&["bounds", p, "--page", &small]).trim(), "1 2 3 4");

    let png = scratch.path().join("small.png");
    run(&["export", p, png.to_str().unwrap(), "--page", &small]);
    let decoder = png::Decoder::new(std::io::BufReader::new(std::fs::File::open(&png).unwrap()));
    let info = decoder.read_info().unwrap();
    assert_eq!((info.info().width, info.info().height), (30, 20));

    let pdf = scratch.path().join("all.pdf");
    run(&["export", p, pdf.to_str().unwrap(), "--format", "pdf"]);
    let bytes = std::fs::read(&pdf).unwrap();
    assert!(String::from_utf8_lossy(&bytes).contains("/Count 2"));
    let one = scratch.path().join("one.pdf");
    run(&[
        "export",
        p,
        one.to_str().unwrap(),
        "--format",
        "pdf",
        "--page",
        &small,
    ]);
    assert!(String::from_utf8_lossy(&std::fs::read(&one).unwrap()).contains("/Count 1"));
}

/// Runs a command that must be refused, and answers its error text.
#[track_caller]
fn refused(args: &[&str]) -> String {
    let output = Command::new(binary())
        .args(args)
        .output()
        .expect("the binary runs");
    assert!(!output.status.success(), "assemblash {args:?} succeeded");
    String::from_utf8_lossy(&output.stderr).into_owned()
}

/// A write that cannot go to the page the caller named is refused. It never
/// goes to another page.
#[test]
fn writes_that_miss_their_page_are_refused() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("deck");
    let deck = project.to_str().unwrap();
    run(&["new", deck, "--width", "400", "--height", "300"]);
    let second = run(&["page", "add", deck]).trim().to_owned();
    let root = page_order(&project).remove(0);

    // A QR code goes to the root page only, and undo takes it alone.
    let error = refused(&["add-qr", deck, "--page", &second, "--data", "hello"]);
    assert!(error.contains("pageNotSupported"), "{error}");
    assert!(layer_ids(&document(&project)).is_empty());
    run(&["add-qr", deck, "--data", "hello"]);
    assert_eq!(layer_ids(&document(&project)).len(), 1);
    run(&["undo", deck]);
    assert!(layer_ids(&document(&project)).is_empty());
    assert_eq!(page_order(&project), vec![root.clone(), second.clone()]);

    // The folder of a page is not a project of its own.
    let folder = project.join("pages").join(&second);
    let error = refused(&["undo", folder.to_str().unwrap()]);
    assert!(error.contains("is a page of the project"), "{error}");

    // The version of a document does not guard a page change.
    let error = refused(&["page", "add", deck, "--expect-version", "99"]);
    assert!(error.contains("--expect-version"), "{error}");
    assert_eq!(page_order(&project).len(), 2);

    // Without the root page, images still become pages, and a QR code has
    // no page to go to.
    run(&["page", "remove", deck, &root]);
    let photo = Path::new(env!("CARGO_MANIFEST_DIR")).join("../../assets/hero.png");
    run(&["page", "add-images", deck, photo.to_str().unwrap()]);
    assert_eq!(page_order(&project).len(), 2);
    let error = refused(&["add-qr", deck, "--data", "hello"]);
    assert!(error.contains("pageNotSupported"), "{error}");
}

/// A QR code after an edit that never reached the project journal: undo
/// takes the QR code first, then the edit, and never the page.
#[test]
fn a_generated_layer_after_an_interrupted_edit_keeps_the_undo_order() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("deck");
    let deck = project.to_str().unwrap();
    run(&["new", deck, "--width", "400", "--height", "300"]);
    run(&["page", "add", deck]);
    let journal = project.join("pages/journal.jsonl");
    let before = std::fs::read(&journal).unwrap();
    run(&[
        "add-rect", deck, "--fill", "#cc3333", "--x", "1", "--y", "1", "--width", "9", "--height",
        "9",
    ]);
    std::fs::write(&journal, before).unwrap();
    run(&["add-qr", deck, "--data", "hello"]);
    for left in [1, 0] {
        run(&["undo", deck]);
        assert_eq!(layer_ids(&document(&project)).len(), left);
        assert_eq!(page_order(&project).len(), 2);
    }
}

/// Every file of a project by its path, without the lock.
fn files(project: &Path) -> std::collections::BTreeMap<PathBuf, Vec<u8>> {
    let mut out = std::collections::BTreeMap::new();
    let mut folders = vec![project.to_owned()];
    while let Some(folder) = folders.pop() {
        for entry in std::fs::read_dir(folder).unwrap() {
            let path = entry.unwrap().path();
            if path.is_dir() {
                folders.push(path);
            } else if !path.ends_with(".assemblash-lock") {
                out.insert(path.clone(), std::fs::read(&path).unwrap());
            }
        }
    }
    out
}

/// The canvas of each page, in the order of the pages.
fn canvases(project: &Path) -> Vec<Value> {
    let root = document(project)["id"].as_str().unwrap().to_owned();
    page_order(project)
        .iter()
        .map(|page| match *page == root {
            true => document(project)["canvas"].clone(),
            false => document(&project.join("pages").join(page))["canvas"].clone(),
        })
        .collect()
}

#[test]
fn a_copy_has_the_layout_of_each_page_and_never_changes_its_source() {
    let scratch = tempfile::tempdir().unwrap();
    let (source, order) = paged_project(scratch.path());
    let root = document(&source)["id"].as_str().unwrap().to_owned();
    // Another program wrote more than Studio does: entries that no release
    // knows, unknown keys, and a guide outside the page.
    for (index, page) in order.iter().enumerate() {
        let folder = match *page == root {
            true => source.clone(),
            false => source.join("pages").join(page),
        };
        let mut json = document(&folder);
        let number = index as f64 + 1.0;
        json["canvas"]["margins"] =
            serde_json::json!({ "top": number, "right": 2.5, "bottom": 3.0, "left": number });
        json["canvas"]["bleed"] =
            serde_json::json!({ "top": 9.0, "right": number, "bottom": 9.0, "left": 9.0 });
        json["canvas"]["guides"] = serde_json::json!([
            { "axis": "diagonal", "position": 45.0 },
            { "axis": "vertical", "position": 40.123 * number, "label": "column" },
            { "axis": "horizontal", "position": 9000.0 },
            "text",
        ]);
        std::fs::write(
            folder.join("document.json"),
            serde_json::to_string_pretty(&json).unwrap() + "\n",
        )
        .unwrap();
    }
    let layouts = canvases(&source);
    assert_ne!(layouts[0]["guides"], layouts[1]["guides"]);
    let before = files(&source);

    let copy = scratch.path().join("copy");
    let copy_arg = copy.to_str().unwrap();
    run(&["new", copy_arg, "--from", source.to_str().unwrap()]);
    assert_eq!(canvases(&copy), layouts);

    // A duplicated page has the layout of its page too.
    let first = page_order(&copy)[0].clone();
    run(&["page", "duplicate", copy_arg, &first]);
    assert_eq!(canvases(&copy)[1], layouts[0]);
    run(&["undo", copy_arg]);

    // Edit, undo and redo on each page of the copy.
    for page in page_order(&copy) {
        let copied = canvases(&copy);
        run(&[
            "canvas", "set", copy_arg, "--page", &page, "--guides", "v:7",
        ]);
        let edited = canvases(&copy);
        assert_ne!(edited, copied);
        run(&["undo", copy_arg]);
        assert_eq!(canvases(&copy), copied);
        run(&["redo", copy_arg]);
        assert_eq!(canvases(&copy), edited);
    }
    assert!(files(&source) == before, "the source changed");
}
