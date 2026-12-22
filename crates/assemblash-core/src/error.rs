//! Structured errors.
//!
//! NFR-4: an invalid document produces a typed, machine-readable error, never
//! a panic and never a bare string. Callers — including agents — need to know
//! *which* layer was wrong and *why*.

use crate::ids::{AssetId, LayerId};

/// One thing wrong with a document.
#[derive(Debug, Clone, PartialEq, thiserror::Error)]
#[non_exhaustive]
pub enum ValidationError {
    /// The document was written by a schema version this build cannot read.
    #[error("unsupported schemaVersion {found}: this build reads schemaVersion {supported}")]
    UnsupportedSchemaVersion {
        /// Version found in the document.
        found: u32,
        /// Version this build supports.
        supported: u32,
    },

    /// An id does not have the shape `<prefix>_<body>`.
    #[error("malformed id {id}: expected the form {expected}_<ulid>")]
    MalformedId {
        /// The offending id.
        id: String,
        /// Prefix that was expected.
        expected: &'static str,
    },

    /// Two layers share an id.
    #[error("duplicate layer id {id}")]
    DuplicateLayerId {
        /// The repeated id.
        id: LayerId,
    },

    /// Two assets share an id.
    #[error("duplicate asset id {id}")]
    DuplicateAssetId {
        /// The repeated id.
        id: AssetId,
    },

    /// A canvas dimension is zero, negative, or not a number.
    #[error("canvas {dimension} must be a positive finite number, got {value}")]
    InvalidCanvasDimension {
        /// `width` or `height`.
        dimension: &'static str,
        /// The offending value.
        value: f64,
    },

    /// A side of the canvas bleed or margins is negative or not a number.
    #[error("canvas {field}.{side} must be a finite number of zero or more, got {value}")]
    InvalidCanvasInset {
        /// `bleed` or `margins`.
        field: &'static str,
        /// `top`, `right`, `bottom`, or `left`.
        side: &'static str,
        /// The offending value.
        value: f64,
    },

    /// The canvas margins leave no safe area on one axis.
    #[error(
        "canvas margins {first} and {second} add up to {total}, which is not less than the canvas {dimension} {size}"
    )]
    CanvasMarginsTooLarge {
        /// `width` or `height`.
        dimension: &'static str,
        /// `left` or `top`.
        first: &'static str,
        /// `right` or `bottom`.
        second: &'static str,
        /// The sum of the two margins.
        total: f64,
        /// The canvas size on that axis.
        size: f64,
    },

    /// An entry of the new guide list is not a guide.
    #[error(
        "guide {number} must have the axis \"horizontal\" or \"vertical\" and a number as its position"
    )]
    InvalidCanvasGuide {
        /// Place in the list, from 1.
        number: usize,
    },

    /// A new guide is outside the canvas.
    #[error("{axis} guide at {position} is outside the canvas: use 0 to {size}")]
    CanvasGuideOutside {
        /// `horizontal` or `vertical`.
        axis: &'static str,
        /// The offending position.
        position: f64,
        /// The canvas size on that axis.
        size: f64,
    },

    /// A new guide is at the position of another one.
    #[error("there is more than one {axis} guide at {position}")]
    DuplicateCanvasGuide {
        /// `horizontal` or `vertical`.
        axis: &'static str,
        /// The position of both guides.
        position: f64,
    },

    /// More guides than one canvas can hold.
    #[error("a canvas can have {limit} guides, got {count}")]
    TooManyCanvasGuides {
        /// The number of guides in the request.
        count: usize,
        /// [`crate::MAX_CANVAS_GUIDES`].
        limit: usize,
    },

    /// `canvas.guides` holds a value of another program.
    #[error("canvas.guides holds a value that is not a list of guides; remove it with an empty list first")]
    UnreadableCanvasGuides,

    /// A transform field is negative where it may not be, or not a number.
    #[error("layer {layer}: transform {field} is invalid ({value})")]
    InvalidTransform {
        /// The layer at fault.
        layer: LayerId,
        /// Which field.
        field: &'static str,
        /// The offending value.
        value: f64,
    },

    /// Opacity is outside 0..=1.
    #[error("layer {layer}: opacity must be between 0 and 1, got {value}")]
    InvalidOpacity {
        /// The layer at fault.
        layer: LayerId,
        /// The offending value.
        value: f64,
    },

    /// Two presets share a name, so one of them can never be applied.
    #[error("two presets are both named {name:?}")]
    DuplicatePreset {
        /// The name in question.
        name: String,
    },

    /// A stored preset has an invalid numeric property.
    #[error("preset {name:?}: {field} must be {expected}, got {value}")]
    InvalidPresetProperty {
        /// The preset at fault.
        name: String,
        /// The invalid property.
        field: &'static str,
        /// The required value range.
        expected: &'static str,
        /// The stored value.
        value: f64,
    },

    /// An effect's parameter is out of range or not a number.
    #[error("layer {layer}: effect {effect} — {field} must be {expected}, got {value}")]
    InvalidEffect {
        /// The layer at fault.
        layer: LayerId,
        /// Which effect in the stack, by its type name.
        effect: String,
        /// The parameter at fault.
        field: &'static str,
        /// What it has to be.
        expected: &'static str,
        /// The offending value.
        value: f64,
    },

    /// A shape's geometry or stroke parameter is out of range or not a
    /// number.
    ///
    /// Modelled on [`ValidationError::InvalidEffect`], and for the same
    /// reason: the caller needs to know which number on which layer, not that
    /// "the shape is wrong".
    #[error("layer {layer}: shape — {field} must be {expected}, got {value}")]
    InvalidShape {
        /// The layer at fault.
        layer: LayerId,
        /// The parameter at fault, e.g. `cornerRadius` or `stroke.width`.
        field: &'static str,
        /// What it has to be.
        expected: &'static str,
        /// The offending value.
        value: f64,
    },

    /// A font size is zero, negative, or not a number.
    #[error("layer {layer}: fontSize must be a positive finite number, got {value}")]
    InvalidFontSize {
        /// The layer at fault.
        layer: LayerId,
        /// The offending value.
        value: f64,
    },

    /// A line height is zero, negative, or not a number.
    #[error("layer {layer}: lineHeight must be a positive finite number, got {value}")]
    InvalidLineHeight {
        /// The layer at fault.
        layer: LayerId,
        /// The offending value.
        value: f64,
    },

    /// A colour is not `#rrggbb` or `#rrggbbaa`.
    #[error("{context}: invalid color {value}, expected #rrggbb or #rrggbbaa")]
    InvalidColor {
        /// Where the colour was found, e.g. `canvas background` or a layer id.
        context: String,
        /// The offending value.
        value: String,
    },

    /// A gradient carries stops it cannot be drawn with.
    ///
    /// The rules live where every colour limit lives, in [`crate::validate`]:
    /// a non-empty stop list of at most
    /// [`crate::document::MAX_GRADIENT_STOPS`], offsets finite and strictly
    /// ascending within `0..=1`, alphas within `0..=1`, and solid stop
    /// colours. An unordered list is refused, never sorted into order.
    #[error("{context}: invalid gradient — {reason}")]
    InvalidGradient {
        /// Where the gradient was found, e.g. `canvas background` or a layer id.
        context: String,
        /// What exactly is wrong with the stop list.
        reason: String,
    },

    /// An image layer points at an asset the document does not contain.
    #[error("layer {layer} references unknown asset {asset}")]
    DanglingAssetRef {
        /// The layer at fault.
        layer: LayerId,
        /// The asset it wanted.
        asset: AssetId,
    },

    /// The canvas background points at an asset the document does not contain.
    #[error("canvas background references unknown asset {asset}")]
    DanglingCanvasBackgroundAsset {
        /// The asset the canvas background wanted.
        asset: AssetId,
    },

    /// An asset path is absolute, escapes the assets directory, or is empty.
    #[error("asset {asset}: path {path} must be a relative path inside assets/")]
    InvalidAssetPath {
        /// The asset at fault.
        asset: AssetId,
        /// The offending path.
        path: String,
    },

    /// An asset hash is not `sha256:<64 hex digits>`.
    #[error("asset {asset}: hash {hash} must be sha256:<hex>")]
    InvalidAssetHash {
        /// The asset at fault.
        asset: AssetId,
        /// The offending hash.
        hash: String,
    },

    /// A path's `d` string fails the conservative grammar.
    ///
    /// The reason carries the underlying [`crate::path::PathError`] message,
    /// which names the offending command or number and its byte position.
    #[error("layer {layer}: invalid path data — {reason}")]
    InvalidPath {
        /// The layer at fault.
        layer: LayerId,
        /// What exactly is wrong with the `d` string.
        reason: String,
    },

    /// A stroke's dash pattern breaks one of the stroke limits: empty, more
    /// than [`crate::document::MAX_DASH_ENTRIES`] entries, or a value that is
    /// not a finite number greater than 0.
    #[error("layer {layer}: invalid dashArray — {reason}")]
    InvalidDashArray {
        /// The layer at fault.
        layer: LayerId,
        /// What exactly is wrong with the pattern.
        reason: String,
    },
}

/// Every problem found in one validation pass.
///
/// Validation reports all errors rather than the first, so a caller fixing a
/// generated document does not have to iterate one message at a time.
#[derive(Debug, Clone, PartialEq, thiserror::Error)]
#[error("document is invalid ({} problem(s)): {}", .0.len(), format_errors(.0))]
pub struct ValidationErrors(Vec<ValidationError>);

impl ValidationErrors {
    /// Wraps a non-empty list of errors.
    pub fn new(errors: Vec<ValidationError>) -> Self {
        Self(errors)
    }

    /// The individual problems.
    pub fn errors(&self) -> &[ValidationError] {
        &self.0
    }

    /// Consumes the wrapper, returning the problems.
    pub fn into_inner(self) -> Vec<ValidationError> {
        self.0
    }
}

fn format_errors(errors: &[ValidationError]) -> String {
    errors
        .iter()
        .map(|e| e.to_string())
        .collect::<Vec<_>>()
        .join("; ")
}
