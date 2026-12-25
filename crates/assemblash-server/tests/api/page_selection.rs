//! Exports of selected pages (1.17.3), over a real socket.

use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

use assemblash_core::workspace::PROJECTS_DIR;
use serde_json::{json, Value};

use super::{
    create_project, decode_png, error_code, http, install_test_font, paged_project, text_create,
    Harness,
};

const COLOURS: [&str; 3] = ["#ff0000", "#00ff00", "#0000ff"];

fn directory(harness: &Harness, id: &str) -> PathBuf {
    harness.root().join(PROJECTS_DIR).join(id)
}

/// Three A4 pages. Each one has a colour and a text of its own, and the
/// second one has bleed.
fn a4_project(harness: &Harness, id: &str) -> Vec<String> {
    use assemblash_core::history::{Actor, ActorKind};
    use assemblash_core::ids::UlidIdSource;
    use assemblash_core::pages::ProjectPages;

    install_test_font(harness);
    let directory = directory(harness, id);
    let document = assemblash_core::Document::new(&mut UlidIdSource, 595.0, 842.0);
    drop(assemblash_core::Session::create(&directory, document, None).unwrap());
    let actor = Actor::named(ActorKind::Human, "test");
    let mut pages = ProjectPages::open(&directory, None).unwrap();
    for at in 1..3 {
        pages
            .insert_blank(at, 595.0, 842.0, &actor, None, &mut UlidIdSource)
            .unwrap();
    }
    let ids: Vec<String> = pages
        .pages()
        .iter()
        .map(|page| page.as_str().to_owned())
        .collect();
    drop(pages);
    let url = harness.url(&format!("/api/projects/{id}/operations"));
    for (index, page) in ids.iter().enumerate() {
        for operation in [
            json!({
                "op": "create", "position": { "at": "root" },
                "transform": { "x": 0, "y": 0, "width": 595, "height": 842 },
                "type": "shape", "shape": { "kind": "rect" }, "fill": COLOURS[index]
            }),
            text_create(["First page", "Second page", "Third page"][index]),
        ] {
            let done = http::post_json(&url, &json!({ "operation": operation, "pageId": page }));
            assert_eq!(done.status, 200, "{}", done.json());
        }
    }
    let bleed = http::post_json(
        &url,
        &json!({ "pageId": ids[1], "operation": {
            "op": "updateCanvas", "bleed": { "top": 9, "right": 9, "bottom": 9, "left": 9 }
        }}),
    );
    assert_eq!(bleed.status, 200, "{}", bleed.json());
    ids
}

fn post(harness: &Harness, project: &str, body: &Value) -> http::Response {
    http::post_json(
        &harness.url(&format!("/api/projects/{project}/export")),
        body,
    )
}

#[track_caller]
fn export(harness: &Harness, project: &str, body: &Value) -> Value {
    let response = post(harness, project, body);
    assert_eq!(response.status, 200, "{body}: {}", response.json());
    response.json()
}

fn output(harness: &Harness, project: &str, file: &str) -> Vec<u8> {
    std::fs::read(directory(harness, project).join("exports").join(file)).unwrap()
}

/// Refuses any file that is new, gone or different.
#[track_caller]
fn unchanged(root: &Path, skip: &str, before: &BTreeMap<PathBuf, Vec<u8>>, what: &str) {
    let after = files(root, skip);
    let changed: Vec<_> = before
        .keys()
        .chain(after.keys())
        .filter(|path| before.get(*path) != after.get(*path))
        .collect();
    assert!(changed.is_empty(), "{what} changed {changed:?}");
}

/// Every file under `root` with its bytes. `skip` is a folder of the root.
fn files(root: &Path, skip: &str) -> BTreeMap<PathBuf, Vec<u8>> {
    let mut found = BTreeMap::new();
    let mut folders = vec![root.to_path_buf()];
    while let Some(folder) = folders.pop() {
        for entry in std::fs::read_dir(folder).unwrap() {
            let path = entry.unwrap().path();
            if path == root.join(skip) {
                continue;
            }
            if path.is_dir() {
                folders.push(path);
            } else {
                found.insert(path.clone(), std::fs::read(&path).unwrap());
            }
        }
    }
    found
}

/// A selection has the same bytes as a project that has only these pages and
/// is exported without a selection. The second export is the 1.17.1 way.
#[test]
fn each_selection_of_three_a4_pages_is_the_pdf_of_only_these_pages() {
    let harness = Harness::start();
    let ids = a4_project(&harness, "deck");
    let pages_url = harness.url("/api/projects/deck/pages");
    for mode in ["raster", "vector"] {
        for (selection, numbers) in [
            ("1", vec![1]),
            ("2", vec![2]),
            ("3", vec![3]),
            ("1-2", vec![1, 2]),
            ("2-3", vec![2, 3]),
            ("1,3", vec![1, 3]),
            ("1-3", vec![1, 2, 3]),
        ] {
            let what = format!("{mode} {selection}");
            let wanted: Vec<&String> = numbers.iter().map(|number| &ids[number - 1]).collect();
            let request = |extra: Value| {
                let mut body =
                    json!({ "name": "some", "format": "pdf", "pdfMode": mode, "print": true });
                body.as_object_mut()
                    .unwrap()
                    .extend(extra.as_object().unwrap().clone());
                body
            };
            let answer = export(
                &harness,
                "deck",
                &request(json!({ "pageNumbers": selection })),
            );
            assert_eq!(answer["pageIds"], json!(wanted), "{what}");
            assert_eq!(answer["pages"], numbers.len(), "{what}");
            assert!(answer.get("files").is_none(), "{answer}");
            let by_number = output(&harness, "deck", "some.pdf");
            assert_eq!(answer["bytes"], by_number.len(), "{what}");

            let mut backwards: Vec<&String> = wanted.iter().rev().copied().collect();
            backwards.push(wanted[0]);
            export(
                &harness,
                "deck",
                &request(json!({ "pageIds": backwards, "expectedPages": ids })),
            );
            assert_eq!(
                output(&harness, "deck", "some.pdf"),
                by_number,
                "{what} by id"
            );

            let others: Vec<&String> = ids.iter().filter(|id| !wanted.contains(id)).collect();
            for page in &others {
                let gone =
                    http::post_json(&pages_url, &json!({ "action": "remove", "pageId": page }));
                assert_eq!(gone.status, 200, "{}", gone.json());
            }
            export(&harness, "deck", &request(json!({ "name": "only" })));
            for _ in &others {
                let undo = http::post_json(&harness.url("/api/projects/deck/undo"), &json!({}));
                assert_eq!(undo.status, 200, "{}", undo.json());
            }
            assert!(
                output(&harness, "deck", "only.pdf") == by_number,
                "{what}: other bytes"
            );
            // The page with bleed, and only this page, has a bleed box that
            // is larger than its trim box.
            let text = String::from_utf8_lossy(&by_number).into_owned();
            assert!(
                text.contains(&format!("/Count {}", numbers.len())),
                "{what}"
            );
            assert_eq!(text.contains("/TrimBox"), numbers.contains(&2), "{what}");
        }
        // One page by the older field and by the new one.
        for page in &ids {
            let one = |name: &str, field: Value| {
                let mut body = json!({ "name": name, "format": "pdf", "pdfMode": mode });
                body.as_object_mut()
                    .unwrap()
                    .extend(field.as_object().unwrap().clone());
                export(&harness, "deck", &body);
                output(&harness, "deck", &format!("{name}.pdf"))
            };
            assert!(
                one("old", json!({ "pageId": page })) == one("new", json!({ "pageIds": [page] }))
            );
        }
    }
}

#[test]
fn an_image_holds_one_page_and_separate_files_have_the_page_numbers() {
    let harness = Harness::start();
    let ids = a4_project(&harness, "deck");
    for (format, extension) in [
        ("png", "png"),
        ("svg", "svg"),
        ("jpeg", "jpg"),
        ("webp", "webp"),
    ] {
        let old: Vec<Vec<u8>> = ids
            .iter()
            .map(|page| {
                export(
                    &harness,
                    "deck",
                    &json!({ "name": "old", "format": format, "pageId": page }),
                );
                output(&harness, "deck", &format!("old.{extension}"))
            })
            .collect();
        let one = export(
            &harness,
            "deck",
            &json!({ "name": "one", "format": format, "pageNumbers": "3" }),
        );
        assert_eq!(one["pageIds"], json!([ids[2]]));
        assert!(output(&harness, "deck", &format!("one.{extension}")) == old[2]);

        let many = export(
            &harness,
            "deck",
            &json!({ "name": "many", "format": format, "pageNumbers": "3,1,1", "separateFiles": true }),
        );
        let files = many["files"].as_array().unwrap();
        assert_eq!(
            files
                .iter()
                .map(|file| (
                    file["page"].as_u64().unwrap(),
                    file["path"].as_str().unwrap().to_owned()
                ))
                .collect::<Vec<_>>(),
            [
                (1, format!("exports/many-1.{extension}")),
                (3, format!("exports/many-3.{extension}"))
            ],
        );
        assert_eq!(many["pageIds"], json!([ids[0], ids[2]]));
        assert_eq!(many["path"], files[0]["path"]);
        assert!(output(&harness, "deck", &format!("many-1.{extension}")) == old[0]);
        assert!(output(&harness, "deck", &format!("many-3.{extension}")) == old[2]);
        assert_eq!(
            many["bytes"].as_u64().unwrap() as usize,
            old[0].len() + old[2].len()
        );
        assert!(!directory(&harness, "deck")
            .join(format!("exports/many-2.{extension}"))
            .exists());
        // The interface reads a numbered file back by its name.
        let read =
            http::get(&harness.url(&format!("/api/projects/deck/exports/many-3.{extension}")));
        assert_eq!(read.status, 200);
        assert!(read.body == old[2]);

        // Without a page, the separate files are all pages.
        let all = export(
            &harness,
            "deck",
            &json!({ "name": "all", "format": format, "separateFiles": true }),
        );
        assert_eq!(all["pages"], 3);

        let refused = post(
            &harness,
            "deck",
            &json!({ "name": "no", "format": format, "pageNumbers": "1-2" }),
        );
        assert_eq!(
            (refused.status, error_code(&refused).as_str()),
            (422, "pagesNeedPdf")
        );
    }
    let png = decode_png(&output(&harness, "deck", "many-3.png"));
    assert_eq!((png.0, png.1), (595, 842));
    assert_eq!(
        &png.2[png.2.len() - 4..],
        &[0, 0, 255, 255],
        "the third page is blue"
    );
}

#[test]
fn a_refused_selection_writes_nothing_and_changes_nothing() {
    let harness = Harness::start();
    let ids = a4_project(&harness, "deck");
    for file in ["keep.pdf", "keep.png", "keep-1.png", "keep-2.png"] {
        let exports = directory(&harness, "deck").join("exports");
        std::fs::create_dir_all(&exports).unwrap();
        std::fs::write(exports.join(file), b"before").unwrap();
    }
    let before = files(&directory(&harness, "deck"), "");
    let mut swapped = ids.clone();
    swapped.swap(0, 1);
    for (status, code, body) in [
        (422, "invalidPageSelection", json!({ "pageNumbers": "" })),
        (422, "invalidPageSelection", json!({ "pageNumbers": "0" })),
        (422, "invalidPageSelection", json!({ "pageNumbers": "4" })),
        (422, "invalidPageSelection", json!({ "pageNumbers": "2-4" })),
        (422, "invalidPageSelection", json!({ "pageNumbers": "3-1" })),
        (
            422,
            "invalidPageSelection",
            json!({ "pageNumbers": "1,,2" }),
        ),
        (422, "invalidPageSelection", json!({ "pageNumbers": "one" })),
        (
            422,
            "invalidPageSelection",
            json!({ "pageNumbers": "1-99999999999999999999999" }),
        ),
        (422, "invalidPageSelection", json!({ "pageIds": [] })),
        (
            404,
            "noSuchPage",
            json!({ "pageIds": [ids[0], "doc_UNKNOWN"] }),
        ),
        (400, "invalidPageId", json!({ "pageIds": ["../deck"] })),
        (
            400,
            "badRequest",
            json!({ "pageIds": [ids[0]], "pageNumbers": "1" }),
        ),
        (
            400,
            "badRequest",
            json!({ "pageId": ids[0], "pageNumbers": "1" }),
        ),
        (
            400,
            "badRequest",
            json!({ "pages": "deck", "pageNumbers": "1" }),
        ),
        (
            400,
            "badRequest",
            json!({ "pages": "deck", "separateFiles": true }),
        ),
        (
            422,
            "separateFilesNeedImage",
            json!({ "pageNumbers": "1-2", "separateFiles": true }),
        ),
        (409, "pageListChanged", json!({ "expectedPages": swapped })),
        (
            409,
            "pageListChanged",
            json!({ "pageIds": [ids[0]], "expectedPages": [ids[0]] }),
        ),
        (
            422,
            "pagesNeedPdf",
            json!({ "pageNumbers": "1-2", "format": "png" }),
        ),
        // The last page of the choice needs more room than one export has.
        (
            422,
            "exportPixelLimitExceeded",
            json!({ "pageNumbers": "1-2", "format": "png", "separateFiles": true, "scale": 30.0 }),
        ),
        (
            422,
            "pdfPixelLimitExceeded",
            json!({ "pageNumbers": "1-2", "scale": 30.0 }),
        ),
    ] {
        let mut request = json!({ "name": "keep", "format": "pdf" });
        request
            .as_object_mut()
            .unwrap()
            .extend(body.as_object().unwrap().clone());
        let refused = post(&harness, "deck", &request);
        assert_eq!(
            (refused.status, error_code(&refused).as_str()),
            (status, code),
            "{request}: {}",
            refused.json()
        );
        unchanged(
            &directory(&harness, "deck"),
            "",
            &before,
            &request.to_string(),
        );
    }
}

#[test]
fn an_export_leaves_the_project_as_it_was() {
    let harness = Harness::start();
    let ids = a4_project(&harness, "deck");
    let before = files(&directory(&harness, "deck"), "exports");
    for body in [
        json!({ "name": "a", "format": "pdf", "pageNumbers": "2-3" }),
        json!({ "name": "b", "pageIds": [ids[1], ids[2]], "separateFiles": true }),
        json!({ "name": "c", "expectedPages": ids }),
    ] {
        export(&harness, "deck", &body);
    }
    unchanged(
        &directory(&harness, "deck"),
        "exports",
        &before,
        "an export",
    );
    // The same for an export without a selection.
    export(&harness, "deck", &json!({ "name": "a", "format": "pdf" }));
    unchanged(
        &directory(&harness, "deck"),
        "exports",
        &before,
        "an export of all pages",
    );
    // Only the files of the exports are there: no working file stays.
    let mut names: Vec<String> = std::fs::read_dir(directory(&harness, "deck").join("exports"))
        .unwrap()
        .map(|entry| entry.unwrap().file_name().into_string().unwrap())
        .collect();
    names.sort();
    assert_eq!(names, ["a.pdf", "b-2.png", "b-3.png", "c.png"]);
}

/// A page that is not selected can need a font that is not there, or have
/// lost its files. The export of the other pages is the same.
#[test]
fn a_page_that_is_not_selected_has_no_effect() {
    let harness = Harness::start();
    let ids = a4_project(&harness, "deck");
    let bodies = |name: &str| {
        [
            json!({ "name": name, "format": "pdf", "pdfMode": "vector", "pageNumbers": "1,3" }),
            json!({ "name": name, "format": "pdf", "pageNumbers": "1,3" }),
            json!({ "name": name, "format": "png", "pageIds": [ids[0], ids[2]], "separateFiles": true }),
        ]
    };
    let run = |name: &str| -> Vec<(Value, Vec<u8>)> {
        bodies(name)
            .iter()
            .map(|body| {
                let answer = export(&harness, "deck", body);
                let path = answer["path"].as_str().unwrap();
                let bytes = std::fs::read(directory(&harness, "deck").join(path)).unwrap();
                (answer, bytes)
            })
            .collect()
    };
    let good = run("same");
    // A text that overflows its box gives a warning on its own page.
    let url = harness.url("/api/projects/deck/operations");
    let mut long = text_create(&"Second page is long. ".repeat(40));
    long["transform"]["height"] = json!(10.0);
    let added = http::post_json(&url, &json!({ "operation": long, "pageId": ids[1] }));
    assert_eq!(added.status, 200, "{}", added.json());
    let warned = export(
        &harness,
        "deck",
        &json!({ "name": "w", "format": "pdf", "pageNumbers": "2" }),
    );
    let warnings = warned["warnings"].as_array().unwrap();
    assert!(!warnings.is_empty(), "{warned}");
    assert!(
        warnings
            .iter()
            .all(|warning| warning["pageId"] == ids[1].as_str()),
        "{warned}"
    );
    assert!(
        run("same") == good,
        "a warning of page 2 changed the output"
    );

    // The history of page 2 cannot be read.
    let history = directory(&harness, "deck")
        .join("pages")
        .join(&ids[1])
        .join("history/journal.jsonl");
    assert!(history.is_file());
    std::fs::write(&history, b"not a journal\nand no second line\n").unwrap();
    assert!(run("same") == good, "a broken history changed the output");

    // The document of page 2 is gone. Only an export that holds it fails.
    let lost = directory(&harness, "deck")
        .join("pages")
        .join(&ids[1])
        .join("document.json");
    assert!(lost.is_file());
    std::fs::remove_file(&lost).unwrap();
    assert!(run("same") == good, "a lost page changed the output");
}

/// The page list changes between the choice and the export.
#[test]
fn a_changed_page_list_gives_an_error_or_the_chosen_pages() {
    let harness = Harness::start();
    let ids = a4_project(&harness, "deck");
    let choice = json!({ "name": "x", "format": "pdf", "pageIds": [ids[1], ids[2]] });
    export(&harness, "deck", &choice);
    let chosen = output(&harness, "deck", "x.pdf");
    let url = harness.url("/api/projects/deck/pages");
    // A page before the chosen pages: their numbers change, the pages do not.
    let added = http::post_json(&url, &json!({ "action": "insert", "at": 0 }));
    assert_eq!(added.status, 200, "{}", added.json());
    let answer = export(&harness, "deck", &choice);
    assert_eq!(answer["pageIds"], json!([ids[1], ids[2]]));
    assert!(output(&harness, "deck", "x.pdf") == chosen);
    // The caller that names the list it saw gets an error, with both lists.
    let mut strict = choice.clone();
    strict["expectedPages"] = json!(ids);
    let refused = post(&harness, "deck", &strict);
    assert_eq!(
        (refused.status, error_code(&refused).as_str()),
        (409, "pageListChanged")
    );
    assert!(output(&harness, "deck", "x.pdf") == chosen);
    // A chosen page that is gone is an error, not another page.
    let gone = http::post_json(&url, &json!({ "action": "remove", "pageId": ids[2] }));
    assert_eq!(gone.status, 200, "{}", gone.json());
    let refused = post(&harness, "deck", &choice);
    assert_eq!(
        (refused.status, error_code(&refused).as_str()),
        (404, "noSuchPage")
    );
    assert!(output(&harness, "deck", "x.pdf") == chosen);
}

/// The page list changes while the pages render.
#[test]
fn a_page_list_that_changes_during_the_render_writes_nothing() {
    use assemblash_core::history::{Actor, ActorKind};
    use assemblash_core::ids::UlidIdSource;
    use assemblash_core::pages::ProjectPages;
    use assemblash_core::Session;
    use assemblash_server::page_selection::{PageFields, PageSelection};
    use assemblash_server::render::{
        export_selected_pages, ExportOutput, ExportSettings, PageAssets,
    };
    use assemblash_server::ApiError;

    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("deck");
    let document = assemblash_core::Document::new(&mut UlidIdSource, 40.0, 20.0);
    drop(Session::create(&project, document, None).unwrap());
    let actor = Actor::named(ActorKind::Human, "test");
    let mut pages = ProjectPages::open(&project, None).unwrap();
    pages
        .insert_blank(1, 40.0, 20.0, &actor, None, &mut UlidIdSource)
        .unwrap();
    let list: Vec<String> = pages
        .pages()
        .iter()
        .map(|page| page.as_str().to_owned())
        .collect();
    drop(pages);

    let settings =
        ExportSettings::from_request_with_pdf(Some("png"), None, None, None, None).unwrap();
    let fields = PageFields {
        expected_pages: Some(&list),
        separate_files: true,
        ..PageFields::default()
    };
    let selection = PageSelection::from_request(fields, settings)
        .unwrap()
        .unwrap();
    let run = |during: &dyn Fn()| {
        let session = Session::open(&project, None).unwrap();
        let root = session.document().id.clone();
        let sources = selection.read(&session, "deck").unwrap();
        drop(session);
        let output =
            ExportOutput::in_project(&project, Some("x"), settings.format(), &sources, true)
                .unwrap();
        export_selected_pages(
            &output,
            &sources,
            |_| {
                Ok::<_, ApiError>(PageAssets {
                    fonts: assemblash_renderer::LoadedFonts::from_bytes([]),
                    hrefs: Default::default(),
                })
            },
            1.0,
            settings,
            true,
            || {
                during();
                selection.check_before_write(&project, &root)
            },
        )
        .map(|written| written.files.len())
        .map_err(|error| error.code().to_owned())
    };
    assert_eq!(run(&|| ()), Ok(2));
    let exports = files(&project.join("exports"), "");
    assert_eq!(exports.len(), 2);
    let add = || {
        let mut pages = ProjectPages::open(&project, None).unwrap();
        pages
            .insert_blank(0, 40.0, 20.0, &actor, None, &mut UlidIdSource)
            .unwrap();
    };
    assert_eq!(run(&add), Err("pageListChanged".to_owned()));
    assert!(
        files(&project.join("exports"), "") == exports,
        "the files of the first export stay"
    );
    // Back to the list of the choice, then the project goes away.
    let mut pages = ProjectPages::open(&project, None).unwrap();
    pages.undo(&actor, None, &mut UlidIdSource).unwrap();
    drop(pages);
    let document = project.join("document.json");
    let gone = || {
        if cfg!(windows) {
            // The export has the lock file in `exports/` open, and Windows
            // does not delete a folder with an open file.
            std::fs::remove_file(&document).unwrap();
        } else {
            std::fs::remove_dir_all(&project).unwrap();
        }
    };
    assert_eq!(run(&gone), Err("noSuchProject".to_owned()));
    assert!(!document.exists());
}

#[test]
fn a_name_that_has_no_room_for_the_page_number_is_refused() {
    let harness = Harness::start();
    paged_project(&harness, "deck");
    let refused = post(
        &harness,
        "deck",
        &json!({ "name": "n".repeat(60), "separateFiles": true }),
    );
    assert_eq!(
        (refused.status, error_code(&refused).as_str()),
        (400, "invalidExportName")
    );
    export(
        &harness,
        "deck",
        &json!({ "name": "n".repeat(58), "separateFiles": true }),
    );
}

#[test]
fn a_project_with_one_page_takes_a_selection_and_keeps_its_old_answer_without_one() {
    let harness = Harness::start();
    create_project(&harness, "single");
    let plain = export(&harness, "single", &json!({ "name": "a", "format": "pdf" }));
    for field in ["pages", "pageIds", "files"] {
        assert!(plain.get(field).is_none(), "{plain}");
    }
    let selected = export(
        &harness,
        "single",
        &json!({ "name": "b", "format": "pdf", "pageNumbers": "1" }),
    );
    assert_eq!(selected["pages"], 1);
    assert!(output(&harness, "single", "a.pdf") == output(&harness, "single", "b.pdf"));
    let two = post(
        &harness,
        "single",
        &json!({ "name": "c", "format": "pdf", "pageNumbers": "1-2" }),
    );
    assert_eq!(error_code(&two), "invalidPageSelection");
}

/// A name that is not free gives 409 with the project id. The message has no
/// path of the server and no internal file name.
#[test]
fn a_project_name_that_is_not_free_is_a_conflict_without_a_path() {
    let harness = Harness::start();
    create_project(&harness, "source");
    let projects = harness.root().join(PROJECTS_DIR);
    create_project(&harness, "taken");
    std::fs::create_dir_all(projects.join("leftover/history")).unwrap();
    std::fs::write(projects.join("leftover/history/journal.jsonl"), b"").unwrap();
    std::fs::create_dir_all(projects.join("half/.assemblash-copy")).unwrap();
    std::fs::write(projects.join("half/.assemblash-copy/document.json"), b"{}").unwrap();
    std::fs::create_dir_all(projects.join("claimed")).unwrap();
    std::fs::write(
        projects.join("claimed/.assemblash-lock"),
        b"{\"pid\":1,\"host\":\"elsewhere\"}",
    )
    .unwrap();
    let before = files(harness.root(), "");
    for (id, code, reason) in [
        ("taken", "projectExists", None),
        ("leftover", "projectNameNotFree", Some("leftovers")),
        ("half", "projectNameNotFree", Some("unfinishedCopy")),
        ("claimed", "projectNameNotFree", Some("claimed")),
    ] {
        for (what, response) in [
            (
                "duplicate",
                http::post_json(
                    &harness.url("/api/projects/source/duplicate"),
                    &json!({ "id": id }),
                ),
            ),
            (
                "new",
                http::post_json(
                    &harness.url("/api/projects"),
                    &json!({ "id": id, "width": 10, "height": 10 }),
                ),
            ),
        ] {
            let body = response.json();
            assert_eq!(
                (response.status, error_code(&response).as_str()),
                (409, code),
                "{what} {id}: {body}"
            );
            let text = body.to_string();
            assert!(text.contains(id), "{text}");
            for hidden in [harness.root().to_str().unwrap(), ".assemblash", "unlock"] {
                assert!(!text.contains(hidden), "{what} {id} shows {hidden}: {text}");
            }
            if let Some(reason) = reason {
                assert_eq!(
                    body["error"]["details"]["reason"], reason,
                    "{what} {id}: {body}"
                );
            }
        }
    }
    let after = files(harness.root(), "");
    assert_eq!(
        before.keys().collect::<Vec<_>>(),
        after.keys().collect::<Vec<_>>()
    );
}

/// The interface adds the document version to both preview URLs. 1.17.1
/// refused it for the SVG, so the SVG export of the interface failed.
#[test]
fn both_previews_take_the_version_of_the_interface() {
    let harness = Harness::start();
    let ids = paged_project(&harness, "deck");
    for path in ["preview.svg", "preview.png"] {
        let url = harness.url(&format!("/api/projects/deck/{path}"));
        let plain = http::get(&url);
        let versioned = http::get(&format!("{url}?v=3&pageId={}", ids[0]));
        assert_eq!((plain.status, versioned.status), (200, 200), "{path}");
        assert!(plain.body == versioned.body, "{path}");
    }
}

/// A page set takes the page that an image of the project alone holds: the
/// root page, or the first page when the root page was removed.
#[test]
fn a_page_set_holds_no_page_that_was_removed() {
    let harness = Harness::start();
    let pages = a4_project(&harness, "deck");
    super::create_project_sized(&harness, "plain", 100.0, 100.0);
    super::write_page_set(
        &harness,
        "both",
        r#"{"pages":[{"project":"plain"},{"project":"deck"}]}"#,
    );
    let change = |body: Value| {
        let url = harness.url("/api/projects/deck/pages");
        let done = http::post_json(&url, &body);
        assert_eq!(done.status, 200, "{}", done.json());
    };
    let step = |route: &str| {
        let url = harness.url(&format!("/api/projects/deck/{route}"));
        assert_eq!(http::post_json(&url, &json!({})).status, 200, "{route}");
    };
    // The set has the same page as `wanted`, open and closed.
    let holds = |case: &str, wanted: &str| {
        let list = http::get(&harness.url("/api/projects/deck/pages")).json();
        let revision = list["pages"]
            .as_array()
            .unwrap()
            .iter()
            .find(|page| page["pageId"] == wanted)
            .unwrap()["revision"]
            .clone();
        for format in [
            json!({ "format": "png" }),
            json!({ "format": "svg" }),
            json!({ "format": "pdf", "pdfMode": "raster" }),
            json!({ "format": "pdf", "pdfMode": "vector", "print": true }),
        ] {
            let with = |more: Value| {
                let mut body = format.clone();
                body.as_object_mut()
                    .unwrap()
                    .extend(more.as_object().unwrap().clone());
                body
            };
            let file = |name: &str| {
                let extension = format["format"].as_str().unwrap();
                output(&harness, "deck", &format!("{name}.{extension}"))
            };
            export(
                &harness,
                "deck",
                &with(json!({ "pageId": wanted, "name": "one" })),
            );
            let one = file("one");
            for closed in [false, true] {
                if closed {
                    let url = harness.url("/api/projects/deck/close");
                    assert!(http::post_json(&url, &json!({})).status < 300);
                }
                let review = http::post_json(
                    &harness.url("/api/projects/plain/export-review"),
                    &with(json!({ "pages": "both:2" })),
                );
                assert_eq!(review.status, 200, "{case}: {}", review.json());
                let page = &review.json()["pages"][0];
                assert_eq!(page["pageId"], wanted, "{case} {format} closed: {closed}");
                assert_eq!(page["revision"], revision, "{case} {format}");
                assert_eq!(page["number"], 2, "{case} {format}");
                let set = with(json!({ "pages": "both:2", "name": "set" }));
                export(&harness, "plain", &set);
                let extension = format["format"].as_str().unwrap();
                let set = output(&harness, "plain", &format!("set.{extension}"));
                assert!(set == one, "{case} {format} closed: {closed}: another page");
            }
        }
    };
    holds("three pages", &pages[0]);
    change(json!({ "action": "move", "pageId": pages[0], "to": 1 }));
    holds("the root page is the second one", &pages[0]);
    change(json!({ "action": "remove", "pageId": pages[0] }));
    holds("the root page was removed", &pages[1]);
    change(json!({ "action": "move", "pageId": pages[2], "to": 0 }));
    holds("the other pages changed places", &pages[2]);
    step("undo");
    step("undo");
    holds("the root page is back", &pages[0]);
    step("redo");
    holds("the root page was removed again", &pages[1]);
}

/// Without the page that the set holds there is no file, as for the project
/// alone. The other pages do not take its place.
#[test]
fn a_page_set_without_its_page_is_refused() {
    let harness = Harness::start();
    let pages = a4_project(&harness, "deck");
    super::create_project_sized(&harness, "plain", 100.0, 100.0);
    super::write_page_set(
        &harness,
        "both",
        r#"{"pages":[{"project":"plain"},{"project":"deck"}]}"#,
    );
    let folder = directory(&harness, "deck");
    let ask = |route: &str, project: &str, body: Value| {
        let url = harness.url(&format!("/api/projects/{project}/{route}"));
        http::post_json(&url, &body)
    };
    let close = || assert!(ask("close", "deck", json!({})).status < 300);
    let code = |answer: &http::Response| super::error_code(answer);
    let set = json!({ "format": "pdf", "pages": "both", "name": "set" });
    let alone = json!({ "format": "png", "name": "alone" });

    // A page that the set does not hold can be absent.
    close();
    let second = folder.join("pages").join(&pages[1]);
    let away = harness.root().join("away");
    std::fs::rename(&second, &away).unwrap();
    assert_eq!(ask("export", "plain", set.clone()).status, 200);
    std::fs::rename(&away, &second).unwrap();
    let file = directory(&harness, "plain").join("exports").join("set.pdf");
    std::fs::remove_file(&file).unwrap();

    let removed = ask(
        "pages",
        "deck",
        json!({ "action": "remove", "pageId": pages[0] }),
    );
    assert_eq!(removed.status, 200, "{}", removed.json());
    close();
    let refuse = |case: &str| {
        let wanted = ask("export", "deck", alone.clone());
        assert!(wanted.status >= 400, "{case}");
        for route in ["export", "export-review"] {
            let answer = ask(route, "plain", set.clone());
            assert_eq!(answer.status, wanted.status, "{case}: {}", answer.json());
            assert_eq!(code(&answer), code(&wanted), "{case}: {route}");
            // JSON writes each separator of Windows two times.
            let text = String::from_utf8_lossy(&answer.body).replace("\\\\", "\\");
            let root = harness.root().display().to_string();
            assert!(
                !text.contains(&root),
                "{case}: {route} shows a path: {text}"
            );
        }
        assert!(!file.exists(), "{case}: a file without its page");
        close();
    };
    std::fs::rename(&second, &away).unwrap();
    refuse("the folder of the page is absent");
    std::fs::create_dir(&second).unwrap();
    std::fs::write(second.join("document.json"), "{").unwrap();
    refuse("the page is damaged");
    std::fs::remove_dir_all(&second).unwrap();
    std::fs::rename(&away, &second).unwrap();
    let index = folder.join("pages.json");
    let good = std::fs::read(&index).unwrap();
    std::fs::write(&index, "{").unwrap();
    refuse("the page list is damaged");

    // An interrupted write: the journal is newer than the index.
    let mut old: Value = serde_json::from_slice(&good).unwrap();
    old["pages"] = json!(pages);
    old["position"] = json!(0);
    std::fs::write(&index, old.to_string()).unwrap();
    let review = ask("export-review", "plain", set.clone());
    assert_eq!(review.json()["pages"][1]["pageId"], json!(pages[1]));
    std::fs::write(&index, &good).unwrap();
    assert_eq!(ask("export", "plain", set).status, 200);
}
