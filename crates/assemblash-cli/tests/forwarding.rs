//! A mutating command whose project is open in the editor goes to the
//! editor.
//!
//! The editor is the real `assemblash serve`. It holds the project lock once
//! it has opened the project. The CLI then sends its change to the editor's
//! HTTP API instead of failing with `projectLocked`, and prints what the
//! local run prints. `--no-forward` keeps the old refusal. A locked project
//! outside a workspace fails as before.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::io::{BufRead as _, Read as _, Write as _};
use std::net::TcpStream;
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Output, Stdio};

use serde_json::Value;

fn binary() -> &'static str {
    env!("CARGO_BIN_EXE_assemblash")
}

fn assemblash(args: &[&str]) -> Output {
    Command::new(binary())
        .args(args)
        .output()
        .expect("the binary runs")
}

#[track_caller]
fn succeeds(args: &[&str]) -> (String, String) {
    let output = assemblash(args);
    let stdout = String::from_utf8_lossy(&output.stdout).into_owned();
    let stderr = String::from_utf8_lossy(&output.stderr).into_owned();
    assert!(
        output.status.success(),
        "assemblash {args:?} failed: {stderr}"
    );
    (stdout, stderr)
}

#[track_caller]
fn fails(args: &[&str]) -> (String, String) {
    let output = assemblash(args);
    let stdout = String::from_utf8_lossy(&output.stdout).into_owned();
    let stderr = String::from_utf8_lossy(&output.stderr).into_owned();
    assert!(
        !output.status.success(),
        "assemblash {args:?} succeeded: {stdout}"
    );
    (stdout, stderr)
}

/// One `GET`, read to the end of its body.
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

/// `assemblash serve` on a free loopback port. Killed when dropped.
struct Editor {
    child: Child,
    url: String,
}

impl Editor {
    fn start(workspace: &Path) -> Self {
        let mut child = Command::new(binary())
            .args(["serve", "--port", "0", "--workspace"])
            .arg(workspace)
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .expect("the server starts");
        let mut stdout = std::io::BufReader::new(child.stdout.take().expect("stdout"));
        let mut url = String::new();
        stdout.read_line(&mut url).expect("the server prints a url");
        std::thread::spawn(move || {
            let mut sink = Vec::new();
            let _ = stdout.read_to_end(&mut sink);
        });
        Self {
            child,
            url: url.trim().to_owned(),
        }
    }

    fn document(&self, id: &str) -> Value {
        get(&format!("{}/api/projects/{id}/document", self.url))
    }
}

impl Drop for Editor {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

/// A workspace with one project `demo`, and the project directory.
fn workspace(scratch: &Path) -> (PathBuf, PathBuf) {
    let workspace = scratch.join("data");
    succeeds(&["workspace", "--workspace", workspace.to_str().unwrap()]);
    let project = workspace.join("projects").join("demo");
    succeeds(&[
        "new",
        project.to_str().unwrap(),
        "--width",
        "400",
        "--height",
        "300",
    ]);
    (workspace, project)
}

fn layer_ids(document: &Value) -> Vec<String> {
    document["layers"]
        .as_array()
        .expect("a layer list")
        .iter()
        .map(|layer| layer["id"].as_str().unwrap().to_owned())
        .collect()
}

fn layer<'a>(document: &'a Value, id: &str) -> &'a Value {
    document["layers"]
        .as_array()
        .unwrap()
        .iter()
        .find(|layer| layer["id"] == id)
        .unwrap_or_else(|| panic!("no layer {id} in {document}"))
}

#[test]
fn a_change_to_a_project_open_in_the_editor_is_made_there() {
    let scratch = tempfile::tempdir().unwrap();
    let (workspace, project) = workspace(scratch.path());
    let editor = Editor::start(&workspace);

    // The editor opens the project and holds its lock.
    let before = editor.document("demo");
    assert!(layer_ids(&before).is_empty());
    assert!(
        project.join(".assemblash-lock").is_file(),
        "the editor holds the lock"
    );
    let path = project.to_str().unwrap();

    // add-rect: the new layer id on stdout, one line on stderr.
    let (stdout, stderr) = succeeds(&[
        "add-rect", path, "--x", "10", "--y", "20", "--width", "50", "--height", "40",
    ]);
    let id = stdout.trim().to_owned();
    assert_eq!(stdout.lines().count(), 1, "{stdout}");
    assert!(
        stderr.contains(&format!(
            "is open in the editor at {}; the change is sent there",
            editor.url
        )),
        "{stderr}"
    );
    let document = editor.document("demo");
    assert_eq!(layer_ids(&document), [id.as_str()]);
    assert_eq!(layer(&document, &id)["transform"]["x"], 10.0);

    // set: the changed id on stdout.
    let (stdout, _) = succeeds(&["set", path, "--layer", &id, "--x", "99"]);
    assert_eq!(stdout.trim(), id);
    assert_eq!(layer(&editor.document("demo"), &id)["transform"]["x"], 99.0);

    // A stale --expect-version is refused by the editor, as it is here.
    let version = editor.document("demo")["version"].as_u64().unwrap();
    let (_, stderr) = fails(&[
        "set",
        path,
        "--layer",
        &id,
        "--x",
        "5",
        "--expect-version",
        &(version - 1).to_string(),
    ]);
    assert!(stderr.contains("document has moved on"), "{stderr}");

    // undo twice: the move, then the layer.
    let (stdout, _) = succeeds(&["undo", path]);
    assert!(!stdout.trim().is_empty(), "a transaction id");
    assert_eq!(layer(&editor.document("demo"), &id)["transform"]["x"], 10.0);
    succeeds(&["undo", path]);
    assert!(layer_ids(&editor.document("demo")).is_empty());
    succeeds(&["redo", path]);
    assert_eq!(layer_ids(&editor.document("demo")), [id.as_str()]);

    // A slot, and a slot update that reads the document first.
    let (stdout, _) = succeeds(&[
        "slot", "define", path, "--name", "box", "--layer", &id, "--kind", "color",
    ]);
    assert_eq!(stdout.trim(), "box");
    let (stdout, _) = succeeds(&["slot", "update", path, "box", "--rename", "panel"]);
    assert_eq!(stdout.trim(), "panel");
    assert_eq!(editor.document("demo")["slots"][0]["name"], "panel");
    succeeds(&["undo", path]);
    succeeds(&["undo", path]);
    assert_eq!(layer_ids(&editor.document("demo")), [id.as_str()]);

    // A generated layer goes there too, with the same output.
    let (stdout, _) = succeeds(&["add-qr", path, "--data", "forwarded"]);
    let (qr, hash) = stdout.trim().split_once('\t').expect("layer and hash");
    assert!(hash.starts_with("sha256:"), "{stdout}");
    assert_eq!(
        layer_ids(&editor.document("demo")),
        [id.clone(), qr.to_owned()]
    );

    // An SVG import: the asset goes to the editor, the report is printed here.
    let svg = scratch.path().join("mark.svg");
    std::fs::write(
        &svg,
        r#"<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><script>alert(1)</script><rect width="10" height="10"/></svg>"#,
    )
    .unwrap();
    let (stdout, stderr) = succeeds(&["add-svg", path, svg.to_str().unwrap()]);
    assert!(
        stderr.contains("removed unsafe elements: script"),
        "{stderr}"
    );
    let document = editor.document("demo");
    let svg_layer = layer(&document, stdout.trim());
    let asset = svg_layer["asset"].as_str().expect("an asset id");
    assert!(
        document["assets"]
            .as_array()
            .unwrap()
            .iter()
            .any(|entry| entry["id"] == asset),
        "{document}"
    );

    // A generated layer placed at --x/--y without a size stays here, with a
    // hint: the editor would place it at the origin.
    let (_, stderr) = fails(&["add-qr", path, "--data", "local", "--x", "5", "--y", "5"]);
    assert!(stderr.contains("(projectLocked)"), "{stderr}");
    assert!(
        stderr.contains("this command cannot go to the editor"),
        "{stderr}"
    );

    // --no-forward: today's refusal, and nothing changes.
    let count = layer_ids(&editor.document("demo")).len();
    let (stdout, stderr) = fails(&["--no-forward", "add-rect", path]);
    assert!(stdout.is_empty(), "{stdout}");
    assert!(
        stderr.contains("project is open in another process"),
        "{stderr}"
    );
    assert!(stderr.contains("(projectLocked)"), "{stderr}");
    assert!(stderr.contains("--no-forward"), "{stderr}");
    assert!(!stderr.contains("the change is sent there"), "{stderr}");
    // The flag is global: after the subcommand works too.
    fails(&["add-rect", path, "--no-forward"]);
    assert_eq!(layer_ids(&editor.document("demo")).len(), count);
}

#[test]
fn a_locked_project_outside_a_workspace_fails_as_before() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("loose");
    let path = project.to_str().unwrap();
    succeeds(&["new", path]);
    // Another live process holds it: this test's own pid, with no host, is
    // treated as alive.
    std::fs::write(
        project.join(".assemblash-lock"),
        format!("{{\"pid\":{}}}", std::process::id()),
    )
    .unwrap();

    let (stdout, stderr) = fails(&["add-rect", path]);
    assert!(stdout.is_empty(), "{stdout}");
    assert!(
        stderr.contains("project is open in another process"),
        "{stderr}"
    );
    assert!(
        !stderr.contains("projectLocked"),
        "unchanged text: {stderr}"
    );
    assert!(!stderr.contains("editor at"), "{stderr}");
    let document: Value =
        serde_json::from_str(&std::fs::read_to_string(project.join("document.json")).unwrap())
            .unwrap();
    assert!(layer_ids(&document).is_empty());
}
