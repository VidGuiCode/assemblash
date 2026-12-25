//! A message of a client has one meaning, and each guard in it is obeyed or
//! the message is refused.
//!
//! JSON permits two equal names in one object, and each reader kept only the
//! last one. A name beside `arguments` was ignored. So `delete_project` with
//! `"dryRun":true,"dryRun":false`, or with `dryRun` beside `arguments`,
//! deleted the project. `json!` cannot write two equal names, so each message
//! here is text, and it goes over each way that an agent has.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

mod support;

use std::io::{BufRead as _, BufReader, Write as _};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, Command, ExitStatus, Stdio};
use std::sync::mpsc;
use std::time::{Duration, Instant};

use serde_json::{json, Value};

/// What a client of protocol 2026-07-28 puts in the `_meta` of each message.
/// It sends no `initialize`.
const META: &str = r#""io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientInfo":{"name":"raw-test","version":"0"},"io.modelcontextprotocol/clientCapabilities":{}"#;

/// Which protocol the client speaks.
#[derive(Clone, Copy, Debug, PartialEq)]
enum Client {
    /// 2025-06-18: `initialize`, then plain messages.
    Session,
    /// 2026-07-28: each message has its own `_meta`.
    Each,
}

/// The marks in a text: `§` is the place for a complete `_meta`, and `¤` is
/// the place in a `_meta` that the case has itself.
fn finish(text: &str, client: Client) -> String {
    let (whole, part) = match client {
        Client::Session => (String::new(), String::new()),
        Client::Each => (format!(r#","_meta":{{{META}}}"#), format!("{META},")),
    };
    if text.contains('¤') {
        text.replace('§', "").replace('¤', &part)
    } else {
        text.replace('§', &whole)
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

/// A process that ends with the test.
struct Process(Child);

impl Drop for Process {
    fn drop(&mut self) {
        let _ = self.0.kill();
        let _ = self.0.wait();
    }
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

/// A client on one way to the tools.
enum Agent {
    Stdio {
        child: Process,
        stdin: Option<ChildStdin>,
        lines: mpsc::Receiver<String>,
        client: Client,
    },
    Http {
        endpoint: String,
        session: Option<String>,
        client: Client,
    },
}

impl Agent {
    /// `assemblash mcp` with `place`: `--workspace` or `--project`, and a
    /// folder. The reader waits for `slow` before the first line.
    fn spawn(place: (&str, &Path), client: Client, slow: Option<mpsc::Receiver<()>>) -> Self {
        let mut child = Command::new(support::binary())
            .args(["mcp", place.0])
            .arg(place.1)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        let stdin = child.stdin.take();
        let stdout = child.stdout.take().unwrap();
        let (send, lines) = mpsc::channel();
        std::thread::spawn(move || {
            if let Some(slow) = slow {
                let _ = slow.recv();
            }
            for line in BufReader::new(stdout).lines() {
                let Ok(line) = line else { break };
                if send.send(line).is_err() {
                    break;
                }
            }
        });
        Self::Stdio {
            child: Process(child),
            stdin,
            lines,
            client,
        }
    }

    fn stdio(place: &str, folder: &Path, client: Client) -> Self {
        Self::spawn((place, folder), client, None).started()
    }

    fn http(base: &str, client: Client) -> Self {
        Self::Http {
            endpoint: format!("{base}/mcp"),
            session: None,
            client,
        }
        .started()
    }

    fn client(&self) -> Client {
        match self {
            Self::Stdio { client, .. } | Self::Http { client, .. } => *client,
        }
    }

    fn started(mut self) -> Self {
        if self.client() == Client::Session {
            let hello = json!({
                "jsonrpc": "2.0", "id": 1, "method": "initialize",
                "params": {
                    "protocolVersion": "2025-06-18", "capabilities": {},
                    "clientInfo": { "name": "raw-test", "version": "0" }
                }
            });
            let answer = self.answer(&hello.to_string(), &json!(1));
            assert_eq!(answer["result"]["serverInfo"]["name"], "assemblash");
            self.write(br#"{"jsonrpc":"2.0","method":"notifications/initialized"}"#);
        }
        self
    }

    /// Sends one line and does not wait. The answers of `/mcp` come back
    /// here, with the status.
    fn write(&mut self, line: &[u8]) -> (u16, Vec<Value>) {
        match self {
            Self::Stdio { stdin, .. } => {
                let stdin = stdin.as_mut().unwrap();
                stdin.write_all(line).unwrap();
                stdin.write_all(b"\n").unwrap();
                stdin.flush().unwrap();
                (0, Vec::new())
            }
            Self::Http {
                endpoint,
                session,
                client,
            } => {
                let agent: ureq::Agent = ureq::Agent::config_builder()
                    .http_status_as_error(false)
                    .build()
                    .into();
                let mut post = agent
                    .post(endpoint.as_str())
                    .header("Content-Type", "application/json")
                    .header("Accept", "application/json, text/event-stream");
                if *client == Client::Each {
                    // The headers name the message as the last value does.
                    let read: Value = serde_json::from_slice(line).unwrap_or_default();
                    let method = read["method"].as_str().unwrap_or("tools/call").to_owned();
                    post = post
                        .header("MCP-Protocol-Version", "2026-07-28")
                        .header("Mcp-Method", method);
                    if let Some(tool) = read["params"]["name"].as_str() {
                        post = post.header("Mcp-Name", tool);
                    }
                } else if let Some(session) = session {
                    post = post
                        .header("Mcp-Session-Id", session.as_str())
                        .header("MCP-Protocol-Version", "2025-06-18");
                }
                let mut response = post.send(line).unwrap();
                if let Some(id) = response.headers().get("mcp-session-id") {
                    *session = Some(id.to_str().unwrap().to_owned());
                }
                let status = response.status().as_u16();
                let text = response.body_mut().read_to_string().unwrap_or_default();
                let answers = text
                    .lines()
                    .map(|line| line.strip_prefix("data:").unwrap_or(line))
                    .filter_map(|line| serde_json::from_str(line.trim()).ok())
                    .collect();
                (status, answers)
            }
        }
    }

    /// The next line that is an answer.
    fn next(&mut self) -> Value {
        let Self::Stdio { lines, .. } = self else {
            panic!("only stdio has lines");
        };
        let deadline = Instant::now() + Duration::from_secs(60);
        loop {
            let left = deadline.saturating_duration_since(Instant::now());
            let line = lines.recv_timeout(left).expect("the server answers");
            let message: Value = serde_json::from_str(&line)
                .unwrap_or_else(|error| panic!("a line that is no message: {error}: {line:.200}"));
            if message.get("method").is_none() {
                return message;
            }
        }
    }

    /// Sends a request and gives the answer with its id.
    fn answer(&mut self, line: &str, id: &Value) -> Value {
        let (_, answers) = self.write(line.as_bytes());
        if matches!(self, Self::Http { .. }) {
            let found = answers.into_iter().find(|answer| answer["id"] == *id);
            return found.expect("the endpoint answers");
        }
        loop {
            let message = self.next();
            if message["id"] == *id {
                return message;
            }
        }
    }

    /// Sends the text of a case and gives each answer to it. `waits`: a
    /// request, so there must be one answer.
    fn raw(&mut self, line: &[u8], waits: bool) -> (u16, Vec<Value>) {
        let (status, mut answers) = self.write(line);
        if matches!(self, Self::Stdio { .. }) {
            if waits {
                answers.push(self.next());
            }
            // Each other answer comes before the answer to this one.
            let end = finish(
                r#"{"jsonrpc":"2.0","id":"end","method":"tools/call","params":{"name":"list_capabilities","arguments":{}§}}"#,
                self.client(),
            );
            self.write(end.as_bytes());
            loop {
                let message = self.next();
                if message["id"] == "end" {
                    break;
                }
                answers.push(message);
            }
        }
        (status, answers)
    }

    fn call(&mut self, tool: &str, arguments: &Value) -> Result<Value, String> {
        let line = format!(
            r#"{{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{{"name":"{tool}","arguments":{arguments}§}}}}"#
        );
        let answer = self.answer(&finish(&line, self.client()), &json!(2));
        match answer.get("error") {
            Some(error) => Err(error["message"].as_str().unwrap().to_owned()),
            None if answer["result"]["isError"] == json!(true) => Err(answer.to_string()),
            None => Ok(answer["result"]["structuredContent"].clone()),
        }
    }

    fn ok(&mut self, tool: &str, arguments: Value) -> Value {
        self.call(tool, &arguments)
            .unwrap_or_else(|error| panic!("{tool} {arguments}: {error}"))
    }

    /// Closes the input and waits. The server gives its projects back.
    fn end(self) -> Option<ExitStatus> {
        let Self::Stdio {
            mut child, stdin, ..
        } = self
        else {
            return None;
        };
        drop(stdin);
        let deadline = Instant::now() + Duration::from_secs(30);
        loop {
            if let Some(status) = child.0.try_wait().unwrap() {
                return Some(status);
            }
            assert!(Instant::now() < deadline, "the server does not end");
            std::thread::sleep(Duration::from_millis(10));
        }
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

/// What the cases name. Each text is JSON, with its quotation marks.
struct Place {
    project: String,
    /// Not with `mcp --project`, which has one project.
    other: Option<String>,
    first: String,
    second: String,
    version: u64,
    pages: Vec<String>,
    step: String,
    revision: String,
}

/// Makes a project with two layers and three pages, and a second project.
fn place(agent: &mut Agent, name: &str, single: bool) -> Place {
    let rect = |project: &str| {
        json!({ "project": project, "shape": "rect", "x": 1.0, "y": 1.0,
                "width": 9.0, "height": 9.0, "fill": "#aa3300" })
    };
    let made = |project: &str| json!({ "project": project, "width": 40.0, "height": 30.0 });
    let other = format!("{name}-other");
    agent.ok("create_project", made(name));
    if !single {
        agent.ok("create_project", made(&other));
        agent.ok("add_shape_layer", rect(&other));
        // The step that an `undo` for the wrong project would take back.
        agent.ok(
            "update_canvas",
            json!({ "project": other, "background": "#ffffff" }),
        );
    }
    let first = agent.ok("add_shape_layer", rect(name))["created"][0].to_string();
    let second = agent.ok("add_shape_layer", rect(name))["created"][0].to_string();
    agent.ok(
        "define_slot",
        json!({ "project": name, "name": "tone", "kind": "color",
                "layerId": serde_json::from_str::<Value>(&first).unwrap() }),
    );
    let insert = json!({ "project": name, "change": { "action": "insert" } });
    agent.ok("change_pages", insert.clone());
    let changed = agent.ok("change_pages", insert);
    let pages: Vec<_> = changed["pages"]
        .as_array()
        .unwrap()
        .iter()
        .map(ToString::to_string)
        .collect();
    let last: Value = serde_json::from_str(&pages[2]).unwrap();
    let state = agent.ok("get_document_state", json!({ "project": name }));
    let page = agent.ok(
        "get_document_state",
        json!({ "project": name, "pageId": last }),
    );
    let place = Place {
        project: json!(name).to_string(),
        other: (!single).then(|| json!(other).to_string()),
        first,
        second,
        version: state["version"].as_u64().unwrap(),
        pages,
        step: changed["transaction"].to_string(),
        revision: page["revision"].to_string(),
    };
    assert!(place.step.starts_with("\"txn_"), "{changed}");
    assert!(place.revision.len() > 2, "{page}");
    place
}

/// What must happen with a case.
#[derive(Clone, Copy)]
enum Want {
    /// Nothing changes. One answer has the id, this code and this hint.
    Refused {
        id: &'static str,
        code: i64,
        hint: &'static str,
    },
    /// It runs and changes a file.
    Done,
    /// It runs and only reads.
    Read,
    /// Nothing changes. The answer is the one of the present reader.
    Kept,
    /// A notification: nothing changes, and there is no answer.
    Silent,
}

const fn twice(hint: &'static str) -> Want {
    Want::Refused {
        id: "7",
        code: -32600,
        hint,
    }
}

const fn misplaced(hint: &'static str) -> Want {
    Want::Refused {
        id: "7",
        code: -32602,
        hint,
    }
}

const INSIDE: &str = "in `arguments`";

type Case = (String, Want, String);

fn message(params: &str, after: &str) -> String {
    format!(r#"{{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{{{params}§}}{after}}}"#)
}

/// `beside` is beside `arguments`. It starts with a comma.
fn tool(name: &str, arguments: &str, beside: &str) -> String {
    message(
        &format!(r#""name":"{name}","arguments":{{{arguments}}}{beside}"#),
        "",
    )
}

/// Two equal names in one object.
fn equal_names(at: &Place) -> Vec<Case> {
    let Place {
        project,
        other,
        first,
        second,
        version,
        pages,
        step,
        revision,
    } = at;
    let mut cases: Vec<Case> = Vec::new();
    let mut add =
        |name: &str, want: Want, text: String| cases.push((format!("equal: {name}"), want, text));
    let go = format!(r#""project":{project},"layerId":{first},"dx":5,"dy":0"#);
    let step_by = |more: &str| tool("move_layer", &format!("{go},{more}"), "");
    let page = |change: &str| {
        tool(
            "change_pages",
            &format!(r#""project":{project},"change":{change}"#),
            "",
        )
    };
    let batch = |operation: &str, more: &str| {
        tool(
            "apply_operations",
            &format!(r#""project":{project},"label":"m","operations":[{operation}]{more}"#),
            "",
        )
    };
    let (middle, last) = (&pages[1], &pages[2]);

    for guards in [
        r#""dryRun":true,"dryRun":false"#,
        r#""dryRun":false,"dryRun":true"#,
        r#""dryRun":true,"dryRun":true"#,
        r#""dryRun":true,"dryRun":null"#,
        r#""\u0064ryRun":true,"dryRun":false"#,
    ] {
        add(guards, twice("`dryRun`"), step_by(guards));
    }
    for value in [version.to_string(), "null".to_owned()] {
        let guards = format!(r#""expectedVersion":999,"expectedVersion":{value}"#);
        add(&guards, twice("`expectedVersion`"), step_by(&guards));
    }
    add(
        "expectedRevision",
        twice("`expectedRevision`"),
        batch(
            &format!(r#"{{"op":"move","id":{first},"dx":5,"dy":0}}"#),
            r#","expectedRevision":"1-a","expectedRevision":null"#,
        ),
    );
    add(
        "expectedTransaction",
        twice("`expectedTransaction`"),
        tool(
            "undo",
            &format!(
                r#""project":{project},"expectedTransaction":"txn_x","expectedTransaction":{step}"#
            ),
            "",
        ),
    );
    add(
        "expectedPages",
        twice("`expectedPages`"),
        tool(
            "change_pages",
            &format!(
                r#""project":{project},"change":{{"action":"insert"}},"expectedPages":["x"],"expectedPages":[{}]"#,
                pages.join(",")
            ),
            "",
        ),
    );
    add(
        "expectedRevision in change",
        twice("`expectedRevision`"),
        page(&format!(
            r#"{{"action":"removeUnchanged","pageId":{last},"expectedRevision":"1-a","expectedRevision":{revision}}}"#
        )),
    );
    add(
        "layerId",
        twice("`layerId`"),
        tool(
            "delete_layer",
            &format!(r#""project":{project},"layerId":{first},"layerId":{second}"#),
            "",
        ),
    );
    add(
        "pageId in change",
        twice("`pageId`"),
        page(&format!(
            r#"{{"action":"remove","pageId":{last},"pageId":{middle}}}"#
        )),
    );
    add(
        "action in change",
        twice("`action`"),
        page(&format!(
            r#"{{"action":"duplicate","action":"remove","pageId":{last}}}"#
        )),
    );
    add(
        "change",
        twice("`change`"),
        page(&format!(
            r#"{{"action":"insert"}},"change":{{"action":"remove","pageId":{last}}}"#
        )),
    );
    add(
        "id in an operation",
        twice("`id`"),
        batch(
            &format!(r#"{{"op":"delete","id":{first},"id":{second}}}"#),
            "",
        ),
    );
    add(
        "op in an operation",
        twice("`op`"),
        batch(
            &format!(r#"{{"op":"rename","op":"delete","id":{first}}}"#),
            "",
        ),
    );
    add(
        "value in own data",
        twice("`value`"),
        tool(
            "set_layer_meta",
            &format!(
                r#""project":{project},"layerId":{first},"key":"assemblash.k","value":"x","value":"y""#
            ),
            "",
        ),
    );
    add(
        "opacity in a preset",
        twice("`opacity`"),
        tool(
            "define_preset",
            &format!(
                r#""project":{project},"name":"k","properties":{{"opacity":1,"opacity":0.5}}"#
            ),
            "",
        ),
    );
    add(
        "a progress token",
        twice("`progressToken`"),
        tool(
            "move_layer",
            &go,
            r#","_meta":{¤"progressToken":1,"progressToken":2}"#,
        ),
    );
    // A changed answer: some older clients write it, and the relay ran it.
    add(
        "_meta",
        twice("`_meta`"),
        tool(
            "move_layer",
            &go,
            r#","_meta":{¤"progressToken":1},"_meta":{¤"threadId":"t"}"#,
        ),
    );
    add(
        "arguments",
        twice("`arguments`"),
        message(
            &format!(
                r#""name":"move_layer","arguments":{{{go},"dryRun":true}},"arguments":{{{go}}}"#
            ),
            "",
        ),
    );
    add(
        "the name of the tool",
        twice("`name`"),
        message(
            &format!(
                r#""name":"get_layer","name":"delete_layer","arguments":{{"project":{project},"layerId":{first}}}"#
            ),
            "",
        ),
    );
    add(
        "params",
        twice("`params`"),
        format!(
            r#"{{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{{"name":"move_layer","arguments":{{{go},"dryRun":true}}§}},"params":{{"name":"move_layer","arguments":{{{go}}}§}}}}"#
        ),
    );
    for methods in [
        r#""method":"ping","method":"tools/call""#,
        r#""method":"tools/call","method":"ping""#,
    ] {
        add(
            methods,
            twice("`method`"),
            format!(
                r#"{{"jsonrpc":"2.0","id":7,{methods},"params":{{"name":"move_layer","arguments":{{{go}}}§}}}}"#
            ),
        );
    }
    add(
        "the id of the message",
        Want::Refused {
            id: "null",
            code: -32600,
            hint: "`id`",
        },
        format!(
            r#"{{"jsonrpc":"2.0","id":6,"id":7,"method":"tools/call","params":{{"name":"move_layer","arguments":{{{go}}}§}}}}"#
        ),
    );
    add(
        "the answer has the id of the message",
        Want::Refused {
            id: r#""xA""#,
            code: -32600,
            hint: "`dryRun`",
        },
        step_by(r#""dryRun":true,"dryRun":false"#).replace(r#""id":7"#, r#""id":"x\u0041""#),
    );
    add(
        "a name that is very long",
        twice("two times"),
        step_by(&format!(r#""{0}":1,"{0}":2"#, "n".repeat(5000))),
    );
    add(
        "a notification",
        Want::Silent,
        step_by(r#""dryRun":true,"dryRun":false"#).replace(r#""id":7,"#, ""),
    );
    // The asset is large, and the names come before it.
    let drawing = format!(
        "<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4'><!--{}--></svg>",
        "a".repeat(1024 * 1024)
    );
    add(
        "filename of an asset",
        twice("`filename`"),
        tool(
            "import_asset",
            &format!(
                r#""project":{project},"filename":"a.svg","filename":"b.svg","dataBase64":"{}""#,
                base64(drawing.as_bytes())
            ),
            "",
        ),
    );
    if let Some(other) = other {
        for more in [r#","dryRun":true"#, ""] {
            add(
                &format!("project{more}"),
                twice("`project`"),
                tool(
                    "delete_project",
                    &format!(r#""project":{other},"project":{project}{more}"#),
                    "",
                ),
            );
        }
        add(
            "project of a read",
            twice("`project`"),
            tool(
                "get_document_state",
                &format!(r#""project":{other},"project":{project}"#),
                "",
            ),
        );
        for guards in [
            r#""dryRun":true,"dryRun":false"#,
            r#""dryRun":true,"dryRun":null"#,
        ] {
            add(
                &format!("a delete, {guards}"),
                twice("`dryRun`"),
                tool(
                    "delete_project",
                    &format!(r#""project":{project},{guards}"#),
                    "",
                ),
            );
        }
    }
    cases
}

/// A guard or the name of a target in a place where no tool reads it.
fn wrong_places(at: &Place) -> Vec<Case> {
    let Place {
        project,
        other,
        first,
        version,
        pages,
        ..
    } = at;
    let mut cases: Vec<Case> = Vec::new();
    let mut add =
        |name: &str, want: Want, text: String| cases.push((format!("place: {name}"), want, text));
    let go = format!(r#""project":{project},"layerId":{first},"dx":5,"dy":0"#);
    let canvas = format!(r#""project":{project},"width":33"#);
    let last = &pages[2];

    for guard in [
        r#""dryRun":true"#,
        r#""dry_run":true"#,
        r#""dryRun":"yes""#,
        r#""expectedVersion":999"#,
        r#""expected_version":999"#,
    ] {
        // Beside `arguments`, beside `params`, in each `_meta`.
        for (where_, text) in [
            ("arguments", tool("move_layer", &go, &format!(",{guard}"))),
            (
                "params",
                message(
                    &format!(r#""name":"move_layer","arguments":{{{go}}}"#),
                    &format!(",{guard}"),
                ),
            ),
            (
                "_meta",
                tool("move_layer", &go, &format!(r#","_meta":{{¤{guard}}}"#)),
            ),
            (
                "_meta beside params",
                message(
                    &format!(r#""name":"move_layer","arguments":{{{go}}}"#),
                    &format!(r#","_meta":{{{guard}}}"#),
                ),
            ),
        ] {
            add(&format!("{guard}, {where_}"), misplaced(INSIDE), text);
        }
    }
    add(
        "true beside, false inside",
        misplaced(INSIDE),
        tool(
            "move_layer",
            &format!(r#"{go},"dryRun":false"#),
            r#","dryRun":true"#,
        ),
    );
    add(
        "1 inside, 1.0 beside",
        misplaced(INSIDE),
        tool(
            "move_layer",
            &format!(r#"{go},"expectedVersion":{version}"#),
            &format!(r#","expectedVersion":{version}.0"#),
        ),
    );
    add(
        "expectedRevision",
        misplaced(INSIDE),
        tool("update_canvas", &canvas, r#","expectedRevision":"1-a""#),
    );
    add(
        "expectedTransaction",
        misplaced(INSIDE),
        tool(
            "undo",
            &format!(r#""project":{project}"#),
            r#","expectedTransaction":"txn_x""#,
        ),
    );
    add(
        "expectedPages",
        misplaced(INSIDE),
        tool(
            "change_pages",
            &format!(r#""project":{project},"change":{{"action":"insert"}}"#),
            r#","expectedPages":["x"]"#,
        ),
    );
    // The tool does not check it, so the text must not send the agent to a
    // place where nobody checks it.
    for (guard, name) in [
        (r#""expectedRevision":"1-a""#, "expectedRevision"),
        (r#""expectedTransaction":"txn_x""#, "expectedTransaction"),
        (r#""expectedPages":["x"]"#, "expectedPages"),
    ] {
        for (where_, text) in [
            ("inside", tool("move_layer", &format!("{go},{guard}"), "")),
            ("beside", tool("move_layer", &go, &format!(",{guard}"))),
            (
                "inside and beside",
                tool("move_layer", &format!("{go},{guard}"), &format!(",{guard}")),
            ),
        ] {
            add(
                &format!("{name} that move_layer does not check, {where_}"),
                misplaced("move_layer does not check"),
                text,
            );
        }
    }
    add(
        "expectedVersion of an export",
        misplaced("export_document does not check"),
        tool(
            "export_document",
            &format!(r#""project":{project},"name":"new","expectedVersion":1"#),
            "",
        ),
    );
    add(
        "expectedPages in change",
        misplaced("`expectedPages`"),
        tool(
            "change_pages",
            &format!(r#""project":{project},"change":{{"action":"insert","expectedPages":["x"]}}"#),
            "",
        ),
    );
    for guard in [r#""dryRun":true"#, r#""expected_version":1"#] {
        add(
            &format!("{guard} in a variant"),
            misplaced("variant"),
            tool(
                "render_variants",
                &format!(
                    r##""project":{project},"variants":[{{"name":"one","values":{{"tone":"#00ff00"}},{guard}}}]"##
                ),
                "",
            ),
        );
    }

    // The target of the call.
    add(
        "pageId beside",
        misplaced(INSIDE),
        tool("update_canvas", &canvas, &format!(r#","pageId":{last}"#)),
    );
    add(
        "page_id beside params",
        misplaced(INSIDE),
        message(
            &format!(r#""name":"update_canvas","arguments":{{{canvas}}}"#),
            &format!(r#","page_id":{last}"#),
        ),
    );
    add(
        "parent beside",
        misplaced(INSIDE),
        tool(
            "add_shape_layer",
            &format!(r#""project":{project},"shape":"rect","x":1,"y":1,"width":9,"height":9"#),
            &format!(r#","parent":{first}"#),
        ),
    );
    add(
        "pageNumbers beside",
        misplaced(INSIDE),
        tool(
            "export_document",
            &format!(r#""project":{project},"name":"new""#),
            r#","pageNumbers":"2""#,
        ),
    );
    add(
        "pageId beside a read",
        misplaced(INSIDE),
        tool(
            "get_document_state",
            &format!(r#""project":{project}"#),
            &format!(r#","pageId":{last}"#),
        ),
    );

    // An object that no tool knows.
    for (name, inner) in [
        ("options", r#"{"dryRun":true}"#.to_owned()),
        ("options", r#"{"expectedVersion":999}"#.to_owned()),
        ("input", r#"{"dry_run":true}"#.to_owned()),
        ("target", format!(r#"{{"pageId":{last}}}"#)),
        ("target", format!(r#"{{"layerId":{}}}"#, at.second)),
    ] {
        let unknown = format!(r#""{name}":{inner}"#);
        let hint = match name {
            "options" => misplaced("`options`"),
            "input" => misplaced("`input`"),
            _ => misplaced("`target`"),
        };
        add(
            &format!("{unknown} inside"),
            hint,
            tool("move_layer", &format!("{go},{unknown}"), ""),
        );
        add(
            &format!("{unknown} beside"),
            hint,
            tool("move_layer", &go, &format!(",{unknown}")),
        );
        add(
            &format!("{unknown} beside params"),
            hint,
            message(
                &format!(r#""name":"move_layer","arguments":{{{go}}}"#),
                &format!(",{unknown}"),
            ),
        );
    }
    // The seven other names of a target, for a tool that reads them.
    let rect = format!(r#""project":{project},"shape":"rect","x":1,"y":1,"width":9,"height":9"#);
    add(
        "parent in options",
        misplaced("Put `parent`"),
        tool(
            "add_shape_layer",
            &format!(r#"{rect},"options":{{"parent":{first}}}"#),
            "",
        ),
    );
    add(
        "pageNumbers in options",
        misplaced("Put `pageNumbers`"),
        tool(
            "export_document",
            &format!(r#""project":{project},"name":"new","options":{{"pageNumbers":"2"}}"#),
            "",
        ),
    );
    // The wrong name in both places: the tool reads neither.
    add(
        "page_id inside and beside",
        misplaced("Put `pageId`"),
        tool(
            "update_canvas",
            &format!(r#"{canvas},"page_id":{last}"#),
            &format!(r#","page_id":{last}"#),
        ),
    );
    add(
        "Parent inside and beside params",
        misplaced("Put `parent`"),
        message(
            &format!(r#""name":"add_shape_layer","arguments":{{{rect},"Parent":{first}}}"#),
            &format!(r#","Parent":{first}"#),
        ),
    );
    add(
        "arguments in arguments",
        misplaced("`arguments`"),
        tool(
            "move_layer",
            &format!(r#"{go},"arguments":{{"dryRun":true}}"#),
            "",
        ),
    );
    add(
        "arguments beside params",
        misplaced("`arguments`"),
        message(
            &format!(r#""name":"move_layer","arguments":{{{go}}}"#),
            r#","arguments":{"dx":9}"#,
        ),
    );
    add(
        "a notification",
        Want::Silent,
        tool("move_layer", &go, r#","dryRun":true"#).replace(r#""id":7,"#, ""),
    );

    if let Some(other) = other {
        add(
            "Project inside and beside",
            misplaced("Put `project`"),
            tool(
                "update_canvas",
                &format!(r#""Project":{other},"width":33"#),
                &format!(r#","Project":{other}"#),
            ),
        );
        add(
            "project beside",
            misplaced(INSIDE),
            tool("move_layer", &go, &format!(r#","project":{other}"#)),
        );
        for guard in [r#""dryRun":true"#, r#""expectedVersion":999"#] {
            let named = format!(r#""project":{project}"#);
            let hint = if guard.contains("dryRun") {
                misplaced("has no dry run")
            } else {
                misplaced("does not check")
            };
            add(
                &format!("a delete, {guard} beside"),
                hint,
                tool("delete_project", &named, &format!(",{guard}")),
            );
            add(
                &format!("a delete, {guard} beside params"),
                hint,
                message(
                    &format!(r#""name":"delete_project","arguments":{{{named}}}"#),
                    &format!(",{guard}"),
                ),
            );
            add(
                &format!("a delete, {guard} in _meta"),
                hint,
                tool(
                    "delete_project",
                    &named,
                    &format!(r#","_meta":{{¤{guard}}}"#),
                ),
            );
            add(
                &format!("a delete, {guard} in options"),
                // It must not say to put it in `arguments`.
                hint,
                tool(
                    "delete_project",
                    &format!(r#"{named},"options":{{{guard}}}"#),
                    "",
                ),
            );
        }
        add(
            "a delete without arguments",
            misplaced(INSIDE),
            message(
                &format!(r#""name":"delete_project","project":{project},"dryRun":false"#),
                "",
            ),
        );
        for guard in [
            r#""dryRun":true"#,
            r#""expectedVersion":9"#,
            r#""expectedRevision":"1-a""#,
        ] {
            add(
                &format!("open_project, {guard}"),
                misplaced("open_project"),
                tool(
                    "open_project",
                    &format!(r#""project":{project},{guard}"#),
                    "",
                ),
            );
        }
        add(
            "open_project, another project beside",
            misplaced(INSIDE),
            tool(
                "open_project",
                &format!(r#""project":{other}"#),
                &format!(r#","project":{project}"#),
            ),
        );
        add(
            "a read, another project beside",
            misplaced(INSIDE),
            tool(
                "get_document_state",
                "",
                &format!(r#","project":{project}"#),
            ),
        );
    }
    cases
}

/// What clients send today, and data of a person with the same names.
fn must_stay(at: &Place) -> Vec<Case> {
    let Place {
        project,
        first,
        version,
        ..
    } = at;
    let mut cases: Vec<Case> = Vec::new();
    let mut add =
        |name: &str, want: Want, text: String| cases.push((format!("stays: {name}"), want, text));
    let go = format!(r#""project":{project},"layerId":{first},"dx":5,"dy":0"#);
    let own = format!(r#""project":{project},"layerId":{first}"#);

    for beside in [
        "",
        r#","_meta":{¤"progressToken":5}"#,
        r#","_meta":{¤"claudecode/toolUseId":"toolu_1","openai/session":{"dryRun":true},"threadId":"t"}"#,
        // A known limit: `_meta` belongs to the client.
        r#","_meta":{¤"project":"my-app"}"#,
        r#","task":null"#,
        r#","clientNote":"x","index":0,"id":"call_1","type":"function","status":"completed""#,
        r#","dryRun":false"#,
        r#","dryRun":null,"expectedVersion":null,"project":null,"pageId":null"#,
        r#","options":{"dryRun":false,"expectedVersion":null}"#,
        r#","context":{"tool":{"name":"x","expectedVersion":"1.17.10"}}"#,
    ] {
        add(
            &format!("beside arguments {beside}"),
            Want::Done,
            tool("move_layer", &go, beside),
        );
    }
    for after in [r#","_meta":{"a":1},"timeout":30"#, r#","dryRun":false"#] {
        add(
            &format!("beside params {after}"),
            Want::Done,
            message(
                &format!(r#""name":"move_layer","arguments":{{{go}}}"#),
                after,
            ),
        );
    }
    add(
        "the same guard and target two times",
        Want::Done,
        tool(
            "move_layer",
            &format!(r#"{go},"expectedVersion":{version}"#),
            &format!(r#","expectedVersion":{version},"project":{project},"layerId":{first}"#),
        ),
    );
    add(
        "the same dry run two times",
        Want::Read,
        tool(
            "move_layer",
            &format!(r#"{go},"dryRun":true"#),
            r#","dryRun":true"#,
        ),
    );
    for inside in [
        r#""options":{"dryRun":false,"expectedVersion":null}"#,
        r#""context":{"tool":{"name":"x","expectedVersion":"1.17.10"}}"#,
        r#""expectedRevision":null,"expectedPages":null"#,
        // Known limits.
        r#""options":[{"dryRun":true}]"#,
        r#""options":"{\"dryRun\":true}""#,
        r#""page_id":"page_x""#,
    ] {
        add(
            &format!("in arguments {inside}"),
            Want::Done,
            tool("move_layer", &format!("{go},{inside}"), ""),
        );
    }
    // `name` is beside `arguments` in each call: it is the name of the tool.
    add(
        "a new name",
        Want::Done,
        tool("rename_layer", &format!(r#"{own},"name":"Title""#), ""),
    );
    add(
        "no name for the layer",
        Want::Done,
        tool(
            "add_shape_layer",
            &format!(r#""project":{project},"shape":"rect","x":1,"y":1,"width":9,"height":9"#),
            "",
        ),
    );
    // The data of a person.
    add(
        "the value of a layer",
        Want::Done,
        tool(
            "set_layer_meta",
            &format!(
                r#"{own},"key":"assemblash.k","value":{{"dryRun":true,"expectedVersion":3,"project":"x","options":{{"dryRun":true}}}}"#
            ),
            "",
        ),
    );
    add(
        "a preset",
        Want::Done,
        tool(
            "define_preset",
            &format!(
                r#""project":{project},"name":"k","properties":{{"opacity":1,"x-own":{{"dryRun":true,"project":"q"}}}}"#
            ),
            "",
        ),
    );
    add(
        "the metadata of a new layer",
        Want::Done,
        tool(
            "insert_layer_tree",
            &format!(
                r##""project":{project},"layers":[{{"id":"x1","type":"shape","name":"n","transform":{{"x":0,"y":0,"width":5,"height":5}},"shape":{{"kind":"rect"}},"fill":"#000000","metadata":{{"dryRun":true,"expectedVersion":1}}}}]"##
            ),
            "",
        ),
    );
    add(
        "the name of a slot",
        Want::Done,
        tool(
            "define_slot",
            &format!(
                r#""project":{project},"layerId":{},"name":"dryRun","kind":"color""#,
                at.second
            ),
            "",
        ),
    );
    add(
        "equal names in a text",
        Want::Done,
        tool(
            "rename_layer",
            &format!(r#"{own},"name":"{{\"dryRun\":true,\"dryRun\":false}}""#),
            "",
        ),
    );
    add(
        "equal names in two operations",
        Want::Done,
        tool(
            "apply_operations",
            &format!(
                r#""project":{project},"label":"m","operations":[{{"op":"move","id":{first},"dx":5,"dy":0}},{{"op":"move","id":{first},"dx":5,"dy":0}}]"#
            ),
            "",
        ),
    );
    add(
        "names that differ in one letter",
        Want::Done,
        tool(
            "define_preset",
            &format!(r#""project":{project},"name":"k","Name":"K","properties":{{"opacity":1}}"#),
            "",
        ),
    );
    // A tool that only reads has nothing to protect.
    for (inside, beside) in [
        (r#","dryRun":true,"expected_version":9"#, ""),
        ("", r#","dryRun":true"#),
        ("", r#","_meta":{¤"expectedVersion":9}"#),
    ] {
        add(
            &format!("a read {inside}{beside}"),
            Want::Read,
            tool(
                "get_document_state",
                &format!(r#""project":{project}{inside}"#),
                beside,
            ),
        );
    }
    add(
        "a read, the same project beside",
        Want::Read,
        tool(
            "get_document_state",
            &format!(r#""project":{project}"#),
            &format!(r#","project":{project}"#),
        ),
    );
    add(
        "a read, a guard in an own object",
        Want::Read,
        tool(
            "get_document_state",
            &format!(r#""project":{project},"options":{{"dryRun":true}}"#),
            "",
        ),
    );
    for (inside, beside) in [
        (r#""clientContext":{"project":"my-app"}"#, ""),
        ("", r#","clientContext":{"project":"my-app","pageId":"x"}"#),
    ] {
        add(
            &format!("an own project of the client {inside}{beside}"),
            Want::Read,
            tool("list_capabilities", inside, beside),
        );
    }
    add(
        "the same dry run with another name",
        Want::Read,
        tool(
            "move_layer",
            &format!(r#"{go},"dryRun":true"#),
            r#","dry_run":true,"options":{"dryRun":true}"#,
        ),
    );
    add(
        "the same target in an own object",
        Want::Done,
        tool(
            "move_layer",
            &format!(r#"{go},"target":{{"layerId":{first}}}"#),
            &format!(r#","args":{{"project":{project}}}"#),
        ),
    );
    add(
        "a tool without `project`",
        Want::Read,
        tool("list_capabilities", "", r#","project":"my-app""#),
    );
    let deep = |depth: usize| format!("{}{}", "[".repeat(depth), "]".repeat(depth));
    for depth in [100, 120, 124] {
        add(
            &format!("{depth} levels"),
            Want::Done,
            tool("move_layer", &format!(r#"{go},"z":{}"#, deep(depth)), ""),
        );
    }
    cases
}

/// The texts that the reader of today refuses. The check gives no new way in.
fn unreadable(at: &Place) -> Vec<Case> {
    let Place { project, first, .. } = at;
    let go = format!(r#""project":{project},"layerId":{first},"dx":5,"dy":0"#);
    let deep = |depth: usize| format!("{}{}", "[".repeat(depth), "]".repeat(depth));
    let mut cases: Vec<Case> = Vec::new();
    for more in [
        r#","z":1e400"#.to_owned(),
        r#","\ud800":1"#.to_owned(),
        format!(r#","z":{}"#, deep(125)),
        format!(r#","z":{}"#, deep(126)),
        format!(r#","z":{}"#, deep(130)),
        // Equal names before and after the place that stops a reader.
        format!(r#","dryRun":true,"z":{},"dryRun":false"#, deep(130)),
    ] {
        let short: String = more.chars().take(24).collect();
        cases.push((
            format!("unreadable: {short}"),
            Want::Kept,
            tool("move_layer", &format!("{go}{more}"), ""),
        ));
    }
    let double = r#""dryRun":true,"dryRun":false"#;
    for text in ["", double] {
        let more = if text.is_empty() {
            String::new()
        } else {
            format!(",{text}")
        };
        cases.push((
            format!("unreadable: a list {text}"),
            Want::Kept,
            format!("[{}]", tool("move_layer", &format!("{go}{more}"), "")),
        ));
    }
    cases
}

/// Standard Base64, for one asset.
fn base64(bytes: &[u8]) -> String {
    const SIGNS: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut text = String::with_capacity(bytes.len().div_ceil(3) * 4);
    for three in bytes.chunks(3) {
        let part = |index: usize| u32::from(three.get(index).copied().unwrap_or(0));
        let all = part(0) << 16 | part(1) << 8 | part(2);
        for index in 0..4 {
            if index <= three.len() {
                text.push(char::from(SIGNS[(all >> (18 - 6 * index) & 63) as usize]));
            } else {
                text.push('=');
            }
        }
    }
    text
}

/// What is wrong with the answer, if something is.
fn fault(want: Want, status: u16, answers: &[Value], same: bool) -> Option<String> {
    let http = status != 0;
    let told = || {
        let text: String = format!("{answers:?}").chars().take(400).collect();
        format!("status {status}, same files {same}, {text}")
    };
    let right = match want {
        Want::Refused { id, code, hint } => {
            let id: Value = serde_json::from_str(id).unwrap();
            let one = answers.len() == 1 && (!http || status == 200);
            let text = answers
                .first()
                .and_then(|answer| answer["error"]["message"].as_str())
                .unwrap_or_default();
            same && one
                && answers[0]["id"] == id
                && answers[0]["error"]["code"] == json!(code)
                && text.contains("othing was changed")
                && text.contains(hint)
                // A name of the client can be very long.
                && text.len() < 600
        }
        Want::Done | Want::Read => {
            let ran = answers.len() == 1
                && answers[0].get("result").is_some()
                && answers[0]["result"]["isError"] != json!(true);
            ran && same == matches!(want, Want::Read)
        }
        Want::Kept => same && answers.iter().all(|answer| answer.get("result").is_none()),
        Want::Silent => same && answers.is_empty() && (!http || status == 202),
    };
    (!right).then(told)
}

/// One way that an agent has to the tools.
#[derive(Clone, Copy, PartialEq)]
enum Way {
    /// `mcp --workspace` without an editor.
    Local,
    /// `mcp --workspace` with a running editor.
    Relay,
    /// `mcp --project`.
    Project,
    /// `/mcp` of the editor.
    Endpoint,
}

/// Runs each case of `list` over one way, and says which ones are wrong.
fn check(way: Way, client: Client, list: fn(&Place) -> Vec<Case>) {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let projects = root.join("projects");
    let running = matches!(way, Way::Relay | Way::Endpoint).then(|| editor(&root));
    let single = way == Way::Project;
    let open = || match way {
        Way::Endpoint => Agent::http(&running.as_ref().unwrap().1, client),
        _ => Agent::stdio("--workspace", &root, client),
    };
    let mut agent = Some(open());
    let mut number = 0;
    let mut fresh = |agent: &mut Option<Agent>| {
        number += 1;
        let name = format!("p{number}");
        if !single {
            return place(agent.as_mut().unwrap(), &name, false);
        }
        // This server makes no project, so another one makes it first.
        agent.take().map(Agent::end);
        let mut maker = open();
        let at = place(&mut maker, &name, true);
        maker.end();
        *agent = Some(Agent::stdio("--project", &projects.join(&name), client));
        at
    };
    let mut at = fresh(&mut agent);
    let count = list(&at).len();
    let mut broken = Vec::new();
    for index in 0..count {
        let (name, want, text) = list(&at).swap_remove(index);
        if let Some(other) = &at.other {
            // A call that loses its project would work on this one.
            let other: Value = serde_json::from_str(other).unwrap();
            let agent = agent.as_mut().unwrap();
            agent.ok("open_project", json!({ "project": other }));
        }
        let before = files(&projects);
        let waits = !matches!(want, Want::Kept | Want::Silent);
        let line = finish(&text, client);
        let (status, answers) = agent.as_mut().unwrap().raw(line.as_bytes(), waits);
        let same = files(&projects) == before;
        if let Some(fault) = fault(want, status, &answers, same) {
            broken.push(format!("{name}: {fault}"));
        }
        // A call that did something must not hide the next one.
        if !same {
            at = fresh(&mut agent);
        }
    }
    agent.take().map(Agent::end);
    assert!(count > 5, "{count} cases");
    assert!(
        broken.is_empty(),
        "{} of {count} cases:\n{}",
        broken.len(),
        broken.join("\n")
    );
}

/// A test for each way and protocol, so that they run side by side.
macro_rules! ways {
    ($($list:ident { $($name:ident $way:ident $client:ident,)+ })+) => {
        $($(
            #[test]
            fn $name() {
                check(Way::$way, Client::$client, $list);
            }
        )+)+
    };
}

ways! {
    equal_names {
        equal_names_are_refused_without_an_editor Local Session,
        equal_names_are_refused_without_an_editor_2026 Local Each,
        equal_names_are_refused_by_the_relay Relay Session,
        equal_names_are_refused_by_the_relay_2026 Relay Each,
        equal_names_are_refused_with_one_project Project Session,
        equal_names_are_refused_with_one_project_2026 Project Each,
        equal_names_are_refused_by_the_endpoint Endpoint Session,
        equal_names_are_refused_by_the_endpoint_2026 Endpoint Each,
    }
    wrong_places {
        a_guard_in_a_wrong_place_is_refused_without_an_editor Local Session,
        a_guard_in_a_wrong_place_is_refused_without_an_editor_2026 Local Each,
        a_guard_in_a_wrong_place_is_refused_by_the_relay Relay Session,
        a_guard_in_a_wrong_place_is_refused_by_the_relay_2026 Relay Each,
        a_guard_in_a_wrong_place_is_refused_with_one_project Project Session,
        a_guard_in_a_wrong_place_is_refused_with_one_project_2026 Project Each,
        a_guard_in_a_wrong_place_is_refused_by_the_endpoint Endpoint Session,
        a_guard_in_a_wrong_place_is_refused_by_the_endpoint_2026 Endpoint Each,
    }
    must_stay {
        what_clients_send_today_works_without_an_editor Local Session,
        what_clients_send_today_works_without_an_editor_2026 Local Each,
        what_clients_send_today_works_through_the_relay Relay Session,
        what_clients_send_today_works_through_the_relay_2026 Relay Each,
        what_clients_send_today_works_with_one_project Project Session,
        what_clients_send_today_works_with_one_project_2026 Project Each,
        what_clients_send_today_works_at_the_endpoint Endpoint Session,
        what_clients_send_today_works_at_the_endpoint_2026 Endpoint Each,
    }
    unreadable {
        an_unreadable_message_changes_nothing_without_an_editor Local Session,
        an_unreadable_message_changes_nothing_through_the_relay Relay Session,
        an_unreadable_message_changes_nothing_with_one_project Project Session,
        an_unreadable_message_changes_nothing_at_the_endpoint Endpoint Session,
    }
}

/// The project `p` with one layer, without a server that holds it. Gives the
/// folder of the project and a call that moves the layer.
fn moved(root: &Path) -> (PathBuf, String) {
    let mut agent = Agent::stdio("--workspace", root, Client::Session);
    let at = place(&mut agent, "p", true);
    agent.end();
    let go = format!(
        r#""project":{},"layerId":{},"dx":5,"dy":0"#,
        at.project, at.first
    );
    (root.join("projects/p"), go)
}

/// The lines on stdio are bytes. What the reader did with them, it does now.
#[test]
fn the_bytes_of_a_line_stay_as_they_are() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (project, go) = moved(&root);
    let plain = tool("move_layer", &go, "").replace('§', "");
    let double = tool(
        "move_layer",
        &format!(r#"{go},"dryRun":true,"dryRun":false"#),
        "",
    )
    .replace('§', "");
    let large = |mebibytes: usize| {
        let more = "a".repeat(mebibytes * 1024 * 1024);
        tool("move_layer", &format!(r#"{go},"z":"{more}""#), "").replace('§', "")
    };
    let marked = |text: &str, marks: usize| format!("{}{text}", "\u{feff}".repeat(marks));
    let mut broken = [plain.as_bytes(), b"\n"].concat();
    let at = broken.iter().position(|byte| *byte == b'5').unwrap();
    broken[at] = 0xff;

    // The bytes, and whether they run in `--workspace` and in `--project`.
    let rows: Vec<(&str, Vec<u8>, bool, bool)> = vec![
        ("CR LF", format!("{plain}\r\n").into(), true, true),
        ("empty line", format!("\n{plain}\n").into(), true, true),
        (
            "a mark",
            format!("{}\n", marked(&plain, 1)).into(),
            false,
            true,
        ),
        (
            "two marks",
            format!("{}\n", marked(&plain, 2)).into(),
            false,
            false,
        ),
        (
            "a mark, equal names",
            format!("{}\n", marked(&double, 1)).into(),
            false,
            false,
        ),
        (
            "no line break, then the end",
            plain.clone().into(),
            true,
            false,
        ),
        ("the same, equal names", double.clone().into(), false, false),
        ("a byte that is no text", broken, false, false),
        ("15 MiB", format!("{}\n", large(15)).into(), true, true),
        ("17 MiB", format!("{}\n", large(17)).into(), false, false),
    ];
    let mut wrong = Vec::new();
    for (place, folder) in [("--workspace", &root), ("--project", &project)] {
        for (name, bytes, in_workspace, in_project) in &rows {
            let runs = if place == "--project" {
                in_project
            } else {
                in_workspace
            };
            let before = files(&project);
            let mut agent = Agent::stdio(place, folder, Client::Session);
            let Agent::Stdio { stdin, .. } = &mut agent else {
                unreachable!()
            };
            // The server can end at a byte that is no text.
            let _ = stdin.as_mut().unwrap().write_all(bytes);
            // It answers what it has, and ends without an error.
            let status = agent.end().unwrap();
            let changed = files(&project) != before;
            if changed != *runs || !status.success() {
                wrong.push(format!("{place} {name}: changed {changed}, {status}"));
            }
        }
    }
    assert!(wrong.is_empty(), "{}", wrong.join("\n"));
}

/// `mcp --project` goes on after a line that is no text.
#[test]
fn a_line_that_is_no_text_does_not_stop_the_server_of_one_project() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (project, _) = moved(&root);
    let mut agent = Agent::stdio("--project", &project, Client::Session);
    agent.write(b"{\"jsonrpc\":\"2.0\",\"id\":7,\"method\":\"\xff\"}");
    agent.ok("list_layers", json!({}));
    agent.end();
}

/// An answer of more than 5 MiB is on its way, the client reads slowly, and refusals
/// come. Each line is one complete message.
#[test]
fn a_refusal_never_cuts_an_answer_in_two() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (project, go) = moved(&root);
    for (place, folder) in [("--workspace", &root), ("--project", &project)] {
        let mut writer = Agent::stdio(place, folder, Client::Session);
        // The answer has the document two times.
        writer.ok(
            "add_shape_layer",
            json!({ "project": "p", "name": "x".repeat(3 * 1024 * 1024), "shape": "rect",
                    "x": 0.0, "y": 0.0, "width": 5.0, "height": 5.0 }),
        );
        writer.end();

        let (start, slow) = mpsc::channel();
        let mut agent = Agent::spawn((place, folder), Client::Session, Some(slow));
        let hello = json!({ "jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {
            "protocolVersion": "2025-06-18", "capabilities": {},
            "clientInfo": { "name": "raw-test", "version": "0" } } });
        agent.write(hello.to_string().as_bytes());
        agent.write(br#"{"jsonrpc":"2.0","method":"notifications/initialized"}"#);
        const ROUNDS: usize = 5;
        for round in 0..ROUNDS {
            let read = json!({ "jsonrpc": "2.0", "id": format!("read-{round}"),
                "method": "tools/call", "params": { "name": "get_document_state",
                "arguments": { "project": "p" } } });
            agent.write(read.to_string().as_bytes());
            for refused in 0..5 {
                let line = tool(
                    "move_layer",
                    &format!(r#"{go},"dryRun":true,"dryRun":false"#),
                    "",
                )
                .replace('§', "")
                .replace(r#""id":7"#, &format!(r#""id":"no-{round}-{refused}""#));
                agent.write(line.as_bytes());
            }
        }
        // The pipe is full now, and the server waits in the middle of a line.
        std::thread::sleep(Duration::from_millis(500));
        start.send(()).unwrap();
        let mut seen = std::collections::BTreeSet::new();
        // `next` refuses a line that is no message.
        for _ in 0..1 + ROUNDS * 6 {
            let answer = agent.next();
            let id = answer["id"].to_string();
            assert_eq!(id.contains("no-"), answer.get("error").is_some(), "{id}");
            let long = answer.to_string().len() > 5 * 1024 * 1024;
            assert_eq!(id.contains("read-"), long, "{id}");
            assert!(seen.insert(id), "two answers");
        }
        agent.end();
    }
}

/// The equal names of other messages are not a danger, and the client needs
/// these messages.
#[test]
fn equal_names_in_other_messages_stay() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (project, _) = moved(&root);
    for (place, folder) in [("--workspace", &root), ("--project", &project)] {
        let mut agent = Agent::spawn((place, folder), Client::Session, None);
        let hello = r#"{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{"x":1,"x":1},"clientInfo":{"name":"a","version":"0"}}}"#;
        let answer = agent.answer(hello, &json!(1));
        assert!(answer.get("result").is_some(), "{place}: {answer}");
        agent.write(br#"{"jsonrpc":"2.0","method":"notifications/initialized"}"#);
        agent.write(
            br#"{"jsonrpc":"2.0","method":"notifications/cancelled","params":{"requestId":99,"requestId":98}}"#,
        );
        // An answer of the client has no `method`.
        agent.write(br#"{"jsonrpc":"2.0","id":7,"result":{"roots":[],"roots":[]}}"#);
        let ping = r#"{"jsonrpc":"2.0","id":3,"method":"ping","params":{"a":1,"a":2}}"#;
        let answer = agent.answer(ping, &json!(3));
        assert!(answer.get("result").is_some(), "{place}: {answer}");
        agent.end();
    }
}

/// A refused call can be the first message. The client starts after it.
#[test]
fn a_refused_first_message_does_not_stop_the_start() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (project, go) = moved(&root);
    let first = tool("move_layer", &go, r#","dryRun":true"#).replace('§', "");
    let before = files(&project);
    for (place, folder) in [("--workspace", &root), ("--project", &project)] {
        let mut agent = Agent::spawn((place, folder), Client::Session, None);
        let answer = agent.answer(&first, &json!(7));
        let text = answer["error"]["message"].as_str().unwrap();
        assert!(text.contains(INSIDE), "{place}: {answer}");
        let mut agent = agent.started();
        agent.ok("list_layers", json!({ "project": "p" }));
        agent.end();
        assert!(files(&project) == before, "{place}");
    }
}

/// With one project, the name of another one gets the same answer beside
/// `arguments` as in them: nothing changes.
#[test]
fn another_project_beside_the_arguments_of_one_project_is_refused() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (project, go) = moved(&root);
    let bare = go.replace(r#""project":"p","#, "");
    let mut agent = Agent::stdio("--project", &project, Client::Session);
    let before = files(&project);
    let mut texts = Vec::new();
    for line in [
        tool("move_layer", &format!(r#""project":"my-app",{bare}"#), ""),
        tool("move_layer", &bare, r#","project":"my-app""#),
    ] {
        let answer = agent.answer(&line.replace('§', ""), &json!(7));
        texts.push(answer["error"]["message"].as_str().map(ToOwned::to_owned));
        assert!(files(&project) == before, "{line}: {answer}");
    }
    assert!(texts[0].is_some(), "{texts:?}");
    assert_eq!(texts[0], texts[1]);
    agent.end();
}

/// A refusal gives the id back as the client sent it, in the same way on each
/// path. With two ids, nobody can say which one, so it is `null`. An answer
/// without `id` is no answer that a client can read.
#[test]
fn a_refusal_gives_each_id_back() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (project, go) = moved(&root);
    let before = files(&project);
    let mut wrong = Vec::new();
    for way in ["--workspace", "--project", "/mcp"] {
        let running = (way == "/mcp").then(|| editor(&root));
        let mut agent = match (way, &running) {
            (_, Some((_, base))) => Agent::http(base, Client::Session),
            ("--project", _) => Agent::stdio(way, &project, Client::Session),
            _ => Agent::stdio(way, &root, Client::Session),
        };
        for (id, back) in [
            ("7", "7"),
            (r#""a""#, r#""a""#),
            ("null", "null"),
            (r#"6,"id":7"#, "null"),
            ("-3", "-3"),
            ("9223372036854775808", "9223372036854775808"),
            ("18446744073709551615", "18446744073709551615"),
            ("1.5", "1.5"),
            ("[1]", "[1]"),
        ] {
            for (kind, text) in [
                ("beside", tool("move_layer", &go, r#","dryRun":true"#)),
                (
                    "equal names",
                    tool(
                        "move_layer",
                        &format!(r#"{go},"dryRun":true,"dryRun":false"#),
                        "",
                    ),
                ),
            ] {
                let line = text
                    .replace('§', "")
                    .replace(r#""id":7"#, &format!(r#""id":{id}"#));
                let (_, answers) = agent.raw(line.as_bytes(), true);
                let got: Vec<_> = answers
                    .iter()
                    .map(|answer| answer.get("id").map(Value::to_string))
                    .collect();
                if got != [Some(back.to_owned())] || answers[0]["error"].is_null() {
                    wrong.push(format!("{way}, {kind}, id {id}: {got:?}"));
                }
            }
        }
        agent.end();
    }
    assert!(files(&project) == before);
    assert!(wrong.is_empty(), "{}", wrong.join("\n"));
}

/// The check reads a line as the server behind it does: one mark, and then
/// JSON with its four signs for a space. The server drops each other line, so
/// the check gives no answer to it.
#[test]
fn the_check_cuts_no_other_signs_than_the_reader() {
    let scratch = tempfile::tempdir().unwrap();
    let root = workspace(scratch.path());
    let (project, go) = moved(&root);
    let refused = tool("move_layer", &go, r#","dryRun":true"#).replace('§', "");
    let mark = "\u{feff}";
    let before = files(&project);
    let mut agent = Agent::stdio("--project", &project, Client::Session);
    let mut wrong = Vec::new();
    for (start, end, reads) in [
        (" \t\r", " \t\r", true),
        (mark, "", true),
        ("\u{feff} \t", "", true),
        (" \u{feff}", "", false),
        ("\u{feff}\u{feff}", "", false),
        ("\u{c}", "", false),
        ("", "\u{c}", false),
        ("\u{feff}\u{c}", "", false),
        ("\u{b}", "", false),
        ("\u{a0}", "", false),
    ] {
        let line = format!("{start}{refused}{end}");
        let (_, answers) = agent.raw(line.as_bytes(), reads);
        if answers.len() != usize::from(reads) {
            wrong.push(format!("{start:?} {end:?}: {answers:?}"));
        }
    }
    // A line with only such signs is no message.
    for line in ["", " ", "\u{c}", mark] {
        let (_, answers) = agent.raw(line.as_bytes(), false);
        assert!(answers.is_empty(), "{line:?}: {answers:?}");
    }
    agent.end();
    assert!(files(&project) == before);
    assert!(wrong.is_empty(), "{}", wrong.join("\n"));
}
