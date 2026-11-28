// Assemblash operations — the one mutating input of every transport.
// Generated from the Rust types — do not edit. Regenerate with:
//   cargo run -p assemblash-core --example generate-schema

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

/// The point of the old canvas that stays fixed when its dimensions change.
export type CanvasAnchor = "top-left" | "top" | "top-right" | "left" | "center" | "right" | "bottom-left" | "bottom" | "bottom-right";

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

/// Changes canvas properties without scaling any layer.
export type UpdateCanvas = {
  width?: number | null;
  height?: number | null;
  /** Absent preserves the background; null clears it. */
  background?: Color | null;
  /** Sets the canvas background image. Omission preserves the current image. */
  backgroundImage?: BackgroundImage | null;
  /** Clears the canvas background image when true. */
  clearBackgroundImage?: boolean;
  anchor?: CanvasAnchor | null;
  /** Print bleed. Absent preserves it; null clears it. */
  bleed?: Insets | null;
  /** Print margins. Absent preserves them; null clears them. */
  margins?: Insets | null;
  [key: string]: unknown;
};

/// Where a new layer goes.
export type LayerPosition = {
  /** Index in the layer list; `None` means on top of everything. */
  index?: number | null;
  at: "root";
  [key: string]: unknown;
} | {
  /** The group to place it in. */
  parent: LayerId;
  /** Index among the group's children; `None` means on top. */
  index?: number | null;
  at: "in";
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

/// Supported properties for newly supplied runs. Storage remains arbitrary JSON.
/// Omitted properties inherit. Null color removes fill; other optional null properties inherit.
export type TextRunInput = {
  /** Required text. Nonempty run lists concatenate exactly to the authoritative text. */
  text: string;
  /** Family override. Omission or null inherits the base family. */
  fontFamily?: string | null;
  /** Positive finite size in pixels. Omission or null inherits the base size. */
  fontSize?: number | null;
  /** Fill override. Omission inherits; explicit null means no fill. */
  color?: Color | null;
  /** Integer weight from 100 through 900. Omission or null inherits. */
  fontWeight?: number | null;
  /** Normal or italic. Omission or null inherits the base style. */
  fontStyle?: FontStyle | null;
  /** Finite spacing in pixels, including negative values. Omission or null inherits. */
  letterSpacing?: number | null;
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

/// Add a layer to the document.
export type CreateLayer = ({
  /** The text; `\n` starts a new line. */
  text: string;
  /** Font family, resolved at render time against the caller's fonts. */
  fontFamily: string;
  /** Font size in pixels. */
  fontSize: number;
  /** Fill colour, or none for hollow (stroke-only) text. Absent means */
  color?: Color | null;
  /** Horizontal alignment in the box. */
  align?: TextAlign;
  /** Line height as a multiple of the font size. */
  lineHeight?: number;
  /** Extra pixels between explicit paragraphs. Zero adds no space. */
  paragraphSpacing?: number;
  /** Font weight, 100–900; 400 is the regular face. */
  fontWeight?: number;
  /** Upright or italic. */
  fontStyle?: FontStyle;
  /** Extra space between characters, in pixels. Any finite number; a */
  letterSpacing?: number;
  /** Glyph stroke, painted centred with `paint-order="stroke"`. */
  stroke?: Stroke | null;
  /** Where the block sits vertically in the box. */
  verticalAlign?: VerticalAlign;
  /** Raw text runs. Nonempty lists must concatenate exactly to text. */
  runs?: TextRunInput[];
  type: "text";
  [key: string]: unknown;
} | {
  /** The asset to draw. */
  asset: AssetId;
  /** How it fills its box. */
  fit?: ImageFit;
  type: "image";
  [key: string]: unknown;
} | {
  type: "group";
  [key: string]: unknown;
} | {
  /** The asset to draw. */
  asset: AssetId;
  /** How it fills its box. */
  fit?: ImageFit;
  type: "svg";
  [key: string]: unknown;
} | {
  /** The geometry. A kind this build does not draw is refused here */
  shape: ShapeKind;
  /** Interior paint, or none. */
  fill?: Color | null;
  /** Edge paint, or none. */
  stroke?: Stroke | null;
  type: "shape";
  [key: string]: unknown;
}) & {
  /** Where it goes. */
  position?: LayerPosition;
  /** Its box in the parent's coordinate space. */
  transform: Transform;
  /** Optional human-facing name. */
  name?: string | null;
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

/// Change properties of an existing layer.
///
/// Every field is optional and means "leave alone" when absent. `name` is
/// doubly optional: `Some(None)` clears the name, `None` leaves it.
export type UpdateLayer = {
  /** The layer to change. */
  id: LayerId;
  /** New name, or `Some(None)` to remove it. */
  name?: string | null;
  /** Replace the whole transform. */
  transform?: Transform | null;
  /** New opacity. */
  opacity?: number | null;
  /** Show or hide. */
  visible?: boolean | null;
  /** Lock or unlock. */
  locked?: boolean | null;
  /** How the layer composites onto what is beneath it. */
  blendMode?: BlendMode | null;
  /** Replace the whole effect stack. */
  effects?: Effect[] | null;
  /** Text layers: new text. Clear runs when this request omits runs. */
  text?: string | null;
  /** Text layers: replace raw runs. Empty lists clear styling and preserve text. */
  runs?: TextRunInput[] | null;
  /** Text layers: new font family. */
  fontFamily?: string | null;
  /** Text layers: new font size. */
  fontSize?: number | null;
  /** Text layers: new colour. Absent leaves it, `null` clears it. */
  color?: Color | null;
  /** Text layers: new alignment. */
  align?: TextAlign | null;
  /** Text layers: new line height. */
  lineHeight?: number | null;
  /** Text layers: extra pixels between explicit paragraphs. Zero resets spacing. */
  paragraphSpacing?: number | null;
  /** Text layers: new font weight, 100–900. */
  fontWeight?: number | null;
  /** Text layers: new font style. */
  fontStyle?: FontStyle | null;
  /** Text layers: new letter spacing, in pixels. Any finite number; a */
  letterSpacing?: number | null;
  /** Text layers: new vertical alignment. */
  verticalAlign?: VerticalAlign | null;
  /** Image layers: new fit. */
  fit?: ImageFit | null;
  /** Image and SVG layers: draw a different asset. */
  asset?: AssetId | null;
  /** Shape layers: new interior paint. Absent leaves it, `null` clears it. */
  fill?: Color | null;
  /** Shape and text layers: the whole stroke. Absent leaves it, `null` */
  stroke?: Stroke | null;
  /** Shape layers whose geometry is a rect: new corner radius. */
  cornerRadius?: number | null;
  /** Shape layers: replace the whole geometry. */
  shape?: ShapeKind | null;
  /** Line layers: what sits at the start of the segment. */
  markerStart?: LineMarker | null;
  /** Line layers: what sits at the end of the segment. See */
  markerEnd?: LineMarker | null;
  /** Any layer: the whole clip. Absent leaves it, `null` clears it. */
  clip?: Clip | null;
  /** Image layers: the source rectangle that fills the box. Absent leaves */
  crop?: Crop | null;
  /** Any layer: mirror the content left-to-right about the box centre. */
  flipHorizontal?: boolean | null;
  /** Any layer: mirror the content top-to-bottom about the box centre. */
  flipVertical?: boolean | null;
  /** Change the layer even though it is locked. */
  allowLocked?: boolean;
  [key: string]: unknown;
};

/// Which edge or axis an alignment lines up.
export type AlignEdge = "left" | "right" | "top" | "bottom" | "centerHorizontal" | "centerVertical";

/// Which way an operation works.
export type Axis = "horizontal" | "vertical" | "both";

/// What a layer is snapped to.
export type SnapTarget = {
  /** The layer to snap against. */
  id: LayerId;
  /** Which of its edges. */
  edge: AlignEdge;
  to: "layer";
  [key: string]: unknown;
} | {
  /** Which canvas edge. */
  edge: AlignEdge;
  to: "canvas";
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

/// One mutation of a document.
export type Operation = UpdateCanvas & {
  op: "updateCanvas";
  [key: string]: unknown;
} | CreateLayer & {
  op: "create";
  [key: string]: unknown;
} | UpdateLayer & {
  op: "update";
  [key: string]: unknown;
} | {
  /** Layer to remove. */
  id: LayerId;
  op: "delete";
  [key: string]: unknown;
} | {
  /** Layer to copy. */
  id: LayerId;
  op: "duplicate";
  [key: string]: unknown;
} | {
  /** Layer to move. */
  id: LayerId;
  /** Distance along x. */
  dx: number;
  /** Distance along y. */
  dy: number;
  op: "move";
  [key: string]: unknown;
} | {
  /** Layer to resize. */
  id: LayerId;
  /** New width. */
  width: number;
  /** New height. */
  height: number;
  op: "resize";
  [key: string]: unknown;
} | {
  /** Layer to rotate. */
  id: LayerId;
  /** Degrees clockwise about the layer's centre. */
  degrees: number;
  op: "rotate";
  [key: string]: unknown;
} | {
  /** Layer to move. */
  id: LayerId;
  /** Where it should end up. */
  to: LayerPosition;
  op: "reorder";
  [key: string]: unknown;
} | {
  /** Layers to wrap. They must currently share a parent. */
  ids: LayerId[];
  /** Optional name for the new group. */
  name?: string | null;
  op: "group";
  [key: string]: unknown;
} | {
  /** The group to dissolve. */
  id: LayerId;
  op: "ungroup";
  [key: string]: unknown;
} | {
  /** Layer to change. */
  id: LayerId;
  /** Whether it renders. */
  visible: boolean;
  op: "setVisible";
  [key: string]: unknown;
} | {
  /** Layer to change. */
  id: LayerId;
  /** Whether editing operations refuse to touch it. */
  locked: boolean;
  op: "setLocked";
  [key: string]: unknown;
} | {
  /** Layer to rename. */
  id: LayerId;
  /** The new name, or `None` to clear it. */
  name?: string | null;
  op: "rename";
  [key: string]: unknown;
} | {
  /** Layers to line up. */
  ids: LayerId[];
  /** Which edge or centre line. */
  edge: AlignEdge;
  op: "align";
  [key: string]: unknown;
} | {
  /** Layers to move. */
  ids: LayerId[];
  /** Which axis to centre on. */
  axis: Axis;
  op: "centerOnCanvas";
  [key: string]: unknown;
} | {
  /** Layers to spread out. */
  ids: LayerId[];
  /** Which axis to spread along. */
  axis: Axis;
  op: "distribute";
  [key: string]: unknown;
} | {
  /** Layer to move. */
  id: LayerId;
  /** What to snap it against. */
  target: SnapTarget;
  op: "snapTo";
  [key: string]: unknown;
} | {
  /** The preset to store. */
  preset: Preset;
  op: "definePreset";
  [key: string]: unknown;
} | {
  /** The preset to remove. */
  name: string;
  op: "deletePreset";
  [key: string]: unknown;
} | {
  /** The slot to declare. */
  slot: Slot;
  op: "defineSlot";
  [key: string]: unknown;
} | {
  /** Which slot to change. */
  name: string;
  /** The slot's new content. Its `name` may differ, which renames it. */
  slot: Slot;
  op: "updateSlot";
  [key: string]: unknown;
} | {
  /** Which slot to remove. */
  name: string;
  op: "removeSlot";
  [key: string]: unknown;
} | {
  /** Layer to restyle. */
  id: LayerId;
  /** Name of the preset to apply. */
  preset: string;
  /** Apply to a locked layer. */
  allow_locked?: boolean;
  op: "applyPreset";
  [key: string]: unknown;
} | {
  /** Layer to change. */
  id: LayerId;
  /** The reserved key, for example `assemblash.chart`. */
  key: string;
  /** The value to record. An absent value, or JSON `null`, removes the */
  value?: unknown;
  /** Change a locked layer. */
  allowLocked?: boolean;
  op: "setLayerMeta";
  [key: string]: unknown;
};

