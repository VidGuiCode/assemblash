//! The three print-proofing warnings.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use assemblash_core::{Document, Insets};
use assemblash_renderer::proofing::{
    print_warnings, ASSET_BELOW_TARGET_RESOLUTION, CONTENT_INSIDE_BLEED, CONTENT_OUTSIDE_MARGINS,
};

/// A 200 x 100 canvas with the given layers.
fn document(layers: serde_json::Value) -> Document {
    serde_json::from_value(serde_json::json!({
        "schemaVersion": 1,
        "id": "doc_01M61CXXZ0X2V89DQ9T8Z3VF00",
        "version": 0,
        "canvas": { "width": 200.0, "height": 100.0 },
        "assets": [{
            "id": "asset_01M61CXXZ0X2V89DQ9T8Z3VFA0",
            "path": "photo.png",
            "hash": format!("sha256:{}", "0".repeat(64)),
            "mediaType": "image/png",
            "width": 100,
            "height": 50
        }],
        "layers": layers
    }))
    .unwrap()
}

fn rect(id: u32, x: f64, y: f64, width: f64, height: f64) -> serde_json::Value {
    serde_json::json!({
        "id": format!("layer_01M61CXXZ0X2V89DQ9T8Z3VF{id:02}"),
        "transform": { "x": x, "y": y, "width": width, "height": height, "rotation": 0.0 },
        "type": "shape",
        "shape": { "kind": "rect", "cornerRadius": 0.0 },
        "fill": "#2F6FDB"
    })
}

fn text(id: u32, x: f64, y: f64, width: f64, height: f64) -> serde_json::Value {
    serde_json::json!({
        "id": format!("layer_01M61CXXZ0X2V89DQ9T8Z3VF{id:02}"),
        "transform": { "x": x, "y": y, "width": width, "height": height, "rotation": 0.0 },
        "type": "text",
        "text": "Title",
        "fontFamily": "Test Sans",
        "fontSize": 12.0,
        "color": "#101820",
        "align": "left",
        "lineHeight": 1.2
    })
}

fn image(id: u32, width: f64, height: f64, fit: &str) -> serde_json::Value {
    serde_json::json!({
        "id": format!("layer_01M61CXXZ0X2V89DQ9T8Z3VF{id:02}"),
        "transform": { "x": 50.0, "y": 25.0, "width": width, "height": height, "rotation": 0.0 },
        "type": "image",
        "asset": "asset_01M61CXXZ0X2V89DQ9T8Z3VFA0",
        "fit": fit
    })
}

fn codes(document: &Document, scale: f32) -> Vec<&'static str> {
    print_warnings(document, scale)
        .into_iter()
        .map(|warning| warning.code)
        .collect()
}

fn with_margins(mut document: Document, margin: f64) -> Document {
    document.canvas.margins = Some(Insets::uniform(margin));
    document
}

fn with_bleed(mut document: Document, bleed: f64) -> Document {
    document.canvas.bleed = Some(Insets::uniform(bleed));
    document
}

#[test]
fn a_document_without_print_geometry_has_no_proofing_warnings() {
    // Text past the edge and an upscaled image: both would warn on a print
    // document. Without bleed or margins, nothing is said.
    let plain = document(serde_json::json!([
        text(1, -5.0, 10.0, 60.0, 20.0),
        image(2, 400.0, 200.0, "fill")
    ]));
    assert!(print_warnings(&plain, 1.0).is_empty());
}

#[test]
fn text_that_crosses_the_margin_is_reported() {
    let doc = with_margins(
        document(serde_json::json!([
            text(1, 20.0, 20.0, 100.0, 20.0),
            text(2, 5.0, 20.0, 100.0, 20.0),
            text(3, 150.0, 20.0, 60.0, 20.0)
        ])),
        10.0,
    );
    let warnings = print_warnings(&doc, 1.0);
    let layers: Vec<String> = warnings
        .iter()
        .map(|w| w.layer_id.as_ref().unwrap().to_string())
        .collect();
    assert!(warnings.iter().all(|w| w.code == CONTENT_OUTSIDE_MARGINS));
    // Layer 1 is inside the safe area. Layer 2 crosses the left margin.
    // Layer 3 runs past the right trim edge: text is reported there too.
    assert_eq!(
        layers,
        [
            "layer_01M61CXXZ0X2V89DQ9T8Z3VF02",
            "layer_01M61CXXZ0X2V89DQ9T8Z3VF03"
        ]
    );
    assert!(
        warnings[0].message.contains("left"),
        "{}",
        warnings[0].message
    );
    assert!(
        warnings[1].message.contains("right"),
        "{}",
        warnings[1].message
    );
}

#[test]
fn a_shape_that_runs_to_the_trim_is_not_a_margin_problem() {
    let doc = with_margins(
        document(serde_json::json!([
            rect(1, 0.0, 0.0, 200.0, 100.0),
            rect(2, 5.0, 40.0, 20.0, 20.0)
        ])),
        10.0,
    );
    let warnings = print_warnings(&doc, 1.0);
    assert_eq!(warnings.len(), 1);
    assert_eq!(warnings[0].code, CONTENT_OUTSIDE_MARGINS);
    assert_eq!(
        warnings[0].layer_id.as_ref().unwrap().as_str(),
        "layer_01M61CXXZ0X2V89DQ9T8Z3VF02"
    );
}

#[test]
fn content_that_stops_inside_the_bleed_is_reported() {
    let doc = with_bleed(
        document(serde_json::json!([
            // Full bleed: reaches the bleed edge on every side.
            rect(1, -9.0, -9.0, 218.0, 118.0),
            // Ends at the trim on the left: a line of paper can show.
            rect(2, 0.0, 30.0, 40.0, 40.0),
            // Goes 4 pixels past the right trim, short of the 9 pixel bleed.
            rect(3, 170.0, 30.0, 34.0, 40.0),
            // Well inside the trim.
            rect(4, 80.0, 30.0, 40.0, 40.0)
        ])),
        9.0,
    );
    let warnings = print_warnings(&doc, 1.0);
    assert!(warnings.iter().all(|w| w.code == CONTENT_INSIDE_BLEED));
    let layers: Vec<&str> = warnings
        .iter()
        .map(|w| w.layer_id.as_ref().unwrap().as_str())
        .collect();
    assert_eq!(
        layers,
        [
            "layer_01M61CXXZ0X2V89DQ9T8Z3VF02",
            "layer_01M61CXXZ0X2V89DQ9T8Z3VF03"
        ]
    );
}

#[test]
fn a_hidden_layer_is_not_checked() {
    let mut hidden = rect(1, 0.0, 30.0, 40.0, 40.0);
    hidden["visible"] = serde_json::json!(false);
    let doc = with_bleed(document(serde_json::json!([hidden])), 9.0);
    assert!(print_warnings(&doc, 1.0).is_empty());
}

#[test]
fn an_upscaled_image_is_below_target_resolution() {
    // The asset is 100 x 50 source pixels.
    let at_size = with_margins(
        document(serde_json::json!([image(1, 100.0, 50.0, "fill")])),
        1.0,
    );
    assert!(codes(&at_size, 1.0).is_empty());
    // The same box exported at scale 2 needs 200 x 100 output pixels.
    assert_eq!(codes(&at_size, 2.0), [ASSET_BELOW_TARGET_RESOLUTION]);

    let stretched = with_margins(
        document(serde_json::json!([image(1, 120.0, 50.0, "fill")])),
        1.0,
    );
    assert_eq!(codes(&stretched, 1.0), [ASSET_BELOW_TARGET_RESOLUTION]);

    // `contain` in a taller box keeps the aspect ratio: 100 x 50 still fits
    // without upscaling into a 100 x 90 box.
    let contained = with_margins(
        document(serde_json::json!([image(1, 100.0, 70.0, "contain")])),
        1.0,
    );
    assert!(codes(&contained, 1.0).is_empty());
    // `cover` of the same box must scale up to fill its height.
    let covered = with_margins(
        document(serde_json::json!([image(1, 100.0, 70.0, "cover")])),
        1.0,
    );
    assert_eq!(codes(&covered, 1.0), [ASSET_BELOW_TARGET_RESOLUTION]);
}

#[test]
fn a_crop_counts_only_the_cropped_source_pixels() {
    let mut cropped = image(1, 100.0, 50.0, "fill");
    cropped["crop"] = serde_json::json!({ "x": 0.0, "y": 0.0, "width": 50.0, "height": 25.0 });
    let doc = with_margins(document(serde_json::json!([cropped])), 1.0);
    let warnings = print_warnings(&doc, 1.0);
    assert_eq!(warnings.len(), 1);
    assert!(
        warnings[0].message.contains("50 x 25"),
        "{}",
        warnings[0].message
    );
}

#[test]
fn margins_that_leave_no_safe_area_are_one_warning_and_never_a_panic() {
    // A release before 1.14.0 can resize a canvas below its margins, and such
    // a document loads. Its export says so once, instead of a margin warning
    // for every layer.
    let mut document = with_margins(
        document(serde_json::json!([
            text(1, 10.0, 10.0, 50.0, 20.0),
            rect(2, 0.0, 0.0, 10.0, 10.0)
        ])),
        150.0,
    );
    assert_eq!(
        codes(&document, 1.0),
        [assemblash_renderer::proofing::MARGINS_LEAVE_NO_SAFE_AREA]
    );
    let warning = &print_warnings(&document, 1.0)[0];
    assert!(
        warning.message.contains("updateCanvas"),
        "{}",
        warning.message
    );

    // A negative bleed from a hand-written file is not a panic either.
    document.canvas.bleed = Some(Insets {
        left: -5.0,
        ..Insets::default()
    });
    let _ = print_warnings(&document, 1.0);
}

/// Studio and other programs store a position with six decimals. A box on the
/// line then differs from the line by less than that.
fn stored(value: f64) -> f64 {
    (value * 1e6).round() / 1e6
}

/// Millimetres in CSS pixels.
fn mm(value: f64) -> f64 {
    value * 96.0 / 25.4
}

#[test]
fn a_box_exactly_on_the_margin_line_is_inside_the_safe_area() {
    // An A4 page and a page with whole pixels.
    for (page_width, page_height) in [(mm(210.0), mm(297.0)), (400.0, 300.0)] {
        for step in 1..=40 {
            let margin = mm(f64::from(step) * 0.5);
            // A box of 50 x 40 in the first corner, and one in the last.
            let on = |past: f64| {
                let near = stored(margin) - past;
                let far_x = stored(page_width - margin - 50.0) + past;
                let far_y = stored(page_height - margin - 40.0) + past;
                let mut document = document(serde_json::json!([
                    rect(1, near, near, 50.0, 40.0),
                    text(2, near, near, 50.0, 40.0),
                    rect(3, far_x, far_y, 50.0, 40.0),
                    text(4, far_x, far_y, 50.0, 40.0),
                ]));
                document.canvas.width = page_width;
                document.canvas.height = page_height;
                with_margins(document, margin)
            };
            let case = format!("{page_width} x {page_height}, margin {margin}");
            assert!(codes(&on(0.0), 1.0).is_empty(), "{case}");
            assert_eq!(
                codes(&on(0.001), 1.0),
                [CONTENT_OUTSIDE_MARGINS; 4],
                "{case}, 0.001 px past the line"
            );
        }
    }
}

#[test]
fn a_box_exactly_on_the_trim_and_on_the_bleed_edge_counts_as_there() {
    for step in 1..=40 {
        let bleed = mm(f64::from(step) * 0.5);
        let bled = |x: f64, width: f64| {
            let mut document = document(serde_json::json!([rect(1, x, 20.0, width, 10.0)]));
            document.canvas.width = 200.0;
            with_bleed(document, bleed)
        };
        // To the bleed edge on the left and on the right, with six decimals.
        let full = bled(-stored(bleed), stored(200.0 + 2.0 * bleed));
        assert!(codes(&full, 1.0).is_empty(), "bleed {bleed}");
        let short = bled(-stored(bleed) + 0.001, stored(200.0 + 2.0 * bleed) - 0.002);
        assert_eq!(codes(&short, 1.0), [CONTENT_INSIDE_BLEED], "bleed {bleed}");
    }
    // A width in millimetres: the box ends on the trim edge, give or take
    // the last decimal, so it is art to the edge in both cases.
    for last in [-0.000004, 0.0, 0.000004] {
        let document = document(serde_json::json!([rect(
            1,
            100.0,
            20.0,
            100.0 + last,
            10.0
        )]));
        let document = with_margins(with_bleed(document, 9.0), 10.0);
        assert_eq!(codes(&document, 1.0), [CONTENT_INSIDE_BLEED], "{last}");
    }
}

/// One limit for all lines and sides, between the largest difference of the
/// rounding (below 0.000001 px) and the smallest one of a person (0.00001 px).
#[test]
fn the_same_line_ends_before_a_hundred_thousandth_of_a_pixel() {
    // A box that is `gap` from a line on one side of a 200 x 100 page.
    // `line` is the distance of this line outward from the trim edge.
    let near = |side: usize, line: f64, gap: f64| {
        let out = line - gap;
        let (x, y) = match side {
            0 => (50.0, -out),
            1 => (200.0 + out - 20.0, 40.0),
            2 => (50.0, 100.0 + out - 20.0),
            _ => (-out, 40.0),
        };
        document(serde_json::json!([rect(1, x, y, 20.0, 20.0)]))
    };
    for (side, name) in ["top", "right", "bottom", "left"].iter().enumerate() {
        for (gap, same) in [
            (0.000_010_4, false),
            (0.000_01, false),
            (0.000_006, false),
            (0.000_004, true),
            (0.000_000_9, true),
            (0.0, true),
        ] {
            let case = format!("{name}, {gap}");
            // Past the margin line, toward the trim edge.
            let margin = with_margins(near(side, -10.0, -gap), 10.0);
            let wanted: &[&str] = if same {
                &[]
            } else {
                &[CONTENT_OUTSIDE_MARGINS]
            };
            assert_eq!(codes(&margin, 1.0), wanted, "margin line, {case}");
            // Before the trim edge: art to the edge crosses no margin.
            let trim = with_margins(near(side, 0.0, gap), 10.0);
            assert_eq!(codes(&trim, 1.0), wanted, "trim edge, {case}");
            // Before the bleed edge.
            let bleed = with_bleed(near(side, 9.0, gap), 9.0);
            let wanted: &[&str] = if same { &[] } else { &[CONTENT_INSIDE_BLEED] };
            assert_eq!(codes(&bleed, 1.0), wanted, "bleed edge, {case}");
        }
    }
}

/// Numbers that a person can type, 0.00001 px past each line on each side. The
/// rounding of a coordinate can make this distance a little smaller.
#[test]
fn a_typed_distance_past_a_line_always_warns() {
    let step = 0.000_01;
    for size in [11.0, 16.0, 24.0, 64.0, 100.0, 133.3] {
        let last = 190.0 - size;
        // The page is 200 x 100. Each box is inside the other lines.
        for (name, x, y, width, height) in [
            ("left", 10.0 - step, 30.0, 40.0, 10.0),
            ("right", size + step, 30.0, last, 10.0),
            ("top", 50.0, 10.0 - step, 10.0, 40.0),
            ("bottom", 50.0, 30.0 + step, 10.0, 60.0),
        ] {
            let page = document(serde_json::json!([rect(1, x, y, width, height)]));
            let found = codes(&with_margins(page, 10.0), 1.0);
            assert_eq!(found, [CONTENT_OUTSIDE_MARGINS], "margin, {name}, {size}");
        }
        for (name, x, y, width, height) in [
            ("left", step, 30.0, 40.0, 10.0),
            ("right", size, 30.0, 200.0 - size - step, 10.0),
            ("top", 50.0, step, 10.0, 40.0),
            ("bottom", 50.0, 30.0, 10.0, 70.0 - step),
        ] {
            let page = document(serde_json::json!([rect(1, x, y, width, height)]));
            let found = codes(&with_margins(page, 10.0), 1.0);
            assert_eq!(found, [CONTENT_OUTSIDE_MARGINS], "trim, {name}, {size}");
        }
        for (name, x, y, width, height) in [
            ("left", step - 9.0, 30.0, 40.0, 10.0),
            ("right", size, 30.0, 209.0 - size - step, 10.0),
            ("top", 50.0, step - 9.0, 10.0, 40.0),
            ("bottom", 50.0, 30.0, 10.0, 79.0 - step),
        ] {
            let page = document(serde_json::json!([rect(1, x, y, width, height)]));
            let found = codes(&with_bleed(page, 9.0), 1.0);
            assert_eq!(found, [CONTENT_INSIDE_BLEED], "bleed, {name}, {size}");
        }
    }
}
