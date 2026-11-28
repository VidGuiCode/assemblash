// Assemblash document model.
// Generated from the Rust types — do not edit. Regenerate with:
//   cargo run -p assemblash-core --example generate-schema

/// Identifier of a document.
export type DocumentId = string;

/// The fixed-size surface layers are composed on.
export type Canvas = {
  /** Width in pixels; must be positive and finite. */
  width: number;
  /** Height in pixels; must be positive and finite. */
  height: number;
  /** Background fill. `None` means transparent. */
  background?: Color | null;
  /** Image composited over the fill and under every layer. */
  backgroundImage?: BackgroundImage | null;
  /** Print bleed: how far printed content may extend past each canvas edge. */
  bleed?: Insets | null;
  /** Print margins: the safe area inside each canvas edge. */
  margins?: Insets | null;
  [key: string]: unknown;
};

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
export type Color = SolidColor | LinearGradient | RadialGradient | UnknownGradient;

/// A solid sRGB colour, `#rrggbb` or `#rrggbbaa`.
///
/// Stored as written so a document round-trips exactly; validation checks the
/// shape and [`SolidColor::to_rgba`] parses it.
export type SolidColor = string;

/// A linear gradient.
///
/// The axis runs through the centre of the painted box. `angle` is degrees,
/// measured from the positive x axis and turning clockwise as drawn, where y
/// grows downward: `0` paints left to right, `90` top to bottom, `200` up
/// and to the left. The schema description carries the same convention.
export type LinearGradient = {
  /** The kind tag; only `linear` is accepted here. */
  kind: LinearTag;
  /** Axis angle in degrees; must be finite. */
  angle?: number;
  /** Colour stops along the axis, from `0.0` at the axis start to `1.0` at */
  stops?: GradientStop[];
  [key: string]: unknown;
};

/// The `kind` tag of a linear gradient: only `linear` deserializes here.
export type LinearTag = "linear";

/// One colour stop of a gradient.
export type GradientStop = {
  /** Position along the gradient axis, `0.0` to `1.0`. Stops must be */
  offset: number;
  /** The stop colour, `#rrggbb` or `#rrggbbaa`. A stop colour is solid — */
  color: SolidColor;
  /** Opacity at the stop, `0.0` to `1.0`; `1.0` when omitted. Multiplied */
  alpha?: number;
  [key: string]: unknown;
};

/// A radial gradient.
///
/// `center` and `radius` are fractions of the painted box, emitted as SVG's
/// `objectBoundingBox` units: the centre is a fraction across and down the
/// box, and the radius is a distance in those same units. On a non-square
/// box the rings are therefore elliptical, and a radius of `0.5` reaches the
/// box edge on both axes.
export type RadialGradient = {
  /** The kind tag; only `radial` is accepted here. */
  kind: RadialTag;
  /** Centre of the rings, as fractions of the box. */
  center?: GradientCenter;
  /** Radius in box fractions; must be finite and greater than 0. */
  radius?: number;
  /** Colour stops from the centre outward. */
  stops?: GradientStop[];
  [key: string]: unknown;
};

/// The `kind` tag of a radial gradient: only `radial` deserializes here.
export type RadialTag = "radial";

/// A position inside a box, as fractions of its width and height.
export type GradientCenter = {
  /** Across the box: `0.0` is the left edge, `1.0` the right. */
  x: number;
  /** Down the box: `0.0` is the top edge, `1.0` the bottom. */
  y: number;
  [key: string]: unknown;
};

/// A gradient this build does not render — `conic`, a misspelling, or a kind
/// from a newer build.
///
/// Preserved verbatim on load (D21), refused when an operation tries to set
/// one, and refused when something tries to draw it — never guessed at,
/// never lost.
export type UnknownGradient = {
  /** The `kind` tag as written. Unknown kinds must still identify themselves. */
  kind: string;
  [key: string]: unknown;
};

/// An imported image drawn across the canvas behind every layer.
export type BackgroundImage = {
  /** Id of an asset in the document's `assets` list. */
  asset: AssetId;
  /** How the image fills the canvas. */
  fit?: ImageFit;
  [key: string]: unknown;
};

/// Identifier of an imported asset.
export type AssetId = string;

/// How an image is scaled into its box.
export type ImageFit = "fill" | "contain" | "cover";

/// Four distances, one for each canvas edge, in canvas pixels.
///
/// A side that is not written is zero. Every side must be finite and zero or
/// more.
export type Insets = {
  /** Distance at the top edge. */
  top?: number;
  /** Distance at the right edge. */
  right?: number;
  /** Distance at the bottom edge. */
  bottom?: number;
  /** Distance at the left edge. */
  left?: number;
  [key: string]: unknown;
};

/// An imported file living under the project's `assets/` directory.
export type Asset = {
  /** Stable id, `asset_<ULID>`. */
  id: AssetId;
  /** Path relative to the project's `assets/` directory, `/`-separated. */
  path: string;
  /** Content hash of the file, `sha256:<hex>`. Detects silent edits. */
  hash: string;
  /** Media type, e.g. `image/png`. */
  mediaType: string;
  /** Pixel width, when known. */
  width?: number | null;
  /** Pixel height, when known. */
  height?: number | null;
  [key: string]: unknown;
};

/// One layer: the properties every layer has, plus its kind-specific payload.
export type Layer = (TextLayer & {
  type: "text";
  [key: string]: unknown;
} | ImageLayer & {
  type: "image";
  [key: string]: unknown;
} | GroupLayer & {
  type: "group";
  [key: string]: unknown;
} | SvgLayer & {
  type: "svg";
  [key: string]: unknown;
} | ShapeLayer & {
  type: "shape";
  [key: string]: unknown;
}) & {
  /** Stable id, `layer_<ULID>`. */
  id: LayerId;
  /** Human-facing name. Not an identifier. */
  name?: string | null;
  /** Placement in the parent's coordinate space. */
  transform: Transform;
  /** Opacity from 0 (invisible) to 1 (opaque). */
  opacity?: number;
  /** Whether the layer is rendered at all. */
  visible?: boolean;
  /** Whether editing tools should refuse to move this layer. */
  locked?: boolean;
  /** Whether AI adapters and agents may change this layer at all. */
  protected?: boolean;
  /** Whether the layer is inspectable but never mutable through the API. */
  readOnly?: boolean;
  /** How this layer composites with what is underneath it. */
  blendMode?: BlendMode;
  /** Adjustments applied to this layer when it is drawn, in order. */
  effects?: Effect[];
  /** Reserved (layout constraints): preserved verbatim, never interpreted. */
  constraints?: unknown;
  /** The mask that hides everything the layer draws outside its box. */
  clip?: Clip | null;
  [key: string]: unknown;
};

/// Identifier of a layer.
export type LayerId = string;

/// Position, size, and rotation of a layer in its parent's coordinate space.
export type Transform = {
  /** Left edge. */
  x: number;
  /** Top edge. */
  y: number;
  /** Box width; must be finite and not negative. */
  width: number;
  /** Box height; must be finite and not negative. */
  height: number;
  /** Clockwise rotation in degrees about the box centre. */
  rotation?: number;
  /** Whether the content mirrors left-to-right about the box centre. */
  flipHorizontal?: boolean;
  /** Whether the content mirrors top-to-bottom about the box centre. */
  flipVertical?: boolean;
  [key: string]: unknown;
};

/// How a layer composites onto what is beneath it.
///
/// The whole CSS separable-and-non-separable set, every one of which was
/// checked to rasterize before it was named here — a mode that only
/// round-trips would be a promise the pixels do not keep.
///
/// [`BlendMode::Other`] is what a mode written by some newer build becomes:
/// preserved verbatim, because losing it would mean a document came back
/// damaged, but **refused at render time** rather than quietly composited as
/// `normal`. Silently drawing the wrong thing is the worse failure: it looks
/// like it worked.
export type BlendMode = "normal" | "multiply" | "screen" | "overlay" | "darken" | "lighten" | "color-dodge" | "color-burn" | "hard-light" | "soft-light" | "difference" | "exclusion" | "hue" | "saturation" | "color" | "luminosity" | string;

/// One adjustment in a layer's effect stack.
///
/// Tagged by `type`, so the JSON reads as what it is. [`Effect::Other`] keeps
/// an effect written by a newer build verbatim and refuses to render it —
/// the same bargain as [`BlendMode::Other`]: never lose it, never guess at it.
///
/// Brightness, contrast, and saturation use multipliers. Hue rotation uses degrees.
///
/// Every known variant also carries a `#[serde(flatten)]` capture map
/// (D27): a key this build does not know rides along verbatim instead of
/// being dropped on the next save.
export type Effect = {
  /** The amount, from 0 (unchanged) to 1 (fully inverted). */
  amount: number;
  type: "invert";
  [key: string]: unknown;
} | {
  /** A finite angle in degrees. Negative values rotate in reverse. */
  degrees: number;
  type: "hueRotate";
  [key: string]: unknown;
} | {
  /** The multiplier. */
  amount: number;
  type: "brightness";
  [key: string]: unknown;
} | {
  /** The multiplier. */
  amount: number;
  type: "contrast";
  [key: string]: unknown;
} | {
  /** The multiplier. */
  amount: number;
  type: "saturation";
  [key: string]: unknown;
} | {
  /** Standard deviation, in document units. 0 does nothing. */
  radius: number;
  type: "blur";
  [key: string]: unknown;
} | {
  /** How far the noise swings either side of unchanged, 0 to 1. */
  amount: number;
  /** The noise seed. */
  seed: number;
  /** Size of the noise features; 1 is fine grain, larger is coarser. */
  scale?: number;
  type: "grain";
  [key: string]: unknown;
} | {
  /** Horizontal offset in document units. */
  dx: number;
  /** Vertical offset in document units. See `dx`. */
  dy: number;
  /** Standard deviation of the blur, 0 or more. 0 is a hard-edged */
  blur: number;
  /** Shadow colour. An `#rrggbbaa` alpha becomes the flood opacity, so */
  color: Color;
  type: "dropShadow";
  [key: string]: unknown;
} | unknown;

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
export type Clip = {
  /** Corner radius in document units; 0 is a square corner. */
  cornerRadius?: number;
  shape: "rect";
  [key: string]: unknown;
} | {
  shape: "ellipse";
  [key: string]: unknown;
} | {
  /** The path data, as written in an SVG `d` attribute. Validated */
  d: string;
  shape: "path";
  [key: string]: unknown;
} | unknown;

/// Horizontal text alignment inside the layer box.
export type TextAlign = "left" | "center" | "right" | "justify";

/// Whether glyphs stand upright or slant.
export type FontStyle = "normal" | "italic";

/// A shape's edge paint.
///
/// Like every payload in the document, a stroke also carries a
/// `#[serde(flatten)]` capture map (D27): a key this build does not know
/// rides along verbatim instead of being dropped on the next save.
export type Stroke = {
  /** Edge colour. */
  color: Color;
  /** Width in document units; must be finite and 0 or more. */
  width: number;
  /** The dash pattern, alternating paint and gap in document units, */
  dashArray?: number[] | null;
  /** How the stroke ends, when the stroke is set. `None` means the */
  lineCap?: LineCap | null;
  /** How two segments of the stroke meet, when the stroke is set. `None` */
  lineJoin?: LineJoin | null;
  [key: string]: unknown;
};

/// How a stroke ends.
///
/// A fixed, named set, with an untagged [`LineCap::Other`] catch-all (D21):
/// a value written by a newer build round-trips verbatim and is refused when
/// something tries to draw it — never guessed at and never lost.
export type LineCap = "butt" | "round" | "square" | unknown;

/// How two segments of a stroke meet at a corner.
///
/// The same fixed set and catch-all bargain as [`LineCap`].
export type LineJoin = "miter" | "round" | "bevel" | unknown;

/// Where the text block sits vertically in the layer box.
export type VerticalAlign = "top" | "middle" | "bottom";

/// Text content, base style, and raw run overrides.
export type TextLayer = {
  /** The text. `\n` starts a new line. */
  text: string;
  /** Font family name, resolved against the caller's font set. */
  fontFamily: string;
  /** Font size in pixels; must be positive and finite. */
  fontSize: number;
  /** Fill colour. `None` means no fill — SVG's `fill="none"`, the same */
  color?: Color | null;
  /** Horizontal alignment within the layer box. */
  align?: TextAlign;
  /** Line height as a multiple of the font size. */
  lineHeight?: number;
  /** Extra pixels between explicit paragraphs, including empty paragraphs. */
  paragraphSpacing?: number;
  /** Font weight, 100 to 900 as CSS names them. */
  fontWeight?: number;
  /** Upright or italic, resolved with the weight. */
  fontStyle?: FontStyle;
  /** Extra space between characters, in pixels. Any finite number; a */
  letterSpacing?: number;
  /** Glyph stroke, painted centred on the outline with */
  stroke?: Stroke | null;
  /** Where the text block sits vertically in the layer box. */
  verticalAlign?: VerticalAlign;
  /** Raw run values, preserved during loading and ordinary validation. */
  runs?: unknown[];
  [key: string]: unknown;
};

/// A rectangle in an image's source pixel space.
///
/// A document type of its own, not [`crate::layout::Rect`]: that one is an
/// internal `Copy` type in absolute canvas space, and a crop is none of
/// those things — it serialises, and it is relative to the asset.
export type Crop = {
  /** Left edge in source pixels. */
  x: number;
  /** Top edge in source pixels. */
  y: number;
  /** Width in source pixels; must be positive and finite. */
  width: number;
  /** Height in source pixels; must be positive and finite. */
  height: number;
  [key: string]: unknown;
};

/// A reference to an imported asset, drawn into the layer box.
export type ImageLayer = {
  /** Id of an asset in the document's `assets` list. */
  asset: AssetId;
  /** How the image fills its box. */
  fit?: ImageFit;
  /** The sub-rectangle of the source image that fills the box, in source */
  crop?: Crop | null;
  [key: string]: unknown;
};

/// A group of layers, transformed as a unit.
export type GroupLayer = {
  /** Children, bottom first, positioned relative to the group. */
  children?: Layer[];
  [key: string]: unknown;
};

/// A reference to an imported SVG asset, drawn into the layer box.
///
/// Separate from [`ImageLayer`] because an SVG is vector: it scales without
/// loss, and it went through the import sanitiser (`crate::svg_import`) before
/// it was stored. Nothing in a project's `assets/` directory carries scripts
/// or external references.
export type SvgLayer = {
  /** Id of an asset in the document's `assets` list. */
  asset: AssetId;
  /** How the graphic fills its box. */
  fit?: ImageFit;
  [key: string]: unknown;
};

/// The geometry of a [`ShapeLayer`], tagged by `"kind"` in JSON.
///
/// Every known variant also carries a `#[serde(flatten)]` capture map (D27):
/// a key this build does not know rides along verbatim instead of being
/// dropped. The unit variants became struct variants holding only the map,
/// which leaves their serialized form byte-identical (the D27 spike measured
/// it: `{"kind":"ellipse"}` stays `{"kind":"ellipse"}`).
export type ShapeKind = {
  /** Corner radius in document units; 0 is a square corner. */
  cornerRadius?: number;
  kind: "rect";
  [key: string]: unknown;
} | {
  kind: "ellipse";
  [key: string]: unknown;
} | {
  /** What sits at the start of the segment, or `None`. */
  markerStart?: LineMarker | null;
  /** What sits at the end of the segment, or `None`. See */
  markerEnd?: LineMarker | null;
  kind: "line";
  [key: string]: unknown;
} | {
  /** The path data, as written in an SVG `d` attribute. Validated */
  d: string;
  kind: "path";
  [key: string]: unknown;
} | unknown;

/// What sits at an end of a [`ShapeKind::Line`].
///
/// A fixed, named set — never arbitrary marker markup: a marker's geometry
/// is part of the engine, deterministic on every target, not part of the
/// document. A name written by a newer build round-trips verbatim in
/// [`LineMarker::Other`] and is refused when something tries to draw it.
export type LineMarker = "none" | "arrow" | "circle" | unknown;

/// A primitive drawn from the document rather than from an imported file.
///
/// The transform box *is* the geometry: a rect fills it, an ellipse is
/// inscribed in it, a line runs across its middle. Nothing here carries
/// coordinates of its own, so `move`, `resize` and `rotate` mean for a shape
/// exactly what they already mean for every other layer, and layout bounds
/// stay the box (D5).
export type ShapeLayer = {
  /** The geometry, a nested object tagged by `kind`. */
  shape: ShapeKind;
  /** Interior paint. `None` means no fill at all — SVG's `fill="none"`, */
  fill?: Color | null;
  /** Edge paint. `None` means no stroke. */
  stroke?: Stroke | null;
  [key: string]: unknown;
};

/// A named bundle of style properties.
export type Preset = {
  /** What it is called. Unique within a document. */
  name: string;
  /** What it is for, for whoever is choosing between presets — including an */
  description?: string | null;
  /** The properties it sets. Anything left out is left alone on apply. */
  properties: PresetProperties;
  [key: string]: unknown;
};

/// What a preset sets.
///
/// Every field optional, and absent means "leave alone" — so a preset that
/// only names a colour is a colour preset, and applying it does not quietly
/// reset a layer's font.
///
/// Deliberately no transform: a style is not a position. A preset that moved
/// layers would be a template, and templates already exist.
export type PresetProperties = {
  /** Text layers: font family. */
  fontFamily?: string | null;
  /** Text layers: font size. */
  fontSize?: number | null;
  /** Text layers: fill colour. */
  color?: Color | null;
  /** Text layers: horizontal alignment. */
  align?: TextAlign | null;
  /** Text layers: line height. */
  lineHeight?: number | null;
  /** Text layers: extra pixels between explicit paragraphs. Zero resets spacing. */
  paragraphSpacing?: number | null;
  /** Text layers: font weight, 100–900. */
  fontWeight?: number | null;
  /** Text layers: upright or italic. */
  fontStyle?: FontStyle | null;
  /** Text layers: letter spacing, in pixels. Any finite number; a negative */
  letterSpacing?: number | null;
  /** Text layers: vertical alignment in the box. */
  verticalAlign?: VerticalAlign | null;
  /** Any layer: opacity. */
  opacity?: number | null;
  /** Any layer: how it composites. */
  blendMode?: BlendMode | null;
  /** Any layer: the whole effect stack. */
  effects?: Effect[] | null;
  /** Shape layers: interior paint. */
  fill?: Color | null;
  /** Shape layers: edge paint. See [`PresetProperties::fill`] for why it */
  stroke?: Stroke | null;
  [key: string]: unknown;
};

/// A named opening in a template.
export type Slot = {
  /** What a caller names this slot by. Unique within a document. */
  name: string;
  /** The layer it fills. */
  layer: LayerId;
  /** What may be supplied for it. */
  kind?: SlotKind;
  /** What this slot is for, for whoever is filling it — including an agent, */
  description?: string | null;
  /** Whether a variant must supply it. */
  required?: boolean;
  [key: string]: unknown;
};

/// What a slot lets a caller supply.
export type SlotKind = "text" | "image" | "color";

/// A whole document: canvas, imported assets, and the layer stack.
export type Document = {
  /** Schema version of this document, independent of the release version. */
  schemaVersion: number;
  /** Stable id, `doc_<ULID>`. */
  id: DocumentId;
  /** How many mutations this document has had. */
  version?: number;
  /** Human-facing name. Not an identifier. */
  name?: string | null;
  /** Canvas the layers are composed on. */
  canvas: Canvas;
  /** Assets imported into the project, referenced by image layers. */
  assets?: Asset[];
  /** Layers, bottom first: array order is z-order. */
  layers?: Layer[];
  /** Named style bundles this document offers. */
  presets?: Preset[];
  /** Named openings a caller may fill, making this document a template */
  slots?: Slot[];
  [key: string]: unknown;
};

