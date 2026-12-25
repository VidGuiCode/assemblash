//! Changes that compare what the caller saw (1.17.7): undo and redo of one
//! named step, the checked removal of a page, and generated layers.

use serde_json::{json, Value};

use super::{create_project, error_code, http, Harness};

struct Client<'a> {
    harness: &'a Harness,
}

impl Client<'_> {
    fn url(&self, rest: &str) -> String {
        self.harness.url(&format!("/api/projects/p/{rest}"))
    }
    fn post(&self, rest: &str, body: Value) -> http::Response {
        http::post_json(&self.url(rest), &body)
    }
    fn done(&self, rest: &str, body: Value) -> Value {
        let answer = self.post(rest, body);
        assert!(answer.status < 300, "{rest}: {}", answer.json());
        answer.json()
    }
    /// Every page, with its revision, and both history steps.
    fn pages(&self) -> Value {
        http::get(&self.url("pages")).json()
    }
    /// One edit. Answers its transaction.
    fn width(&self, page: Option<&str>, width: u32, kind: &str) -> String {
        let mut body = json!({
            "operation": { "op": "updateCanvas", "width": width },
            "actor": { "kind": kind, "detail": "a client" }
        });
        if let Some(page) = page {
            body["pageId"] = json!(page);
        }
        text(&self.done("operations", body)["transaction"])
    }
}

fn text(value: &Value) -> String {
    value.as_str().expect("a text").to_owned()
}

fn page_id(list: &Value, at: usize) -> String {
    text(&list["pages"][at]["pageId"])
}

fn step(transaction: &str) -> Value {
    json!({ "expectedTransaction": transaction })
}

#[test]
fn undo_and_redo_take_the_named_step_or_none() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    for paged in [false, true] {
        if paged {
            client.done("pages", json!({ "action": "insert" }));
        }
        let first = client.width(None, 501, "human");
        let foreign = client.width(None, 502, "agent");
        let list = client.pages();
        assert_eq!(list["undoStep"]["transaction"], json!(foreign));
        assert_eq!(list["undoStep"]["operation"], "updateCanvas");
        assert_eq!(list["undoStep"]["pageId"], json!(page_id(&list, 0)));
        assert_eq!(
            list["undoStep"]["actor"],
            json!({ "kind": "agent", "detail": "a client" })
        );
        assert!(list.as_object().unwrap().contains_key("redoStep"));
        assert!(list["redoStep"].is_null());

        // Another step is on top: nothing changes, and the answer names it.
        let refused = client.post("undo", step(&first));
        assert_eq!(refused.status, 409, "{}", refused.json());
        assert_eq!(error_code(&refused), "historyStepChanged");
        let details = refused.json()["error"]["details"].clone();
        assert_eq!(details["expected"], json!(first));
        assert_eq!(details["actual"], list["undoStep"]);
        assert_eq!(client.pages(), list);

        // The right step. The answer names the next one in each direction.
        let undone = client.done("undo", step(&foreign));
        assert_eq!(undone["undoStep"]["transaction"], json!(first));
        assert_eq!(undone["redoStep"]["transaction"], json!(foreign));
        assert_eq!(undone["revision"], client.pages()["pages"][0]["revision"]);
        // The same request again finds another step.
        assert_eq!(client.post("undo", step(&foreign)).status, 409);
        assert_eq!(client.post("redo", step(&first)).status, 409);
        let redone = client.done("redo", step(&foreign));
        assert_eq!(redone["undoStep"]["transaction"], json!(foreign));
        assert!(redone["redoStep"].is_null());

        // A redo that another change ended.
        client.done("undo", step(&foreign));
        client.width(None, 503, "agent");
        let refused = client.post("redo", step(&foreign));
        assert_eq!(refused.status, 409);
        assert!(refused.json()["error"]["details"]["actual"].is_null());

        // Without the field: as before.
        assert_eq!(client.post("undo", json!({})).status, 200);
        assert_eq!(client.post("redo", json!({})).status, 200);
    }
}

/// The transaction of the answer names the step on another page and in the
/// page list, and it stays the same when the project gets its second page.
#[test]
fn a_step_keeps_its_name_when_the_project_gets_pages() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let edit = client.width(None, 501, "human");
    let insert = text(&client.done("pages", json!({ "action": "insert" }))["transaction"]);
    let list = client.pages();
    assert_eq!(list["undoStep"]["transaction"], json!(insert));
    assert_eq!(list["undoStep"]["operation"], "insertPage");
    assert!(list["undoStep"].get("pageId").is_none());
    let second = page_id(&list, 1);
    let other = client.width(Some(&second), 300, "human");
    assert_eq!(client.pages()["undoStep"]["pageId"], json!(second));

    // A generated layer goes to the root page and is adopted.
    let made = client.done(
        "generated-layers",
        json!({ "spec": { "kind": "qr", "data": "a" } }),
    );
    let made = text(&made["transaction"]);
    for name in [&made, &other, &insert, &edit] {
        client.done("undo", step(name));
    }
    assert!(client.pages()["undoStep"].is_null());
    let refused = client.post("undo", step(&edit));
    assert_eq!(refused.status, 409);
    assert!(refused.json()["error"]["details"]["actual"].is_null());
    for name in [&edit, &insert, &other, &made] {
        client.done("redo", step(name));
    }
}

/// `null`, a wrong type and two checks together never become an undo.
#[test]
fn a_check_that_is_not_usable_is_a_refusal() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let edit = client.width(None, 501, "agent");
    let before = client.pages();
    for bad in [
        json!({ "expectedTransaction": null }),
        json!({ "expectedTransaction": 5 }),
        json!({ "expectedTransaction": edit, "expectedVersion": 1, "agentTransaction": edit }),
        json!({ "expectedTransaction": edit, "other": 1 }),
    ] {
        for route in ["undo", "redo"] {
            assert_eq!(client.post(route, bad.clone()).status, 400, "{bad}");
        }
    }
    assert_eq!(client.post("undo", step("")).status, 409);
    let qr = json!({ "kind": "qr", "data": "a" });
    let null = json!({ "spec": qr, "expectedRevision": null });
    assert_eq!(client.post("generated-layers", null).status, 400);
    assert_eq!(client.pages(), before);
}

/// Two clients take back the same step at the same time: one of them does.
#[test]
fn one_of_two_equal_undos_succeeds() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let first = client.width(None, 501, "human");
    let second = client.width(None, 502, "human");
    let mut statuses = std::thread::scope(|scope| {
        let run = || client.post("undo", step(&second)).status;
        let (a, b) = (scope.spawn(run), scope.spawn(run));
        [a.join().unwrap(), b.join().unwrap()]
    });
    statuses.sort_unstable();
    assert_eq!(statuses, [200, 409]);
    assert_eq!(client.pages()["undoStep"]["transaction"], json!(first));
}

#[test]
fn a_page_with_other_content_is_not_removed() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    client.done("pages", json!({ "action": "insert" }));
    // The root page and an added page.
    for at in [0, 1] {
        let list = client.pages();
        let page = page_id(&list, at);
        let seen = list["pages"][at]["revision"].clone();
        client.width(Some(&page), 600 + at as u32, "agent");
        let before = client.pages();
        let remove = |revision: &Value, dry: bool| {
            client.post(
                "pages",
                json!({
                    "action": "removeUnchanged", "pageId": page,
                    "expectedRevision": revision, "dryRun": dry
                }),
            )
        };
        for dry in [true, false] {
            let refused = remove(&seen, dry);
            assert_eq!(refused.status, 409, "{}", refused.json());
            assert_eq!(error_code(&refused), "versionConflict");
            assert_eq!(
                refused.json()["error"]["details"]["actualRevision"],
                before["pages"][at]["revision"]
            );
        }
        // A missing, `null` or misplaced revision removes nothing.
        for bad in [
            json!({ "action": "removeUnchanged", "pageId": page }),
            json!({ "action": "removeUnchanged", "pageId": page, "expectedRevision": null }),
            json!({ "action": "remove", "pageId": page, "expectedRevision": seen }),
            json!({ "action": "remove", "pageId": page, "expectedRevision": null }),
            json!({ "action": "duplicate", "pageId": page, "expectedRevision": seen }),
        ] {
            assert_eq!(client.post("pages", bad.clone()).status, 400, "{bad}");
        }
        assert_eq!(client.pages(), before);

        let now = &before["pages"][at]["revision"];
        assert_eq!(remove(now, true).status, 200);
        assert_eq!(client.pages(), before, "a dry run removes nothing");
        assert_eq!(remove(now, false).status, 200);
        assert_eq!(client.pages()["pages"].as_array().unwrap().len(), 1);
        // A page that is not in the list any more.
        assert_eq!(remove(now, false).status, 404);
        client.done("undo", json!({}));
        assert_eq!(client.pages()["pages"], before["pages"]);
        // Without the check: as before.
        client.done("pages", json!({ "action": "remove", "pageId": page }));
        client.done("undo", json!({}));
    }
}

/// The version comes back after an undo and a new edit. The revision does
/// not.
#[test]
fn a_generated_layer_compares_the_revision() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let spec = |data: &str| json!({ "kind": "qr", "data": data });
    let read = || {
        let answer = http::get(&client.url("document"));
        let revision = answer.header("x-assemblash-revision").unwrap();
        (answer.json(), revision)
    };
    let made = client.done("generated-layers", json!({ "spec": spec("a") }));
    let layer = text(&made["layer"]);
    assert_eq!(made["revision"], json!(read().1));

    client.width(None, 501, "human");
    let (seen, revision) = read();
    client.done("undo", json!({}));
    client.width(None, 502, "agent");
    let (now, current) = read();
    assert_eq!(seen["version"], now["version"], "the number is used again");

    let replace = |revision: &str| {
        http::put_json(
            &client.url(&format!("generated-layers/{layer}")),
            &json!({
                "spec": spec("b"), "expectedVersion": seen["version"], "expectedRevision": revision
            }),
        )
    };
    let add = |revision: &str| {
        client.post(
            "generated-layers",
            json!({
                "spec": spec("c"), "expectedVersion": seen["version"], "expectedRevision": revision
            }),
        )
    };
    for refused in [replace(&revision), add(&revision)] {
        assert_eq!(refused.status, 409, "{}", refused.json());
        assert_eq!(error_code(&refused), "versionConflict");
    }
    assert_eq!(read(), (now.clone(), current.clone()), "not even an asset");
    let replaced = replace(&current);
    assert_eq!(replaced.status, 200, "{}", replaced.json());
    assert_eq!(replaced.json()["revision"], json!(read().1));
    // The version alone still decides for a client that sends only it.
    let version = read().0["version"].clone();
    let plain = json!({ "spec": spec("d"), "expectedVersion": version });
    client.done("generated-layers", plain);
}

/// An upload changes the revision, not the version. Its answer says which
/// content was there before.
#[test]
fn an_upload_names_the_content_before_and_after_it() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    client.done("pages", json!({ "action": "insert" }));
    let svg = br##"<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>"##;
    let list = client.pages();
    for at in [0, 1] {
        let page = page_id(&list, at);
        let answer = http::post_bytes(
            &client.url(&format!("assets?filename=a.svg&pageId={page}")),
            "image/svg+xml",
            svg,
        );
        assert_eq!(answer.status, 201);
        let answer = answer.json();
        assert_eq!(answer["previousRevision"], list["pages"][at]["revision"]);
        let after = client.pages();
        assert_eq!(answer["revision"], after["pages"][at]["revision"]);
        assert_ne!(answer["revision"], answer["previousRevision"]);
    }
}

/// A request with one more header.
fn with_header(method: &str, url: &str, header: &str, body: &Value) -> Value {
    let head = format!("application/json\r\n{header}");
    let answer = http::request(method, url, Some(&head), Some(body.to_string().as_bytes()));
    assert!(answer.status < 300, "{}", answer.json());
    answer.json()
}

/// A client that got no answer finds its own step by the id that it sent. No
/// other reader sees an id, so no other client can send it again.
#[test]
fn a_step_has_the_request_id_of_its_write_for_the_client_that_names_it() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let send = |route: &str, id: &str, body: Value| {
        let header = format!("X-Assemblash-Request: {id}");
        with_header("POST", &client.url(route), &header, &body);
    };
    let find = |method: &str, route: &str, ids: &str| {
        let header = format!("X-Assemblash-Find: {ids}");
        with_header(method, &client.url(route), &header, &json!({}))
    };
    let named = |ids: &str| find("GET", "pages", ids)["undoStep"]["request"].clone();
    let operation = json!({ "op": "updateCanvas", "width": 510 });
    send("operations", "id-1", json!({ "operation": operation }));
    assert_eq!(named("id-1"), "id-1");
    assert_eq!(named("id-0, id-1"), "id-1");
    assert!(named("id-2").is_null());
    assert!(client.pages()["undoStep"].get("request").is_none());
    send(
        "operation-batches",
        "id-2",
        json!({ "expectedVersion": 1, "label": "l", "commands": [operation] }),
    );
    assert_eq!(named("id-2"), "id-2");
    let refused = client.post("undo", step("txn_other")).json();
    assert!(!refused.to_string().contains("id-2"), "{refused}");
    let qr = json!({ "spec": { "kind": "qr", "data": "a" } });
    send("generated-layers", "id-3", qr);
    assert_eq!(named("id-3"), "id-3");
    send("pages", "id-4", json!({ "action": "insert" }));
    assert_eq!(named("id-4"), "id-4");
    let undone = find("POST", "undo", "id-3,id-4");
    assert_eq!(undone["undoStep"]["request"], "id-3");
    assert_eq!(undone["redoStep"]["request"], "id-4");
    let undone = client.done("redo", json!({}));
    assert!(undone["undoStep"].get("request").is_none(), "{undone}");
    // A write without an id, or with one that is not usable, has none.
    client.width(None, 511, "human");
    assert!(named("id-4").is_null());
    send("operations", "a b", json!({ "operation": operation }));
    assert!(named("a b").is_null());
}

/// A browser can send a write again when the connection closed before the
/// answer. The same request gets the first answer, and there is one step.
#[test]
fn the_same_request_again_changes_nothing_and_has_the_same_answer() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let send = |route: &str, id: &str, body: &Value| {
        let head = format!("application/json\r\nX-Assemblash-Request: {id}");
        let body = body.to_string();
        http::request(
            "POST",
            &client.url(route),
            Some(&head),
            Some(body.as_bytes()),
        )
    };
    let count = || {
        let steps = http::get(&client.url("pages?allSteps=true")).json();
        steps["allSteps"].as_array().unwrap().len()
    };
    let edit = |width: u32, version: u64| json!({ "operation": { "op": "updateCanvas", "width": width }, "expectedVersion": version });
    let first = send("operations", "id-1", &edit(500, 0));
    let again = send("operations", "id-1", &edit(500, 0));
    assert_eq!((first.status, again.status), (200, 200));
    assert_eq!(first.json(), again.json());
    assert_eq!(count(), 1);
    // Another content, another id or no id is another write.
    assert_eq!(send("operations", "id-1", &edit(501, 0)).status, 409);
    assert_eq!(send("operations", "id-2", &edit(500, 0)).status, 409);
    assert_eq!(client.post("operations", edit(500, 0)).status, 409);
    // A refusal is not kept: the same request can succeed later.
    assert_eq!(send("operations", "id-3", &edit(502, 2)).status, 409);
    client.width(None, 503, "human");
    assert_eq!(send("operations", "id-3", &edit(502, 2)).status, 200);

    // Undo and redo, and a page.
    let top = text(&client.pages()["undoStep"]["transaction"]);
    for (route, id) in [("undo", "id-4"), ("redo", "id-5")] {
        let [one, two] = [(); 2].map(|()| send(route, id, &step(&top)));
        assert_eq!((one.status, two.status), (200, 200), "{}", two.json());
        assert_eq!(one.json(), two.json());
    }
    assert_eq!(client.pages()["undoStep"]["transaction"], json!(top));
    let before = count();
    let insert = json!({ "action": "insert" });
    let answers: Vec<Value> = std::thread::scope(|scope| {
        let send = &send;
        let insert = &insert;
        let work: Vec<_> = (0..4)
            .map(|_| scope.spawn(move || send("pages", "id-6", insert).json()))
            .collect();
        work.into_iter().map(|one| one.join().unwrap()).collect()
    });
    assert!(answers.iter().all(|one| *one == answers[0]), "{answers:?}");
    assert_eq!(count(), before + 1);
    assert_eq!(client.pages()["pages"].as_array().unwrap().len(), 2);
}

/// The first answer counts only while the project has its change. What came
/// between the two requests does not make a second change.
#[test]
fn a_repeated_write_answers_for_the_project_of_now() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let send = |project: &str, route: &str, id: &str, body: &Value| {
        let head = format!("application/json\r\nX-Assemblash-Request: {id}");
        let url = harness.url(&format!("/api/projects/{project}/{route}"));
        http::request("POST", &url, Some(&head), Some(body.to_string().as_bytes()))
    };
    let edit = |width: u32, version: u64| json!({ "operation": { "op": "updateCanvas", "width": width }, "expectedVersion": version });
    let steps = |project: &str| {
        let url = harness.url(&format!("/api/projects/{project}/pages?allSteps=true"));
        http::get(&url).json()["allSteps"].as_array().unwrap().len()
    };
    let first = send("p", "operations", "id-1", &edit(500, 0));
    assert_eq!(first.status, 200, "{}", first.json());

    // Closed in between, and undone in between: still one change, and the
    // undo stays.
    client.done("close", json!({}));
    let again = send("p", "operations", "id-1", &edit(500, 0));
    assert_eq!((again.status, again.json()), (200, first.json()));
    client.done("undo", json!({}));
    let again = send("p", "operations", "id-1", &edit(500, 0));
    assert_eq!((again.status, again.json()), (200, first.json()));
    assert!(client.pages()["undoStep"].is_null());

    // An undo on the second page of a project with pages.
    client.done("pages", json!({ "action": "insert" }));
    let page = page_id(&client.pages(), 1);
    let top = client.width(Some(&page), 501, "human");
    let undone = send("p", "undo", "id-2", &step(&top));
    let again = send("p", "undo", "id-2", &step(&top));
    assert_eq!((again.status, again.json()), (200, undone.json()));

    // A dry run changes nothing, so it runs again.
    let mut dry = edit(600, client.pages()["pages"][0]["version"].as_u64().unwrap());
    dry["dryRun"] = json!(true);
    for _ in 0..2 {
        assert_eq!(send("p", "operations", "id-3", &dry).status, 200);
    }

    // Undo took the step back, and a new edit came. The history still has it,
    // so the copy gets the first answer, and makes no second change.
    client.width(None, 502, "human");
    let edit_top = client.pages()["pages"][0]["version"].as_u64().unwrap();
    let dropped = send("p", "operations", "id-4", &edit(503, edit_top));
    assert_eq!(dropped.status, 200, "{}", dropped.json());
    client.done("undo", json!({}));
    client.width(None, 504, "human");
    let there = client.pages();
    let copy = send("p", "operations", "id-4", &edit(503, edit_top));
    assert_eq!((copy.status, copy.json()), (200, dropped.json()));
    assert_eq!(client.pages(), there);

    // Renamed: the old address has no project, and the new one no copy.
    let before = steps("p");
    let renamed = http::post_json(
        &harness.url("/api/projects/p/rename"),
        &json!({ "name": "q" }),
    );
    assert_eq!(renamed.status, 200, "{}", renamed.json());
    let copy = || send("p", "operations", "id-1", &edit(500, 0));
    assert_eq!(repeated(&copy()), 409);
    assert_eq!(steps("q"), before);

    // Another project with the old name never gets the change of the first
    // one, and the answer is no success.
    create_project(&harness, "p");
    assert_eq!(repeated(&copy()), 409);
    assert_eq!(repeated(&send("p", "undo", "id-2", &step(&top))), 409);
    assert_eq!(steps("p"), 0);

    // The same after a delete. A new request is not a copy.
    assert!(http::delete(&harness.url("/api/projects/p")).status < 300);
    assert_eq!(repeated(&copy()), 409);
    create_project(&harness, "p");
    assert_eq!(repeated(&copy()), 409);
    assert_eq!(steps("p"), 0);
    let new = send("p", "operations", "id-9", &edit(500, 0));
    assert_eq!((new.status, steps("p")), (200, 1));
}

/// A backup, a `git checkout` or a sync program puts other files into the
/// folder of an open project. The document in memory is the old one then. No
/// write goes over the files, a repeated request is no success, and the next
/// read opens what is there.
#[test]
fn files_that_another_program_changed_are_not_overwritten() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let folder = harness.root().join("projects/p");
    let names = ["document.json", "history/journal.jsonl"];
    let read = || names.map(|name| std::fs::read(folder.join(name)).unwrap());
    let put = |files: &[Vec<u8>; 2]| {
        for (name, bytes) in names.iter().zip(files) {
            std::fs::write(folder.join(name), bytes).unwrap();
        }
    };
    let send = |route: &str, id: &str, body: &Value| {
        let head = format!("application/json\r\nX-Assemblash-Request: {id}");
        let url = harness.url(&format!("/api/projects/p/{route}"));
        http::request("POST", &url, Some(&head), Some(body.to_string().as_bytes()))
    };
    let edit = |width: u32| json!({ "operation": { "op": "updateCanvas", "width": width } });
    client.width(None, 500, "human");
    let backup = read();
    assert_eq!(send("operations", "id-1", &edit(501)).status, 200);

    // The same content with another time is no change.
    put(&read());
    assert_eq!(send("operations", "id-1", &edit(501)).status, 200);
    client.width(None, 502, "human");

    put(&backup);
    assert_eq!(repeated(&send("operations", "id-1", &edit(501))), 409);
    for (route, body) in [
        ("operations", edit(503)),
        ("undo", json!({})),
        ("pages", json!({ "action": "insert" })),
    ] {
        let refused = client.post(route, body);
        assert_eq!(refused.status, 409, "{route}: {}", refused.json());
        assert_eq!(error_code(&refused), "projectFilesChanged", "{route}");
        assert_eq!(read(), backup, "{route}");
    }
    let document = http::get(&client.url("document"));
    assert_eq!(document.status, 200, "{}", document.json());
    assert_eq!(document.json()["canvas"]["width"], json!(500.0));
    client.width(None, 504, "human");
    client.done("undo", json!({}));
    assert_eq!(
        http::get(&client.url("document")).json()["canvas"]["width"],
        json!(500.0)
    );

    // One file is enough, and a file that is replaced and not written into.
    let [document, _] = read();
    let text = String::from_utf8(document)
        .unwrap()
        .replace("500.0", "777.0");
    // The size is the same. On Windows, only the time tells of the change, and
    // the clock has steps of some milliseconds.
    std::thread::sleep(std::time::Duration::from_millis(50));
    std::fs::write(folder.join("new"), &text).unwrap();
    std::fs::rename(folder.join("new"), folder.join(names[0])).unwrap();
    let refused = client.post("operations", edit(505));
    assert_eq!(error_code(&refused), "projectFilesChanged");
    assert_eq!(read()[0], text.as_bytes());
    assert_eq!(client.pages()["pages"][0]["width"], json!(777.0));
    client.width(None, 506, "human");
}

/// A program can put the old time of a file back. The size is the same too.
#[cfg(unix)]
#[test]
fn a_change_with_the_old_size_and_time_is_not_overwritten() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    client.width(None, 500, "human");
    let path = harness.root().join("projects/p/document.json");
    let time = std::fs::metadata(&path).unwrap().modified().unwrap();
    let put = |text: &str| {
        let mut file = std::fs::OpenOptions::new().write(true).open(&path).unwrap();
        std::io::Write::write_all(&mut file, text.as_bytes()).unwrap();
        file.set_modified(time).unwrap();
    };
    // The time of a change has steps of some milliseconds.
    std::thread::sleep(std::time::Duration::from_millis(50));
    let text = std::fs::read_to_string(&path).unwrap();
    put(&text.replace("500.0", "777.0"));
    let edit = json!({ "operation": { "op": "updateCanvas", "height": 505 } });
    let refused = client.post("operations", edit);
    assert_eq!(refused.status, 409, "{}", refused.json());
    assert_eq!(error_code(&refused), "projectFilesChanged");
    assert!(std::fs::read_to_string(&path).unwrap().contains("777.0"));

    // The same content is no change.
    put(&text);
    client.width(None, 501, "human");
}

/// A backup puts back the files of one page only. A repeated request is no
/// success then, for an edit and for an undo.
#[test]
fn a_repeated_write_on_a_restored_page_is_no_success() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let page = client.done("pages", json!({ "action": "insert" }))["pageIds"][0].clone();
    let page = page.as_str().unwrap().to_owned();
    let folder = harness.root().join("projects/p/pages").join(&page);
    let names = ["document.json", "history/journal.jsonl"];
    let read = || names.map(|name| std::fs::read(folder.join(name)).unwrap());
    let put = |files: &[Vec<u8>; 2]| {
        for (name, bytes) in names.iter().zip(files) {
            std::fs::write(folder.join(name), bytes).unwrap();
        }
    };
    let send = |route: &str, id: &str, body: &Value| {
        let head = format!("application/json\r\nX-Assemblash-Request: {id}");
        let text = body.to_string();
        http::request(
            "POST",
            &client.url(route),
            Some(&head),
            Some(text.as_bytes()),
        )
    };
    let edit = |width: u32| json!({ "pageId": page, "operation": { "op": "updateCanvas", "width": width } });
    client.width(Some(&page), 500, "human");
    for (route, id, body) in [
        ("operations", "id-1", edit(501)),
        ("undo", "id-2", json!({})),
        ("redo", "id-3", json!({})),
    ] {
        let old = read();
        let first = send(route, id, &body);
        assert_eq!(first.status, 200, "{route}: {}", first.json());
        let again = send(route, id, &body);
        assert_eq!((again.status, again.json()), (200, first.json()), "{route}");
        let new = read();
        assert_ne!(old, new, "{route}");
        put(&old);
        assert_eq!(repeated(&send(route, id, &body)), 409, "{route}");
        assert_eq!(read(), old, "{route}");
        put(&new);
        assert_eq!(send(route, id, &body).status, 200, "{route}");
    }
}

/// The status of an answer that says: this request came before.
fn repeated(answer: &http::Response) -> u16 {
    assert_eq!(error_code(answer), "requestRepeated", "{}", answer.json());
    answer.status
}

/// Neither refusals nor many other writes make the server forget a write.
#[test]
fn a_repeated_write_is_known_while_the_server_runs() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let send = |id: &str, body: &Value| {
        let head = format!("application/json\r\nX-Assemblash-Request: {id}");
        let url = client.url("operations");
        http::request("POST", &url, Some(&head), Some(body.to_string().as_bytes()))
    };
    // No version, so a second change would succeed.
    let edit = |x: u32| json!({ "operation": { "op": "updateCanvas", "width": x } });
    let steps = || {
        let list = http::get(&client.url("pages?allSteps=true")).json();
        list["allSteps"].as_array().unwrap().len()
    };
    let first = send("mine", &edit(500));
    assert_eq!(first.status, 200);
    let wrong = json!({ "operation": { "op": "updateCanvas", "width": 1 }, "expectedVersion": 99 });
    for number in 0..150 {
        assert_eq!(send(&format!("wrong-{number}"), &wrong).status, 409);
    }
    let again = send("mine", &edit(500));
    assert_eq!((again.status, again.json()), (200, first.json()));
    assert_eq!(steps(), 1);

    for number in 0..130 {
        assert_eq!(send(&format!("more-{number}"), &edit(501)).status, 200);
    }
    // Its answer is gone, and it is no new write.
    assert_eq!(repeated(&send("mine", &edit(500))), 409);
    assert_eq!(steps(), 131);
}

/// The answer to an undo can name the request of a different client. Only a
/// reader that asks for the same ids gets it.
#[test]
fn a_repeated_undo_shows_no_request_id_to_another_reader() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let write = |id: &str, width: u32| {
        with_header(
            "POST",
            &client.url("operations"),
            &format!("X-Assemblash-Request: {id}"),
            &json!({ "operation": { "op": "updateCanvas", "width": width } }),
        )
    };
    write("secret", 500);
    let top = text(&write("top", 501)["transaction"]);
    let undo = |find: &str| {
        let head = format!("application/json\r\nX-Assemblash-Request: undo-1{find}");
        let body = step(&top).to_string();
        http::request(
            "POST",
            &client.url("undo"),
            Some(&head),
            Some(body.as_bytes()),
        )
    };
    let named = "\r\nX-Assemblash-Find: secret";
    let first = undo(named);
    assert_eq!(first.json()["undoStep"]["request"], "secret");
    assert_eq!(undo(named).json(), first.json());
    for other in ["", "\r\nX-Assemblash-Find: another"] {
        let answer = undo(other);
        assert!(!answer.json().to_string().contains("secret"), "{other}");
        assert_eq!(repeated(&answer), 409);
    }
    assert_eq!(
        client.pages()["undoStep"]["transaction"],
        first.json()["undoStep"]["transaction"]
    );
}

/// A large write, and an upload, make one change too.
#[test]
fn a_large_repeated_request_makes_one_change() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let head = "application/json\r\nX-Assemblash-Request: id-1";
    let body = json!({ "expectedVersion": 0, "operation": { "op": "updateCanvas", "width": 500 } });
    let body = format!("{}{body}", " ".repeat(1_200_000));
    let send = || {
        http::request(
            "POST",
            &client.url("operations"),
            Some(head),
            Some(body.as_bytes()),
        )
    };
    assert_eq!((send().status, send().status), (200, 200));
    let steps = || http::get(&client.url("pages?allSteps=true")).json()["allSteps"].clone();
    assert_eq!(steps().as_array().unwrap().len(), 1);

    let svg = br##"<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>"##;
    let head = "image/svg+xml\r\nX-Assemblash-Request: id-2";
    let url = client.url("assets?filename=a.svg");
    let upload = || http::request("POST", &url, Some(head), Some(svg));
    let first = upload();
    assert_eq!(first.status, 201);
    let after = client.pages();
    let again = upload();
    assert!(again.status < 300, "{}", again.json());
    assert_eq!(client.pages(), after);
    assert_eq!(again.json(), first.json());
    // The project is another one now. It does not get the file.
    assert!(http::delete(&harness.url("/api/projects/p")).status < 300);
    create_project(&harness, "p");
    let empty = client.pages();
    assert_eq!(repeated(&upload()), 409);
    assert_eq!(client.pages(), empty);
}

/// The server finishes a write whose client went away, and has its answer.
#[test]
fn a_write_whose_connection_closed_has_its_answer_for_the_next_request() {
    use std::io::Write as _;
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let url = client.url("operations");
    let (address, path) = url
        .strip_prefix("http://")
        .unwrap()
        .split_once('/')
        .unwrap();
    let edit = json!({ "operation": { "op": "updateCanvas", "width": 500 }, "expectedVersion": 0 })
        .to_string();
    for round in 0..20 {
        let edit = edit.replace(
            "\"expectedVersion\":0",
            &format!("\"expectedVersion\":{round}"),
        );
        let mut stream = std::net::TcpStream::connect(address).unwrap();
        write!(
            stream,
            "POST /{path} HTTP/1.1\r\nHost: {address}\r\nContent-Type: application/json\r\nX-Assemblash-Request: cut-{round}\r\nContent-Length: {}\r\n\r\n{edit}",
            edit.len()
        )
        .unwrap();
        // The server has the request when it reads the end of the stream.
        std::thread::sleep(std::time::Duration::from_millis(round % 5));
        drop(stream);
        let head = format!("application/json\r\nX-Assemblash-Request: cut-{round}");
        let again = http::request("POST", &url, Some(&head), Some(edit.as_bytes()));
        assert_eq!(again.status, 200, "round {round}: {}", again.json());
        assert_eq!(again.json()["version"], json!(round + 1));
    }
}

/// The ids of one project stay when a different project gets many writes, and
/// when the project gets a new name.
#[test]
fn request_ids_belong_to_one_project() {
    let harness = Harness::start();
    create_project(&harness, "p");
    create_project(&harness, "q");
    let write = |project: &str, id: &str, width: u32| {
        with_header(
            "POST",
            &harness.url(&format!("/api/projects/{project}/operations")),
            &format!("X-Assemblash-Request: {id}"),
            &json!({ "operation": { "op": "updateCanvas", "width": width } }),
        );
    };
    write("p", "mine", 500);
    for number in 0..300 {
        write("q", &format!("other-{number}"), 501 + number);
    }
    let named = |project: &str| {
        with_header(
            "GET",
            &harness.url(&format!("/api/projects/{project}/pages")),
            "X-Assemblash-Find: mine",
            &json!({}),
        )["undoStep"]["request"]
            .clone()
    };
    assert_eq!(named("p"), "mine");
    let renamed = http::post_json(
        &harness.url("/api/projects/p/rename"),
        &json!({ "name": "renamed" }),
    );
    assert_eq!(renamed.status, 200, "{}", renamed.json());
    let project = text(&renamed.json()["project"]);
    assert_eq!(named(&project), "mine");

    // A new project with the name of a deleted one has nothing of it.
    let steps = || http::get(&harness.url("/api/projects/renamed/pages?allSteps=true")).json();
    let old = steps()["allSteps"].clone();
    assert_eq!(old.as_array().unwrap().len(), 1);
    let deleted = http::delete(&harness.url("/api/projects/renamed"));
    assert!(deleted.status < 300, "{}", deleted.json());
    create_project(&harness, "renamed");
    assert_eq!(steps()["allSteps"], json!([]));
    write("renamed", "new", 500);
    assert!(named("renamed").is_null());
    let new = steps()["allSteps"].clone();
    assert_eq!(new.as_array().unwrap().len(), 1);
    assert_ne!(new, old);
}

/// `allSteps` names each step that undo and redo can reach, and no other one.
#[test]
fn the_page_list_names_each_step_only_when_asked() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    let all = || {
        let mut steps: Vec<String> = http::get(&client.url("pages?allSteps=true")).json()
            ["allSteps"]
            .as_array()
            .unwrap()
            .iter()
            .map(text)
            .collect();
        steps.sort();
        steps
    };
    let sorted = |steps: &[&String]| {
        let mut steps: Vec<String> = steps.iter().map(|step| (*step).clone()).collect();
        steps.sort();
        steps
    };
    assert_eq!(all(), sorted(&[]));
    let first = client.width(None, 500, "human");
    let second = client.width(None, 501, "agent");
    let third = client.width(None, 502, "human");
    assert!(client.pages().get("allSteps").is_none());
    client.done("undo", json!({}));
    assert_eq!(all(), sorted(&[&first, &second, &third]));
    // A change after an undo ends the steps to redo.
    let fourth = client.width(None, 503, "human");
    assert_eq!(all(), sorted(&[&first, &second, &fourth]));
    // A second page gives the project its own list of steps.
    let insert = text(&client.done("pages", json!({ "action": "insert" }))["transaction"]);
    let page = page_id(&client.pages(), 1);
    let edit = client.width(Some(&page), 504, "human");
    client.done("undo", json!({}));
    let now = all();
    assert_eq!(now, sorted(&[&first, &second, &fourth, &insert, &edit]));
    // The names are the names that undo and redo give.
    let mut reached = vec![text(&client.pages()["redoStep"]["transaction"])];
    while let Some(step) = client.pages()["undoStep"]["transaction"].as_str() {
        reached.push(step.to_owned());
        client.done("undo", json!({}));
    }
    reached.sort();
    assert_eq!(reached, now);
    assert_eq!(all(), now);
}

/// Two equal keys in a page change are refused, as in 1.17.6, and a fault in
/// the body has its line and column in the message.
#[test]
fn a_page_change_with_two_equal_keys_is_refused() {
    let harness = Harness::start();
    create_project(&harness, "p");
    let client = Client { harness: &harness };
    client.done("pages", json!({ "action": "insert" }));
    let before = client.pages();
    let first = page_id(&client.pages(), 0);
    let second = page_id(&client.pages(), 1);
    for (body, message) in [
        (
            format!(r#"{{"action":"remove","pageId":"{first}","pageId":"{second}"}}"#),
            "duplicate field `pageId`",
        ),
        (
            format!(r#"{{"action":"move","action":"remove","pageId":"{second}"}}"#),
            "duplicate field `action`",
        ),
        (
            r#"{"action":"insert","dryRun":true,"dryRun":false}"#.to_owned(),
            "duplicate field `dryRun`",
        ),
        (
            r#"{"action":"insert","at":"no"}"#.to_owned(),
            "at line 1 column",
        ),
    ] {
        let answer = http::post_bytes(&client.url("pages"), "application/json", body.as_bytes());
        assert_eq!(answer.status, 400, "{body}: {}", answer.json());
        let text = answer.json().to_string();
        assert!(text.contains(message), "{body}: {text}");
    }
    assert_eq!(client.pages(), before);
}

/// The page list of an earlier editor has no steps. The CLI prints the answer
/// again, and an absent field must not become `null`.
#[test]
fn a_page_list_keeps_an_absent_step_apart_from_no_step() {
    use assemblash_server::pages::PageList;
    let earlier = json!({ "root": "doc_a", "pages": [], "canUndo": true, "canRedo": false });
    let list: PageList = serde_json::from_value(earlier.clone()).unwrap();
    assert_eq!(serde_json::to_value(&list).unwrap(), earlier);

    let mut now = earlier;
    now["undoStep"] = json!({ "transaction": "txn_a", "actor": { "kind": "human" } });
    now["redoStep"] = Value::Null;
    let list: PageList = serde_json::from_value(now.clone()).unwrap();
    let again = serde_json::to_value(&list).unwrap();
    assert_eq!(again["undoStep"]["transaction"], "txn_a");
    assert_eq!(again.get("redoStep"), Some(&Value::Null));
}

/// Every file and folder below `root`. An absent folder has none.
#[cfg(unix)]
fn everything(root: &std::path::Path) -> Vec<(std::path::PathBuf, Vec<u8>)> {
    let mut found = Vec::new();
    for entry in std::fs::read_dir(root).into_iter().flatten() {
        let path = entry.unwrap().path();
        if path.is_dir() {
            found.push((path.clone(), Vec::new()));
            found.extend(everything(&path));
        } else {
            found.push((path.clone(), std::fs::read(&path).unwrap()));
        }
    }
    found.sort();
    found
}

/// A read answers for the folder that the server opened, or it refuses. It
/// makes no folder at the old path, so the person can put the folder back.
#[cfg(unix)]
#[test]
fn a_read_never_answers_for_another_workspace_and_makes_none() {
    use assemblash_core::workspace::Workspace;

    let harness = Harness::start();
    let root = harness.root().to_path_buf();
    if assemblash_core::folder::Folder::open(&root).id().is_none() {
        return;
    }
    create_project(&harness, "deck");
    super::write_page_set(&harness, "mine", r#"{"pages":[{"project":"deck"}]}"#);
    let consent = json!({ "updateCheck": "off" });
    let answered = http::post_json(&harness.url("/api/update-consent"), &consent);
    assert_eq!(answered.status, 200);
    let tabs = json!({ "projects": ["deck"], "active": "deck" });
    let url = harness.url("/api/open-tabs");
    let bytes = serde_json::to_vec(&tabs).unwrap();
    let stored = http::request("PUT", &url, Some("application/json"), Some(&bytes));
    assert_eq!(stored.status, 200);

    let read = || {
        let set = json!({ "format": "pdf", "pages": "mine", "name": "set" });
        [
            "/api/update-status",
            "/api/open-tabs",
            "/api/page-sets",
            "/api/page-sets/mine",
            "/api/page-sets/none",
            "/api/projects",
            "/api/fonts",
        ]
        .map(|route| (route, http::get(&harness.url(route))))
        .into_iter()
        .chain(["export", "export-review"].map(|route| {
            let url = harness.url(&format!("/api/projects/deck/{route}"));
            (route, http::post_json(&url, &set))
        }))
        .collect::<Vec<_>>()
    };
    let good = |case: &str| {
        for (route, answer) in read() {
            let wanted = if route.ends_with("none") { 404 } else { 200 };
            assert_eq!(answer.status, wanted, "{case}: {route}: {}", answer.json());
            match route {
                "/api/update-status" => assert_eq!(answer.json()["consent"], "off"),
                "/api/open-tabs" => assert_eq!(answer.json(), tabs),
                "/api/page-sets" => assert_eq!(answer.json()["pageSets"], json!(["mine"])),
                _ => {}
            }
        }
    };
    let refused = |case: &str| {
        for (route, answer) in read() {
            assert_eq!(answer.status, 409, "{case}: {route}: {}", answer.json());
            assert_eq!(error_code(&answer), "folderReplaced", "{case}: {route}");
        }
    };
    good("at first");

    // The folder has a new name, and nothing has the old one.
    let away = root.with_file_name("away");
    std::fs::rename(&root, &away).unwrap();
    let before = everything(&away);
    refused("renamed");
    assert!(!root.exists(), "a read made {root:?}");
    assert_eq!(everything(&away), before);

    // Another workspace has the old name, with a set and tabs of its own.
    let other = root.with_file_name("other");
    drop(Workspace::open_or_create(&other).unwrap());
    std::fs::create_dir_all(other.join("page-sets")).unwrap();
    std::fs::write(other.join("page-sets/theirs.json"), r#"{"pages":[]}"#).unwrap();
    std::fs::write(other.join("page-sets/mine.json"), r#"{"pages":[]}"#).unwrap();
    std::fs::write(other.join("open-tabs.json"), r#"{"projects":["theirs"]}"#).unwrap();
    std::fs::rename(&other, &root).unwrap();
    let theirs = everything(&root);
    refused("another folder");
    assert_eq!(everything(&root), theirs);
    std::fs::rename(&root, &other).unwrap();

    // The old name is a link to the folder of the server: it is that folder.
    std::os::unix::fs::symlink(&away, &root).unwrap();
    good("a link to the folder");
    std::fs::remove_file(&root).unwrap();
    std::os::unix::fs::symlink(&other, &root).unwrap();
    refused("a link to another folder");
    std::fs::remove_file(&root).unwrap();

    std::fs::rename(&away, &root).unwrap();
    good("put back");
}

/// The folder of the workspace changes while the list is read, with the cache
/// of the list and without it.
#[cfg(unix)]
#[test]
fn a_project_list_never_mixes_two_workspaces() {
    for cache in [true, false] {
        let (harness, _state) = Harness::start_prepared(Default::default(), |root| {
            // A folder in the place of the cache: there is no cache.
            if !cache {
                std::fs::create_dir(root.join("index.db")).unwrap();
            }
        });
        let root = harness.root().to_path_buf();
        if assemblash_core::folder::Folder::open(&root).id().is_none() {
            return;
        }
        let (away, other) = (root.with_file_name("away"), root.with_file_name("other"));
        create_project(&harness, "p");
        let mine = std::fs::read_to_string(root.join("projects/p/document.json")).unwrap();
        let theirs = mine.replace("\"width\": 400", "\"width\": 500");
        assert_ne!(mine, theirs);
        for (root, document) in [(&root, &mine), (&other, &theirs)] {
            for number in 0..60 {
                let folder = root.join(format!("projects/p{number}"));
                std::fs::create_dir_all(&folder).unwrap();
                std::fs::write(folder.join("document.json"), document).unwrap();
            }
        }
        for route in ["/api/projects?limit=200", "/api/projects/recent"] {
            let url = harness.url(route);
            for step in 0..40 {
                let answer = std::thread::scope(|scope| {
                    scope.spawn(|| {
                        std::thread::sleep(std::time::Duration::from_micros(step * 150));
                        std::fs::rename(&root, &away).unwrap();
                        std::fs::rename(&other, &root).unwrap();
                    });
                    http::get(&url)
                });
                std::fs::rename(&root, &other).unwrap();
                std::fs::rename(&away, &root).unwrap();
                if answer.status == 200 {
                    let list = answer.json();
                    let rows = list["projects"].as_array().unwrap();
                    assert!(
                        rows.iter().all(|row| row["width"] != 500.0),
                        "cache {cache}, {route}, step {step}"
                    );
                    let all = if route.ends_with("recent") { 12 } else { 61 };
                    assert_eq!(rows.len(), all, "cache {cache}, {route}, step {step}");
                } else {
                    assert_eq!(error_code(&answer), "folderReplaced", "{route}");
                }
            }
            assert_eq!(http::get(&url).status, 200);
        }
    }
}

/// The folder of the workspace changes while the list for variants is read.
/// The other folder has the project without its images, so a read from it is
/// an error about an image.
#[cfg(unix)]
#[test]
fn a_list_for_variants_is_never_read_with_another_workspace() {
    let harness = Harness::start();
    let root = harness.root().to_path_buf();
    if assemblash_core::folder::Folder::open(&root).id().is_none() {
        return;
    }
    let (away, other) = (root.with_file_name("away"), root.with_file_name("other"));
    create_project(&harness, "deck");
    let (project, name) = (root.join("projects/deck"), "document.json");
    let mut document: Value =
        serde_json::from_slice(&std::fs::read(project.join(name)).unwrap()).unwrap();
    let assets = (0..3000).map(|number| {
        json!({ "id": format!("asset_{number}"), "path": "one.png",
                "hash": format!("sha256:{:064}", number), "mediaType": "image/png" })
    });
    document["assets"] = assets.collect();
    let document = document.to_string();
    std::fs::create_dir_all(project.join("assets")).unwrap();
    std::fs::write(project.join("assets/one.png"), "x").unwrap();
    std::fs::create_dir_all(other.join("projects/deck")).unwrap();
    for root in [&root, &other] {
        std::fs::write(root.join("projects/deck").join(name), &document).unwrap();
    }
    let close = harness.url("/api/projects/deck/close");
    assert_eq!(http::post_json(&close, &json!({})).status, 200);

    let url = harness.url("/api/projects/deck/variants/csv");
    let mut time = std::time::SystemTime::now();
    let mut read = |exchange_after: Option<std::time::Duration>| {
        // A new time, so the server reads the document again.
        time += std::time::Duration::from_secs(5);
        let file = std::fs::File::options()
            .write(true)
            .open(project.join(name));
        file.unwrap().set_modified(time).unwrap();
        std::thread::scope(|scope| {
            if let Some(wait) = exchange_after {
                let (root, away, other) = (&root, &away, &other);
                scope.spawn(move || {
                    std::thread::sleep(wait);
                    std::fs::rename(root, away).unwrap();
                    std::fs::rename(other, root).unwrap();
                });
            }
            http::post_json(&url, &json!({ "csv": "name\none\n" }))
        })
    };
    assert_eq!(read(None).status, 200);
    let start = std::time::Instant::now();
    assert_eq!(read(None).status, 200);
    let whole = start.elapsed();
    let mut refused = 0;
    for step in 0..40 {
        let answer = read(Some(whole * step / 40));
        std::fs::rename(&root, &other).unwrap();
        std::fs::rename(&away, &root).unwrap();
        if answer.status != 200 {
            assert_eq!(error_code(&answer), "folderReplaced", "step {step}");
            refused += 1;
        }
    }
    assert!(refused > 0);
    assert_eq!(read(None).status, 200);
}

/// The open project is in another workspace that has the path now. Its
/// pictures refuse as its document does.
#[cfg(unix)]
#[test]
fn a_thumbnail_does_not_answer_from_another_workspace() {
    let harness = Harness::start();
    let root = harness.root().to_path_buf();
    if assemblash_core::folder::Folder::open(&root).id().is_none() {
        return;
    }
    create_project(&harness, "deck");
    let read = |case: &str, status: u16| {
        for route in [
            "thumbnail.png?view=gallery",
            "thumbnail.png?view=tab",
            "thumbnail.png",
            "preview.png",
            "document",
        ] {
            let answer = http::get(&harness.url(&format!("/api/projects/deck/{route}")));
            assert_eq!(answer.status, status, "{case}: {route}");
            if status != 200 {
                assert_eq!(error_code(&answer), "folderReplaced", "{case}: {route}");
            }
        }
    };
    read("at first", 200);
    let away = root.with_file_name("away");
    std::fs::rename(&root, &away).unwrap();
    std::fs::create_dir_all(root.join("projects")).unwrap();
    std::fs::rename(away.join("projects/deck"), root.join("projects/deck")).unwrap();
    read("another workspace", 409);
    std::fs::rename(root.join("projects/deck"), away.join("projects/deck")).unwrap();
    std::fs::remove_dir_all(&root).unwrap();
    std::fs::rename(&away, &root).unwrap();
    read("put back", 200);
}

/// Each route that reads, also one that is added later: the routes come from
/// the source of the router. Only a route without any content of the workspace
/// answers when another folder has the path.
#[test]
fn every_answer_that_reads_belongs_to_the_folder_of_the_server() {
    let harness = Harness::start();
    let root = harness.root().to_path_buf();
    if cfg!(windows) || assemblash_core::folder::Folder::open(&root).id().is_none() {
        return;
    }
    create_project(&harness, "deck");
    std::fs::create_dir_all(root.join("page-sets")).unwrap();
    let set = r#"{"pages":[{"project":"deck"}]}"#;
    std::fs::write(root.join("page-sets/mine.json"), set).unwrap();
    let png = json!({ "format": "png", "name": "x" });
    let exported = http::post_json(&harness.url("/api/projects/deck/export"), &png);
    assert_eq!(exported.status, 200);

    let source = include_str!("../../src/api.rs");
    let routes: Vec<&str> = source
        .split(".route(")
        .skip(1)
        .filter_map(|entry| {
            let (route, handler) = entry.trim_start().strip_prefix('"')?.split_once("\",")?;
            (route.starts_with("/api/") && handler.trim_start().starts_with("get("))
                .then_some(route)
        })
        .collect();
    assert!(routes.len() > 25, "{routes:?}");
    let open = [
        "/api/activity",
        "/api/capabilities",
        "/api/fonts/catalogue",
        "/api/schema/document",
        "/api/schema/event",
        "/api/schema/operation",
        "/api/version",
    ];
    let answers = |case: &str, replaced: bool| {
        // The stream of events does not end.
        for route in routes.iter().filter(|route| **route != "/api/events") {
            let path = route
                .replace("{id}", "deck")
                .replace("{name}", "mine")
                .replace("{file}", "x.png");
            let answer = http::get(&harness.url(&path));
            if replaced && !open.contains(route) {
                assert_eq!(answer.status, 409, "{case}: {route}");
                assert_eq!(error_code(&answer), "folderReplaced", "{case}: {route}");
            } else {
                // Two of them want fields that this test does not send.
                let wants = ["/api/fonts/specimen.png", "/api/projects/{id}/text-layout"];
                let wanted = if wants.contains(route) { 400 } else { 200 };
                assert_eq!(answer.status, wanted, "{case}: {route}");
            }
        }
        // The project is open, so its own refusal must not come first.
        for body in [json!({}), json!({ "format": "pdf", "pages": "mine" })] {
            let review = harness.url("/api/projects/deck/export-review");
            let answer = http::post_json(&review, &body);
            if replaced {
                assert_eq!(error_code(&answer), "folderReplaced", "{case}: {body}");
            } else {
                assert_eq!(answer.status, 200, "{case}: {body}");
            }
        }
        // A list for variants is read and not written, also a wrong one.
        for (csv, wanted) in [("name\none\n", 200), ("name,nothing\none,x\n", 422)] {
            let url = harness.url("/api/projects/deck/variants/csv");
            let answer = http::post_json(&url, &json!({ "csv": csv }));
            if replaced {
                assert_eq!(error_code(&answer), "folderReplaced", "{case}: {csv}");
            } else {
                assert_eq!(answer.status, wanted, "{case}: {csv}");
            }
        }
    };
    answers("at first", false);
    let away = root.with_file_name("away");
    std::fs::rename(&root, &away).unwrap();
    answers("nothing at the path", true);
    assert!(!root.exists());
    std::fs::create_dir_all(root.join("projects")).unwrap();
    answers("another folder", true);
    std::fs::remove_dir_all(&root).unwrap();
    std::fs::rename(&away, &root).unwrap();
    answers("put back", false);
}
