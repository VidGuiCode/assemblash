//! Paint, geometry and path conversions from `resvg::usvg` and styled-text
//! descriptors to `krilla`.

use krilla::blend::BlendMode;
use krilla::color::{luma, rgb};
use krilla::geom::{Path, PathBuilder, Rect, Transform};
use krilla::num::NormalizedF32;
use krilla::paint::{
    Fill, FillRule, LineCap, LineJoin, LinearGradient, Paint, Pattern, RadialGradient,
    SpreadMethod, Stop, Stroke, StrokeDash,
};
use krilla::stream::StreamBuilder;
use resvg::{tiny_skia, usvg};

use crate::raster::EncodeError;

use super::walk::{render_group, WalkContext};
use super::{VectorGradientStop, VectorLineJoin, VectorPaint, VectorStroke};

pub(super) fn convert_paint(
    paint: &usvg::Paint,
    mut stream_builder: StreamBuilder,
    ctx: &mut WalkContext<'_>,
    additional_transform: usvg::Transform,
) -> Result<Paint, EncodeError> {
    match paint {
        usvg::Paint::Color(c) => Ok(rgb_or_luma(c.red, c.green, c.blue)),
        usvg::Paint::LinearGradient(lg) => Ok(LinearGradient {
            x1: lg.x1(),
            y1: lg.y1(),
            x2: lg.x2(),
            y2: lg.y2(),
            transform: usvg_to_krilla_transform(additional_transform.pre_concat(lg.transform())),
            spread_method: convert_spread_method(lg.spread_method()),
            stops: lg.stops().iter().map(convert_stop).collect(),
            anti_alias: false,
        }
        .into()),
        usvg::Paint::RadialGradient(rg) => Ok(RadialGradient {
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
        .into()),
        usvg::Paint::Pattern(pat) => {
            let mut surface = stream_builder.surface();
            render_group(pat.root(), &mut surface, ctx)?;
            surface.finish();
            let stream = stream_builder.finish();
            Ok(Pattern {
                stream,
                transform: usvg_to_krilla_transform(
                    additional_transform.pre_concat(pat.transform()).pre_concat(
                        usvg::Transform::from_translate(pat.rect().x(), pat.rect().y()),
                    ),
                ),
                width: pat.rect().width(),
                height: pat.rect().height(),
            }
            .into())
        }
    }
}

pub(super) fn convert_fill(
    fill: &usvg::Fill,
    sb: StreamBuilder,
    ctx: &mut WalkContext<'_>,
    additional_transform: usvg::Transform,
) -> Result<Fill, EncodeError> {
    Ok(Fill {
        paint: convert_paint(fill.paint(), sb, ctx, additional_transform)?,
        opacity: NormalizedF32::new(fill.opacity().get()).unwrap_or(NormalizedF32::ONE),
        rule: convert_fill_rule(fill.rule()),
    })
}

pub(super) fn convert_stroke(
    stroke: &usvg::Stroke,
    sb: StreamBuilder,
    ctx: &mut WalkContext<'_>,
    additional_transform: usvg::Transform,
) -> Result<Stroke, EncodeError> {
    let dash = stroke.dasharray().map(|arr| StrokeDash {
        offset: stroke.dashoffset(),
        array: arr.to_vec(),
    });
    Ok(Stroke {
        paint: convert_paint(stroke.paint(), sb, ctx, additional_transform)?,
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
    })
}

pub(super) fn convert_vector_fill(
    paint: &VectorPaint,
    additional_transform: usvg::Transform,
) -> Fill {
    let (krilla_paint, opacity) = convert_vector_paint(paint, additional_transform);
    Fill {
        paint: krilla_paint,
        opacity,
        rule: FillRule::NonZero,
    }
}

pub(super) fn convert_vector_stroke(
    stroke: &VectorStroke,
    additional_transform: usvg::Transform,
) -> Stroke {
    let (krilla_paint, opacity) = convert_vector_paint(&stroke.paint, additional_transform);
    Stroke {
        paint: krilla_paint,
        width: stroke.width,
        miter_limit: 4.0,
        line_cap: LineCap::Butt,
        line_join: match stroke.line_join {
            VectorLineJoin::Miter => LineJoin::Miter,
            VectorLineJoin::Round => LineJoin::Round,
            VectorLineJoin::Bevel => LineJoin::Bevel,
        },
        opacity,
        dash: None,
    }
}

fn convert_vector_paint(
    paint: &VectorPaint,
    additional_transform: usvg::Transform,
) -> (Paint, NormalizedF32) {
    match paint {
        VectorPaint::Solid { r, g, b, alpha } => (
            rgb_or_luma(*r, *g, *b),
            NormalizedF32::new(alpha.clamp(0.0, 1.0)).unwrap_or(NormalizedF32::ONE),
        ),
        VectorPaint::LinearGradient {
            x1,
            y1,
            x2,
            y2,
            transform,
            stops,
        } => {
            let grad_ts = array_to_usvg_transform(*transform);
            (
                LinearGradient {
                    x1: *x1,
                    y1: *y1,
                    x2: *x2,
                    y2: *y2,
                    transform: usvg_to_krilla_transform(additional_transform.pre_concat(grad_ts)),
                    spread_method: SpreadMethod::Pad,
                    stops: stops.iter().map(convert_vector_stop).collect(),
                    anti_alias: false,
                }
                .into(),
                NormalizedF32::ONE,
            )
        }
        VectorPaint::RadialGradient {
            cx,
            cy,
            r,
            fx,
            fy,
            transform,
            stops,
        } => {
            let grad_ts = array_to_usvg_transform(*transform);
            (
                RadialGradient {
                    cx: *cx,
                    cy: *cy,
                    cr: *r,
                    fx: *fx,
                    fy: *fy,
                    fr: 0.0,
                    transform: usvg_to_krilla_transform(additional_transform.pre_concat(grad_ts)),
                    spread_method: SpreadMethod::Pad,
                    stops: stops.iter().map(convert_vector_stop).collect(),
                    anti_alias: false,
                }
                .into(),
                NormalizedF32::ONE,
            )
        }
    }
}

fn rgb_or_luma(r: u8, g: u8, b: u8) -> Paint {
    if r == g && g == b {
        luma::Color::new(r).into()
    } else {
        rgb::Color::new(r, g, b).into()
    }
}

fn convert_vector_stop(stop: &VectorGradientStop) -> Stop {
    Stop {
        offset: NormalizedF32::new(stop.offset.clamp(0.0, 1.0)).unwrap_or(NormalizedF32::ZERO),
        color: rgb::Color::new(stop.r, stop.g, stop.b).into(),
        opacity: NormalizedF32::new(stop.alpha.clamp(0.0, 1.0)).unwrap_or(NormalizedF32::ONE),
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

pub(super) fn convert_fill_rule(rule: usvg::FillRule) -> FillRule {
    match rule {
        usvg::FillRule::NonZero => FillRule::NonZero,
        usvg::FillRule::EvenOdd => FillRule::EvenOdd,
    }
}

pub(super) fn convert_blend_mode(bm: usvg::BlendMode) -> BlendMode {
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

pub(super) fn usvg_to_krilla_transform(ts: usvg::Transform) -> Transform {
    Transform::from_row(ts.sx, ts.ky, ts.kx, ts.sy, ts.tx, ts.ty)
}

fn array_to_usvg_transform(m: [f32; 6]) -> usvg::Transform {
    usvg::Transform::from_row(m[0], m[1], m[2], m[3], m[4], m[5])
}

pub(super) fn rect_to_clip_path(x: f32, y: f32, w: f32, h: f32) -> Option<Path> {
    let r = Rect::from_xywh(x, y, w, h)?;
    let mut pb = PathBuilder::new();
    pb.move_to(r.left(), r.top());
    pb.line_to(r.right(), r.top());
    pb.line_to(r.right(), r.bottom());
    pb.line_to(r.left(), r.bottom());
    pb.close();
    pb.finish()
}

pub(super) fn usvg_path_to_krilla(path: &usvg::Path) -> Option<Path> {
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
