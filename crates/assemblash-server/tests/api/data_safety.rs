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
