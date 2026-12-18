//! Direct searchable glyph runs for styled-run and justified text layers in
//! vector PDF export (D54).
//!
//! Converts an already shaped [`TextLayerLayout`] into self-contained glyph
//! runs with exact canvas positions, cluster text ranges, variable font axis
//! settings, fills, gradients and strokes — without altering `doc_to_svg`.

use std::ops::Range;
use std::sync::Arc;

use assemblash_core::{Color, GradientStop, Layer, TextLayer};

use crate::svg::{ensure_finite_gradient_geometry, gradient_direction, invalid_gradient_geometry};
use crate::{RenderError, TextLayerLayout};

/// One colour stop in a direct-glyph gradient paint.
#[derive(Debug, Clone, PartialEq)]
pub struct StyledTextGradientStop {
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

/// Paint resolved for a direct-glyph text run.
#[derive(Debug, Clone, PartialEq)]
pub enum StyledTextPaint {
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
        stops: Vec<StyledTextGradientStop>,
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
        stops: Vec<StyledTextGradientStop>,
    },
}

/// Stroke resolved for a direct-glyph text run.
#[derive(Debug, Clone, PartialEq)]
pub struct StyledTextStroke {
    /// Stroke paint.
    pub paint: StyledTextPaint,
    /// Stroke width in canvas user units.
    pub width: f32,
}

/// One positioned glyph inside a [`StyledTextRunData`].
#[derive(Debug, Clone, PartialEq)]
pub struct StyledTextGlyphData {
    /// Glyph ID within the selected face.
    pub glyph_id: u32,
    /// Horizontal advance normalized by `font_size`.
    pub x_advance: f32,
    /// Horizontal offset normalized by `font_size`.
    pub x_offset: f32,
    /// Vertical offset normalized by `font_size` (PDF Y-up).
    pub y_offset: f32,
    /// UTF-8 byte range inside [`StyledTextRunData::text`].
    pub text_range: Range<usize>,
}

/// One contiguous run of searchable glyphs sharing a face, size, paint and
/// baseline.
#[derive(Debug, Clone)]
pub struct StyledTextRunData {
    /// Content SHA-256 hex digest of `font_bytes`.
    pub face_sha256: String,
    /// Exact font bytes.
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
    pub glyphs: Vec<StyledTextGlyphData>,
    /// Fill paint, if any.
    pub fill: Option<StyledTextPaint>,
    /// Stroke style, if any.
    pub stroke: Option<StyledTextStroke>,
}

/// Searchable glyph data for one styled-run or justified text layer.
#[derive(Debug, Clone, Default)]
pub struct StyledTextLayerData {
    /// Ordered glyph runs in deterministic paint order.
    pub runs: Vec<StyledTextRunData>,
}

fn convert_stops(stops: &[GradientStop]) -> Result<Vec<StyledTextGradientStop>, RenderError> {
    let mut out = Vec::with_capacity(stops.len());
    for stop in stops {
        let [r, g, b, a] = stop
            .color
            .to_rgba()
            .ok_or_else(|| RenderError::InvalidColor(stop.color.as_str().to_owned()))?;
        let alpha = (f64::from(a) / 255.0 * stop.alpha) as f32;
        out.push(StyledTextGradientStop {
            offset: stop.offset as f32,
            r,
            g,
            b,
            alpha,
        });
    }
    Ok(out)
}

fn resolve_paint(
    paint: &Color,
    layer: &Layer,
    layout: &TextLayerLayout,
) -> Result<StyledTextPaint, RenderError> {
    let bounds_transform = match layout.emission.metric_bounds {
        Some(bounds) => [
            bounds.width(),
            0.0,
            0.0,
            bounds.height(),
            bounds.x(),
            bounds.y(),
        ],
        None => [1.0, 0.0, 0.0, 1.0, 0.0, 0.0],
    };

    match paint {
        Color::Solid(solid) => {
            let [r, g, b, a] = solid
                .to_rgba()
                .ok_or_else(|| RenderError::InvalidColor(solid.as_str().to_owned()))?;
            Ok(StyledTextPaint::Solid {
                r,
                g,
                b,
                alpha: f32::from(a) / 255.0,
            })
        }
        Color::Linear(linear) => {
            let (cos, sin) = gradient_direction(linear.angle)
                .ok_or_else(|| invalid_gradient_geometry(Some(&layer.id)))?;
            let (dx, dy) = (cos / 2.0, sin / 2.0);
            Ok(StyledTextPaint::LinearGradient {
                x1: (0.5 - dx) as f32,
                y1: (0.5 - dy) as f32,
                x2: (0.5 + dx) as f32,
                y2: (0.5 + dy) as f32,
                transform: bounds_transform,
                stops: convert_stops(&linear.stops)?,
            })
        }
        Color::Radial(radial) => {
            ensure_finite_gradient_geometry(
                Some(&layer.id),
                &[radial.center.x, radial.center.y, radial.radius],
            )?;
            Ok(StyledTextPaint::RadialGradient {
                cx: radial.center.x as f32,
                cy: radial.center.y as f32,
                r: radial.radius as f32,
                fx: radial.center.x as f32,
                fy: radial.center.y as f32,
                transform: bounds_transform,
                stops: convert_stops(&radial.stops)?,
            })
        }
        Color::Other(_) => Err(RenderError::UnsupportedGradient {
            layer: Some(layer.id.clone()),
            kind: paint.kind_name().to_owned(),
        }),
    }
}

/// Builds direct searchable glyph runs from a styled-run or justified
/// [`TextLayerLayout`].
pub(crate) fn build_styled_text_data(
    layer: &Layer,
    text: &TextLayer,
    layout: &TextLayerLayout,
) -> Result<StyledTextLayerData, RenderError> {
    let layer_stroke = match &text.stroke {
        Some(stroke) if stroke.width > 0.0 => Some(StyledTextStroke {
            paint: resolve_paint(&stroke.color, layer, layout)?,
            width: stroke.width as f32,
        }),
        _ => None,
    };

    let mut runs = Vec::new();
    let glyphs = &layout.glyphs;
    let mut idx = 0;

    while idx < glyphs.len() {
        let first = &glyphs[idx];
        let mut end = idx + 1;
        while end < glyphs.len() {
            let g = &glyphs[end];
            let same_run = g.line_index == first.line_index
                && g.paint_span == first.paint_span
                && g.ltr == first.ltr
                && g.font_size.to_bits() == first.font_size.to_bits()
                && g.face.sha256() == first.face.sha256()
                && g.face.index() == first.face.index()
                && g.coordinates == first.coordinates;
            if same_run {
                end += 1;
            } else {
                break;
            }
        }

        let slice = &glyphs[idx..end];
        idx = end;

        let fill = match &first.paint {
            Some(color) => Some(resolve_paint(color, layer, layout)?),
            None => None,
        };
        if fill.is_none() && layer_stroke.is_none() {
            continue;
        }

        let line = &layout.emission.lines[first.line_index];
        let baseline_y = line.span.ty + line.dy;

        let mut positions: Vec<(f32, f32)> = Vec::with_capacity(slice.len());
        for g in slice {
            let [_, _, cluster, offset_x, offset_y, scale] = g.placement;
            let gx = line.span.tx + cluster + offset_x * scale;
            let gy = baseline_y + offset_y * scale;
            positions.push((gx, gy));
        }

        let origin_x = positions[0].0;
        let origin_y = baseline_y;

        // Collect unique clusters within this run in visual order, then build
        // the logical UTF-8 string (reversed for RTL runs so cluster ranges
        // decrease cleanly, matching krilla's RTL handling).
        let mut visual_clusters: Vec<(usize, &str)> = Vec::new();
        let mut glyph_cluster_idx: Vec<usize> = Vec::with_capacity(slice.len());
        for g in slice {
            if let Some((last_cid, _)) = visual_clusters.last() {
                if *last_cid == g.cluster_id {
                    glyph_cluster_idx.push(visual_clusters.len() - 1);
                    continue;
                }
            }
            glyph_cluster_idx.push(visual_clusters.len());
            visual_clusters.push((g.cluster_id, g.cluster_text.as_str()));
        }

        let mut run_text = String::new();
        let mut cluster_ranges: Vec<Range<usize>> = vec![0..0; visual_clusters.len()];
        if !first.ltr && visual_clusters.len() > 1 {
            for (ci, (_, txt)) in visual_clusters.iter().enumerate().rev() {
                let start = run_text.len();
                run_text.push_str(txt);
                cluster_ranges[ci] = start..run_text.len();
            }
        } else {
            for (ci, (_, txt)) in visual_clusters.iter().enumerate() {
                let start = run_text.len();
                run_text.push_str(txt);
                cluster_ranges[ci] = start..run_text.len();
            }
        }

        let font_size = first.font_size;
        let mut run_glyphs = Vec::with_capacity(slice.len());
        let mut pen_x = 0.0_f32;
        for (k, g) in slice.iter().enumerate() {
            let (gx, gy) = positions[k];
            let local_x = gx - origin_x;
            let local_y = gy - origin_y;
            let x_offset = (local_x - pen_x) / font_size;
            let y_offset = -local_y / font_size;
            let next_pen = if k + 1 < slice.len() {
                let nx = positions[k + 1].0 - origin_x;
                if nx > pen_x {
                    nx
                } else {
                    pen_x
                }
            } else {
                let nom = if g.units_per_em > 0.0 {
                    (g.source_advance as f32) * (font_size / g.units_per_em)
                } else {
                    0.0
                };
                pen_x + nom.max(0.0)
            };
            let x_advance = (next_pen - pen_x) / font_size;
            pen_x = next_pen;

            let range = cluster_ranges[glyph_cluster_idx[k]].clone();
            run_glyphs.push(StyledTextGlyphData {
                glyph_id: g.glyph_id,
                x_advance,
                x_offset,
                y_offset,
                text_range: range,
            });
        }

        runs.push(StyledTextRunData {
            face_sha256: first.face.sha256().to_owned(),
            font_bytes: Arc::new(first.face.bytes().to_vec()),
            face_index: first.face.index(),
            variations: first.variation_settings.clone(),
            font_size,
            origin_x,
            origin_y,
            text: run_text,
            glyphs: run_glyphs,
            fill,
            stroke: layer_stroke.clone(),
        });
    }

    Ok(StyledTextLayerData { runs })
}
