//! The v0.13.0 exit test's automated half: a batch of variants rendered at the
//! command line and the same batch rendered over HTTP must agree hash for
//! hash, on the same machine with the same fonts.
//!
//! The interface has no fill path of its own — it posts to the endpoint this
//! test posts to — so proving the two transports agree is what makes "the
//! gallery shows what the CLI would have produced" a checked claim rather than
//! an argument from shared code. The browser half is run by hand against the
//! released artifact and recorded in the release notes.
//!
//! Both processes here are the real binary: `assemblash variants` and
//! `assemblash serve`.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::io::{BufRead as _, Read as _};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};

fn binary() -> &'static str {
    env!("CARGO_BIN_EXE_assemblash")
}

fn font_dir() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../assemblash-renderer/tests/fonts")
}

#[track_caller]
fn run(args: &[&str]) -> String {
    let output = Command::new(binary())
        .args(args)
        .output()
        .expect("the binary runs");
    assert!(
        output.status.success(),
        "assemblash {args:?} failed: {}",
        String::from_utf8_lossy(&output.stderr)
    );
    String::from_utf8(output.stdout).expect("stdout is UTF-8")
}

/// A blocking HTTP/1.1 client, hand-rolled.
///
/// Small on purpose: the product ships one binary, and every dependency has
/// to be licence-audited and carried (R8). A test-only HTTP client is not
/// worth that.
mod http {
    #![allow(unreachable_pub)]

    use std::io::{ErrorKind, Read as _, Write as _};
    use std::net::TcpStream;

    pub struct Response {
        pub status: u16,
        pub body: Vec<u8>,
    }

    pub fn request(method: &str, url: &str, body: Option<&[u8]>) -> Response {
        let rest = url.strip_prefix("http://").expect("an http url");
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
        if !body.is_empty() {
            head.push_str("Content-Type: application/json\r\n");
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
            .expect("a status line");

        let mut body = raw[split + 4..].to_vec();
        if headers
            .to_ascii_lowercase()
            .contains("transfer-encoding: chunked")
        {
            body = dechunk(&body);
        }
        Response { status, body }
    }

    /// Reads exactly one HTTP response, and stops there.
    ///
    /// Not `read_to_end`: that waits for the server's `FIN` after the answer
    /// is already in hand, and a host closing a connection with anything still
    /// unread in its receive queue must send `RST` instead — which fails the
    /// pending read with `ConnectionReset` for a response that arrived
    /// perfectly well. `assemblash-server/tests/round_trip.rs` carries the long
    /// version of the note; this is the same client and had the same latent
    /// flake.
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
}

/// The server, as a child process, stopped when the test ends.
struct Serving {
    child: Child,
    url: String,
}

impl Serving {
    /// Starts `assemblash serve` on a port the OS picks and waits for its URL.
    ///
    /// `--port 0` and reading the printed URL rather than guessing a port:
    /// tests run in parallel and on other people's machines.
    fn start(workspace: &Path) -> Self {
        let mut child = Command::new(binary())
            .args(["serve", "--port", "0"])
            .arg("--workspace")
            .arg(workspace)
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .expect("the binary runs");

        let stdout = child.stdout.take().expect("stdout is piped");
        let mut reader = std::io::BufReader::new(stdout);
        let mut line = String::new();
        reader
            .read_line(&mut line)
            .expect("the server prints a url");
        let url = line.trim().to_owned();
        assert!(
            url.starts_with("http://127.0.0.1:"),
            "a server started for a person is loopback-only, got {url:?}"
        );
        // The pipe is drained on a thread: a server whose stdout filled up
        // would block, and the test would hang rather than fail.
        std::thread::spawn(move || {
            let mut sink = Vec::new();
            let _ = reader.read_to_end(&mut sink);
        });

        Self { child, url }
    }

    fn url(&self, path: &str) -> String {
        format!("{}{path}", self.url)
    }
}

impl Drop for Serving {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

/// Makes an ordinary project into a template.
///
/// `slots` is a document field with no operation that sets it: a template is
/// authored by writing one, which is what this does.
fn declare_slot(project: &Path, layer: &str) {
    let path = project.join("document.json");
    let mut document: serde_json::Value =
        serde_json::from_str(&std::fs::read_to_string(&path).unwrap()).unwrap();
    document["slots"] = serde_json::json!([{
        "name": "headline",
        "layer": layer,
        "kind": "text",
        "description": "The big line",
        "required": true
    }]);
    let mut text = serde_json::to_string_pretty(&document).unwrap();
    text.push('\n');
    std::fs::write(&path, text).unwrap();
}

#[test]
fn the_command_line_and_the_http_api_render_identical_variants() {
    let scratch = tempfile::tempdir().unwrap();
    let workspace = scratch.path().join("data");
    let workspace_arg = workspace.to_str().unwrap();

    run(&["workspace", "--workspace", workspace_arg]);
    let store = workspace.join("fonts");
    let store_arg = store.to_str().unwrap();
    run(&[
        "font",
        "add",
        font_dir().join("NotoSans-Subset.ttf").to_str().unwrap(),
        "--license",
        "OFL-1.1",
        "--font-store",
        store_arg,
    ]);

    let project = workspace.join("projects").join("flyer");
    let project_arg = project.to_str().unwrap();
    run(&[
        "new",
        project_arg,
        "--width",
        "400",
        "--height",
        "200",
        "--background",
        "#ffffff",
        "--name",
        "Flyer",
    ]);
    let layer = run(&[
        "add-text",
        project_arg,
        "--text",
        "placeholder",
        "--font",
        "Noto Sans",
        "--size",
        "32",
        "--x",
        "10",
        "--y",
        "10",
        "--width",
        "380",
        "--height",
        "80",
        "--font-store",
        store_arg,
    ])
    .trim()
    .to_owned();
    declare_slot(&project, &layer);

    // The same three variants, described the same way, for both transports:
    // the file the CLI reads is the file the interface's "load values" takes.
    let variants = serde_json::json!([
        { "name": "alpha", "values": { "headline": "Alpha" } },
        { "name": "beta", "values": { "headline": "Beta" } },
        { "name": "gamma", "values": { "headline": "Gamma" } }
    ]);
    let values_file = scratch.path().join("values.json");
    std::fs::write(&values_file, variants.to_string()).unwrap();

    let printed = run(&[
        "variants",
        project_arg,
        "--values",
        values_file.to_str().unwrap(),
        "--font-store",
        store_arg,
    ]);
    let from_cli: Vec<(String, String)> = printed
        .lines()
        .map(|line| {
            let mut fields = line.split('\t');
            let name = fields.next().expect("a name").to_owned();
            let hash = fields.nth(1).expect("a hash").to_owned();
            (name, hash)
        })
        .collect();
    assert_eq!(from_cli.len(), 3, "{printed}");
    assert!(
        from_cli.iter().all(|(_, hash)| hash.starts_with("sha256:")),
        "{printed}"
    );

    let server = Serving::start(&workspace);

    // What the page sees before it draws the form.
    let slots = server_json(&server, "/api/projects/flyer/slots");
    assert_eq!(slots["isTemplate"], true);
    assert_eq!(slots["slots"][0]["name"], "headline");

    let response = http::request(
        "POST",
        &server.url("/api/projects/flyer/variants"),
        Some(
            serde_json::json!({ "variants": variants, "scale": 1.0 })
                .to_string()
                .as_bytes(),
        ),
    );
    assert_eq!(
        response.status,
        200,
        "{}",
        String::from_utf8_lossy(&response.body)
    );
    let batch: serde_json::Value = serde_json::from_slice(&response.body).unwrap();
    let from_http: Vec<(String, String)> = batch["variants"]
        .as_array()
        .unwrap()
        .iter()
        .map(|variant| {
            (
                variant["name"].as_str().unwrap().to_owned(),
                variant["hash"].as_str().unwrap().to_owned(),
            )
        })
        .collect();

    // The claim this milestone makes: same template, same values, same bytes,
    // whichever surface asked (NFR-3).
    assert_eq!(from_http, from_cli, "the transports disagree");

    // And what the gallery would actually show is those bytes, not a
    // re-render that merely resembles them.
    for (name, hash) in &from_http {
        let png = http::request(
            "GET",
            &server.url(&format!("/api/projects/flyer/exports/{name}.png")),
            None,
        );
        assert_eq!(png.status, 200, "{name}");
        assert_eq!(
            &assemblash_core::storage::hash_bytes(&png.body),
            hash,
            "the PNG served for {name} is not the one the batch reported"
        );
    }

    // Different values, different pictures — otherwise the equality above
    // would hold for a batch that ignored what it was given.
    let distinct: std::collections::BTreeSet<&String> =
        from_http.iter().map(|(_, hash)| hash).collect();
    assert_eq!(distinct.len(), 3, "{from_http:?}");
}

fn server_json(server: &Serving, path: &str) -> serde_json::Value {
    let response = http::request("GET", &server.url(path), None);
    assert_eq!(
        response.status,
        200,
        "{path}: {}",
        String::from_utf8_lossy(&response.body)
    );
    serde_json::from_slice(&response.body).unwrap()
}

/// A workspace with the `flyer` template and the font store, as the test
/// above builds it. Answers the workspace and the font store.
fn template_workspace(scratch: &Path) -> (PathBuf, PathBuf) {
    let workspace = scratch.join("data");
    run(&["workspace", "--workspace", workspace.to_str().unwrap()]);
    let store = workspace.join("fonts");
    run(&[
        "font",
        "add",
        font_dir().join("NotoSans-Subset.ttf").to_str().unwrap(),
        "--license",
        "OFL-1.1",
        "--font-store",
        store.to_str().unwrap(),
    ]);
    let project = workspace.join("projects").join("flyer");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "400", "--height", "200"]);
    let layer = run(&[
        "add-text",
        project_arg,
        "--text",
        "placeholder",
        "--font",
        "Noto Sans",
        "--size",
        "32",
        "--x",
        "10",
        "--y",
        "10",
        "--width",
        "380",
        "--height",
        "80",
        "--font-store",
        store.to_str().unwrap(),
    ])
    .trim()
    .to_owned();
    declare_slot(&project, &layer);
    (workspace, store)
}

/// Name and hash for each line `assemblash variants` prints.
fn printed_hashes(printed: &str) -> Vec<(String, String)> {
    printed
        .lines()
        .map(|line| {
            let mut fields = line.split('\t');
            let name = fields.next().expect("a name").to_owned();
            let hash = fields.nth(1).expect("a hash").to_owned();
            (name, hash)
        })
        .collect()
}

/// 1.16.0: the same values as CSV and as JSON give the same files, on the
/// command line and over HTTP, and a CSV column that names no slot is refused
/// with the column named.
#[test]
fn a_variants_csv_renders_the_same_files_as_json() {
    let scratch = tempfile::tempdir().unwrap();
    let (workspace, store) = template_workspace(scratch.path());
    let project = workspace.join("projects").join("flyer");
    let project_arg = project.to_str().unwrap();
    let store_arg = store.to_str().unwrap();

    let json_file = scratch.path().join("values.json");
    std::fs::write(
        &json_file,
        serde_json::json!([
            { "name": "alpha", "values": { "headline": "Alpha, first" } },
            { "name": "beta", "values": { "headline": "Beta \"two\"" } }
        ])
        .to_string(),
    )
    .unwrap();
    let csv = "name,headline\r\nalpha,\"Alpha, first\"\r\nbeta,\"Beta \"\"two\"\"\"\r\n";
    let csv_file = scratch.path().join("values.csv");
    std::fs::write(&csv_file, csv).unwrap();

    let from_json = printed_hashes(&run(&[
        "variants",
        project_arg,
        "--values",
        json_file.to_str().unwrap(),
        "--font-store",
        store_arg,
    ]));
    let from_csv = printed_hashes(&run(&[
        "variants",
        project_arg,
        "--csv",
        csv_file.to_str().unwrap(),
        "--font-store",
        store_arg,
    ]));
    assert_eq!(from_json.len(), 2);
    assert_eq!(from_csv, from_json, "CSV and JSON disagree");

    // A column that names no slot: refused, named, and nothing is written.
    let exports = project.join("exports");
    std::fs::remove_dir_all(&exports).unwrap();
    let bad = scratch.path().join("bad.csv");
    std::fs::write(&bad, "name,headline,subtitle\nalpha,A,B\n").unwrap();
    let output = Command::new(binary())
        .args(["variants", project_arg, "--csv"])
        .arg(&bad)
        .args(["--font-store", store_arg])
        .output()
        .unwrap();
    assert!(!output.status.success());
    let stderr = String::from_utf8_lossy(&output.stderr);
    assert!(stderr.contains("\"subtitle\""), "{stderr}");
    assert!(!exports.exists(), "a refused batch wrote files");

    let server = Serving::start(&workspace);
    let post = |body: serde_json::Value| {
        http::request(
            "POST",
            &server.url("/api/projects/flyer/variants"),
            Some(body.to_string().as_bytes()),
        )
    };
    let response = post(serde_json::json!({ "csv": csv }));
    assert_eq!(
        response.status,
        200,
        "{}",
        String::from_utf8_lossy(&response.body)
    );
    let batch: serde_json::Value = serde_json::from_slice(&response.body).unwrap();
    let from_http: Vec<(String, String)> = batch["variants"]
        .as_array()
        .unwrap()
        .iter()
        .map(|variant| {
            (
                variant["name"].as_str().unwrap().to_owned(),
                variant["hash"].as_str().unwrap().to_owned(),
            )
        })
        .collect();
    assert_eq!(from_http, from_json, "HTTP CSV and CLI JSON disagree");

    let refused = post(serde_json::json!({ "csv": "name,subtitle\nalpha,B\n" }));
    assert_eq!(refused.status, 422);
    let error: serde_json::Value = serde_json::from_slice(&refused.body).unwrap();
    assert_eq!(error["error"]["code"], "templateRefused", "{error}");
    assert_eq!(error["error"]["details"]["column"], "subtitle", "{error}");

    let no_name = post(serde_json::json!({ "csv": "headline\nAlpha\n" }));
    assert_eq!(no_name.status, 422);
    let error: serde_json::Value = serde_json::from_slice(&no_name.body).unwrap();
    assert_eq!(error["error"]["code"], "invalidCsv", "{error}");

    let both = post(serde_json::json!({ "csv": csv, "variants": [] }));
    assert_eq!(both.status, 400);

    // The editor's template panel reads a CSV through this route: the same
    // variants the batch above rendered, and the same refusal.
    let read = |csv: &str| {
        http::request(
            "POST",
            &server.url("/api/projects/flyer/variants/csv"),
            Some(serde_json::json!({ "csv": csv }).to_string().as_bytes()),
        )
    };
    let response = read(csv);
    assert_eq!(
        response.status,
        200,
        "{}",
        String::from_utf8_lossy(&response.body)
    );
    let read_back: serde_json::Value = serde_json::from_slice(&response.body).unwrap();
    assert_eq!(
        read_back["variants"],
        serde_json::json!([
            { "name": "alpha", "values": { "headline": "Alpha, first" } },
            { "name": "beta", "values": { "headline": "Beta \"two\"" } }
        ])
    );
    let refused = read("name,subtitle\nalpha,B\n");
    assert_eq!(refused.status, 422);
    let error: serde_json::Value = serde_json::from_slice(&refused.body).unwrap();
    assert_eq!(error["error"]["code"], "templateRefused", "{error}");
    assert_eq!(error["error"]["details"]["column"], "subtitle", "{error}");
}

/// Standard base64 with padding, decoded: enough for a test.
fn unbase64(text: &str) -> Vec<u8> {
    const ALPHABET: &[u8] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut bits = 0u32;
    let mut count = 0;
    let mut out = Vec::new();
    for byte in text.bytes().take_while(|&byte| byte != b'=') {
        let value = ALPHABET.iter().position(|&a| a == byte).expect("base64") as u32;
        bits = (bits << 6) | value;
        count += 6;
        if count >= 8 {
            count -= 8;
            out.push((bits >> count) as u8);
        }
    }
    out
}

/// 1.16.0: `preview` sends one small PNG of each variant with the answer,
/// for the editor's gallery. The files on disk and their hashes are the same
/// as without it, and a PDF batch or a side outside the range is refused.
#[test]
fn a_variants_preview_is_small_and_changes_no_file() {
    let scratch = tempfile::tempdir().unwrap();
    let (workspace, _) = template_workspace(scratch.path());
    let project = workspace.join("projects").join("flyer");
    let server = Serving::start(&workspace);
    let post = |body: serde_json::Value| {
        http::request(
            "POST",
            &server.url("/api/projects/flyer/variants"),
            Some(body.to_string().as_bytes()),
        )
    };
    let variants = serde_json::json!([
        { "name": "alpha", "values": { "headline": "Alpha" } },
        { "name": "beta", "values": { "headline": "Beta" } }
    ]);

    let plain = post(serde_json::json!({ "variants": variants }));
    assert_eq!(plain.status, 200);
    let plain: serde_json::Value = serde_json::from_slice(&plain.body).unwrap();
    assert!(plain.get("previews").is_none(), "{plain}");
    let alpha_file = std::fs::read(project.join("exports").join("alpha.png")).unwrap();

    let previewed = post(serde_json::json!({ "variants": variants, "preview": 100 }));
    assert_eq!(
        previewed.status,
        200,
        "{}",
        String::from_utf8_lossy(&previewed.body)
    );
    let previewed: serde_json::Value = serde_json::from_slice(&previewed.body).unwrap();
    assert_eq!(
        previewed["variants"], plain["variants"],
        "the files changed"
    );
    assert_eq!(
        std::fs::read(project.join("exports").join("alpha.png")).unwrap(),
        alpha_file
    );
    let previews = previewed["previews"].as_array().unwrap();
    assert_eq!(previews.len(), 2);
    for preview in previews {
        let text = preview.as_str().unwrap();
        let encoded = text
            .strip_prefix("data:image/png;base64,")
            .expect("a PNG data URL");
        let bytes = unbase64(encoded);
        let decoder = png::Decoder::new(std::io::Cursor::new(bytes));
        let reader = decoder.read_info().unwrap();
        // The 400 × 200 canvas, with its longest side at 100 pixels.
        assert_eq!((reader.info().width, reader.info().height), (100, 50));
    }
    assert_ne!(previews[0], previews[1], "two values, two pictures");

    // Never larger than the file itself.
    let large = post(serde_json::json!({ "variants": variants, "preview": 1000 }));
    let large: serde_json::Value = serde_json::from_slice(&large.body).unwrap();
    let encoded = large["previews"][0].as_str().unwrap();
    let bytes = unbase64(encoded.strip_prefix("data:image/png;base64,").unwrap());
    let reader = png::Decoder::new(std::io::Cursor::new(bytes))
        .read_info()
        .unwrap();
    assert_eq!((reader.info().width, reader.info().height), (400, 200));

    for refused in [
        serde_json::json!({ "variants": variants, "preview": 8 }),
        serde_json::json!({ "variants": variants, "preview": 2000 }),
        serde_json::json!({ "variants": variants, "preview": 100, "format": "pdf" }),
    ] {
        let response = post(refused.clone());
        assert_eq!(response.status, 422, "{refused}");
        let error: serde_json::Value = serde_json::from_slice(&response.body).unwrap();
        assert_eq!(error["error"]["code"], "invalidPreview", "{error}");
    }
}
