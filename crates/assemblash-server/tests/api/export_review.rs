//! The review of an export (1.17.9), over a real socket.

use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

use assemblash_core::workspace::PROJECTS_DIR;
use serde_json::{json, Value};

use super::{
    create_project_sized, error_code, http, install_test_font, paged_project, text_create,
    write_page_set, Harness,
};

fn directory(harness: &Harness, id: &str) -> PathBuf {
    harness.root().join(PROJECTS_DIR).join(id)
}

fn send(harness: &Harness, project: &str, route: &str, body: &Value) -> http::Response {
    http::post_json(
        &harness.url(&format!("/api/projects/{project}/{route}")),
        body,
    )
}

#[track_caller]
fn review(harness: &Harness, project: &str, body: &Value) -> Value {
    let response = send(harness, project, "export-review", body);
    assert_eq!(response.status, 200, "{body}: {}", response.json());
    response.json()
}

#[track_caller]
fn change(harness: &Harness, project: &str, page: Option<&str>, operation: Value) -> Value {
    let mut operation = operation;
    // A create takes no effects, so they are a second operation.
    let effects = operation.as_object_mut().unwrap().remove("effects");
    let send = |operation: Value| {
        let body = json!({ "operation": operation, "pageId": page });
        let done = send(harness, project, "operations", &body);
        assert_eq!(done.status, 200, "{}", done.json());
        done.json()
    };
    let done = send(operation);
    if let Some(effects) = effects {
        send(json!({ "op": "update", "id": created(&done), "effects": effects }));
    }
    done
}

fn shape(x: f64, y: f64, width: f64, height: f64, more: Value) -> Value {
    let mut operation = json!({
        "op": "create", "position": { "at": "root" },
        "transform": { "x": x, "y": y, "width": width, "height": height },
        "type": "shape", "shape": { "kind": "rect" }, "fill": "#3366ff"
    });
    let fields = operation.as_object_mut().unwrap();
    fields.extend(more.as_object().unwrap().clone());
    operation
}

fn sides(all: f64) -> Value {
    json!({ "top": all, "right": all, "bottom": all, "left": all })
}

/// The layer that a create made.
fn created(answer: &Value) -> String {
    answer["created"][0].as_str().unwrap().to_owned()
}

/// Adds a named layer and gives its id.
fn named(harness: &Harness, project: &str, page: &str, operation: Value, name: &str) -> String {
    let id = created(&change(harness, project, Some(page), operation));
    change(
        harness,
        project,
        Some(page),
        json!({ "op": "rename", "id": id, "name": name }),
    );
    id
}

/// Three pages of 400 x 200. Page 1 is correct, page 2 has a text outside the
/// margins and a shadow, page 3 a shape that stops at the trim edge.
fn print_project(harness: &Harness, id: &str) -> (Vec<String>, [String; 3]) {
    install_test_font(harness);
    let pages = paged_project(harness, id);
    for page in &pages {
        change(
            harness,
            id,
            Some(page),
            json!({ "op": "updateCanvas", "margins": sides(20.0), "bleed": sides(9.0) }),
        );
    }
    let inside = shape(100.0, 60.0, 50.0, 50.0, json!({}));
    change(harness, id, Some(&pages[0]), inside);
    let text = named(harness, id, &pages[1], text_create("Outside"), "Title");
    let shadow = json!({ "effects": [
        { "type": "dropShadow", "dx": 2, "dy": 2, "blur": 3, "color": "#00000080" },
        { "type": "grain", "amount": 0.4, "seed": 1 }
    ]});
    let shadow = named(
        harness,
        id,
        &pages[1],
        shape(100.0, 80.0, 50.0, 50.0, shadow),
        "Card",
    );
    let edge = named(
        harness,
        id,
        &pages[2],
        shape(350.0, 60.0, 50.0, 50.0, json!({})),
        "Edge",
    );
    (pages, [text, shadow, edge])
}

/// The warnings of all pages, joined, with only the fields of an export.
fn joined(review: &Value) -> Vec<Value> {
    review["pages"]
        .as_array()
        .unwrap()
        .iter()
        .flat_map(|page| page["warnings"].as_array().unwrap().clone())
        .map(|mut warning| {
            let fields = warning.as_object_mut().unwrap();
            fields.remove("layerName");
            fields.remove("details");
            warning
        })
        .collect()
}

fn codes(page: &Value) -> Vec<&str> {
    page["warnings"]
        .as_array()
        .unwrap()
        .iter()
        .map(|warning| warning["code"].as_str().unwrap())
        .collect()
}

#[test]
fn a_review_has_each_warning_of_the_export_in_its_order() {
    let harness = Harness::start();
    let (pages, _) = print_project(&harness, "deck");
    create_project_sized(&harness, "flyer", 300.0, 300.0);
    let wide = shape(250.0, 60.0, 50.0, 50.0, json!({}));
    change(&harness, "flyer", None, wide);
    let bleed = json!({ "op": "updateCanvas", "bleed": sides(9.0) });
    change(&harness, "flyer", None, bleed);
    write_page_set(
        &harness,
        "mixed",
        r#"{"pages":[{"project":"flyer"},{"project":"deck"}]}"#,
    );
    let mut compared = 0;
    for format in [
        json!({ "format": "png" }),
        json!({ "format": "svg" }),
        json!({ "format": "jpeg" }),
        json!({ "format": "webp" }),
        json!({ "format": "pdf", "print": true }),
        json!({ "format": "pdf", "pdfMode": "vector", "pageSize": "a4" }),
    ] {
        let pdf = format["format"] == "pdf";
        let mut selections = vec![
            json!({ "pageNumbers": "2" }),
            json!({ "pageIds": [pages[2]] }),
            json!({ "pages": "mixed:2" }),
        ];
        if pdf {
            selections.push(json!({ "pageNumbers": "1,3" }));
            selections.push(json!({ "pageNumbers": "1-3", "expectedPages": pages }));
            selections.push(json!({ "pages": "mixed" }));
        } else {
            selections.push(json!({ "separateFiles": true }));
        }
        for selection in selections {
            for scale in [1.0, 2.0] {
                let mut body = format.clone();
                let fields = body.as_object_mut().unwrap();
                fields.insert("scale".into(), json!(scale));
                fields.extend(selection.as_object().unwrap().clone());
                let found = review(&harness, "deck", &body);
                let written = send(&harness, "deck", "export", &body);
                assert_eq!(written.status, 200, "{body}: {}", written.json());
                assert_eq!(
                    json!(joined(&found)),
                    written.json()["warnings"],
                    "{body}: {found}"
                );
                assert!(!found.to_string().contains("refusal"), "{body}: {found}");
                compared += joined(&found).len();
            }
        }
    }
    assert!(compared >= 50, "the fixtures have warnings: {compared}");

    // Requests without a page field: the same warnings, and now with a page.
    for body in [
        json!({ "format": "pdf", "pdfMode": "vector" }),
        json!({ "format": "png", "pageId": pages[2] }),
        json!({}),
    ] {
        let found = review(&harness, "deck", &body);
        let written = send(&harness, "deck", "export", &body).json();
        let plain = |warnings: &[Value]| -> Vec<(Value, Value)> {
            warnings
                .iter()
                .map(|warning| (warning["code"].clone(), warning["layerId"].clone()))
                .collect()
        };
        assert_eq!(
            plain(&joined(&found)),
            plain(written["warnings"].as_array().unwrap()),
            "{body}"
        );
    }
}

#[test]
fn a_review_names_the_page_the_layer_and_the_values() {
    let harness = Harness::start();
    let (pages, [text, shadow, edge]) = print_project(&harness, "deck");
    let vector = json!({ "format": "pdf", "pdfMode": "vector" });
    let found = review(&harness, "deck", &vector);
    let list = http::get(&harness.url("/api/projects/deck/pages")).json();
    for (index, page) in found["pages"].as_array().unwrap().iter().enumerate() {
        assert_eq!(page["pageId"], json!(pages[index]));
        assert_eq!(page["number"], json!(index + 1));
        assert_eq!(page["project"], "deck");
        assert_eq!(page["revision"], list["pages"][index]["revision"], "{list}");
        assert!(page["revision"].is_string());
    }
    assert_eq!(codes(&found["pages"][0]), Vec::<&str>::new());
    assert_eq!(
        codes(&found["pages"][1]),
        ["contentOutsideMargins", "pdfVectorFallback"]
    );
    let [outside, fallback] = [0, 1].map(|at| &found["pages"][1]["warnings"][at]);
    assert_eq!(outside["layerId"], json!(text));
    assert_eq!(outside["layerName"], "Title");
    assert_eq!(outside["details"]["sides"], json!(["top", "left"]));
    assert_eq!(fallback["layerId"], json!(shadow));
    assert_eq!(fallback["layerName"], "Card");
    // The effects of the panel, not the filter primitives of the grain.
    assert_eq!(
        fallback["details"]["effects"],
        json!(["dropShadow", "grain"])
    );
    assert_eq!(codes(&found["pages"][2]), ["contentInsideBleed"]);
    assert_eq!(found["pages"][2]["warnings"][0]["layerId"], json!(edge));

    // A text layer without a name has the start of its text, as in the editor.
    let long = "Bold  words that are here\nand that do not come to an end soon";
    change(
        &harness,
        "deck",
        Some(&pages[0]),
        json!({
            "op": "create", "position": { "at": "root" }, "type": "text", "text": long,
            "transform": { "x": 1.0, "y": 60.0, "width": 300.0, "height": 80.0 },
            "fontFamily": "Noto Sans", "fontSize": 10.0
        }),
    );
    let unnamed = review(&harness, "deck", &vector);
    assert_eq!(
        unnamed["pages"][0]["warnings"][0]["layerName"],
        "Bold words that are here and that do no…",
    );

    // One page keeps its number, also in the text of a fallback.
    let one = review(
        &harness,
        "deck",
        &json!({ "format": "pdf", "pdfMode": "vector", "pageId": pages[1] }),
    );
    assert_eq!(one["pages"].as_array().unwrap().len(), 1);
    assert_eq!(one["pages"][0]["number"], 2);
    let message = one["pages"][0]["warnings"][1]["message"].as_str().unwrap();
    assert!(message.starts_with("page 2, layer "), "{message}");
    // The raster mode has no fallbacks.
    let raster = review(&harness, "deck", &json!({ "format": "pdf" }));
    assert_eq!(codes(&raster["pages"][1]), ["contentOutsideMargins"]);
}

#[test]
fn a_review_of_a_page_set_has_the_numbers_and_the_revisions_of_the_set() {
    let harness = Harness::start();
    for id in ["one", "two", "three"] {
        create_project_sized(&harness, id, 100.0, 100.0);
    }
    write_page_set(
        &harness,
        "all",
        r#"{"pages":[{"project":"one"},{"project":"two"},{"project":"three"}]}"#,
    );
    let revision = |id: &str| {
        http::get(&harness.url(&format!("/api/projects/{id}/pages"))).json()["pages"][0]["revision"]
            .clone()
    };
    let wanted = [revision("two"), revision("three")];
    assert!(wanted[0].is_string());
    let body = json!({ "format": "pdf", "pages": "all:2-3" });
    let open = review(&harness, "one", &body);
    for id in ["two", "three"] {
        let closed = http::post_json(
            &harness.url(&format!("/api/projects/{id}/close")),
            &json!({}),
        );
        assert!(closed.status < 300);
    }
    let closed = review(&harness, "one", &body);
    assert_eq!(open, closed, "an open and a closed project are the same");
    for (index, id) in ["two", "three"].into_iter().enumerate() {
        let page = &open["pages"][index];
        assert_eq!(page["project"], id);
        assert_eq!(page["number"], json!(index + 2));
        assert_eq!(page["revision"], wanted[index]);
    }
    let shape = shape(0.0, 0.0, 10.0, 10.0, json!({}));
    change(&harness, "three", None, shape);
    let changed = review(&harness, "one", &body);
    assert_eq!(changed["pages"][0]["revision"], wanted[0]);
    assert_ne!(changed["pages"][1]["revision"], wanted[1]);
}

#[test]
fn a_page_set_with_other_projects_than_the_expected_ones_is_refused() {
    let harness = Harness::start();
    for id in ["a", "b", "c"] {
        create_project_sized(&harness, id, 100.0, 100.0);
    }
    write_page_set(
        &harness,
        "all",
        r#"{"pages":[{"project":"a"},{"project":"b"}]}"#,
    );
    let body =
        json!({ "format": "pdf", "pages": "all", "expectedPages": ["a", "b"], "name": "out" });
    let part =
        json!({ "format": "png", "pages": "all:2", "expectedPages": ["a", "b"], "name": "part" });
    for body in [&body, &part] {
        assert_eq!(send(&harness, "a", "export", body).status, 200);
        review(&harness, "a", body);
    }
    let file = directory(&harness, "a").join("exports").join("out.pdf");
    let before = std::fs::read(&file).unwrap();
    for manifest in [
        r#"{"pages":[{"project":"a"},{"project":"c"},{"project":"b"}]}"#,
        r#"{"pages":[{"project":"b"},{"project":"a"}]}"#,
        r#"{"pages":[{"project":"a"}]}"#,
    ] {
        write_page_set(&harness, "all", manifest);
        for body in [&body, &part] {
            for route in ["export", "export-review"] {
                let refused = send(&harness, "a", route, body);
                assert_eq!(refused.status, 409, "{route}: {}", refused.json());
                assert_eq!(error_code(&refused), "pageListChanged");
                assert_eq!(
                    refused.json()["error"]["details"]["expected"],
                    json!(["a", "b"])
                );
            }
        }
    }
    assert_eq!(std::fs::read(&file).unwrap(), before, "the file stays");
    // Without the field, the set is the one of now.
    let plain = json!({ "format": "pdf", "pages": "all" });
    assert_eq!(send(&harness, "a", "export", &plain).json()["pages"], 1);
}

/// Changes the document of a page while no program has the project open.
fn rewrite(harness: &Harness, project: &str, page: &str, change: impl Fn(&mut Value)) {
    let closed = send(harness, project, "close", &json!({}));
    assert!(closed.status < 300, "{}", closed.status);
    let folder = directory(harness, project);
    let of_page = folder.join("pages").join(page);
    let folder = if of_page.is_dir() { of_page } else { folder };
    let file = folder.join("document.json");
    let mut document: Value = serde_json::from_slice(&std::fs::read(&file).unwrap()).unwrap();
    change(&mut document);
    std::fs::write(&file, serde_json::to_vec_pretty(&document).unwrap()).unwrap();
}

#[test]
fn one_refused_page_does_not_hide_the_other_pages() {
    let harness = Harness::start();
    let (pages, [text, _, edge]) = print_project(&harness, "deck");
    let refused = |what: &str, code: &str, layer: Option<&str>, warnings: &[&str]| {
        for format in [
            json!({ "format": "png", "separateFiles": true }),
            json!({ "format": "svg", "separateFiles": true }),
            json!({ "format": "pdf", "pageNumbers": "1-3" }),
            json!({ "format": "pdf", "pdfMode": "vector", "pageNumbers": "1-3" }),
        ] {
            let found = review(&harness, "deck", &format);
            let refusal = &found["pages"][1]["refusal"];
            assert_eq!(refusal["code"], code, "{what} {format}: {found}");
            assert_eq!(refusal["layerId"], json!(layer), "{what} {format}");
            assert_eq!(codes(&found["pages"][1]), warnings, "{what} {format}");
            assert_eq!(codes(&found["pages"][2]), ["contentInsideBleed"]);
            assert_eq!(found["pages"][2]["warnings"][0]["layerId"], json!(edge));
            assert!(found.get("refusal").is_none(), "{found}");
            // The export says the same, and nothing about this machine.
            let export = send(&harness, "deck", "export", &format);
            assert!(export.status >= 400, "{what} {format}");
            let error = &export.json()["error"];
            for field in ["code", "message", "details"] {
                assert_eq!(refusal[field], error[field], "{what} {format}");
            }
            let root = harness.root().to_str().unwrap();
            assert!(!found.to_string().contains(root), "{found}");
        }
    };
    let page = &pages[1];
    rewrite(&harness, "deck", page, |document| {
        document["layers"][0]["fontFamily"] = json!("No Such Font");
    });
    refused("font", "missingFont", Some(&text), &[]);
    rewrite(&harness, "deck", page, |document| {
        document["layers"][0]["fontFamily"] = json!("Noto Sans");
        document["layers"][0]["effects"] = json!([{ "type": "futureEffect" }]);
    });
    refused(
        "effect",
        "renderFailed",
        Some(&text),
        &["contentOutsideMargins"],
    );
    rewrite(&harness, "deck", page, |document| {
        document["layers"][0]["effects"] = json!([]);
    });

    // A picture that goes away while the project is open.
    let picture = {
        let mut bytes = Vec::new();
        let mut encoder = png::Encoder::new(&mut bytes, 1, 1);
        encoder.set_color(png::ColorType::Rgb);
        let mut writer = encoder.write_header().unwrap();
        writer.write_image_data(&[1, 2, 3]).unwrap();
        drop(writer);
        bytes
    };
    let url = harness.url("/api/projects/deck/assets?filename=photo.png");
    let done = http::post_bytes(&url, "image/png", &picture);
    assert!(done.status < 300, "{}", done.json());
    for entry in std::fs::read_dir(directory(&harness, "deck").join("assets")).unwrap() {
        std::fs::remove_file(entry.unwrap().path()).unwrap();
    }
    let body = json!({ "format": "png", "pageId": pages[0] });
    let found = review(&harness, "deck", &body);
    let export = send(&harness, "deck", "export", &body).json();
    let refusal = &found["pages"][0]["refusal"];
    assert_eq!(refusal["code"], export["error"]["code"], "{found}");
    assert_eq!(refusal["message"], export["error"]["message"]);
    assert_eq!(refusal["details"], export["error"]["details"]);
    assert!(!found.to_string().contains(harness.root().to_str().unwrap()));
}

#[test]
fn a_size_that_the_export_refuses_is_a_refusal_of_the_review() {
    let harness = Harness::start();
    create_project_sized(&harness, "thin", 16.0, 1.0);
    for (format, scale, code) in [
        ("png", 0.0, Some("badRequest")),
        ("jpeg", 0.0, Some("badRequest")),
        ("webp", 0.0, Some("badRequest")),
        ("pdf", 0.0, Some("badRequest")),
        ("svg", 0.0, None),
        ("vector", 0.0, None),
        ("png", -1.0, Some("badRequest")),
        ("webp", 1024.0, None),
        ("webp", 1024.0625, Some("exportEncodingFailed")),
        ("jpeg", 4095.9375, None),
        ("jpeg", 4096.0, Some("exportEncodingFailed")),
        ("png", 40_000_000.0, Some("renderFailed")),
        ("pdf", 40_000_000.0, Some("renderFailed")),
    ] {
        let body = match format {
            "vector" => json!({ "format": "pdf", "pdfMode": "vector", "scale": scale }),
            _ => json!({ "format": format, "scale": scale }),
        };
        // JPEG 65535 x 4096 pixels is a gigabyte; its limit is seen from above.
        if code.is_none() && scale > 2000.0 {
            assert!(review(&harness, "thin", &body)["pages"][0]["refusal"].is_null());
            continue;
        }
        if format == "jpeg" && scale > 2000.0 {
            let found = review(&harness, "thin", &body);
            assert_eq!(found["pages"][0]["refusal"]["code"], json!(code));
            continue;
        }
        let found = review(&harness, "thin", &body)["pages"][0]["refusal"]["code"].clone();
        let export = send(&harness, "thin", "export", &body);
        let error = export.json()["error"]["code"].clone();
        assert_eq!((&found, &error), (&json!(code), &json!(code)), "{body}");
    }
}

#[test]
fn the_limits_of_all_pages_together_keep_the_warnings_of_each_page() {
    let harness = Harness::start();
    let pages = paged_project(&harness, "deck");
    let compare = |body: &Value| {
        let found = review(&harness, "deck", body);
        let export = send(&harness, "deck", "export", body);
        let error = &export.json()["error"];
        assert!(export.status >= 400, "{body}");
        for field in ["code", "message", "details"] {
            assert_eq!(found["refusal"][field], error[field], "{body}");
        }
        assert_eq!(found["pages"].as_array().unwrap().len(), 3);
    };
    // 3 x 400 x 200 at scale 50 are 600 megapixels.
    compare(&json!({ "format": "pdf", "scale": 50 }));
    compare(&json!({ "format": "png", "scale": 50, "separateFiles": true }));

    // Seventeen shadows of 25 megapixels, over three pages. The export draws
    // sixteen of them before it refuses, so only the review runs here.
    for index in 0..17 {
        let shadow = json!({ "effects": [
            { "type": "dropShadow", "dx": 2, "dy": 2, "blur": 50, "color": "#00000080" }
        ]});
        change(
            &harness,
            "deck",
            Some(&pages[index % 3]),
            shape(0.0, 0.0, 30000.0, 30000.0, shadow),
        );
    }
    let body = json!({ "format": "pdf", "pdfMode": "vector" });
    let found = review(&harness, "deck", &body);
    assert_eq!(found["refusal"]["code"], "pdfPixelLimitExceeded", "{found}");
    let counts: Vec<usize> = found["pages"]
        .as_array()
        .unwrap()
        .iter()
        .map(|page| codes(page).len())
        .collect();
    assert_eq!(counts, [6, 6, 5], "each page keeps its entries");
}

#[test]
fn a_request_that_the_export_refuses_is_refused_with_the_same_answer() {
    let harness = Harness::start();
    let pages = paged_project(&harness, "deck");
    write_page_set(&harness, "set", r#"{"pages":[{"project":"deck"}]}"#);
    write_page_set(&harness, "broken", r#"{"pages":[{"project":"gone"}]}"#);
    for body in [
        json!({ "format": "gif" }),
        json!({ "colorSpace": "cmyk" }),
        json!({ "format": "png", "print": true }),
        json!({ "format": "webp", "quality": 80 }),
        json!({ "name": "../out" }),
        json!({ "nmae": "x" }),
        json!({ "pageNumbers": "4" }),
        json!({ "pageNumbers": "1-3" }),
        json!({ "pageNumbers": "" }),
        json!({ "pageId": "nope" }),
        json!({ "pageId": "doc_01ARZ3NDEKTSV4RRFFQ69G5FAV" }),
        json!({ "pageIds": ["doc_01ARZ3NDEKTSV4RRFFQ69G5FAV"] }),
        json!({ "pageIds": [] }),
        json!({ "pageId": pages[0], "pageNumbers": "1" }),
        json!({ "expectedPages": [pages[1], pages[0], pages[2]] }),
        json!({ "separateFiles": true, "format": "pdf" }),
        json!({ "pages": "nope" }),
        json!({ "pages": "broken", "format": "pdf" }),
        json!({ "pages": "set:2" }),
        json!({ "pages": "set", "pageId": pages[0] }),
        json!({ "pages": "set", "pageNumbers": "1" }),
        json!({ "pages": "set", "expectedPages": [] }),
        json!({ "pages": "set", "expectedPages": ["deck", "deck"] }),
        json!({ "pages": "broken", "format": "pdf", "expectedPages": ["gone"] }),
        json!({ "pages": "../set" }),
    ] {
        let [found, export] =
            ["export-review", "export"].map(|route| send(&harness, "deck", route, &body));
        assert!(found.status >= 400, "{body}: {}", found.json());
        assert_eq!(found.status, export.status, "{body}");
        assert_eq!(found.json(), export.json(), "{body}");
    }
    let [found, export] =
        ["export-review", "export"].map(|route| send(&harness, "gone", route, &json!({})));
    assert_eq!((found.status, found.json()), (export.status, export.json()));
    assert_eq!(error_code(&found), "noSuchProject");
}

/// Every file with its bytes and its time.
fn files(root: &Path) -> BTreeMap<PathBuf, (Vec<u8>, std::time::SystemTime)> {
    let mut found = BTreeMap::new();
    let mut folders = vec![root.to_path_buf()];
    while let Some(folder) = folders.pop() {
        for entry in std::fs::read_dir(folder).unwrap() {
            let path = entry.unwrap().path();
            if path.is_dir() {
                found.insert(path.clone(), (Vec::new(), std::time::UNIX_EPOCH));
                folders.push(path);
            } else {
                let time = std::fs::metadata(&path).unwrap().modified().unwrap();
                found.insert(path.clone(), (std::fs::read(&path).unwrap(), time));
            }
        }
    }
    found
}

#[test]
fn a_review_writes_nothing_and_says_nothing() {
    let harness = Harness::start();
    let (pages, _) = print_project(&harness, "deck");
    let folder = directory(&harness, "deck");
    let bodies = [
        json!({ "format": "png", "pageId": pages[1], "name": "out" }),
        json!({ "format": "svg", "separateFiles": true }),
        json!({ "format": "jpeg", "separateFiles": true }),
        json!({ "format": "webp", "pageNumbers": "3" }),
        json!({ "format": "pdf" }),
        json!({ "format": "pdf", "pdfMode": "vector", "expectedPages": pages }),
    ];
    let activity = || http::get(&harness.url("/api/activity")).json();
    let quiet = |what: &str, status: Option<u16>| {
        let (before, said) = (files(harness.root()), activity());
        for body in &bodies {
            let answer = send(&harness, "deck", "export-review", body);
            if let Some(status) = status {
                assert_eq!(answer.status, status, "{what} {body}: {}", answer.json());
            }
        }
        let after = files(harness.root());
        let changed: Vec<_> = before
            .keys()
            .chain(after.keys())
            .filter(|path| before.get(*path) != after.get(*path))
            .collect();
        assert!(changed.is_empty(), "{what} changed {changed:?}");
        assert_eq!(activity(), said, "{what}");
    };
    // The first open makes the lock file.
    http::get(&harness.url("/api/projects/deck/document"));
    let history = || http::get(&harness.url("/api/projects/deck/history")).json();
    let steps = history();
    quiet("a project without a fault", Some(200));
    assert_eq!(history(), steps, "the same steps to undo");

    // The last record of a journal is cut, as after a power cut.
    let journal = folder
        .join("pages")
        .join(&pages[1])
        .join("history")
        .join("journal.jsonl");
    let whole = std::fs::read(&journal).unwrap();
    std::fs::write(&journal, &whole[..whole.len() - 7]).unwrap();
    quiet("a cut journal", None);
    std::fs::write(&journal, whole).unwrap();
    quiet("the journal again", Some(200));

    // A page list that is not readable, and one that names a page twice.
    let index = folder.join("pages.json");
    let whole = std::fs::read(&index).unwrap();
    std::fs::write(&index, "{ not json").unwrap();
    quiet("a damaged page list", None);
    std::fs::write(&index, whole).unwrap();
    quiet("the page list again", Some(200));

    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt as _;
        let mode = |bits| {
            std::fs::set_permissions(&folder, std::fs::Permissions::from_mode(bits)).unwrap();
        };
        mode(0o555);
        quiet("a folder that is write-protected", Some(200));
        mode(0o755);
    }
}

/// The first request for a project after a start or a close: the opening of a
/// writable session can repair files, and a review must not.
#[test]
fn a_review_of_a_closed_project_repairs_nothing_and_agrees_with_the_opened_project() {
    let harness = Harness::start();
    let (pages, _) = print_project(&harness, "deck");
    let folder = directory(&harness, "deck");
    let bodies = [
        json!({ "format": "png" }),
        json!({ "format": "pdf", "pdfMode": "vector", "expectedPages": pages }),
        json!({ "format": "png", "pageId": pages[1] }),
    ];
    let close = || {
        let closed = http::post_json(&harness.url("/api/projects/deck/close"), &json!({}));
        assert!(closed.status < 300);
    };
    let root = folder.join("document.json");
    let page = folder.join("pages").join(&pages[1]).join("document.json");
    // The save after the journal did not finish: the file has the state before.
    let interrupt = |file: &Path, page: Option<&str>, x: f64| {
        let old = std::fs::read(file).unwrap();
        change(&harness, "deck", page, shape(x, 0.0, 30.0, 10.0, json!({})));
        close();
        std::fs::write(file, old).unwrap();
    };
    // A person changed the file by hand: document and history differ.
    let by_hand = |file: &Path| {
        close();
        let mut document: Value = serde_json::from_slice(&std::fs::read(file).unwrap()).unwrap();
        document["layers"][0]["opacity"] = json!(0.5);
        std::fs::write(file, serde_json::to_vec_pretty(&document).unwrap()).unwrap();
    };
    let cases: [(&str, &dyn Fn()); 4] = [
        ("a closed project", &close),
        ("an interrupted save", &|| interrupt(&root, None, 1.0)),
        ("an interrupted save of a page", &|| {
            interrupt(&page, Some(&pages[1]), 2.0);
        }),
        ("an edit by hand", &|| by_hand(&root)),
    ];
    for (what, prepare) in cases {
        prepare();
        let before = files(&folder);
        let first: Vec<_> = bodies
            .iter()
            .map(|body| review(&harness, "deck", body))
            .collect();
        let after = files(&folder);
        let changed: Vec<_> = before
            .keys()
            .chain(after.keys())
            .filter(|path| before.get(*path) != after.get(*path))
            .collect();
        assert!(changed.is_empty(), "{what}: the review changed {changed:?}");
        // Now with the writable session of a usual client.
        assert_eq!(
            http::get(&harness.url("/api/projects/deck/document")).status,
            200
        );
        http::get(&harness.url(&format!("/api/projects/deck/document?pageId={}", pages[1])));
        for (body, first) in bodies.iter().zip(&first) {
            assert_eq!(&review(&harness, "deck", body), first, "{what}: {body}");
        }
    }
}

/// The review reads only the header of an image. Its answer is still the one
/// of the export, which reads all of the file.
#[test]
fn a_review_of_images_agrees_with_the_export() {
    let harness = Harness::start();
    create_project_sized(&harness, "deck", 400.0, 300.0);
    change(
        &harness,
        "deck",
        None,
        shape(20.0, 20.0, 200.0, 90.0, json!({})),
    );
    let mut folder = PathBuf::new();
    for (format, extension) in [
        ("png", "png"),
        ("jpeg", "jpg"),
        ("webp", "webp"),
        ("svg", "svg"),
    ] {
        let body = json!({ "format": format, "name": "photo" });
        assert_eq!(send(&harness, "deck", "export", &body).status, 200);
        let path = format!("/api/projects/deck/exports/photo.{extension}");
        let photo = http::get(&harness.url(&path)).body;
        let target = format!("in-{format}");
        create_project_sized(&harness, &target, 500.0, 500.0);
        let path = format!("/api/projects/{target}/assets?filename=photo.{extension}");
        let uploaded =
            http::post_bytes(&harness.url(&path), "application/octet-stream", &photo).json();
        let asset = uploaded["asset"]["id"].clone();
        assert!(asset.is_string(), "{uploaded}");
        // A soft picture with a shadow, and one that `cover` cuts.
        for (x, more) in [
            (
                0.0,
                json!({ "effects": [{ "type": "dropShadow", "dx": 2, "dy": 2, "blur": 3, "color": "#00000080" }] }),
            ),
            (10.0, json!({ "fit": "cover" })),
        ] {
            let mut picture = json!({
                "op": "create", "position": { "at": "root" }, "type": "image", "asset": asset,
                "transform": { "x": x, "y": 0.0, "width": 450.0, "height": 450.0 }
            });
            let fields = picture.as_object_mut().unwrap();
            fields.extend(more.as_object().unwrap().clone());
            change(&harness, &target, None, picture);
        }
        for body in [
            json!({ "format": "pdf", "pdfMode": "vector", "pageNumbers": "1" }),
            json!({ "format": "pdf", "pageNumbers": "1" }),
            json!({ "format": "png", "scale": 2.0, "pageNumbers": "1" }),
            json!({ "format": "svg", "pageNumbers": "1" }),
        ] {
            let found = review(&harness, &target, &body);
            let written = send(&harness, &target, "export", &body).json();
            assert_eq!(
                json!(joined(&found)),
                written["warnings"],
                "{format} {body}"
            );
            if body["pdfMode"] == "vector" {
                assert!(found.to_string().contains("pdfVectorFallback"), "{found}");
            }
        }
        if format == "jpeg" {
            folder = directory(&harness, &target).join("assets");
        }
    }

    // A header that the export refuses: two colors for each pixel.
    let file = std::fs::read_dir(&folder)
        .unwrap()
        .map(|entry| entry.unwrap().path())
        .find(|path| path.extension().is_some_and(|extension| extension == "jpg"))
        .unwrap();
    let mut bytes = std::fs::read(&file).unwrap();
    let size = bytes
        .windows(2)
        .position(|pair| pair == [0xff, 0xc0])
        .unwrap();
    bytes[size + 9] = 2;
    std::fs::write(&file, bytes).unwrap();
    let body = json!({ "format": "pdf", "pdfMode": "vector", "pageNumbers": "1" });
    let written = send(&harness, "in-jpeg", "export", &body);
    assert_ne!(written.status, 200);
    let found = review(&harness, "in-jpeg", &body);
    assert_eq!(
        found["pages"][0]["refusal"]["code"].as_str(),
        Some(error_code(&written).as_str()),
        "{found}"
    );
}

/// Closes a project in the server.
fn closed(harness: &Harness, id: &str) {
    let closed = http::post_json(
        &harness.url(&format!("/api/projects/{id}/close")),
        &json!({}),
    );
    assert!(closed.status < 300);
}

#[test]
fn a_review_of_a_page_set_opens_no_project() {
    let harness = Harness::start();
    for id in ["a", "b", "outside"] {
        create_project_sized(&harness, id, 100.0, 100.0);
    }
    let set = r#"{"pages":[{"project":"a"},{"project":"b"}]}"#;
    write_page_set(&harness, "all", set);
    let folders = ["a", "b", "outside"].map(|id| directory(&harness, id));
    // The save after the journal did not finish in the first page.
    let document = folders[0].join("document.json");
    let old = std::fs::read(&document).unwrap();
    change(&harness, "a", None, shape(1.0, 0.0, 30.0, 10.0, json!({})));
    for id in ["a", "b", "outside"] {
        closed(&harness, id);
    }
    std::fs::write(&document, old).unwrap();
    let before = folders.each_ref().map(|folder| files(folder));
    let body = json!({ "format": "pdf", "pages": "all" });
    let first = review(&harness, "outside", &body);
    let member = review(&harness, "a", &body);
    let after = folders.each_ref().map(|folder| files(folder));
    assert!(before == after, "a review changed a file or made a lock");
    assert_eq!(first, member);
    let missing = send(&harness, "nobody", "export-review", &body);
    let exported = send(&harness, "nobody", "export", &body);
    assert_eq!(missing.status, exported.status);
    assert_eq!(error_code(&missing), error_code(&exported));
}

#[test]
fn a_page_set_that_changes_all_the_time_gives_only_the_expected_projects() {
    use std::sync::atomic::{AtomicBool, Ordering};
    let harness = Harness::start();
    for (id, width) in [("a", 100.0), ("b", 200.0), ("c", 300.0)] {
        create_project_sized(&harness, id, width, 100.0);
    }
    let sets = [
        r#"{"pages":[{"project":"a"},{"project":"b"}]}"#,
        r#"{"pages":[{"project":"a"},{"project":"c"}]}"#,
    ];
    write_page_set(&harness, "deck", sets[0]);
    let file = harness.root().join("page-sets").join("deck.json");
    let stop = AtomicBool::new(false);
    let answers = std::thread::scope(|scope| {
        scope.spawn(|| {
            let next = file.with_extension("next");
            for at in 0.. {
                if stop.load(Ordering::Relaxed) {
                    break;
                }
                // A reader sees one of the two sets, never a part of one.
                std::fs::write(&next, sets[at % 2]).unwrap();
                let _ = std::fs::rename(&next, &file);
            }
        });
        let body = json!({ "format": "png", "pages": "deck:2", "expectedPages": ["a", "b"] });
        let answers: Vec<_> = (0..400)
            .map(|at| {
                let route = if at % 2 == 0 {
                    "export-review"
                } else {
                    "export"
                };
                (route, send(&harness, "a", route, &body))
            })
            .collect();
        stop.store(true, Ordering::Relaxed);
        answers
    });
    let mut done = BTreeMap::new();
    for (route, answer) in answers {
        if answer.status != 200 {
            continue;
        }
        let answer = answer.json();
        if route == "export" {
            assert_eq!(answer["width"], 200, "{answer}");
        } else {
            assert_eq!(answer["pages"][0]["project"], "b", "{answer}");
        }
        *done.entry(route).or_insert(0) += 1;
    }
    assert!(done.len() == 2, "both routes answered: {done:?}");
}
