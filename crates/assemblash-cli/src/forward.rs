//! Sending a change to the running editor.
//!
//! The editor (`assemblash serve`) holds the lock of every project it has
//! open. A mutating command that finds the project locked asks whether a
//! verified editor serves the project's workspace. When one does, the
//! command sends its operations to that editor's HTTP API instead of failing
//! with `projectLocked`. The editor applies them through the same operation
//! layer, so there is still one writer, one journal and one history.
//!
//! `--no-forward` turns this off. A project that is not in a workspace, or a
//! workspace with no editor, gives today's `projectLocked` error.

use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::OnceLock;
use std::time::Duration;

use assemblash_core::folder::Folder;
use assemblash_core::history::Actor;
use assemblash_core::ids::DocumentId;
use assemblash_core::ids::UlidIdSource;
use assemblash_core::ops::{OpOutcome, Operation};
use assemblash_core::pages::ProjectPages;
use assemblash_core::session::{Session, SessionError};
use assemblash_core::storage::StorageError;
use assemblash_core::svg_import::SvgImportReport;
use assemblash_core::workspace::{ProjectId, Workspace, PROJECTS_DIR};
use assemblash_core::{storage, AssetId, Document};
use assemblash_export::generate::{ChartType, GeneratedSpec};
use assemblash_server::instance;
use serde_json::{json, Value};

use crate::{now_millis, CliError};

/// Set once from `--page`, before any command runs.
static PAGE: OnceLock<Option<DocumentId>> = OnceLock::new();

/// Records `--page`. Refuses an id that cannot name a page.
pub(crate) fn set_page(page: Option<String>) -> Result<(), CliError> {
    let page = page.map(DocumentId::new);
    if let Some(page) = &page {
        if !assemblash_core::pages::is_valid_page_id(page) {
            return Err(assemblash_core::pages::PagesError::InvalidPageId(
                page.as_str().to_owned(),
            )
            .into());
        }
    }
    let _ = PAGE.set(page);
    Ok(())
}

/// The page `--page` names, if any.
pub(crate) fn page() -> Option<&'static DocumentId> {
    PAGE.get().and_then(Option::as_ref)
}

/// Set once from `--no-forward`, before any command runs.
static NO_FORWARD: AtomicBool = AtomicBool::new(false);

// Each CLI invocation runs one command. Record a local writer so its
// successful exit can invalidate the gallery *after* releasing the lock.
static LOCAL_WRITER: OnceLock<PathBuf> = OnceLock::new();

pub(crate) fn local_writer(project: &Path) {
    let _ = LOCAL_WRITER.set(project.to_owned());
}

/// A closed project has no editor session to publish the change. Send a
/// hint only, without project data or operations. Failure cannot turn a
/// committed local write into a command the caller might retry.
pub(crate) fn notify_local_write() {
    if NO_FORWARD.load(Ordering::Relaxed) {
        return;
    }
    let Some(editor) = LOCAL_WRITER
        .get()
        .and_then(|path| RemoteProject::lookup(path, false))
    else {
        return;
    };
    let agent: ureq::Agent = ureq::Agent::config_builder()
        .max_redirects(0)
        .timeout_global(Some(Duration::from_secs(1)))
        .build()
        .into();
    let mut request = agent
        .post(format!("{}/api/workspace-changed", editor.base))
        .header("Content-Type", "application/json");
    if let Some(token) = editor.token {
        request = request.header("Authorization", format!("Bearer {token}"));
    }
    let _ = request.send("{}");
}

/// Records the `--no-forward` flag.
pub(crate) fn set_no_forward(no_forward: bool) {
    NO_FORWARD.store(no_forward, Ordering::Relaxed);
}

/// Loopback, but a generated chart or a large upload can take a while.
const REQUEST_TIMEOUT: Duration = Duration::from_secs(600);

/// Why a locked project was not sent to the editor.
#[derive(Debug, Clone, Copy)]
pub(crate) enum NotForwarded {
    /// `--no-forward` was given.
    Disabled,
    /// The command, with these options, has no editor route that gives the
    /// same result. The text says which option.
    Unsupported(&'static str),
}

impl NotForwarded {
    fn hint(self) -> String {
        match self {
            Self::Disabled => {
                "--no-forward is set, so the change was not sent to the editor".to_owned()
            }
            Self::Unsupported(why) => format!(
                "this command cannot go to the editor ({why}); close the project in the \
                 editor, then run the command again"
            ),
        }
    }
}

/// The project a command changes: here, or in the running editor.
pub(crate) enum Target {
    /// This process holds the project.
    Local(Box<LocalProject>),
    /// The editor holds the project; changes go over its HTTP API.
    Remote(Box<RemoteProject>),
}

/// Opens a project for a command that can go to the editor.
///
/// `announce_recovery` prints a note when the document had to be rebuilt
/// from history. The commands that printed it before still print it; the
/// others stay silent, as before.
pub(crate) fn open_target(project: &Path, announce_recovery: bool) -> Result<Target, CliError> {
    open_target_unless(project, announce_recovery, None)
}

/// [`open_target`], for a command that goes to the editor only without some
/// options. `refuse` names the option that keeps this run here.
pub(crate) fn open_target_unless(
    project: &Path,
    announce_recovery: bool,
    refuse: Option<&'static str>,
) -> Result<Target, CliError> {
    match Session::open(project, now_millis()) {
        Ok(session) => {
            if announce_recovery && session.recovered_from_interrupted_write() {
                eprintln!("recovered an interrupted write: the document was rebuilt from history");
            }
            local_writer(project);
            Ok(Target::Local(Box::new(LocalProject {
                session,
                page_document: None,
            })))
        }
        Err(error @ SessionError::Locked { .. }) => {
            if let Some(why) = refuse {
                return Err(locked(project, error, why));
            }
            if NO_FORWARD.load(Ordering::Relaxed) {
                return Err(refusal(error, NotForwarded::Disabled));
            }
            match RemoteProject::find(project) {
                Some(remote) => {
                    eprintln!(
                        "assemblash: {} is open in the editor at {}; the change is sent there",
                        project.display(),
                        remote.base
                    );
                    Ok(Target::Remote(Box::new(remote)))
                }
                None => Err(error.into()),
            }
        }
        Err(error) => Err(error.into()),
    }
}

/// The `projectLocked` error for a command that does not go to the editor.
///
/// `why` names the option that keeps it here. The hint is added only when it
/// applies: `--no-forward`, or an editor that serves the project. Anything
/// else is today's error, unchanged.
pub(crate) fn locked(project: &Path, error: SessionError, why: &'static str) -> CliError {
    if !matches!(error, SessionError::Locked { .. }) {
        return error.into();
    }
    if NO_FORWARD.load(Ordering::Relaxed) {
        return refusal(error, NotForwarded::Disabled);
    }
    if RemoteProject::find(project).is_some() {
        return refusal(error, NotForwarded::Unsupported(why));
    }
    error.into()
}

fn refusal(error: SessionError, reason: NotForwarded) -> CliError {
    CliError::NotForwarded {
        locked: error.to_string(),
        hint: reason.hint(),
    }
}

/// A project this process holds: the root page's session, and the page
/// `--page` names when it is another page.
pub(crate) struct LocalProject {
    /// The root page. Holds the project lock.
    pub(crate) session: Session,
    /// The page `--page` names, as last read.
    page_document: Option<Box<Document>>,
}

impl LocalProject {
    fn pages(&mut self) -> Result<ProjectPages<&mut Session>, CliError> {
        let directory = self.session.project_dir().to_path_buf();
        Ok(ProjectPages::attach(
            &mut self.session,
            &directory,
            now_millis(),
        )?)
    }

    /// Adopts an edit made on the root session directly into the project
    /// journal of a project with several pages (D69).
    pub(crate) fn adopt_root_edit(&mut self) -> Result<(), CliError> {
        self.pages()?;
        Ok(())
    }
}

impl Target {
    /// The document as it is now: the page `--page` names, or the root page.
    pub(crate) fn document(&mut self) -> Result<&Document, CliError> {
        match self {
            Self::Local(local) => {
                let Some(page) = page() else {
                    return Ok(local.session.document());
                };
                if local.page_document.is_none() {
                    let pages = local.pages()?;
                    if !pages.pages().contains(page) {
                        return Err(
                            assemblash_core::pages::PagesError::UnknownPage(page.clone()).into(),
                        );
                    }
                    let document = pages.page_document(page)?;
                    local.page_document = Some(Box::new(document));
                }
                Ok(local
                    .page_document
                    .as_deref()
                    .unwrap_or_else(|| local.session.document()))
            }
            Self::Remote(remote) => remote.document(),
        }
    }

    /// Applies one operation through the operation layer, on the page
    /// `--page` names or the page the operation's layers are on.
    pub(crate) fn apply(
        &mut self,
        operation: &Operation,
        actor: &Actor,
        expected_version: Option<u64>,
    ) -> Result<OpOutcome, CliError> {
        match self {
            Self::Local(local) => {
                local.page_document = None;
                let (_, outcome, _) = local.pages()?.apply_to(
                    page(),
                    operation,
                    actor,
                    now_millis(),
                    expected_version,
                    &mut UlidIdSource,
                )?;
                Ok(outcome)
            }
            Self::Remote(remote) => remote.apply(operation, actor, expected_version),
        }
    }

    /// Undoes the last step and names the transaction it undid. In a project
    /// with several pages, the last step of any page.
    pub(crate) fn undo(&mut self, actor: &Actor) -> Result<String, CliError> {
        match self {
            Self::Local(local) => {
                local.page_document = None;
                Ok(local
                    .pages()?
                    .undo(actor, now_millis(), &mut UlidIdSource)?
                    .to_string())
            }
            Self::Remote(remote) => remote.history_step("undo", actor),
        }
    }

    /// Redoes the last undone step and names the transaction it redid.
    pub(crate) fn redo(&mut self, actor: &Actor) -> Result<String, CliError> {
        match self {
            Self::Local(local) => {
                local.page_document = None;
                Ok(local
                    .pages()?
                    .redo(actor, now_millis(), &mut UlidIdSource)?
                    .to_string())
            }
            Self::Remote(remote) => remote.history_step("redo", actor),
        }
    }

    /// The pages of the project, in order.
    pub(crate) fn page_list(&mut self) -> Result<assemblash_server::pages::PageList, CliError> {
        match self {
            Self::Local(local) => Ok(assemblash_server::pages::list(&mut local.session)?),
            Self::Remote(remote) => {
                let answer = remote.send("GET", &remote.url("pages"), None)?;
                Ok(serde_json::from_value(answer)?)
            }
        }
    }

    /// Applies one page list change as one undo step.
    pub(crate) fn change_pages(
        &mut self,
        change: assemblash_server::pages::PageChange,
        actor: &Actor,
    ) -> Result<assemblash_server::pages::PageChangeOutcome, CliError> {
        match self {
            Self::Local(local) => {
                local.page_document = None;
                Ok(assemblash_server::pages::change(
                    &mut local.session,
                    change,
                    actor,
                    None,
                    false,
                )?)
            }
            Self::Remote(remote) => {
                remote.document = None;
                remote.read_version = None;
                let mut body = serde_json::to_value(&change)?;
                body["actor"] = serde_json::to_value(actor)?;
                let answer = remote.post_json("pages", &body)?;
                Ok(serde_json::from_value(answer)?)
            }
        }
    }

    /// Imports an asset file and records it on the document: the page
    /// `--page` names, or the root page.
    ///
    /// Importing changes the project directory rather than the layer tree,
    /// so it is not an operation; the layer that references the asset goes
    /// through the operation layer as usual.
    pub(crate) fn import(
        &mut self,
        file: &Path,
    ) -> Result<(AssetId, Option<SvgImportReport>), CliError> {
        self.import_on(file, page())
    }

    /// Imports an image that becomes a page of its own.
    ///
    /// The asset is recorded on the page `--page` names, or on the root
    /// page, or on the first page when the root page was removed.
    pub(crate) fn import_for_new_page(&mut self, file: &Path) -> Result<AssetId, CliError> {
        let list = self.page_list()?;
        let first = match page() {
            Some(page) => Some(page.clone()),
            None if list.pages.iter().any(|page| page.page_id == list.root) => None,
            None => list
                .pages
                .first()
                .map(|page| DocumentId::new(page.page_id.to_string())),
        };
        Ok(self.import_on(file, first.as_ref())?.0)
    }

    fn import_on(
        &mut self,
        file: &Path,
        page: Option<&DocumentId>,
    ) -> Result<(AssetId, Option<SvgImportReport>), CliError> {
        match self {
            Self::Local(local) => {
                local.page_document = None;
                let project = local.session.project_dir().to_path_buf();
                let (asset, report) =
                    storage::import_asset_reporting(&project, file, &mut UlidIdSource)?;
                let asset_id = asset.id.clone();
                match page {
                    None => local.session.register_asset(asset)?,
                    Some(page) => local.pages()?.register_asset(page, asset)?,
                }
                Ok((asset_id, report))
            }
            Self::Remote(remote) => remote.import(file, page),
        }
    }
}

/// A project that the running editor holds.
pub(crate) struct RemoteProject {
    /// The editor's URL, for example `http://127.0.0.1:8787`.
    base: String,
    token: Option<String>,
    id: String,
    /// The document as last read, until the next change.
    document: Option<Document>,
    /// The version of the document a command read. The next change is sent
    /// against it, so the editor refuses a change that was built from a
    /// document someone has changed since.
    read_version: Option<u64>,
}

// Written by hand so the token cannot reach a log through a derived `Debug`.
impl std::fmt::Debug for RemoteProject {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("RemoteProject")
            .field("base", &self.base)
            .field("id", &self.id)
            .field("token", &self.token.as_ref().map(|_| "<redacted>"))
            .finish()
    }
}

/// An editor before 1.17.5 refuses `guides` as an unknown property. Says what
/// to do about it.
fn older_editor(error: CliError) -> CliError {
    match error {
        CliError::Editor { message, .. } if message.contains("unknown property \"guides\"") => {
            CliError::EditorBeforeGuides
        }
        other => other,
    }
}

impl RemoteProject {
    /// The editor that serves the workspace this project is in, if any.
    ///
    /// The project must be `<workspace>/projects/<id>`, the workspace must
    /// record a running editor, and that editor must say it serves this
    /// workspace. The token is the workspace's own, as the MCP relay uses.
    pub(crate) fn find(project: &Path) -> Option<Self> {
        Self::lookup(project, true)
    }

    fn lookup(project: &Path, warn: bool) -> Option<Self> {
        let directory = std::fs::canonicalize(project).ok()?;
        let id = directory.file_name()?.to_str()?.to_owned();
        ProjectId::new(id.clone()).ok()?;
        let projects = directory.parent()?;
        if projects.file_name()? != PROJECTS_DIR {
            return None;
        }
        let root: PathBuf = projects.parent()?.to_path_buf();
        instance::read(&root).ok().flatten()?;
        let token = Workspace::open_existing(&root)
            .ok()
            .and_then(|workspace| workspace.config().token.clone())
            .filter(|token| !token.is_empty());
        match instance::verified_editor(&Folder::open(&root), token.as_deref()) {
            Ok(Some(editor)) => {
                if warn {
                    if let Some(warning) = instance::version_warning(&root) {
                        eprintln!("{warning}");
                    }
                }
                Some(Self {
                    base: editor.url.trim_end_matches('/').to_owned(),
                    token,
                    id,
                    document: None,
                    read_version: None,
                })
            }
            Ok(None) => None,
            Err((editor, reason)) => {
                if warn {
                    eprintln!(
                        "assemblash: not using the server at {}: {reason}",
                        editor.url
                    );
                }
                None
            }
        }
    }

    fn url(&self, route: &str) -> String {
        // A project id is a folder name: it can have a space or a percent sign.
        let id: String = self
            .id
            .bytes()
            .map(|byte| match byte {
                b'a'..=b'z' | b'A'..=b'Z' | b'0'..=b'9' | b'-' | b'.' | b'_' | b'~' => {
                    char::from(byte).to_string()
                }
                other => format!("%{other:02X}"),
            })
            .collect();
        format!("{}/api/projects/{id}/{route}", self.base)
    }

    fn agent() -> ureq::Agent {
        ureq::Agent::config_builder()
            .http_status_as_error(false)
            .timeout_global(Some(REQUEST_TIMEOUT))
            .build()
            .into()
    }

    /// One request; the JSON answer, or the editor's error as a CLI error.
    fn send(
        &self,
        method: &str,
        url: &str,
        body: Option<(&str, Vec<u8>)>,
    ) -> Result<Value, CliError> {
        let agent = Self::agent();
        let unreachable = |error: ureq::Error| CliError::EditorUnreachable {
            url: self.base.clone(),
            message: error.to_string(),
        };
        let authorization = self.token.as_ref().map(|token| format!("Bearer {token}"));
        // The extra header labels forwarded writes in the live activity
        // feed. The journal keeps the actor requested on the command line.
        let mut response = match (method, body) {
            ("GET", _) => {
                let mut request = agent.get(url);
                if let Some(value) = &authorization {
                    request = request.header("Authorization", value);
                }
                request.call().map_err(unreachable)?
            }
            ("PUT", body) => {
                let (content_type, bytes) = body.unwrap_or(("application/json", Vec::new()));
                let mut request = agent
                    .put(url)
                    .header("Content-Type", content_type)
                    .header("X-Assemblash-Client", "cli");
                if let Some(value) = &authorization {
                    request = request.header("Authorization", value);
                }
                request.send(&bytes[..]).map_err(unreachable)?
            }
            (_, body) => {
                let (content_type, bytes) = body.unwrap_or(("application/json", Vec::new()));
                let mut request = agent
                    .post(url)
                    .header("Content-Type", content_type)
                    .header("X-Assemblash-Client", "cli");
                if let Some(value) = &authorization {
                    request = request.header("Authorization", value);
                }
                request.send(&bytes[..]).map_err(unreachable)?
            }
        };
        let status = response.status().as_u16();
        let answer: Result<Value, _> = serde_json::from_reader(response.body_mut().as_reader());
        if (200..300).contains(&status) {
            return answer.map_err(|error| CliError::EditorUnreachable {
                url: self.base.clone(),
                message: format!("its answer was not readable: {error}"),
            });
        }
        let answer = answer.unwrap_or(Value::Null);
        let error = &answer["error"];
        Err(CliError::Editor {
            code: error["code"].as_str().unwrap_or("editorError").to_owned(),
            message: error["message"]
                .as_str()
                .map(str::to_owned)
                .unwrap_or_else(|| format!("the editor at {} answered {status}", self.base)),
        })
    }

    fn post_json(&self, route: &str, body: &Value) -> Result<Value, CliError> {
        let bytes = serde_json::to_vec(body)?;
        self.send("POST", &self.url(route), Some(("application/json", bytes)))
    }

    fn document(&mut self) -> Result<&Document, CliError> {
        if self.document.is_none() {
            let route = match page() {
                Some(page) => format!("document?pageId={}", page.as_str()),
                None => "document".to_owned(),
            };
            let answer = self.send("GET", &self.url(&route), None)?;
            let document: Document = serde_json::from_value(answer)?;
            self.read_version = Some(document.version);
            self.document = Some(document);
        }
        // Filled above; the `ok_or` only satisfies the type.
        self.document.as_ref().ok_or_else(|| CliError::Editor {
            code: "editorError".to_owned(),
            message: "the editor sent no document".to_owned(),
        })
    }

    /// The version to send with a change: the caller's, or the one read.
    fn expected(&mut self, expected_version: Option<u64>) -> Option<u64> {
        let read = self.read_version.take();
        self.document = None;
        expected_version.or(read)
    }

    fn apply(
        &mut self,
        operation: &Operation,
        actor: &Actor,
        expected_version: Option<u64>,
    ) -> Result<OpOutcome, CliError> {
        let mut body = json!({
            "operation": serde_json::to_value(operation)?,
            "actor": actor,
        });
        if let Some(version) = self.expected(expected_version) {
            body["expectedVersion"] = json!(version);
        }
        if let Some(page) = page() {
            body["pageId"] = json!(page.as_str());
        }
        let answer = self.post_json("operations", &body).map_err(older_editor)?;
        Ok(serde_json::from_value(answer)?)
    }

    fn history_step(&mut self, route: &str, actor: &Actor) -> Result<String, CliError> {
        self.document = None;
        self.read_version = None;
        let answer = self.post_json(route, &json!({ "actor": actor }))?;
        Ok(answer["transaction"]
            .as_str()
            .unwrap_or_default()
            .to_owned())
    }

    fn import(
        &mut self,
        file: &Path,
        page: Option<&DocumentId>,
    ) -> Result<(AssetId, Option<SvgImportReport>), CliError> {
        self.document = None;
        self.read_version = None;
        let bytes = std::fs::read(file).map_err(|source| StorageError::Io {
            operation: "reading",
            path: file.to_path_buf(),
            source,
        })?;
        let extension = file
            .extension()
            .and_then(|e| e.to_str())
            .map(str::to_ascii_lowercase)
            .filter(|e| !e.is_empty())
            .ok_or_else(|| StorageError::UnknownAssetType {
                path: file.to_path_buf(),
            })?;
        // The editor sanitises an SVG too, with the same code. This run is
        // for the report and for the same error a local import gives.
        let report = if extension == "svg" {
            let source = String::from_utf8(bytes.clone()).map_err(|_| StorageError::NotText {
                path: file.to_path_buf(),
            })?;
            let (_, report) = assemblash_core::svg_import::sanitize(&source).map_err(|source| {
                StorageError::UnsafeSvg {
                    path: file.to_path_buf(),
                    source,
                }
            })?;
            Some(report)
        } else {
            None
        };
        let mut url = format!("{}?filename=upload.{extension}", self.url("assets"));
        if let Some(page) = page {
            url.push_str(&format!("&pageId={}", page.as_str()));
        }
        let answer = self.send("POST", &url, Some(("application/octet-stream", bytes)))?;
        let id = answer["asset"]["id"]
            .as_str()
            .ok_or_else(|| CliError::Editor {
                code: "editorError".to_owned(),
                message: "the editor named no asset".to_owned(),
            })?;
        Ok((AssetId::new(id.to_owned()), report))
    }

    /// `POST …/generated-layers`. Prints what the local command prints.
    pub(crate) fn add_generated(
        &mut self,
        spec: &GeneratedSpec,
        placement: &assemblash_server::generated::Placement,
        actor: &Actor,
        expected_version: Option<u64>,
    ) -> Result<(String, String), CliError> {
        let mut body = json!({
            "spec": spec,
            "actor": actor,
        });
        if let Some(transform) = &placement.transform {
            body["transform"] = serde_json::to_value(transform)?;
        }
        if let Some(name) = &placement.name {
            body["name"] = json!(name);
        }
        if let Some(version) = self.expected(expected_version) {
            body["expectedVersion"] = json!(version);
        }
        if let Some(page) = page() {
            body["pageId"] = json!(page.as_str());
        }
        let answer = self.post_json("generated-layers", &body)?;
        Ok(generated_answer(&answer))
    }

    /// `PUT …/generated-layers/{layer}`.
    pub(crate) fn regenerate(
        &mut self,
        layer: &str,
        spec: Option<&GeneratedSpec>,
        chart_type: Option<ChartType>,
        actor: &Actor,
        expected_version: Option<u64>,
    ) -> Result<(String, String), CliError> {
        let mut body = json!({ "actor": actor });
        if let Some(spec) = spec {
            body["spec"] = serde_json::to_value(spec)?;
        }
        if let Some(chart_type) = chart_type {
            body["chartType"] = serde_json::to_value(chart_type)?;
        }
        if let Some(version) = self.expected(expected_version) {
            body["expectedVersion"] = json!(version);
        }
        if let Some(page) = page() {
            body["pageId"] = json!(page.as_str());
        }
        let bytes = serde_json::to_vec(&body)?;
        let url = self.url(&format!("generated-layers/{layer}"));
        let answer = self.send("PUT", &url, Some(("application/json", bytes)))?;
        Ok(generated_answer(&answer))
    }
}

fn generated_answer(answer: &Value) -> (String, String) {
    (
        answer["layer"].as_str().unwrap_or_default().to_owned(),
        answer["assetHash"].as_str().unwrap_or_default().to_owned(),
    )
}

#[cfg(test)]
mod tests {
    use super::{older_editor, CliError};

    #[test]
    fn an_older_editor_that_refuses_guides_gets_a_clear_message() {
        let refused = |message: &str| {
            older_editor(CliError::Editor {
                code: "operationRefused".to_owned(),
                message: message.to_owned(),
            })
            .to_string()
        };
        // The text of releases 1.17.0 to 1.17.4.
        let guides = refused("unknown property \"guides\" on an updateCanvas operation");
        assert!(guides.contains("older than 1.17.5"), "{guides}");
        assert_eq!(refused("the canvas is locked"), "the canvas is locked");
    }
}
