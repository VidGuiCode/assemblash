//! A project this build cannot read is left out of every list, and standard
//! error says so, once.
//!
//! The case is the one users met: a newer build wrote a document that this
//! build cannot read. The lists leave it out; before 1.15.1 they did so in
//! silence, and the project looked deleted. Both list paths run through the
//! shipped binary: `GET /api/projects` from `serve`, and MCP `list_projects`
//! from `assemblash mcp` over stdio, where standard output is the protocol
//! and must stay clean.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::io::{BufRead as _, Read as _, Write as _};
use std::net::TcpStream;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};

use serde_json::{json, Value};

fn binary() -> &'static str {
    env!("CARGO_BIN_EXE_assemblash")
}

#[track_caller]
fn run(args: &[&str]) {
    let output = Command::new(binary())
        .args(args)
        .output()
        .expect("the binary runs");
    assert!(
        output.status.success(),
        "assemblash {args:?} failed: {}",
        String::from_utf8_lossy(&output.stderr)
    );
}

/// A workspace with a readable project `kept` and a project `future` whose
/// document has a layer type this build does not know.
fn workspace(scratch: &Path) -> PathBuf {
    let workspace = scratch.join("data");
    run(&["workspace", "--workspace", workspace.to_str().unwrap()]);
    for name in ["kept", "future"] {
        let project = workspace.join("projects").join(name);
        run(&[
            "new",
            project.to_str().unwrap(),
            "--width",
            "200",
            "--height",
            "100",
        ]);
    }
    let source = workspace
        .join("projects")
        .join("future")
        .join("document.json");
    let mut document: Value =
        serde_json::from_str(&std::fs::read_to_string(&source).unwrap()).unwrap();
    document["layers"]
        .as_array_mut()
        .expect("a layer list")
        .push(json!({ "id": "later", "type": "hologram", "name": "From a newer build" }));
    std::fs::write(&source, serde_json::to_string_pretty(&document).unwrap()).unwrap();
    workspace
}

/// The lines of `stderr` that report a project left out of a list.
fn warnings(stderr: &str) -> Vec<&str> {
    stderr
        .lines()
        .filter(|line| line.starts_with("warning: project "))
        .collect()
}

#[track_caller]
fn assert_one_warning_for_future(stderr: &str) {
    let lines = warnings(stderr);
    assert_eq!(lines.len(), 1, "one line for two lists: {stderr}");
    assert!(
        lines[0].starts_with("warning: project future is not listed: "),
        "{stderr}"
    );
    assert!(
        lines[0].ends_with("it may have been written by a newer Assemblash"),
        "{stderr}"
    );
}

/// One `GET`, read to the end of its body and no further.
fn get(url: &str) -> Value {
    let rest = url.strip_prefix("http://").expect("an http url");
    let (authority, path) = rest.split_at(rest.find('/').expect("a path"));
    let mut stream = TcpStream::connect(authority).expect("connect");
    write!(
        stream,
        "GET {path} HTTP/1.1\r\nHost: {authority}\r\nConnection: close\r\n\r\n"
    )
    .expect("write");
    let mut reader = std::io::BufReader::new(stream);
    let mut status = String::new();
    reader.read_line(&mut status).expect("status line");
    assert!(status.contains(" 200 "), "{status}");
    let mut length = None;
    loop {
        let mut header = String::new();
        reader.read_line(&mut header).expect("header");
        let header = header.trim();
        if header.is_empty() {
            break;
        }
        if let Some((name, value)) = header.split_once(':') {
            if name.eq_ignore_ascii_case("content-length") {
                length = value.trim().parse::<usize>().ok();
            }
        }
    }
    let mut body = vec![0; length.expect("a content length")];
    reader.read_exact(&mut body).expect("body");
    serde_json::from_slice(&body).expect("a JSON body")
}

/// The `unreadable` field names `future` and gives the load error (1.16.0).
#[track_caller]
fn assert_unreadable_is_future(list: &Value) {
    let unreadable = list["unreadable"].as_array().expect("an unreadable list");
    assert_eq!(unreadable.len(), 1, "{list}");
    assert_eq!(unreadable[0]["id"], "future", "{list}");
    let reason = unreadable[0]["reason"].as_str().expect("a reason");
    assert!(
        reason.ends_with("it may have been written by a newer Assemblash"),
        "{reason}"
    );
}

fn ids(list: &Value) -> Vec<String> {
    list["projects"]
        .as_array()
        .expect("a project list")
        .iter()
        .map(|project| project["id"].as_str().unwrap().to_owned())
        .collect()
}

#[test]
fn the_http_list_leaves_it_out_and_says_so_once() {
    let scratch = tempfile::tempdir().unwrap();
    let workspace = workspace(scratch.path());
    let log = scratch.path().join("serve.stderr");

    let mut child = Command::new(binary())
        .args(["serve", "--port", "0", "--workspace"])
        .arg(&workspace)
        .stdout(Stdio::piped())
        .stderr(std::fs::File::create(&log).unwrap())
        .spawn()
        .expect("the server starts");
    let mut stdout = std::io::BufReader::new(child.stdout.take().expect("stdout"));
    let mut url = String::new();
    stdout.read_line(&mut url).expect("the server prints a url");
    let url = url.trim().to_owned();
    std::thread::spawn(move || {
        let mut sink = Vec::new();
        let _ = stdout.read_to_end(&mut sink);
    });

    let first = get(&format!("{url}/api/projects"));
    let second = get(&format!("{url}/api/projects"));
    let recent = get(&format!("{url}/api/projects/recent"));
    let searched = get(&format!("{url}/api/projects?query=kep"));
    let version = get(&format!("{url}/api/version"));
    let _ = child.kill();
    let _ = child.wait();

    assert_eq!(ids(&first), ["kept"]);
    assert_eq!(ids(&second), ["kept"]);
    assert_unreadable_is_future(&first);
    assert_unreadable_is_future(&second);
    assert_unreadable_is_future(&recent);
    // A search that does not match the id leaves it out of `unreadable` too.
    assert_eq!(searched["unreadable"], json!([]));
    // DEF-36: the server says which program runs.
    let executable = version["executable"].as_str().expect("an executable path");
    assert_eq!(
        std::fs::canonicalize(executable).unwrap(),
        std::fs::canonicalize(binary()).unwrap()
    );
    assert_one_warning_for_future(&std::fs::read_to_string(&log).unwrap());
}

#[test]
fn the_mcp_list_leaves_it_out_and_says_so_once_on_stderr() {
    let scratch = tempfile::tempdir().unwrap();
    let workspace = workspace(scratch.path());

    let mut child = Command::new(binary())
        .args(["mcp", "--workspace"])
        .arg(&workspace)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .expect("the MCP server starts");
    let mut input = child.stdin.take().expect("stdin");
    let mut output = std::io::BufReader::new(child.stdout.take().expect("stdout"));
    let mut send = |value: Value| {
        writeln!(input, "{value}").expect("write");
        input.flush().expect("flush");
    };
    let mut receive = || loop {
        let mut line = String::new();
        let read = output.read_line(&mut line).expect("read");
        assert!(read > 0, "the server closed the connection");
        if !line.trim().is_empty() {
            // Standard output is the protocol: every line is JSON-RPC.
            return serde_json::from_str::<Value>(&line)
                .unwrap_or_else(|error| panic!("not JSON-RPC ({error}): {line}"));
        }
    };

    send(json!({
        "jsonrpc": "2.0", "id": 1, "method": "initialize",
        "params": {
            "protocolVersion": "2025-06-18",
            "capabilities": {},
            "clientInfo": { "name": "unlisted projects test", "version": "1.0.0" }
        }
    }));
    receive();
    send(json!({ "jsonrpc": "2.0", "method": "notifications/initialized" }));
    let mut lists = Vec::new();
    for id in [2, 3] {
        send(json!({
            "jsonrpc": "2.0", "id": id, "method": "tools/call",
            "params": { "name": "list_projects", "arguments": {} }
        }));
        let answer = receive();
        assert!(answer.get("error").is_none(), "{answer}");
        lists.push(answer["result"]["structuredContent"].clone());
    }
    drop(input);
    let finished = child.wait_with_output().expect("the server exits");
    assert!(finished.status.success());

    for list in &lists {
        assert_eq!(ids(list), ["kept"]);
        assert_unreadable_is_future(list);
    }
    assert_one_warning_for_future(&String::from_utf8_lossy(&finished.stderr));
}
