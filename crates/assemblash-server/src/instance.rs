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

use serde::{Deserialize, Serialize};

/// File in the workspace naming the server that is running.
pub const INSTANCE_FILE: &str = "running.json";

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

/// Records that this process is serving, replacing a stale claim.
pub fn record(workspace_root: &Path, url: &str) -> std::io::Result<()> {
    let running = Running {
        pid: std::process::id(),
        url: url.to_owned(),
        version: env!("CARGO_PKG_VERSION").to_owned(),
    };
    let mut json = serde_json::to_string_pretty(&running).unwrap_or_default();
    json.push('\n');
    std::fs::write(workspace_root.join(INSTANCE_FILE), json)
}

/// Removes this process's claim.
pub fn clear(workspace_root: &Path) {
    let path = workspace_root.join(INSTANCE_FILE);
    // Only if it is still ours: a server that crashed and was replaced should
    // not have its successor's claim deleted by a late tidy-up.
    if let Ok(running) = read(workspace_root) {
        if running.is_some_and(|running| running.pid == std::process::id()) {
            let _ = std::fs::remove_file(path);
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
    let running = read(workspace_root).ok().flatten()?;
    answers(&running.url, token).then_some(running.url)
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
    let url = running_url_with_token(workspace_root, token)?;
    let pid = read(workspace_root)
        .ok()
        .flatten()
        .map_or(0, |running| running.pid);
    Some(Editor { url, pid })
}

/// The editor that serves the workspace at `workspace_root`, if one runs.
///
/// `Ok(None)`: no editor is recorded, or the recorded one does not answer.
/// `Err`: an editor answers, but it does not serve this workspace; the
/// string says why. The `assemblash mcp` relay and the CLI both use this
/// check, so they agree on which editor to use. Loopback only.
pub fn verified_editor(
    workspace_root: &Path,
    token: Option<&str>,
) -> Result<Option<Editor>, (Editor, String)> {
    let Some(editor) = recorded_editor(workspace_root, token) else {
        return Ok(None);
    };
    match serves_workspace(&editor.url, token, workspace_root) {
        Ok(()) => Ok(Some(editor)),
        Err(reason) => Err((editor, reason)),
    }
}

/// Short: checking a server must not hold anything up.
const CHECK_TIMEOUT: std::time::Duration = std::time::Duration::from_secs(5);

/// Whether the server at `base` says that it serves the workspace at `root`.
///
/// The server answers `GET /api/agent-access` with the workspace it serves.
/// The two paths are compared as canonical paths.
pub fn serves_workspace(base: &str, token: Option<&str>, root: &Path) -> Result<(), String> {
    let agent: ureq::Agent = ureq::Agent::config_builder()
        .http_status_as_error(false)
        .timeout_global(Some(CHECK_TIMEOUT))
        .build()
        .into();
    let mut request = agent.get(format!("{base}/api/agent-access"));
    if let Some(token) = token {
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
    let access: serde_json::Value = response
        .body_mut()
        .read_to_string()
        .map_err(|error| error.to_string())
        .and_then(|text| serde_json::from_str(&text).map_err(|error| error.to_string()))
        .map_err(|error| format!("its answer was not readable: {error}"))?;
    let served = access
        .get("workspace")
        .and_then(serde_json::Value::as_str)
        .ok_or("its answer names no workspace")?;
    if same_directory(Path::new(served), root) {
        Ok(())
    } else {
        Err(format!(
            "it serves the workspace {served}, not {}",
            root.display()
        ))
    }
}

/// Whether two paths name one directory, however they are spelled.
pub fn same_directory(a: &Path, b: &Path) -> bool {
    match (std::fs::canonicalize(a), std::fs::canonicalize(b)) {
        (Ok(a), Ok(b)) => a == b,
        _ => false,
    }
}

/// Whether an Assemblash server answers at a loopback URL.
///
/// Only loopback: the record is a file in the workspace, and a workspace can
/// be synchronised from another computer. A record that names any other
/// address is not this machine's server, and a token must not be sent there.
fn answers(url: &str, token: Option<&str>) -> bool {
    use std::io::{Read as _, Write as _};

    let Some(authority) = url.strip_prefix("http://") else {
        return false;
    };
    let Ok(address) = authority
        .trim_end_matches('/')
        .parse::<std::net::SocketAddr>()
    else {
        return false;
    };
    if !address.ip().is_loopback() {
        return false;
    }
    // Short timeouts throughout: this runs before a person sees anything, and
    // a server that does not answer promptly is one this launch should replace
    // rather than wait for.
    let timeout = std::time::Duration::from_millis(700);
    let Ok(mut stream) = std::net::TcpStream::connect_timeout(&address, timeout) else {
        return false;
    };
    let _ = stream.set_read_timeout(Some(timeout));
    let _ = stream.set_write_timeout(Some(timeout));

    let authorization = token
        .filter(|token| !token.is_empty())
        .map(|token| format!("Authorization: Bearer {token}\r\n"))
        .unwrap_or_default();
    let request = format!(
        "GET /api/version HTTP/1.1\r\nHost: {authority}\r\n{authorization}Connection: close\r\n\r\n"
    );
    if stream.write_all(request.as_bytes()).is_err() {
        return false;
    }
    let mut response = String::new();
    let _ = stream.take(4096).read_to_string(&mut response);
    response.contains("\"name\":\"assemblash\"")
}

/// Opens a URL in the user's browser.
///
/// Best effort by design: the URL is printed as well, so a machine with no
/// browser, or a desktop that refuses, leaves the person with something they
/// can still use rather than an error about a thing they did not ask for.
pub fn open_browser(url: &str) -> bool {
    let launched = if cfg!(target_os = "windows") {
        // Through cmd's `start`, whose first quoted argument is the window
        // title — hence the empty one. The URL comes from this process, not
        // from a request.
        std::process::Command::new("cmd")
            .args(["/C", "start", "", url])
            .spawn()
    } else if cfg!(target_os = "macos") {
        std::process::Command::new("open").arg(url).spawn()
    } else {
        std::process::Command::new("xdg-open").arg(url).spawn()
    };
    launched.is_ok()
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
