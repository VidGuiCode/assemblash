//! One error shape for the whole API.
//!
//! FR-12 asks for stable error responses, which means two things a handler
//! must not be allowed to decide for itself: the status code a failure maps
//! to, and the JSON it comes back as. Everything fallible converts into
//! [`ApiError`], and there is exactly one place that turns that into a
//! response.
//!
//! ```json
//! { "error": { "code": "versionConflict",
//!              "message": "document has moved on: expected 3, found 5",
//!              "details": { "expected": 3, "actual": 5 } } }
//! ```
//!
//! The `code` is the part a client should branch on: it is a closed set,
//! and it does not change when a message is reworded.

use assemblash_core::folder::{FolderReplaced, ProjectReplaced};
use assemblash_core::history::HistoryError;
use assemblash_core::page_sets::PageSetError;
use assemblash_core::pages::PagesError;
use assemblash_core::session::SessionError;
use assemblash_core::storage::StorageError;
use assemblash_core::workspace::WorkspaceError;
use assemblash_core::DocumentId;
use assemblash_renderer::install::InstallError;
use assemblash_renderer::store::FontStoreError;
use assemblash_renderer::RenderError;
use axum::http::StatusCode;
use axum::response::{IntoResponse, Response};
use serde_json::json;

use crate::export_files::OutputError;

/// A failure, with the status and machine-readable code it reports as.
#[derive(Debug, Clone)]
pub struct ApiError {
    status: StatusCode,
    code: &'static str,
    message: String,
    details: serde_json::Value,
}

impl ApiError {
    /// Builds an error with no structured details.
    pub fn new(status: StatusCode, code: &'static str, message: impl Into<String>) -> Self {
        Self {
            status,
            code,
            message: message.into(),
            details: json!({}),
        }
    }

    /// Attaches structured details a client can act on.
    pub fn with_details(mut self, details: serde_json::Value) -> Self {
        self.details = details;
        self
    }

    /// A malformed request.
    pub fn bad_request(message: impl Into<String>) -> Self {
        Self::new(StatusCode::BAD_REQUEST, "badRequest", message)
    }

    /// The status this error reports as.
    pub fn status(&self) -> StatusCode {
        self.status
    }

    /// The machine-readable code.
    ///
    /// A closed set that does not change when a message is reworded. The MCP
    /// server reports the same codes, so a client that has learned one
    /// transport's vocabulary does not have to learn a second.
    pub fn code(&self) -> &'static str {
        self.code
    }

    /// The human-facing message.
    pub fn message(&self) -> &str {
        &self.message
    }

    /// The structured details, `{}` when there are none.
    pub fn details(&self) -> &serde_json::Value {
        &self.details
    }
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let body = axum::Json(json!({
            "error": {
                "code": self.code,
                "message": self.message,
                "details": self.details,
            }
        }));
        let mut response = (self.status, body).into_response();
        // For `for_clients`, which knows the folders of the server.
        response.extensions_mut().insert(self);
        response
    }
}

/// Takes the paths of this machine out of every refusal of the API; see
/// [`crate::client_paths`].
pub(crate) async fn for_clients(
    axum::extract::State(state): axum::extract::State<crate::AppState>,
    request: axum::extract::Request,
    next: axum::middleware::Next,
) -> Response {
    let mut response = next.run(request).await;
    let Some(mut error) = response.extensions_mut().remove::<ApiError>() else {
        return response;
    };
    (error.message, error.details) = state.client_paths().refusal(&error.message, &error.details);
    let mut shown = error.into_response();
    // A handler can add a header to its refusal.
    let length = axum::http::header::CONTENT_LENGTH;
    for (name, value) in response.headers() {
        if *name != length {
            shown.headers_mut().insert(name.clone(), value.clone());
        }
    }
    shown
}

/// A JSON body that reports its own rejection in the API's error shape.
///
/// `axum::Json` answers a malformed body with plain text, which would make
/// "the API always answers with the same envelope" false for the most common
/// client mistake there is. This wraps it so a body that does not parse comes
/// back as `badRequest` with the parser's message, like everything else.
#[derive(Debug)]
pub struct ApiJson<T>(pub T);

impl<S, T> axum::extract::FromRequest<S> for ApiJson<T>
where
    T: serde::de::DeserializeOwned,
    S: Send + Sync,
{
    type Rejection = ApiError;

    async fn from_request(
        request: axum::extract::Request,
        state: &S,
    ) -> Result<Self, Self::Rejection> {
        match axum::Json::<T>::from_request(request, state).await {
            Ok(axum::Json(value)) => Ok(Self(value)),
            Err(rejection) => Err(ApiError::new(
                StatusCode::BAD_REQUEST,
                "malformedRequest",
                rejection.body_text(),
            )),
        }
    }
}

impl From<FolderReplaced> for ApiError {
    fn from(error: FolderReplaced) -> Self {
        Self::new(StatusCode::CONFLICT, "folderReplaced", error.to_string())
    }
}

impl From<ProjectReplaced> for ApiError {
    fn from(error: ProjectReplaced) -> Self {
        Self::new(StatusCode::CONFLICT, "projectReplaced", error.to_string())
    }
}

impl From<WorkspaceError> for ApiError {
    fn from(error: WorkspaceError) -> Self {
        let message = error.to_string();
        match error {
            // A name that is really a path is a client mistake, and one worth
            // naming precisely: it is the shape a sandbox escape takes.
            WorkspaceError::InvalidProjectId { id, reason } => {
                Self::new(StatusCode::BAD_REQUEST, "invalidProjectId", message)
                    .with_details(json!({ "id": id, "reason": reason }))
            }
            WorkspaceError::NoSuchProject { id, .. } => {
                Self::new(StatusCode::NOT_FOUND, "noSuchProject", message)
                    .with_details(json!({ "id": id }))
            }
            WorkspaceError::ProjectExists { id } => {
                Self::new(StatusCode::CONFLICT, "projectExists", message)
                    .with_details(json!({ "id": id }))
            }
            WorkspaceError::Replaced(replaced) => replaced.into(),
            _ => Self::new(StatusCode::INTERNAL_SERVER_ERROR, "workspace", message),
        }
    }
}

impl From<assemblash_core::color_space::ColorSpaceNotSupported> for ApiError {
    fn from(error: assemblash_core::color_space::ColorSpaceNotSupported) -> Self {
        Self::new(
            StatusCode::UNPROCESSABLE_ENTITY,
            assemblash_core::color_space::ColorSpaceNotSupported::CODE,
            error.to_string(),
        )
        .with_details(json!({ "requested": error.requested, "supported": ["srgb"] }))
    }
}

impl From<assemblash_export::ExportFormatNotSupported> for ApiError {
    fn from(error: assemblash_export::ExportFormatNotSupported) -> Self {
        let supported: Vec<&str> = assemblash_export::ExportFormat::ALL
            .iter()
            .map(|format| format.as_str())
            .collect();
        Self::new(
            StatusCode::UNPROCESSABLE_ENTITY,
            assemblash_export::ExportFormatNotSupported::CODE,
            error.to_string(),
        )
        .with_details(json!({ "requested": error.requested, "supported": supported }))
    }
}

impl From<assemblash_export::PdfModeNotSupported> for ApiError {
    fn from(error: assemblash_export::PdfModeNotSupported) -> Self {
        let supported: Vec<&str> = assemblash_export::PdfMode::ALL
            .iter()
            .map(|mode| mode.as_str())
            .collect();
        Self::new(
            StatusCode::UNPROCESSABLE_ENTITY,
            assemblash_export::PdfModeNotSupported::CODE,
            error.to_string(),
        )
        .with_details(json!({ "requested": error.requested, "supported": supported }))
    }
}

impl From<assemblash_export::PageSizeNotSupported> for ApiError {
    fn from(error: assemblash_export::PageSizeNotSupported) -> Self {
        let supported: Vec<&str> = assemblash_export::PageSize::ALL
            .iter()
            .map(|size| size.as_str())
            .collect();
        Self::new(
            StatusCode::UNPROCESSABLE_ENTITY,
            assemblash_export::PageSizeNotSupported::CODE,
            error.to_string(),
        )
        .with_details(json!({ "requested": error.requested, "supported": supported }))
    }
}

impl From<assemblash_export::QualityError> for ApiError {
    fn from(error: assemblash_export::QualityError) -> Self {
        use assemblash_export::QualityError;
        let quality = match &error {
            QualityError::OutOfRange { quality }
            | QualityError::LossyWebpNotSupported { quality }
            | QualityError::NotApplicable { quality, .. } => *quality,
        };
        Self::new(
            StatusCode::UNPROCESSABLE_ENTITY,
            error.code(),
            error.to_string(),
        )
        .with_details(json!({ "quality": quality }))
    }
}

impl From<assemblash_export::EncodeError> for ApiError {
    fn from(error: assemblash_export::EncodeError) -> Self {
        if let assemblash_export::EncodeError::FallbackPixelLimit { pixels, limit } = &error {
            return Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                crate::render::PDF_PIXEL_LIMIT_EXCEEDED,
                error.to_string(),
            )
            .with_details(json!({ "pixels": pixels, "limit": limit }));
        }
        Self::new(
            StatusCode::UNPROCESSABLE_ENTITY,
            assemblash_export::EncodeError::CODE,
            error.to_string(),
        )
    }
}

impl From<PageSetError> for ApiError {
    fn from(error: PageSetError) -> Self {
        let message = error.to_string();
        let code = error.code();
        match error {
            PageSetError::InvalidName { name, reason } => {
                Self::new(StatusCode::BAD_REQUEST, code, message)
                    .with_details(json!({ "name": name, "reason": reason }))
            }
            PageSetError::NotFound { name } => Self::new(StatusCode::NOT_FOUND, code, message)
                .with_details(json!({ "name": name })),
            PageSetError::Malformed { set, reason } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, code, message)
                    .with_details(json!({ "set": set, "reason": reason }))
            }
            PageSetError::MissingMembers { set, missing } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, code, message)
                    .with_details(json!({ "set": set, "missing": missing }))
            }
            PageSetError::Loop { chain } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, code, message)
                    .with_details(json!({ "chain": chain }))
            }
            PageSetError::TooDeep { chain, limit } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, code, message)
                    .with_details(json!({ "chain": chain, "limit": limit }))
            }
            PageSetError::DuplicatePage {
                set,
                project,
                first,
                second,
            } => Self::new(StatusCode::UNPROCESSABLE_ENTITY, code, message).with_details(
                json!({ "set": set, "project": project, "first": first, "second": second }),
            ),
            _ => Self::new(StatusCode::INTERNAL_SERVER_ERROR, code, message),
        }
    }
}

impl From<SessionError> for ApiError {
    fn from(error: SessionError) -> Self {
        let message = error.to_string();
        match error {
            SessionError::VersionConflict { expected, actual } => {
                Self::new(StatusCode::CONFLICT, "versionConflict", message)
                    .with_details(json!({ "expected": expected, "actual": actual }))
            }
            // The same code: for a client, it is the same refusal with the
            // same answer, to read the document again.
            SessionError::RevisionConflict { expected, actual } => {
                Self::new(StatusCode::CONFLICT, "versionConflict", message)
                    .with_details(json!({ "expectedRevision": expected, "actualRevision": actual }))
            }
            // Not the core text: over HTTP and MCP the reader is often an
            // agent, and the one thing it must never do is delete the lock
            // file while the editor that holds it is alive.
            SessionError::Locked { pid, .. } => {
                Self::new(StatusCode::CONFLICT, "projectLocked", locked_message(pid))
                    .with_details(json!({ "pid": pid }))
            }
            // A refused operation is a well-formed request the engine declined
            // — 422, not 400: nothing about the syntax was wrong.
            SessionError::Operation(_) => Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "operationRefused",
                message,
            ),
            SessionError::Storage(storage) => Self::from(storage),
            SessionError::Replaced(replaced) => replaced.into(),
            // Not a refusal: the edit may be there after the next open.
            SessionError::History(HistoryError::Uncertain { .. }) => {
                Self::new(StatusCode::INTERNAL_SERVER_ERROR, "saveUncertain", message)
            }
            SessionError::History(HistoryError::Changed) => {
                Self::new(StatusCode::CONFLICT, "projectFilesChanged", message)
            }
            SessionError::History(_) => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "historyRefused", message)
            }
            _ => Self::new(StatusCode::INTERNAL_SERVER_ERROR, "session", message),
        }
    }
}

impl ApiError {
    /// Undo or redo would take another step than the caller expected.
    pub(crate) fn step_changed(
        message: String,
        expected: &str,
        actual: Option<&crate::pages::StepInfo>,
    ) -> Self {
        Self::new(StatusCode::CONFLICT, "historyStepChanged", message)
            .with_details(json!({ "expected": expected, "actual": actual }))
    }
}

impl From<PagesError> for ApiError {
    fn from(error: PagesError) -> Self {
        let message = error.to_string();
        match error {
            PagesError::Session(session) => Self::from(session),
            PagesError::Storage(storage) => Self::from(storage),
            PagesError::UnknownPage(page) => {
                Self::new(StatusCode::NOT_FOUND, "noSuchPage", message)
                    .with_details(json!({ "pageId": page.as_str() }))
            }
            PagesError::InvalidPageId(_) => {
                Self::new(StatusCode::BAD_REQUEST, "invalidPageId", message)
            }
            PagesError::LayerOnOtherPage { layer, page, on } => Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "layerOnOtherPage",
                message,
            )
            .with_details(json!({
                "layer": layer.as_str(),
                "pageId": page.as_str(),
                "onPageId": on.as_str(),
            })),
            PagesError::LayersOnSeveralPages { pages } => Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "layersOnSeveralPages",
                message,
            )
            .with_details(json!({
                "pageIds": pages.iter().map(|p| p.as_str()).collect::<Vec<_>>(),
            })),
            PagesError::PageIdRequired => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "pageIdRequired", message)
            }
            PagesError::PageHistoryChanged { page } => {
                Self::new(StatusCode::CONFLICT, "pageHistoryChanged", message)
                    .with_details(json!({ "pageId": page.as_str() }))
            }
            PagesError::StepChanged { expected, actual } => {
                let actual = actual.map(|step| crate::pages::StepInfo::from(*step));
                Self::step_changed(message, &expected, actual.as_ref())
            }
            PagesError::NothingToUndo | PagesError::NothingToRedo => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "historyRefused", message)
            }
            PagesError::CorruptIndex { .. }
            | PagesError::CorruptJournal { .. }
            | PagesError::NewerIndex { .. }
            | PagesError::RootMismatch { .. } => Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "invalidPageIndex",
                message,
            ),
            PagesError::WrongDocument { page, found } => wrong_document(&page, &found),
            PagesError::DuplicatePage(page) => {
                Self::new(StatusCode::CONFLICT, "duplicatePage", message)
                    .with_details(json!({ "pageId": page.as_str() }))
            }
            PagesError::PageFolder { page, .. } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "pageFolder", message)
                    .with_details(json!({ "pageId": page.as_str() }))
            }
            PagesError::LastPage => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "lastPage", message)
            }
            PagesError::PositionOutOfRange { at, len } => Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "positionOutOfRange",
                message,
            )
            .with_details(json!({ "at": at, "pageCount": len })),
            PagesError::PageListChanged { expected, actual } => {
                Self::new(StatusCode::CONFLICT, "pageListChanged", message).with_details(json!({
                    "expected": expected.iter().map(|p| p.as_str()).collect::<Vec<_>>(),
                    "actual": actual.iter().map(|p| p.as_str()).collect::<Vec<_>>(),
                }))
            }
            PagesError::PageHasProtectedLayer { page, layer } => Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "pageHasProtectedLayer",
                message,
            )
            .with_details(json!({ "pageId": page.as_str(), "layer": layer.as_str() })),
            PagesError::AssetWithoutSize(asset) => Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "assetWithoutSize",
                message,
            )
            .with_details(json!({ "asset": asset.as_str() })),
            PagesError::UnknownAsset(asset) => {
                Self::new(StatusCode::NOT_FOUND, "noSuchAsset", message)
                    .with_details(json!({ "asset": asset.as_str() }))
            }
            _ => Self::new(StatusCode::INTERNAL_SERVER_ERROR, "pages", message),
        }
    }
}

/// The refusal of a page folder with the document of another page.
fn wrong_document(page: &DocumentId, found: &DocumentId) -> ApiError {
    ApiError::new(
        StatusCode::UNPROCESSABLE_ENTITY,
        "pageDocumentMismatch",
        format!(
            "the folder of page {page} holds the document of page {found}, so this page \
             cannot be read; put the document of page {page} back"
        ),
    )
    .with_details(json!({ "pageId": page.as_str(), "foundPageId": found.as_str() }))
}

/// What `projectLocked` says on the HTTP and MCP transports.
///
/// No path and no advice to remove anything: the usual holder is the person's
/// own editor, and the fix is to use that editor's endpoint, not to break its
/// lock.
fn locked_message(pid: u32) -> String {
    format!(
        "the project is open in the Assemblash editor or another agent (pid {pid}); \
         close it there, or connect to the running editor"
    )
}

/// The refusal of a project id whose folder is not free.
///
/// In a workspace the folder name is the project id. The answer gives the id
/// and never the folder: a client of the server has no use for a path on it.
fn project_not_free(
    folder: &std::path::Path,
    reason: assemblash_core::storage::FolderNotFree,
) -> ApiError {
    use assemblash_core::storage::FolderNotFree;
    let id = folder
        .file_name()
        .map(|name| name.to_string_lossy().into_owned())
        .unwrap_or_default();
    let (code, message) = match reason {
        FolderNotFree::Project => (
            "projectExists",
            format!("a project named {id} is already there"),
        ),
        FolderNotFree::UnfinishedCopy => (
            "projectNameNotFree",
            format!(
                "a copy to {id:?} was interrupted, or is not finished; choose another project name"
            ),
        ),
        FolderNotFree::Claimed => (
            "projectNameNotFree",
            format!(
                "another program uses the project name {id:?}, or was interrupted there; \
                 choose another project name"
            ),
        ),
        _ => (
            "projectNameNotFree",
            format!(
                "the project name {id:?} has files of an earlier project; \
                 choose another project name"
            ),
        ),
    };
    ApiError::new(StatusCode::CONFLICT, code, message)
        .with_details(json!({ "id": id, "reason": reason.code() }))
}

impl From<StorageError> for ApiError {
    fn from(error: StorageError) -> Self {
        let message = error.to_string();
        match error {
            StorageError::NotAProject { .. } => {
                Self::new(StatusCode::NOT_FOUND, "noSuchProject", message)
            }
            StorageError::FolderNotFree { folder, reason } => project_not_free(&folder, reason),
            StorageError::InvalidDocument { .. } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "invalidDocument", message)
            }
            StorageError::UnsafeSvg { .. } | StorageError::NotText { .. } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "unsafeAsset", message)
            }
            StorageError::UnknownAssetType { .. } => {
                Self::new(StatusCode::BAD_REQUEST, "unknownAssetType", message)
            }
            StorageError::AssetHashMismatch { .. } | StorageError::MissingAssetFile { .. } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "assetChanged", message)
            }
            StorageError::Pages(pages) => match *pages {
                PagesError::WrongDocument { page, found } => wrong_document(&page, &found),
                PagesError::CorruptIndex { .. }
                | PagesError::CorruptJournal { .. }
                | PagesError::NewerIndex { .. }
                | PagesError::RootMismatch { .. }
                | PagesError::InvalidPageId(_) => Self::new(
                    StatusCode::UNPROCESSABLE_ENTITY,
                    "invalidPageIndex",
                    message,
                ),
                _ => Self::new(StatusCode::INTERNAL_SERVER_ERROR, "storage", message),
            },
            _ => Self::new(StatusCode::INTERNAL_SERVER_ERROR, "storage", message),
        }
    }
}

impl From<OutputError> for ApiError {
    fn from(error: OutputError) -> Self {
        let message = error.to_string();
        match error {
            OutputError::Replaced(replaced) => replaced.into(),
            OutputError::WorkspaceReplaced(replaced) => replaced.into(),
            OutputError::OutsideProject { .. } => {
                Self::new(StatusCode::CONFLICT, "exportOutsideProject", message)
            }
            OutputError::ProjectFile { .. } => {
                Self::new(StatusCode::CONFLICT, "exportOverProjectFile", message)
            }
            OutputError::SpecialFile { .. } => {
                Self::new(StatusCode::CONFLICT, "exportOverSpecialFile", message)
            }
            // The name in the project, not the path of the server.
            OutputError::Exists { path } => {
                let file = path.file_name().unwrap_or_default().to_string_lossy();
                let path = format!("{}/{file}", assemblash_core::copy::EXPORTS_DIR);
                let message = OutputError::Exists {
                    path: (&path).into(),
                }
                .to_string();
                Self::new(StatusCode::CONFLICT, "exportExists", message)
                    .with_details(json!({ "path": path }))
            }
            OutputError::Incomplete { new, .. } => {
                let new: Vec<String> = new
                    .iter()
                    .map(|file| format!("{}/{file}", assemblash_core::copy::EXPORTS_DIR))
                    .collect();
                Self::new(
                    StatusCode::INTERNAL_SERVER_ERROR,
                    "exportIncomplete",
                    message,
                )
                .with_details(json!({ "newFiles": new }))
            }
            OutputError::Io {
                operation,
                path,
                source,
            } => Self::from(StorageError::Io {
                operation,
                path,
                source,
            }),
        }
    }
}

impl From<RenderError> for ApiError {
    fn from(error: RenderError) -> Self {
        let message = error.to_string();
        match error {
            RenderError::MissingFont {
                layer,
                family,
                weight,
                style,
            } => Self::new(StatusCode::UNPROCESSABLE_ENTITY, "missingFont", message).with_details(
                json!({ "layer": layer, "family": family, "weight": weight, "style": style }),
            ),
            RenderError::NotTextLayer { layer } => {
                Self::new(StatusCode::BAD_REQUEST, "notTextLayer", message)
                    .with_details(json!({"layer":layer}))
            }
            RenderError::InvalidTextWidth { layer, width } => {
                Self::new(StatusCode::BAD_REQUEST, "invalidTextWidth", message)
                    .with_details(json!({"layer":layer,"width":width}))
            }
            RenderError::TextLayout { layer, source } => {
                use assemblash_renderer::{TextFailureKind, TextLayoutError};
                let (code, details) = match source {
                    TextLayoutError::InvalidRuns(error) => (
                        "unsupportedTextRuns",
                        json!({"layer":layer,"runIndex":error.run_index,
                        "characterIndex":error.character_index,"byteIndex":error.byte_index,"field":error.field,"reason":error.reason}),
                    ),
                    TextLayoutError::Unsupported {
                        kind,
                        run_index,
                        character_index,
                        byte_index,
                        reason,
                    } => {
                        let code = match kind {
                            TextFailureKind::FontDataUnavailable => "textFontDataUnavailable",
                            TextFailureKind::InvalidFontData => "invalidTextFontData",
                            TextFailureKind::MissingGlyph => "missingTextGlyph",
                            TextFailureKind::IncompatibleCluster => "incompatibleTextCluster",
                            TextFailureKind::InvalidSpacing => "invalidTextSpacing",
                            TextFailureKind::InvalidGeometry => "invalidTextGeometry",
                        };
                        (
                            code,
                            json!({"layer":layer,"runIndex":run_index,"characterIndex":character_index,"byteIndex":byte_index,"reason":reason}),
                        )
                    }
                    _ => ("textLayoutFailed", json!({"layer":layer})),
                };
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, code, message).with_details(details)
            }
            RenderError::TextFilterBounds { layer, reason } => Self::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                "textFilterBounds",
                message,
            )
            .with_details(json!({"layer":layer,"reason":reason})),
            RenderError::InvalidDocument(_) => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "invalidDocument", message)
            }
            RenderError::InvalidScale(_) => Self::bad_request(message),
            RenderError::InvalidRegion {
                x,
                y,
                width,
                height,
            } => Self::new(
                StatusCode::BAD_REQUEST,
                crate::preview::INVALID_PREVIEW_REGION,
                message,
            )
            .with_details(json!({ "x": x, "y": y, "w": width, "h": height })),
            // The request is one the server does not render: a lower scale,
            // a larger region, or the whole canvas is the way out.
            RenderError::RegionRenderTooLarge { limit } => Self::new(
                StatusCode::BAD_REQUEST,
                crate::preview::PREVIEW_TOO_LARGE,
                message,
            )
            .with_details(json!({ "maxRenderSide": limit })),
            _ => Self::new(StatusCode::UNPROCESSABLE_ENTITY, "renderFailed", message),
        }
    }
}

impl From<FontStoreError> for ApiError {
    fn from(error: FontStoreError) -> Self {
        let message = error.to_string();
        match error {
            FontStoreError::UnknownFamily { family, .. } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "missingFont", message)
                    .with_details(json!({ "family": family }))
            }
            // Bytes that are not a font, offered under a name that said they
            // were: a well-formed request the store declined — 422, the same
            // reading `operationRefused` gets.
            FontStoreError::NotAFont { path } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "invalidFont", message)
                    .with_details(json!({ "file": path.to_string_lossy() }))
            }
            FontStoreError::Undecompressable { path, format } => {
                Self::new(StatusCode::UNPROCESSABLE_ENTITY, "invalidFont", message)
                    .with_details(json!({ "file": path.to_string_lossy(), "format": format }))
            }
            _ => Self::new(StatusCode::INTERNAL_SERVER_ERROR, "fontStore", message),
        }
    }
}

impl From<InstallError> for ApiError {
    fn from(error: InstallError) -> Self {
        let message = error.to_string();
        match error {
            InstallError::UnknownFamily { family } => {
                Self::new(StatusCode::NOT_FOUND, "unknownFontFamily", message)
                    .with_details(json!({ "family": family }))
            }
            InstallError::UnknownPack { pack } => {
                Self::new(StatusCode::NOT_FOUND, "unknownFontPack", message)
                    .with_details(json!({ "pack": pack }))
            }
            // 502, not 500: the request was fine and this server is fine —
            // what failed is the upstream the download came from, and a file
            // that is not the one the manifest pins is exactly that failure
            // seen from the other end.
            InstallError::Fetch { url, .. } => {
                Self::new(StatusCode::BAD_GATEWAY, "fontInstallFailed", message)
                    .with_details(json!({ "url": url }))
            }
            InstallError::HashMismatch {
                family,
                expected,
                actual,
            } => Self::new(StatusCode::BAD_GATEWAY, "fontInstallFailed", message)
                .with_details(json!({ "family": family, "expected": expected, "actual": actual })),
            InstallError::Store(store) => Self::from(store),
            // The manifest is compiled in, so this is a broken build rather
            // than anything the caller did.
            _ => Self::new(StatusCode::INTERNAL_SERVER_ERROR, "fontManifest", message),
        }
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;
    use assemblash_core::ids::LayerId;

    #[test]
    fn a_region_that_cannot_be_rendered_right_is_a_typed_refusal() {
        let error = ApiError::from(RenderError::RegionRenderTooLarge { limit: 4096 });
        assert_eq!(error.status(), StatusCode::BAD_REQUEST);
        assert_eq!(error.code(), crate::preview::PREVIEW_TOO_LARGE);
    }

    #[test]
    fn an_edit_that_may_have_been_saved_is_not_called_refused() {
        let source = std::io::Error::other("/home/person/project");
        let lost = SessionError::History(HistoryError::Uncertain { source });
        let error = ApiError::from(PagesError::Session(lost));
        assert_eq!(error.status(), StatusCode::INTERNAL_SERVER_ERROR);
        assert_eq!(error.code(), "saveUncertain");
        assert!(error.message().contains("may have been saved"));
        assert!(!error.message().contains("/home"));
    }

    #[test]
    fn files_that_another_program_changed_ask_for_a_new_open() {
        let changed = SessionError::History(HistoryError::Changed);
        let error = ApiError::from(PagesError::Session(changed));
        assert_eq!(error.status(), StatusCode::CONFLICT);
        assert_eq!(error.code(), "projectFilesChanged");
        assert!(error.message().contains("open the project again"));
    }

    #[test]
    fn styled_layout_errors_keep_codes_and_original_indices() {
        use assemblash_renderer::{TextFailureKind, TextLayoutError};
        let error = ApiError::from(RenderError::TextLayout {
            layer: LayerId::new("layer_text"),
            source: TextLayoutError::Unsupported {
                kind: TextFailureKind::IncompatibleCluster,
                run_index: 2,
                character_index: 4,
                byte_index: 7,
                reason: "incompatible effective styles".into(),
            },
        });
        assert_eq!(error.code(), "incompatibleTextCluster");
        assert_eq!(error.details()["runIndex"], 2);
        assert_eq!(error.details()["characterIndex"], 4);
        assert_eq!(error.details()["byteIndex"], 7);
        assert_eq!(error.details()["layer"], "layer_text");
        let error = ApiError::from(RenderError::TextFilterBounds {
            layer: LayerId::new("layer_parent"),
            reason: "an in-memory image cannot provide filter bounds".into(),
        });
        assert_eq!(error.code(), "textFilterBounds");
        assert_eq!(error.details()["layer"], "layer_parent");
        assert_eq!(
            error.details()["reason"],
            "an in-memory image cannot provide filter bounds"
        );
    }

    /// Agents act on error text. A `projectLocked` that told them to delete
    /// the lock file would let one break the editor's lock while it is alive.
    #[test]
    fn a_locked_project_never_advises_deleting_the_lock() {
        let error = ApiError::from(SessionError::Locked {
            pid: 4242,
            path: std::path::PathBuf::from("/w/projects/demo/.assemblash-lock"),
        });
        assert_eq!(error.code(), "projectLocked");
        assert_eq!(error.status(), StatusCode::CONFLICT);
        assert_eq!(error.details()["pid"], 4242);
        let message = error.message();
        for forbidden in [".assemblash-lock", "remove", "delete", "unlock"] {
            assert!(!message.contains(forbidden), "{forbidden:?} in {message}");
        }
        assert!(message.contains("editor"), "{message}");

        // The core text, which the command line prints, names no file either.
        let core = SessionError::Locked {
            pid: 4242,
            path: std::path::PathBuf::from("/w/projects/demo/.assemblash-lock"),
        }
        .to_string();
        assert!(!core.contains(".assemblash-lock"), "{core}");
        assert!(!core.contains("remove"), "{core}");
    }

    /// A geometry this build cannot draw reports like an effect it cannot
    /// draw: the document is fine, the request was fine, and the render is
    /// the thing that could not be done.
    #[test]
    fn a_shape_this_build_cannot_draw_reports_like_an_effect_it_cannot_draw() {
        let effect = ApiError::from(RenderError::UnsupportedEffect {
            layer: LayerId::new("layer_01J"),
            effect: "kaleidoscope".to_owned(),
        });
        let shape = ApiError::from(RenderError::UnsupportedShape {
            layer: LayerId::new("layer_01J"),
            kind: "star".to_owned(),
        });

        assert_eq!(shape.status(), StatusCode::UNPROCESSABLE_ENTITY);
        assert_eq!(shape.status(), effect.status());
        assert_eq!(shape.code(), "renderFailed");
        assert_eq!(shape.code(), effect.code());
        assert!(
            shape.message().contains("star"),
            "the message must name the kind: {}",
            shape.message()
        );
    }
}
