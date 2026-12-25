//! The routes.
//!
//! Every handler that changes anything does it by building an
//! [`Operation`](assemblash_core::Operation) and handing it to
//! [`Session::apply`](assemblash_core::Session::apply). There is deliberately
//! no handler that edits `document.layers`: validation, history, protection,
//! and version checks all sit at that one choke point (PRD §7.2), and a
//! transport that reached around it would quietly lose every one of them.

use assemblash_core::folder::Folder;
use assemblash_core::history::{Actor, ActorKind};
use assemblash_core::ids::{DocumentId, UlidIdSource};
use assemblash_core::index::ProjectOrder;
use assemblash_core::ops::{LayerPosition, OpOutcome};
use assemblash_core::pages::{PageEntryKind, ProjectPages};
use assemblash_core::storage;
use assemblash_core::workspace::ProjectId;
use assemblash_core::{
    Color, Document, Extras, FontStyle, Layer, LayerId, LayerKind, Operation, SequentialIdSource,
    SessionError, TextAlign, TextLayer, Transform, VerticalAlign,
};
use assemblash_renderer::install;
use assemblash_renderer::store::{FontRecord, FontStore};
use assemblash_renderer::ExportWarning;
use axum::extract::rejection::BytesRejection;
use axum::extract::{DefaultBodyLimit, Extension, Path, Query, State};
use axum::http::{header, StatusCode};
use axum::response::IntoResponse;
use axum::routing::{delete, get, post};
use axum::{Json, Router};
use serde::{Deserialize, Serialize};

use crate::batch::{apply_compiled, insert_layer_tree, RecordingIds, ReplayThenUlid};
use crate::error::{ApiError, ApiJson};
use crate::events::{FindRequests, RequestId, Source};
use crate::page_selection::{PageFields, PageSelection};
use crate::render;
use crate::state::{lock_project, AppState};

/// Milliseconds since the Unix epoch, for the audit trail.
///
/// Read here, in the transport, and passed down. Nothing in the core reads a
/// clock — that is what lets a test produce the same journal twice.
pub(crate) fn now_millis() -> Option<u64> {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .ok()
        .map(|elapsed| elapsed.as_millis() as u64)
}

/// The API routes and the reference interface, over shared state.
pub fn router(
    state: AppState,
    ui: crate::UiSource,
    shutdown: crate::Shutdown,
    stop: std::sync::Arc<tokio::sync::watch::Sender<bool>>,
    access: crate::Access,
) -> Router {
    router_with_limits(state, ui, shutdown, stop, access, BodyLimits::default())
}

/// [`router`], with the upload ceilings named rather than assumed.
///
/// Only a test wants this: proving that an over-limit body comes back as the
/// API's own JSON refusal means sending one, and 64 MiB down a loopback
/// socket to prove a `match` arm is not a trade worth making. Not part of the
/// supported surface — the limits a shipped server enforces are
/// [`BodyLimits::default`], and nothing else calls this.
#[doc(hidden)]
pub fn router_with_limits(
    state: AppState,
    ui: crate::UiSource,
    shutdown: crate::Shutdown,
    stop: std::sync::Arc<tokio::sync::watch::Sender<bool>>,
    access: crate::Access,
    limits: BodyLimits,
) -> Router {
    // Each write that is an undo step or takes one, and each upload.
    let repeats = |largest| crate::repeat::Repeats::new(state.clone(), largest);
    let once = axum::middleware::from_fn_with_state(
        repeats(crate::repeat::WRITE_BYTES),
        crate::repeat::once,
    );
    let once_upload =
        axum::middleware::from_fn_with_state(repeats(limits.asset), crate::repeat::once);
    Router::new()
        // The interface, at the root. Everything under /api is the engine;
        // everything else is one of a fixed list of files (see `crate::ui`).
        .route("/", get(serve_ui_root))
        .route("/{*path}", get(serve_ui))
        .route(
            "/api/shutdown",
            post(shutdown_server).layer(DefaultBodyLimit::max(SHUTDOWN_BODY_LIMIT)),
        )
        .route("/api/version", get(version))
        .route("/api/browser-session", post(browser_session))
        .route("/api/schema/document", get(document_schema))
        .route("/api/schema/operation", get(operation_schema))
        .route("/api/schema/event", get(crate::events::schema))
        .route("/api/events", get(crate::events::stream))
        .route("/api/activity", get(crate::events::activity))
        .route("/api/workspace-changed", post(workspace_changed))
        // A font file is megabytes, well past axum's default 2 MB ceiling, so
        // this one route says how much it will take. The limit is the
        // installer's own (`HttpFetcher`), so what a browser may upload and
        // what the server will download are the same number.
        .route(
            "/api/fonts",
            get(fonts)
                .post(import_font)
                .layer(DefaultBodyLimit::max(limits.font)),
        )
        // These two are fixed segments and therefore win over
        // `/api/fonts/{family}`, which used to mean a family literally named
        // "catalogue" or "install" could be imported and listed but never
        // removed — a 405 with nothing a client could do about it (DEF-21).
        // Each one now carries the removal too, for that one name.
        .route(
            "/api/fonts/catalogue",
            get(font_catalogue).delete(remove_catalogue_family),
        )
        .route(
            "/api/fonts/install",
            post(install_fonts).delete(remove_install_family),
        )
        .route("/api/fonts/specimen.png", get(font_specimen))
        .route("/api/fonts/{family}", delete(remove_font_family))
        .route("/api/capabilities", get(get_capabilities))
        .route("/api/update-status", get(crate::update::get_update_status))
        .route("/api/update-check", post(crate::update::check_now))
        .route("/api/update-install", post(crate::update::prepare))
        .route("/api/update-restart", post(crate::update::restart))
        .route("/api/update-cancel", post(crate::update::cancel))
        .route(
            "/api/update-consent",
            post(crate::update::post_update_consent),
        )
        .route(
            "/api/open-tabs",
            get(crate::tabs::get_open_tabs).put(crate::tabs::put_open_tabs),
        )
        .route("/api/page-sets", get(list_page_sets))
        .route("/api/page-sets/{name}", get(get_page_set))
        .route("/api/projects", get(list_projects).post(create_project))
        .route("/api/projects/recent", get(recent_projects))
        .route(
            "/api/projects/{id}",
            get(project_summary).delete(delete_project),
        )
        .route("/api/projects/{id}/rename", post(rename_project))
        .route("/api/projects/{id}/duplicate", post(duplicate_project))
        .route("/api/projects/{id}/document", get(get_document))
        .route(
            "/api/projects/{id}/recover-lock",
            post(recover_project_lock),
        )
        .route("/api/projects/{id}/close", post(close_project))
        .route("/api/projects/{id}/history", get(get_history))
        .route("/api/projects/{id}/validate", get(validate_project))
        .route(
            "/api/projects/{id}/operations",
            post(apply_operation).layer(once.clone()),
        )
        .route(
            "/api/projects/{id}/operation-batches",
            post(apply_operation_batch).layer(once.clone()),
        )
        .route(
            "/api/projects/{id}/generated-layers",
            post(add_generated_layer).layer(once.clone()),
        )
        .route(
            "/api/projects/{id}/generated-layers/{layer}",
            axum::routing::put(regenerate_layer).layer(once.clone()),
        )
        .route(
            "/api/projects/{id}/pages",
            get(list_pages).post(change_pages).layer(once.clone()),
        )
        .route("/api/projects/{id}/undo", post(undo).layer(once.clone()))
        .route("/api/projects/{id}/redo", post(redo).layer(once))
        // A photograph is megabytes, and axum's default is 2 MB: without
        // this the route refused ordinary uploads (DEF-20).
        .route(
            "/api/projects/{id}/assets",
            post(upload_asset)
                .layer(DefaultBodyLimit::max(limits.asset))
                .layer(once_upload),
        )
        .route("/api/projects/{id}/thumbnail.png", get(thumbnail))
        .route("/api/projects/{id}/preview.png", get(preview))
        .route("/api/projects/{id}/preview.svg", get(preview_svg))
        .route("/api/projects/{id}/text-layout", get(text_layout))
        .route("/api/projects/{id}/overlaps", get(overlaps))
        .route("/api/projects/{id}/export", post(export_document))
        .route("/api/projects/{id}/export-review", post(review_export))
        .route("/api/projects/{id}/exports/{file}", get(get_export))
        .route("/api/projects/{id}/presets", get(get_presets))
        .route("/api/projects/{id}/slots", get(get_slots))
        .route("/api/projects/{id}/variants", post(render_variants))
        .route("/api/projects/{id}/variants/csv", post(read_variants_csv))
        // Every answer that only reads passes here, so no handler has to think
        // of the folder.
        .layer(axum::middleware::from_fn_with_state(
            state.clone(),
            from_this_folder,
        ))
        // Every refusal passes here, so no handler has to think of the paths.
        .layer(axum::middleware::from_fn_with_state(
            state.clone(),
            crate::error::for_clients,
        ))
        // Layers last: `layer` applies to the routes added before it, so
        // anything added afterwards would silently not see these.
        // Authentication wraps everything, including the interface's own
        // files: a page that loaded and then failed every call would be a
        // worse way to learn a token is needed than not loading at all.
        .layer(axum::middleware::from_fn_with_state(
            access.clone(),
            require_access,
        ))
        // Carried so a refusal can name the ceiling it hit rather than a
        // constant that a test-built router is not using.
        .layer(axum::Extension(limits))
        .layer(axum::Extension(ui))
        .layer(axum::Extension(shutdown))
        .layer(axum::Extension(access))
        .layer(axum::Extension(stop))
        .with_state(state)
}

/// The routes with `GET` that have nothing of the workspace in the answer.
const WITHOUT_WORKSPACE: [&str; 8] = [
    "/api/activity",
    "/api/capabilities",
    "/api/events",
    "/api/fonts/catalogue",
    "/api/schema/document",
    "/api/schema/event",
    "/api/schema/operation",
    "/api/version",
];

/// Refuses an answer that only reads, when the workspace path leads to another
/// folder now.
///
/// The one place for this rule, and it runs after the handler made its
/// complete answer: each file of the answer was then read before the check.
/// It goes before each other refusal, because "not found" would be about the
/// other folder. An answer about a write is not one of these: a write has its
/// own checks, and it happened or it did not.
async fn from_this_folder(
    State(state): State<AppState>,
    request: axum::extract::Request,
    next: axum::middleware::Next,
) -> axum::response::Response {
    let path = request.uri().path();
    let reads = match *request.method() {
        axum::http::Method::GET | axum::http::Method::HEAD => {
            path.starts_with("/api/") && !WITHOUT_WORKSPACE.contains(&path)
        }
        // These two only read, and they have a body.
        _ => {
            path.starts_with("/api/projects/")
                && (path.ends_with("/export-review") || path.ends_with("/variants/csv"))
        }
    };
    let answer = next.run(request).await;
    match state.workspace().folder().check() {
        Err(replaced) if reads => ApiError::from(replaced).into_response(),
        _ => answer,
    }
}

/// What `GET /api/agent-sessions` answers.
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct AgentSessions {
    /// How many MCP sessions the endpoint holds now.
    pub(crate) count: usize,
}

/// What `GET /api/agent-access` answers. Never the token.
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct AgentAccess {
    /// The MCP endpoint this process serves.
    pub(crate) mcp_url: String,
    /// The running executable, for a stdio configuration.
    pub(crate) executable: String,
    /// The workspace this server serves, as an absolute path. An absolute
    /// path from the start of the server keeps its text.
    pub(crate) workspace: String,
    /// Which folder that was when the server started, for a program that
    /// compares it with its own (1.17.7). It has no meaning for people.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(crate) workspace_id: Option<String>,
    /// Whether a client must send the access token.
    pub(crate) token_required: bool,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct Version {
    name: &'static str,
    version: &'static str,
    schema_version: u32,
    /// Whether this server may be stopped from the interface.
    ///
    /// Reported rather than discovered, so the page offers the button only
    /// when it would work. Nobody should be shown a control that does nothing.
    can_shutdown: bool,
    /// Path of the running program, or `null` when the system cannot say
    /// (1.16.0). With two copies on one machine, this says which one runs.
    executable: Option<String>,
}

/// Refuses a request that does not present the token, when one is required.
///
/// One place, wrapping every route, because an authentication check each
/// handler has to remember is one a new handler will forget.
pub(crate) async fn require_access(
    axum::extract::State(access): axum::extract::State<crate::Access>,
    request: axum::extract::Request,
    next: axum::middleware::Next,
) -> axum::response::Response {
    // The login entry page and its exact import graph are reachable without a token: it is how
    // somebody with a token gets it into the browser, and they say nothing a
    // stranger does not already know from the 401.
    if crate::ui::is_login_asset(request.uri().path()) {
        return next.run(request).await;
    }
    match access.check(request.headers()) {
        Ok(()) => next.run(request).await,
        Err(_) if access.check_browser_cookie(request.headers(), request.method()) => {
            next.run(request).await
        }
        Err(error) => refuse(request, error.into_response()).await,
    }
}

/// The most bytes of a refused request body that the server reads.
const REFUSED_BODY_LIMIT: usize = 64 * 1024;

/// Reads a short request body before the server sends a refusal.
///
/// A server that closes a connection with unread request bytes makes Windows
/// send a reset. The client can then lose the refusal, and it sees a
/// connection error, not the 401, 403 or 503 and its reason. The read stops
/// after [`REFUSED_BODY_LIMIT`] bytes or two seconds.
pub(crate) async fn refuse(
    request: axum::extract::Request,
    response: axum::response::Response,
) -> axum::response::Response {
    let _ = tokio::time::timeout(
        std::time::Duration::from_secs(2),
        axum::body::to_bytes(request.into_body(), REFUSED_BODY_LIMIT),
    )
    .await;
    response
}

/// Creates a browser session after the access middleware checks the bearer token.
/// The login page calls this with an Authorization header, then navigates to /.
async fn browser_session(
    Extension(access): Extension<crate::Access>,
    headers: axum::http::HeaderMap,
) -> axum::response::Response {
    match access.browser_cookie(&headers) {
        Some(cookie) => (
            StatusCode::NO_CONTENT,
            [
                (header::SET_COOKIE, cookie),
                (header::CACHE_CONTROL, "no-store".to_owned()),
            ],
        )
            .into_response(),
        None => StatusCode::NO_CONTENT.into_response(),
    }
}

/// Refuses a request from a web page that must not use this server.
///
/// See [`crate::site`]: on a loopback server with no token, a foreign `Host`
/// is DNS rebinding and a foreign `Origin` is a cross-site request.
pub(crate) async fn require_same_site(
    axum::extract::State(guard): axum::extract::State<crate::SiteGuard>,
    request: axum::extract::Request,
    next: axum::middleware::Next,
) -> axum::response::Response {
    match guard.check(request.headers()) {
        Ok(()) => next.run(request).await,
        Err(error) => refuse(request, error.into_response()).await,
    }
}

async fn serve_ui_root(
    axum::Extension(ui): axum::Extension<crate::UiSource>,
) -> axum::response::Response {
    ui.serve("index.html")
}

async fn serve_ui(
    axum::Extension(ui): axum::Extension<crate::UiSource>,
    Path(path): Path<String>,
) -> axum::response::Response {
    ui.serve(&path)
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct ShutdownResponse {
    stopping: bool,
}

// Match the normal axum limit for clients that post a body.
const SHUTDOWN_BODY_LIMIT: usize = 2 * 1024 * 1024;

/// Stops the server, when this one is a server a person started.
///
/// The whole point of the no-terminal promise's second half: there is no
/// console to press Ctrl-C in, so the page has to be able to say stop. It is
/// refused for a server under a service manager or in a container, which owns
/// its own lifetime — and the API is loopback-only either way, so the reach of
/// this is one machine's own browser.
async fn shutdown_server(
    axum::Extension(policy): axum::Extension<crate::Shutdown>,
    axum::Extension(stop): axum::Extension<std::sync::Arc<tokio::sync::watch::Sender<bool>>>,
    body: Result<axum::body::Bytes, BytesRejection>,
) -> Result<Json<ShutdownResponse>, ApiError> {
    if policy != crate::Shutdown::Allowed {
        return Err(ApiError::new(
            StatusCode::FORBIDDEN,
            "shutdownRefused",
            "this server is managed by whoever started it; stop it there",
        ));
    }
    // Some clients send {} after the headers. Closing a socket with unread
    // bytes can reset it before the client receives this response.
    uploaded(body, SHUTDOWN_BODY_LIMIT)?;
    let _ = stop.send(true);
    Ok(Json(ShutdownResponse { stopping: true }))
}

async fn version(axum::Extension(policy): axum::Extension<crate::Shutdown>) -> Json<Version> {
    Json(Version {
        name: "assemblash",
        version: env!("CARGO_PKG_VERSION"),
        schema_version: assemblash_core::SCHEMA_VERSION,
        can_shutdown: policy == crate::Shutdown::Allowed,
        executable: std::env::current_exe()
            .ok()
            .map(|path| path.display().to_string()),
    })
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct RecoverLockRequest {
    expected_pid: u32,
}

#[derive(Debug, Serialize)]
struct RecoverLockResponse {
    unlocked: bool,
}

/// Recovers from a process that exited without dropping its project session.
///
/// This remains an explicit human decision. The expected PID makes the
/// request compare-and-remove: it cannot erase a different process's newer
/// claim after the client has shown the warning.
async fn recover_project_lock(
    State(state): State<AppState>,
    Path(id): Path<String>,
    ApiJson(request): ApiJson<RecoverLockRequest>,
) -> Result<Json<RecoverLockResponse>, ApiError> {
    let id = ProjectId::new(id)?;
    let unlocked = state.recover_project_lock(&id, request.expected_pid)?;
    Ok(Json(RecoverLockResponse { unlocked }))
}

/// A CLI write to a closed project does not pass through this server.
/// Accept only a refresh hint. No path, claimed actor or transaction is
/// trusted, and no project is opened or locked by this request.
async fn workspace_changed(
    State(state): State<AppState>,
    ApiJson(_): ApiJson<EmptyRequest>,
) -> StatusCode {
    state.notify_workspace();
    StatusCode::NO_CONTENT
}

/// These routes have no request fields.
#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct EmptyRequest {}

#[derive(Debug, Serialize)]
struct CloseProjectResponse {
    closed: bool,
}

/// Closes one project this server holds and releases its lock.
///
/// The interface calls this when a person closes the project's tab. A
/// project that is not open answers `closed: false`. Nothing in the project
/// changes: the journal, the document, and the undo history stay as they are.
///
/// The body is read to its end before the answer goes out, even though the
/// route needs nothing from it. An answer to a request whose body is still
/// on its way lets the server close the connection with those bytes unread.
/// The body then arrives at a closed socket, the host answers with `RST`,
/// and on Windows that `RST` discards the answer the client has not read
/// yet (os error 10053 or 10054). A `closed: false` or a refused id answers
/// at once, so that window is real.
async fn close_project(
    State(state): State<AppState>,
    Path(id): Path<String>,
    body: axum::body::Bytes,
) -> Result<Json<CloseProjectResponse>, ApiError> {
    let id = ProjectId::new(id)?;
    if !body.iter().all(u8::is_ascii_whitespace) {
        serde_json::from_slice::<EmptyRequest>(&body)
            .map_err(|source| ApiError::bad_request(source.to_string()))?;
    }
    // Closing waits up to five seconds for a running request to let go of
    // the project. That wait sleeps, so it runs on the blocking pool and not
    // on the thread that serves the other connections.
    let closed = tokio::task::spawn_blocking(move || state.close_project(&id))
        .await
        .map_err(join_error)??;
    Ok(Json(CloseProjectResponse { closed }))
}

/// The document JSON Schema, served from the same generator that writes the
/// committed copy — so what a client fetches cannot drift from what the engine
/// accepts.
async fn document_schema() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "application/schema+json")],
        assemblash_core::schema::document_schema_json(),
    )
}

async fn operation_schema() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "application/schema+json")],
        assemblash_core::schema::operation_schema_json(),
    )
}

/// How large an uploaded font file may be.
///
/// Noto Sans CJK is about 30 MB; this leaves room above that and matches the
/// ceiling the installer reads a download with, so neither way of getting a
/// font into the store is the narrower one.
const FONT_BODY_LIMIT: usize = 64 * 1024 * 1024;

/// How large an uploaded asset may be.
///
/// The same number as [`FONT_BODY_LIMIT`], and named separately rather than
/// shared so that raising one later is a deliberate act rather than a
/// side effect. Until 1.6.0 this route ran under axum's 2 MB default, which
/// meant a photograph from a phone was refused — with a plain-text 413, not
/// the envelope every other failure uses (DEF-20).
pub const ASSET_BODY_LIMIT: usize = 64 * 1024 * 1024;

/// The ceiling each upload route enforces.
///
/// A value rather than two constants read where they are needed, because the
/// refusal has to name the number it hit: a handler that formatted
/// [`FONT_BODY_LIMIT`] into its message would lie the moment a test built a
/// router with a smaller one.
#[derive(Debug, Clone, Copy)]
pub struct BodyLimits {
    /// Ceiling on `POST /api/fonts`.
    font: usize,
    /// Ceiling on `POST /api/projects/{id}/assets`.
    asset: usize,
}

impl Default for BodyLimits {
    fn default() -> Self {
        Self {
            font: FONT_BODY_LIMIT,
            asset: ASSET_BODY_LIMIT,
        }
    }
}

impl BodyLimits {
    /// Ceilings small enough that a test can exceed one without moving
    /// 64 MiB down a socket. Not part of the supported surface.
    #[doc(hidden)]
    pub fn testing(font: usize, asset: usize) -> Self {
        Self { font, asset }
    }
}

/// The uploaded bytes, or this API's own refusal for a body that was too big.
///
/// `Bytes` answers an over-limit body with axum's plain-text 413, which would
/// make "every failure comes back in the same envelope" false for the most
/// ordinary mistake an upload form can make — picking too large a file. Taking
/// the rejection rather than the bytes is the whole of the difference between
/// these two handlers and every other one.
fn uploaded(
    body: Result<axum::body::Bytes, BytesRejection>,
    limit: usize,
) -> Result<axum::body::Bytes, ApiError> {
    body.map_err(|rejection| {
        if rejection.status() != StatusCode::PAYLOAD_TOO_LARGE {
            return ApiError::new(
                StatusCode::BAD_REQUEST,
                "malformedRequest",
                rejection.body_text(),
            );
        }
        let mib = limit as f64 / (1024.0 * 1024.0);
        ApiError::new(
            StatusCode::PAYLOAD_TOO_LARGE,
            "payloadTooLarge",
            format!("the request body is larger than the {mib} MiB this route accepts"),
        )
        .with_details(serde_json::json!({ "limitBytes": limit, "limitMib": mib }))
    })
}

/// The file extensions the import route accepts.
///
/// Every one of these is a container [`FontStore::import_bytes`] can actually
/// read: WOFF and WOFF2 are decompressed to plain OpenType at import, so what
/// is stored and hashed never needs decompressing again.
const FONT_FORMATS: [&str; 6] = ["ttf", "otf", "ttc", "otc", "woff", "woff2"];

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct FontsResponse {
    families: Vec<String>,
    faces: Vec<FontRecord>,
}

/// Every face the store holds, and the families they add up to.
///
/// `families` is what this route has always returned and is unchanged;
/// `faces` is additive, so a client written against 1.4.0 keeps working.
async fn fonts(State(state): State<AppState>) -> Result<Json<FontsResponse>, ApiError> {
    let store = state.font_store()?;
    Ok(Json(FontsResponse {
        families: store.families(),
        faces: faces_of(&store),
    }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct FontSpecimenQuery {
    family: String,
    weight: u16,
    style: String,
    hash: String,
    #[serde(default)]
    sample: Option<String>,
}

/// Draws a short sample from one exact face in the workspace font store.
///
/// The hash makes the URL change when the stored face changes. The browser
/// can cache the image without serving pixels from an earlier font file.
/// This route does not open or write a project, and it never loads a system
/// font or accepts a path from the client.
async fn font_specimen(
    State(state): State<AppState>,
    Query(query): Query<FontSpecimenQuery>,
) -> Result<impl IntoResponse, ApiError> {
    let sample = query.sample.as_deref().unwrap_or("Aa Bb 0123").trim();
    if query.family.is_empty() || query.family.chars().count() > 128 {
        return Err(ApiError::bad_request(
            "font family must contain 1 to 128 characters",
        ));
    }
    if sample.is_empty() || sample.chars().count() > 64 || sample.chars().any(char::is_control) {
        return Err(ApiError::bad_request(
            "font sample must contain 1 to 64 printable characters",
        ));
    }
    if !(100..=900).contains(&query.weight) {
        return Err(ApiError::bad_request(
            "font weight must be between 100 and 900",
        ));
    }
    let style = match query.style.as_str() {
        "normal" => FontStyle::Normal,
        "italic" | "oblique" => FontStyle::Italic,
        _ => {
            return Err(ApiError::bad_request(
                "font style must be normal, italic, or oblique",
            ))
        }
    };
    let store = state.font_store()?;
    let face = store.records().iter().find(|face| {
        face.family == query.family && face.weight == query.weight && face.style == query.style
    });
    let Some(face) = face else {
        return Err(ApiError::new(
            StatusCode::NOT_FOUND,
            "missingFontFace",
            "the requested font face is not installed",
        ));
    };
    if face.hash != query.hash {
        return Err(ApiError::new(
            StatusCode::CONFLICT,
            "fontFaceChanged",
            "the requested font face has changed",
        ));
    }

    let mut ids = SequentialIdSource::new();
    let mut document = Document::new(&mut ids, 480.0, 56.0);
    document.layers.push(Layer::new(
        LayerId::generate(&mut ids),
        Transform::new(8.0, 4.0, 464.0, 48.0),
        LayerKind::Text(TextLayer {
            text: sample.to_owned(),
            font_family: query.family,
            font_size: 28.0,
            color: Some(Color::new("#171717")),
            align: TextAlign::Left,
            line_height: 1.2,
            paragraph_spacing: 0.0,
            font_weight: query.weight,
            font_style: style,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: VerticalAlign::Top,
            runs: Vec::new(),
            extra: Extras::new(),
        }),
    ));
    let fonts = state.fonts_for(&document)?;
    // A specimen names no assets, so there is nothing for the href cache to
    // keep: an empty map is the whole truth.
    let hrefs = assemblash_renderer::AssetHrefs::new();
    let rendered = render::png_for_loaded(&document, &fonts, &hrefs, 1.0)?;
    Ok((
        [
            (header::CONTENT_TYPE, "image/png"),
            (header::CACHE_CONTROL, "no-store"),
        ],
        rendered.bytes,
    ))
}

/// The store's faces, ordered family, then weight, then style.
///
/// The index sorts by style before weight, which puts a family's italics
/// between two of its weights. A list a person reads goes light to black.
fn faces_of(store: &FontStore) -> Vec<FontRecord> {
    let mut faces = store.records().to_vec();
    faces.sort_by(|a, b| {
        (&a.family, a.weight, &a.style, &a.file, a.face_index).cmp(&(
            &b.family,
            b.weight,
            &b.style,
            &b.file,
            b.face_index,
        ))
    });
    faces
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct FontUpload {
    /// Name the file arrived under. Only its extension is used.
    filename: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct FontImportResponse {
    imported: Vec<FontRecord>,
    families: Vec<String>,
}

/// Imports an uploaded font file into the workspace's font store.
///
/// Like an asset upload, the client's filename contributes **only its
/// extension**: the stored file is named by the hash of its own bytes, so
/// nothing a caller sends can influence a path. The extension is checked
/// against a closed list before the bytes are looked at, because "this is a
/// font" and "this is named like a font" are different claims and only the
/// second one is cheap.
///
/// Re-importing bytes the store already has is not an error — it answers
/// `200` with the records that were already there, rather than `201`.
async fn import_font(
    State(state): State<AppState>,
    Extension(limits): Extension<BodyLimits>,
    Query(upload): Query<FontUpload>,
    body: Result<axum::body::Bytes, BytesRejection>,
) -> Result<(StatusCode, Json<FontImportResponse>), ApiError> {
    let body = uploaded(body, limits.font)?;
    let _format = font_format_of(&upload.filename)?;

    // Taken before the store is opened and held until after its index is
    // written, so a second import cannot read the index between this one's
    // read and its write.
    let _writing = state.lock_font_writes()?;
    let mut store = state.font_store()?;
    let before = store.records().len();

    let origin = std::path::Path::new(&upload.filename);
    let imported = store.import_bytes(&body, origin, Some(upload.filename.clone()), None)?;
    let added = store.records().len() > before;

    state.clear_font_cache();
    Ok((
        if added {
            StatusCode::CREATED
        } else {
            StatusCode::OK
        },
        Json(FontImportResponse {
            imported,
            families: store.families(),
        }),
    ))
}

/// The font container a filename claims, or a refusal naming what is accepted.
///
/// The path checks are belt and braces — this name never becomes a path — but
/// a name that is really a path is worth refusing wherever it appears rather
/// than only where it would currently do harm.
fn font_format_of(filename: &str) -> Result<&'static str, ApiError> {
    if filename.contains('/')
        || filename.contains('\\')
        || filename.contains("..")
        || filename.contains('\0')
    {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            "invalidFilename",
            format!("{filename:?} is not a plain file name"),
        ));
    }

    let extension = filename
        .rsplit_once('.')
        .map(|(_, extension)| extension.to_ascii_lowercase())
        .unwrap_or_default();
    FONT_FORMATS
        .iter()
        .copied()
        .find(|format| *format == extension)
        .ok_or_else(|| {
            ApiError::new(
                StatusCode::BAD_REQUEST,
                "unsupportedFontFormat",
                format!("{filename:?} is not a font format this build can import"),
            )
            .with_details(serde_json::json!({
                "filename": filename,
                "accepted": FONT_FORMATS,
            }))
        })
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct FontRemovalResponse {
    removed: usize,
    families: Vec<String>,
}

/// Removes every face a family provides, and the files left unreferenced.
///
/// A family the store does not have is a `404`, not a silent success: a
/// client that has just shown a delete button needs to know whether the thing
/// it was pointing at was still there.
async fn remove_font_family(
    State(state): State<AppState>,
    Path(family): Path<String>,
) -> Result<Json<FontRemovalResponse>, ApiError> {
    remove_family_named(&state, &family)
}

/// `DELETE /api/fonts/catalogue`, for the family of that name.
///
/// `GET /api/fonts/catalogue` reads the install manifest, and the fixed
/// segment shadows `/api/fonts/{family}`; without this arm the one family
/// that cannot be called anything else would be the one family that could
/// never be removed (DEF-21).
async fn remove_catalogue_family(
    State(state): State<AppState>,
) -> Result<Json<FontRemovalResponse>, ApiError> {
    remove_family_named(&state, "catalogue")
}

/// `DELETE /api/fonts/install`, for the family of that name. See
/// [`remove_catalogue_family`].
async fn remove_install_family(
    State(state): State<AppState>,
) -> Result<Json<FontRemovalResponse>, ApiError> {
    remove_family_named(&state, "install")
}

/// The removal itself, so the three routes that reach it cannot drift apart.
fn remove_family_named(
    state: &AppState,
    family: &str,
) -> Result<Json<FontRemovalResponse>, ApiError> {
    let _writing = state.lock_font_writes()?;
    let mut store = state.font_store()?;

    let removed = store.remove_family(family)?;
    if removed == 0 {
        return Err(ApiError::new(
            StatusCode::NOT_FOUND,
            "unknownFontFamily",
            format!("no font family named {family:?} is in the font store"),
        )
        .with_details(serde_json::json!({ "family": family })));
    }

    state.clear_font_cache();
    Ok(Json(FontRemovalResponse {
        removed,
        families: store.families(),
    }))
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct FontCatalogue {
    packs: std::collections::BTreeMap<String, Vec<String>>,
    families: Vec<CatalogueFamily>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct CatalogueFamily {
    family: String,
    license: String,
    bytes: u64,
    packs: Vec<String>,
}

/// What the install route is able to fetch, from the compiled-in manifest.
///
/// Reads no network and touches no store: it is the list a client needs to
/// say what an install button would download, and how much of it.
async fn font_catalogue(State(state): State<AppState>) -> Result<Json<FontCatalogue>, ApiError> {
    let manifest = state.font_manifest()?;

    // A family may be registered by several entries — the variable font plus
    // per-weight faces (DEF-25) — and the catalogue answers once per family,
    // with the bytes an install of the family would download in total.
    let mut families: Vec<CatalogueFamily> = Vec::new();
    for entry in &manifest.families {
        if let Some(existing) = families.iter_mut().find(|f| f.family == entry.name) {
            existing.bytes += entry.bytes;
            for pack in &entry.packs {
                if !existing.packs.contains(pack) {
                    existing.packs.push(pack.clone());
                }
            }
        } else {
            families.push(CatalogueFamily {
                family: entry.name.clone(),
                license: entry.license.clone(),
                bytes: entry.bytes,
                packs: entry.packs.clone(),
            });
        }
    }
    let mut packs: std::collections::BTreeMap<String, Vec<String>> =
        std::collections::BTreeMap::new();
    for family in &families {
        for pack in &family.packs {
            packs
                .entry(pack.clone())
                .or_default()
                .push(family.family.clone());
        }
    }

    Ok(Json(FontCatalogue { packs, families }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct FontInstallRequest {
    /// A pack from the manifest, e.g. `default`.
    #[serde(default)]
    pack: Option<String>,
    /// One family from the manifest, e.g. `Noto Sans`.
    #[serde(default)]
    family: Option<String>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct FontInstallResponse {
    installed: Vec<FontRecord>,
    families: Vec<String>,
}

/// Downloads fonts from the pinned manifest and installs them.
///
/// **This is the only place the server reaches the network, and it does so
/// only when this request is made.** Rendering never downloads anything, and
/// a workspace whose fonts are already installed works with no network at all
/// (NFR-5). What may be fetched is the committed manifest, pinned to one
/// upstream commit with the sha256 of every file, and a download whose hash
/// does not match is refused before the store sees it — so a failed install
/// leaves the store exactly as it was.
async fn install_fonts(
    State(state): State<AppState>,
    ApiJson(request): ApiJson<FontInstallRequest>,
) -> Result<(StatusCode, Json<FontInstallResponse>), ApiError> {
    let manifest = state.font_manifest()?;

    let _writing = state.lock_font_writes()?;
    let mut store = state.font_store()?;

    let installed = match (&request.pack, &request.family) {
        (Some(pack), None) => {
            install::install_pack_atomically(&mut store, &manifest, pack, state.font_fetcher())?
        }
        (None, Some(family)) => {
            install::install_family(&mut store, &manifest, family, state.font_fetcher())?
        }
        _ => {
            return Err(ApiError::bad_request(
                "an install names exactly one of \"pack\" or \"family\"",
            ))
        }
    };

    state.clear_font_cache();
    Ok((
        StatusCode::CREATED,
        Json(FontInstallResponse {
            installed,
            families: store.families(),
        }),
    ))
}

/// A lock this server cleared on the way to opening the project, reported
/// once.
///
/// Additive and absent unless it happened, so a client written before this
/// existed reads the same summary it always did. Present on the *first*
/// summary after a reclaim and on none after that: it is a notice, and a
/// notice that never stops being delivered is noise the interface would have
/// to learn to dismiss.
#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct ReclaimedLock {
    /// The process that had left the lock behind.
    pid: u32,
    /// The machine it was taken on — this one.
    host: String,
    /// Milliseconds since the Unix epoch, when this server noticed.
    at: u64,
}

impl From<crate::state::ReclaimEvent> for ReclaimedLock {
    fn from(event: crate::state::ReclaimEvent) -> Self {
        Self {
            pid: event.pid,
            host: event.host,
            at: event.at,
        }
    }
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct ProjectSummary {
    id: ProjectId,
    #[serde(skip_serializing_if = "Option::is_none")]
    name: Option<String>,
    document_id: String,
    version: u64,
    layers: usize,
    /// See [`ReclaimedLock`]. Never set by a listing: a lock is reclaimed by
    /// opening a project, and listings deliberately do not open one.
    #[serde(skip_serializing_if = "Option::is_none")]
    reclaimed_lock: Option<ReclaimedLock>,
}

fn summarise(id: &ProjectId, document: &Document) -> ProjectSummary {
    let mut layers = 0;
    document.walk_layers(&mut |_| layers += 1);
    ProjectSummary {
        id: id.clone(),
        name: document.name.clone(),
        document_id: document.id.to_string(),
        version: document.version,
        layers,
        reclaimed_lock: None,
    }
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct ProjectList<T> {
    projects: Vec<T>,
    /// Projects this build cannot read. Always present; empty when every
    /// project loads (1.16.0).
    unreadable: Vec<crate::state::UnreadableProject>,
}

/// Only the workspace listing carries gallery metadata. A summary can
/// deliver a one-time lock recovery notice, which browsing must not drain.
#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct ProjectCard {
    #[serde(flatten)]
    summary: ProjectSummary,
    width: f64,
    height: f64,
    modified_ms: Option<i64>,
    is_template: bool,
}

impl ProjectCard {
    fn sort_name(&self) -> String {
        self.summary
            .name
            .as_deref()
            .filter(|n| !n.is_empty())
            .unwrap_or_else(|| self.summary.id.as_str())
            .to_lowercase()
    }
}

#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ProjectQuery {
    /// Substring to match against a project's id or name.
    #[serde(default)]
    query: Option<String>,
    /// How many to return. The cache is there so a big workspace stays
    /// usable; an unbounded listing would give that back.
    #[serde(default)]
    limit: Option<usize>,
    sort: Option<String>,
    templates_only: Option<String>,
}

/// How many projects a listing returns when the caller does not say.
const DEFAULT_LIMIT: usize = 200;

fn summarise_indexed(project: &assemblash_core::index::IndexedProject) -> ProjectSummary {
    ProjectSummary {
        id: project.id.clone(),
        name: project.name.clone(),
        document_id: project.document_id.clone(),
        version: project.version,
        layers: project.layers,
        reclaimed_lock: None,
    }
}

/// Preserve the original recent-project response, also without an index.
async fn recent_projects(
    State(state): State<AppState>,
    Query(query): Query<ProjectQuery>,
) -> Result<Json<ProjectList<ProjectSummary>>, ApiError> {
    let limit = query.limit.unwrap_or(12).min(DEFAULT_LIMIT);
    let Json(list) = list_projects(
        State(state),
        Query(ProjectQuery {
            limit: Some(limit),
            ..Default::default()
        }),
    )
    .await?;
    Ok(Json(ProjectList {
        projects: list.projects.into_iter().map(|card| card.summary).collect(),
        unreadable: list.unreadable,
    }))
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct PageSetList {
    page_sets: Vec<assemblash_core::page_sets::PageSetName>,
}

/// The page sets of the workspace, by name. Read-only; the files are not
/// opened, so a malformed set is listed and reported when it is read.
///
/// The directory scan runs on the blocking pool, not on the thread that
/// serves the other connections.
async fn list_page_sets(State(state): State<AppState>) -> Result<Json<PageSetList>, ApiError> {
    let page_sets = tokio::task::spawn_blocking(move || state.page_sets())
        .await
        .map_err(join_error)??;
    Ok(Json(PageSetList { page_sets }))
}

/// One page set, with its flat, ordered page list. Read-only.
///
/// Resolving reads every nested set file, so it runs on the blocking pool.
async fn get_page_set(
    State(state): State<AppState>,
    Path(name): Path<String>,
) -> Result<Json<assemblash_core::page_sets::ResolvedPageSet>, ApiError> {
    let name = assemblash_core::page_sets::PageSetName::new(name)?;
    let resolved = tokio::task::spawn_blocking(move || state.resolve_page_set(&name))
        .await
        .map_err(join_error)??;
    Ok(Json(resolved))
}

async fn list_projects(
    State(state): State<AppState>,
    Query(query): Query<ProjectQuery>,
) -> Result<Json<ProjectList<ProjectCard>>, ApiError> {
    let order = match query.sort.as_deref() {
        None => None,
        Some("modified") => Some(ProjectOrder::Modified),
        Some("name") => Some(ProjectOrder::Name),
        Some(_) => {
            return Err(ApiError::new(
                StatusCode::BAD_REQUEST,
                "invalidProjectSort",
                "sort must be modified or name",
            ))
        }
    };
    let templates_only = match query.templates_only.as_deref() {
        None | Some("false") => false,
        Some("true") => true,
        Some(_) => {
            return Err(ApiError::new(
                StatusCode::BAD_REQUEST,
                "invalidProjectFilter",
                "templatesOnly must be true or false",
            ))
        }
    };
    let limit = query.limit.unwrap_or(DEFAULT_LIMIT);
    let wanted = query.query.unwrap_or_default();
    tokio::task::spawn_blocking(move || {
        project_cards(&state, &wanted, order, templates_only, limit).map(Json)
    })
    .await
    .map_err(join_error)?
}

fn project_cards(
    state: &AppState,
    wanted: &str,
    order: Option<ProjectOrder>,
    templates_only: bool,
    limit: usize,
) -> Result<ProjectList<ProjectCard>, ApiError> {
    let needle = wanted.to_lowercase();
    if let Some((rows, mut unreadable)) = state.with_fresh_index(|index| {
        index.list(
            wanted,
            order.unwrap_or(ProjectOrder::Modified),
            templates_only,
            limit,
        )
    }) {
        unreadable.retain(|project| project.id.to_lowercase().contains(&needle));
        let projects = rows
            .into_iter()
            .map(|row| ProjectCard {
                summary: summarise_indexed(&row.project),
                width: row.project.width,
                height: row.project.height,
                modified_ms: row.modified_ms,
                is_template: row.is_template,
            })
            .collect();
        return Ok(ProjectList {
            projects,
            unreadable,
        });
    }

    // An unavailable cache cannot change the gallery's filters or order.
    // Read documents directly so listing never creates a writer session.
    let mut unreadable = Vec::new();
    let mut projects = Vec::new();
    for id in state.workspace().projects()? {
        let directory = state.workspace().project_dir(&id);
        let id_matches = id.as_str().to_lowercase().contains(&needle);
        let document = match storage::load(&directory) {
            Ok(document) => document,
            Err(error) => {
                state.report_unlisted(&id, &error);
                if id_matches {
                    unreadable.push(crate::state::UnreadableProject::new(
                        &id,
                        &error,
                        &state.client_paths(),
                    ));
                }
                continue;
            }
        };
        let is_template = !document.slots.is_empty();
        if (templates_only && !is_template)
            || (!id_matches
                && !document
                    .name
                    .as_deref()
                    .is_some_and(|name| name.to_lowercase().contains(&needle)))
        {
            continue;
        }
        let modified_ms = std::fs::metadata(directory.join(storage::DOCUMENT_FILE))
            .and_then(|metadata| metadata.modified())
            .ok()
            .and_then(|time| time.duration_since(std::time::UNIX_EPOCH).ok())
            .and_then(|elapsed| i64::try_from(elapsed.as_millis()).ok());
        projects.push(ProjectCard {
            summary: summarise(&id, &document),
            width: document.canvas.width,
            height: document.canvas.height,
            modified_ms,
            is_template,
        });
    }
    match order {
        Some(ProjectOrder::Modified) => projects.sort_by(|a, b| {
            b.modified_ms
                .cmp(&a.modified_ms)
                .then_with(|| a.summary.id.cmp(&b.summary.id))
        }),
        Some(ProjectOrder::Name) => {
            projects.sort_by_cached_key(|row| (row.sort_name(), row.summary.id.clone()))
        }
        // Preserve the directory order for older callers without a cache.
        None => {}
    }
    projects.truncate(limit);
    Ok(ProjectList {
        projects,
        unreadable,
    })
}

/// Width a thumbnail is rendered at.
///
/// Small on purpose: a project browser showing two hundred of these should
/// move a few hundred kilobytes, not a few hundred megabytes.
const THUMBNAIL_WIDTH: f64 = 240.0;

#[derive(Debug, Deserialize)]
struct ThumbnailQuery {
    view: Option<String>,
}

/// Gallery and tab requests must never open a writer session. Resolve fonts and
/// assets on each read and let the normal preview cache check the content.
async fn project_thumbnail(
    state: AppState,
    project: ProjectId,
    max_edge: f64,
) -> Result<axum::response::Response, ApiError> {
    let source = state.clone();
    let job = tokio::task::spawn_blocking(move || {
        let generation = source.previews().generation(project.as_str());
        let (document, directory) = source.current_document(&project)?;
        let long_edge = document.canvas.width.max(document.canvas.height);
        let scale = (max_edge / long_edge).min(1.0) as f32;
        crate::preview::check_canvas(scale, &document)?;
        let (fonts, fonts_generation) = source.fonts_for_keyed(&document)?;
        let (hrefs, assets_generation) = source.asset_hrefs_keyed(&document, &directory)?;
        Ok::<_, ApiError>(crate::preview::PreviewJob {
            project: project.as_str().to_owned(),
            document,
            fonts,
            fonts_generation,
            hrefs,
            assets_generation,
            scale,
            region: None,
            encoding: crate::preview::PngEncoding::Fast,
            generation,
        })
    })
    .await
    .map_err(join_error)??;
    render_preview(state, job).await
}

/// A small preview of a project, cached against the version it was made from.
///
/// Rendered here rather than in the cache because rendering needs the
/// renderer, and a stale thumbnail is impossible rather than merely unlikely:
/// the cache only returns one whose version matches the document's.
async fn thumbnail(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<ThumbnailQuery>,
) -> Result<impl IntoResponse, ApiError> {
    let project_id = ProjectId::new(id.clone())?;
    match query.view.as_deref() {
        Some("gallery") => return project_thumbnail(state, project_id, 320.0).await,
        Some("tab") => return project_thumbnail(state, project_id, 96.0).await,
        Some(_) => {
            return Err(ApiError::new(
                StatusCode::BAD_REQUEST,
                "invalidThumbnailView",
                "view must be gallery, tab or absent",
            ))
        }
        None => {}
    }
    let (document, directory) = read_for_render(&state, id)?;
    let version = document.version;

    if let Some(cached) = state
        .with_index(|index| index.thumbnail(&project_id, version))
        .flatten()
    {
        return Ok(png_response(cached));
    }

    let scale = (THUMBNAIL_WIDTH / document.canvas.width.max(1.0)).min(1.0) as f32;
    let fonts = state.fonts_for(&document)?;
    let hrefs = state.asset_hrefs(&document, &directory)?;
    // Rasterization and PNG encoding are CPU-bound; they belong off the async
    // workers, behind every other request the page is making.
    let bytes = tokio::task::spawn_blocking(move || -> Result<Vec<u8>, ApiError> {
        let rendered = render::png_for_loaded(&document, &fonts, &hrefs, scale)?;
        // The stored picture stays: it is a write.
        state.workspace().folder().check()?;
        state.with_index(|index| index.set_thumbnail(&project_id, version, &rendered.bytes));
        Ok(rendered.bytes)
    })
    .await
    .map_err(join_error)??;
    Ok(png_response(bytes))
}

fn png_response(bytes: impl Into<axum::body::Bytes>) -> axum::response::Response {
    (
        [
            (header::CONTENT_TYPE, "image/png"),
            // Keyed by document version in the cache, not in the URL, so a
            // browser must not hold its own copy.
            (header::CACHE_CONTROL, "no-store"),
        ],
        bytes.into(),
    )
        .into_response()
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct NewProject {
    id: ProjectId,
    width: f64,
    height: f64,
    #[serde(default)]
    background: Option<Color>,
    #[serde(default)]
    name: Option<String>,
}

async fn create_project(
    State(state): State<AppState>,
    ApiJson(request): ApiJson<NewProject>,
) -> Result<(StatusCode, Json<ProjectSummary>), ApiError> {
    let directory = state.workspace().project_dir(&request.id);
    let mut document = Document::new(&mut UlidIdSource, request.width, request.height);
    document.name = request.name;
    assemblash_core::ops::apply(
        &mut document,
        &Operation::UpdateCanvas(assemblash_core::ops::UpdateCanvas {
            background: request.background.map(Some),
            ..Default::default()
        }),
        &mut UlidIdSource,
    )
    .map_err(|error| match error {
        assemblash_core::ops::OpError::Invalid(source) => {
            SessionError::Storage(storage::StorageError::InvalidDocument {
                path: directory.join(storage::DOCUMENT_FILE),
                source,
            })
        }
        error => SessionError::Operation(error),
    })?;

    state.workspace().create_project_dir(&request.id)?;
    let session = assemblash_core::Session::create(&directory, document, now_millis())?;
    let summary = summarise(&request.id, session.document());
    state.adopt(&request.id, session)?;
    Ok((StatusCode::CREATED, Json(summary)))
}

async fn project_summary(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<ProjectSummary>, ApiError> {
    let id = ProjectId::new(id)?;
    let project = state.project_to_read(&id, now_millis())?;
    let session = lock_project(&project)?;
    let mut summary = summarise(&id, session.document());
    // Taken, not read: this is the one delivery of the notice. Opening the
    // project above is what may have produced it, so the very first summary
    // after a crash is the one that carries it.
    summary.reclaimed_lock = state.take_reclaim_event(id.as_str()).map(Into::into);
    Ok(Json(summary))
}

/// What a successful delete says. Nothing else is sayable: the project is
/// gone.
#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct ProjectDeleted {
    project: String,
}

/// What a successful rename says: the id every later call must pass.
#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct ProjectRenamed {
    project: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct RenameProjectRequest {
    /// The new project name, spelled like `POST /api/projects` spells one.
    name: String,
}

/// Deletes a project: `DELETE /api/projects/{id}`.
///
/// A project open in this server is closed on the way in; one locked by
/// another process is refused — a lock that may be live is never deleted
/// past, and this route has no undo.
async fn delete_project(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<ProjectDeleted>, ApiError> {
    let id = ProjectId::new(id)?;
    state.delete_project(&id)?;
    Ok(Json(ProjectDeleted {
        project: id.as_str().to_owned(),
    }))
}

/// Renames a project: `POST /api/projects/{id}/rename`.
///
/// The id *is* the directory name, so this renames the directory and every
/// later call uses the new name. The same closing and lock rules as the
/// delete route, and refused when the new name is taken.
async fn rename_project(
    State(state): State<AppState>,
    Path(id): Path<String>,
    ApiJson(request): ApiJson<RenameProjectRequest>,
) -> Result<Json<ProjectRenamed>, ApiError> {
    let id = ProjectId::new(id)?;
    let to = ProjectId::new(request.name)?;
    state.rename_project(&id, &to)?;
    Ok(Json(ProjectRenamed {
        project: to.as_str().to_owned(),
    }))
}

/// `POST /api/projects/{id}/duplicate`: the new project's id, and an
/// optional document name.
#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct DuplicateProjectRequest {
    /// The id of the new project.
    id: String,
    /// The document name of the copy. The source's name when omitted.
    #[serde(default)]
    name: Option<String>,
}

/// Makes a new project as a copy of this one (1.16.0): fresh ids, an empty
/// history, the assets copied and checked. `201` with the new project's
/// summary; `409 projectExists` when the id is taken.
async fn duplicate_project(
    State(state): State<AppState>,
    Path(id): Path<String>,
    ApiJson(request): ApiJson<DuplicateProjectRequest>,
) -> Result<(StatusCode, Json<ProjectSummary>), ApiError> {
    let id = ProjectId::new(id)?;
    let to = ProjectId::new(request.id)?;
    let name = request.name;
    let summary = tokio::task::spawn_blocking(move || -> Result<ProjectSummary, ApiError> {
        let document = state.duplicate_project(&id, &to, name)?;
        Ok(summarise(&to, &document))
    })
    .await
    .map_err(join_error)??;
    Ok((StatusCode::CREATED, Json(summary)))
}

/// `GET …/document?pageId=`: one page of a project with several pages.
#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct PageQuery {
    #[serde(default)]
    page_id: Option<String>,
}

/// `GET …/preview.svg`.
#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct PreviewSvgQuery {
    #[serde(default)]
    page_id: Option<String>,
    /// The document version that the interface shows. It only makes the URL
    /// a new one after a change, as in `preview.png`. The answer is always
    /// the document as it is now.
    #[serde(default, rename = "v")]
    _version: Option<String>,
}

async fn get_document(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<PageQuery>,
) -> Result<impl IntoResponse, ApiError> {
    let id = ProjectId::new(id)?;
    let page = parse_page_id(query.page_id)?;
    let project = state.project_to_read(&id, now_millis())?;
    let mut session = lock_project(&project)?;
    let Some(page) = page else {
        let revision = session.revision();
        return Ok(document_at_revision(session.document().clone(), revision));
    };
    let directory = session.project_dir().to_path_buf();
    let pages = ProjectPages::attach(&mut *session, &directory, now_millis())?;
    if !pages.pages().contains(&page) {
        return Err(assemblash_core::pages::PagesError::UnknownPage(page).into());
    }
    let (document, revision) = pages.page_at_revision(&page)?;
    Ok(document_at_revision(document, revision))
}

/// A document, with its revision beside it.
fn document_at_revision(
    document: Document,
    revision: String,
) -> ([(&'static str, String); 1], Json<Document>) {
    ([(PAGE_REVISION_HEADER, revision)], Json(document))
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct HistoryResponse {
    position: u64,
    head: u64,
    /// Full journal length before any tail limit. Undo also appends an entry.
    sequence: usize,
    entries: Vec<assemblash_core::history::JournalEntry>,
}

/// How many entries a tail may ask for, in one number.
///
/// The tail exists so an interface that shows recent work stops paying for
/// the whole journal on every read; a ceiling keeps a caller from asking for
/// it all by naming a large tail.
const HISTORY_TAIL_MAX: usize = 1000;

#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct HistoryQuery {
    /// Only the newest entries, when present. `position` and `head` always
    /// describe the whole journal, so a client can tell whether it has seen
    /// everything.
    #[serde(default)]
    tail: Option<usize>,
}

async fn get_history(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<HistoryQuery>,
) -> Result<Json<HistoryResponse>, ApiError> {
    let id = ProjectId::new(id)?;
    let project = state.project(&id, now_millis())?;
    let session = lock_project(&project)?;
    let entries = session.history().entries();
    let skip = query.tail.map_or(0, |tail| {
        entries
            .len()
            .saturating_sub(tail.clamp(1, HISTORY_TAIL_MAX))
    });
    Ok(Json(HistoryResponse {
        position: session.history().position(),
        head: session.history().head(),
        sequence: entries.len(),
        entries: entries[skip..].to_vec(),
    }))
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct ValidationResponse {
    valid: bool,
    errors: Vec<String>,
}

async fn validate_project(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<ValidationResponse>, ApiError> {
    let id = ProjectId::new(id)?;
    let project = state.project(&id, now_millis())?;
    let session = lock_project(&project)?;
    // An invalid document is reported, not refused: "tell me what is wrong
    // with this" has to answer rather than error.
    Ok(Json(match assemblash_core::validate(session.document()) {
        Ok(()) => ValidationResponse {
            valid: true,
            errors: Vec::new(),
        },
        Err(errors) => ValidationResponse {
            valid: false,
            errors: errors.errors().iter().map(ToString::to_string).collect(),
        },
    }))
}

#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct ActorRequest {
    #[serde(default)]
    kind: Option<String>,
    #[serde(default, alias = "detail")]
    name: Option<String>,
}

impl ActorRequest {
    /// The actor a request claims to be.
    ///
    /// An unrecognised kind is refused rather than folded into `human`: the
    /// audit trail is only worth having if "an agent did this" cannot be
    /// produced by a typo, in either direction.
    fn actor(&self) -> Result<Actor, ApiError> {
        let kind = match self.kind.as_deref().unwrap_or("agent") {
            "human" => ActorKind::Human,
            "agent" => ActorKind::Agent,
            "script" => ActorKind::Script,
            "adapter" => ActorKind::Adapter,
            other => {
                return Err(ApiError::bad_request(format!(
                    "unknown actor kind {other:?}: expected human, agent, script, or adapter"
                )))
            }
        };
        Ok(match &self.name {
            Some(name) => Actor::named(kind, name),
            None => Actor::new(kind),
        })
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct OperationRequest {
    /// The operation, still as JSON.
    ///
    /// Not an `Operation` yet, because the unknown-property check has to see
    /// the keys the client actually sent — serde has already discarded them
    /// by the time it hands back a typed value.
    operation: serde_json::Value,
    #[serde(default)]
    actor: ActorRequest,
    #[serde(default)]
    expected_version: Option<u64>,
    /// The revision of the page that this change was made for, from
    /// `x-assemblash-revision` or from an earlier answer (1.17.5). A version
    /// can come back after an undo and a new edit. A revision does not.
    #[serde(default)]
    expected_revision: Option<String>,
    #[serde(default)]
    dry_run: bool,
    /// The page to change, in a project with several pages. Without it the
    /// page is the one of the layers the operation names, or the first page
    /// for an operation that names none (1.17.1).
    #[serde(default)]
    page_id: Option<String>,
}

/// Checks a `pageId` from a request.
fn parse_page_id(page: Option<String>) -> Result<Option<DocumentId>, ApiError> {
    page.map(|page| {
        let page = DocumentId::new(page);
        if assemblash_core::pages::is_valid_page_id(&page) {
            Ok(page)
        } else {
            Err(assemblash_core::pages::PagesError::InvalidPageId(page.as_str().to_owned()).into())
        }
    })
    .transpose()
}

/// Checks an operation's property names, then parses it.
///
/// Two different answers, deliberately. A property the operation does not
/// have is a **refused operation** — the request was well formed and the
/// engine declined it, so `422`. Anything else the parser objects to is a
/// **malformed request**, so `400`, which is what the extractor would have
/// said before this check existed.
fn parse_operation(value: serde_json::Value) -> Result<Operation, ApiError> {
    assemblash_core::ops::check_properties(&value).map_err(SessionError::Operation)?;
    serde_json::from_value(value).map_err(|error| {
        ApiError::new(
            StatusCode::BAD_REQUEST,
            "malformedRequest",
            error.to_string(),
        )
    })
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct OperationResponse {
    version: u64,
    dry_run: bool,
    /// The page the operation changed. Present for a project with several
    /// pages, and when the request named a page.
    #[serde(skip_serializing_if = "Option::is_none")]
    page_id: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    transaction: Option<String>,
    #[serde(flatten)]
    outcome: OpOutcome,
    /// What the change made worse, for the layers it touched (DEF-28).
    ///
    /// The same warnings the MCP write tools report and an export would
    /// give (`textOverflowsBox`, `wordBrokenMidWord`), measured when the
    /// write lands rather than only at export. Omitted when there is
    /// nothing to say, and never present for a dry run.
    #[serde(skip_serializing_if = "Vec::is_empty")]
    warnings: Vec<ExportWarning>,
    /// The document as this write left it, when the caller asked with
    /// `?includeDocument=true`. The same value `GET …/document` serves;
    /// absent otherwise, so a caller that never asked sees no change in
    /// shape.
    #[serde(skip_serializing_if = "Option::is_none")]
    document: Option<Document>,
    /// The revision of `document`, for the `expectedRevision` of the next
    /// write.
    #[serde(skip_serializing_if = "Option::is_none")]
    revision: Option<String>,
}

/// Query flags the write routes take.
///
/// The body schema stays untouched — these are transport options, not part of
/// the operation. `includeDocument` asks the response to carry the document
/// exactly as `GET …/document` would serve it, so a client that applies every
/// operation does not need a second round trip to learn the state it just
/// produced.
#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct WriteQuery {
    #[serde(default)]
    include_document: Option<bool>,
}

/// A blocking task that died before it could answer.
///
/// The task holds no state the server must repair: a project lock dies with
/// the thread that held it, and everything the task had already done — a
/// journalled operation, a rendered PNG — is on disk or was not done at all.
fn join_error(error: tokio::task::JoinError) -> ApiError {
    ApiError::new(
        StatusCode::INTERNAL_SERVER_ERROR,
        "internal",
        error.to_string(),
    )
}

async fn apply_operation(
    State(state): State<AppState>,
    Path(id): Path<String>,
    source: Source,
    sent: RequestId,
    Query(write): Query<WriteQuery>,
    ApiJson(request): ApiJson<OperationRequest>,
) -> Result<Json<OperationResponse>, ApiError> {
    let id = ProjectId::new(id)?;
    let actor = request.actor.actor()?;
    let operation = parse_operation(request.operation)?;
    let expected_version = request.expected_version;
    let dry_run = request.dry_run;
    let include_document = write.include_document.unwrap_or(false);

    // Everything from opening the project onward blocks: the apply journals
    // with an fsync and rewrites the document, and a project lock is a
    // `std::sync` mutex that must never sit across an await. The work runs on
    // the blocking pool, so reads and previews behind it keep moving.
    let page_id = parse_page_id(request.page_id)?;
    let response = tokio::task::spawn_blocking(move || -> Result<OperationResponse, ApiError> {
        let project = state.project(&id, now_millis())?;
        let mut session = lock_project(&project)?;
        let directory = session.project_dir().to_path_buf();
        let named = page_id.is_some();
        let mut pages = ProjectPages::attach(&mut *session, &directory, now_millis())?;
        let report_page = |pages: &ProjectPages<&mut assemblash_core::Session>,
                           page: &DocumentId| {
            (named || pages.is_paged()).then(|| page.as_str().to_owned())
        };
        if let Some(expected) = &request.expected_revision {
            let page = pages.target_page(page_id.as_ref(), std::slice::from_ref(&operation))?;
            pages.check_revision(&page, Some(expected))?;
        }

        if dry_run {
            let (page, outcome) = pages.dry_run(
                page_id.as_ref(),
                &operation,
                expected_version,
                &mut UlidIdSource,
            )?;
            return Ok(OperationResponse {
                version: pages.page_document(&page)?.version,
                dry_run: true,
                page_id: report_page(&pages, &page),
                transaction: None,
                outcome,
                warnings: Vec::new(),
                document: None,
                revision: None,
            });
        }

        let (page, outcome, transaction) = pages.apply_to(
            page_id.as_ref(),
            &operation,
            &actor,
            now_millis(),
            expected_version,
            &mut UlidIdSource,
        )?;
        state
            .events()
            .note_request(id.as_str(), &sent, transaction.as_str());
        let (document, revision) = written_page(&pages, &page, include_document)?;
        let reported = report_page(&pages, &page);
        let on_root = page == *pages.root_id();
        drop(pages);
        if on_root {
            state.notify_write(id.as_str(), &session, source);
        } else {
            // The activity feed describes the root page's history. A change
            // to another page invalidates the workspace views instead.
            state.notify_workspace();
        }
        drop(session);
        let touched = [outcome.created.clone(), outcome.changed.clone()].concat();
        let version = document.version;
        let warnings = write_warnings(&state, &document, &touched);
        Ok(OperationResponse {
            version,
            dry_run: false,
            page_id: reported,
            transaction: Some(transaction.to_string()),
            outcome,
            warnings,
            document: include_document.then_some(document),
            revision,
        })
    })
    .await
    .map_err(join_error)??;
    Ok(Json(response))
}

/// The page as a write left it, with its revision when the answer has the
/// document.
fn written_page(
    pages: &ProjectPages<&mut assemblash_core::Session>,
    page: &DocumentId,
    with_revision: bool,
) -> Result<(Document, Option<String>), ApiError> {
    if !with_revision {
        return Ok((pages.page_document(page)?, None));
    }
    let (document, revision) = pages.page_at_revision(page)?;
    Ok((document, Some(revision)))
}

/// What a write made worse, for the layers it touched (DEF-28).
///
/// Only text layers can produce these, so a change that touched none loads
/// no fonts and measures nothing. The check is the export's own, so the HTTP
/// write response and the MCP write response cannot disagree. The warnings
/// carry layer ids, never paths; the project directory the renderer takes is
/// only read for the SVG-asset check, and an unreadable asset produces no
/// warning rather than a wrong one, so the document as served is measured
/// with the directory it came from.
fn write_warnings(
    state: &AppState,
    document: &Document,
    touched: &[assemblash_core::LayerId],
) -> Vec<ExportWarning> {
    if touched.is_empty() {
        return Vec::new();
    }
    assemblash_renderer::warnings::text_write_warnings(
        document,
        touched,
        std::path::Path::new(""),
        |isolated| {
            state.fonts_for(isolated).map_err(|error| {
                format!(
                    "{}: {} ({})",
                    error.code(),
                    error.message(),
                    error.details()
                )
            })
        },
    )
}

#[derive(Debug, Deserialize)]
#[serde(untagged)]
enum OperationBatchCommand {
    Operation(Box<Operation>),
    Macro(OperationBatchMacro),
}

#[derive(Debug, Deserialize)]
#[serde(
    tag = "op",
    rename_all = "camelCase",
    rename_all_fields = "camelCase",
    deny_unknown_fields
)]
enum OperationBatchMacro {
    InsertLayerTree {
        source_project: String,
        layers: Vec<Layer>,
        #[serde(default)]
        position: LayerPosition,
        #[serde(default)]
        offset_x: f64,
        #[serde(default)]
        offset_y: f64,
    },
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct OperationBatchRequest {
    expected_version: u64,
    /// As [`OperationRequest::expected_revision`].
    #[serde(default)]
    expected_revision: Option<String>,
    label: String,
    /// The commands, still as JSON, for the same reason as
    /// [`OperationRequest::operation`]: each one is property-checked before
    /// it is parsed.
    commands: Vec<serde_json::Value>,
    #[serde(default)]
    actor: ActorRequest,
    /// The page to change, as for [`OperationRequest::page_id`]. One batch
    /// changes one page.
    #[serde(default)]
    page_id: Option<String>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct OperationBatchResponse {
    version: u64,
    /// The page the batch changed, as in [`OperationResponse`].
    #[serde(skip_serializing_if = "Option::is_none")]
    page_id: Option<String>,
    transaction_id: String,
    #[serde(flatten)]
    outcome: OpOutcome,
    /// The document as this batch left it, when the caller asked with
    /// `?includeDocument=true`. The same value `GET …/document` serves;
    /// absent otherwise.
    #[serde(skip_serializing_if = "Option::is_none")]
    document: Option<Document>,
    /// As [`OperationResponse::revision`].
    #[serde(skip_serializing_if = "Option::is_none")]
    revision: Option<String>,
}

/// Applies several existing operations as one reversible UI command.
///
/// The clipboard macro is transport sugar only. It is expanded against a
/// cloned document into ordinary create/update operations, then the exact
/// expanded sequence is validated again, journalled, and saved atomically by
/// `Session::apply_batch`.
async fn apply_operation_batch(
    State(state): State<AppState>,
    Path(id): Path<String>,
    source: Source,
    sent: RequestId,
    Query(write): Query<WriteQuery>,
    ApiJson(request): ApiJson<OperationBatchRequest>,
) -> Result<Json<OperationBatchResponse>, ApiError> {
    if request.commands.is_empty() {
        return Err(ApiError::bad_request(
            "an operation batch needs at least one command",
        ));
    }
    if request.commands.len() > 500 {
        return Err(ApiError::bad_request(
            "an operation batch may contain at most 500 commands",
        ));
    }
    let label = request.label.trim().to_owned();
    if label.is_empty() || label.len() > 120 {
        return Err(ApiError::bad_request(
            "an operation batch label must contain 1 to 120 characters",
        ));
    }

    let id = ProjectId::new(id)?;
    let actor = request.actor.actor()?;
    let expected_version = request.expected_version;
    let include_document = write.include_document.unwrap_or(false);
    let page_id = parse_page_id(request.page_id.clone())?;

    // Blocking from the project open onward, for the same reason as
    // [`apply_operation`]: the journal fsync and the document rewrite are
    // disk work behind a `std::sync` lock.
    let response =
        tokio::task::spawn_blocking(move || -> Result<OperationBatchResponse, ApiError> {
            let project = state.project(&id, now_millis())?;
            let mut session = lock_project(&project)?;
            let directory = session.project_dir().to_path_buf();
            let named = page_id.is_some();
            let mut pages = ProjectPages::attach(&mut *session, &directory, now_millis())?;

            // The page comes from the plain operations; a paste macro reads
            // its source layers from that same page.
            let plain: Vec<Operation> = request
                .commands
                .iter()
                .filter_map(|command| {
                    match serde_json::from_value::<OperationBatchCommand>(command.clone()) {
                        Ok(OperationBatchCommand::Operation(operation)) => Some(*operation),
                        _ => None,
                    }
                })
                .collect();
            let page = pages.target_page(page_id.as_ref(), &plain)?;
            pages.check_revision(&page, request.expected_revision.as_deref())?;
            let mut candidate = pages.page_document(&page)?;
            if expected_version != candidate.version {
                return Err(SessionError::VersionConflict {
                    expected: expected_version,
                    actual: candidate.version,
                }
                .into());
            }

            let mut compiled = Vec::new();
            let mut generated = RecordingIds::default();
            for command in request.commands {
                assemblash_core::ops::check_properties(&command)
                    .map_err(SessionError::Operation)?;
                let command: OperationBatchCommand =
                    serde_json::from_value(command).map_err(|error| {
                        ApiError::new(
                            StatusCode::BAD_REQUEST,
                            "malformedRequest",
                            error.to_string(),
                        )
                    })?;
                match command {
                    OperationBatchCommand::Operation(operation) => {
                        apply_compiled(&mut candidate, *operation, &mut compiled, &mut generated)?;
                    }
                    OperationBatchCommand::Macro(OperationBatchMacro::InsertLayerTree {
                        source_project,
                        layers,
                        position,
                        offset_x,
                        offset_y,
                    }) => {
                        if source_project != id.as_str() {
                            return Err(ApiError::bad_request(
                                "insertLayerTree is restricted to the current project",
                            ));
                        }
                        if layers.is_empty() {
                            return Err(ApiError::bad_request(
                                "insertLayerTree needs at least one layer",
                            ));
                        }
                        insert_layer_tree(
                            &mut candidate,
                            &layers,
                            &position,
                            offset_x,
                            offset_y,
                            &mut compiled,
                            &mut generated,
                        )?;
                    }
                }
            }

            let mut replay = ReplayThenUlid::new(generated.raws);
            let (page, outcome, transaction) = pages.apply_batch(
                Some(&page),
                &label,
                &compiled,
                &actor,
                now_millis(),
                Some(expected_version),
                &mut replay,
            )?;
            state
                .events()
                .note_request(id.as_str(), &sent, transaction.as_str());
            let (document, revision) = written_page(&pages, &page, include_document)?;
            let reported = (named || pages.is_paged()).then(|| page.as_str().to_owned());
            let on_root = page == *pages.root_id();
            drop(pages);
            if on_root {
                state.notify_write(id.as_str(), &session, source);
            } else {
                state.notify_workspace();
            }
            Ok(OperationBatchResponse {
                version: document.version,
                page_id: reported,
                transaction_id: transaction.to_string(),
                outcome,
                document: include_document.then_some(document),
                revision,
            })
        })
        .await
        .map_err(join_error)??;
    Ok(Json(response))
}

/// `POST /api/projects/{id}/generated-layers`: a chart, table or QR code.
#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct AddGeneratedRequest {
    /// The spec, tagged by `kind`: `chart`, `table` or `qr`. Give this or
    /// `csv`, not both.
    #[serde(default)]
    spec: Option<assemblash_export::generate::GeneratedSpec>,
    /// CSV text to make a chart or table spec from, with default settings.
    #[serde(default)]
    csv: Option<CsvSource>,
    /// The layer box. At the origin, at the generated size, when absent.
    #[serde(default)]
    transform: Option<assemblash_core::Transform>,
    /// Where in the tree. The top of the root list when absent.
    #[serde(default)]
    position: Option<assemblash_core::ops::LayerPosition>,
    /// With no `transform`: in the middle of the canvas instead of at the
    /// origin.
    #[serde(default)]
    centered: bool,
    #[serde(default)]
    name: Option<String>,
    /// The page. Only the root page takes generated layers.
    #[serde(default)]
    page_id: Option<String>,
    #[serde(default)]
    actor: ActorRequest,
    #[serde(default)]
    expected_version: Option<u64>,
    /// The page revision that the change was written against (1.17.7).
    #[serde(default, deserialize_with = "crate::pages::named_check")]
    expected_revision: Option<String>,
}

/// `PUT /api/projects/{id}/generated-layers/{layer}`: make it again.
#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct RegenerateRequest {
    /// A whole new spec of the same kind.
    #[serde(default)]
    spec: Option<assemblash_export::generate::GeneratedSpec>,
    /// A new chart type, for a chart layer.
    #[serde(default)]
    chart_type: Option<assemblash_export::generate::ChartType>,
    /// The page. Only the root page takes generated layers.
    #[serde(default)]
    page_id: Option<String>,
    #[serde(default)]
    actor: ActorRequest,
    #[serde(default)]
    expected_version: Option<u64>,
    /// The page revision that the change was written against (1.17.7).
    #[serde(default, deserialize_with = "crate::pages::named_check")]
    expected_revision: Option<String>,
}

/// CSV text for a chart or a table.
#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct CsvSource {
    /// `chart` or `table`.
    kind: String,
    /// The chart type, for a chart. A bar chart when absent.
    #[serde(default)]
    chart_type: Option<assemblash_export::generate::ChartType>,
    /// The CSV text.
    text: String,
    /// A chart title.
    #[serde(default)]
    title: Option<String>,
    /// The label family. When absent: the default family if the workspace
    /// has it, otherwise the first installed family by name. The spec
    /// records the family that was used.
    #[serde(default)]
    font_family: Option<String>,
}

/// The family a CSV spec draws with when the request names none.
fn csv_font_family(state: &AppState, requested: Option<&str>) -> Result<String, ApiError> {
    use assemblash_export::generate::DEFAULT_FONT_FAMILY;
    if let Some(family) = requested {
        return Ok(family.to_owned());
    }
    let store = state.font_store()?;
    let mut families: Vec<&str> = store
        .records()
        .iter()
        .map(|face| face.family.as_str())
        .collect();
    if families.contains(&DEFAULT_FONT_FAMILY) {
        return Ok(DEFAULT_FONT_FAMILY.to_owned());
    }
    families.sort_unstable();
    Ok(families
        .first()
        .map_or(DEFAULT_FONT_FAMILY, |family| family)
        .to_owned())
}

impl AddGeneratedRequest {
    /// The spec to draw, from `spec` or from `csv`.
    fn resolved_spec(
        &self,
        state: &AppState,
    ) -> Result<assemblash_export::generate::GeneratedSpec, ApiError> {
        use assemblash_export::generate::{ChartSpec, ChartType, GeneratedSpec, TableSpec};
        match (&self.spec, &self.csv) {
            (Some(spec), None) => Ok(spec.clone()),
            (None, Some(csv)) => match csv.kind.as_str() {
                "chart" => {
                    let mut spec =
                        ChartSpec::from_csv(csv.chart_type.unwrap_or(ChartType::Bar), &csv.text)
                            .map_err(crate::generated::generate_error)?;
                    spec.title.clone_from(&csv.title);
                    spec.font_family = Some(csv_font_family(state, csv.font_family.as_deref())?);
                    Ok(GeneratedSpec::Chart(spec))
                }
                "table" => {
                    let mut spec =
                        TableSpec::from_csv(&csv.text).map_err(crate::generated::generate_error)?;
                    spec.font_family = Some(csv_font_family(state, csv.font_family.as_deref())?);
                    Ok(GeneratedSpec::Table(spec))
                }
                _ => Err(ApiError::new(
                    StatusCode::UNPROCESSABLE_ENTITY,
                    "invalidGeneratorSpec",
                    "csv.kind: use chart or table",
                )),
            },
            _ => Err(ApiError::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "invalidGeneratorSpec",
                "give spec or csv, not both and not neither",
            )),
        }
    }
}

/// Loads the fonts a spec needs from the workspace store.
pub(crate) fn generator_fonts(
    state: &AppState,
    spec: &assemblash_export::generate::GeneratedSpec,
) -> Result<assemblash_renderer::LoadedFonts, ApiError> {
    let families = crate::generated::families_for(spec);
    if families.is_empty() {
        return Ok(assemblash_renderer::LoadedFonts::from_bytes([]));
    }
    Ok(state.font_store()?.load_available_families(&families)?)
}

async fn add_generated_layer(
    State(state): State<AppState>,
    Path(id): Path<String>,
    source: Source,
    sent: RequestId,
    ApiJson(request): ApiJson<AddGeneratedRequest>,
) -> Result<(StatusCode, Json<crate::generated::GeneratedOutcome>), ApiError> {
    let id = ProjectId::new(id)?;
    let actor = request.actor.actor()?;
    let response = tokio::task::spawn_blocking(move || {
        let spec = request.resolved_spec(&state)?;
        let fonts = generator_fonts(&state, &spec)?;
        let project = state.project(&id, now_millis())?;
        let mut session = lock_project(&project)?;
        let page = request.page_id.map(assemblash_core::DocumentId::new);
        crate::generated::check_page(
            &mut session,
            page.as_ref(),
            request.expected_revision.as_deref(),
        )?;
        let outcome = crate::generated::with_asset_notice(
            &mut session,
            Some((&state, id.as_str())),
            |session| {
                crate::generated::add(
                    session,
                    &spec,
                    fonts.font_set(),
                    crate::generated::Placement {
                        position: request.position,
                        transform: request.transform,
                        origin: (0.0, 0.0),
                        centered: request.centered,
                        name: request.name,
                    },
                    &actor,
                    request.expected_version,
                )
            },
        )?;
        state
            .events()
            .note_request(id.as_str(), &sent, &outcome.transaction);
        // A generated layer goes to the root page. In a project with several
        // pages, attaching adopts this one edit into the project journal, so
        // project undo reaches it.
        let directory = session.project_dir().to_path_buf();
        ProjectPages::attach(&mut *session, &directory, now_millis())?;
        state.notify_write(id.as_str(), &session, source);
        Ok::<_, ApiError>(outcome)
    })
    .await
    .map_err(join_error)??;
    Ok((StatusCode::CREATED, Json(response)))
}

async fn regenerate_layer(
    State(state): State<AppState>,
    Path((id, layer)): Path<(String, String)>,
    source: Source,
    sent: RequestId,
    ApiJson(request): ApiJson<RegenerateRequest>,
) -> Result<Json<crate::generated::GeneratedOutcome>, ApiError> {
    let id = ProjectId::new(id)?;
    let layer = assemblash_core::LayerId::new(layer);
    let actor = request.actor.actor()?;
    let response = tokio::task::spawn_blocking(move || {
        let project = state.project(&id, now_millis())?;
        let mut session = lock_project(&project)?;
        let page = request.page_id.map(assemblash_core::DocumentId::new);
        crate::generated::check_page(
            &mut session,
            page.as_ref(),
            request.expected_revision.as_deref(),
        )?;
        // The fonts follow the spec that will be drawn, which may be the
        // recorded one.
        let spec = match &request.spec {
            Some(spec) => spec.clone(),
            None => crate::generated::recorded_spec(session.document(), &layer)?,
        };
        let fonts = generator_fonts(&state, &spec)?;
        let outcome = crate::generated::with_asset_notice(
            &mut session,
            Some((&state, id.as_str())),
            |session| {
                crate::generated::regenerate(
                    session,
                    &layer,
                    crate::generated::Regenerate {
                        spec: request.spec,
                        chart_type: request.chart_type,
                    },
                    fonts.font_set(),
                    &actor,
                    request.expected_version,
                )
            },
        )?;
        state
            .events()
            .note_request(id.as_str(), &sent, &outcome.transaction);
        // A generated layer goes to the root page. In a project with several
        // pages, attaching adopts this one edit into the project journal, so
        // project undo reaches it.
        let directory = session.project_dir().to_path_buf();
        ProjectPages::attach(&mut *session, &directory, now_millis())?;
        state.notify_write(id.as_str(), &session, source);
        Ok::<_, ApiError>(outcome)
    })
    .await
    .map_err(join_error)??;
    Ok(Json(response))
}

// Reject incomplete or null guards. A malformed agent undo must never
// fall through to an unconditional undo.
#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PageListQuery {
    /// Name each step that undo and redo can reach, too.
    #[serde(default)]
    all_steps: bool,
}

/// `GET /api/projects/{id}/pages`: the pages, in order.
async fn list_pages(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<PageListQuery>,
    find: FindRequests,
) -> Result<Json<crate::pages::PageList>, ApiError> {
    let id = ProjectId::new(id)?;
    let list = tokio::task::spawn_blocking(move || -> Result<_, ApiError> {
        let project = state.project_to_read(&id, now_millis())?;
        let mut session = lock_project(&project)?;
        let mut list = crate::pages::list(&mut session)?;
        let steps = [&mut list.undo_step, &mut list.redo_step];
        state.name_requests(id.as_str(), &find, steps.into_iter().flatten().flatten());
        if query.all_steps {
            list.all_steps = Some(crate::pages::all_steps(&mut session)?);
        }
        Ok(list)
    })
    .await
    .map_err(join_error)??;
    Ok(Json(list))
}

/// The body of `POST /api/projects/{id}/pages`.
#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PageChangeRequest {
    #[serde(flatten)]
    change: crate::pages::PageChange,
    /// The page list the change was written against.
    #[serde(default)]
    expected_pages: Option<Vec<String>>,
    /// Make every check and change nothing.
    #[serde(default)]
    dry_run: bool,
    #[serde(default)]
    actor: ActorRequest,
}

/// `POST /api/projects/{id}/pages`: one page list change, one undo step.
async fn change_pages(
    State(state): State<AppState>,
    Path(id): Path<String>,
    sent: RequestId,
    body: axum::body::Bytes,
) -> Result<Json<crate::pages::PageChangeOutcome>, ApiError> {
    let id = ProjectId::new(id)?;
    let fields: serde_json::Value = serde_json::from_slice(&body)
        .map_err(|source| ApiError::bad_request(source.to_string()))?;
    crate::pages::PageChange::check_fields(&fields).map_err(ApiError::bad_request)?;
    // From the bytes and not from `fields`: a value keeps the last one of two
    // equal keys, and has no line and column for the message.
    let request: PageChangeRequest = serde_json::from_slice(&body)
        .map_err(|source| ApiError::bad_request(source.to_string()))?;
    let actor = request.actor.actor()?;
    // A page list change journals with an fsync and writes page files.
    let outcome = tokio::task::spawn_blocking(move || -> Result<_, ApiError> {
        let project = state.project(&id, now_millis())?;
        let mut session = lock_project(&project)?;
        let outcome = crate::pages::change(
            &mut session,
            request.change,
            &actor,
            request.expected_pages.as_deref(),
            request.dry_run,
        )?;
        if !outcome.dry_run {
            if let Some(transaction) = &outcome.transaction {
                state.events().note_request(id.as_str(), &sent, transaction);
            }
            state.notify_workspace();
        }
        Ok(outcome)
    })
    .await
    .map_err(join_error)??;
    Ok(Json(outcome))
}

#[derive(Debug, Deserialize)]
#[serde(untagged, rename_all_fields = "camelCase", deny_unknown_fields)]
enum HistoryStepRequest {
    Plain {
        #[serde(default)]
        actor: ActorRequest,
    },
    Agent {
        #[serde(default)]
        actor: ActorRequest,
        expected_version: u64,
        agent_transaction: String,
    },
    /// Take this step or none (1.17.7). A string, so that `null` stays a
    /// refusal and never becomes an undo without a check.
    Checked {
        #[serde(default)]
        actor: ActorRequest,
        expected_transaction: String,
    },
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct HistoryStepResponse {
    transaction: String,
    version: u64,
    /// The page the step changed, for a project with several pages. A page
    /// list change reports the root page.
    #[serde(skip_serializing_if = "Option::is_none")]
    page_id: Option<String>,
    /// The revision of that page after the step (1.17.7).
    revision: String,
    /// The step that undo takes back next, or `null` (1.17.7).
    undo_step: Option<crate::pages::StepInfo>,
    /// The step that redo brings back next, or `null` (1.17.7).
    redo_step: Option<crate::pages::StepInfo>,
}

async fn undo(
    State(state): State<AppState>,
    Path(id): Path<String>,
    source: Source,
    find: FindRequests,
    body: axum::body::Bytes,
) -> Result<Json<HistoryStepResponse>, ApiError> {
    history_step(state, id, source, find, &body, true).await
}

async fn redo(
    State(state): State<AppState>,
    Path(id): Path<String>,
    source: Source,
    find: FindRequests,
    body: axum::body::Bytes,
) -> Result<Json<HistoryStepResponse>, ApiError> {
    history_step(state, id, source, find, &body, false).await
}

async fn history_step(
    state: AppState,
    id: String,
    source: Source,
    find: FindRequests,
    body: &[u8],
    undoing: bool,
) -> Result<Json<HistoryStepResponse>, ApiError> {
    let id = ProjectId::new(id)?;
    // An empty body still requests an ordinary history step.
    let request: HistoryStepRequest = if body.iter().all(u8::is_ascii_whitespace) {
        HistoryStepRequest::Plain {
            actor: ActorRequest::default(),
        }
    } else {
        serde_json::from_slice(body).map_err(|source| ApiError::bad_request(source.to_string()))?
    };
    let (actor, guard, expected) = match request {
        HistoryStepRequest::Plain { actor } => (actor.actor()?, None, None),
        HistoryStepRequest::Checked {
            actor,
            expected_transaction,
        } => (actor.actor()?, None, Some(expected_transaction)),
        HistoryStepRequest::Agent {
            actor,
            expected_version,
            agent_transaction,
        } if undoing => (
            actor.actor()?,
            Some((expected_version, agent_transaction)),
            None,
        ),
        HistoryStepRequest::Agent { .. } => {
            return Err(ApiError::bad_request(
                "agentTransaction applies only to undo",
            ));
        }
    };

    // An undo or a redo journals with an fsync and rewrites the document —
    // the same disk work a write does, on the blocking pool for the same
    // reason.
    let response = tokio::task::spawn_blocking(move || -> Result<HistoryStepResponse, ApiError> {
        let project = state.project(&id, now_millis())?;
        let mut session = lock_project(&project)?;
        let directory = session.project_dir().to_path_buf();
        let mut pages = ProjectPages::attach(&mut *session, &directory, now_millis())?;

        // The page the step changes: the page of a page edit, or the root
        // page for a page list change and for a project without pages.
        let step = if undoing {
            pages.latest_entry()
        } else {
            pages.next_redo_entry()
        };
        let (page, page_edit) = match step.map(|entry| &entry.kind) {
            Some(PageEntryKind::PageEdit { page, .. }) => (page.clone(), true),
            _ => (pages.root_id().clone(), false),
        };
        // The activity feed follows the root page's own history: a root
        // page edit, or any step of a project without pages.
        let root_history_step = !pages.is_paged() || (page_edit && page == *pages.root_id());

        // Compared and changed under the same lock.
        if let Some(expected) = expected {
            pages
                .check_step(undoing, &expected)
                .map_err(|error| state.step_refusal(error))?;
        }

        // Check the journal and undo under the same lock. Versions can be
        // reused after an undo. A version match alone is insufficient.
        if let Some((version, target)) = guard {
            let newest_agent_edit = if pages.is_paged() {
                pages.latest_entry().is_some_and(|entry| {
                    entry.actor.kind == ActorKind::Agent
                        && matches!(
                            &entry.kind,
                            PageEntryKind::PageEdit { page_transaction, .. }
                                if page_transaction.as_str() == target
                        )
                }) && pages.page_document(&page)?.version == version
            } else {
                let root = pages.root_session();
                root.version() == version
                    && root.history().entries().last().is_some_and(|entry| {
                        entry.actor.kind == ActorKind::Agent
                            && entry.transaction.as_str() == target
                            && !entry.operations().is_empty()
                    })
            };
            if !newest_agent_edit {
                return Err(ApiError::new(
                    StatusCode::CONFLICT,
                    "agentStepChanged",
                    "the selected agent edit is not the latest journal entry at this version",
                ));
            }
        }
        let transaction = if undoing {
            pages.undo(&actor, now_millis(), &mut UlidIdSource)?
        } else {
            pages.redo(&actor, now_millis(), &mut UlidIdSource)?
        };
        let (version, revision) = pages.page_revision(&page)?;
        let paged = pages.is_paged();
        let (undo_step, redo_step) = pages.next_steps();
        let mut undo_step = undo_step.map(crate::pages::StepInfo::from);
        let mut redo_step = redo_step.map(crate::pages::StepInfo::from);
        state.name_requests(
            id.as_str(),
            &find,
            undo_step.iter_mut().chain(&mut redo_step),
        );
        drop(pages);
        if root_history_step {
            state.notify_write(id.as_str(), &session, source);
        } else {
            state.notify_workspace();
        }
        Ok(HistoryStepResponse {
            transaction: transaction.to_string(),
            version,
            page_id: paged.then(|| page.as_str().to_owned()),
            revision,
            undo_step,
            redo_step,
        })
    })
    .await
    .map_err(join_error)??;
    Ok(Json(response))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AssetUpload {
    /// Name the file arrived under. Only its extension is used.
    filename: String,
    /// The page whose document lists the asset. The root page when absent.
    #[serde(default)]
    page_id: Option<String>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct AssetResponse {
    asset: assemblash_core::Asset,
    version: u64,
    /// The revision of the page directly before and after the import
    /// (1.17.7). An import changes the revision, so a client that read the
    /// page before it compares the first and continues with the second.
    previous_revision: String,
    revision: String,
}

/// Imports an uploaded file into a project's `assets/` directory.
///
/// The client's filename contributes **only its extension**. The stored name
/// is the content hash, exactly as `import_asset` has always produced it, so
/// there is no path in this handler that a caller can influence — which is the
/// only reliable way to keep an upload inside the project root (PRD §10.1).
async fn upload_asset(
    State(state): State<AppState>,
    Extension(limits): Extension<BodyLimits>,
    Path(id): Path<String>,
    Query(upload): Query<AssetUpload>,
    body: Result<axum::body::Bytes, BytesRejection>,
) -> Result<(StatusCode, Json<AssetResponse>), ApiError> {
    let body = uploaded(body, limits.asset)?;
    let id = ProjectId::new(id)?;
    let extension = extension_of(&upload.filename)?;
    let page_id = parse_page_id(upload.page_id)?;

    let project = state.project(&id, now_millis())?;
    let mut session = lock_project(&project)?;

    // Written to a scratch file inside the project so the importer — which
    // sanitises SVGs and hashes what it stores — is the same code path the CLI
    // uses. The scratch name is ours, not the caller's.
    let scratch = session
        .project_dir()
        .join(format!("upload.{extension}.tmp"));
    std::fs::write(&scratch, &body).map_err(|source| {
        ApiError::from(assemblash_core::storage::StorageError::Io {
            operation: "writing",
            path: scratch.clone(),
            source,
        })
    })?;
    // The importer takes the extension from the file name, so the scratch file
    // is renamed to one carrying only the extension we accepted.
    let named = session.project_dir().join(format!("upload.{extension}"));
    let import = std::fs::rename(&scratch, &named)
        .map_err(|source| {
            ApiError::from(assemblash_core::storage::StorageError::Io {
                operation: "replacing",
                path: named.clone(),
                source,
            })
        })
        .and_then(|()| {
            storage::import_asset(session.project_dir(), &named, &mut UlidIdSource)
                .map_err(ApiError::from)
        });
    let _ = std::fs::remove_file(&named);
    let _ = std::fs::remove_file(&scratch);

    let asset = import?;
    let (version, previous_revision, revision) = match page_id {
        None => {
            let previous = session.revision();
            session.register_asset(asset.clone())?;
            (session.version(), previous, session.revision())
        }
        Some(page) => {
            let directory = session.project_dir().to_path_buf();
            let mut pages = ProjectPages::attach(&mut *session, &directory, now_millis())?;
            let (_, previous) = pages.page_at_revision(&page)?;
            pages.register_asset(&page, asset.clone())?;
            let (document, revision) = pages.page_at_revision(&page)?;
            (document.version, previous, revision)
        }
    };
    state.notify_assets(id.as_str(), &session);
    Ok((
        StatusCode::CREATED,
        Json(AssetResponse {
            asset,
            version,
            previous_revision,
            revision,
        }),
    ))
}

/// The extension of an uploaded name, with anything path-shaped refused.
///
/// Not "the last dot in the string": a name like `../../evil.png` has a
/// perfectly good extension and must still be refused, because accepting the
/// name at all is the mistake.
pub fn extension_of(filename: &str) -> Result<String, ApiError> {
    if filename.contains('/')
        || filename.contains('\\')
        || filename.contains("..")
        || filename.contains('\0')
        || filename.starts_with('.')
    {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            "invalidFilename",
            format!("{filename:?} is not a plain file name"),
        ));
    }
    let extension = filename
        .rsplit_once('.')
        .map(|(_, extension)| extension.to_ascii_lowercase())
        .filter(|extension| {
            !extension.is_empty()
                && extension.len() <= 8
                && extension.chars().all(|c| c.is_ascii_alphanumeric())
        })
        .ok_or_else(|| {
            ApiError::new(
                StatusCode::BAD_REQUEST,
                "unknownAssetType",
                format!("{filename:?} has no usable file extension"),
            )
        })?;
    Ok(extension)
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PreviewQuery {
    #[serde(default = "one")]
    scale: f32,
    /// Render just these layers (and the groups that contain them) on a
    /// transparent canvas. Used by the editor's local drag compositor.
    #[serde(default)]
    only: Option<String>,
    /// Render the canvas with these layers omitted. Paired with `only` so a
    /// dragged layer can move immediately without leaving a ghost behind.
    #[serde(default)]
    exclude: Option<String>,
    /// The left edge of a region of the canvas, in document units. `x`, `y`,
    /// `w` and `h` come together: the answer is then that region only.
    ///
    /// Read as text and parsed in [`crate::preview::parse_region`], so a
    /// value that is not a number is refused in the API's own error shape.
    #[serde(default)]
    x: Option<String>,
    /// The top edge of the region.
    #[serde(default)]
    y: Option<String>,
    /// The width of the region.
    #[serde(default)]
    w: Option<String>,
    /// The height of the region.
    #[serde(default)]
    h: Option<String>,
    /// `fast` asks for fast PNG compression: the same pixels in a larger
    /// file. Absent, the bytes are the ones the PNG export writes.
    #[serde(default)]
    encode: Option<String>,
    /// The page to render. The root page when absent.
    #[serde(default)]
    page_id: Option<String>,
}

fn one() -> f32 {
    1.0
}

/// Renders a project to PNG.
///
/// Fonts come from the workspace store and only the families the document
/// names are loaded, so installing something unrelated cannot change what an
/// existing document renders as. A family the store does not have is a
/// structured error, never a substitution.
///
/// With `x`, `y`, `w` and `h` the answer is one region of the canvas, which
/// is how the editor stays sharp above 100 % without a render of the whole
/// canvas at that scale. With `encode=fast` the PNG is compressed fast.
/// Without those the bytes are the PNG export's bytes (PRD §16.3).
///
/// The parsed document and the encoded bytes are kept between requests (see
/// [`crate::preview`]). The font and asset checks below still run for each
/// request: a font that was removed is refused, never served from a cache.
async fn preview(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<PreviewQuery>,
) -> Result<impl IntoResponse, ApiError> {
    let encoding = crate::preview::parse_encoding(query.encode.as_deref())?;
    let region = crate::preview::parse_region(
        query.x.as_deref(),
        query.y.as_deref(),
        query.w.as_deref(),
        query.h.as_deref(),
    )?;
    let scale = query.scale;
    // Before any work: a scale that is not one never reads the project.
    crate::preview::check_scale(scale)?;
    // Before the project is read: a render that ends after the project
    // closed then leaves nothing in the caches.
    let generation = state.previews().generation(&id);
    let (document, revision, directory) = {
        let id = ProjectId::new(id.clone())?;
        let project = state.project(&id, now_millis())?;
        let mut session = lock_project(&project)?;
        let (document, revision) =
            crate::pages::read_page_at_revision(&mut session, query.page_id.as_deref())?;
        (document, revision, session.project_dir().to_path_buf())
    };
    let document = filtered_preview(document, query.only.as_deref(), query.exclude.as_deref())?;
    // The output limits, before the fonts, the assets, and the parse.
    match &region {
        Some(region) => crate::preview::check_region(region, scale, &document)?,
        None => crate::preview::check_canvas(scale, &document)?,
    }
    let (fonts, fonts_generation) = state.fonts_for_keyed(&document)?;
    let (hrefs, assets_generation) = state.asset_hrefs_keyed(&document, &directory)?;
    let job = crate::preview::PreviewJob {
        project: id,
        document,
        fonts,
        fonts_generation,
        hrefs,
        assets_generation,
        scale,
        region,
        encoding,
        generation,
    };

    let mut response = render_preview(state, job).await?;
    // The page can change between the read of the page list and this read.
    // So the image says itself which content it shows.
    if let Ok(revision) = header::HeaderValue::from_str(&revision) {
        response
            .headers_mut()
            .insert(PAGE_REVISION_HEADER, revision);
    }
    Ok(response)
}

/// The `revision` of the page that a preview shows or a document is; see
/// [`crate::pages::PageSummary`].
const PAGE_REVISION_HEADER: &str = "x-assemblash-revision";

async fn render_preview(
    state: AppState,
    job: crate::preview::PreviewJob,
) -> Result<axum::response::Response, ApiError> {
    // A request that was answered before needs no render and no permit. This
    // also waits for a request that renders the same thing now.
    let lookup = state.clone();
    let (prepared, cached) = tokio::task::spawn_blocking(move || {
        let previews = lookup.previews();
        let prepared = previews.prepare(job)?;
        let cached = previews.cached(&prepared);
        Ok::<_, ApiError>((prepared, cached))
    })
    .await
    .map_err(join_error)??;

    let bytes = match cached {
        Some(bytes) => bytes,
        None => {
            // One render can allocate many times its output, so only a few
            // run at the same time. The wait is here, in the request: when
            // the client goes away, the request ends and never renders.
            let permit = state
                .previews()
                .permits()
                .acquire_owned()
                .await
                .map_err(|_| {
                    ApiError::new(
                        StatusCode::INTERNAL_SERVER_ERROR,
                        "internal",
                        "the preview renders are stopped",
                    )
                })?;
            // The editor asks for three renders per committed edit (the
            // canvas and the two drag-compositor halves). Rasterizing them
            // on the blocking pool keeps them from stalling the writes
            // behind them. The permit goes with the render: a render that
            // started keeps it until it ends, with or without its client.
            tokio::task::spawn_blocking(move || {
                let _permit = permit;
                state.previews().render(prepared)
            })
            .await
            .map_err(join_error)??
        }
    };
    Ok(png_response(bytes))
}

fn filtered_preview(
    mut document: Document,
    only: Option<&str>,
    exclude: Option<&str>,
) -> Result<Document, ApiError> {
    if only.is_some() && exclude.is_some() {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            "invalidPreviewFilter",
            "only and exclude cannot be used together",
        ));
    }
    let Some(raw) = only.or(exclude) else {
        return Ok(document);
    };
    let ids = raw
        .split(',')
        .filter(|id| !id.is_empty())
        .map(str::to_owned)
        .collect::<std::collections::BTreeSet<_>>();
    if ids.is_empty() || ids.len() > 100 {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            "invalidPreviewFilter",
            "a preview filter must name between 1 and 100 layers",
        ));
    }
    let mut known = std::collections::BTreeSet::new();
    document.walk_layers(&mut |layer| {
        known.insert(layer.id.to_string());
    });
    if let Some(unknown) = ids.iter().find(|id| !known.contains(*id)) {
        return Err(ApiError::new(
            StatusCode::NOT_FOUND,
            "layerNotFound",
            format!("layer {unknown} does not exist"),
        ));
    }

    if only.is_some() {
        document.canvas.background = None;
        document.canvas.background_image = None;
        for layer in &mut document.layers {
            keep_only_preview_layer(layer, &ids, false);
        }
    } else {
        for layer in &mut document.layers {
            exclude_preview_layer(layer, &ids);
        }
    }
    Ok(document)
}

/// Returns whether this subtree contains a requested layer. Ancestor groups
/// stay present because their transforms, opacity, and effects are part of a
/// nested layer's appearance; unrelated siblings are hidden.
fn keep_only_preview_layer(
    layer: &mut Layer,
    ids: &std::collections::BTreeSet<String>,
    ancestor_selected: bool,
) -> bool {
    let selected = ids.contains(&layer.id.to_string());
    if ancestor_selected || selected {
        return true;
    }
    let contains = if let LayerKind::Group(group) = &mut layer.kind {
        let mut found = false;
        for child in &mut group.children {
            found |= keep_only_preview_layer(child, ids, false);
        }
        found
    } else {
        false
    };
    if !contains {
        layer.visible = false;
    }
    contains
}

fn exclude_preview_layer(layer: &mut Layer, ids: &std::collections::BTreeSet<String>) {
    if ids.contains(&layer.id.to_string()) {
        layer.visible = false;
        return;
    }
    if let LayerKind::Group(group) = &mut layer.kind {
        for child in &mut group.children {
            exclude_preview_layer(child, ids);
        }
    }
}

/// Renders a project to SVG.
///
/// The same render one step before rasterization. Useful to take away; not
/// what the reference interface displays, because a browser would re-render it
/// with its own fonts rather than the pinned files in the store.
async fn preview_svg(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<PreviewSvgQuery>,
) -> Result<impl IntoResponse, ApiError> {
    let (document, directory) = read_page_for_render(
        &state,
        id,
        query.page_id.as_deref(),
        crate::pages::read_listed_page,
    )?;
    let fonts = state.fonts_for(&document)?;
    let hrefs = state.asset_hrefs(&document, &directory)?;
    let bytes = tokio::task::spawn_blocking(move || -> Result<Vec<u8>, ApiError> {
        Ok(render::svg_for_loaded(&document, &fonts, &hrefs)?.bytes)
    })
    .await
    .map_err(join_error)??;
    Ok((
        [
            (header::CONTENT_TYPE, "image/svg+xml"),
            (header::CACHE_CONTROL, "no-store"),
        ],
        bytes,
    ))
}

/// The canonical capability listing.
///
/// Fed by the same core function the CLI's `styles` command and the MCP
/// `list_capabilities` tool read, so the three discovery surfaces cannot
/// disagree about what this build renders — the drift that made 1.6.0
/// advertise five effects while drawing six.
async fn get_capabilities() -> Json<assemblash_core::capabilities::Capabilities> {
    Json(assemblash_core::capabilities::capabilities())
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct TextLayoutQuery {
    id: String,
    width: f64,
    /// The page the layer is on. The root page when absent.
    #[serde(default)]
    page_id: Option<String>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct TextLayoutResponse {
    line_count: usize,
    height: f64,
}

/// Measures a text layer with the renderer's pinned font metrics. This is a
/// read-only layout aid for horizontal resize handles; the eventual resize is
/// still one ordinary operation batch and one journal transaction.
async fn text_layout(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<TextLayoutQuery>,
) -> Result<Json<TextLayoutResponse>, ApiError> {
    if !query.width.is_finite() || query.width <= 0.0 {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            "invalidTextWidth",
            "text width must be a finite positive number",
        ));
    }
    let (document, _) = read_page_for_render(
        &state,
        id,
        query.page_id.as_deref(),
        crate::pages::read_page,
    )?;
    let layer_id = assemblash_core::LayerId::new(query.id.clone());
    let layer = document.find_layer(&layer_id).ok_or_else(|| {
        ApiError::new(
            StatusCode::NOT_FOUND,
            "layerNotFound",
            format!("layer {} does not exist", query.id),
        )
    })?;
    let LayerKind::Text(_) = &layer.kind else {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            "notTextLayer",
            format!("layer {} is not text", query.id),
        ));
    };
    let fonts = state.fonts_for(&document)?;
    let layout = assemblash_renderer::layout_text_layer(layer, query.width, fonts.font_set())?;
    Ok(Json(TextLayoutResponse {
        line_count: layout.lines.len(),
        height: layout.height,
    }))
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct OverlapsResponse {
    pairs: Vec<(assemblash_core::LayerId, assemblash_core::LayerId)>,
}

/// Which of a document's layers sit on top of one another.
///
/// The same question `assemblash overlaps` answers, over the same
/// [`layout::find_overlaps`](assemblash_core::layout::find_overlaps), so the
/// two surfaces cannot report different pairs or a different order.
///
/// `?layers=` narrows the set the way the command's positional list does, and
/// may be repeated or comma-separated; without it every layer in the document
/// is considered. A layer that is not there is a refused operation, not an
/// empty answer — silently ignoring a typo would report "nothing overlaps"
/// about layers nobody looked at.
async fn overlaps(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<Vec<(String, String)>>,
) -> Result<Json<OverlapsResponse>, ApiError> {
    let page = query
        .iter()
        .find(|(key, _)| key == "pageId")
        .map(|(_, value)| value.as_str());
    let (document, _) = read_page_for_render(&state, id, page, crate::pages::read_page)?;
    let chosen = query
        .iter()
        .filter(|(key, _)| key == "layers")
        .flat_map(|(_, value)| value.split(','))
        .filter(|value| !value.is_empty())
        .map(assemblash_core::LayerId::new)
        .collect::<Vec<_>>();
    let ids = if chosen.is_empty() {
        assemblash_core::layout::all_layer_ids(&document)
    } else {
        chosen
    };
    let pairs = assemblash_core::layout::find_overlaps(&document, &ids)
        .map_err(assemblash_core::ops::OpError::from)
        .map_err(SessionError::from)?;
    Ok(Json(OverlapsResponse { pairs }))
}

const PAGE_SET_WITH_PAGE_ID: &str = "pages (a page set) and pageId cannot be used together";

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct ExportRequest {
    /// File name stem, without an extension. The directory is not the
    /// caller's to choose.
    #[serde(default)]
    name: Option<String>,
    /// Multiplier on the canvas size.
    #[serde(default = "one")]
    scale: f32,
    /// The colour space to write. `srgb` is the only one; any other value,
    /// `cmyk` included, is refused with `colorSpaceNotSupported`.
    #[serde(default)]
    color_space: Option<String>,
    /// The file format: `png` (the default), `svg`, `pdf`, `jpeg` (or
    /// `jpg`), or `webp`.
    #[serde(default)]
    format: Option<String>,
    /// JPEG quality, 1 to 100. JPEG only.
    #[serde(default)]
    quality: Option<u32>,
    /// Pages of a page set: `<set>` or `<set>:<selection>`, for example
    /// `deck:1-3,5`.
    #[serde(default)]
    pages: Option<String>,
    /// Trim and bleed boxes and crop marks. PDF only.
    #[serde(default)]
    print: Option<bool>,
    /// PDF mode: `raster` (the default) or `vector`. PDF only.
    #[serde(default)]
    pdf_mode: Option<String>,
    /// Physical PDF page size: `canvas` (the default), `a4`, `a3`, or `letter`.
    /// PDF only.
    #[serde(default)]
    page_size: Option<String>,
    /// The page to export, in a project with several pages. Without it, a
    /// PDF holds every page and any other format holds the root page.
    #[serde(default)]
    page_id: Option<String>,
    /// The pages to export, by number: `1,3-5`, from 1. The output has them
    /// in document order, each one time.
    #[serde(default)]
    page_numbers: Option<String>,
    /// The pages to export, by page id. The output has them in document
    /// order, each one time.
    #[serde(default)]
    page_ids: Option<Vec<String>>,
    /// The page ids, in order, as the caller read them. If the page list is
    /// another one now, the export is refused with `pageListChanged`. With
    /// `pages`, these are the project ids of the page set (1.17.9).
    #[serde(default)]
    expected_pages: Option<Vec<String>>,
    /// Write one numbered file for each page. Image formats only.
    #[serde(default)]
    separate_files: bool,
}

impl ExportRequest {
    /// The checked format fields, and the page set if the request names one.
    fn settings(&self) -> Result<(render::ExportSettings, Option<render::PageRequest>), ApiError> {
        assemblash_core::color_space::ColorSpace::from_request(self.color_space.as_deref())?;
        let settings = render::ExportSettings::from_request_with_pdf(
            self.format.as_deref(),
            self.quality,
            self.print,
            self.pdf_mode.as_deref(),
            self.page_size.as_deref(),
        )?;
        let pages = self
            .pages
            .as_deref()
            .map(render::PageRequest::parse)
            .transpose()?;
        Ok((settings, pages))
    }

    fn page_fields(&self) -> PageFields<'_> {
        PageFields {
            page_id: self.page_id.as_deref(),
            page_numbers: self.page_numbers.as_deref(),
            page_ids: self.page_ids.as_deref(),
            // For a page set, the set has its own check.
            expected_pages: self
                .expected_pages
                .as_deref()
                .filter(|_| self.pages.is_none()),
            separate_files: self.separate_files,
            page_set: self.pages.is_some(),
        }
    }
}

/// Finds the warnings and the refusals of an export, and writes nothing
/// (1.17.9).
///
/// The body is the body of the export, with the same checks. The answer has
/// one entry for each page. A page that the export would refuse is an entry
/// with a refusal, so the other pages still have their warnings.
async fn review_export(
    State(state): State<AppState>,
    Path(id): Path<String>,
    ApiJson(request): ApiJson<ExportRequest>,
) -> Result<Json<crate::review::ExportReview>, ApiError> {
    let (settings, pages) = request.settings()?;
    let fields = request.page_fields();
    let plain = PageSelection::from_request(fields, settings)?.is_none();
    if pages.is_some() && request.page_id.is_some() {
        return Err(ApiError::bad_request(PAGE_SET_WITH_PAGE_ID));
    }
    let selection = match pages {
        Some(_) => None,
        None => Some(PageSelection::from_fields(fields, settings)?),
    };
    render::export_stem(request.name.as_deref())?;
    let expected = request.expected_pages;
    let project_id = ProjectId::new(id)?;
    // The blocking pool, as for the export. The project is locked only while
    // its pages are read.
    let review = tokio::task::spawn_blocking(move || {
        let (separate, sources) = match (&selection, &pages) {
            (Some(selection), _) => {
                // Without a writable session: the first opening of a project
                // can repair files after an interrupted save.
                let (sources, _) = state.read_current(&project_id, |session| {
                    selection.read_for_review(session, project_id.as_str())
                })?;
                (selection.separate(), sources?)
            }
            (None, Some(pages)) => {
                let sources = state.review_pages(pages, settings, expected.as_deref())?;
                // The project that would get the file must be there.
                state.read_current(&project_id, |_| ())?;
                (false, sources)
            }
            (None, None) => return Err(render::no_pages()),
        };
        // An export without a page field that holds one page has no pixel
        // limit for all pages together.
        let limits = pages.is_some() || !plain || sources.len() > 1;
        let paths = state.client_paths();
        crate::review::review_pages(
            &sources,
            |document| state.fonts_for(document),
            |document, directory| {
                assemblash_renderer::header_uris(document, directory)
                    .map(std::sync::Arc::new)
                    .map_err(ApiError::from)
            },
            request.scale,
            settings,
            crate::review::Files { separate, limits },
            &|error| paths.refusal(error.message(), error.details()),
        )
    })
    .await
    .map_err(join_error)??;
    Ok(Json(review))
}

/// Writes an export into the project's own `exports/` directory.
async fn export_document(
    State(state): State<AppState>,
    Path(id): Path<String>,
    ApiJson(request): ApiJson<ExportRequest>,
) -> Result<Json<render::Exported>, ApiError> {
    // Refused before anything is read or written.
    let (settings, pages) = request.settings()?;
    let selection = PageSelection::from_request(request.page_fields(), settings)?;
    if let Some(selection) = selection {
        return export_selection(&state, id, selection, settings, request.scale, request.name)
            .await;
    }
    if let Some(pages) = pages {
        if request.page_id.is_some() {
            return Err(ApiError::bad_request(PAGE_SET_WITH_PAGE_ID));
        }
        let expected = request.expected_pages;
        let (scale, name) = (request.scale, request.name);
        return export_page_set(&state, id, pages, expected, settings, scale, name).await;
    }
    let project = id.clone();
    let (mut documents, directory) = {
        let project_id = ProjectId::new(id.clone())?;
        let opened = state.project(&project_id, now_millis())?;
        let session = lock_project(&opened)?;
        let documents = crate::pages::export_documents(
            &session,
            request.page_id.as_deref(),
            settings.format() == assemblash_export::ExportFormat::Pdf,
        )?;
        (documents, state.export_folder(&session))
    };
    if documents.len() > 1 {
        return export_project_pages(
            &state,
            id,
            documents,
            directory,
            settings,
            request.scale,
            request.name,
        )
        .await;
    }
    let document = documents.remove(0);
    let fonts = state.fonts_for(&document)?;
    let hrefs = state.asset_hrefs(&document, directory.path())?;
    let scale = request.scale;
    let name = request.name;
    let mut exported =
        tokio::task::spawn_blocking(move || -> Result<render::Exported, ApiError> {
            render::export_into_project_as(
                &document,
                &directory,
                &fonts,
                &hrefs,
                scale,
                name.as_deref(),
                settings,
            )
        })
        .await
        .map_err(join_error)??;
    // Peeked, not taken. The project summary is where the notice is consumed,
    // so exporting first does not rob the interface of it — and a second
    // export after the summary has read it says nothing, which is right.
    if let Some(event) = state.reclaim_event(&project) {
        render::note_lock_reclaimed(&mut exported, event.pid, &event.host);
    }
    Ok(Json(exported))
}

/// Writes an export of selected pages of a project into its `exports/`.
async fn export_selection(
    state: &AppState,
    id: String,
    selection: PageSelection,
    settings: render::ExportSettings,
    scale: f32,
    name: Option<String>,
) -> Result<Json<render::Exported>, ApiError> {
    // The name is checked before any page is read.
    render::export_stem(name.as_deref())?;
    let project_id = ProjectId::new(id.clone())?;
    let loader = state.clone();
    let mut exported =
        tokio::task::spawn_blocking(move || -> Result<render::Exported, ApiError> {
            let (sources, directory, root) = {
                let opened = loader.project(&project_id, now_millis())?;
                let session = lock_project(&opened)?;
                let sources = selection.read(&session, project_id.as_str())?;
                (
                    sources,
                    loader.export_folder(&session),
                    session.document().id.clone(),
                )
            };
            let output = render::ExportOutput::in_project(
                &directory,
                name.as_deref(),
                settings.format(),
                &sources,
                selection.separate(),
            )?;
            let written = render::export_selected_pages(
                &output,
                &sources,
                |page| loader.page_assets(page),
                scale,
                settings,
                selection.separate(),
                || selection.check_before_write(directory.path(), &root),
            )?;
            Ok(render::exported_selection(&sources, written))
        })
        .await
        .map_err(join_error)??;
    if let Some(event) = state.reclaim_event(&id) {
        render::note_lock_reclaimed(&mut exported, event.pid, &event.host);
    }
    Ok(Json(exported))
}

/// Writes a PDF of every page of a project (D63) into its `exports/`.
async fn export_project_pages(
    state: &AppState,
    id: String,
    documents: Vec<Document>,
    directory: Folder,
    settings: render::ExportSettings,
    scale: f32,
    name: Option<String>,
) -> Result<Json<render::Exported>, ApiError> {
    render::export_stem(name.as_deref())?;
    let project = id.clone();
    let loader = state.clone();
    let mut exported =
        tokio::task::spawn_blocking(move || -> Result<render::Exported, ApiError> {
            let sources: Vec<render::PageSource> = documents
                .into_iter()
                .map(|document| render::PageSource {
                    page: None,
                    project: id.clone(),
                    document,
                    directory: directory.path().to_path_buf(),
                })
                .collect();
            render::export_pages_into_project(
                &directory,
                &sources,
                |page| loader.page_assets(page),
                scale,
                name.as_deref(),
                settings,
                || Ok(()),
            )
        })
        .await
        .map_err(join_error)??;
    if let Some(event) = state.reclaim_event(&project) {
        render::note_lock_reclaimed(&mut exported, event.pid, &event.host);
    }
    Ok(Json(exported))
}

/// Writes an export of a page set into the `exports/` directory of the
/// project in the URL.
///
/// The set is resolved in this server's workspace. The project in the URL is
/// where the file goes and where it is served from; it need not be a page of
/// the set. Member projects are read without a lock.
async fn export_page_set(
    state: &AppState,
    id: String,
    pages: render::PageRequest,
    expected: Option<Vec<String>>,
    settings: render::ExportSettings,
    scale: f32,
    name: Option<String>,
) -> Result<Json<render::Exported>, ApiError> {
    // The name is checked before any page is read.
    render::export_stem(name.as_deref())?;
    let project = id.clone();
    let loader = state.clone();
    // Everything after the checks reads files, locks projects, or loads
    // fonts, so all of it runs on the blocking pool, not on the thread that
    // serves the other connections.
    let mut exported =
        tokio::task::spawn_blocking(move || -> Result<render::Exported, ApiError> {
            let expected = expected.as_deref();
            let sources = loader.expected_export_pages(&pages, settings, expected)?;
            let target = project_directory(&loader, id)?;
            render::export_pages_into_project(
                &target,
                &sources,
                |page| loader.page_assets(page),
                scale,
                name.as_deref(),
                settings,
                || match expected {
                    Some(_) => loader.expected_page_set(&pages, expected).map(drop),
                    None => Ok(()),
                },
            )
        })
        .await
        .map_err(join_error)??;
    if let Some(event) = state.reclaim_event(&project) {
        render::note_lock_reclaimed(&mut exported, event.pid, &event.host);
    }
    Ok(Json(exported))
}

/// `sha256:` and the hash of the export that the answer holds; see
/// [`render::Exported::hash`].
const EXPORT_HASH_HEADER: &str = "x-assemblash-hash";

/// Reads back an export the engine wrote into a project's `exports/`.
///
/// Needed because a batch of variants leaves its results on disk and the page
/// has no other way to show what it just made. The caller supplies a *file
/// name*, never a path: the stem goes through the same [`render::safe_stem`]
/// that named it in the first place, and the extension must be one this engine
/// writes. So the only files reachable here are ones this engine wrote, in the
/// one directory it writes them to (PRD §10.1, FR-13).
async fn get_export(
    State(state): State<AppState>,
    Path((id, file)): Path<(String, String)>,
) -> Result<impl IntoResponse, ApiError> {
    // The extensions this engine writes. A JPEG is always written as `.jpg`.
    // Anything else is not a file this engine wrote.
    let (stem, extension, media_type) = [
        ("png", "image/png"),
        ("svg", "image/svg+xml"),
        ("pdf", "application/pdf"),
        ("jpg", "image/jpeg"),
        ("webp", "image/webp"),
    ]
    .into_iter()
    .find_map(|(extension, media_type)| {
        file.strip_suffix(extension)
            .and_then(|rest| rest.strip_suffix('.'))
            .map(|stem| (stem, extension, media_type))
    })
    .ok_or_else(|| {
        ApiError::new(
            StatusCode::BAD_REQUEST,
            "invalidExportName",
            format!("{file:?} is not an export this engine writes"),
        )
    })?;
    let stem = render::safe_stem(stem)?;

    let directory = project_directory(&state, id)?;
    let bytes = crate::export_files::ExportFolder::of_folder(&directory)
        .read(&format!("{stem}.{extension}"))?
        .ok_or_else(|| {
            ApiError::new(
                StatusCode::NOT_FOUND,
                "noSuchExport",
                format!("this project has no export named {stem:?}"),
            )
        })?;
    // The answer of the export has the same hash. A client that compares them
    // sees when another export took the name in between.
    let hash = assemblash_core::storage::hash_bytes(&bytes);
    Ok((
        [
            (header::CONTENT_TYPE, media_type),
            // An export is rewritten in place under the same name, so a cached
            // copy would show the previous batch's picture.
            (header::CACHE_CONTROL, "no-store"),
        ],
        [(EXPORT_HASH_HEADER, hash)],
        bytes,
    ))
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct PresetsResponse {
    /// The presets, in the order the document lists them.
    presets: Vec<assemblash_core::Preset>,
}

/// The named style bundles a document offers.
///
/// Read-only: defining, deleting, and applying one are ordinary operations and
/// go through the operation endpoint like every other mutation. A second way
/// to change a document is a second place for the version check, the journal,
/// and the protected-layer rule to be forgotten.
async fn get_presets(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<PresetsResponse>, ApiError> {
    let (document, _) = read_for_render(&state, id)?;
    Ok(Json(PresetsResponse {
        presets: document.presets.clone(),
    }))
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct SlotsResponse {
    /// Whether this document offers any slots at all.
    is_template: bool,
    /// The slots, in the order the document lists them.
    slots: Vec<assemblash_core::Slot>,
}

/// What a template offers to be filled.
async fn get_slots(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<SlotsResponse>, ApiError> {
    let (document, _) = read_for_render(&state, id)?;
    Ok(Json(SlotsResponse {
        is_template: !document.slots.is_empty(),
        slots: document.slots.clone(),
    }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct VariantsRequest {
    /// One entry per variant to render. Give this or `csv`, not both.
    #[serde(default)]
    variants: Option<Vec<render::Variant>>,
    /// The variants as CSV text: a header row with a `name` column and one
    /// column for each slot, then one row for each variant (1.16.0).
    #[serde(default)]
    csv: Option<String>,
    /// Multiplier on the canvas size.
    #[serde(default = "one")]
    scale: f32,
    /// The file format: `png` (the default), `svg`, `jpeg` (or `jpg`) and
    /// `webp` write one file for each variant; `pdf` writes one PDF with one
    /// page for each variant.
    #[serde(default)]
    format: Option<String>,
    /// JPEG quality, 1 to 100. JPEG only.
    #[serde(default)]
    quality: Option<u32>,
    /// File stem of the PDF. PDF only; `variants` when omitted.
    #[serde(default)]
    name: Option<String>,
    /// The longest side, in pixels, of one small PNG preview of each
    /// variant, sent back in `previews` (1.16.0). Not for PDF.
    #[serde(default)]
    preview: Option<u32>,
    /// PDF mode: `raster` (the default) or `vector`. PDF only.
    #[serde(default)]
    pdf_mode: Option<String>,
    /// Physical PDF page size: `canvas` (the default), `a4`, `a3`, or `letter`.
    /// PDF only.
    #[serde(default)]
    page_size: Option<String>,
}

/// The variants response: the rendered batch, and with `preview` one
/// `data:image/png;base64,` URL for each variant, in the same order.
#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct VariantsResponse {
    #[serde(flatten)]
    rendered: render::RenderedVariants,
    #[serde(skip_serializing_if = "Option::is_none")]
    previews: Option<Vec<String>>,
}

/// `POST /api/projects/{id}/variants/csv`: CSV text to read.
#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct VariantsCsvRequest {
    csv: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct VariantsCsvResponse {
    variants: Vec<render::Variant>,
}

/// Reads a variants CSV against this template and renders nothing (1.16.0).
///
/// The editor's template panel shows a loaded batch before it renders it, so
/// it needs the variants, not the files. The rules are the ones of the
/// `csv` field of the variants route: one function serves both.
async fn read_variants_csv(
    State(state): State<AppState>,
    Path(id): Path<String>,
    ApiJson(request): ApiJson<VariantsCsvRequest>,
) -> Result<Json<VariantsCsvResponse>, ApiError> {
    let (document, _) = read_for_render(&state, id)?;
    let variants = render::variants_from_csv(&request.csv, &document)?;
    Ok(Json(VariantsCsvResponse { variants }))
}

/// Renders a template once per set of slot values (PRD use case C).
///
/// The template is not modified: each variant is filled on a copy, so a batch
/// leaves the project exactly as it found it.
async fn render_variants(
    State(state): State<AppState>,
    Path(id): Path<String>,
    ApiJson(request): ApiJson<VariantsRequest>,
) -> Result<Json<VariantsResponse>, ApiError> {
    // Refused before anything is read or written.
    let settings = render::ExportSettings::from_request_with_pdf(
        request.format.as_deref(),
        request.quality,
        None,
        request.pdf_mode.as_deref(),
        request.page_size.as_deref(),
    )?;
    let name = render::variants_pdf_name(settings, request.name)?;
    let (document, directory) = {
        let project = state.project(&ProjectId::new(id)?, now_millis())?;
        let session = lock_project(&project)?;
        (session.document().clone(), state.export_folder(&session))
    };
    let variants = match (request.variants, request.csv) {
        (Some(variants), None) => variants,
        (None, Some(csv)) => render::variants_from_csv(&csv, &document)?,
        _ => {
            return Err(ApiError::bad_request(
                "give the variants as `variants` or as `csv`, not both and not neither",
            ))
        }
    };
    let fonts = state.fonts_for(&document)?;
    let scale = request.scale;
    let preview = request.preview;
    let (rendered, previews) = tokio::task::spawn_blocking(move || {
        render::render_variants_previewed(
            &document,
            &directory,
            &fonts,
            scale,
            &variants,
            settings,
            name.as_deref(),
            preview,
        )
    })
    .await
    .map_err(join_error)??;
    Ok(Json(VariantsResponse { rendered, previews }))
}

/// A project's directory, with the lock held only long enough to find it.
///
/// Going through the session rather than joining a path onto the workspace is
/// what keeps the project id validated in one place.
fn project_directory(state: &AppState, id: String) -> Result<Folder, ApiError> {
    let id = ProjectId::new(id)?;
    let project = state.project(&id, now_millis())?;
    let session = lock_project(&project)?;
    Ok(state.export_folder(&session))
}

/// The document and its directory, with the lock held only for the read.
/// [`read_for_render`] for one page: the page `page` names, or the root
/// page. All pages share the project directory, where the assets are.
fn read_page_for_render(
    state: &AppState,
    id: String,
    page: Option<&str>,
    read: fn(&mut assemblash_core::Session, Option<&str>) -> Result<Document, ApiError>,
) -> Result<(Document, std::path::PathBuf), ApiError> {
    if page.is_none() {
        return read_for_render(state, id);
    }
    let id = ProjectId::new(id)?;
    let project = state.project(&id, now_millis())?;
    let mut session = lock_project(&project)?;
    let document = read(&mut session, page)?;
    Ok((document, session.project_dir().to_path_buf()))
}

fn read_for_render(
    state: &AppState,
    id: String,
) -> Result<(Document, std::path::PathBuf), ApiError> {
    let id = ProjectId::new(id)?;
    let project = state.project(&id, now_millis())?;
    let session = lock_project(&project)?;
    Ok((
        session.document().clone(),
        session.project_dir().to_path_buf(),
    ))
}
