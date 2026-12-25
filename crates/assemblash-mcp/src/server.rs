//! The protocol shell: MCP tools over [`crate::backend::Backend`].
//!
//! Everything here is translation. Arguments in, a backend call, data out —
//! no decisions, no document logic. That is what makes "MCP is a transport"
//! something you can check by reading one file rather than trusting a claim.
//!
//! # Standard output is protocol, and nothing else
//!
//! A stdio MCP server shares its standard output with the protocol. One stray
//! `println!` anywhere in the process corrupts the frame stream, and the
//! failure looks like a client bug rather than a server one. Nothing in this
//! crate writes to stdout; diagnostics go to stderr. There is a test that
//! runs the real binary and checks the whole conversation parses.

use std::sync::{Arc, OnceLock};

use assemblash_server::events::AgentConnection;
use rmcp::handler::server::tool::ToolCallContext;
use rmcp::handler::server::wrapper::{Json, Parameters};
use rmcp::model::{
    CallToolRequestParams, CallToolResponse, CallToolResult, ContentBlock, ErrorData,
    InitializeRequestParams, InitializeResult, ProtocolVersion, ServerCapabilities, ServerConfig,
};
use rmcp::service::RequestContext;
use rmcp::{tool, tool_handler, tool_router, RoleServer, ServerHandler};
use schemars::JsonSchema;
use serde::Deserialize;

use crate::backend::{
    Backend, FontStoreListing, LayerList, LayerSummary, OverlapReport, PageSetList, ProjectList,
    SvgRender, ValidationReport,
};

/// Which project a tool is about.
///
/// Optional because a server started with `--project` holds exactly one, and
/// making a client pass a name it cannot get wrong would be ceremony. When the
/// server holds a workspace, leaving it out is a typed error that says to call
/// `list_projects` first.
#[derive(Debug, Clone, Default, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct ProjectArgs {
    /// Project to read, as reported by `list_projects`. Omit when this server
    /// was started for a single project.
    #[serde(default)]
    pub project: Option<String>,
}

/// Which page set.
#[derive(Debug, Clone, Default, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct PageSetArgs {
    /// Page set to read, as reported by `list_page_sets`.
    pub name: String,
}

/// Which layer, in which project.
///
/// camelCase like every other argument in this server — 0.7.0 shipped this one
/// as `layer_id` by omission, so that spelling is still accepted.
#[derive(Debug, Clone, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct LayerArgs {
    /// Project to read. Omit when this server holds a single project.
    #[serde(default)]
    pub project: Option<String>,
    /// The page the layer is on. Omit it to find the layer on any page.
    #[serde(default)]
    pub page_id: Option<String>,
    /// Layer id, as reported by `list_layers`.
    #[serde(alias = "layer_id")]
    pub layer_id: String,
}

/// A preview request.
#[derive(Debug, Clone, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct PreviewArgs {
    /// Project to render. Omit when this server holds a single project.
    #[serde(default)]
    pub project: Option<String>,
    /// Multiplier on the canvas size. 1 renders at the document's own size.
    #[serde(default)]
    pub scale: Option<f32>,
    /// The page to render, from `list_pages`. Omit it for the root page.
    #[serde(default)]
    pub page_id: Option<String>,
}

/// Which layers to ask about.
#[derive(Debug, Clone, Default, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct OverlapArgs {
    /// Project to read. Omit when this server holds a single project.
    #[serde(default)]
    pub project: Option<String>,
    /// Layers to consider, as `list_layers` reports the ids. Omit to consider
    /// every layer in the document.
    #[serde(default)]
    pub layer_ids: Option<Vec<String>>,
    /// The page to read, from `list_pages`. Omit it for the root page.
    #[serde(default)]
    pub page_id: Option<String>,
}

/// Which project and page to read.
#[derive(Debug, Clone, Default, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct PageReadArgs {
    /// Project to read, as reported by `list_projects`. Omit when this server
    /// was started for a single project.
    #[serde(default)]
    pub project: Option<String>,
    /// The page to read, from `list_pages`. Omit it for the root page, the
    /// page in `document.json`.
    #[serde(default)]
    pub page_id: Option<String>,
}

/// The MCP server.
///
/// No router is stored: the two `#[tool_router]` blocks generate statics
/// that [`AssemblashMcp::all_tools`] merges per request. Keeping a copy in a
/// field only makes it possible for the two to disagree.
#[derive(Debug, Clone)]
pub struct AssemblashMcp {
    backend: Backend,
    /// One registration per hosted session. The last handler releases it on
    /// disconnect, idle expiry or shutdown. No transport session id is public.
    connection: Arc<OnceLock<AgentConnection>>,
    /// The project `open_project` selected, if any.
    ///
    /// An explicit `project` argument still takes priority.
    current: Arc<std::sync::Mutex<Option<String>>>,
}

impl AssemblashMcp {
    /// The engine behind the tools.
    pub(crate) fn backend(&self) -> &Backend {
        &self.backend
    }

    /// The project a call means: the one it named, else the one in use.
    pub(crate) fn resolve_project(&self, named: Option<String>) -> Option<String> {
        named.or_else(|| self.current.lock().ok().and_then(|current| current.clone()))
    }

    /// Remembers the project later calls should assume.
    pub(crate) fn set_current_project(&self, project: &str) {
        if let Ok(mut current) = self.current.lock() {
            *current = Some(project.to_owned());
        }
    }

    /// Forgets the project in use, when it is the one named.
    ///
    /// A deleted or renamed project must not stay the assumed target: the
    /// next tool call without a `project` argument would name something that
    /// is no longer there.
    pub(crate) fn forget_current_project(&self, project: &str) {
        if let Ok(mut current) = self.current.lock() {
            if current.as_deref() == Some(project) {
                *current = None;
            }
        }
    }

    /// Fill missing fields from the session. Preserve an explicit project
    /// or actor label. The actor kind is always `Agent` on this transport.
    ///
    /// Every mutating tool goes through this, including undo and redo. A tool
    /// that took the envelope raw would work in a workspace only if the client
    /// repeated the project name, which is exactly the papercut
    /// `open_project` exists to remove.
    pub(crate) fn resolved(
        &self,
        envelope: &crate::writes::WriteEnvelope,
    ) -> crate::writes::WriteEnvelope {
        let mut envelope = envelope.clone();
        envelope.project = self.resolve_project(envelope.project);
        if envelope.actor.is_none() {
            envelope.actor = self.connection.get().map(|agent| agent.name().to_owned());
        }
        envelope
    }

    /// Fills a template's slots, resolving the project first.
    pub(crate) fn fill(
        &self,
        envelope: &crate::writes::WriteEnvelope,
        values: &assemblash_core::SlotValues,
    ) -> Result<Json<crate::writes::WriteOutcome>, ErrorData> {
        self.backend
            .fill_template(&self.resolved(envelope), values)
            .map(Json)
            .map_err(to_error)
    }

    /// Renders variants of a template.
    pub(crate) fn variants(
        &self,
        project: Option<&str>,
        scale: f32,
        source: VariantSource,
        settings: assemblash_server::render::ExportSettings,
        name: Option<&str>,
    ) -> Result<Json<assemblash_server::render::RenderedVariants>, ErrorData> {
        let result = match source {
            VariantSource::List(variants) => {
                // Reparsed into the server crate's own type so there is one
                // definition of what a variant is, rather than a second that
                // could drift.
                let parsed: Vec<assemblash_server::render::Variant> = variants
                    .iter()
                    .map(|value| serde_json::from_value(value.clone()))
                    .collect::<Result<_, _>>()
                    .map_err(|error| ErrorData::invalid_request(error.to_string(), None))?;
                self.backend
                    .render_variants_with(project, scale, &parsed, settings, name)
            }
            VariantSource::Csv(text) => self
                .backend
                .render_csv_variants_with(project, scale, &text, settings, name),
        };
        result.map(Json).map_err(to_error)
    }

    /// Applies an operation through the one choke point.
    pub(crate) fn write(
        &self,
        envelope: &crate::writes::WriteEnvelope,
        operation: assemblash_core::Operation,
    ) -> Result<Json<crate::writes::WriteOutcome>, ErrorData> {
        self.backend
            .apply(&self.resolved(envelope), operation)
            .map(Json)
            .map_err(to_error)
    }

    /// Applies a create, with a clip and effects when the tool got them.
    pub(crate) fn create_with(
        &self,
        envelope: &crate::writes::WriteEnvelope,
        operation: assemblash_core::Operation,
        clip: Option<assemblash_core::document::Clip>,
        effects: Option<Vec<assemblash_core::document::Effect>>,
    ) -> Result<Json<crate::writes::WriteOutcome>, ErrorData> {
        if clip.is_none() && effects.is_none() {
            return self.write(envelope, operation);
        }
        self.backend
            .create_with(&self.resolved(envelope), operation, clip, effects)
            .map(Json)
            .map_err(to_error)
    }

    /// Adds a generated layer, resolving the project first.
    pub(crate) fn add_generated(
        &self,
        envelope: &crate::writes::WriteEnvelope,
        placement: &crate::write_tools::PlacementArgs,
        box_: &crate::write_tools::OptionalBoxArgs,
        name: Option<String>,
        spec: &assemblash_export::generate::GeneratedSpec,
    ) -> Result<Json<crate::writes::GeneratedWrite>, ErrorData> {
        let transform = box_.transform()?;
        self.backend
            .add_generated(
                &self.resolved(envelope),
                spec,
                assemblash_server::generated::Placement {
                    position: Some(placement.into()),
                    transform,
                    origin: (box_.x.unwrap_or(0.0), box_.y.unwrap_or(0.0)),
                    centered: false,
                    name,
                },
            )
            .map(Json)
            .map_err(to_error)
    }

    /// The project argument a read tool should use.
    fn read_project(&self, named: Option<String>) -> Option<String> {
        self.resolve_project(named)
    }

    /// Every tool this server offers, read and write.
    ///
    /// Two `#[tool_router]` blocks — one per module — merged here, so the read
    /// tools and the mutating ones stay in separate files without the server
    /// advertising two disjoint sets.
    pub(crate) fn all_tools() -> rmcp::handler::server::router::tool::ToolRouter<Self> {
        Self::tool_router() + Self::write_tool_router() + Self::template_tool_router()
    }
}

/// Turns a shared engine error into an MCP tool error carrying the same
/// machine-readable code the HTTP API reports.
/// A result with structured content and no advertised output schema.
///
/// For the read tools whose output schema was the largest part of
/// `tools/list` (DEF-38): `get_document_state`, `get_history` and
/// `list_presets`. The result is the same JSON as before, in
/// `structuredContent` and as text. `docs/automation.md` ("What the tools
/// return") describes it, and the document schema is `GET /api/schema/document`.
pub(crate) fn structured(
    value: &impl serde::Serialize,
) -> Result<rmcp::model::CallToolResult, ErrorData> {
    let value = serde_json::to_value(value)
        .map_err(|error| ErrorData::internal_error(error.to_string(), None))?;
    Ok(rmcp::model::CallToolResult::structured(value))
}

pub(crate) fn to_error(error: assemblash_server::ApiError) -> ErrorData {
    ErrorData::invalid_request(
        error.message().to_owned(),
        Some(serde_json::json!({
            "code": error.code(),
            "details": error.details(),
        })),
    )
}

impl AssemblashMcp {
    /// The refusal as a client may see it; see
    /// [`assemblash_server::client_paths`].
    fn without_paths(&self, mut error: ErrorData) -> ErrorData {
        let mut data = error.data.take().unwrap_or_default();
        let details = data.get("details").cloned().unwrap_or_default();
        let (message, details) = self
            .backend
            .client_paths()
            .refusal(&error.message, &details);
        error.message = message.into();
        if let Some(fields) = data.as_object_mut().filter(|_| details.is_object()) {
            fields.insert("details".to_owned(), details);
        }
        error.data = Some(data).filter(|data| !data.is_null());
        error
    }
}

#[tool_router]
impl AssemblashMcp {
    /// Wraps a backend.
    pub fn new(backend: Backend) -> Self {
        Self {
            backend,
            connection: Arc::default(),
            current: Arc::default(),
        }
    }

    /// Lists the projects this server can read.
    #[tool(
        description = "List the Assemblash projects this server can read. Call this first: \
                       the other tools take a project name from here."
    )]
    async fn list_projects(&self) -> Result<Json<ProjectList>, ErrorData> {
        self.backend.list_projects().map(Json).map_err(to_error)
    }

    /// The page sets of the workspace.
    #[tool(
        description = "List the page sets of the workspace, by name. A page set is an                        ordered list of projects, kept in page-sets/<name>.json. Read-only."
    )]
    async fn list_page_sets(&self) -> Result<Json<PageSetList>, ErrorData> {
        self.backend.list_page_sets().map(Json).map_err(to_error)
    }

    /// One page set, resolved.
    #[tool(
        description = "Read one page set and its flat, ordered page list. Nested sets add                        their pages in place. A loop, a missing member, or a project on two                        pages is refused with a typed error. Read-only."
    )]
    async fn get_page_set(
        &self,
        Parameters(args): Parameters<PageSetArgs>,
    ) -> Result<Json<assemblash_core::page_sets::ResolvedPageSet>, ErrorData> {
        self.backend
            .get_page_set(&args.name)
            .map(Json)
            .map_err(to_error)
    }

    /// What this build can render.
    #[tool(
        description = "List this build's capabilities: the blend modes it composites with and \
                       the effects it draws, each with an example document fragment and short \
                       notes. The same listing the CLI's styles command and the HTTP \
                       /api/capabilities route serve. Check here before using an effect or \
                       blend mode: what a build cannot render, it refuses."
    )]
    async fn list_capabilities(&self) -> Json<assemblash_core::capabilities::Capabilities> {
        Json(assemblash_core::capabilities::capabilities())
    }

    /// The whole document.
    #[tool(
        description = "Read a project's whole document: canvas, assets, and the nested layer \
                       tree, plus the version and revision to send with a later change."
    )]
    async fn get_document_state(
        &self,
        Parameters(args): Parameters<PageReadArgs>,
    ) -> Result<rmcp::model::CallToolResult, ErrorData> {
        let state = self
            .backend
            .page_document_state(
                self.read_project(args.project).as_deref(),
                args.page_id.as_deref(),
            )
            .map_err(to_error)?;
        structured(&state)
    }

    /// Every layer, flattened.
    #[tool(
        description = "List every layer in a project, flattened, with its box, flags, and \
                       position in the tree. Layers marked protected or readOnly cannot be \
                       changed by any tool."
    )]
    async fn list_layers(
        &self,
        Parameters(args): Parameters<PageReadArgs>,
    ) -> Result<Json<LayerList>, ErrorData> {
        self.backend
            .list_layers(
                self.read_project(args.project).as_deref(),
                args.page_id.as_deref(),
            )
            .map(Json)
            .map_err(to_error)
    }

    /// One layer.
    #[tool(description = "Read one layer of a project by its id.")]
    async fn get_layer(
        &self,
        Parameters(args): Parameters<LayerArgs>,
    ) -> Result<Json<LayerSummary>, ErrorData> {
        self.backend
            .get_layer(
                self.read_project(args.project).as_deref(),
                args.page_id.as_deref(),
                &args.layer_id,
            )
            .map(Json)
            .map_err(to_error)
    }

    /// The validation report.
    #[tool(
        description = "Check a project's document and report every problem in one pass. \
                       Answers rather than failing when the document is invalid."
    )]
    async fn validate_document(
        &self,
        Parameters(args): Parameters<ProjectArgs>,
    ) -> Result<Json<ValidationReport>, ErrorData> {
        self.backend
            .validate(self.read_project(args.project).as_deref())
            .map(Json)
            .map_err(to_error)
    }

    /// The pages of a project.
    #[tool(
        description = "List the pages of a project in order: page id, size, version and layer \
                       count. The root page is the page in document.json, which older builds \
                       open. A project starts with one page. Give a page id as pageId to the \
                       write tools to change that page. Read-only."
    )]
    async fn list_pages(
        &self,
        Parameters(args): Parameters<ProjectArgs>,
    ) -> Result<Json<assemblash_server::pages::PageList>, ErrorData> {
        self.backend
            .list_pages(self.read_project(args.project).as_deref())
            .map(Json)
            .map_err(to_error)
    }

    /// The journal.
    #[tool(
        description = "Read a project's history: what was done, by whom, and where the \
                       document currently sits in it."
    )]
    async fn get_history(
        &self,
        Parameters(args): Parameters<ProjectArgs>,
    ) -> Result<rmcp::model::CallToolResult, ErrorData> {
        let history = self
            .backend
            .history(self.read_project(args.project).as_deref())
            .map_err(to_error)?;
        structured(&history)
    }

    /// A rendered PNG.
    #[tool(
        description = "Render a project's canvas to a PNG image. Fonts come from the local \
                       font store; a font that is not installed is an error rather than a \
                       substitution, so the image is what the document says."
    )]
    async fn get_canvas_preview(
        &self,
        Parameters(args): Parameters<PreviewArgs>,
    ) -> Result<CallToolResult, ErrorData> {
        let scale = args.scale.unwrap_or(1.0);
        let preview = self
            .backend
            .preview(
                self.read_project(args.project).as_deref(),
                args.page_id.as_deref(),
                scale,
            )
            .map_err(to_error)?;

        Ok(CallToolResult::success(vec![
            ContentBlock::text(format!("{}x{} PNG", preview.width, preview.height)),
            ContentBlock::image(base64(&preview.png), "image/png".to_owned()),
        ]))
    }

    /// The canvas as SVG source.
    #[tool(
        description = "Render a project's canvas to SVG and return the source as text. The \
                       same render the PNG is rasterized from, one step earlier, so it is what \
                       an export would draw \u{2014} useful to read or to take away, where \
                       get_canvas_preview is what to call to look at the picture."
    )]
    async fn render_document(
        &self,
        Parameters(args): Parameters<PageReadArgs>,
    ) -> Result<Json<SvgRender>, ErrorData> {
        self.backend
            .svg(
                self.read_project(args.project).as_deref(),
                args.page_id.as_deref(),
            )
            .map(Json)
            .map_err(to_error)
    }

    /// Which layers sit on top of one another.
    #[tool(
        description = "Report every pair of layers whose boxes overlap, so a layout can be \
                       checked rather than eyeballed. Considers the whole document unless \
                       layerIds narrows it; a layer id that is not in the document is refused \
                       rather than quietly left out of the answer."
    )]
    async fn find_overlaps(
        &self,
        Parameters(args): Parameters<OverlapArgs>,
    ) -> Result<Json<OverlapReport>, ErrorData> {
        self.backend
            .overlaps(
                self.read_project(args.project).as_deref(),
                args.page_id.as_deref(),
                &args.layer_ids.unwrap_or_default(),
            )
            .map(Json)
            .map_err(to_error)
    }

    /// The font store.
    #[tool(
        description = "List the font store: every installed family, and the faces (weight and \
                       style) behind each one. These are the only family names a text layer may \
                       take - the engine never substitutes a font - so check here before \
                       add_text_layer or update_layer names one."
    )]
    async fn list_fonts(
        &self,
        Parameters(_args): Parameters<ProjectArgs>,
    ) -> Result<Json<FontStoreListing>, ErrorData> {
        self.backend.list_fonts().map(Json).map_err(to_error)
    }
}

#[tool_handler(router = Self::all_tools())]
impl ServerHandler for AssemblashMcp {
    async fn initialize(
        &self,
        request: InitializeRequestParams,
        context: RequestContext<RoleServer>,
    ) -> Result<InitializeResult, ErrorData> {
        let response = self.negotiate_initialize(&request)?;
        if let Some(editor) = self.backend.editor() {
            self.connection
                .get_or_init(|| editor.connect_agent(&request.client_info.name));
        }
        context.peer.set_peer_info(request);
        Ok(response)
    }

    async fn call_tool(
        &self,
        request: CallToolRequestParams,
        context: RequestContext<RoleServer>,
    ) -> Result<CallToolResponse, ErrorData> {
        let router = Self::all_tools();
        // Only a registered tool name reaches Studio. Never forward a
        // client-supplied unknown name, arguments, errors or tool results.
        // Dropping the guard ends activity even on refusal or cancellation.
        let _tool = self.connection.get().and_then(|agent| {
            router
                .get(&request.name)
                .map(|tool| agent.start_tool(&tool.name))
        });
        // Before the tool, because it ignores an argument that it does not know.
        if let (Some(tool), Some(arguments)) = (router.get(&request.name), &request.arguments) {
            if let Some(reason) = crate::guards::refusal(tool, arguments) {
                return Err(ErrorData::invalid_params(reason, None));
            }
        }
        let reads = crate::guards::reads_workspace(&request.name);
        let answer = router
            .call(ToolCallContext::new(self, request, context))
            .await;
        // Every answer that only reads passes here after its last file was
        // read, so no tool has to think of the folder. The refusal goes first:
        // "not found" would be about the other folder.
        let answer = match self.backend.check_workspace() {
            Err(replaced) if reads => Err(to_error(replaced)),
            _ => answer,
        };
        // Every refusal of a tool passes here, so no tool has to think of the
        // paths of this machine.
        answer.map_err(|error| self.without_paths(error))
    }

    fn get_info(&self) -> ServerConfig {
        let scope = if self.backend.needs_project_argument() {
            "This server holds a workspace of projects. Call list_projects first, then pass \
             the project name to the other tools."
        } else {
            "This server holds a single project, so the project argument may be omitted."
        };
        let without_guards = crate::guards::WITHOUT_GUARDS.join(", ");
        let no_dry_run = crate::guards::NO_DRY_RUN.join(", ");
        let instructions = format!(
            "Assemblash is a deterministic visual document engine. A document is a canvas \
             and a nested tree of text, image, SVG, and group layers.\n\n\
             {scope}\n\n\
             Every tool that changes a document takes `expectedVersion` (pass the version \
             `get_document_state` reported, and the change is refused if the document has \
             moved on) and `dryRun` (report what would happen and change nothing). Each one \
             returns a transaction id, and `undo` restores the document exactly. \
             `change_pages` takes `dryRun`, and `expectedPages` instead of \
             `expectedVersion`. {no_dry_run} have no dry run and refuse `dryRun`.\n\n\
             These tools have no `dryRun`, no `expectedVersion` and no undo: {without_guards}. \
             They do the action at once, and they refuse a call that asks for a dry run or \
             names a version.\n\n\
             Layers marked `protected` or `readOnly` are refused for every change, and no \
             tool can clear those flags. `locked` layers refuse ordinary changes; \
             `set_layer_locked` is the way to unlock one. `list_layers` reports all three \
             flags, so check before planning an edit.\n\n\
             Selection is yours to keep — there is none stored here, and tools take \
             explicit layer ids. Fonts are never substituted: a family the font store does \
             not have is an error, not a fallback.\n\n\
             A person may have the same project open in the Assemblash editor while you \
             work. An `expectedVersion` conflict is then normal: read the document again \
             and retry. Never delete a project's `.assemblash-lock` file."
        );

        let mut info = ServerConfig::default();
        info.protocol_version = ProtocolVersion::V_2025_06_18;
        info.capabilities = ServerCapabilities::builder().enable_tools().build();
        info.server_info.name = "assemblash".to_owned();
        info.server_info.version = env!("CARGO_PKG_VERSION").to_owned();
        info.instructions = Some(instructions);
        info
    }
}

const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/// Standard base64 with padding.
///
/// Hand-rolled for the same reason the rest of this project hand-rolls it:
/// every crate added to a single-binary product has to be licence-audited and
/// shipped (R8), and this is four lines of arithmetic.
fn base64(bytes: &[u8]) -> String {
    let mut out = String::with_capacity(bytes.len().div_ceil(3) * 4);
    for chunk in bytes.chunks(3) {
        let b0 = u32::from(chunk[0]);
        let b1 = chunk.get(1).copied().map_or(0, u32::from);
        let b2 = chunk.get(2).copied().map_or(0, u32::from);
        let triple = (b0 << 16) | (b1 << 8) | b2;
        out.push(ALPHABET[(triple >> 18) as usize & 0x3F] as char);
        out.push(ALPHABET[(triple >> 12) as usize & 0x3F] as char);
        out.push(if chunk.len() > 1 {
            ALPHABET[(triple >> 6) as usize & 0x3F] as char
        } else {
            '='
        });
        out.push(if chunk.len() > 2 {
            ALPHABET[triple as usize & 0x3F] as char
        } else {
            '='
        });
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn base64_matches_the_standard_vectors() {
        // RFC 4648 section 10.
        assert_eq!(base64(b""), "");
        assert_eq!(base64(b"f"), "Zg==");
        assert_eq!(base64(b"foobar"), "Zm9vYmFy");
    }
}

/// Where `render_variants` takes its variants from.
#[derive(Debug, Clone)]
pub(crate) enum VariantSource {
    /// A list of `{name, values}` objects.
    List(Vec<serde_json::Value>),
    /// CSV text with a `name` column and one column for each slot.
    Csv(String),
}
