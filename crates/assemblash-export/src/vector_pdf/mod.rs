//! Deterministic true vector PDF writer (D52, D53, D54).
//!
//! Walks an already parsed [`resvg::usvg::Tree`] directly into a `krilla` PDF
//! document with zero `unsafe` code:
//!
//! * Plain text and styled-run/justified text overlays are written as real PDF
//!   glyphs using subsetted local fonts only.
//! * Vector paths, strokes, dashes, markers, gradients, clips and native PDF
//!   blend modes remain vector drawing operators.
//! * Only groups carrying SVG filters are rasterized, at a fixed deterministic
//!   scale in canvas user space ([`DEFAULT_FALLBACK_SCALE`]), and each fallback
//!   is reported in paint order as a [`VectorPdfFallback`].
//! * No clock values, XMP metadata or host data enter the PDF bytes. Equal
//!   input gives byte-identical output across all release targets.

mod paint;
mod walk;

use std::collections::BTreeMap;
use std::fmt;
use std::ops::Range;
use std::sync::Arc;

use krilla::color::{luma, rgb};
use krilla::geom::{PathBuilder, Rect, Transform};
use krilla::metadata::Metadata;
use krilla::num::NormalizedF32;
use krilla::page::PageSettings;
use krilla::paint::{Fill, FillRule, LineCap, LineJoin, Stroke};
use krilla::surface::Surface;
use krilla::{Document as KrillaDocument, SerializeSettings};
use resvg::usvg;

use crate::pdf::{PrintGeometry, CROP_MARK_WIDTH_PT, MARK_ZONE_PT};
use crate::raster::EncodeError;

use self::paint::rect_to_clip_path;
use self::walk::{draw_usvg_tree, FallbackRaster, KrillaFontCache};

/// Fixed fallback rasterization scale for filtered groups, in canvas user
/// units (D53).
pub const DEFAULT_FALLBACK_SCALE: f32 = 2.0;

/// Maximum pixel dimension per side for a rasterized filter fallback bitmap,
/// bounding memory deterministically.
pub const MAX_FALLBACK_SIDE_PX: f32 = 5000.0;

/// Default limit for the total pixels of all raster fallbacks in one PDF.
///
/// The server passes its own PDF pixel limit in [`VectorPdfOptions`].
pub const DEFAULT_MAX_FALLBACK_PIXELS: u64 = 400_000_000;

/// SVG group ID prefix used for styled-run and justified text placeholders
/// (D54).
pub const STYLED_TEXT_GROUP_PREFIX: &str = "assemblash-styled-";

/// SVG group ID prefix used to attribute internal filters inside imported SVG
/// assets back to their owning Assemblash layer.
pub const SVG_LAYER_GROUP_PREFIX: &str = "assemblash-svg-layer-";

/// Options for writing a vector PDF.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct VectorPdfOptions {
    /// Fixed scale factor for filtered-group raster fallback, in canvas user
    /// units. Defaults to [`DEFAULT_FALLBACK_SCALE`] (`2.0`).
    pub fallback_scale: f32,
    /// The most pixels that all raster fallbacks of the whole PDF may use
    /// together (all pages). The export fails with
    /// [`EncodeError::FallbackPixelLimit`] before it renders the fallback that
    /// would exceed the limit. Defaults to [`DEFAULT_MAX_FALLBACK_PIXELS`].
    pub max_fallback_pixels: u64,
}

impl Default for VectorPdfOptions {
    fn default() -> Self {
        Self {
            fallback_scale: DEFAULT_FALLBACK_SCALE,
            max_fallback_pixels: DEFAULT_MAX_FALLBACK_PIXELS,
        }
    }
}

/// Structured cause of a vector PDF raster fallback.
#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Hash, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub enum FallbackReason {
    /// Drop shadow filter (`feDropShadow`).
    DropShadow,
    /// Gaussian blur filter (`feGaussianBlur`).
    Blur,
    /// Film grain filter (`feTurbulence`).
    Grain,
    /// Colour adjustment filter (`feColorMatrix` / `feComponentTransfer`).
    ColorAdjust,
    /// Generic or imported SVG filter primitive.
    SvgFilter,
    /// Multiple distinct filter primitives stacked on one layer or group.
    Composite(Vec<FallbackReason>),
}

impl FallbackReason {
    /// Stable machine-readable reason code (for example `"dropShadow"` or
    /// `"blur+colorAdjust"`).
    pub fn code(&self) -> String {
        match self {
            Self::DropShadow => "dropShadow".to_owned(),
            Self::Blur => "blur".to_owned(),
            Self::Grain => "grain".to_owned(),
            Self::ColorAdjust => "colorAdjust".to_owned(),
            Self::SvgFilter => "svgFilter".to_owned(),
            Self::Composite(parts) => parts.iter().map(Self::code).collect::<Vec<_>>().join("+"),
        }
    }

    /// Plain human-readable description for export warning messages.
    pub fn label(&self) -> String {
        match self {
            Self::DropShadow => "drop shadow".to_owned(),
            Self::Blur => "blur".to_owned(),
            Self::Grain => "grain".to_owned(),
            Self::ColorAdjust => "color adjustment".to_owned(),
            Self::SvgFilter => "SVG filter".to_owned(),
            Self::Composite(parts) => parts.iter().map(Self::label).collect::<Vec<_>>().join(", "),
        }
    }
}

impl fmt::Display for FallbackReason {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(&self.label())
    }
}

/// Structured record of one content group that vector PDF export rasterized to
/// preserve an unsupported effect.
///
/// Returned in deterministic paint order across pages so Steps 5 to 7 (page
/// sets, CLI, HTTP, MCP and Studio) can report identical warnings without
/// changing this type.
#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct VectorPdfFallback {
    /// Zero-based page index in the exported PDF.
    pub page_index: usize,
    /// Source layer ID when attributable to an Assemblash layer.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub layer_id: Option<String>,
    /// SVG filter identifier that triggered the fallback.
    pub filter_id: String,
    /// Structured reason the content was rasterized.
    pub reason: FallbackReason,
}

impl VectorPdfFallback {
    /// One-based page number for human-readable warning messages.
    pub fn page_number(&self) -> usize {
        self.page_index + 1
    }

    /// Formats a deterministic, Simplified Technical English warning message.
    pub fn format_message(&self) -> String {
        let page = self.page_number();
        match &self.layer_id {
            Some(layer) => format!(
                "page {page}, layer {layer}: rasterized effect ({})",
                self.reason
            ),
            None => format!("page {page}: rasterized effect ({})", self.reason),
        }
    }
}

/// One colour stop in a direct-glyph gradient paint.
#[derive(Debug, Clone, PartialEq)]
pub struct VectorGradientStop {
    /// Stop offset in `[0.0, 1.0]`.
    pub offset: f32,
    /// Red channel `0..=255`.
    pub r: u8,
    /// Green channel `0..=255`.
    pub g: u8,
    /// Blue channel `0..=255`.
    pub b: u8,
    /// Stop opacity in `[0.0, 1.0]`.
    pub alpha: f32,
}

/// Paint for a styled-run or justified text glyph run.
#[derive(Debug, Clone, PartialEq)]
pub enum VectorPaint {
    /// Solid sRGB colour with straight alpha in `[0.0, 1.0]`.
    Solid {
        /// Red channel `0..=255`.
        r: u8,
        /// Green channel `0..=255`.
        g: u8,
        /// Blue channel `0..=255`.
        b: u8,
        /// Opacity in `[0.0, 1.0]`.
        alpha: f32,
    },
    /// Linear gradient in parent coordinate space.
    LinearGradient {
        /// Start X in gradient unit space.
        x1: f32,
        /// Start Y in gradient unit space.
        y1: f32,
        /// End X in gradient unit space.
        x2: f32,
        /// End Y in gradient unit space.
        y2: f32,
        /// Affine matrix `[sx, ky, kx, sy, tx, ty]` mapping gradient unit space
        /// into parent coordinate space.
        transform: [f32; 6],
        /// Gradient colour stops.
        stops: Vec<VectorGradientStop>,
    },
    /// Radial gradient in parent coordinate space.
    RadialGradient {
        /// Centre X in gradient unit space.
        cx: f32,
        /// Centre Y in gradient unit space.
        cy: f32,
        /// Radius in gradient unit space.
        r: f32,
        /// Focal X in gradient unit space.
        fx: f32,
        /// Focal Y in gradient unit space.
        fy: f32,
        /// Affine matrix `[sx, ky, kx, sy, tx, ty]` mapping gradient unit space
        /// into parent coordinate space.
        transform: [f32; 6],
        /// Gradient colour stops.
        stops: Vec<VectorGradientStop>,
    },
}

/// Stroke join style for direct-glyph text.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum VectorLineJoin {
    /// Miter join.
    Miter,
    /// Round join.
    Round,
    /// Bevel join.
    Bevel,
}

/// Stroke style for a styled-run or justified text glyph run.
#[derive(Debug, Clone, PartialEq)]
pub struct VectorStroke {
    /// Stroke paint.
    pub paint: VectorPaint,
    /// Stroke width in canvas user units.
    pub width: f32,
    /// Line join style.
    pub line_join: VectorLineJoin,
}

/// One positioned glyph inside a [`StyledGlyphRun`].
#[derive(Debug, Clone, PartialEq)]
pub struct StyledGlyph {
    /// Glyph ID within the run's font face.
    pub glyph_id: u32,
    /// Horizontal advance normalized by `font_size`.
    pub x_advance: f32,
    /// Horizontal placement offset normalized by `font_size`.
    pub x_offset: f32,
    /// Vertical placement offset normalized by `font_size` (PDF Y-up).
    pub y_offset: f32,
    /// UTF-8 byte range inside [`StyledGlyphRun::text`].
    pub text_range: Range<usize>,
}

/// One contiguous run of searchable glyphs sharing a font face, size, paint
/// and baseline origin.
#[derive(Debug, Clone)]
pub struct StyledGlyphRun {
    /// Hex SHA-256 of `font_bytes` for deterministic cross-page font caching.
    pub face_sha256: String,
    /// Exact font file bytes.
    pub font_bytes: Arc<Vec<u8>>,
    /// Face index inside a font collection.
    pub face_index: u32,
    /// Variable font axis settings (`(tag, value)`).
    pub variations: Vec<([u8; 4], f32)>,
    /// Font size in canvas user units.
    pub font_size: f32,
    /// Baseline origin X in the layer's parent coordinate space.
    pub origin_x: f32,
    /// Baseline origin Y in the layer's parent coordinate space.
    pub origin_y: f32,
    /// Logical UTF-8 text covered by `glyphs`.
    pub text: String,
    /// Positioned glyphs in visual order.
    pub glyphs: Vec<StyledGlyph>,
    /// Fill paint, if any.
    pub fill: Option<VectorPaint>,
    /// Stroke paint, if any.
    pub stroke: Option<VectorStroke>,
}

/// Direct searchable glyph overlay for one styled-run or justified text layer
/// (D54).
#[derive(Debug, Clone, Default)]
pub struct StyledTextOverlay {
    /// Ordered glyph runs belonging to this layer.
    pub runs: Vec<StyledGlyphRun>,
}

/// One prepared page for [`write_vector_pdf`].
#[derive(Debug, Clone, Copy)]
pub struct VectorPdfPage<'a> {
    /// Parsed SVG tree from `assemblash-renderer`.
    pub tree: &'a usvg::Tree,
    /// Physical trim width in PDF points.
    pub trim_w_pt: f32,
    /// Physical trim height in PDF points.
    pub trim_h_pt: f32,
    /// Optional print geometry (bleed boxes and vector crop marks).
    pub print: Option<PrintGeometry>,
    /// Direct glyph overlays keyed by placeholder SVG group ID.
    pub styled_overlays: &'a BTreeMap<String, StyledTextOverlay>,
}

impl<'a> VectorPdfPage<'a> {
    /// Builds a plain page sized 1:1 to `tree.size()` in PDF points.
    pub fn from_tree(
        tree: &'a usvg::Tree,
        styled_overlays: &'a BTreeMap<String, StyledTextOverlay>,
    ) -> Self {
        Self {
            tree,
            trim_w_pt: tree.size().width(),
            trim_h_pt: tree.size().height(),
            print: None,
            styled_overlays,
        }
    }

    /// Sets an explicit physical trim size in PDF points (for example A4, A3
    /// or Letter). Artwork fits uniformly and centres inside the trim box.
    pub fn with_trim_size(mut self, trim_w_pt: f32, trim_h_pt: f32) -> Self {
        self.trim_w_pt = trim_w_pt;
        self.trim_h_pt = trim_h_pt;
        self
    }

    /// Attaches print bleed boxes and vector crop marks.
    pub fn with_print(mut self, print: Option<PrintGeometry>) -> Self {
        self.print = print;
        self
    }
}

/// Output of [`write_vector_pdf`].
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct VectorPdfOutput {
    /// Complete deterministic PDF bytes.
    pub bytes: Vec<u8>,
    /// Structured raster fallback warnings in deterministic paint order.
    pub fallbacks: Vec<VectorPdfFallback>,
}

/// Writes one or more vector PDF pages into a deterministic PDF byte buffer.
///
/// All pages share one font subsetting cache so repeated fonts are embedded
/// once per PDF. Any validation or conversion failure returns `Err` before a
/// caller writes any bytes to disk, leaving no partial output file.
pub fn write_vector_pdf(
    pages: &[VectorPdfPage<'_>],
    options: VectorPdfOptions,
) -> Result<VectorPdfOutput, EncodeError> {
    check_positive("the fallback raster scale", options.fallback_scale)?;
    if pages.is_empty() {
        return Err(EncodeError::PageGeometry(
            "a vector PDF requires at least one page".to_owned(),
        ));
    }
    for (index, page) in pages.iter().enumerate() {
        validate_page_geometry(index, page)?;
    }

    let mut kdoc = new_document();
    let mut font_cache = KrillaFontCache::new();
    let mut raster = FallbackRaster::draw(options.max_fallback_pixels);
    let mut fallbacks = Vec::new();

    for (page_index, page) in pages.iter().enumerate() {
        fallbacks.extend(walk_page(
            &mut kdoc,
            page_index,
            page,
            options.fallback_scale,
            &mut font_cache,
            &mut raster,
        )?);
    }

    let bytes = kdoc.finish().map_err(|err| EncodeError::Encoder {
        format: "pdf",
        message: format!("{err:?}"),
    })?;

    Ok(VectorPdfOutput { bytes, fallbacks })
}

/// What [`check_vector_page`] found on one page.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct VectorPageCheck {
    /// The fallbacks that [`write_vector_pdf`] would report for this page, in
    /// the same order.
    pub fallbacks: Vec<VectorPdfFallback>,
    /// The pixels of the bitmap of each fallback.
    pub fallback_pixels: Vec<u64>,
}

/// Finds the raster fallbacks of one page and writes no PDF.
///
/// The page goes through the same walk as in [`write_vector_pdf`]. Only two
/// things are left out: the bitmap of a fallback, and the pixels of a PNG,
/// GIF or WebP image. So damaged image data is not found here.
///
/// One page has no pixel limit of its own, because the limit is for the whole
/// PDF: give the pixels of all pages to [`check_fallback_pixels`]. An error
/// is the error of [`write_vector_pdf`] for this page.
pub fn check_vector_page(
    page: &VectorPdfPage<'_>,
    page_index: usize,
    options: VectorPdfOptions,
) -> Result<VectorPageCheck, EncodeError> {
    check_positive("the fallback raster scale", options.fallback_scale)?;
    validate_page_geometry(page_index, page)?;
    let mut raster = FallbackRaster::check();
    // The document goes away without `finish`, so no font is subsetted.
    let fallbacks = walk_page(
        &mut new_document(),
        page_index,
        page,
        options.fallback_scale,
        &mut KrillaFontCache::new(),
        &mut raster,
    )?;
    Ok(VectorPageCheck {
        fallbacks,
        fallback_pixels: raster.into_pixels(),
    })
}

/// Refuses fallbacks that use more pixels together than
/// [`VectorPdfOptions::max_fallback_pixels`], as [`write_vector_pdf`] does.
///
/// `pixels` has the fallbacks of all pages, in page order.
pub fn check_fallback_pixels(
    pixels: impl IntoIterator<Item = u64>,
    options: VectorPdfOptions,
) -> Result<(), EncodeError> {
    let mut raster = FallbackRaster::draw(options.max_fallback_pixels);
    pixels
        .into_iter()
        .try_for_each(|pixels| raster.start(pixels).map(|_| ()))
}

fn new_document() -> KrillaDocument {
    let mut kdoc = KrillaDocument::new_with(SerializeSettings {
        compress_content_streams: true,
        xmp_metadata: false,
        enable_tagging: false,
        ..Default::default()
    });
    kdoc.set_metadata(Metadata::new().producer("Assemblash".to_owned()));
    kdoc
}

/// Puts one page into `kdoc`, and answers its fallbacks.
///
/// The writer and the check both use it, so they cannot find different
/// fallbacks. `raster` says what happens with a bitmap.
fn walk_page(
    kdoc: &mut KrillaDocument,
    page_index: usize,
    page: &VectorPdfPage<'_>,
    fallback_scale: f32,
    font_cache: &mut KrillaFontCache,
    raster: &mut FallbackRaster,
) -> Result<Vec<VectorPdfFallback>, EncodeError> {
    let layout = PageLayout::new(page.trim_w_pt, page.trim_h_pt, page.print);
    let mut settings = PageSettings::from_wh(layout.media_w, layout.media_h).ok_or_else(|| {
        EncodeError::PageGeometry(format!(
            "page {} media size {}x{} is not valid",
            page_index + 1,
            layout.media_w,
            layout.media_h
        ))
    })?;

    if let Some(print) = page.print {
        let [top, right, bottom, left] = print.bleed;
        let bleed_rect = Rect::from_xywh(
            MARK_ZONE_PT,
            MARK_ZONE_PT,
            left + layout.trim_w + right,
            top + layout.trim_h + bottom,
        );
        let trim_rect = Rect::from_xywh(layout.trim_x, layout.trim_y, layout.trim_w, layout.trim_h);
        settings = settings.with_bleed_box(bleed_rect).with_trim_box(trim_rect);
    }

    let mut kpage = kdoc.start_page_with(settings);
    let mut surface = kpage.surface();

    let src_w = page.tree.size().width();
    let src_h = page.tree.size().height();
    let (scale, offset_x, offset_y, needs_padding) =
        fit_artwork(src_w, src_h, layout.trim_w, layout.trim_h);

    if needs_padding {
        if let Some(pad_path) =
            rect_to_clip_path(layout.trim_x, layout.trim_y, layout.trim_w, layout.trim_h)
        {
            surface.set_fill(Some(Fill {
                paint: rgb::Color::new(255, 255, 255).into(),
                opacity: NormalizedF32::ONE,
                rule: FillRule::NonZero,
            }));
            surface.set_stroke(None);
            surface.draw_path(&pad_path);
        }
    }

    surface.push_transform(&Transform::from_row(
        scale,
        0.0,
        0.0,
        scale,
        layout.trim_x + offset_x,
        layout.trim_y + offset_y,
    ));
    let page_fallbacks = draw_usvg_tree(
        page.tree,
        page_index,
        fallback_scale,
        page.styled_overlays,
        &mut surface,
        font_cache,
        raster,
    );
    surface.pop();
    let page_fallbacks = page_fallbacks?;

    if let Some(print) = page.print {
        draw_crop_marks(&mut surface, &layout, print);
    }

    surface.finish();
    kpage.finish();
    Ok(page_fallbacks)
}

/// Inflates all zlib-compressed PDF streams in `pdf` and returns the ones that
/// decode as UTF-8 text (such as page content streams). Intended for tests that
/// inspect vector drawing operators (for example crop marks).
pub fn inflate_text_streams(pdf: &[u8]) -> Vec<String> {
    let mut out = Vec::new();
    let mut pos = 0;
    let marker = b"stream\n";
    let end_marker = b"\nendstream";
    while pos < pdf.len() {
        let Some(rel) = pdf[pos..]
            .windows(marker.len())
            .position(|window| window == marker)
        else {
            break;
        };
        let start = pos + rel + marker.len();
        let Some(end_rel) = pdf[start..]
            .windows(end_marker.len())
            .position(|window| window == end_marker)
        else {
            break;
        };
        let raw = &pdf[start..start + end_rel];
        if let Ok(decoded) = miniz_oxide::inflate::decompress_to_vec_zlib(raw) {
            if let Ok(text) = String::from_utf8(decoded) {
                out.push(text);
            }
        }
        pos = start + end_rel + end_marker.len();
    }
    out
}

/// Top-down page layout in PDF points (matching `krilla`'s surface space).
#[derive(Debug, Clone, Copy)]
struct PageLayout {
    media_w: f32,
    media_h: f32,
    trim_x: f32,
    trim_y: f32,
    trim_w: f32,
    trim_h: f32,
}

impl PageLayout {
    fn new(trim_w: f32, trim_h: f32, print: Option<PrintGeometry>) -> Self {
        match print {
            None => Self {
                media_w: trim_w,
                media_h: trim_h,
                trim_x: 0.0,
                trim_y: 0.0,
                trim_w,
                trim_h,
            },
            Some(print) => {
                let [top, right, bottom, left] = print.bleed;
                Self {
                    media_w: MARK_ZONE_PT + left + trim_w + right + MARK_ZONE_PT,
                    media_h: MARK_ZONE_PT + top + trim_h + bottom + MARK_ZONE_PT,
                    trim_x: MARK_ZONE_PT + left,
                    trim_y: MARK_ZONE_PT + top,
                    trim_w,
                    trim_h,
                }
            }
        }
    }
}

fn fit_artwork(src_w: f32, src_h: f32, trim_w: f32, trim_h: f32) -> (f32, f32, f32, bool) {
    if (trim_w - src_w).abs() < 1e-4 && (trim_h - src_h).abs() < 1e-4 {
        return (1.0, 0.0, 0.0, false);
    }
    let scale = (trim_w / src_w).min(trim_h / src_h);
    let drawn_w = src_w * scale;
    let drawn_h = src_h * scale;
    let offset_x = (trim_w - drawn_w) / 2.0;
    let offset_y = (trim_h - drawn_h) / 2.0;
    let needs_padding = offset_x.abs() > 1e-4 || offset_y.abs() > 1e-4;
    (scale, offset_x, offset_y, needs_padding)
}

/// Draws the eight hairline vector crop marks outside the bleed area, at the
/// exact coordinates `pdf.rs` uses.
fn draw_crop_marks(surface: &mut Surface<'_>, layout: &PageLayout, print: PrintGeometry) {
    let [top, right, bottom, left] = print.bleed;
    let length = MARK_ZONE_PT - 2.0;
    let x0 = layout.trim_x;
    let y0 = layout.trim_y;
    let x1 = layout.trim_x + layout.trim_w;
    let y1 = layout.trim_y + layout.trim_h;

    let segments = [
        // Top-left corner.
        (x0 - left, y0, x0 - left - length, y0),
        (x0, y0 - top, x0, y0 - top - length),
        // Top-right corner.
        (x1 + right, y0, x1 + right + length, y0),
        (x1, y0 - top, x1, y0 - top - length),
        // Bottom-left corner.
        (x0 - left, y1, x0 - left - length, y1),
        (x0, y1 + bottom, x0, y1 + bottom + length),
        // Bottom-right corner.
        (x1 + right, y1, x1 + right + length, y1),
        (x1, y1 + bottom, x1, y1 + bottom + length),
    ];

    let mut pb = PathBuilder::new();
    for (ax, ay, bx, by) in segments {
        pb.move_to(ax, ay);
        pb.line_to(bx, by);
    }
    if let Some(path) = pb.finish() {
        surface.set_fill(None);
        surface.set_stroke(Some(Stroke {
            paint: luma::Color::new(0).into(),
            width: CROP_MARK_WIDTH_PT,
            miter_limit: 4.0,
            line_cap: LineCap::Butt,
            line_join: LineJoin::Miter,
            opacity: NormalizedF32::ONE,
            dash: None,
        }));
        surface.draw_path(&path);
    }
}

fn check_positive(name: &str, value: f32) -> Result<(), EncodeError> {
    if value.is_finite() && value > 0.0 {
        Ok(())
    } else {
        Err(EncodeError::PageGeometry(format!(
            "{name} must be a finite value greater than zero, not {value}"
        )))
    }
}

fn check_non_negative(name: &str, value: f32) -> Result<(), EncodeError> {
    if value.is_finite() && value >= 0.0 {
        Ok(())
    } else {
        Err(EncodeError::PageGeometry(format!(
            "{name} must be a finite value of zero or more, not {value}"
        )))
    }
}

fn validate_page_geometry(index: usize, page: &VectorPdfPage<'_>) -> Result<(), EncodeError> {
    let page_num = index + 1;
    check_positive(&format!("page {page_num} trim width"), page.trim_w_pt)?;
    check_positive(&format!("page {page_num} trim height"), page.trim_h_pt)?;
    check_positive(
        &format!("page {page_num} source width"),
        page.tree.size().width(),
    )?;
    check_positive(
        &format!("page {page_num} source height"),
        page.tree.size().height(),
    )?;
    if let Some(print) = page.print {
        for (side, value) in ["top", "right", "bottom", "left"].iter().zip(print.bleed) {
            check_non_negative(&format!("page {page_num} {side} bleed"), value)?;
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::walk::decode_layer_id_from_filter_id;
    use super::*;

    fn find(haystack: &[u8], needle: &[u8]) -> Option<usize> {
        haystack
            .windows(needle.len())
            .position(|window| window == needle)
    }

    fn parse_svg(svg: &str) -> usvg::Tree {
        usvg::Tree::from_str(svg, &usvg::Options::default()).unwrap()
    }

    #[test]
    fn vector_page_is_deterministic_and_free_of_clock_metadata() {
        let svg = r##"<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120" viewBox="0 0 200 120">
            <rect x="0" y="0" width="200" height="120" fill="#ffffff"/>
            <path d="M 20 20 L 180 20 C 180 80 120 100 20 100 Z" fill="#1d4ed8" stroke="#111827" stroke-width="2"/>
        </svg>"##;
        let tree = parse_svg(svg);
        let overlays = BTreeMap::new();
        let page = VectorPdfPage::from_tree(&tree, &overlays);

        let first = write_vector_pdf(&[page], VectorPdfOptions::default()).unwrap();
        let second = write_vector_pdf(&[page], VectorPdfOptions::default()).unwrap();

        assert_eq!(first.bytes, second.bytes);
        assert!(first.fallbacks.is_empty());
        assert!(first.bytes.starts_with(b"%PDF-1.7"));
        for forbidden in [
            &b"CreationDate"[..],
            b"ModDate",
            b"xmpmeta",
            b"http://ns.adobe.com/xap",
        ] {
            assert!(
                find(&first.bytes, forbidden).is_none(),
                "found forbidden metadata {:?}",
                std::str::from_utf8(forbidden)
            );
        }
        assert!(find(&first.bytes, b"/Producer(Assemblash)").is_some());
    }

    #[test]
    fn bad_geometry_and_empty_pages_are_refused() {
        let svg = r##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="80" viewBox="0 0 100 80">
            <rect x="0" y="0" width="100" height="80" fill="#ffffff"/>
        </svg>"##;
        let tree = parse_svg(svg);
        let overlays = BTreeMap::new();

        assert!(matches!(
            write_vector_pdf(&[], VectorPdfOptions::default()),
            Err(EncodeError::PageGeometry(_))
        ));
        assert!(matches!(
            write_vector_pdf(
                &[VectorPdfPage::from_tree(&tree, &overlays)],
                VectorPdfOptions {
                    fallback_scale: 0.0,
                    ..VectorPdfOptions::default()
                }
            ),
            Err(EncodeError::PageGeometry(_))
        ));
        assert!(matches!(
            write_vector_pdf(
                &[VectorPdfPage::from_tree(&tree, &overlays).with_trim_size(-10.0, 80.0)],
                VectorPdfOptions::default()
            ),
            Err(EncodeError::PageGeometry(_))
        ));
        assert!(matches!(
            write_vector_pdf(
                &[VectorPdfPage::from_tree(&tree, &overlays)
                    .with_print(Some(PrintGeometry::uniform(-1.0)))],
                VectorPdfOptions::default()
            ),
            Err(EncodeError::PageGeometry(_))
        ));
    }

    #[test]
    fn filter_id_decoding_unescapes_layer_ids() {
        assert_eq!(
            decode_layer_id_from_filter_id("fx-layer_shadow_1").as_deref(),
            Some("layer_shadow_1")
        );
        assert_eq!(
            decode_layer_id_from_filter_id("fx-layer~20with~2Fslash").as_deref(),
            Some("layer with/slash")
        );
        assert_eq!(decode_layer_id_from_filter_id("custom-filter"), None);
    }

    #[test]
    fn fallback_reason_codes_and_messages_are_stable() {
        let composite =
            FallbackReason::Composite(vec![FallbackReason::DropShadow, FallbackReason::Blur]);
        assert_eq!(composite.code(), "dropShadow+blur");
        assert_eq!(composite.label(), "drop shadow, blur");

        let fb = VectorPdfFallback {
            page_index: 0,
            layer_id: Some("layer_card".to_owned()),
            filter_id: "fx-layer_card".to_owned(),
            reason: FallbackReason::DropShadow,
        };
        assert_eq!(fb.page_number(), 1);
        assert_eq!(
            fb.format_message(),
            "page 1, layer layer_card: rasterized effect (drop shadow)"
        );
    }

    #[test]
    fn print_geometry_sets_media_bleed_trim_boxes_and_crop_marks() {
        let svg = r##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 100 50">
            <rect x="0" y="0" width="100" height="50" fill="#dbeafe"/>
        </svg>"##;
        let tree = parse_svg(svg);
        let overlays = BTreeMap::new();
        let page = VectorPdfPage::from_tree(&tree, &overlays)
            .with_print(Some(PrintGeometry::uniform(9.0)));

        let out = write_vector_pdf(&[page], VectorPdfOptions::default()).unwrap();
        assert!(out.fallbacks.is_empty());
        // MediaBox: 18 + 9 + 100 + 9 + 18 = 154, 18 + 9 + 50 + 9 + 18 = 104.
        assert!(find(&out.bytes, b"/MediaBox[0 0 154 104]").is_some());
        assert!(find(&out.bytes, b"/BleedBox[18 18 136 86]").is_some());
        assert!(find(&out.bytes, b"/TrimBox[27 27 127 77]").is_some());
    }

    #[test]
    fn unequal_bleeds_match_raster_pdf_boxes() {
        let svg = r##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 100 50">
            <rect x="0" y="0" width="100" height="50" fill="#dbeafe"/>
        </svg>"##;
        let tree = parse_svg(svg);
        let overlays = BTreeMap::new();
        let print = PrintGeometry {
            // top, right, bottom, left — same test case as pdf.rs
            bleed: [10.0, 6.0, 4.0, 2.5],
        };
        let page = VectorPdfPage::from_tree(&tree, &overlays).with_print(Some(print));
        let out = write_vector_pdf(&[page], VectorPdfOptions::default()).unwrap();
        assert!(out.fallbacks.is_empty());
        // Width: 18 + 2.5 + 100 + 6 + 18 = 144.5; Height: 18 + 4 + 50 + 10 + 18 = 100.
        // PDF y goes up: TrimBox [20.5 22 120.5 72], BleedBox [18 18 126.5 82].
        let text = String::from_utf8_lossy(&out.bytes);
        assert!(
            find(&out.bytes, b"/MediaBox[0 0 144.5 100]").is_some(),
            "unexpected MediaBox in {text}"
        );
        assert!(
            find(&out.bytes, b"/BleedBox[18 18 126.5 82]").is_some(),
            "unexpected BleedBox in {text}"
        );
        assert!(
            find(&out.bytes, b"/TrimBox[20.5 22 120.5 72]").is_some(),
            "unexpected TrimBox in {text}"
        );
    }

    #[test]
    fn corrupt_embedded_image_and_invalid_styled_font_return_error() {
        // Valid 1x1 PNG header + IHDR chunk followed by a corrupt IDAT body:
        // `usvg` reads the header dimensions and emits `Node::Image(PNG)`,
        // then `krilla` refuses the corrupt stream during vector PDF conversion.
        let corrupt_png_b64 =
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQ==";
        let bad_png_svg = format!(
            r##"<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
            <image x="0" y="0" width="40" height="40" href="data:image/png;base64,{corrupt_png_b64}"/>
        </svg>"##
        );
        let tree = parse_svg(&bad_png_svg);
        let overlays = BTreeMap::new();
        let err = write_vector_pdf(
            &[VectorPdfPage::from_tree(&tree, &overlays)],
            VectorPdfOptions::default(),
        )
        .unwrap_err();
        assert!(matches!(err, EncodeError::Encoder { format: "pdf", .. }));

        // Invalid font bytes in a StyledGlyphRun must fail with EncodeError.
        let styled_svg = r##"<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
            <g id="assemblash-styled-layer_1"><rect x="0" y="0" width="10" height="10" fill="#000000"/></g>
        </svg>"##;
        let styled_tree = parse_svg(styled_svg);
        let mut bad_overlays = BTreeMap::new();
        bad_overlays.insert(
            "assemblash-styled-layer_1".to_owned(),
            StyledTextOverlay {
                runs: vec![StyledGlyphRun {
                    face_sha256: "0".repeat(64),
                    font_bytes: Arc::new(b"not a valid font file".to_vec()),
                    face_index: 0,
                    variations: Vec::new(),
                    font_size: 12.0,
                    origin_x: 0.0,
                    origin_y: 12.0,
                    text: "A".to_owned(),
                    glyphs: vec![StyledGlyph {
                        glyph_id: 1,
                        x_advance: 0.5,
                        x_offset: 0.0,
                        y_offset: 0.0,
                        text_range: 0..1,
                    }],
                    fill: Some(VectorPaint::Solid {
                        r: 0,
                        g: 0,
                        b: 0,
                        alpha: 1.0,
                    }),
                    stroke: None,
                }],
            },
        );
        let err = write_vector_pdf(
            &[VectorPdfPage::from_tree(&styled_tree, &bad_overlays)],
            VectorPdfOptions::default(),
        )
        .unwrap_err();
        assert!(matches!(err, EncodeError::Encoder { format: "pdf", .. }));
    }
}
