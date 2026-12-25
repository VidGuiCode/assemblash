//! Safe, deterministic walk from `resvg::usvg` (0.48) into a `krilla` surface.
//!
//! Zero `unsafe` code and zero `fontdb::Database` cloning. Fonts are cached by
//! content SHA-256 and face index so multi-page exports share one subsetted
//! font per face without cross-page `fontdb::ID` collisions.

use std::collections::BTreeMap;
use std::sync::Arc;

use krilla::color::rgb;
use krilla::geom::{Path, PathBuilder, Point, Size, Transform};
use krilla::image::Image;
use krilla::mask::{Mask, MaskType};
use krilla::num::NormalizedF32;
use krilla::paint::{Fill, FillRule, Stroke};
use krilla::surface::Surface;
use krilla::text::{Font, GlyphId, KrillaGlyph, Tag};
use resvg::tiny_skia;
use resvg::usvg::{
    self, fontdb, FontOpticalSizing, FontVariation, ImageKind, Node, Opacity, PaintOrder,
};
use sha2::{Digest, Sha256};
use skrifa::{FontRef, MetadataProvider};

use crate::raster::EncodeError;

use super::paint::{
    convert_blend_mode, convert_fill, convert_fill_rule, convert_stroke, convert_vector_fill,
    convert_vector_stroke, rect_to_clip_path, usvg_path_to_krilla, usvg_to_krilla_transform,
};
use super::{
    FallbackReason, StyledGlyphRun, StyledTextOverlay, VectorPdfFallback, MAX_FALLBACK_SIDE_PX,
    SVG_LAYER_GROUP_PREFIX,
};

type FaceKey = ([u8; 32], u32);
type VariationKey = Vec<([u8; 4], u32)>;

/// Cross-page cache of `krilla::text::Font` objects backed by safe `Arc<Vec<u8>>`
/// buffers keyed by `(content_sha256, face_index, variations)`.
///
/// Shared across pages of one export so repeated faces are subsetted once.
/// Never shared across separate exports or projects.
#[derive(Default)]
pub(super) struct KrillaFontCache {
    raw_faces: BTreeMap<FaceKey, Arc<Vec<u8>>>,
    supported_axes: BTreeMap<FaceKey, Vec<[u8; 4]>>,
    fonts: BTreeMap<(FaceKey, VariationKey), Option<Font>>,
}

impl KrillaFontCache {
    pub(super) fn new() -> Self {
        Self::default()
    }

    fn resolve_db_face(
        &mut self,
        db: &fontdb::Database,
        id: fontdb::ID,
        page_faces: &mut BTreeMap<fontdb::ID, Option<FaceKey>>,
    ) -> Option<FaceKey> {
        if let Some(cached) = page_faces.get(&id) {
            return *cached;
        }
        let key = db.with_face_data(id, |bytes, index| {
            let digest: [u8; 32] = Sha256::digest(bytes).into();
            let key = (digest, index);
            self.raw_faces
                .entry(key)
                .or_insert_with(|| Arc::new(bytes.to_vec()));
            key
        });
        page_faces.insert(id, key);
        key
    }

    fn retrieve_from_db(
        &mut self,
        db: &fontdb::Database,
        span: &usvg::layout::Span,
        id: fontdb::ID,
        page_faces: &mut BTreeMap<fontdb::ID, Option<FaceKey>>,
    ) -> Option<(FaceKey, Font)> {
        let face_key = self.resolve_db_face(db, id, page_faces)?;
        let variations = self.resolve_variations(face_key, span);
        let var_pairs: Vec<([u8; 4], f32)> = variations.iter().map(|v| (v.tag, v.value)).collect();
        let font = self.retrieve_by_key(face_key, None, &var_pairs)?;
        Some((face_key, font))
    }

    fn retrieve_from_run(&mut self, run: &StyledGlyphRun) -> Option<Font> {
        let digest = decode_sha256_hex(&run.face_sha256)
            .unwrap_or_else(|| Sha256::digest(run.font_bytes.as_slice()).into());
        let face_key = (digest, run.face_index);
        self.retrieve_by_key(face_key, Some(&run.font_bytes), &run.variations)
    }

    fn retrieve_by_key(
        &mut self,
        face_key: FaceKey,
        bytes_hint: Option<&Arc<Vec<u8>>>,
        variations: &[([u8; 4], f32)],
    ) -> Option<Font> {
        let var_key: VariationKey = variations
            .iter()
            .map(|(tag, val)| (*tag, val.to_bits()))
            .collect();

        if let Some(cached) = self.fonts.get(&(face_key, var_key.clone())) {
            return cached.clone();
        }

        let data = if let Some(existing) = self.raw_faces.get(&face_key) {
            Arc::clone(existing)
        } else if let Some(hint) = bytes_hint {
            self.raw_faces.insert(face_key, Arc::clone(hint));
            Arc::clone(hint)
        } else {
            return None;
        };

        let font = if variations.is_empty() {
            Font::new(data.into(), face_key.1)
        } else {
            let coords: Vec<_> = variations
                .iter()
                .map(|(tag, val)| (Tag::new(tag), *val))
                .collect();
            Font::new_variable(data.into(), face_key.1, &coords)
        };

        self.fonts.insert((face_key, var_key), font.clone());
        font
    }

    fn glyph_advance(&self, face_key: FaceKey, gid: u32) -> f32 {
        let Some(data) = self.raw_faces.get(&face_key) else {
            return 0.0;
        };
        let Ok(fref) = FontRef::from_index(data, face_key.1) else {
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
        face_key: FaceKey,
        span: &usvg::layout::Span,
    ) -> Vec<FontVariation> {
        let axes = self.supported_axes.entry(face_key).or_insert_with(|| {
            self.raw_faces
                .get(&face_key)
                .and_then(|data| FontRef::from_index(data, face_key.1).ok())
                .into_iter()
                .flat_map(|font| font.axes().iter())
                .map(|axis| axis.tag().to_be_bytes())
                .collect()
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

/// What the walk does with the bitmap of a fallback.
pub(super) enum FallbackRaster {
    /// Draws it, while all pages of the PDF together stay below `limit`.
    Draw { used: u64, limit: u64 },
    /// Draws no bitmap, reads no photo, and only collects the sizes.
    Check { pixels: Vec<u64> },
}

impl FallbackRaster {
    pub(super) fn draw(limit: u64) -> Self {
        Self::Draw { used: 0, limit }
    }

    pub(super) fn check() -> Self {
        Self::Check { pixels: Vec::new() }
    }

    fn is_check(&self) -> bool {
        matches!(self, Self::Check { .. })
    }

    /// The sizes that a check collected, in paint order.
    pub(super) fn into_pixels(self) -> Vec<u64> {
        match self {
            Self::Draw { .. } => Vec::new(),
            Self::Check { pixels } => pixels,
        }
    }

    /// Counts one fallback, and answers whether to draw it. Fails before the
    /// caller allocates the image when the total is above the limit.
    pub(super) fn start(&mut self, size: u64) -> Result<bool, EncodeError> {
        match self {
            Self::Check { pixels } => {
                pixels.push(size);
                Ok(false)
            }
            Self::Draw { used, limit } => {
                let total = used.saturating_add(size);
                if total > *limit {
                    return Err(EncodeError::FallbackPixelLimit {
                        pixels: total,
                        limit: *limit,
                    });
                }
                *used = total;
                Ok(true)
            }
        }
    }
}

pub(super) struct WalkContext<'a> {
    pub(super) db: &'a fontdb::Database,
    pub(super) font_cache: &'a mut KrillaFontCache,
    pub(super) raster: &'a mut FallbackRaster,
    pub(super) page_faces: BTreeMap<fontdb::ID, Option<FaceKey>>,
    pub(super) styled_overlays: &'a BTreeMap<String, StyledTextOverlay>,
    pub(super) fallback_scale: f32,
    pub(super) page_index: usize,
    pub(super) enclosing_layer_id: Option<String>,
    /// True inside an imported SVG asset. The IDs in an asset are data of the
    /// asset: they never select a styled-text overlay and never rename the
    /// layer that owns the asset.
    pub(super) in_asset: bool,
    pub(super) fallbacks: Vec<VectorPdfFallback>,
}

pub(super) fn draw_usvg_tree(
    tree: &usvg::Tree,
    page_index: usize,
    fallback_scale: f32,
    styled_overlays: &BTreeMap<String, StyledTextOverlay>,
    surface: &mut Surface<'_>,
    font_cache: &mut KrillaFontCache,
    raster: &mut FallbackRaster,
) -> Result<Vec<VectorPdfFallback>, EncodeError> {
    let mut ctx = WalkContext {
        db: tree.fontdb(),
        font_cache,
        raster,
        page_faces: BTreeMap::new(),
        styled_overlays,
        fallback_scale,
        page_index,
        enclosing_layer_id: None,
        in_asset: false,
        fallbacks: Vec::new(),
    };

    let old_fill = surface.get_fill().cloned();
    let old_stroke = surface.get_stroke().cloned();

    let clip = rect_to_clip_path(0.0, 0.0, tree.size().width(), tree.size().height());
    if let Some(clip) = clip {
        surface.push_clip_path(&clip, &FillRule::NonZero);
        let res = render_group(tree.root(), surface, &mut ctx);
        surface.pop();
        res?;
    } else {
        render_group(tree.root(), surface, &mut ctx)?;
    }

    surface.set_fill(old_fill);
    surface.set_stroke(old_stroke);

    Ok(ctx.fallbacks)
}

pub(super) fn render_group(
    group: &usvg::Group,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<(), EncodeError> {
    if !group.filters().is_empty() {
        return render_filtered_group(group, surface, ctx);
    }

    let layer_marker = if ctx.in_asset {
        None
    } else {
        decode_svg_layer_id(group.id())
    };
    let previous_layer = if let Some(layer_id) = layer_marker {
        ctx.enclosing_layer_id.replace(layer_id)
    } else {
        ctx.enclosing_layer_id.clone()
    };

    let mut pop_count = 0u16;

    surface.push_transform(&usvg_to_krilla_transform(group.transform()));
    pop_count += 1;

    if let Some(clip_path) = group.clip_path() {
        pop_count += render_clip_path(group, clip_path, surface, ctx)?;
    }

    if let Some(mask) = group.mask() {
        pop_count += render_mask(mask, surface, ctx)?;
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

    let overlay = if ctx.in_asset {
        None
    } else {
        ctx.styled_overlays.get(group.id())
    };
    let body_result = if let Some(overlay) = overlay {
        render_styled_text_overlay(overlay, surface, ctx)
    } else {
        let mut res = Ok(());
        for child in group.children() {
            if let Err(err) = render_node(child, surface, ctx) {
                res = Err(err);
                break;
            }
        }
        res
    };

    for _ in 0..pop_count {
        surface.pop();
    }
    ctx.enclosing_layer_id = previous_layer;

    body_result
}

fn render_node(
    node: &Node,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<(), EncodeError> {
    match node {
        Node::Group(g) => render_group(g, surface, ctx),
        Node::Path(p) => render_path(p, surface, ctx),
        Node::Image(i) => render_image(i, surface, ctx),
        Node::Text(t) => render_text(t, surface, ctx),
    }
}

/// Decodes `svg_id` escaping (`~XX`) from an escaped SVG identifier suffix.
pub(super) fn unescape_svg_id(escaped: &str) -> Option<String> {
    let bytes = escaped.as_bytes();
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

/// Decodes an Assemblash layer ID from a filter ID of the form `fx-<escaped>`.
pub(super) fn decode_layer_id_from_filter_id(filter_id: &str) -> Option<String> {
    let raw = filter_id.strip_prefix("fx-")?;
    unescape_svg_id(raw)
}

fn decode_svg_layer_id(group_id: &str) -> Option<String> {
    let raw = group_id.strip_prefix(SVG_LAYER_GROUP_PREFIX)?;
    unescape_svg_id(raw)
}

/// Classifies a slice of `usvg::filter::Filter`s into a deterministic
/// [`FallbackReason`].
pub(super) fn classify_filter_reason(filters: &[Arc<usvg::filter::Filter>]) -> FallbackReason {
    let mut kinds: Vec<FallbackReason> = Vec::new();
    for filter in filters {
        for prim in filter.primitives() {
            let reason = match prim.kind() {
                usvg::filter::Kind::DropShadow(_) => FallbackReason::DropShadow,
                usvg::filter::Kind::GaussianBlur(_) => FallbackReason::Blur,
                usvg::filter::Kind::Turbulence(_) => FallbackReason::Grain,
                usvg::filter::Kind::ColorMatrix(_) | usvg::filter::Kind::ComponentTransfer(_) => {
                    FallbackReason::ColorAdjust
                }
                _ => FallbackReason::SvgFilter,
            };
            if !kinds.contains(&reason) {
                kinds.push(reason);
            }
        }
    }
    match kinds.len() {
        0 => FallbackReason::SvgFilter,
        1 => kinds.remove(0),
        _ => FallbackReason::Composite(kinds),
    }
}

/// Rasterizes only the filtered group at a deterministic fixed `fallback_scale`
/// in canvas user space, preserves `group.blend_mode()`, and records a
/// [`VectorPdfFallback`] entry.
fn render_filtered_group(
    group: &usvg::Group,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<(), EncodeError> {
    let Some(layer_bbox) = group.layer_bounding_box().transform(group.transform()) else {
        // Empty filtered group draws no ink and needs no raster image.
        return Ok(());
    };
    let Some(size) = Size::from_wh(layer_bbox.width(), layer_bbox.height()) else {
        return Ok(());
    };

    let filter_id = group
        .filters()
        .first()
        .map(|f| f.id().to_owned())
        .unwrap_or_default();
    let layer_id = if ctx.in_asset {
        ctx.enclosing_layer_id.clone()
    } else {
        decode_layer_id_from_filter_id(&filter_id).or_else(|| ctx.enclosing_layer_id.clone())
    };
    let reason = classify_filter_reason(group.filters());

    ctx.fallbacks.push(VectorPdfFallback {
        page_index: ctx.page_index,
        layer_id,
        filter_id,
        reason,
    });

    // Fixed raster scale in canvas user space, clamped so neither side exceeds
    // MAX_FALLBACK_SIDE_PX. Never depends on surface.cur_transform() (so A4 or
    // Letter scaling cannot change the fallback resolution).
    let max_scale =
        (MAX_FALLBACK_SIDE_PX / layer_bbox.width()).min(MAX_FALLBACK_SIDE_PX / layer_bbox.height());
    let raster_scale = ctx.fallback_scale.min(max_scale);

    let width = (layer_bbox.width() * raster_scale).round().max(1.0) as u32;
    let height = (layer_bbox.height() * raster_scale).round().max(1.0) as u32;

    if !ctx.raster.start(u64::from(width) * u64::from(height))? {
        return Ok(());
    }

    let mut pixmap = tiny_skia::Pixmap::new(width, height).ok_or_else(|| EncodeError::Encoder {
        format: "pdf",
        message: format!(
            "cannot allocate {width}x{height} pixmap for filtered group raster fallback"
        ),
    })?;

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
    )
    .ok_or_else(|| EncodeError::Encoder {
        format: "pdf",
        message: "filtered group raster fallback produced no image".to_owned(),
    })?;

    let demultiplied: Vec<u8> = pixmap
        .pixels()
        .iter()
        .flat_map(|p| {
            let c = p.demultiply();
            [c.red(), c.green(), c.blue(), c.alpha()]
        })
        .collect();

    let image = Image::from_rgba8(demultiplied, width, height);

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

    Ok(())
}

fn render_path(
    path: &usvg::Path,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<(), EncodeError> {
    if !path.is_visible() {
        return Ok(());
    }

    match path.paint_order() {
        PaintOrder::FillAndStroke => {
            draw_path_with(path, path.fill(), path.stroke(), surface, ctx)?;
        }
        PaintOrder::StrokeAndFill => {
            draw_path_with(path, None, path.stroke(), surface, ctx)?;
            draw_path_with(path, path.fill(), None, surface, ctx)?;
        }
    }
    Ok(())
}

fn draw_path_with(
    path: &usvg::Path,
    fill: Option<&usvg::Fill>,
    stroke: Option<&usvg::Stroke>,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<(), EncodeError> {
    let fill = match fill {
        Some(f) => Some(convert_fill(
            f,
            surface.stream_builder(),
            ctx,
            usvg::Transform::identity(),
        )?),
        None => None,
    };
    let stroke = match stroke {
        Some(s) => Some(convert_stroke(
            s,
            surface.stream_builder(),
            ctx,
            usvg::Transform::identity(),
        )?),
        None => None,
    };

    if fill.is_some() || stroke.is_some() {
        if let Some(kpath) = usvg_path_to_krilla(path) {
            surface.set_fill(fill);
            surface.set_stroke(stroke);
            surface.draw_path(&kpath);
        }
    }
    Ok(())
}

fn render_image(
    image: &usvg::Image,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<(), EncodeError> {
    if !image.is_visible() {
        return Ok(());
    }

    let Some(size) = Size::from_wh(image.size().width(), image.size().height()) else {
        return Ok(());
    };
    match image.kind() {
        // These three read all pixels here, and the check needs none of them.
        // A JPEG reads its headers only.
        ImageKind::PNG(_) | ImageKind::GIF(_) | ImageKind::WEBP(_) if ctx.raster.is_check() => {}
        ImageKind::JPEG(d) => {
            let img =
                Image::from_jpeg(d.clone().into(), false).map_err(|msg| EncodeError::Encoder {
                    format: "pdf",
                    message: format!("invalid JPEG image in vector PDF: {msg}"),
                })?;
            surface.draw_image(img, size);
        }
        ImageKind::PNG(d) => {
            let img =
                Image::from_png(d.clone().into(), false).map_err(|msg| EncodeError::Encoder {
                    format: "pdf",
                    message: format!("invalid PNG image in vector PDF: {msg}"),
                })?;
            surface.draw_image(img, size);
        }
        ImageKind::GIF(d) => {
            let img =
                Image::from_gif(d.clone().into(), false).map_err(|msg| EncodeError::Encoder {
                    format: "pdf",
                    message: format!("invalid GIF image in vector PDF: {msg}"),
                })?;
            surface.draw_image(img, size);
        }
        ImageKind::WEBP(d) => {
            let img =
                Image::from_webp(d.clone().into(), false).map_err(|msg| EncodeError::Encoder {
                    format: "pdf",
                    message: format!("invalid WebP image in vector PDF: {msg}"),
                })?;
            surface.draw_image(img, size);
        }
        ImageKind::SVG(sub_tree) => {
            let clip =
                rect_to_clip_path(0.0, 0.0, sub_tree.size().width(), sub_tree.size().height());
            if let Some(ref clip) = clip {
                surface.push_clip_path(clip, &FillRule::NonZero);
            }
            let mut sub_ctx = WalkContext {
                db: sub_tree.fontdb(),
                font_cache: ctx.font_cache,
                raster: ctx.raster,
                page_faces: BTreeMap::new(),
                styled_overlays: ctx.styled_overlays,
                fallback_scale: ctx.fallback_scale,
                page_index: ctx.page_index,
                enclosing_layer_id: ctx.enclosing_layer_id.clone(),
                in_asset: true,
                fallbacks: Vec::new(),
            };
            let res = render_group(sub_tree.root(), surface, &mut sub_ctx);
            if clip.is_some() {
                surface.pop();
            }
            ctx.fallbacks.extend(sub_ctx.fallbacks);
            res?;
        }
    }

    Ok(())
}

fn is_rtl_str(s: &str) -> bool {
    s.chars().any(|c| {
        matches!(
            c as u32,
            0x0590..=0x08FF | 0xFB1D..=0xFDFF | 0xFE70..=0xFEFF
        )
    })
}

fn render_text(
    text: &usvg::Text,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<(), EncodeError> {
    for span in text.layouted() {
        if !span.visible {
            continue;
        }
        if let Some(overline) = &span.overline {
            render_path(overline, surface, ctx)?;
        }
        if let Some(underline) = &span.underline {
            render_path(underline, surface, ctx)?;
        }

        let glyphs = &span.positioned_glyphs;
        let font_size = span.font_size.get();
        let mut idx = 0;

        while idx < glyphs.len() {
            let first = &glyphs[idx];
            let (face_key, font) = ctx
                .font_cache
                .retrieve_from_db(ctx.db, span, first.font, &mut ctx.page_faces)
                .ok_or_else(|| EncodeError::Encoder {
                    format: "pdf",
                    message: "a text glyph references a font face that could not be loaded"
                        .to_owned(),
                })?;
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

            // Group consecutive glyphs sharing the same font and linear transform basis.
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

            let mut local_pts: Vec<(f32, f32)> = Vec::with_capacity(run.len());
            for g in run {
                let gts = g.transform();
                let mut pt = tiny_skia::Point::from_xy(gts.tx, gts.ty);
                inv_base.map_point(&mut pt);
                local_pts.push((pt.x, pt.y));
            }

            // Build cluster text ranges. Empty-text glyphs (e.g. Arabic decomposed
            // dot marks) attach to their adjacent non-empty cluster mate so krilla
            // emits /ActualText instead of an unmapped CID.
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
                    cluster_ids[k] = 0;
                }
            }

            let rtl_run = cluster_texts.iter().any(|s| is_rtl_str(s));
            let mut run_text = String::new();
            let mut cluster_ranges: Vec<std::ops::Range<usize>> = vec![0..0; cluster_texts.len()];

            if rtl_run && cluster_texts.len() > 1 {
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
                    let nom = ctx.font_cache.glyph_advance(face_key, g.id.0);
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
                    GlyphId::new(g.id.0),
                    x_advance,
                    x_offset,
                    y_offset,
                    0.0,
                    range,
                    None,
                ));
            }

            let fill = match span.fill.as_ref() {
                Some(f) => Some(convert_fill(f, surface.stream_builder(), ctx, inv_base)?),
                None => None,
            };
            let stroke = match span.stroke.as_ref() {
                Some(s) => Some(convert_stroke(s, surface.stream_builder(), ctx, inv_base)?),
                None => None,
            };

            let draw_op = |s: &mut Surface<'_>,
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
                        rule: FillRule::NonZero,
                    }),
                    None,
                    font,
                    true,
                );
            } else if matches!(span.paint_order, PaintOrder::FillAndStroke)
                || fill.is_none()
                || stroke.is_none()
            {
                draw_op(surface, fill, stroke, font, true);
            } else {
                draw_op(surface, None, stroke, font.clone(), false);
                draw_op(surface, fill, None, font, true);
            }

            surface.pop();
        }

        if let Some(line_through) = &span.line_through {
            render_path(line_through, surface, ctx)?;
        }
    }
    Ok(())
}

/// Draws a styled-run or justified text layer directly as searchable PDF glyphs
/// (D54), preserving exact paint order, transforms, clips, opacity, fills,
/// gradients and strokes.
fn render_styled_text_overlay(
    overlay: &StyledTextOverlay,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<(), EncodeError> {
    for run in &overlay.runs {
        if run.glyphs.is_empty() {
            continue;
        }
        if run.fill.is_none() && run.stroke.is_none() {
            continue;
        }
        let font = ctx
            .font_cache
            .retrieve_from_run(run)
            .ok_or_else(|| EncodeError::Encoder {
                format: "pdf",
                message: "a styled text run references a font face that could not be loaded"
                    .to_owned(),
            })?;

        let inv_origin = usvg::Transform::from_translate(-run.origin_x, -run.origin_y);
        let fill = run
            .fill
            .as_ref()
            .map(|p| convert_vector_fill(p, inv_origin));
        let stroke = run
            .stroke
            .as_ref()
            .map(|s| convert_vector_stroke(s, inv_origin));

        let krilla_glyphs: Vec<KrillaGlyph> = run
            .glyphs
            .iter()
            .map(|g| {
                KrillaGlyph::new(
                    GlyphId::new(g.glyph_id),
                    g.x_advance,
                    g.x_offset,
                    g.y_offset,
                    0.0,
                    g.text_range.clone(),
                    None,
                )
            })
            .collect();

        surface.push_transform(&Transform::from_translate(run.origin_x, run.origin_y));
        // Assemblash text uses `paint-order="stroke"` (stroke behind fill).
        match (fill, stroke) {
            (Some(fill), Some(stroke)) => {
                surface.set_fill(None);
                surface.set_stroke(Some(stroke));
                surface.draw_glyphs(
                    Point::from_xy(0.0, 0.0),
                    &krilla_glyphs,
                    font.clone(),
                    &run.text,
                    run.font_size,
                    true,
                );
                surface.set_fill(Some(fill));
                surface.set_stroke(None);
                surface.draw_glyphs(
                    Point::from_xy(0.0, 0.0),
                    &krilla_glyphs,
                    font,
                    &run.text,
                    run.font_size,
                    false,
                );
            }
            (Some(fill), None) => {
                surface.set_fill(Some(fill));
                surface.set_stroke(None);
                surface.draw_glyphs(
                    Point::from_xy(0.0, 0.0),
                    &krilla_glyphs,
                    font,
                    &run.text,
                    run.font_size,
                    false,
                );
            }
            (None, Some(stroke)) => {
                surface.set_fill(None);
                surface.set_stroke(Some(stroke));
                surface.draw_glyphs(
                    Point::from_xy(0.0, 0.0),
                    &krilla_glyphs,
                    font,
                    &run.text,
                    run.font_size,
                    false,
                );
            }
            (None, None) => {}
        }
        surface.pop();
    }
    Ok(())
}

fn render_clip_path(
    group: &usvg::Group,
    clip_path: &usvg::ClipPath,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<u16, EncodeError> {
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
        pop_count += render_complex_clip_path(group, clip_path, surface, ctx)?;
    }

    Ok(pop_count)
}

fn create_clip_path(clip_path: &usvg::ClipPath, rule: usvg::FillRule) -> Vec<(Path, FillRule)> {
    let mut clips = Vec::new();
    if let Some(parent_clip) = clip_path.clip_path() {
        clips.extend(create_clip_path(parent_clip, rule));
    }

    let mut pb = PathBuilder::new();
    pb.move_to(0.0, 0.0);
    extend_segments_from_group(clip_path.root(), &clip_path.transform(), &mut pb);
    let path = pb.finish().or_else(|| {
        let mut fallback = PathBuilder::new();
        fallback.move_to(0.0, 0.0);
        fallback.line_to(0.0, 0.0);
        fallback.finish()
    });
    if let Some(path) = path {
        clips.push((path, convert_fill_rule(rule)));
    }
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
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<u16, EncodeError> {
    let mut sb = surface.stream_builder();
    let mut sub = sb.surface();
    let mut pops = 0;

    if let Some(inner) = clip_path.clip_path() {
        pops += render_clip_path(parent, inner, &mut sub, ctx)?;
    }
    sub.push_transform(&usvg_to_krilla_transform(clip_path.transform()));
    pops += 1;
    let res = render_group(clip_path.root(), &mut sub, ctx);
    for _ in 0..pops {
        sub.pop();
    }
    sub.finish();
    let stream = sb.finish();
    res?;
    surface.push_mask(Mask::new(stream, MaskType::Alpha));
    Ok(1)
}

fn render_mask(
    mask: &usvg::Mask,
    surface: &mut Surface<'_>,
    ctx: &mut WalkContext<'_>,
) -> Result<u16, EncodeError> {
    let mut sb = surface.stream_builder();
    let mut sub = sb.surface();
    let mut pops = 0;
    if let Some(sub_mask) = mask.mask() {
        pops += render_mask(sub_mask, &mut sub, ctx)?;
    }
    let r = mask.rect().to_rect();
    if let Some(clip) = rect_to_clip_path(r.left(), r.top(), r.width(), r.height()) {
        sub.push_clip_path(&clip, &FillRule::NonZero);
        pops += 1;
    }
    let res = render_group(mask.root(), &mut sub, ctx);
    for _ in 0..pops {
        sub.pop();
    }
    sub.finish();
    let stream = sb.finish();
    res?;
    let mtype = match mask.kind() {
        usvg::MaskType::Luminance => MaskType::Luminosity,
        usvg::MaskType::Alpha => MaskType::Alpha,
    };
    surface.push_mask(Mask::new(stream, mtype));
    Ok(1)
}

fn decode_sha256_hex(hex: &str) -> Option<[u8; 32]> {
    let hex = hex.strip_prefix("sha256:").unwrap_or(hex);
    if hex.len() != 64 {
        return None;
    }
    let mut out = [0u8; 32];
    for (idx, chunk) in hex.as_bytes().chunks_exact(2).enumerate() {
        let s = std::str::from_utf8(chunk).ok()?;
        out[idx] = u8::from_str_radix(s, 16).ok()?;
    }
    Some(out)
}
