//! Templates over MCP: filling slots, and rendering variants.
//!
//! Both go through the same places everything else does. Filling is a batch of
//! ordinary `Update` operations applied as one transaction, so a slot
//! pointing at a protected layer refuses exactly where every other route to it
//! refuses. Rendering variants never touches the project at all.

use assemblash_server::ApiError;

use crate::backend::Backend;
use crate::writes::{WriteEnvelope, WriteOutcome};

impl Backend {
    /// What a template offers to be filled.
    pub fn slots(&self, project: Option<&str>) -> Result<crate::backend::SlotList, ApiError> {
        let state = self.document_state(project)?;
        Ok(crate::backend::SlotList {
            is_template: !state.document.slots.is_empty(),
            slots: state.document.slots.clone(),
        })
    }

    /// What style bundles a document offers.
    pub fn presets(&self, project: Option<&str>) -> Result<crate::backend::PresetList, ApiError> {
        let state = self.document_state(project)?;
        Ok(crate::backend::PresetList {
            presets: state.document.presets.clone(),
        })
    }

    /// Fills a template's slots in the project, as one change.
    ///
    /// The operations go through [`Backend::apply_batch`], so the whole
    /// safeguard set applies: dry run, expected version and protected layers.
    /// A refusal of one slot leaves the document as it was, and one undo takes
    /// back all the slots. With no slot to fill, nothing is written.
    pub fn fill_template(
        &self,
        envelope: &WriteEnvelope,
        values: &assemblash_core::SlotValues,
    ) -> Result<WriteOutcome, ApiError> {
        let (document, version) = if envelope.page_id.is_some() {
            let document = self.page_document(envelope)?;
            let version = document.version;
            (document, version)
        } else {
            let state = self.document_state(envelope.project.as_deref())?;
            (state.document, state.version)
        };
        let operations =
            assemblash_core::templates::fill_operations(&document, values).map_err(|error| {
                ApiError::new(
                    assemblash_server::StatusCode::UNPROCESSABLE_ENTITY,
                    "templateRefused",
                    error.to_string(),
                )
            })?;

        if operations.is_empty() {
            return Ok(WriteOutcome {
                version,
                dry_run: envelope.dry_run,
                transaction: None,
                created: Vec::new(),
                changed: Vec::new(),
                removed: Vec::new(),
                page_id: envelope.page_id.clone(),
                warnings: Vec::new(),
            });
        }
        self.apply_batch(envelope, "fill template", &operations)
    }

    /// Renders a template once per set of values, leaving it untouched.
    pub fn render_variants(
        &self,
        project: Option<&str>,
        scale: f32,
        variants: &[assemblash_server::render::Variant],
    ) -> Result<assemblash_server::render::RenderedVariants, ApiError> {
        self.render_variants_with(
            project,
            scale,
            variants,
            assemblash_server::render::ExportSettings::default(),
            None,
        )
    }

    /// [`Backend::render_variants_with`], with the variants read from CSV
    /// text and checked against the template's slots first.
    pub fn render_csv_variants_with(
        &self,
        project: Option<&str>,
        scale: f32,
        csv: &str,
        settings: assemblash_server::render::ExportSettings,
        name: Option<&str>,
    ) -> Result<assemblash_server::render::RenderedVariants, ApiError> {
        let opened = self.open(project)?;
        let session = assemblash_server::state::lock_project(&opened)?;
        let document = session.document().clone();
        let directory = self.export_folder(&session);
        drop(session);

        let variants = assemblash_server::render::variants_from_csv(csv, &document)?;
        let fonts = assemblash_server::render::fonts_for(&document, &self.font_store()?)?;
        assemblash_server::render::render_variants_as(
            &document, &directory, &fonts, scale, &variants, settings, name,
        )
    }

    /// Renders a template once per set of values in any export format. A
    /// PDF holds one page for each variant and is named `name`, or
    /// `variants` when no name is given.
    pub fn render_variants_with(
        &self,
        project: Option<&str>,
        scale: f32,
        variants: &[assemblash_server::render::Variant],
        settings: assemblash_server::render::ExportSettings,
        name: Option<&str>,
    ) -> Result<assemblash_server::render::RenderedVariants, ApiError> {
        let opened = self.open(project)?;
        let session = assemblash_server::state::lock_project(&opened)?;
        let document = session.document().clone();
        let directory = self.export_folder(&session);
        drop(session);

        let fonts = assemblash_server::render::fonts_for(&document, &self.font_store()?)?;
        assemblash_server::render::render_variants_as(
            &document, &directory, &fonts, scale, variants, settings, name,
        )
    }
}
