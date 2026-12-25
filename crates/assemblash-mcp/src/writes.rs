//! The mutating half: arguments in, an `Operation` out, `Session::apply`.
//!
//! FR-13 asks four things of a mutating MCP tool — a dry run, an expected
//! document version, protected-layer checks, and an undo transaction id. All
//! four are implemented **once**, in [`Backend::apply`], and every tool goes
//! through it. Twenty tools each remembering to do four things is twenty
//! chances to forget one; one function is none.
//!
//! Nothing here decides whether a change is allowed. That is the operation
//! layer's job, and it already refuses protected layers for every mutation
//! whoever asks. This module's only responsibility is not to route around it.

use assemblash_core::history::{Actor, ActorKind};
use assemblash_core::ids::{DocumentId, UlidIdSource};
use assemblash_core::pages::ProjectPages;
use assemblash_core::{Document, LayerId, Operation, Session};
use assemblash_server::export_files::ExportFolder;
use assemblash_server::state::lock_project;
use assemblash_server::ApiError;
use schemars::JsonSchema;
use serde::{Deserialize, Serialize};

use crate::backend::{now_millis, Backend};

/// Directory a project's exports go into.
pub const EXPORTS_DIR: &str = "exports";

/// What every mutating tool is told beyond its own arguments.
#[derive(Debug, Clone, Default, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct WriteEnvelope {
    /// Project to change. Omit to use the one `open_project` selected, or the
    /// single project this server holds.
    #[serde(default)]
    pub project: Option<String>,
    /// The document version this change was written against.
    ///
    /// If the document has changed since, the change is refused.
    #[serde(default)]
    pub expected_version: Option<u64>,
    /// Report what would happen and change nothing.
    #[serde(default)]
    pub dry_run: bool,
    /// Who to record in the audit trail, always as an agent.
    #[serde(default)]
    pub actor: Option<String>,
    /// The page to change, in a project with more than one page.
    ///
    /// Omit it to change the page of the layers the change names, or the
    /// root page (the page in `document.json`) when it names no layer. The
    /// expected version is the version of that page. Undo and redo take no
    /// page: they step through the whole project.
    #[serde(default)]
    pub page_id: Option<String>,
    /// The revision that this change was written against. Not in the schema
    /// of each tool: only the tools that replace a whole list take it.
    #[serde(skip)]
    pub expected_revision: Option<String>,
    /// The step that undo or redo must take. Only these two tools take it.
    #[serde(skip)]
    pub expected_transaction: Option<String>,
}

impl WriteEnvelope {
    /// Check the version under the same lock as the history change or batch.
    fn check_version(&self, actual: u64) -> Result<(), ApiError> {
        if let Some(expected) = self.expected_version.filter(|value| *value != actual) {
            return Err(assemblash_core::SessionError::VersionConflict { expected, actual }.into());
        }
        Ok(())
    }

    /// The page this envelope names, checked.
    fn page(&self) -> Result<Option<DocumentId>, ApiError> {
        self.page_id
            .as_ref()
            .map(|page| {
                let page = DocumentId::new(page.clone());
                if assemblash_core::pages::is_valid_page_id(&page) {
                    Ok(page)
                } else {
                    Err(
                        assemblash_core::pages::PagesError::InvalidPageId(page.as_str().to_owned())
                            .into(),
                    )
                }
            })
            .transpose()
    }
}

/// The page a write goes to, and that page's document before the write.
struct PageTarget {
    page: DocumentId,
    document: Document,
    /// Whether the outcome names the page: the call named one, or the
    /// project has more than one page.
    report: bool,
}

/// Attaches the project pages to a held session.
fn project_pages(session: &mut Session) -> Result<ProjectPages<&mut Session>, ApiError> {
    let directory = session.project_dir().to_path_buf();
    Ok(ProjectPages::attach(session, &directory, now_millis())?)
}

/// Chooses the page of a write that names `layers`.
fn page_target(
    pages: &mut ProjectPages<&mut Session>,
    envelope: &WriteEnvelope,
    layers: &[LayerId],
) -> Result<PageTarget, ApiError> {
    let named = envelope.page()?;
    let page = pages.target_page_of(named.as_ref(), layers)?;
    pages.check_revision(&page, envelope.expected_revision.as_deref())?;
    let document = pages.page_document(&page)?;
    Ok(PageTarget {
        report: named.is_some() || pages.is_paged(),
        page,
        document,
    })
}

/// The layers a list of operations names.
fn layers_of(operations: &[Operation]) -> Vec<LayerId> {
    operations
        .iter()
        .flat_map(Operation::layer_refs)
        .cloned()
        .collect()
}

/// What every mutating tool reports.
#[derive(Debug, Clone, Serialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct WriteOutcome {
    /// The document version after the change; unmoved for a dry run.
    pub version: u64,
    /// Whether this only reported what it would do.
    pub dry_run: bool,
    /// The transaction this change was recorded as. Absent for a dry run.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub transaction: Option<String>,
    /// Layers created, in creation order.
    pub created: Vec<String>,
    /// Layers changed.
    pub changed: Vec<String>,
    /// Layers removed.
    pub removed: Vec<String>,
    /// The page the change went to. Present when the call named a page, or
    /// when the project has more than one page.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub page_id: Option<String>,
    /// What the change made worse, for the layers it touched.
    ///
    /// The same codes an export reports (`textOverflowsBox`,
    /// `wordBrokenMidWord`, `textCoveredByLayer`), but reported when the text
    /// is written rather than only when the document is exported. Empty when
    /// there is nothing to say, and absent for a dry run of a batch.
    #[serde(skip_serializing_if = "Vec::is_empty")]
    #[schemars(with = "Vec<ExportWarningShape>")]
    pub warnings: Vec<assemblash_renderer::ExportWarning>,
}

/// Where a document was exported to, and whether it replaced a file.
#[derive(Debug, Clone, Serialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct ExportResult {
    /// Path inside the project, `/`-separated.
    pub path: String,
    /// Bytes written.
    pub bytes: usize,
    /// `sha256:` and the hash of the file at `path`.
    pub hash: String,
    /// Pixel width.
    pub width: u32,
    /// Pixel height.
    pub height: u32,
    /// Whether a file of that name was already there and was replaced.
    ///
    /// Only `true` when the call asked for `overwrite`.
    pub replaced: bool,
    /// What the export noticed and did not refuse (FR-11).
    ///
    /// Always present, empty when there is nothing to say. A warning never
    /// changes a pixel and never changes the outcome: the file above was
    /// written either way.
    #[schemars(with = "Vec<ExportWarningShape>")]
    pub warnings: Vec<assemblash_renderer::ExportWarning>,
    /// The number of pages, for an export of several or of selected pages.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub pages: Option<usize>,
    /// The selected pages, in order.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub page_ids: Vec<String>,
    /// Every file, with `separateFiles`. `path` is then the first file.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub files: Vec<assemblash_server::render::ExportedFile>,
}

/// The shape of an [`ExportWarning`](assemblash_renderer::ExportWarning), for
/// the tool's output schema. It lives in `assemblash-server`, next to the
/// variants response that uses it too.
pub use assemblash_server::render::ExportWarningShape;

/// What `import_asset` reports.
#[derive(Debug, Clone, Serialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct ImportedAsset {
    /// The new asset's id. Give it to `add_image_layer` or `add_svg_layer`.
    pub asset: String,
    /// The stored file, under the project's `assets/` folder. The name is
    /// the content hash, not the given file name.
    pub path: String,
    /// `sha256:` and the hash of the stored bytes. For an SVG, the hash of
    /// the sanitised file.
    pub hash: String,
    /// The media type, from the file name's extension.
    pub media_type: String,
    /// Pixel width of a raster image. Absent for an SVG, or when this build
    /// cannot read the size.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub width: Option<u32>,
    /// Pixel height, as `width`.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub height: Option<u32>,
    /// The document version after the import.
    pub version: u64,
}

/// Which project later calls should assume.
#[derive(Debug, Clone, Serialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct OpenedProject {
    /// The project now in use.
    pub project: String,
    /// Its current version.
    pub version: u64,
    /// How many layers it has.
    pub layers: usize,
    /// One line about something that happened while opening it.
    ///
    /// Present only when this server cleared a lock left behind by a process
    /// that had died — worth saying once, because it means an earlier run of
    /// the program did not shut down cleanly. Absent otherwise, and absent
    /// entirely from a server that was not started with
    /// `--reclaim-stale-locks`.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub note: Option<String>,
}

/// Operations compiled against a copy of the document, before any is saved.
///
/// Each operation is applied to `candidate` in turn, so a later one sees what
/// an earlier one did, and the ids it generated are recorded. The batch is
/// then applied to the session with those ids replayed: the saved layers get
/// the same ids the copy did.
#[derive(Debug)]
pub struct Compiler {
    candidate: assemblash_core::Document,
    compiled: Vec<Operation>,
    ids: assemblash_server::batch::RecordingIds,
    created: Vec<LayerId>,
    changed: Vec<LayerId>,
    removed: Vec<LayerId>,
}

impl Compiler {
    /// Applies one operation to the copy and records it.
    pub fn apply(
        &mut self,
        operation: Operation,
    ) -> Result<assemblash_core::ops::OpOutcome, ApiError> {
        let outcome = assemblash_server::batch::apply_compiled(
            &mut self.candidate,
            operation,
            &mut self.compiled,
            &mut self.ids,
        )?;
        self.created.extend(outcome.created.iter().cloned());
        self.changed.extend(outcome.changed.iter().cloned());
        self.removed.extend(outcome.removed.iter().cloned());
        Ok(outcome)
    }
}

/// The most operations one `apply_operations` call takes, as the HTTP batch
/// route.
pub const MAX_BATCH_OPERATIONS: usize = 500;

impl Backend {
    /// The caller still holds the session lock. A later write cannot overtake
    /// this notification or replace the journal entry it reports.
    fn notify_project(&self, envelope: &WriteEnvelope, session: &Session) {
        if let (Some(editor), Some(project)) = (self.editor(), &envelope.project) {
            editor.notify_project(project, session);
        }
    }

    /// After a write to `page`. The activity feed follows the root page's
    /// own history; a write to another page only refreshes the workspace.
    fn notify_page(&self, envelope: &WriteEnvelope, session: &Session, page: &DocumentId) {
        if page == &session.document().id {
            self.notify_project(envelope, session);
        } else if let Some(editor) = self.editor() {
            editor.notify_workspace();
        }
    }

    /// `list_pages`: the pages of a project, in order.
    pub fn list_pages(
        &self,
        project: Option<&str>,
    ) -> Result<assemblash_server::pages::PageList, ApiError> {
        let opened = self.open(project)?;
        let mut session = lock_project(&opened)?;
        assemblash_server::pages::list(&mut session)
    }

    /// `change_pages`: one page list change, one undo step. The same code
    /// as `POST /api/projects/{id}/pages` and the CLI `page` commands.
    pub fn change_pages(
        &self,
        envelope: &WriteEnvelope,
        change: assemblash_server::pages::PageChange,
        expected_pages: Option<&[String]>,
    ) -> Result<assemblash_server::pages::PageChangeOutcome, ApiError> {
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        let outcome = assemblash_server::pages::change(
            &mut session,
            change,
            &actor_of(envelope),
            expected_pages,
            envelope.dry_run,
        )?;
        if !outcome.dry_run {
            if let Some(editor) = self.editor() {
                editor.notify_workspace();
            }
        }
        Ok(outcome)
    }

    /// The document of the page `envelope` names, as it is now.
    pub(crate) fn page_document(&self, envelope: &WriteEnvelope) -> Result<Document, ApiError> {
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        let mut pages = project_pages(&mut session)?;
        Ok(page_target(&mut pages, envelope, &[])?.document)
    }

    /// The outcome of a write that was saved.
    fn saved(
        &self,
        target: &PageTarget,
        document: &Document,
        directory: &std::path::Path,
        transaction: &assemblash_core::ids::TransactionId,
        outcome: &assemblash_core::ops::OpOutcome,
    ) -> WriteOutcome {
        let touched = [outcome.created.clone(), outcome.changed.clone()].concat();
        WriteOutcome {
            version: version_of_document(document),
            dry_run: false,
            transaction: Some(transaction.to_string()),
            created: ids(&outcome.created),
            changed: ids(&outcome.changed),
            removed: ids(&outcome.removed),
            page_id: target.report.then(|| target.page.as_str().to_owned()),
            warnings: self.warnings_for(document, directory, &touched),
        }
    }

    /// Applies operations that [`Compiler`] builds, as one transaction.
    ///
    /// One version check, one journal entry, one undo step. A dry run
    /// compiles every operation against a copy and saves nothing, so it also
    /// checks an operation that depends on an earlier one in the batch.
    ///
    /// `named` are the operations known before the build, which choose the
    /// page when the envelope names none.
    pub fn apply_compiled(
        &self,
        envelope: &WriteEnvelope,
        label: &str,
        named: &[Operation],
        build: impl FnOnce(&mut Compiler) -> Result<(), ApiError>,
    ) -> Result<WriteOutcome, ApiError> {
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        let mut pages = project_pages(&mut session)?;
        let target = page_target(&mut pages, envelope, &layers_of(named))?;
        envelope.check_version(target.document.version)?;
        let mut compiler = Compiler {
            candidate: target.document.clone(),
            compiled: Vec::new(),
            ids: assemblash_server::batch::RecordingIds::default(),
            created: Vec::new(),
            changed: Vec::new(),
            removed: Vec::new(),
        };
        build(&mut compiler)?;

        if envelope.dry_run {
            // A layer made in this batch and then changed is reported once,
            // as created.
            let created = compiler.created;
            let changed: Vec<LayerId> = compiler
                .changed
                .into_iter()
                .filter(|id| !created.contains(id))
                .collect();
            return Ok(WriteOutcome {
                version: target.document.version,
                dry_run: true,
                transaction: None,
                created: ids(&created),
                changed: ids(&changed),
                removed: ids(&compiler.removed),
                page_id: target.report.then(|| target.page.as_str().to_owned()),
                warnings: Vec::new(),
            });
        }

        let mut replay = assemblash_server::batch::ReplayThenUlid::new(compiler.ids.raws);
        let (_, outcome, transaction) = pages.apply_batch(
            Some(&target.page),
            label,
            &compiler.compiled,
            &actor_of(envelope),
            now_millis(),
            envelope.expected_version,
            &mut replay,
        )?;
        let document = pages.page_document(&target.page)?;
        drop(pages);
        Ok(self.finish(envelope, session, target, &document, &transaction, &outcome))
    }

    /// Notifies the editor while the project is still held, then releases
    /// it and reports a saved write.
    fn finish(
        &self,
        envelope: &WriteEnvelope,
        session: impl std::ops::Deref<Target = Session>,
        target: PageTarget,
        document: &Document,
        transaction: &assemblash_core::ids::TransactionId,
        outcome: &assemblash_core::ops::OpOutcome,
    ) -> WriteOutcome {
        self.notify_page(envelope, &session, &target.page);
        let directory = session.project_dir().to_path_buf();
        drop(session);
        self.saved(&target, document, &directory, transaction, outcome)
    }

    /// `apply_operations`: operations in order, as one transaction.
    ///
    /// The same limits as `POST /api/projects/{id}/operation-batches`: 1 to
    /// 500 operations, and a label of 1 to 120 characters.
    pub fn apply_operations(
        &self,
        envelope: &WriteEnvelope,
        label: &str,
        operations: Vec<Operation>,
    ) -> Result<WriteOutcome, ApiError> {
        if operations.is_empty() {
            return Err(ApiError::bad_request(
                "apply_operations needs at least one operation",
            ));
        }
        if operations.len() > MAX_BATCH_OPERATIONS {
            return Err(ApiError::bad_request(format!(
                "apply_operations takes at most {MAX_BATCH_OPERATIONS} operations"
            )));
        }
        let label = label.trim();
        if label.is_empty() || label.chars().count() > 120 {
            return Err(ApiError::bad_request(
                "the label of apply_operations must contain 1 to 120 characters",
            ));
        }
        let named = operations.clone();
        self.apply_compiled(envelope, label, &named, |compiler| {
            for operation in operations {
                compiler.apply(operation)?;
            }
            Ok(())
        })
    }

    /// A create, then the clip and effects of the new layer, as one change.
    ///
    /// `CreateLayer` has no clip and no effects, and the operation API is
    /// stable, so the tool sends a create and an update in one transaction:
    /// one undo removes the layer.
    pub fn create_with(
        &self,
        envelope: &WriteEnvelope,
        create: Operation,
        clip: Option<assemblash_core::document::Clip>,
        effects: Option<Vec<assemblash_core::document::Effect>>,
    ) -> Result<WriteOutcome, ApiError> {
        let named = [create.clone()];
        self.apply_compiled(envelope, "Add layer", &named, |compiler| {
            let outcome = compiler.apply(create)?;
            let id = outcome
                .created
                .first()
                .cloned()
                .ok_or_else(|| ApiError::bad_request("the create made no layer"))?;
            compiler.apply(Operation::Update(assemblash_core::ops::UpdateLayer {
                clip: clip.map(Some),
                effects,
                ..assemblash_core::ops::UpdateLayer::new(id)
            }))?;
            Ok(())
        })
    }

    /// Imports an asset from bytes: the MCP form of the HTTP upload.
    ///
    /// The same file-name rule, the same size cap, and the same importer as
    /// `POST /api/projects/{id}/assets`, so an SVG is sanitised and the file
    /// is named by its hash. There is no path argument: in hosted mode a path
    /// would name a file on the server, not on the agent's machine.
    pub fn import_asset(
        &self,
        project: Option<&str>,
        page: Option<&str>,
        filename: &str,
        bytes: Vec<u8>,
    ) -> Result<ImportedAsset, ApiError> {
        let page = WriteEnvelope {
            page_id: page.map(str::to_owned),
            ..WriteEnvelope::default()
        }
        .page()?;
        let extension = assemblash_server::api::extension_of(filename)?;
        if bytes.len() > assemblash_server::api::ASSET_BODY_LIMIT {
            return Err(ApiError::new(
                assemblash_server::StatusCode::PAYLOAD_TOO_LARGE,
                "payloadTooLarge",
                format!(
                    "the asset is {} bytes; the limit is {} bytes",
                    bytes.len(),
                    assemblash_server::api::ASSET_BODY_LIMIT
                ),
            ));
        }
        let opened = self.open(project)?;
        let mut session = lock_project(&opened)?;
        let (asset, _) = assemblash_core::storage::import_asset_bytes(
            session.project_dir(),
            bytes,
            &extension,
            &mut UlidIdSource,
        )?;
        let version = match &page {
            None => {
                session.register_asset(asset.clone())?;
                if let (Some(editor), Some(project)) = (self.editor(), project) {
                    editor.notify_assets(project, &session);
                }
                session.version()
            }
            Some(page) => {
                let mut pages = project_pages(&mut session)?;
                pages.register_asset(page, asset.clone())?;
                let version = pages.page_document(page)?.version;
                let on_root = page == pages.root_id();
                drop(pages);
                if let (Some(editor), Some(project)) = (self.editor(), project) {
                    if on_root {
                        editor.notify_assets(project, &session);
                    } else {
                        editor.notify_workspace();
                    }
                }
                version
            }
        };
        Ok(ImportedAsset {
            asset: asset.id.to_string(),
            path: asset.path,
            hash: asset.hash,
            media_type: asset.media_type,
            width: asset.width,
            height: asset.height,
            version,
        })
    }

    /// Applies one operation, with every safeguard a mutating tool owes.
    ///
    /// The single choke point. A tool that wanted to reach past it would have
    /// to grow its own `Session` handling, which is exactly what the
    /// protected-layer exit test exists to catch.
    pub fn apply(
        &self,
        envelope: &WriteEnvelope,
        operation: Operation,
    ) -> Result<WriteOutcome, ApiError> {
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        let mut pages = project_pages(&mut session)?;
        let target = page_target(
            &mut pages,
            envelope,
            &layers_of(std::slice::from_ref(&operation)),
        )?;

        if envelope.dry_run {
            let (_, outcome) = pages.dry_run(
                Some(&target.page),
                &operation,
                envelope.expected_version,
                &mut UlidIdSource,
            )?;
            return Ok(dry_outcome(
                &target,
                outcome.created,
                outcome.changed,
                outcome.removed,
            ));
        }

        let (outcome, transaction) = pages.apply(
            &target.page,
            &operation,
            &actor_of(envelope),
            now_millis(),
            envelope.expected_version,
            &mut UlidIdSource,
        )?;
        let document = pages.page_document(&target.page)?;
        drop(pages);
        Ok(self.finish(envelope, session, target, &document, &transaction, &outcome))
    }

    /// Applies several operations as one transaction.
    ///
    /// For a tool that changes one thing a person would call one change but
    /// the stable operation API expresses in more than one operation — a
    /// layer's box, which is a move and a resize. One transaction means one
    /// undo, and one entry in the history.
    pub fn apply_batch(
        &self,
        envelope: &WriteEnvelope,
        label: &str,
        operations: &[Operation],
    ) -> Result<WriteOutcome, ApiError> {
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        let mut pages = project_pages(&mut session)?;
        let target = page_target(&mut pages, envelope, &layers_of(operations))?;

        if envelope.dry_run {
            // Each operation is checked against the document as it is now,
            // which is what a refusal would be about anyway: a protected
            // layer, a missing id, a value out of range.
            let (created, changed, removed) =
                dry_run_each(&mut pages, &target, envelope, operations)?;
            return Ok(dry_outcome(&target, created, changed, removed));
        }

        let (_, outcome, transaction) = pages.apply_batch(
            Some(&target.page),
            label,
            operations,
            &actor_of(envelope),
            now_millis(),
            envelope.expected_version,
            &mut UlidIdSource,
        )?;
        let document = pages.page_document(&target.page)?;
        drop(pages);
        Ok(self.finish(envelope, session, target, &document, &transaction, &outcome))
    }

    /// Inserts a layer tree — the `insertLayerTree` capability the batch
    /// endpoint offers the interface — as one transaction.
    ///
    /// The expansion is the server crate's own (`assemblash_server::batch`),
    /// so this transport and the HTTP batch endpoint cannot disagree about
    /// what the macro compiles to. The compiled operations are what get
    /// journalled, so undo restores the document exactly.
    pub fn insert_layer_tree(
        &self,
        envelope: &WriteEnvelope,
        layers: &[assemblash_core::Layer],
        position: &assemblash_core::ops::LayerPosition,
        offset_x: f64,
        offset_y: f64,
    ) -> Result<WriteOutcome, ApiError> {
        use assemblash_server::batch::{
            insert_layer_tree as compile, RecordingIds, ReplayThenUlid,
        };

        if layers.is_empty() {
            return Err(ApiError::bad_request(
                "insertLayerTree needs at least one layer",
            ));
        }
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        let mut pages = project_pages(&mut session)?;
        let parent: Vec<LayerId> = match position {
            assemblash_core::ops::LayerPosition::In { parent, .. } => vec![parent.clone()],
            assemblash_core::ops::LayerPosition::Root { .. } => Vec::new(),
        };
        let target = page_target(&mut pages, envelope, &parent)?;

        if envelope.dry_run {
            // Compiled against the candidate, then each compiled operation is
            // dry-run against the live document — the same answer a refusal
            // would be about anyway.
            let mut candidate = target.document.clone();
            let mut compiled = Vec::new();
            compile(
                &mut candidate,
                layers,
                position,
                offset_x,
                offset_y,
                &mut compiled,
                &mut RecordingIds::default(),
            )?;
            let (created, changed, removed) =
                dry_run_each(&mut pages, &target, envelope, &compiled)?;
            return Ok(dry_outcome(&target, created, changed, removed));
        }

        let mut candidate = target.document.clone();
        let mut compiled = Vec::new();
        let mut generated = RecordingIds::default();
        compile(
            &mut candidate,
            layers,
            position,
            offset_x,
            offset_y,
            &mut compiled,
            &mut generated,
        )?;
        let mut replay = ReplayThenUlid::new(generated.raws);
        let (_, outcome, transaction) = pages.apply_batch(
            Some(&target.page),
            "insert layer tree",
            &compiled,
            &actor_of(envelope),
            now_millis(),
            envelope.expected_version,
            &mut replay,
        )?;
        let document = pages.page_document(&target.page)?;
        drop(pages);
        Ok(self.finish(envelope, session, target, &document, &transaction, &outcome))
    }

    /// Steps history back one transaction.
    pub fn undo(&self, envelope: &WriteEnvelope) -> Result<WriteOutcome, ApiError> {
        self.history_step(envelope, true)
    }

    /// Steps history forward one transaction.
    pub fn redo(&self, envelope: &WriteEnvelope) -> Result<WriteOutcome, ApiError> {
        self.history_step(envelope, false)
    }

    fn history_step(
        &self,
        envelope: &WriteEnvelope,
        undoing: bool,
    ) -> Result<WriteOutcome, ApiError> {
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        if envelope.page_id.is_some() {
            return Err(ApiError::bad_request(
                "undo and redo step through the whole project; they take no pageId",
            ));
        }
        let mut pages = project_pages(&mut session)?;

        // The page the step changes: the page of a page edit, or the root
        // page for a page list change and for a project without pages. The
        // expected version is the version of that page.
        let step = if undoing {
            pages.latest_entry()
        } else {
            pages.next_redo_entry()
        };
        let page = match step.map(|entry| &entry.kind) {
            Some(assemblash_core::pages::PageEntryKind::PageEdit { page, .. }) => page.clone(),
            _ => pages.root_id().clone(),
        };
        let paged = pages.is_paged();
        // Before the answer of a dry run: it must not report success for a
        // step that the call does not expect.
        if let Some(expected) = &envelope.expected_transaction {
            pages.check_step(undoing, expected)?;
        }
        envelope.check_version(pages.page_document(&page)?.version)?;

        if envelope.dry_run {
            // Where it would land is all there is to say, and working out the
            // rest would mean replaying the whole history to throw it away.
            return Ok(WriteOutcome {
                version: pages.page_document(&page)?.version,
                dry_run: true,
                transaction: None,
                created: Vec::new(),
                changed: Vec::new(),
                removed: Vec::new(),
                page_id: paged.then(|| page.as_str().to_owned()),
                warnings: Vec::new(),
            });
        }

        let transaction = if undoing {
            pages.undo(&actor_of(envelope), now_millis(), &mut UlidIdSource)?
        } else {
            pages.redo(&actor_of(envelope), now_millis(), &mut UlidIdSource)?
        };
        let version = pages.page_document(&page)?.version;
        drop(pages);
        if paged {
            self.notify_page(envelope, &session, &page);
        } else {
            self.notify_project(envelope, &session);
        }
        Ok(WriteOutcome {
            version,
            dry_run: false,
            transaction: Some(transaction.to_string()),
            created: Vec::new(),
            changed: Vec::new(),
            removed: Vec::new(),
            page_id: paged.then(|| page.as_str().to_owned()),
            warnings: Vec::new(),
        })
    }

    /// Renders a project to a PNG **inside the project**.
    ///
    /// The directory is chosen here, not by the caller, and the file name is
    /// checked. A tool that wrote wherever it was told would be unrestricted
    /// filesystem access wearing a friendly name, which FR-13 and PRD §10.1
    /// both rule out.
    pub fn export(
        &self,
        project: Option<&str>,
        scale: f32,
        name: Option<&str>,
        overwrite: bool,
    ) -> Result<ExportResult, ApiError> {
        self.export_as(
            project,
            scale,
            name,
            overwrite,
            assemblash_server::render::ExportSettings::default(),
            None,
            None,
            || false,
        )
    }

    /// Renders a project, or pages of a page set, to a file of any export
    /// format **inside the project**.
    ///
    /// With the default settings and no pages this is exactly
    /// [`Backend::export`] as it always was. With `pages`, the pages come from
    /// the workspace and the file goes into the exports of `project`.
    /// `client_cancelled` says whether the client took its request back.
    #[allow(clippy::too_many_arguments)]
    pub fn export_as(
        &self,
        project: Option<&str>,
        scale: f32,
        name: Option<&str>,
        overwrite: bool,
        settings: assemblash_server::render::ExportSettings,
        pages: Option<&assemblash_server::render::PageRequest>,
        page: Option<&str>,
        client_cancelled: impl Fn() -> bool + Send + Sync + 'static,
    ) -> Result<ExportResult, ApiError> {
        if pages.is_some() && page.is_some() {
            return Err(ApiError::bad_request(
                "pages (a page set) and pageId cannot be used together",
            ));
        }
        let stem = match name {
            Some(name) => safe_stem(name)?,
            None => "export".to_owned(),
        };
        // A cancelled request stops before it opens the project, so a switch
        // away from the local target never has to wait for the lock either.
        if self.cancel_token().is_cancelled() {
            return Err(crate::backend::cancelled());
        }
        let warning_scale = settings.warning_scale(scale);
        // The documents of the project an export renders (D63): the page
        // asked for, every page for a PDF, or the root page.
        let documents = match pages {
            Some(_) => None,
            None => {
                let opened = self.open(project)?;
                let session = lock_project(&opened)?;
                let documents = assemblash_server::pages::export_documents(
                    &session,
                    page,
                    settings.format() == assemblash_server::render::ExportFormat::Pdf,
                )?;
                Some((documents, self.export_folder(&session)))
            }
        };
        let (project_dir, bytes, width, height, warnings, page_count) = match (pages, documents) {
            (None, Some((documents, directory))) if documents.len() > 1 => {
                let name = self.project_name(project);
                let sources: Vec<assemblash_server::render::PageSource> = documents
                    .into_iter()
                    .map(|document| assemblash_server::render::PageSource {
                        page: None,
                        project: name.clone(),
                        document,
                        directory: directory.path().to_path_buf(),
                    })
                    .collect();
                let count = sources.len();
                let rendered = assemblash_server::render::render_page_sources(
                    &sources,
                    |source| -> Result<assemblash_server::render::PageAssets, ApiError> {
                        Ok(assemblash_server::render::PageAssets {
                            fonts: self.fonts_for(&source.document)?,
                            hrefs: std::sync::Arc::new(assemblash_renderer::data_uris(
                                &source.document,
                                &source.directory,
                            )?),
                        })
                    },
                    scale,
                    settings,
                )?;
                (
                    directory,
                    rendered.rendered.bytes,
                    rendered.rendered.width,
                    rendered.rendered.height,
                    rendered.warnings,
                    Some(count),
                )
            }
            (None, Some((mut documents, directory))) => {
                let loaded =
                    self.loaded_document(documents.remove(0), directory.path().to_path_buf())?;
                let (bytes, width, height, fallback_warnings) = if settings.is_default() {
                    let preview = loaded.preview(scale, self.cancel_token())?;
                    (preview.png, preview.width, preview.height, Vec::new())
                } else {
                    let (rendered, fallbacks) =
                        loaded.encode(scale, settings, self.cancel_token())?;
                    (rendered.bytes, rendered.width, rendered.height, fallbacks)
                };
                let mut warnings = loaded.warnings(warning_scale);
                warnings.extend(fallback_warnings);
                (directory, bytes, width, height, warnings, None)
            }
            (None, None) => {
                return Err(ApiError::bad_request("the project export read no page"));
            }
            (Some(pages), _) => {
                let (sources, loader) = self.export_pages(pages, settings)?;
                let target = {
                    let opened = self.open(project)?;
                    let session = lock_project(&opened)?;
                    self.export_folder(&session)
                };
                let count = sources.len();
                let rendered = crate::backend::run_cancellable(self.cancel_token(), move || {
                    assemblash_server::render::render_page_sources(
                        &sources,
                        |page| loader.page_assets(page),
                        scale,
                        settings,
                    )
                })?;
                (
                    target,
                    rendered.rendered.bytes,
                    rendered.rendered.width,
                    rendered.rendered.height,
                    rendered.warnings,
                    Some(count),
                )
            }
        };
        let file = assemblash_server::render::export_file_name(&stem, settings.format());
        let (length, hash) = (bytes.len(), assemblash_core::storage::hash_bytes(&bytes));
        // The write can wait for another export, and can be cancelled then.
        let turn = self.export_turn(client_cancelled);
        let last = turn.clone();
        let folder = ExportFolder::of_folder(&project_dir).keep_existing(!overwrite);
        let name = file.clone();
        let replaced =
            turn.run(move || folder.write_when(&name, &bytes, || last.start_writing()))?;

        Ok(ExportResult {
            path: format!("{EXPORTS_DIR}/{file}"),
            bytes: length,
            hash,
            width,
            height,
            replaced,
            // The same list whether it is read before or after the file is
            // written: a warning never changes the outcome.
            warnings,
            pages: page_count,
            page_ids: Vec::new(),
            files: Vec::new(),
        })
    }

    /// Renders selected pages of a project to files inside the project.
    ///
    /// The render runs on a thread of its own, so a cancelled call answers at
    /// once. That thread writes nothing after the call was cancelled.
    #[allow(clippy::too_many_arguments)]
    pub fn export_selection(
        &self,
        project: Option<&str>,
        scale: f32,
        name: Option<&str>,
        overwrite: bool,
        settings: assemblash_server::render::ExportSettings,
        selection: assemblash_server::page_selection::PageSelection,
        client_cancelled: impl Fn() -> bool + Send + Sync + 'static,
    ) -> Result<ExportResult, ApiError> {
        use assemblash_server::render;
        render::export_stem(name)?;
        if self.cancel_token().is_cancelled() {
            return Err(crate::backend::cancelled());
        }
        let label = self.project_name(project);
        let (sources, directory, root) = {
            let opened = self.open(project)?;
            let session = lock_project(&opened)?;
            let sources = selection.read(&session, &label)?;
            (
                sources,
                self.export_folder(&session),
                session.document().id.clone(),
            )
        };
        let separate = selection.separate();
        let output = render::ExportOutput::in_project(
            &directory,
            name,
            settings.format(),
            &sources,
            separate,
        )?
        .keep_existing(!overwrite);
        // Asked before the render too: a long render for a refusal helps no
        // one.
        output
            .folder()
            .check(&output.file_names(&sources, separate))?;
        let backend = self.clone();
        let turn = self.export_turn(client_cancelled);
        let last = turn.clone();
        let (exported, replaced) = turn.run(crate::backend::held(move || {
            let written = render::export_selected_pages(
                &output,
                &sources,
                |source| -> Result<render::PageAssets, ApiError> {
                    Ok(render::PageAssets {
                        fonts: backend.fonts_for(&source.document)?,
                        hrefs: std::sync::Arc::new(assemblash_renderer::data_uris(
                            &source.document,
                            &source.directory,
                        )?),
                    })
                },
                scale,
                settings,
                separate,
                || {
                    selection.check_before_write(directory.path(), &root)?;
                    last.start_writing()
                },
            )?;
            let replaced = written.replaced;
            Ok((render::exported_selection(&sources, written), replaced))
        }))?;
        Ok(ExportResult {
            path: exported.path,
            bytes: exported.bytes,
            hash: exported.hash,
            width: exported.width,
            height: exported.height,
            replaced,
            warnings: exported.warnings,
            pages: exported.pages,
            page_ids: exported.page_ids,
            files: exported.files,
        })
    }

    /// Reads a project so a client can select it, and reports what it found.
    pub fn open_project(&self, project: &str) -> Result<OpenedProject, ApiError> {
        let state = self.document_state(Some(project))?;
        let mut layers = 0;
        state.document.walk_layers(&mut |_| layers += 1);
        // After the open above, which is what may have produced it.
        let note = self.take_reclaim_note(Some(project));
        Ok(OpenedProject {
            project: state.project,
            version: state.version,
            layers,
            note,
        })
    }
}

/// A document's version, as the engine numbers it.
fn version_of_document(document: &assemblash_core::Document) -> u64 {
    document.version
}

impl Backend {
    /// What a change made worse, for the layers it touched.
    ///
    /// Only text layers can produce these, so a change that touched none
    /// loads no fonts and measures nothing. The check is the export's own, so
    /// a write and an export cannot disagree about the same document.
    fn warnings_for(
        &self,
        document: &assemblash_core::Document,
        directory: &std::path::Path,
        touched: &[LayerId],
    ) -> Vec<assemblash_renderer::ExportWarning> {
        if touched.is_empty() {
            return Vec::new();
        }
        assemblash_renderer::warnings::text_write_warnings(
            document,
            touched,
            directory,
            |isolated| {
                self.fonts_for(isolated).map_err(|error| {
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
}

/// What a generated-layer tool reports.
#[derive(Debug, Clone, Serialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct GeneratedWrite {
    /// The document version after the change.
    pub version: u64,
    /// The transaction this change was recorded as.
    pub transaction: String,
    /// The generated layer.
    pub layer_id: String,
    /// The asset it draws.
    pub asset: String,
    /// The sha256 of the asset bytes, `sha256:<hex>`.
    pub asset_hash: String,
    /// The size of the generated graphic, in pixels.
    pub width: f64,
    /// The size of the generated graphic, in pixels.
    pub height: f64,
}

impl From<assemblash_server::generated::GeneratedOutcome> for GeneratedWrite {
    fn from(outcome: assemblash_server::generated::GeneratedOutcome) -> Self {
        Self {
            version: outcome.version,
            transaction: outcome.transaction,
            layer_id: outcome.layer.to_string(),
            asset: outcome.asset.to_string(),
            asset_hash: outcome.asset_hash,
            width: outcome.width,
            height: outcome.height,
        }
    }
}

impl Backend {
    /// Adds a chart, table or QR code layer: the same code path as
    /// `POST /api/projects/{id}/generated-layers` and the CLI.
    pub fn add_generated(
        &self,
        envelope: &WriteEnvelope,
        spec: &assemblash_export::generate::GeneratedSpec,
        placement: assemblash_server::generated::Placement,
    ) -> Result<GeneratedWrite, ApiError> {
        refuse_dry_run(envelope)?;
        let fonts = self.generator_fonts(spec)?;
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        refuse_other_page(envelope, &mut session)?;
        let outcome = assemblash_server::generated::with_asset_notice(
            &mut session,
            self.editor().zip(envelope.project.as_deref()),
            |session| {
                assemblash_server::generated::add(
                    session,
                    spec,
                    fonts.font_set(),
                    placement,
                    &actor_of(envelope),
                    envelope.expected_version,
                )
            },
        )?;
        // In a project with several pages, this adopts the root page edit
        // into the project journal.
        project_pages(&mut session)?;
        self.notify_project(envelope, &session);
        Ok(outcome.into())
    }

    /// Makes a generated layer again from its recorded spec, changed as
    /// asked.
    pub fn regenerate(
        &self,
        envelope: &WriteEnvelope,
        layer: &LayerId,
        change: assemblash_server::generated::Regenerate,
    ) -> Result<GeneratedWrite, ApiError> {
        refuse_dry_run(envelope)?;
        let opened = self.open(envelope.project.as_deref())?;
        let mut session = lock_project(&opened)?;
        refuse_other_page(envelope, &mut session)?;
        let spec = match &change.spec {
            Some(spec) => spec.clone(),
            None => assemblash_server::generated::recorded_spec(session.document(), layer)?,
        };
        let fonts = self.generator_fonts(&spec)?;
        let outcome = assemblash_server::generated::with_asset_notice(
            &mut session,
            self.editor().zip(envelope.project.as_deref()),
            |session| {
                assemblash_server::generated::regenerate(
                    session,
                    layer,
                    change,
                    fonts.font_set(),
                    &actor_of(envelope),
                    envelope.expected_version,
                )
            },
        )?;
        // In a project with several pages, this adopts the root page edit
        // into the project journal.
        project_pages(&mut session)?;
        self.notify_project(envelope, &session);
        Ok(outcome.into())
    }

    fn generator_fonts(
        &self,
        spec: &assemblash_export::generate::GeneratedSpec,
    ) -> Result<assemblash_renderer::LoadedFonts, ApiError> {
        let families = assemblash_server::generated::families_for(spec);
        if families.is_empty() {
            return Ok(assemblash_renderer::LoadedFonts::from_bytes([]));
        }
        Ok(self.font_store()?.load_available_families(&families)?)
    }
}

/// A generated layer imports an asset before its operations run, and an
/// import cannot be rehearsed, so a dry run is refused rather than faked.
fn refuse_dry_run(envelope: &WriteEnvelope) -> Result<(), ApiError> {
    if envelope.dry_run {
        return Err(ApiError::bad_request(
            "a generated layer cannot be added or regenerated as a dry run. Nothing was \
             changed. Send the call without `dryRun` only when the tool must really do it",
        ));
    }
    Ok(())
}

fn actor_of(envelope: &WriteEnvelope) -> Actor {
    // Always an agent: this is the MCP surface, and a transport claiming to be
    // a human would make the audit trail a fiction.
    match &envelope.actor {
        Some(name) => Actor::named(ActorKind::Agent, name),
        None => Actor::new(ActorKind::Agent),
    }
}

/// Generated layers go to the root page only in this release.
fn refuse_other_page(envelope: &WriteEnvelope, session: &mut Session) -> Result<(), ApiError> {
    assemblash_server::generated::check_page(
        session,
        envelope.page()?.as_ref(),
        envelope.expected_revision.as_deref(),
    )
}

/// The report of a dry run on one page.
fn dry_outcome(
    target: &PageTarget,
    created: Vec<LayerId>,
    changed: Vec<LayerId>,
    removed: Vec<LayerId>,
) -> WriteOutcome {
    WriteOutcome {
        version: target.document.version,
        dry_run: true,
        transaction: None,
        created: ids(&created),
        changed: ids(&changed),
        removed: ids(&removed),
        page_id: target.report.then(|| target.page.as_str().to_owned()),
        warnings: Vec::new(),
    }
}

/// Layers created, changed and removed.
type LayerLists = (Vec<LayerId>, Vec<LayerId>, Vec<LayerId>);

/// Dry-runs each operation on the target page against the page as it is now.
fn dry_run_each(
    pages: &mut ProjectPages<&mut Session>,
    target: &PageTarget,
    envelope: &WriteEnvelope,
    operations: &[Operation],
) -> Result<LayerLists, ApiError> {
    let mut created = Vec::new();
    let mut changed = Vec::new();
    let mut removed = Vec::new();
    for operation in operations {
        let (_, outcome) = pages.dry_run(
            Some(&target.page),
            operation,
            envelope.expected_version,
            &mut UlidIdSource,
        )?;
        created.extend(outcome.created);
        changed.extend(outcome.changed);
        removed.extend(outcome.removed);
    }
    Ok((created, changed, removed))
}

fn ids(layers: &[LayerId]) -> Vec<String> {
    layers.iter().map(ToString::to_string).collect()
}

/// A file stem a caller may choose, with anything path-shaped refused.
///
/// The one rule every transport uses: [`assemblash_server::render::safe_stem`].
fn safe_stem(name: &str) -> Result<String, ApiError> {
    assemblash_server::render::safe_stem(name)
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    /// The schema of a warning describes the warning that is actually sent.
    ///
    /// [`ExportWarningShape`] exists only because the renderer's own type does
    /// not derive `JsonSchema`, which makes it a second description of one
    /// thing — the kind of pair that drifts. This is what stops it.
    #[test]
    fn the_warning_shape_matches_the_warning_that_is_sent() {
        let warning = assemblash_renderer::ExportWarning {
            code: assemblash_renderer::warnings::TEXT_OVERFLOWS_BOX,
            message: "the text spills past the bottom".to_owned(),
            layer_id: Some(assemblash_core::LayerId::new("layer_1")),
            project: Some("poster".to_owned()),
            page_id: Some(assemblash_core::DocumentId::new("doc_1")),
            details: serde_json::json!({ "needed": "80" }),
        };
        let sent = serde_json::to_value(&warning).unwrap();
        let described = serde_json::to_value(schemars::schema_for!(ExportWarningShape)).unwrap();

        let mut fields: Vec<&String> = sent.as_object().unwrap().keys().collect();
        let mut properties: Vec<&String> = described["properties"]
            .as_object()
            .unwrap()
            .keys()
            .collect();
        fields.sort();
        properties.sort();
        assert_eq!(fields, properties);
    }

    #[test]
    fn an_export_name_is_a_name_and_never_a_path() {
        for good in ["poster", "poster-2", "final_v3", "A1"] {
            assert!(safe_stem(good).is_ok(), "{good}");
        }
        for bad in [
            "",
            "..",
            ".hidden",
            "a/b",
            "a\\b",
            "../../evil",
            "C:evil",
            "with space",
            "nul\0",
            "NUL",
            "con",
            "COM1",
            "lpt9",
        ] {
            assert!(safe_stem(bad).is_err(), "{bad:?} should have been refused");
        }
    }
}
