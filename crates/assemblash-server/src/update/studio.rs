//! Local Studio updates run in two phases after one user action. A verified
//! download is inert until the same page has saved its state and asks to
//! restart. Neither phase accepts a path, executable, URL or command.

use super::{status_of, UpdateStatus};
use crate::error::ApiJson;
use crate::{ApiError, AppState, StatusCode};
use assemblash_renderer::update::{
    self, HttpReleaseFetcher, Installation, PreparedUpdate, UpdateError,
};
use axum::{extract::State, http::HeaderMap, Extension, Json};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex, MutexGuard};
use std::time::Duration;

const CURRENT: &str = env!("CARGO_PKG_VERSION");
const READY_LIFETIME: Duration = Duration::from_secs(120);

/// Only a freshly started process can report a completed restart.
#[derive(Clone, Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RestartReceipt {
    pub request_id: String,
    pub rolled_back: bool,
}

#[derive(Clone, Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct StudioStatus {
    pub owner: &'static str,
    pub manager: Option<&'static str>,
    pub can_install: bool,
    pub phase: &'static str,
    pub restart: Option<RestartReceipt>,
}

/// A separate identity prevents an expired timer or a cancelled worker from
/// discarding the next download, even if a client reuses a request id.
#[derive(Debug)]
struct Pending {
    request: Arc<str>,
    version: String,
    prepared: PreparedUpdate,
}

/// Moved to the CLI only after graceful HTTP and MCP shutdown. The workspace
/// remains reserved until the supervisor has finished with the plan.
#[derive(Debug)]
pub struct RestartPlan {
    pub version: String,
    pub request_id: String,
    pub prepared: PreparedUpdate,
    pub launch_lock: std::fs::File,
}

#[derive(Debug)]
enum Phase {
    Idle,
    Checking,
    Downloading(Arc<str>),
    Ready(Pending),
    Restarting(Option<RestartPlan>),
}

#[derive(Debug)]
struct Local {
    origin: String,
    install: Installation,
    feed: String,
    downloads: String,
    receipt: Option<RestartReceipt>,
    phase: Mutex<Phase>,
}

/// Never contains an AppState. Keeping this handle through a restart must
/// not extend a project lock or the lifetime of an MCP session.
#[derive(Clone, Debug)]
pub struct StudioUpdates(Arc<Local>);

impl StudioUpdates {
    pub(crate) fn new(
        origin: String,
        install: Installation,
        feed: String,
        downloads: String,
        receipt: Option<RestartReceipt>,
    ) -> Self {
        Self(Arc::new(Local {
            origin,
            install,
            feed,
            downloads,
            receipt,
            phase: Mutex::new(Phase::Idle),
        }))
    }

    fn phase(&self) -> MutexGuard<'_, Phase> {
        self.0.phase.lock().unwrap_or_else(|e| e.into_inner())
    }

    pub(super) fn status(&self) -> StudioStatus {
        let install = &self.0.install;
        let phase = match *self.phase() {
            Phase::Idle => "idle",
            Phase::Checking => "checking",
            Phase::Downloading(_) => "downloading",
            Phase::Ready(_) => "ready",
            Phase::Restarting(_) => "restarting",
        };
        StudioStatus {
            owner: install.owner(),
            manager: install.manager(),
            can_install: install.can_install(),
            phase,
            restart: self.0.receipt.clone(),
        }
    }

    /// Take the plan once. A normal shutdown, cancelled action or failed
    /// download cannot turn into a restart.
    pub fn take_restart(&self) -> Option<RestartPlan> {
        if let Phase::Restarting(plan) = &mut *self.phase() {
            plan.take()
        } else {
            None
        }
    }

    fn start(&self, id: Option<Arc<str>>) -> Result<InFlight, ApiError> {
        let mut phase = self.phase();
        if !matches!(*phase, Phase::Idle) {
            return Err(busy());
        }
        *phase = id
            .as_ref()
            .map_or(Phase::Checking, |id| Phase::Downloading(id.clone()));
        Ok(InFlight {
            local: self.clone(),
            id,
        })
    }

    fn discard(&self, id: &str, timer: Option<&Arc<str>>) -> bool {
        let mut phase = self.phase();
        let same = match &*phase {
            Phase::Downloading(current) => timer.is_none() && current.as_ref() == id,
            Phase::Ready(plan) => {
                plan.request.as_ref() == id
                    && timer.is_none_or(|value| Arc::ptr_eq(value, &plan.request))
            }
            _ => false,
        };
        if same {
            *phase = Phase::Idle;
        }
        same
    }
}

// Release the slot on fetch errors, task errors and disconnected callers.
struct InFlight {
    local: StudioUpdates,
    id: Option<Arc<str>>,
}
impl Drop for InFlight {
    fn drop(&mut self) {
        let mut phase = self.local.phase();
        let active = match (&*phase, &self.id) {
            (Phase::Checking, None) => true,
            (Phase::Downloading(current), Some(id)) => Arc::ptr_eq(id, current),
            _ => false,
        };
        if active {
            *phase = Phase::Idle;
        }
    }
}

fn busy() -> ApiError {
    ApiError::new(
        StatusCode::CONFLICT,
        "updateBusy",
        "another update or project operation is in progress",
    )
}

fn unavailable() -> ApiError {
    ApiError::new(
        StatusCode::FORBIDDEN,
        "updateUnavailable",
        "use the local interactive editor to update",
    )
}

fn failed(error: UpdateError) -> ApiError {
    match error {
        UpdateError::Busy => busy(),
        UpdateError::Fetch { .. } => ApiError::new(
            StatusCode::BAD_GATEWAY,
            "updateOffline",
            "could not download the release",
        ),
        UpdateError::Io { .. } => ApiError::new(
            StatusCode::INTERNAL_SERVER_ERROR,
            "updateWrite",
            "could not stage the update",
        ),
        _ => ApiError::new(
            StatusCode::UNPROCESSABLE_ENTITY,
            "updateInvalid",
            "release verification failed",
        ),
    }
}

type LocalEditor = Option<Extension<StudioUpdates>>;

fn authorize(
    local: LocalEditor,
    headers: &HeaderMap,
    action: &str,
) -> Result<StudioUpdates, ApiError> {
    let Extension(local) = local.ok_or_else(unavailable)?;
    let value = |name| headers.get(name).and_then(|v| v.to_str().ok());
    if value("origin") != Some(&local.0.origin)
        || value("host") != local.0.origin.strip_prefix("http://")
        || value("sec-fetch-site") != Some("same-origin")
        || value("x-assemblash-update") != Some(action)
    {
        return Err(unavailable());
    }
    Ok(local)
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub(crate) struct Empty {}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(crate) struct Prepare {
    version: String,
    request_id: String,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(crate) struct Ticket {
    request_id: String,
}

pub(crate) async fn check_now(
    State(state): State<AppState>,
    local: LocalEditor,
    headers: HeaderMap,
    ApiJson(_): ApiJson<Empty>,
) -> Result<Json<UpdateStatus>, ApiError> {
    let local = authorize(local, &headers, "check")?;
    let guard = local.start(None)?;
    let root = state.workspace().root().to_path_buf();
    let service = local.clone();
    tokio::task::spawn_blocking(move || {
        update::check_now(
            &root,
            &service.0.feed,
            CURRENT,
            &HttpReleaseFetcher,
            crate::api::now_millis().unwrap_or(0),
        )
    })
    .await
    .map_err(|_| busy())?
    .map_err(failed)?;
    drop(guard);
    let mut status = status_of(state.workspace().root(), CURRENT);
    status.studio = Some(local.status());
    Ok(Json(status))
}

pub(crate) async fn prepare(
    State(state): State<AppState>,
    local: LocalEditor,
    headers: HeaderMap,
    ApiJson(request): ApiJson<Prepare>,
) -> Result<Json<StudioStatus>, ApiError> {
    let local = authorize(local, &headers, "install")?;
    if !local.0.install.can_install() {
        return Err(unavailable());
    }
    let Prepare {
        version,
        request_id,
    } = request;
    if request_id.len() != 32 || !request_id.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Err(ApiError::bad_request("expected a 128-bit request id"));
    }
    let offered = status_of(state.workspace().root(), CURRENT);
    if !offered.newer || offered.latest.as_deref() != Some(&version) {
        return Err(changed());
    }
    let request_id: Arc<str> = request_id.into();
    let _guard = local.start(Some(request_id.clone()))?;
    let service = local.clone();
    let id = request_id.clone();
    let plan = tokio::task::spawn_blocking(move || {
        let stable =
            update::check(&service.0.feed, CURRENT, &HttpReleaseFetcher).map_err(failed)?;
        if stable.version != version || !update::is_newer(CURRENT, &version) {
            return Err(changed());
        }
        let prepared = service
            .0
            .install
            .prepare(
                &service.0.downloads,
                &update::tag_of(&version),
                &HttpReleaseFetcher,
            )
            .map_err(failed)?;
        Ok(Pending {
            version,
            request: id,
            prepared,
        })
    })
    .await
    .map_err(|_| busy())??;
    {
        let mut phase = local.phase();
        if !matches!(&*phase, Phase::Downloading(id) if Arc::ptr_eq(id, &request_id)) {
            return Err(busy());
        }
        *phase = Phase::Ready(plan);
    }
    let weak = Arc::downgrade(&local.0);
    tokio::spawn(async move {
        tokio::time::sleep(READY_LIFETIME).await;
        if let Some(inner) = weak.upgrade() {
            StudioUpdates(inner).discard(&request_id, Some(&request_id));
        }
    });
    Ok(Json(local.status()))
}

fn changed() -> ApiError {
    ApiError::new(
        StatusCode::CONFLICT,
        "updateChanged",
        "the available release changed. Check again.",
    )
}

pub(crate) async fn cancel(
    local: LocalEditor,
    headers: HeaderMap,
    ApiJson(request): ApiJson<Ticket>,
) -> Result<Json<StudioStatus>, ApiError> {
    let local = authorize(local, &headers, "cancel")?;
    if !local.discard(&request.request_id, None) {
        return Err(busy());
    }
    Ok(Json(local.status()))
}

pub(crate) async fn restart(
    State(state): State<AppState>,
    local: LocalEditor,
    headers: HeaderMap,
    Extension(stop): Extension<Arc<tokio::sync::watch::Sender<bool>>>,
    ApiJson(request): ApiJson<Ticket>,
) -> Result<Json<StudioStatus>, ApiError> {
    let local = authorize(local, &headers, "restart")?;
    let service = local.clone();
    tokio::task::spawn_blocking(move || {
        let expected = match &*service.phase() {
            Phase::Ready(plan) if plan.request.as_ref() == request.request_id => {
                plan.request.clone()
            }
            _ => return Err(busy()),
        };
        // The feed may change while the editor finishes an export.
        let stable =
            update::check(&service.0.feed, CURRENT, &HttpReleaseFetcher).map_err(failed)?;
        let mut phase = service.phase();
        let Phase::Ready(plan) = &*phase else {
            return Err(busy());
        };
        if !Arc::ptr_eq(&plan.request, &expected) {
            return Err(busy());
        }
        if stable.version != plan.version {
            return Err(changed());
        }
        plan.prepared.validate().map_err(failed)?;
        let launch_lock =
            crate::instance::try_launch_lock(state.workspace().root()).map_err(|_| busy())?;
        if !state.ready_for_restart() || *stop.borrow() {
            return Err(busy());
        }
        let Phase::Ready(plan) = std::mem::replace(&mut *phase, Phase::Idle) else {
            return Err(busy());
        };
        *phase = Phase::Restarting(Some(RestartPlan {
            version: plan.version,
            request_id: request.request_id,
            prepared: plan.prepared,
            launch_lock,
        }));
        stop.send(true).map_err(|_| busy())
    })
    .await
    .map_err(|_| busy())??;
    Ok(Json(local.status()))
}
