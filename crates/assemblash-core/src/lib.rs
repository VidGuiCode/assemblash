//! Assemblash core: the document model and the single operation layer.
//!
//! Every mutation of a document goes through this crate — the CLI, the HTTP
//! API, and the MCP server are transports over the same operations (PRD §7.2).
//!
//! ```
//! use assemblash_core::{ids::SequentialIdSource, validate, Document};
//!
//! let document = Document::new(&mut SequentialIdSource::new(), 1080.0, 1080.0);
//! validate(&document).expect("a fresh document is valid");
//! ```

pub mod capabilities;
pub mod color_space;
pub mod copy;
pub mod document;
pub mod error;
pub mod folder;
pub mod history;
pub mod ids;
pub mod image_size;
pub mod index;
pub mod inventory;
mod journal_file;
pub mod layout;
pub mod ops;
pub mod page_sets;
pub mod pages;
pub mod path;
pub mod presets;
pub mod schema;
pub mod session;
pub mod storage;
pub mod svg_import;
pub mod templates;
pub mod text_runs;
pub mod typescript;
pub mod validate;
pub mod workspace;

/// Process-liveness and hostname probing, re-exported so it stays part of
/// this crate's surface.
///
/// It lives in its own crate because the kernel calls behind it need
/// `unsafe`, and this crate keeps the workspace's `unsafe_code = "forbid"`.
/// Nothing about `assemblash_core::liveness::*` changed when it moved.
pub use assemblash_liveness as liveness;
pub use document::{
    Asset, BackgroundImage, BlendMode, Canvas, CanvasGuides, Color, Document, Extras, FontStyle,
    GradientCenter, GradientStop, GroupLayer, Guide, GuideAxis, GuideEntry, ImageFit, ImageLayer,
    Insets, Layer, LayerKind, LineCap, LineJoin, LineMarker, LinearGradient, LinearTag,
    RadialGradient, RadialTag, ShapeKind, ShapeLayer, SolidColor, Stroke, SvgLayer, TextAlign,
    TextLayer, Transform, UnknownGradient, VerticalAlign, MAX_CANVAS_GUIDES, MAX_DASH_ENTRIES,
    MAX_GRADIENT_STOPS,
};
pub use error::{ValidationError, ValidationErrors};
pub use history::{Actor, ActorKind, History, HistoryError};
pub use ids::{AssetId, DocumentId, IdSource, LayerId, SequentialIdSource, UlidIdSource};
pub use layout::{bounding_box, find_overlaps, LayoutError, Rect};
pub use liveness::{process_is_alive, this_host, Liveness};
pub use ops::{apply, dry_run, CanvasAnchor, OpError, Operation, UpdateCanvas};
pub use path::{validate as validate_path, PathError, MAX_COMMANDS, MAX_D_BYTES};
pub use presets::{Preset, PresetProperties};
pub use session::{Session, SessionError};
pub use storage::{load, save, StorageError};
pub use templates::{Slot, SlotKind, SlotValues, TemplateError};
pub use text_runs::{TextRun, TextRunError, TextRunInput};
pub use validate::validate;
pub use workspace::{ProjectId, Workspace, WorkspaceError};

/// Aborts the process if this build has fault injection enabled and the
/// environment names this point.
///
/// Crash recovery is only worth claiming if it has been watched happen, and a
/// test cannot reliably win a race against a millisecond-long write. Naming
/// the exact points where a crash is interesting — and letting a test ask for
/// one — turns "should recover" into "did recover".
///
/// Compiled out entirely unless the `fault-injection` feature is on, which no
/// release build enables.
#[inline]
pub fn crash_point(name: &str) {
    #[cfg(feature = "fault-injection")]
    {
        if std::env::var("ASSEMBLASH_CRASH_AT").as_deref() == Ok(name) {
            // abort, not exit: no unwinding, no destructors, no flushing —
            // the same thing a kill -9 or a power cut leaves behind.
            std::process::abort();
        }
    }
    #[cfg(not(feature = "fault-injection"))]
    {
        let _ = name;
    }
}

/// Stops here until a test lets go, if this build has fault injection enabled.
///
/// Two exports at the same time go wrong only between two exact steps. A test
/// names a folder in `ASSEMBLASH_MEET_IN`. The arrival number `n` at a point
/// makes the file `<name>-<n>` there and waits for `<name>-<n>.go`, or for
/// `<name>.go`, which lets everyone through. This works for threads and for
/// processes. After 30 seconds it goes on, so a test cannot stay forever.
///
/// Compiled out like [`crash_point`].
#[inline]
pub fn meeting_point(name: &str) {
    #[cfg(feature = "fault-injection")]
    if let Some(folder) = std::env::var_os("ASSEMBLASH_MEET_IN").map(std::path::PathBuf::from) {
        let arrived = (1..1000).find(|number| {
            std::fs::OpenOptions::new()
                .write(true)
                .create_new(true)
                .open(folder.join(format!("{name}-{number}")))
                .is_ok()
        });
        let go = [
            folder.join(format!("{name}.go")),
            folder.join(format!("{name}-{}.go", arrived.unwrap_or_default())),
        ];
        for _ in 0..6000 {
            if go.iter().any(|file| file.exists()) {
                return;
            }
            std::thread::sleep(std::time::Duration::from_millis(5));
        }
    }
    #[cfg(not(feature = "fault-injection"))]
    {
        let _ = name;
    }
}

/// The document schema version this build reads and writes.
///
/// Independent of the release version. A breaking schema change bumps this
/// and ships a migration (PRD §16.1).
pub const SCHEMA_VERSION: u32 = 1;
