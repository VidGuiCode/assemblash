//! The v0.6.0 exit test, over a real socket.
//!
//! Three things the ladder asks for, each answered by running it rather than
//! reasoning about it:
//!
//! * **path-escape attempts are rejected** — through a project id, through an
//!   asset filename, and through an encoded separator;
//! * **a stale version gives a structured conflict** — and leaves the document
//!   alone;
//! * **first run creates a valid workspace**.
//!
//! Everything here goes through the HTTP surface. Nothing reaches into the
//! library to set a document up, because the point is whether the transport
//! preserves what the operation layer guarantees.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};

use assemblash_core::workspace::{Workspace, CONFIG_FILE, FONTS_DIR, PROJECTS_DIR};
use assemblash_server::Server;
use serde_json::{json, Value};

/// A running server, and the scratch directory it works in.
struct Harness {
    base: String,
    _workspace: tempfile::TempDir,
    root: PathBuf,
}

impl Harness {
    /// Starts a server on its own thread and runtime.
    ///
    /// The tests themselves are ordinary synchronous code making blocking
    /// requests, so the server cannot share their thread — it would never get
    /// a chance to run between a request being written and the reply being
    /// waited for.
    fn start() -> Self {
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path().join("workspace");
        let workspace = Workspace::open_or_create(&root).unwrap();

        let (send, receive) = std::sync::mpsc::channel();
        std::thread::spawn(move || {
            let runtime = tokio::runtime::Builder::new_current_thread()
                .enable_all()
                .build()
                .unwrap();
            runtime.block_on(async move {
                // Port 0: the OS picks, so tests never collide with each other
                // or with whatever else is running on the machine.
                let server = Server::bind(workspace, 0, Default::default())
                    .await
                    .unwrap();
                send.send(server.url()).unwrap();
                let _ = server.serve().await;
            });
        });

        let base = receive.recv().expect("the server started");
        assert!(
            base.starts_with("http://127.0.0.1:"),
            "the server must be loopback-only, got {base}"
        );
        Self {
            base,
            _workspace: directory,
            root,
        }
    }

    /// A server whose upload ceilings are whatever the caller says.
    ///
    /// The router is built here rather than through [`Server::bind`] because
    /// the small-limit constructor is deliberately not on the binding path:
    /// the only server anyone ships uses the real 64 MiB, and proving that an
    /// over-limit body answers in JSON does not need 64 MiB to travel down a
    /// socket to do it.
    fn start_limited(limits: assemblash_server::api::BodyLimits) -> Self {
        Self::start_with_state(limits).0
    }

    /// A server, and the state behind it.
    ///
    /// For the tests of the preview caches. A response does not say whether
    /// it came from a cache, so those tests read the counters of the state.
    fn start_with_state(
        limits: assemblash_server::api::BodyLimits,
    ) -> (Self, assemblash_server::AppState) {
        Self::start_prepared(limits, |_| {})
    }

    /// The same, after `prepare` changed the new workspace.
    fn start_prepared(
        limits: assemblash_server::api::BodyLimits,
        prepare: impl FnOnce(&Path),
    ) -> (Self, assemblash_server::AppState) {
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path().join("workspace");
        let workspace = Workspace::open_or_create(&root).unwrap();
        prepare(&root);
        let state = assemblash_server::AppState::new(workspace);
        let shared = state.clone();

        let (send, receive) = std::sync::mpsc::channel();
        std::thread::spawn(move || {
            let runtime = tokio::runtime::Builder::new_current_thread()
                .enable_all()
                .build()
                .unwrap();
            runtime.block_on(async move {
                let listener = tokio::net::TcpListener::bind(("127.0.0.1", 0))
                    .await
                    .unwrap();
                let address = listener.local_addr().unwrap();
                let (stop, _stopping) = tokio::sync::watch::channel(false);
                let router = assemblash_server::api::router_with_limits(
                    state,
                    Default::default(),
                    Default::default(),
                    std::sync::Arc::new(stop),
                    Default::default(),
                    limits,
                );
                send.send(format!("http://{address}")).unwrap();
                let _ = axum::serve(listener, router).await;
            });
        });

        let base = receive.recv().expect("the server started");
        (
            Self {
                base,
                _workspace: directory,
                root,
            },
            shared,
        )
    }

    fn url(&self, path: &str) -> String {
        format!("{}{path}", self.base)
    }

    fn root(&self) -> &Path {
        &self.root
    }
}

/// A tiny blocking HTTP/1.1 client.
///
/// Hand-rolled rather than pulled in: the server's only dependency on an HTTP
/// client would otherwise be a test one, and every crate in a single-binary
/// product has to be licence-audited and shipped (R8).
mod http {
    #![allow(unreachable_pub)]

    use std::io::{ErrorKind, Read as _, Write as _};
    use std::net::TcpStream;

    pub struct Response {
        pub status: u16,
        pub body: Vec<u8>,
        /// The response head, status line included.
        pub headers: String,
    }

    impl Response {
        /// The value of one header, by name, any case.
        pub fn header(&self, name: &str) -> Option<String> {
            let name = name.to_ascii_lowercase();
            self.headers.lines().find_map(|line| {
                let (key, value) = line.split_once(':')?;
                (key.trim().to_ascii_lowercase() == name).then(|| value.trim().to_owned())
            })
        }
    }

    impl Response {
        pub fn json(&self) -> serde_json::Value {
            serde_json::from_slice(&self.body).unwrap_or_else(|e| {
                panic!(
                    "body is not JSON ({e}): {}",
                    String::from_utf8_lossy(&self.body)
                )
            })
        }
    }

    pub fn request(
        method: &str,
        url: &str,
        content_type: Option<&str>,
        body: Option<&[u8]>,
    ) -> Response {
        let rest = url.strip_prefix("http://").expect("http url");
        let (authority, path) = match rest.find('/') {
            Some(index) => (&rest[..index], &rest[index..]),
            None => (rest, "/"),
        };

        let mut stream = TcpStream::connect(authority).expect("connect");
        let body = body.unwrap_or(&[]);
        let mut head = format!(
            "{method} {path} HTTP/1.1\r\nHost: {authority}\r\nConnection: close\r\n\
             Content-Length: {}\r\n",
            body.len()
        );
        if let Some(content_type) = content_type {
            head.push_str(&format!("Content-Type: {content_type}\r\n"));
        }
        head.push_str("\r\n");

        stream.write_all(head.as_bytes()).expect("write head");
        stream.write_all(body).expect("write body");
        stream.flush().expect("flush");

        let raw = read_response(&mut stream);

        let split = raw
            .windows(4)
            .position(|window| window == b"\r\n\r\n")
            .expect("headers end");
        let headers = String::from_utf8_lossy(&raw[..split]).into_owned();
        let status = headers
            .lines()
            .next()
            .and_then(|line| line.split_whitespace().nth(1))
            .and_then(|code| code.parse().ok())
            .expect("status line");

        let mut body = raw[split + 4..].to_vec();
        // `Connection: close` means the body may still be chunked, because
        // axum decides that, not us.
        if headers
            .to_ascii_lowercase()
            .contains("transfer-encoding: chunked")
        {
            body = dechunk(&body);
        }
        Response {
            status,
            body,
            headers,
        }
    }

    /// Reads exactly one HTTP response, and stops there.
    ///
    /// Not `read_to_end`: that waits for the server's `FIN` after the answer
    /// is already in hand, and a host closing a connection with anything still
    /// unread in its receive queue must send `RST` instead — which fails the
    /// pending read with `ConnectionReset` for a response that arrived
    /// perfectly well. `round_trip.rs` carries the long version of the note;
    /// this is the same client and had the same latent flake.
    fn read_response(stream: &mut TcpStream) -> Vec<u8> {
        let mut raw = Vec::new();
        let mut buffer = [0_u8; 8192];
        while !is_complete(&raw) {
            match stream.read(&mut buffer) {
                Ok(0) => break,
                Ok(read) => raw.extend_from_slice(&buffer[..read]),
                Err(error) if error.kind() == ErrorKind::Interrupted => {}
                Err(error)
                    if matches!(
                        error.kind(),
                        ErrorKind::ConnectionReset | ErrorKind::ConnectionAborted
                    ) =>
                {
                    panic!(
                        "the connection was reset after {} incomplete bytes ({error}): {}",
                        raw.len(),
                        String::from_utf8_lossy(&raw)
                    )
                }
                Err(error) => panic!("read failed after {} bytes: {error}", raw.len()),
            }
        }
        raw
    }

    /// Whether `raw` already holds a whole response. A response with neither
    /// `Content-Length` nor `chunked` is delimited by the close itself.
    fn is_complete(raw: &[u8]) -> bool {
        let Some(split) = raw.windows(4).position(|window| window == b"\r\n\r\n") else {
            return false;
        };
        let headers = String::from_utf8_lossy(&raw[..split]).to_ascii_lowercase();
        let body = &raw[split + 4..];
        if headers.contains("transfer-encoding: chunked") {
            return chunks_are_terminated(body);
        }
        match headers
            .lines()
            .find_map(|line| line.strip_prefix("content-length:"))
            .and_then(|value| value.trim().parse::<usize>().ok())
        {
            Some(length) => body.len() >= length,
            None => false,
        }
    }

    /// Whether a chunked body has reached its zero-length terminator.
    fn chunks_are_terminated(mut input: &[u8]) -> bool {
        loop {
            let Some(end) = input.windows(2).position(|w| w == b"\r\n") else {
                return false;
            };
            let Ok(size) = usize::from_str_radix(String::from_utf8_lossy(&input[..end]).trim(), 16)
            else {
                return false;
            };
            let start = end + 2;
            if size == 0 {
                // The zero-sized chunk is followed by a trailer section. With
                // no trailers that section is one final CRLF; with trailers it
                // ends at the first empty line.
                let trailers = &input[start..];
                return trailers.starts_with(b"\r\n")
                    || trailers.windows(4).any(|window| window == b"\r\n\r\n");
            }
            if input.len() < start + size + 2 {
                return false;
            }
            input = &input[start + size + 2..];
        }
    }

    fn dechunk(mut input: &[u8]) -> Vec<u8> {
        let mut out = Vec::new();
        loop {
            let Some(end) = input.windows(2).position(|w| w == b"\r\n") else {
                break;
            };
            let size = usize::from_str_radix(String::from_utf8_lossy(&input[..end]).trim(), 16)
                .unwrap_or(0);
            if size == 0 {
                break;
            }
            let start = end + 2;
            out.extend_from_slice(&input[start..start + size]);
            input = &input[start + size + 2..];
        }
        out
    }

    pub fn get(url: &str) -> Response {
        request("GET", url, None, None)
    }

    pub fn delete(url: &str) -> Response {
        request("DELETE", url, None, None)
    }

    pub fn post_json(url: &str, body: &serde_json::Value) -> Response {
        request(
            "POST",
            url,
            Some("application/json"),
            Some(body.to_string().as_bytes()),
        )
    }

    pub fn post_bytes(url: &str, content_type: &str, body: &[u8]) -> Response {
        request("POST", url, Some(content_type), Some(body))
    }

    pub fn put_json(url: &str, body: &serde_json::Value) -> Response {
        request(
            "PUT",
            url,
            Some("application/json"),
            Some(body.to_string().as_bytes()),
        )
    }
}

fn error_code(response: &http::Response) -> String {
    response.json()["error"]["code"]
        .as_str()
        .unwrap_or_default()
        .to_owned()
}

fn create_project(harness: &Harness, id: &str) -> Value {
    let response = http::post_json(
        &harness.url("/api/projects"),
        &json!({ "id": id, "width": 400.0, "height": 200.0, "background": "#ffffff" }),
    );
    assert_eq!(response.status, 201, "{}", response.json());
    response.json()
}

fn add_text(harness: &Harness, id: &str, family: &str) -> Value {
    let response = http::post_json(
        &harness.url(&format!("/api/projects/{id}/operations")),
        &json!({
            "operation": {
                "op": "create",
                "position": { "at": "root" },
                "transform": { "x": 10.0, "y": 10.0, "width": 380.0, "height": 80.0 },
                "type": "text",
                "text": "over http",
                "fontFamily": family,
                "fontSize": 32.0,
                "color": "#101820",
                "align": "left",
                "lineHeight": 1.2
            },
            "actor": { "kind": "agent", "name": "the test" }
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    response.json()
}

#[test]
fn page_sets_are_listed_and_resolved_read_only() {
    let harness = Harness::start();
    assert_eq!(
        http::get(&harness.url("/api/page-sets")).json()["pageSets"],
        json!([])
    );

    for id in ["cover", "inside", "back"] {
        create_project(&harness, id);
    }
    let sets = harness.root().join("page-sets");
    std::fs::create_dir_all(&sets).unwrap();
    std::fs::write(
        sets.join("middle.json"),
        r#"{"pages":[{"project":"inside"}]}"#,
    )
    .unwrap();
    std::fs::write(
        sets.join("deck.json"),
        r#"{"pages":[{"project":"cover"},{"set":"middle"},{"project":"back"}]}"#,
    )
    .unwrap();
    std::fs::write(sets.join("loop.json"), r#"{"pages":[{"set":"loop"}]}"#).unwrap();
    std::fs::write(
        sets.join("holes.json"),
        r#"{"pages":[{"project":"gone"},{"set":"nowhere"}]}"#,
    )
    .unwrap();

    assert_eq!(
        http::get(&harness.url("/api/page-sets")).json()["pageSets"],
        json!(["deck", "holes", "loop", "middle"])
    );

    let deck = http::get(&harness.url("/api/page-sets/deck"));
    assert_eq!(deck.status, 200, "{}", deck.json());
    let deck = deck.json();
    assert_eq!(deck["name"], "deck");
    let pages: Vec<&str> = deck["pages"]
        .as_array()
        .unwrap()
        .iter()
        .map(|page| page["project"].as_str().unwrap())
        .collect();
    assert_eq!(pages, ["cover", "inside", "back"]);
    assert_eq!(deck["pages"][1]["via"], json!(["deck", "middle"]));

    let looped = http::get(&harness.url("/api/page-sets/loop"));
    assert_eq!(looped.status, 422);
    assert_eq!(error_code(&looped), "pageSetLoop");
    assert_eq!(
        looped.json()["error"]["details"]["chain"],
        json!(["loop", "loop"])
    );

    let holes = http::get(&harness.url("/api/page-sets/holes"));
    assert_eq!(holes.status, 422);
    assert_eq!(error_code(&holes), "pageSetMemberMissing");
    assert_eq!(
        holes.json()["error"]["details"]["missing"]
            .as_array()
            .unwrap()
            .len(),
        2
    );

    let none = http::get(&harness.url("/api/page-sets/none"));
    assert_eq!(none.status, 404);
    assert_eq!(error_code(&none), "pageSetNotFound");

    let bad = http::get(&harness.url("/api/page-sets/CON"));
    assert_eq!(bad.status, 400);
    assert_eq!(error_code(&bad), "invalidPageSetName");
}

#[test]
fn first_run_creates_a_valid_workspace() {
    let harness = Harness::start();

    // Exit test, part three. This runs for real on Windows and Linux in CI;
    // the macOS location is a pure function of the environment and is unit
    // tested in `assemblash-core`, not executed, until macOS joins the matrix.
    assert!(harness.root().join(PROJECTS_DIR).is_dir());
    assert!(harness.root().join(FONTS_DIR).is_dir());
    assert!(harness.root().join(CONFIG_FILE).is_file());

    let version = http::get(&harness.url("/api/version")).json();
    assert_eq!(version["name"], "assemblash");
    assert_eq!(version["schemaVersion"], 1);

    // A workspace with nothing in it lists nothing, rather than failing.
    let projects = http::get(&harness.url("/api/projects")).json();
    assert_eq!(projects["projects"], json!([]));

    // And the store the workspace made is readable, and empty.
    assert_eq!(
        http::get(&harness.url("/api/fonts")).json()["families"],
        json!([])
    );
}

#[test]
fn unsupported_creation_paints_and_image_shape_fills_are_refused_without_writes() {
    let harness = Harness::start();
    for (id, width, background) in [
        ("invalid-dimension", -1, "#ffffff"),
        ("invalid-color", 40, "#invalid"),
    ] {
        let refused = http::post_json(
            &harness.url("/api/projects"),
            &json!({ "id": id, "width": width, "height": 20, "background": background }),
        );
        assert_eq!(refused.status, 422, "{}", refused.json());
        assert_eq!(error_code(&refused), "invalidDocument");
        assert!(!harness.root().join(PROJECTS_DIR).join(id).exists());
    }
    let refused = http::post_json(
        &harness.url("/api/projects"),
        &json!({ "id": "invalid", "width": 40, "height": 20, "background": { "kind": "conic" } }),
    );
    assert_eq!(refused.status, 422, "{}", refused.json());
    assert_eq!(error_code(&refused), "operationRefused");
    assert!(!harness.root().join(PROJECTS_DIR).join("invalid").exists());

    create_project(&harness, "poster");
    let path = harness
        .root()
        .join(PROJECTS_DIR)
        .join("poster")
        .join("document.json");
    let before = std::fs::read(&path).unwrap();
    for fill in [
        json!("asset_background"),
        json!({ "kind": "image", "asset": "asset_background" }),
    ] {
        let refused = http::post_json(
            &harness.url("/api/projects/poster/operations"),
            &json!({ "expectedVersion": 0, "operation": {
                "op": "create", "position": { "at": "root" },
                "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
                "type": "shape", "shape": { "kind": "rect" }, "fill": fill
            }}),
        );
        assert_eq!(refused.status, 422, "{}", refused.json());
        assert_eq!(error_code(&refused), "operationRefused");
        assert!(refused.json()["error"]["message"]
            .as_str()
            .unwrap()
            .contains("image layer and clip"));
        assert_eq!(std::fs::read(&path).unwrap(), before);
    }
}

#[test]
fn a_project_round_trips_through_the_api() {
    let harness = Harness::start();

    let created = create_project(&harness, "poster");
    assert_eq!(created["id"], "poster");
    assert_eq!(created["version"], 0);
    assert_eq!(created["layers"], 0);

    let applied = add_text(&harness, "poster", "Noto Sans");
    assert_eq!(applied["version"], 1);
    assert_eq!(applied["created"].as_array().unwrap().len(), 1);
    let layer = applied["created"][0].as_str().unwrap().to_owned();

    let document = http::get(&harness.url("/api/projects/poster/document")).json();
    assert_eq!(document["version"], 1);
    assert_eq!(document["layers"][0]["id"], layer);
    assert_eq!(document["layers"][0]["text"], "over http");

    // The journal recorded who did it.
    let history = http::get(&harness.url("/api/projects/poster/history")).json();
    assert_eq!(history["position"], 1);
    assert_eq!(history["entries"][0]["actor"]["kind"], "agent");
    assert_eq!(history["entries"][0]["actor"]["detail"], "the test");

    assert_eq!(
        http::get(&harness.url("/api/projects/poster/validate")).json()["valid"],
        true
    );

    // Undo and redo, over HTTP, through the same history the CLI uses.
    let undone = http::post_json(&harness.url("/api/projects/poster/undo"), &json!({}));
    assert_eq!(undone.status, 200, "{}", undone.json());
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).json()["layers"],
        json!([])
    );
    http::post_json(&harness.url("/api/projects/poster/redo"), &json!({}));
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).json()["layers"][0]["id"],
        layer.as_str()
    );

    // The listing sees it.
    let listed = http::get(&harness.url("/api/projects")).json();
    assert_eq!(listed["projects"].as_array().unwrap().len(), 1);
    assert_eq!(listed["projects"][0]["id"], "poster");

    // Creating the same project twice is refused rather than overwriting.
    let again = http::post_json(
        &harness.url("/api/projects"),
        &json!({ "id": "poster", "width": 10.0, "height": 10.0 }),
    );
    assert_eq!(again.status, 409);
    assert_eq!(error_code(&again), "projectExists");
}

#[test]
fn a_stale_version_is_a_structured_conflict() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    add_text(&harness, "poster", "Noto Sans");

    let before = http::get(&harness.url("/api/projects/poster/document")).json();
    assert_eq!(before["version"], 1);

    // Exit test, part two: a write against a version that has moved on.
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": { "op": "delete", "id": before["layers"][0]["id"] },
            "expectedVersion": 0
        }),
    );
    assert_eq!(response.status, 409);
    let body = response.json();
    assert_eq!(body["error"]["code"], "versionConflict");
    assert_eq!(body["error"]["details"]["expected"], 0);
    assert_eq!(body["error"]["details"]["actual"], 1);

    // And the refusal changed nothing.
    let after = http::get(&harness.url("/api/projects/poster/document")).json();
    assert_eq!(after, before);

    // The right version goes through.
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": { "op": "delete", "id": before["layers"][0]["id"] },
            "expectedVersion": 1
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["version"], 2);
}

#[test]
fn a_dry_run_reports_without_changing_anything() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    add_text(&harness, "poster", "Noto Sans");
    let before = http::get(&harness.url("/api/projects/poster/document")).json();

    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": { "op": "delete", "id": before["layers"][0]["id"] },
            "dryRun": true
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    let body = response.json();
    assert_eq!(body["dryRun"], true);
    assert_eq!(body["removed"].as_array().unwrap().len(), 1);
    assert!(body["transaction"].is_null());

    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).json(),
        before
    );
}

#[test]
fn an_operation_batch_is_atomic_and_undoes_in_one_step() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    let response = http::post_json(
        &harness.url("/api/projects/poster/operation-batches"),
        &json!({
            "expectedVersion": 0,
            "label": "Add heading and body",
            "actor": { "kind": "human", "name": "batch test" },
            "commands": [
                {
                    "op": "create",
                    "position": { "at": "root" },
                    "transform": { "x": 10.0, "y": 10.0, "width": 300.0, "height": 40.0 },
                    "type": "text",
                    "text": "Heading",
                    "fontFamily": "Noto Sans",
                    "fontSize": 32.0
                },
                {
                    "op": "create",
                    "position": { "at": "root" },
                    "transform": { "x": 10.0, "y": 60.0, "width": 300.0, "height": 30.0 },
                    "type": "text",
                    "text": "Body",
                    "fontFamily": "Noto Sans",
                    "fontSize": 16.0
                }
            ]
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    let body = response.json();
    assert_eq!(body["version"], 1);
    assert_eq!(body["created"].as_array().unwrap().len(), 2);
    assert!(body["transactionId"].as_str().unwrap().starts_with("txn_"));

    let history = http::get(&harness.url("/api/projects/poster/history")).json();
    assert_eq!(history["position"], 1);
    assert_eq!(history["entries"][0]["kind"], "batchApplied");
    assert_eq!(history["entries"][0]["label"], "Add heading and body");

    http::post_json(&harness.url("/api/projects/poster/undo"), &json!({}));
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).json()["layers"],
        json!([])
    );
    http::post_json(&harness.url("/api/projects/poster/redo"), &json!({}));
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).json()["layers"]
            .as_array()
            .unwrap()
            .len(),
        2
    );
}

#[test]
fn a_refused_batch_rolls_back_every_earlier_command() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let before = http::get(&harness.url("/api/projects/poster/document")).json();

    let response = http::post_json(
        &harness.url("/api/projects/poster/operation-batches"),
        &json!({
            "expectedVersion": 0,
            "label": "This must roll back",
            "commands": [
                {
                    "op": "create",
                    "position": { "at": "root" },
                    "transform": { "x": 0.0, "y": 0.0, "width": 100.0, "height": 40.0 },
                    "type": "text",
                    "text": "temporary",
                    "fontFamily": "Noto Sans",
                    "fontSize": 16.0
                },
                { "op": "delete", "id": "layer_missing" }
            ]
        }),
    );
    assert_eq!(response.status, 422, "{}", response.json());
    assert_eq!(error_code(&response), "operationRefused");
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).json(),
        before
    );
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/history")).json()["position"],
        0
    );
}

#[test]
fn insert_layer_tree_rebuilds_nested_groups_and_validates_assets() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    let nested = json!({
        "id": "layer_source_group",
        "name": "Copied group",
        "transform": { "x": 20.0, "y": 30.0, "width": 200.0, "height": 100.0 },
        "type": "group",
        "children": [{
            "id": "layer_source_text",
            "name": "Copied text",
            "transform": { "x": 5.0, "y": 6.0, "width": 180.0, "height": 40.0 },
            "type": "text",
            "text": "Nested",
            "fontFamily": "Noto Sans",
            "fontSize": 18.0
        }]
    });
    let response = http::post_json(
        &harness.url("/api/projects/poster/operation-batches"),
        &json!({
            "expectedVersion": 0,
            "label": "Paste layers",
            "commands": [{
                "op": "insertLayerTree",
                "sourceProject": "poster",
                "layers": [nested],
                "offsetX": 12.0,
                "offsetY": 8.0
            }]
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["created"].as_array().unwrap().len(), 2);
    let document = http::get(&harness.url("/api/projects/poster/document")).json();
    assert_ne!(document["layers"][0]["id"], "layer_source_group");
    assert_ne!(
        document["layers"][0]["children"][0]["id"],
        "layer_source_text"
    );
    assert_eq!(document["layers"][0]["children"][0]["text"], "Nested");
    assert_eq!(document["layers"][0]["transform"]["x"], 32.0);

    let before = document;
    let missing_asset = http::post_json(
        &harness.url("/api/projects/poster/operation-batches"),
        &json!({
            "expectedVersion": 1,
            "label": "Invalid paste",
            "commands": [{
                "op": "insertLayerTree",
                "sourceProject": "poster",
                "layers": [{
                    "id": "layer_image",
                    "transform": { "x": 0.0, "y": 0.0, "width": 10.0, "height": 10.0 },
                    "type": "image",
                    "asset": "asset_missing"
                }]
            }]
        }),
    );
    assert_eq!(missing_asset.status, 422, "{}", missing_asset.json());
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).json(),
        before
    );
}

#[test]
fn path_escape_attempts_are_rejected() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    // Exit test, part one. Each of these is a way of asking the server to put
    // something outside the workspace, and each must be refused before it
    // reaches the filesystem.
    let escapes = [
        // Encoded separators, which the router hands over decoded.
        "%2e%2e%2f%2e%2e%2fetc",
        "..%2Fsecrets",
        "%2Fetc%2Fpasswd",
        "%2e%2e",
        // A drive letter and a UNC path.
        "C%3A%5CWindows",
        "%5C%5Cserver%5Cshare",
        // Names the operating system reserves.
        "CON",
        "nul",
        // A dotfile.
        ".ssh",
    ];
    for escape in escapes {
        let response = http::get(&harness.url(&format!("/api/projects/{escape}/document")));
        assert!(
            matches!(response.status, 400 | 404 | 301 | 405),
            "{escape} returned {}: {}",
            response.status,
            String::from_utf8_lossy(&response.body)
        );
        if response.status == 400 {
            assert_eq!(error_code(&response), "invalidProjectId", "{escape}");
        }
    }

    // Creating one is refused at the same gate, and nothing is left behind.
    for escape in ["../outside", "a/b", "..", ".hidden"] {
        let response = http::post_json(
            &harness.url("/api/projects"),
            &json!({ "id": escape, "width": 10.0, "height": 10.0 }),
        );
        // 400: the id fails to deserialise, because `ProjectId` is checked
        // on the way in rather than by each handler remembering to.
        assert_eq!(response.status, 400, "{escape} was not refused");
        assert_eq!(error_code(&response), "malformedRequest", "{escape}");
    }
    let outside = harness.root().parent().unwrap().join("outside");
    assert!(!outside.exists(), "a project escaped the workspace");

    // Only the one real project exists.
    let entries: Vec<String> = std::fs::read_dir(harness.root().join(PROJECTS_DIR))
        .unwrap()
        .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    assert_eq!(entries, ["poster"]);
}

#[test]
fn an_uploaded_filename_never_becomes_a_path() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    let png = solid_png();
    for hostile in [
        "../../evil.png",
        "..\\..\\evil.png",
        "/etc/passwd.png",
        "C:\\evil.png",
        ".hidden.png",
        "no-extension",
        "trailing.",
    ] {
        let response = http::post_bytes(
            &harness.url(&format!(
                "/api/projects/poster/assets?filename={}",
                urlencode(hostile)
            )),
            "application/octet-stream",
            &png,
        );
        assert_eq!(response.status, 400, "{hostile} was accepted");
    }

    // An ordinary name works, and what lands on disk is named by the content
    // hash rather than by anything the client sent.
    let response = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=swatch.png"),
        "image/png",
        &png,
    );
    assert_eq!(response.status, 201, "{}", response.json());
    let body = response.json();
    let stored = body["asset"]["path"].as_str().unwrap();
    assert!(stored.ends_with(".png"), "{stored}");
    assert!(!stored.contains("swatch"), "{stored}");
    assert_eq!(
        body["asset"]["hash"].as_str().unwrap(),
        assemblash_core::storage::hash_bytes(&png)
    );

    let assets = harness
        .root()
        .join(PROJECTS_DIR)
        .join("poster")
        .join("assets");
    assert!(assets.join(stored).is_file());

    // No scratch file was left behind.
    let leftovers: Vec<String> =
        std::fs::read_dir(harness.root().join(PROJECTS_DIR).join("poster"))
            .unwrap()
            .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
            .filter(|name| name.starts_with("upload"))
            .collect();
    assert!(leftovers.is_empty(), "left behind {leftovers:?}");
}

#[test]
fn rendering_needs_a_font_the_store_actually_has() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    add_text(&harness, "poster", "Nothing Installed");

    let response = http::get(&harness.url("/api/projects/poster/preview.png"));
    assert_eq!(response.status, 422);
    let body = response.json();
    assert_eq!(body["error"]["code"], "missingFont");
    assert_eq!(body["error"]["details"]["family"], "Nothing Installed");

    // With the font installed, the same request produces a PNG.
    let fixture = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
    let mut store =
        assemblash_renderer::store::FontStore::open(harness.root().join(FONTS_DIR)).unwrap();
    store
        .import_file(&fixture, None, Some("OFL-1.1".into()))
        .unwrap();

    create_project(&harness, "second");
    add_text(&harness, "second", "Noto Sans");
    let response = http::get(&harness.url("/api/projects/second/preview.png"));
    assert_eq!(
        response.status,
        200,
        "{}",
        String::from_utf8_lossy(&response.body)
    );
    assert_eq!(&response.body[1..4], b"PNG");

    // Twice, identically: a preview of an unchanged document carries no
    // timestamp, so a client may cache it.
    let again = http::get(&harness.url("/api/projects/second/preview.png"));
    assert_eq!(again.body, response.body);
}

#[test]
fn preview_filters_support_the_editors_local_drag_compositor() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let fixture = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
    let mut store =
        assemblash_renderer::store::FontStore::open(harness.root().join(FONTS_DIR)).unwrap();
    store
        .import_file(&fixture, None, Some("OFL-1.1".into()))
        .unwrap();
    let created = add_text(&harness, "poster", "Noto Sans");
    let layer = created["created"][0].as_str().unwrap();

    let normal = http::get(&harness.url("/api/projects/poster/preview.png"));
    let base =
        http::get(&harness.url(&format!("/api/projects/poster/preview.png?exclude={layer}")));
    let selected =
        http::get(&harness.url(&format!("/api/projects/poster/preview.png?only={layer}")));
    assert_eq!(normal.status, 200);
    assert_eq!(base.status, 200);
    assert_eq!(selected.status, 200);
    assert_ne!(normal.body, base.body);
    assert_ne!(normal.body, selected.body);

    let upload = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=preview-background.png"),
        "image/png",
        &solid_png(),
    );
    assert_eq!(upload.status, 201, "{}", upload.json());
    let asset = upload.json()["asset"]["id"].as_str().unwrap().to_owned();
    let set_background = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({"operation": {
            "op": "updateCanvas",
            "backgroundImage": {"asset": asset}
        }}),
    );
    assert_eq!(set_background.status, 200, "{}", set_background.json());

    let normal_with_image = http::get(&harness.url("/api/projects/poster/preview.png"));
    let base_with_image =
        http::get(&harness.url(&format!("/api/projects/poster/preview.png?exclude={layer}")));
    let selected_with_image =
        http::get(&harness.url(&format!("/api/projects/poster/preview.png?only={layer}")));
    assert_eq!(normal_with_image.status, 200);
    assert_eq!(base_with_image.status, 200);
    assert_eq!(selected_with_image.status, 200);
    assert_ne!(normal.body, normal_with_image.body);
    assert_ne!(base.body, base_with_image.body);
    assert_eq!(
        selected_with_image.body, selected.body,
        "the `only` preview must omit canvas backgrounds, including images"
    );

    let layout = http::get(&harness.url(&format!(
        "/api/projects/poster/text-layout?id={layer}&width=90"
    )));
    assert_eq!(layout.status, 200, "{}", layout.json());
    assert!(layout.json()["lineCount"].as_u64().unwrap() >= 2);
    assert!(layout.json()["height"].as_f64().unwrap() > 32.0);

    let both = http::get(&harness.url(&format!(
        "/api/projects/poster/preview.png?only={layer}&exclude={layer}"
    )));
    assert_eq!(both.status, 400);
    assert_eq!(error_code(&both), "invalidPreviewFilter");
}

/// Writes a template project straight onto disk, before the server opens it.
///
/// `slots` is a document field with no operation that sets it — a template is
/// authored by writing one — so this is how a template gets into a workspace
/// in a test as well as in life.
fn write_template(harness: &Harness, id: &str, family: &str) {
    use assemblash_core::document::{Extras, TextAlign, TextLayer, Transform};
    use assemblash_core::{Color, Document, Layer, LayerId, SequentialIdSource, Slot, SlotKind};

    let directory = harness.root().join(PROJECTS_DIR).join(id);
    std::fs::create_dir_all(&directory).unwrap();

    let mut document = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    document.canvas.background = Some(Color::new("#ffffff"));
    document.layers.push(Layer::new(
        LayerId::new("layer_headline"),
        Transform::new(10.0, 10.0, 380.0, 80.0),
        assemblash_core::LayerKind::Text(TextLayer {
            text: "placeholder".to_owned(),
            font_family: family.to_owned(),
            font_size: 32.0,
            color: Some(Color::new("#101820")),
            align: TextAlign::Left,
            line_height: 1.2,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: assemblash_core::FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: assemblash_core::VerticalAlign::Top,
            runs: Vec::new(),
            extra: Extras::new(),
        }),
    ));
    document.slots = vec![Slot {
        name: "headline".to_owned(),
        layer: LayerId::new("layer_headline"),
        kind: SlotKind::Text,
        description: Some("The big line".to_owned()),
        required: true,
        extra: Extras::new(),
    }];

    // Dropped straight away: holding the session would keep the lock the
    // server needs when it opens the project itself.
    drop(assemblash_core::Session::create(&directory, document, None).unwrap());
}

fn install_test_font(harness: &Harness) {
    let fixture = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
    let mut store =
        assemblash_renderer::store::FontStore::open(harness.root().join(FONTS_DIR)).unwrap();
    store
        .import_file(&fixture, None, Some("OFL-1.1".into()))
        .unwrap();
}

#[test]
fn a_reported_stale_lock_can_be_recovered_without_removing_a_changed_claim() {
    let harness = Harness::start();
    let directory = harness.root().join(PROJECTS_DIR).join("stale");
    let mut ids = assemblash_core::SequentialIdSource::new();
    let document = assemblash_core::Document::new(&mut ids, 320.0, 180.0);
    drop(assemblash_core::Session::create(&directory, document, None).unwrap());
    let lock = directory.join(assemblash_core::session::LOCK_FILE);
    std::fs::write(&lock, "{\"pid\":424242}").unwrap();

    let gallery = http::get(&harness.url("/api/projects/stale/thumbnail.png?view=gallery"));
    assert_eq!(gallery.status, 200);
    assert_eq!(std::fs::read_to_string(&lock).unwrap(), "{\"pid\":424242}");

    let refused = http::get(&harness.url("/api/projects/stale/document"));
    assert_eq!(refused.status, 409);
    assert_eq!(error_code(&refused), "projectLocked");
    assert_eq!(refused.json()["error"]["details"]["pid"], 424242);

    let changed = http::post_json(
        &harness.url("/api/projects/stale/recover-lock"),
        &json!({ "expectedPid": 7 }),
    );
    assert_eq!(changed.status, 409);
    assert!(lock.exists(), "a different claim must be preserved");

    let recovered = http::post_json(
        &harness.url("/api/projects/stale/recover-lock"),
        &json!({ "expectedPid": 424242 }),
    );
    assert_eq!(recovered.status, 200, "{}", recovered.json());
    assert_eq!(recovered.json()["unlocked"], true);
    assert!(!lock.exists());

    let opened = http::get(&harness.url("/api/projects/stale/document"));
    assert_eq!(opened.status, 200, "{}", opened.json());
}

#[test]
fn a_variant_batch_is_readable_back_and_repeatable() {
    // What the interface's gallery needs: render a batch, then fetch each
    // produced PNG. The bytes it gets must be the bytes the batch hashed,
    // or a gallery would be showing something other than what was made.
    let harness = Harness::start();
    install_test_font(&harness);
    write_template(&harness, "flyer", "Noto Sans");

    let slots = http::get(&harness.url("/api/projects/flyer/slots")).json();
    assert_eq!(slots["isTemplate"], true);
    assert_eq!(slots["slots"][0]["name"], "headline");
    assert_eq!(slots["slots"][0]["required"], true);

    let request = json!({
        "scale": 1.0,
        "variants": [
            { "name": "one", "values": { "headline": "First" } },
            { "name": "two", "values": { "headline": "Second" } }
        ]
    });
    let response = http::post_json(&harness.url("/api/projects/flyer/variants"), &request);
    assert_eq!(response.status, 200, "{}", response.json());
    let batch = response.json();
    let variants = batch["variants"].as_array().unwrap().clone();
    assert_eq!(variants.len(), 2);

    for variant in &variants {
        let name = variant["name"].as_str().unwrap();
        let png = http::get(&harness.url(&format!("/api/projects/flyer/exports/{name}.png")));
        assert_eq!(png.status, 200, "{name}");
        assert_eq!(&png.body[1..4], b"PNG", "{name}");
        assert_eq!(
            assemblash_core::storage::hash_bytes(&png.body),
            variant["hash"].as_str().unwrap(),
            "what was served is not what the batch reported for {name}"
        );
        assert_eq!(png.body.len(), variant["bytes"].as_u64().unwrap() as usize);
    }

    // Two different values must not produce the same picture, or the test
    // above would pass on a batch that ignored its input.
    assert_ne!(variants[0]["hash"], variants[1]["hash"]);

    // The same values again produce the same hashes: a batch is as
    // reproducible as a single render (NFR-3).
    let again = http::post_json(&harness.url("/api/projects/flyer/variants"), &request).json();
    assert_eq!(again["variants"], batch["variants"]);

    // And the template itself was not touched.
    let document = http::get(&harness.url("/api/projects/flyer/document")).json();
    assert_eq!(document["layers"][0]["text"], "placeholder");
    assert_eq!(document["version"], 0);
}

#[test]
fn an_export_name_never_becomes_a_path() {
    let harness = Harness::start();
    install_test_font(&harness);
    write_template(&harness, "flyer", "Noto Sans");
    http::post_json(
        &harness.url("/api/projects/flyer/variants"),
        &json!({ "variants": [{ "name": "one", "values": { "headline": "First" } }] }),
    );

    // A name that is not a plain stem plus `.png` is refused before anything
    // reads the filesystem — the same rule that named the file in the first
    // place (PRD §10.1).
    for hostile in [
        "..%2F..%2Fdocument.json",
        "..%2Fdocument.json",
        "document.json",
        "one",
        "one.png.png",
        "%2E%2E.png",
        "%2Fetc%2Fpasswd.png",
        "C%3A%5CWindows%5Cwin.ini.png",
    ] {
        let response = http::get(&harness.url(&format!("/api/projects/flyer/exports/{hostile}")));
        assert!(
            matches!(response.status, 400 | 404 | 301 | 405),
            "{hostile} returned {}: {}",
            response.status,
            String::from_utf8_lossy(&response.body)
        );
        if response.status == 400 {
            assert_eq!(error_code(&response), "invalidExportName", "{hostile}");
        }
    }

    // A well-formed name for something that was never rendered is a plain
    // not-found, not an error about the shape of the request.
    let missing = http::get(&harness.url("/api/projects/flyer/exports/never-made.png"));
    assert_eq!(missing.status, 404);
    assert_eq!(error_code(&missing), "noSuchExport");
}

#[test]
fn overlaps_over_http_match_the_cli() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    // Three boxes that pile up, and one on its own.
    let mut ids = Vec::new();
    for (x, y, width, height) in [
        (0.0, 0.0, 100.0, 100.0),
        (50.0, 50.0, 100.0, 100.0),
        (80.0, 80.0, 100.0, 100.0),
        (300.0, 150.0, 50.0, 40.0),
    ] {
        let created = http::post_json(
            &harness.url("/api/projects/poster/operations"),
            &json!({
                "operation": {
                    "op": "create",
                    "position": { "at": "root" },
                    "transform": { "x": x, "y": y, "width": width, "height": height },
                    "type": "text",
                    "text": "box",
                    "fontFamily": "Noto Sans",
                    "fontSize": 12.0
                }
            }),
        );
        assert_eq!(created.status, 200, "{}", created.json());
        ids.push(created.json()["created"][0].as_str().unwrap().to_owned());
    }

    // What `assemblash overlaps <project>` computes, through the same two
    // functions the command calls.
    let project = harness.root().join(PROJECTS_DIR).join("poster");
    let session = assemblash_core::Session::open_read_only(&project).unwrap();
    let expected = assemblash_core::layout::find_overlaps(
        session.document(),
        &assemblash_core::layout::all_layer_ids(session.document()),
    )
    .unwrap()
    .into_iter()
    .map(|(first, second)| json!([first.to_string(), second.to_string()]))
    .collect::<Vec<_>>();
    assert_eq!(
        expected,
        vec![
            json!([ids[0], ids[1]]),
            json!([ids[0], ids[2]]),
            json!([ids[1], ids[2]])
        ],
        "the fixture is not three overlapping layers and one disjoint one"
    );

    let response = http::get(&harness.url("/api/projects/poster/overlaps"));
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["pairs"], json!(expected));

    // `?layers=` narrows the set, exactly as the command's positional list
    // does — repeated or comma-separated, either spelling.
    let narrowed = http::get(&harness.url(&format!(
        "/api/projects/poster/overlaps?layers={}&layers={}",
        ids[0], ids[3]
    )));
    assert_eq!(narrowed.status, 200, "{}", narrowed.json());
    assert_eq!(narrowed.json()["pairs"], json!([]));

    let commas = http::get(&harness.url(&format!(
        "/api/projects/poster/overlaps?layers={},{}",
        ids[1], ids[2]
    )));
    assert_eq!(commas.json()["pairs"], json!([[ids[1], ids[2]]]));

    // A layer that is not there is refused, not answered with an empty list.
    let missing = http::get(&harness.url("/api/projects/poster/overlaps?layers=layer_nope"));
    assert_eq!(missing.status, 422, "{}", missing.json());
    assert_eq!(error_code(&missing), "operationRefused");
}

/// An SVG asset whose text has no font stops the export (D12(a)).
///
/// This test used to prove the 1.3.0 warning: the export returned `200` with
/// `svgAssetTextWithoutFont` attached, and the PNG was written with the words
/// missing. That was the wrong trade — a caller that does not read the
/// warnings array gets a picture with a hole in it and a success code — so the
/// same document is a typed refusal now, and this proves the refusal that
/// replaced the warning. The second half is the way out the message points at,
/// which has to work or the refusal is just a wall.
#[test]
fn svg_asset_text_with_no_loaded_font_is_refused() {
    let harness = Harness::start();
    install_test_font(&harness);
    create_project(&harness, "poster");

    // An asset whose `<text>` names a family nothing loaded. Fonts are
    // resolved from the families *text layers* name, so this draws as
    // nothing and always has.
    let svg = concat!(
        r#"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50">"#,
        r##"<rect width="100" height="50" fill="#eeeeee"/>"##,
        r#"<text x="4" y="30" font-family="Nowhere Sans" font-size="20">label</text>"#,
        "</svg>"
    );
    let uploaded = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=label.svg"),
        "image/svg+xml",
        svg.as_bytes(),
    );
    assert_eq!(uploaded.status, 201, "{}", uploaded.json());
    let asset = uploaded.json()["asset"]["id"].as_str().unwrap().to_owned();

    let created = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": {
                "op": "create",
                "position": { "at": "root" },
                "transform": { "x": 10.0, "y": 10.0, "width": 100.0, "height": 50.0 },
                "type": "svg",
                "asset": asset,
                "fit": "contain"
            }
        }),
    );
    assert_eq!(created.status, 200, "{}", created.json());
    let layer = created.json()["created"][0].as_str().unwrap().to_owned();

    let refused = http::post_json(
        &harness.url("/api/projects/poster/export"),
        &json!({ "name": "with-svg" }),
    );
    assert_eq!(refused.status, 422, "{}", refused.json());
    assert_eq!(error_code(&refused), "renderFailed");
    let message = refused.json()["error"]["message"]
        .as_str()
        .unwrap_or_default()
        .to_owned();
    assert!(message.contains(&asset), "must name the asset: {message}");
    assert!(
        message.contains("Nowhere Sans"),
        "and the family nothing loaded: {message}"
    );
    assert!(
        !harness
            .root()
            .join("projects/poster/exports/with-svg.png")
            .exists(),
        "a refused export writes no file"
    );

    // And the way out: a text layer in a family that is installed makes that
    // family load, and an asset that names *it* draws. Both halves are needed
    // — the loader only ever sees what text layers ask for — which is why the
    // offending layer is replaced rather than just accompanied.
    add_text(&harness, "poster", "Noto Sans");
    let deleted = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": { "op": "delete", "id": layer } }),
    );
    assert_eq!(deleted.status, 200, "{}", deleted.json());

    let loadable = concat!(
        r#"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50">"#,
        r##"<rect width="100" height="50" fill="#eeeeee"/>"##,
        r#"<text x="4" y="30" font-family="Noto Sans" font-size="20">label</text>"#,
        "</svg>"
    );
    let uploaded = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=loadable.svg"),
        "image/svg+xml",
        loadable.as_bytes(),
    );
    assert_eq!(uploaded.status, 201, "{}", uploaded.json());
    let asset = uploaded.json()["asset"]["id"].as_str().unwrap().to_owned();
    let created = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": {
                "op": "create",
                "position": { "at": "root" },
                "transform": { "x": 10.0, "y": 10.0, "width": 100.0, "height": 50.0 },
                "type": "svg",
                "asset": asset,
                "fit": "contain"
            }
        }),
    );
    assert_eq!(created.status, 200, "{}", created.json());

    let exported = http::post_json(
        &harness.url("/api/projects/poster/export"),
        &json!({ "name": "with-svg" }),
    );
    assert_eq!(exported.status, 200, "{}", exported.json());
    assert_eq!(exported.json()["path"], "exports/with-svg.png");
    assert!(harness
        .root()
        .join("projects/poster/exports/with-svg.png")
        .is_file());
}

#[test]
fn text_across_the_margin_exports_with_content_outside_margins() {
    let harness = Harness::start();
    install_test_font(&harness);
    // Written on disk before the server opens it: no operation sets margins.
    let project = harness.root().join(PROJECTS_DIR).join("print");
    std::fs::create_dir_all(&project).unwrap();
    let document: assemblash_core::Document = serde_json::from_value(json!({
        "schemaVersion": 1,
        "id": "doc_01M61CXXZ0X2V89DQ9T8Z3VF00",
        "version": 0,
        "canvas": {
            "width": 400.0,
            "height": 200.0,
            "margins": { "top": 20, "right": 20, "bottom": 20, "left": 20 }
        },
        "assets": [],
        "layers": [{
            "id": "layer_01M61CXXZ0X2V89DQ9T8Z3VF01",
            "transform": { "x": 8.0, "y": 40.0, "width": 300.0, "height": 60.0, "rotation": 0.0 },
            "type": "text",
            "text": "Across the margin",
            "fontFamily": "Noto Sans",
            "fontSize": 24.0,
            "color": "#101820",
            "align": "left",
            "lineHeight": 1.2
        }]
    }))
    .unwrap();
    assemblash_core::storage::save(&document, &project).unwrap();

    let exported = http::post_json(
        &harness.url("/api/projects/print/export"),
        &json!({ "name": "proof" }),
    );
    assert_eq!(exported.status, 200, "{}", exported.json());
    let warnings = exported.json()["warnings"].clone();
    assert!(
        warnings.as_array().unwrap().iter().any(|warning| {
            warning["code"] == "contentOutsideMargins"
                && warning["layerId"] == "layer_01M61CXXZ0X2V89DQ9T8Z3VF01"
        }),
        "{warnings}"
    );

    // Every new format reports the same warnings as the PNG.
    for format in ["pdf", "jpeg", "webp"] {
        let other = http::post_json(
            &harness.url("/api/projects/print/export"),
            &json!({ "name": format!("proof-{format}"), "format": format }),
        );
        assert_eq!(other.status, 200, "{format}: {}", other.json());
        assert_eq!(other.json()["warnings"], warnings, "{format}");
    }
}

#[test]
fn a_cmyk_export_is_refused_typed() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let refused = http::post_json(
        &harness.url("/api/projects/poster/export"),
        &json!({ "name": "cmyk", "colorSpace": "cmyk" }),
    );
    assert_eq!(refused.status, 422, "{}", refused.json());
    assert_eq!(error_code(&refused), "colorSpaceNotSupported");
    assert!(refused.json()["error"]["message"]
        .as_str()
        .unwrap()
        .contains("out of scope"));
    assert!(!harness
        .root()
        .join(PROJECTS_DIR)
        .join("poster/exports/cmyk.png")
        .exists());

    let accepted = http::post_json(
        &harness.url("/api/projects/poster/export"),
        &json!({ "name": "srgb", "colorSpace": "srgb" }),
    );
    assert_eq!(accepted.status, 200, "{}", accepted.json());
}

#[test]
fn a_document_with_nothing_to_say_exports_an_empty_warnings_array() {
    let harness = Harness::start();
    install_test_font(&harness);
    create_project(&harness, "poster");
    add_text(&harness, "poster", "Noto Sans");

    let exported = http::post_json(
        &harness.url("/api/projects/poster/export"),
        &json!({ "name": "quiet" }),
    );
    assert_eq!(exported.status, 200, "{}", exported.json());
    assert_eq!(
        exported.json()["warnings"],
        json!([]),
        "the field is always there, so a client need not test for it"
    );

    // And warnings touch no pixel: the same document exported twice is the
    // same bytes, warnings channel or no warnings channel.
    let first = http::get(&harness.url("/api/projects/poster/exports/quiet.png"));
    let again = http::post_json(
        &harness.url("/api/projects/poster/export"),
        &json!({ "name": "quiet-again" }),
    );
    assert_eq!(again.status, 200, "{}", again.json());
    let second = http::get(&harness.url("/api/projects/poster/exports/quiet-again.png"));
    assert_eq!(first.body, second.body);
}

/// How many entries the journal holds, and what version the document is at.
fn journal_and_version(harness: &Harness, project: &str) -> (usize, u64) {
    let history = http::get(&harness.url(&format!("/api/projects/{project}/history"))).json();
    let document = http::get(&harness.url(&format!("/api/projects/{project}/document"))).json();
    (
        history["entries"].as_array().map_or(0, Vec::len),
        document["version"].as_u64().unwrap_or_default(),
    )
}

#[test]
fn an_unknown_property_on_an_update_is_refused() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let created = add_text(&harness, "poster", "Noto Sans");
    let layer = created["created"][0].as_str().unwrap().to_owned();
    let before = journal_and_version(&harness, "poster");

    // Against 1.2.0 this was `200 OK`, a version bump, the layer in
    // `changed`, and a journal entry with no properties in it. A false
    // success is worse than a refusal, so it is a refusal now.
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": { "op": "update", "id": layer, "tracking": 4 } }),
    );
    assert_eq!(response.status, 422, "{}", response.json());
    assert_eq!(error_code(&response), "operationRefused");
    let message = response.json()["error"]["message"]
        .as_str()
        .unwrap_or_default()
        .to_owned();
    assert!(
        message.contains("tracking"),
        "the message must name the property: {message}"
    );

    assert_eq!(
        journal_and_version(&harness, "poster"),
        before,
        "a refused operation moves neither the version nor the journal"
    );
}

#[test]
fn an_unknown_property_on_a_create_is_refused() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let before = journal_and_version(&harness, "poster");

    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": {
                "op": "create",
                "position": { "at": "root" },
                "transform": { "x": 0.0, "y": 0.0, "width": 100.0, "height": 40.0 },
                "type": "text",
                "text": "over http",
                "fontFamily": "Noto Sans",
                "fontSize": 32.0,
                "tracking": 9
            }
        }),
    );
    assert_eq!(response.status, 422, "{}", response.json());
    assert_eq!(error_code(&response), "operationRefused");
    assert!(response.json()["error"]["message"]
        .as_str()
        .unwrap_or_default()
        .contains("tracking"));

    assert_eq!(journal_and_version(&harness, "poster"), before);

    // And the same refusal inside a batch, which parses commands its own way.
    // The key has to be one the schema still does not know: `cornerRadius`
    // stood here until 1.6.0 gave shapes rounded corners, at which point this
    // half of the test would have passed for the wrong reason — the batch
    // refusing an update to a layer that is not there rather than refusing
    // the unknown property.
    let batch = http::post_json(
        &harness.url("/api/projects/poster/operation-batches"),
        &json!({
            "expectedVersion": before.1,
            "label": "Add a heading",
            "commands": [{ "op": "update", "id": "layer_nope", "tracking": 4 }]
        }),
    );
    assert_eq!(batch.status, 422, "{}", batch.json());
    assert_eq!(error_code(&batch), "operationRefused");
    assert!(batch.json()["error"]["message"]
        .as_str()
        .unwrap_or_default()
        .contains("tracking"));
    assert_eq!(journal_and_version(&harness, "poster"), before);
}

#[test]
fn refused_operations_and_bad_requests_are_typed() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    // A layer that is not there: a well-formed request the engine declines.
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": { "op": "delete", "id": "layer_nope" } }),
    );
    assert_eq!(response.status, 422);
    assert_eq!(error_code(&response), "operationRefused");

    // An actor kind nobody defined must not silently become `human`.
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": { "op": "delete", "id": "layer_nope" },
            "actor": { "kind": "the-boss" }
        }),
    );
    assert_eq!(response.status, 400);
    assert_eq!(error_code(&response), "badRequest");

    // A project that does not exist.
    let response = http::get(&harness.url("/api/projects/absent/document"));
    assert_eq!(response.status, 404);
    assert_eq!(error_code(&response), "noSuchProject");
}

#[test]
fn the_published_schemas_are_the_ones_the_engine_uses() {
    let harness = Harness::start();

    let document = http::get(&harness.url("/api/schema/document"));
    assert_eq!(document.status, 200);
    assert_eq!(
        String::from_utf8(document.body).unwrap(),
        assemblash_core::schema::document_schema_json()
    );

    let operation = http::get(&harness.url("/api/schema/operation"));
    assert_eq!(operation.status, 200);
    assert_eq!(
        String::from_utf8(operation.body).unwrap(),
        assemblash_core::schema::operation_schema_json()
    );
}

#[test]
fn capabilities_endpoint_serves_the_canonical_listing() {
    let harness = Harness::start();

    let response = http::get(&harness.url("/api/capabilities"));
    assert_eq!(response.status, 200);
    let served: serde_json::Value = serde_json::from_slice(&response.body).unwrap();
    let canonical = serde_json::to_value(assemblash_core::capabilities::capabilities()).unwrap();
    assert_eq!(
        served, canonical,
        "/api/capabilities must serve the core listing, not a copy"
    );
    // The DEF-24 regression, one surface down: what the engine renders, the
    // endpoint advertises.
    let kinds: Vec<&str> = served["effects"]
        .as_array()
        .unwrap()
        .iter()
        .map(|effect| effect["kind"].as_str().unwrap())
        .collect();
    assert!(kinds.contains(&"dropShadow"));
}

fn solid_png() -> Vec<u8> {
    let mut out = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut out, 1, 1);
        encoder.set_color(png::ColorType::Rgba);
        encoder.set_depth(png::BitDepth::Eight);
        let mut writer = encoder.write_header().unwrap();
        writer.write_image_data(&[10, 20, 30, 255]).unwrap();
    }
    out
}

fn urlencode(value: &str) -> String {
    let mut out = String::new();
    for byte in value.bytes() {
        if byte.is_ascii_alphanumeric() || matches!(byte, b'-' | b'_' | b'.' | b'~') {
            out.push(byte as char);
        } else {
            out.push_str(&format!("%{byte:02X}"));
        }
    }
    out
}

#[test]
fn unknown_typed_envelope_fields_are_bad_requests_without_mutation() {
    let harness = Harness::start();
    let create = http::post_json(
        &harness.url("/api/projects"),
        &json!({"id":"bad","width":100.0,"height":100.0,"unknown":true}),
    );
    assert_eq!(create.status, 400);
    create_project(&harness, "poster");
    let before = document_and_history_bytes(&harness, "poster");
    for (path, body) in [
        (
            "/api/projects/poster/operations",
            json!({"operation":{"op":"updateCanvas","width":200.0},"unknown":true}),
        ),
        (
            "/api/projects/poster/operation-batches",
            json!({"expectedVersion":0,"label":"bad","commands":[],"unknown":true}),
        ),
        (
            "/api/projects/poster/operation-batches",
            json!({"expectedVersion":0,"label":"bad macro","commands":[{"op":"insertLayerTree","sourceProject":"poster","layers":[],"offsetx":10}]}),
        ),
        (
            "/api/projects/poster/export",
            json!({"name":"bad","unknown":true}),
        ),
    ] {
        let response = http::post_json(&harness.url(path), &body);
        assert_eq!(response.status, 400, "{path}: {}", response.json());
        assert_eq!(document_and_history_bytes(&harness, "poster"), before);
    }
}

#[test]
fn update_canvas_clears_background_and_undoes_over_http() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let before = http::get(&harness.url("/api/projects/poster/document")).body;
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({"operation":{"op":"updateCanvas","width":500.0,"background":null,"anchor":"center"}}),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    let document = http::get(&harness.url("/api/projects/poster/document")).json();
    assert_eq!(document["canvas"]["width"], 500.0);
    assert!(document["canvas"]["background"].is_null());
    let undone = http::post_json(&harness.url("/api/projects/poster/undo"), &json!({}));
    assert_eq!(undone.status, 200, "{}", undone.json());
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).body,
        before
    );
}

#[test]
fn project_creation_accepts_a_gradient_background() {
    let harness = Harness::start();
    let gradient = json!({
        "kind": "linear",
        "angle": 0.0,
        "stops": [
            { "offset": 0.0, "color": "#112233", "alpha": 1.0 },
            { "offset": 1.0, "color": "#ddeeff", "alpha": 1.0 }
        ]
    });
    let created = http::post_json(
        &harness.url("/api/projects"),
        &json!({
            "id": "gradient",
            "width": 200.0,
            "height": 100.0,
            "background": gradient
        }),
    );
    assert_eq!(created.status, 201, "{}", created.json());
    let document = http::get(&harness.url("/api/projects/gradient/document")).json();
    assert_eq!(document["canvas"]["background"], gradient);
}

#[test]
fn background_images_are_typed_reversible_and_checked_over_http() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let upload = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=swatch.png"),
        "image/png",
        &solid_png(),
    );
    assert_eq!(upload.status, 201, "{}", upload.json());
    let asset = upload.json()["asset"]["id"].as_str().unwrap().to_owned();
    let before = document_and_history_bytes(&harness, "poster");

    let set = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": {
            "op": "updateCanvas",
            "backgroundImage": { "asset": asset, "fit": "contain" }
        }}),
    );
    assert_eq!(set.status, 200, "{}", set.json());
    let with_image = document_and_history_bytes(&harness, "poster");
    let document = http::get(&harness.url("/api/projects/poster/document")).json();
    assert_eq!(document["canvas"]["backgroundImage"]["asset"], asset);
    assert_eq!(document["canvas"]["backgroundImage"]["fit"], "contain");

    let refused = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": {
            "op": "updateCanvas",
            "backgroundImage": { "asset": asset, "fit": "cover" },
            "clearBackgroundImage": true
        }}),
    );
    assert_eq!(refused.status, 422, "{}", refused.json());
    assert_eq!(error_code(&refused), "operationRefused");
    assert_eq!(document_and_history_bytes(&harness, "poster"), with_image);

    let missing = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": {
            "op": "updateCanvas",
            "backgroundImage": { "asset": "asset_missing" }
        }}),
    );
    assert_eq!(missing.status, 422, "{}", missing.json());
    assert_eq!(error_code(&missing), "operationRefused");
    assert_eq!(document_and_history_bytes(&harness, "poster"), with_image);

    let dry_run = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": { "op": "updateCanvas", "clearBackgroundImage": true },
            "dryRun": true
        }),
    );
    assert_eq!(dry_run.status, 200, "{}", dry_run.json());
    assert_eq!(dry_run.json()["dryRun"], true);
    assert_eq!(document_and_history_bytes(&harness, "poster"), with_image);

    let clear = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": { "op": "updateCanvas", "clearBackgroundImage": true } }),
    );
    assert_eq!(clear.status, 200, "{}", clear.json());
    for _ in 0..2 {
        let undo = http::post_json(&harness.url("/api/projects/poster/undo"), &json!({}));
        assert_eq!(undo.status, 200, "{}", undo.json());
    }
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).body,
        before.0,
        "two undos did not restore document bytes"
    );
}

fn document_and_history_bytes(harness: &Harness, project: &str) -> (Vec<u8>, Vec<u8>) {
    (
        http::get(&harness.url(&format!("/api/projects/{project}/document"))).body,
        http::get(&harness.url(&format!("/api/projects/{project}/history"))).body,
    )
}

#[test]
fn actor_detail_alias_is_recorded_in_history() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": {"op":"updateCanvas","width":500},
            "actor": {"kind":"agent","detail":"canvas integration"}
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    let history = http::get(&harness.url("/api/projects/poster/history")).json();
    assert_eq!(
        history["entries"][0]["actor"]["detail"],
        "canvas integration"
    );
}

/// Creates one shape layer over `POST …/operations` and returns its id.
fn add_shape(harness: &Harness, project: &str, mut layer: Value) -> String {
    let object = layer.as_object_mut().expect("a shape create is an object");
    object.insert("op".into(), json!("create"));
    object.insert("position".into(), json!({ "at": "root" }));
    object.insert("type".into(), json!("shape"));
    let response = http::post_json(
        &harness.url(&format!("/api/projects/{project}/operations")),
        &json!({ "operation": layer }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    response.json()["created"][0]
        .as_str()
        .expect("a create reports the layer it made")
        .to_owned()
}

fn layers_of(harness: &Harness, project: &str) -> Vec<Value> {
    http::get(&harness.url(&format!("/api/projects/{project}/document"))).json()["layers"]
        .as_array()
        .expect("layers is an array")
        .clone()
}

/// The three geometries 1.6.0 draws, made and then repainted over HTTP.
///
/// Nothing here reaches into the library: the point is that the shape half of
/// the operation vocabulary survives the transport, including the one thing
/// JSON makes awkward — telling "leave the stroke alone" apart from "there is
/// no stroke now".
#[test]
fn shapes_are_created_and_repainted_over_http() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    let rect = add_shape(
        &harness,
        "poster",
        json!({
            "transform": { "x": 10.0, "y": 10.0, "width": 120.0, "height": 60.0 },
            "shape": { "kind": "rect", "cornerRadius": 8.0 },
            "fill": "#3366cc",
            "stroke": { "color": "#112233", "width": 3.0 }
        }),
    );
    let ellipse = add_shape(
        &harness,
        "poster",
        json!({
            "transform": { "x": 150.0, "y": 10.0, "width": 80.0, "height": 80.0 },
            "shape": { "kind": "ellipse" },
            "fill": "#cc6633"
        }),
    );
    let line = add_shape(
        &harness,
        "poster",
        json!({
            "transform": { "x": 10.0, "y": 120.0, "width": 200.0, "height": 0.0 },
            "shape": { "kind": "line" },
            "stroke": { "color": "#111111", "width": 2.0 }
        }),
    );

    let layers = layers_of(&harness, "poster");
    assert_eq!(layers.len(), 3);
    for layer in &layers {
        assert_eq!(layer["type"], "shape", "{layer}");
    }
    assert_eq!(
        layers[0]["shape"],
        json!({ "kind": "rect", "cornerRadius": 8.0 })
    );
    assert_eq!(layers[1]["shape"], json!({ "kind": "ellipse" }));
    assert_eq!(layers[2]["shape"], json!({ "kind": "line" }));
    assert_eq!(layers[0]["fill"], "#3366cc");
    assert_eq!(
        layers[2]["stroke"],
        json!({ "color": "#111111", "width": 2.0 })
    );
    // A line has no interior, and nothing invented one for it.
    assert!(layers[2].get("fill").is_none(), "{}", layers[2]);

    // A new fill.
    let repainted = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": { "op": "update", "id": rect, "fill": "#ff0000" } }),
    );
    assert_eq!(repainted.status, 200, "{}", repainted.json());
    assert_eq!(layers_of(&harness, "poster")[0]["fill"], "#ff0000");

    // And no stroke at all, which is `null` rather than an absent key —
    // absent means "leave it", and there would otherwise be no way to say
    // this at all.
    let cleared = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": { "op": "update", "id": rect, "stroke": null } }),
    );
    assert_eq!(cleared.status, 200, "{}", cleared.json());
    let repainted = layers_of(&harness, "poster");
    assert!(
        repainted[0].get("stroke").is_none(),
        "a cleared stroke is gone from the document, not null in it: {}",
        repainted[0]
    );
    assert_eq!(repainted[0]["fill"], "#ff0000", "and the fill is untouched");

    // A corner radius is a rect's property. Asking an ellipse for one is the
    // same refusal as asking an image for a font size.
    let refused = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": { "op": "update", "id": ellipse, "cornerRadius": 4.0 } }),
    );
    assert_eq!(refused.status, 422, "{}", refused.json());
    assert_eq!(error_code(&refused), "operationRefused");
    let message = refused.json()["error"]["message"]
        .as_str()
        .unwrap_or_default()
        .to_owned();
    assert!(
        message.contains("cornerRadius") && message.contains("ellipse"),
        "the message must name the property and the kind: {message}"
    );

    // The refusal changed nothing, and the line is still a line.
    let after = layers_of(&harness, "poster");
    assert_eq!(after[1]["shape"], json!({ "kind": "ellipse" }));
    assert_eq!(after[2]["id"], line);
}

/// Pasting a shape copies its paint, not just its box.
///
/// `insertLayerTree` rebuilds a copied layer out of ordinary create and
/// update operations, so anything the rebuild forgets to carry is silently
/// lost — which is exactly how a paste that drops a fill would look.
#[test]
fn pasting_a_shape_keeps_its_fill_and_its_stroke() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    add_shape(
        &harness,
        "poster",
        json!({
            "transform": { "x": 10.0, "y": 10.0, "width": 120.0, "height": 60.0 },
            "shape": { "kind": "rect", "cornerRadius": 8.0 },
            "fill": "#3366cc80",
            "stroke": { "color": "#112233", "width": 3.0 }
        }),
    );
    let source = layers_of(&harness, "poster").remove(0);

    let pasted = http::post_json(
        &harness.url("/api/projects/poster/operation-batches"),
        &json!({
            "expectedVersion": 1,
            "label": "Paste layers",
            "commands": [{
                "op": "insertLayerTree",
                "sourceProject": "poster",
                "layers": [source],
                "offsetX": 12.0,
                "offsetY": 8.0
            }]
        }),
    );
    assert_eq!(pasted.status, 200, "{}", pasted.json());

    let layers = layers_of(&harness, "poster");
    assert_eq!(layers.len(), 2);
    let (original, copy) = (&layers[0], &layers[1]);
    assert_ne!(copy["id"], original["id"], "the copy is a new layer");
    assert_eq!(copy["shape"], original["shape"]);
    assert_eq!(copy["fill"], original["fill"]);
    assert_eq!(copy["stroke"], original["stroke"]);
    assert_eq!(copy["transform"]["x"], 22.0);
    assert_eq!(copy["transform"]["y"], 18.0);
}

/// A document of nothing but shapes exports, needing no font and no asset.
#[test]
fn a_document_of_shapes_exports() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    add_shape(
        &harness,
        "poster",
        json!({
            "transform": { "x": 10.0, "y": 10.0, "width": 120.0, "height": 60.0 },
            "shape": { "kind": "rect", "cornerRadius": 8.0 },
            "fill": "#3366cc",
            "stroke": { "color": "#112233", "width": 3.0 }
        }),
    );
    add_shape(
        &harness,
        "poster",
        json!({
            "transform": { "x": 150.0, "y": 10.0, "width": 80.0, "height": 80.0 },
            "shape": { "kind": "ellipse" },
            "stroke": { "color": "#cc6633", "width": 1.0 }
        }),
    );
    add_shape(
        &harness,
        "poster",
        json!({
            "transform": { "x": 10.0, "y": 120.0, "width": 200.0, "height": 0.0 },
            "shape": { "kind": "line" },
            "stroke": { "color": "#111111", "width": 2.0 }
        }),
    );

    let exported = http::post_json(
        &harness.url("/api/projects/poster/export"),
        &json!({ "name": "shapes" }),
    );
    assert_eq!(exported.status, 200, "{}", exported.json());
    assert_eq!(exported.json()["path"], "exports/shapes.png");
    assert_eq!(exported.json()["warnings"], json!([]));
    assert!(harness
        .root()
        .join("projects/poster/exports/shapes.png")
        .is_file());
}

/// An over-limit asset upload answers in the envelope everything else uses.
///
/// Until 1.6.0 this route ran under axum's 2 MB default and answered a body
/// over it with plain text, so an ordinary photograph failed in a way no
/// client could read (DEF-20). The ceiling here is 1 MiB rather than the
/// shipped 64 MiB: the handler names the limit it was built with, so a small
/// one proves the same path without moving 64 MiB down a loopback socket.
#[test]
fn an_asset_over_the_body_limit_is_refused_in_the_usual_envelope() {
    let limit = 1024 * 1024;
    let harness = Harness::start_limited(assemblash_server::api::BodyLimits::testing(limit, limit));
    create_project(&harness, "poster");

    let response = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=huge.png"),
        "image/png",
        &vec![0_u8; limit + 1],
    );
    assert_eq!(
        response.status,
        413,
        "{}",
        String::from_utf8_lossy(&response.body)
    );
    assert_eq!(error_code(&response), "payloadTooLarge");
    let message = response.json()["error"]["message"]
        .as_str()
        .unwrap_or_default()
        .to_owned();
    assert!(
        message.contains("1 MiB"),
        "the message must name the limit in MiB: {message}"
    );
    assert_eq!(response.json()["error"]["details"]["limitBytes"], limit);

    // Nothing was written, and a body under the limit still uploads.
    assert_eq!(
        http::get(&harness.url("/api/projects/poster/document")).json()["assets"],
        json!([])
    );
    let accepted = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=small.png"),
        "image/png",
        &solid_png(),
    );
    assert_eq!(accepted.status, 201, "{}", accepted.json());
}

// --- 1.16.0: project duplicate ------------------------------------------------

#[test]
fn a_project_can_be_duplicated_over_http() {
    let harness = Harness::start();
    create_project(&harness, "source");
    // Open in this server: the copy reads the saved file.
    let source = http::get(&harness.url("/api/projects/source/document")).json();

    let response = http::post_json(
        &harness.url("/api/projects/source/duplicate"),
        &json!({ "id": "copy", "name": "The copy" }),
    );
    assert_eq!(response.status, 201, "{}", response.json());
    assert_eq!(response.json()["id"], "copy");
    let copy = http::get(&harness.url("/api/projects/copy/document")).json();
    assert_ne!(copy["id"], source["id"]);
    assert_eq!(copy["name"], "The copy");
    assert_eq!(copy["version"], 0);
    assert_eq!(copy["canvas"], source["canvas"]);

    let listed = http::get(&harness.url("/api/projects")).json();
    let ids: Vec<&str> = listed["projects"]
        .as_array()
        .unwrap()
        .iter()
        .map(|project| project["id"].as_str().unwrap())
        .collect();
    assert!(ids.contains(&"copy"), "{listed}");

    // A taken id is a conflict, and a missing source is a 404.
    let response = http::post_json(
        &harness.url("/api/projects/source/duplicate"),
        &json!({ "id": "copy" }),
    );
    assert_eq!(response.status, 409, "{}", response.json());
    assert_eq!(error_code(&response), "projectExists");
    let response = http::post_json(
        &harness.url("/api/projects/nowhere/duplicate"),
        &json!({ "id": "other" }),
    );
    assert_eq!(response.status, 404, "{}", response.json());
    let response = http::post_json(
        &harness.url("/api/projects/source/duplicate"),
        &json!({ "id": "../escape" }),
    );
    assert_eq!(response.status, 400, "{}", response.json());
    assert!(!harness.root().join(PROJECTS_DIR).join("other").exists());
}

/// Every file of a project by its path, without the lock.
fn project_files(project: &Path) -> std::collections::BTreeMap<PathBuf, Vec<u8>> {
    let mut out = std::collections::BTreeMap::new();
    let mut folders = vec![project.to_owned()];
    while let Some(folder) = folders.pop() {
        for entry in std::fs::read_dir(folder).unwrap() {
            let path = entry.unwrap().path();
            if path.is_dir() {
                folders.push(path);
            } else if !path.ends_with(".assemblash-lock") {
                out.insert(path.clone(), std::fs::read(&path).unwrap());
            }
        }
    }
    out
}

/// A template with a layout is used again and again: no edit of a copy may
/// reach it.
#[test]
fn a_copy_of_a_template_keeps_its_layout_and_its_edits_stay_in_the_copy() {
    let harness = Harness::start();
    create_project(&harness, "template");
    let url = |path: &str| harness.url(&format!("/api/projects/{path}"));
    let post = |path: &str, body: Value| {
        let response = http::post_json(&url(path), &body);
        assert!(response.status < 300, "{path}: {}", response.json());
        response.json()
    };
    let created = add_text(&harness, "template", "Noto Sans");
    post("template/pages", json!({ "action": "insert" }));
    let pages = |project: &str| -> Vec<String> {
        let list = http::get(&url(&format!("{project}/pages"))).json();
        list["pages"]
            .as_array()
            .unwrap()
            .iter()
            .map(|page| page["pageId"].as_str().unwrap().to_owned())
            .collect()
    };
    let guides = |project: &str| -> Vec<Value> {
        pages(project)
            .iter()
            .map(|page| {
                let path = url(&format!("{project}/document?pageId={page}"));
                http::get(&path).json()["canvas"]["guides"].clone()
            })
            .collect()
    };
    let columns = json!([{ "axis": "vertical", "position": 133.333 }, { "axis": "vertical", "position": 266.667 }]);
    let rows = json!([{ "axis": "horizontal", "position": 66.667 }]);
    let ids = pages("template");
    for (page, list) in ids.iter().zip([&columns, &rows]) {
        let operation = json!({ "op": "updateCanvas", "guides": list });
        post(
            "template/operations",
            json!({ "pageId": page, "operation": operation }),
        );
    }
    let slot = json!({ "name": "headline", "layer": created["created"][0], "kind": "text", "required": true });
    post(
        "template/operations",
        json!({ "operation": { "op": "defineSlot", "slot": slot } }),
    );

    let source = harness.root().join(PROJECTS_DIR).join("template");
    let before = project_files(&source);
    post(
        "template/duplicate",
        json!({ "id": "flyer", "name": "flyer" }),
    );
    let copy = http::get(&url("flyer/document")).json();
    assert_eq!(copy["name"], "flyer");
    assert_eq!(copy["slots"][0]["name"], "headline");
    assert_eq!(guides("flyer"), [columns.clone(), rows.clone()]);

    for (index, page) in pages("flyer").iter().enumerate() {
        let copied = guides("flyer");
        let list = json!([{ "axis": "vertical", "position": 5.5 }]);
        let operation = json!({ "op": "updateCanvas", "guides": list });
        post(
            "flyer/operations",
            json!({ "pageId": page, "operation": operation }),
        );
        assert_eq!(guides("flyer")[index], list);
        post("flyer/undo", json!({}));
        assert_eq!(guides("flyer"), copied);
        post("flyer/redo", json!({}));
        assert_eq!(guides("flyer")[index], list);
    }
    assert!(project_files(&source) == before, "the template changed");
    assert_eq!(guides("template"), [columns, rows]);
}

// --- 1.10.0: project delete/rename, and write warnings (DEF-28) ---------------

#[test]
fn a_project_can_be_renamed_and_deleted_over_http() {
    let harness = Harness::start();
    create_project(&harness, "goner");
    create_project(&harness, "renamable");

    // Delete: the response names what went, the summary is a 404 afterwards,
    // and the directory is really gone.
    let response = http::delete(&harness.url("/api/projects/goner"));
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["project"], "goner");
    assert_eq!(
        http::get(&harness.url("/api/projects/goner/document")).status,
        404
    );
    assert!(!harness.root().join(PROJECTS_DIR).join("goner").exists());

    // Rename: the directory moves, the new name answers, the old one does
    // not.
    let response = http::post_json(
        &harness.url("/api/projects/renamable/rename"),
        &json!({ "name": "renamed" }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["project"], "renamed");
    assert_eq!(
        http::get(&harness.url("/api/projects/renamed/document")).status,
        200
    );
    assert_eq!(
        http::get(&harness.url("/api/projects/renamable/document")).status,
        404
    );
    assert!(harness.root().join(PROJECTS_DIR).join("renamed").exists());

    // A name that is already taken is a conflict, not a clobber.
    create_project(&harness, "taken");
    let response = http::post_json(
        &harness.url("/api/projects/renamed/rename"),
        &json!({ "name": "taken" }),
    );
    assert_eq!(response.status, 409, "{}", response.json());
    assert_eq!(error_code(&response), "projectExists");

    // A name that cannot be a project id is refused before anything moves.
    let response = http::post_json(
        &harness.url("/api/projects/renamed/rename"),
        &json!({ "name": "../escape" }),
    );
    assert_eq!(response.status, 400, "{}", response.json());
}

#[test]
fn a_locked_project_is_never_deleted_and_never_renamed() {
    let harness = Harness::start();

    // A project some other process holds: the session here keeps the lock
    // file alive, and the server has never opened this project at all.
    let directory = harness.root().join(PROJECTS_DIR).join("locked");
    std::fs::create_dir_all(&directory).unwrap();
    let _session = assemblash_core::Session::create(
        &directory,
        assemblash_core::Document::new(&mut assemblash_core::ids::UlidIdSource, 100.0, 100.0),
        None,
    )
    .unwrap();

    let response = http::delete(&harness.url("/api/projects/locked"));
    assert_eq!(response.status, 409, "{}", response.json());
    assert_eq!(error_code(&response), "projectLocked");
    assert!(directory.exists(), "the locked project was deleted");

    let response = http::post_json(
        &harness.url("/api/projects/locked/rename"),
        &json!({ "name": "unlocked" }),
    );
    assert_eq!(response.status, 409, "{}", response.json());
    assert_eq!(error_code(&response), "projectLocked");
    assert!(directory.join("document.json").exists());

    // Once the lock is genuinely gone, the same requests succeed.
    drop(_session);
    let response = http::delete(&harness.url("/api/projects/locked"));
    assert_eq!(response.status, 200, "{}", response.json());
    assert!(!directory.exists());
}

#[test]
fn an_overflowing_text_write_reports_warnings_over_http() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    // The font the text names must be in the store, or the write has
    // nothing to measure with and nothing to warn about.
    let mut store =
        assemblash_renderer::store::FontStore::open(harness.root().join(FONTS_DIR)).unwrap();
    let fixture = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
    store
        .import_file(&fixture, None, Some("OFL-1.1".into()))
        .unwrap();

    // DEF-28: the response to a plain HTTP write carries the same warnings
    // the MCP write tools report. A 32px text in a 20px box overflows.
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": {
                "op": "create",
                "position": { "at": "root" },
                "transform": { "x": 10.0, "y": 10.0, "width": 380.0, "height": 20.0 },
                "type": "text",
                "text": "this text is far taller than its box",
                "fontFamily": "Noto Sans",
                "fontSize": 32.0
            },
            "actor": { "kind": "agent", "name": "the test" }
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    let warnings = response.json()["warnings"].as_array().cloned().unwrap();
    assert!(
        warnings
            .iter()
            .any(|warning| warning["code"] == "textOverflowsBox"),
        "{warnings:#?}"
    );
    assert!(!warnings[0]["layerId"].is_null(), "{warnings:#?}");

    // A write with nothing to say omits the field entirely.
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "operation": {
                "op": "create",
                "position": { "at": "root" },
                "transform": { "x": 0.0, "y": 0.0, "width": 50.0, "height": 50.0 },
                "type": "shape",
                "shape": { "kind": "rect" },
                "fill": "#3366cc"
            },
            "actor": { "kind": "agent", "name": "the test" }
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    assert!(
        response.json().get("warnings").is_none(),
        "{}",
        response.json()
    );
}

#[test]
fn missing_run_face_warns_after_commit_and_render_reports_full_face_details() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let mut store = assemblash_renderer::FontStore::open(harness.root().join(FONTS_DIR)).unwrap();
    store
        .import_file(
            &Path::new(env!("CARGO_MANIFEST_DIR"))
                .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf"),
            None,
            None,
        )
        .unwrap();
    let response = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({"operation":{
            "op":"create","position":{"at":"root"},"transform":{"x":0,"y":0,"width":300,"height":100},
            "type":"text","text":"A B","fontFamily":"Noto Sans","fontSize":32,
            "runs":[{"text":"A "},{"text":"B","fontFamily":"Missing Run Face","fontWeight":700}]
        }}),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    let warnings = response.json()["warnings"].as_array().cloned().unwrap();
    assert_eq!(warnings[0]["code"], "cannotMeasureText");
    assert!(warnings[0]["message"]
        .as_str()
        .unwrap()
        .contains("Missing Run Face"));
    let rendered = http::get(&harness.url("/api/projects/poster/preview.svg"));
    assert_eq!(rendered.status, 422, "{}", rendered.json());
    assert_eq!(rendered.json()["error"]["code"], "missingFont");
    let details = &rendered.json()["error"]["details"];
    assert_eq!(details["family"], "Missing Run Face");
    assert_eq!(details["weight"], 700);
    assert_eq!(details["style"], "normal");
    assert!(details["layer"].as_str().unwrap().starts_with("layer_"));
}
#[test]
fn font_specimen_uses_the_exact_stored_face_without_writing_the_workspace() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    install_test_font(&harness);
    let listed = http::get(&harness.url("/api/fonts"));
    assert_eq!(listed.status, 200);
    let face = &listed.json()["faces"][0];
    let hash = face["hash"].as_str().unwrap();
    let before = workspace_files(harness.root());

    let url = harness.url(&format!(
        "/api/fonts/specimen.png?family=Noto%20Sans&weight=400&style=normal&hash={hash}&sample=Aa%20Bb%200123"
    ));
    let first = http::get(&url);
    assert_eq!(
        first.status,
        200,
        "{}",
        String::from_utf8_lossy(&first.body)
    );
    assert!(first.body.starts_with(b"\x89PNG\r\n\x1a\n"));
    let second = http::get(&url);
    assert_eq!(second.status, 200);
    assert_eq!(
        second.body, first.body,
        "the same face and sample must render identically"
    );
    assert_eq!(
        workspace_files(harness.root()),
        before,
        "a specimen request wrote workspace files"
    );
}

#[test]
fn font_specimen_refuses_missing_faces_stale_hashes_and_invalid_input() {
    let harness = Harness::start();
    install_test_font(&harness);
    let hash = http::get(&harness.url("/api/fonts")).json()["faces"][0]["hash"]
        .as_str()
        .unwrap()
        .to_owned();
    let base =
        format!("/api/fonts/specimen.png?family=Noto%20Sans&weight=400&style=normal&hash={hash}");
    let before = workspace_files(harness.root());

    for (path, status, code) in [
        (
            base.replace("Noto%20Sans", "Missing%20Face"),
            404,
            "missingFontFace",
        ),
        (
            base.replace("weight=400", "weight=700"),
            404,
            "missingFontFace",
        ),
        (
            base.replace("style=normal", "style=italic"),
            404,
            "missingFontFace",
        ),
        (
            base.replace(&hash, "sha256%3Astale"),
            409,
            "fontFaceChanged",
        ),
    ] {
        let response = http::get(&harness.url(&path));
        assert_eq!(response.status, status, "{path}");
        assert_eq!(error_code(&response), code, "{path}");
    }

    for path in [
        format!("{base}&sample="),
        format!("{base}&sample={}", "x".repeat(65)),
        format!("{base}&sample=hello%0Aworld"),
        base.replace("weight=400", "weight=99"),
        base.replace("style=normal", "style=invalid"),
        base.replace("Noto%20Sans", "..%2F..%2Fsecret"),
    ] {
        let response = http::get(&harness.url(&path));
        assert!(!response.body.starts_with(b"\x89PNG"), "{path}");
        assert!(
            response.status == 400 || response.status == 404,
            "{path}: {}",
            response.status
        );
    }
    assert_eq!(
        workspace_files(harness.root()),
        before,
        "refused specimens wrote workspace files"
    );
}

fn workspace_files(root: &Path) -> Vec<(PathBuf, String)> {
    fn visit(root: &Path, directory: &Path, files: &mut Vec<(PathBuf, String)>) {
        for entry in std::fs::read_dir(directory).unwrap() {
            let path = entry.unwrap().path();
            if path.is_dir() {
                visit(root, &path, files);
            } else {
                files.push((
                    path.strip_prefix(root).unwrap().to_path_buf(),
                    assemblash_core::storage::hash_bytes(&std::fs::read(&path).unwrap()),
                ));
            }
        }
    }
    let mut files = Vec::new();
    visit(root, root, &mut files);
    files.sort();
    files
}

// A history read that grows with the journal makes every edit slower over a
// long session, for data the panel never shows. The tail bounds the read and
// keeps the two counts that describe the whole journal.
#[test]
fn a_history_tail_serves_the_newest_entries_and_keeps_the_whole_journal_counts() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    for _ in 0..3 {
        let response = http::post_json(
            &harness.url("/api/projects/poster/operations"),
            &json!({ "operation": {"op":"updateCanvas","width":500}, "actor": {"kind":"agent"} }),
        );
        assert_eq!(response.status, 200, "{}", response.json());
    }

    let history = http::get(&harness.url("/api/projects/poster/history?tail=2")).json();
    assert_eq!(
        history["position"], 3,
        "position still counts the whole journal"
    );
    assert_eq!(history["head"], 3, "head still counts the whole journal");
    assert_eq!(history["sequence"], 3);
    let entries = history["entries"].as_array().expect("entries is an array");
    assert_eq!(entries.len(), 2, "a tail of two serves two entries");
    assert_eq!(entries[0]["position"], 2);
    assert_eq!(entries[1]["position"], 3);

    // The default read stays the whole journal: only a caller that asks for
    // a tail gets one.
    let full = http::get(&harness.url("/api/projects/poster/history")).json();
    assert_eq!(full["entries"].as_array().expect("entries").len(), 3);
}

#[test]
fn agent_undo_is_atomic_and_refuses_a_reused_version_or_a_later_human_step() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let undo = harness.url("/api/projects/poster/undo");
    let redo = harness.url("/api/projects/poster/redo");
    let activity = harness.url("/api/activity");
    let first = add_text(&harness, "poster", "Test");
    let target = json!({
        "expectedVersion":1, "agentTransaction":first["transaction"], "actor":{"kind":"human"}
    });
    let before = document_and_history_bytes(&harness, "poster");
    for bad in [
        json!({"expectedVersion":1}),
        json!({"agentTransaction":first["transaction"]}),
        json!({"expectedVersion":null, "agentTransaction":null}),
        json!({"expectedVersion":1, "agentTransaction":false}),
    ] {
        assert_eq!(http::post_json(&undo, &bad).status, 400, "{bad}");
    }
    assert_eq!(http::post_json(&redo, &target).status, 400);
    let stale = json!({"expectedVersion":0, "agentTransaction":first["transaction"]});
    let refused = http::post_json(&undo, &stale);
    assert_eq!(refused.status, 409);
    assert_eq!(error_code(&refused), "agentStepChanged");
    let different = json!({"expectedVersion":1, "agentTransaction":"txn_other"});
    assert_eq!(http::post_json(&undo, &different).status, 409);
    assert_eq!(document_and_history_bytes(&harness, "poster"), before);

    // Two clients see the same agent step. Only one undo can succeed.
    let mut statuses = std::thread::scope(|scope| {
        let task = || http::post_json(&undo, &target).status;
        let first = scope.spawn(task);
        let second = scope.spawn(task);
        [first.join().unwrap(), second.join().unwrap()]
    });
    statuses.sort_unstable();
    assert_eq!(statuses, [200, 409]);
    let snapshot = http::get(&activity).json();
    let rows = snapshot["activity"].as_array().unwrap();
    assert_eq!(rows.len(), 2);
    assert_eq!(rows[0]["transaction"], first["transaction"]);
    assert_eq!(
        rows[0]["actor"],
        json!({"kind":"agent","detail":"the test"})
    );
    assert_eq!(rows[0]["source"], "http");
    assert_eq!(rows[0]["operation"], "create");
    assert_eq!(rows[0]["created"], first["created"]);
    assert_eq!(rows[1]["operation"], "undo");
    assert_eq!(rows[1]["actor"]["kind"], "human");
    assert_eq!(rows[1]["version"], 0);
    assert_eq!(rows[1]["sequence"], 2);
    assert_ne!(rows[1]["transaction"], rows[0]["transaction"]);
    assert!(!snapshot.to_string().contains("over http"));

    // Redo restores the same version. The old transaction is still stale.
    assert_eq!(http::post_json(&redo, &json!({})).status, 200);
    assert_eq!(http::post_json(&undo, &target).status, 409);
    let human = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({"operation":{"op":"updateCanvas","width":123}, "actor":{"kind":"human"}}),
    )
    .json();
    let before = document_and_history_bytes(&harness, "poster");
    let wrong = json!({"expectedVersion":2, "agentTransaction":human["transaction"]});
    assert_eq!(http::post_json(&undo, &wrong).status, 409);
    assert_eq!(http::post_json(&undo, &target).status, 409);
    assert_eq!(document_and_history_bytes(&harness, "poster"), before);
    let tail = http::get(&harness.url("/api/projects/poster/history?tail=1")).json();
    assert_eq!(tail["sequence"], 4);
    assert_eq!(tail["position"], 2);
    assert_eq!(tail["entries"].as_array().unwrap().len(), 1);
}

#[test]
fn activity_skips_dry_and_failed_writes_and_undo_treats_a_batch_as_one_edit() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let operations = harness.url("/api/projects/poster/operations");
    let activity = harness.url("/api/activity");
    let operation = json!({"op":"updateCanvas","width":300});
    let dry = http::post_json(&operations, &json!({"operation":operation,"dryRun":true}));
    assert_eq!(dry.status, 200);
    let stale = http::post_json(
        &operations,
        &json!({"operation":operation,"expectedVersion":5}),
    );
    assert_eq!(stale.status, 409);
    assert_eq!(http::get(&activity).json()["activity"], json!([]));
    let batch = http::post_json(
        &harness.url("/api/projects/poster/operation-batches"),
        &json!({
            "expectedVersion":0, "label":"private label", "actor":{"kind":"agent"},
            "commands":[operation, {"op":"updateCanvas","height":120}]
        }),
    );
    assert_eq!(batch.status, 200, "{}", batch.json());
    let snapshot = http::get(&activity).json();
    assert_eq!(snapshot["activity"].as_array().unwrap().len(), 1);
    assert_eq!(snapshot["activity"][0]["operation"], "batch");
    assert!(!snapshot.to_string().contains("private label"));
    let undo = http::post_json(
        &harness.url("/api/projects/poster/undo"),
        &json!({"expectedVersion":1, "agentTransaction":batch.json()["transactionId"]}),
    );
    assert_eq!(undo.status, 200, "{}", undo.json());
    assert_eq!(undo.json()["version"], 0);
    let document = http::get(&harness.url("/api/projects/poster/document")).json();
    assert_eq!(document["canvas"]["width"], 400.0);
    assert_eq!(document["canvas"]["height"], 200.0);
}

// A client that applies every operation does not need a second round trip to
// learn the state it just produced — and a client that never asks sees no
// change in the response shape at all.
#[test]
fn a_write_can_return_the_document_it_produced() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    let with = http::post_json(
        &harness.url("/api/projects/poster/operations?includeDocument=true"),
        &json!({ "operation": {"op":"updateCanvas","width":500} }),
    );
    assert_eq!(with.status, 200, "{}", with.json());
    let body = with.json();
    assert_eq!(
        body["document"]["canvas"]["width"], 500.0,
        "the document rides along with the write"
    );
    assert_eq!(
        body["document"]["version"], body["version"],
        "it is the version the write produced"
    );

    let without = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": {"op":"updateCanvas","width":600} }),
    );
    assert_eq!(without.status, 200, "{}", without.json());
    assert!(
        without.json().get("document").is_none(),
        "{}",
        without.json()
    );

    // The batch route offers the same ride-along, over the same flag.
    let layer = add_shape(
        &harness,
        "poster",
        json!({
            "transform": { "x": 10.0, "y": 10.0, "width": 120.0, "height": 60.0 },
            "shape": { "kind": "rect" },
            "fill": "#3366cc"
        }),
    );
    let expected = http::get(&harness.url("/api/projects/poster/document")).json()["version"]
        .as_u64()
        .expect("a version");
    let batch = http::post_json(
        &harness.url("/api/projects/poster/operation-batches?includeDocument=true"),
        &json!({
            "expectedVersion": expected,
            "label": "move selection",
            "commands": [{ "op": "move", "id": layer, "dx": 5.0, "dy": 0.0 }]
        }),
    );
    assert_eq!(batch.status, 200, "{}", batch.json());
    let body = batch.json();
    assert_eq!(body["document"]["version"], body["version"]);
    let layers = body["document"]["layers"].as_array().expect("layers");
    let moved = layers
        .iter()
        .find(|one| one["id"] == json!(layer))
        .expect("the moved layer");
    assert_eq!(moved["transform"]["x"], 15.0, "the document shows the move");
}

// The href cache changes how often asset data URIs are built, never what they
// are. A cold read builds them, a warm read reuses them, and the pixels a
// client sees must not be able to tell the two apart.
#[test]
fn preview_bytes_do_not_change_when_the_href_cache_is_warm() {
    let harness = Harness::start();
    create_project(&harness, "poster");

    let upload = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=swatch.png"),
        "image/png",
        &solid_png(),
    );
    assert_eq!(upload.status, 201, "{}", upload.json());

    let first = http::get(&harness.url("/api/projects/poster/preview.png?scale=1"));
    assert_eq!(first.status, 200);
    let second = http::get(&harness.url("/api/projects/poster/preview.png?scale=1"));
    assert_eq!(second.status, 200);
    assert!(!first.body.is_empty(), "a preview is not empty");
    assert_eq!(
        first.body, second.body,
        "a warm cache serves the same bytes a cold one built"
    );
}

#[test]
fn gallery_and_tab_reads_are_bounded_and_do_not_open_a_closed_project() {
    use assemblash_core::history::{HISTORY_DIR, JOURNAL_FILE};
    use assemblash_core::session::LOCK_FILE;
    use assemblash_core::{storage, Color, Document, SequentialIdSource, Session};
    let harness = Harness::start();
    for (id, w, h, expected) in [
        ("portrait", 1080., 1920., (180, 320)),
        ("slide", 1920., 1080., (320, 180)),
        ("small", 63., 32., (63, 32)),
        ("strip", 1., 4000., (1, 320)),
    ] {
        let directory = harness.root().join(PROJECTS_DIR).join(id);
        let mut document = Document::new(&mut SequentialIdSource::new(), w, h);
        document.canvas.background = Some(Color::new("#00ff00"));
        drop(Session::create(&directory, document.clone(), None).unwrap());
        let lock = directory.join(LOCK_FILE);
        let journal = directory.join(HISTORY_DIR).join(JOURNAL_FILE);
        let source = directory.join(storage::DOCUMENT_FILE);
        let before = (
            std::fs::read(&source).unwrap(),
            std::fs::read(&journal).ok(),
        );
        let url = harness.url(&format!("/api/projects/{id}/thumbnail.png"));
        let gallery = || http::get(&format!("{url}?view=gallery"));
        let refused = http::get(&format!("{url}?view=other"));
        assert_eq!(refused.status, 400);
        assert_eq!(error_code(&refused), "invalidThumbnailView");
        let response = gallery();
        assert_eq!(response.status, 200);
        assert_eq!(
            response.header("cache-control").as_deref(),
            Some("no-store")
        );
        assert_eq!(
            response.header("content-type").as_deref(),
            Some("image/png")
        );
        let (width, height, _) = decode_png(&response.body);
        assert_eq!((width, height), expected);
        assert_eq!(response.body, gallery().body);
        let tab = || http::get(&format!("{url}?view=tab"));
        let first = tab();
        assert_eq!(first.status, 200);
        let (width, height, _) = decode_png(&first.body);
        assert_eq!(width.max(height), if id == "small" { 63 } else { 96 });
        assert_eq!(first.body, tab().body);
        assert!(!lock.exists());
        assert_eq!(
            before,
            (
                std::fs::read(&source).unwrap(),
                std::fs::read(&journal).ok()
            )
        );

        // A different edit after undo can reuse the version and project id.
        document.canvas.background = Some(Color::new("#ff0000"));
        // A 1 x 4000 strip covers only 0.08 pixel at this scale. Give
        // the second colour at least one full pixel in this case.
        if id == "strip" {
            document.canvas.width = 16.0;
        }
        storage::save(&document, &directory).unwrap();
        let changed = gallery();
        assert_eq!(changed.status, 200);
        assert!(response.body != changed.body, "stale image for {id}");
        assert_ne!(first.body, tab().body, "stale tab for {id}");
        assert!(!lock.exists());
    }
}

#[test]
fn gallery_keeps_the_legacy_thumbnail_and_live_lock_unchanged() {
    let harness = Harness::start();
    write_template(&harness, "flyer", "Noto Sans");
    let lock = harness
        .root()
        .join(PROJECTS_DIR)
        .join("flyer")
        .join(assemblash_core::session::LOCK_FILE);
    let url = harness.url("/api/projects/flyer/thumbnail.png");
    let gallery = || http::get(&format!("{url}?view=gallery"));
    assert_eq!(error_code(&gallery()), "missingFont");
    assert!(!lock.exists());
    install_test_font(&harness);
    let legacy = http::get(&url);
    let original = std::fs::read(&lock).unwrap();
    assert_eq!(decode_png(&legacy.body).0, 240);
    let preview = || http::get(&harness.url("/api/projects/flyer/preview.png")).body;
    let full = preview();
    let thumbnail = gallery();
    assert_eq!(decode_png(&thumbnail.body).0, 320);
    assert_eq!(legacy.body, http::get(&url).body);
    assert_eq!(full, preview());
    assert_eq!(original, std::fs::read(&lock).unwrap());
    let closed = http::post_json(&harness.url("/api/projects/flyer/close"), &json!({}));
    assert_eq!(closed.json()["closed"], true);
    assert_eq!(thumbnail.body, gallery().body);
    assert!(!lock.exists());
}

// --- 1.14.0: project tabs ---------------------------------------------------

#[test]
fn closing_a_project_releases_its_lock_and_a_later_read_opens_it_again() {
    let harness = Harness::start();
    create_project(&harness, "tabbed");
    let lock = harness
        .root()
        .join(PROJECTS_DIR)
        .join("tabbed")
        .join(assemblash_core::session::LOCK_FILE);
    assert_eq!(
        http::get(&harness.url("/api/projects/tabbed/document")).status,
        200
    );
    assert!(lock.exists(), "an open project holds its lock");

    let response = http::post_json(&harness.url("/api/projects/tabbed/close"), &json!({}));
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["closed"], true);
    assert!(!lock.exists(), "closing gives the lock back");

    // A project that is not open is not an error.
    let again = http::post_json(&harness.url("/api/projects/tabbed/close"), &json!({}));
    assert_eq!(again.status, 200, "{}", again.json());
    assert_eq!(again.json()["closed"], false);

    // The route takes no arguments: an empty body is the ordinary case, and
    // a body with a field in it is refused.
    let empty = http::request(
        "POST",
        &harness.url("/api/projects/tabbed/close"),
        None,
        None,
    );
    assert_eq!(empty.status, 200, "{}", empty.json());
    let unknown = http::post_json(
        &harness.url("/api/projects/tabbed/close"),
        &json!({ "force": true }),
    );
    assert_eq!(unknown.status, 400, "{}", unknown.json());

    // The next read opens the project again, with its journal intact.
    let document = http::get(&harness.url("/api/projects/tabbed/document"));
    assert_eq!(document.status, 200, "{}", document.json());
    assert!(lock.exists());

    // An id that cannot be a project is refused before anything happens.
    let refused = http::post_json(&harness.url("/api/projects/..%2Fescape/close"), &json!({}));
    assert_ne!(refused.status, 200);
}

#[test]
fn the_open_tab_list_is_kept_in_the_workspace() {
    let harness = Harness::start();
    let empty = http::get(&harness.url("/api/open-tabs"));
    assert_eq!(empty.status, 200);
    assert_eq!(empty.json(), json!({ "projects": [], "active": null }));

    let stored = http::put_json(
        &harness.url("/api/open-tabs"),
        &json!({ "projects": ["beta", "alpha", "beta", "../escape"], "active": "alpha" }),
    );
    assert_eq!(stored.status, 200, "{}", stored.json());
    assert_eq!(
        stored.json(),
        json!({ "projects": ["beta", "alpha"], "active": "alpha" })
    );
    assert_eq!(
        http::get(&harness.url("/api/open-tabs")).json(),
        stored.json()
    );
    assert!(harness
        .root()
        .join(assemblash_server::tabs::OPEN_TABS_FILE)
        .is_file());

    let unknown = http::put_json(
        &harness.url("/api/open-tabs"),
        &json!({ "projects": [], "extra": true }),
    );
    assert_eq!(unknown.status, 400, "{}", unknown.json());
}

// ---------------------------------------------------------------------------
// Export formats, page sets and print geometry.
// ---------------------------------------------------------------------------

fn create_coloured(harness: &Harness, id: &str, colour: &str) {
    let response = http::post_json(
        &harness.url("/api/projects"),
        &json!({ "id": id, "width": 120.0, "height": 80.0, "background": colour }),
    );
    assert_eq!(response.status, 201, "{}", response.json());
}

fn write_page_set(harness: &Harness, name: &str, manifest: &str) {
    let sets = harness.root().join("page-sets");
    std::fs::create_dir_all(&sets).unwrap();
    std::fs::write(sets.join(format!("{name}.json")), manifest).unwrap();
}

fn decode_png(bytes: &[u8]) -> (u32, u32, Vec<u8>) {
    let decoder = png::Decoder::new(std::io::Cursor::new(bytes));
    let mut reader = decoder.read_info().unwrap();
    let mut buffer = vec![0; reader.output_buffer_size().unwrap()];
    let info = reader.next_frame(&mut buffer).unwrap();
    buffer.truncate(info.buffer_size());
    (info.width, info.height, buffer)
}

/// The file names in a project's `exports/`, sorted. Empty when there is no
/// such directory.
fn export_files(harness: &Harness, project: &str) -> Vec<String> {
    let directory = harness
        .root()
        .join(PROJECTS_DIR)
        .join(project)
        .join("exports");
    let Ok(entries) = std::fs::read_dir(directory) else {
        return Vec::new();
    };
    let mut names: Vec<String> = entries
        .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    names.sort();
    names
}

/// Three visibly different pages, and a deck whose middle page comes from a
/// nested set.
fn three_page_deck(harness: &Harness) {
    create_coloured(harness, "cover", "#c0392b");
    create_coloured(harness, "inside", "#27ae60");
    create_coloured(harness, "back", "#2980b9");
    write_page_set(harness, "middle", r#"{"pages":[{"project":"inside"}]}"#);
    write_page_set(
        harness,
        "deck",
        r#"{"pages":[{"project":"cover"},{"set":"middle"},{"project":"back"}]}"#,
    );
}

fn post_export(harness: &Harness, project: &str, body: Value) -> http::Response {
    http::post_json(
        &harness.url(&format!("/api/projects/{project}/export")),
        &body,
    )
}

fn read_export(harness: &Harness, project: &str, path: &str) -> Vec<u8> {
    std::fs::read(harness.root().join(PROJECTS_DIR).join(project).join(path)).unwrap()
}

#[test]
fn an_export_without_the_new_fields_is_the_png_export_it_always_was() {
    let harness = Harness::start();
    create_coloured(&harness, "poster", "#c0392b");
    let exported = post_export(&harness, "poster", json!({}));
    assert_eq!(exported.status, 200, "{}", exported.json());
    let body = exported.json();
    let mut keys: Vec<&String> = body.as_object().unwrap().keys().collect();
    keys.sort();
    assert_eq!(
        keys,
        ["bytes", "hash", "height", "path", "warnings", "width"]
    );
    assert_eq!(body["path"], "exports/export.png");

    // The same bytes as the direct PNG path of the renderer.
    let directory = harness.root().join(PROJECTS_DIR).join("poster");
    let document: assemblash_core::Document =
        serde_json::from_slice(&http::get(&harness.url("/api/projects/poster/document")).body)
            .unwrap();
    let store =
        assemblash_renderer::store::FontStore::open(harness.root().join(FONTS_DIR)).unwrap();
    let direct = assemblash_server::render::png_for(&document, &directory, &store, 1.0).unwrap();
    let written = read_export(&harness, "poster", "exports/export.png");
    assert_eq!(written, direct.bytes);

    // An explicit png with print false is the same request.
    let explicit = post_export(
        &harness,
        "poster",
        json!({ "name": "explicit", "format": "png", "print": false }),
    );
    assert_eq!(explicit.status, 200, "{}", explicit.json());
    assert_eq!(
        read_export(&harness, "poster", "exports/explicit.png"),
        written
    );
}

#[test]
fn each_new_format_is_written_and_served_with_its_media_type() {
    let harness = Harness::start();
    create_coloured(&harness, "poster", "#c0392b");
    for (format, file, media_type) in [
        ("pdf", "out-pdf.pdf", "application/pdf"),
        ("jpeg", "out-jpeg.jpg", "image/jpeg"),
        ("jpg", "out-jpg.jpg", "image/jpeg"),
        ("webp", "out-webp.webp", "image/webp"),
        ("svg", "out-svg.svg", "image/svg+xml"),
    ] {
        let exported = post_export(
            &harness,
            "poster",
            json!({ "name": format!("out-{format}"), "format": format }),
        );
        assert_eq!(exported.status, 200, "{format}: {}", exported.json());
        let body = exported.json();
        assert_eq!(body["path"], format!("exports/{file}"), "{format}");
        assert!(body.get("pages").is_none(), "{format}: {body}");
        assert_eq!(body["warnings"], json!([]), "{format}");

        let served = http::get(&harness.url(&format!("/api/projects/poster/exports/{file}")));
        assert_eq!(served.status, 200, "{file}");
        assert_eq!(served.header("content-type").as_deref(), Some(media_type));
        assert_eq!(served.body.len(), body["bytes"].as_u64().unwrap() as usize);
        let bytes = &served.body;
        match format {
            "pdf" => assert!(bytes.starts_with(b"%PDF-"), "{format}"),
            "jpeg" | "jpg" => assert!(bytes.starts_with(&[0xFF, 0xD8, 0xFF]), "{format}"),
            "webp" => {
                assert!(bytes.starts_with(b"RIFF"), "{format}");
                assert_eq!(&bytes[8..12], b"WEBP", "{format}");
            }
            _ => assert!(String::from_utf8_lossy(bytes).contains("<svg"), "{format}"),
        }
    }

    // A JPEG is written as `.jpg` only, so `.jpeg` is not a name of an export.
    let alias = http::get(&harness.url("/api/projects/poster/exports/out-jpeg.jpeg"));
    assert_eq!(alias.status, 400);
    assert_eq!(error_code(&alias), "invalidExportName");
    let unknown = http::get(&harness.url("/api/projects/poster/exports/out.gif"));
    assert_eq!(unknown.status, 400);
    assert_eq!(error_code(&unknown), "invalidExportName");
}

#[test]
fn every_export_refusal_is_typed_and_writes_nothing() {
    let harness = Harness::start();
    three_page_deck(&harness);
    for (body, status, code) in [
        (json!({ "format": "gif" }), 422, "exportFormatNotSupported"),
        (
            json!({ "format": "webp", "quality": 80 }),
            422,
            "lossyWebpNotSupported",
        ),
        (
            json!({ "format": "jpeg", "quality": 0 }),
            422,
            "exportQualityOutOfRange",
        ),
        (
            json!({ "format": "jpeg", "quality": 101 }),
            422,
            "exportQualityOutOfRange",
        ),
        (json!({ "quality": 80 }), 422, "exportQualityNotApplicable"),
        (json!({ "print": true }), 422, "printNeedsPdf"),
        (
            json!({ "format": "jpeg", "print": true }),
            422,
            "printNeedsPdf",
        ),
        (
            json!({ "format": "pdf", "pdfMode": "hybrid" }),
            422,
            "pdfModeNotSupported",
        ),
        (json!({ "pdfMode": "vector" }), 422, "pdfModeNeedsPdf"),
        (
            json!({ "format": "png", "pdfMode": "raster" }),
            422,
            "pdfModeNeedsPdf",
        ),
        (
            json!({ "format": "pdf", "pageSize": "a5" }),
            422,
            "pageSizeNotSupported",
        ),
        (json!({ "pageSize": "a4" }), 422, "pageSizeNeedsPdf"),
        (
            json!({ "format": "svg", "pageSize": "canvas" }),
            422,
            "pageSizeNeedsPdf",
        ),
        (
            json!({ "format": "pdf", "pages": "deck:x" }),
            422,
            "invalidPageSelection",
        ),
        (
            json!({ "format": "pdf", "pages": "deck:0" }),
            422,
            "invalidPageSelection",
        ),
        (
            json!({ "format": "pdf", "pages": "deck:2-9" }),
            422,
            "invalidPageSelection",
        ),
        (
            json!({ "format": "pdf", "pages": "deck:" }),
            422,
            "invalidPageSelection",
        ),
        (
            json!({ "format": "pdf", "pages": "deck:3-1" }),
            422,
            "invalidPageSelection",
        ),
        (json!({ "pages": "deck" }), 422, "pagesNeedPdf"),
        (
            json!({ "format": "jpeg", "pages": "deck:1,3" }),
            422,
            "pagesNeedPdf",
        ),
        (
            json!({ "format": "pdf", "pages": "nope" }),
            404,
            "pageSetNotFound",
        ),
        (
            json!({ "format": "pdf", "pages": "CON" }),
            400,
            "invalidPageSetName",
        ),
    ] {
        let refused = post_export(&harness, "cover", body.clone());
        assert_eq!(refused.status, status, "{body}: {}", refused.json());
        assert_eq!(error_code(&refused), code, "{body}");
        let message = refused.json()["error"]["message"]
            .as_str()
            .unwrap()
            .to_owned();
        if code == "lossyWebpNotSupported" {
            assert!(message.contains("lossless WebP"), "{message}");
            assert!(message.contains("jpeg"), "{message}");
        }
        if code == "pagesNeedPdf" {
            assert!(message.contains("use format pdf"), "{message}");
            assert!(message.contains("select one page"), "{message}");
        }
        for project in ["cover", "inside", "back"] {
            assert_eq!(
                export_files(&harness, project),
                Vec::<String>::new(),
                "{body} wrote into {project}"
            );
        }
    }
}

/// Rung exit test 2: a three-page page set exported to PDF.
#[test]
fn a_page_set_exports_to_one_pdf_whose_pages_are_the_png_exports() {
    let harness = Harness::start();
    three_page_deck(&harness);
    // The target project is not a member of the set.
    create_coloured(&harness, "office", "#ffffff");

    let exported = post_export(
        &harness,
        "office",
        json!({ "name": "deck", "format": "pdf", "pages": "deck" }),
    );
    assert_eq!(exported.status, 200, "{}", exported.json());
    let body = exported.json();
    assert_eq!(body["path"], "exports/deck.pdf");
    assert_eq!(body["pages"], 3);
    assert_eq!(body["width"], 120);
    assert_eq!(body["height"], 80);
    let pdf = read_export(&harness, "office", "exports/deck.pdf");
    let images = assemblash_export::pdf::extract_page_images(&pdf).unwrap();
    assert_eq!(images.len(), 3);

    let mut seen = Vec::new();
    for (page, project) in ["cover", "inside", "back"].iter().enumerate() {
        let png = post_export(&harness, project, json!({ "name": "page" }));
        assert_eq!(png.status, 200, "{}", png.json());
        let decoded = decode_png(&read_export(&harness, project, "exports/page.png"));
        assert_eq!(images[page], decoded, "page {page}");
        seen.push(decoded.2);
    }
    assert_ne!(seen[0], seen[1]);
    assert_ne!(seen[1], seen[2]);

    // A selection keeps manifest order, and a page named twice counts once.
    let picked = post_export(
        &harness,
        "office",
        json!({ "name": "picked", "format": "pdf", "pages": "deck:3,1,3" }),
    );
    assert_eq!(picked.status, 200, "{}", picked.json());
    assert_eq!(picked.json()["pages"], 2);
    let pdf = read_export(&harness, "office", "exports/picked.pdf");
    let images = assemblash_export::pdf::extract_page_images(&pdf).unwrap();
    assert_eq!(images.len(), 2);
    assert_eq!(images[0].2, seen[0]);
    assert_eq!(images[1].2, seen[2]);

    // One page with a single-image format is exported as usual.
    let one = post_export(
        &harness,
        "office",
        json!({ "name": "second", "format": "webp", "pages": "deck:2" }),
    );
    assert_eq!(one.status, 200, "{}", one.json());
    assert_eq!(one.json()["path"], "exports/second.webp");
    assert_eq!(one.json()["pages"], 1);

    // Explicit `pdfMode: "raster"` and `pageSize: "canvas"` produce the exact
    // same bytes as omitting both.
    let explicit_raster = post_export(
        &harness,
        "office",
        json!({
            "name": "deck-raster",
            "format": "pdf",
            "pages": "deck",
            "pdfMode": "raster",
            "pageSize": "canvas"
        }),
    );
    assert_eq!(explicit_raster.status, 200, "{}", explicit_raster.json());
    assert_eq!(
        read_export(&harness, "office", "exports/deck-raster.pdf"),
        read_export(&harness, "office", "exports/deck.pdf")
    );

    // Vector mode + physical A4 page size over HTTP (single-page and page-set).
    let vec_deck = post_export(
        &harness,
        "office",
        json!({
            "name": "deck-vector-a4",
            "format": "pdf",
            "pages": "deck",
            "pdfMode": "vector",
            "pageSize": "a4"
        }),
    );
    assert_eq!(vec_deck.status, 200, "{}", vec_deck.json());
    assert_eq!(vec_deck.json()["pages"], 3);
    let vec_bytes = read_export(&harness, "office", "exports/deck-vector-a4.pdf");
    assert!(vec_bytes.starts_with(b"%PDF-1.7"));
    // 120x80 is landscape, so A4 swaps to 297x210 mm (~841.89 x 595.28 pt).
    let text = String::from_utf8_lossy(&vec_bytes);
    assert!(text.contains("/MediaBox[0 0 841.88"), "{text}");
}

/// Rung exit test 4: crop marks with print, none without, and the PNG keeps
/// its bytes.
#[test]
fn print_gives_crop_marks_from_the_bleed_and_the_png_does_not_change() {
    let harness = Harness::start();
    create_coloured(&harness, "poster", "#c0392b");
    let before = post_export(&harness, "poster", json!({ "name": "before" }));
    assert_eq!(before.status, 200, "{}", before.json());

    let bleed = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({ "operation": {
            "op": "updateCanvas",
            "bleed": { "top": 9, "right": 9, "bottom": 9, "left": 9 }
        }}),
    );
    assert_eq!(bleed.status, 200, "{}", bleed.json());

    let after = post_export(&harness, "poster", json!({ "name": "after" }));
    assert_eq!(after.status, 200, "{}", after.json());
    assert_eq!(
        read_export(&harness, "poster", "exports/before.png"),
        read_export(&harness, "poster", "exports/after.png"),
        "bleed never changes the PNG"
    );

    let marked = post_export(
        &harness,
        "poster",
        json!({ "name": "marked", "format": "pdf", "print": true }),
    );
    assert_eq!(marked.status, 200, "{}", marked.json());
    let pdf = read_export(&harness, "poster", "exports/marked.pdf");
    let streams = assemblash_export::pdf::page_content_streams(&pdf).unwrap();
    assert!(
        streams[0].contains(" m ") && streams[0].contains(" l S"),
        "{}",
        streams[0]
    );
    let dictionaries = assemblash_export::pdf::page_dictionaries(&pdf).unwrap();
    assert!(dictionaries[0].contains("/TrimBox"), "{}", dictionaries[0]);
    assert!(dictionaries[0].contains("/BleedBox"), "{}", dictionaries[0]);

    let plain = post_export(
        &harness,
        "poster",
        json!({ "name": "plain", "format": "pdf" }),
    );
    assert_eq!(plain.status, 200, "{}", plain.json());
    let pdf = read_export(&harness, "poster", "exports/plain.pdf");
    let streams = assemblash_export::pdf::page_content_streams(&pdf).unwrap();
    assert!(!streams[0].contains(" l S"), "{}", streams[0]);
    let dictionaries = assemblash_export::pdf::page_dictionaries(&pdf).unwrap();
    assert!(!dictionaries[0].contains("/TrimBox"), "{}", dictionaries[0]);
}

#[test]
fn a_page_set_pdf_and_a_jpeg_are_the_same_bytes_every_time() {
    let harness = Harness::start();
    three_page_deck(&harness);
    for (name, body) in [
        ("deck", json!({ "format": "pdf", "pages": "deck" })),
        ("photo", json!({ "format": "jpeg", "quality": 75 })),
    ] {
        let mut runs = Vec::new();
        for run in 0..2 {
            let mut request = body.clone();
            request["name"] = json!(format!("{name}-{run}"));
            let exported = post_export(&harness, "cover", request);
            assert_eq!(exported.status, 200, "{}", exported.json());
            let path = exported.json()["path"].as_str().unwrap().to_owned();
            runs.push(read_export(&harness, "cover", &path));
        }
        assert_eq!(runs[0], runs[1], "{name}");
    }
}

#[test]
fn a_page_set_pdf_reports_the_warnings_of_its_pages_in_page_order() {
    let harness = Harness::start();
    install_test_font(&harness);
    // Two pages with text across the margin, written before the server opens
    // them.
    for (id, layer) in [
        ("first", "layer_01M61CXXZ0X2V89DQ9T8Z3VF11"),
        ("second", "layer_01M61CXXZ0X2V89DQ9T8Z3VF22"),
    ] {
        let project = harness.root().join(PROJECTS_DIR).join(id);
        std::fs::create_dir_all(&project).unwrap();
        let document: assemblash_core::Document = serde_json::from_value(json!({
            "schemaVersion": 1,
            "id": "doc_01M61CXXZ0X2V89DQ9T8Z3VF00",
            "version": 0,
            "canvas": {
                "width": 400.0,
                "height": 200.0,
                "margins": { "top": 20, "right": 20, "bottom": 20, "left": 20 }
            },
            "assets": [],
            "layers": [{
                "id": layer,
                "transform": { "x": 8.0, "y": 40.0, "width": 300.0, "height": 60.0, "rotation": 0.0 },
                "type": "text",
                "text": "Across the margin",
                "fontFamily": "Noto Sans",
                "fontSize": 24.0,
                "color": "#101820",
                "align": "left",
                "lineHeight": 1.2
            }]
        }))
        .unwrap();
        assemblash_core::storage::save(&document, &project).unwrap();
    }
    write_page_set(
        &harness,
        "proofs",
        r#"{"pages":[{"project":"second"},{"project":"first"}]}"#,
    );

    let exported = post_export(
        &harness,
        "first",
        json!({ "name": "proofs", "format": "pdf", "pages": "proofs" }),
    );
    assert_eq!(exported.status, 200, "{}", exported.json());
    let warnings = exported.json()["warnings"].as_array().unwrap().clone();
    let outside: Vec<(String, String)> = warnings
        .iter()
        .filter(|warning| warning["code"] == "contentOutsideMargins")
        .map(|warning| {
            (
                warning["project"].as_str().unwrap().to_owned(),
                warning["layerId"].as_str().unwrap().to_owned(),
            )
        })
        .collect();
    assert_eq!(
        outside,
        [
            (
                "second".to_owned(),
                "layer_01M61CXXZ0X2V89DQ9T8Z3VF22".to_owned()
            ),
            (
                "first".to_owned(),
                "layer_01M61CXXZ0X2V89DQ9T8Z3VF11".to_owned()
            ),
        ],
        "{warnings:#?}"
    );
    // Every warning of a page-set export names its page.
    assert!(warnings
        .iter()
        .all(|warning| warning["project"].is_string()));

    // A single-project export never names a project.
    let single = post_export(&harness, "first", json!({ "format": "pdf" }));
    assert_eq!(single.status, 200, "{}", single.json());
    assert!(single.json()["warnings"]
        .as_array()
        .unwrap()
        .iter()
        .all(|warning| warning.get("project").is_none()));
}

#[test]
fn variants_as_a_pdf_are_one_page_each_in_the_order_asked_for() {
    let harness = Harness::start();
    install_test_font(&harness);
    write_template(&harness, "flyer", "Noto Sans");
    let variants = json!([
        { "name": "one", "values": { "headline": "First" } },
        { "name": "two", "values": { "headline": "Second" } },
        { "name": "three", "values": { "headline": "Third" } }
    ]);

    let pngs = http::post_json(
        &harness.url("/api/projects/flyer/variants"),
        &json!({ "variants": variants }),
    );
    assert_eq!(pngs.status, 200, "{}", pngs.json());
    assert!(pngs.json()["variants"][0].get("page").is_none());

    let pdf = http::post_json(
        &harness.url("/api/projects/flyer/variants"),
        &json!({ "variants": variants, "format": "pdf", "name": "batch" }),
    );
    assert_eq!(pdf.status, 200, "{}", pdf.json());
    let batch = pdf.json();
    let bytes = read_export(&harness, "flyer", "exports/batch.pdf");
    let images = assemblash_export::pdf::extract_page_images(&bytes).unwrap();
    assert_eq!(images.len(), 3);
    for (index, name) in ["one", "two", "three"].iter().enumerate() {
        let entry = &batch["variants"][index];
        assert_eq!(entry["name"], *name);
        assert_eq!(entry["path"], "exports/batch.pdf");
        assert_eq!(entry["page"], index + 1);
        let png = read_export(&harness, "flyer", &format!("exports/{name}.png"));
        assert_eq!(images[index], decode_png(&png), "{name}");
    }
    assert_ne!(images[0].2, images[1].2);

    // Without a name the PDF is `variants.pdf`.
    let unnamed = http::post_json(
        &harness.url("/api/projects/flyer/variants"),
        &json!({ "variants": variants, "format": "pdf" }),
    );
    assert_eq!(unnamed.status, 200, "{}", unnamed.json());
    assert_eq!(
        unnamed.json()["variants"][0]["path"],
        "exports/variants.pdf"
    );

    // JPEG writes one file for each variant.
    let jpegs = http::post_json(
        &harness.url("/api/projects/flyer/variants"),
        &json!({ "variants": variants, "format": "jpeg" }),
    );
    assert_eq!(jpegs.status, 200, "{}", jpegs.json());
    assert_eq!(jpegs.json()["variants"][1]["path"], "exports/two.jpg");

    // A refused format and a name without pdf write nothing.
    let before = export_files(&harness, "flyer");
    for (body, code) in [
        (
            json!({ "variants": variants, "format": "webp", "quality": 50 }),
            "lossyWebpNotSupported",
        ),
        (
            json!({ "variants": variants, "format": "png", "name": "batch2" }),
            "variantsNameNeedsPdf",
        ),
    ] {
        let refused = http::post_json(&harness.url("/api/projects/flyer/variants"), &body);
        assert_eq!(refused.status, 422, "{}", refused.json());
        assert_eq!(error_code(&refused), code);
    }
    assert_eq!(export_files(&harness, "flyer"), before);
}

// ---------------------------------------------------------------------------
// 1.16.1: preview regions, the fast encoding, and the preview caches.
// ---------------------------------------------------------------------------

/// A rectangle on whole coordinates: a shape with no anti-aliased edge, so a
/// region of it is the cut of the full preview exactly.
fn add_rect(harness: &Harness, project: &str, frame: [f64; 4], fill: &str) -> String {
    let [x, y, width, height] = frame;
    add_shape(
        harness,
        project,
        json!({
            "transform": { "x": x, "y": y, "width": width, "height": height },
            "shape": { "kind": "rect" },
            "fill": fill
        }),
    )
}

/// A 400 x 200 project with three rectangles, and the ids of the rectangles.
fn project_of_rectangles(harness: &Harness, project: &str) -> Vec<String> {
    create_project(harness, project);
    vec![
        add_rect(harness, project, [20.0, 20.0, 100.0, 60.0], "#c8102e"),
        add_rect(harness, project, [150.0, 40.0, 200.0, 120.0], "#1e2228"),
        add_rect(harness, project, [60.0, 100.0, 80.0, 80.0], "#50d0bf"),
    ]
}

fn preview(harness: &Harness, project: &str, query: &str) -> http::Response {
    http::get(&harness.url(&format!("/api/projects/{project}/preview.png?{query}")))
}

fn png(harness: &Harness, project: &str, query: &str) -> (u32, u32, Vec<u8>) {
    let response = preview(harness, project, query);
    assert_eq!(
        response.status,
        200,
        "{query}: {}",
        String::from_utf8_lossy(&response.body)
    );
    assert_eq!(
        response.header("content-type").as_deref(),
        Some("image/png")
    );
    assert_eq!(
        response.header("cache-control").as_deref(),
        Some("no-store")
    );
    decode_png(&response.body)
}

/// The RGBA rows of one rectangle of a decoded image.
fn cut_of(image: &(u32, u32, Vec<u8>), left: u32, top: u32, width: u32, height: u32) -> Vec<u8> {
    let (image_width, image_height, pixels) = image;
    assert!(left + width <= *image_width && top + height <= *image_height);
    let mut out = Vec::with_capacity((width * height * 4) as usize);
    for y in top..top + height {
        let start = ((y * image_width + left) * 4) as usize;
        out.extend_from_slice(&pixels[start..start + (width * 4) as usize]);
    }
    out
}

#[test]
fn a_preview_region_is_the_same_rectangle_of_the_full_preview() {
    let harness = Harness::start();
    project_of_rectangles(&harness, "poster");

    for (scale, x, y, w, h) in [
        (1.0_f64, 0.0_f64, 0.0_f64, 400.0_f64, 200.0_f64),
        (1.0, 10.0, 10.0, 200.0, 100.0),
        (2.0, 100.0, 50.0, 150.0, 75.0),
        (0.5, 20.0, 20.0, 300.0, 160.0),
        (4.0, 140.0, 30.0, 60.0, 40.0),
        (8.0, 16.5, 20.25, 40.0, 20.0),
        (2.0, 399.0, 199.0, 1.0, 1.0),
    ] {
        let full = png(&harness, "poster", &format!("scale={scale}"));
        let width = (w * scale).round() as u32;
        let height = (h * scale).round() as u32;
        let expected = cut_of(&full, (x * scale) as u32, (y * scale) as u32, width, height);
        for encode in ["", "&encode=fast"] {
            let query = format!("scale={scale}&x={x}&y={y}&w={w}&h={h}{encode}");
            let region = png(&harness, "poster", &query);
            assert_eq!((region.0, region.1), (width, height), "{query}");
            assert!(
                region.2 == expected,
                "{query}: not the cut of the full preview"
            );
        }
    }

    // A region that is the whole canvas, with the default encoding, is the
    // full preview byte for byte: the same image, written the same way.
    assert_eq!(
        preview(&harness, "poster", "scale=2&x=0&y=0&w=400&h=200").body,
        preview(&harness, "poster", "scale=2").body
    );
}

#[test]
fn a_preview_region_works_with_only_and_exclude() {
    let harness = Harness::start();
    let layers = project_of_rectangles(&harness, "poster");
    let dark = &layers[1];

    for filter in [format!("only={dark}"), format!("exclude={dark}")] {
        let full = png(&harness, "poster", &format!("scale=2&{filter}"));
        let region = png(
            &harness,
            "poster",
            &format!("scale=2&{filter}&x=120&y=30&w=160&h=110"),
        );
        assert_eq!((region.0, region.1), (320, 220));
        assert!(
            region.2 == cut_of(&full, 240, 60, 320, 220),
            "{filter}: not the cut of the filtered preview"
        );
    }

    // The two filters show different things in the same region.
    let only = png(
        &harness,
        "poster",
        &format!("only={dark}&x=120&y=30&w=160&h=110"),
    );
    let exclude = png(
        &harness,
        "poster",
        &format!("exclude={dark}&x=120&y=30&w=160&h=110"),
    );
    assert_ne!(only.2, exclude.2);
    // `only` has no canvas background: outside the layer it is transparent.
    assert_eq!(&only.2[..4], &[0, 0, 0, 0]);
    assert_eq!(&exclude.2[..4], &[255, 255, 255, 255]);
}

#[test]
fn the_fast_encoding_has_the_same_pixels_in_other_bytes() {
    let harness = Harness::start();
    install_test_font(&harness);
    create_project(&harness, "poster");
    add_text(&harness, "poster", "Noto Sans");

    for query in ["scale=1", "scale=2", "scale=3&x=8&y=8&w=120&h=60"] {
        let export = preview(&harness, "poster", query);
        let fast = preview(&harness, "poster", &format!("{query}&encode=fast"));
        assert_eq!(export.status, 200);
        assert_eq!(fast.status, 200);
        assert_ne!(export.body, fast.body, "{query}: the compression differs");
        assert_eq!(
            decode_png(&export.body),
            decode_png(&fast.body),
            "{query}: the pixels do not differ"
        );
        assert_eq!(
            assemblash_renderer::raster::read_png_metadata(&export.body).unwrap(),
            assemblash_renderer::raster::read_png_metadata(&fast.body).unwrap(),
            "{query}: the provenance chunks do not differ"
        );
        // Each encoding is the same bytes when it is asked for again.
        assert_eq!(preview(&harness, "poster", query).body, export.body);
        assert_eq!(
            preview(&harness, "poster", &format!("{query}&encode=fast")).body,
            fast.body
        );
    }
}

#[test]
fn every_preview_refusal_is_typed() {
    let harness = Harness::start();
    project_of_rectangles(&harness, "poster");

    for (query, code) in [
        // A region is four numbers or none.
        ("x=10", "invalidPreviewRegion"),
        ("x=10&y=10&w=50", "invalidPreviewRegion"),
        ("y=10&w=50&h=50", "invalidPreviewRegion"),
        // Each one is a finite number.
        ("x=left&y=10&w=50&h=50", "invalidPreviewRegion"),
        ("x=10&y=10&w=NaN&h=50", "invalidPreviewRegion"),
        ("x=10&y=inf&w=50&h=50", "invalidPreviewRegion"),
        ("x=&y=10&w=50&h=50", "invalidPreviewRegion"),
        // The size is positive and the corner is not negative.
        ("x=10&y=10&w=0&h=50", "invalidPreviewRegion"),
        ("x=10&y=10&w=50&h=-5", "invalidPreviewRegion"),
        ("x=-1&y=10&w=50&h=50", "invalidPreviewRegion"),
        ("x=10&y=-0.5&w=50&h=50", "invalidPreviewRegion"),
        // The region is inside the 400 x 200 canvas.
        ("x=380&y=10&w=21&h=50", "invalidPreviewRegion"),
        ("x=10&y=190&w=50&h=10.5", "invalidPreviewRegion"),
        ("x=400&y=0&w=1&h=1", "invalidPreviewRegion"),
        // The region is at least one pixel.
        ("scale=0.5&x=10&y=10&w=0.5&h=50", "invalidPreviewRegion"),
        // The limits of a region request.
        ("scale=32.5&x=10&y=10&w=10&h=10", "previewTooLarge"),
        ("scale=32&x=0&y=0&w=129&h=10", "previewTooLarge"),
        ("scale=32&x=0&y=0&w=10&h=128.5", "previewTooLarge"),
        // The scale of a region is still a scale.
        ("scale=0&x=10&y=10&w=50&h=50", "badRequest"),
        ("scale=-2&x=10&y=10&w=50&h=50", "badRequest"),
        // `encode` is `fast` or absent, with a region or without one.
        ("encode=slow", "invalidPreviewEncoding"),
        ("encode=", "invalidPreviewEncoding"),
        ("encode=FAST&x=10&y=10&w=50&h=50", "invalidPreviewEncoding"),
    ] {
        let refused = preview(&harness, "poster", query);
        assert_eq!(
            refused.status,
            400,
            "{query}: {}",
            String::from_utf8_lossy(&refused.body)
        );
        assert_eq!(error_code(&refused), code, "{query}");
        assert!(
            refused.json()["error"]["message"].is_string(),
            "{query}: the usual envelope"
        );
    }

    // The largest region request that is allowed: 4096 pixels at scale 32.
    let largest = png(&harness, "poster", "scale=32&x=0&y=0&w=128&h=2&encode=fast");
    assert_eq!((largest.0, largest.1), (4096, 64));
    // An edge that floating-point arithmetic put a hair outside is accepted.
    let edge = png(&harness, "poster", "x=300&y=100&w=100.0000001&h=100");
    assert_eq!((edge.0, edge.1), (100, 100));
    // Without a region nothing changed: no scale ceiling, and the same
    // refusal for a scale that is not one.
    assert_eq!(preview(&harness, "poster", "scale=33").status, 200);
    let bad_scale = preview(&harness, "poster", "scale=0");
    assert_eq!(bad_scale.status, 400);
    assert_eq!(error_code(&bad_scale), "badRequest");
}

fn stats(state: &assemblash_server::AppState) -> assemblash_server::preview::PreviewCacheStats {
    state.preview_cache_stats()
}

/// A project with a canvas of the given size.
fn create_project_sized(harness: &Harness, id: &str, width: f64, height: f64) {
    let response = http::post_json(
        &harness.url("/api/projects"),
        &json!({ "id": id, "width": width, "height": height, "background": "#ffffff" }),
    );
    assert_eq!(response.status, 201, "{}", response.json());
}

// A request for the whole canvas has a limit on its output: 16384 pixels on a
// side and 128 megapixels. The refusal comes before the parse and the render.
#[test]
fn a_preview_of_the_whole_canvas_has_an_output_limit() {
    let (harness, state) = Harness::start_with_state(Default::default());
    // A thin canvas, so the largest side that is allowed is a small image.
    create_project_sized(&harness, "thin", 4096.0, 2.0);
    create_project_sized(&harness, "square", 4000.0, 4000.0);

    for (project, query) in [
        // 16388 pixels wide: one step above the side limit.
        ("thin", "scale=4.001"),
        ("thin", "scale=4.001&encode=fast"),
        ("thin", "scale=33"),
        // 12000 x 12000 pixels: inside the side limit, above the pixel limit.
        ("square", "scale=3"),
        // 80000 x 80000 pixels: 25.6 GB for the image alone.
        ("square", "scale=20"),
        ("square", "scale=1e30"),
    ] {
        let refused = preview(&harness, project, query);
        assert_eq!(
            refused.status,
            400,
            "{project} {query}: {}",
            String::from_utf8_lossy(&refused.body)
        );
        assert_eq!(error_code(&refused), "previewTooLarge", "{project} {query}");
        let details = &refused.json()["error"]["details"];
        assert_eq!(details["maxSide"], 16384, "{project} {query}");
        assert_eq!(details["maxPixels"], 128_000_000, "{project} {query}");
    }
    let now = stats(&state);
    assert_eq!(
        (now.tree_builds, now.renders),
        (0, 0),
        "a refused request does not parse and does not render"
    );

    // The largest side that is allowed: 16384 pixels.
    let widest = png(&harness, "thin", "scale=4&encode=fast");
    assert_eq!((widest.0, widest.1), (16384, 8));
    // The limit is on the output, not on the scale: a region of the same
    // canvas at a higher scale is a small output, and it is allowed.
    let part = png(&harness, "thin", "scale=32&x=0&y=0&w=100&h=2&encode=fast");
    assert_eq!((part.0, part.1), (3200, 64));
}

// A scale that is not a positive finite number is refused before any work,
// with the status and the code it always had.
#[test]
fn a_bad_scale_is_refused_before_any_work() {
    let (harness, state) = Harness::start_with_state(Default::default());
    project_of_rectangles(&harness, "poster");

    for query in [
        "scale=0",
        "scale=-1",
        "scale=NaN",
        "scale=inf",
        "scale=-inf",
        "scale=0&encode=fast",
        "scale=NaN&x=10&y=10&w=50&h=50",
    ] {
        let refused = preview(&harness, "poster", query);
        assert_eq!(
            refused.status,
            400,
            "{query}: {}",
            String::from_utf8_lossy(&refused.body)
        );
        assert_eq!(error_code(&refused), "badRequest", "{query}");
    }
    let now = stats(&state);
    assert_eq!(
        (now.tree_builds, now.renders, now.trees, now.images),
        (0, 0, 0, 0),
        "a bad scale does not parse and does not render"
    );
}

// The server rasterizes two previews at the same time and no more. A request
// that a cache answers needs no permit. This test holds the two permits, so
// it sees which requests wait.
#[test]
fn a_render_waits_for_a_permit_and_a_cached_preview_does_not() {
    use assemblash_server::preview::PREVIEW_RENDER_PERMITS;

    let (harness, state) = Harness::start_with_state(Default::default());
    project_of_rectangles(&harness, "poster");
    let warm = preview(&harness, "poster", "scale=1");
    assert_eq!(warm.status, 200);
    let before = stats(&state);

    let permits = state.preview_render_permits();
    assert_eq!(PREVIEW_RENDER_PERMITS, 2);
    assert_eq!(permits.available_permits(), PREVIEW_RENDER_PERMITS);
    let held = std::sync::Arc::clone(&permits)
        .try_acquire_many_owned(PREVIEW_RENDER_PERMITS as u32)
        .expect("no render is running");

    // A cached preview is answered while no permit is free.
    let again = preview(&harness, "poster", "scale=1");
    assert_eq!(again.status, 200);
    assert_eq!(again.body, warm.body);

    // A preview that needs a render waits.
    let (send, receive) = std::sync::mpsc::channel();
    let url = harness.url("/api/projects/poster/preview.png?scale=3");
    let cold = std::thread::spawn(move || {
        let response = http::get(&url);
        send.send(()).unwrap();
        response
    });
    assert!(
        receive
            .recv_timeout(std::time::Duration::from_millis(600))
            .is_err(),
        "a render started with no permit"
    );
    assert_eq!(
        stats(&state).renders,
        before.renders,
        "nothing was rendered"
    );
    // The server still answers other requests while a preview waits.
    assert_eq!(preview(&harness, "poster", "scale=1").body, warm.body);

    drop(held);
    let response = cold.join().unwrap();
    assert_eq!(response.status, 200);
    assert_eq!(stats(&state).renders, before.renders + 1);
    assert_eq!(
        permits.available_permits(),
        PREVIEW_RENDER_PERMITS,
        "the render gave its permit back"
    );
}

// A client that goes away does not stop a render that started. So the wait
// for a permit is in the request: a request whose client went away while it
// waited ends there, and it never renders.
#[test]
fn a_request_whose_client_went_away_before_its_permit_does_not_render() {
    use assemblash_server::preview::PREVIEW_RENDER_PERMITS;
    use std::io::Write as _;

    let (harness, state) = Harness::start_with_state(Default::default());
    project_of_rectangles(&harness, "poster");
    let permits = state.preview_render_permits();
    let held = std::sync::Arc::clone(&permits)
        .try_acquire_many_owned(PREVIEW_RENDER_PERMITS as u32)
        .expect("no render is running");

    let authority = harness.base.strip_prefix("http://").unwrap().to_owned();
    let mut gone = std::net::TcpStream::connect(&authority).unwrap();
    write!(
        gone,
        "GET /api/projects/poster/preview.png?scale=5 HTTP/1.1\r\nHost: {authority}\r\n\r\n"
    )
    .unwrap();
    gone.flush().unwrap();
    // The request is now at the wait for a permit. A second client asks for
    // another preview and stays.
    std::thread::sleep(std::time::Duration::from_millis(300));
    let url = harness.url("/api/projects/poster/preview.png?scale=3");
    let stays = std::thread::spawn(move || http::get(&url));
    std::thread::sleep(std::time::Duration::from_millis(300));
    assert_eq!(stats(&state).renders, 0);

    drop(gone);
    // Time for the server to see that the connection closed.
    std::thread::sleep(std::time::Duration::from_millis(1000));
    drop(held);

    assert_eq!(stays.join().unwrap().status, 200);
    // Time for a render of the first request, if the server made one.
    std::thread::sleep(std::time::Duration::from_millis(500));
    let now = stats(&state);
    assert_eq!(
        (now.renders, now.images),
        (1, 1),
        "only the request whose client stayed was rendered"
    );
    assert_eq!(permits.available_permits(), PREVIEW_RENDER_PERMITS);
}

// A region that the rasterizer cannot render right inside the size limit is
// refused with a type. Here a blur reaches much farther than the largest
// image a region render draws into.
#[test]
fn a_region_that_cannot_be_rendered_right_is_refused_with_a_type() {
    let harness = Harness::start();
    create_project_sized(&harness, "soft", 2000.0, 2000.0);
    let layer = add_rect(&harness, "soft", [500.0, 500.0, 1000.0, 1000.0], "#1e2228");
    let response = http::post_json(
        &harness.url("/api/projects/soft/operations"),
        &json!({ "operation": {
            "op": "update", "id": layer,
            "effects": [{ "type": "blur", "radius": 400.0 }]
        } }),
    );
    assert_eq!(response.status, 200, "{}", response.json());

    let refused = preview(
        &harness,
        "soft",
        "scale=32&x=990&y=990&w=10&h=10&encode=fast",
    );
    assert_eq!(
        refused.status,
        400,
        "{}",
        String::from_utf8_lossy(&refused.body)
    );
    assert_eq!(error_code(&refused), "previewTooLarge");
    assert_eq!(refused.json()["error"]["details"]["maxRenderSide"], 4096);

    // The same region with a small blur is rendered.
    let response = http::post_json(
        &harness.url("/api/projects/soft/operations"),
        &json!({ "operation": {
            "op": "update", "id": layer,
            "effects": [{ "type": "blur", "radius": 2.0 }]
        } }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    let part = png(
        &harness,
        "soft",
        "scale=32&x=990&y=990&w=10&h=10&encode=fast",
    );
    assert_eq!((part.0, part.1), (320, 320));
}

// A response does not say where it came from, so this reads the counters: a
// request that was answered before costs no parse and no render, and a new
// scale or region of the same document costs a render and no parse.
#[test]
fn a_warm_preview_is_the_same_bytes_with_no_new_render() {
    let (harness, state) = Harness::start_with_state(Default::default());
    install_test_font(&harness);
    create_project(&harness, "poster");
    add_text(&harness, "poster", "Noto Sans");
    assert_eq!(stats(&state).tree_builds, 0);

    let queries = [
        "scale=1",
        "scale=0.5",
        "scale=2&x=10&y=10&w=120&h=60",
        "scale=2&x=10&y=10&w=120&h=60&encode=fast",
        "scale=1&encode=fast",
    ];
    let mut cold = Vec::new();
    for (index, query) in queries.iter().enumerate() {
        let response = preview(&harness, "poster", query);
        assert_eq!(response.status, 200, "{query}");
        cold.push(response.body);
        let now = stats(&state);
        assert_eq!(now.tree_builds, 1, "{query}: one document, one parse");
        assert_eq!(now.renders, index as u64 + 1, "{query}: a new render");
        assert_eq!(now.images, index + 1);
    }
    let after_cold = stats(&state);
    assert_eq!(after_cold.trees, 1);
    assert_eq!(
        after_cold.image_bytes,
        cold.iter().map(Vec::len).sum::<usize>()
    );

    for _ in 0..2 {
        for (query, cold) in queries.iter().zip(&cold) {
            let warm = preview(&harness, "poster", query);
            assert_eq!(warm.status, 200);
            assert!(
                &warm.body == cold,
                "{query}: a warm answer is the cold bytes"
            );
        }
    }
    assert_eq!(stats(&state), after_cold, "the warm requests did no work");

    // The cache-busting `v` the editor sends is not part of the key.
    assert_eq!(preview(&harness, "poster", "scale=1&v=7").body, cold[0]);
    assert_eq!(stats(&state), after_cold);
}

// Several requests for one thing at the same moment build it once. Whether
// they overlap or follow each other, the count is one.
#[test]
fn requests_for_the_same_preview_at_once_share_one_render() {
    let (harness, state) = Harness::start_with_state(Default::default());
    project_of_rectangles(&harness, "poster");
    let url = harness.url("/api/projects/poster/preview.png?scale=6");

    let requests: Vec<_> = (0..4)
        .map(|_| {
            let url = url.clone();
            std::thread::spawn(move || http::get(&url))
        })
        .collect();
    let bodies: Vec<Vec<u8>> = requests
        .into_iter()
        .map(|request| {
            let response = request.join().unwrap();
            assert_eq!(response.status, 200);
            response.body
        })
        .collect();
    assert!(bodies.iter().all(|body| body == &bodies[0]));
    let now = stats(&state);
    assert_eq!((now.tree_builds, now.renders), (1, 1));
}

fn set_background(harness: &Harness, project: &str, colour: &str) -> u64 {
    let response = http::post_json(
        &harness.url(&format!("/api/projects/{project}/operations")),
        &json!({ "operation": { "op": "updateCanvas", "background": colour } }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    response.json()["version"].as_u64().expect("a version")
}

// The caches are keyed by what the document is, not by its version number.
// An undo goes back to a version number, and the next edit uses that number
// again for another document: a key made of the number would then serve the
// old picture.
#[test]
fn a_new_version_never_gets_an_old_preview() {
    let (harness, state) = Harness::start_with_state(Default::default());
    project_of_rectangles(&harness, "poster");
    let query = "scale=1&x=0&y=0&w=10&h=10";
    let corner = |harness: &Harness| png(harness, "poster", query).2[..4].to_vec();

    let before = preview(&harness, "poster", query).body;
    assert_eq!(corner(&harness), [255, 255, 255, 255]);

    let red_version = set_background(&harness, "poster", "#ff0000");
    assert_eq!(corner(&harness), [255, 0, 0, 255], "the edit is shown");
    let red = preview(&harness, "poster", query).body;
    let full_red = preview(&harness, "poster", "scale=1").body;

    // Undo: the document is the one from before, so the answer is too. It is
    // the kept answer: nothing is parsed or rendered for it.
    let work = stats(&state);
    let undone = http::post_json(&harness.url("/api/projects/poster/undo"), &json!({}));
    assert_eq!(undone.status, 200, "{}", undone.json());
    assert_eq!(preview(&harness, "poster", query).body, before);
    assert_eq!(stats(&state).renders, work.renders);
    assert_eq!(stats(&state).tree_builds, work.tree_builds);

    // Another edit from there has the version number the red one had.
    let blue_version = set_background(&harness, "poster", "#0000ff");
    assert_eq!(
        blue_version, red_version,
        "the version number is used again"
    );
    assert_eq!(corner(&harness), [0, 0, 255, 255], "not the red preview");
    assert_ne!(preview(&harness, "poster", query).body, red);
    assert_ne!(preview(&harness, "poster", "scale=1").body, full_red);
}

fn png_of(width: u32, height: u32, rgba: [u8; 4]) -> Vec<u8> {
    let mut out = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut out, width, height);
        encoder.set_color(png::ColorType::Rgba);
        encoder.set_depth(png::BitDepth::Eight);
        let mut writer = encoder.write_header().unwrap();
        writer
            .write_image_data(&rgba.repeat((width * height) as usize))
            .unwrap();
    }
    out
}

// An asset import changes the document with no new version, and an asset
// file can change on disk with no change to the document at all. Neither
// may leave an old picture in the caches.
#[test]
fn an_asset_change_never_gets_an_old_preview() {
    let (harness, state) = Harness::start_with_state(Default::default());
    create_project(&harness, "poster");
    let query = "scale=1&encode=fast";
    let first_pixel = |harness: &Harness| png(harness, "poster", query).2[..4].to_vec();
    assert_eq!(first_pixel(&harness), [255, 255, 255, 255]);

    let version = |harness: &Harness| {
        http::get(&harness.url("/api/projects/poster/document")).json()["version"]
            .as_u64()
            .expect("a version")
    };
    let before_upload = version(&harness);
    let upload = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=background.png"),
        "image/png",
        &png_of(1, 1, [10, 20, 30, 255]),
    );
    assert_eq!(upload.status, 201, "{}", upload.json());
    assert_eq!(
        version(&harness),
        before_upload,
        "an import is no new version"
    );
    // The imported asset is on no layer yet, so the picture is the same. It
    // is a render of the document as it is now, not the kept answer.
    let builds = stats(&state).tree_builds;
    assert_eq!(first_pixel(&harness), [255, 255, 255, 255]);
    assert_eq!(stats(&state).tree_builds, builds + 1);

    let asset = upload.json()["asset"].clone();
    let placed = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({"operation": {
            "op": "updateCanvas",
            "backgroundImage": { "asset": asset["id"] }
        }}),
    );
    assert_eq!(placed.status, 200, "{}", placed.json());
    assert_eq!(first_pixel(&harness), [10, 20, 30, 255]);

    let gallery = || http::get(&harness.url("/api/projects/poster/thumbnail.png?view=gallery"));
    let first = gallery();
    assert_eq!(first.status, 200);
    assert_eq!(&decode_png(&first.body).2[..4], &[10, 20, 30, 255]);

    // The file changes under the same document: other bytes, another length.
    let mut file = harness
        .root()
        .join(PROJECTS_DIR)
        .join("poster")
        .join("assets");
    for segment in asset["path"].as_str().expect("an asset path").split('/') {
        file.push(segment);
    }
    assert!(file.is_file(), "{}", file.display());
    std::fs::write(&file, png_of(2, 2, [200, 40, 90, 255])).unwrap();
    assert_eq!(
        first_pixel(&harness),
        [200, 40, 90, 255],
        "the preview shows the file as it is now"
    );
    let region = png(&harness, "poster", "x=0&y=0&w=4&h=4");
    assert_eq!(&region.2[..4], &[200, 40, 90, 255]);
    assert_eq!(&decode_png(&gallery().body).2[..4], &[200, 40, 90, 255]);

    std::fs::remove_file(file).unwrap();
    let missing = gallery();
    let ordinary = preview(&harness, "poster", query);
    assert_ne!(missing.status, 200);
    assert_eq!(missing.status, ordinary.status);
    assert_eq!(error_code(&missing), error_code(&ordinary));
}

// The copy of a page has its own asset ids for the same files. Each page must
// get its picture, in each order of the requests, and so must an export of both.
#[test]
fn two_pages_with_the_same_picture_both_show_it() {
    let harness = Harness::start();
    create_project(&harness, "poster");
    let upload = http::post_bytes(
        &harness.url("/api/projects/poster/assets?filename=background.png"),
        "image/png",
        &png_of(1, 1, [10, 20, 30, 255]),
    );
    assert_eq!(upload.status, 201, "{}", upload.json());
    let placed = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({"operation": {
            "op": "updateCanvas",
            "backgroundImage": { "asset": upload.json()["asset"]["id"] }
        }}),
    );
    assert_eq!(placed.status, 200, "{}", placed.json());
    let pages = harness.url("/api/projects/poster/pages");
    let root = http::get(&pages).json()["pages"][0]["pageId"].clone();
    let copied = http::post_json(&pages, &json!({ "action": "duplicate", "pageId": root }));
    assert_eq!(copied.status, 200, "{}", copied.json());
    let list = http::get(&pages).json();
    let copy = &list["pages"][1]["pageId"];
    for page in [&root, copy, &root, copy] {
        let page = page.as_str().expect("a page id");
        let (_, _, pixels) = png(&harness, "poster", &format!("pageId={page}"));
        assert_eq!(&pixels[..4], &[10, 20, 30, 255], "{page}");
    }
    for mode in ["raster", "vector"] {
        let export = http::post_json(
            &harness.url("/api/projects/poster/export"),
            &json!({ "name": mode, "format": "pdf", "pdfMode": mode }),
        );
        assert_eq!(export.status, 200, "{mode}: {}", export.json());
    }
}

// A removed font is refused on every request, also on one that was answered
// a moment before. A font that comes back is loaded again, and the document
// is parsed again with it.
#[test]
fn a_font_change_never_gets_an_old_preview() {
    let (harness, state) = Harness::start_with_state(Default::default());
    install_test_font(&harness);
    create_project(&harness, "poster");
    add_text(&harness, "poster", "Noto Sans");

    let query = "scale=1";
    let with_font = preview(&harness, "poster", query);
    assert_eq!(with_font.status, 200);
    assert_eq!(preview(&harness, "poster", query).body, with_font.body);
    assert_eq!(stats(&state).tree_builds, 1);

    let removed = http::delete(&harness.url("/api/fonts/Noto%20Sans"));
    assert_eq!(removed.status, 200, "{}", removed.json());
    let without_font = preview(&harness, "poster", query);
    assert_eq!(
        without_font.status, 422,
        "a kept answer must not hide a missing font"
    );
    assert_eq!(error_code(&without_font), "missingFont");

    let fixture = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
    let imported = http::post_bytes(
        &harness.url("/api/fonts?filename=NotoSans-Subset.ttf"),
        "font/ttf",
        &std::fs::read(fixture).unwrap(),
    );
    assert_eq!(imported.status, 201, "{}", imported.json());

    // Asked at another scale, so the answer cannot be the kept bytes: it
    // needs a tree, and the tree of the old font load is not the one.
    let again = preview(&harness, "poster", "scale=2");
    assert_eq!(again.status, 200);
    assert_eq!(
        stats(&state).tree_builds,
        2,
        "a new font load is a new tree"
    );
    // The same font file gives the same picture.
    assert_eq!(preview(&harness, "poster", query).body, with_font.body);
}

#[test]
fn the_preview_caches_stay_inside_their_bounds() {
    use assemblash_server::preview::{PREVIEW_BYTES_CACHE_ENTRIES, PREVIEW_TREE_CACHE_ENTRIES};

    let (harness, state) = Harness::start_with_state(Default::default());
    create_project(&harness, "poster");
    let layers: Vec<String> = (0..PREVIEW_TREE_CACHE_ENTRIES + 2)
        .map(|index| {
            add_rect(
                &harness,
                "poster",
                [10.0 + 20.0 * index as f64, 10.0, 15.0, 15.0],
                "#c8102e",
            )
        })
        .collect();

    // One document for each layer: more documents than trees are kept.
    for (index, layer) in layers.iter().enumerate() {
        assert_eq!(
            preview(&harness, "poster", &format!("only={layer}")).status,
            200
        );
        let now = stats(&state);
        assert_eq!(now.tree_builds, index as u64 + 1);
        assert!(
            now.trees <= PREVIEW_TREE_CACHE_ENTRIES,
            "{} trees",
            now.trees
        );
    }
    assert_eq!(stats(&state).trees, PREVIEW_TREE_CACHE_ENTRIES);

    // The newest tree is kept: another scale of it needs no parse.
    let builds = stats(&state).tree_builds;
    let newest = layers.last().unwrap();
    preview(&harness, "poster", &format!("only={newest}&scale=2"));
    assert_eq!(stats(&state).tree_builds, builds);
    // The oldest tree went: another scale of it is parsed again.
    let oldest = &layers[0];
    preview(&harness, "poster", &format!("only={oldest}&scale=2"));
    assert_eq!(stats(&state).tree_builds, builds + 1);
    assert_eq!(stats(&state).trees, PREVIEW_TREE_CACHE_ENTRIES);

    // More different previews than the cache keeps.
    let renders = stats(&state).renders;
    let asked = PREVIEW_BYTES_CACHE_ENTRIES + 20;
    for index in 0..asked {
        let x = index % 380;
        let y = index / 380;
        let response = preview(
            &harness,
            "poster",
            &format!("x={x}&y={y}&w=8&h=8&encode=fast"),
        );
        assert_eq!(response.status, 200);
        let now = stats(&state);
        assert!(now.images <= PREVIEW_BYTES_CACHE_ENTRIES, "{}", now.images);
        assert!(now.image_bytes <= assemblash_server::preview::PREVIEW_BYTES_CACHE_BYTES);
    }
    let now = stats(&state);
    assert_eq!(now.renders, renders + asked as u64);
    assert_eq!(now.images, PREVIEW_BYTES_CACHE_ENTRIES);
}

#[test]
fn closing_a_project_drops_its_previews() {
    let (harness, state) = Harness::start_with_state(Default::default());
    project_of_rectangles(&harness, "poster");
    project_of_rectangles(&harness, "other");

    let first = preview(&harness, "poster", "scale=1");
    preview(&harness, "poster", "scale=2&x=0&y=0&w=50&h=50");
    preview(&harness, "other", "scale=1");
    let open = stats(&state);
    assert_eq!((open.trees, open.images), (2, 3));

    let closed = http::post_json(&harness.url("/api/projects/poster/close"), &json!({}));
    assert_eq!(closed.status, 200, "{}", closed.json());
    assert_eq!(closed.json()["closed"], true);
    let after = stats(&state);
    assert_eq!(
        (after.trees, after.images),
        (1, 1),
        "only the other project keeps its previews"
    );

    // The next request opens the project again and renders again.
    let again = preview(&harness, "poster", "scale=1");
    assert_eq!(again.body, first.body);
    assert_eq!(stats(&state).tree_builds, open.tree_builds + 1);
}

#[test]
fn variants_as_a_vector_pdf_report_the_fallback_warnings_of_each_page() {
    use assemblash_core::document::{Effect, Extras, ShapeKind, ShapeLayer, Transform};
    use assemblash_core::{Color, Layer, LayerId};

    let harness = Harness::start();
    install_test_font(&harness);
    write_template(&harness, "flyer", "Noto Sans");
    // The template gets a layer with a drop shadow, which a vector PDF holds
    // as an image.
    let directory = harness.root().join(PROJECTS_DIR).join("flyer");
    let mut document = assemblash_core::Session::open_read_only(&directory)
        .unwrap()
        .document()
        .clone();
    let mut card = Layer::new(
        LayerId::new("layer_shadow_card"),
        Transform::new(20.0, 100.0, 120.0, 60.0),
        assemblash_core::LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Rect {
                corner_radius: 4.0,
                extra: Extras::new(),
            },
            fill: Some(Color::new("#2563eb")),
            stroke: None,
            extra: Extras::new(),
        }),
    );
    card.effects.push(Effect::DropShadow {
        dx: 0.0,
        dy: 4.0,
        blur: 6.0,
        color: Color::new("#00000044"),
        extra: Extras::new(),
    });
    document.layers.push(card);
    std::fs::remove_dir_all(&directory).unwrap();
    std::fs::create_dir_all(&directory).unwrap();
    drop(assemblash_core::Session::create(&directory, document, None).unwrap());

    let variants = json!([
        { "name": "one", "values": { "headline": "First" } },
        { "name": "two", "values": { "headline": "Second" } }
    ]);
    let url = harness.url("/api/projects/flyer/variants");

    let vector = http::post_json(
        &url,
        &json!({ "variants": variants, "format": "pdf", "pdfMode": "vector", "name": "vec" }),
    );
    assert_eq!(vector.status, 200, "{}", vector.json());
    let body = vector.json();
    let warnings = body["warnings"].as_array().unwrap();
    assert_eq!(warnings.len(), 2, "{warnings:?}");
    for (index, warning) in warnings.iter().enumerate() {
        assert_eq!(warning["code"], "pdfVectorFallback");
        assert_eq!(warning["layerId"], "layer_shadow_card");
        assert!(warning["message"]
            .as_str()
            .unwrap()
            .starts_with(&format!("page {}, layer", index + 1)));
    }

    // Other batches keep the response they always had.
    for body in [
        json!({ "variants": variants, "format": "pdf", "name": "raster" }),
        json!({ "variants": variants }),
    ] {
        let response = http::post_json(&url, &body);
        assert_eq!(response.status, 200, "{}", response.json());
        assert!(response.json().get("warnings").is_none());
    }
}

/// A three-page project made on disk through the core page API. Answers the
/// page ids in order.
fn paged_project(harness: &Harness, id: &str) -> Vec<String> {
    use assemblash_core::history::{Actor, ActorKind};
    use assemblash_core::ids::UlidIdSource;
    use assemblash_core::pages::ProjectPages;

    let directory = harness.root().join(PROJECTS_DIR).join(id);
    let document = assemblash_core::Document::new(&mut UlidIdSource, 400.0, 200.0);
    drop(assemblash_core::Session::create(&directory, document, None).unwrap());
    let actor = Actor::named(ActorKind::Human, "test");
    let mut pages = ProjectPages::open(&directory, None).unwrap();
    pages
        .insert_blank(1, 400.0, 200.0, &actor, None, &mut UlidIdSource)
        .unwrap();
    pages
        .insert_blank(2, 400.0, 200.0, &actor, None, &mut UlidIdSource)
        .unwrap();
    pages
        .pages()
        .iter()
        .map(|page| page.as_str().to_owned())
        .collect()
}

fn text_create(text: &str) -> Value {
    json!({
        "op": "create",
        "position": { "at": "root" },
        "transform": { "x": 10.0, "y": 10.0, "width": 300.0, "height": 40.0 },
        "type": "text",
        "text": text,
        "fontFamily": "Noto Sans",
        "fontSize": 16.0
    })
}

fn page_layers(harness: &Harness, project: &str, page: &str) -> usize {
    let directory = harness.root().join(PROJECTS_DIR).join(project);
    let file = if directory.join("pages").join(page).is_dir() {
        directory.join("pages").join(page).join("document.json")
    } else {
        directory.join("document.json")
    };
    let document: Value = serde_json::from_str(&std::fs::read_to_string(file).unwrap()).unwrap();
    document["layers"].as_array().unwrap().len()
}

#[test]
fn operations_reach_the_page_they_name_or_the_page_of_their_layer() {
    let harness = Harness::start();
    let pages = paged_project(&harness, "deck");
    let url = harness.url("/api/projects/deck/operations");

    // With a pageId: that page, reported back.
    let response = http::post_json(
        &url,
        &json!({ "operation": text_create("on page 3"), "pageId": pages[2], "actor": { "kind": "agent" } }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    let body = response.json();
    assert_eq!(body["pageId"], pages[2]);
    assert_eq!(body["version"], 1);
    let layer = body["created"][0].as_str().unwrap().to_owned();
    assert_eq!(page_layers(&harness, "deck", &pages[2]), 1);
    assert_eq!(page_layers(&harness, "deck", &pages[0]), 0);

    // Without a pageId: a create goes to the first page, as before 1.17.1.
    let response = http::post_json(&url, &json!({ "operation": text_create("on page 1") }));
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["pageId"], pages[0]);

    // Without a pageId: an operation on a layer finds the layer's page.
    let response = http::post_json(
        &url,
        &json!({ "operation": { "op": "move", "id": layer, "dx": 5.0, "dy": 0.0 } }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["pageId"], pages[2]);
    assert_eq!(response.json()["version"], 2);

    // A pageId that does not hold the layer is refused, typed.
    let response = http::post_json(
        &url,
        &json!({ "operation": { "op": "move", "id": layer, "dx": 5.0, "dy": 0.0 }, "pageId": pages[1] }),
    );
    assert_eq!(response.status, 422);
    assert_eq!(error_code(&response), "layerOnOtherPage");
    assert_eq!(response.json()["error"]["details"]["onPageId"], pages[2]);

    let response = http::post_json(
        &url,
        &json!({ "operation": text_create("x"), "pageId": "doc_unknown0" }),
    );
    assert_eq!(response.status, 404);
    assert_eq!(error_code(&response), "noSuchPage");
    let response = http::post_json(
        &url,
        &json!({ "operation": text_create("x"), "pageId": "../escape" }),
    );
    assert_eq!(response.status, 400);
    assert_eq!(error_code(&response), "invalidPageId");

    // Undo goes back across pages, newest first, and names the page.
    let undo = http::post_json(&harness.url("/api/projects/deck/undo"), &json!({}));
    assert_eq!(undo.status, 200, "{}", undo.json());
    assert_eq!(undo.json()["pageId"], pages[2]);
    let undo = http::post_json(&harness.url("/api/projects/deck/undo"), &json!({}));
    assert_eq!(undo.json()["pageId"], pages[0]);
    assert_eq!(page_layers(&harness, "deck", &pages[0]), 0);
    let redo = http::post_json(&harness.url("/api/projects/deck/redo"), &json!({}));
    assert_eq!(redo.json()["pageId"], pages[0]);
    assert_eq!(page_layers(&harness, "deck", &pages[0]), 1);
}

#[test]
fn a_batch_goes_to_one_page_and_a_single_page_project_answers_as_before() {
    let harness = Harness::start();
    let pages = paged_project(&harness, "deck");
    let response = http::post_json(
        &harness.url("/api/projects/deck/operation-batches"),
        &json!({
            "expectedVersion": 0,
            "label": "two texts",
            "pageId": pages[1],
            "commands": [text_create("a"), text_create("b")]
        }),
    );
    assert_eq!(response.status, 200, "{}", response.json());
    assert_eq!(response.json()["pageId"], pages[1]);
    assert_eq!(page_layers(&harness, "deck", &pages[1]), 2);
    // The version is the page's own.
    let stale = http::post_json(
        &harness.url("/api/projects/deck/operation-batches"),
        &json!({ "expectedVersion": 0, "label": "x", "pageId": pages[1], "commands": [text_create("c")] }),
    );
    assert_eq!(stale.status, 409);

    create_project(&harness, "single");
    let response = http::post_json(
        &harness.url("/api/projects/single/operations"),
        &json!({ "operation": text_create("plain") }),
    );
    assert_eq!(response.status, 200);
    assert!(
        response.json().get("pageId").is_none(),
        "no new field for one page"
    );
    let undo = http::post_json(&harness.url("/api/projects/single/undo"), &json!({}));
    assert!(undo.json().get("pageId").is_none());
    let directory = harness.root().join(PROJECTS_DIR).join("single");
    assert!(!directory.join("pages.json").exists());
    assert!(!directory.join("pages").exists());
}

#[test]
fn page_routes_list_insert_duplicate_move_and_remove_pages() {
    let harness = Harness::start();
    create_project(&harness, "deck");
    let url = harness.url("/api/projects/deck/pages");

    // A single-page project lists its one page.
    let list = http::get(&url);
    assert_eq!(list.status, 200, "{}", list.json());
    let list = list.json();
    let root = list["root"].as_str().unwrap().to_owned();
    assert_eq!(list["pages"].as_array().unwrap().len(), 1);
    assert_eq!(list["pages"][0]["pageId"], root.as_str());

    // Insert at the end, with the size of the page before it.
    let added = http::post_json(
        &url,
        &json!({ "action": "insert", "expectedPages": [root] }),
    );
    assert_eq!(added.status, 200, "{}", added.json());
    let added = added.json();
    let blank = added["pageIds"][0].as_str().unwrap().to_owned();
    assert_eq!(added["pages"], json!([root, blank]));
    assert!(added["transaction"].as_str().unwrap().starts_with("txn_"));
    let list = http::get(&url).json();
    assert_eq!(list["pages"][1]["width"], list["pages"][0]["width"]);

    // A stale page list is refused.
    let stale = http::post_json(
        &url,
        &json!({ "action": "insert", "expectedPages": [root] }),
    );
    assert_eq!(stale.status, 409);
    assert_eq!(error_code(&stale), "pageListChanged");

    // Duplicate and move.
    let copy = http::post_json(&url, &json!({ "action": "duplicate", "pageId": root }));
    assert_eq!(copy.status, 200, "{}", copy.json());
    let copy = copy.json()["pageIds"][0].as_str().unwrap().to_owned();
    assert_eq!(http::get(&url).json()["pages"][1]["pageId"], copy.as_str());
    let moved = http::post_json(&url, &json!({ "action": "move", "pageId": blank, "to": 0 }));
    assert_eq!(moved.status, 200, "{}", moved.json());
    assert_eq!(moved.json()["pages"], json!([blank, root, copy]));
    let out = http::post_json(&url, &json!({ "action": "move", "pageId": blank, "to": 9 }));
    assert_eq!(out.status, 422);
    assert_eq!(error_code(&out), "positionOutOfRange");

    // Images as pages: one page per asset, in order, one undo step.
    let upload = |name: &str| {
        let response = http::post_bytes(
            &harness.url(&format!("/api/projects/deck/assets?filename={name}")),
            "image/png",
            &solid_png(),
        );
        assert_eq!(response.status, 201, "{}", response.json());
        response.json()["asset"]["id"].as_str().unwrap().to_owned()
    };
    let (first, second) = (upload("a.png"), upload("b.png"));
    let images = http::post_json(
        &url,
        &json!({ "action": "insertImages", "assets": [first, second], "at": 1 }),
    );
    assert_eq!(images.status, 200, "{}", images.json());
    let image_pages = images.json()["pageIds"].clone();
    assert_eq!(image_pages.as_array().unwrap().len(), 2);
    let list = http::get(&url).json();
    assert_eq!(list["pages"].as_array().unwrap().len(), 5);
    assert_eq!(list["pages"][1]["pageId"], image_pages[0]);
    assert_eq!(list["pages"][1]["width"], 1.0);
    assert_eq!(list["pages"][1]["layers"], 1);
    let unknown = http::post_json(
        &url,
        &json!({ "action": "insertImages", "assets": ["asset_00000000000000000000000000"] }),
    );
    assert_eq!(unknown.status, 404);
    assert_eq!(error_code(&unknown), "noSuchAsset");
    let undo = http::post_json(&harness.url("/api/projects/deck/undo"), &json!({}));
    assert_eq!(undo.status, 200, "{}", undo.json());
    assert_eq!(http::get(&url).json()["pages"].as_array().unwrap().len(), 3);

    // Remove: the root page leaves the list, and undo brings it back.
    let removed = http::post_json(&url, &json!({ "action": "remove", "pageId": root }));
    assert_eq!(removed.status, 200, "{}", removed.json());
    assert_eq!(removed.json()["pages"], json!([blank, copy]));
    let undo = http::post_json(&harness.url("/api/projects/deck/undo"), &json!({}));
    assert_eq!(undo.status, 200, "{}", undo.json());
    assert_eq!(http::get(&url).json()["pages"].as_array().unwrap().len(), 3);

    // A page with a protected layer stays.
    let created = http::post_json(
        &harness.url("/api/projects/deck/operations"),
        &json!({ "operation": text_create("logo"), "pageId": copy }),
    );
    assert_eq!(created.status, 200, "{}", created.json());
    let layer = created.json()["created"][0].as_str().unwrap().to_owned();
    let locked = http::post_json(
        &harness.url("/api/projects/deck/operations"),
        &json!({ "operation": { "op": "setLocked", "id": layer, "locked": true } }),
    );
    assert_eq!(locked.status, 200, "{}", locked.json());
    let kept = http::post_json(&url, &json!({ "action": "remove", "pageId": copy }));
    assert_eq!(kept.status, 422);
    assert_eq!(error_code(&kept), "pageHasProtectedLayer");

    let bad = http::post_json(&url, &json!({ "action": "remove", "pageId": "../x" }));
    assert_eq!(bad.status, 400);
    let unknown = http::post_json(&url, &json!({ "action": "spin" }));
    assert_eq!(unknown.status, 400);
}

#[test]
fn previews_and_exports_reach_one_page_and_a_pdf_holds_every_page() {
    let harness = Harness::start();
    let pages = paged_project(&harness, "deck");
    let small = http::post_json(
        &harness.url("/api/projects/deck/pages"),
        &json!({ "action": "insert", "width": 100.0, "height": 50.0 }),
    );
    assert_eq!(small.status, 200, "{}", small.json());
    let small = small.json()["pageIds"][0].as_str().unwrap().to_owned();
    let rect = http::post_json(
        &harness.url("/api/projects/deck/operations"),
        &json!({ "pageId": small, "operation": {
            "op": "create", "position": { "at": "root" },
            "transform": { "x": 0, "y": 0, "width": 60, "height": 50 },
            "type": "shape", "shape": { "kind": "rect" }, "fill": "#ff0000"
        }}),
    );
    assert_eq!(rect.status, 200, "{}", rect.json());
    let layer = rect.json()["created"][0].as_str().unwrap().to_owned();

    // Previews: the page asked for, or the root page.
    let preview =
        http::get(&harness.url(&format!("/api/projects/deck/preview.png?pageId={small}")));
    assert_eq!(preview.status, 200);
    let (width, height, pixels) = decode_png(&preview.body);
    assert_eq!((width, height), (100, 50));
    assert_eq!(&pixels[..4], &[255, 0, 0, 255]);
    let root = http::get(&harness.url("/api/projects/deck/preview.png"));
    assert_eq!(decode_png(&root.body).0, 400);
    let svg = http::get(&harness.url(&format!("/api/projects/deck/preview.svg?pageId={small}")));
    assert_eq!(svg.status, 200);
    assert!(String::from_utf8_lossy(&svg.body).contains("100"));
    let overlaps = http::get(&harness.url(&format!(
        "/api/projects/deck/overlaps?pageId={small}&layers={layer}"
    )));
    assert_eq!(overlaps.status, 200, "{}", overlaps.json());
    let unknown = http::get(&harness.url("/api/projects/deck/preview.png?pageId=doc_NOSUCHPAGE"));
    assert_eq!(unknown.status, 404);
    assert_eq!(error_code(&unknown), "noSuchPage");

    let export = |body: Value| {
        let response = http::post_json(&harness.url("/api/projects/deck/export"), &body);
        assert_eq!(response.status, 200, "{}", response.json());
        response.json()
    };
    // PNG: the page asked for, or the root page.
    let png = export(json!({ "name": "small", "pageId": small }));
    assert_eq!(
        (png["width"].as_u64(), png["height"].as_u64()),
        (Some(100), Some(50))
    );
    let png = export(json!({ "name": "first" }));
    assert_eq!(png["width"], 400);
    let svg = export(json!({ "name": "small", "format": "svg", "pageId": small }));
    assert_eq!(svg["width"], 100);

    // PDF: every page, in order, in both PDF modes; or the page asked for.
    for mode in ["raster", "vector"] {
        let pdf =
            export(json!({ "name": format!("all-{mode}"), "format": "pdf", "pdfMode": mode }));
        assert_eq!(pdf["pages"], 4, "{pdf}");
        let bytes = std::fs::read(
            harness
                .root()
                .join(format!("projects/deck/exports/all-{mode}.pdf")),
        )
        .unwrap();
        let text = String::from_utf8_lossy(&bytes);
        assert!(text.contains("/Count 4"), "the page tree holds four pages");
    }
    let one = export(json!({ "name": "one", "format": "pdf", "pageId": pages[1] }));
    assert!(one["pages"].is_null(), "{one}");

    let refused = http::post_json(
        &harness.url("/api/projects/deck/export"),
        &json!({ "pages": "deck", "pageId": small }),
    );
    assert_eq!(refused.status, 400);
}

/// The folder of page 2 holds the document of page 3. Each way to read or to
/// change page 2 refuses, and no page changes.
#[test]
fn a_page_folder_with_the_document_of_another_page_is_refused() {
    let harness = Harness::start();
    let ids = paged_project(&harness, "deck");
    let page = |id: &str| {
        harness
            .root()
            .join(PROJECTS_DIR)
            .join("deck/pages")
            .join(id)
            .join("document.json")
    };
    let get = |path: &str| http::get(&harness.url(&format!("/api/projects/deck/{path}")));
    let post = |path: &str, body: &Value| {
        http::post_json(&harness.url(&format!("/api/projects/deck/{path}")), body)
    };
    let asked = &ids[1];
    let width = |page: &str, width: u32| json!({ "pageId": page, "operation": { "op": "updateCanvas", "width": width } });
    // The project is open, and its page list was read before.
    assert_eq!(get("pages").status, 200);
    let kept = std::fs::read(page(asked)).unwrap();
    let other = std::fs::read(page(&ids[2])).unwrap();
    std::fs::copy(page(&ids[2]), page(asked)).unwrap();
    for (what, response) in [
        ("list", get("pages")),
        ("document", get(&format!("document?pageId={asked}"))),
        ("preview", get(&format!("preview.png?pageId={asked}"))),
        ("svg", get(&format!("preview.svg?pageId={asked}"))),
        ("export", post("export", &json!({ "pageId": asked }))),
        ("pdf", post("export", &json!({ "format": "pdf" }))),
        ("edit", post("operations", &width(asked, 50))),
        (
            "batch",
            post(
                "operation-batches",
                &json!({ "label": "width", "pageId": asked, "expectedVersion": 0,
                    "commands": [{ "op": "updateCanvas", "width": 50 }] }),
            ),
        ),
        (
            "duplicate page",
            post("pages", &json!({ "action": "duplicate", "pageId": asked })),
        ),
        ("duplicate", post("duplicate", &json!({ "id": "copy" }))),
    ] {
        let body = response.json();
        let error = &body["error"];
        assert_eq!(response.status, 422, "{what}: {body}");
        assert_eq!(error["code"], "pageDocumentMismatch", "{what}: {body}");
        assert_eq!(error["details"]["pageId"], json!(asked), "{what}: {body}");
        assert_eq!(
            error["details"]["foundPageId"],
            json!(ids[2]),
            "{what}: {body}"
        );
        for id in [asked, &ids[2]] {
            assert_eq!(std::fs::read(page(id)).unwrap(), other, "{what}: {id}");
        }
    }
    // The other pages are as good as before, and so is the page with its document.
    assert_eq!(post("operations", &width(&ids[2], 420)).status, 200);
    std::fs::write(page(asked), kept).unwrap();
    assert_eq!(get("pages").status, 200);
    assert_eq!(post("operations", &width(asked, 50)).status, 200);
    assert_eq!(get("pages").json()["pages"][1]["width"], 50.0);
}

/// The history of page 2 holds the first snapshot of page 3, with the file
/// that ties it to the journal.
#[test]
fn an_undo_never_brings_the_document_of_another_page() {
    let harness = Harness::start();
    let ids = paged_project(&harness, "deck");
    let folder = |id: &str| {
        harness
            .root()
            .join(PROJECTS_DIR)
            .join("deck/pages")
            .join(id)
    };
    let post = |path: &str, body: &Value| {
        http::post_json(&harness.url(&format!("/api/projects/deck/{path}")), body)
    };
    let edit = json!({ "pageId": ids[1], "operation": { "op": "updateCanvas", "width": 50 } });
    assert_eq!(post("operations", &edit).status, 200);
    for name in ["000000000000.json", "000000000000.association.json"] {
        let file = |id: &str| folder(id).join("history/snapshots").join(name);
        std::fs::copy(file(&ids[2]), file(&ids[1])).unwrap();
    }
    let before = std::fs::read(folder(&ids[1]).join("document.json")).unwrap();
    let undo = post("undo", &json!({}));
    let error = &undo.json()["error"];
    assert_eq!(
        (undo.status, error["code"].as_str().unwrap()),
        (422, "pageDocumentMismatch")
    );
    assert_eq!(
        error["details"],
        json!({ "pageId": ids[1], "foundPageId": ids[2] })
    );
    assert_eq!(
        std::fs::read(folder(&ids[1]).join("document.json")).unwrap(),
        before
    );
    let list = http::get(&harness.url("/api/projects/deck/pages")).json();
    assert_eq!(list["pages"][1]["width"], 50.0);
    assert_eq!(list["canUndo"], true, "{list}");
}

#[test]
fn both_previews_accept_the_version_that_studio_adds() {
    let harness = Harness::start();
    let pages = paged_project(&harness, "deck");
    let preview = |file: &str, query: &str| {
        http::get(&harness.url(&format!("/api/projects/deck/{file}?{query}")))
    };
    // `v` is only for the cache of the browser: the answer stays the same.
    for file in ["preview.svg", "preview.png"] {
        for page in ["", &format!("pageId={}", pages[1])] {
            let plain = preview(file, page);
            assert_eq!(plain.status, 200, "{file}?{page}");
            let versioned = preview(file, format!("v=7&{page}").trim_end_matches('&'));
            assert_eq!(versioned.status, 200, "{file}?v=7&{page}");
            assert_eq!(versioned.body, plain.body, "{file}?v=7&{page}");
        }
    }
    assert_eq!(preview("preview.svg", "version=7").status, 400);
}

/// Studio names the page of an SVG download, also in a project whose document
/// has an id of an unusual form.
#[test]
fn a_listed_page_is_found_whatever_the_form_of_its_id() {
    let harness = Harness::start();
    paged_project(&harness, "deck");
    let projects = harness.root().join("projects");
    let text = std::fs::read_to_string(projects.join("deck/document.json")).unwrap();
    let mut document: Value = serde_json::from_str(&text).unwrap();
    document["id"] = json!("doc_my-old_poster");
    std::fs::create_dir(projects.join("old")).unwrap();
    std::fs::write(projects.join("old/document.json"), document.to_string()).unwrap();

    let svg =
        |query: &str| http::get(&harness.url(&format!("/api/projects/old/preview.svg{query}")));
    let plain = svg("");
    assert_eq!(plain.status, 200);
    let named = svg("?pageId=doc_my-old_poster");
    assert_eq!(named.status, 200);
    assert_eq!(named.body, plain.body);
    // Any other id is refused as before.
    let bad = svg("?pageId=doc_my-other_poster");
    assert_eq!(
        (bad.status, error_code(&bad)),
        (400, "invalidPageId".into())
    );
    let unknown = svg("?pageId=doc_01M8HD41MVVXZGC24NRV1NVJS1");
    assert_eq!(error_code(&unknown), "noSuchPage");
}

#[test]
fn only_the_svg_preview_accepts_a_page_id_of_an_old_form() {
    let harness = Harness::start();
    paged_project(&harness, "deck");
    let projects = harness.root().join("projects");
    let text = std::fs::read_to_string(projects.join("deck/document.json")).unwrap();
    let actor = json!({ "kind": "agent", "name": "test" });
    for (project, page) in [("old-a", "doc_my-poster"), ("old-b", "doc_a/b")] {
        let mut document: Value = serde_json::from_str(&text).unwrap();
        document["id"] = json!(page);
        std::fs::create_dir(projects.join(project)).unwrap();
        let file = projects.join(project).join("document.json");
        std::fs::write(&file, document.to_string()).unwrap();

        let query = page.replace('/', "%2F");
        let read = |route: &str| {
            http::get(&harness.url(&format!("/api/projects/{project}/{route}pageId={query}")))
        };
        assert_eq!(read("preview.svg?").status, 200, "{page}");
        for route in [
            "preview.png?",
            "overlaps?",
            "text-layout?id=lyr_1&width=10&",
        ] {
            let answer = read(route);
            assert_eq!(
                (answer.status, error_code(&answer)),
                (400, "invalidPageId".into()),
                "{page} {route}"
            );
        }

        let before = http::get(&harness.url(&format!("/api/projects/{project}/pages"))).json();
        for change in [
            json!({ "action": "duplicate", "pageId": page }),
            json!({ "action": "move", "pageId": page, "to": 0 }),
            json!({ "action": "remove", "pageId": page }),
        ] {
            // A dry run promises what the real change does.
            for dry_run in [true, false] {
                let mut body = change.clone();
                body["actor"] = actor.clone();
                body["dryRun"] = json!(dry_run);
                let answer = http::post_json(
                    &harness.url(&format!("/api/projects/{project}/pages")),
                    &body,
                );
                assert_eq!(
                    (answer.status, error_code(&answer)),
                    (400, "invalidPageId".into()),
                    "{body}"
                );
            }
        }
        let after = http::get(&harness.url(&format!("/api/projects/{project}/pages"))).json();
        assert_eq!(after, before, "{page}");
    }
}

#[test]
fn a_page_revision_names_the_content_in_the_list_and_on_the_preview() {
    let harness = Harness::start();
    let pages = paged_project(&harness, "deck");
    let actor = json!({ "kind": "agent", "name": "test" });
    let listed = |page: &str| {
        let list = http::get(&harness.url("/api/projects/deck/pages")).json();
        let found = list["pages"]
            .as_array()
            .unwrap()
            .iter()
            .find(|one| one["pageId"] == page)
            .cloned()
            .unwrap();
        (
            found["version"].as_u64().unwrap(),
            found["revision"].as_str().unwrap().to_owned(),
        )
    };
    let shown = |page: &str| {
        let url = format!("/api/projects/deck/preview.png?scale=0.1&pageId={page}");
        let preview = http::get(&harness.url(&url));
        assert_eq!(preview.status, 200);
        preview.header("x-assemblash-revision").unwrap()
    };
    let edit = |page: &str, fill: &str| {
        let answer = http::post_json(
            &harness.url("/api/projects/deck/operations"),
            &json!({ "pageId": page, "actor": actor, "operation": {
                "op": "create", "position": { "at": "root" },
                "transform": { "x": 0, "y": 0, "width": 60, "height": 50 },
                "type": "shape", "shape": { "kind": "rect" }, "fill": fill
            }}),
        );
        assert_eq!(answer.status, 200, "{}", answer.json());
    };
    // The root page is in the open session, the other one is read from its files.
    for page in [&pages[0], &pages[1]] {
        let other = &pages[2];
        let quiet = listed(other);
        let start = listed(page);
        edit(page, "#0000ff");
        let blue = listed(page);
        let undo = http::post_json(
            &harness.url("/api/projects/deck/undo"),
            &json!({ "actor": actor }),
        );
        assert_eq!(undo.status, 200, "{}", undo.json());
        let undone = listed(page);
        edit(page, "#ff00ff");
        let magenta = listed(page);
        assert_eq!(blue.0, magenta.0, "the version comes back");
        assert_eq!(start.0, undone.0, "the version comes back");
        let names = [&start.1, &blue.1, &undone.1, &magenta.1];
        for (at, name) in names.iter().enumerate() {
            assert!(!names[..at].contains(name), "{names:?}");
        }
        assert_eq!(shown(page), magenta.1, "the preview says what it shows");
        assert_eq!(listed(page), magenta, "a read changes nothing");
        assert_eq!(listed(other), quiet, "the other page did not change");
    }
}

#[path = "api/page_selection.rs"]
mod page_selection;

#[path = "api/export_review.rs"]
mod export_review;

#[path = "api/export_safety.rs"]
mod export_safety;

#[path = "api/data_safety.rs"]
mod data_safety;

/// `guides` over HTTP: one page only, a stale list is refused, and neither the
/// preview nor the thumbnail changes.
#[test]
fn guides_belong_to_one_page_and_a_stale_list_is_refused() {
    let harness = Harness::start();
    create_coloured(&harness, "poster", "#c0392b");
    let page = http::post_json(
        &harness.url("/api/projects/poster/pages"),
        &json!({ "action": "insert" }),
    );
    assert_eq!(page.status, 200, "{}", page.json());
    let pages = http::get(&harness.url("/api/projects/poster/pages")).json();
    let id = |at: usize| pages["pages"][at]["pageId"].as_str().unwrap().to_owned();
    let document = |page: &str| {
        http::get(&harness.url(&format!("/api/projects/poster/document?pageId={page}"))).json()
    };
    let picture = |page: &str| {
        http::get(&harness.url(&format!(
            "/api/projects/poster/preview.png?pageId={page}&v={}",
            document(page)["version"]
        )))
    };
    let first = picture(&id(1));
    assert_eq!(first.status, 200);

    let version = document(&id(1))["version"].clone();
    let send = |guides: Value| {
        http::post_json(
            &harness.url("/api/projects/poster/operations"),
            &json!({
                "pageId": id(1),
                "expectedVersion": version,
                "operation": { "op": "updateCanvas", "guides": guides }
            }),
        )
    };
    let list = json!([{ "axis": "vertical", "position": 12.5 }]);
    let set = send(list.clone());
    assert_eq!(set.status, 200, "{}", set.json());
    // The second client read the same version.
    let stale = send(json!([]));
    assert_eq!(stale.status, 409, "{}", stale.json());
    assert_eq!(error_code(&stale), "versionConflict");

    assert_eq!(document(&id(1))["canvas"]["guides"], list);
    assert!(document(&id(0))["canvas"].get("guides").is_none());
    assert_eq!(picture(&id(1)).body, first.body);

    let outside = http::post_json(
        &harness.url("/api/projects/poster/operations"),
        &json!({
            "pageId": id(1),
            "operation": {
                "op": "updateCanvas",
                "guides": [{ "axis": "horizontal", "position": 99999 }]
            }
        }),
    );
    assert_eq!(outside.status, 422, "{}", outside.json());
    assert_eq!(document(&id(1))["canvas"]["guides"], list);
}

/// Two clients. After an undo and a new edit, the version number that the
/// first client read is there again, with other content behind it.
#[test]
fn a_used_again_version_does_not_let_a_stale_guide_list_through() {
    let harness = Harness::start();
    create_coloured(&harness, "one", "#c0392b");
    let deck = paged_project(&harness, "deck");
    for (project, page) in [
        ("one", None),
        ("deck", Some(&deck[0])),
        ("deck", Some(&deck[1])),
    ] {
        let url = |rest: &str| harness.url(&format!("/api/projects/{project}/{rest}"));
        let query = page.map_or(String::new(), |page| format!("?pageId={page}"));
        let read = || {
            let answer = http::get(&url(&format!("document{query}")));
            let revision = answer
                .header("x-assemblash-revision")
                .expect("the revision of the document");
            (answer.json(), revision)
        };
        let guides = |at: f64| json!({ "op": "updateCanvas", "guides": [{ "axis": "vertical", "position": at }] });
        let send = |rest: &str, mut body: Value| {
            if let Some(page) = page {
                body["pageId"] = json!(page);
            }
            http::post_json(&url(rest), &body)
        };
        let set = |at: f64| send("operations", json!({ "operation": guides(at) }));

        assert_eq!(set(20.0).status, 200);
        let (seen, revision) = read();
        assert_eq!(http::post_json(&url("undo"), &json!({})).status, 200);
        assert_eq!(set(50.0).status, 200);
        let (now, current) = read();
        assert_eq!(seen["version"], now["version"], "the number is used again");
        assert_ne!(revision, current);

        let stale = json!({ "expectedVersion": seen["version"], "expectedRevision": revision });
        let with = |more: Value| {
            let mut body = stale.clone();
            body.as_object_mut()
                .unwrap()
                .extend(more.as_object().unwrap().clone());
            body
        };
        for answer in [
            send("operations", with(json!({ "operation": guides(25.0) }))),
            send(
                "operations",
                with(json!({ "operation": guides(25.0), "dryRun": true })),
            ),
            send(
                "operation-batches",
                with(json!({ "label": "move a guide", "commands": [guides(25.0)] })),
            ),
        ] {
            assert_eq!(answer.status, 409, "{}", answer.json());
            assert_eq!(error_code(&answer), "versionConflict");
            let details = &answer.json()["error"]["details"];
            assert_eq!(details["actualRevision"], json!(current));
        }
        assert_eq!(read(), (now, current.clone()), "nothing changed");

        // The answer of a write has the revision for the next one.
        let moved = send(
            "operations?includeDocument=true",
            json!({ "expectedRevision": current, "operation": guides(55.0) }),
        );
        assert_eq!(moved.status, 200, "{}", moved.json());
        assert_eq!(moved.json()["revision"], json!(read().1));
        let batch = send(
            "operation-batches?includeDocument=true",
            json!({
                "label": "again",
                "expectedVersion": moved.json()["version"],
                "expectedRevision": moved.json()["revision"],
                "commands": [guides(60.0)]
            }),
        );
        assert_eq!(batch.status, 200, "{}", batch.json());
        assert_eq!(batch.json()["revision"], json!(read().1));
        // Without the document, the answer is as before.
        assert!(set(61.0).json().get("revision").is_none());
    }
}
