//! `assemblash mcp` in front of a running editor.
//!
//! Most desktop MCP clients only start stdio servers. When a person's editor
//! is already running for the same workspace, a stdio server that opened the
//! projects itself would be a second writer, and whichever process opened a
//! project first would lock the other out. So this relay forwards the
//! client's messages to the editor's hosted endpoint (`POST <url>/mcp`) and
//! opens nothing itself.
//!
//! When no editor runs, it serves the workspace locally, exactly as
//! `assemblash mcp` always did.
//!
//! # Which editor
//!
//! The workspace records its running server in `running.json`. The relay
//! uses a record only when three things hold: the address is loopback, a
//! server answers there as Assemblash, and that server says it serves *this*
//! workspace (`GET /api/agent-access`). A record left behind by a server that
//! stopped, or synchronised from another computer, can name a different
//! server on the same port — and an agent must never edit the wrong
//! workspace.
//!
//! A folder can get a new name, and a link another target, after that check.
//! The check stays true all the same: the relay and the editor each keep to
//! the folder that they started in, and refuse work when their path leads to
//! another one (`assemblash_core::folder`).
//!
//! # The target is chosen again while the client is connected
//!
//! The relay checks about once a second whether an editor runs. When one
//! appears, the relay releases every project it holds and moves to the
//! editor; when the editor stops, it moves back. The client's `initialize` is
//! replayed to each new target, and its answer is not passed on: the client
//! already has one. Without the move, an agent that started first would lock
//! the person out of their own project for as long as the agent ran.
//!
//! A busy editor can miss one check, so the relay leaves a live editor only
//! when its record is gone or several checks in a row fail.
//!
//! The editor ends a session that stays idle (five minutes by default). The
//! relay then starts a new session and sends the request again.
//!
//! # A client without `initialize`
//!
//! Since the protocol 2026-07-28, a client can start no session. The relay
//! then sends an `initialize` of its own when the first request shows such a
//! client. All of the above is the same for both; see [`crate::stateless`].
//!
//! # Every request is answered
//!
//! A request that cannot be delivered, whose answer stream ends early, or
//! that is still open when the relay leaves a target, is answered with a
//! JSON-RPC error. A client never waits for an answer that cannot come.
//!
//! When the relay leaves the local target, its in-flight work is cancelled
//! rather than waited for: the switch to the editor is not held back by a
//! long export. A cancelled request is answered with a JSON-RPC error and
//! applies nothing — an operation is one transaction, so the journal never
//! holds half of one.
//!
//! # Standard output is protocol
//!
//! Every line written to stdout is one JSON-RPC message, written whole under
//! one lock. Diagnostics go to stderr.

use std::collections::HashMap;
use std::hash::{BuildHasher as _, Hasher as _};
use std::io::{BufRead, BufReader, Write as _};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::mpsc;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

use assemblash_core::folder::Folder;
use assemblash_core::workspace::Workspace;
use assemblash_server::instance::Unconfirmed;
use rmcp::ServiceExt as _;
use serde_json::{json, Value};
use tokio::io::{AsyncBufReadExt as _, AsyncWriteExt as _};

use crate::messages::{self, Holds, Refusal, Text};
use crate::stateless;
use crate::{AssemblashMcp, Backend, McpError, MCP_PATH};

/// How often the relay asks whether an editor runs.
const CHECK_EVERY: Duration = Duration::from_secs(1);

/// How many checks in a row must fail before the relay leaves an editor
/// whose record is still there.
const FAILED_CHECKS_TO_LEAVE: u32 = 3;

/// The protocol version the relay asks for when it replays `initialize`
/// without one from the client.
const FALLBACK_PROTOCOL: &str = "2025-06-18";

/// How long the relay waits for the local server to answer what it was sent
/// before it leaves.
///
/// In-flight work is *cancelled* first (the backend's cancel token), so this
/// is only the window the cancelled request needs to deliver its error
/// answer. [`LOCAL_DRAIN`] stays as the backstop for the project locks.
const CANCEL_DRAIN: Duration = Duration::from_secs(5);

/// How long the relay waits at most for a request that would not be
/// cancelled to finish, before leaving with projects possibly still locked.
const LOCAL_DRAIN: Duration = Duration::from_secs(30);

/// Where the client's messages go.
#[derive(Debug)]
enum Target {
    /// Not chosen yet: no message has needed one.
    None,
    /// The editor's hosted endpoint.
    Remote(Remote),
    /// This process, over its own copy of the workspace.
    Local(Local),
}

/// One MCP session on an editor.
#[derive(Debug, Clone, PartialEq, Eq)]
struct Session {
    id: String,
    protocol: String,
    /// The version that the editor of this session gave.
    version: String,
}

/// A running editor's endpoint, shared by the threads that post to it.
#[derive(Clone)]
struct Remote {
    inner: Arc<RemoteInner>,
}

struct RemoteInner {
    base: String,
    /// The workspace that the editor must serve.
    folder: Folder,
    /// The editor of another workspace answers at this address now.
    other_workspace: std::sync::atomic::AtomicBool,
    /// The editor names its folder, and refuses when its path leads away.
    keeps_folder: std::sync::atomic::AtomicBool,
    /// The editor process, so a restart on the same port is a new target.
    pid: u32,
    /// The Assemblash version that the editor recorded.
    version: String,
    endpoint: String,
    token: Option<String>,
    session: Mutex<Option<Session>>,
    /// The `initialize` of the client, or the own one for a client that sends
    /// none, for a session that must be started again.
    initialize: Mutex<Option<Value>>,
    /// Held while a new session is started, so two requests that both find
    /// the session expired start one new session, not two.
    renewing: Mutex<()>,
    /// Numbers the replayed `initialize` requests.
    replays: std::sync::atomic::AtomicU64,
}

// Written by hand so the token cannot reach a log through a derived `Debug`.
impl std::fmt::Debug for Remote {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("Remote")
            .field("base", &self.inner.base)
            .field("pid", &self.inner.pid)
            .field("token", &self.inner.token.as_ref().map(|_| "<redacted>"))
            .finish_non_exhaustive()
    }
}

/// The MCP server running in this process, behind an in-memory pipe.
#[derive(Debug)]
struct Local {
    writer: tokio::io::WriteHalf<tokio::io::DuplexStream>,
    /// Passes the local server's messages on; ends when the server closes.
    reader: tokio::task::JoinHandle<()>,
    /// Where the reader writes to.
    output: Output,
    /// Whether the server has a client; see [`stateless::opens`].
    opened: bool,
}

/// Writes whole lines to stdout, one at a time.
#[derive(Debug, Clone)]
struct Output {
    stdout: Arc<Mutex<std::io::Stdout>>,
    /// Requests of the client that have no answer yet, by id. The reason is
    /// the text for one that gets none, and `null` when the client cancelled
    /// it.
    ///
    /// A request gets one answer: from the first one that takes it out of
    /// here. See [`Output::claim`].
    pending: Arc<Mutex<HashMap<String, Value>>>,
    /// The local server that writes here has gone, so its answers are late.
    gone: Arc<AtomicBool>,
}

impl Output {
    fn new() -> Self {
        Self {
            stdout: Arc::new(Mutex::new(std::io::stdout())),
            pending: Arc::new(Mutex::new(HashMap::new())),
            gone: Arc::default(),
        }
    }

    /// The same output, for the answers of a new local server.
    fn for_local(&self) -> Self {
        Self {
            gone: Arc::default(),
            ..self.clone()
        }
    }

    /// Sends one message to the client. The answer to a request goes out only
    /// when the request has none yet. The client did not send a replay, so it
    /// gets no answer to it either.
    fn send(&self, message: &Value) {
        if response_id(message).is_none_or(|id| self.claim(id)) {
            self.write(message);
        }
    }

    /// Whether the caller may answer the request with this id. An answer
    /// without a usable id has `null`, and always goes out.
    fn claim(&self, id: &Value) -> bool {
        self.pending.lock().is_ok_and(|mut pending| {
            let open = !self.is_gone() && pending.remove(&id.to_string()).is_some();
            open || id.is_null()
        })
    }

    fn is_gone(&self) -> bool {
        self.gone.load(Ordering::Acquire)
    }

    fn write(&self, message: &Value) {
        let Ok(mut line) = serde_json::to_string(message) else {
            return;
        };
        line.push('\n');
        if let Ok(mut stdout) = self.stdout.lock() {
            let _ = stdout.write_all(line.as_bytes());
            let _ = stdout.flush();
        }
    }

    fn expect_answer(&self, request: &Value) {
        if let (Some(id), Ok(mut pending)) = (request_id(request), self.pending.lock()) {
            let reason = lost_answer(
                request,
                "the request was not answered: the MCP server changed while it was in progress; \
                 send it again",
                "the MCP server changed while the request was in progress",
            );
            pending.insert(id.to_string(), json!({ "id": id, "reason": reason }));
        }
    }

    /// The client stopped a request. It waits for no answer, and it needs no
    /// advice to send the request again.
    fn cancelled(&self, id: &Value) {
        if let Ok(mut pending) = self.pending.lock() {
            if let Some(request) = pending.get_mut(&id.to_string()) {
                request["reason"] = Value::Null;
            }
        }
    }

    fn is_expected(&self, id: &Value) -> bool {
        self.pending.lock().is_ok_and(|pending| {
            pending
                .get(&id.to_string())
                .is_some_and(|request| request["reason"].is_string())
        })
    }

    /// Answers every request that the local server did not answer. What this
    /// server still says about one comes too late: the client can have a new
    /// request with the same id.
    fn fail_pending(&self) {
        let left: Vec<Value> = match self.pending.lock() {
            Ok(mut pending) => {
                self.gone.store(true, Ordering::Release);
                pending.drain().map(|(_, request)| request).collect()
            }
            Err(_) => Vec::new(),
        };
        for request in left {
            if let Some(reason) = request["reason"].as_str() {
                self.write(&error_for(&request["id"], reason));
            }
        }
    }
}

/// The id of a response (an answer, not a request or a notification).
fn response_id(message: &Value) -> Option<&Value> {
    message
        .get("id")
        .filter(|_| message.get("method").is_none())
}

/// The id of a request (a message the peer must answer).
fn request_id(message: &Value) -> Option<&Value> {
    message
        .get("id")
        .filter(|_| message.get("method").is_some())
}

fn error_for(id: &Value, reason: &str) -> Value {
    json!({
        "jsonrpc": "2.0",
        "id": id,
        "error": { "code": -32603, "message": reason },
    })
}

/// What the stdin thread reports.
enum Input {
    Message(Value),
    Refused(Refusal),
    End,
}

/// Serves MCP on stdio for a workspace, relaying to a running editor when
/// there is one.
pub fn relay(workspace: Workspace, reclaim_stale_locks: bool) -> Result<(), McpError> {
    let runtime = tokio::runtime::Builder::new_multi_thread()
        .enable_all()
        .build()
        .map_err(|error| McpError::Start(error.to_string()))?;
    let folder = workspace.folder().clone();
    let token = workspace
        .config()
        .token
        .clone()
        .filter(|token| !token.is_empty());
    let backend = Backend::workspace_with(workspace, reclaim_stale_locks);

    let (send, receive) = mpsc::channel();
    std::thread::spawn(move || read_stdin(&send));

    let mut relay = Relay {
        runtime,
        folder,
        token,
        backend,
        output: Output::new(),
        target: Target::None,
        initialize: None,
        initialized: false,
        own_session: false,
        last_check: None,
        last_record: None,
        failed_checks: 0,
        rejected: None,
        unclear: None,
        unclear_misses: 0,
        editor: None,
        in_flight: Vec::new(),
    };

    loop {
        match receive.recv_timeout(CHECK_EVERY) {
            Ok(Input::Message(message)) => relay.handle(message),
            Ok(Input::Refused(refusal)) => {
                refuse(&refusal, |answer| relay.output.write(answer));
            }
            Ok(Input::End) | Err(mpsc::RecvTimeoutError::Disconnected) => break,
            Err(mpsc::RecvTimeoutError::Timeout) => {
                // A client that is quiet still must not hold projects the
                // person's editor needs.
                if relay.initialize.is_some() {
                    relay.choose_target(true);
                }
            }
        }
    }
    relay.leave();
    Ok(())
}

fn read_stdin(send: &mpsc::Sender<Input>) {
    let stdin = std::io::stdin();
    for line in stdin.lock().lines() {
        let Ok(line) = line else { break };
        if line.trim().is_empty() {
            continue;
        }
        // Here, and not in the server behind the relay: a `Value` has only the
        // last one of two equal names.
        let input = match messages::read(line.as_bytes()) {
            Text::Message(message) => Input::Message(message),
            Text::Refused(refusal) => Input::Refused(refusal),
            Text::Unreadable(error) => {
                eprintln!("assemblash mcp: ignored a line that is not JSON: {error}");
                continue;
            }
        };
        if send.send(input).is_err() {
            return;
        }
    }
    let _ = send.send(Input::End);
}

struct Relay {
    runtime: tokio::runtime::Runtime,
    /// The folder of the workspace that this relay started in.
    folder: Folder,
    token: Option<String>,
    backend: Backend,
    output: Output,
    target: Target,
    /// The `initialize` of the client, once it was sent to a target, or the
    /// own one for a client that sends none. With it, a client is connected.
    initialize: Option<Value>,
    /// Whether the client has said `notifications/initialized`.
    initialized: bool,
    /// Whether `initialize` is the own one. Then only an editor gets it: the
    /// server in this process needs no session, and with one it gives such a
    /// client other answers.
    own_session: bool,
    last_check: Option<Instant>,
    /// An editor can restart with the same address between two probes.
    last_record: Option<assemblash_server::instance::Running>,
    /// Checks in a row that did not find the current editor.
    failed_checks: u32,
    /// A server whose record was refused, so it is not reported again every
    /// second.
    rejected: Option<(String, u32)>,
    /// Why the relay works nowhere now: the server of the record can be the
    /// editor of this workspace, but it does not prove it.
    unclear: Option<String>,
    /// Checks in a row in which that server did not answer.
    unclear_misses: u32,
    /// The editor URL in use, for messages on stderr.
    editor: Option<String>,
    /// Requests posted to the editor and not answered yet.
    in_flight: Vec<std::thread::JoinHandle<()>>,
}

impl Relay {
    fn handle(&mut self, message: Value) {
        let method = message
            .get("method")
            .and_then(Value::as_str)
            .unwrap_or("")
            .to_owned();
        if method == "initialize" {
            // The client starts again. A replay before its own initialize
            // has reached any target would send it twice.
            self.initialize = None;
            self.initialized = false;
            self.choose_target(true);
            // The known editor can be gone, with the editor of another
            // workspace at its address. Then this chooses again.
            if matches!(&self.target, Target::Remote(remote) if remote.check_workspace().is_err()) {
                self.choose_target(true);
            }
            self.initialize = Some(message.clone());
            self.own_session = false;
            if let Target::Remote(remote) = &self.target {
                remote.set_initialize(&message);
            }
        } else {
            if method == "notifications/cancelled" {
                self.output.cancelled(&message["params"]["requestId"]);
            }
            // No request of this client is at a target that could use such a
            // notification, and the local server stops when it is the first
            // message.
            let notification = !method.is_empty() && request_id(&message).is_none();
            let opened = |target: &Target| matches!(target, Target::Local(local) if local.opened);
            if notification && self.initialize.is_none() && !opened(&self.target) {
                return;
            }
            self.choose_target(false);
            if notification && matches!(self.target, Target::Local(_)) && !opened(&self.target) {
                return;
            }
            if self.initialize.is_none() {
                if let Some(initialize) = stateless::own_initialize(&message) {
                    self.start_for_client(initialize);
                }
            }
        }
        if method == "notifications/initialized" {
            self.initialized = true;
        }
        match &mut self.target {
            Target::Remote(remote) => {
                let remote = remote.clone();
                let output = self.output.clone();
                self.output.expect_answer(&message);
                if method == "initialize" {
                    // Inline: its answer carries the session every later
                    // request needs.
                    if let Err(reason) = remote.start_session(&message, &output, false) {
                        answer_error(&output, &message, &reason);
                    }
                } else if request_id(&message).is_some() {
                    // Requests run side by side, so a long export does not
                    // hold up a ping or a cancellation.
                    self.in_flight.retain(|request| !request.is_finished());
                    self.in_flight
                        .push(std::thread::spawn(move || remote.post(&message, &output)));
                } else {
                    remote.post(&message, &output);
                }
            }
            Target::Local(local) => {
                // An editor checks this itself.
                if let Some(refusal) = messages::misplaced(&message, Holds::Workspace) {
                    refuse(&refusal, |answer| self.output.write(answer));
                    return;
                }
                local.opened = local.opened || stateless::opens(&message);
                self.output.expect_answer(&message);
                let mut line = message.to_string();
                line.push('\n');
                let writer = &mut local.writer;
                let written = self
                    .runtime
                    .block_on(async { writer.write_all(line.as_bytes()).await });
                if written.is_err() {
                    answer_error(&self.output, &message, "the local MCP server stopped");
                }
            }
            Target::None => {
                self.output.expect_answer(&message);
                answer_error(
                    &self.output,
                    &message,
                    self.unclear.as_deref().unwrap_or(
                        "the editor is starting or restarting. Try again when it is ready",
                    ),
                );
            }
        }
    }

    /// Picks the editor when one runs for this workspace, this process
    /// otherwise.
    ///
    /// Probe the server once per [`CHECK_EVERY`] or when its record changes.
    fn choose_target(&mut self, now: bool) {
        if let Err(replaced) = self.folder.check() {
            // The path has the record of another workspace now.
            self.unclear = Some(replaced.to_string());
            self.last_check = None;
            self.editor = None;
            self.leave();
            return;
        }
        let record = assemblash_server::instance::read(self.folder.path())
            .ok()
            .flatten();
        let due = self
            .last_check
            .is_none_or(|last| last.elapsed() >= CHECK_EVERY);
        let settled = match &self.target {
            Target::None => false,
            Target::Remote(remote) => !remote.is_replaced(),
            Target::Local(_) => true,
        };
        if !now && !due && record == self.last_record && settled {
            return;
        }
        self.last_record = record;
        self.last_check = Some(Instant::now());
        let replaced = matches!(&self.target, Target::Remote(remote) if remote.is_replaced());

        let found = self.find_editor();
        if found.is_none() && assemblash_server::instance::launch_in_progress(self.folder.path()) {
            // Never open local sessions or replay writes while the supervisor
            // verifies a new process. Recheck on the next client request.
            self.rejected = None;
            self.unclear = None;
            self.leave();
            return;
        }
        if self.unclear.is_some() {
            // Never work on the files beside an editor that can be ours.
            self.failed_checks = 0;
            self.editor = None;
            self.leave();
            return;
        }
        if let (Target::Remote(remote), None) = (&self.target, &found) {
            // A busy editor can miss one check. Leave it only when its record
            // is gone or it has missed several checks in a row.
            let same_record = assemblash_server::instance::read(self.folder.path())
                .ok()
                .flatten()
                .is_some_and(|running| {
                    running.url == remote.inner.base && running.pid == remote.inner.pid
                });
            if same_record && !replaced {
                self.failed_checks += 1;
                if self.failed_checks < FAILED_CHECKS_TO_LEAVE {
                    return;
                }
            }
        }
        self.failed_checks = 0;

        let unchanged = match (&self.target, &found) {
            (Target::Remote(remote), Some((url, pid))) => {
                remote.inner.base == *url && remote.inner.pid == *pid
            }
            (Target::Local(_), None) => true,
            _ => false,
        };
        if unchanged {
            return;
        }
        let url = found.as_ref().map(|(url, _)| url.clone());
        if url != self.editor {
            match &url {
                Some(url) => eprintln!("assemblash mcp: using the running editor at {url}"),
                None if self.editor.is_some() => {
                    eprintln!("assemblash mcp: the editor stopped; serving the workspace here")
                }
                None => {}
            }
            self.editor = url;
        }

        self.leave();
        self.target = match found {
            Some((base, pid)) => {
                let version = self
                    .last_record
                    .as_ref()
                    .map(|running| running.version.clone())
                    .unwrap_or_default();
                let remote =
                    Remote::new(base, pid, version, self.token.clone(), self.folder.clone());
                if let Some(initialize) = &self.initialize {
                    remote.set_initialize(initialize);
                }
                Target::Remote(remote)
            }
            None => Target::Local(self.start_local()),
        };
        self.replay();
    }

    /// The editor recorded for this workspace, when it answers and serves
    /// this workspace.
    fn find_editor(&mut self) -> Option<(String, u32)> {
        let Some(editor) =
            assemblash_server::instance::recorded_editor(self.folder.path(), self.token.as_deref())
        else {
            // A busy editor can miss one check. Its record says that it is
            // the same one.
            let same = self.last_record.as_ref().is_some_and(|running| {
                self.rejected.as_ref() == Some(&(running.url.clone(), running.pid))
            });
            if self.unclear.is_some() {
                self.unclear_misses += 1;
                if !same || self.unclear_misses >= FAILED_CHECKS_TO_LEAVE {
                    self.unclear = None;
                    self.rejected = None;
                }
            }
            return None;
        };
        self.unclear_misses = 0;
        let candidate = (editor.url, editor.pid);

        if let Target::Remote(remote) = &self.target {
            if remote.inner.base == candidate.0
                && remote.inner.pid == candidate.1
                && !remote.is_replaced()
            {
                // Already confirmed when the relay moved to it.
                return Some(candidate);
            }
        }
        // Asked again each time: it could have been busy, or another one can
        // answer there now. A person reads the same reason only one time.
        let known = self.rejected.as_ref() == Some(&candidate);
        let unclear = self.unclear.take();
        match assemblash_server::instance::serves_workspace(
            &candidate.0,
            self.token.as_deref(),
            &self.folder,
        ) {
            Ok(_) => {
                self.rejected = None;
                // Written once for each editor the relay moves to: the next
                // check returns early for the confirmed editor.
                if let Some(warning) =
                    assemblash_server::instance::version_warning(self.folder.path())
                {
                    eprintln!("{warning}");
                }
                Some(candidate)
            }
            Err(reason) => {
                self.unclear = match &reason {
                    Unconfirmed::Unclear(reason) => Some(format!(
                        "the editor at {} cannot be used: {reason}. Nothing was changed",
                        candidate.0
                    )),
                    // No answer changes nothing about an unclear server.
                    Unconfirmed::NoAnswer(_) => unclear.clone(),
                    Unconfirmed::Other(_) => None,
                };
                if !known || self.unclear != unclear {
                    eprintln!(
                        "assemblash mcp: not using the server at {}: {reason}",
                        candidate.0
                    );
                }
                self.rejected = Some(candidate);
                None
            }
        }
    }

    /// Starts the session of a client that sends no `initialize`, at the
    /// target that is chosen now and at each later one.
    fn start_for_client(&mut self, initialize: Value) {
        if let Target::Remote(remote) = &self.target {
            remote.set_initialize(&initialize);
        }
        self.initialize = Some(initialize);
        self.initialized = true;
        self.own_session = true;
        self.replay();
    }

    /// Sends the client's `initialize` to a new target, keeping its answer
    /// from the client.
    fn replay(&mut self) {
        let Some(initialize) = self.initialize.clone() else {
            // The client's own initialize has not been sent yet: it goes to
            // this target in the ordinary way.
            return;
        };
        match &mut self.target {
            Target::Remote(remote) => {
                let remote = remote.clone();
                if let Err(reason) = remote.start_session(&initialize, &self.output, true) {
                    // The next request tries again.
                    eprintln!("assemblash mcp: no session at the editor: {reason}");
                } else if self.initialized {
                    remote.post(&initialized_notification(), &self.output);
                }
            }
            Target::Local(_) if self.own_session => {}
            Target::Local(local) => {
                let mut replayed = initialize;
                // Not the id of a request that the client sends now: that one
                // would get this answer. So the id is random.
                let random = std::hash::RandomState::new().build_hasher().finish();
                replayed["id"] = json!(format!("assemblash-relay-replay-{random:016x}"));
                local.opened = true;
                let mut lines = format!("{replayed}\n");
                if self.initialized {
                    lines.push_str(&format!("{}\n", initialized_notification()));
                }
                let writer = &mut local.writer;
                let _ = self
                    .runtime
                    .block_on(async { writer.write_all(lines.as_bytes()).await });
            }
            Target::None => {}
        }
    }

    fn start_local(&self) -> Local {
        // A fresh local server serves fresh requests: clear the cancellation
        // the previous switch set.
        self.backend.reset_cancel();
        let (client, server) = tokio::io::duplex(64 * 1024);
        let (client_read, client_write) = tokio::io::split(client);
        let backend = self.backend.clone();
        let output = self.output.for_local();
        let reader_output = output.clone();

        self.runtime.spawn(async move {
            match AssemblashMcp::new(backend).serve(server).await {
                Ok(service) => {
                    let _ = service.waiting().await;
                }
                Err(error) => eprintln!("assemblash mcp: the local server stopped: {error}"),
            }
        });
        let reader = self.runtime.spawn(async move {
            let mut lines = tokio::io::BufReader::new(client_read).lines();
            while let Ok(Some(line)) = lines.next_line().await {
                if let Ok(message) = serde_json::from_str::<Value>(&line) {
                    reader_output.send(&message);
                }
            }
        });
        Local {
            writer: client_write,
            reader,
            output,
            opened: false,
        }
    }

    /// Leaves the current target: ends the editor session, or stops the
    /// local server and releases every project it holds — before the editor
    /// needs them.
    ///
    /// Work already sent is answered first, so a client that writes its
    /// requests and closes its end still reads every answer. What cannot be
    /// answered is answered with an error.
    fn leave(&mut self) {
        match std::mem::replace(&mut self.target, Target::None) {
            Target::Remote(remote) => {
                for request in self.in_flight.drain(..) {
                    let _ = request.join();
                }
                remote.end_session();
            }
            Target::Local(mut local) => {
                // Ask the work in flight to stop before anything else: a
                // target switch must not wait out a long export. The request
                // is answered with a typed error, and nothing it had not
                // already finished is applied.
                self.backend.cancel_pending();
                // Closing the pipe ends the local server once it has
                // answered what it was sent; the reader ends with it. The
                // cancelled request needs only this window to deliver its
                // error answer.
                self.runtime.block_on(async {
                    let _ = local.writer.shutdown().await;
                    let _ = tokio::time::timeout(CANCEL_DRAIN, &mut local.reader).await;
                });
                // Anything the local server still did not answer — a request
                // the cancellation reached too late — is answered here.
                local.output.fail_pending();
                // Backstop only: with the work cancelled this returns at
                // once, in every ordinary case.
                if !self.backend.close_and_wait(LOCAL_DRAIN) {
                    eprintln!(
                        "assemblash mcp: a request still holds a project after {} s; the editor \
                         may find that project locked until it ends",
                        LOCAL_DRAIN.as_secs()
                    );
                }
            }
            Target::None => {}
        }
    }
}

fn initialized_notification() -> Value {
    json!({ "jsonrpc": "2.0", "method": "notifications/initialized" })
}

/// A blocking HTTP client for loopback requests.
fn agent(timeout: Duration) -> ureq::Agent {
    ureq::Agent::config_builder()
        .http_status_as_error(false)
        .timeout_global(Some(timeout))
        .build()
        .into()
}

/// Loopback, but an export can take a while; a request that never returns is
/// answered with an error instead of hanging the client.
const REQUEST_TIMEOUT: Duration = Duration::from_secs(600);

/// Short: ending a session or checking a server must not hold anything up.
const QUICK_TIMEOUT: Duration = Duration::from_secs(5);

/// Why a post did not give a response to read.
enum PostError {
    /// The editor no longer knows the session: it was idle too long, or the
    /// editor ended it.
    SessionExpired,
    /// Anything else, as a message for the client. Nothing was done.
    Failed(String),
    /// The message went out, and no answer came: what the editor did is not
    /// known.
    Lost(String),
}

impl Remote {
    fn new(base: String, pid: u32, version: String, token: Option<String>, folder: Folder) -> Self {
        Self {
            inner: Arc::new(RemoteInner {
                endpoint: format!("{base}{MCP_PATH}"),
                base,
                folder,
                other_workspace: std::sync::atomic::AtomicBool::new(false),
                keeps_folder: std::sync::atomic::AtomicBool::new(false),
                pid,
                version,
                token,
                session: Mutex::new(None),
                initialize: Mutex::new(None),
                renewing: Mutex::new(()),
                replays: std::sync::atomic::AtomicU64::new(0),
            }),
        }
    }

    fn set_initialize(&self, initialize: &Value) {
        if let Ok(mut slot) = self.inner.initialize.lock() {
            *slot = Some(initialize.clone());
        }
    }

    fn has_initialize(&self) -> bool {
        self.inner
            .initialize
            .lock()
            .is_ok_and(|slot| slot.is_some())
    }

    fn session(&self) -> Option<Session> {
        self.inner.session.lock().ok().and_then(|slot| slot.clone())
    }

    /// Whether the editor at the address serves the workspace of this relay.
    /// The error is for the client.
    fn check_workspace(&self) -> Result<(), String> {
        match assemblash_server::instance::serves_workspace(
            &self.inner.base,
            self.inner.token.as_deref(),
            &self.inner.folder,
        ) {
            Ok(keeps) => {
                self.inner
                    .keeps_folder
                    .store(keeps, std::sync::atomic::Ordering::Release);
                Ok(())
            }
            // The confirmed editor gave a clear answer, so this is another one.
            Err(reason @ (Unconfirmed::Other(_) | Unconfirmed::Unclear(_))) => {
                self.inner
                    .other_workspace
                    .store(true, std::sync::atomic::Ordering::Release);
                eprintln!(
                    "assemblash mcp: not using the server at {}: {reason}",
                    self.inner.base
                );
                Err(format!(
                    "the editor stopped, and another editor uses its address: {reason}. Nothing \
                     was changed. Send the request again"
                ))
            }
            Err(Unconfirmed::NoAnswer(reason)) => Err(format!(
                "the editor did not say which workspace it serves: {reason}. Nothing was \
                 changed. Send the request again"
            )),
        }
    }

    /// An editor before 1.17.7 works in the folder that its path leads to at
    /// each moment, so its answer is only good for one request.
    fn check_older_editor(&self) -> Result<(), String> {
        let keeps = &self.inner.keeps_folder;
        if keeps.load(std::sync::atomic::Ordering::Acquire) {
            return Ok(());
        }
        self.check_workspace()
    }

    /// Posts `initialize` and keeps the session it starts.
    ///
    /// The only place that makes a session, so no message can go to an
    /// editor of another workspace: a session belongs to one process, and
    /// this one is kept only when that process serves the workspace of the
    /// relay. The check comes first, so that no other editor hears of the
    /// client, and again after the answer, because the editor can be
    /// replaced between the two.
    ///
    /// For the client's own `initialize`, the answer goes to the client. For
    /// a replay, the request gets a new id and its answer is dropped. With
    /// an error, the caller answers the client.
    fn start_session(
        &self,
        initialize: &Value,
        output: &Output,
        replay: bool,
    ) -> Result<(), String> {
        self.check_workspace()?;
        let mut message = initialize.clone();
        if replay {
            let number = self
                .inner
                .replays
                .fetch_add(1, std::sync::atomic::Ordering::Relaxed);
            message["id"] = json!(format!("assemblash-relay-replay-{number}"));
        }
        let mut response = self
            .send(&message, None)
            .map_err(|error| error_text(&error))?;
        let session = response
            .headers()
            .get("mcp-session-id")
            .and_then(|value| value.to_str().ok())
            .map(ToOwned::to_owned);
        let answers = read_response(&mut response, message.get("id"));
        self.check_workspace()?;
        let mut protocol = FALLBACK_PROTOCOL.to_owned();
        let mut version = self.inner.version.clone();
        for answer in &answers {
            if let Some(editor) = answer["result"]["serverInfo"]["version"].as_str() {
                version = editor.to_owned();
            }
            if let Some(version) = answer["result"]["protocolVersion"].as_str() {
                protocol = version.to_owned();
            }
        }
        if !answered(&answers, message.get("id")) {
            return Err("the editor closed the connection before it answered".to_owned());
        }
        if let (Some(id), Ok(mut slot)) = (session, self.inner.session.lock()) {
            *slot = Some(Session {
                id,
                protocol,
                version,
            });
        } else if replay {
            return Err("the editor started no session".to_owned());
        }
        for answer in &answers {
            // The client did not send a replay, so it gets no answer to it.
            if !replay || response_id(answer) != message.get("id") {
                output.send(answer);
            }
        }
        Ok(())
    }

    /// Whether the editor of another workspace took the address.
    fn is_replaced(&self) -> bool {
        self.inner
            .other_workspace
            .load(std::sync::atomic::Ordering::Acquire)
    }

    /// Starts a new session when `expired` is still the current one. The
    /// error says why there is none.
    fn renew(&self, expired: Option<&Session>, output: &Output) -> Result<(), String> {
        let failed =
            || "the editor ended the session and a new one could not be started".to_owned();
        let _renewing = self.inner.renewing.lock().map_err(|_| failed())?;
        if self.session().as_ref() != expired {
            // Another request renewed it while this one waited.
            return Ok(());
        }
        let initialize = self
            .inner
            .initialize
            .lock()
            .ok()
            .and_then(|initialize| initialize.clone())
            .ok_or_else(failed)?;
        if expired.is_some() {
            eprintln!("assemblash mcp: the editor ended the idle session; starting a new one");
        }
        self.start_session(&initialize, output, true)?;
        let notification = initialized_notification();
        let _ = self.send(&notification, self.session().as_ref());
        Ok(())
    }

    /// Posts one message and passes every answer on. A request always gets
    /// an answer.
    fn post(&self, message: &Value, output: &Output) {
        if self.session().is_none() && !self.has_initialize() {
            // The local server reads the call in this order too.
            if let Some(refusal) = messages::misplaced(message, Holds::Workspace) {
                return refuse(&refusal, |answer| output.send(answer));
            }
            let reason = "no session was started, so the editor cannot get the request. Nothing \
                          was changed. Send `initialize` first, and then the request again";
            return answer_error(output, message, reason);
        }
        let translated = match stateless::to_session(message) {
            Some(Err(refusal)) => return refuse(&refusal, |answer| output.send(answer)),
            Some(Ok(message)) => Some(message),
            None => None,
        };
        let is_translated = translated.is_some();
        let message = translated.as_ref().unwrap_or(message);
        let session = self.session();
        // Without a session, the message would go to whatever answers there.
        let sent = match &session {
            Some(session) => match self.check_older_editor() {
                Ok(()) => self.send(message, Some(session)),
                Err(reason) => Err(PostError::Failed(reason)),
            },
            None => Err(PostError::SessionExpired),
        };
        let result = match sent {
            Err(PostError::SessionExpired) => match self.renew(session.as_ref(), output) {
                Ok(()) => self.send(message, self.session().as_ref()),
                Err(reason) => Err(PostError::Failed(reason)),
            },
            other => other,
        };
        match result {
            Ok(mut response) => {
                let mut answers = read_response(&mut response, message.get("id"));
                for answer in &mut answers {
                    if is_translated && response_id(answer) == message.get("id") {
                        stateless::from_session(&message["method"], answer);
                    }
                    output.send(answer);
                }
                if answered(&answers, message.get("id")) {
                    return;
                }
                answer_lost(
                    output,
                    message,
                    "the editor closed the answer stream before it answered; send the request \
                     again",
                    "the editor closed the answer stream before it answered",
                );
            }
            Err(PostError::Lost(error)) => answer_lost(output, message, &error, &error),
            Err(error) => answer_error(output, message, &error_text(&error)),
        }
    }

    fn send(
        &self,
        message: &Value,
        session: Option<&Session>,
    ) -> Result<ureq::http::Response<ureq::Body>, PostError> {
        // Here, and not only when the client sent the message: another
        // editor can answer at the same address after a session ended. A
        // session belongs to one process, so its version is the right one.
        let version = session.map_or(&self.inner.version, |session| &session.version);
        // The editor of this same build knows every argument.
        if version != env!("CARGO_PKG_VERSION") {
            if let Some(reason) = needs_newer_editor(message, version) {
                return Err(PostError::Failed(reason));
            }
        }
        let mut request = agent(REQUEST_TIMEOUT)
            .post(&self.inner.endpoint)
            .header("Content-Type", "application/json")
            .header("Accept", "application/json, text/event-stream");
        if let Some(session) = session {
            request = request
                .header("Mcp-Session-Id", &session.id)
                .header("MCP-Protocol-Version", &session.protocol);
        }
        if let Some(token) = &self.inner.token {
            request = request.header("Authorization", format!("Bearer {token}"));
        }
        let mut response = request.send(message.to_string()).map_err(|error| {
            let reason = format!("the editor at {} did not answer: {error}", self.inner.base);
            match error {
                // Nothing was sent.
                ureq::Error::Io(cause) if cause.kind() == std::io::ErrorKind::ConnectionRefused => {
                    PostError::Failed(reason)
                }
                _ => PostError::Lost(reason),
            }
        })?;
        let status = response.status().as_u16();
        if (200..300).contains(&status) {
            return Ok(response);
        }
        if status == 404 && session.is_some() {
            return Err(PostError::SessionExpired);
        }
        let body = response
            .body_mut()
            .read_to_string()
            .unwrap_or_default()
            .chars()
            .take(300)
            .collect::<String>();
        Err(PostError::Failed(format!(
            "the editor at {} refused the request ({status}): {}",
            self.inner.base,
            body.trim()
        )))
    }

    /// Tells the editor the session is over. Quick, and failure is fine: the
    /// editor ends an idle session by itself.
    fn end_session(&self) {
        let Some(session) = self.session() else {
            return;
        };
        let mut request = agent(QUICK_TIMEOUT)
            .delete(&self.inner.endpoint)
            .header("Mcp-Session-Id", &session.id)
            .header("MCP-Protocol-Version", &session.protocol);
        if let Some(token) = &self.inner.token {
            request = request.header("Authorization", format!("Bearer {token}"));
        }
        let _ = request.call();
    }
}

/// Why an older editor cannot run this call, when it cannot.
///
/// The tools of an editor ignore an argument that they do not know. So an
/// `update_canvas` with `guides` would change no guide and report success, and
/// a change with `expectedRevision` or `expectedTransaction` would not be
/// checked. An argument with the value `null` counts too. An editor before
/// 1.17.9 also ignores a guard that the tool cannot obey, such as a dry run of
/// `delete_project`, and one before 1.17.11 ignores more of them, and each
/// name beside `arguments`; see [`crate::guards`] and [`crate::messages`]. A
/// newer editor checks this itself, and it can know more tools and guards.
///
/// An editor before 1.17.10 makes one step for each value of `fill_template`,
/// so a call can stop after the first one. It also exports a page that was
/// removed, when a page set has the project of this page.
fn needs_newer_editor(message: &Value, editor: &str) -> Option<String> {
    if message["method"] != "tools/call" {
        return None;
    }
    let mut parts = editor
        .split(['.', '-', '+'])
        .map_while(|part| part.parse::<u64>().ok());
    let version = [(); 3].map(|()| parts.next().unwrap_or(0));
    let params = message.get("params")?;
    if version < [1, 17, 11] {
        if let Some(refusal) = messages::misplaced(message, Holds::Workspace) {
            return Some(refusal.reason);
        }
        let router = crate::AssemblashMcp::all_tools();
        let refusal = router
            .get(params["name"].as_str()?)
            .zip(params["arguments"].as_object())
            .and_then(|(tool, arguments)| crate::guards::refusal(tool, arguments));
        if refusal.is_some() {
            return refusal;
        }
    }
    let has = |argument: &str| params["arguments"].get(argument).is_some();
    let (new, since) = match params["name"].as_str()? {
        "update_canvas" if has("guides") => ("guides need", [1, 17, 5]),
        "update_canvas" | "apply_operations" if has("expectedRevision") => {
            ("expectedRevision needs", [1, 17, 5])
        }
        "add_chart_layer" | "add_table_layer" | "add_qr_layer" | "regenerate_layer"
            if has("expectedRevision") =>
        {
            ("expectedRevision needs", [1, 17, 7])
        }
        "undo" | "redo" if has("expectedTransaction") => ("expectedTransaction needs", [1, 17, 7]),
        "fill_template"
            if params["arguments"]["values"]
                .as_object()
                .is_some_and(|values| values.len() > 1) =>
        {
            ("a fill of more than one slot needs", [1, 17, 10])
        }
        "export_document" if params["arguments"]["pages"].is_string() => {
            ("an export of a page set needs", [1, 17, 10])
        }
        // Such an editor refuses the action. This says why.
        "change_pages" if params["arguments"]["change"]["action"] == "removeUnchanged" => {
            ("removeUnchanged needs", [1, 17, 7])
        }
        // An older editor ignores the field and removes the page.
        "change_pages"
            if params["arguments"]["change"]
                .get("expectedRevision")
                .is_some() =>
        {
            ("expectedRevision needs", [1, 17, 7])
        }
        _ => return None,
    };
    (version < since).then(|| {
        let [major, minor, patch] = since;
        format!(
            "the running editor is Assemblash {editor}, and {new} {major}.{minor}.{patch} or \
             newer. Nothing was changed. Close the editor, start the newer version, and send \
             the request again"
        )
    })
}

fn error_text(error: &PostError) -> String {
    match error {
        PostError::SessionExpired => "the editor ended the session".to_owned(),
        PostError::Failed(message) | PostError::Lost(message) => message.clone(),
    }
}

/// The messages in a response: one JSON body, or an event stream read until
/// the answer to `id` arrives.
fn read_response(
    response: &mut ureq::http::Response<ureq::Body>,
    id: Option<&Value>,
) -> Vec<Value> {
    if response.status().as_u16() == 202 {
        return Vec::new();
    }
    let is_stream = response
        .headers()
        .get("content-type")
        .and_then(|value| value.to_str().ok())
        .is_some_and(|value| value.starts_with("text/event-stream"));
    read_answers(
        BufReader::new(response.body_mut().as_reader()),
        is_stream,
        id,
    )
}

fn read_answers(reader: impl BufRead, is_stream: bool, id: Option<&Value>) -> Vec<Value> {
    if !is_stream {
        return match serde_json::from_reader::<_, Value>(reader) {
            Ok(Value::Array(messages)) => messages,
            Ok(message) => vec![message],
            Err(_) => Vec::new(),
        };
    }
    let mut answers = Vec::new();
    for line in reader.lines() {
        let Ok(line) = line else { break };
        let Some(data) = line.strip_prefix("data:") else {
            continue;
        };
        let Ok(message) = serde_json::from_str::<Value>(data.trim()) else {
            continue;
        };
        let done = id.is_some() && response_id(&message) == id;
        answers.push(message);
        if done {
            break;
        }
    }
    answers
}

/// Whether the answers contain the answer to `id`.
fn answered(answers: &[Value], id: Option<&Value>) -> bool {
    let Some(id) = id else {
        return true;
    };
    answers.iter().any(|answer| response_id(answer) == Some(id))
}

/// Why a request has no answer. `plain` can say to send it again. For a tool
/// that writes, that would do the work two times when it was done, so the
/// text starts with `cause` and says that the result is not known.
fn lost_answer(message: &Value, plain: &str, cause: &str) -> String {
    let writes = message["method"] == "tools/call"
        && message["params"]["name"]
            .as_str()
            .is_some_and(crate::guards::can_change);
    if !writes {
        return plain.to_owned();
    }
    format!(
        "{cause}. It is not known if the change was made. Read the project or the list of \
         projects or fonts before you send the request again"
    )
}

/// Answers a request that went out and got no answer; see [`lost_answer`]. A
/// client that cancelled its request waits for none. An editor closes the
/// connection of such a request.
fn answer_lost(output: &Output, message: &Value, plain: &str, cause: &str) {
    if request_id(message).is_some_and(|id| !output.is_expected(id)) {
        return;
    }
    answer_error(output, message, &lost_answer(message, plain, cause));
}

/// Answers a message that no tool may get. `write` is [`Output::send`] when
/// the output expects the answer, and [`Output::write`] else.
fn refuse(refusal: &Refusal, write: impl Fn(&Value)) {
    eprintln!("assemblash mcp: {}", refusal.reason);
    if let Some(answer) = refusal.answer() {
        write(&answer);
    }
}

/// Answers a request that could not be delivered. A notification has no
/// answer to give.
fn answer_error(output: &Output, message: &Value, reason: &str) {
    eprintln!("assemblash mcp: {reason}");
    if let Some(id) = request_id(message) {
        output.send(&error_for(id, reason));
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use std::path::PathBuf;

    use super::*;

    /// Only a call that can have changed something gets the text for it.
    #[test]
    fn a_lost_answer_says_to_send_again_only_when_that_is_safe() {
        let message = |method: &str, tool: &str| json!({ "jsonrpc": "2.0", "id": 1, "method": method, "params": { "name": tool } });
        for tool in [
            "move_layer",
            "export_document",
            "delete_project",
            "future_tool",
        ] {
            let text = lost_answer(&message("tools/call", tool), "plain", "The cause");
            assert!(text.starts_with("The cause. It is not known"), "{text}");
            assert!(!text.contains("plain"), "{text}");
        }
        for (method, tool) in [
            ("tools/call", "get_document_state"),
            ("tools/call", "open_project"),
            ("tools/list", ""),
            ("ping", ""),
            ("initialize", ""),
        ] {
            let text = lost_answer(&message(method, tool), "plain", "The cause");
            assert_eq!(text, "plain", "{method} {tool}");
        }
    }

    /// The client stopped the request, so nothing is said about it later.
    #[test]
    fn a_cancelled_request_is_not_expected_any_more() {
        let output = Output::new();
        let request = |id: Value| json!({ "id": id, "method": "tools/call", "params": { "name": "move_layer" } });
        output.expect_answer(&request(json!(1)));
        output.expect_answer(&request(json!("1")));
        output.expect_answer(&json!({ "method": "notifications/initialized" }));
        output.cancelled(&json!(1));
        output.cancelled(&json!(9));
        output.cancelled(&Value::Null);
        assert!(!output.is_expected(&json!(1)));
        assert!(output.is_expected(&json!("1")));
        // An answer that the server had sent before still goes out.
        assert!(output.claim(&json!(1)));
        assert!(!output.claim(&json!(9)));
    }

    /// The first one that answers a request takes it.
    #[test]
    fn a_request_gets_one_answer() {
        let output = Output::new();
        let expect = |id: Value| output.expect_answer(&json!({ "id": id, "method": "ping" }));
        // A number and a text with the same characters are two requests.
        expect(json!(1));
        expect(json!("1"));
        assert!(output.claim(&json!(1)));
        assert!(!output.claim(&json!(1)));
        assert!(output.claim(&json!("1")));
        assert!(!output.claim(&json!("1")));
        // The client can use an id again after its answer.
        expect(json!(1));
        assert!(output.claim(&json!(1)));
        // Nobody can say which request an answer without an id is for.
        assert!(output.claim(&Value::Null));
        // A replay of the relay, which no client asked for.
        assert!(!output.claim(&json!("assemblash-relay-replay-1")));
    }

    /// The relay answered in the place of the local server, which is late.
    #[test]
    fn a_server_that_has_gone_answers_no_request() {
        let output = Output::new();
        let (first, second) = (output.for_local(), output.for_local());
        let request = json!({ "id": 1, "method": "ping" });
        output.expect_answer(&request);
        first.fail_pending();
        assert!(!first.claim(&json!(1)));
        // The client uses the id again, for the next target.
        output.expect_answer(&request);
        assert!(!first.claim(&json!(1)));
        assert!(second.claim(&json!(1)));
        output.expect_answer(&request);
        assert!(output.claim(&json!(1)));
    }

    #[test]
    fn a_stream_that_ends_before_the_answer_is_not_an_answer() {
        let id = json!(7);
        let stream = "data: {\"jsonrpc\":\"2.0\",\"method\":\"notifications/progress\"}\n\n";
        let answers = read_answers(stream.as_bytes(), true, Some(&id));
        assert_eq!(answers.len(), 1);
        assert!(!answered(&answers, Some(&id)));

        let complete = format!(
            "{stream}data: {{\"jsonrpc\":\"2.0\",\"id\":7,\"result\":{{}}}}\n\ndata: ignored\n"
        );
        let answers = read_answers(complete.as_bytes(), true, Some(&id));
        assert!(answered(&answers, Some(&id)));
    }

    #[test]
    fn a_json_body_is_read_whole() {
        let id = json!("a");
        let body = r#"{"jsonrpc":"2.0","id":"a","result":{"ok":true}}"#;
        let answers = read_answers(body.as_bytes(), false, Some(&id));
        assert!(answered(&answers, Some(&id)));
        // A notification needs no answer.
        assert!(answered(&[], None));
    }

    #[test]
    fn unanswered_local_requests_are_answered_with_an_error_once() {
        let output = Output::new();
        for id in [1, 2] {
            output.expect_answer(&json!({ "id": id, "method": "ping" }));
        }
        // The server answered request 1.
        if let Ok(mut pending) = output.pending.lock() {
            pending.remove(&json!(1).to_string());
        }
        let left: Vec<String> = output.pending.lock().unwrap().keys().cloned().collect();
        assert_eq!(left, [json!(2).to_string()]);
        output.fail_pending();
        assert!(output.pending.lock().unwrap().is_empty());
    }

    #[test]
    fn guides_are_not_sent_to_an_editor_that_ignores_them() {
        let call = |arguments: Value| {
            json!({
                "jsonrpc": "2.0", "id": 1, "method": "tools/call",
                "params": { "name": "update_canvas", "arguments": arguments }
            })
        };
        let guides = call(json!({ "project": "poster", "guides": [] }));
        for old in ["1.17.4", "1.9.12", "0.9.0", "unknown", ""] {
            let reason = needs_newer_editor(&guides, old);
            assert!(reason.is_some_and(|text| text.contains("1.17.5")), "{old}");
        }
        for new in ["1.17.5", "1.17.10", "1.18.0", "2.0.0"] {
            assert_eq!(needs_newer_editor(&guides, new), None, "{new}");
        }
        for tool in ["update_canvas", "apply_operations"] {
            let mut checked = call(json!({ "project": "poster", "expectedRevision": "1-a" }));
            checked["params"]["name"] = json!(tool);
            let reason = needs_newer_editor(&checked, "1.17.4");
            assert!(reason.is_some_and(|text| text.contains("expectedRevision needs 1.17.5")));
            assert_eq!(needs_newer_editor(&checked, "1.17.5"), None);
        }
        // From 1.17.7. `null` is not "no check": the editor would ignore it.
        for (tool, argument) in [
            ("undo", "expectedTransaction"),
            ("redo", "expectedTransaction"),
            ("add_chart_layer", "expectedRevision"),
            ("add_table_layer", "expectedRevision"),
            ("add_qr_layer", "expectedRevision"),
            ("regenerate_layer", "expectedRevision"),
        ] {
            for value in [json!("x"), Value::Null] {
                let mut checked = call(json!({ argument: value }));
                checked["params"]["name"] = json!(tool);
                let reason = needs_newer_editor(&checked, "1.17.6");
                assert!(reason.is_some_and(|text| text.contains("1.17.7")), "{tool}");
                assert_eq!(needs_newer_editor(&checked, "1.17.7"), None);
            }
            let mut plain = call(json!({}));
            plain["params"]["name"] = json!(tool);
            assert_eq!(needs_newer_editor(&plain, "1.17.6"), None);
        }
        let mut remove = call(json!({ "change": { "action": "removeUnchanged" } }));
        remove["params"]["name"] = json!("change_pages");
        assert!(needs_newer_editor(&remove, "1.17.6").is_some());
        remove["params"]["arguments"]["change"]["action"] = json!("remove");
        assert_eq!(needs_newer_editor(&remove, "1.17.6"), None);
        remove["params"]["arguments"]["change"]["expectedRevision"] = json!("1-a");
        assert!(needs_newer_editor(&remove, "1.17.6").is_some());
        let width = call(json!({ "project": "poster", "width": 100 }));
        assert_eq!(needs_newer_editor(&width, "1.17.4"), None);
        assert_eq!(
            needs_newer_editor(&json!({ "method": "ping" }), "1.0.0"),
            None
        );
    }

    /// Before 1.17.10, a fill of two slots was two steps, and a page set could
    /// hold a page that was removed.
    #[test]
    fn a_call_that_an_older_editor_does_in_another_way_is_not_sent_to_it() {
        let call = |tool: &str, arguments: Value| {
            json!({
                "jsonrpc": "2.0", "id": 1, "method": "tools/call",
                "params": { "name": tool, "arguments": arguments }
            })
        };
        let two = json!({ "a": "1", "b": "2" });
        for message in [
            call("fill_template", json!({ "project": "p", "values": two })),
            call("fill_template", json!({ "values": two, "dryRun": true })),
            call(
                "export_document",
                json!({ "project": "p", "pages": "deck" }),
            ),
        ] {
            for old in ["1.17.9", "1.17.0", "1.9.12", "unknown"] {
                let reason = needs_newer_editor(&message, old).unwrap();
                assert!(reason.contains("1.17.10 or newer"), "{reason}");
                assert!(reason.contains("Nothing was changed"), "{reason}");
            }
            for new in ["1.17.10", "1.17.11", "1.18.0", "2.0.0"] {
                assert_eq!(needs_newer_editor(&message, new), None, "{new}");
            }
        }
        for message in [
            call(
                "fill_template",
                json!({ "values": { "a": "1" }, "expectedVersion": 3 }),
            ),
            call("fill_template", json!({ "values": {} })),
            call("export_document", json!({ "project": "p", "pages": null })),
            call(
                "export_document",
                json!({ "project": "p", "pageNumbers": "1,3" }),
            ),
        ] {
            assert_eq!(needs_newer_editor(&message, "1.17.9"), None, "{message}");
        }
    }

    #[test]
    fn a_guard_that_an_older_editor_ignores_is_not_sent_to_it() {
        let call = |tool: &str, arguments: Value| {
            json!({
                "jsonrpc": "2.0", "id": 1, "method": "tools/call",
                "params": { "name": tool, "arguments": arguments }
            })
        };
        let remove = json!({ "action": "remove", "pageId": "p" });
        let mut nested = remove.clone();
        nested["dryRun"] = json!(true);
        for (tool, arguments, hint) in [
            ("delete_project", json!({ "dryRun": true }), "no dry run"),
            ("delete_project", json!({ "expectedVersion": 1 }), "version"),
            ("export_document", json!({ "dry_run": true }), "no dry run"),
            // From 1.17.9, the editor refuses the calls above, but not these.
            ("open_project", json!({ "dryRun": true }), "no dry run"),
            (
                "export_document",
                json!({ "expectedVersion": 1 }),
                "does not check",
            ),
            (
                "move_layer",
                json!({ "expectedRevision": "1-a" }),
                "does not check",
            ),
            ("undo", json!({ "dryrun": true }), "`dryRun`"),
            (
                "undo",
                json!({ "expected_version": 1 }),
                "`expectedVersion`",
            ),
            (
                "change_pages",
                json!({ "change": nested }),
                "beside `change`",
            ),
            (
                "change_pages",
                json!({ "change": remove, "dry_run": true }),
                "`dryRun`",
            ),
        ] {
            let message = call(tool, arguments);
            for old in ["1.17.10", "1.17.8", "1.17.0", "1.9.12", "unknown"] {
                let reason = needs_newer_editor(&message, old).unwrap();
                assert!(reason.contains("Nothing was changed"), "{reason}");
                assert!(reason.contains(hint), "{reason}");
                // A newer editor refuses the call too.
                assert!(!reason.contains("newer"), "{reason}");
            }
            // From 1.17.11, the editor refuses the call itself.
            assert_eq!(needs_newer_editor(&message, "1.17.11"), None);
            assert_eq!(needs_newer_editor(&message, "1.18.0"), None);
        }
        for (tool, arguments) in [
            ("delete_project", json!({ "project": "a", "dryRun": false })),
            ("undo", json!({ "dryRun": true, "expectedVersion": 1 })),
            ("change_pages", json!({ "change": remove, "dryRun": true })),
            ("list_pages", json!({ "dryRun": true })),
            ("no_such_tool", json!({ "dryRun": true })),
        ] {
            assert_eq!(needs_newer_editor(&call(tool, arguments), "1.17.8"), None);
        }
    }

    /// An editor that answers the workspace check with one root after the
    /// other, and gives a session. Answers what it was asked.
    fn editor(roots: Vec<PathBuf>) -> (String, mpsc::Receiver<String>) {
        let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
        let base = format!("http://{}", listener.local_addr().unwrap());
        let (send, asked) = mpsc::channel();
        std::thread::spawn(move || {
            let mut roots = roots.into_iter();
            for stream in listener.incoming() {
                let mut stream = stream.unwrap();
                let mut reader = BufReader::new(stream.try_clone().unwrap());
                let (mut head, mut length) = (String::new(), 0);
                loop {
                    let mut line = String::new();
                    reader.read_line(&mut line).unwrap();
                    if let Some(value) = line.to_lowercase().strip_prefix("content-length:") {
                        length = value.trim().parse().unwrap();
                    }
                    if line.trim().is_empty() {
                        break;
                    }
                    head.push_str(&line);
                }
                let mut body = vec![0; length];
                std::io::Read::read_exact(&mut reader, &mut body).unwrap();
                let answer = if head.starts_with("GET") {
                    json!({ "workspace": roots.next().unwrap() })
                } else {
                    let message: Value = serde_json::from_slice(&body).unwrap();
                    let _ = send.send(message["method"].as_str().unwrap().to_owned());
                    json!({ "jsonrpc": "2.0", "id": message["id"], "result": {} })
                }
                .to_string();
                let _ = write!(
                    stream,
                    "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nMcp-Session-Id: s\r\n\
                     Content-Length: {}\r\nConnection: close\r\n\r\n{answer}",
                    answer.len()
                );
            }
        });
        (base, asked)
    }

    #[test]
    fn no_message_goes_out_without_a_session_in_the_own_workspace() {
        let (own, other) = (tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap());
        let (own, other) = (own.path().to_path_buf(), other.path().to_path_buf());
        let initialize = json!({ "jsonrpc": "2.0", "id": 1, "method": "initialize" });
        let call = json!({ "jsonrpc": "2.0", "id": 2, "method": "tools/call" });
        let remote = |roots: &[&PathBuf]| {
            let (base, asked) = editor(roots.iter().map(|root| (*root).clone()).collect());
            let version = env!("CARGO_PKG_VERSION").to_owned();
            let remote = Remote::new(base, 1, version, None, Folder::open(&own));
            remote.set_initialize(&initialize);
            (remote, asked)
        };
        let output = Output::new();

        // The editor of another workspace: it hears nothing.
        let (replaced, asked) = remote(&[&other, &other]);
        assert!(replaced.start_session(&initialize, &output, false).is_err());
        assert!(replaced.is_replaced() && replaced.session().is_none());
        replaced.post(&call, &output);
        assert_eq!(asked.try_iter().count(), 0);

        // The editor is replaced while it answers: the session is not kept.
        let (replaced, asked) = remote(&[&own, &other, &other]);
        assert!(replaced.start_session(&initialize, &output, true).is_err());
        assert!(replaced.is_replaced() && replaced.session().is_none());
        replaced.post(&call, &output);
        assert_eq!(asked.try_iter().collect::<Vec<_>>(), ["initialize"]);

        // The own editor, with no session yet: it gets one before the call.
        let (right, asked) = remote(&[&own, &own]);
        right.post(&call, &output);
        assert!(right.session().is_some());
        assert_eq!(
            asked.try_iter().collect::<Vec<_>>(),
            ["initialize", "notifications/initialized", "tools/call"]
        );
    }

    #[test]
    fn the_token_is_not_in_debug_output() {
        let remote = Remote::new(
            "http://127.0.0.1:1".to_owned(),
            1,
            "1.0.0".to_owned(),
            Some("relay-secret".to_owned()),
            Folder::open(std::path::Path::new("")),
        );
        let printed = format!("{remote:?}");
        assert!(!printed.contains("relay-secret"), "{printed}");
    }
}
