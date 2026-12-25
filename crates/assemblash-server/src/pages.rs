//! The page list of a project (1.17.1): list, insert, insert images as
//! pages, duplicate, move and remove.
//!
//! One implementation for every transport. The HTTP routes, the CLI `page`
//! commands and the MCP page tools all call [`list`] and [`change`], so they
//! cannot disagree about defaults, checks or answers.

use assemblash_core::history::{Actor, ActorKind};
use assemblash_core::ids::{AssetId, DocumentId, UlidIdSource};
use assemblash_core::pages::{HistoryStep, PagesError, ProjectPages};
use assemblash_core::{Document, Session};
use schemars::JsonSchema;
use serde::{Deserialize, Deserializer, Serialize};

use crate::ApiError;

/// The most image pages one call inserts.
pub const MAX_IMAGE_PAGES: usize = 100;

/// One page in a [`PageList`].
#[derive(Debug, Clone, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct PageSummary {
    /// The page id. Give it as `pageId` to change this page.
    pub page_id: String,
    /// Canvas width in pixels.
    pub width: f64,
    /// Canvas height in pixels.
    pub height: f64,
    /// The page document's version.
    pub version: u64,
    /// An opaque text that names the content of the page. It changes with
    /// each change, also when an undo and a new edit give the same version
    /// again. Compare it for equality only. Absent from a server before
    /// 1.17.2.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub revision: Option<String>,
    /// The number of top-level layers.
    pub layers: usize,
    /// The document name, when it has one.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub name: Option<String>,
    /// `true` when the page has a bleed. Absent otherwise.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub bleed: bool,
}

/// The step that undo takes back next, or that redo brings back next.
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StepInfo {
    /// Give it as `expectedTransaction`, and undo or redo takes this step or
    /// none. It is the transaction that the answer of the change gave.
    pub transaction: String,
    /// The operation name, `batch`, or the label of a change of the page
    /// list, such as `removePage`. Absent when it is not known.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub operation: Option<String>,
    /// The label of a batch, shortened, for display only.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub label: Option<String>,
    /// The page that the edit changed. Absent for a change of the page list.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub page_id: Option<String>,
    /// Who made the change.
    pub actor: StepActor,
    /// The `x-assemblash-request` of the write, for a reader that names it in
    /// `x-assemblash-find`.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub request: Option<String>,
}

/// The actor of a [`StepInfo`], for display only.
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StepActor {
    /// The kind of actor.
    pub kind: ActorKind,
    /// The name that the client gave, shortened.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub detail: Option<String>,
}

impl From<HistoryStep> for StepInfo {
    fn from(step: HistoryStep) -> Self {
        let short = |text: Option<String>| {
            text.map(|text| crate::events::label(&text))
                .filter(|text| !text.is_empty())
        };
        Self {
            transaction: step.transaction.to_string(),
            operation: step.operation,
            label: short(step.label),
            page_id: step.page.map(|page| page.as_str().to_owned()),
            actor: StepActor {
                kind: step.actor.kind,
                detail: short(step.actor.detail),
            },
            request: None,
        }
    }
}

/// Reads an optional check that a request names. `null` is refused: a check
/// that is not there must not look like a check that passed.
pub fn named_check<'de, D: Deserializer<'de>>(deserializer: D) -> Result<Option<String>, D::Error> {
    String::deserialize(deserializer).map(Some)
}

/// Reads a field that is there. `null` is a value, and not an absent field.
fn present<'de, D: Deserializer<'de>>(
    deserializer: D,
) -> Result<Option<Option<StepInfo>>, D::Error> {
    Option::deserialize(deserializer).map(Some)
}

/// The pages of a project, in order.
#[derive(Debug, Clone, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct PageList {
    /// The root page: the page in `document.json`, which older builds open.
    pub root: String,
    /// The pages, in order.
    pub pages: Vec<PageSummary>,
    /// Whether undo has a step to take.
    pub can_undo: bool,
    /// Whether redo has a step to take.
    pub can_redo: bool,
    /// The step that undo takes back next, or `null` (1.17.7). Not in the
    /// schema of the MCP tools: their listing has a size limit. The outer
    /// `None` is the answer of an earlier editor, which has no such field.
    #[serde(
        default,
        deserialize_with = "present",
        skip_serializing_if = "Option::is_none"
    )]
    #[schemars(skip)]
    pub undo_step: Option<Option<StepInfo>>,
    /// The step that redo brings back next, or `null` (1.17.7).
    #[serde(
        default,
        deserialize_with = "present",
        skip_serializing_if = "Option::is_none"
    )]
    #[schemars(skip)]
    pub redo_step: Option<Option<StepInfo>>,
    /// The transaction of each step that undo and redo can reach, only when
    /// the reader asks for it with `allSteps` (1.17.7, HTTP).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    #[schemars(skip)]
    pub all_steps: Option<Vec<String>>,
    /// Pages that the project names but whose files are not there, for
    /// example in a copy made by a build before 1.17.1.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub missing: Vec<String>,
}

/// A change to the page list.
#[derive(Debug, Clone, Serialize, Deserialize, JsonSchema)]
#[serde(
    tag = "action",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
pub enum PageChange {
    /// Insert one blank page.
    Insert {
        /// Position in the page list; 0 is before the first page. Omit it to
        /// add the page at the end.
        #[serde(default, skip_serializing_if = "Option::is_none")]
        at: Option<usize>,
        /// Canvas width. Omit it to use the width of the page before the
        /// new one.
        #[serde(default, skip_serializing_if = "Option::is_none")]
        width: Option<f64>,
        /// Canvas height, as `width`.
        #[serde(default, skip_serializing_if = "Option::is_none")]
        height: Option<f64>,
    },
    /// Insert one page for each image asset, in order, as one undo step.
    /// Each page has the pixel size of its image.
    InsertImages {
        /// Asset ids that a page of the project lists, for example from an
        /// asset upload.
        assets: Vec<String>,
        /// Position in the page list. Omit it to add the pages at the end.
        #[serde(default, skip_serializing_if = "Option::is_none")]
        at: Option<usize>,
    },
    /// Copy a page, with fresh ids, directly after it.
    Duplicate {
        /// The page to copy.
        page_id: String,
    },
    /// Move a page to another position.
    Move {
        /// The page to move.
        page_id: String,
        /// Its new position, counted without it.
        to: usize,
    },
    /// Remove a page from the page list. Its files stay, and undo restores
    /// it.
    Remove {
        /// The page to remove.
        page_id: String,
    },
    // A build before 1.17.7 refuses the action and removes nothing. It would
    // ignore a new field of `Remove`. The texts here are short, because the
    // listing of the MCP tools has a size limit.
    /// `remove`, only while the page has this content.
    RemoveUnchanged {
        /// The page to remove.
        page_id: String,
        /// Its `revision` in the page list.
        expected_revision: String,
    },
}

impl PageChange {
    /// Refuses `expectedRevision` beside an action that does not compare it.
    /// Without this, `remove` ignored the field and removed the page.
    pub fn check_fields(change: &serde_json::Value) -> Result<(), String> {
        if change.get("expectedRevision").is_some() && change["action"] != "removeUnchanged" {
            return Err(
                "expectedRevision goes with the page action removeUnchanged only".to_owned(),
            );
        }
        Ok(())
    }

    /// Reads a change after [`PageChange::check_fields`].
    pub fn checked<'de, D: Deserializer<'de>>(deserializer: D) -> Result<Self, D::Error> {
        use serde::de::Error;
        let change = serde_json::Value::deserialize(deserializer)?;
        Self::check_fields(&change).map_err(D::Error::custom)?;
        serde_json::from_value(change).map_err(D::Error::custom)
    }
}

/// What a page list change did.
#[derive(Debug, Clone, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct PageChangeOutcome {
    /// Whether this only checked the change.
    pub dry_run: bool,
    /// The transaction the change was recorded as. Undo steps back over it.
    /// Absent for a dry run.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub transaction: Option<String>,
    /// The pages the change made, or the page it moved or removed. A dry
    /// run of an insert makes no page ids.
    pub page_ids: Vec<String>,
    /// The page list after the change; for a dry run, the page list now.
    pub pages: Vec<String>,
}

/// Checks a page id from a request.
pub fn page_id(page: &str) -> Result<DocumentId, ApiError> {
    let page = DocumentId::new(page);
    if assemblash_core::pages::is_valid_page_id(&page) {
        Ok(page)
    } else {
        Err(PagesError::InvalidPageId(page.as_str().to_owned()).into())
    }
}

fn attach(session: &mut Session) -> Result<ProjectPages<&mut Session>, ApiError> {
    let directory = session.project_dir().to_path_buf();
    Ok(ProjectPages::attach(
        session,
        &directory,
        crate::api::now_millis(),
    )?)
}

fn strings(pages: &[DocumentId]) -> Vec<String> {
    pages.iter().map(|page| page.as_str().to_owned()).collect()
}

/// The pages of the project the session holds.
pub fn list(session: &mut Session) -> Result<PageList, ApiError> {
    let pages = attach(session)?;
    let mut summaries = Vec::new();
    for page in pages.pages() {
        let (document, revision) = pages.page_at_revision(&page)?;
        summaries.push(PageSummary {
            page_id: page.as_str().to_owned(),
            width: document.canvas.width,
            height: document.canvas.height,
            version: document.version,
            revision: Some(revision),
            layers: document.layers.len(),
            name: document.name.clone(),
            bleed: crate::render::print_geometry(&document).is_some(),
        });
    }
    let (undo_step, redo_step) = pages.next_steps();
    Ok(PageList {
        root: pages.root_id().as_str().to_owned(),
        pages: summaries,
        can_undo: pages.can_undo(),
        can_redo: pages.can_redo(),
        undo_step: Some(undo_step.map(StepInfo::from)),
        redo_step: Some(redo_step.map(StepInfo::from)),
        all_steps: None,
        missing: strings(&pages.report().missing),
    })
}

/// Whether a page of the project lists this asset.
pub(crate) fn has_asset(session: &mut Session, asset: &str) -> Result<bool, ApiError> {
    let pages = attach(session)?;
    for page in pages.pages() {
        let document = pages.page_document(&page)?;
        if document.assets.iter().any(|one| one.id.as_str() == asset) {
            return Ok(true);
        }
    }
    Ok(false)
}

/// Whether the project has this transaction.
pub(crate) fn has_transaction(session: &mut Session, transaction: &str) -> Result<bool, ApiError> {
    Ok(attach(session)?.has_transaction(transaction))
}

/// The transaction of each step that undo and redo can reach.
pub(crate) fn all_steps(session: &mut Session) -> Result<Vec<String>, ApiError> {
    let steps = attach(session)?.step_transactions();
    Ok(steps.iter().map(|step| step.as_str().to_owned()).collect())
}

/// Applies one page list change as one undo step.
///
/// `expected_pages` is the version check of a page list change: the page
/// list the caller read. If the list is not that list now, the change is
/// refused with `pageListChanged`. A dry run makes every check and changes
/// nothing.
pub fn change(
    session: &mut Session,
    change: PageChange,
    actor: &Actor,
    expected_pages: Option<&[String]>,
    dry_run: bool,
) -> Result<PageChangeOutcome, ApiError> {
    let now = crate::api::now_millis();
    let mut pages = attach(session)?;
    if let Some(expected) = expected_pages {
        let expected = expected
            .iter()
            .map(|page| page_id(page))
            .collect::<Result<Vec<_>, _>>()?;
        pages.check_pages(&expected)?;
    }
    let count = pages.pages().len();
    if dry_run {
        let page_ids = check(&mut pages, &change, count)?;
        return Ok(PageChangeOutcome {
            dry_run: true,
            transaction: None,
            page_ids: strings(&page_ids),
            pages: strings(&pages.pages()),
        });
    }
    let (page_ids, transaction) = match change {
        PageChange::Insert { at, width, height } => {
            let at = at.unwrap_or(count);
            let before = pages.pages().get(at.saturating_sub(1)).cloned();
            let base = match before {
                Some(page) => pages.page_document(&page)?.canvas,
                None => pages.root_session().document().canvas.clone(),
            };
            let width = width.unwrap_or(base.width);
            let height = height.unwrap_or(base.height);
            check_size(width, height)?;
            let page = pages.insert_blank(at, width, height, actor, now, &mut UlidIdSource)?;
            (vec![page], None)
        }
        PageChange::InsertImages { assets, at } => {
            let found = image_assets(&pages, &assets)?;
            let added = pages.insert_image_pages(
                at.unwrap_or(count),
                found,
                actor,
                now,
                &mut UlidIdSource,
            )?;
            (added, None)
        }
        PageChange::Duplicate { page_id: page } => {
            let page = page_id(&page)?;
            let copy = pages.duplicate_page(&page, actor, now, &mut UlidIdSource)?;
            (vec![copy], None)
        }
        PageChange::Move { page_id: page, to } => {
            let page = page_id(&page)?;
            let transaction = pages.move_page(&page, to, actor, now, &mut UlidIdSource)?;
            (vec![page], Some(transaction))
        }
        PageChange::Remove { page_id: page } => {
            let page = page_id(&page)?;
            let transaction = pages.remove_page(&page, actor, now, &mut UlidIdSource)?;
            (vec![page], Some(transaction))
        }
        PageChange::RemoveUnchanged {
            page_id: page,
            expected_revision,
        } => {
            let page = require_page(&pages, &page)?;
            pages.check_revision(&page, Some(&expected_revision))?;
            let transaction = pages.remove_page(&page, actor, now, &mut UlidIdSource)?;
            (vec![page], Some(transaction))
        }
    };
    let transaction = match transaction {
        Some(transaction) => transaction,
        None => pages
            .latest_entry()
            .map(|entry| entry.transaction.clone())
            .ok_or_else(|| ApiError::bad_request("the change was not recorded"))?,
    };
    Ok(PageChangeOutcome {
        dry_run: false,
        transaction: Some(transaction.to_string()),
        page_ids: strings(&page_ids),
        pages: strings(&pages.pages()),
    })
}

fn check_size(width: f64, height: f64) -> Result<(), ApiError> {
    for (name, value) in [("width", width), ("height", height)] {
        if !value.is_finite() || value <= 0.0 {
            return Err(ApiError::bad_request(format!(
                "the page {name} must be a positive number"
            )));
        }
    }
    Ok(())
}

fn image_assets(
    pages: &ProjectPages<&mut Session>,
    assets: &[String],
) -> Result<Vec<assemblash_core::Asset>, ApiError> {
    if assets.is_empty() || assets.len() > MAX_IMAGE_PAGES {
        return Err(ApiError::bad_request(format!(
            "give 1 to {MAX_IMAGE_PAGES} assets"
        )));
    }
    let mut found = Vec::with_capacity(assets.len());
    for asset in assets {
        let asset = pages.find_asset(&AssetId::new(asset.clone()))?;
        if asset.width.is_none() || asset.height.is_none() {
            return Err(PagesError::AssetWithoutSize(asset.id).into());
        }
        found.push(asset);
    }
    Ok(found)
}

fn check_position(at: usize, len: usize) -> Result<(), ApiError> {
    if at > len {
        return Err(PagesError::PositionOutOfRange { at, len }.into());
    }
    Ok(())
}

fn require_page(pages: &ProjectPages<&mut Session>, page: &str) -> Result<DocumentId, ApiError> {
    let page = page_id(page)?;
    if pages.pages().contains(&page) {
        Ok(page)
    } else {
        Err(PagesError::UnknownPage(page).into())
    }
}

/// The checks of a change, without the change. Answers the pages it
/// names.
fn check(
    pages: &mut ProjectPages<&mut Session>,
    change: &PageChange,
    count: usize,
) -> Result<Vec<DocumentId>, ApiError> {
    match change {
        PageChange::Insert { at, width, height } => {
            check_position(at.unwrap_or(count), count)?;
            check_size(width.unwrap_or(1.0), height.unwrap_or(1.0))?;
            Ok(Vec::new())
        }
        PageChange::InsertImages { assets, at } => {
            check_position(at.unwrap_or(count), count)?;
            image_assets(pages, assets)?;
            Ok(Vec::new())
        }
        PageChange::Duplicate { page_id } => Ok(vec![require_page(pages, page_id)?]),
        PageChange::Move { page_id, to } => {
            let page = require_page(pages, page_id)?;
            check_position(*to, count - 1)?;
            Ok(vec![page])
        }
        PageChange::Remove { page_id } => {
            let page = require_page(pages, page_id)?;
            pages.check_removable(&page)?;
            Ok(vec![page])
        }
        PageChange::RemoveUnchanged {
            page_id,
            expected_revision,
        } => {
            let page = require_page(pages, page_id)?;
            pages.check_revision(&page, Some(expected_revision))?;
            pages.check_removable(&page)?;
            Ok(vec![page])
        }
    }
}

/// The document of one page, for a read: the page `page` names, or the
/// root page.
pub fn read_page(session: &mut Session, page: Option<&str>) -> Result<Document, ApiError> {
    let Some(page) = page else {
        return Ok(session.document().clone());
    };
    let pages = attach(session)?;
    let page = require_page(&pages, page)?;
    Ok(pages.page_document(&page)?)
}

/// [`read_page`] for a download that names the page of a list. An id that an
/// old document has is good, whatever its form. Not for a change: a change
/// refuses such an id.
pub fn read_listed_page(session: &mut Session, page: Option<&str>) -> Result<Document, ApiError> {
    if let Some(page) = page {
        let pages = attach(session)?;
        let listed = DocumentId::new(page);
        if pages.pages().contains(&listed) {
            return Ok(pages.page_document(&listed)?);
        }
    }
    read_page(session, page)
}

/// [`read_page`] with the `revision` of [`PageSummary`], from one read.
pub fn read_page_at_revision(
    session: &mut Session,
    page: Option<&str>,
) -> Result<(Document, String), ApiError> {
    let Some(page) = page else {
        return Ok((session.document().clone(), session.revision()));
    };
    let pages = attach(session)?;
    let page = require_page(&pages, page)?;
    Ok(pages.page_at_revision(&page)?)
}

/// The documents an export of a project renders, in order (D63).
///
/// * With `page`: that page only, in any format.
/// * A PDF without `page`: every page, one PDF page each.
/// * Any other format without `page`: the root page, as every build before
///   1.17.1 exports. If the root page was removed from the page list, the
///   first page.
///
/// An export writes nothing into the project, so this reads the page list and
/// the pages without the repairs of [`ProjectPages::attach`]. The caller holds
/// the project lock.
pub fn export_documents(
    session: &Session,
    page: Option<&str>,
    every_page: bool,
) -> Result<Vec<Document>, ApiError> {
    let (root, directory) = (session.document(), session.project_dir());
    let list = assemblash_core::pages::read_page_list(directory, root)?;
    select_documents(
        root,
        &list,
        |page| {
            Ok(assemblash_core::pages::read_listed_page(
                directory, root, page,
            )?)
        },
        page,
        every_page,
    )
}

/// [`export_documents`] over any page reader: `root` is the document in
/// `document.json`, `list` the page list, and `load` reads one page.
pub fn select_documents(
    root: &Document,
    list: &[DocumentId],
    load: impl Fn(&DocumentId) -> Result<Document, ApiError>,
    page: Option<&str>,
    every_page: bool,
) -> Result<Vec<Document>, ApiError> {
    if let Some(page) = page {
        let page = page_id(page)?;
        if !list.contains(&page) {
            return Err(PagesError::UnknownPage(page).into());
        }
        return Ok(vec![load(&page)?]);
    }
    if every_page {
        return list.iter().map(load).collect();
    }
    match first_page(root, list) {
        Some(first) => Ok(vec![load(first)?]),
        None => Ok(vec![root.clone()]),
    }
}

/// The page that stands for a project when no page is named, if it is not the
/// root page: the first page of `list`, when the root page was removed from it.
fn first_page<'a>(root: &Document, list: &'a [DocumentId]) -> Option<&'a DocumentId> {
    if list.contains(&root.id) {
        return None;
    }
    list.first()
}

/// The page that a page set takes from a project, and its revision. It is the
/// page that an export of this project alone takes. Writes nothing.
pub fn page_of_set(session: &Session) -> Result<(Document, String), ApiError> {
    let (root, directory) = (session.document(), session.project_dir());
    let list = assemblash_core::pages::read_page_list(directory, root)?;
    match first_page(root, &list) {
        Some(first) => Ok(assemblash_core::pages::read_listed_page_at_revision(
            directory, first,
        )?),
        None => Ok((root.clone(), session.revision())),
    }
}

/// The document of the page a layer is on, for a read that names a layer:
/// the page `page` names, or the page that holds `layer`, or the root page.
pub fn read_page_of_layer(
    session: &mut Session,
    page: Option<&str>,
    layer: &str,
) -> Result<Document, ApiError> {
    if page.is_some() {
        return read_page(session, page);
    }
    let layer = assemblash_core::LayerId::new(layer);
    if session.document().find_layer(&layer).is_some() {
        return Ok(session.document().clone());
    }
    let mut pages = attach(session)?;
    match pages.page_of_layer(&layer)? {
        Some(on) => Ok(pages.page_document(&on)?),
        None => Ok(pages.root_session().document().clone()),
    }
}
