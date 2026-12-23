//! Workspace changes for `GET /api/events`.
//!
//! The journal remains authoritative. Writers publish small summaries after
//! a successful commit, while they still hold the project's lock. Subscribers
//! never take a project lock. Each one has a cursor into the same bounded log.

use std::collections::{BTreeMap, VecDeque};
use std::convert::Infallible;
use std::sync::{Arc, Mutex, MutexGuard};
use std::time::Duration;

use assemblash_core::history::{Actor, EntryKind};
use assemblash_core::pages::PagesError;
use assemblash_core::{IdSource, LayerId, Session, UlidIdSource};
use axum::extract::{Extension, FromRequestParts, State};
use axum::http::{header, request::Parts, HeaderMap};
use axum::response::sse::{Event, KeepAlive, Sse};
use axum::response::IntoResponse;
use axum::Json;
use schemars::JsonSchema;
use serde::Serialize;
use tokio::sync::watch;

use crate::pages::StepInfo;
use crate::AppState;

const REPLAY_EVENTS: usize = 256;
const REPLAY_BYTES: usize = 1024 * 1024;
const RECENT_EDITS: usize = 50;
const AGENT_LIMIT: usize = 64;
const LABEL_BYTES: usize = 96;
const LAYER_LIMIT: usize = 24;
const ID_BYTES: usize = 128;

/// One server-sent event. Ignore unknown types and fields.
#[derive(Debug, Serialize, JsonSchema)]
#[serde(
    tag = "type",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
enum ServerEvent {
    /// Replace local activity and presence. Read open documents again.
    Snapshot {
        agents: Vec<Agent>,
        /// Recent edits since startup, oldest first.
        activity: Vec<Activity>,
    },
    /// A successful journal write, including undo and redo.
    Project { activity: Box<Activity> },
    /// Replace the list of connected agents and their active tools.
    Agents { agents: Vec<Agent> },
    /// An asset import can change the document without changing its version.
    Assets {
        project: String,
        document_id: String,
        version: u64,
    },
    /// Refresh the project list, activity and font information.
    Workspace,
}

/// A connected MCP client. Use names for display only.
#[derive(Debug, Serialize, JsonSchema)]
struct Agent {
    name: String,
    /// The most recent tool that is still running.
    #[serde(skip_serializing_if = "Option::is_none")]
    tool: Option<String>,
}

/// A transport label. It does not grant permissions.
#[derive(Debug, Clone, Copy, Serialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub(crate) enum Source {
    Http,
    Cli,
    Mcp,
}

impl<S: Send + Sync> FromRequestParts<S> for Source {
    type Rejection = Infallible;

    async fn from_request_parts(parts: &mut Parts, _: &S) -> Result<Self, Infallible> {
        Ok(match parts.headers.get("x-assemblash-client") {
            Some(value) if value == "cli" => Self::Cli,
            _ => Self::Http,
        })
    }
}

/// A journal summary. It omits operation arguments and document contents.
#[derive(Debug, Clone, Serialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
struct Activity {
    project: String,
    document_id: String,
    /// The document version after the write. Undo can decrease it.
    version: u64,
    /// The number of journal entries after the write, including undo and redo.
    sequence: usize,
    transaction: String,
    actor: Actor,
    source: Source,
    /// The operation name, batch, undo or redo.
    operation: &'static str,
    created: Vec<String>,
    changed: Vec<String>,
    removed: Vec<String>,
    /// Time after the commit in Unix milliseconds. Zero means the clock was unavailable.
    committed_at: u64,
    /// Milliseconds since the Unix epoch.
    #[serde(skip_serializing_if = "Option::is_none")]
    recorded_at: Option<u64>,
}

/// The id that a client gave its write in `x-assemblash-request`, if any.
///
/// A client whose connection breaks gets no answer, so it does not know the
/// transaction of its own change. The server keeps the newest ids in memory
/// of each project. A reader that names the id in `x-assemblash-find` gets it
/// in [`crate::pages::StepInfo::request`]. No other reader sees it: another
/// client that knew the id could send it again, and its step would look like
/// the lost one. An id is not written to the project.
#[derive(Debug, Clone)]
pub(crate) struct RequestId(Option<String>);

impl RequestId {
    pub(crate) fn into_text(self) -> Option<String> {
        self.0
    }
}

/// How many request ids the server keeps for each project.
const RECENT_REQUESTS: usize = 10_000;

/// How many ids one reader can look for.
const FIND_LIMIT: usize = 100;

/// The ids that a reader looks for, from `x-assemblash-find`: separated with
/// commas.
#[derive(Debug, Clone, Default)]
pub(crate) struct FindRequests(Vec<String>);

fn usable_id(id: &str) -> bool {
    (1..=64).contains(&id.len()) && id.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

impl<S: Send + Sync> FromRequestParts<S> for FindRequests {
    type Rejection = Infallible;

    async fn from_request_parts(parts: &mut Parts, _: &S) -> Result<Self, Infallible> {
        let ids = parts
            .headers
            .get("x-assemblash-find")
            .and_then(|value| value.to_str().ok())
            .unwrap_or_default();
        Ok(Self(
            ids.split(',')
                .map(str::trim)
                .filter(|id| usable_id(id))
                .take(FIND_LIMIT)
                .map(str::to_owned)
                .collect(),
        ))
    }
}

impl<S: Send + Sync> FromRequestParts<S> for RequestId {
    type Rejection = Infallible;

    async fn from_request_parts(parts: &mut Parts, _: &S) -> Result<Self, Infallible> {
        Ok(Self(
            parts
                .headers
                .get("x-assemblash-request")
                .and_then(|value| value.to_str().ok())
                .filter(|id| usable_id(id))
                .map(str::to_owned),
        ))
    }
}

/// Keep the prefix on a UTF-8 boundary. Remove control characters from
/// untrusted client and actor labels, including direction overrides.
pub(crate) fn label(value: &str) -> String {
    value[..value.floor_char_boundary(LABEL_BYTES)]
        .chars()
        .filter(|c| {
            !c.is_control() && !matches!(c, '\u{202a}'..='\u{202e}' | '\u{2066}'..='\u{2069}')
        })
        .collect::<String>()
        .trim()
        .to_owned()
}

fn layer_ids(layers: &[LayerId]) -> Vec<String> {
    // IDs in imported documents can be longer than a generated ULID. Never
    // truncate an ID into the name of a different layer.
    layers
        .iter()
        .take(LAYER_LIMIT)
        .map(LayerId::as_str)
        .filter(|id| id.len() <= ID_BYTES)
        .map(str::to_owned)
        .collect()
}

impl Activity {
    fn latest(project: &str, session: &Session, source: Source) -> Option<Self> {
        let committed_at = crate::api::now_millis().unwrap_or_default();
        let entries = session.history().entries();
        let entry = entries.last()?;
        let document_id = session.document().id.as_str();
        let transaction = entry.transaction.as_str();
        if [project, document_id, transaction]
            .iter()
            .any(|id| id.len() > ID_BYTES)
        {
            return None;
        }
        let (operation, outcome) = match &entry.kind {
            EntryKind::Applied { operation, outcome } => (operation.name(), Some(outcome)),
            EntryKind::BatchApplied { outcome, .. } => ("batch", Some(outcome)),
            EntryKind::Undone { .. } => ("undo", None),
            EntryKind::Redone { .. } => ("redo", None),
            _ => return None,
        };
        Some(Self {
            project: project.to_owned(),
            document_id: document_id.to_owned(),
            version: session.version(),
            sequence: entries.len(),
            transaction: transaction.to_owned(),
            actor: Actor {
                kind: entry.actor.kind,
                detail: entry
                    .actor
                    .detail
                    .as_deref()
                    .map(label)
                    .filter(|s| !s.is_empty()),
            },
            source,
            operation,
            created: outcome.map(|o| layer_ids(&o.created)).unwrap_or_default(),
            changed: outcome.map(|o| layer_ids(&o.changed)).unwrap_or_default(),
            removed: outcome.map(|o| layer_ids(&o.removed)).unwrap_or_default(),
            committed_at,
            recorded_at: entry.recorded_at,
        })
    }
}

/// The JSON Schema for the data field of each event.
pub fn event_schema_json() -> String {
    let mut schema = serde_json::to_string_pretty(&schemars::schema_for!(ServerEvent))
        .unwrap_or_else(|_| "{}".to_owned());
    schema.push('\n');
    schema
}

/// Generate the companion declarations with the same emitter as operations.
pub fn event_types() -> String {
    let declarations = assemblash_core::typescript::declarations_with_command(
        &event_schema_json(),
        "ServerEvent",
        "Assemblash workspace events.",
        "cargo run -p assemblash-server --example generate-event-schema",
    );
    format!("{}\n", declarations.trim_end())
}

/// Only current connections and in-flight calls occupy this map. The log
/// retains a bounded summary when their status changes.
#[derive(Debug)]
struct Connected {
    name: String,
    tools: BTreeMap<u64, String>,
}

#[derive(Debug, Default)]
struct Log {
    serial: u64,
    /// Consecutive entries ending at serial. The first cursor is serial - len.
    replay: VecDeque<Arc<str>>,
    bytes: usize,
    /// Keep the event serial even after the replay frame expires. Journal
    /// positions alone cannot distinguish two projects with the same name.
    activity: VecDeque<(u64, Activity)>,
    connected: BTreeMap<u64, Connected>,
}

impl Log {
    fn agents(&self) -> Vec<Agent> {
        self.connected
            .values()
            .take(AGENT_LIMIT)
            .map(|client| Agent {
                name: client.name.clone(),
                tool: client.tools.last_key_value().map(|(_, tool)| tool.clone()),
            })
            .collect()
    }

    fn snapshot(&self) -> ServerEvent {
        ServerEvent::Snapshot {
            agents: self.agents(),
            activity: self.activity.iter().map(|(_, edit)| edit.clone()).collect(),
        }
    }

    fn append(&mut self, event: ServerEvent) {
        let data =
            serde_json::to_string(&event).unwrap_or_else(|_| r#"{"type":"workspace"}"#.to_owned());
        self.serial += 1;
        if let ServerEvent::Project { activity } = event {
            if self.activity.len() == RECENT_EDITS {
                self.activity.pop_front();
            }
            self.activity.push_back((self.serial, *activity));
        }
        self.bytes += data.len();
        self.replay.push_back(Arc::from(data));
        while self.replay.len() > REPLAY_EVENTS || self.bytes > REPLAY_BYTES {
            if let Some(old) = self.replay.pop_front() {
                self.bytes -= old.len();
            }
        }
    }

    fn next(&self, after: Option<u64>) -> Option<(u64, Payload)> {
        let first = self.serial - self.replay.len() as u64;
        match after {
            Some(cursor) if cursor == self.serial => None,
            Some(cursor) if (first..self.serial).contains(&cursor) => {
                let offset = (cursor - first) as usize;
                Some((cursor + 1, Payload::Replay(self.replay[offset].clone())))
            }
            // A new connection, a restart, or a lagging reader. The snapshot
            // and its cursor come from a single lock acquisition.
            _ => Some((self.serial, Payload::Snapshot(self.snapshot()))),
        }
    }
}

enum Payload {
    Snapshot(ServerEvent),
    Replay(Arc<str>),
}

/// Readers have no queue. A watch notification only wakes them. All events
/// since the last read are still in the log, or the cursor forces a reset.
#[derive(Debug)]
pub(crate) struct EventHub {
    instance: String,
    /// Transactions with the request id of their write, oldest first.
    requests: Mutex<BTreeMap<String, VecDeque<(String, String)>>>,
    log: Mutex<Log>,
    wake: watch::Sender<()>,
}

impl Default for EventHub {
    fn default() -> Self {
        Self {
            instance: UlidIdSource.next_raw(),
            requests: Mutex::default(),
            log: Mutex::default(),
            wake: watch::channel(()).0,
        }
    }
}

impl EventHub {
    fn log(&self) -> MutexGuard<'_, Log> {
        self.log.lock().unwrap_or_else(|poison| poison.into_inner())
    }

    /// Call it before the project lock is released: a client that reads the
    /// step after that must find the id.
    pub(crate) fn note_request(&self, project: &str, request: &RequestId, transaction: &str) {
        let Some(request) = &request.0 else { return };
        let mut projects = self.requests.lock().unwrap_or_else(|p| p.into_inner());
        let requests = projects.entry(project.to_owned()).or_default();
        if requests.len() == RECENT_REQUESTS {
            requests.pop_front();
        }
        requests.push_back((transaction.to_owned(), request.clone()));
    }

    /// The request id of the write that made a transaction.
    pub(crate) fn request_of(&self, project: &str, transaction: &str) -> Option<String> {
        let projects = self.requests.lock().unwrap_or_else(|p| p.into_inner());
        projects
            .get(project)?
            .iter()
            .rev()
            .find(|(known, _)| known == transaction)
            .map(|(_, request)| request.clone())
    }

    fn publish(&self, event: ServerEvent) {
        self.log().append(event);
        self.wake.send_replace(());
    }

    /// Read before the filesystem operation, without holding the log lock
    /// across filesystem or index work.
    pub(crate) fn relocation_marker(&self) -> u64 {
        self.log().serial
    }

    /// A new project can reuse the old directory name as soon as the
    /// filesystem operation succeeds. Leave its later edits in place.
    pub(crate) fn relocate(&self, project: &str, to: Option<&str>, through: u64) {
        {
            let mut projects = self.requests.lock().unwrap_or_else(|p| p.into_inner());
            if let (Some(ids), Some(to)) = (projects.remove(project), to) {
                projects.insert(to.to_owned(), ids);
            }
        }
        self.log().activity.retain_mut(|(serial, edit)| {
            if *serial > through || edit.project != project {
                return true;
            }
            if let Some(name) = to {
                name.clone_into(&mut edit.project);
                return true;
            }
            false
        });
    }

    /// The next event ID also provides a local key for each live session
    /// and call. It never contains an MCP session ID or a token.
    fn presence(&self, update: impl FnOnce(&mut BTreeMap<u64, Connected>, u64)) -> u64 {
        let mut log = self.log();
        let key = log.serial + 1;
        update(&mut log.connected, key);
        let agents = log.agents();
        log.append(ServerEvent::Agents { agents });
        drop(log);
        self.wake.send_replace(());
        key
    }

    fn cursor(&self, headers: &HeaderMap) -> Option<u64> {
        let id = headers.get("last-event-id")?.to_str().ok()?;
        let (instance, serial) = id.split_once('.')?;
        if instance != self.instance {
            return None;
        }
        serial.parse().ok()
    }
}

impl AppState {
    /// Publish the last journal entry after a successful MCP write. Keep
    /// the project lock until this call returns to preserve commit order.
    pub fn notify_project(&self, project: &str, session: &Session) {
        self.notify_write(project, session, Source::Mcp);
    }

    pub(crate) fn notify_write(&self, project: &str, session: &Session, source: Source) {
        if let Some(activity) = Activity::latest(project, session, source) {
            self.events().publish(ServerEvent::Project {
                activity: Box::new(activity),
            });
        } else {
            self.notify_workspace();
        }
    }

    /// Adds the request ids that the reader looks for to steps.
    pub(crate) fn name_requests<'a>(
        &self,
        project: &str,
        find: &FindRequests,
        steps: impl IntoIterator<Item = &'a mut StepInfo>,
    ) {
        if find.0.is_empty() {
            return;
        }
        for step in steps {
            step.request = self
                .events()
                .request_of(project, &step.transaction)
                .filter(|id| find.0.contains(id));
        }
    }

    /// The refusal of a changed step, with the step that is next.
    pub(crate) fn step_refusal(&self, error: PagesError) -> crate::ApiError {
        let message = error.to_string();
        match error {
            PagesError::StepChanged { expected, actual } => {
                let actual = actual.map(|step| StepInfo::from(*step));
                crate::ApiError::step_changed(message, &expected, actual.as_ref())
            }
            error => error.into(),
        }
    }

    /// Report a successful import. Asset registration does not write a
    /// journal entry or advance the document version.
    pub fn notify_assets(&self, project: &str, session: &Session) {
        let document_id = session.document().id.as_str();
        if project.len() <= ID_BYTES && document_id.len() <= ID_BYTES {
            self.events().publish(ServerEvent::Assets {
                project: project.to_owned(),
                document_id: document_id.to_owned(),
                version: session.version(),
            });
        } else {
            self.notify_workspace();
        }
    }

    /// Invalidate workspace lists after a change outside a project journal.
    pub fn notify_workspace(&self) {
        self.events().publish(ServerEvent::Workspace);
    }

    /// Register an initialized MCP client until its last handle is dropped.
    pub fn connect_agent(&self, name: &str) -> AgentConnection {
        let mut name = label(name);
        if name.is_empty() {
            name = "MCP".to_owned();
        }
        let hub = self.events().clone();
        let id = hub.presence(|connected, id| {
            connected.insert(
                id,
                Connected {
                    name: name.clone(),
                    tools: BTreeMap::new(),
                },
            );
        });
        AgentConnection(Arc::new(Registration { hub, id, name }))
    }
}

#[derive(Debug)]
struct Registration {
    hub: Arc<EventHub>,
    id: u64,
    name: String,
}

impl Drop for Registration {
    fn drop(&mut self) {
        self.hub.presence(|connected, _| {
            connected.remove(&self.id);
        });
    }
}

/// A live MCP session. Cloning the handle does not add another agent.
#[derive(Debug, Clone)]
#[must_use]
pub struct AgentConnection(Arc<Registration>);

impl AgentConnection {
    /// The bounded display name shared by presence and the journal actor.
    pub fn name(&self) -> &str {
        &self.0.name
    }

    /// Show a tool until the call completes, fails or is cancelled.
    pub fn start_tool(&self, name: &str) -> AgentTool {
        let id = self.0.hub.presence(|connected, id| {
            if let Some(client) = connected.get_mut(&self.0.id) {
                client.tools.insert(id, label(name));
            }
        });
        AgentTool {
            connection: self.clone(),
            id,
        }
    }
}

/// One active invocation. Concurrent calls can finish in either order.
#[derive(Debug)]
#[must_use]
pub struct AgentTool {
    connection: AgentConnection,
    id: u64,
}

impl Drop for AgentTool {
    fn drop(&mut self) {
        let registration = &self.connection.0;
        registration.hub.presence(|connected, _| {
            if let Some(client) = connected.get_mut(&registration.id) {
                client.tools.remove(&self.id);
            }
        });
    }
}

/// One cursor per HTTP response. No task or channel survives disconnect.
struct Cursor {
    hub: Arc<EventHub>,
    changes: watch::Receiver<()>,
    stop: watch::Receiver<bool>,
    after: Option<u64>,
    first: bool,
}

impl Cursor {
    async fn read(mut self) -> Option<(Result<Event, axum::Error>, Self)> {
        loop {
            if *self.stop.borrow() {
                return None;
            }
            let next = self.hub.log().next(self.after);
            if let Some((serial, payload)) = next {
                self.after = Some(serial);
                let mut event = Event::default().id(format!("{}.{serial}", self.hub.instance));
                if self.first {
                    event = event.retry(Duration::from_secs(1));
                    self.first = false;
                }
                let frame = match payload {
                    Payload::Snapshot(snapshot) => event.json_data(snapshot),
                    Payload::Replay(data) => Ok(event.data(data)),
                };
                return Some((frame, self));
            }
            // Subscribed before checking the log. A write between the read
            // and this await makes changed() ready immediately.
            tokio::select! {
                _ = self.stop.changed() => return None,
                _ = self.changes.changed() => {}
            }
        }
    }
}

pub(crate) async fn stream(
    State(state): State<AppState>,
    Extension(stop): Extension<Arc<watch::Sender<bool>>>,
    headers: HeaderMap,
) -> impl IntoResponse {
    let hub = state.events();
    let cursor = Cursor {
        hub: hub.clone(),
        changes: hub.wake.subscribe(),
        stop: stop.subscribe(),
        after: hub.cursor(&headers),
        first: true,
    };
    let stream = futures_util::stream::unfold(cursor, Cursor::read);
    (
        [
            ("cache-control", "no-store, no-transform"),
            ("x-accel-buffering", "no"),
        ],
        Sse::new(stream).keep_alive(KeepAlive::default()),
    )
}

pub(crate) async fn activity(State(state): State<AppState>) -> impl IntoResponse {
    let snapshot = state.events().log().snapshot();
    ([(header::CACHE_CONTROL, "no-store")], Json(snapshot))
}

pub(crate) async fn schema() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "application/schema+json")],
        event_schema_json(),
    )
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

    use super::*;
    use assemblash_core::{ActorKind, Workspace};
    use serde_json::{json, Value};

    #[test]
    fn replay_keeps_only_the_last_256_frames_and_recovers_lagging_cursors() {
        let mut log = Log::default();
        for _ in 0..1000 {
            log.append(ServerEvent::Workspace);
        }
        assert_eq!(log.replay.len(), 256);
        assert_eq!(log.bytes, 256 * r#"{"type":"workspace"}"#.len());
        assert!(matches!(
            log.next(Some(744)),
            Some((745, Payload::Replay(_)))
        ));
        assert!(matches!(
            log.next(Some(999)),
            Some((1000, Payload::Replay(_)))
        ));
        assert!(log.next(Some(1000)).is_none());
        for cursor in [None, Some(743), Some(1001), Some(u64::MAX)] {
            assert!(matches!(
                log.next(cursor),
                Some((1000, Payload::Snapshot(_)))
            ));
        }
    }

    #[test]
    fn large_frames_hit_the_byte_limit_before_the_count_limit() {
        let mut log = Log::default();
        for _ in 0..300 {
            let agents = (0..64)
                .map(|_| Agent {
                    name: "a".repeat(96),
                    tool: Some("t".repeat(96)),
                })
                .collect();
            log.append(ServerEvent::Agents { agents });
            assert!(log.bytes <= 1024 * 1024);
        }
        let size = log.replay[0].len();
        assert_eq!(log.replay.len(), 1024 * 1024 / size);
        assert_eq!(log.bytes, log.replay.len() * size);
        assert!(matches!(
            log.next(Some(100)),
            Some((300, Payload::Snapshot(_)))
        ));
    }

    fn edit(document: &str, sequence: usize) -> ServerEvent {
        ServerEvent::Project {
            activity: Box::new(Activity {
                project: "poster".to_owned(),
                document_id: document.to_owned(),
                sequence,
                version: sequence as u64,
                transaction: format!("txn_{sequence}"),
                actor: Actor::new(ActorKind::Human),
                source: Source::Http,
                operation: "updateCanvas",
                created: vec![],
                changed: vec![],
                removed: vec![],
                committed_at: 1,
                recorded_at: None,
            }),
        }
    }

    #[test]
    fn a_reused_project_name_keeps_new_edits_during_rename_or_delete() {
        for destination in [Some("print"), None] {
            let hub = EventHub::default();
            hub.publish(edit("doc_old", 1));
            let before = hub.relocation_marker();
            // The directory name becomes available before relocation runs.
            // Both documents have the same version and journal position.
            hub.publish(edit("doc_new", 1));
            hub.relocate("poster", destination, before);
            let ServerEvent::Snapshot { activity, .. } = hub.log().snapshot() else {
                panic!("expected a snapshot");
            };
            let newest = activity.last().unwrap();
            assert_eq!(newest.document_id, "doc_new");
            assert_eq!(newest.project, "poster");
            if let Some(name) = destination {
                assert_eq!(activity.len(), 2);
                assert_eq!(activity[0].document_id, "doc_old");
                assert_eq!(activity[0].project, name);
            } else {
                assert_eq!(activity.len(), 1);
            }
        }
    }

    #[test]
    fn snapshots_keep_the_latest_fifty_edits_even_when_presence_fills_replay() {
        let hub = EventHub::default();
        for sequence in 1..=100 {
            hub.publish(edit("doc_1", sequence));
        }
        for _ in 0..300 {
            hub.publish(ServerEvent::Agents { agents: vec![] });
        }
        hub.relocate("poster", Some("print"), hub.relocation_marker());
        let ServerEvent::Snapshot { activity, .. } = hub.log().snapshot() else {
            panic!("expected a snapshot");
        };
        assert_eq!(activity.len(), 50);
        assert_eq!(activity[0].sequence, 51);
        assert_eq!(activity[49].sequence, 100);
        assert!(activity.iter().all(|edit| edit.project == "print"));
        hub.relocate("print", None, hub.relocation_marker());
        assert!(hub.log().activity.is_empty());
    }

    #[test]
    fn snapshot_tracks_sessions_and_concurrent_tools_without_retaining_closed_handles() {
        let dir = tempfile::tempdir().unwrap();
        let state = AppState::new(Workspace::open_or_create(dir.path()).unwrap());
        let snapshot = || serde_json::to_value(state.events().log().snapshot()).unwrap();
        let agent = state.connect_agent("  First\r\n\u{202e}");
        let copy = agent.clone();
        let other = state.connect_agent(&"⚙".repeat(80));
        assert_eq!(agent.name(), "First");
        assert_eq!(other.name().len(), 96);
        assert_eq!(snapshot()["agents"].as_array().unwrap().len(), 2);
        let first = agent.start_tool("read");
        let last = copy.start_tool("write");
        assert_eq!(snapshot()["agents"][0]["tool"], "write");
        drop(last);
        assert_eq!(snapshot()["agents"][0]["tool"], "read");
        drop(first);
        drop(agent);
        drop(other);
        assert_eq!(snapshot()["agents"], json!([{"name":"First"}]));
        drop(copy);
        assert_eq!(snapshot()["agents"], json!([]));
        assert!(state.events().log().connected.is_empty());
    }

    #[test]
    fn layer_ids_are_bounded_and_never_partially_copied() {
        let ids = vec![LayerId::new("layer_first"); 80];
        assert_eq!(layer_ids(&ids).len(), 24);
        assert!(layer_ids(&[LayerId::new("x".repeat(129))]).is_empty());
        assert_eq!(label(&format!("{}☃", "x".repeat(95))), "x".repeat(95));
    }

    #[test]
    fn generated_files_match_the_public_event_types() {
        let root = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../../schema");
        for (path, expected) in [
            ("event.schema.json", event_schema_json()),
            ("event.d.ts", event_types()),
        ] {
            let text = std::fs::read_to_string(root.join(path)).unwrap();
            assert_eq!(
                text.replace("\r\n", "\n"),
                expected,
                "run cargo run -p assemblash-server --example generate-event-schema"
            );
        }
    }

    // Independent of the generated files. Regenerating them cannot hide
    // a removed or renamed public event, required field or optional field.
    #[test]
    fn event_contract_only_changes_by_addition() {
        fn fields(schema: &Value, required: &[&str], optional: &[&str]) {
            let keys = schema["required"].as_array().unwrap();
            for name in required.iter().chain(optional) {
                assert!(schema["properties"][name].is_object(), "missing {name}");
                assert_eq!(
                    keys.contains(&json!(name)),
                    required.contains(name),
                    "changed presence of {name}"
                );
            }
        }
        let schema: Value = serde_json::from_str(&event_schema_json()).unwrap();
        let variants = schema["oneOf"].as_array().unwrap();
        for (kind, names) in [
            ("snapshot", &["type", "agents", "activity"][..]),
            ("project", &["type", "activity"]),
            ("agents", &["type", "agents"]),
            ("assets", &["type", "project", "documentId", "version"]),
            ("workspace", &["type"]),
        ] {
            let branch = variants
                .iter()
                .find(|branch| branch["properties"]["type"]["const"] == kind)
                .unwrap_or_else(|| panic!("missing event type {kind}"));
            fields(branch, names, &[]);
        }
        let defs = &schema["$defs"];
        fields(&defs["Agent"], &["name"], &["tool"]);
        fields(&defs["Actor"], &["kind"], &["detail"]);
        fields(
            &defs["Activity"],
            &[
                "project",
                "documentId",
                "version",
                "sequence",
                "transaction",
                "actor",
                "source",
                "operation",
                "created",
                "changed",
                "removed",
                "committedAt",
            ],
            &["recordedAt"],
        );
        for source in ["http", "cli", "mcp"] {
            assert!(defs["Source"]["enum"]
                .as_array()
                .unwrap()
                .contains(&json!(source)));
        }
        for actor in ["human", "agent", "script", "adapter"] {
            assert!(defs["ActorKind"]["oneOf"]
                .as_array()
                .unwrap()
                .iter()
                .any(|v| v["const"] == actor));
        }
    }
}
