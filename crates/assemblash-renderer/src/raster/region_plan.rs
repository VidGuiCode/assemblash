//! Where a region render draws, so that it shows what the full render shows.
//!
//! # The cut
//!
//! The rasterizer (resvg 0.48) draws each isolated group into an image of its
//! own. An isolated group is a group with an opacity below 1, a blend mode, a
//! clip, a mask, or a filter. The rasterizer cuts that image to a window. The
//! window is five times the width and five times the height of the image the
//! render draws into. For a group at the top level, the window starts two
//! widths left of the image and two heights above it. For a group inside an
//! isolated group, the window starts two widths left of the image *of the
//! parent group*, and two heights above it.
//!
//! A full render draws into an image as large as the canvas, so the window is
//! large and the cut removes nothing that shows. A region render draws into a
//! small image, so the window is small. Two things then go wrong:
//!
//! * a blur or a shadow reads pixels that the cut removed, and
//! * the window of a group that is three isolated groups deep can be fully
//!   outside the region, so the group is not drawn at all.
//!
//! # The proof
//!
//! [`plan`] walks the tree the way the rasterizer does, with the same
//! arithmetic, and computes the image of each isolated group. For each group
//! it computes the pixels that the region needs from that group: the pixels of
//! the region, made larger by the reach of each filter between the group and
//! the region. If the image of each group contains the pixels that the region
//! needs from it, the cut does not change a pixel of the region.
//!
//! [`plan`] makes the same check for the full render. If both checks pass, the
//! region render and the full render show the same thing in the region.
//!
//! # The padding
//!
//! If the check does not pass, [`plan`] makes the image larger and checks
//! again. A larger image has a larger window. The render then draws into the
//! larger image, and the caller copies the region out of it. [`plan`] tries
//! each size in sequence, the smallest first, and each axis separately.
//!
//! The larger image has a maximum side of [`REGION_RENDER_MAX_SIDE`] pixels.
//! If no size inside that limit passes the check, [`plan`] gives `None` and
//! the caller refuses the render. A region render never gives pixels that the
//! check did not pass.
//!
//! # The reach of a filter
//!
//! * A Gaussian blur with a standard deviation of 2 pixels or more is five
//!   box blurs in sequence, each with integer arithmetic. A pixel reads from
//!   at most `3.873 × σ + 5` pixels away. The reach used here is `4 × σ + 8`.
//! * A Gaussian blur below that is a recursive filter of 8 passes on each
//!   axis. Each pixel reads from the whole row, but the weight decreases by a
//!   factor of more than 3.7 for each pixel of distance. At 128 pixels the
//!   weight is below `1e-60`. A difference of that size cannot change a
//!   result of 8 bits. The reach used here is 128.
//! * A drop shadow is a blur and an offset. An offset reads from the length of
//!   the offset away.
//! * A colour matrix, a component transfer, a blend, a composite, a merge, a
//!   flood, and a turbulence read one pixel, so they have no reach.
//! * Each other primitive, and a group with more than one filter, gets no
//!   limit: the region needs the whole image of the group.
//!
//! The reach of a filter is the sum of the reaches of its primitives. That is
//! not smaller than the reach of the longest sequence of primitives.

use resvg::tiny_skia::{IntRect, Transform};
use resvg::usvg;

/// The largest side, in pixels, of the image a padded region render draws
/// into.
///
/// A region that needs no padding is not limited here. The value is the same
/// as the largest side of a region that the server accepts, so padding does
/// not increase the largest image a preview request can cause.
pub const REGION_RENDER_MAX_SIDE: u32 = 4096;

/// The reach, in pixels, of the recursive blur.
const RECURSIVE_BLUR_REACH: f64 = 128.0;

/// The standard deviations below which the reach of the recursive blur is
/// used. The rasterizer changes to the box blur at 2. The margin makes sure
/// that a rounding difference cannot select the smaller reach.
const RECURSIVE_BLUR_BELOW: f64 = 2.5;

/// The padding steps, in pixels. Each step is 1.5 times the step before.
const PADDING_STEPS: [u32; 14] = [
    16, 24, 36, 54, 81, 122, 183, 274, 411, 617, 925, 1388, 2082, 3123,
];

/// Where a region render draws, and where the region is in that image.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) struct RegionPlan {
    /// The pixels of padding left of the region.
    pub(crate) left: u32,
    /// The pixels of padding above the region.
    pub(crate) top: u32,
    /// The width of the image the render draws into.
    pub(crate) width: u32,
    /// The height of the image the render draws into.
    pub(crate) height: u32,
}

impl RegionPlan {
    /// The plan with no padding: the image is the region.
    pub(crate) fn exact(size: (u32, u32)) -> Self {
        Self {
            left: 0,
            top: 0,
            width: size.0,
            height: size.1,
        }
    }
}

/// The transform of a region render.
///
/// The canvas is scaled, then moved so the corner of the region is `left`
/// pixels right of the corner of the image and `top` pixels below it.
///
/// `start` is the corner of the region in pixels of the full render. With no
/// padding the move is `0.0 - start`, and not a negation: a region at the
/// origin then moves by positive zero, which is the transform of the full
/// render bit for bit.
pub(crate) fn transform(scale: f32, start: (f64, f64), left: u32, top: u32) -> Transform {
    let move_x = (f64::from(left) - start.0) as f32;
    let move_y = (f64::from(top) - start.1) as f32;
    Transform::from_row(scale, 0.0, 0.0, scale, move_x, move_y)
}

/// Whether a tree has a group that the rasterizer draws into its own image.
///
/// A tree with no such group has no cut, so its region renders need no check.
pub(crate) fn has_layers(tree: &usvg::Tree) -> bool {
    group_has_layers(tree.root())
}

fn group_has_layers(group: &usvg::Group) -> bool {
    group.children().iter().any(|node| match node {
        usvg::Node::Group(group) => group.should_isolate() || group_has_layers(group),
        usvg::Node::Path(path) => {
            let fill = path.fill().map(usvg::Fill::paint);
            let stroke = path.stroke().map(usvg::Stroke::paint);
            // The content of a pattern is drawn with the same cut.
            [fill, stroke]
                .into_iter()
                .flatten()
                .any(|paint| matches!(paint, usvg::Paint::Pattern(_)))
        }
        usvg::Node::Image(image) => match image.kind() {
            usvg::ImageKind::SVG(tree) => has_layers(tree),
            _ => false,
        },
        usvg::Node::Text(text) => {
            let flattened = text.flattened();
            flattened.should_isolate() || group_has_layers(flattened)
        }
    })
}

/// Finds the smallest image a region render can draw into and still show what
/// the full render shows.
///
/// * `start` is the corner of the region in pixels of the full render.
/// * `size` is the size of the region in pixels. Each side is 1 or more.
/// * `canvas` is the size of the full render in pixels.
///
/// `None` means no image inside [`REGION_RENDER_MAX_SIDE`] passes the check.
pub(crate) fn plan(
    tree: &usvg::Tree,
    scale: f32,
    start: (f64, f64),
    size: (u32, u32),
    canvas: (u32, u32),
) -> Option<RegionPlan> {
    // The full render with the transform of the full render is the full
    // render. That needs no check, and it is the last thing to try.
    let whole_canvas = whole_canvas_plan(start, size, canvas);

    // The full render is the reference. If its own cut changes the region,
    // only an image with the same cut shows the same thing.
    let full = Walk::run(
        tree,
        Transform::from_scale(scale, scale),
        (canvas.0.max(1), canvas.1.max(1)),
        Area {
            x: Span::covering(start.0, size.0),
            y: Span::covering(start.1, size.1),
        },
    );
    if full.cut_x || full.cut_y {
        return whole_canvas;
    }

    let across = margins(start.0, size.0);
    let down = margins(start.1, size.1);
    let (mut column, mut row) = (0, 0);
    loop {
        let (x, y) = (across[column], down[row]);
        let candidate = RegionPlan {
            left: x.before,
            top: y.before,
            width: x.before + size.0 + x.after,
            height: y.before + size.1 + y.after,
        };
        let walk = Walk::run(
            tree,
            transform(scale, start, candidate.left, candidate.top),
            (candidate.width, candidate.height),
            Area {
                x: Span::sized(i64::from(candidate.left), size.0),
                y: Span::sized(i64::from(candidate.top), size.1),
            },
        );
        if !walk.cut_x && !walk.cut_y {
            // On a small canvas the whole canvas can be the smaller image.
            let pixels = |plan: &RegionPlan| u64::from(plan.width) * u64::from(plan.height);
            return match whole_canvas {
                Some(whole) if pixels(&whole) < pixels(&candidate) => Some(whole),
                _ => Some(candidate),
            };
        }
        // The image of a group on one axis depends only on the image of the
        // render on that axis. So each axis moves to its next size alone.
        if (walk.cut_x && column + 1 == across.len()) || (walk.cut_y && row + 1 == down.len()) {
            return whole_canvas;
        }
        if walk.cut_x {
            column += 1;
        }
        if walk.cut_y {
            row += 1;
        }
    }
}

/// The plan that draws the whole canvas with the transform of the full
/// render, if the region is on whole pixels inside a canvas that is not above
/// the limit.
fn whole_canvas_plan(
    start: (f64, f64),
    size: (u32, u32),
    canvas: (u32, u32),
) -> Option<RegionPlan> {
    let axis = |start: f64, size: u32, canvas: u32| -> Option<u32> {
        if canvas > REGION_RENDER_MAX_SIDE || start < 0.0 || start.fract() != 0.0 {
            return None;
        }
        let end = start + f64::from(size);
        (end <= f64::from(canvas)).then_some(start as u32)
    };
    Some(RegionPlan {
        left: axis(start.0, size.0, canvas.0)?,
        top: axis(start.1, size.1, canvas.1)?,
        width: canvas.0,
        height: canvas.1,
    })
}

/// Padding on one axis: the pixels before the region and the pixels after it.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct Margin {
    before: u32,
    after: u32,
}

/// The paddings to try on one axis, the smallest image first.
///
/// Two groups. Padding after the region only, which moves the cut of a nested
/// group away from the region at the lowest cost. And padding that starts the
/// image at the start of the canvas, with which a group that starts on the
/// canvas is not cut at its start.
fn margins(start: f64, size: u32) -> Vec<Margin> {
    let mut list = vec![Margin {
        before: 0,
        after: 0,
    }];
    let Some(room) = REGION_RENDER_MAX_SIDE.checked_sub(size) else {
        return list;
    };
    let steps = |room: u32| {
        PADDING_STEPS
            .into_iter()
            .filter(move |step| *step < room)
            .chain((room > 0).then_some(room))
    };
    list.extend(steps(room).map(|after| Margin { before: 0, after }));
    let to_origin = start.ceil();
    if to_origin >= 1.0 && to_origin <= f64::from(room) {
        let before = to_origin as u32;
        list.push(Margin { before, after: 0 });
        list.extend(steps(room - before).map(|after| Margin { before, after }));
    }
    list.sort_by_key(|margin| margin.before + margin.after);
    list
}

/// A range of whole pixels on one axis. `end` is not in the range.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct Span {
    start: i64,
    end: i64,
}

impl Span {
    fn sized(start: i64, size: u32) -> Self {
        Self {
            start,
            end: start + i64::from(size),
        }
    }

    /// The whole pixels that `size` pixels from a start that is possibly not
    /// whole can touch.
    fn covering(start: f64, size: u32) -> Self {
        let first = start.floor() as i64;
        Self {
            start: first,
            end: first.saturating_add(i64::from(size)).saturating_add(1),
        }
    }

    fn is_empty(self) -> bool {
        self.end <= self.start
    }

    fn intersect(self, other: Self) -> Self {
        Self {
            start: self.start.max(other.start),
            end: self.end.min(other.end),
        }
    }

    fn contains(self, other: Self) -> bool {
        other.is_empty() || (self.start <= other.start && other.end <= self.end)
    }

    fn grow(self, by: i64) -> Self {
        Self {
            start: self.start.saturating_sub(by),
            end: self.end.saturating_add(by),
        }
    }

    fn moved(self, by: i64) -> Self {
        Self {
            start: self.start.saturating_sub(by),
            end: self.end.saturating_sub(by),
        }
    }
}

/// A rectangle of whole pixels.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct Area {
    x: Span,
    y: Span,
}

impl Area {
    fn of(rect: IntRect) -> Self {
        Self {
            x: Span::sized(i64::from(rect.x()), rect.width()),
            y: Span::sized(i64::from(rect.y()), rect.height()),
        }
    }

    fn is_empty(self) -> bool {
        self.x.is_empty() || self.y.is_empty()
    }

    fn intersect(self, other: Self) -> Self {
        Self {
            x: self.x.intersect(other.x),
            y: self.y.intersect(other.y),
        }
    }
}

/// How far from a pixel a filter reads.
#[derive(Debug, Clone, Copy, PartialEq)]
enum Reach {
    /// At most this many pixels on each axis.
    Pixels { x: f64, y: f64 },
    /// No limit that this module knows.
    Whole,
}

fn filters_reach(filters: &[std::sync::Arc<usvg::filter::Filter>], transform: Transform) -> Reach {
    use usvg::filter::Kind;

    // The second filter of a group reads the result of the first one through
    // a filter region of its own. That case is not analysed here.
    let [filter] = filters else {
        return Reach::Whole;
    };
    // The rasterizer scales each length of a filter with these two numbers.
    let (scale_x, scale_y) = transform.get_scale();
    let (scale_x, scale_y) = (f64::from(scale_x), f64::from(scale_y));
    let offset = |dx: f32, dy: f32| {
        (
            (f64::from(dx) * scale_x).abs() + 1.0,
            (f64::from(dy) * scale_y).abs() + 1.0,
        )
    };
    let blur = |x: f32, y: f32| {
        let (x, y) = (f64::from(x) * scale_x, f64::from(y) * scale_y);
        if x.max(y) < RECURSIVE_BLUR_BELOW {
            (RECURSIVE_BLUR_REACH, RECURSIVE_BLUR_REACH)
        } else {
            (4.0 * x + 8.0, 4.0 * y + 8.0)
        }
    };

    let (mut reach_x, mut reach_y) = (0.0_f64, 0.0_f64);
    for primitive in filter.primitives() {
        let (x, y) = match primitive.kind() {
            Kind::GaussianBlur(fe) => blur(fe.std_dev_x().get(), fe.std_dev_y().get()),
            Kind::DropShadow(fe) => {
                let (blur_x, blur_y) = blur(fe.std_dev_x().get(), fe.std_dev_y().get());
                let (offset_x, offset_y) = offset(fe.dx(), fe.dy());
                (blur_x + offset_x, blur_y + offset_y)
            }
            Kind::Offset(fe) => offset(fe.dx(), fe.dy()),
            Kind::Blend(_)
            | Kind::ColorMatrix(_)
            | Kind::ComponentTransfer(_)
            | Kind::Composite(_)
            | Kind::Flood(_)
            | Kind::Merge(_)
            | Kind::Turbulence(_) => (0.0, 0.0),
            Kind::ConvolveMatrix(_)
            | Kind::DiffuseLighting(_)
            | Kind::DisplacementMap(_)
            | Kind::Image(_)
            | Kind::Morphology(_)
            | Kind::SpecularLighting(_)
            | Kind::Tile(_) => return Reach::Whole,
        };
        reach_x += x;
        reach_y += y;
    }
    if reach_x.is_finite() && reach_y.is_finite() {
        Reach::Pixels {
            x: reach_x,
            y: reach_y,
        }
    } else {
        Reach::Whole
    }
}

/// The window the rasterizer cuts the image of a group to, for a render that
/// draws into an image of this size. The arithmetic of `max_filter_bbox` in
/// resvg.
fn cut_window(width: u32, height: u32) -> Area {
    let window = IntRect::from_xywh(
        i32::try_from(width).unwrap_or(i32::MAX).saturating_mul(-2),
        i32::try_from(height).unwrap_or(i32::MAX).saturating_mul(-2),
        width.saturating_mul(5),
        height.saturating_mul(5),
    );
    match window {
        Some(window) => Area::of(window),
        None => {
            let span = Span {
                start: i64::from(i32::MIN / 2),
                end: i64::from(i32::MAX / 2),
            };
            Area { x: span, y: span }
        }
    }
}

/// One walk of a tree for one image: whether the cut removes pixels that the
/// region needs, on each axis.
#[derive(Debug, Default)]
struct Walk {
    cut_x: bool,
    cut_y: bool,
}

impl Walk {
    /// Walks the tree as `resvg::render(tree, transform, image)` draws it,
    /// for an image of `size` pixels. `need` is the region in that image.
    fn run(tree: &usvg::Tree, transform: Transform, size: (u32, u32), need: Area) -> Self {
        let mut walk = Self::default();
        walk.nodes(
            tree.root(),
            cut_window(size.0, size.1),
            transform,
            size,
            need,
        );
        walk
    }

    /// `render_nodes` in resvg. `size` is the size of the image the nodes are
    /// drawn into, and `need` is the part of it that has to be right.
    fn nodes(
        &mut self,
        parent: &usvg::Group,
        window: Area,
        transform: Transform,
        size: (u32, u32),
        need: Area,
    ) {
        for node in parent.children() {
            match node {
                usvg::Node::Group(group) => self.group(group, window, transform, size, need),
                usvg::Node::Path(path) => self.path(path, window, transform),
                usvg::Node::Image(image) => {
                    // An SVG image is a render of its own into an image of
                    // the same size, so its window comes from that size.
                    if let (true, usvg::ImageKind::SVG(tree)) = (image.is_visible(), image.kind()) {
                        let window = cut_window(size.0, size.1);
                        self.nodes(tree.root(), window, transform, size, need);
                    }
                }
                usvg::Node::Text(text) => {
                    self.group(text.flattened(), window, transform, size, need);
                }
            }
        }
    }

    /// `render_group` in resvg.
    fn group(
        &mut self,
        group: &usvg::Group,
        window: Area,
        transform: Transform,
        size: (u32, u32),
        need: Area,
    ) {
        let transform = transform.pre_concat(group.transform());
        if !group.should_isolate() {
            self.nodes(group, window, transform, size, need);
            return;
        }

        // A group with no area after the transform is not drawn by a render
        // of any size.
        let Some(bbox) = group.layer_bounding_box().transform(transform) else {
            return;
        };
        let filtered = !group.filters().is_empty();
        let whole = if filtered {
            IntRect::from_xywh(
                bbox.x().floor() as i32,
                bbox.y().floor() as i32,
                bbox.width().ceil().max(1.0) as u32,
                bbox.height().ceil().max(1.0) as u32,
            )
        } else {
            whole_layer_of_plain_group(bbox)
        };
        let Some(whole) = whole else {
            // The rasterizer drops a group whose image does not fit its
            // integer arithmetic. No size is proved right for it.
            self.cut_x = true;
            self.cut_y = true;
            return;
        };
        let whole_area = Area::of(whole);

        // What this group has to show, then what it has to read for that.
        let shown = need.intersect(whole_area);
        if shown.is_empty() {
            return;
        }
        let reach = if filtered {
            filters_reach(group.filters(), transform)
        } else {
            Reach::Pixels { x: 0.0, y: 0.0 }
        };
        let wanted = match reach {
            Reach::Pixels { x, y } => Area {
                x: shown.x.grow(x.ceil() as i64),
                y: shown.y.grow(y.ceil() as i64),
            }
            .intersect(whole_area),
            Reach::Whole => whole_area,
        };

        // `fit_to_rect` in resvg: the image of the group is cut to the window.
        let layer = whole_area.intersect(window);
        self.cut_x |= !layer.x.contains(wanted.x);
        self.cut_y |= !layer.y.contains(wanted.y);
        let (Ok(layer_x), Ok(layer_y), Ok(layer_width), Ok(layer_height)) = (
            i32::try_from(layer.x.start),
            i32::try_from(layer.y.start),
            u32::try_from(layer.x.end - layer.x.start),
            u32::try_from(layer.y.end - layer.y.start),
        ) else {
            return;
        };
        if layer.is_empty() {
            // The group is not drawn, and the two lines above recorded it.
            return;
        }

        // The children are drawn into the image of the group, so they move by
        // its corner. The arithmetic of `shift_ts` in resvg.
        let dx = bbox.x() - (bbox.x() - layer_x as f32);
        let dy = bbox.y() - (bbox.y() - layer_y as f32);
        let transform = Transform::from_translate(-dx, -dy).pre_concat(transform);
        let size = (layer_width, layer_height);
        let need = Area {
            x: wanted.x.moved(layer.x.start),
            y: wanted.y.moved(layer.y.start),
        };
        self.nodes(group, window, transform, size, need);

        // A clip path is drawn with no cut. A mask is drawn as nodes into an
        // image as large as the image of the group, with the same window.
        let mut mask = group.mask();
        while let Some(current) = mask {
            if current.root().children().is_empty() {
                break;
            }
            self.nodes(current.root(), window, transform, size, need);
            mask = current.mask();
        }
    }

    /// The pattern of a fill or a stroke is drawn as nodes into an image of
    /// one tile, with the window of the render. `render_pattern_pixmap` in
    /// resvg.
    fn path(&mut self, path: &usvg::Path, window: Area, transform: Transform) {
        if !path.is_visible() {
            return;
        }
        let fill = path.fill().map(usvg::Fill::paint);
        let stroke = path.stroke().map(usvg::Stroke::paint);
        for paint in [fill, stroke].into_iter().flatten() {
            let usvg::Paint::Pattern(pattern) = paint else {
                continue;
            };
            let (scale_x, scale_y) = transform.pre_concat(pattern.transform()).get_scale();
            let rect = pattern.rect();
            let width = (rect.width() * scale_x).round() as u32;
            let height = (rect.height() * scale_y).round() as u32;
            if width == 0 || height == 0 {
                continue;
            }
            let need = Area {
                x: Span::sized(0, width),
                y: Span::sized(0, height),
            };
            self.nodes(
                pattern.root(),
                window,
                Transform::from_scale(scale_x, scale_y),
                (width, height),
                need,
            );
        }
    }
}

/// The image of an isolated group with no filter, before the cut: its
/// bounding box and 2 pixels on each side. The arithmetic of `render_group`
/// in resvg.
fn whole_layer_of_plain_group(bbox: usvg::NonZeroRect) -> Option<IntRect> {
    IntRect::from_xywh(
        (bbox.x().floor() as i32).checked_sub(2)?,
        (bbox.y().floor() as i32).checked_sub(2)?,
        (bbox.width().ceil() as u32).checked_add(4)?,
        (bbox.height().ceil() as u32).checked_add(4)?,
    )
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

    use super::*;

    #[test]
    fn the_paddings_of_an_axis_are_in_sequence_and_inside_the_limit() {
        let list = margins(1000.0, 400);
        assert_eq!(
            list[0],
            Margin {
                before: 0,
                after: 0
            }
        );
        let sizes: Vec<u32> = list.iter().map(|m| m.before + m.after).collect();
        assert!(sizes.windows(2).all(|pair| pair[0] <= pair[1]));
        assert!(list
            .iter()
            .all(|m| m.before + 400 + m.after <= REGION_RENDER_MAX_SIDE));
        assert!(
            list.contains(&Margin {
                before: 0,
                after: REGION_RENDER_MAX_SIDE - 400
            }),
            "the largest padding after the region"
        );
        assert!(
            list.contains(&Margin {
                before: 1000,
                after: 0
            }),
            "the image that starts at the start of the canvas"
        );

        // A region as large as the limit, or larger, gets no padding.
        for size in [REGION_RENDER_MAX_SIDE, REGION_RENDER_MAX_SIDE + 1] {
            assert_eq!(
                margins(10.0, size),
                vec![Margin {
                    before: 0,
                    after: 0
                }]
            );
        }
    }

    #[test]
    fn the_whole_canvas_is_a_plan_for_a_region_on_whole_pixels_only() {
        let plan = whole_canvas_plan((40.0, 60.0), (100, 50), (800, 600));
        assert_eq!(
            plan,
            Some(RegionPlan {
                left: 40,
                top: 60,
                width: 800,
                height: 600
            })
        );
        assert_eq!(whole_canvas_plan((40.5, 60.0), (100, 50), (800, 600)), None);
        assert_eq!(
            whole_canvas_plan((750.0, 60.0), (100, 50), (800, 600)),
            None
        );
        assert_eq!(
            whole_canvas_plan((40.0, 60.0), (100, 50), (REGION_RENDER_MAX_SIDE + 1, 600)),
            None
        );
    }

    #[test]
    fn the_transform_with_no_padding_moves_by_positive_zero_at_the_origin() {
        let at_origin = transform(2.0, (0.0, 0.0), 0, 0);
        assert_eq!(at_origin.tx.to_bits(), 0.0_f32.to_bits());
        assert_eq!(at_origin.ty.to_bits(), 0.0_f32.to_bits());
        assert_eq!(at_origin, Transform::from_scale(2.0, 2.0));
        let padded = transform(2.0, (100.0, 40.0), 16, 8);
        assert_eq!((padded.tx, padded.ty), (-84.0, -32.0));
    }
}
