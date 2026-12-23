//! Knowing whether a server is already running, and stopping the one that is.
//!
//! Both exist for the same promise: someone who has never opened a terminal
//! double-clicks the binary, uses it, and closes it. Two things follow.
//!
//! A second double-click must not start a rival server on another port and
//! leave two windows editing the same projects. It should find the one that is
//! already there and open that. A file in the workspace records where it is.
//!
//! And stopping has to be possible from the page, because there is no console
//! to press Ctrl-C in. That is a shutdown endpoint — but only for a server
//! that was started by a double-click. A service manager or a container owns
//! its own lifetime, and a web page must not be able to take it away.

use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};

use serde::{Deserialize, Serialize};

/// File in the workspace naming the server that is running.
pub const INSTANCE_FILE: &str = "running.json";
const LAUNCH_LOCK: &str = ".assemblash-start.lock";

/// What a running server records about itself.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Running {
    /// Process id, so a stale file is recognisable.
    pub pid: u32,
    /// The address it bound, as a URL.
    pub url: String,
    /// Version of the binary serving.
    pub version: String,
}

/// Whether this server may be shut down by a request.
///
/// A page cannot be allowed to stop a service somebody else is managing, so
/// this is off unless the binary started itself for a person.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub enum Shutdown {
    /// Only the process owner stops this server.
    #[default]
    Refused,
    /// The interface may stop it: nobody else is managing this process.
    Allowed,
}

// On Windows a reader can temporarily deny deletion. The same restriction
// prevents an atomic replacement. Never truncate the live record in place.
fn wait_for_reader(error: &std::io::Error, started: Instant) -> bool {
    if cfg!(windows)
        && matches!(error.raw_os_error(), Some(5 | 32 | 33))
        && started.elapsed() < Duration::from_secs(2)
    {
        std::thread::sleep(Duration::from_millis(40));
        return true;
    }
    false
}

/// Records that this process is serving, replacing a stale claim.
pub fn record(workspace_root: &Path, url: &str) -> std::io::Result<()> {
    let running = Running {
        pid: std::process::id(),
        url: url.to_owned(),
        version: env!("CARGO_PKG_VERSION").to_owned(),
    };
    let mut json = serde_json::to_string_pretty(&running).unwrap_or_default();
    json.push('\n');
    use std::io::Write;
    let mut pending = tempfile::NamedTempFile::new_in(workspace_root)?;
    pending.write_all(json.as_bytes())?;
    let path = instance_path(workspace_root);
    let started = Instant::now();
    loop {
        match pending.persist(&path) {
            Ok(_) => return Ok(()),
            Err(error) if wait_for_reader(&error.error, started) => pending = error.file,
            Err(error) => return Err(error.error),
        }
    }
}

/// Hold this lock until the instance record is visible. An update acquires
/// it before shutdown and keeps it through the replacement's health check.
pub fn try_launch_lock(root: &Path) -> std::io::Result<std::fs::File> {
    let file = std::fs::File::options()
        .create(true)
        .truncate(false)
        .write(true)
        .open(root.join(LAUNCH_LOCK))?;
    file.try_lock()?;
    Ok(file)
}

/// During a supervised restart the old record disappears before the new
/// editor can answer. A relay must not take over the workspace in that gap.
pub fn launch_in_progress(root: &Path) -> bool {
    std::fs::File::open(root.join(LAUNCH_LOCK)).is_ok_and(|file| {
        matches!(
            file.try_lock_shared(),
            Err(std::fs::TryLockError::WouldBlock)
        )
    })
}

/// Removes this process's claim.
pub fn clear(workspace_root: &Path) {
    let path = instance_path(workspace_root);
    let started = Instant::now();
    // Check ownership again after each wait. A late cleanup must leave
    // another editor's claim in place.
    while let Ok(Some(running)) = read(workspace_root) {
        if running.pid != std::process::id() {
            break;
        }
        match std::fs::remove_file(&path) {
            Err(error) if wait_for_reader(&error, started) => continue,
            _ => break,
        }
    }
}

/// The warning for a running editor of another version, if the editor that
/// `workspace_root` records is not this build.
///
/// A new binary still uses an older editor that runs: behaviour does not
/// change. The warning only says so, on standard error, for the launch that
/// reuses the editor and for the `assemblash mcp` relay.
pub fn version_warning(workspace_root: &Path) -> Option<String> {
    let running = read(workspace_root).ok().flatten()?;
    version_mismatch(&running.version, env!("CARGO_PKG_VERSION"))
}

/// `warning: the running editor is Assemblash <running>, this program is
/// <own>` when the two versions differ.
pub fn version_mismatch(running: &str, own: &str) -> Option<String> {
    (running != own).then(|| {
        format!("warning: the running editor is Assemblash {running}, this program is {own}")
    })
}

/// Reads the claim, if there is one.
pub fn read(workspace_root: &Path) -> std::io::Result<Option<Running>> {
    let path = workspace_root.join(INSTANCE_FILE);
    match std::fs::read_to_string(&path) {
        Ok(text) => Ok(serde_json::from_str(&text).ok()),
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(error) => Err(error),
    }
}

/// The URL of a server that is running and answering, if one is.
///
/// A recorded claim is not proof: the process may be gone, or the file may be
/// left over from a crash. The check is whether something answers on that
/// address and says it is Assemblash — which is also what makes replacing a
/// stale claim safe.
pub fn running_url(workspace_root: &Path) -> Option<String> {
    running_url_with_token(workspace_root, None)
}

/// [`running_url`], for a workspace whose server requires an access token.
///
/// The check reads `/api/version`, which sits behind the token like every
/// route. Without the token a protected server answers 401 and is not
/// recognised. The token goes only to a loopback address.
pub fn running_url_with_token(workspace_root: &Path, token: Option<&str>) -> Option<String> {
    recorded_editor(workspace_root, token).map(|editor| editor.url)
}

/// A running editor: its loopback URL and its process id.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Editor {
    /// The URL the editor serves, as recorded in [`INSTANCE_FILE`].
    pub url: String,
    /// The recorded process id, or 0 when the record has none.
    pub pid: u32,
}

/// The editor that `workspace_root` records, when it answers.
///
/// This is the first half of the check: something answers on the recorded
/// loopback address and says it is Assemblash. [`serves_workspace`] is the
/// second half.
pub fn recorded_editor(workspace_root: &Path, token: Option<&str>) -> Option<Editor> {
    probe_editor(workspace_root, token, PROBE_TIMEOUT)
}

fn probe_editor(workspace_root: &Path, token: Option<&str>, timeout: Duration) -> Option<Editor> {
    let Running { url, pid, .. } = read(workspace_root).ok().flatten()?;
    let response = editor_json(&url, "/api/version", token, timeout).ok()?;
    (response["name"] == "assemblash").then_some(Editor { url, pid })
}

/// The editor that serves the workspace at `workspace_root`, if one runs.
///
/// `Ok(None)`: no editor is recorded, or the recorded one does not answer.
/// `Err`: an editor answers, but it is not confirmed as the editor of this
/// workspace; the reason says why. The `assemblash mcp` relay and the CLI both use this
/// check, so they agree on which editor to use. Loopback only.
pub fn verified_editor(
    workspace_root: &Path,
    token: Option<&str>,
) -> Result<Option<Editor>, (Editor, Unconfirmed)> {
    // A one-shot launch or CLI command must not mistake a slow reply for
    // a stopped editor. Give both identity checks the same response budget.
    let Some(editor) = probe_editor(workspace_root, token, CHECK_TIMEOUT) else {
        return Ok(None);
    };
    match serves_workspace(&editor.url, token, workspace_root) {
        Ok(()) => Ok(Some(editor)),
        Err(reason) => Err((editor, reason)),
    }
}

// The relay polls in the background. Keep its checks and all connection
// attempts short. A connected editor may be busy rendering or saving.
const PROBE_TIMEOUT: Duration = Duration::from_millis(700);
const CHECK_TIMEOUT: Duration = Duration::from_secs(5);

/// A workspace record can come from another machine. Only send credentials
/// to the parsed loopback address, without a proxy or a redirect.
fn editor_json(
    base: &str,
    path: &str,
    token: Option<&str>,
    timeout: Duration,
) -> Result<serde_json::Value, String> {
    let address = local_address(base).ok_or("expected a local editor address")?;
    let agent: ureq::Agent = ureq::Agent::config_builder()
        .proxy(None)
        .max_redirects(0)
        .http_status_as_error(false)
        .timeout_connect(Some(PROBE_TIMEOUT))
        .timeout_global(Some(timeout))
        .build()
        .into();
    let mut request = agent.get(format!("http://{address}{path}"));
    if let Some(token) = token.filter(|value| !value.is_empty()) {
        request = request.header("Authorization", format!("Bearer {token}"));
    }
    let mut response = request
        .call()
        .map_err(|error| format!("it did not answer: {error}"))?;
    let status = response.status().as_u16();
    if status != 200 {
        return Err(format!(
            "it has no MCP endpoint for agents (status {status}); it may be an older version"
        ));
    }
    response
        .body_mut()
        .with_config()
        .limit(65536)
        .read_to_string()
        .map_err(|error| error.to_string())
        .and_then(|text| serde_json::from_str(&text).map_err(|error| error.to_string()))
        .map_err(|error| format!("its answer was not readable: {error}"))
}

/// Why an editor is not the confirmed editor of a workspace.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Unconfirmed {
    /// It serves a different workspace.
    Other(String),
    /// It names its workspace with a path that has no fixed meaning here. It
    /// can be the editor of this workspace, so nothing may change the
    /// workspace beside it, and nothing may go to it.
    Unclear(String),
    /// It did not answer the question.
    NoAnswer(String),
}

impl std::fmt::Display for Unconfirmed {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        let (Self::Other(reason) | Self::Unclear(reason) | Self::NoAnswer(reason)) = self;
        f.write_str(reason)
    }
}

/// Whether the server at `base` says that it serves the workspace at `root`.
///
/// The server answers `GET /api/agent-access` with the workspace it serves.
/// The two paths are compared as canonical paths. Only the editor knows the
/// folder that a relative path starts from, so a relative path (editors
/// before 1.17.7 can send one) is never resolved here and proves nothing.
pub fn serves_workspace(base: &str, token: Option<&str>, root: &Path) -> Result<(), Unconfirmed> {
    let access = editor_json(base, "/api/agent-access", token, CHECK_TIMEOUT)
        .map_err(Unconfirmed::NoAnswer)?;
    let text = |key: &str| access.get(key).and_then(serde_json::Value::as_str);
    let named = text("workspace")
        .ok_or_else(|| Unconfirmed::NoAnswer("its answer names no workspace".to_owned()))?;
    let served = Path::new(text("realWorkspace").unwrap_or(named));
    if !served.is_absolute() {
        return Err(Unconfirmed::Unclear(format!(
            "it is an older editor and does not give the complete path of its workspace \
             ({named}). Stop that editor, then start Assemblash {} or start the editor again \
             with the complete path",
            env!("CARGO_PKG_VERSION")
        )));
    }
    if same_directory(served, root) {
        Ok(())
    } else {
        Err(Unconfirmed::Other(format!(
            "it serves the workspace {named}, not {}",
            root.display()
        )))
    }
}

/// The header with which the relay names its workspace in each request. The
/// editor compares it with the folder that it works in at that moment.
pub const WORKSPACE_HEADER: &str = "x-assemblash-workspace";

/// The value of [`WORKSPACE_HEADER`]: a hash of the path with each link
/// resolved, so that each path fits in a header. Read it new for each request:
/// a folder can get a new name, and a link another target.
pub fn workspace_mark(root: &Path) -> std::io::Result<String> {
    let real = std::fs::canonicalize(root)?;
    let bytes = real.as_os_str().as_encoded_bytes();
    Ok(assemblash_core::storage::hash_bytes(bytes))
}

/// Whether two paths name one directory, however they are spelled.
pub fn same_directory(a: &Path, b: &Path) -> bool {
    match (std::fs::canonicalize(a), std::fs::canonicalize(b)) {
        (Ok(a), Ok(b)) => a == b,
        _ => false,
    }
}

/// Parse a local HTTP origin. Paths, user information and commands are invalid.
pub fn local_address(url: &str) -> Option<std::net::SocketAddr> {
    let authority = url.strip_prefix("http://")?;
    let address = authority
        .strip_suffix('/')
        .unwrap_or(authority)
        .parse::<std::net::SocketAddr>()
        .ok()?;
    (address.ip().is_loopback() && address.port() != 0).then_some(address)
}

/// Opens a URL in the user's browser.
///
/// Best effort by design: the URL is printed as well, so a machine with no
/// browser, or a desktop that refuses, leaves the person with something they
/// can still use rather than an error about a thing they did not ask for.
pub fn open_browser(url: &str) -> bool {
    #[cfg(windows)]
    {
        local_address(url).is_some_and(assemblash_desktop::open_browser)
    }
    #[cfg(not(windows))]
    {
        let program = if cfg!(target_os = "macos") {
            "open"
        } else {
            "xdg-open"
        };
        std::process::Command::new(program).arg(url).spawn().is_ok()
    }
}
/// Where the instance file for a workspace is.
pub fn instance_path(workspace_root: &Path) -> PathBuf {
    workspace_root.join(INSTANCE_FILE)
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    #[test]
    fn browser_targets_are_local_origins_only() {
        for value in ["http://127.0.0.1:5000", "http://[::1]:1000/"] {
            assert!(local_address(value).is_some());
        }
        for value in [
            "http://0.0.0.0:80",
            "http://127.0.0.1:5000/x",
            "file:///test",
            "http://127.0.0.1:5000&other",
            "http://127.0.0.1:0",
            "http://[::]:4000",
            "http://user@127.0.0.1:5000",
            "http://example.org",
        ] {
            assert!(local_address(value).is_none());
        }
    }

    #[test]
    fn another_recorded_version_gives_one_warning() {
        let dir = tempfile::tempdir().unwrap();
        assert_eq!(version_warning(dir.path()), None, "no editor recorded");

        record(dir.path(), "http://127.0.0.1:8787").unwrap();
        assert_eq!(version_warning(dir.path()), None, "the same version");

        let mut running = read(dir.path()).unwrap().unwrap();
        running.version = "1.10.0".to_owned();
        std::fs::write(
            dir.path().join(INSTANCE_FILE),
            serde_json::to_string(&running).unwrap(),
        )
        .unwrap();
        assert_eq!(
            version_warning(dir.path()).as_deref(),
            Some(
                format!(
                    "warning: the running editor is Assemblash 1.10.0, this program is {}",
                    env!("CARGO_PKG_VERSION")
                )
                .as_str()
            )
        );
    }

    #[test]
    fn two_spellings_of_one_directory_are_the_same_workspace() {
        let scratch = tempfile::tempdir().unwrap();
        let dir = scratch.path().to_path_buf();
        std::fs::create_dir_all(dir.join("sub")).unwrap();
        let dotted = dir.join(".").join("sub").join("..");
        assert!(same_directory(&dir, &dotted));
        assert!(!same_directory(&dir, &dir.join("sub")));
        assert!(!same_directory(&dir, &dir.join("missing")));
    }

    /// `realWorkspace` counts when it is there. A relative path is never
    /// resolved here, also when it would be right by accident.
    #[tokio::test]
    async fn only_an_absolute_path_confirms_an_editor() {
        use axum::{routing::get, Json, Router};
        use serde_json::json;

        let scratch = tempfile::tempdir().unwrap();
        let (root, other) = (scratch.path().join("deck"), scratch.path().join("other"));
        std::fs::create_dir(&root).unwrap();
        std::fs::create_dir(&other).unwrap();
        let real = std::fs::canonicalize(&root).unwrap();
        let (own, foreign) = (json!(root), json!(other));
        for (answer, expected) in [
            (json!({ "workspace": own }), "this"),
            (json!({ "workspace": foreign }), "other"),
            (json!({ "workspace": "." }), "unclear"),
            (json!({ "workspace": "deck" }), "unclear"),
            (
                json!({ "workspace": foreign, "realWorkspace": real }),
                "this",
            ),
            (
                json!({ "workspace": own, "realWorkspace": foreign }),
                "other",
            ),
            (json!({}), "none"),
        ] {
            let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
            let url = format!("http://{}", listener.local_addr().unwrap());
            let sent = answer.clone();
            let route = get(move || async move { Json(sent) });
            let routes = Router::new().route("/api/agent-access", route);
            let server = tokio::spawn(async move { axum::serve(listener, routes).await.unwrap() });
            let root = root.clone();
            let found = tokio::task::spawn_blocking(move || serves_workspace(&url, None, &root))
                .await
                .unwrap();
            let found = match found {
                Ok(()) => "this",
                Err(Unconfirmed::Other(_)) => "other",
                Err(Unconfirmed::Unclear(_)) => "unclear",
                Err(Unconfirmed::NoAnswer(_)) => "none",
            };
            assert_eq!(found, expected, "{answer}");
            server.abort();
        }
    }

    #[test]
    fn a_restart_holds_the_workspace_even_when_the_instance_record_is_absent() {
        let dir = tempfile::tempdir().unwrap();
        assert!(!launch_in_progress(dir.path()));
        let guard = try_launch_lock(dir.path()).unwrap();
        assert!(launch_in_progress(dir.path()));
        assert!(read(dir.path()).unwrap().is_none());
        drop(guard);
        assert!(!launch_in_progress(dir.path()));
    }

    #[tokio::test]
    async fn verification_waits_for_a_busy_editor_and_still_checks_the_workspace() {
        use axum::{routing::get, Json, Router};
        use serde_json::json;

        let directory = tempfile::tempdir().unwrap();
        let root = directory.path().to_path_buf();
        let served = root.clone();
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let url = format!("http://{}", listener.local_addr().unwrap());
        record(&root, &url).unwrap();
        let routes = Router::new()
            .route(
                "/api/version",
                get(|| async {
                    // A loaded editor can accept the socket before it gets CPU
                    // time to reply. This exceeds the short background probe.
                    tokio::time::sleep(Duration::from_millis(1200)).await;
                    Json(json!({ "name": "assemblash" }))
                }),
            )
            .route(
                "/api/agent-access",
                get(move || async move { Json(json!({ "workspace": served })) }),
            );
        let server = tokio::spawn(async move { axum::serve(listener, routes).await.unwrap() });
        tokio::task::spawn_blocking(move || {
            let editor = verified_editor(&root, None).unwrap().unwrap();
            assert_eq!(editor.url, url);
            assert_eq!(editor.pid, std::process::id());
            let other = tempfile::tempdir().unwrap();
            assert!(serves_workspace(&url, None, other.path()).is_err());
        })
        .await
        .unwrap();
        server.abort();
    }

    #[test]
    #[cfg(windows)]
    fn a_temporary_reader_does_not_prevent_publication_or_cleanup() {
        use std::os::windows::fs::OpenOptionsExt as _;

        let dir = tempfile::tempdir().unwrap();
        let root = dir.path();
        let hold_record = || {
            let reader = std::fs::File::options()
                .read(true)
                .share_mode(1) // FILE_SHARE_READ only
                .open(instance_path(root))
                .unwrap();
            std::thread::spawn(move || {
                std::thread::sleep(Duration::from_millis(200));
                drop(reader);
            })
        };
        record(root, "http://127.0.0.1:8787").unwrap();
        let reader = hold_record();
        record(root, "http://127.0.0.1:8788").unwrap();
        reader.join().unwrap();
        assert_eq!(read(root).unwrap().unwrap().url, "http://127.0.0.1:8788");
        let reader = hold_record();
        clear(root);
        reader.join().unwrap();
        assert!(read(root).unwrap().is_none());
    }

    #[test]
    fn a_claim_round_trips_and_clears() {
        let dir = tempfile::tempdir().unwrap();
        assert!(read(dir.path()).unwrap().is_none());

        record(dir.path(), "http://127.0.0.1:8787").unwrap();
        let running = read(dir.path()).unwrap().unwrap();
        assert_eq!(running.pid, std::process::id());
        assert_eq!(running.url, "http://127.0.0.1:8787");
        assert_eq!(running.version, env!("CARGO_PKG_VERSION"));

        clear(dir.path());
        assert!(read(dir.path()).unwrap().is_none());
    }

    #[test]
    fn a_claim_by_another_process_is_not_cleared() {
        let dir = tempfile::tempdir().unwrap();
        let other = Running {
            pid: std::process::id().wrapping_add(1),
            url: "http://127.0.0.1:1".to_owned(),
            version: "0.0.0".to_owned(),
        };
        std::fs::write(
            instance_path(dir.path()),
            serde_json::to_string(&other).unwrap(),
        )
        .unwrap();

        clear(dir.path());
        assert_eq!(read(dir.path()).unwrap(), Some(other));
    }

    #[test]
    fn a_claim_nothing_answers_is_not_believed() {
        let dir = tempfile::tempdir().unwrap();
        // Port 1 on loopback: nothing is listening, so the claim is stale and
        // this launch should start its own server rather than wait.
        record(dir.path(), "http://127.0.0.1:1").unwrap();
        assert_eq!(running_url(dir.path()), None);
    }

    #[test]
    fn a_claim_that_is_not_a_loopback_url_is_not_believed() {
        let dir = tempfile::tempdir().unwrap();
        // 192.0.2.1 is a documentation address: not loopback, so it is
        // refused before any connection is tried.
        for nonsense in [
            "",
            "not a url",
            "https://example.com",
            "http://",
            "http://192.0.2.1:8787",
        ] {
            std::fs::write(
                instance_path(dir.path()),
                serde_json::to_string(&Running {
                    pid: 1,
                    url: nonsense.to_owned(),
                    version: "0".to_owned(),
                })
                .unwrap(),
            )
            .unwrap();
            assert_eq!(running_url(dir.path()), None, "{nonsense:?}");
        }
    }
}
