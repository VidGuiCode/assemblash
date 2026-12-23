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
fn a_local_write_notifies_home_without_opening_a_closed_project() {
    let scratch = tempfile::tempdir().unwrap();
    let (workspace, project) = workspace(scratch.path());
    let token = "closed-project-gallery-test-token";
    std::fs::write(
        workspace.join(assemblash_core::workspace::CONFIG_FILE),
        format!("open-browser = false\ntoken = \"{token}\"\n"),
    )
    .unwrap();
    let editor = Editor::start(&workspace);
    let agent: ureq::Agent = ureq::Agent::config_builder()
        .timeout_global(Some(std::time::Duration::from_secs(10)))
        .http_status_as_error(false)
        .build()
        .into();
    let event = |after: Option<&str>| {
        let mut request = agent
            .get(format!("{}/api/events", editor.url))
            .header("Authorization", format!("Bearer {token}"));
        if let Some(after) = after {
            request = request.header("Last-Event-ID", after);
        }
        let mut response = request.call().unwrap();
        assert_eq!(response.status(), 200);
        let reader = std::io::BufReader::new(response.body_mut().as_reader());
        let mut cursor = String::new();
        for line in reader.lines() {
            let line = line.unwrap();
            if let Some(id) = line.strip_prefix("id:") {
                cursor = id.trim().to_owned();
            }
            if let Some(data) = line.strip_prefix("data:") {
                assert!(!cursor.is_empty());
                return (cursor, serde_json::from_str::<Value>(data).unwrap());
            }
        }
        panic!("no event")
    };
    let (start, snapshot) = event(None);
    assert_eq!(snapshot["type"], "snapshot");
    let hint = format!("{}/api/workspace-changed", editor.url);
    assert_eq!(
        agent
            .post(&hint)
            .header("Content-Type", "application/json")
            .send("{}")
            .unwrap()
            .status(),
        401
    );
    let path = project.to_str().unwrap();
    succeeds(&["--no-forward", "add-rect", path]);
    fails(&["new", path]);
    assert_eq!(event(None).0, start, "no hint for an opt-out or a refusal");
    succeeds(&["add-rect", path]);
    let (after, change) = event(Some(&start));
    assert_eq!(change, serde_json::json!({"type": "workspace"}));
    assert!(!project.join(".assemblash-lock").exists());
    let other = workspace.join("projects/other");
    succeeds(&["new", other.to_str().unwrap()]);
    assert_eq!(event(Some(&after)).1, change);
    assert!(!other.join(".assemblash-lock").exists());
    assert_eq!(event(None).1["activity"], serde_json::json!([]));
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
    let activity = get(&format!("{}/api/activity", editor.url));
    let edits = activity["activity"].as_array().unwrap();
    assert_eq!(edits.len(), 5, "a refused change adds no activity");
    assert!(edits.iter().all(|entry| {
        entry["source"] == "cli" && entry["actor"]["kind"] == "human" && entry["project"] == "demo"
    }));
    assert_eq!(edits[0]["operation"], "create");
    assert_eq!(edits[0]["created"][0], id);
    assert_eq!(edits[2]["operation"], "undo");
    assert_eq!(edits[4]["operation"], "redo");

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

/// `GET` with a bearer token, for an editor that requires the workspace token.
fn get_with_token(url: &str, token: &str) -> Value {
    let rest = url.strip_prefix("http://").expect("an http url");
    let (authority, path) = rest.split_at(rest.find('/').expect("a path"));
    let mut stream = TcpStream::connect(authority).expect("connect");
    write!(
        stream,
        "GET {path} HTTP/1.1\r\nHost: {authority}\r\nAuthorization: Bearer {token}\r\n\
         Connection: close\r\n\r\n"
    )
    .expect("write");
    let mut raw = Vec::new();
    stream.read_to_end(&mut raw).expect("read");
    let split = raw
        .windows(4)
        .position(|window| window == b"\r\n\r\n")
        .expect("headers end");
    let head = String::from_utf8_lossy(&raw[..split]);
    assert!(head.starts_with("HTTP/1.1 200"), "{head}");
    serde_json::from_slice(&raw[split + 4..]).expect("a JSON body")
}

/// A 4 × 3 RGBA PNG, for `add-image`.
fn png_file(path: &Path) {
    let file = std::fs::File::create(path).unwrap();
    let mut encoder = png::Encoder::new(std::io::BufWriter::new(file), 4, 3);
    encoder.set_color(png::ColorType::Rgba);
    encoder.set_depth(png::BitDepth::Eight);
    let mut writer = encoder.write_header().unwrap();
    writer.write_image_data(&[180u8; 4 * 3 * 4]).unwrap();
}

/// A command with no font option and no `ASSEMBLASH_FONT_STORE`, so a
/// generated layer goes to the editor and is drawn with its fonts.
#[track_caller]
fn succeeds_without_font_store(args: &[&str]) -> (String, String) {
    let output = Command::new(binary())
        .args(args)
        .env_remove("ASSEMBLASH_FONT_STORE")
        .output()
        .expect("the binary runs");
    let stdout = String::from_utf8_lossy(&output.stdout).into_owned();
    let stderr = String::from_utf8_lossy(&output.stderr).into_owned();
    assert!(
        output.status.success(),
        "assemblash {args:?} failed: {stderr}"
    );
    (stdout, stderr)
}

/// The other commands that go to the editor: an image import, a chart and a
/// table from CSV, regenerate, canvas set, presets, and the layout commands.
#[test]
fn a_project_with_a_space_and_an_accent_in_its_name_is_changed_in_the_editor() {
    let scratch = tempfile::tempdir().unwrap();
    let (workspace, project) = workspace(scratch.path());
    let named = project.with_file_name("Solo ün 50%");
    std::fs::rename(&project, &named).unwrap();
    let editor = Editor::start(&workspace);
    editor.document("Solo%20%C3%BCn%2050%25");
    assert!(named.join(".assemblash-lock").is_file());
    let (_, stderr) = succeeds(&[
        "add-rect",
        named.to_str().unwrap(),
        "--width",
        "50",
        "--height",
        "40",
    ]);
    assert!(
        stderr.contains("the change is sent there"),
        "not forwarded: {stderr}"
    );
    let document = editor.document("Solo%20%C3%BCn%2050%25");
    assert_eq!(document["layers"].as_array().map(Vec::len), Some(1));
}

#[test]
fn the_other_forwarded_commands_change_the_project_in_the_editor() {
    let scratch = tempfile::tempdir().unwrap();
    let (workspace, project) = workspace(scratch.path());
    // The editor draws generated labels with the workspace's own fonts.
    let fonts = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
    succeeds(&[
        "font",
        "add",
        fonts.to_str().unwrap(),
        "--license",
        "OFL-1.1",
        "--font-store",
        workspace.join("fonts").to_str().unwrap(),
    ]);
    let editor = Editor::start(&workspace);
    editor.document("demo");
    assert!(project.join(".assemblash-lock").is_file());
    let path = project.to_str().unwrap();
    let sent = |stderr: &str| {
        assert!(
            stderr.contains("the change is sent there"),
            "not forwarded: {stderr}"
        );
    };

    // add-image: the raster goes to the editor's asset store.
    let image = scratch.path().join("dot.png");
    png_file(&image);
    let (stdout, stderr) = succeeds(&[
        "add-image",
        path,
        image.to_str().unwrap(),
        "--x",
        "0",
        "--y",
        "0",
        "--width",
        "40",
        "--height",
        "30",
    ]);
    sent(&stderr);
    let document = editor.document("demo");
    let image_layer = layer(&document, stdout.trim());
    assert_eq!(image_layer["type"], "image", "{image_layer}");
    let asset = document["assets"]
        .as_array()
        .unwrap()
        .iter()
        .find(|entry| entry["id"] == image_layer["asset"])
        .expect("the asset is registered");
    assert_eq!(asset["width"], 4);
    assert_eq!(asset["height"], 3);

    // A chart and a table from CSV, then regenerate the chart as a line.
    let csv = scratch.path().join("data.csv");
    std::fs::write(&csv, "Month,Sales\nJan,3\nFeb,5\nMar,4\n").unwrap();
    let (stdout, stderr) = succeeds_without_font_store(&[
        "add-chart",
        path,
        "--csv",
        csv.to_str().unwrap(),
        "--type",
        "bar",
        "--x",
        "0",
        "--y",
        "40",
        "--width",
        "200",
        "--height",
        "120",
    ]);
    sent(&stderr);
    let (chart, chart_hash) = stdout.trim().split_once('\t').expect("layer and hash");
    assert!(chart_hash.starts_with("sha256:"), "{stdout}");
    let (stdout, stderr) = succeeds_without_font_store(&[
        "add-table",
        path,
        "--csv",
        csv.to_str().unwrap(),
        "--x",
        "200",
        "--y",
        "40",
        "--width",
        "160",
        "--height",
        "100",
    ]);
    sent(&stderr);
    let (table, _) = stdout.trim().split_once('\t').expect("layer and hash");
    let (stdout, stderr) =
        succeeds_without_font_store(&["regenerate", path, chart, "--type", "line"]);
    sent(&stderr);
    let (regenerated, line_hash) = stdout.trim().split_once('\t').expect("layer and hash");
    assert_eq!(regenerated, chart);
    assert_ne!(line_hash, chart_hash, "a line chart is another picture");
    let document = editor.document("demo");
    assert_eq!(layer(&document, table)["type"], "svg");
    let snapshot = get(&format!("{}/api/activity", editor.url));
    let last = snapshot["activity"].as_array().unwrap().last().unwrap();
    assert_eq!(last["source"], "cli");
    assert_eq!(last["changed"][0], chart);
    let ids = layer_ids(&document);
    assert!(ids.contains(&chart.to_owned()) && ids.contains(&table.to_owned()));

    // canvas set.
    let (_, stderr) = succeeds(&["canvas", "set", path, "--background", "#ff8800"]);
    sent(&stderr);
    assert_eq!(editor.document("demo")["canvas"]["background"], "#ff8800");

    // Presets: define, apply, delete.
    let (_, stderr) = succeeds(&[
        "preset",
        "define",
        path,
        "--name",
        "faded",
        "--properties",
        r#"{"opacity":0.5}"#,
    ]);
    sent(&stderr);
    let image_id = image_layer["id"].as_str().unwrap().to_owned();
    let (_, stderr) = succeeds(&[
        "preset", "apply", path, "--preset", "faded", "--layer", &image_id,
    ]);
    sent(&stderr);
    assert_eq!(layer(&editor.document("demo"), &image_id)["opacity"], 0.5);
    let (_, stderr) = succeeds(&["preset", "delete", path, "faded"]);
    sent(&stderr);
    assert!(editor.document("demo")["presets"]
        .as_array()
        .is_none_or(Vec::is_empty));

    // The layout commands. Three boxes in a row, then move them about.
    let boxes: Vec<String> = [("10", "200"), ("120", "230"), ("300", "210")]
        .iter()
        .map(|(x, y)| {
            let (stdout, _) = succeeds(&[
                "add-rect", path, "--x", x, "--y", y, "--width", "40", "--height", "20",
            ]);
            stdout.trim().to_owned()
        })
        .collect();
    let all = boxes.join(",");
    let x = |id: &str| layer(&editor.document("demo"), id)["transform"]["x"].clone();
    let y = |id: &str| layer(&editor.document("demo"), id)["transform"]["y"].clone();

    let (_, stderr) = succeeds(&["align", path, "--layer", &all, "--edge", "top"]);
    sent(&stderr);
    for id in &boxes {
        assert_eq!(y(id), 200.0, "align top");
    }
    let (_, stderr) = succeeds(&["distribute", path, "--layer", &all, "--axis", "horizontal"]);
    sent(&stderr);
    // Gaps of 105 between the boxes: 10, 155, 300.
    assert_eq!(x(&boxes[1]), 155.0, "distribute");
    let (_, stderr) = succeeds(&["center", path, "--layer", &boxes[0], "--axis", "horizontal"]);
    sent(&stderr);
    assert_eq!(x(&boxes[0]), 180.0, "centre on a 400 wide canvas");
    let (_, stderr) = succeeds(&["snap", path, "--layer", &boxes[2], "--edge", "left"]);
    sent(&stderr);
    assert_eq!(x(&boxes[2]), 0.0, "snap to the canvas left edge");
}

/// An editor that requires the workspace token: the CLI finds it with the
/// token and sends the change with it.
#[test]
fn a_change_goes_to_an_editor_that_requires_the_token() {
    let scratch = tempfile::tempdir().unwrap();
    let (workspace, project) = workspace(scratch.path());
    let token = "forwarding-test-token-with-enough-length";
    std::fs::write(
        workspace.join(assemblash_core::workspace::CONFIG_FILE),
        format!("open-browser = false\ntoken = \"{token}\"\n"),
    )
    .unwrap();
    let editor = Editor::start(&workspace);
    let url = format!("{}/api/projects/demo/document", editor.url);
    get_with_token(&url, token);
    assert!(project.join(".assemblash-lock").is_file());

    let (stdout, stderr) = succeeds(&[
        "add-rect",
        project.to_str().unwrap(),
        "--actor",
        "script",
        "--actor-name",
        "build card",
    ]);
    assert!(stderr.contains("the change is sent there"), "{stderr}");
    assert_eq!(layer_ids(&get_with_token(&url, token)), [stdout.trim()]);
    let snapshot = get_with_token(&format!("{}/api/activity", editor.url), token);
    assert_eq!(snapshot["activity"][0]["source"], "cli");
    assert_eq!(snapshot["activity"][0]["actor"]["kind"], "script");
    assert_eq!(snapshot["activity"][0]["actor"]["detail"], "build card");
    assert!(!snapshot.to_string().contains(token));
}

#[test]
fn page_commands_and_the_page_option_go_to_the_editor() {
    let scratch = tempfile::tempdir().unwrap();
    let (workspace, project) = workspace(scratch.path());
    let editor = Editor::start(&workspace);
    editor.document("demo");
    let path = project.to_str().unwrap();

    let (stdout, stderr) = succeeds(&["page", "add", path]);
    assert!(stderr.contains("the change is sent there"), "{stderr}");
    let page = stdout.trim().to_owned();
    let pages = get(&format!("{}/api/projects/demo/pages", editor.url));
    assert_eq!(pages["pages"][1]["pageId"], page.as_str());
    assert_eq!(pages["pages"][1]["width"], 400.0);

    let image = scratch.path().join("dot.png");
    png_file(&image);
    let (stdout, _) = succeeds(&["page", "add-images", path, image.to_str().unwrap()]);
    assert_eq!(stdout.lines().count(), 1);

    let (stdout, _) = succeeds(&[
        "add-rect", path, "--x", "1", "--y", "1", "--width", "5", "--height", "5", "--page", &page,
    ]);
    let layer = stdout.trim().to_owned();
    let on_page = get(&format!(
        "{}/api/projects/demo/document?pageId={page}",
        editor.url
    ));
    assert_eq!(layer_ids(&on_page), vec![layer]);
    assert!(layer_ids(&editor.document("demo")).is_empty());

    let (stdout, _) = succeeds(&["page", "list", path]);
    assert_eq!(stdout.lines().count(), 3, "{stdout}");
    succeeds(&["undo", path]);
    let on_page = get(&format!(
        "{}/api/projects/demo/document?pageId={page}",
        editor.url
    ));
    assert!(layer_ids(&on_page).is_empty());
}
