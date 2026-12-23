//! One write, one time, also when the request comes two times.
//!
//! When a connection closes before the answer, a browser can send the same
//! `POST` again by itself. The page does not hear of it. The first request is
//! saved, so the version check refuses the second one, and the page reads that
//! its change was not saved.
//!
//! The rule for a write with an id in `x-assemblash-request`: the same address,
//! id and content changes a project at most one time while the server runs, and
//! a success is given only for a change that this project has. So:
//!
//! * a request is known from its arrival. A second one waits for the first;
//! * only a refusal is forgotten: it changed nothing, and takes no place;
//! * each other request stays known, also when it failed inside the server or
//!   its answer is too large or too old to keep. It never runs again;
//! * the first answer is given again while the server has it, the project has
//!   its change, and the reader looks for the same ids: an answer can name the
//!   request of another client. In each other case the answer is
//!   `requestRepeated`, and nothing changes.
//!
//! A write without an id, without a `Content-Length`, or above the limit is
//! not touched.

use std::collections::{HashMap, VecDeque};
use std::sync::{Arc, Mutex, PoisonError};

use axum::body::{Body, Bytes};
use axum::extract::{RawPathParams, Request, State};
use axum::http::{header, HeaderMap, HeaderValue, StatusCode};
use axum::middleware::Next;
use axum::response::{IntoResponse, Response};
use serde::Deserialize;

use assemblash_core::workspace::ProjectId;

use crate::api::now_millis;
use crate::error::ApiError;
use crate::events::RequestId;
use crate::state::{lock_project, AppState};

/// The browser sends its second request at once, so a few answers are enough.
const ANSWERS: usize = 100;
/// The answers together. An answer can have a whole document.
const ANSWER_BYTES: usize = 8 * 1024 * 1024;
/// A larger write passes as before.
pub(crate) const WRITE_BYTES: usize = 2 * 1024 * 1024;

/// What a successful answer names, so that the project can be asked for it.
#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Change {
    transaction: Option<String>,
    transaction_id: Option<String>,
    /// An upload is no step: it has a new asset.
    asset: Option<serde_json::Value>,
}

#[derive(Clone)]
struct Answer {
    status: StatusCode,
    headers: HeaderMap,
    body: Bytes,
    /// The ids that the first reader looked for.
    looked_for: Vec<HeaderValue>,
}

impl IntoResponse for Answer {
    fn into_response(self) -> Response {
        (self.status, self.headers, Body::from(self.body)).into_response()
    }
}

/// What the server knows of one request.
enum Past {
    /// It did not run, or it was refused.
    Nothing,
    /// It ran, and there is no answer to give again.
    Ran,
    Answered(Answer),
}

/// Held while the request runs. The second one waits here.
type Slot = tokio::sync::Mutex<Past>;

#[derive(Default)]
struct Known {
    /// Each request that runs or ran. Without a slot, only the fact is left.
    /// This list has no limit: an entry has 32 bytes, and its write has much
    /// more in the history on the disk.
    requests: HashMap<u128, Option<Arc<Slot>>>,
    /// The requests with an answer, oldest first, with its size.
    answers: VecDeque<(u128, usize)>,
    bytes: usize,
}

#[derive(Default)]
struct Requests(Mutex<Known>);

impl Requests {
    fn known(&self) -> std::sync::MutexGuard<'_, Known> {
        self.0.lock().unwrap_or_else(PoisonError::into_inner)
    }

    /// `None`: the request ran, and its answer is gone.
    fn slot(&self, key: u128) -> Option<Arc<Slot>> {
        let new = || Some(Arc::new(Slot::new(Past::Nothing)));
        let mut known = self.known();
        known.requests.entry(key).or_insert_with(new).clone()
    }

    /// Forgets a refused request, when no copy of it waits.
    fn refused(&self, key: u128, slot: &Arc<Slot>) {
        let mut known = self.known();
        // The list has one and the caller has one.
        if Arc::strong_count(slot) == 2 {
            known.requests.remove(&key);
        }
    }

    /// The request ran and has no answer to give again.
    fn ran(&self, key: u128) {
        self.known().requests.insert(key, None);
    }

    /// The request has an answer of this size.
    fn answered(&self, key: u128, size: usize) {
        let mut known = self.known();
        known.answers.push_back((key, size));
        known.bytes += size;
        while known.answers.len() > ANSWERS || known.bytes > ANSWER_BYTES {
            let Some((old, size)) = known.answers.pop_front() else {
                break;
            };
            known.bytes -= size;
            known.requests.insert(old, None);
        }
    }
}

#[derive(Clone)]
pub(crate) struct Repeats {
    state: AppState,
    requests: Arc<Requests>,
    /// The largest request, in bytes.
    largest: usize,
}

impl Repeats {
    pub(crate) fn new(state: AppState, largest: usize) -> Self {
        Self {
            state,
            requests: Arc::default(),
            largest,
        }
    }

    /// Whether the project has the change that the answer tells of. It can be
    /// another project by now: deleted and made again, or renamed.
    async fn holds(&self, project: Option<String>, answer: &Answer) -> bool {
        let body = answer.body.clone();
        let state = self.state.clone();
        let look = move || {
            let change: Change = serde_json::from_slice(&body).ok()?;
            let id = ProjectId::new(project?).ok()?;
            let project = state.project(&id, now_millis()).ok()?;
            let mut session = lock_project(&project).ok()?;
            if let Some(transaction) = change.transaction.or(change.transaction_id) {
                return crate::pages::has_transaction(&mut session, &transaction).ok();
            }
            crate::pages::has_asset(&mut session, change.asset?["id"].as_str()?).ok()
        };
        let found = tokio::task::spawn_blocking(look).await;
        found.ok().flatten() == Some(true)
    }
}

fn repeated() -> Response {
    ApiError::new(
        StatusCode::CONFLICT,
        "requestRepeated",
        "the server got this request before and cannot give its answer again. The first request \
         can have changed the project. This one changed nothing. Read the project before you \
         send the change again with a new id",
    )
    .into_response()
}

/// The key of a request: one number for the address, the id and the content.
fn key(target: &str, id: &str, content: &[u8]) -> Option<u128> {
    use assemblash_core::storage::hash_bytes;
    let text = format!("{target}\n{id}\n{}", hash_bytes(content));
    let hash = hash_bytes(text.as_bytes());
    u128::from_str_radix(hash.strip_prefix("sha256:")?.get(..32)?, 16).ok()
}

/// Runs a write with an id one time. See the module.
pub(crate) async fn once(
    State(repeats): State<Repeats>,
    id: RequestId,
    path: RawPathParams,
    request: Request,
    next: Next,
) -> Response {
    let length = request
        .headers()
        .get(header::CONTENT_LENGTH)
        .and_then(|value| value.to_str().ok()?.parse::<usize>().ok());
    let known = id.into_text().zip(length);
    let Some((id, _)) = known.filter(|(_, length)| *length <= repeats.largest) else {
        return next.run(request).await;
    };
    let (parts, body) = request.into_parts();
    let Ok(content) = axum::body::to_bytes(body, repeats.largest).await else {
        // The client went away before it sent everything.
        return StatusCode::BAD_REQUEST.into_response();
    };
    let project = path
        .iter()
        .find(|(name, _)| *name == "id")
        .map(|(_, value)| value.to_owned());
    let looks = parts.headers.get_all("x-assemblash-find").iter();
    let looked_for: Vec<HeaderValue> = looks.cloned().collect();
    let Some(key) = key(&format!("{} {}", parts.method, parts.uri), &id, &content) else {
        return StatusCode::INTERNAL_SERVER_ERROR.into_response();
    };
    let Some(slot) = repeats.requests.slot(key) else {
        return repeated();
    };
    // A task of its own: when the connection closes, the server drops what
    // waits for it, and the answer must be there for the second request.
    let work = tokio::spawn(async move {
        let mut past = slot.lock().await;
        match &*past {
            Past::Nothing => {}
            Past::Answered(answer)
                if answer.looked_for == looked_for && repeats.holds(project, answer).await =>
            {
                return answer.clone().into_response();
            }
            Past::Ran | Past::Answered(_) => return repeated(),
        }
        // Before it runs: it stays so when the work stops in the middle.
        *past = Past::Ran;
        let response = next
            .run(Request::from_parts(parts, Body::from(content)))
            .await;
        let status = response.status();
        if !status.is_success() {
            // A server error can come after the change was saved.
            if status == StatusCode::INTERNAL_SERVER_ERROR {
                repeats.requests.ran(key);
            } else {
                *past = Past::Nothing;
                repeats.requests.refused(key, &slot);
            }
            return response;
        }
        let (parts, body) = response.into_parts();
        let Ok(body) = axum::body::to_bytes(body, usize::MAX).await else {
            repeats.requests.ran(key);
            return StatusCode::INTERNAL_SERVER_ERROR.into_response();
        };
        let answer = Answer {
            status: parts.status,
            headers: parts.headers,
            body,
            looked_for,
        };
        let size = answer.body.len();
        match serde_json::from_slice::<Change>(&answer.body) {
            // A dry run changes nothing, so it can run again.
            Ok(Change {
                transaction: None,
                transaction_id: None,
                asset: None,
            }) => {
                *past = Past::Nothing;
                repeats.requests.refused(key, &slot);
            }
            Ok(_) if size <= ANSWER_BYTES => {
                *past = Past::Answered(answer.clone());
                repeats.requests.answered(key, size);
            }
            _ => repeats.requests.ran(key),
        }
        answer.into_response()
    });
    work.await
        .unwrap_or_else(|_| StatusCode::INTERNAL_SERVER_ERROR.into_response())
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::panic)]

    use std::sync::atomic::{AtomicUsize, Ordering};

    use axum::routing::post;
    use axum::Router;
    use tower_service::Service as _;

    use super::*;

    /// Sends one request two times to a write that answers `body` with
    /// `status`. Status 0 stops in the middle. Answers how often it ran, and
    /// the code of the second answer.
    async fn twice(status: u16, body: String) -> (usize, String) {
        let folder = tempfile::tempdir().unwrap();
        let workspace = assemblash_core::workspace::Workspace::open_or_create(folder.path());
        let repeats = Repeats::new(AppState::new(workspace.unwrap()), WRITE_BYTES);
        let runs = Arc::new(AtomicUsize::new(0));
        let ran = runs.clone();
        let write = move || {
            ran.fetch_add(1, Ordering::Relaxed);
            assert!(status != 0, "stopped");
            let answer = (StatusCode::from_u16(status).unwrap(), body.clone());
            async move { answer }
        };
        let layer = axum::middleware::from_fn_with_state(repeats.clone(), once);
        let mut router = Router::new().route("/{id}", post(write).layer(layer));
        let mut code = String::new();
        for _ in 0..2 {
            let request = Request::post("/p")
                .header("x-assemblash-request", "one")
                .header(header::CONTENT_LENGTH, 0)
                .body(Body::empty());
            let answer = router.call(request.unwrap()).await.unwrap();
            let bytes = axum::body::to_bytes(answer.into_body(), usize::MAX).await;
            let answer: serde_json::Value =
                serde_json::from_slice(&bytes.unwrap()).unwrap_or_default();
            code = answer["error"]["code"].as_str().unwrap_or("").to_owned();
        }
        let known = repeats.requests.known();
        assert!(known.bytes <= ANSWER_BYTES);
        assert_eq!(known.requests.len(), usize::from(code == "requestRepeated"));
        (runs.load(Ordering::Relaxed), code)
    }

    #[tokio::test]
    async fn a_request_that_can_have_changed_something_never_runs_again() {
        let again = |runs| (runs, "requestRepeated".to_owned());
        // The project does not have this change.
        assert_eq!(twice(200, "{\"transaction\":\"t\"}".into()).await, again(1));
        let large = format!("{{\"transaction\":\"t\"}}{}", " ".repeat(ANSWER_BYTES));
        assert_eq!(twice(200, large).await, again(1));
        assert_eq!(twice(200, "no JSON".into()).await, again(1));
        // `saveUncertain`, and a write that stops in the middle.
        assert_eq!(twice(500, String::new()).await, again(1));
        assert_eq!(twice(0, String::new()).await, again(1));
        // A refusal, a server that is not ready, a dry run.
        for (status, body) in [(409, ""), (503, ""), (200, "{\"dryRun\":true}")] {
            assert_eq!(twice(status, body.into()).await, (2, String::new()));
        }
    }

    #[test]
    fn only_the_answers_have_a_limit() {
        let requests = Requests::default();
        let running = requests.slot(0).unwrap();
        for key in 1..=300 {
            requests.slot(key).unwrap();
            requests.answered(key, ANSWER_BYTES / 10);
        }
        // Refusals take no place.
        for key in 1000..2000 {
            let slot = requests.slot(key).unwrap();
            requests.refused(key, &slot);
        }
        // A waiting copy keeps a refused request.
        let (first, _copy) = (requests.slot(5000).unwrap(), requests.slot(5000).unwrap());
        requests.refused(5000, &first);
        let known = requests.known();
        assert_eq!(known.answers.len(), 10);
        assert!(known.bytes <= ANSWER_BYTES);
        assert_eq!(known.requests.len(), 302);
        assert!(known.requests[&0]
            .as_ref()
            .is_some_and(|slot| Arc::ptr_eq(slot, &running)));
        assert!(known.requests[&1].is_none() && known.requests[&300].is_some());
        assert!(known.requests[&5000].is_some());
    }
}
