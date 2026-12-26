//! `assemblash mcp` relays to a running editor.
//!
//! Both sides are the real binary: an editor (`serve`, which records itself
//! in the workspace on a loopback bind) and `assemblash mcp --workspace`
//! driven over a real stdio pipe. Every line the relay writes to stdout must
//! parse as one JSON-RPC message.
//!
//! * with the editor holding a project open, the relay reads and changes it
//!   with no `projectLocked`, and the change is the editor's journal entry;
//! * an agent that started first releases its projects when the person
//!   starts the editor, moves to the editor, and moves back when the editor
//!   stops — all in one client session;
//! * a record that names the server of another workspace is not used;
//! * a session the editor ended for idleness is renewed without an error;
//! * an editor that requires the workspace token is found and used.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::io::{BufRead as _, BufReader, Write as _};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, Command, Stdio};
use std::sync::mpsc;
use std::time::{Duration, Instant};

use serde_json::{json, Value};

mod support;

use support::binary;

/// A workspace that never opens a browser on whoever runs the tests.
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

/// An editor on its own port, stopped on drop.
struct Editor {
    child: Child,
    base: String,
    token: Option<String>,
}

impl Editor {
    /// `friendly` is the double-click launch; without it, the plain `serve`
    /// the report reproduced the lock-out with.
    fn start(root: &Path, friendly: bool) -> Self {
        Self::start_with(root, friendly, &[], None)
    }

    fn start_with(
        root: &Path,
        friendly: bool,
        environment: &[(&str, &str)],
        token: Option<&str>,
    ) -> Self {
        Self::start_on("0", root, friendly, environment, token)
    }

    fn start_on(
        port: &str,
        root: &Path,
        friendly: bool,
        environment: &[(&str, &str)],
        token: Option<&str>,
    ) -> Self {
        let mut command = Command::new(binary());
        command.args(["serve", "--port", port]);
        Self::start_command(command, root, root, friendly, environment, token)
    }

    /// `serve --workspace <name>` in the folder that has the workspace.
    fn start_relative(port: &str, root: &Path) -> Self {
        let mut command = Command::new(binary());
        command.args(["serve", "--port", port]);
        command.current_dir(root.parent().unwrap());
        let name = Path::new(root.file_name().unwrap());
        Self::start_command(command, name, root, false, &[], None)
    }

    fn start_command(
        mut command: Command,
        given: &Path,
        root: &Path,
        friendly: bool,
        environment: &[(&str, &str)],
        token: Option<&str>,
    ) -> Self {
        if friendly {
            command.arg("--friendly");
        }
        for (name, value) in environment {
            command.env(name, value);
        }
        let mut child = command
            .arg("--workspace")
            .arg(given)
            .env_remove("ASSEMBLASH_FONT_STORE")
            .stdin(Stdio::null())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        let mut line = String::new();
        BufReader::new(child.stdout.take().unwrap())
            .read_line(&mut line)
            .unwrap();
        let base = line.trim().to_owned();
        assert!(base.starts_with("http://127.0.0.1:"), "{base:?}");
        // The editor records itself after printing its URL.
        let deadline = Instant::now() + Duration::from_secs(10);
        while !root.join("running.json").is_file() {
            assert!(
                Instant::now() < deadline,
                "the editor never recorded itself"
            );
            std::thread::sleep(Duration::from_millis(20));
        }
        Self {
            child,
            base,
            token: token.map(ToOwned::to_owned),
        }
    }

    fn api(&self, method: &str, path: &str, body: Option<Value>) -> (u16, Value) {
        let agent: ureq::Agent = ureq::Agent::config_builder()
            .http_status_as_error(false)
            .build()
            .into();
        let url = format!("{}{path}", self.base);
        let bearer = format!("Bearer {}", self.token.as_deref().unwrap_or_default());
        let response = match (method, body) {
            ("GET", _) => agent.get(&url).header("Authorization", &bearer).call(),
            ("POST", Some(body)) => agent
                .post(&url)
                .header("Authorization", &bearer)
                .header("Content-Type", "application/json")
                .send(body.to_string()),
            ("PUT", Some(body)) => agent
                .put(&url)
                .header("Authorization", &bearer)
                .header("Content-Type", "application/json")
                .send(body.to_string()),
            ("POST", None) => agent
                .post(&url)
                .header("Authorization", &bearer)
                .send_empty(),
            ("DELETE", _) => agent.delete(&url).header("Authorization", &bearer).call(),
            _ => panic!("unsupported {method}"),
        };
        let mut response = response.unwrap();
        let status = response.status().as_u16();
        let text = response.body_mut().read_to_string().unwrap_or_default();
        (status, serde_json::from_str(&text).unwrap_or(Value::Null))
    }

    /// Stops the editor the way the person does, from the page.
    fn stop(mut self) {
        let (status, _) = self.api("POST", "/api/shutdown", None);
        assert_eq!(status, 200);
        let deadline = Instant::now() + Duration::from_secs(20);
        while self.child.try_wait().unwrap().is_none() {
            assert!(Instant::now() < deadline, "the editor did not stop");
            std::thread::sleep(Duration::from_millis(50));
        }
    }
}

impl Drop for Editor {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

/// `assemblash mcp --workspace` over a real pipe, as a client starts it.
struct Relay {
    child: Child,
    stdin: Option<ChildStdin>,
    lines: mpsc::Receiver<String>,
    next_id: u64,
    /// The `_meta` of each request, for a client that sends no `initialize`.
    meta: Option<Value>,
}

/// What a client of the protocol 2026-07-28 says in each request.
fn names() -> Value {
    json!({
        "io.modelcontextprotocol/protocolVersion": "2026-07-28",
        "io.modelcontextprotocol/clientInfo": { "name": "relay-test", "version": "0" },
        "io.modelcontextprotocol/clientCapabilities": {}
    })
}

impl Relay {
    fn start(root: &Path) -> Self {
        Self::start_with(root, &[])
    }

    fn start_with(root: &Path, environment: &[(&str, &str)]) -> Self {
        Self::start_with_stderr(root, environment, Stdio::null())
    }

    fn start_with_stderr(root: &Path, environment: &[(&str, &str)], stderr: Stdio) -> Self {
        let mut relay = Self::spawn(Command::new(binary()), root, environment, stderr);
        relay.initialize();
        relay
    }

    /// A client of the protocol 2026-07-28, which sends no `initialize`.
    fn start_stateless(root: &Path) -> Self {
        let mut relay = Self::spawn(Command::new(binary()), root, &[], Stdio::null());
        relay.meta = Some(names());
        relay
    }

    /// The relay before its client says `initialize`.
    fn spawn(
        mut command: Command,
        root: &Path,
        environment: &[(&str, &str)],
        stderr: Stdio,
    ) -> Self {
        for (name, value) in environment {
            command.env(name, value);
        }
        let mut child = command
            .args(["mcp", "--workspace"])
            .arg(root)
            .env_remove("ASSEMBLASH_FONT_STORE")
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(stderr)
            .spawn()
            .unwrap();
        let stdout = child.stdout.take().unwrap();
        let (send, lines) = mpsc::channel();
        std::thread::spawn(move || {
            for line in BufReader::new(stdout).lines() {
                let Ok(line) = line else { break };
                if send.send(line).is_err() {
                    break;
                }
            }
        });
        let stdin = child.stdin.take();
        Self {
            child,
            stdin,
            lines,
            next_id: 1,
            meta: None,
        }
    }

    fn initialize(&mut self) {
        let answer = self.request(
            "initialize",
            json!({
                "protocolVersion": "2025-06-18",
                "capabilities": {},
                "clientInfo": { "name": "relay-test", "version": "0" }
            }),
        );
        assert_eq!(
            answer["result"]["serverInfo"]["name"], "assemblash",
            "{answer}"
        );
        self.write(&json!({ "jsonrpc": "2.0", "method": "notifications/initialized" }));
    }

    fn write(&mut self, message: &Value) {
        let stdin = self.stdin.as_mut().unwrap();
        writeln!(stdin, "{message}").unwrap();
        stdin.flush().unwrap();
    }

    /// Sends a request and waits for its answer. Every line on the way must
    /// be protocol.
    fn request(&mut self, method: &str, mut params: Value) -> Value {
        if let Some(meta) = &self.meta {
            params["_meta"] = meta.clone();
        }
        let id = self.next_id;
        self.request_text(
            &json!({ "jsonrpc": "2.0", "id": id, "method": method, "params": params }).to_string(),
        )
    }

    /// [`Relay::request`] with the text of the message. Its id is
    /// [`Relay::next_id`].
    fn request_text(&mut self, text: &str) -> Value {
        let id = self.next_id;
        self.next_id += 1;
        let stdin = self.stdin.as_mut().unwrap();
        writeln!(stdin, "{text}").unwrap();
        stdin.flush().unwrap();
        let deadline = Instant::now() + Duration::from_secs(60);
        loop {
            let remaining = deadline.saturating_duration_since(Instant::now());
            let line = self
                .lines
                .recv_timeout(remaining)
                .unwrap_or_else(|_| panic!("no answer to {text}"));
            let message: Value = serde_json::from_str(&line).unwrap_or_else(|error| {
                panic!("stdout carried a non-protocol line {line:?}: {error}")
            });
            assert_eq!(message["jsonrpc"], "2.0", "{line}");
            if message["id"] == json!(id) {
                return message;
            }
        }
    }

    fn call(&mut self, tool: &str, arguments: Value) -> Result<Value, Value> {
        let answer = self.request(
            "tools/call",
            json!({ "name": tool, "arguments": arguments }),
        );
        if let Some(error) = answer.get("error") {
            return Err(error.clone());
        }
        assert_ne!(answer["result"]["isError"], json!(true), "{tool}: {answer}");
        Ok(answer["result"]["structuredContent"].clone())
    }

    /// Closes stdin and checks the process ends, with nothing but protocol
    /// left on stdout.
    fn finish(mut self) {
        drop(self.stdin.take());
        let deadline = Instant::now() + Duration::from_secs(30);
        while self.child.try_wait().unwrap().is_none() {
            assert!(Instant::now() < deadline, "the relay did not exit on EOF");
            std::thread::sleep(Duration::from_millis(50));
        }
        for line in self.lines.try_iter() {
            serde_json::from_str::<Value>(&line)
                .unwrap_or_else(|error| panic!("non-protocol line {line:?}: {error}"));
        }
    }
}

impl Drop for Relay {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

fn lock_pid(root: &Path, project: &str) -> Option<u64> {
    let text =
        std::fs::read_to_string(root.join("projects").join(project).join(".assemblash-lock"))
            .ok()?;
    serde_json::from_str::<Value>(&text).ok()?["pid"].as_u64()
}

fn wait_until(what: &str, mut condition: impl FnMut() -> bool) {
    let deadline = Instant::now() + Duration::from_secs(20);
    while !condition() {
        assert!(Instant::now() < deadline, "timed out waiting for {what}");
        std::thread::sleep(Duration::from_millis(100));
    }
}

#[test]
fn the_relay_works_on_a_project_the_editor_has_open() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let editor = Editor::start(&root, false);

    let (status, _) = editor.api(
        "POST",
        "/api/projects",
        Some(json!({ "id": "demo", "width": 800.0, "height": 600.0 })),
    );
    assert_eq!(status, 201);
    let (status, _) = editor.api("GET", "/api/projects/demo/document", None);
    assert_eq!(status, 200);
    let editor_pid = u64::from(editor.child.id());
    assert_eq!(lock_pid(&root, "demo"), Some(editor_pid));

    // The report's reproduction: this answered `projectLocked` before.
    let mut relay = Relay::start(&root);
    let state = relay
        .call("get_document_state", json!({ "project": "demo" }))
        .unwrap_or_else(|error| panic!("the relayed read was refused: {error}"));
    assert_eq!(state["version"], 0);
    let added = relay
        .call(
            "add_shape_layer",
            json!({
                "project": "demo", "expectedVersion": 0, "shape": "ellipse",
                "x": 0.0, "y": 0.0, "width": 10.0, "height": 10.0
            }),
        )
        .unwrap();
    assert_eq!(added["version"], 1);

    // The editor holds the lock and wrote the entry, as an agent.
    assert_eq!(lock_pid(&root, "demo"), Some(editor_pid));
    let (_, history) = editor.api("GET", "/api/projects/demo/history", None);
    assert_eq!(history["entries"][0]["actor"]["kind"], "agent", "{history}");

    relay.finish();
    // The agent leaving does not close the person's project.
    assert_eq!(lock_pid(&root, "demo"), Some(editor_pid));
    let (status, _) = editor.api("GET", "/api/projects/demo/document", None);
    assert_eq!(status, 200);
    // A plain `serve` refuses a stop from the page; drop ends it.
    drop(editor);
}

#[test]
fn an_agent_that_started_first_makes_way_for_the_editor_and_back() {
    an_agent_that_started_first_makes_way_for_the_editor_and_back_for(Relay::start);
}

/// The same for a client that sends no `initialize`.
#[test]
fn an_agent_that_started_first_makes_way_for_the_editor_and_back_without_initialize() {
    an_agent_that_started_first_makes_way_for_the_editor_and_back_for(Relay::start_stateless);
}

fn an_agent_that_started_first_makes_way_for_the_editor_and_back_for(start: fn(&Path) -> Relay) {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());

    // The agent starts first, with no editor: it serves the workspace itself
    // and holds the project it works on.
    let mut relay = start(&root);
    relay
        .call(
            "create_project",
            json!({ "project": "poster", "width": 400.0, "height": 300.0 }),
        )
        .unwrap();
    let added = relay
        .call(
            "add_shape_layer",
            json!({
                "project": "poster", "expectedVersion": 0, "shape": "rect",
                "x": 0.0, "y": 0.0, "width": 10.0, "height": 10.0
            }),
        )
        .unwrap();
    assert_eq!(added["version"], 1);
    let relay_pid = u64::from(relay.child.id());
    assert_eq!(lock_pid(&root, "poster"), Some(relay_pid));

    // The person starts the editor. The quiet agent lets go of the project,
    // so the editor can open it.
    let editor = Editor::start(&root, true);
    wait_until("the relay to release the project", || {
        lock_pid(&root, "poster") != Some(relay_pid)
    });
    let (status, document) = editor.api("GET", "/api/projects/poster/document", None);
    assert_eq!(status, 200, "{document}");
    assert_eq!(document["version"], 1);

    // The same client session keeps working, now through the editor.
    let moved = relay
        .call(
            "add_shape_layer",
            json!({
                "project": "poster", "expectedVersion": 1, "shape": "ellipse",
                "x": 5.0, "y": 5.0, "width": 10.0, "height": 10.0
            }),
        )
        .unwrap_or_else(|error| panic!("the relay did not follow the editor: {error}"));
    assert_eq!(moved["version"], 2);
    let editor_pid = u64::from(editor.child.id());
    assert_eq!(lock_pid(&root, "poster"), Some(editor_pid));
    let (_, document) = editor.api("GET", "/api/projects/poster/document", None);
    assert_eq!(document["version"], 2, "the editor sees the agent's edit");
    let (status, snapshot) = editor.api("GET", "/api/activity", None);
    assert_eq!(status, 200);
    assert_eq!(snapshot["agents"], json!([{ "name": "relay-test" }]));
    let edit = snapshot["activity"].as_array().unwrap().last().unwrap();
    assert_eq!(edit["source"], "mcp");
    assert_eq!(edit["actor"]["detail"], "relay-test");
    assert_eq!(edit["transaction"], moved["transaction"]);

    // The person stops the editor. The agent's next call is served locally.
    editor.stop();
    let state = relay
        .call("get_document_state", json!({ "project": "poster" }))
        .unwrap_or_else(|error| panic!("the relay did not come back to the workspace: {error}"));
    assert_eq!(state["version"], 2);
    relay.finish();
    assert_eq!(
        lock_pid(&root, "poster"),
        None,
        "the relay released its lock on exit"
    );
}

/// The reviewer's reproduction: a record in workspace A that names a server
/// for workspace B — left behind by a stopped server, or synchronised from
/// another computer. The agent configured for A must stay in A.
#[test]
fn a_record_that_names_another_workspace_is_not_used() {
    let scratch = tempfile::tempdir().unwrap();
    let workspace_a = workspace(&scratch.path().join("a"));
    let workspace_b = workspace(&scratch.path().join("b"));

    let editor_b = Editor::start(&workspace_b, false);
    let (status, _) = editor_b.api(
        "POST",
        "/api/projects",
        Some(json!({ "id": "only-in-b", "width": 100.0, "height": 100.0 })),
    );
    assert_eq!(status, 201);
    std::fs::copy(
        workspace_b.join("running.json"),
        workspace_a.join("running.json"),
    )
    .unwrap();

    let mut relay = Relay::start(&workspace_a);
    relay
        .call(
            "create_project",
            json!({ "project": "only-in-a", "width": 100.0, "height": 100.0 }),
        )
        .unwrap();
    let listed = relay.call("list_projects", json!({})).unwrap();
    let ids: Vec<&str> = listed["projects"]
        .as_array()
        .unwrap()
        .iter()
        .map(|project| project["id"].as_str().unwrap())
        .collect();
    assert_eq!(ids, ["only-in-a"], "the agent for A saw another workspace");
    assert!(workspace_a.join("projects/only-in-a").is_dir());
    assert!(!workspace_b.join("projects/only-in-a").exists());
    relay.finish();
    drop(editor_b);
}

/// A relay to an editor of another version says so on standard error, and
/// still uses it.
#[test]
fn an_editor_of_another_version_is_used_with_a_warning() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let editor = Editor::start(&root, false);
    let (status, _) = editor.api(
        "POST",
        "/api/projects",
        Some(json!({ "id": "demo", "width": 100.0, "height": 100.0 })),
    );
    assert_eq!(status, 201);
    let (status, _) = editor.api("GET", "/api/projects/demo/document", None);
    assert_eq!(status, 200);

    // The record of an older editor: only its version differs.
    let record = root.join("running.json");
    let mut running: Value =
        serde_json::from_str(&std::fs::read_to_string(&record).unwrap()).unwrap();
    running["version"] = json!("1.10.0");
    std::fs::write(&record, running.to_string()).unwrap();

    let log = scratch.path().join("relay.stderr");
    let mut relay =
        Relay::start_with_stderr(&root, &[], std::fs::File::create(&log).unwrap().into());
    let state = relay
        .call("get_document_state", json!({ "project": "demo" }))
        .unwrap_or_else(|error| panic!("the relayed read was refused: {error}"));
    assert_eq!(state["version"], 0);
    // The editor holds the lock, so the read went through the editor.
    assert_eq!(lock_pid(&root, "demo"), Some(u64::from(editor.child.id())));
    relay.finish();

    let stderr = std::fs::read_to_string(&log).unwrap();
    let expected = format!(
        "warning: the running editor is Assemblash 1.10.0, this program is {}",
        env!("CARGO_PKG_VERSION")
    );
    assert_eq!(
        stderr.lines().filter(|line| *line == expected).count(),
        1,
        "{stderr}"
    );
    drop(editor);
}

/// An export still running on the local target does not hold the switch to
/// the editor back: it is cancelled, answered with an error, and the journal
/// holds nothing from it.
#[test]
fn a_slow_local_export_is_cancelled_when_the_editor_arrives() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());

    // The render is held for two minutes, longer than any switch can take,
    // so the export is still under way when the editor arrives on every
    // runner. A scene size cannot promise this: a heavy scene still
    // finished first on windows-aarch64 (CI #82 and #122). The scene is
    // small on purpose: without the hold, the export finishes at once and
    // this test fails.
    let mut relay = Relay::start_with(&root, &[("ASSEMBLASH_MCP_TEST_RENDER_HOLD_MS", "120000")]);
    relay
        .call(
            "create_project",
            json!({ "project": "poster", "width": 600.0, "height": 600.0 }),
        )
        .unwrap();
    let mut version = 0;
    for index in 0..3 {
        let added = relay
            .call(
                "add_shape_layer",
                json!({
                    "project": "poster", "expectedVersion": version, "shape": "ellipse",
                    "x": (index % 30) as f64 * 170.0, "y": (index / 30) as f64 * 250.0,
                    "width": 1000.0, "height": 1000.0,
                    "effects": [{ "type": "blur", "radius": 24.0 }]
                }),
            )
            .unwrap();
        version = added["version"].as_u64().unwrap();
    }
    assert_eq!(version, 3);

    // Send the export without waiting for its answer.
    let export_id = relay.next_id;
    relay.next_id += 1;
    relay.write(&json!({
        "jsonrpc": "2.0", "id": export_id, "method": "tools/call",
        "params": { "name": "export_document",
                    "arguments": { "project": "poster", "scale": 1.0, "name": "slow" } }
    }));
    // Give the render time to be under way before the person arrives.
    std::thread::sleep(Duration::from_secs(3));

    // The editor starts. The relay's own check must now cancel the export,
    // release the project, and move — instead of draining for up to 30 s.
    let editor = Editor::start(&root, true);
    let switch_started = Instant::now();
    let deadline = Instant::now() + Duration::from_secs(20);
    let mut export_answer: Option<Value> = None;
    while export_answer.is_none() {
        assert!(
            Instant::now() < deadline,
            "the cancelled export was never answered"
        );
        let line = relay
            .lines
            .recv_timeout(deadline.saturating_duration_since(Instant::now()))
            .expect("no answer to the cancelled export");
        let message: Value = serde_json::from_str(&line)
            .unwrap_or_else(|error| panic!("non-protocol line {line:?}: {error}"));
        if message["id"] == json!(export_id) {
            export_answer = Some(message);
        }
    }
    let waited = switch_started.elapsed();
    assert!(
        waited < Duration::from_secs(15),
        "the switch waited {waited:?}; the export was not cancelled promptly"
    );

    // The cancelled request is answered with an error, not a result.
    let answer = export_answer.unwrap();
    assert!(
        answer.get("error").is_some() || answer["result"]["isError"] == json!(true),
        "the cancelled export was answered with success: {answer}"
    );

    // The journal holds exactly the 3 layer adds: one request = one
    // transaction, and the cancelled export applied nothing. The release of
    // the project can land after the answer, so the history read retries
    // until it lands.
    let deadline = Instant::now() + Duration::from_secs(45);
    let history = loop {
        let (status, history) = editor.api("GET", "/api/projects/poster/history", None);
        if status == 200 {
            break history;
        }
        assert!(
            Instant::now() < deadline,
            "the relay never released the project after the switch: {status} {history}"
        );
        std::thread::sleep(Duration::from_millis(100));
    };
    assert_eq!(
        history["entries"].as_array().map(Vec::len),
        Some(3),
        "the journal changed behind the cancelled export: {history}"
    );
    assert!(!root.join("projects/poster/exports/slow.png").exists());

    // The relay now serves through the editor.
    let state = relay
        .call("get_document_state", json!({ "project": "poster" }))
        .unwrap_or_else(|error| panic!("the relay did not follow the editor: {error}"));
    assert_eq!(state["version"], 3);
    relay.finish();
    drop(editor);
}

/// The editor is killed, so its record stays, and the editor of another
/// workspace gets its port. The agent of the first workspace changes nothing
/// there, and then works in its own workspace.
#[test]
fn an_editor_of_another_workspace_on_the_same_port_is_not_used() {
    an_editor_of_another_workspace_on_the_same_port_is_not_used_for(Relay::start);
}

/// The same for a client that sends no `initialize`.
#[test]
fn an_editor_of_another_workspace_on_the_same_port_is_not_used_without_initialize() {
    an_editor_of_another_workspace_on_the_same_port_is_not_used_for(Relay::start_stateless);
}

fn an_editor_of_another_workspace_on_the_same_port_is_not_used_for(start: fn(&Path) -> Relay) {
    let scratch = tempfile::tempdir().unwrap();
    let workspace_a = workspace(&scratch.path().join("a"));
    let workspace_b = workspace(&scratch.path().join("b"));
    let editor_a = Editor::start(&workspace_a, false);
    let port = editor_a.base.rsplit(':').next().unwrap().to_owned();
    let mut relay = start(&workspace_a);
    relay.call("list_projects", json!({})).unwrap();
    drop(editor_a);
    assert!(workspace_a.join("running.json").is_file());
    let editor_b = Editor::start_on(&port, &workspace_b, false, &[], None);

    let create = json!({ "project": "of-a", "width": 100.0, "height": 100.0 });
    let refused = relay.call("create_project", create.clone());
    assert!(
        !workspace_b.join("projects/of-a").exists(),
        "the agent for A made a project in B: {refused:?}"
    );
    let refused = refused.expect_err("the editor of B answered").to_string();
    assert!(refused.contains("Nothing was changed"), "{refused}");

    relay
        .call("create_project", create)
        .unwrap_or_else(|error| panic!("the relay did not come back to A: {error}"));
    assert!(workspace_a.join("projects/of-a").is_dir());
    assert!(!workspace_b.join("projects/of-a").exists());
    relay.finish();
    drop(editor_b);
}

/// As before, but the client starts again with its own `initialize`. It must
/// get a session in its own workspace, and not one at the editor of B.
#[test]
fn a_client_that_starts_again_stays_in_its_workspace() {
    let scratch = tempfile::tempdir().unwrap();
    let workspace_a = workspace(&scratch.path().join("a"));
    let workspace_b = workspace(&scratch.path().join("b"));
    // At once, and after the relay looked for its editor again.
    for (round, wait) in [0, 2500].into_iter().enumerate() {
        let editor_a = Editor::start(&workspace_a, false);
        let port = editor_a.base.rsplit(':').next().unwrap().to_owned();
        let mut relay = Relay::start(&workspace_a);
        relay.call("list_projects", json!({})).unwrap();
        drop(editor_a);
        let editor_b = Editor::start_on(&port, &workspace_b, false, &[], None);
        std::thread::sleep(Duration::from_millis(wait));

        relay.initialize();
        for number in 0..2 {
            let name = format!("of-a-{round}-{number}");
            let made = relay.call(
                "create_project",
                json!({ "project": name, "width": 100.0, "height": 100.0 }),
            );
            assert!(
                !workspace_b.join("projects").join(&name).exists(),
                "the agent for A made a project in B: {made:?}"
            );
            made.unwrap_or_else(|error| panic!("the relay did not come back to A: {error}"));
            assert!(workspace_a.join("projects").join(&name).is_dir());
        }
        assert_eq!(
            editor_b.api("GET", "/api/activity", None).1["agents"],
            json!([]),
            "the editor of B has the agent of A"
        );
        relay.finish();
        drop(editor_b);
        let _ = std::fs::remove_file(workspace_a.join("running.json"));
        let _ = std::fs::remove_file(workspace_b.join("running.json"));
    }
}

/// Two workspaces have the same name in different folders, and each editor
/// starts with that name only. The relay must not take one for the other,
/// however its own workspace is written.
#[test]
fn a_relative_workspace_of_another_folder_is_not_used() {
    let scratch = tempfile::tempdir().unwrap();
    let workspace_a = workspace(&scratch.path().join("one"));
    let workspace_b = workspace(&scratch.path().join("two"));
    let create = |name: &str| json!({ "project": name, "width": 100.0, "height": 100.0 });
    for (round, relative) in [true, false].into_iter().enumerate() {
        let editor_a = Editor::start_relative("0", &workspace_a);
        let (_, access) = editor_a.api("GET", "/api/agent-access", None);
        let port = editor_a.base.rsplit(':').next().unwrap().to_owned();
        let mut command = Command::new(binary());
        command.current_dir(workspace_a.parent().unwrap());
        let given = if relative {
            Path::new("workspace")
        } else {
            &workspace_a
        };
        let mut relay = Relay::spawn(command, given, &[], Stdio::null());
        relay.initialize();
        // The own editor is used: it holds the project after this.
        let first = format!("first-{round}");
        relay.call("create_project", create(&first)).unwrap();
        relay
            .call("get_document_state", json!({ "project": first }))
            .unwrap();
        assert_eq!(
            lock_pid(&workspace_a, &first),
            Some(u64::from(editor_a.child.id()))
        );
        drop(editor_a);
        let editor_b = Editor::start_relative(&port, &workspace_b);

        let second = format!("second-{round}");
        let refused = relay.call("create_project", create(&second));
        assert!(
            !workspace_b.join("projects").join(&second).exists(),
            "the agent for A made a project in B: {refused:?}"
        );
        refused.expect_err("the editor of B answered");
        relay
            .call("create_project", create(&second))
            .unwrap_or_else(|error| panic!("the relay did not come back to A: {error}"));
        assert!(workspace_a.join("projects").join(&second).is_dir());
        relay.finish();
        drop(editor_b);
        let named = PathBuf::from(access["workspace"].as_str().unwrap());
        assert!(named.is_absolute(), "{access}");
        assert_eq!(
            named.canonicalize().unwrap(),
            workspace_a.canonicalize().unwrap()
        );
        let _ = std::fs::remove_file(workspace_a.join("running.json"));
        let _ = std::fs::remove_file(workspace_b.join("running.json"));
    }
}

/// Every file below a folder, with its content.
fn files(folder: &Path) -> Vec<(PathBuf, String)> {
    let mut found = Vec::new();
    for entry in std::fs::read_dir(folder).unwrap() {
        let path = entry.unwrap().path();
        if path.is_dir() {
            found.extend(files(&path));
        } else {
            let bytes = std::fs::read(&path).unwrap();
            found.push((path, String::from_utf8_lossy(&bytes).into_owned()));
        }
    }
    found.sort();
    found
}

#[cfg(unix)]
fn point(link: &Path, to: &Path) {
    let _ = std::fs::remove_file(link);
    std::os::unix::fs::symlink(to, link).unwrap();
}

/// A workspace with the project `deck`, as wide as `width`.
fn with_deck(folder: &Path, width: u32) -> PathBuf {
    let root = workspace(folder);
    let made = Command::new(binary())
        .arg("new")
        .arg(root.join("projects/deck"))
        .args(["--width", &width.to_string(), "--height", "100"])
        .output()
        .unwrap();
    assert!(made.status.success(), "{made:?}");
    root
}

/// A program that has a project open keeps the folder that it opened. When
/// its path leads to another folder, it writes nothing there, and it goes on
/// when the path leads to its folder again.
#[cfg(unix)]
#[test]
fn an_open_project_is_never_written_to_another_folder() {
    let scratch = tempfile::tempdir().unwrap();
    let first = with_deck(&scratch.path().join("one"), 100);
    let other = with_deck(&scratch.path().join("two"), 200);
    let link = scratch.path().join("link");
    point(&link, &first);
    let before = files(&other);
    let width = |root: &Path| {
        let text = std::fs::read_to_string(root.join("projects/deck/document.json")).unwrap();
        serde_json::from_str::<Value>(&text).unwrap()["canvas"]["width"].as_f64()
    };

    // The editor. A project that is not open, a new project, a list and the
    // settings use the path too.
    let editor = Editor::start(&link, true);
    let edit = |width: u32| {
        let body = json!({ "operation": { "op": "updateCanvas", "width": width } });
        editor.api("POST", "/api/projects/deck/operations", Some(body))
    };
    let new = |id: &str| Some(json!({ "id": id, "width": 10.0, "height": 10.0 }));
    assert_eq!(edit(101).0, 200);
    assert_eq!(editor.api("POST", "/api/projects", new("closed")).0, 201);
    assert_eq!(
        editor.api("POST", "/api/projects/closed/close", None).0,
        200
    );
    point(&link, &other);
    let upload = "/api/projects/deck/assets?filename=a.svg";
    let tabs = json!({ "projects": ["deck"], "active": "deck" });
    let answers = [
        edit(102),
        editor.api("POST", "/api/projects/deck/undo", Some(json!({}))),
        editor.api("GET", "/api/projects/deck/document", None),
        editor.api("GET", "/api/projects/closed/document", None),
        editor.api("POST", "/api/projects", new("made")),
        editor.api("POST", upload, Some(json!("<svg/>"))),
        editor.api(
            "POST",
            "/api/projects/deck/pages",
            Some(json!({ "action": "insert" })),
        ),
        editor.api("PUT", "/api/open-tabs", Some(tabs)),
        editor.api(
            "POST",
            "/api/update-consent",
            Some(json!({ "updateCheck": "off" })),
        ),
    ];
    assert_eq!(files(&other), before, "{answers:?}");
    for (number, (status, answer)) in answers.iter().enumerate() {
        assert_eq!(*status, 409, "{number}: {answer}");
        assert_eq!(answer["error"]["code"], "folderReplaced", "{number}");
    }
    point(&link, &first);
    assert_eq!(edit(103).0, 200);
    assert_eq!((width(&first), width(&other)), (Some(103.0), Some(200.0)));
    editor.stop();

    // `assemblash mcp` without an editor.
    let mut relay = Relay::start(&link);
    let update = |relay: &mut Relay, width: f64| {
        let arguments = json!({ "project": "deck", "width": width });
        let params = json!({ "name": "update_canvas", "arguments": arguments });
        relay.request("tools/call", params).to_string()
    };
    update(&mut relay, 104.0);
    assert_eq!(width(&first), Some(104.0));
    point(&link, &other);
    for round in 0..2 {
        let answer = update(&mut relay, 105.0);
        assert_eq!(files(&other), before, "{answer}");
        assert!(answer.contains("was replaced"), "{round}: {answer}");
        std::thread::sleep(Duration::from_millis(1200));
    }
    point(&link, &first);
    update(&mut relay, 106.0);
    assert_eq!((width(&first), width(&other)), (Some(106.0), Some(200.0)));
    relay.finish();

    // Another folder with the same path, and not only another path.
    let editor = Editor::start(&first, true);
    let away = scratch.path().join("away");
    let edit = |width: u32| {
        let body = json!({ "operation": { "op": "updateCanvas", "width": width } });
        editor.api("POST", "/api/projects/deck/operations", Some(body))
    };
    assert_eq!(edit(107).0, 200);
    std::fs::rename(&first, &away).unwrap();
    std::fs::rename(&other, &first).unwrap();
    let before = files(&first);
    assert_eq!(edit(108).0, 409);
    assert_eq!(files(&first), before);
    assert_eq!(width(&away), Some(107.0));
}

/// A person can put a backup in the place of an open project. No write goes
/// into it unseen, and the next read opens it: nobody starts anything again.
/// The commands that make, move and remove folders themselves are not refused.
#[test]
fn a_project_folder_that_a_person_replaces_opens_with_the_next_read() {
    fn copy(from: &Path, to: &Path) {
        std::fs::create_dir_all(to).unwrap();
        for entry in std::fs::read_dir(from).unwrap() {
            let entry = entry.unwrap();
            let target = to.join(entry.file_name());
            if entry.path().is_dir() {
                copy(&entry.path(), &target);
            } else {
                std::fs::copy(entry.path(), target).unwrap();
            }
        }
    }
    let scratch = tempfile::tempdir().unwrap();
    let root = with_deck(scratch.path(), 100);
    if assemblash_core::folder::Folder::open(&root).id().is_none() {
        // A container on Linux can have an overlay. Each other system must
        // give the number.
        if cfg!(target_os = "linux") {
            return;
        }
        panic!("this folder has no number");
    }
    let deck = root.join("projects/deck");
    let backup = scratch.path().join("backup");
    copy(&deck, &backup);
    let width = |folder: &Path| {
        let text = std::fs::read_to_string(folder.join("document.json")).unwrap();
        serde_json::from_str::<Value>(&text).unwrap()["canvas"]["width"].as_f64()
    };

    let editor = Editor::start(&root, true);
    let edit = |id: &str, width: u32| {
        let body = json!({ "operation": { "op": "updateCanvas", "width": width } });
        editor.api(
            "POST",
            &format!("/api/projects/{id}/operations"),
            Some(body),
        )
    };
    assert_eq!(edit("deck", 101).0, 200);
    for (round, read) in ["document", "pages"].into_iter().enumerate() {
        let away = scratch.path().join(format!("away-{round}"));
        std::fs::rename(&deck, &away).unwrap();
        copy(&backup, &deck);
        let before = files(&deck);
        let (status, answer) = edit("deck", 102);
        assert_eq!((status, files(&deck)), (409, before), "{answer}");
        assert_eq!(answer["error"]["code"], "projectReplaced");
        let read = format!("/api/projects/deck/{read}");
        let (status, answer) = editor.api("GET", &read, None);
        assert_eq!(status, 200, "{answer}");
        assert_eq!(width(&deck), Some(100.0));
        let (status, answer) = edit("deck", 103);
        assert_eq!(status, 200, "{answer}");
        assert_eq!(width(&deck), Some(103.0));
        assert_eq!(width(&away), Some([101.0, 103.0][round]));
    }

    // The commands of the editor, on an open project.
    let ask = |method: &str, path: &str, body: Value| {
        let (status, answer) = editor.api(method, path, Some(body));
        assert!((200..300).contains(&status), "{method} {path}: {answer}");
    };
    let new = json!({ "id": "deck", "width": 10.0, "height": 10.0 });
    for round in 0..3 {
        ask(
            "POST",
            "/api/projects/deck/duplicate",
            json!({ "id": "copy" }),
        );
        ask(
            "POST",
            "/api/projects/deck/rename",
            json!({ "name": "other" }),
        );
        for id in ["copy", "other"] {
            let (status, answer) = edit(id, 200 + round);
            assert_eq!(status, 200, "{id}: {answer}");
        }
        ask("POST", "/api/projects", new.clone());
        assert_eq!(edit("deck", 300).0, 200);
        for id in ["copy", "other", "deck"] {
            ask("DELETE", &format!("/api/projects/{id}"), json!({}));
        }
        ask("POST", "/api/projects", new.clone());
        assert_eq!(edit("deck", 301).0, 200);
    }
    editor.stop();

    // `assemblash mcp` without an editor.
    let mut relay = Relay::start(&root);
    let update = |relay: &mut Relay, width: f64| {
        let arguments = json!({ "project": "deck", "width": width });
        relay
            .request(
                "tools/call",
                json!({ "name": "update_canvas", "arguments": arguments }),
            )
            .to_string()
    };
    update(&mut relay, 401.0);
    assert_eq!(width(&deck), Some(401.0));
    std::fs::rename(&deck, scratch.path().join("away-mcp")).unwrap();
    copy(&backup, &deck);
    let before = files(&deck);
    let answer = update(&mut relay, 402.0);
    assert_eq!(files(&deck), before);
    assert!(answer.contains("Read the document again"), "{answer}");
    relay
        .call("get_document_state", json!({ "project": "deck" }))
        .unwrap();
    update(&mut relay, 403.0);
    assert_eq!(width(&deck), Some(403.0));
    relay.finish();
}

/// A render takes time, and the link changes in this time. The file that is
/// ready then does not go into the other folder.
#[cfg(unix)]
#[test]
fn an_export_that_ends_after_the_link_changed_writes_nothing() {
    let scratch = tempfile::tempdir().unwrap();
    let first = with_deck(&scratch.path().join("one"), 100);
    let other = with_deck(&scratch.path().join("two"), 100);
    let link = scratch.path().join("link");
    point(&link, &first);
    if assemblash_core::folder::Folder::open(&first).id().is_none() {
        return;
    }
    std::fs::create_dir(other.join("projects/deck/exports")).unwrap();
    for name in ["export.png", "export.pdf", "v.png", "variants.pdf"] {
        std::fs::write(other.join("projects/deck/exports").join(name), "theirs").unwrap();
    }
    let before = files(&other);
    let editor = Editor::start(&link, false);
    let insert = json!({ "action": "insert" });
    let (status, answer) = editor.api("POST", "/api/projects/deck/pages", Some(insert));
    assert_eq!(status, 200, "{answer}");
    let shape = json!({ "operation": { "op": "create", "type": "shape", "name": "s",
        "position": { "at": "root" }, "shape": { "kind": "ellipse" }, "fill": "#336699",
        "transform": { "x": 5, "y": 5, "width": 90, "height": 90 } } });
    let (status, answer) = editor.api("POST", "/api/projects/deck/operations", Some(shape));
    assert_eq!(status, 200, "{answer}");
    let slot = json!({ "operation": { "op": "defineSlot", "slot": { "name": "mark",
        "kind": "color", "layer": answer["created"][0] } } });
    let (status, answer) = editor.api("POST", "/api/projects/deck/operations", Some(slot));
    assert_eq!(status, 200, "{answer}");
    std::fs::create_dir_all(first.join("page-sets")).unwrap();
    let set = r#"{"pages":[{"project":"deck"}]}"#;
    std::fs::write(first.join("page-sets/all.json"), set).unwrap();
    let variants = json!([{ "name": "v", "values": { "mark": "#993366" } }]);
    let send = |route: &str, body: &Value, swap: &dyn Fn()| {
        let path = format!("/api/projects/deck/{route}");
        let (time, answer) = std::thread::scope(|scope| {
            let sent = scope.spawn(|| {
                let start = Instant::now();
                let answer = editor.api("POST", &path, Some(body.clone()));
                (start.elapsed(), answer)
            });
            std::thread::sleep(Duration::from_millis(60));
            swap();
            sent.join().unwrap()
        });
        assert!(
            time > Duration::from_millis(70),
            "too quick: {body} {time:?} {answer:?}"
        );
        assert_eq!(answer.0, 409, "{route} {body}: {answer:?}");
        answer.1["error"]["code"].as_str().unwrap().to_owned()
    };
    let away = scratch.path().join("away");
    let own = files(&first.join("projects"));
    for (route, body) in [
        ("export", json!({ "scale": 40.0 })),
        ("export", json!({ "scale": 40.0, "pageNumbers": "1" })),
        (
            "export",
            json!({ "scale": 40.0, "format": "pdf", "pdfMode": "raster" }),
        ),
        ("export", json!({ "scale": 40.0, "pages": "all" })),
        ("variants", json!({ "scale": 40.0, "variants": variants })),
    ] {
        send(route, &body, &|| point(&link, &other));
        assert_eq!(files(&other), before, "{route} {body}");
        point(&link, &first);

        // Another folder with the name of the workspace gets its projects.
        let code = send(route, &body, &|| {
            std::fs::rename(&first, &away).unwrap();
            std::fs::create_dir(&first).unwrap();
            std::fs::rename(away.join("projects"), first.join("projects")).unwrap();
        });
        assert_eq!(code, "folderReplaced", "{route} {body}");
        assert_eq!(files(&first.join("projects")), own, "{route} {body}");
        std::fs::rename(first.join("projects"), away.join("projects")).unwrap();
        std::fs::remove_dir(&first).unwrap();
        std::fs::rename(&away, &first).unwrap();
    }

    // The project is removed and another one gets its name. The system can
    // give it the same number.
    let deck = first.join("projects/deck");
    let code = send("export", &json!({ "scale": 40.0 }), &|| {
        std::fs::remove_dir_all(&deck).unwrap();
        std::fs::create_dir(&deck).unwrap();
        std::fs::create_dir(deck.join("exports")).unwrap();
        std::fs::write(deck.join("exports/export.png"), "theirs").unwrap();
    });
    assert_eq!(code, "projectReplaced");
    let left = std::fs::read(deck.join("exports/export.png")).unwrap();
    assert_eq!(left, b"theirs");
}

/// An editor before 1.17.7 follows its link. The relay asks it again before
/// each request, so a link that changed sends nothing to the other folder.
#[test]
fn an_older_editor_is_asked_again_before_each_request() {
    use std::io::Read as _;
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(&scratch.path().join("one"));
    let other = workspace(&scratch.path().join("two"));
    let served = std::sync::Arc::new(std::sync::Mutex::new(root.clone()));
    let calls = std::sync::Arc::new(std::sync::atomic::AtomicU32::new(0));
    let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
    let base = format!("http://{}", listener.local_addr().unwrap());
    let (named, called) = (served.clone(), calls.clone());
    std::thread::spawn(move || {
        for stream in listener.incoming() {
            let mut stream = stream.unwrap();
            let mut text = String::new();
            let mut part = [0; 4096];
            // The head, and the body when the head gives its length.
            loop {
                let read = stream.read(&mut part).unwrap_or(0);
                text.push_str(&String::from_utf8_lossy(&part[..read]));
                let length =
                    text.to_lowercase()
                        .split_once("content-length: ")
                        .map_or(0, |found| {
                            let digits = found.1.split("\r\n").next().unwrap();
                            digits.parse::<usize>().unwrap()
                        });
                let body = text.split_once("\r\n\r\n").map(|found| found.1.len());
                if read == 0 || body.is_some_and(|body| body >= length) {
                    break;
                }
            }
            let answer = if text.starts_with("GET /api/version") {
                json!({ "name": "assemblash", "version": "1.17.6" })
            } else if text.starts_with("GET /api/agent-access") {
                json!({ "workspace": *named.lock().unwrap() })
            } else {
                let body = text.split_once("\r\n\r\n").unwrap().1;
                let message: Value = serde_json::from_str(body).unwrap_or(Value::Null);
                if message["method"] == "tools/call" {
                    called.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
                }
                json!({ "jsonrpc": "2.0", "id": message["id"], "result": {
                    "protocolVersion": "2025-06-18", "capabilities": {},
                    "serverInfo": { "name": "assemblash", "version": "1.17.6" } } })
            }
            .to_string();
            let _ = write!(
                stream,
                "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nMcp-Session-Id: one\r\n\
                 Content-Length: {}\r\nConnection: close\r\n\r\n{answer}",
                answer.len()
            );
        }
    });
    let record = json!({ "pid": 1, "url": base, "version": "1.17.6" });
    std::fs::write(root.join("running.json"), record.to_string()).unwrap();
    let mut relay = Relay::start(&root);
    let create = |relay: &mut Relay| {
        let arguments = json!({ "project": "new", "width": 10.0, "height": 10.0 });
        let params = json!({ "name": "create_project", "arguments": arguments });
        relay.request("tools/call", params).to_string()
    };
    let count = || calls.load(std::sync::atomic::Ordering::Relaxed);
    create(&mut relay);
    assert_eq!(count(), 1);
    *served.lock().unwrap() = other;
    let answer = create(&mut relay);
    assert_eq!(count(), 1, "{answer}");
    assert!(answer.contains("Nothing was changed"), "{answer}");
    relay.finish();
}

/// The link changes after the head of a request and before its last byte.
#[cfg(unix)]
#[test]
fn a_request_that_arrives_slowly_makes_nothing_in_another_folder() {
    use std::io::Read as _;
    let scratch = tempfile::tempdir().unwrap();
    let first = workspace(&scratch.path().join("one"));
    let other = workspace(&scratch.path().join("two"));
    std::fs::create_dir(other.join("projects")).unwrap();
    let link = scratch.path().join("link");
    point(&link, &first);
    let editor = Editor::start(&link, false);
    let before = files(&other);
    let address = editor.base.strip_prefix("http://").unwrap();
    let body = json!({ "id": "slow", "width": 10.0, "height": 10.0 }).to_string();
    let (start, last) = body.split_at(body.len() - 1);
    let mut stream = std::net::TcpStream::connect(address).unwrap();
    write!(
        stream,
        "POST /api/projects HTTP/1.1\r\nHost: {address}\r\nContent-Type: application/json\r\n\
         Connection: close\r\nContent-Length: {}\r\n\r\n{start}",
        body.len()
    )
    .unwrap();
    std::thread::sleep(Duration::from_millis(300));
    point(&link, &other);
    stream.write_all(last.as_bytes()).unwrap();
    let mut answer = String::new();
    stream.read_to_string(&mut answer).unwrap();
    assert!(!other.join("projects/slow").exists(), "{answer}");
    assert_eq!(files(&other), before);
    assert!(answer.contains("folderReplaced"), "{answer}");
}

/// An editor and a relay stay with the folder that they started in, however
/// each one names it. Both go on when their folder only gets a new name.
#[cfg(unix)]
#[test]
fn a_moved_folder_or_link_never_sends_work_to_another_workspace() {
    let create = |name: &str| json!({ "project": name, "width": 100.0, "height": 100.0 });
    for (editor_given, relay_given, rename) in [
        (".", ".", true),
        (".", "path", true),
        ("path", ".", true),
        ("link", "path", false),
        ("path", "link", false),
        ("link", "link", false),
    ] {
        let case = format!("editor {editor_given}, relay {relay_given}");
        let scratch = tempfile::tempdir().unwrap();
        let first = workspace(&scratch.path().join("one"));
        let away = scratch.path().join("away");
        let link = scratch.path().join("link");
        point(&link, &first);
        let given = |how: &str| match how {
            "." => PathBuf::from("."),
            "link" => link.clone(),
            _ => first.clone(),
        };
        let mut command = Command::new(binary());
        command.args(["serve", "--port", "0"]).current_dir(&first);
        let editor = Editor::start_command(command, &given(editor_given), &first, false, &[], None);
        let mut command = Command::new(binary());
        command.current_dir(&first);
        let mut relay = Relay::spawn(command, &given(relay_given), &[], Stdio::null());
        relay.initialize();
        relay.call("create_project", create("before")).unwrap();
        relay
            .call("get_document_state", json!({ "project": "before" }))
            .unwrap();
        let pid = Some(u64::from(editor.child.id()));
        assert_eq!(lock_pid(&first, "before"), pid, "{case}: not the editor");

        // `own`: the folder of both. `strange`: what the path leads to now.
        let (own, strange) = if rename {
            std::fs::rename(&first, &away).unwrap();
            (away, workspace(&scratch.path().join("one")))
        } else {
            let strange = workspace(&away);
            point(&link, &strange);
            (first.clone(), strange)
        };
        let has = |root: &Path, name: &str| root.join("projects").join(name).is_dir();
        // At once, and after the relay looked for its editor again.
        for name in ["now", "again", "later"] {
            if name == "later" {
                std::thread::sleep(Duration::from_millis(1500));
            }
            let answer = relay.call("create_project", create(name));
            assert!(
                !has(&strange, name),
                "{case}: {name} is in the other folder: {answer:?}"
            );
            assert_eq!(answer.is_ok(), has(&own, name), "{case}: {answer:?}");
            if (editor_given, relay_given) == (".", ".") {
                assert!(answer.is_ok(), "{case}: {answer:?}");
            } else if let Err(error) = answer {
                assert!(error.to_string().contains("replaced"), "{case}: {error}");
            }
        }
        if !rename {
            // The link is right again, and nobody starts anything again.
            point(&link, &first);
            wait_until("the relay to work again", || {
                relay.call("create_project", create("after")).is_ok()
            });
            assert!(has(&own, "after"), "{case}");
            assert_eq!(lock_pid(&first, "before"), pid, "{case}: not the editor");
        }
        relay.finish();
        drop(editor);
    }
}

/// A folder name that is no text, with `.` for both.
#[cfg(target_os = "linux")]
#[test]
fn a_workspace_name_that_is_no_text_is_found() {
    use std::os::unix::ffi::OsStrExt as _;
    let scratch = tempfile::tempdir().unwrap();
    let name = std::ffi::OsStr::from_bytes(b"deck-\xff");
    let root = workspace(&scratch.path().join(name));
    for given in [Path::new("."), &root] {
        let mut command = Command::new(binary());
        command.args(["serve", "--port", "0"]).current_dir(&root);
        let editor = Editor::start_command(command, given, &root, true, &[], None);
        let id = format!("p-{}", given.is_absolute());
        let new = json!({ "id": id, "width": 10.0, "height": 10.0 });
        assert_eq!(editor.api("POST", "/api/projects", Some(new)).0, 201);
        let mut command = Command::new(binary());
        command.current_dir(&root);
        let mut relay = Relay::spawn(command, given, &[], Stdio::null());
        relay.initialize();
        relay
            .call("get_document_state", json!({ "project": id }))
            .unwrap();
        relay.finish();
        editor.stop();
    }
}

/// Answers as an editor before 1.17.7 that started with a relative path.
fn older_editor(
    workspace: &'static str,
) -> (String, std::sync::Arc<std::sync::atomic::AtomicBool>) {
    use std::io::Read as _;
    let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
    let base = format!("http://{}", listener.local_addr().unwrap());
    let stop = std::sync::Arc::new(std::sync::atomic::AtomicBool::new(false));
    let stopped = stop.clone();
    std::thread::spawn(move || {
        for stream in listener.incoming() {
            if stopped.load(std::sync::atomic::Ordering::Acquire) {
                break;
            }
            let mut stream = stream.unwrap();
            let mut head = [0; 4096];
            let read = stream.read(&mut head).unwrap_or(0);
            let head = String::from_utf8_lossy(&head[..read]).into_owned();
            let answer = if head.starts_with("GET /api/version") {
                json!({ "name": "assemblash", "version": "1.17.6" })
            } else {
                assert!(head.starts_with("GET /api/agent-access"), "{head}");
                json!({ "workspace": workspace })
            }
            .to_string();
            let _ = write!(
                stream,
                "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: {}\r\n\
                 Connection: close\r\n\r\n{answer}",
                answer.len()
            );
        }
    });
    (base, stop)
}

/// An older editor with a relative path can be the editor of this workspace.
/// The relay sends it nothing and does not work beside it. A second editor
/// does not start. When the older one is gone, the relay works.
#[test]
fn an_older_editor_with_a_relative_workspace_stops_the_relay() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (base, stop) = older_editor("workspace");
    let record = json!({ "pid": 1, "url": base, "version": "1.17.6" });
    std::fs::write(root.join("running.json"), record.to_string()).unwrap();

    // The folder of the relay makes the relative path right by accident.
    let mut command = Command::new(binary());
    command.current_dir(scratch.path());
    let mut relay = Relay::spawn(command, &root, &[], Stdio::null());
    let create = json!({ "name": "create_project", "arguments":
        { "project": "beside", "width": 100.0, "height": 100.0 } });
    let start = json!({ "protocolVersion": "2025-06-18", "capabilities": {},
        "clientInfo": { "name": "relay-test", "version": "0" } });
    for (method, params) in [("initialize", start), ("tools/call", create)] {
        let answer = relay.request(method, params).to_string();
        assert!(answer.contains("older editor"), "{answer}");
        assert!(answer.contains("Nothing was changed"), "{answer}");
    }
    let second = Command::new(binary())
        .args(["serve", "--friendly", "--port", "0", "--workspace"])
        .arg(&root)
        .current_dir(scratch.path())
        .stdin(Stdio::null())
        .output()
        .unwrap();
    let error = String::from_utf8_lossy(&second.stderr).into_owned();
    assert!(!second.status.success(), "{error}");
    assert!(error.contains("Nothing was started"), "{error}");
    assert!(!root.join("projects/beside").exists());

    stop.store(true, std::sync::atomic::Ordering::Release);
    wait_until("the relay to work again", || {
        relay
            .call(
                "create_project",
                json!({ "project": "later", "width": 100.0, "height": 100.0 }),
            )
            .is_ok()
    });
    assert!(root.join("projects/later").is_dir());
    relay.finish();
}

/// The own editor can be too busy for one check. The relay asks it again and
/// moves to it, and the client starts nothing again.
#[test]
fn an_editor_that_was_refused_one_time_is_asked_again() {
    use std::io::Read as _;
    use std::sync::atomic::{AtomicU32, Ordering};
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let id = assemblash_core::folder::Folder::open(&root).id();
    let named = json!({ "workspace": root, "workspaceId": id }).to_string();
    let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
    let base = format!("http://{}", listener.local_addr().unwrap());
    let (checks, used) = (
        std::sync::Arc::new(AtomicU32::new(0)),
        std::sync::Arc::new(AtomicU32::new(0)),
    );
    let (checked, uses) = (checks.clone(), used.clone());
    std::thread::spawn(move || {
        for stream in listener.incoming() {
            let mut stream = stream.unwrap();
            let mut head = [0; 4096];
            let read = stream.read(&mut head).unwrap_or(0);
            let head = String::from_utf8_lossy(&head[..read]).into_owned();
            let (status, answer) = if head.starts_with("GET /api/version") {
                let version = env!("CARGO_PKG_VERSION");
                let answer = json!({ "name": "assemblash", "version": version });
                ("200 OK", answer.to_string())
            } else if head.starts_with("GET /api/agent-access") {
                match checked.fetch_add(1, Ordering::Relaxed) {
                    0 => ("503 Busy", "{}".to_owned()),
                    _ => ("200 OK", named.clone()),
                }
            } else {
                uses.fetch_add(1, Ordering::Relaxed);
                ("404 Not Found", "{}".to_owned())
            };
            let _ = write!(
                stream,
                "HTTP/1.1 {status}\r\nContent-Type: application/json\r\nContent-Length: {}\r\n\
                 Connection: close\r\n\r\n{answer}",
                answer.len()
            );
        }
    });
    let version = env!("CARGO_PKG_VERSION");
    let record = json!({ "pid": 1, "url": base, "version": version });
    std::fs::write(root.join("running.json"), record.to_string()).unwrap();
    let relay = Relay::start(&root);
    assert_eq!(checks.load(Ordering::Relaxed), 1);
    assert_eq!(used.load(Ordering::Relaxed), 0);
    wait_until("the relay to ask its editor again", || {
        used.load(Ordering::Relaxed) > 0
    });
    drop(relay);
}

/// The editor ends an idle session (five minutes by default; two seconds
/// here). The relay starts a new one and the call succeeds.
#[test]
fn a_session_the_editor_ended_for_idleness_is_renewed() {
    a_session_the_editor_ended_for_idleness_is_renewed_for(Relay::start);
}

/// The same for a client that sends no `initialize`.
#[test]
fn a_session_the_editor_ended_for_idleness_is_renewed_without_initialize() {
    a_session_the_editor_ended_for_idleness_is_renewed_for(Relay::start_stateless);
}

fn a_session_the_editor_ended_for_idleness_is_renewed_for(start: fn(&Path) -> Relay) {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let editor = Editor::start_with(
        &root,
        false,
        &[("ASSEMBLASH_MCP_SESSION_IDLE_SECS", "2")],
        None,
    );
    let (status, _) = editor.api(
        "POST",
        "/api/projects",
        Some(json!({ "id": "idle", "width": 100.0, "height": 100.0 })),
    );
    assert_eq!(status, 201);

    let mut relay = start(&root);
    relay.call("list_projects", json!({})).unwrap();
    let agents = || editor.api("GET", "/api/activity", None).1["agents"].clone();
    assert_eq!(agents(), json!([{ "name": "relay-test" }]));
    std::thread::sleep(Duration::from_secs(5));
    for round in 0..2 {
        assert_eq!(agents(), json!([]), "idle sessions must leave the feed");
        let state = relay
            .call("get_document_state", json!({ "project": "idle" }))
            .unwrap_or_else(|error| panic!("round {round} after idling: {error}"));
        assert_eq!(state["version"], 0);
        assert_eq!(agents(), json!([{ "name": "relay-test" }]));
        std::thread::sleep(Duration::from_secs(3));
    }
    assert_eq!(
        lock_pid(&root, "idle"),
        Some(u64::from(editor.child.id())),
        "the relay stayed on the editor"
    );
    relay.finish();
    drop(editor);
}

/// A workspace with an access token: the relay finds the editor (the check
/// sends the token) and uses it, so the agent does not lock the person out.
#[test]
fn an_editor_that_requires_the_token_is_found() {
    an_editor_that_requires_the_token_is_found_for(Relay::start);
}

/// The same for a client that sends no `initialize`.
#[test]
fn an_editor_that_requires_the_token_is_found_without_initialize() {
    an_editor_that_requires_the_token_is_found_for(Relay::start_stateless);
}

fn an_editor_that_requires_the_token_is_found_for(start: fn(&Path) -> Relay) {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let token = "relay-test-token-with-enough-length";
    std::fs::write(
        root.join(assemblash_core::workspace::CONFIG_FILE),
        format!("open-browser = false\ntoken = \"{token}\"\n"),
    )
    .unwrap();

    let editor = Editor::start_with(&root, false, &[], Some(token));
    let (status, _) = editor.api(
        "POST",
        "/api/projects",
        Some(json!({ "id": "guarded", "width": 100.0, "height": 100.0 })),
    );
    assert_eq!(status, 201);
    let (status, _) = editor.api("GET", "/api/projects/guarded/document", None);
    assert_eq!(status, 200);

    let mut relay = start(&root);
    let added = relay
        .call(
            "add_shape_layer",
            json!({
                "project": "guarded", "expectedVersion": 0, "shape": "rect",
                "x": 0.0, "y": 0.0, "width": 10.0, "height": 10.0
            }),
        )
        .unwrap_or_else(|error| panic!("the relay did not use the protected editor: {error}"));
    assert_eq!(added["version"], 1);
    assert_eq!(
        lock_pid(&root, "guarded"),
        Some(u64::from(editor.child.id()))
    );
    let (status, snapshot) = editor.api("GET", "/api/activity", None);
    assert_eq!(status, 200);
    assert_eq!(snapshot["agents"], json!([{ "name": "relay-test" }]));
    assert_eq!(snapshot["activity"][0]["actor"]["detail"], "relay-test");
    assert!(!snapshot.to_string().contains(token));
    relay.finish();
    wait_until("the relay to disconnect", || {
        editor.api("GET", "/api/activity", None).1["agents"] == json!([])
    });
    drop(editor);
}

/// A message with two equal names, as text: `json!` cannot write it.
fn double_delete(id: u64) -> String {
    format!(
        r#"{{"jsonrpc":"2.0","id":{id},"method":"tools/call","params":{{"name":"delete_project","arguments":{{"project":"kept","dryRun":true,"dryRun":false}}}}}}"#
    )
}

/// The refusal is the same before the editor starts, while it runs and after
/// it stops. The project stays in each case.
#[test]
fn equal_names_are_refused_while_editors_come_and_go() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let mut relay = Relay::start(&root);
    relay
        .call(
            "create_project",
            json!({ "project": "kept", "width": 10.0, "height": 10.0 }),
        )
        .unwrap();
    let refused = |relay: &mut Relay, when: &str| {
        let id = relay.next_id;
        let answer = relay.request_text(&double_delete(id));
        assert_eq!(answer["error"]["code"], json!(-32600), "{when}: {answer}");
        let text = answer["error"]["message"].as_str().unwrap();
        assert!(text.contains("othing was changed"), "{when}: {text}");
        assert!(root.join("projects/kept/document.json").is_file(), "{when}");
    };
    refused(&mut relay, "no editor");
    let editor = Editor::start(&root, true);
    wait_until("the relay to give the project to the editor", || {
        let (status, _) = editor.api("GET", "/api/projects/kept/document", None);
        status == 200
    });
    relay
        .call("get_document_state", json!({ "project": "kept" }))
        .unwrap();
    assert_eq!(lock_pid(&root, "kept"), Some(u64::from(editor.child.id())));
    refused(&mut relay, "the editor runs");
    editor.stop();
    refused(&mut relay, "the editor stopped");
    relay
        .call("get_document_state", json!({ "project": "kept" }))
        .unwrap();
    relay.finish();
}

/// What a [`LossyWay`] does with the answer to the next tool call.
const PASS: u8 = 0;
const CUT: u8 = 1;
const LOST: u8 = 2;

/// Stands between the relay and its editor. The editor gets each request and
/// does it. The answer to one tool call does not arrive.
struct LossyWay {
    next: std::sync::Arc<std::sync::atomic::AtomicU8>,
    /// Keeps the lost answer back until the client cancelled its request.
    waits: std::sync::Arc<std::sync::atomic::AtomicBool>,
}

impl LossyWay {
    /// Puts itself in the record of the editor.
    fn before(editor: &Editor, root: &Path) -> Self {
        let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
        let base = format!("http://{}", listener.local_addr().unwrap());
        let to = editor.base.trim_start_matches("http://").to_owned();
        let next = std::sync::Arc::new(std::sync::atomic::AtomicU8::new(PASS));
        let waits = std::sync::Arc::new(std::sync::atomic::AtomicBool::new(false));
        let (mode, wait) = (next.clone(), waits.clone());
        std::thread::spawn(move || {
            for stream in listener.incoming() {
                let (to, mode, wait) = (to.clone(), mode.clone(), wait.clone());
                std::thread::spawn(move || Self::carry(stream.unwrap(), &to, &mode, &wait));
            }
        });
        let path = root.join("running.json");
        let mut record: Value =
            serde_json::from_str(&std::fs::read_to_string(&path).unwrap()).unwrap();
        record["url"] = json!(base);
        std::fs::write(&path, record.to_string()).unwrap();
        Self { next, waits }
    }

    /// One request and one answer for each connection.
    fn carry(
        mut client: std::net::TcpStream,
        to: &str,
        mode: &std::sync::atomic::AtomicU8,
        waits: &std::sync::atomic::AtomicBool,
    ) {
        use std::io::Read as _;
        let mut reader = BufReader::new(client.try_clone().unwrap());
        let (mut head, mut length) = (String::new(), 0);
        loop {
            let mut line = String::new();
            if reader.read_line(&mut line).unwrap_or(0) == 0 || line.trim().is_empty() {
                break;
            }
            let lower = line.to_lowercase();
            if let Some(value) = lower.strip_prefix("content-length:") {
                length = value.trim().parse().unwrap();
            }
            if lower.starts_with("host:") {
                // The editor answers only to its own address.
                line = format!("Host: {to}\r\n");
            }
            if !lower.starts_with("connection:") {
                head.push_str(&line);
            }
        }
        let mut body = vec![0; length];
        if head.is_empty() || reader.read_exact(&mut body).is_err() {
            return;
        }
        let mut editor = std::net::TcpStream::connect(to).unwrap();
        write!(editor, "{head}Connection: close\r\n\r\n").unwrap();
        editor.write_all(&body).unwrap();
        let mut answer = Vec::new();
        let _ = editor.read_to_end(&mut answer);
        let has = |text: &str| String::from_utf8_lossy(&body).contains(text);
        if has("\"notifications/cancelled\"") {
            waits.store(false, std::sync::atomic::Ordering::Release);
        }
        let call = has("\"tools/call\"");
        let now = if call {
            mode.swap(PASS, std::sync::atomic::Ordering::AcqRel)
        } else {
            PASS
        };
        while now != PASS && waits.load(std::sync::atomic::Ordering::Acquire) {
            std::thread::sleep(Duration::from_millis(5));
        }
        let answer: &[u8] = match now {
            CUT => {
                b"HTTP/1.1 200 OK\r\nContent-Type: text/event-stream\r\nConnection: close\r\n\r\n"
            }
            LOST => b"",
            _ => &answer,
        };
        let _ = client.write_all(answer);
    }

    fn lose_the_next_answer(&self, how: u8) {
        self.next.store(how, std::sync::atomic::Ordering::Release);
    }

    fn was_used(&self) -> bool {
        self.next.load(std::sync::atomic::Ordering::Acquire) == PASS
    }
}

/// The editor did the work, and its answer did not arrive. "Send the request
/// again" would do the work two times. Before 1.17.11, the relay said that.
#[test]
fn a_lost_answer_to_a_change_does_not_tell_the_agent_to_do_it_again() {
    a_lost_answer_to_a_change_does_not_tell_the_agent_to_do_it_again_for(Relay::start);
}

/// The same for a client that sends no `initialize`.
#[test]
fn a_lost_answer_to_a_change_does_not_tell_the_agent_to_do_it_again_without_initialize() {
    a_lost_answer_to_a_change_does_not_tell_the_agent_to_do_it_again_for(Relay::start_stateless);
}

fn a_lost_answer_to_a_change_does_not_tell_the_agent_to_do_it_again_for(start: fn(&Path) -> Relay) {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let editor = Editor::start(&root, false);
    let way = LossyWay::before(&editor, &root);
    let mut relay = start(&root);
    relay
        .call(
            "create_project",
            json!({ "project": "p", "width": 40.0, "height": 30.0 }),
        )
        .unwrap();
    let layer = relay
        .call(
            "add_shape_layer",
            json!({ "project": "p", "shape": "rect", "x": 0.0, "y": 0.0,
                    "width": 9.0, "height": 9.0 }),
        )
        .unwrap()["created"][0]
        .clone();
    let place = || {
        let (status, state) = editor.api("GET", "/api/projects/p/document", None);
        assert_eq!(status, 200);
        let found = state.pointer("/document/layers/0/transform/x");
        let found = found.or_else(|| state.pointer("/layers/0/transform/x"));
        found.and_then(Value::as_f64).unwrap()
    };
    let mut expected = 0.0;
    for (name, how) in [("cut", CUT), ("lost", LOST)] {
        way.lose_the_next_answer(how);
        let error = relay
            .call(
                "move_layer",
                json!({ "project": "p", "layerId": layer, "dx": 10.0, "dy": 0.0 }),
            )
            .unwrap_err();
        assert!(way.was_used(), "{name}: the way lost no answer");
        expected += 10.0;
        assert!((place() - expected).abs() < 1e-9, "{name}: {}", place());
        let text = error["message"].as_str().unwrap();
        assert!(
            text.contains("It is not known if the change was made")
                && text.contains("Read the project or the list of projects or fonts before"),
            "{name}: {text}"
        );

        // A picture on the disk is a change too.
        way.lose_the_next_answer(how);
        let error = relay
            .call(
                "export_document",
                json!({ "project": "p", "name": format!("picture-{name}") }),
            )
            .unwrap_err();
        let text = error["message"].as_str().unwrap();
        assert!(text.contains("It is not known"), "{name}: {text}");
        assert!(root
            .join(format!("projects/p/exports/picture-{name}.png"))
            .is_file());

        // A read changes nothing, so the agent can send it again.
        way.lose_the_next_answer(how);
        let error = relay
            .call("get_document_state", json!({ "project": "p" }))
            .unwrap_err();
        assert!(way.was_used(), "{name}: the way lost no answer");
        let text = error["message"].as_str().unwrap();
        assert!(!text.contains("It is not known"), "{name}: {text}");
        if how == CUT {
            assert!(text.contains("send the request again"), "{text}");
        }
        // The relay works after it.
        relay
            .call("get_document_state", json!({ "project": "p" }))
            .unwrap();
    }
    relay.finish();
    drop(editor);
}

/// An editor of another version that does each call. Gives the calls
/// that arrived, complete.
fn pretend_editor(
    root: &Path,
    version: &'static str,
) -> std::sync::Arc<std::sync::Mutex<Vec<Value>>> {
    use std::io::Read as _;
    let id = assemblash_core::folder::Folder::open(root).id();
    let named = json!({ "workspace": root, "workspaceId": id });
    let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
    let base = format!("http://{}", listener.local_addr().unwrap());
    let asked = std::sync::Arc::new(std::sync::Mutex::new(Vec::new()));
    let calls = asked.clone();
    std::thread::spawn(move || {
        for stream in listener.incoming() {
            let mut stream = stream.unwrap();
            let mut reader = BufReader::new(stream.try_clone().unwrap());
            let (mut head, mut length) = (String::new(), 0);
            loop {
                let mut line = String::new();
                if reader.read_line(&mut line).unwrap_or(0) == 0 || line.trim().is_empty() {
                    break;
                }
                if let Some(value) = line.to_lowercase().strip_prefix("content-length:") {
                    length = value.trim().parse().unwrap();
                }
                head.push_str(&line);
            }
            let mut body = vec![0; length];
            let _ = reader.read_exact(&mut body);
            let message: Value = serde_json::from_slice(&body).unwrap_or(Value::Null);
            let answer = if head.starts_with("GET /api/version") {
                json!({ "name": "assemblash", "version": version })
            } else if head.starts_with("GET /api/agent-access") {
                named.clone()
            } else if message["method"] == "tools/call" {
                calls.lock().unwrap().push(message.clone());
                json!({ "jsonrpc": "2.0", "id": message["id"],
                        "result": { "content": [], "structuredContent": {} } })
            } else {
                json!({ "jsonrpc": "2.0", "id": message["id"], "result": {
                    "protocolVersion": "2025-06-18", "capabilities": {},
                    "serverInfo": { "name": "assemblash", "version": version } } })
            }
            .to_string();
            let _ = write!(
                stream,
                "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nMcp-Session-Id: one\r\n\
                 Content-Length: {}\r\nConnection: close\r\n\r\n{answer}",
                answer.len()
            );
        }
    });
    let record = json!({ "pid": 1, "url": base, "version": version });
    std::fs::write(root.join("running.json"), record.to_string()).unwrap();
    asked
}

/// An older editor would do these calls without the guard, so the relay does
/// not send them. A newer editor checks a call itself, and it can know more
/// tools and guards. It gets each name in the place where the client put it.
/// The relay refuses only two equal names, because it would lose the first.
#[test]
fn the_relay_checks_for_an_older_editor_and_does_not_judge_a_newer_one() {
    for (version, newer) in [("1.17.9", false), ("9.0.0", true)] {
        let scratch = tempfile::tempdir().unwrap();
        let root = workspace(scratch.path());
        let asked = pretend_editor(&root, version);
        let mut relay = Relay::start(&root);
        // Beside `arguments`, and beside `params`.
        let mut send = |tool: &str, arguments: &str, beside: &str, after: &str| {
            let id = relay.next_id;
            let text = format!(
                r#"{{"jsonrpc":"2.0","id":{id},"method":"tools/call","params":{{"name":"{tool}","arguments":{{{arguments}}}{beside}}}{after}}}"#
            );
            let answer = relay.request_text(&text);
            let arrived = std::mem::take(&mut *asked.lock().unwrap());
            (
                serde_json::from_str::<Value>(&text).unwrap(),
                arrived,
                answer,
            )
        };
        let (sent, arrived, answer) = send("move_layer", r#""project":"p""#, "", "");
        assert_eq!(arrived, [sent], "{version}: {answer}");
        for tool in ["move_layer", "future_tool"] {
            let double = r#""dryRun":true,"dryRun":false"#;
            let (_, arrived, answer) = send(tool, double, "", "");
            assert!(arrived.is_empty(), "{version}, {tool}: sent");
            assert_eq!(answer["error"]["code"], json!(-32600), "{answer}");
        }
        for (tool, arguments, beside, after) in [
            ("open_project", r#""dryRun":true"#, "", ""),
            ("export_document", r#""expectedVersion":1"#, "", ""),
            ("move_layer", r#""expectedRevision":"1-a""#, "", ""),
            ("move_layer", r#""options":{"dryRun":true}"#, "", ""),
            ("move_layer", "", r#","dryRun":true"#, ""),
            ("move_layer", "", "", r#","expectedVersion":9"#),
            ("move_layer", "", r#","_meta":{"dryRun":true}"#, ""),
            ("move_layer", "", "", r#","_meta":{"dryRun":true}"#),
            ("move_layer", "", r#","project":"p""#, r#","pageId":"x""#),
            ("move_layer", "", "", r#","arguments":{"dryRun":true}"#),
        ] {
            let case = format!("{version}: {tool} {arguments} | {beside} | {after}");
            let (sent, arrived, answer) = send(tool, arguments, beside, after);
            if newer {
                assert_eq!(arrived, [sent], "{case}: {answer}");
                // This relay does not know the tool.
                let (sent, arrived, answer) = send("future_tool", arguments, beside, after);
                assert_eq!(arrived, [sent], "{case}: {answer}");
                continue;
            }
            assert!(arrived.is_empty(), "{case}: sent");
            let text = answer["error"]["message"].as_str().unwrap();
            assert!(text.contains("othing was changed"), "{case}: {text}");
        }
        drop(relay);
    }
}

/// Before 1.17.11, the relay took `initialize` as the only sign of a client.
/// A client of the protocol 2026-07-28 sends none, so an agent that started
/// before the editor kept its projects locked until its next call, and each
/// call after that failed.
#[test]
fn a_quiet_client_without_initialize_gives_its_projects_to_the_editor() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let mut relay = Relay::start_stateless(&root);
    assert!(relay.request("server/discover", json!({}))["result"].is_object());
    let new = json!({ "project": "p", "width": 40.0, "height": 30.0 });
    relay.call("create_project", new).unwrap();
    relay
        .call("get_document_state", json!({ "project": "p" }))
        .unwrap();
    assert_eq!(lock_pid(&root, "p"), Some(u64::from(relay.child.id())));
    // The agent says nothing more.
    let editor = Editor::start(&root, true);
    wait_until("the relay to release the project", || {
        editor.api("GET", "/api/projects/p/document", None).0 == 200
    });
    assert_eq!(lock_pid(&root, "p"), Some(u64::from(editor.child.id())));

    // Each new editor gets the client, also at another address.
    editor.stop();
    for _ in 0..2 {
        let editor = Editor::start(&root, true);
        let answer = relay.request("tools/list", json!({}));
        assert_eq!(answer["result"]["resultType"], "complete", "{answer}");
        relay
            .call("get_document_state", json!({ "project": "p" }))
            .unwrap();
        assert_eq!(
            editor.api("GET", "/api/activity", None).1["agents"],
            json!([{ "name": "relay-test" }])
        );
        editor.stop();
    }
    relay.finish();
}

/// The answers of an editor through the relay are the answers of the local
/// server, for each kind of request that a client of this protocol sends.
#[test]
fn a_client_without_initialize_gets_the_same_answers_with_an_editor() {
    let scratch = tempfile::tempdir().unwrap();
    let mut seen = Vec::new();
    for with_editor in [false, true] {
        let root = workspace(&scratch.path().join(with_editor.to_string()));
        let editor = with_editor.then(|| Editor::start(&root, true));
        let mut relay = Relay::start_stateless(&root);
        let call = |name: &str| json!({ "name": name, "arguments": {} });
        let mut answers = vec![
            relay.request("ping", json!({})),
            relay.request("tools/call", call("list_projects")),
            relay.request("tools/list", json!({})),
            relay.request("resources/list", json!({})),
            relay.request("resources/templates/list", json!({})),
            relay.request("prompts/list", json!({})),
            relay.request("tools/call", call("no_such_tool")),
            relay.request("tools/call", call("delete_project")),
            relay.request("no/such", json!({})),
        ];
        for capabilities in [None, Some(json!(3))] {
            let mut meta = names();
            let key = "io.modelcontextprotocol/clientCapabilities";
            match capabilities {
                Some(value) => meta[key] = value,
                None => {
                    meta.as_object_mut().unwrap().remove(key);
                }
            }
            relay.meta = Some(meta);
            let answer = relay.request("tools/call", call("list_projects"));
            assert_eq!(answer["error"]["code"], -32602, "{answer}");
            answers.push(answer);
        }
        // The client may omit its name.
        let mut meta = names();
        meta.as_object_mut()
            .unwrap()
            .remove("io.modelcontextprotocol/clientInfo");
        relay.meta = Some(meta);
        answers.push(relay.request("tools/call", call("list_projects")));
        // The text, because the order of the names counts too.
        seen.push(answers.iter().map(Value::to_string).collect::<Vec<_>>());
        relay.finish();
        drop(editor);
    }
    let [local, editor] = <[Vec<String>; 2]>::try_from(seen).unwrap();
    assert_eq!(local[0], r#"{"jsonrpc":"2.0","id":1,"result":{}}"#);
    assert!(
        local[1].contains(r#""resultType":"complete""#),
        "{}",
        local[1]
    );
    for (local, editor) in local.iter().zip(&editor) {
        assert_eq!(editor, local);
    }
}

/// A client that names itself in no usable way still gets its session, and a
/// person sees a fixed name.
#[test]
fn a_client_without_a_name_gets_a_fixed_one() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let editor = Editor::start(&root, true);
    for client in [None, Some(json!({ "name": "one" })), Some(json!("one"))] {
        let mut relay = Relay::start_stateless(&root);
        let mut meta = names();
        let key = "io.modelcontextprotocol/clientInfo";
        match client {
            Some(client) => meta[key] = client,
            None => {
                meta.as_object_mut().unwrap().remove(key);
            }
        }
        relay.meta = Some(meta);
        relay.call("list_projects", json!({})).unwrap();
        assert_eq!(
            editor.api("GET", "/api/activity", None).1["agents"],
            json!([{ "name": "MCP client" }])
        );
        relay.finish();
        wait_until("the relay to disconnect", || {
            editor.api("GET", "/api/activity", None).1["agents"] == json!([])
        });
    }
    drop(editor);
}

/// Claude Code and Codex ask `server/discover` first. With an editor, they
/// get an error and use `initialize`. The question starts no session, so the
/// person sees the agent one time. Another protocol starts none either.
#[test]
fn a_question_for_the_protocols_starts_no_session() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let editor = Editor::start(&root, true);
    let agents = || editor.api("GET", "/api/activity", None).1["agents"].clone();
    let mut relay = Relay::start_stateless(&root);
    let answer = relay.request("server/discover", json!({}));
    assert!(answer["error"].is_object(), "{answer}");
    let mut meta = names();
    meta["io.modelcontextprotocol/protocolVersion"] = json!("2027-01-01");
    relay.meta = Some(meta);
    let answer = relay.request("tools/list", json!({}));
    assert!(answer["error"].is_object(), "{answer}");
    assert_eq!(agents(), json!([]));

    relay.meta = None;
    relay.initialize();
    relay.call("list_projects", json!({})).unwrap();
    assert_eq!(agents(), json!([{ "name": "relay-test" }]));
    // A client with a session can use the names too.
    relay.meta = Some(names());
    let answer = relay.request("tools/list", json!({}));
    assert_eq!(answer["result"]["resultType"], "complete", "{answer}");
    relay.meta = None;
    let answer = relay.request("tools/list", json!({}));
    assert_eq!(answer["result"].get("resultType"), None);
    assert_eq!(agents(), json!([{ "name": "relay-test" }]));
    relay.finish();
    drop(editor);
}

/// The local server stops when its first message is a notification. Before
/// 1.17.11, each later call then failed: "the local MCP server stopped".
#[test]
fn a_cancellation_as_the_first_message_does_not_stop_the_local_server() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let cancel = json!({ "jsonrpc": "2.0", "method": "notifications/cancelled",
                         "params": { "requestId": 77 } });
    let mut relay = Relay::start_stateless(&root);
    // The first message of all, and the first one after the question.
    relay.write(&cancel);
    assert!(relay.request("server/discover", json!({}))["result"].is_object());
    relay.write(&cancel);
    relay.call("list_projects", json!({})).unwrap();
    // The first message for the local server after an editor.
    let editor = Editor::start(&root, true);
    relay.call("list_projects", json!({})).unwrap();
    editor.stop();
    relay.write(&cancel);
    relay.call("list_projects", json!({})).unwrap();
    relay.finish();

    // An editor that comes and goes before the first real request.
    let mut relay = Relay::start_stateless(&root);
    assert!(relay.request("server/discover", json!({}))["result"].is_object());
    let editor = Editor::start(&root, true);
    assert!(relay.request("server/discover", json!({}))["error"].is_object());
    editor.stop();
    relay.write(&cancel);
    relay.call("list_projects", json!({})).unwrap();
    relay.finish();
}

/// What an editor gets: a message with the names of the protocol without
/// these three, and each other message as the client sent it.
#[test]
fn an_editor_gets_only_the_names_of_the_protocol_removed() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let asked = pretend_editor(&root, "9.0.0");
    let mut relay = Relay::start_stateless(&root);
    let mut meta = names();
    meta["progressToken"] = json!("t");
    meta["example.org/own"] = json!({ "a": [1, null] });
    relay.meta = Some(meta);
    let answer = relay.request(
        "tools/call",
        json!({ "name": "move_layer", "arguments": { "dx": 1.0 }, "task": null }),
    );
    assert_eq!(answer["result"]["resultType"], "complete", "{answer}");
    let left = json!({ "progressToken": "t", "example.org/own": { "a": [1, null] } });
    assert_eq!(
        std::mem::take(&mut *asked.lock().unwrap()),
        [
            json!({ "jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {
            "name": "move_layer", "arguments": { "dx": 1.0 }, "task": null, "_meta": left } })
        ]
    );
    // Other versions go on unchanged, in the session that is there now.
    for version in [json!("2025-11-25"), json!("2027-01-01"), json!(3)] {
        let mut meta = names();
        meta["io.modelcontextprotocol/protocolVersion"] = version;
        relay.meta = Some(meta.clone());
        let answer = relay.request("tools/call", json!({ "name": "move_layer" }));
        assert_eq!(answer["result"].get("resultType"), None, "{answer}");
        let arrived = std::mem::take(&mut *asked.lock().unwrap());
        assert_eq!(arrived[0]["params"]["_meta"], meta);
    }
    drop(relay);
}

/// The client stopped the request, so it needs no advice about it, wherever
/// the connection ends. A read and a change are the same here.
#[test]
fn a_cancelled_request_gets_no_advice_when_its_answer_is_lost() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let editor = Editor::start(&root, false);
    let way = LossyWay::before(&editor, &root);
    let mut relay = Relay::start(&root);
    let new = json!({ "project": "p", "width": 40.0, "height": 30.0 });
    relay.call("create_project", new).unwrap();
    for (name, how) in [("cut", CUT), ("lost", LOST)] {
        for tool in ["get_document_state", "update_canvas"] {
            way.waits.store(true, std::sync::atomic::Ordering::Release);
            way.lose_the_next_answer(how);
            let id = relay.next_id;
            relay.next_id += 1;
            relay.write(&json!({ "jsonrpc": "2.0", "id": id, "method": "tools/call",
                "params": { "name": tool, "arguments": { "project": "p" } } }));
            wait_until("the call to arrive", || way.was_used());
            relay.write(
                &json!({ "jsonrpc": "2.0", "method": "notifications/cancelled",
                "params": { "requestId": id } }),
            );
            // Every line of the next second.
            let late = Instant::now() + Duration::from_secs(1);
            while let Ok(line) = relay
                .lines
                .recv_timeout(late.saturating_duration_since(Instant::now()))
            {
                let message: Value = serde_json::from_str(&line).unwrap();
                assert_ne!(message["id"], json!(id), "{name}, {tool}: {line}");
            }
            assert!(
                !way.waits.load(std::sync::atomic::Ordering::Acquire),
                "{name}, {tool}: the cancellation did not arrive"
            );
            relay.call("list_projects", json!({})).unwrap();
        }
    }
    relay.finish();
    drop(editor);
}

/// Without an editor, a client that sends no `initialize` gets what the local
/// server says itself. The relay starts a session only at an editor. For
/// some hours, it started one at the local server too, and `ping` failed.
#[test]
fn the_local_server_gets_no_session_that_the_client_did_not_start() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let cancel = json!({ "jsonrpc": "2.0", "method": "notifications/cancelled",
                         "params": { "requestId": 77 } });
    let mut without = names();
    without
        .as_object_mut()
        .unwrap()
        .remove("io.modelcontextprotocol/clientCapabilities");
    for (complete, meta) in [(true, names()), (false, without)] {
        for before in ["nothing", "server/discover", "ping", "an editor"] {
            let mut relay = Relay::start_stateless(&root);
            relay.meta = Some(meta.clone());
            let list = json!({ "name": "list_projects", "arguments": {} });
            match before {
                "nothing" => {}
                "an editor" => {
                    relay.request("tools/call", list.clone());
                    let editor = Editor::start(&root, true);
                    relay.request("tools/call", list.clone());
                    editor.stop();
                }
                method => {
                    relay.request(method, json!({}));
                }
            }
            let answer = relay.request("ping", json!({}));
            assert_eq!(
                answer["result"],
                json!({}),
                "{complete}, {before}: {answer}"
            );
            // The local server is in its first state, and it lives on.
            relay.write(&cancel);
            let answer = relay.request("tools/call", list.clone());
            assert_eq!(answer["result"].is_object(), complete, "{before}: {answer}");
            assert_ne!(answer["error"]["code"], json!(-32603), "{before}: {answer}");
            relay.write(&cancel);
            // After a real request, the protocol has no `ping`.
            let answer = relay.request("ping", json!({}));
            assert_eq!(answer["error"].is_object(), complete, "{before}: {answer}");
            relay.finish();
        }
    }
}

/// The relay starts the session of the client again at a new local server. The
/// client does not see this, and any id that it uses is its own.
#[test]
fn no_id_of_the_client_gets_the_answer_to_an_initialize_of_the_relay() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let mut relay = Relay::start(&root);
    relay.call("list_projects", json!({})).unwrap();
    for id in ["assemblash-relay-replay-local", "assemblash-relay-replay-0"] {
        let editor = Editor::start(&root, true);
        relay.call("list_projects", json!({})).unwrap();
        editor.stop();
        relay.write(&json!({ "jsonrpc": "2.0", "id": id, "method": "tools/call",
            "params": { "name": "list_projects", "arguments": {} } }));
        let line = relay.lines.recv_timeout(Duration::from_secs(20)).unwrap();
        let answer: Value = serde_json::from_str(&line).unwrap();
        assert_eq!(answer["id"], id, "{answer}");
        assert!(answer["result"]["content"].is_array(), "{answer}");
    }
    relay.finish();
}

/// A call before `initialize`, with an editor. The reason is the call itself
/// when no tool may get it. Else the client learns what is missing.
#[test]
fn a_call_before_initialize_says_why_an_editor_does_not_get_it() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let editor = Editor::start(&root, true);
    let mut relay = Relay::spawn(Command::new(binary()), &root, &[], Stdio::null());
    let answer = relay.request(
        "tools/call",
        json!({ "name": "delete_project", "arguments": { "project": "p" }, "dryRun": true }),
    );
    assert_eq!(answer["error"]["code"], -32602, "{answer}");
    let text = answer["error"]["message"].as_str().unwrap();
    assert!(text.contains("has no dry run"), "{text}");
    for method in ["tools/call", "tools/list", "ping"] {
        let list = json!({ "name": "list_projects", "arguments": {} });
        let answer = relay.request(method, list);
        let text = answer["error"]["message"].as_str().unwrap();
        for part in ["no session", "`initialize`", "Nothing was changed"] {
            assert!(text.contains(part), "{method}: {text}");
        }
        assert!(!text.contains("ended"), "{method}: {text}");
    }
    assert_eq!(
        editor.api("GET", "/api/activity", None).1["agents"],
        json!([])
    );
    relay.initialize();
    relay.call("list_projects", json!({})).unwrap();
    relay.finish();
    drop(editor);
}

/// An agent that does not read its answers holds the local server up. When an
/// editor starts then, the relay answers the open requests itself. The late
/// answers of the local server must not come after that.
#[test]
fn a_request_of_a_slow_reader_has_one_answer() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let mut child = Command::new(binary())
        .args(["mcp", "--workspace"])
        .arg(&root)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn()
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    let mut lines = BufReader::new(child.stdout.take().unwrap()).lines();
    let mut write = |message: Value| writeln!(stdin, "{message}").unwrap();
    write(
        json!({ "jsonrpc": "2.0", "id": 0, "method": "initialize", "params": {
        "protocolVersion": "2025-06-18", "capabilities": {},
        "clientInfo": { "name": "slow", "version": "0" } } }),
    );
    lines.next().unwrap().unwrap();
    write(json!({ "jsonrpc": "2.0", "method": "notifications/initialized" }));
    // Each answer is larger than the pipes.
    for id in 1..=6 {
        write(json!({ "jsonrpc": "2.0", "id": id, "method": "tools/list", "params": {} }));
    }
    std::thread::sleep(Duration::from_millis(500));
    let editor = Editor::start(&root, true);
    // One second to see the editor, and five for the local server to answer.
    std::thread::sleep(Duration::from_millis(7500));
    write(json!({ "jsonrpc": "2.0", "id": 7, "method": "tools/list", "params": {} }));
    let mut answers = std::collections::BTreeMap::<u64, Vec<bool>>::new();
    // The late answers are there before the one of the editor, or soon after.
    let read = std::thread::spawn(move || {
        for line in lines {
            let message: Value = serde_json::from_str(&line.unwrap()).unwrap();
            let id = message["id"].as_u64().unwrap();
            answers
                .entry(id)
                .or_default()
                .push(message["result"].is_object());
            if id == 7 {
                std::thread::sleep(Duration::from_millis(500));
            }
        }
        answers
    });
    wait_until("the editor to have the client", || {
        editor.api("GET", "/api/activity", None).1["agents"] == json!([{ "name": "slow" }])
    });
    std::thread::sleep(Duration::from_secs(1));
    drop(stdin);
    let answers = read.join().unwrap();
    child.wait().unwrap();
    drop(editor);
    assert_eq!(
        answers.keys().copied().collect::<Vec<_>>(),
        [1, 2, 3, 4, 5, 6, 7]
    );
    assert!(answers.values().all(|all| all.len() == 1), "{answers:?}");
    // The test is of use only when the relay answered some of them itself.
    assert!(answers.values().any(|all| !all[0]), "{answers:?}");
    assert!(answers[&7][0], "{answers:?}");
}
