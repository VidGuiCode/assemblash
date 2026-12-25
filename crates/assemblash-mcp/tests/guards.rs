//! A guard that an agent names is obeyed, or the call is refused.
//!
//! An argument that a tool does not know was ignored. So `delete_project`
//! with `dryRun: true` deleted the project. The same calls run here against
//! each way an agent reaches a tool: the stdio server of a workspace and of
//! one project, the endpoint of the editor, and the relay to a running
//! editor.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

mod support;

use std::io::{BufRead as _, BufReader, Write as _};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, Command, Stdio};
use std::time::{Duration, Instant};

use serde_json::{json, Value};

const PROTOCOL: &str = "2025-06-18";
/// One pixel.
const PNG: &str =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGNYZcwAAAJoAN5WvdhrAAAAAElFTkSuQmCC";
/// An empty drawing of 4 x 4.
const SVG: &str =
    "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiLz4=";

/// A process that ends with the test.
struct Process(Child);

impl Drop for Process {
    fn drop(&mut self) {
        let _ = self.0.kill();
        let _ = self.0.wait();
    }
}

fn workspace(scratch: &Path) -> PathBuf {
    let root = scratch.join("workspace");
    std::fs::create_dir_all(&root).unwrap();
    std::fs::write(
        root.join(assemblash_core::workspace::CONFIG_FILE),
        "open-browser = false\n",
    )
    .unwrap();
    root
}

fn editor(root: &Path) -> (Process, String) {
    let mut child = Command::new(support::binary())
        .args(["serve", "--port", "0", "--workspace"])
        .arg(root)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn()
        .unwrap();
    let mut line = String::new();
    BufReader::new(child.stdout.take().unwrap())
        .read_line(&mut line)
        .unwrap();
    let child = Process(child);
    let deadline = Instant::now() + Duration::from_secs(10);
    while !root.join("running.json").is_file() {
        assert!(Instant::now() < deadline, "the editor is not recorded");
        std::thread::sleep(Duration::from_millis(20));
    }
    (child, line.trim().to_owned())
}

/// One way to reach the tools.
enum Agent {
    Stdio {
        child: Process,
        stdin: ChildStdin,
        stdout: BufReader<std::process::ChildStdout>,
    },
    Http {
        endpoint: String,
        session: Option<String>,
    },
}

impl Agent {
    fn stdio(root: &Path) -> Self {
        Self::spawn("--workspace", root)
    }

    fn spawn(place: &str, folder: &Path) -> Self {
        let mut child = Command::new(support::binary())
            .args(["mcp", place])
            .arg(folder)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        Self::Stdio {
            stdin: child.stdin.take().unwrap(),
            stdout: BufReader::new(child.stdout.take().unwrap()),
            child: Process(child),
        }
        .initialized()
    }

    fn http(base: &str) -> Self {
        Self::Http {
            endpoint: format!("{base}/mcp"),
            session: None,
        }
        .initialized()
    }

    /// Closes the input and waits. The server gives its project back.
    fn end(self) {
        if let Self::Stdio {
            mut child, stdin, ..
        } = self
        {
            drop(stdin);
            assert!(child.0.wait().unwrap().success());
        }
    }

    fn initialized(mut self) -> Self {
        let answer = self.send(&json!({
            "jsonrpc": "2.0", "id": 1, "method": "initialize",
            "params": {
                "protocolVersion": PROTOCOL,
                "capabilities": {},
                "clientInfo": { "name": "guards-test", "version": "0" }
            }
        }));
        assert_eq!(answer["result"]["serverInfo"]["name"], "assemblash");
        self.send(&json!({ "jsonrpc": "2.0", "method": "notifications/initialized" }));
        self
    }

    /// Sends a message, and waits for the answer when it is a request.
    fn send(&mut self, message: &Value) -> Value {
        let is_answer = |line: &str| {
            let line = line.strip_prefix("data:").unwrap_or(line).trim();
            serde_json::from_str::<Value>(line)
                .ok()
                .filter(|answer| answer["id"] == message["id"])
        };
        let request = message.get("id").is_some();
        match self {
            Self::Stdio { stdin, stdout, .. } => {
                writeln!(stdin, "{message}").unwrap();
                stdin.flush().unwrap();
                if !request {
                    return Value::Null;
                }
                stdout
                    .lines()
                    .find_map(|line| is_answer(&line.unwrap()))
                    .expect("the server answers")
            }
            Self::Http { endpoint, session } => {
                let mut post = ureq::post(endpoint.as_str())
                    .header("Content-Type", "application/json")
                    .header("Accept", "application/json, text/event-stream");
                if let Some(session) = session {
                    post = post
                        .header("Mcp-Session-Id", session.as_str())
                        .header("MCP-Protocol-Version", PROTOCOL);
                }
                let response = post.send(message.to_string()).unwrap();
                if let Some(id) = response.headers().get("mcp-session-id") {
                    *session = Some(id.to_str().unwrap().to_owned());
                }
                if !request {
                    return Value::Null;
                }
                BufReader::new(response.into_body().into_reader())
                    .lines()
                    .find_map(|line| is_answer(&line.unwrap()))
                    .expect("the stream has the answer")
            }
        }
    }

    fn call(&mut self, tool: &str, arguments: Value) -> Result<Value, String> {
        let answer = self.send(&json!({
            "jsonrpc": "2.0", "id": 2, "method": "tools/call",
            "params": { "name": tool, "arguments": arguments }
        }));
        match answer.get("error") {
            Some(error) => Err(error["message"].as_str().unwrap().to_owned()),
            None if answer["result"]["isError"] == json!(true) => Err(answer.to_string()),
            None => Ok(answer["result"]["structuredContent"].clone()),
        }
    }

    fn ok(&mut self, tool: &str, arguments: Value) -> Value {
        self.call(tool, arguments.clone())
            .unwrap_or_else(|error| panic!("{tool} {arguments}: {error}"))
    }
}

/// Every project file with its content. A lock is not content.
fn files(folder: &Path) -> Vec<(PathBuf, Vec<u8>)> {
    let mut found = Vec::new();
    for entry in std::fs::read_dir(folder).unwrap() {
        let path = entry.unwrap().path();
        if path.is_dir() {
            found.push((path.clone(), Vec::new()));
            found.extend(files(&path));
        } else if path.file_name().unwrap() != ".assemblash-lock" {
            let bytes = std::fs::read(&path).unwrap();
            found.push((path, bytes));
        }
    }
    found.sort();
    found
}

/// `arguments` with one more.
fn with(arguments: &Value, name: &str, value: Value) -> Value {
    let mut arguments = arguments.clone();
    arguments[name] = value;
    arguments
}

/// A project with a layer, three pages and an export named `cover`. Gives
/// its page ids and the id of the layer.
fn project(agent: &mut Agent, name: &str) -> (Vec<Value>, Value) {
    agent.ok(
        "create_project",
        json!({ "project": name, "width": 40.0, "height": 30.0 }),
    );
    let added = agent.ok(
        "add_shape_layer",
        json!({ "project": name, "shape": "rect", "x": 1.0, "y": 1.0,
                "width": 9.0, "height": 9.0, "fill": "#aa3300" }),
    );
    let layer = added["created"][0].clone();
    agent.ok(
        "define_slot",
        json!({ "project": name, "name": "tone", "layerId": layer, "kind": "color" }),
    );
    agent.ok(
        "export_document",
        json!({ "project": name, "name": "cover" }),
    );
    let mut pages = Value::Null;
    for _ in 0..2 {
        pages = agent.ok(
            "change_pages",
            json!({ "project": name, "change": { "action": "insert" } }),
        );
    }
    (pages["pages"].as_array().unwrap().clone(), layer)
}

/// The calls that name a guard which the tool cannot obey, with a part of
/// the refusal that says how to go on.
fn refused(project: &str, pages: &[Value], layer: &Value) -> Vec<(&'static str, Value, String)> {
    let mut calls = Vec::new();
    let mut add = |tool, arguments, hint: &str| calls.push((tool, arguments, hint.to_owned()));

    let delete = json!({ "project": project });
    let rename = json!({ "project": project, "name": format!("{project}-renamed") });
    let created = format!("{project}-new");
    // `null` is no dry run, `"yes"` and 1 are.
    for (name, value) in [
        ("dryRun", json!(true)),
        ("dry_run", json!(true)),
        ("dryrun", json!(true)),
        ("DryRun", json!("yes")),
        ("DRY_RUN", json!(1)),
        ("dry-run", json!(true)),
        ("dry run", json!(true)),
    ] {
        for (tool, arguments) in [
            ("delete_project", delete.clone()),
            ("rename_project", rename.clone()),
            (
                "export_document",
                json!({ "project": project, "name": "new" }),
            ),
            (
                "export_document",
                json!({ "project": project, "name": "cover", "scale": 2.0, "overwrite": true }),
            ),
            (
                "create_project",
                json!({ "project": created, "width": 10.0, "height": 10.0 }),
            ),
            (
                "render_variants",
                json!({ "project": project, "variants": [{ "name": "one", "values": { "tone": "#00ff00" } }] }),
            ),
            (
                "duplicate_project",
                json!({ "project": project, "newProject": created }),
            ),
            (
                "import_asset",
                json!({ "project": project, "filename": "a.svg",
                        "dataBase64": "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciLz4=" }),
            ),
            ("remove_font_family", json!({ "family": "No Such Family" })),
            ("install_font_pack", json!({ "pack": "no-such-pack" })),
        ] {
            add(
                tool,
                with(&arguments, name, value.clone()),
                "has no dry run",
            );
        }
        // `dryRun` is in the schema of these tools, and they cannot do it.
        for (tool, arguments) in [
            ("add_qr_layer", json!({ "project": project, "data": "a" })),
            (
                "add_table_layer",
                json!({ "project": project, "spec": { "rows": [["a"]] } }),
            ),
            (
                "add_chart_layer",
                json!({ "project": project, "csv": "a,b\nc,1", "chartType": "bar" }),
            ),
            (
                "regenerate_layer",
                json!({ "project": project, "layerId": layer }),
            ),
        ] {
            add(
                tool,
                with(&arguments, name, value.clone()),
                "has no dry run",
            );
        }
        // Beside `change`, only the correct name; in it, no name.
        for change in [
            json!({ "action": "insert" }),
            json!({ "action": "move", "pageId": pages[2], "to": 0 }),
            json!({ "action": "remove", "pageId": pages[1] }),
            json!({ "action": "duplicate", "pageId": pages[1] }),
        ] {
            let nested = with(&change, name, value.clone());
            add(
                "change_pages",
                json!({ "project": project, "change": nested }),
                "beside `change`",
            );
            if name != "dryRun" {
                add(
                    "change_pages",
                    with(
                        &json!({ "project": project, "change": change }),
                        name,
                        value.clone(),
                    ),
                    "`dryRun`",
                );
            }
        }
        if name != "dryRun" {
            for (tool, arguments) in [
                ("undo", delete.clone()),
                (
                    "rename_layer",
                    json!({ "project": project, "layerId": layer, "name": "New" }),
                ),
                (
                    "update_canvas",
                    json!({ "project": project, "width": 77.0 }),
                ),
            ] {
                add(tool, with(&arguments, name, value.clone()), "`dryRun`");
            }
        }
    }

    // A version that is right today is refused too: nothing checks it.
    for name in [
        "expectedVersion",
        "expected_version",
        "expectedversion",
        "expected-version",
    ] {
        for (tool, arguments) in [("delete_project", &delete), ("rename_project", &rename)] {
            add(
                tool,
                with(arguments, name, json!(1)),
                "does not check a version",
            );
        }
    }

    // Each of these guards is wrong, so the correct name refuses too.
    let width = json!({ "project": project, "width": 77.0 });
    for (tool, arguments, name, value, correct) in [
        (
            "update_canvas",
            &width,
            "expected_version",
            json!(99),
            "`expectedVersion`",
        ),
        (
            "update_canvas",
            &width,
            "expected-version",
            json!(99),
            "`expectedVersion`",
        ),
        (
            "update_canvas",
            &width,
            "ExpectedVersion",
            json!(99),
            "`expectedVersion`",
        ),
        (
            "update_canvas",
            &width,
            "expected_revision",
            json!("1-a"),
            "`expectedRevision`",
        ),
        (
            "undo",
            &delete,
            "expected_version",
            json!(99),
            "`expectedVersion`",
        ),
        (
            "undo",
            &delete,
            "expected_transaction",
            json!("txn_x"),
            "`expectedTransaction`",
        ),
    ] {
        add(tool, with(arguments, name, value), correct);
    }
    for action in ["remove", "removeUnchanged"] {
        add(
            "change_pages",
            json!({ "project": project, "change": {
                "action": action, "pageId": pages[1], "expected_revision": "1-a" } }),
            "`expectedRevision`",
        );
    }

    // A guard that another tool checks, with its correct name. This tool
    // does not check it, and it did not say so.
    let move_ = json!({ "project": project, "layerId": layer, "dx": 1.0, "dy": 0.0 });
    let variants = json!({ "project": project,
        "variants": [{ "name": "one", "values": { "tone": "#00ff00" } }] });
    let insert = json!({ "project": project, "change": { "action": "insert" } });
    let new = json!({ "project": created, "width": 10.0, "height": 10.0 });
    let export = json!({ "project": project, "name": "new" });
    for (tool, arguments, name, value) in [
        ("move_layer", &move_, "expectedRevision", json!("1-a")),
        ("move_layer", &move_, "expected_transaction", json!("txn_x")),
        ("move_layer", &move_, "expectedPages", json!([pages[0]])),
        ("undo", &delete, "expectedRevision", json!("1-a")),
        ("change_pages", &insert, "expectedVersion", json!(1)),
        ("change_pages", &insert, "expectedRevision", json!("1-a")),
        ("export_document", &export, "expectedVersion", json!(1)),
        ("export_document", &export, "expectedRevision", json!("1-a")),
        ("render_variants", &variants, "expectedVersion", json!(1)),
        ("create_project", &new, "expectedVersion", json!(1)),
        ("delete_project", &delete, "expectedRevision", json!("1-a")),
        // It selects the project for the next calls.
        ("open_project", &delete, "expected_version", json!(9)),
        ("open_project", &delete, "expectedRevision", json!("1-a")),
    ] {
        add(
            tool,
            with(arguments, name, value),
            // It checks this one in another place.
            &if (tool, name) == ("change_pages", "expectedRevision") {
                "only in `change`, with the action removeUnchanged".to_owned()
            } else {
                format!("{tool} does not check")
            },
        );
    }
    add(
        "open_project",
        with(&delete, "dryRun", json!(true)),
        "open_project has no dry run",
    );
    // In a page change, each guard but `expectedRevision` has the wrong place.
    for (name, value) in [
        ("expectedVersion", json!(99)),
        ("expected_pages", json!(["x"])),
        ("expectedTransaction", json!("txn_x")),
    ] {
        let change = with(&json!({ "action": "insert" }), name, value);
        add(
            "change_pages",
            json!({ "project": project, "change": change }),
            &format!("`{name}`"),
        );
    }
    for (name, value) in [
        ("dryRun", json!(true)),
        ("dry_run", json!(true)),
        ("expectedVersion", json!(1)),
        ("expectedRevision", json!("1-a")),
    ] {
        let variant = with(&variants["variants"][0], name, value);
        add(
            "render_variants",
            json!({ "project": project, "variants": [variants["variants"][0], variant] }),
            &format!("`{name}`"),
        );
    }
    calls
}

/// Runs every call and says which ones did not keep the promise.
fn check(root: &Path, agent: &mut Agent) {
    let projects = root.join("projects");
    let (pages, layer) = project(agent, "sample");
    let count = refused("sample", &pages, &layer).len();
    let mut broken = Vec::new();
    let mut fresh = Some((0, pages, layer));
    for index in 0..count {
        // A call that did something must not hide the next one.
        let (number, pages, layer) = fresh.take().unwrap_or_else(|| {
            let (pages, layer) = project(agent, &format!("p{index}"));
            (index, pages, layer)
        });
        let name = if number == 0 {
            "sample".to_owned()
        } else {
            format!("p{number}")
        };
        let (tool, arguments, hint) = refused(&name, &pages, &layer).swap_remove(index);
        let before = files(&projects);
        let answer = agent.call(tool, arguments.clone());
        let same = files(&projects) == before;
        let told = answer
            .as_ref()
            .is_err_and(|text| text.contains("othing was changed") && text.contains(&hint));
        if !same || !told {
            broken.push(format!("{tool} {arguments}: same files {same}, {answer:?}"));
        }
        if same {
            fresh = Some((number, pages, layer));
        }
    }
    assert!(
        broken.is_empty(),
        "{} of {count} calls:\n{}",
        broken.len(),
        broken.join("\n")
    );
    // The page list and the document are as the project made them.
    let listed = agent.ok("list_pages", json!({ "project": "sample" }));
    assert_eq!(listed["pages"].as_array().unwrap().len(), 3);
    still_works(root, agent);
}

/// What an agent sends today and what must work as before.
fn still_works(root: &Path, agent: &mut Agent) {
    let projects = root.join("projects");
    let (pages, layer) = project(agent, "used");
    let used = json!({ "project": "used" });

    // Tools that only read have nothing to protect.
    for tool in [
        "get_document_state",
        "list_pages",
        "list_layers",
        "render_document",
        "validate_document",
    ] {
        agent.ok(tool, with(&used, "dryRun", json!(true)));
        agent.ok(tool, with(&used, "expected_version", json!(9)));
    }
    agent.ok("open_project", with(&used, "dryRun", json!(false)));
    // The correct names do what they say.
    let before = files(&projects);
    let checked = agent.ok(
        "rename_layer",
        json!({ "project": "used", "layerId": layer, "name": "New", "dryRun": true, "expectedVersion": 2 }),
    );
    assert_eq!(checked["dryRun"], json!(true));
    let checked = agent.ok(
        "change_pages",
        json!({ "project": "used", "dryRun": true,
                "change": { "action": "remove", "pageId": pages[1] } }),
    );
    assert_eq!(checked["dryRun"], json!(true));
    assert_eq!(files(&projects), before);

    agent.ok(
        "export_document",
        json!({ "project": "used", "name": "again", "expectedVersion": null, "dryRun": false }),
    );
    // `false` and `null` ask for nothing, in each spelling and place.
    agent.ok(
        "render_variants",
        json!({ "project": "used", "variants": [{ "name": "one", "values": { "tone": "#00ff00" } }], "dry-run": null }),
    );
    agent.ok(
        "update_canvas",
        json!({ "project": "used", "width": 50.0, "dry_run": false, "expected_version": null }),
    );
    agent.ok(
        "change_pages",
        json!({ "project": "used", "change": {
            "action": "insert", "dryRun": false, "expected_revision": null } }),
    );
    agent.ok(
        "create_project",
        json!({ "project": "made", "width": 10.0, "height": 10.0, "dryRun": false }),
    );
    agent.ok(
        "rename_project",
        json!({ "project": "made", "name": "named", "dryrun": null, "expectedVersion": null }),
    );
    assert!(projects.join("named").is_dir());
    agent.ok(
        "delete_project",
        json!({ "project": "named", "dryRun": false }),
    );
    assert!(!projects.join("named").exists());
}

#[test]
fn the_stdio_server_obeys_or_refuses_a_guard() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    check(&root, &mut Agent::stdio(&root));
}

/// This server has one project, and each guard has the same meaning there.
#[test]
fn the_server_of_one_project_refuses_a_guard() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let projects = root.join("projects");
    let mut agent = Agent::stdio(&root);
    let (pages, layer) = project(&mut agent, "sample");
    agent.end();
    let mut agent = Agent::spawn("--project", &projects.join("sample"));
    let before = files(&projects);
    let mut broken = Vec::new();
    for (tool, arguments, hint) in refused("sample", &pages, &layer) {
        let answer = agent.call(tool, arguments.clone());
        let told = answer
            .as_ref()
            .is_err_and(|text| text.contains("othing was changed") && text.contains(&hint));
        let same = files(&projects) == before;
        if !told || !same {
            broken.push(format!("{tool} {arguments}: same files {same}, {answer:?}"));
        }
    }
    assert!(broken.is_empty(), "{}", broken.join("\n"));
    agent.end();
}

#[test]
fn the_endpoint_of_the_editor_obeys_or_refuses_a_guard() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (_editor, base) = editor(&root);
    check(&root, &mut Agent::http(&base));
}

#[test]
fn the_relay_obeys_or_refuses_a_guard() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (editor, _) = editor(&root);
    let mut agent = Agent::stdio(&root);
    check(&root, &mut agent);
    // The editor holds the project, so the calls went through it.
    let lock = std::fs::read_to_string(root.join("projects/used/.assemblash-lock")).unwrap();
    let lock: Value = serde_json::from_str(&lock).unwrap();
    assert_eq!(lock["pid"], json!(editor.0.id()));
}

/// Each tool with `dryRun` in its schema does the dry run, or says that it
/// has none. A new tool fails here until it has a call in the table.
#[test]
fn every_tool_with_a_dry_run_does_it() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let mut agent = Agent::stdio(&root);
    let (pages, layer) = project(&mut agent, "sample");
    let second = agent.ok("duplicate_layer", json!({ "layerId": layer }))["created"][0].clone();
    let third = agent.ok("duplicate_layer", json!({ "layerId": layer }))["created"][0].clone();
    let svg = agent.ok(
        "import_asset",
        json!({ "filename": "a.svg", "dataBase64": SVG }),
    );
    let png = agent.ok(
        "import_asset",
        json!({ "filename": "a.png", "dataBase64": PNG }),
    );
    let group = agent.ok("group_layers", json!({ "layerIds": [second] }))["created"][0].clone();
    let preset = json!({ "name": "look", "properties": { "opacity": 0.5 } });
    agent.ok("define_preset", preset.clone());
    // One step for `redo`; the steps before it are for `undo`.
    agent.ok(
        "move_layer",
        json!({ "layerId": third, "dx": 1.0, "dy": 0.0 }),
    );
    agent.ok("undo", json!({}));

    let slot = json!({ "name": "other", "layerId": third, "kind": "color" });
    let state = agent.ok("get_document_state", json!({}));
    let tree = state["document"]["layers"]
        .as_array()
        .unwrap()
        .iter()
        .find(|found| found["id"] == third)
        .unwrap();
    let place = |more: Value| {
        let mut all = json!({ "x": 1.0, "y": 1.0, "width": 5.0, "height": 5.0 });
        for (name, value) in more.as_object().unwrap() {
            all[name] = value.clone();
        }
        all
    };
    let on = |more: Value| with(&more, "layerId", third.clone());
    let mut calls: std::collections::BTreeMap<&str, Value> = [
        (
            "add_chart_layer",
            json!({ "csv": "a,b\nc,1", "chartType": "bar" }),
        ),
        ("add_image_layer", place(json!({ "asset": png["asset"] }))),
        ("add_qr_layer", json!({ "data": "a" })),
        ("add_shape_layer", place(json!({ "shape": "rect" }))),
        ("add_svg_layer", place(json!({ "asset": svg["asset"] }))),
        ("add_table_layer", json!({ "spec": { "rows": [["a"]] } })),
        (
            "add_text_layer",
            place(json!({ "text": "a", "fontFamily": "Inter", "fontSize": 4.0 })),
        ),
        (
            "align_layers",
            json!({ "layerIds": [layer, third], "edge": "right" }),
        ),
        (
            "apply_operations",
            json!({ "label": "Nudge",
                    "operations": [{ "op": "move", "id": third, "dx": 1, "dy": 0 }] }),
        ),
        ("apply_preset", on(json!({ "preset": "look" }))),
        (
            "center_on_canvas",
            json!({ "layerIds": [third], "axis": "horizontal" }),
        ),
        (
            "change_pages",
            json!({ "change": { "action": "remove", "pageId": pages[1] } }),
        ),
        ("define_preset", with(&preset, "name", json!("new"))),
        ("define_slot", slot.clone()),
        ("delete_layer", on(json!({}))),
        ("delete_preset", json!({ "name": "look" })),
        (
            "distribute_layers",
            json!({ "layerIds": [layer, group, third], "axis": "horizontal" }),
        ),
        ("duplicate_layer", on(json!({}))),
        ("fill_template", json!({ "values": { "tone": "#00ff00" } })),
        ("group_layers", json!({ "layerIds": [layer, third] })),
        ("insert_layer_tree", json!({ "layers": [tree] })),
        ("move_layer", on(json!({ "dx": 1.0, "dy": 0.0 }))),
        ("redo", json!({})),
        ("regenerate_layer", on(json!({}))),
        ("remove_slot", json!({ "name": "tone" })),
        ("rename_layer", on(json!({ "name": "New" }))),
        ("reorder_layer", on(json!({ "index": 0 }))),
        ("resize_layer", on(json!({ "width": 3.0, "height": 3.0 }))),
        ("rotate_layer", on(json!({ "degrees": 5.0 }))),
        ("set_layer_box", on(json!({ "x": 2.0 }))),
        ("set_layer_locked", on(json!({ "value": true }))),
        (
            "set_layer_meta",
            on(json!({ "key": "assemblash.test", "value": 1 })),
        ),
        ("set_layer_visible", on(json!({ "value": false }))),
        ("snap_layer", on(json!({ "edge": "right" }))),
        ("undo", json!({})),
        ("ungroup_layer", json!({ "layerId": group })),
        ("update_canvas", json!({ "width": 77.0 })),
        ("update_layer", on(json!({ "opacity": 0.5 }))),
        ("update_slot", json!({ "name": "tone", "slot": slot })),
    ]
    .into();

    let listed = agent.send(&json!({
        "jsonrpc": "2.0", "id": 3, "method": "tools/list", "params": {}
    }));
    let before = files(&root.join("projects"));
    let mut broken = Vec::new();
    for tool in listed["result"]["tools"].as_array().unwrap() {
        if tool["inputSchema"]["properties"].get("dryRun").is_none() {
            continue;
        }
        let name = tool["name"].as_str().unwrap();
        let Some(arguments) = calls.remove(name) else {
            broken.push(format!("{name}: no call in the table"));
            continue;
        };
        let answer = agent.call(name, with(&arguments, "dryRun", json!(true)));
        let none = [
            "add_chart_layer",
            "add_qr_layer",
            "add_table_layer",
            "regenerate_layer",
        ]
        .contains(&name);
        let right = match &answer {
            Ok(outcome) => !none && outcome["dryRun"] == json!(true),
            Err(text) => none && text.contains("has no dry run"),
        };
        if !right || files(&root.join("projects")) != before {
            broken.push(format!("{name}: {answer:?}"));
        }
    }
    assert!(broken.is_empty(), "{}", broken.join("\n"));
    assert!(calls.is_empty(), "no such tool: {calls:?}");
}
