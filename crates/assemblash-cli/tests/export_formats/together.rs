//! Two exports to the same place at the same time (1.17.3).
//!
//! No test here waits for luck. Each export stops at an exact step, and the
//! test decides who goes on. See `assemblash_core::meeting_point`.

use std::io::{BufRead as _, Read as _, Write as _};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::time::{Duration, Instant};

use serde_json::{json, Value};

use super::{assemblash, decode_png, paged_project, text};

/// Everything is rendered, written beside its target and checked.
const READY: &str = "export-ready";
/// The first file of a set is in place, the others are not.
const HALF: &str = "export-half";
/// The temporary file has its bytes.
const WRITTEN: &str = "export-written";

/// The folder where the exports of one test meet.
struct Meeting(tempfile::TempDir);

impl Meeting {
    /// Only the points in `closed` stop an export.
    fn new(closed: &[&str]) -> Self {
        let meeting = Self(tempfile::tempdir().unwrap());
        for point in [READY, HALF, WRITTEN] {
            if !closed.contains(&point) {
                meeting.touch(&format!("{point}.go"));
            }
        }
        meeting
    }

    fn touch(&self, name: &str) {
        std::fs::write(self.0.path().join(name), "").unwrap();
    }

    /// Lets the export go that came to `point` as number `number`.
    fn go(&self, point: &str, number: usize) {
        self.touch(&format!("{point}-{number}.go"));
    }

    /// Waits until `number` exports came to `point`.
    #[track_caller]
    fn wait(&self, point: &str, number: usize) {
        let file = self.0.path().join(format!("{point}-{number}"));
        let start = Instant::now();
        while !file.exists() {
            assert!(
                start.elapsed() < Duration::from_secs(25),
                "export {number} did not come to {point}"
            );
            std::thread::sleep(Duration::from_millis(5));
        }
    }

    fn invite(&self, command: &mut Command) {
        command.env("ASSEMBLASH_MEET_IN", self.0.path());
    }
}

/// A process that ends with the test.
struct Running(Child);

impl Drop for Running {
    fn drop(&mut self) {
        let _ = self.0.kill();
        let _ = self.0.wait();
    }
}

/// An MCP client that can send a call before the last one has its answer.
struct Mcp {
    _server: Running,
    stdin: std::process::ChildStdin,
    stdout: std::io::BufReader<std::process::ChildStdout>,
}

impl Mcp {
    fn start(root: &Path, meeting: &Meeting) -> Self {
        let mut command = assemblash();
        meeting.invite(&mut command);
        let mut server = command
            .args(["mcp", "--workspace", text(root)])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        let mut client = Self {
            stdin: server.stdin.take().unwrap(),
            stdout: std::io::BufReader::new(server.stdout.take().unwrap()),
            _server: Running(server),
        };
        client.send(
            &json!({ "jsonrpc": "2.0", "id": 0, "method": "initialize", "params": {
                "protocolVersion": "2025-06-18", "capabilities": {},
                "clientInfo": { "name": "test", "version": "1.0" }
            }}),
        );
        client.read();
        client.send(&json!({ "jsonrpc": "2.0", "method": "notifications/initialized" }));
        client
    }

    fn send(&mut self, message: &Value) {
        writeln!(self.stdin, "{message}").unwrap();
        self.stdin.flush().unwrap();
    }

    fn read(&mut self) -> Value {
        let mut line = String::new();
        assert!(self.stdout.read_line(&mut line).unwrap() > 0, "MCP closed");
        serde_json::from_str(&line).unwrap()
    }

    /// Starts an export of `deck` to the name `a`.
    fn export(&mut self, id: usize, extra: &Value) {
        let mut arguments = json!({ "project": "deck", "name": "a" });
        for (key, value) in extra.as_object().unwrap() {
            arguments[key] = value.clone();
        }
        self.send(
            &json!({ "jsonrpc": "2.0", "id": id, "method": "tools/call", "params": {
                "name": "export_document", "arguments": arguments
            }}),
        );
    }

    /// Takes back the call with this id. When this returns, the server knows
    /// it: it answers a later call.
    fn cancel(&mut self, id: usize) {
        self.send(
            &json!({ "jsonrpc": "2.0", "method": "notifications/cancelled",
                     "params": { "requestId": id } }),
        );
        self.list_projects();
    }

    fn list_projects(&mut self) {
        self.send(
            &json!({ "jsonrpc": "2.0", "id": 99, "method": "tools/call", "params": {
                "name": "list_projects", "arguments": {}
            }}),
        );
        while self.read()["id"] != json!(99) {}
    }

    /// The next answer: the result, or the text of the refusal.
    fn answer(&mut self) -> Result<Value, String> {
        loop {
            let message = self.read();
            if message.get("id").is_none() {
                continue;
            }
            let result = &message["result"];
            if result.is_null() || result["isError"] == json!(true) {
                return Err(message.to_string());
            }
            return Ok(result["structuredContent"].clone());
        }
    }
}

/// A workspace with the three pages of the project `deck`.
fn workspace(root: &Path) -> PathBuf {
    std::fs::create_dir_all(root.join("projects")).unwrap();
    paged_project(&root.join("projects")).0
}

/// Each file in the folder with its bytes, in the order of the names.
fn exports(folder: &Path) -> Vec<(String, Vec<u8>)> {
    let mut found: Vec<_> = std::fs::read_dir(folder)
        .unwrap()
        .filter_map(|entry| {
            let entry = entry.unwrap();
            let name = entry.file_name().into_string().unwrap();
            match std::fs::read(entry.path()) {
                // An export that ends now removes its temporary files.
                Err(_) if name.starts_with('.') => None,
                bytes => Some((name, bytes.unwrap())),
            }
        })
        .collect();
    found.sort();
    found
}

fn hash(bytes: &[u8]) -> String {
    assemblash_core::storage::hash_bytes(bytes)
}

/// Checks that the files in `exports/` are the files of this answer.
#[track_caller]
fn has_files_of(project: &Path, answer: &Value, case: &str) {
    let mut wanted: Vec<_> = match answer["files"].as_array().filter(|list| !list.is_empty()) {
        Some(files) => files
            .iter()
            .map(|file| (&file["path"], &file["hash"]))
            .collect(),
        None => vec![(&answer["path"], &answer["hash"])],
    };
    wanted.sort_by_key(|(path, _)| path.to_string());
    let found = exports(&project.join("exports"));
    // An export that still waits has a temporary file.
    let found: Vec<_> = found
        .iter()
        .filter(|(name, _)| !name.starts_with('.'))
        .map(|(name, bytes)| (json!(format!("exports/{name}")), json!(hash(bytes))))
        .collect();
    let found: Vec<_> = found.iter().map(|(path, hash)| (path, hash)).collect();
    assert_eq!(found, wanted, "{case}");
}

/// The kinds of export that MCP has for one project.
fn kinds() -> [(&'static str, Value); 5] {
    [
        ("one page", json!({})),
        ("a PDF of all pages", json!({ "format": "pdf" })),
        ("a page set", json!({ "format": "pdf", "pages": "both" })),
        ("a selected page", json!({ "pageNumbers": "2" })),
        ("separate files", json!({ "separateFiles": true })),
    ]
}

/// No export leaves a temporary file.
#[track_caller]
fn has_no_other_file(project: &Path, case: &str) {
    for (name, _) in exports(&project.join("exports")) {
        assert!(!name.starts_with('.'), "{case}: {name}");
    }
}

fn page_set(root: &Path) {
    std::fs::create_dir_all(root.join("page-sets")).unwrap();
    std::fs::write(
        root.join("page-sets/both.json"),
        r#"{"pages":[{"project":"deck"}]}"#,
    )
    .unwrap();
}

fn with(kind: &Value, key: &str, value: Value) -> Value {
    let mut kind = kind.clone();
    kind[key] = value;
    kind
}

/// Without `overwrite`, one of two exports gets the name and the other one
/// gets a refusal. Both were ready before one of them was in place.
#[test]
fn one_of_two_mcp_exports_gets_a_free_name() {
    for (case, kind) in kinds() {
        let scratch = tempfile::tempdir().unwrap();
        let project = workspace(scratch.path());
        page_set(scratch.path());
        let meeting = Meeting::new(&[READY]);
        let mut client = Mcp::start(scratch.path(), &meeting);
        client.export(1, &kind);
        client.export(2, &with(&kind, "scale", json!(2)));
        meeting.wait(READY, 2);
        meeting.go(READY, 1);
        meeting.go(READY, 2);
        let answers = [client.answer(), client.answer()];
        let (done, refused): (Vec<_>, Vec<_>) = answers.iter().partition(|answer| answer.is_ok());
        assert_eq!((done.len(), refused.len()), (1, 1), "{case}: {answers:?}");
        let refusal = refused[0].as_ref().unwrap_err();
        assert!(refusal.contains("exportExists"), "{case}: {refusal}");
        let done = done[0].as_ref().unwrap();
        assert_eq!(done["replaced"], json!(false), "{case}");
        has_files_of(&project, done, case);
        has_no_other_file(&project, case);
    }
}

/// With `overwrite`, both succeed. The second one says that it replaced.
#[test]
fn the_second_of_two_mcp_exports_with_overwrite_says_that_it_replaced() {
    for (case, kind) in kinds() {
        let scratch = tempfile::tempdir().unwrap();
        let project = workspace(scratch.path());
        page_set(scratch.path());
        let meeting = Meeting::new(&[READY]);
        let mut client = Mcp::start(scratch.path(), &meeting);
        let kind = with(&kind, "overwrite", json!(true));
        client.export(1, &kind);
        client.export(2, &with(&kind, "scale", json!(2)));
        meeting.wait(READY, 2);
        meeting.go(READY, 1);
        let first = client.answer().unwrap();
        assert_eq!(first["replaced"], json!(false), "{case}");
        has_files_of(&project, &first, case);
        meeting.go(READY, 2);
        let second = client.answer().unwrap();
        assert_eq!(second["replaced"], json!(true), "{case}");
        has_files_of(&project, &second, case);
        has_no_other_file(&project, case);
    }
}

/// Another program takes the name when the export is ready.
#[test]
fn an_mcp_export_does_not_replace_the_new_file_of_another_program() {
    for (case, kind) in kinds() {
        let scratch = tempfile::tempdir().unwrap();
        let project = workspace(scratch.path());
        page_set(scratch.path());
        let meeting = Meeting::new(&[READY]);
        let mut client = Mcp::start(scratch.path(), &meeting);
        client.export(1, &kind);
        meeting.wait(READY, 1);
        let name = match case {
            "separate files" => "a-2.png",
            _ if kind["format"] == json!("pdf") => "a.pdf",
            _ => "a.png",
        };
        std::fs::create_dir_all(project.join("exports")).unwrap();
        std::fs::write(project.join("exports").join(name), "mine").unwrap();
        meeting.go(READY, 1);
        let refusal = client.answer().unwrap_err();
        assert!(refusal.contains("exportExists"), "{case}: {refusal}");
        assert_eq!(
            exports(&project.join("exports")),
            [(name.to_owned(), b"mine".to_vec())],
            "{case}"
        );
    }
}

/// `assemblash serve` for a workspace.
struct Http {
    _server: Running,
    base: String,
}

impl Http {
    fn start(root: &Path, meeting: &Meeting) -> Self {
        let mut command = assemblash();
        meeting.invite(&mut command);
        let mut server = command
            .args(["serve", "--port", "0", "--workspace", text(root)])
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        let mut stdout = std::io::BufReader::new(server.stdout.take().unwrap());
        let mut line = String::new();
        stdout.read_line(&mut line).unwrap();
        std::thread::spawn(move || std::io::copy(&mut stdout, &mut std::io::sink()));
        Self {
            _server: Running(server),
            base: line.trim().to_owned(),
        }
    }

    /// Exports `deck` to the name `a`.
    fn export(&self, body: &Value) -> Value {
        let answer = self.answer(body);
        assert!(answer.starts_with("HTTP/1.1 200"), "{answer}");
        serde_json::from_str(answer.split_once("\r\n\r\n").unwrap().1).unwrap()
    }

    /// The whole answer, also for a refusal.
    fn answer(&self, body: &Value) -> String {
        let mut body = body.clone();
        body["name"] = json!("a");
        let body = body.to_string();
        let host = self.base.strip_prefix("http://").unwrap();
        let mut stream = std::net::TcpStream::connect(host).unwrap();
        write!(
            stream,
            "POST /api/projects/deck/export HTTP/1.1\r\nHost: {host}\r\nOrigin: {}\r\n\
             Content-Type: application/json\r\nContent-Length: {}\r\n\
             Connection: close\r\n\r\n{body}",
            self.base,
            body.len()
        )
        .unwrap();
        let mut answer = String::new();
        stream.read_to_string(&mut answer).unwrap();
        answer
    }
}

/// HTTP always replaces. Each of two exports is complete, and the last one
/// stays.
#[test]
fn the_last_of_two_http_exports_stays() {
    for (case, kind) in kinds() {
        let scratch = tempfile::tempdir().unwrap();
        let project = workspace(scratch.path());
        page_set(scratch.path());
        let meeting = Meeting::new(&[READY]);
        let server = Http::start(scratch.path(), &meeting);
        std::thread::scope(|scope| {
            let first = scope.spawn(|| server.export(&kind));
            meeting.wait(READY, 1);
            let second = scope.spawn(|| server.export(&with(&kind, "scale", json!(2))));
            meeting.wait(READY, 2);
            meeting.go(READY, 2);
            has_files_of(&project, &second.join().unwrap(), case);
            meeting.go(READY, 1);
            has_files_of(&project, &first.join().unwrap(), case);
        });
        has_no_other_file(&project, case);
    }
}

/// Starts `second` when the first file of `first` is in place, and gives
/// `second` the time to finish if nothing holds it.
fn in_the_middle(meeting: &Meeting, first: impl FnOnce() + Send, second: impl FnOnce() + Send) {
    // Only the first export stops there.
    meeting.go(HALF, 2);
    std::thread::scope(|scope| {
        scope.spawn(first);
        meeting.wait(HALF, 1);
        let second = scope.spawn(second);
        meeting.wait(READY, 2);
        let start = Instant::now();
        while !second.is_finished() && start.elapsed() < Duration::from_secs(1) {
            std::thread::sleep(Duration::from_millis(5));
        }
        meeting.go(HALF, 1);
    });
}

/// The widths of the numbered images in a folder, without temporary files.
fn widths(folder: &Path) -> Vec<u32> {
    exports(folder)
        .iter()
        .filter(|(name, _)| !name.starts_with('.'))
        .map(|(_, bytes)| decode_png(bytes).0)
        .collect()
}

fn cli_set(project: &Path, output: &Path, scale: &str, meeting: &Meeting) -> Command {
    let mut command = assemblash();
    meeting.invite(&mut command);
    command
        .args(["export", text(project), text(output)])
        .args(["--separate-files", "--scale", scale])
        .stdout(Stdio::null());
    command
}

/// The files of a set belong together, also when another set starts in the
/// middle. The last complete set stays.
#[test]
fn two_sets_at_the_same_time_do_not_mix() {
    let scratch = tempfile::tempdir().unwrap();
    let project = workspace(scratch.path());
    let output = scratch.path().join("out/a.png");
    std::fs::create_dir(output.parent().unwrap()).unwrap();
    let meeting = Meeting::new(&[HALF]);
    let set = |scale: &str| {
        let done = cli_set(&project, &output, scale, &meeting)
            .status()
            .unwrap();
        assert!(done.success());
    };
    in_the_middle(&meeting, || set("1"), || set("2"));
    let found = exports(output.parent().unwrap());
    let names: Vec<_> = found.iter().map(|(name, _)| name.as_str()).collect();
    assert_eq!(names, ["a-1.png", "a-2.png", "a-3.png"]);
    assert_eq!(widths(output.parent().unwrap()), [240, 240, 240]);

    let meeting = Meeting::new(&[HALF]);
    let server = Http::start(scratch.path(), &meeting);
    let set = |scale: u32| {
        server.export(&json!({ "separateFiles": true, "scale": scale }));
    };
    in_the_middle(&meeting, || set(1), || set(2));
    assert_eq!(widths(&project.join("exports")), [240, 240, 240]);
}

/// A process that is killed in the middle of a set stops no later export.
#[test]
fn a_killed_export_does_not_hold_the_folder() {
    let scratch = tempfile::tempdir().unwrap();
    let project = workspace(scratch.path());
    let output = scratch.path().join("out/a.png");
    std::fs::create_dir(output.parent().unwrap()).unwrap();
    let meeting = Meeting::new(&[HALF]);
    let killed = cli_set(&project, &output, "1", &meeting).spawn().unwrap();
    let killed = Running(killed);
    meeting.wait(HALF, 1);
    drop(killed);
    let start = Instant::now();
    let done = cli_set(&project, &output, "2", &Meeting::new(&[])).status();
    assert!(done.unwrap().success());
    assert!(start.elapsed() < Duration::from_secs(20));
    assert_eq!(widths(output.parent().unwrap()), [240, 240, 240]);
}

/// The new file is never more open than the old one, also not before it is
/// in place.
#[cfg(unix)]
#[test]
fn a_temporary_file_is_as_private_as_the_old_file() {
    use std::os::unix::fs::PermissionsExt as _;
    let scratch = tempfile::tempdir().unwrap();
    let project = workspace(scratch.path());
    let folder = scratch.path().join("out");
    std::fs::create_dir(&folder).unwrap();
    for (old, kind) in [
        ("a.png", ["--page-numbers", "1"]),
        ("a-1.png", ["--separate-files", "--page-numbers=1"]),
    ] {
        let old = folder.join(old);
        std::fs::write(&old, "old").unwrap();
        std::fs::set_permissions(&old, std::fs::Permissions::from_mode(0o600)).unwrap();
        let meeting = Meeting::new(&[WRITTEN]);
        let mut command = assemblash();
        meeting.invite(&mut command);
        let mut running = Running(
            command
                .args(["export", text(&project), text(&folder.join("a.png"))])
                .args(kind)
                .stdout(Stdio::null())
                .spawn()
                .unwrap(),
        );
        meeting.wait(WRITTEN, 1);
        let mode = |path: &Path| path.metadata().unwrap().permissions().mode() & 0o777;
        let temporary: Vec<_> = exports(&folder)
            .into_iter()
            .filter(|(name, _)| name.starts_with('.'))
            .map(|(name, bytes)| (mode(&folder.join(name)), bytes.len() > 100))
            .collect();
        assert_eq!(temporary, [(0o600, true)], "{kind:?}");
        meeting.go(WRITTEN, 1);
        assert!(running.0.wait().unwrap().success());
        assert_eq!(mode(&old), 0o600);
        assert_eq!(widths(&folder)[0], 120);
        std::fs::remove_file(old).unwrap();
    }
}

/// Waits until no export has a temporary file in the folder: each one is done.
#[track_caller]
fn wait_until_done(folder: &Path) {
    let start = Instant::now();
    while exports(folder)
        .iter()
        .any(|(name, _)| name.starts_with('.'))
    {
        assert!(start.elapsed() < Duration::from_secs(25), "still exporting");
        std::thread::sleep(Duration::from_millis(5));
    }
}

/// How an MCP export is cancelled.
#[derive(Debug, Clone, Copy, PartialEq)]
enum Cancelled {
    /// The client takes the call back.
    ByClient,
    /// The same, for a call that the editor answers.
    Forwarded,
    /// The editor starts and takes the place of the local server.
    ByEditor,
}

/// An export that waits for another export is cancelled. It changes no file
/// when it is its turn.
#[test]
fn a_cancelled_export_does_not_write_when_the_folder_is_free() {
    let set = json!({ "separateFiles": true, "scale": 2, "overwrite": true });
    let page = json!({ "scale": 2, "overwrite": true });
    let cases = [
        Cancelled::ByClient,
        Cancelled::Forwarded,
        Cancelled::ByEditor,
    ];
    std::thread::scope(|scope| {
        for (how, kind) in cases.iter().flat_map(|how| [(*how, &set), (*how, &page)]) {
            scope.spawn(move || cancelled_while_it_waits(how, kind));
        }
    });
}

fn cancelled_while_it_waits(how: Cancelled, kind: &Value) {
    let scratch = tempfile::tempdir().unwrap();
    let project = workspace(scratch.path());
    let folder = project.join("exports");
    std::fs::create_dir(&folder).unwrap();
    let meeting = Meeting::new(&[HALF]);
    let nobody = Meeting::new(&[]);
    // Only the server that does the work comes to the meeting.
    let editor = (how == Cancelled::Forwarded).then(|| Http::start(scratch.path(), &meeting));
    let mut client = Mcp::start(
        scratch.path(),
        if editor.is_some() { &nobody } else { &meeting },
    );
    client.list_projects();
    // Another export has the folder.
    let mut other = Running(
        cli_set(&project, &folder.join("a.png"), "1", &meeting)
            .spawn()
            .unwrap(),
    );
    meeting.wait(HALF, 1);
    meeting.go(HALF, 2);
    client.export(1, kind);
    meeting.wait(READY, 2);
    let mut late = None;
    if how == Cancelled::ByEditor {
        late = Some(Http::start(scratch.path(), &nobody));
        // The relay looks for an editor once in a second.
        std::thread::sleep(Duration::from_millis(1100));
        client.send(&json!({ "jsonrpc": "2.0", "id": 98, "method": "ping" }));
        let refusal = client.answer().unwrap_err();
        assert!(refusal.contains("requestCancelled"), "{how:?}: {refusal}");
    } else {
        client.cancel(1);
    }
    meeting.go(HALF, 1);
    assert!(other.0.wait().unwrap().success());
    wait_until_done(&folder);
    let names: Vec<_> = exports(&folder).into_iter().map(|(name, _)| name).collect();
    assert_eq!(names, ["a-1.png", "a-2.png", "a-3.png"], "{how:?} {kind}");
    assert_eq!(widths(&folder), [120, 120, 120], "{how:?} {kind}");
    drop(late);
}

/// After the first file has its name, the set is completed.
#[test]
fn an_export_that_is_cancelled_in_the_middle_is_completed() {
    let scratch = tempfile::tempdir().unwrap();
    let project = workspace(scratch.path());
    let meeting = Meeting::new(&[HALF]);
    let mut client = Mcp::start(scratch.path(), &meeting);
    client.export(1, &json!({ "separateFiles": true }));
    meeting.wait(HALF, 1);
    client.cancel(1);
    meeting.go(HALF, 1);
    wait_until_done(&project.join("exports"));
    assert_eq!(widths(&project.join("exports")), [120, 120, 120]);
}

/// The folder becomes read-only in the middle of a set, so the first file
/// cannot go back. The error says which file is new.
#[cfg(unix)]
#[test]
fn a_set_that_cannot_go_back_says_which_file_is_new() {
    use std::os::unix::fs::PermissionsExt as _;
    for (way, old) in ["cli", "http", "mcp"]
        .into_iter()
        .flat_map(|way| [(way, true), (way, false)])
    {
        let scratch = tempfile::tempdir().unwrap();
        let project = workspace(scratch.path());
        let folder = project.join("exports");
        std::fs::create_dir(&folder).unwrap();
        if old {
            for number in 1..=3 {
                std::fs::write(folder.join(format!("a-{number}.png")), "old").unwrap();
            }
        }
        let meeting = Meeting::new(&[HALF]);
        let kind = json!({ "separateFiles": true, "overwrite": true });
        let mode = |mode| {
            std::fs::set_permissions(&folder, std::fs::Permissions::from_mode(mode)).unwrap();
        };
        let export = || match way {
            "cli" => {
                let mut command = cli_set(&project, &folder.join("a.png"), "1", &meeting);
                String::from_utf8(command.output().unwrap().stderr).unwrap()
            }
            "http" => {
                Http::start(scratch.path(), &meeting).answer(&json!({ "separateFiles": true }))
            }
            _ => {
                let mut client = Mcp::start(scratch.path(), &meeting);
                client.export(1, &kind);
                client.answer().unwrap_err()
            }
        };
        let said = std::thread::scope(|scope| {
            let said = scope.spawn(export);
            meeting.wait(HALF, 1);
            mode(0o555);
            meeting.go(HALF, 1);
            let said = said.join();
            mode(0o755);
            said.unwrap()
        });
        let new: Vec<_> = exports(&folder)
            .into_iter()
            .filter(|(name, bytes)| !name.starts_with('.') && bytes != b"old")
            .map(|(name, _)| name)
            .collect();
        if new.len() == 3 {
            // The administrator can write into a read-only folder.
            continue;
        }
        assert_eq!(new.len(), 1, "{way}: {new:?}");
        let wanted = format!("The set of files is incomplete. New: {}. The other", new[0]);
        assert!(said.contains(&wanted), "{way}, {old}: {said}");
        if way != "cli" {
            assert!(said.contains("exportIncomplete"), "{way}: {said}");
            let details = format!("\"newFiles\":[\"exports/{}\"]", new[0]);
            assert!(said.contains(&details), "{way}: {said}");
            assert!(!said.contains(text(scratch.path())), "{way}: {said}");
        }
    }
}
