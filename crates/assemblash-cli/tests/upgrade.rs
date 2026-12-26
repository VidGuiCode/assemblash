//! The update mechanism, end to end, against the real binary (decision D28).
//!
//! Every fetch in this file goes to a local HTTP server on 127.0.0.1: CI
//! never reaches the network. The decided exit list this file covers:
//!
//! - `upgrade --check` prints the local and the remote version; offline it
//!   fails with a typed error.
//! - A hash mismatch is a typed refusal, and the old binary still runs.
//! - The standalone updater restores the original if the new file cannot
//!   start or reports a different version. Startup removes a confirmed backup.
//! - MCP mode sends nothing, even with the check consented.

#![allow(clippy::unwrap_used)]

use std::io::{BufRead, BufReader, Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::Path;
use std::process::{Child, Command, Stdio};
use std::sync::atomic::{AtomicBool, AtomicUsize, Ordering};
use std::sync::Arc;

/// Where the feed and the downloads come from, and how many requests landed.
struct FixtureServer {
    base: String,
    requests: Arc<AtomicUsize>,
    shutdown: Arc<AtomicBool>,
    handle: Option<std::thread::JoinHandle<()>>,
}

impl FixtureServer {
    fn start(routes: Vec<(String, Vec<u8>)>) -> Self {
        let listener = TcpListener::bind("127.0.0.1:0").unwrap();
        let base = format!("http://127.0.0.1:{}", listener.local_addr().unwrap().port());
        let requests = Arc::new(AtomicUsize::new(0));
        let shutdown = Arc::new(AtomicBool::new(false));
        let handle = {
            let requests = Arc::clone(&requests);
            let shutdown = Arc::clone(&shutdown);
            std::thread::spawn(move || {
                for stream in listener.incoming() {
                    if shutdown.load(Ordering::SeqCst) {
                        return;
                    }
                    let Ok(mut stream) = stream else { return };
                    requests.fetch_add(1, Ordering::SeqCst);
                    let mut buffer = [0u8; 8192];
                    let _ = stream.read(&mut buffer);
                    let request = String::from_utf8_lossy(&buffer);
                    let path = request.split_whitespace().nth(1).unwrap_or("/").to_owned();
                    let body = routes
                        .iter()
                        .find(|(served, _)| *served == path)
                        .map(|(_, body)| body.clone());
                    match body {
                        Some(body) => write_response(&mut stream, "200 OK", &body),
                        None => write_response(&mut stream, "404 Not Found", b"nope"),
                    }
                }
            })
        };
        Self {
            base,
            requests,
            shutdown,
            handle: Some(handle),
        }
    }

    fn count(&self) -> usize {
        self.requests.load(Ordering::SeqCst)
    }

    fn env(&self) -> [(&'static str, String); 2] {
        [
            (
                "ASSEMBLASH_UPDATE_FEED",
                format!("{}/releases.atom", self.base),
            ),
            ("ASSEMBLASH_UPDATE_DOWNLOAD", self.base.clone()),
        ]
    }
}

impl Drop for FixtureServer {
    fn drop(&mut self) {
        self.shutdown.store(true, Ordering::SeqCst);
        if let Ok(stream) = TcpStream::connect(self.base.trim_start_matches("http://")) {
            drop(stream);
        }
        if let Some(handle) = self.handle.take() {
            let _ = handle.join();
        }
    }
}

fn write_response(stream: &mut TcpStream, status: &str, body: &[u8]) {
    let head = format!(
        "HTTP/1.1 {status}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
        body.len()
    );
    let _ = stream.write_all(head.as_bytes());
    let _ = stream.write_all(body);
}

fn next_patch_version() -> String {
    let mut components = env!("CARGO_PKG_VERSION").split('.');
    let major = components.next().unwrap().parse::<u64>().unwrap();
    let minor = components.next().unwrap().parse::<u64>().unwrap();
    let patch = components
        .next()
        .unwrap()
        .split(['-', '+'])
        .next()
        .unwrap()
        .parse::<u64>()
        .unwrap();
    format!("{major}.{minor}.{}", patch + 1)
}

fn latest_tag() -> String {
    format!("v{}", next_patch_version())
}

fn atom() -> String {
    let tag = latest_tag();
    format!(
        "<?xml version=\"1.0\"?><feed><entry><id>x</id><title>{tag}</title>\
         <link href=\"https://example.com/tag/{tag}\"/></entry></feed>"
    )
}

/// The feed in the shape GitHub serves it: a free-text title, the tag only in
/// `<id>` and `<link>`, and an `archive/spike/…` entry first (DEF-31).
fn real_shape_atom() -> String {
    let tag = latest_tag();
    let base = "https://github.com/VidGuiCode/assemblash/releases/tag";
    format!(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>         <feed xmlns=\"http://www.w3.org/2005/Atom\">         <entry><id>tag:github.com,2008:Repository/1/archive/spike/pdf-reproducibility</id>         <link rel=\"alternate\" type=\"text/html\" href=\"{base}/archive%2Fspike%2Fpdf-reproducibility\"/>         <title>archive/spike/pdf-reproducibility</title></entry>         <entry><id>tag:github.com,2008:Repository/1/{tag}</id>         <link rel=\"alternate\" type=\"text/html\" href=\"{base}/{tag}\"/>         <title>Assemblash {}</title></entry></feed>",
        next_patch_version()
    )
}

/// A directory for one test. It is removed when the value goes out of scope,
/// so the binary that a test copies into it does not stay on the disk.
fn temp_dir(tag: &str) -> tempfile::TempDir {
    tempfile::Builder::new()
        .prefix(&format!("assemblash-upgrade-{tag}-"))
        .tempdir()
        .unwrap()
}

fn asset_name() -> String {
    format!(
        "assemblash-{}-{}{}",
        std::env::consts::OS,
        std::env::consts::ARCH,
        std::env::consts::EXE_SUFFIX
    )
}

fn hash_of(bytes: &[u8]) -> String {
    // The engine spells its hashes `sha256:<hex>`; the sums file is bare hex.
    assemblash_renderer::store::hash_bytes(bytes)
        .trim_start_matches("sha256:")
        .to_owned()
}

fn workspace_arg(workspace: &Path) -> String {
    workspace.display().to_string()
}

/// Runs the binary with the fixture's endpoints and the given workspace.
fn run(
    exe: &Path,
    args: &[&str],
    server: Option<&FixtureServer>,
    workspace: &Path,
    extra_env: &[(&'static str, String)],
) -> std::process::Output {
    let mut command = Command::new(exe);
    command
        .args(args)
        .env("ASSEMBLASH_WORKSPACE", workspace_arg(workspace));
    if let Some(server) = server {
        for (key, value) in server.env() {
            command.env(key, value);
        }
    } else {
        // No fixture: point the feed at a closed loopback port, so an
        // accidental network attempt fails fast instead of hanging.
        command.env("ASSEMBLASH_UPDATE_FEED", "http://127.0.0.1:1/releases.atom");
    }
    for (key, value) in extra_env {
        command.env(key, value);
    }
    // Linux can briefly report ETXTBSY for a freshly copied executable
    // while a concurrent fork still holds the destination open for writing.
    // Retry only a refused spawn, never an upgrade that actually started.
    let mut retries = 10;
    loop {
        match command.output() {
            Err(error) if error.kind() == std::io::ErrorKind::ExecutableFileBusy && retries > 0 => {
                retries -= 1;
                std::thread::sleep(std::time::Duration::from_millis(20));
            }
            result => return result.unwrap(),
        }
    }
}

#[test]
fn upgrade_check_prints_both_versions_over_a_local_feed() {
    let server = FixtureServer::start(vec![("/releases.atom".to_owned(), atom().into_bytes())]);
    let workspace_dir = temp_dir("check");
    let workspace = workspace_dir.path();
    let output = run(
        env!("CARGO_BIN_EXE_assemblash").as_ref(),
        &["upgrade", "--check"],
        Some(&server),
        workspace,
        &[],
    );
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let stdout = String::from_utf8_lossy(&output.stdout);
    assert!(
        stdout.contains(&format!("local: {}", env!("CARGO_PKG_VERSION"))),
        "{stdout}"
    );
    assert!(
        stdout.contains(&format!("latest: {}", next_patch_version())),
        "{stdout}"
    );
    assert_eq!(server.count(), 1, "the check is exactly one request");
}

#[test]
fn upgrade_check_reads_the_tag_of_a_real_shape_feed() {
    let server = FixtureServer::start(vec![(
        "/releases.atom".to_owned(),
        real_shape_atom().into_bytes(),
    )]);
    let workspace_dir = temp_dir("check-real-shape");
    let workspace = workspace_dir.path();
    let output = run(
        env!("CARGO_BIN_EXE_assemblash").as_ref(),
        &["upgrade", "--check"],
        Some(&server),
        workspace,
        &[],
    );
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let stdout = String::from_utf8_lossy(&output.stdout);
    assert!(
        stdout.contains(&format!("latest: {}", next_patch_version())),
        "{stdout}"
    );
}

#[test]
fn upgrade_check_offline_is_a_typed_error() {
    let workspace_dir = temp_dir("offline");
    let workspace = workspace_dir.path();
    let output = run(
        env!("CARGO_BIN_EXE_assemblash").as_ref(),
        &["upgrade", "--check"],
        None,
        workspace,
        &[],
    );
    assert!(!output.status.success());
    let stderr = String::from_utf8_lossy(&output.stderr);
    assert!(stderr.contains("fetching"), "{stderr}");
}

#[test]
fn a_hash_mismatch_is_a_typed_refusal_and_the_old_binary_still_runs() {
    let payload = b"bytes nobody pinned".to_vec();
    let wrong = hash_of(b"other bytes entirely");
    let name = asset_name();
    let tag = latest_tag();
    let server = FixtureServer::start(vec![
        ("/releases.atom".to_owned(), atom().into_bytes()),
        (
            format!("/{tag}/SHA256SUMS"),
            format!("{wrong}  {name}\n").into_bytes(),
        ),
        (format!("/{tag}/{name}"), payload),
    ]);
    // Test the standalone download even if the build also made a launcher.
    // A distribution without its ownership marker correctly requires repair.
    let root_dir = temp_dir("mismatch");
    let root = root_dir.path();
    let workspace = root.join("workspace");
    let installed = root.join(format!("assemblash{}", std::env::consts::EXE_SUFFIX));
    std::fs::create_dir_all(&workspace).unwrap();
    std::fs::copy(env!("CARGO_BIN_EXE_assemblash"), &installed).unwrap();
    let output = run(&installed, &["upgrade"], Some(&server), &workspace, &[]);
    assert!(!output.status.success());
    let stderr = String::from_utf8_lossy(&output.stderr);
    assert!(stderr.contains("does not match SHA256SUMS"), "{stderr}");
    // The old binary still runs, and no partial file is left behind.
    let again = run(&installed, &["--version"], None, &workspace, &[]);
    assert!(again.status.success());
    assert!(!workspace.join("update-download.part").exists());
    assert!(!root
        .join(format!("assemblash{}.old", std::env::consts::EXE_SUFFIX))
        .exists());
}

fn rejected_standalone_update(payload: Vec<u8>, reasons: &[&str]) {
    let name = asset_name();
    let tag = latest_tag();
    let server = FixtureServer::start(vec![
        ("/releases.atom".to_owned(), atom().into_bytes()),
        (
            format!("/{tag}/SHA256SUMS"),
            format!("{}  {name}\n", hash_of(&payload)).into_bytes(),
        ),
        (format!("/{tag}/{name}"), payload),
    ]);
    let root = tempfile::tempdir().unwrap();
    let workspace = root.path().join("workspace");
    let install = root.path().join("install");
    std::fs::create_dir_all(&workspace).unwrap();
    std::fs::create_dir_all(&install).unwrap();
    let installed = install.join(format!("assemblash{}", std::env::consts::EXE_SUFFIX));
    let source = Path::new(env!("CARGO_BIN_EXE_assemblash"));
    std::fs::copy(source, &installed).unwrap();
    std::fs::set_permissions(&installed, std::fs::metadata(source).unwrap().permissions()).unwrap();

    let output = run(&installed, &["upgrade"], Some(&server), &workspace, &[]);
    let stderr = String::from_utf8_lossy(&output.stderr);
    assert!(!output.status.success());
    assert!(
        reasons.iter().any(|reason| stderr.contains(reason)),
        "{stderr}"
    );
    assert!(!String::from_utf8_lossy(&output.stdout).contains("updated to"));
    assert_eq!(
        std::fs::read(&installed).unwrap(),
        std::fs::read(source).unwrap(),
        "the original bytes must be back before the next start"
    );
    for entry in std::fs::read_dir(install).unwrap() {
        let path = entry.unwrap().path();
        assert!(path == installed || path == installed.with_added_extension("update.lock"));
    }
    let next = run(&installed, &["--version"], None, &workspace, &[]);
    assert!(next.status.success());
    assert_eq!(
        String::from_utf8_lossy(&next.stdout).trim(),
        concat!("assemblash ", env!("CARGO_PKG_VERSION"))
    );
    assert_eq!(server.count(), 3, "sums, binary, feed — and nothing more");
}

#[test]
fn a_matching_hash_does_not_confirm_the_wrong_standalone_version() {
    let payload = std::fs::read(env!("CARGO_BIN_EXE_assemblash")).unwrap();
    rejected_standalone_update(payload, &["do not match the release"]);
}

#[test]
fn a_matching_hash_does_not_confirm_an_unusable_standalone_file() {
    // The OS can reject the file at spawn or return a child that exits
    // without reporting a version, as seen on macOS.
    rejected_standalone_update(
        b"invalid program".to_vec(),
        &["starting the updated program", "do not match the release"],
    );
}

#[test]
fn startup_removes_a_confirmed_standalone_backup() {
    let root = tempfile::tempdir().unwrap();
    let installed = root
        .path()
        .join(format!("assemblash{}", std::env::consts::EXE_SUFFIX));
    std::fs::copy(env!("CARGO_BIN_EXE_assemblash"), &installed).unwrap();
    let old = installed.with_added_extension("old");
    let receipt = old.with_added_extension("confirmed");
    std::fs::write(&old, b"previous program").unwrap();
    let before = hash_of(b"previous program");
    let after = hash_of(&std::fs::read(&installed).unwrap());
    std::fs::write(&receipt, format!("{before} {after}\n")).unwrap();
    let next = run(&installed, &["--version"], None, root.path(), &[]);
    assert!(next.status.success());
    assert!(!old.exists() && !receipt.exists());
}

/// Exit test 7: MCP mode sends nothing, even consented and due.
#[test]
fn mcp_mode_sends_nothing() {
    let server = FixtureServer::start(vec![("/releases.atom".to_owned(), atom().into_bytes())]);
    let workspace_dir = temp_dir("mcp");
    let workspace = workspace_dir.path();
    // The strongest possible setup: the check is consented, no cache exists,
    // and the feed endpoint is pointed at the counting server. `serve` would
    // fetch here; MCP mode must not.
    std::fs::write(workspace.join("config.toml"), "updateCheck = \"notify\"\n").unwrap();
    let project_dir = temp_dir("mcp-project");
    let project = project_dir.path();
    let created = run(
        env!("CARGO_BIN_EXE_assemblash").as_ref(),
        &["new", project.to_str().unwrap()],
        None,
        workspace,
        &[],
    );
    assert!(
        created.status.success(),
        "{}",
        String::from_utf8_lossy(&created.stderr)
    );

    let mut command = Command::new(env!("CARGO_BIN_EXE_assemblash"));
    command
        .args(["mcp", "--project", project.to_str().unwrap()])
        .env("ASSEMBLASH_WORKSPACE", workspace_arg(workspace));
    for (key, value) in server.env() {
        command.env(key, value);
    }
    command.stdin(Stdio::piped()).stdout(Stdio::piped());
    let mut child: Child = command.spawn().unwrap();
    {
        let stdin = child.stdin.as_mut().unwrap();
        writeln!(
            stdin,
            r#"{{"jsonrpc":"2.0","id":1,"method":"initialize","params":{{"protocolVersion":"2025-06-18","capabilities":{{}},"clientInfo":{{"name":"t","version":"0"}}}}}}"#
        )
        .unwrap();
        writeln!(
            stdin,
            r#"{{"jsonrpc":"2.0","method":"notifications/initialized"}}"#
        )
        .unwrap();
        writeln!(stdin, r#"{{"jsonrpc":"2.0","id":2,"method":"tools/list"}}"#).unwrap();
        stdin.flush().unwrap();
    }
    // Wait for the tools/list answer, then end the session by closing stdin.
    let answer = {
        let stdout = child.stdout.as_mut().unwrap();
        let mut reader = BufReader::new(stdout);
        let mut line = String::new();
        loop {
            line.clear();
            let read = reader.read_line(&mut line).unwrap();
            assert!(read > 0, "the MCP server closed before answering");
            if line.contains("\"id\":2") {
                break line;
            }
        }
    };
    assert!(answer.contains("\"tools\""), "{answer}");
    drop(child.stdin.take());
    let _ = child.wait();

    assert_eq!(server.count(), 0, "MCP mode must never fetch");
    assert!(
        !workspace.join("update-cache.json").exists(),
        "MCP mode must never write the check cache"
    );
}
