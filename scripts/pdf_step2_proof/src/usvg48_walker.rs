//! Route (b) prototype: safe, zero-`unsafe` walk from `resvg::usvg` (0.48.1) to `krilla` (0.8.2).
//!
//! Improvements over `krilla-svg 0.8.1`:
//! - Uses `resvg 0.48.1` / `usvg 0.48.1` / `fontdb 0.24.0` / `skrifa 0.44.0` directly (no 0.47 duplicate).
//! - Zero `unsafe` code and zero `Arc::make_mut` cloning of `fontdb::Database`.
//! - Deterministic fixed `filter_scale` independent of `surface.cur_transform()`.
//! - Preserves `group.blend_mode()` when drawing rasterized filter fallback images.
//! - Records structured `FallbackWarning` entries `(page, layer_id, filter_id, reason)` in paint order.

use std::collections::BTreeMap;
use std::sync::Arc;

use krilla::blend::BlendMode;
use krilla::color::{luma, rgb};
use krilla::geom::{Path, PathBuilder, Point, Rect, Size, Transform};
use krilla::image::Image;
use krilla::mask::{Mask, MaskType};
use krilla::num::NormalizedF32;
use krilla::paint::{
    Fill, FillRule, LineCap, LineJoin, LinearGradient, Paint, Pattern, RadialGradient,
    SpreadMethod, Stop, Stroke, StrokeDash,
};
use krilla::stream::StreamBuilder;
use krilla::surface::Surface;
use krilla::text::{Font, GlyphId, KrillaGlyph};
use resvg::tiny_skia;
use resvg::usvg::{self, fontdb, FontOpticalSizing, FontVariation, ImageKind, Node, Opacity, PaintOrder};
use serde::Serialize;
use skrifa::{FontRef, MetadataProvider};

/// Maximum fallback bitmap dimension per side to bound memory deterministically.
pub const MAX_FALLBACK_SIDE_PX: f32 = 5000.0;

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct FallbackWarning {
    pub page: usize,
    pub layer_id: Option<String>,
    pub filter_id: String,
    pub reason: String,
}

#[derive(Debug, Clone, Copy)]
pub struct WalkSettings {
    pub embed_text: bool,
    pub filter_scale: f32,
}

impl Default for WalkSettings {
    fn default() -> Self {
        Self {
            embed_text: true,
            filter_scale: 2.0,
        }
    }
}

/// Draw a `usvg 0.48` tree onto a `krilla 0.8.2` surface, returning any fallback warnings
/// recorded in deterministic paint order.
pub fn draw_usvg_tree(
    tree: &usvg::Tree,
    size: Size,
    page_index: usize,
    settings: WalkSettings,
    surface: &mut Surface,
    font_cache: &mut KrillaFontCache,
) -> Vec<FallbackWarning> {
    let mut ctx = WalkContext {
        db: tree.fontdb(),
        font_cache,
        settings,
        page_index,
        warnings: Vec::new(),
    };

    let old_fill = surface.get_fill().cloned();
    let old_stroke = surface.get_stroke().cloned();

    let scale_x = size.width() / tree.size().width();
    let scale_y = size.height() / tree.size().height();
    surface.push_transform(&Transform::from_scale(scale_x, scale_y));
    if let Some(clip) = rect_to_clip_path(0.0, 0.0, tree.size().width(), tree.size().height()) {
        surface.push_clip_path(&clip, &FillRule::NonZero);
        render_group(tree.root(), surface, &mut ctx);
        surface.pop();
    } else {
        render_group(tree.root(), surface, &mut ctx);
    }
    surface.pop();

    surface.set_fill(old_fill);
    surface.set_stroke(old_stroke);

    ctx.warnings
}

/// Cross-page cache of `krilla::text::Font` objects backed by safe `Arc<Vec<u8>>` copies
/// keyed by `(fontdb::ID, variation coords)`. Avoids `unsafe` and avoids cloning `fontdb::Database`.
#[derive(Default)]
pub struct KrillaFontCache {
    raw_faces: BTreeMap<fontdb::ID, Option<(Arc<Vec<u8>>, u32)>>,
    supported_axes: BTreeMap<fontdb::ID, Vec<[u8; 4]>>,
    fonts: BTreeMap<(fontdb::ID, Vec<([u8; 4], u32)>), Option<Font>>,
}

impl KrillaFontCache {
    pub fn new() -> Self {
        Self::default()
    }

    fn retrieve(
        &mut self,
        db: &fontdb::Database,
        span: &usvg::layout::Span,
        id: fontdb::ID,
    ) -> Option<Font> {
        let variations = self.resolve_variations(db, span, id);
        let key: Vec<([u8; 4], u32)> = variations
            .iter()
            .map(|v| (v.tag, v.value.to_bits()))
            .collect();

        if let Some(cached) = self.fonts.get(&(id, key.clone())) {
            return cached.clone();
        }

        let face = self.raw_faces.entry(id).or_insert_with(|| {
            db.with_face_data(id, |bytes, index| (Arc::new(bytes.to_vec()), index))
        });

        let font = if let Some((data, index)) = face.clone() {
            if variations.is_empty() {
                Font::new(data.into(), index)
            } else {
                let coords: Vec<_> = variations
                    .iter()
                    .map(|v| (krilla::text::Tag::new(&v.tag), v.value))
                    .collect();
                Font::new_variable(data.into(), index, &coords)
            }
        } else {
            None
        };

        self.fonts.insert((id, key), font.clone());
        font
    }

    fn glyph_advance(&self, id: fontdb::ID, gid: u32) -> f32 {
        let Some(Some((data, index))) = self.raw_faces.get(&id) else {
            return 0.0;
        };
        let Ok(fref) = FontRef::from_index(data, *index) else {
            return 0.0;
        };
        fref.glyph_metrics(
            skrifa::prelude::Size::unscaled(),
            skrifa::prelude::LocationRef::default(),
        )
        .advance_width(skrifa::GlyphId::new(gid))
        .unwrap_or(0.0)
    }

    fn resolve_variations(
        &mut self,
        db: &fontdb::Database,
        span: &usvg::layout::Span,
        id: fontdb::ID,
    ) -> Vec<FontVariation> {
        let axes = self.supported_axes.entry(id).or_insert_with(|| {
            db.with_face_data(id, |data, index| {
                FontRef::from_index(data, index)
                    .into_iter()
                    .flat_map(|font| font.axes().iter())
                    .map(|axis| axis.tag().to_be_bytes())
                    .collect()
            })
            .unwrap_or_default()
        });

        let mut variations: Vec<FontVariation> = span
            .variations
            .iter()
            .filter(|v| axes.contains(&v.tag))
            .copied()
            .collect();

        const OPSZ: [u8; 4] = *b"opsz";
        if span.font_optical_sizing == FontOpticalSizing::Auto
            && axes.contains(&OPSZ)
            && !variations.iter().any(|v| v.tag == OPSZ)
        {
            variations.push(FontVariation {
                tag: OPSZ,
                value: span.font_size.get(),
            });
        }

        variations
    }
}

struct WalkContext<'a> {
    db: &'a fontdb::Database,
    font_cache: &'a mut KrillaFontCache,
    settings: WalkSettings,
    page_index: usize,
    warnings: Vec<FallbackWarning>,
}

fn render_group(group: &usvg::Group, surface: &mut Surface, ctx: &mut WalkContext) {
    if !group.filters().is_empty() {
        render_filtered_group(group, surface, ctx);
        return;
    }

    let mut pop_count = 0u16;

    surface.push_transform(&usvg_to_krilla_transform(group.transform()));
    pop_count += 1;

    if let Some(clip_path) = group.clip_path() {
        pop_count += render_clip_path(group, clip_path, surface, ctx);
    }

    if let Some(mask) = group.mask() {
        pop_count += render_mask(mask, surface, ctx);
    }

    surface.push_blend_mode(convert_blend_mode(group.blend_mode()));
    surface.push_opacity(NormalizedF32::new(group.opacity().get()).unwrap_or(NormalizedF32::ONE));
    pop_count += 2;

    let should_isolate = group.isolate()
        || group.opacity() != Opacity::ONE
        || group.mask().is_some()
        || group.blend_mode() != usvg::BlendMode::Normal;

    if should_isolate {
        surface.push_isolated();
        pop_count += 1;
    }

    for child in group.children() {
        render_node(child, surface, ctx);
    }

    for _ in 0..pop_count {
        surface.pop();
    }
}

fn render_node(node: &Node, surface: &mut Surface, ctx: &mut WalkContext) {
    match node {
        Node::Group(g) => render_group(g, surface, ctx),
        Node::Path(p) => render_path(p, surface, ctx),
        Node::Image(i) => {
            render_image(i, surface, ctx);
        }
        Node::Text(t) => render_text(t, surface, ctx),
    }
}

/// Decode `svg_id` escaping (`~XX`) and strip Assemblash's `fx-` prefix to recover the source `LayerId`.
pub fn decode_layer_id_from_filter_id(filter_id: &str) -> Option<String> {
    let raw = filter_id.strip_prefix("fx-")?;
    let bytes = raw.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'~' && i + 2 < bytes.len() {
            if let Ok(hex_str) = std::str::from_utf8(&bytes[i + 1..i + 3]) {
                if let Ok(b) = u8::from_str_radix(hex_str, 16) {
                    out.push(b);
                    i += 3;
                    continue;
                }
            }
        }
        out.push(bytes[i]);
        i += 1;
    }
    String::from_utf8(out).ok()
}

/// Classify a `usvg::filter::Filter` into a stable, deterministic reason string.
fn classify_filter_reason(filters: &[Arc<usvg::filter::Filter>]) -> String {
    let mut kinds: Vec<&'static str> = Vec::new();
    for filter in filters {
        for prim in filter.primitives() {
            let label = match prim.kind() {
                usvg::filter::Kind::DropShadow(_) => "dropShadow",
                usvg::filter::Kind::GaussianBlur(_) => "blur",
                usvg::filter::Kind::Turbulence(_) => "grain",
                usvg::filter::Kind::ColorMatrix(_) | usvg::filter::Kind::ComponentTransfer(_) => {
                    "colorAdjust"
                }
                _ => "svgFilter",
            };
            if !kinds.contains(&label) {
                kinds.push(label);
            }
        }
    }
    if kinds.is_empty() {
        "filter:svgFilter".to_owned()
    } else {
        format!("filter:{}", kinds.join("+"))
    }
}

/// Rasterize ONLY the filtered group at a deterministic fixed `filter_scale` (independent of
/// `surface.cur_transform()`), record a `FallbackWarning`, and preserve `group.blend_mode()`.
fn render_filtered_group(
    group: &usvg::Group,
    surface: &mut Surface,
    ctx: &mut WalkContext,
) -> Option<()> {
    let filter_id = group
        .filters()
        .first()
        .map(|f| f.id().to_owned())
        .unwrap_or_default();
    let layer_id = decode_layer_id_from_filter_id(&filter_id);
    let reason = classify_filter_reason(group.filters());

    ctx.warnings.push(FallbackWarning {
        page: ctx.page_index,
        layer_id,
        filter_id,
        reason,
    });

    let layer_bbox = group.layer_bounding_box().transform(group.transform())?;

    // Fixed raster scale in canvas user space (clamped so neither side exceeds MAX_FALLBACK_SIDE_PX).
    let max_scale = (MAX_FALLBACK_SIDE_PX / layer_bbox.width())
        .min(MAX_FALLBACK_SIDE_PX / layer_bbox.height());
    let raster_scale = ctx.settings.filter_scale.min(max_scale);

    let width = (layer_bbox.width() * raster_scale).round().max(1.0) as u32;
    let height = (layer_bbox.height() * raster_scale).round().max(1.0) as u32;

    let mut pixmap = tiny_skia::Pixmap::new(width, height)?;

    let initial_transform = tiny_skia::Transform::from_scale(raster_scale, raster_scale)
        .pre_concat(tiny_skia::Transform::from_translate(
            -layer_bbox.x(),
            -layer_bbox.y(),
        ))
        .pre_concat(tiny_skia::Transform::from_translate(
            group.abs_layer_bounding_box().x(),
            group.abs_layer_bounding_box().y(),
        ));

    resvg::render_node(
        &usvg::Node::Group(Box::new(group.clone())),
        initial_transform,
        &mut pixmap.as_mut(),
    );

    let demultiplied: Vec<u8> = pixmap
        .pixels()
        .iter()
        .flat_map(|p| {
            let c = p.demultiply();
            [c.red(), c.green(), c.blue(), c.alpha()]
        })
        .collect();

    let image = Image::from_rgba8(demultiplied, width, height);
    let size = Size::from_wh(layer_bbox.width(), layer_bbox.height())?;

    let has_blend = group.blend_mode() != usvg::BlendMode::Normal;
    if has_blend {
        surface.push_blend_mode(convert_blend_mode(group.blend_mode()));
    }
    surface.push_transform(&Transform::from_translate(layer_bbox.x(), layer_bbox.y()));
    surface.draw_image(image, size);
    surface.pop();
    if has_blend {
        surface.pop();
    }

    Some(())
}

fn render_path(path: &usvg::Path, surface: &mut Surface, ctx: &mut WalkContext) {
    if !path.is_visible() {
        return;
    }

    match path.paint_order() {
        PaintOrder::FillAndStroke => {
            draw_path_with(path, path.fill(), path.stroke(), surface, ctx);
        }
        PaintOrder::StrokeAndFill => {
            draw_path_with(path, None, path.stroke(), surface, ctx);
            draw_path_with(path, path.fill(), None, surface, ctx);
        }
    }
}

fn draw_path_with(
    path: &usvg::Path,
    fill: Option<&usvg::Fill>,
    stroke: Option<&usvg::Stroke>,
    surface: &mut Surface,
    ctx: &mut WalkContext,
) {
    let fill = fill.map(|f| {
        convert_fill(
            f,
            surface.stream_builder(),
            ctx,
            usvg::Transform::identity(),
        )
    });
    let stroke = stroke.map(|s| {
        convert_stroke(
            s,
            surface.stream_builder(),
            ctx,
            usvg::Transform::identity(),
        )
    });

    if fill.is_some() || stroke.is_some() {
        if let Some(kpath) = usvg_path_to_krilla(path) {
            surface.set_fill(fill);
            surface.set_stroke(stroke);
            surface.draw_path(&kpath);
        }
    }
}

fn render_image(image: &usvg::Image, surface: &mut Surface, ctx: &mut WalkContext) -> Option<()> {
    if !image.is_visible() {
        return Some(());
    }

    let size = Size::from_wh(image.size().width(), image.size().height())?;
    match image.kind() {
        ImageKind::JPEG(d) => {
            let img = Image::from_jpeg(d.clone().into(), false).ok()?;
            surface.draw_image(img, size);
        }
        ImageKind::PNG(d) => {
            let img = Image::from_png(d.clone().into(), false).ok()?;
            surface.draw_image(img, size);
        }
        ImageKind::GIF(d) => {
            let img = Image::from_gif(d.clone().into(), false).ok()?;
            surface.draw_image(img, size);
        }
        ImageKind::WEBP(d) => {
            let img = Image::from_webp(d.clone().into(), false).ok()?;
            surface.draw_image(img, size);
        }
        ImageKind::SVG(sub_tree) => {
            let clip = rect_to_clip_path(0.0, 0.0, sub_tree.size().width(), sub_tree.size().height())?;
            surface.push_clip_path(&clip, &FillRule::NonZero);
            let mut sub_ctx = WalkContext {
                db: sub_tree.fontdb(),
                font_cache: ctx.font_cache,
                settings: ctx.settings,
                page_index: ctx.page_index,
                warnings: Vec::new(),
            };
            render_group(sub_tree.root(), surface, &mut sub_ctx);
            ctx.warnings.extend(sub_ctx.warnings);
            surface.pop();
        }
    }

    Some(())
}

fn is_rtl_str(s: &str) -> bool {
    s.chars().any(|c| {
        matches!(
            c as u32,
            0x0590..=0x08FF | 0xFB1D..=0xFDFF | 0xFE70..=0xFEFF
        )
    })
}

fn render_text(text: &usvg::Text, surface: &mut Surface, ctx: &mut WalkContext) {
    for span in text.layouted() {
        if !span.visible {
            continue;
        }
        if let Some(overline) = &span.overline {
            render_path(overline, surface, ctx);
        }
        if let Some(underline) = &span.underline {
            render_path(underline, surface, ctx);
        }

        let glyphs = &span.positioned_glyphs;
        let font_size = span.font_size.get();
        let mut idx = 0;

        while idx < glyphs.len() {
            let first = &glyphs[idx];
            let Some(font) = ctx.font_cache.retrieve(ctx.db, span, first.font) else {
                idx += 1;
                continue;
            };
            let upem = font.units_per_em();
            let first_ts = first.transform();
            let base_ts = first_ts.pre_concat(usvg::Transform::from_scale(
                upem / font_size,
                upem / font_size,
            ));
            let Some(inv_base) = base_ts.invert() else {
                idx += 1;
                continue;
            };

            // Group consecutive glyphs sharing the same font and linear transform basis (sx, ky, kx, sy).
            let mut end = idx + 1;
            while end < glyphs.len() {
                let g = &glyphs[end];
                let ts = g.transform();
                let same_basis = g.font == first.font
                    && (ts.sx - first_ts.sx).abs() < 1e-5
                    && (ts.ky - first_ts.ky).abs() < 1e-5
                    && (ts.kx - first_ts.kx).abs() < 1e-5
                    && (ts.sy - first_ts.sy).abs() < 1e-5;
                if same_basis {
                    end += 1;
                } else {
                    break;
                }
            }

            let run = &glyphs[idx..end];
            idx = end;

            // Compute each glyph's local origin relative to base_ts.
            let mut local_pts: Vec<(f32, f32)> = Vec::with_capacity(run.len());
            for g in run {
                let gts = g.transform();
                let mut pt = tiny_skia::Point::from_xy(gts.tx, gts.ty);
                inv_base.map_point(&mut pt);
                local_pts.push((pt.x, pt.y));
            }

            // Build cluster text ranges. Empty-text glyphs (e.g. Arabic decomposed dot marks)
            // attach to their adjacent non-empty cluster mate so krilla emits /ActualText instead
            // of an unmapped CID (\x03).
            let mut cluster_ids: Vec<usize> = vec![0; run.len()];
            let mut cluster_texts: Vec<&str> = Vec::new();
            for (k, g) in run.iter().enumerate() {
                if !g.text.is_empty() {
                    let cid = cluster_texts.len();
                    cluster_texts.push(&g.text);
                    cluster_ids[k] = cid;
                } else if !cluster_texts.is_empty() {
                    cluster_ids[k] = cluster_texts.len() - 1;
                } else {
                    // Leading empty glyph: attach to the first non-empty glyph ahead if any.
                    cluster_ids[k] = 0;
                }
            }

            // If all glyphs in the run have empty text, keep empty ranges.
            let rtl_run = cluster_texts.iter().any(|s| is_rtl_str(s));
            let mut run_text = String::new();
            let mut cluster_ranges: Vec<std::ops::Range<usize>> =
                vec![0..0; cluster_texts.len()];

            if rtl_run && cluster_texts.len() > 1 {
                // Assemble logical string in reverse of visual LTR order so ranges decrease.
                for cid in (0..cluster_texts.len()).rev() {
                    let s = cluster_texts[cid];
                    let start = run_text.len();
                    run_text.push_str(s);
                    let end = run_text.len();
                    cluster_ranges[cid] = start..end;
                }
            } else {
                for (cid, s) in cluster_texts.iter().enumerate() {
                    let start = run_text.len();
                    run_text.push_str(s);
                    let end = run_text.len();
                    cluster_ranges[cid] = start..end;
                }
            }

            let mut krilla_glyphs: Vec<KrillaGlyph> = Vec::with_capacity(run.len());
            let mut pen_x = 0.0_f32;
            for (k, g) in run.iter().enumerate() {
                let (lx, ly) = local_pts[k];
                let x_offset = (lx - pen_x) / font_size;
                let y_offset = -ly / font_size;
                let next_pen = if k + 1 < run.len() {
                    let (nx, _) = local_pts[k + 1];
                    if nx > pen_x {
                        nx
                    } else {
                        pen_x
                    }
                } else {
                    let nom = ctx.font_cache.glyph_advance(first.font, g.id.0);
                    pen_x + nom * (font_size / upem)
                };
                let x_advance = (next_pen - pen_x) / font_size;
                pen_x = next_pen;

                let range = if cluster_ranges.is_empty() {
                    0..0
                } else {
                    cluster_ranges[cluster_ids[k]].clone()
                };

                krilla_glyphs.push(KrillaGlyph::new(
                    GlyphId::new(u32::from(g.id.0)),
                    x_advance,
                    x_offset,
                    y_offset,
                    0.0,
                    range,
                    None,
                ));
            }

            let fill = span
                .fill
                .as_ref()
                .map(|f| convert_fill(f, surface.stream_builder(), ctx, inv_base));
            let stroke = span
                .stroke
                .as_ref()
                .map(|s| convert_stroke(s, surface.stream_builder(), ctx, inv_base));

            let draw_op = |s: &mut Surface,
                           fill: Option<Fill>,
                           stroke: Option<Stroke>,
                           font: Font,
                           embed_text: bool| {
                s.set_fill(fill);
                s.set_stroke(stroke);
                s.draw_glyphs(
                    Point::from_xy(0.0, 0.0),
                    &krilla_glyphs,
                    font,
                    &run_text,
                    font_size,
                    !embed_text,
                );
            };

            surface.push_transform(&usvg_to_krilla_transform(base_ts));

            if fill.is_none() && stroke.is_none() {
                draw_op(
                    surface,
                    Some(Fill {
                        paint: rgb::Color::new(0, 0, 0).into(),
                        opacity: NormalizedF32::ZERO,
                        rule: Default::default(),
                    }),
                    None,
                    font,
                    ctx.settings.embed_text,
                );
            } else if matches!(span.paint_order, PaintOrder::FillAndStroke)
                || fill.is_none()
                || stroke.is_none()
            {
                draw_op(surface, fill, stroke, font, ctx.settings.embed_text);
            } else {
                draw_op(surface, None, stroke, font.clone(), false);
                draw_op(surface, fill, None, font, ctx.settings.embed_text);
            }

            surface.pop();
        }

        if let Some(line_through) = &span.line_through {
            render_path(line_through, surface, ctx);
        }
    }
}

fn render_clip_path(
    group: &usvg::Group,
    clip_path: &usvg::ClipPath,
    surface: &mut Surface,
    ctx: &mut WalkContext,
) -> u16 {
    let simple = is_simple_clip_path(clip_path.root());
    let rules = collect_clip_rules(clip_path.root());
    let mut pop_count = 0;

    if simple
        && (rules.iter().all(|f| *f == usvg::FillRule::NonZero)
            || (rules.iter().all(|f| *f == usvg::FillRule::EvenOdd) && rules.len() == 1))
    {
        let clips = create_clip_path(
            clip_path,
            rules.first().copied().unwrap_or(usvg::FillRule::NonZero),
        );
        for (clip, rule) in clips {
            surface.push_clip_path(&clip, &rule);
            pop_count += 1;
        }
    } else {
        pop_count += render_complex_clip_path(group, clip_path, surface, ctx);
    }

    pop_count
}

fn create_clip_path(clip_path: &usvg::ClipPath, rule: usvg::FillRule) -> Vec<(Path, FillRule)> {
    let mut clips = Vec::new();
    if let Some(parent_clip) = clip_path.clip_path() {
        clips.extend(create_clip_path(parent_clip, rule));
    }

    let mut pb = PathBuilder::new();
    pb.move_to(0.0, 0.0);
    extend_segments_from_group(clip_path.root(), &clip_path.transform(), &mut pb);
    let path = pb.finish().unwrap_or_else(|| {
        let mut fallback = PathBuilder::new();
        fallback.move_to(0.0, 0.0);
        fallback.line_to(0.0, 0.0);
        fallback.finish().unwrap()
    });
    clips.push((path, convert_fill_rule(rule)));
    clips
}

fn extend_segments_from_group(
    group: &usvg::Group,
    transform: &usvg::Transform,
    pb: &mut PathBuilder,
) {
    for child in group.children() {
        match child {
            Node::Path(path) if path.is_visible() => {
                for seg in path.data().segments() {
                    match seg {
                        tiny_skia::PathSegment::MoveTo(mut p) => {
                            transform.map_point(&mut p);
                            pb.move_to(p.x, p.y);
                        }
                        tiny_skia::PathSegment::LineTo(mut p) => {
                            transform.map_point(&mut p);
                            pb.line_to(p.x, p.y);
                        }
                        tiny_skia::PathSegment::QuadTo(p1, p2) => {
                            let mut pts = [p1, p2];
                            transform.map_points(&mut pts);
                            pb.quad_to(pts[0].x, pts[0].y, pts[1].x, pts[1].y);
                        }
                        tiny_skia::PathSegment::CubicTo(p1, p2, p3) => {
                            let mut pts = [p1, p2, p3];
                            transform.map_points(&mut pts);
                            pb.cubic_to(pts[0].x, pts[0].y, pts[1].x, pts[1].y, pts[2].x, pts[2].y);
                        }
                        tiny_skia::PathSegment::Close => pb.close(),
                    }
                }
            }
            Node::Group(g) => {
                let ts = transform.pre_concat(g.transform());
                extend_segments_from_group(g, &ts, pb);
            }
            Node::Text(t) => extend_segments_from_group(t.flattened(), transform, pb),
            _ => {}
        }
    }
}

fn is_simple_clip_path(group: &usvg::Group) -> bool {
    group.children().iter().all(|n| match n {
        Node::Group(g) => g.clip_path().is_none() && is_simple_clip_path(g),
        _ => true,
    })
}

fn collect_clip_rules(group: &usvg::Group) -> Vec<usvg::FillRule> {
    let mut rules = Vec::new();
    for n in group.children() {
        match n {
            Node::Path(p) => {
                if let Some(fill) = p.fill() {
                    rules.push(fill.rule());
                }
            }
            Node::Text(t) => rules.extend(collect_clip_rules(t.flattened())),
            Node::Group(g) => rules.extend(collect_clip_rules(g)),
            _ => {}
        }
    }
    rules
}

fn render_complex_clip_path(
    parent: &usvg::Group,
    clip_path: &usvg::ClipPath,
    surface: &mut Surface,
    ctx: &mut WalkContext,
) -> u16 {
    let mut sb = surface.stream_builder();
    let mut sub = sb.surface();
    let mut pops = 0;

    if let Some(inner) = clip_path.clip_path() {
        pops += render_clip_path(parent, inner, &mut sub, ctx);
    }
    sub.push_transform(&usvg_to_krilla_transform(clip_path.transform()));
    pops += 1;
    render_group(clip_path.root(), &mut sub, ctx);
    for _ in 0..pops {
        sub.pop();
    }
    sub.finish();
    let stream = sb.finish();
    surface.push_mask(Mask::new(stream, MaskType::Alpha));
    1
}

fn render_mask(mask: &usvg::Mask, surface: &mut Surface, ctx: &mut WalkContext) -> u16 {
    let mut sb = surface.stream_builder();
    let mut sub = sb.surface();
    let mut pops = 0;
    if let Some(sub_mask) = mask.mask() {
        pops += render_mask(sub_mask, &mut sub, ctx);
    }
    let r = mask.rect().to_rect();
    if let Some(clip) = rect_to_clip_path(r.left(), r.top(), r.width(), r.height()) {
        sub.push_clip_path(&clip, &FillRule::NonZero);
        pops += 1;
    }
    render_group(mask.root(), &mut sub, ctx);
    for _ in 0..pops {
        sub.pop();
    }
    sub.finish();
    let stream = sb.finish();
    let mtype = match mask.kind() {
        usvg::MaskType::Luminance => MaskType::Luminosity,
        usvg::MaskType::Alpha => MaskType::Alpha,
    };
    surface.push_mask(Mask::new(stream, mtype));
    1
}

fn convert_paint(
    paint: &usvg::Paint,
    mut stream_builder: StreamBuilder,
    ctx: &mut WalkContext,
    additional_transform: usvg::Transform,
) -> Paint {
    match paint {
        usvg::Paint::Color(c) => {
            if c.red == c.green && c.green == c.blue {
                luma::Color::new(c.red).into()
            } else {
                rgb::Color::new(c.red, c.green, c.blue).into()
            }
        }
        usvg::Paint::LinearGradient(lg) => LinearGradient {
            x1: lg.x1(),
            y1: lg.y1(),
            x2: lg.x2(),
            y2: lg.y2(),
            transform: usvg_to_krilla_transform(additional_transform.pre_concat(lg.transform())),
            spread_method: convert_spread_method(lg.spread_method()),
            stops: lg.stops().iter().map(convert_stop).collect(),
            anti_alias: false,
        }
        .into(),
        usvg::Paint::RadialGradient(rg) => RadialGradient {
            cx: rg.cx(),
            cy: rg.cy(),
            cr: rg.r().get(),
            fx: rg.fx(),
            fy: rg.fy(),
            fr: 0.0,
            transform: usvg_to_krilla_transform(additional_transform.pre_concat(rg.transform())),
            spread_method: convert_spread_method(rg.spread_method()),
            stops: rg.stops().iter().map(convert_stop).collect(),
            anti_alias: false,
        }
        .into(),
        usvg::Paint::Pattern(pat) => {
            let mut surface = stream_builder.surface();
            render_group(pat.root(), &mut surface, ctx);
            surface.finish();
            let stream = stream_builder.finish();
            Pattern {
                stream,
                transform: usvg_to_krilla_transform(
                    additional_transform
                        .pre_concat(pat.transform())
                        .pre_concat(usvg::Transform::from_translate(
                            pat.rect().x(),
                            pat.rect().y(),
                        )),
                ),
                width: pat.rect().width(),
                height: pat.rect().height(),
            }
            .into()
        }
    }
}

fn convert_fill(
    fill: &usvg::Fill,
    sb: StreamBuilder,
    ctx: &mut WalkContext,
    additional_transform: usvg::Transform,
) -> Fill {
    Fill {
        paint: convert_paint(fill.paint(), sb, ctx, additional_transform),
        opacity: NormalizedF32::new(fill.opacity().get()).unwrap_or(NormalizedF32::ONE),
        rule: convert_fill_rule(fill.rule()),
    }
}

fn convert_stroke(
    stroke: &usvg::Stroke,
    sb: StreamBuilder,
    ctx: &mut WalkContext,
    additional_transform: usvg::Transform,
) -> Stroke {
    let dash = stroke.dasharray().map(|arr| StrokeDash {
        offset: stroke.dashoffset(),
        array: arr.to_vec(),
    });
    Stroke {
        paint: convert_paint(stroke.paint(), sb, ctx, additional_transform),
        width: stroke.width().get(),
        miter_limit: stroke.miterlimit().get(),
        line_cap: match stroke.linecap() {
            usvg::LineCap::Butt => LineCap::Butt,
            usvg::LineCap::Round => LineCap::Round,
            usvg::LineCap::Square => LineCap::Square,
        },
        line_join: match stroke.linejoin() {
            usvg::LineJoin::Miter | usvg::LineJoin::MiterClip => LineJoin::Miter,
            usvg::LineJoin::Round => LineJoin::Round,
            usvg::LineJoin::Bevel => LineJoin::Bevel,
        },
        opacity: NormalizedF32::new(stroke.opacity().get()).unwrap_or(NormalizedF32::ONE),
        dash,
    }
}

fn convert_spread_method(sm: usvg::SpreadMethod) -> SpreadMethod {
    match sm {
        usvg::SpreadMethod::Pad => SpreadMethod::Pad,
        usvg::SpreadMethod::Reflect => SpreadMethod::Reflect,
        usvg::SpreadMethod::Repeat => SpreadMethod::Repeat,
    }
}

fn convert_stop(stop: &usvg::Stop) -> Stop {
    Stop {
        offset: NormalizedF32::new(stop.offset().get()).unwrap_or(NormalizedF32::ZERO),
        color: rgb::Color::new(stop.color().red, stop.color().green, stop.color().blue).into(),
        opacity: NormalizedF32::new(stop.opacity().get()).unwrap_or(NormalizedF32::ONE),
    }
}

fn convert_fill_rule(rule: usvg::FillRule) -> FillRule {
    match rule {
        usvg::FillRule::NonZero => FillRule::NonZero,
        usvg::FillRule::EvenOdd => FillRule::EvenOdd,
    }
}

fn convert_blend_mode(bm: usvg::BlendMode) -> BlendMode {
    match bm {
        usvg::BlendMode::Normal => BlendMode::Normal,
        usvg::BlendMode::Multiply => BlendMode::Multiply,
        usvg::BlendMode::Screen => BlendMode::Screen,
        usvg::BlendMode::Overlay => BlendMode::Overlay,
        usvg::BlendMode::Darken => BlendMode::Darken,
        usvg::BlendMode::Lighten => BlendMode::Lighten,
        usvg::BlendMode::ColorDodge => BlendMode::ColorDodge,
        usvg::BlendMode::ColorBurn => BlendMode::ColorBurn,
        usvg::BlendMode::HardLight => BlendMode::HardLight,
        usvg::BlendMode::SoftLight => BlendMode::SoftLight,
        usvg::BlendMode::Difference => BlendMode::Difference,
        usvg::BlendMode::Exclusion => BlendMode::Exclusion,
        usvg::BlendMode::Hue => BlendMode::Hue,
        usvg::BlendMode::Saturation => BlendMode::Saturation,
        usvg::BlendMode::Color => BlendMode::Color,
        usvg::BlendMode::Luminosity => BlendMode::Luminosity,
    }
}

fn usvg_to_krilla_transform(ts: usvg::Transform) -> Transform {
    Transform::from_row(ts.sx, ts.ky, ts.kx, ts.sy, ts.tx, ts.ty)
}

fn rect_to_clip_path(x: f32, y: f32, w: f32, h: f32) -> Option<Path> {
    let r = Rect::from_xywh(x, y, w, h)?;
    let mut pb = PathBuilder::new();
    pb.move_to(r.left(), r.top());
    pb.line_to(r.right(), r.top());
    pb.line_to(r.right(), r.bottom());
    pb.line_to(r.left(), r.bottom());
    pb.close();
    pb.finish()
}

fn usvg_path_to_krilla(path: &usvg::Path) -> Option<Path> {
    let mut pb = PathBuilder::new();
    for seg in path.data().segments() {
        match seg {
            tiny_skia::PathSegment::MoveTo(p) => pb.move_to(p.x, p.y),
            tiny_skia::PathSegment::LineTo(p) => pb.line_to(p.x, p.y),
            tiny_skia::PathSegment::QuadTo(p1, p2) => pb.quad_to(p1.x, p1.y, p2.x, p2.y),
            tiny_skia::PathSegment::CubicTo(p1, p2, p3) => {
                pb.cubic_to(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y)
            }
            tiny_skia::PathSegment::Close => pb.close(),
        }
    }
    pb.finish()
}
