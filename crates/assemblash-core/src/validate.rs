//! Document validation.
//!
//! Validation is separate from parsing on purpose: parsing accepts anything
//! shaped like a document (including keys from future versions), and
//! validation then says precisely what is wrong with it.

use std::collections::HashSet;

use crate::document::{
    CanvasGuides, Clip, Color, Document, Effect, GradientCenter, GradientStop, GuideAxis,
    GuideEntry, Layer, LayerKind, ShapeKind, ShapeLayer, UnknownGradient, MAX_CANVAS_GUIDES,
};
use crate::error::{ValidationError, ValidationErrors};
use crate::ids::AssetId;
use crate::SCHEMA_VERSION;

/// Checks a document and reports every problem found.
///
/// The schema version is checked first and, if unsupported, is reported alone:
/// field-level complaints about a document from a future version would be
/// noise.
pub fn validate(document: &Document) -> Result<(), ValidationErrors> {
    if document.schema_version != SCHEMA_VERSION {
        return Err(ValidationErrors::new(vec![
            ValidationError::UnsupportedSchemaVersion {
                found: document.schema_version,
                supported: SCHEMA_VERSION,
            },
        ]));
    }

    let mut errors = Vec::new();

    if !document.id.is_well_formed() {
        errors.push(ValidationError::MalformedId {
            id: document.id.to_string(),
            expected: "doc",
        });
    }

    check_canvas(document, &mut errors);
    check_assets(document, &mut errors);
    check_presets(document, &mut errors);

    let known_assets: HashSet<&AssetId> = document.assets.iter().map(|a| &a.id).collect();
    let mut seen_layers = HashSet::new();
    document.walk_layers(&mut |layer| {
        check_layer(layer, &known_assets, &mut errors);
        if !seen_layers.insert(layer.id.clone()) {
            errors.push(ValidationError::DuplicateLayerId {
                id: layer.id.clone(),
            });
        }
    });

    if errors.is_empty() {
        Ok(())
    } else {
        Err(ValidationErrors::new(errors))
    }
}

/// The checks `updateCanvas` makes on the bleed and margins of the canvas
/// it leaves.
///
/// * A `bleed` or `margins` that the request sets must have finite sides of
///   zero or more.
/// * When the request sets `margins`, `width`, or `height`, the margins must
///   leave a safe area: left plus right is less than the width, and top plus
///   bottom is less than the height.
///
/// [`validate`] does not make these checks, so a document never fails to
/// load because of its bleed or margins. A request that changes neither the
/// insets nor the size keeps the insets as they are.
pub fn check_canvas_update(
    request: &crate::ops::UpdateCanvas,
    canvas: &crate::document::Canvas,
) -> Result<(), ValidationErrors> {
    let mut errors = Vec::new();
    for (field, set) in [("bleed", &request.bleed), ("margins", &request.margins)] {
        let Some(Some(insets)) = set else { continue };
        for (side, value) in insets.sides() {
            if !value.is_finite() || value < 0.0 {
                errors.push(ValidationError::InvalidCanvasInset { field, side, value });
            }
        }
    }
    let resizes = request.width.is_some() || request.height.is_some();
    if let (true, Some(margins)) = (resizes || request.margins.is_some(), &canvas.margins) {
        for (dimension, first, second, total, size) in [
            (
                "width",
                "left",
                "right",
                margins.left + margins.right,
                canvas.width,
            ),
            (
                "height",
                "top",
                "bottom",
                margins.top + margins.bottom,
                canvas.height,
            ),
        ] {
            if total.is_finite() && size.is_finite() && total >= size {
                errors.push(ValidationError::CanvasMarginsTooLarge {
                    dimension,
                    first,
                    second,
                    total,
                    size,
                });
            }
        }
    }
    if errors.is_empty() {
        Ok(())
    } else {
        Err(ValidationErrors::new(errors))
    }
}

/// The checks `updateCanvas` makes on the guides that it sets.
///
/// An entry that the canvas already has is always accepted. So a client can
/// change one guide beside a guide that a smaller canvas left outside, or
/// beside an entry of a later release. This includes an entry that only went
/// through JavaScript, which writes `45.0` as `45`. Each other entry must be a
/// guide on the canvas, both edges included, at a position that no other guide
/// has.
///
/// [`validate`] does not make these checks, so a document never fails to load
/// because of its guides.
pub(crate) fn check_guides_update(
    request: &crate::ops::UpdateCanvas,
    before: &crate::document::Canvas,
    after: &crate::document::Canvas,
) -> Result<(), ValidationErrors> {
    let Some(entries) = request.guides.as_deref().filter(|list| !list.is_empty()) else {
        return Ok(());
    };
    if matches!(before.guides, Some(CanvasGuides::Other(_))) {
        return Err(ValidationErrors::new(vec![
            ValidationError::UnreadableCanvasGuides,
        ]));
    }
    let present = before
        .guides
        .as_ref()
        .map_or(&[][..], CanvasGuides::entries);
    if entries.len() > MAX_CANVAS_GUIDES.max(present.len()) {
        return Err(ValidationErrors::new(vec![
            ValidationError::TooManyCanvasGuides {
                count: entries.len(),
                limit: MAX_CANVAS_GUIDES,
            },
        ]));
    }
    let mut unused: Vec<&GuideEntry> = present.iter().collect();
    let mut take = |entry: &GuideEntry, is: fn(&GuideEntry, &GuideEntry) -> bool| {
        let at = unused.iter().position(|kept| is(kept, entry));
        at.map(|at| unused.remove(at)).is_some()
    };
    // The exact entries first, so that a near one does not take their place.
    let exact: Vec<bool> = entries
        .iter()
        .map(|entry| take(entry, |a, b| a == b))
        .collect();
    let mut errors = Vec::new();
    for (index, entry) in entries.iter().enumerate() {
        if exact[index] || take(entry, same_entry) {
            continue;
        }
        let Some(guide) = entry.guide() else {
            errors.push(ValidationError::InvalidCanvasGuide { number: index + 1 });
            continue;
        };
        let (axis, position) = (guide.axis.as_str(), guide.position);
        let size = match guide.axis {
            GuideAxis::Horizontal => after.height,
            GuideAxis::Vertical => after.width,
        };
        if !(0.0..=size).contains(&position) {
            errors.push(ValidationError::CanvasGuideOutside {
                axis,
                position,
                size,
            });
        }
        let same = |other: &GuideEntry| {
            other
                .guide()
                .is_some_and(|other| other.axis == guide.axis && other.position == position)
        };
        if entries.iter().filter(|other| same(other)).count() > 1 {
            errors.push(ValidationError::DuplicateCanvasGuide { axis, position });
        }
    }
    if errors.is_empty() {
        Ok(())
    } else {
        Err(ValidationErrors::new(errors))
    }
}

/// Whether two entries are the same for a client that has one kind of number.
fn same_entry(kept: &GuideEntry, sent: &GuideEntry) -> bool {
    match (serde_json::to_value(kept), serde_json::to_value(sent)) {
        (Ok(kept), Ok(sent)) => same_json(&kept, &sent),
        _ => false,
    }
}

/// Equal JSON values, where a float and an integer can be the same number.
/// Only an integer that JavaScript has exactly can be one: a larger one comes
/// back from there as another number near it.
fn same_json(left: &serde_json::Value, right: &serde_json::Value) -> bool {
    use serde_json::Value;
    match (left, right) {
        (Value::Number(a), Value::Number(b)) => a == b || same_number(a, b) || same_number(b, a),
        (Value::Array(a), Value::Array(b)) => {
            a.len() == b.len() && a.iter().zip(b).all(|(a, b)| same_json(a, b))
        }
        (Value::Object(a), Value::Object(b)) => {
            a.len() == b.len()
                && a.iter()
                    .all(|(key, a)| b.get(key).is_some_and(|b| same_json(a, b)))
        }
        _ => left == right,
    }
}

/// Whether an integer is exact in JavaScript and has the value of a float.
fn same_number(integer: &serde_json::Number, float: &serde_json::Number) -> bool {
    const EXACT: i64 = (1 << 53) - 1;
    float.is_f64()
        && integer
            .as_i64()
            .is_some_and(|value| (-EXACT..=EXACT).contains(&value))
        && integer.as_f64() == float.as_f64()
}

fn check_canvas(document: &Document, errors: &mut Vec<ValidationError>) {
    for (dimension, value) in [
        ("width", document.canvas.width),
        ("height", document.canvas.height),
    ] {
        if !value.is_finite() || value <= 0.0 {
            errors.push(ValidationError::InvalidCanvasDimension { dimension, value });
        }
    }

    // Bleed and margins are not checked here. Releases before 1.14.0 keep
    // them as unknown canvas fields and can resize a canvas below its
    // margins, and such a document must still load. `updateCanvas` checks
    // them when it sets them: see [`check_canvas_update`].

    if let Some(background) = &document.canvas.background {
        check_color(background, "canvas background", errors);
    }
    if let Some(background) = &document.canvas.background_image {
        if !document
            .assets
            .iter()
            .any(|asset| asset.id == background.asset)
        {
            errors.push(ValidationError::DanglingCanvasBackgroundAsset {
                asset: background.asset.clone(),
            });
        }
    }
}

fn check_assets(document: &Document, errors: &mut Vec<ValidationError>) {
    let mut seen = HashSet::new();
    for asset in &document.assets {
        if !asset.id.is_well_formed() {
            errors.push(ValidationError::MalformedId {
                id: asset.id.to_string(),
                expected: "asset",
            });
        }
        if !seen.insert(asset.id.clone()) {
            errors.push(ValidationError::DuplicateAssetId {
                id: asset.id.clone(),
            });
        }
        if !is_safe_relative_path(&asset.path) {
            errors.push(ValidationError::InvalidAssetPath {
                asset: asset.id.clone(),
                path: asset.path.clone(),
            });
        }
        if !is_sha256(&asset.hash) {
            errors.push(ValidationError::InvalidAssetHash {
                asset: asset.id.clone(),
                hash: asset.hash.clone(),
            });
        }
    }
}

/// Checks the document's presets.
///
/// Only what makes a preset *unusable* is an error: a duplicate name means one
/// of them can never be applied. The properties themselves are checked by the
/// operation that stores one, and again by the update it compiles to, so a
/// preset cannot carry a style the engine would refuse to draw.
fn check_presets(document: &Document, errors: &mut Vec<ValidationError>) {
    let mut seen = HashSet::new();
    for preset in &document.presets {
        if !seen.insert(preset.name.as_str()) {
            errors.push(ValidationError::DuplicatePreset {
                name: preset.name.clone(),
            });
        }
        let context = format!("preset {:?}", preset.name);
        if let Some(value) = preset.properties.paragraph_spacing {
            if !value.is_finite() || value < 0.0 {
                errors.push(ValidationError::InvalidPresetProperty {
                    name: preset.name.clone(),
                    field: "paragraphSpacing",
                    expected: "finite and nonnegative",
                    value,
                });
            }
        }
        for (field, paint) in [
            ("color", preset.properties.color.as_ref()),
            ("fill", preset.properties.fill.as_ref()),
            (
                "stroke.color",
                preset
                    .properties
                    .stroke
                    .as_ref()
                    .map(|stroke| &stroke.color),
            ),
        ] {
            if let Some(paint) = paint {
                check_color(paint, &format!("{context} {field}"), errors);
            }
        }
        if let Some(effects) = &preset.properties.effects {
            for effect in effects {
                if let Effect::DropShadow { color, .. } = effect {
                    check_color(color, &format!("{context} dropShadow.color"), errors);
                }
            }
        }
    }
}

fn check_layer(layer: &Layer, known_assets: &HashSet<&AssetId>, errors: &mut Vec<ValidationError>) {
    if !layer.id.is_well_formed() {
        errors.push(ValidationError::MalformedId {
            id: layer.id.to_string(),
            expected: "layer",
        });
    }

    let t = &layer.transform;
    for (field, value) in [("x", t.x), ("y", t.y), ("rotation", t.rotation)] {
        if !value.is_finite() {
            errors.push(ValidationError::InvalidTransform {
                layer: layer.id.clone(),
                field,
                value,
            });
        }
    }
    for (field, value) in [("width", t.width), ("height", t.height)] {
        if !value.is_finite() || value < 0.0 {
            errors.push(ValidationError::InvalidTransform {
                layer: layer.id.clone(),
                field,
                value,
            });
        }
    }

    if !layer.opacity.is_finite() || !(0.0..=1.0).contains(&layer.opacity) {
        errors.push(ValidationError::InvalidOpacity {
            layer: layer.id.clone(),
            value: layer.opacity,
        });
    }

    check_effects(layer, errors);

    // Clip checks, on every kind: the radius follows the shape-rect
    // precedent — finite, 0 or more, no upper bound, because a radius larger
    // than the box clamps to a stadium when drawn. A path clip's `d` is
    // checked against the path grammar here, so a loaded document that
    // carries one this build cannot draw is named precisely. A `Clip::Other`
    // is *not* an error here, exactly as a `ShapeKind::Other` is not:
    // preserving a newer build's clip is the point, and it is refused where
    // it matters — on `update`, and at render.
    match &layer.clip {
        Some(Clip::Rect { corner_radius, .. }) => {
            if !corner_radius.is_finite() || *corner_radius < 0.0 {
                errors.push(ValidationError::InvalidShape {
                    layer: layer.id.clone(),
                    field: "clip.cornerRadius",
                    expected: "a finite number of 0 or more",
                    value: *corner_radius,
                });
            }
        }
        Some(Clip::Path { d, .. }) => {
            if let Err(error) = crate::path::validate(d) {
                errors.push(ValidationError::InvalidPath {
                    layer: layer.id.clone(),
                    reason: error.to_string(),
                });
            }
        }
        _ => {}
    }

    match &layer.kind {
        LayerKind::Text(text) => {
            if !text.font_size.is_finite() || text.font_size <= 0.0 {
                errors.push(ValidationError::InvalidFontSize {
                    layer: layer.id.clone(),
                    value: text.font_size,
                });
            }
            if !text.line_height.is_finite() || text.line_height <= 0.0 {
                errors.push(ValidationError::InvalidLineHeight {
                    layer: layer.id.clone(),
                    value: text.line_height,
                });
            }
            if !text.paragraph_spacing.is_finite() || text.paragraph_spacing < 0.0 {
                errors.push(ValidationError::InvalidShape {
                    layer: layer.id.clone(),
                    field: "paragraphSpacing",
                    expected: "finite and nonnegative",
                    value: text.paragraph_spacing,
                });
            }
            if !(100..=900).contains(&text.font_weight) {
                errors.push(ValidationError::InvalidShape {
                    layer: layer.id.clone(),
                    field: "fontWeight",
                    expected: "between 100 and 900",
                    value: f64::from(text.font_weight),
                });
            }
            // Any finite value, as for runs: a negative value tightens the
            // text (1.16.0). The renderer refuses a value that leaves a
            // character with no advance, because that needs the font.
            if !text.letter_spacing.is_finite() {
                errors.push(ValidationError::InvalidShape {
                    layer: layer.id.clone(),
                    field: "letterSpacing",
                    expected: "a finite number",
                    value: text.letter_spacing,
                });
            }
            if let Some(stroke) = &text.stroke {
                if !stroke.width.is_finite() || stroke.width < 0.0 {
                    errors.push(ValidationError::InvalidShape {
                        layer: layer.id.clone(),
                        field: "stroke.width",
                        expected: "a finite number of 0 or more",
                        value: stroke.width,
                    });
                }
                check_dash_array(layer, &stroke.dash_array, errors);
                check_color(&stroke.color, &format!("layer {} stroke", layer.id), errors);
            }
            if let Some(color) = &text.color {
                check_color(color, &format!("layer {}", layer.id), errors);
            }
        }
        LayerKind::Image(image) => {
            if !known_assets.contains(&image.asset) {
                errors.push(ValidationError::DanglingAssetRef {
                    layer: layer.id.clone(),
                    asset: image.asset.clone(),
                });
            }
            // A degenerate crop is refused typed rather than clamped to
            // nothing. Out of bounds is *not* a validation error: the crop is
            // clamped to the source at render, the same way a corner radius
            // clamps to a stadium.
            if let Some(crop) = &image.crop {
                for (field, value, positive) in [
                    ("crop.x", crop.x, false),
                    ("crop.y", crop.y, false),
                    ("crop.width", crop.width, true),
                    ("crop.height", crop.height, true),
                ] {
                    if !value.is_finite() || (positive && value <= 0.0) {
                        errors.push(ValidationError::InvalidShape {
                            layer: layer.id.clone(),
                            field,
                            expected: if positive {
                                "a finite number greater than 0"
                            } else {
                                "a finite number"
                            },
                            value,
                        });
                    }
                }
            }
        }
        LayerKind::Svg(svg) => {
            if !known_assets.contains(&svg.asset) {
                errors.push(ValidationError::DanglingAssetRef {
                    layer: layer.id.clone(),
                    asset: svg.asset.clone(),
                });
            }
        }
        LayerKind::Shape(shape) => check_shape(layer, shape, errors),
        // Children are visited by the caller's walk; nothing group-specific
        // to check beyond what every layer gets.
        LayerKind::Group(_) => {}
    }
}

/// Checks a shape layer's geometry and its paint.
///
/// A geometry this build does not know is *not* an error, exactly as an
/// unknown effect is not: preserving it is the point, and a document full of a
/// newer build's shapes should still validate and list. It is refused where it
/// matters — on `update`, and at render.
///
/// A shape with neither fill nor stroke is valid. Invisible is a thing a
/// document is allowed to be (so is `opacity: 0`), and refusing it would mean
/// an editor could not clear one paint before choosing the other.
fn check_shape(layer: &Layer, shape: &ShapeLayer, errors: &mut Vec<ValidationError>) {
    // Checked before the `bad` closure below takes its borrow: the path
    // grammar's refusal is its own error, not a number complaint.
    if let ShapeKind::Path { d, .. } = &shape.shape {
        if let Err(error) = crate::path::validate(d) {
            errors.push(ValidationError::InvalidPath {
                layer: layer.id.clone(),
                reason: error.to_string(),
            });
        }
    }

    let mut bad = |field: &'static str, expected: &'static str, value: f64| {
        errors.push(ValidationError::InvalidShape {
            layer: layer.id.clone(),
            field,
            expected,
            value,
        });
    };

    match &shape.shape {
        ShapeKind::Rect { corner_radius, .. } => {
            // No upper bound: a radius larger than the box is clamped to a
            // stadium when it is drawn, which is what somebody dragging a
            // corner-radius slider to the end means.
            if !corner_radius.is_finite() || *corner_radius < 0.0 {
                bad(
                    "cornerRadius",
                    "a finite number of 0 or more",
                    *corner_radius,
                );
            }
        }
        ShapeKind::Ellipse { .. } | ShapeKind::Line { .. } => {}
        ShapeKind::Path { .. } => {}
        ShapeKind::Other(_) => {}
    }

    if let Some(stroke) = &shape.stroke {
        if !stroke.width.is_finite() || stroke.width < 0.0 {
            bad("stroke.width", "a finite number of 0 or more", stroke.width);
        }
        check_dash_array(layer, &stroke.dash_array, errors);
    }

    if let Some(fill) = &shape.fill {
        check_color(fill, &format!("layer {} fill", layer.id), errors);
    }
    if let Some(stroke) = &shape.stroke {
        check_color(&stroke.color, &format!("layer {} stroke", layer.id), errors);
    }
}

/// Checks a layer's effect stack.
///
/// An effect this build does not know is *not* an error here: preserving it is
/// the point, and a document full of a newer build's effects should still
/// validate, list, and inspect. It is refused where it actually matters —
/// when something tries to draw it.
fn check_effects(layer: &Layer, errors: &mut Vec<ValidationError>) {
    for effect in &layer.effects {
        let mut bad = |field: &'static str, expected: &'static str, value: f64| {
            errors.push(ValidationError::InvalidEffect {
                layer: layer.id.clone(),
                effect: effect.type_name().to_owned(),
                field,
                expected,
                value,
            });
        };
        match effect {
            Effect::Invert { amount, .. } => {
                if !amount.is_finite() || !(0.0..=1.0).contains(amount) {
                    bad("amount", "between 0 and 1", *amount);
                }
            }
            Effect::HueRotate { degrees, .. } => {
                if !degrees.is_finite() {
                    bad("degrees", "a finite number", *degrees);
                }
            }
            // No upper bound: brightness 4 on a dark photograph is a real
            // thing to want, and the renderer clamps at white anyway.
            Effect::Brightness { amount, .. }
            | Effect::Contrast { amount, .. }
            | Effect::Saturation { amount, .. } => {
                if !amount.is_finite() || *amount < 0.0 {
                    bad("amount", "a finite number of 0 or more", *amount);
                }
            }
            Effect::Blur { radius, .. } => {
                if !radius.is_finite() || *radius < 0.0 {
                    bad("radius", "a finite number of 0 or more", *radius);
                }
            }
            Effect::Grain {
                amount,
                seed: _,
                scale,
                ..
            } => {
                // Grain is a swing either side of unchanged, so more than 1
                // would mean "darker than black", which is not a stronger
                // effect — it is a meaningless one.
                if !amount.is_finite() || !(0.0..=1.0).contains(amount) {
                    bad("amount", "between 0 and 1", *amount);
                }
                if !scale.is_finite() || *scale <= 0.0 {
                    bad("scale", "a finite number greater than 0", *scale);
                }
            }
            Effect::DropShadow {
                dx,
                dy,
                blur,
                color: _,
                ..
            } => {
                // No bound on the offset: a shadow thrown well clear of its
                // layer is a legitimate long-shadow look, and the renderer
                // sizes the filter region from the offset it is given.
                for (field, value) in [("dx", *dx), ("dy", *dy)] {
                    if !value.is_finite() {
                        bad(field, "a finite number", value);
                    }
                }
                if !blur.is_finite() || *blur < 0.0 {
                    bad("blur", "a finite number of 0 or more", *blur);
                }
            }
            Effect::Other(_) => {}
        }

        // Outside the match: `bad` holds the only mutable borrow of `errors`
        // while it is alive, and the colour check needs one of its own.
        if let Effect::DropShadow { color, .. } = effect {
            check_color(
                color,
                &format!("layer {} effect dropShadow", layer.id),
                errors,
            );
        }
    }
}

/// Checks a stroke's dash pattern against the documented limits.
///
/// When present, a pattern is non-empty, at most
/// [`crate::document::MAX_DASH_ENTRIES`] entries, and every value a finite
/// number greater than 0. Zero-length dashes do not paint and are refused
/// rather than silently dropped; a pattern this build would draw as nothing
/// is a mistake being made, not a style.
fn check_dash_array(
    layer: &Layer,
    dash_array: &Option<Vec<f64>>,
    errors: &mut Vec<ValidationError>,
) {
    use crate::document::MAX_DASH_ENTRIES;
    let Some(pattern) = dash_array else {
        return;
    };
    if pattern.is_empty() {
        errors.push(ValidationError::InvalidDashArray {
            layer: layer.id.clone(),
            reason: "the pattern is empty".to_owned(),
        });
        return;
    }
    if pattern.len() > MAX_DASH_ENTRIES {
        errors.push(ValidationError::InvalidDashArray {
            layer: layer.id.clone(),
            reason: format!(
                "the pattern has {} entries, more than the {MAX_DASH_ENTRIES} entry limit",
                pattern.len()
            ),
        });
        return;
    }
    for (index, value) in pattern.iter().enumerate() {
        if !value.is_finite() || *value <= 0.0 {
            errors.push(ValidationError::InvalidDashArray {
                layer: layer.id.clone(),
                reason: format!(
                    "entry {index} must be a finite number greater than 0, got {value}"
                ),
            });
        }
    }
}

pub(crate) fn check_color(color: &Color, context: &str, errors: &mut Vec<ValidationError>) {
    match color {
        Color::Solid(solid) => {
            if !solid.is_valid() {
                errors.push(ValidationError::InvalidColor {
                    context: context.to_owned(),
                    value: solid.as_str().to_owned(),
                });
            }
        }
        Color::Linear(gradient) => {
            if !gradient.angle.is_finite() {
                errors.push(ValidationError::InvalidGradient {
                    context: context.to_owned(),
                    reason: format!("angle must be a finite number, got {}", gradient.angle),
                });
            }
            check_gradient(context, &gradient.stops, errors);
        }
        Color::Radial(gradient) => {
            if !gradient.radius.is_finite() || gradient.radius <= 0.0 {
                errors.push(ValidationError::InvalidGradient {
                    context: context.to_owned(),
                    reason: format!(
                        "radius must be a finite number greater than 0, got {}",
                        gradient.radius
                    ),
                });
            }
            for (axis, value) in [("x", gradient.center.x), ("y", gradient.center.y)] {
                if !value.is_finite() {
                    errors.push(ValidationError::InvalidGradient {
                        context: context.to_owned(),
                        reason: format!("center {axis} must be a finite number, got {value}"),
                    });
                }
            }
            check_gradient(context, &gradient.stops, errors);
        }
        // An unknown kind this build does not render is preserved as written
        // (D21). A recognized tag that failed its schema, or an empty tag, is
        // malformed paint rather than a future gradient and must be refused.
        Color::Other(unknown) => {
            if unknown.kind.trim().is_empty()
                || matches!(unknown.kind.as_str(), "linear" | "radial")
            {
                errors.push(ValidationError::InvalidGradient {
                    context: context.to_owned(),
                    reason: malformed_gradient_reason(unknown),
                });
            }
        }
    }
}

/// Why a `linear` or `radial` object did not parse as its gradient.
///
/// `Color` is untagged, so a gradient that fails its schema falls through to
/// [`Color::Other`] and serde's error is lost. Each known field is parsed
/// again alone, and the first that fails is named with serde's message, for
/// example "radial gradient field `center`: invalid type: sequence, expected
/// struct GradientCenter". When every field parses alone, the reason names
/// only the kind.
fn malformed_gradient_reason(unknown: &UnknownGradient) -> String {
    fn field<T: serde::de::DeserializeOwned>(
        unknown: &UnknownGradient,
        name: &str,
    ) -> Option<String> {
        let value = unknown.extra.get(name)?;
        serde_json::from_value::<T>(value.clone())
            .err()
            .map(|error| format!("{} gradient field `{name}`: {error}", unknown.kind))
    }
    let first = match unknown.kind.as_str() {
        "linear" => {
            field::<f64>(unknown, "angle").or_else(|| field::<Vec<GradientStop>>(unknown, "stops"))
        }
        "radial" => field::<GradientCenter>(unknown, "center")
            .or_else(|| field::<f64>(unknown, "radius"))
            .or_else(|| field::<Vec<GradientStop>>(unknown, "stops")),
        _ => None,
    };
    first.unwrap_or_else(|| format!("kind {:?} has an invalid gradient object", unknown.kind))
}

/// Checks a gradient's stop list against the documented limits.
///
/// A stop list is non-empty, at most [`MAX_GRADIENT_STOPS`] entries, with
/// offsets finite and strictly ascending within `0..=1`, alphas within
/// `0..=1`, and solid well-formed stop colours. An unordered list is refused,
/// never normalized: sorting stops would silently change what is drawn.
fn check_gradient(context: &str, stops: &[GradientStop], errors: &mut Vec<ValidationError>) {
    use crate::document::MAX_GRADIENT_STOPS;
    if stops.is_empty() {
        errors.push(ValidationError::InvalidGradient {
            context: context.to_owned(),
            reason: "the stop list is empty".to_owned(),
        });
        return;
    }
    if stops.len() > MAX_GRADIENT_STOPS {
        errors.push(ValidationError::InvalidGradient {
            context: context.to_owned(),
            reason: format!(
                "the stop list has {} entries, more than the {MAX_GRADIENT_STOPS} stop limit",
                stops.len()
            ),
        });
        return;
    }
    let mut previous: Option<f64> = None;
    for (index, stop) in stops.iter().enumerate() {
        if !stop.offset.is_finite() || !(0.0..=1.0).contains(&stop.offset) {
            errors.push(ValidationError::InvalidGradient {
                context: context.to_owned(),
                reason: format!(
                    "stop {index} offset must be a finite number between 0 and 1, got {}",
                    stop.offset
                ),
            });
        }
        if let Some(previous) = previous {
            if stop.offset <= previous {
                errors.push(ValidationError::InvalidGradient {
                    context: context.to_owned(),
                    reason: format!(
                        "stop {index} offset {} must be greater than stop {} offset {previous}; \
                         stops must be strictly ascending",
                        stop.offset,
                        index - 1
                    ),
                });
            }
        }
        previous = Some(stop.offset);
        if !stop.alpha.is_finite() || !(0.0..=1.0).contains(&stop.alpha) {
            errors.push(ValidationError::InvalidGradient {
                context: context.to_owned(),
                reason: format!(
                    "stop {index} alpha must be a finite number between 0 and 1, got {}",
                    stop.alpha
                ),
            });
        }
        if !stop.color.is_valid() {
            errors.push(ValidationError::InvalidGradient {
                context: context.to_owned(),
                reason: format!(
                    "stop {index} color {} is not #rrggbb or #rrggbbaa",
                    stop.color.as_str()
                ),
            });
        }
    }
}

/// Asset paths stay inside `assets/` — the filesystem boundary (PRD §10.1)
/// starts in the document model, not only at the API edge.
fn is_safe_relative_path(path: &str) -> bool {
    if path.is_empty() || path.starts_with('/') || path.starts_with('\\') {
        return false;
    }
    // A Windows drive letter or UNC path is absolute even without a leading
    // separator.
    if path.len() >= 2 && path.as_bytes()[1] == b':' {
        return false;
    }
    !path
        .split(['/', '\\'])
        .any(|segment| segment == ".." || segment.is_empty())
}

fn is_sha256(hash: &str) -> bool {
    match hash.strip_prefix("sha256:") {
        Some(hex) => hex.len() == 64 && hex.bytes().all(|b| b.is_ascii_hexdigit()),
        None => false,
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::panic)]

    use super::*;
    use crate::document::{Asset, Extras, ImageFit, ImageLayer, Stroke, Transform};
    use crate::ids::{LayerId, SequentialIdSource};

    fn document() -> Document {
        Document::new(&mut SequentialIdSource::new(), 100.0, 50.0)
    }

    fn image_layer(asset: &str) -> Layer {
        Layer::new(
            LayerId::new("layer_1"),
            Transform::new(0.0, 0.0, 10.0, 10.0),
            LayerKind::Image(ImageLayer {
                asset: AssetId::new(asset),
                fit: ImageFit::Fill,
                crop: None,
                extra: Extras::new(),
            }),
        )
    }

    fn asset(id: &str, path: &str) -> Asset {
        Asset {
            id: AssetId::new(id),
            path: path.to_owned(),
            hash: format!("sha256:{}", "a".repeat(64)),
            media_type: "image/png".to_owned(),
            width: None,
            height: None,
            extra: Extras::new(),
        }
    }

    fn errors(document: &Document) -> Vec<ValidationError> {
        validate(document).unwrap_err().into_inner()
    }

    #[test]
    fn a_fresh_document_is_valid() {
        assert!(validate(&document()).is_ok());
    }

    #[test]
    fn future_schema_version_is_reported_alone() {
        let mut doc = document();
        doc.schema_version = 99;
        doc.canvas.width = -1.0;
        assert_eq!(
            errors(&doc),
            vec![ValidationError::UnsupportedSchemaVersion {
                found: 99,
                supported: SCHEMA_VERSION,
            }]
        );
    }

    #[test]
    fn zero_and_nan_canvas_dimensions_are_rejected() {
        let mut doc = document();
        doc.canvas.width = 0.0;
        doc.canvas.height = f64::NAN;
        assert_eq!(errors(&doc).len(), 2);
    }

    #[test]
    fn canvas_bleed_and_margins_are_checked_when_update_canvas_sets_them() {
        let mut doc = document();
        let bleed = crate::document::Insets {
            left: -1.0,
            top: f64::NAN,
            ..crate::document::Insets::default()
        };
        doc.canvas.bleed = Some(bleed.clone());
        // Loading never refuses bleed or margins values.
        assert!(validate(&doc).is_ok());

        let request = crate::ops::UpdateCanvas {
            bleed: Some(Some(bleed)),
            ..crate::ops::UpdateCanvas::default()
        };
        let found = check_canvas_update(&request, &doc.canvas)
            .unwrap_err()
            .into_inner();
        assert_eq!(found.len(), 2, "{found:?}");
        assert!(found.iter().all(|error| matches!(
            error,
            ValidationError::InvalidCanvasInset { field: "bleed", .. }
        )));
        // A request that does not set the bleed keeps it as it is.
        assert!(check_canvas_update(&crate::ops::UpdateCanvas::default(), &doc.canvas).is_ok());
    }

    #[test]
    fn canvas_margins_must_leave_a_safe_area_after_update_canvas() {
        let mut doc = document();
        let width = doc.canvas.width;
        doc.canvas.margins = Some(crate::document::Insets {
            left: width / 2.0,
            right: width / 2.0,
            ..crate::document::Insets::default()
        });
        assert!(validate(&doc).is_ok());
        for request in [
            crate::ops::UpdateCanvas {
                margins: Some(doc.canvas.margins.clone()),
                ..crate::ops::UpdateCanvas::default()
            },
            crate::ops::UpdateCanvas {
                width: Some(width),
                ..crate::ops::UpdateCanvas::default()
            },
        ] {
            let found = check_canvas_update(&request, &doc.canvas)
                .unwrap_err()
                .into_inner();
            assert!(matches!(
                found.as_slice(),
                [ValidationError::CanvasMarginsTooLarge {
                    dimension: "width",
                    ..
                }]
            ));
        }
    }

    #[test]
    fn dangling_asset_reference_is_rejected() {
        let mut doc = document();
        doc.layers.push(image_layer("asset_missing"));
        assert!(matches!(
            errors(&doc).as_slice(),
            [ValidationError::DanglingAssetRef { .. }]
        ));

        doc.assets.push(asset("asset_missing", "img/a.png"));
        assert!(validate(&doc).is_ok());
    }

    #[test]
    fn dangling_canvas_background_asset_is_rejected_by_name() {
        let mut doc = document();
        doc.canvas.background_image = Some(crate::document::BackgroundImage {
            asset: AssetId::new("asset_missing"),
            fit: crate::document::ImageFit::Cover,
            extra: Extras::new(),
        });
        assert!(matches!(
            errors(&doc).as_slice(),
            [ValidationError::DanglingCanvasBackgroundAsset { asset }]
                if asset == &AssetId::new("asset_missing")
        ));

        doc.assets
            .push(asset("asset_missing", "img/background.png"));
        assert!(validate(&doc).is_ok());
    }

    #[test]
    fn presets_validate_known_paints_and_preserve_unknown_kinds() {
        let mut doc = document();
        let malformed_known: Color = serde_json::from_value(serde_json::json!({
            "kind": "linear",
            "angle": "not-a-number",
            "stops": []
        }))
        .unwrap();
        doc.presets.push(crate::presets::Preset {
            name: "bad".to_owned(),
            description: None,
            properties: crate::presets::PresetProperties {
                fill: Some(malformed_known),
                ..Default::default()
            },
            extra: Extras::new(),
        });
        assert!(errors(&doc).iter().any(
            |error| matches!(error, ValidationError::InvalidGradient { context, .. }
                if context == r#"preset "bad" fill"#)
        ));

        let unknown: Color = serde_json::from_value(serde_json::json!({
            "kind": "conic",
            "stops": []
        }))
        .unwrap();
        doc.presets[0].properties.fill = Some(unknown);
        assert!(
            validate(&doc).is_ok(),
            "an unknown tagged paint is preserved"
        );
    }

    #[test]
    fn duplicate_layer_ids_are_rejected_across_nesting() {
        use crate::document::GroupLayer;
        let mut doc = document();
        doc.assets.push(asset("asset_1", "a.png"));
        let group = Layer::new(
            LayerId::new("layer_1"),
            Transform::default(),
            LayerKind::Group(GroupLayer {
                children: vec![image_layer("asset_1")],
                extra: Extras::new(),
            }),
        );
        doc.layers.push(group);
        assert!(matches!(
            errors(&doc).as_slice(),
            [ValidationError::DuplicateLayerId { .. }]
        ));
    }

    #[test]
    fn asset_paths_may_not_escape_the_assets_directory() {
        for bad in [
            "",
            "/etc/passwd",
            "../secrets.png",
            "C:\\keys.png",
            "a//b.png",
        ] {
            let mut doc = document();
            doc.assets.push(asset("asset_1", bad));
            assert!(
                errors(&doc)
                    .iter()
                    .any(|e| matches!(e, ValidationError::InvalidAssetPath { .. })),
                "path {bad:?} should be rejected"
            );
        }

        let mut doc = document();
        doc.assets.push(asset("asset_1", "nested/dir/a.png"));
        assert!(validate(&doc).is_ok());
    }

    #[test]
    fn bad_hashes_opacity_and_colors_are_reported_together() {
        use crate::document::{TextAlign, TextLayer};
        let mut doc = document();
        let mut layer = Layer::new(
            LayerId::new("layer_1"),
            Transform::new(0.0, 0.0, 10.0, 10.0),
            LayerKind::Text(TextLayer {
                text: "x".into(),
                font_family: "Inter".into(),
                font_size: 0.0,
                color: Some(Color::new("nope")),
                align: TextAlign::Left,
                line_height: 1.2,
                paragraph_spacing: 0.0,
                font_weight: 400,
                font_style: crate::document::FontStyle::Normal,
                letter_spacing: 0.0,
                stroke: None,
                vertical_align: crate::document::VerticalAlign::Top,
                runs: Vec::new(),
                extra: Extras::new(),
            }),
        );
        layer.opacity = 1.5;
        doc.layers.push(layer);
        doc.assets.push(Asset {
            hash: "md5:abc".to_owned(),
            ..asset("asset_1", "a.png")
        });

        let found = errors(&doc);
        assert_eq!(found.len(), 4, "{found:?}");
    }

    fn shape_layer(shape: ShapeKind) -> Layer {
        Layer::new(
            LayerId::new("layer_1"),
            Transform::new(0.0, 0.0, 40.0, 20.0),
            LayerKind::Shape(ShapeLayer {
                shape,
                fill: Some(Color::new("#3366cc")),
                stroke: Some(Stroke {
                    color: Color::new("#112233"),
                    width: 2.0,
                    dash_array: None,
                    line_cap: None,
                    line_join: None,
                    extra: Extras::new(),
                }),
                extra: Extras::new(),
            }),
        )
    }

    fn shape_document(shape: ShapeKind) -> Document {
        let mut doc = document();
        doc.layers.push(shape_layer(shape));
        doc
    }

    #[test]
    fn a_well_formed_shape_is_valid() {
        for shape in [
            ShapeKind::Rect {
                corner_radius: 8.0,
                extra: Extras::new(),
            },
            ShapeKind::Ellipse {
                extra: Extras::new(),
            },
            ShapeKind::Line {
                marker_start: None,
                marker_end: None,
                extra: Extras::new(),
            },
            ShapeKind::Path {
                d: "M0 0L10 10Z".to_owned(),
                extra: Extras::new(),
            },
        ] {
            let doc = shape_document(shape);
            assert!(validate(&doc).is_ok(), "{:?}", validate(&doc));
        }
    }

    #[test]
    fn a_negative_or_nan_corner_radius_is_rejected() {
        for bad in [-1.0, f64::NAN, f64::INFINITY] {
            let doc = shape_document(ShapeKind::Rect {
                corner_radius: bad,
                extra: Extras::new(),
            });
            assert!(
                errors(&doc).iter().any(|e| matches!(
                    e,
                    ValidationError::InvalidShape {
                        field: "cornerRadius",
                        ..
                    }
                )),
                "cornerRadius {bad} should be rejected"
            );
        }
    }

    #[test]
    fn a_negative_or_nan_stroke_width_is_rejected() {
        for bad in [-0.5, f64::NAN] {
            let mut doc = shape_document(ShapeKind::Ellipse {
                extra: Extras::new(),
            });
            let LayerKind::Shape(shape) = &mut doc.layers[0].kind else {
                panic!("expected a shape");
            };
            shape.stroke = Some(Stroke {
                color: Color::new("#112233"),
                width: bad,
                dash_array: None,
                line_cap: None,
                line_join: None,
                extra: Extras::new(),
            });
            assert!(
                errors(&doc).iter().any(|e| matches!(
                    e,
                    ValidationError::InvalidShape {
                        field: "stroke.width",
                        ..
                    }
                )),
                "stroke width {bad} should be rejected"
            );
        }
    }

    /// The reason a malformed `linear` or `radial` fill gives.
    fn gradient_reason(fill: serde_json::Value) -> String {
        let mut doc = shape_document(ShapeKind::Ellipse {
            extra: Extras::new(),
        });
        let LayerKind::Shape(shape) = &mut doc.layers[0].kind else {
            panic!("expected a shape");
        };
        shape.fill = Some(serde_json::from_value(fill).unwrap());
        let found = errors(&doc);
        match found.as_slice() {
            [ValidationError::InvalidGradient { reason, .. }] => reason.clone(),
            other => panic!("expected one gradient error, got {other:?}"),
        }
    }

    #[test]
    fn a_malformed_gradient_names_its_bad_field() {
        let reason = gradient_reason(serde_json::json!({
            "kind": "radial",
            "center": [0.5, 0.5],
            "stops": [{ "offset": 0, "color": "#000000" }, { "offset": 1, "color": "#ffffff" }]
        }));
        assert_eq!(
            reason,
            "radial gradient field `center`: invalid type: sequence, expected struct GradientCenter"
        );

        let reason = gradient_reason(serde_json::json!({
            "kind": "linear",
            "angle": 90,
            "stops": [{ "offset": "start", "color": "#000000" }]
        }));
        assert!(
            reason.starts_with("linear gradient field `stops`: invalid type: string"),
            "{reason}"
        );

        let reason = gradient_reason(serde_json::json!({ "kind": "radial", "radius": "big" }));
        assert!(
            reason.starts_with("radial gradient field `radius`: "),
            "{reason}"
        );
    }

    #[test]
    fn a_malformed_fill_or_stroke_colour_names_which_one() {
        let mut doc = shape_document(ShapeKind::Ellipse {
            extra: Extras::new(),
        });
        let LayerKind::Shape(shape) = &mut doc.layers[0].kind else {
            panic!("expected a shape");
        };
        shape.fill = Some(Color::new("nope"));
        shape.stroke = Some(Stroke {
            color: Color::new("also nope"),
            width: 1.0,
            dash_array: None,
            line_cap: None,
            line_join: None,
            extra: Extras::new(),
        });

        let found = errors(&doc);
        assert_eq!(found.len(), 2, "{found:?}");
        let contexts: Vec<&str> = found
            .iter()
            .filter_map(|e| match e {
                ValidationError::InvalidColor { context, .. } => Some(context.as_str()),
                _ => None,
            })
            .collect();
        assert_eq!(contexts, vec!["layer layer_1 fill", "layer layer_1 stroke"]);
    }

    #[test]
    fn a_shape_with_no_fill_and_no_stroke_is_valid() {
        // Invisible is allowed, for the same reason `opacity: 0` is.
        let mut doc = shape_document(ShapeKind::Rect {
            corner_radius: 0.0,
            extra: Extras::new(),
        });
        let LayerKind::Shape(shape) = &mut doc.layers[0].kind else {
            panic!("expected a shape");
        };
        shape.fill = None;
        shape.stroke = None;
        assert!(validate(&doc).is_ok(), "{:?}", validate(&doc));
    }

    #[test]
    fn an_unknown_shape_kind_validates() {
        // Preserved, not refused — the same bargain `Effect::Other` gets.
        let doc = shape_document(ShapeKind::Other(
            serde_json::json!({ "kind": "star", "points": 5 }),
        ));
        assert!(validate(&doc).is_ok(), "{:?}", validate(&doc));
    }

    #[test]
    fn a_drop_shadow_is_checked_number_by_number() {
        let mut doc = shape_document(ShapeKind::Ellipse {
            extra: Extras::new(),
        });
        doc.layers[0].effects = vec![Effect::DropShadow {
            dx: f64::NAN,
            dy: 2.0,
            blur: -1.0,
            color: Color::new("#zzz"),
            extra: Extras::new(),
        }];

        let found = errors(&doc);
        assert_eq!(found.len(), 3, "{found:?}");
        assert!(found.iter().any(|e| matches!(
            e,
            ValidationError::InvalidEffect {
                field: "dx",
                effect,
                ..
            } if effect == "dropShadow"
        )));
        assert!(found
            .iter()
            .any(|e| matches!(e, ValidationError::InvalidEffect { field: "blur", .. })));
        assert!(found.iter().any(|e| matches!(
            e,
            ValidationError::InvalidColor { context, .. }
            if context == "layer layer_1 effect dropShadow"
        )));

        doc.layers[0].effects = vec![Effect::DropShadow {
            dx: 0.0,
            dy: 0.0,
            blur: 0.0,
            color: Color::new("#00000080"),
            extra: Extras::new(),
        }];
        assert!(validate(&doc).is_ok(), "a glow is a shadow with no offset");
    }

    #[test]
    fn hue_rotation_accepts_finite_degrees_only() {
        let mut doc = shape_document(ShapeKind::Ellipse {
            extra: Extras::new(),
        });
        for degrees in [0.0, -90.0, 360.0, 720.0, f64::MAX, -f64::MAX] {
            doc.layers[0].effects = vec![Effect::HueRotate {
                degrees,
                extra: Extras::new(),
            }];
            assert!(validate(&doc).is_ok(), "degrees {degrees}");
        }
        for degrees in [f64::NAN, f64::INFINITY, f64::NEG_INFINITY] {
            doc.layers[0].effects = vec![Effect::HueRotate {
                degrees,
                extra: Extras::new(),
            }];
            assert!(errors(&doc).iter().any(|error| matches!(error,
                ValidationError::InvalidEffect { effect, field: "degrees", .. } if effect == "hueRotate"
            )));
        }
    }

    #[test]
    fn invert_accepts_finite_amounts_from_zero_to_one() {
        let mut doc = shape_document(ShapeKind::Ellipse {
            extra: Extras::new(),
        });
        for amount in [0.0, 0.25, 0.5, 1.0] {
            doc.layers[0].effects = vec![Effect::Invert {
                amount,
                extra: Extras::new(),
            }];
            assert!(validate(&doc).is_ok(), "amount {amount}");
        }
        for amount in [-0.01, 1.01, f64::NAN, f64::INFINITY, f64::NEG_INFINITY] {
            doc.layers[0].effects = vec![Effect::Invert {
                amount,
                extra: Extras::new(),
            }];
            assert!(errors(&doc).iter().any(|error| matches!(error,
                ValidationError::InvalidEffect { effect, field: "amount", .. } if effect == "invert"
            )));
        }
    }

    #[test]
    fn a_dash_pattern_outside_the_limits_is_rejected() {
        let dash = |values: &[f64]| Some(values.to_vec());
        let cases: Vec<(Option<Vec<f64>>, &str)> = vec![
            (dash(&[]), "empty"),
            (dash(&[4.0, 0.0]), "zero gap"),
            (dash(&[4.0, -1.0]), "negative"),
            (dash(&[4.0, f64::NAN]), "not a number"),
            (
                dash(&[1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0]),
                "nine entries",
            ),
        ];
        for (pattern, why) in cases {
            let mut doc = shape_document(ShapeKind::Line {
                marker_start: None,
                marker_end: None,
                extra: Extras::new(),
            });
            let LayerKind::Shape(shape) = &mut doc.layers[0].kind else {
                panic!("expected a shape");
            };
            shape.stroke = Some(Stroke {
                color: Color::new("#112233"),
                width: 2.0,
                dash_array: pattern,
                line_cap: None,
                line_join: None,
                extra: Extras::new(),
            });
            assert!(
                errors(&doc)
                    .iter()
                    .any(|e| matches!(e, ValidationError::InvalidDashArray { .. })),
                "a dash pattern with a {why} problem should be rejected"
            );
        }

        // Eight entries, all positive and finite: fine.
        let mut doc = shape_document(ShapeKind::Line {
            marker_start: None,
            marker_end: None,
            extra: Extras::new(),
        });
        let LayerKind::Shape(shape) = &mut doc.layers[0].kind else {
            panic!("expected a shape");
        };
        shape.stroke = Some(Stroke {
            color: Color::new("#112233"),
            width: 2.0,
            dash_array: dash(&[4.0, 2.0, 1.0, 2.0, 4.0, 2.0, 1.0, 2.0]),
            line_cap: Some(crate::document::LineCap::Round),
            line_join: Some(crate::document::LineJoin::Bevel),
            extra: Extras::new(),
        });
        assert!(validate(&doc).is_ok(), "{:?}", validate(&doc));
    }

    #[test]
    fn a_path_that_breaks_the_grammar_is_rejected_naming_the_fault() {
        for (d, fragment) in [
            ("M0 0Q5 5 10 10Z", "Q"),
            ("M0 0L10 10", "not closed"),
            ("M0 0M10 10Z", "second moveto"),
            ("", "empty"),
        ] {
            let doc = shape_document(ShapeKind::Path {
                d: d.to_owned(),
                extra: Extras::new(),
            });
            let found = errors(&doc);
            assert!(
                found
                    .iter()
                    .any(|e| matches!(e, ValidationError::InvalidPath { .. })),
                "d {d:?} should be rejected, got {found:?}"
            );
            let message = found
                .iter()
                .map(std::string::ToString::to_string)
                .collect::<Vec<_>>()
                .join("; ");
            assert!(
                message.contains(fragment),
                "{fragment} missing from: {message}"
            );
        }

        // A path clip is held to the same grammar.
        let mut doc = shape_document(ShapeKind::Ellipse {
            extra: Extras::new(),
        });
        doc.layers[0].clip = Some(Clip::Path {
            d: "M0 0Q5 5 10 10Z".to_owned(),
            extra: Extras::new(),
        });
        assert!(
            errors(&doc)
                .iter()
                .any(|e| matches!(e, ValidationError::InvalidPath { .. })),
            "a clip path with a Q should be rejected"
        );

        // And a good clip passes.
        doc.layers[0].clip = Some(Clip::Path {
            d: "M0 0L10 10Z".to_owned(),
            extra: Extras::new(),
        });
        assert!(validate(&doc).is_ok(), "{:?}", validate(&doc));
    }
}
