//! The document model — schema version 1.
//!
//! Two properties matter more than convenience here:
//!
//! * **Round-trip fidelity.** Unknown JSON keys are captured in `extra` maps
//!   and written back untouched, so a document written by a newer build does
//!   not lose data when an older build opens it.
//! * **Raw reserved values.** Fields can retain arbitrary JSON for compatibility.
//!   Text runs remain raw in storage. Interpretation uses an explicit typed view.
//!   Unknown keys and nested values remain unchanged during that interpretation.

use std::collections::BTreeMap;

use schemars::JsonSchema;
use serde::{Deserialize, Serialize};

use crate::ids::{AssetId, DocumentId, IdSource, LayerId};
use crate::SCHEMA_VERSION;

/// Unknown-but-preserved JSON keys.
///
/// Sorted, so serialization order is deterministic regardless of how the keys
/// arrived.
pub type Extras = BTreeMap<String, serde_json::Value>;

/// A whole document: canvas, imported assets, and the layer stack.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Document {
    /// Schema version of this document, independent of the release version.
    pub schema_version: u32,
    /// Stable id, `doc_<ULID>`.
    pub id: DocumentId,
    /// How many mutations this document has had.
    ///
    /// A caller that read the document at version 7 sends 7 back with its
    /// next mutation; if the document has moved on, the mutation is refused
    /// rather than silently overwriting someone else's work (PRD §10.3).
    #[serde(default)]
    pub version: u64,
    /// Human-facing name. Not an identifier.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub name: Option<String>,
    /// Canvas the layers are composed on.
    pub canvas: Canvas,
    /// Assets imported into the project, referenced by image layers.
    #[serde(default)]
    pub assets: Vec<Asset>,
    /// Layers, bottom first: array order is z-order.
    #[serde(default)]
    pub layers: Vec<Layer>,
    /// Named style bundles this document offers.
    ///
    /// In the document rather than beside the workspace, so that a project
    /// directory stays portable and the same document cannot render
    /// differently depending on what else is installed next to it — see
    /// [`crate::presets`]. Additive with a default, like every field added
    /// since schema version 1.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub presets: Vec<crate::presets::Preset>,
    /// Named openings a caller may fill, making this document a template
    /// (PRD use case C). Empty for an ordinary document.
    ///
    /// Additive with a default, like every other field added since schema
    /// version 1: a build that does not know about slots preserves them, and
    /// a document without them loads here unchanged.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub slots: Vec<crate::templates::Slot>,
    /// Keys this build does not know about, preserved verbatim.
    #[serde(flatten)]
    pub extra: Extras,
}

impl Document {
    /// Creates an empty document with the given canvas size.
    pub fn new(source: &mut dyn IdSource, width: f64, height: f64) -> Self {
        Self {
            schema_version: SCHEMA_VERSION,
            id: DocumentId::generate(source),
            version: 0,
            name: None,
            canvas: Canvas {
                width,
                height,
                background: None,
                background_image: None,
                bleed: None,
                margins: None,
                guides: None,
                extra: Extras::new(),
            },
            assets: Vec::new(),
            layers: Vec::new(),
            presets: Vec::new(),
            slots: Vec::new(),
            extra: Extras::new(),
        }
    }

    /// Visits every layer in the document, depth first, groups before their
    /// children.
    pub fn walk_layers(&self, visit: &mut dyn FnMut(&Layer)) {
        fn walk(layers: &[Layer], visit: &mut dyn FnMut(&Layer)) {
            for layer in layers {
                visit(layer);
                if let LayerKind::Group(group) = &layer.kind {
                    walk(&group.children, visit);
                }
            }
        }
        walk(&self.layers, visit);
    }

    /// Finds a layer anywhere in the tree by id.
    pub fn find_layer(&self, id: &LayerId) -> Option<&Layer> {
        fn find<'a>(layers: &'a [Layer], id: &LayerId) -> Option<&'a Layer> {
            for layer in layers {
                if &layer.id == id {
                    return Some(layer);
                }
                if let LayerKind::Group(group) = &layer.kind {
                    if let Some(found) = find(&group.children, id) {
                        return Some(found);
                    }
                }
            }
            None
        }
        find(&self.layers, id)
    }
}

/// The fixed-size surface layers are composed on.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Canvas {
    /// Width in pixels; must be positive and finite.
    pub width: f64,
    /// Height in pixels; must be positive and finite.
    pub height: f64,
    /// Background fill. `None` means transparent.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub background: Option<Color>,
    /// Image composited over the fill and under every layer.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub background_image: Option<BackgroundImage>,
    /// Print bleed: how far printed content may extend past each canvas edge.
    ///
    /// The canvas is the trim box. Bleed goes outward from it. A PNG or SVG
    /// export never reads this field, so it never changes their bytes. It is
    /// used by the print-proofing warnings.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bleed: Option<Insets>,
    /// Print margins: the safe area inside each canvas edge.
    ///
    /// Margins go inward from the canvas edge. A PNG or SVG export never reads
    /// this field. It is used by the print-proofing warnings.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub margins: Option<Insets>,
    /// Guide lines: a layout aid for a person in an editor.
    ///
    /// Absent means no guides. No export, preview or thumbnail reads this
    /// field.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    #[schemars(with = "Option<Vec<Guide>>")]
    pub guides: Option<CanvasGuides>,
    /// Keys this build does not know about, preserved verbatim.
    #[serde(flatten)]
    pub extra: Extras,
}

/// The direction of a guide line.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub enum GuideAxis {
    /// A line from left to right. Its position is a distance from the top edge.
    Horizontal,
    /// A line from top to bottom. Its position is a distance from the left edge.
    Vertical,
}

impl GuideAxis {
    /// The name in a document.
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Horizontal => "horizontal",
            Self::Vertical => "vertical",
        }
    }
}

/// One guide line across the whole canvas.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Guide {
    /// The direction of the line.
    pub axis: GuideAxis,
    /// Distance in canvas pixels from the top edge of a horizontal line, or
    /// from the left edge of a vertical line. A fraction is permitted.
    pub position: f64,
    /// Keys this build does not know about, preserved verbatim.
    #[serde(flatten)]
    pub extra: Extras,
}

/// An entry of the guide list, as it is in the file.
///
/// Releases before 1.17.5 keep `canvas.guides` as an unknown field, so a
/// project can hold any value there. Such a project must still open, and must
/// keep the value.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum GuideEntry {
    /// A guide that this build knows.
    Guide(Guide),
    /// Anything else, preserved verbatim.
    Other(serde_json::Value),
}

impl GuideEntry {
    /// The guide, when this build knows it.
    pub fn guide(&self) -> Option<&Guide> {
        match self {
            Self::Guide(guide) => Some(guide),
            Self::Other(_) => None,
        }
    }
}

impl From<Guide> for GuideEntry {
    fn from(guide: Guide) -> Self {
        Self::Guide(guide)
    }
}

/// The value of `canvas.guides`, as it is in the file. See [`GuideEntry`].
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum CanvasGuides {
    /// The guides, in the order of the file.
    List(Vec<GuideEntry>),
    /// A value that is not a list, preserved verbatim.
    Other(serde_json::Value),
}

impl CanvasGuides {
    /// The entries. A value that is not a list has none.
    pub fn entries(&self) -> &[GuideEntry] {
        match self {
            Self::List(entries) => entries,
            Self::Other(_) => &[],
        }
    }
}

/// How many guides `updateCanvas` permits on one canvas.
pub const MAX_CANVAS_GUIDES: usize = 200;

/// Four distances, one for each canvas edge, in canvas pixels.
///
/// A side that is not written is zero. Every side must be finite and zero or
/// more.
#[derive(Debug, Clone, PartialEq, Default, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Insets {
    /// Distance at the top edge.
    #[serde(default)]
    pub top: f64,
    /// Distance at the right edge.
    #[serde(default)]
    pub right: f64,
    /// Distance at the bottom edge.
    #[serde(default)]
    pub bottom: f64,
    /// Distance at the left edge.
    #[serde(default)]
    pub left: f64,
    /// Keys this build does not know about, preserved verbatim.
    #[serde(flatten)]
    pub extra: Extras,
}

impl Insets {
    /// The same distance on all four sides.
    pub fn uniform(value: f64) -> Self {
        Self {
            top: value,
            right: value,
            bottom: value,
            left: value,
            extra: Extras::new(),
        }
    }

    /// The four sides with their names, in the order top, right, bottom, left.
    pub fn sides(&self) -> [(&'static str, f64); 4] {
        [
            ("top", self.top),
            ("right", self.right),
            ("bottom", self.bottom),
            ("left", self.left),
        ]
    }
}

/// An imported file living under the project's `assets/` directory.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Asset {
    /// Stable id, `asset_<ULID>`.
    pub id: AssetId,
    /// Path relative to the project's `assets/` directory, `/`-separated.
    pub path: String,
    /// Content hash of the file, `sha256:<hex>`. Detects silent edits.
    pub hash: String,
    /// Media type, e.g. `image/png`.
    pub media_type: String,
    /// Pixel width, when known.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub width: Option<u32>,
    /// Pixel height, when known.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub height: Option<u32>,
    /// Keys this build does not know about, preserved verbatim.
    #[serde(flatten)]
    pub extra: Extras,
}

/// Position, size, and rotation of a layer in its parent's coordinate space.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Transform {
    /// Left edge.
    pub x: f64,
    /// Top edge.
    pub y: f64,
    /// Box width; must be finite and not negative.
    pub width: f64,
    /// Box height; must be finite and not negative.
    pub height: f64,
    /// Clockwise rotation in degrees about the box centre.
    #[serde(default)]
    pub rotation: f64,
    /// Whether the content mirrors left-to-right about the box centre.
    ///
    /// Written only when set, so no document from before 1.8.0 changes a
    /// byte. A flip is a mirror, never a negative size: validation forbids
    /// negative box sizes, and a negative size would be a second way of
    /// saying where the layer's edges are.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub flip_horizontal: bool,
    /// Whether the content mirrors top-to-bottom about the box centre.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub flip_vertical: bool,
    /// Keys this build does not know about, preserved verbatim.
    #[serde(flatten)]
    pub extra: Extras,
}

impl Transform {
    /// A transform at the origin with the given size and no rotation.
    pub fn new(x: f64, y: f64, width: f64, height: f64) -> Self {
        Self {
            x,
            y,
            width,
            height,
            rotation: 0.0,
            flip_horizontal: false,
            flip_vertical: false,
            extra: Extras::new(),
        }
    }
}

impl Default for Transform {
    fn default() -> Self {
        Self::new(0.0, 0.0, 0.0, 0.0)
    }
}

/// One layer: the properties every layer has, plus its kind-specific payload.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Layer {
    /// Stable id, `layer_<ULID>`.
    pub id: LayerId,
    /// Human-facing name. Not an identifier.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub name: Option<String>,
    /// Placement in the parent's coordinate space.
    pub transform: Transform,
    /// Opacity from 0 (invisible) to 1 (opaque).
    #[serde(default = "default_opacity")]
    pub opacity: f64,
    /// Whether the layer is rendered at all.
    #[serde(default = "default_true")]
    pub visible: bool,
    /// Whether editing tools should refuse to move this layer.
    ///
    /// The user-facing "don't let me nudge this by accident" flag. An
    /// explicit override can still change it (PRD §10.2).
    #[serde(default)]
    pub locked: bool,
    /// Whether AI adapters and agents may change this layer at all.
    ///
    /// Unlike `locked`, there is no override: a protected layer is refused
    /// for every mutation, whoever asks (PRD §10.2, MVP criterion 11).
    #[serde(default)]
    pub protected: bool,
    /// Whether the layer is inspectable but never mutable through the API.
    #[serde(default)]
    pub read_only: bool,
    /// How this layer composites with what is underneath it.
    ///
    /// Fourteen modes are drawn. `color-dodge` and `color-burn` are
    /// deliberately not among them: they are not bit-identical on every
    /// target, and a mode that breaks determinism on one machine is worse
    /// than a mode that says no. Those two, and any mode a newer build
    /// writes, round-trip as written and are refused when something tries to
    /// draw them, rather than being silently composited as `normal`.
    #[serde(default)]
    pub blend_mode: BlendMode,
    /// Adjustments applied to this layer when it is drawn, in order.
    ///
    /// **Never baked.** The document keeps the numbers and the pixels are
    /// derived from them every render, so an effect is as reversible as any
    /// other property and a layer under three effects is still the layer.
    ///
    /// Always written, even when empty, exactly as it has been since schema
    /// version 1: omitting it would change the bytes of every document that
    /// has one, for no gain.
    #[serde(default)]
    pub effects: Vec<Effect>,
    /// Reserved (layout constraints): preserved verbatim, never interpreted.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub constraints: Option<serde_json::Value>,
    /// The mask that hides everything the layer draws outside its box.
    ///
    /// The clip geometry is the layer's transform box in its parent's
    /// coordinate space, at rest: rotation and flips apply to the *clipped*
    /// result, so a shadow carried by the layer follows the clipped
    /// silhouette (the 1.8.0 composition spike measured this — the clip must
    /// sit inside the filter, not beside it). `None` draws everything, as
    /// every build before 1.8.0 did.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub clip: Option<Clip>,
    /// What kind of layer this is, and its payload. Flattened: the payload's
    /// fields sit next to the common ones, tagged by `"type"`.
    #[serde(flatten)]
    pub kind: LayerKind,
}

impl Layer {
    /// Creates a layer of the given kind with sensible defaults.
    pub fn new(id: LayerId, transform: Transform, kind: LayerKind) -> Self {
        Self {
            id,
            name: None,
            transform,
            opacity: default_opacity(),
            visible: true,
            locked: false,
            blend_mode: BlendMode::default(),
            effects: Vec::new(),
            constraints: None,
            clip: None,
            protected: false,
            read_only: false,
            kind,
        }
    }
}

fn default_opacity() -> f64 {
    1.0
}

fn default_true() -> bool {
    true
}

/// Kind-specific payload of a layer, tagged by `"type"` in JSON.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(tag = "type", rename_all = "camelCase")]
pub enum LayerKind {
    /// A run of text in a single style.
    Text(TextLayer),
    /// An imported image.
    Image(ImageLayer),
    /// A container transforming its children as a unit.
    Group(GroupLayer),
    /// An imported vector graphic, drawn into the layer box.
    Svg(SvgLayer),
    /// A rectangle, an ellipse or a line, drawn from the document itself.
    Shape(ShapeLayer),
}

/// Text content, base style, and raw run overrides.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct TextLayer {
    /// The text. `\n` starts a new line.
    pub text: String,
    /// Font family name, resolved against the caller's font set.
    pub font_family: String,
    /// Font size in pixels; must be positive and finite.
    pub font_size: f64,
    /// Fill colour. `None` means no fill — SVG's `fill="none"`, the same
    /// bargain as a shape's. A stroke-only text layer is the hollow style.
    ///
    /// `None` serializes as `null`, never as an omitted key: a round trip
    /// through a build that omits the key has to come back as the same
    /// layer, and an absent key means the pre-1.7 default of black.
    #[serde(default = "default_text_color")]
    pub color: Option<Color>,
    /// Horizontal alignment within the layer box.
    #[serde(default)]
    pub align: TextAlign,
    /// Line height as a multiple of the font size.
    #[serde(default = "default_line_height")]
    pub line_height: f64,
    /// Extra pixels between explicit paragraphs, including empty paragraphs.
    #[serde(default, skip_serializing_if = "is_zero")]
    pub paragraph_spacing: f64,
    /// Font weight, 100 to 900 as CSS names them.
    ///
    /// Resolved against the caller's font set by exact face: a family whose
    /// bold face is not loaded is a typed refusal at render time, not a
    /// silent nearest match. 400 is the regular face.
    #[serde(
        default = "default_font_weight",
        skip_serializing_if = "is_default_font_weight"
    )]
    pub font_weight: u16,
    /// Upright or italic, resolved with the weight.
    #[serde(default, skip_serializing_if = "FontStyle::is_normal")]
    pub font_style: FontStyle,
    /// Extra space between characters, in pixels. Any finite number; a
    /// negative value tightens the text (1.16.0 and later).
    ///
    /// Part of measurement, not just of drawing: wrapping, the text-layout
    /// endpoint and the export all add it per gap, so a line measured here is
    /// the line that renders.
    #[serde(default, skip_serializing_if = "is_zero")]
    pub letter_spacing: f64,
    /// Glyph stroke, painted centred on the outline with
    /// `paint-order="stroke"` — the fill goes down first, so a stroke never
    /// eats the letter (D5, text half). `None` means no stroke.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stroke: Option<Stroke>,
    /// Where the text block sits vertically in the layer box.
    ///
    /// `top` is the only behaviour every earlier build had — the baseline
    /// fixed one ascent below the box top — so it is the default and existing
    /// documents render pixel-identically (D19).
    #[serde(default, skip_serializing_if = "VerticalAlign::is_top")]
    pub vertical_align: VerticalAlign,
    /// Raw run values, preserved during loading and ordinary validation.
    /// Use [`TextLayer::interpreted_runs`] for a typed view with inherited properties.
    #[serde(default)]
    pub runs: Vec<serde_json::Value>,
    /// Keys this build does not know about, preserved verbatim.
    ///
    /// The capture map lives on the payload rather than on [`Layer`] because
    /// serde cannot combine a flattened enum with a flattened catch-all map in
    /// the same struct. Unknown keys anywhere on the layer land here.
    #[serde(flatten)]
    pub extra: Extras,
}

pub(crate) fn default_text_color() -> Option<Color> {
    Some(Color::default())
}

fn default_font_weight() -> u16 {
    400
}

fn is_default_font_weight(weight: &u16) -> bool {
    *weight == 400
}

fn is_zero(value: &f64) -> bool {
    *value == 0.0
}

/// Whether glyphs stand upright or slant.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "kebab-case")]
pub enum FontStyle {
    /// The upright face.
    #[default]
    Normal,
    /// The italic face (an oblique stands in when the family has no true
    /// italic — the font set still keys it as italic).
    Italic,
}

impl FontStyle {
    /// Whether this is the default, which need not be written.
    pub fn is_normal(&self) -> bool {
        matches!(self, Self::Normal)
    }

    /// The name as it is written in the document.
    pub fn as_str(&self) -> &'static str {
        match self {
            Self::Normal => "normal",
            Self::Italic => "italic",
        }
    }
}

/// Where the text block sits vertically in the layer box.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "kebab-case")]
pub enum VerticalAlign {
    /// The first baseline one ascent below the box top — the behaviour every
    /// build up to 1.6 had, and the default so nothing moves.
    #[default]
    Top,
    /// The block centred in the box's height.
    Middle,
    /// The block's last line resting on the box bottom.
    Bottom,
}

impl VerticalAlign {
    /// Whether this is the default, which need not be written.
    pub fn is_top(&self) -> bool {
        matches!(self, Self::Top)
    }

    /// The name as it is written in the document.
    pub fn as_str(&self) -> &'static str {
        match self {
            Self::Top => "top",
            Self::Middle => "middle",
            Self::Bottom => "bottom",
        }
    }
}

fn default_line_height() -> f64 {
    1.2
}

/// A reference to an imported asset, drawn into the layer box.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct ImageLayer {
    /// Id of an asset in the document's `assets` list.
    pub asset: AssetId,
    /// How the image fills its box.
    #[serde(default)]
    pub fit: ImageFit,
    /// The sub-rectangle of the source image that fills the box, in source
    /// pixels — a crop is a rectangle, not a fit mode (v1.8.0).
    ///
    /// It composes with [`ImageLayer::fit`]: the sub-rectangle is placed into
    /// the box as if it were the whole image, so `fill` stretches it and
    /// `contain`/`cover` work from its aspect. `None` uses the whole image,
    /// as every build before 1.8.0 did. Out-of-bounds rectangles clamp to the
    /// source when drawn; a crop with no intersection with the source is a
    /// typed render refusal, never zero ink.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub crop: Option<Crop>,
    /// Keys this build does not know about, preserved verbatim. See
    /// [`TextLayer::extra`].
    #[serde(flatten)]
    pub extra: Extras,
}

/// A rectangle in an image's source pixel space.
///
/// A document type of its own, not [`crate::layout::Rect`]: that one is an
/// internal `Copy` type in absolute canvas space, and a crop is none of
/// those things — it serialises, and it is relative to the asset.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Crop {
    /// Left edge in source pixels.
    pub x: f64,
    /// Top edge in source pixels.
    pub y: f64,
    /// Width in source pixels; must be positive and finite.
    pub width: f64,
    /// Height in source pixels; must be positive and finite.
    pub height: f64,
    /// Keys this build does not know about, preserved verbatim (D27).
    #[serde(flatten)]
    pub extra: Extras,
}

/// The mask shape of a layer's [`Layer::clip`], tagged by `"shape"` in JSON.
///
/// The geometry always is the layer's transform box, so the variants carry no
/// coordinates — only what the box alone does not say (a path's `d` sits in
/// the box, scaled by it, once the renderer draws it). Every known variant
/// also carries a `#[serde(flatten)]` capture map (D27): a key this build
/// does not know rides along verbatim instead of being dropped.
/// [`Clip::Other`] is an untagged catch-all (D21): a clip written by a newer
/// build is preserved as written, refused when an update touches it, and
/// refused at render time — the same bargain as [`ShapeKind::Other`] (and,
/// like it, never flattened into its parent, so the catch-all's reach stays
/// with the clip).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(
    tag = "shape",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
pub enum Clip {
    /// A rounded rectangle filling the transform box.
    Rect {
        /// Corner radius in document units; 0 is a square corner.
        ///
        /// Clamped to half the shorter side when it is drawn, exactly like a
        /// shape rect's radius — a large radius makes a stadium, not an
        /// error.
        #[serde(default)]
        corner_radius: f64,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// An ellipse inscribed in the transform box — the circle avatar.
    Ellipse {
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// A path filling the transform box, closed, in the conservative grammar
    /// of [`crate::path`]. The `d` string is validated at operation time; a
    /// `d` that fails the grammar cannot be stored through this build.
    Path {
        /// The path data, as written in an SVG `d` attribute. Validated
        /// against [`crate::path`] at operation time.
        d: String,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// A clip this build does not know, preserved as written, refused when an
    /// update touches it, and refused when something tries to draw it (D21).
    #[serde(untagged)]
    Other(serde_json::Value),
}

impl Clip {
    /// What this clip is called in the document.
    pub fn kind_name(&self) -> &str {
        match self {
            Self::Rect { .. } => "rect",
            Self::Ellipse { .. } => "ellipse",
            Self::Path { .. } => "path",
            Self::Other(raw) => raw
                .get("shape")
                .and_then(serde_json::Value::as_str)
                .unwrap_or("(untyped)"),
        }
    }

    /// Whether this build draws this clip rather than refusing it.
    pub fn is_rendered(&self) -> bool {
        !matches!(self, Self::Other(_))
    }
}

/// A reference to an imported SVG asset, drawn into the layer box.
///
/// Separate from [`ImageLayer`] because an SVG is vector: it scales without
/// loss, and it went through the import sanitiser (`crate::svg_import`) before
/// it was stored. Nothing in a project's `assets/` directory carries scripts
/// or external references.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct SvgLayer {
    /// Id of an asset in the document's `assets` list.
    pub asset: AssetId,
    /// How the graphic fills its box.
    #[serde(default)]
    pub fit: ImageFit,
    /// Keys this build does not know about, preserved verbatim. See
    /// [`TextLayer::extra`].
    #[serde(flatten)]
    pub extra: Extras,
}

/// A group of layers, transformed as a unit.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct GroupLayer {
    /// Children, bottom first, positioned relative to the group.
    #[serde(default)]
    pub children: Vec<Layer>,
    /// Keys this build does not know about, preserved verbatim. See
    /// [`TextLayer::extra`].
    #[serde(flatten)]
    pub extra: Extras,
}

/// A primitive drawn from the document rather than from an imported file.
///
/// The transform box *is* the geometry: a rect fills it, an ellipse is
/// inscribed in it, a line runs across its middle. Nothing here carries
/// coordinates of its own, so `move`, `resize` and `rotate` mean for a shape
/// exactly what they already mean for every other layer, and layout bounds
/// stay the box (D5).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct ShapeLayer {
    /// The geometry, a nested object tagged by `kind`.
    ///
    /// Nested rather than flattened on purpose. [`ShapeKind::Other`] is an
    /// untagged catch-all, and an untagged variant flattened into this struct
    /// would swallow `fill`, `stroke` and every unknown sibling key on its way
    /// past — the layer would round-trip, but the paint would have moved
    /// inside the geometry. One level of nesting keeps the catch-all's reach
    /// to the thing it is a catch-all for.
    pub shape: ShapeKind,
    /// Interior paint. `None` means no fill at all — SVG's `fill="none"`,
    /// not black.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub fill: Option<Color>,
    /// Edge paint. `None` means no stroke.
    ///
    /// A shape with neither fill nor stroke is a valid document. Invisible is
    /// allowed here for the same reason `opacity: 0` is, and refusing it would
    /// mean an editor could not clear one paint before choosing the other.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stroke: Option<Stroke>,
    /// Keys this build does not know about, preserved verbatim. See
    /// [`TextLayer::extra`].
    #[serde(flatten)]
    pub extra: Extras,
}

/// The geometry of a [`ShapeLayer`], tagged by `"kind"` in JSON.
///
/// Every known variant also carries a `#[serde(flatten)]` capture map (D27):
/// a key this build does not know rides along verbatim instead of being
/// dropped. The unit variants became struct variants holding only the map,
/// which leaves their serialized form byte-identical (the D27 spike measured
/// it: `{"kind":"ellipse"}` stays `{"kind":"ellipse"}`).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(
    tag = "kind",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
pub enum ShapeKind {
    /// A rectangle filling the transform box.
    Rect {
        /// Corner radius in document units; 0 is a square corner.
        ///
        /// Clamped to half the shorter side when it is drawn, so a radius
        /// larger than the box makes a stadium rather than a refusal.
        #[serde(default)]
        corner_radius: f64,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// An ellipse inscribed in the transform box.
    Ellipse {
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// A straight segment across the middle of the transform box, from the
    /// left edge to the right.
    ///
    /// The box *is* the line: `width` is its length, `rotation` is its angle,
    /// and `height` is layout only — nothing is drawn above or below the
    /// middle. A second endpoint in the payload would be a second way of
    /// saying where a layer is, and `move`, `resize` and `rotate` would then
    /// have to mean something different for this layer kind than for the
    /// other four (maintainer's decision, 2026-09-09).
    Line {
        /// What sits at the start of the segment, or `None`.
        ///
        /// **Markers are part of the Line payload, never preset-carried**:
        /// they describe this segment's ends, not a style, and a preset that
        /// carried them would move another line's arrows (Contents A6).
        #[serde(default, skip_serializing_if = "Option::is_none")]
        marker_start: Option<LineMarker>,
        /// What sits at the end of the segment, or `None`. See
        /// `marker_start`: part of the payload, never preset-carried.
        #[serde(default, skip_serializing_if = "Option::is_none")]
        marker_end: Option<LineMarker>,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// A closed silhouette drawn from path data, filling the transform box.
    ///
    /// The `d` string follows the conservative grammar of [`crate::path`] —
    /// no quadratics, one leading moveto, closed, bounded length and command
    /// count — and is validated at **operation time**, so a `d` that fails
    /// the grammar cannot enter a document through this build.
    Path {
        /// The path data, as written in an SVG `d` attribute. Validated
        /// against [`crate::path`] at operation time.
        d: String,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// A geometry this build does not know, preserved as written and refused
    /// when something tries to change or draw it — the same bargain as
    /// [`Effect::Other`] and [`BlendMode::Other`] (D21).
    #[serde(untagged)]
    Other(serde_json::Value),
}

impl ShapeKind {
    /// What this geometry is called in the document.
    pub fn kind_name(&self) -> &str {
        match self {
            Self::Rect { .. } => "rect",
            Self::Ellipse { .. } => "ellipse",
            Self::Line { .. } => "line",
            Self::Path { .. } => "path",
            Self::Other(raw) => raw
                .get("kind")
                .and_then(serde_json::Value::as_str)
                .unwrap_or("(untyped)"),
        }
    }

    /// Whether this build draws this geometry rather than refusing it.
    pub fn is_rendered(&self) -> bool {
        !matches!(self, Self::Other(_))
    }
}

/// Largest [`Stroke::dash_array`] accepted, in entries.
///
/// Real dashed styles need two to four numbers; eight is room for a
/// dash-dot-dot pattern twice over and still too small for anything a
/// renderer would rather refuse than sort. Enforced at operation time, like
/// every other stroke limit.
pub const MAX_DASH_ENTRIES: usize = 8;

/// A shape's edge paint.
///
/// Like every payload in the document, a stroke also carries a
/// `#[serde(flatten)]` capture map (D27): a key this build does not know
/// rides along verbatim instead of being dropped on the next save.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct Stroke {
    /// Edge colour.
    pub color: Color,
    /// Width in document units; must be finite and 0 or more.
    ///
    /// **Painted inset** on a rect and an ellipse (D5): the stroke grows
    /// inward from the transform box, so the box is the visual box and
    /// nothing that reasons about layout has to know whether a shape is
    /// stroked. A line has no interior, so its stroke is centred on the
    /// segment instead — half of it falls either side of the box's middle.
    ///
    /// One caveat, measured rather than assumed: a width below one device
    /// pixel is drawn as a *hairline* centred on the geometric edge, and a
    /// hairline occupies a whole pixel row. A 0.5-wide stroke therefore
    /// spills up to half a pixel outside the box on each side. It is
    /// deterministic and identical on every target, so it is documented here
    /// rather than refused — but at that width the box is not quite the
    /// visual box.
    ///
    /// Gradient strokes draw on every shape. A line uses its stroke envelope
    /// in local user space because its geometric box has no height. A
    /// zero-length line uses a square whose sides equal the stroke width.
    pub width: f64,
    /// The dash pattern, alternating paint and gap in document units,
    /// starting with paint. `None` is a solid line.
    ///
    /// When present: non-empty, at most [`MAX_DASH_ENTRIES`] entries, every
    /// value finite and greater than 0 — validated at operation time, where
    /// every stroke limit lives. A pattern this build cannot draw is a
    /// refusal at the moment it is set, not a surprise at render time.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub dash_array: Option<Vec<f64>>,
    /// How the stroke ends, when the stroke is set. `None` means the
    /// renderer's default.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub line_cap: Option<LineCap>,
    /// How two segments of the stroke meet, when the stroke is set. `None`
    /// means the renderer's default.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub line_join: Option<LineJoin>,
    /// Keys this build does not know about, preserved verbatim (D27).
    #[serde(flatten)]
    pub extra: Extras,
}

/// How a stroke ends.
///
/// A fixed, named set, with an untagged [`LineCap::Other`] catch-all (D21):
/// a value written by a newer build round-trips verbatim and is refused when
/// something tries to draw it — never guessed at and never lost.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "lowercase")]
pub enum LineCap {
    /// Flat, cut off at the endpoint.
    Butt,
    /// A half-disc past the endpoint.
    Round,
    /// A square half a width past the endpoint.
    Square,
    /// A cap this build does not know, preserved verbatim (D21).
    #[serde(untagged)]
    Other(serde_json::Value),
}

/// How two segments of a stroke meet at a corner.
///
/// The same fixed set and catch-all bargain as [`LineCap`].
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "lowercase")]
pub enum LineJoin {
    /// Sharp corner, extended to the stroke width.
    Miter,
    /// Rounded corner.
    Round,
    /// Bevelled corner, cut across.
    Bevel,
    /// A join this build does not know, preserved verbatim (D21).
    #[serde(untagged)]
    Other(serde_json::Value),
}

/// What sits at an end of a [`ShapeKind::Line`].
///
/// A fixed, named set — never arbitrary marker markup: a marker's geometry
/// is part of the engine, deterministic on every target, not part of the
/// document. A name written by a newer build round-trips verbatim in
/// [`LineMarker::Other`] and is refused when something tries to draw it.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "lowercase")]
pub enum LineMarker {
    /// No marker: the line just ends.
    None,
    /// An open arrowhead pointing along the line.
    Arrow,
    /// A small disc centred on the endpoint.
    Circle,
    /// A marker name this build does not know, preserved verbatim (D21).
    #[serde(untagged)]
    Other(serde_json::Value),
}

/// One adjustment in a layer's effect stack, tagged by `type`.
///
/// An effect type from a newer build is kept and refused at render time.
// The text above is in every tool schema that holds an effect, so it stays
// short (DEF-38). [`Effect::Other`] keeps an effect written by a newer build
// verbatim and refuses to render it — the same bargain as
// [`BlendMode::Other`]: never lose it, never guess at it. Brightness,
// contrast, and saturation use multipliers; hue rotation uses degrees. Every
// known variant also carries a `#[serde(flatten)]` capture map (D27): a key
// this build does not know rides along verbatim instead of being dropped on
// the next save.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(tag = "type", rename_all = "camelCase")]
pub enum Effect {
    /// Interpolates between the original and inverted RGB channels. Alpha stays unchanged.
    Invert {
        /// The amount, from 0 (unchanged) to 1 (fully inverted).
        amount: f64,
        /// Unknown keys remain unchanged during serialization.
        #[serde(flatten)]
        extra: Extras,
    },
    /// Rotates hue in sRGB. 0 and complete turns preserve the colour.
    HueRotate {
        /// A finite angle in degrees. Negative values rotate in reverse.
        degrees: f64,
        /// Unknown keys remain unchanged during serialization.
        #[serde(flatten)]
        extra: Extras,
    },
    /// Scales each channel. 1 is unchanged, 0 is black.
    Brightness {
        /// The multiplier.
        amount: f64,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// Pushes each channel away from mid grey. 1 is unchanged, 0 is flat grey.
    Contrast {
        /// The multiplier.
        amount: f64,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// Scales colourfulness. 1 is unchanged, 0 is greyscale.
    Saturation {
        /// The multiplier.
        amount: f64,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// A Gaussian blur.
    Blur {
        /// Standard deviation, in document units. 0 does nothing.
        radius: f64,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// Seeded monochrome noise, multiplied over the layer.
    ///
    /// The seed is part of the document, not the run: the same document
    /// produces the same grain on every machine and in every render (NFR-3).
    /// Grain from a clock or a random number generator would quietly break
    /// the one property this project is built on.
    Grain {
        /// How far the noise swings either side of unchanged, 0 to 1.
        amount: f64,
        /// The noise seed.
        seed: u32,
        /// Size of the noise features; 1 is fine grain, larger is coarser.
        #[serde(default = "default_grain_scale")]
        scale: f64,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// A soft offset copy of the layer's alpha, drawn beneath it.
    ///
    /// A glow is this with `dx` and `dy` at 0, and Lift is this with a small
    /// offset and a soft blur. There is no second primitive for either: a
    /// centred shadow *is* a glow, and two names for one filter would be two
    /// things to keep bit-identical for no gain.
    DropShadow {
        /// Horizontal offset in document units.
        ///
        /// A fractional offset is resampled by the filter and reads slightly
        /// softer; whole numbers give the crispest edge.
        dx: f64,
        /// Vertical offset in document units. See `dx`.
        dy: f64,
        /// Standard deviation of the blur, 0 or more. 0 is a hard-edged
        /// offset copy.
        blur: f64,
        /// Shadow colour. An `#rrggbbaa` alpha becomes the flood opacity, so
        /// a shadow's strength is written where every other colour writes it.
        /// Solid colours only: the flood filter has no gradient primitive, and
        /// a gradient here is refused when an operation sets it and at render.
        color: Color,
        /// Keys this build does not know about, preserved verbatim (D27).
        #[serde(flatten)]
        extra: Extras,
    },
    /// An effect this build does not know, preserved as written and refused
    /// when something tries to draw it.
    #[serde(untagged)]
    Other(serde_json::Value),
}

fn default_grain_scale() -> f64 {
    1.0
}

impl Effect {
    /// What this effect is called in the document.
    pub fn type_name(&self) -> &str {
        match self {
            Self::Invert { .. } => "invert",
            Self::HueRotate { .. } => "hueRotate",
            Self::Brightness { .. } => "brightness",
            Self::Contrast { .. } => "contrast",
            Self::Saturation { .. } => "saturation",
            Self::Blur { .. } => "blur",
            Self::Grain { .. } => "grain",
            Self::DropShadow { .. } => "dropShadow",
            Self::Other(raw) => raw
                .get("type")
                .and_then(serde_json::Value::as_str)
                .unwrap_or("(untyped)"),
        }
    }

    /// Whether this build draws this effect rather than refusing it.
    pub fn is_rendered(&self) -> bool {
        !matches!(self, Self::Other(_))
    }

    /// The example document fragment `styles` and the capability listing
    /// show for this effect. `None` for [`Effect::Other`], which this build
    /// does not render and so does not advertise.
    ///
    /// The match names every variant, so a new `Effect` fails to compile
    /// until it is given a line here — the same guarantee
    /// [`BlendMode::RENDERED`] gives the blend-mode half of the listing.
    pub fn styles_example(&self) -> Option<&'static str> {
        match self {
            Self::Invert { .. } => Some(r#"{"type":"invert","amount":1}"#),
            Self::HueRotate { .. } => Some(r#"{"type":"hueRotate","degrees":90}"#),
            Self::Brightness { .. } => Some(r#"{"type":"brightness","amount":1.2}"#),
            Self::Contrast { .. } => Some(r#"{"type":"contrast","amount":1.4}"#),
            Self::Saturation { .. } => Some(r#"{"type":"saturation","amount":0}"#),
            Self::Blur { .. } => Some(r#"{"type":"blur","radius":3}"#),
            Self::Grain { .. } => Some(r#"{"type":"grain","amount":0.2,"seed":7,"scale":1}"#),
            Self::DropShadow { .. } => {
                Some(r##"{"type":"dropShadow","dx":0,"dy":6,"blur":12,"color":"#00000055"}"##)
            }
            Self::Other(_) => None,
        }
    }

    /// The short notes that accompany the example — where the `dropShadow`
    /// fields (`dx`, `dy`, `blur`, `color`), the dx/dy-at-0 glow and the
    /// `#rrggbbaa` flood opacity are documented for discovery.
    pub fn styles_notes(&self) -> &'static [&'static str] {
        match self {
            Self::Invert { .. } => &["amount from 0 to 1; 0 is unchanged, 1 is fully inverted"],
            Self::HueRotate { .. } => &["finite degrees; 0 and complete turns are unchanged"],
            Self::Brightness { .. } => &["1 is unchanged"],
            Self::Contrast { .. } => &["1 is unchanged"],
            Self::Saturation { .. } => &["1 is unchanged, 0 is greyscale"],
            Self::Blur { .. } => &["0 is unchanged"],
            Self::Grain { .. } => &["seeded, so the same document grains the same way"],
            Self::DropShadow { .. } => &[
                "fields dx, dy, blur, color; dx/dy at 0 is a glow,",
                "#rrggbbaa alpha sets flood opacity",
            ],
            Self::Other(_) => &[],
        }
    }

    /// The line `assemblash styles` prints for this effect: the example and
    /// its notes laid out in the listing's two-column shape.
    pub fn styles_line(&self) -> Option<String> {
        let example = self.styles_example()?;
        let notes = self.styles_notes();
        let mut line = format!("  {example}");
        match notes.split_first() {
            None => {}
            Some((first, rest)) => {
                if example.len() <= 38 {
                    // The note column starts at character 40.
                    line.push_str(&" ".repeat(40 - 2 - example.len()));
                    line.push_str(first);
                } else {
                    line.push('\n');
                    line.push_str(&" ".repeat(39));
                    line.push_str(first);
                }
                for note in rest {
                    line.push('\n');
                    line.push_str(&" ".repeat(39));
                    line.push_str(note);
                }
            }
        }
        Some(line)
    }

    /// One rendered instance per effect variant, in `styles` order — the
    /// listing the CLI's `styles` command iterates, so discovery cannot
    /// drift from this enum the way it did in 1.6.0, where `dropShadow`
    /// rendered but was never advertised.
    pub fn rendered_examples() -> Vec<Self> {
        vec![
            Self::Invert {
                amount: 1.0,
                extra: Extras::new(),
            },
            Self::HueRotate {
                degrees: 90.0,
                extra: Extras::new(),
            },
            Self::Brightness {
                amount: 1.2,
                extra: Extras::new(),
            },
            Self::Contrast {
                amount: 1.4,
                extra: Extras::new(),
            },
            Self::Saturation {
                amount: 0.0,
                extra: Extras::new(),
            },
            Self::Blur {
                radius: 3.0,
                extra: Extras::new(),
            },
            Self::Grain {
                amount: 0.2,
                seed: 7,
                scale: 1.0,
                extra: Extras::new(),
            },
            Self::DropShadow {
                dx: 0.0,
                dy: 6.0,
                blur: 12.0,
                color: Color::new("#00000055"),
                extra: Extras::new(),
            },
        ]
    }
}

/// How a layer composites onto what is beneath it.
///
/// A mode from a newer build is kept and refused at render time.
// The text above is in every tool schema that holds a blend mode, so it
// stays short (DEF-38). This is the whole CSS separable-and-non-separable
// set, every one of which was checked to rasterize before it was named here —
// a mode that only round-trips would be a promise the pixels do not keep.
// [`BlendMode::Other`] is what a mode written by some newer build becomes:
// preserved verbatim, because losing it would mean a document came back
// damaged, but refused at render time rather than quietly composited as
// `normal`. Silently drawing the wrong thing is the worse failure: it looks
// like it worked.
#[derive(Debug, Clone, PartialEq, Eq, Default, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "kebab-case")]
pub enum BlendMode {
    /// Plain source-over compositing.
    #[default]
    Normal,
    /// Darkens: multiplies the two colours.
    Multiply,
    /// Lightens: the inverse of multiplying the inverses.
    Screen,
    /// Multiplies or screens, depending on the backdrop.
    Overlay,
    /// Keeps the darker of the two.
    Darken,
    /// Keeps the lighter of the two.
    Lighten,
    /// Brightens the backdrop to reflect the source.
    ColorDodge,
    /// Darkens the backdrop to reflect the source.
    ColorBurn,
    /// `Overlay` with the layers swapped.
    HardLight,
    /// A softer `HardLight`.
    SoftLight,
    /// The absolute difference of the two.
    Difference,
    /// Like `Difference`, with less contrast.
    Exclusion,
    /// The source's hue, the backdrop's saturation and luminosity.
    Hue,
    /// The source's saturation, the backdrop's hue and luminosity.
    Saturation,
    /// The source's hue and saturation, the backdrop's luminosity.
    Color,
    /// The source's luminosity, the backdrop's hue and saturation.
    Luminosity,
    /// A mode this build does not render, preserved as written and refused
    /// when something tries to draw it.
    #[serde(untagged)]
    Other(String),
}

impl BlendMode {
    /// Every mode this build renders, in a stable order.
    ///
    /// One list, used by the renderer, the operation layer's validation, and
    /// the interface's picker — so "what can I set" and "what will draw"
    /// cannot drift apart.
    ///
    /// **`color-dodge` and `color-burn` are deliberately absent.** They
    /// rasterize, and they look right; they are not *bit-identical across
    /// targets*, which is a different and stricter question. Both are built on
    /// a division that saturates near zero, and the x86_64 macOS runner
    /// produced different bytes from the other five targets for the same
    /// document and fonts. NFR-1 — same document, same fonts, same pixels
    /// everywhere — is the promise the rest of this engine is built on, and a
    /// mode that quietly breaks it on one machine is worse than a mode that
    /// says no. They round-trip like any other value and are refused when
    /// something tries to draw them, exactly like a mode from a future build.
    pub const RENDERED: &'static [Self] = &[
        Self::Normal,
        Self::Multiply,
        Self::Screen,
        Self::Overlay,
        Self::Darken,
        Self::Lighten,
        Self::HardLight,
        Self::SoftLight,
        Self::Difference,
        Self::Exclusion,
        Self::Hue,
        Self::Saturation,
        Self::Color,
        Self::Luminosity,
    ];

    /// Whether this build composites with this mode rather than refusing it.
    pub fn is_rendered(&self) -> bool {
        Self::RENDERED.contains(self)
    }

    /// Whether this mode needs a `mix-blend-mode` in the output at all.
    ///
    /// `normal` is the default everywhere, so emitting it would only make
    /// every existing document's SVG longer.
    pub fn is_default(&self) -> bool {
        matches!(self, Self::Normal)
    }

    /// The mode as it is written in the document, and in CSS.
    pub fn as_str(&self) -> &str {
        match self {
            Self::Normal => "normal",
            Self::Multiply => "multiply",
            Self::Screen => "screen",
            Self::Overlay => "overlay",
            Self::Darken => "darken",
            Self::Lighten => "lighten",
            Self::ColorDodge => "color-dodge",
            Self::ColorBurn => "color-burn",
            Self::HardLight => "hard-light",
            Self::SoftLight => "soft-light",
            Self::Difference => "difference",
            Self::Exclusion => "exclusion",
            Self::Hue => "hue",
            Self::Saturation => "saturation",
            Self::Color => "color",
            Self::Luminosity => "luminosity",
            Self::Other(raw) => raw,
        }
    }
}

/// Horizontal text alignment inside the layer box.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub enum TextAlign {
    /// Aligned to the left edge.
    #[default]
    Left,
    /// Centred horizontally.
    Center,
    /// Aligned to the right edge.
    Right,
    /// Expand groups of regular spaces (U+0020) between words on wrapped lines.
    /// Keep paragraph-final lines at natural width.
    /// Leading and trailing whitespace receive no extra width.
    Justify,
}

/// How an image is scaled into its box.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub enum ImageFit {
    /// Stretch to the box, ignoring aspect ratio.
    #[default]
    Fill,
    /// Scale down to fit inside the box, keeping aspect ratio.
    Contain,
    /// Scale to cover the box, keeping aspect ratio, cropping the overflow.
    Cover,
}

/// An imported image drawn across the canvas behind every layer.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct BackgroundImage {
    /// Id of an asset in the document's `assets` list.
    pub asset: AssetId,
    /// How the image fills the canvas.
    #[serde(default)]
    pub fit: ImageFit,
    /// Keys this build does not know about, preserved verbatim.
    #[serde(flatten)]
    pub extra: Extras,
}

/// The greatest number of stops a gradient may carry.
///
/// Stops beyond this are refused, not truncated: a silently shortened
/// gradient is a different gradient.
pub const MAX_GRADIENT_STOPS: usize = 16;

/// A paint in a colour position: a solid colour or a gradient (D13).
///
/// The bare `#rrggbb[aa]` string is the solid form, and the only form there
/// was before 1.11 — every document an older build wrote loads here
/// unchanged. A gradient is an object tagged by `kind` in the same field;
/// there is no sibling fill field. A colour position accepts exactly these
/// forms; anything else is refused when the document or the operation that
/// carries it is validated.
///
/// The cost is D1-class and named per release: a build from 1.0 to 1.10
/// refuses to load any document that contains a gradient, because its
/// `Color` parses strings only. Documents without gradients are
/// byte-identical across the change.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(untagged)]
pub enum Color {
    /// A solid sRGB colour, the string form.
    Solid(SolidColor),
    /// A linear gradient.
    Linear(LinearGradient),
    /// A radial gradient.
    Radial(RadialGradient),
    /// A gradient kind this build does not render, preserved verbatim (D21).
    Other(UnknownGradient),
}

impl Color {
    /// Wraps a solid colour string without checking it.
    pub fn new(raw: impl Into<String>) -> Self {
        Self::Solid(SolidColor::new(raw))
    }

    /// The solid colour, when this is one.
    pub fn as_solid(&self) -> Option<&SolidColor> {
        match self {
            Self::Solid(solid) => Some(solid),
            _ => None,
        }
    }

    /// Parses the solid arm into 8-bit RGBA components, or `None` when this
    /// is a gradient or a malformed solid.
    pub fn to_rgba(&self) -> Option<[u8; 4]> {
        self.as_solid().and_then(SolidColor::to_rgba)
    }

    /// What form this paint takes: `solid`, `linear`, `radial`, or the
    /// unknown kind's own tag.
    pub fn kind_name(&self) -> &str {
        match self {
            Self::Solid(_) => "solid",
            Self::Linear(_) => "linear",
            Self::Radial(_) => "radial",
            Self::Other(other) => &other.kind,
        }
    }

    /// Whether this build draws this paint at all. Every solid and gradient
    /// arm renders; an unknown kind does not (D21).
    pub fn is_rendered(&self) -> bool {
        !matches!(self, Self::Other(_))
    }
}

impl Default for Color {
    fn default() -> Self {
        Self::new("#000000")
    }
}

/// A solid sRGB colour, `#rrggbb` or `#rrggbbaa`.
///
/// Stored as written so a document round-trips exactly; validation checks the
/// shape and [`SolidColor::to_rgba`] parses it.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(transparent)]
pub struct SolidColor(String);

impl SolidColor {
    /// Wraps a colour string without checking it.
    pub fn new(raw: impl Into<String>) -> Self {
        Self(raw.into())
    }

    /// The colour as written.
    pub fn as_str(&self) -> &str {
        &self.0
    }

    /// Parses the colour into 8-bit RGBA components, or `None` if malformed.
    pub fn to_rgba(&self) -> Option<[u8; 4]> {
        parse_solid(&self.0)
    }

    /// Whether the colour has a shape this build understands.
    pub fn is_valid(&self) -> bool {
        self.to_rgba().is_some()
    }
}

impl Default for SolidColor {
    fn default() -> Self {
        Self::new("#000000")
    }
}

/// Parses a `#rrggbb` or `#rrggbbaa` colour into 8-bit RGBA components.
fn parse_solid(raw: &str) -> Option<[u8; 4]> {
    let hex = raw.strip_prefix('#')?;
    if !hex.bytes().all(|b| b.is_ascii_hexdigit()) {
        return None;
    }
    let byte = |i: usize| u8::from_str_radix(hex.get(i..i + 2)?, 16).ok();
    match hex.len() {
        6 => Some([byte(0)?, byte(2)?, byte(4)?, 255]),
        8 => Some([byte(0)?, byte(2)?, byte(4)?, byte(6)?]),
        _ => None,
    }
}

/// A linear gradient.
///
/// The axis runs through the centre of the painted box. `angle` is degrees,
/// measured from the positive x axis and turning clockwise as drawn, where y
/// grows downward: `0` paints left to right, `90` top to bottom, `200` up
/// and to the left. The schema description carries the same convention.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct LinearGradient {
    /// The kind tag; only `linear` is accepted here.
    pub kind: LinearTag,
    /// Axis angle in degrees; must be finite.
    #[serde(default)]
    pub angle: f64,
    /// Colour stops along the axis, from `0.0` at the axis start to `1.0` at
    /// its end.
    #[serde(default)]
    pub stops: Vec<GradientStop>,
    /// Keys this build does not know about, preserved verbatim (D27).
    #[serde(flatten)]
    pub extra: Extras,
}

/// The `kind` tag of a linear gradient: only `linear` deserializes here.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub enum LinearTag {
    /// The tag every linear gradient carries.
    Linear,
}

/// A radial gradient.
///
/// `center` and `radius` are fractions of the painted box, emitted as SVG's
/// `objectBoundingBox` units: the centre is a fraction across and down the
/// box, and the radius is a distance in those same units. On a non-square
/// box the rings are therefore elliptical, and a radius of `0.5` reaches the
/// box edge on both axes.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct RadialGradient {
    /// The kind tag; only `radial` is accepted here.
    pub kind: RadialTag,
    /// Centre of the rings, as fractions of the box.
    #[serde(default = "default_gradient_center")]
    pub center: GradientCenter,
    /// Radius in box fractions; must be finite and greater than 0.
    #[serde(default = "default_gradient_radius")]
    pub radius: f64,
    /// Colour stops from the centre outward.
    #[serde(default)]
    pub stops: Vec<GradientStop>,
    /// Keys this build does not know about, preserved verbatim (D27).
    #[serde(flatten)]
    pub extra: Extras,
}

/// The `kind` tag of a radial gradient: only `radial` deserializes here.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub enum RadialTag {
    /// The tag every radial gradient carries.
    Radial,
}

/// A position inside a box, as fractions of its width and height.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct GradientCenter {
    /// Across the box: `0.0` is the left edge, `1.0` the right.
    pub x: f64,
    /// Down the box: `0.0` is the top edge, `1.0` the bottom.
    pub y: f64,
    /// Keys this build does not know about, preserved verbatim (D27).
    #[serde(flatten)]
    pub extra: Extras,
}

/// One colour stop of a gradient.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct GradientStop {
    /// Position along the gradient axis, `0.0` to `1.0`. Stops must be
    /// strictly ascending; an unordered list is refused, never sorted.
    pub offset: f64,
    /// The stop colour, `#rrggbb` or `#rrggbbaa`. A stop colour is solid —
    /// a gradient of gradients is not a form this format has.
    pub color: SolidColor,
    /// Opacity at the stop, `0.0` to `1.0`; `1.0` when omitted. Multiplied
    /// with the colour's own alpha when it carries one.
    #[serde(default = "default_stop_alpha")]
    pub alpha: f64,
    /// Keys this build does not know about, preserved verbatim (D27).
    #[serde(flatten)]
    pub extra: Extras,
}

/// A gradient this build does not render — `conic`, a misspelling, or a kind
/// from a newer build.
///
/// Preserved verbatim on load (D21), refused when an operation tries to set
/// one, and refused when something tries to draw it — never guessed at,
/// never lost.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
pub struct UnknownGradient {
    /// The `kind` tag as written. Unknown kinds must still identify themselves.
    pub kind: String,
    /// The rest of the object, preserved verbatim.
    #[serde(flatten)]
    pub extra: Extras,
}

fn default_stop_alpha() -> f64 {
    1.0
}

fn default_gradient_center() -> GradientCenter {
    GradientCenter {
        x: 0.5,
        y: 0.5,
        extra: Extras::default(),
    }
}

fn default_gradient_radius() -> f64 {
    0.5
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::panic)]

    use super::*;
    use crate::ids::SequentialIdSource;

    fn text_layer(id: &str) -> Layer {
        Layer::new(
            LayerId::new(id),
            Transform::new(0.0, 0.0, 100.0, 20.0),
            LayerKind::Text(TextLayer {
                text: "hello".into(),
                font_family: "Inter".into(),
                font_size: 16.0,
                color: Some(Color::default()),
                align: TextAlign::Left,
                line_height: 1.2,
                paragraph_spacing: 0.0,
                font_weight: 400,
                font_style: FontStyle::Normal,
                letter_spacing: 0.0,
                stroke: None,
                vertical_align: VerticalAlign::Top,
                runs: Vec::new(),
                extra: Extras::new(),
            }),
        )
    }

    #[test]
    fn new_document_has_current_schema_version() {
        let doc = Document::new(&mut SequentialIdSource::new(), 800.0, 600.0);
        assert_eq!(doc.schema_version, SCHEMA_VERSION);
        assert_eq!(doc.id.as_str(), "doc_00000000000000000000000001");
    }

    #[test]
    fn layer_kind_is_tagged_by_type() {
        let json = serde_json::to_value(text_layer("layer_1")).unwrap();
        assert_eq!(json["type"], "text");
        assert_eq!(json["text"], "hello");
        // Reserved slots are present, not omitted.
        assert_eq!(json["blendMode"], "normal");
        assert!(json["effects"].is_array());
        assert!(json["runs"].is_array());
    }

    #[test]
    fn unknown_keys_survive_a_round_trip() {
        let json = serde_json::json!({
            "schemaVersion": 1,
            "id": "doc_1",
            "canvas": { "width": 10.0, "height": 10.0, "futureField": [1, 2] },
            "assets": [],
            "layers": [{
                "id": "layer_1",
                "transform": { "x": 0.0, "y": 0.0, "width": 1.0, "height": 1.0 },
                "type": "text",
                "text": "hi",
                "fontFamily": "Inter",
                "fontSize": 12.0,
                "somethingNewer": { "nested": true }
            }],
            "topLevelUnknown": "keep me"
        });

        let doc: Document = serde_json::from_value(json).unwrap();
        let back = serde_json::to_value(&doc).unwrap();

        assert_eq!(back["topLevelUnknown"], "keep me");
        assert_eq!(back["canvas"]["futureField"], serde_json::json!([1, 2]));
        assert_eq!(back["layers"][0]["somethingNewer"]["nested"], true);
    }

    #[test]
    fn unknown_keys_inside_canvas_background_image_survive_a_round_trip() {
        let json = serde_json::json!({
            "asset": "asset_background",
            "fit": "cover",
            "futureMetadata": { "cropAnchor": "top-left", "revision": 2 }
        });
        let background: BackgroundImage = serde_json::from_value(json.clone()).unwrap();

        assert_eq!(background.fit, ImageFit::Cover);
        assert_eq!(background.extra["futureMetadata"]["cropAnchor"], "top-left");
        assert_eq!(serde_json::to_value(&background).unwrap(), json);
    }

    #[test]
    fn find_layer_searches_inside_groups() {
        let mut doc = Document::new(&mut SequentialIdSource::new(), 10.0, 10.0);
        let group = Layer::new(
            LayerId::new("layer_group"),
            Transform::default(),
            LayerKind::Group(GroupLayer {
                children: vec![text_layer("layer_child")],
                extra: Extras::new(),
            }),
        );
        doc.layers.push(group);

        assert!(doc.find_layer(&LayerId::new("layer_child")).is_some());
        assert!(doc.find_layer(&LayerId::new("layer_missing")).is_none());

        let mut seen = 0;
        doc.walk_layers(&mut |_| seen += 1);
        assert_eq!(seen, 2);
    }

    #[test]
    fn a_shape_layer_round_trips_with_every_field_set() {
        let mut layer = Layer::new(
            LayerId::new("layer_shape"),
            Transform::new(1.5, 2.5, 60.0, 40.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Rect {
                    corner_radius: 8.0,
                    extra: Extras::new(),
                },
                fill: Some(Color::new("#3366cc")),
                stroke: Some(Stroke {
                    color: Color::new("#112233"),
                    width: 3.0,
                    dash_array: None,
                    line_cap: None,
                    line_join: None,
                    extra: Extras::new(),
                }),
                extra: Extras::new(),
            }),
        );
        layer.effects = vec![Effect::DropShadow {
            dx: 4.0,
            dy: 4.0,
            blur: 1.5,
            color: Color::new("#00000080"),
            extra: Extras::new(),
        }];

        let json = serde_json::to_value(&layer).unwrap();
        assert_eq!(json["type"], "shape");
        assert_eq!(json["shape"]["kind"], "rect");
        assert_eq!(json["shape"]["cornerRadius"], 8.0);
        assert_eq!(json["fill"], "#3366cc");
        assert_eq!(json["stroke"]["color"], "#112233");
        assert_eq!(json["stroke"]["width"], 3.0);
        assert_eq!(json["effects"][0]["type"], "dropShadow");

        let back: Layer = serde_json::from_value(json).unwrap();
        assert_eq!(back, layer);
    }

    #[test]
    fn a_shape_without_paint_omits_both_keys() {
        let layer = Layer::new(
            LayerId::new("layer_shape"),
            Transform::new(0.0, 0.0, 10.0, 10.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Ellipse {
                    extra: Extras::new(),
                },
                fill: None,
                stroke: None,
                extra: Extras::new(),
            }),
        );
        let json = serde_json::to_value(&layer).unwrap();
        assert_eq!(json["shape"], serde_json::json!({ "kind": "ellipse" }));
        assert!(json.get("fill").is_none(), "{json}");
        assert!(json.get("stroke").is_none(), "{json}");
    }

    #[test]
    fn an_unknown_shape_kind_comes_back_byte_identical() {
        // The reason `shape` is a nested object rather than a flattened one:
        // an untagged catch-all next to `fill` and `stroke` would swallow
        // them, and the layer would round-trip with the paint in the wrong
        // place. A sibling key this build has never heard of has to survive
        // alongside it.
        let json = serde_json::json!({
            "id": "layer_1",
            "transform": { "x": 0.0, "y": 0.0, "width": 4.0, "height": 4.0, "rotation": 0.0 },
            "opacity": 1.0,
            "visible": true,
            "locked": false,
            "protected": false,
            "readOnly": false,
            "blendMode": "normal",
            "effects": [],
            "type": "shape",
            "shape": { "kind": "star", "points": 5, "innerRadius": 0.5 },
            "fill": "#ff0000",
            "stroke": { "color": "#00ff00", "width": 2.0 },
            "somethingNewer": { "nested": true }
        });

        let layer: Layer = serde_json::from_value(json.clone()).unwrap();
        let LayerKind::Shape(shape) = &layer.kind else {
            panic!("expected a shape layer, got {:?}", layer.kind);
        };
        assert!(!shape.shape.is_rendered());
        assert_eq!(shape.shape.kind_name(), "star");
        assert_eq!(shape.fill, Some(Color::new("#ff0000")));
        assert_eq!(shape.extra["somethingNewer"]["nested"], true);

        assert_eq!(serde_json::to_value(&layer).unwrap(), json);
    }

    #[test]
    fn shape_kinds_and_the_shadow_name_themselves() {
        assert_eq!(
            ShapeKind::Rect {
                corner_radius: 0.0,
                extra: Extras::new(),
            }
            .kind_name(),
            "rect"
        );
        assert_eq!(
            ShapeKind::Ellipse {
                extra: Extras::new()
            }
            .kind_name(),
            "ellipse"
        );
        let line = ShapeKind::Line {
            marker_start: None,
            marker_end: None,
            extra: Extras::new(),
        };
        assert_eq!(line.kind_name(), "line");
        assert!(line.is_rendered());
        assert!(ShapeKind::Path {
            d: "M0 0Z".to_owned(),
            extra: Extras::new(),
        }
        .is_rendered());
        assert_eq!(
            ShapeKind::Other(serde_json::json!({ "notKind": 1 })).kind_name(),
            "(untyped)"
        );
        assert_eq!(
            Effect::DropShadow {
                dx: 0.0,
                dy: 0.0,
                blur: 4.0,
                color: Color::default(),
                extra: Extras::new(),
            }
            .type_name(),
            "dropShadow"
        );
    }

    #[test]
    fn an_unknown_key_inside_a_stroke_survives_a_round_trip() {
        // D27: the capture map sits inside the stroke, so a key a future
        // build adds to *its* strokes comes back untouched.
        let json = serde_json::json!({
            "color": "#112233",
            "width": 2.0,
            "dashArray": [4.0, 2.0],
            "lineCap": "round",
            "futureStrokeKey": { "a": [1, 2, null] }
        });
        let stroke: Stroke = serde_json::from_value(json.clone()).unwrap();
        assert_eq!(stroke.dash_array, Some(vec![4.0, 2.0]));
        assert_eq!(stroke.line_cap, Some(LineCap::Round));
        assert_eq!(stroke.extra["futureStrokeKey"]["a"][1], 2);
        assert_eq!(serde_json::to_value(&stroke).unwrap(), json);
    }

    #[test]
    fn an_unknown_key_inside_a_clip_variant_survives_a_round_trip() {
        for (clip_json, _tag, name) in [
            (
                serde_json::json!({ "shape": "ellipse", "future": 1 }),
                "shape",
                "ellipse",
            ),
            (
                serde_json::json!({ "shape": "rect", "cornerRadius": 8.0, "future": true }),
                "shape",
                "rect",
            ),
        ] {
            let clip: Clip = serde_json::from_value(clip_json.clone()).unwrap();
            assert_eq!(serde_json::to_value(&clip).unwrap(), clip_json, "{name}");
        }
    }

    #[test]
    fn a_unit_clip_and_shape_variant_stay_byte_identical() {
        // The D27 spike's ellipse case, kept as a test: a unit variant turned
        // into a struct variant holding only the capture map serializes
        // exactly as before.
        let clip: Clip = serde_json::from_value(serde_json::json!({ "shape": "ellipse" })).unwrap();
        assert_eq!(
            serde_json::to_value(&clip).unwrap(),
            serde_json::json!({ "shape": "ellipse" })
        );
        let shape: ShapeKind =
            serde_json::from_value(serde_json::json!({ "kind": "ellipse" })).unwrap();
        assert_eq!(
            serde_json::to_value(&shape).unwrap(),
            serde_json::json!({ "kind": "ellipse" })
        );
    }

    #[test]
    fn an_unknown_key_inside_a_crop_and_an_effect_survive_a_round_trip() {
        let crop_json = serde_json::json!({
            "x": 0.0, "y": 0.0, "width": 10.0, "height": 10.0,
            "futureCropKey": "keep"
        });
        let crop: Crop = serde_json::from_value(crop_json.clone()).unwrap();
        assert_eq!(serde_json::to_value(&crop).unwrap(), crop_json);

        let effect_json = serde_json::json!({
            "type": "blur", "radius": 3.0, "futureEffectKey": [true]
        });
        let effect: Effect = serde_json::from_value(effect_json.clone()).unwrap();
        assert_eq!(serde_json::to_value(&effect).unwrap(), effect_json);
    }

    #[test]
    fn a_path_shape_and_a_path_clip_round_trip() {
        let shape_json = serde_json::json!({ "kind": "path", "d": "M0 0L10 10Z" });
        let shape: ShapeKind = serde_json::from_value(shape_json.clone()).unwrap();
        assert_eq!(shape.kind_name(), "path");
        assert!(shape.is_rendered());
        assert_eq!(serde_json::to_value(&shape).unwrap(), shape_json);

        let clip_json = serde_json::json!({ "shape": "path", "d": "M0 0L10 10Z" });
        let clip: Clip = serde_json::from_value(clip_json.clone()).unwrap();
        assert_eq!(clip.kind_name(), "path");
        assert!(clip.is_rendered());
        assert_eq!(serde_json::to_value(&clip).unwrap(), clip_json);
    }

    #[test]
    fn line_markers_round_trip_and_stay_off_the_wire_when_absent() {
        let line_json = serde_json::json!({
            "kind": "line", "markerStart": "arrow", "markerEnd": "circle"
        });
        let line: ShapeKind = serde_json::from_value(line_json.clone()).unwrap();
        let ShapeKind::Line {
            marker_start,
            marker_end,
            ..
        } = &line
        else {
            panic!("expected a line, got {line:?}");
        };
        assert_eq!(marker_start, &Some(LineMarker::Arrow));
        assert_eq!(marker_end, &Some(LineMarker::Circle));
        assert_eq!(serde_json::to_value(&line).unwrap(), line_json);

        // Absent markers write nothing: a 1.9.x line stays byte-identical.
        let plain: ShapeKind =
            serde_json::from_value(serde_json::json!({ "kind": "line" })).unwrap();
        assert_eq!(
            serde_json::to_value(&plain).unwrap(),
            serde_json::json!({ "kind": "line" })
        );
    }

    #[test]
    fn unknown_cap_join_and_marker_names_round_trip_as_written() {
        // The D21 catch-all bargain, at the new enums too: never lost, and
        // never guessed at.
        let cap: LineCap = serde_json::from_value(serde_json::json!("spiral")).unwrap();
        assert_eq!(
            serde_json::to_value(&cap).unwrap(),
            serde_json::json!("spiral")
        );
        let join: LineJoin = serde_json::from_value(serde_json::json!(42)).unwrap();
        assert_eq!(serde_json::to_value(&join).unwrap(), serde_json::json!(42));
        let marker: LineMarker =
            serde_json::from_value(serde_json::json!({ "fancy": true })).unwrap();
        assert_eq!(
            serde_json::to_value(&marker).unwrap(),
            serde_json::json!({ "fancy": true })
        );
    }

    #[test]
    fn colors_parse_to_rgba() {
        assert_eq!(Color::new("#ff8000").to_rgba(), Some([255, 128, 0, 255]));
        assert_eq!(Color::new("#00000080").to_rgba(), Some([0, 0, 0, 128]));
        assert_eq!(Color::new("#fff").to_rgba(), None);
        assert_eq!(Color::new("ff8000").to_rgba(), None);
        assert_eq!(Color::new("#gggggg").to_rgba(), None);
    }

    #[test]
    fn a_solid_colour_serializes_as_the_bare_string() {
        // The solid arm is the string every 1.x document wrote; the widened
        // type must not wrap it in an object.
        let json = serde_json::to_value(Color::new("#3366cc")).unwrap();
        assert_eq!(json, serde_json::json!("#3366cc"));
    }

    #[test]
    fn a_gradient_round_trips_through_serde() {
        let json = serde_json::json!({
            "kind": "linear",
            "angle": 45.0,
            "stops": [
                { "offset": 0.0, "color": "#112233", "alpha": 1.0 },
                { "offset": 1.0, "color": "#D99D28", "alpha": 0.6 }
            ]
        });
        let color: Color = serde_json::from_value(json.clone()).unwrap();
        assert!(matches!(color, Color::Linear(_)));
        assert_eq!(color.kind_name(), "linear");
        assert_eq!(serde_json::to_value(&color).unwrap(), json);
    }

    #[test]
    fn a_radial_gradient_round_trips_through_serde() {
        let json = serde_json::json!({
            "kind": "radial",
            "center": {
                "x": 0.35,
                "y": 0.6,
                "futureCenterMetadata": { "version": 2, "preserve": true }
            },
            "radius": 0.55,
            "stops": [
                { "offset": 0.0, "color": "#FFFFFF", "alpha": 1.0 },
                { "offset": 1.0, "color": "#101010", "alpha": 0.35 }
            ]
        });
        let color: Color = serde_json::from_value(json.clone()).unwrap();
        assert!(matches!(color, Color::Radial(_)));
        assert_eq!(serde_json::to_value(&color).unwrap(), json);
    }

    #[test]
    fn an_omitted_stop_alpha_reads_as_one_and_writes_back() {
        let json = serde_json::json!({
            "kind": "radial",
            "center": { "x": 0.5, "y": 0.5 },
            "radius": 0.5,
            "stops": [{ "offset": 0.0, "color": "#FFFFFF" }]
        });
        let color: Color = serde_json::from_value(json).unwrap();
        let back = serde_json::to_value(&color).unwrap();
        assert_eq!(back["stops"][0]["alpha"], serde_json::json!(1.0));
    }

    #[test]
    fn a_gradient_kind_this_build_lacks_is_preserved_verbatim() {
        let json = serde_json::json!({
            "kind": "conic",
            "sweep": 2.0,
            "stops": [{ "offset": 0.0, "color": "#112233" }]
        });
        let color: Color = serde_json::from_value(json.clone()).unwrap();
        assert!(matches!(color, Color::Other(_)));
        assert_eq!(color.kind_name(), "conic");
        assert!(!color.is_rendered());
        // The whole object rides along, so a newer build reads back what
        // this one preserved.
        assert_eq!(serde_json::to_value(&color).unwrap(), json);
    }

    #[test]
    fn junk_in_a_colour_position_is_refused_at_parse() {
        // A string always parses — as a solid, whose well-formedness
        // validation checks, exactly as before the widening. A tagged object
        // with an unknown string kind is preserved verbatim (D21). An
        // untagged or non-string kind is malformed and must not become a
        // guessed paint.
        for junk in [
            serde_json::json!(42),
            serde_json::json!(true),
            serde_json::json!([1, 2]),
        ] {
            assert!(
                serde_json::from_value::<Color>(junk).is_err(),
                "junk should not parse as a colour"
            );
        }
        for malformed in [
            serde_json::json!({ "stops": [] }),
            serde_json::json!({ "kind": 42, "stops": [] }),
        ] {
            assert!(
                serde_json::from_value::<Color>(malformed).is_err(),
                "malformed paint object should not parse"
            );
        }
    }

    #[test]
    fn a_radial_object_is_not_read_as_a_linear_gradient() {
        // The kind tag is part of each gradient's shape: a radial object
        // must not deserialize into the linear arm just because it carries
        // stops.
        let color: Color =
            serde_json::from_value(serde_json::json!({ "kind": "radial", "stops": [] })).unwrap();
        assert!(matches!(color, Color::Radial(_)));
    }
}
