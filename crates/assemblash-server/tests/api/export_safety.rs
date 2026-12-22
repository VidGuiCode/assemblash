//! Where an export may write and read, which page it reads, and what a
//! refusal says (1.17.3), over a real socket.

#[cfg(unix)]
use std::path::Path;
use std::path::PathBuf;

use assemblash_core::workspace::PROJECTS_DIR;
use serde_json::{json, Value};

use super::{create_project, error_code, http, paged_project, Harness};

fn directory(harness: &Harness, id: &str) -> PathBuf {
    harness.root().join(PROJECTS_DIR).join(id)
}

fn export(harness: &Harness, project: &str, body: &Value) -> http::Response {
    http::post_json(
        &harness.url(&format!("/api/projects/{project}/export")),
        body,
    )
}

#[cfg(unix)]
fn names(folder: &Path) -> Vec<String> {
    let mut names: Vec<String> = std::fs::read_dir(folder)
        .unwrap()
        .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    names.sort();
    names
}

/// One way to write an export: its name and its request.
#[cfg(unix)]
type Write<'a> = (&'static str, Box<dyn Fn() -> http::Response + 'a>);

/// One request for each way that writes into `exports/`.
#[cfg(unix)]
fn writes(harness: &Harness) -> Vec<Write<'_>> {
    let sets = harness.root().join("page-sets");
    std::fs::create_dir_all(&sets).unwrap();
    std::fs::write(sets.join("one.json"), r#"{"pages":[{"project":"other"}]}"#).unwrap();
    create_project(harness, "other");
    vec![
        (
            "one file",
            Box::new(|| export(harness, "deck", &json!({ "name": "a" }))),
        ),
        (
            "all pages",
            Box::new(|| export(harness, "deck", &json!({ "name": "a", "format": "pdf" }))),
        ),
        (
            "selected pages",
            Box::new(|| {
                export(
                    harness,
                    "deck",
                    &json!({ "name": "a", "pageNumbers": "2", "format": "svg" }),
                )
            }),
        ),
        (
            "separate files",
            Box::new(|| {
                export(
                    harness,
                    "deck",
                    &json!({ "name": "a", "separateFiles": true }),
                )
            }),
        ),
        (
            "page set",
            Box::new(|| {
                export(
                    harness,
                    "deck",
                    &json!({ "name": "a", "format": "pdf", "pages": "one" }),
                )
            }),
        ),
        (
            "variants",
            Box::new(|| {
                http::post_json(
                    &harness.url("/api/projects/deck/variants"),
                    &json!({ "variants": [{ "name": "a", "values": {} }] }),
                )
            }),
        ),
    ]
}

#[cfg(unix)]
#[test]
fn an_exports_folder_that_leads_out_of_the_project_is_not_used() {
    let harness = Harness::start();
    paged_project(&harness, "deck");
    let outside = tempfile::tempdir().unwrap();
    std::fs::write(outside.path().join("secret.png"), b"secret").unwrap();
    let exports = directory(&harness, "deck").join("exports");
    let requests = writes(&harness);
    for target in [
        outside.path().to_path_buf(),
        outside.path().join("not-there"),
        // Inside the project, but these folders are not for exports.
        directory(&harness, "deck").join("assets"),
        directory(&harness, "deck").join("pages"),
    ] {
        let _ = std::fs::remove_file(&exports);
        std::os::unix::fs::symlink(&target, &exports).unwrap();
        let before = names(&directory(&harness, "deck").join("assets"));
        for (what, request) in &requests {
            let response = request();
            assert_eq!(
                response.status,
                409,
                "{what} to {}: {}",
                target.display(),
                response.json()
            );
            let text = response.json().to_string();
            assert!(!text.contains(outside.path().to_str().unwrap()), "{text}");
        }
        assert_eq!(names(outside.path()), ["secret.png"]);
        assert_eq!(names(&directory(&harness, "deck").join("assets")), before);
    }
    let _ = std::fs::remove_file(&exports);
    std::os::unix::fs::symlink(outside.path(), &exports).unwrap();
    let read = http::get(&harness.url("/api/projects/deck/exports/secret.png"));
    assert_eq!(
        (read.status, error_code(&read).as_str()),
        (409, "exportOutsideProject")
    );
}

/// The folder is outside, and the file in it leads back into the project. A
/// write would replace the file in the folder outside.
#[cfg(unix)]
#[test]
fn an_outside_folder_is_not_used_when_its_files_lead_back() {
    let harness = Harness::start();
    paged_project(&harness, "deck");
    let project = directory(&harness, "deck");
    let outside = tempfile::tempdir().unwrap();
    std::fs::create_dir(project.join("mine")).unwrap();
    std::fs::write(project.join("mine/real"), b"real").unwrap();
    for name in ["a.png", "a.pdf", "a.svg", "a-1.png", "a-2.png", "a-3.png"] {
        std::os::unix::fs::symlink(project.join("mine/real"), outside.path().join(name)).unwrap();
    }
    std::os::unix::fs::symlink(outside.path(), project.join("exports")).unwrap();
    let before = names(outside.path());
    for (what, request) in writes(&harness) {
        let response = request();
        assert_eq!(
            (response.status, error_code(&response).as_str()),
            (409, "exportOutsideProject"),
            "{what}"
        );
        assert_eq!(names(outside.path()), before, "{what}");
        assert!(outside.path().join("a.png").is_symlink(), "{what}");
    }
    let read = http::get(&harness.url("/api/projects/deck/exports/a.png"));
    assert_eq!(
        (read.status, error_code(&read).as_str()),
        (409, "exportOutsideProject")
    );
}

#[cfg(unix)]
#[test]
fn an_export_file_that_leads_out_of_the_project_is_not_written_and_not_read() {
    let harness = Harness::start();
    paged_project(&harness, "deck");
    let outside = tempfile::tempdir().unwrap();
    let secret = outside.path().join("secret");
    std::fs::write(&secret, b"secret").unwrap();
    let exports = directory(&harness, "deck").join("exports");
    std::fs::create_dir(&exports).unwrap();
    for name in ["a.png", "a.pdf", "a.svg", "a-3.png"] {
        std::os::unix::fs::symlink(&secret, exports.join(name)).unwrap();
    }
    let before = names(&exports);
    for (what, request) in writes(&harness) {
        let response = request();
        assert_eq!(
            (response.status, error_code(&response).as_str()),
            (409, "exportOutsideProject"),
            "{what}"
        );
        assert_eq!(std::fs::read(&secret).unwrap(), b"secret", "{what}");
        assert_eq!(names(&exports), before, "{what}");
    }
    let read = http::get(&harness.url("/api/projects/deck/exports/a.png"));
    assert_eq!(
        (read.status, error_code(&read).as_str()),
        (409, "exportOutsideProject")
    );

    // A link that stays in the folder of the exports is a normal file.
    std::fs::write(exports.join("real.png"), b"real").unwrap();
    std::os::unix::fs::symlink("real.png", exports.join("near.png")).unwrap();
    let read = http::get(&harness.url("/api/projects/deck/exports/near.png"));
    assert_eq!(
        (read.status, read.body.as_slice()),
        (200, b"real".as_slice())
    );
}

/// A write to a pipe without a reader waits for ever, and a rename removes
/// the pipe. Reading one waits too.
#[cfg(unix)]
#[test]
fn a_pipe_in_the_exports_folder_is_refused_before_a_file_is_written() {
    let harness = Harness::start();
    paged_project(&harness, "deck");
    let exports = directory(&harness, "deck").join("exports");
    std::fs::create_dir(&exports).unwrap();
    for name in ["a.png", "a-3.png"] {
        let made = std::process::Command::new("mkfifo")
            .arg(exports.join(name))
            .status()
            .unwrap();
        assert!(made.success());
    }
    for body in [
        json!({ "name": "a", "separateFiles": true }),
        json!({ "name": "a", "pageNumbers": "1" }),
        json!({ "name": "a" }),
    ] {
        let response = export(&harness, "deck", &body);
        assert_eq!(
            (response.status, error_code(&response).as_str()),
            (409, "exportOverSpecialFile"),
            "{body}: {}",
            response.json()
        );
        assert_eq!(names(&exports), ["a-3.png", "a.png"], "{body}");
    }
    let read = http::get(&harness.url("/api/projects/deck/exports/a.png"));
    assert_eq!(read.status, 404);
}

/// The answer names the bytes that it wrote, and a read names the bytes that
/// it gives. A client sees when another export took the file in between.
#[test]
fn the_answer_and_the_download_name_their_bytes() {
    let harness = Harness::start();
    paged_project(&harness, "deck");
    let header =
        |response: &http::Response| response.header("x-assemblash-hash").unwrap_or_default();
    let url = harness.url("/api/projects/deck/exports/a.png");
    let one = export(&harness, "deck", &json!({ "name": "a" })).json();
    let read = http::get(&url);
    let wanted = assemblash_core::storage::hash_bytes(&read.body);
    assert_eq!(one["hash"], json!(wanted));
    assert_eq!(header(&read), wanted);
    export(&harness, "deck", &json!({ "name": "a", "scale": 2.0 }));
    assert_ne!(json!(header(&http::get(&url))), one["hash"]);

    let set = export(
        &harness,
        "deck",
        &json!({ "name": "a", "separateFiles": true }),
    )
    .json();
    for file in set["files"].as_array().unwrap() {
        let path = file["path"].as_str().unwrap();
        let read = http::get(&harness.url(&format!("/api/projects/deck/{path}")));
        assert_eq!(json!(header(&read)), file["hash"], "{path}");
    }
    assert_eq!(
        set["hash"], set["files"][0]["hash"],
        "of the first file, as path is"
    );
}

/// The folder of page 2 holds the document of page 3. A selection with page 2
/// refuses, and one without it does not read that folder.
#[test]
fn a_selection_never_holds_the_document_of_another_page() {
    let harness = Harness::start();
    let ids = paged_project(&harness, "deck");
    let page = |id: &str| {
        directory(&harness, "deck")
            .join("pages")
            .join(id)
            .join("document.json")
    };
    let kept = std::fs::read(page(&ids[1])).unwrap();
    std::fs::copy(page(&ids[2]), page(&ids[1])).unwrap();
    for body in [
        json!({ "pageNumbers": "2" }),
        json!({ "pageIds": [ids[1]], "format": "pdf" }),
        json!({ "separateFiles": true }),
    ] {
        let refused = export(&harness, "deck", &body);
        let error = &refused.json()["error"];
        assert_eq!(
            (refused.status, error_code(&refused).as_str()),
            (422, "pageDocumentMismatch"),
            "{body}: {error}"
        );
        let pages = json!({ "pageId": ids[1], "foundPageId": ids[2] });
        for name in ["pageId", "foundPageId"] {
            assert_eq!(error["details"][name], pages[name], "{body}: {error}");
        }
    }
    let other = export(&harness, "deck", &json!({ "pageNumbers": "3" }));
    assert_eq!(other.status, 200, "{}", other.json());
    std::fs::write(page(&ids[1]), kept).unwrap();
    let back = export(&harness, "deck", &json!({ "pageNumbers": "2" }));
    assert_eq!(back.status, 200, "{}", back.json());
}

/// A client of the server has no use for a path on it. It gets the project,
/// the page, and the path in the project.
#[test]
fn a_damaged_file_is_named_without_a_path_of_the_server() {
    let harness = Harness::start();
    let ids = paged_project(&harness, "deck");
    create_project(&harness, "plain");
    let closed = http::post_json(&harness.url("/api/projects/plain/close"), &json!({}));
    assert!(closed.status < 300, "{}", closed.status);
    let asked = &ids[1];
    let file = format!("pages/{asked}/document.json");
    std::fs::write(directory(&harness, "deck").join(&file), "{ not json").unwrap();
    std::fs::write(
        directory(&harness, "plain").join("document.json"),
        "{ not json",
    )
    .unwrap();
    let get = |path: &str| http::get(&harness.url(&format!("/api/projects/{path}")));
    let root = harness.root().to_str().unwrap().to_owned();
    for (what, response) in [
        ("list", get("deck/pages")),
        ("document", get(&format!("deck/document?pageId={asked}"))),
        ("preview", get(&format!("deck/preview.png?pageId={asked}"))),
        (
            "export",
            export(&harness, "deck", &json!({ "pageNumbers": "2" })),
        ),
        ("pdf", export(&harness, "deck", &json!({ "format": "pdf" }))),
    ] {
        let body = response.json();
        assert!(response.status >= 400, "{what}: {body}");
        assert!(!body.to_string().contains(&root), "{what}: {body}");
        let error = &body["error"];
        assert!(
            error["message"].as_str().unwrap().contains(asked),
            "{what}: {body}"
        );
        assert_eq!(error["details"]["project"], "deck", "{what}: {body}");
        assert_eq!(error["details"]["pageId"], json!(asked), "{what}: {body}");
        assert_eq!(error["details"]["path"], json!(file), "{what}: {body}");
    }
    let body = get("plain/history").json();
    assert!(!body.to_string().contains(&root), "{body}");
    assert_eq!(body["error"]["details"]["project"], "plain", "{body}");
    assert_eq!(body["error"]["details"]["path"], "document.json", "{body}");
    let list = http::get(&harness.url("/api/projects")).json();
    assert!(list.to_string().contains("plain"), "{list}");
    assert!(!list.to_string().contains(&root), "{list}");
}
