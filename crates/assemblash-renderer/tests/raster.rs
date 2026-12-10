//! Step 5 exit test: reference documents rasterize, and the PNGs carry their
//! provenance.
//!
//! Fonts come only from the subsetted Noto files in `tests/fonts/`. Nothing
//! here may depend on a font installed on the machine running the test — that
//! is the whole point.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::PathBuf;

use assemblash_core::document::{
    BlendMode, Extras, GroupLayer, ImageFit, ImageLayer, TextAlign, TextLayer, Transform,
};
use assemblash_core::ids::{AssetId, LayerId, SequentialIdSource};
use assemblash_core::{Asset, Color, Document, Layer, LayerKind};
use assemblash_renderer::raster::{font_files_in, read_png_metadata, LoadedFonts, PngMetadata};
use assemblash_renderer::RenderError;
use assemblash_renderer::{
    doc_to_svg, document_to_png, document_to_tree, pixmap_to_png, pixmap_to_png_fast,
    region_render_size, svg_to_pixmap, svg_to_tree, tree_region_to_pixmap, tree_to_pixmap,
    AssetHrefs, Region, REGION_RENDER_MAX_SIDE,
};

fn font_dir() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("tests/fonts")
}

fn fonts() -> LoadedFonts {
    LoadedFonts::from_files(font_files_in(&font_dir()).unwrap()).unwrap()
}

fn document_with_text(family: &str, body: &str, align: TextAlign) -> Document {
    let mut doc = Document::new(&mut SequentialIdSource::new(), 400.0, 160.0);
    doc.canvas.background = Some(Color::new("#ffffff"));
    doc.layers.push(Layer::new(
        LayerId::new("layer_1"),
        Transform::new(20.0, 20.0, 360.0, 120.0),
        LayerKind::Text(TextLayer {
            text: body.to_owned(),
            font_family: family.to_owned(),
            font_size: 40.0,
            color: Some(Color::new("#000000")),
            align,
            line_height: 1.4,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: assemblash_core::FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: assemblash_core::VerticalAlign::Top,
            runs: Vec::new(),
            extra: Extras::new(),
        }),
    ));
    doc
}

fn decode(png_bytes: &[u8]) -> (u32, u32, Vec<u8>) {
    let decoder = png::Decoder::new(std::io::Cursor::new(png_bytes));
    let mut reader = decoder.read_info().unwrap();
    let mut buffer = vec![0; reader.output_buffer_size().unwrap()];
    let info = reader.next_frame(&mut buffer).unwrap();
    buffer.truncate(info.buffer_size());
    (info.width, info.height, buffer)
}

/// A 1x1 opaque PNG of one colour, for a layer that is a flat rectangle.
fn solid_png(color: &Color) -> Vec<u8> {
    let rgba = color.to_rgba().unwrap();
    let mut out = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut out, 1, 1);
        encoder.set_color(png::ColorType::Rgba);
        encoder.set_depth(png::BitDepth::Eight);
        let mut writer = encoder.write_header().unwrap();
        writer.write_image_data(&rgba).unwrap();
    }
    out
}

const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

fn base64(bytes: &[u8]) -> String {
    let mut out = String::new();
    for chunk in bytes.chunks(3) {
        let b0 = u32::from(chunk[0]);
        let b1 = chunk.get(1).copied().map_or(0, u32::from);
        let b2 = chunk.get(2).copied().map_or(0, u32::from);
        let triple = (b0 << 16) | (b1 << 8) | b2;
        out.push(ALPHABET[(triple >> 18) as usize & 0x3F] as char);
        out.push(ALPHABET[(triple >> 12) as usize & 0x3F] as char);
        out.push(if chunk.len() > 1 {
            ALPHABET[(triple >> 6) as usize & 0x3F] as char
        } else {
            '='
        });
        out.push(if chunk.len() > 2 {
            ALPHABET[triple as usize & 0x3F] as char
        } else {
            '='
        });
    }
    out
}

fn dark_pixel_count(rgba: &[u8]) -> usize {
    rgba.chunks_exact(4)
        .filter(|p| p[3] > 128 && p[0] < 100 && p[1] < 100 && p[2] < 100)
        .count()
}

#[test]
fn the_bundled_fonts_load_and_nothing_else_does() {
    let fonts = fonts();
    let set = fonts.font_set();
    assert!(set.contains("Noto Sans"), "{:?}", set);
    assert!(set.contains("Noto Sans Arabic"));
    assert!(set.contains("Noto Sans JP"));
    // A font that exists on many machines but was not handed in must not be
    // visible to the renderer.
    assert!(!set.contains("Arial"));
    assert!(!fonts.is_empty());
}

#[test]
fn a_text_document_rasterizes_to_a_png_with_metadata() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "Handgloves", TextAlign::Left);
    let metadata = PngMetadata::for_document(&doc).created_at("2026-08-04T00:00:00Z");

    let png_bytes = document_to_png(&doc, &fonts, &AssetHrefs::new(), 1.0, &metadata).unwrap();

    let (width, height, rgba) = decode(&png_bytes);
    assert_eq!((width, height), (400, 160));
    assert!(
        dark_pixel_count(&rgba) > 200,
        "expected glyphs to be drawn, found {} dark pixels",
        dark_pixel_count(&rgba)
    );

    let found = read_png_metadata(&png_bytes).unwrap();
    assert_eq!(
        found,
        vec![
            (
                "assemblash:created".to_owned(),
                "2026-08-04T00:00:00Z".to_owned()
            ),
            ("assemblash:documentId".to_owned(), doc.id.to_string()),
            (
                "assemblash:renderer".to_owned(),
                assemblash_renderer::RENDERER_VERSION.to_owned()
            ),
            ("assemblash:schemaVersion".to_owned(), "1".to_owned()),
        ]
    );
}

#[test]
fn rendering_the_same_document_twice_gives_identical_bytes() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "Repeatable", TextAlign::Center);
    let metadata = PngMetadata::for_document(&doc);

    let first = document_to_png(&doc, &fonts, &AssetHrefs::new(), 1.0, &metadata).unwrap();
    let second = document_to_png(&doc, &fonts, &AssetHrefs::new(), 1.0, &metadata).unwrap();
    assert_eq!(first, second);
}

#[test]
fn a_timestamp_is_the_only_thing_that_changes_between_runs() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "Timestamped", TextAlign::Left);
    let base = PngMetadata::for_document(&doc);

    let a = document_to_png(&doc, &fonts, &AssetHrefs::new(), 1.0, &base).unwrap();
    let b = document_to_png(
        &doc,
        &fonts,
        &AssetHrefs::new(),
        1.0,
        &base.clone().created_at("2026-08-04T12:00:00Z"),
    )
    .unwrap();

    // The images differ only in metadata, so the decoded pixels match.
    let (_, _, pixels_a) = decode(&a);
    let (_, _, pixels_b) = decode(&b);
    assert_eq!(pixels_a, pixels_b);
    assert_ne!(a, b);
}

#[test]
fn scale_multiplies_the_output_size() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "Scaled", TextAlign::Left);
    let png_bytes = document_to_png(
        &doc,
        &fonts,
        &AssetHrefs::new(),
        2.0,
        &PngMetadata::for_document(&doc),
    )
    .unwrap();
    let (width, height, _) = decode(&png_bytes);
    assert_eq!((width, height), (800, 320));
}

#[test]
fn a_translucent_background_survives_to_the_png_alpha_channel() {
    let fonts = fonts();
    let mut doc = Document::new(&mut SequentialIdSource::new(), 8.0, 8.0);
    doc.canvas.background = Some(Color::new("#00000040"));

    let png_bytes = document_to_png(
        &doc,
        &fonts,
        &AssetHrefs::new(),
        1.0,
        &PngMetadata::for_document(&doc),
    )
    .unwrap();

    let (_, _, rgba) = decode(&png_bytes);
    // 0x40 = 64. Rounding through premultiplied storage may move it by one.
    assert!(
        (63..=65).contains(&rgba[3]),
        "alpha was {}, expected about 64",
        rgba[3]
    );
}

#[test]
fn non_latin_scripts_rasterize() {
    let fonts = fonts();
    for (family, text) in [
        ("Noto Sans Arabic", "مرحبا بالعالم"),
        ("Noto Sans JP", "こんにちは世界"),
        ("Noto Sans", "éàü"),
    ] {
        let doc = document_with_text(family, text, TextAlign::Left);
        let png_bytes = document_to_png(
            &doc,
            &fonts,
            &AssetHrefs::new(),
            1.0,
            &PngMetadata::for_document(&doc),
        )
        .unwrap();
        let (_, _, rgba) = decode(&png_bytes);
        assert!(
            dark_pixel_count(&rgba) > 100,
            "{family} drew nothing for {text:?}"
        );
    }
}

/// Two overlapping opaque squares, the upper one blending, as a document.
///
/// Built from image layers rather than hand-written SVG so the test exercises
/// the whole path a real document takes — the value in `blendMode`, through
/// `doc_to_svg`, into resvg.
fn blend_document(mode: BlendMode) -> (Document, AssetHrefs) {
    let mut doc = Document::new(&mut SequentialIdSource::new(), 100.0, 100.0);
    doc.canvas.background = Some(Color::new("#ffffff"));

    let mut hrefs = AssetHrefs::new();
    for (index, (color, blend)) in [
        (Color::new("#ff0000"), BlendMode::Normal),
        (Color::new("#0000ff"), mode),
    ]
    .into_iter()
    .enumerate()
    {
        let asset_id = AssetId::new(format!("asset_{}", index + 1));
        doc.assets.push(Asset {
            id: asset_id.clone(),
            path: format!("{index}.png"),
            hash: assemblash_core::storage::hash_bytes(&solid_png(&color)),
            media_type: "image/png".to_owned(),
            width: Some(1),
            height: Some(1),
            extra: Extras::new(),
        });
        hrefs.insert(
            asset_id.clone(),
            format!("data:image/png;base64,{}", base64(&solid_png(&color))),
        );

        let mut layer = Layer::new(
            LayerId::new(format!("layer_{}", index + 1)),
            Transform::new(
                10.0 + 30.0 * index as f64,
                10.0 + 30.0 * index as f64,
                60.0,
                60.0,
            ),
            LayerKind::Image(ImageLayer {
                asset: asset_id,
                fit: ImageFit::Fill,
                crop: None,
                extra: Extras::new(),
            }),
        );
        layer.blend_mode = blend;
        doc.layers.push(layer);
    }

    (doc, hrefs)
}

/// Every blend mode this build names actually composites — and one it does
/// not name is refused.
///
/// The point of the table is that a mode is only claimed once its pixels have
/// been looked at. Red under blue, on white: the values below are the CSS
/// blending formulas applied to those two colours, and several modes agree
/// with each other on this particular pair (multiply and darken both leave
/// nothing lit) — which is correct, not a mistake.
#[test]
fn every_named_blend_mode_composites_and_the_rest_are_refused() {
    let fonts = fonts();

    // (mode, the overlap pixel)
    let cases = [
        // Red under blue, unblended: the overlap is plain blue.
        (BlendMode::Normal, [0, 0, 255]),
        // Red x blue leaves nothing lit.
        (BlendMode::Multiply, [0, 0, 0]),
        // Red + blue is magenta.
        (BlendMode::Screen, [255, 0, 255]),
        // Overlay tests the *backdrop*: red is 1 in R (screen -> 1) and 0 in
        // G and B (multiply -> 0), so the result is the backdrop's own red.
        (BlendMode::Overlay, [255, 0, 0]),
        // Channel-wise minimum, which for these two is nothing.
        (BlendMode::Darken, [0, 0, 0]),
        // Channel-wise maximum: red's R and blue's B.
        (BlendMode::Lighten, [255, 0, 255]),
        // Hard-light tests the source instead: blue is 1 in B, 0 elsewhere.
        (BlendMode::HardLight, [0, 0, 255]),
        (BlendMode::SoftLight, [255, 0, 0]),
        // |backdrop - source| per channel.
        (BlendMode::Difference, [255, 0, 255]),
        // b + s - 2bs, which for values of 0 and 1 matches difference.
        (BlendMode::Exclusion, [255, 0, 255]),
        // The non-separable four take one attribute from the source and the
        // rest from the backdrop, through the spec's SetLum/SetSat with their
        // clipping step. These four are pinned to what the renderer produces
        // rather than to arithmetic done here: re-deriving the clipping by
        // hand would add a second implementation to disagree with, not
        // confidence. What they are really guarding is that the mode reaches
        // the rasterizer and keeps doing the same thing.
        (BlendMode::Hue, [54, 54, 255]),
        (BlendMode::Saturation, [255, 0, 0]),
        (BlendMode::Color, [54, 54, 255]),
        (BlendMode::Luminosity, [207, 0, 0]),
    ];
    assert_eq!(
        cases.len(),
        BlendMode::RENDERED.len(),
        "every mode this build claims to render needs a case here"
    );

    for (mode, expected) in cases {
        let (doc, hrefs) = blend_document(mode.clone());
        let png_bytes =
            document_to_png(&doc, &fonts, &hrefs, 1.0, &PngMetadata::for_document(&doc)).unwrap();
        let (width, _, rgba) = decode(&png_bytes);
        let at = |x: u32, y: u32| {
            let start = ((y * width + x) * 4) as usize;
            [rgba[start], rgba[start + 1], rgba[start + 2]]
        };
        // The lower square never blends, so it is the same in every case;
        // the upper square's own colour depends on the mode and the white
        // canvas behind it, so only the overlap is worth pinning.
        assert_eq!(at(20, 20), [255, 0, 0], "{mode:?}: red square");
        assert_eq!(at(50, 50), expected, "{mode:?}: the overlap");
    }
}

/// A mode this build does not render is refused, not quietly composited as
/// `normal`.
///
/// This is the whole reason `BlendMode::Other` exists rather than being
/// normalised away on load: the document keeps what a newer build wrote, and
/// drawing it as something else — which is what every version before this one
/// did — would produce a picture that looks finished and is wrong.
#[test]
fn a_blend_mode_this_build_cannot_draw_is_refused() {
    let fonts = fonts();
    let (doc, hrefs) = blend_document(BlendMode::Other("plusDarker".to_owned()));

    let error = document_to_png(&doc, &fonts, &hrefs, 1.0, &PngMetadata::for_document(&doc))
        .expect_err("an unknown blend mode must not render");
    let RenderError::UnsupportedBlendMode { layer, mode } = &error else {
        panic!("expected UnsupportedBlendMode, got {error:?}");
    };
    assert_eq!(layer.as_str(), "layer_2");
    assert_eq!(mode, "plusDarker");

    // `color-dodge` and `color-burn` are named by the document model — they
    // round-trip, and a document may carry them — but they are refused for
    // the same reason: they are not bit-identical across targets, and a mode
    // that renders differently on one machine breaks the promise the whole
    // engine rests on (NFR-1). See `BlendMode::RENDERED`.
    for undrawable in [BlendMode::ColorDodge, BlendMode::ColorBurn] {
        let (doc, hrefs) = blend_document(undrawable.clone());
        let error = document_to_png(&doc, &fonts, &hrefs, 1.0, &PngMetadata::for_document(&doc))
            .expect_err("a mode that is not reproducible must not render");
        assert!(
            matches!(&error, RenderError::UnsupportedBlendMode { mode, .. }
                if mode == undrawable.as_str()),
            "{error:?}"
        );
    }

    // And the document itself is untouched by the refusal: the mode is still
    // there to be written back out.
    assert_eq!(
        doc.layers[1].blend_mode,
        BlendMode::Other("plusDarker".to_owned())
    );
}

#[test]
fn a_blending_child_does_not_reach_past_its_group() {
    let fonts = fonts();

    // The same blue square, screened, but wrapped in a group. Isolation means
    // it screens against what is inside the group — nothing — so the red
    // square underneath is untouched and the overlap stays blue.
    let (mut doc, hrefs) = blend_document(BlendMode::Screen);
    let blending = doc.layers.pop().unwrap();
    doc.layers.push(Layer::new(
        LayerId::new("layer_group"),
        Transform::new(0.0, 0.0, 100.0, 100.0),
        LayerKind::Group(GroupLayer {
            children: vec![blending],
            extra: Extras::new(),
        }),
    ));

    let png_bytes =
        document_to_png(&doc, &fonts, &hrefs, 1.0, &PngMetadata::for_document(&doc)).unwrap();
    let (width, _, rgba) = decode(&png_bytes);
    let start = ((50 * width + 50) * 4) as usize;
    assert_eq!(
        [rgba[start], rgba[start + 1], rgba[start + 2]],
        [0, 0, 255],
        "the group should have contained the blend"
    );
}

#[test]
fn an_invalid_scale_is_refused() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "x", TextAlign::Left);
    let svg = doc_to_svg(&doc, fonts.font_set(), &AssetHrefs::new()).unwrap();
    for scale in [0.0, -1.0, f32::NAN] {
        assert!(svg_to_pixmap(&svg, &fonts, scale).is_err(), "scale {scale}");
    }
}

#[test]
fn malformed_svg_is_a_typed_error() {
    let fonts = fonts();
    let error = svg_to_pixmap("<svg", &fonts, 1.0).unwrap_err();
    assert!(
        matches!(error, assemblash_renderer::RenderError::MalformedSvg(_)),
        "{error:?}"
    );
}

/// A stroked path paints its outline. The stroke is centred on the path
/// edge: half of it is outside the box and half is inside. A path with no
/// fill shows only the outline, so the centre stays the background colour.
#[test]
fn a_stroked_path_paints_its_outline() {
    use assemblash_core::document::{ShapeKind, ShapeLayer, Stroke};

    let mut document = Document::new(&mut SequentialIdSource::new(), 200.0, 120.0);
    document.canvas.background = Some(Color::new("#ffffff"));
    document.layers.push(Layer::new(
        LayerId::new("layer_1"),
        Transform::new(20.0, 20.0, 160.0, 80.0),
        LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Path {
                d: "M 0 0 L 160 0 L 160 80 L 0 80 Z".to_owned(),
                extra: Extras::new(),
            },
            fill: None,
            stroke: Some(Stroke {
                color: Color::new("#000000"),
                width: 6.0,
                dash_array: None,
                line_cap: None,
                line_join: None,
                extra: Extras::new(),
            }),
            extra: Extras::new(),
        }),
    ));

    let svg = doc_to_svg(&document, fonts().font_set(), &AssetHrefs::new()).unwrap();
    assert!(
        svg.contains("stroke=\"#000000\" stroke-width=\"6\""),
        "{svg}"
    );

    let metadata = PngMetadata {
        document_id: document.id.to_string(),
        schema_version: assemblash_core::SCHEMA_VERSION,
        renderer_version: "test".to_owned(),
        created: None,
    };
    let png = document_to_png(&document, &fonts(), &AssetHrefs::new(), 1.0, &metadata).unwrap();
    let (width, _, pixels) = decode(&png);
    let at = |x: u32, y: u32| {
        let offset = ((y * width + x) * 4) as usize;
        [pixels[offset], pixels[offset + 1], pixels[offset + 2]]
    };

    // The outline: the left edge at x = 20 runs from x = 17 to x = 23. One
    // pixel just outside the box and one just inside are both painted.
    assert_eq!(at(18, 60), [0, 0, 0], "outside half of the left edge");
    assert_eq!(at(21, 60), [0, 0, 0], "inside half of the left edge");
    assert_eq!(at(100, 21), [0, 0, 0], "top edge");
    // The centre has no fill.
    assert_eq!(at(100, 60), [255, 255, 255], "the centre is not painted");
}

// --- 1.16.1: one parse, many renders; regions; the fast PNG ------------------

// The export path is `svg_to_pixmap` and `document_to_png`. Both are now the
// parse and the render in sequence, so a tree that is parsed once and rendered
// many times must give what they give, byte for byte.
#[test]
fn a_parsed_tree_renders_what_the_svg_renders_at_every_scale() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "One parse,\nmany renders", TextAlign::Left);
    let hrefs = AssetHrefs::new();
    let svg = doc_to_svg(&doc, fonts.font_set(), &hrefs).unwrap();
    let metadata = PngMetadata::for_document(&doc);

    let tree = svg_to_tree(&svg, &fonts).unwrap();
    assert_eq!((tree.width(), tree.height()), (400.0, 160.0));
    assert_eq!(tree.source_bytes(), svg.len());
    for scale in [0.25_f32, 0.5, 1.0, 1.5, 2.0, 3.0] {
        let direct = svg_to_pixmap(&svg, &fonts, scale).unwrap();
        let from_tree = tree_to_pixmap(&tree, scale).unwrap();
        assert_eq!(
            (direct.width(), direct.height()),
            (from_tree.width(), from_tree.height())
        );
        assert!(
            direct.data() == from_tree.data(),
            "scale {scale}: the tree gives other pixels"
        );
    }

    let from_document = document_to_tree(&doc, &fonts, &hrefs).unwrap();
    for scale in [1.0_f32, 2.0] {
        let export = document_to_png(&doc, &fonts, &hrefs, scale, &metadata).unwrap();
        let pixmap = tree_to_pixmap(&from_document, scale).unwrap();
        assert_eq!(
            pixmap_to_png(&pixmap, &metadata).unwrap(),
            export,
            "scale {scale}: the tree path and the export path give other bytes"
        );
    }
}

#[test]
fn the_fast_png_has_the_same_pixels_and_the_same_metadata() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "Fast encode", TextAlign::Center);
    let svg = doc_to_svg(&doc, fonts.font_set(), &AssetHrefs::new()).unwrap();
    let pixmap = svg_to_pixmap(&svg, &fonts, 2.0).unwrap();
    let metadata = PngMetadata::for_document(&doc).created_at("2026-12-07T00:00:00Z");

    let export = pixmap_to_png(&pixmap, &metadata).unwrap();
    let fast = pixmap_to_png_fast(&pixmap, &metadata).unwrap();
    assert_ne!(export, fast, "the compression is the thing that differs");
    assert_eq!(
        decode(&export),
        decode(&fast),
        "the size and every pixel are the same"
    );
    assert_eq!(
        read_png_metadata(&export).unwrap(),
        read_png_metadata(&fast).unwrap(),
        "the provenance chunks are the same"
    );
    assert_eq!(read_png_metadata(&fast).unwrap().len(), 4);
    assert_eq!(
        fast,
        pixmap_to_png_fast(&pixmap, &metadata).unwrap(),
        "the fast encoding is deterministic too"
    );
}

/// Rectangles on whole coordinates and one image: nothing here has an
/// anti-aliased curve, so the region is the cut of the full render exactly.
fn pixel_aligned_svg() -> String {
    format!(
        r##"<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90" viewBox="0 0 120 90">
  <rect x="0" y="0" width="120" height="90" fill="#f6f4ef"/>
  <rect x="10" y="10" width="40" height="30" fill="#c8102e"/>
  <rect x="30" y="25" width="60" height="50" fill="#1e2228" fill-opacity="0.5"/>
  <rect x="85" y="5" width="30" height="80" fill="#50d0bf"/>
  <image x="60" y="40" width="20" height="20" href="data:image/png;base64,{}"/>
</svg>"##,
        base64(&solid_png(&Color::new("#336699")))
    )
}

fn cut(full: &tiny_skia::Pixmap, left: u32, top: u32, width: u32, height: u32) -> Vec<u8> {
    let mut out = Vec::with_capacity((width * height * 4) as usize);
    for y in top..top + height {
        let start = ((y * full.width() + left) * 4) as usize;
        out.extend_from_slice(&full.data()[start..start + (width * 4) as usize]);
    }
    out
}

#[test]
fn a_region_of_pixel_aligned_shapes_is_the_cut_of_the_full_render() {
    let fonts = LoadedFonts::from_bytes([]);
    let tree = svg_to_tree(&pixel_aligned_svg(), &fonts).unwrap();
    let regions = [
        (0.0, 0.0, 120.0, 90.0),
        (20.0, 15.0, 50.0, 40.0),
        (55.0, 35.0, 65.0, 55.0),
        (84.0, 4.0, 3.0, 2.0),
        (0.5, 0.25, 30.0, 30.0),
    ];
    for scale in [1.0_f32, 2.0, 4.0, 8.0] {
        let full = tree_to_pixmap(&tree, scale).unwrap();
        for (x, y, width, height) in regions {
            let region = Region {
                x,
                y,
                width,
                height,
            };
            let left = x * f64::from(scale);
            let top = y * f64::from(scale);
            if left.fract() != 0.0 || top.fract() != 0.0 {
                // Not on the pixel grid of the full render at this scale.
                continue;
            }
            let part = tree_region_to_pixmap(&tree, region, scale).unwrap();
            let (part_width, part_height) = region.pixel_size(scale);
            assert_eq!((part.width(), part.height()), (part_width, part_height));
            assert!(
                part.data() == cut(&full, left as u32, top as u32, part_width, part_height),
                "scale {scale}, region {region:?}"
            );
        }
    }
}

// The whole canvas as a region is the same transform and the same image size
// as the full render, so here text and curves are the same bytes too.
#[test]
fn a_region_that_is_the_whole_canvas_is_the_full_render() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "Whole canvas", TextAlign::Right);
    let tree = document_to_tree(&doc, &fonts, &AssetHrefs::new()).unwrap();
    let whole = Region {
        x: 0.0,
        y: 0.0,
        width: 400.0,
        height: 160.0,
    };
    for scale in [0.5_f32, 1.0, 2.0] {
        let full = tree_to_pixmap(&tree, scale).unwrap();
        let region = tree_region_to_pixmap(&tree, whole, scale).unwrap();
        assert!(full.data() == region.data(), "scale {scale}");
    }
}

#[test]
fn a_region_has_the_rounded_size_and_shows_the_place_it_names() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "Region", TextAlign::Left);
    let tree = document_to_tree(&doc, &fonts, &AssetHrefs::new()).unwrap();

    let region = Region {
        x: 10.0,
        y: 10.0,
        width: 100.3,
        height: 50.6,
    };
    assert_eq!(region.pixel_size(1.0), (100, 51));
    assert_eq!(region.pixel_size(2.0), (201, 101));
    let pixmap = tree_region_to_pixmap(&tree, region, 2.0).unwrap();
    assert_eq!((pixmap.width(), pixmap.height()), (201, 101));

    // A region far above 100 % is as large as the region, not as the canvas.
    let close = Region {
        x: 30.0,
        y: 30.0,
        width: 12.5,
        height: 6.25,
    };
    let pixmap = tree_region_to_pixmap(&tree, close, 32.0).unwrap();
    assert_eq!((pixmap.width(), pixmap.height()), (400, 200));
    // The text starts at x 20, y 20 and is 40 units tall: this region is on
    // the ink of the first letter, so it is not a blank white image.
    let rgba = assemblash_renderer::pixmap_to_rgba(&pixmap);
    assert!(dark_pixel_count(&rgba) > 0, "the region shows no text");

    // The top left corner of the canvas has no text: only the background.
    let corner = Region {
        x: 0.0,
        y: 0.0,
        width: 10.0,
        height: 10.0,
    };
    let pixmap = tree_region_to_pixmap(&tree, corner, 4.0).unwrap();
    let rgba = assemblash_renderer::pixmap_to_rgba(&pixmap);
    assert!(rgba.chunks(4).all(|pixel| pixel == [255, 255, 255, 255]));
}

#[test]
fn a_region_that_is_not_a_rectangle_is_refused() {
    let fonts = fonts();
    let doc = document_with_text("Noto Sans", "Refused", TextAlign::Left);
    let tree = document_to_tree(&doc, &fonts, &AssetHrefs::new()).unwrap();
    let good = Region {
        x: 0.0,
        y: 0.0,
        width: 10.0,
        height: 10.0,
    };
    for bad in [
        Region { width: 0.0, ..good },
        Region {
            height: -1.0,
            ..good
        },
        Region {
            x: f64::NAN,
            ..good
        },
        Region {
            y: f64::INFINITY,
            ..good
        },
        Region {
            width: f64::INFINITY,
            ..good
        },
    ] {
        assert!(
            matches!(
                tree_region_to_pixmap(&tree, bad, 1.0),
                Err(RenderError::InvalidRegion { .. })
            ),
            "{bad:?}"
        );
    }
    for scale in [0.0_f32, -1.0, f32::NAN, f32::INFINITY] {
        assert!(matches!(
            tree_region_to_pixmap(&tree, good, scale),
            Err(RenderError::InvalidScale(_))
        ));
        assert!(matches!(
            tree_to_pixmap(&tree, scale),
            Err(RenderError::InvalidScale(_))
        ));
    }
}

// --- 1.16.1: a region render and the layer cut of the rasterizer -------------

// The rasterizer draws each group with an opacity, a clip, a mask, a blend
// mode, or a filter into an image of its own, and cuts that image to 5 times
// the image of the render. In a small region the cut removed pixels that a
// blur reads, and whole groups that are inside two others. These tests use
// shapes on whole pixels, so a correct region is the cut of the full render
// bit for bit. Each canvas is larger than `REGION_RENDER_MAX_SIDE` at its
// scale, so a render of the whole canvas is not a way to pass.

/// A region at a whole scale, as a square of `side` units at `x`, `y`.
fn square(x: f64, y: f64, side: f64) -> Region {
    Region {
        x,
        y,
        width: side,
        height: side,
    }
}

/// Checks that a region render is the cut of the full render bit for bit.
/// Gives the size of the image the region render drew into.
fn assert_is_the_cut(
    tree: &assemblash_renderer::RenderTree,
    full: &tiny_skia::Pixmap,
    region: Region,
    scale: f32,
) -> (u32, u32) {
    let part = tree_region_to_pixmap(tree, region, scale).unwrap();
    let (width, height) = region.pixel_size(scale);
    assert_eq!((part.width(), part.height()), (width, height), "{region:?}");
    let left = (region.x * f64::from(scale)) as u32;
    let top = (region.y * f64::from(scale)) as u32;
    let expected = cut(full, left, top, width, height);
    let differing = part
        .data()
        .chunks_exact(4)
        .zip(expected.chunks_exact(4))
        .filter(|(ours, theirs)| ours != theirs)
        .count();
    assert_eq!(
        differing,
        0,
        "{region:?} at scale {scale}: {differing} of {} pixels are not the pixels of the full \
         render",
        width * height
    );
    let drawn = region_render_size(tree, region, scale).unwrap();
    assert!(
        drawn.0 >= width && drawn.1 >= height,
        "{region:?}: drawn into {drawn:?}"
    );
    assert!(
        drawn.0 <= REGION_RENDER_MAX_SIDE.max(width)
            && drawn.1 <= REGION_RENDER_MAX_SIDE.max(height),
        "{region:?}: drawn into {drawn:?}, above the limit"
    );
    drawn
}

const BLUR_ON_LARGE_CANVAS: &str = r##"<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="1100" viewBox="0 0 1100 1100">
  <defs>
    <filter id="f" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">
      <feGaussianBlur stdDeviation="20"/>
    </filter>
  </defs>
  <rect width="1100" height="1100" fill="#ffffff"/>
  <rect x="300" y="300" width="400" height="400" fill="#102030" filter="url(#f)"/>
</svg>"##;

const SHADOW_ON_LARGE_CANVAS: &str = r##"<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="1100" viewBox="0 0 1100 1100">
  <defs>
    <filter id="f" filterUnits="userSpaceOnUse" x="0" y="0" width="1100" height="1100" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="60" stdDeviation="30" flood-color="#000000"/>
    </filter>
  </defs>
  <rect width="1100" height="1100" fill="#ffffff"/>
  <rect x="300" y="300" width="400" height="300" fill="#c8102e" filter="url(#f)"/>
</svg>"##;

// A blur with a standard deviation of 20 units reads 80 pixels and more away
// at scale 4. A region of 20 units is 80 pixels, so the cut at two region
// sizes removed pixels the blur reads: half of the pixels were wrong.
#[test]
fn a_small_region_next_to_a_blur_is_the_cut_of_the_full_render() {
    let fonts = LoadedFonts::from_bytes([]);
    let tree = svg_to_tree(BLUR_ON_LARGE_CANVAS, &fonts).unwrap();
    let scale = 4.0;
    let full = tree_to_pixmap(&tree, scale).unwrap();
    assert!(full.width() > REGION_RENDER_MAX_SIDE);

    for region in [
        square(290.0, 490.0, 20.0),
        square(690.0, 690.0, 20.0),
        square(296.0, 296.0, 8.0),
        square(498.0, 700.0, 2.0),
    ] {
        let drawn = assert_is_the_cut(&tree, &full, region, scale);
        let (width, height) = region.pixel_size(scale);
        assert!(
            drawn.0 > width || drawn.1 > height,
            "{region:?}: the blur reaches past two region sizes, so the render is padded"
        );
    }
    // A region that the cut does not change is drawn with no padding.
    let large = square(200.0, 200.0, 200.0);
    assert_eq!(assert_is_the_cut(&tree, &full, large, scale), (800, 800));
}

// A shadow with a standard deviation of 30 units and an offset of 60 units:
// each pixel of a region of 40 units was wrong, by 60 levels and more.
#[test]
fn a_small_region_next_to_a_drop_shadow_is_the_cut_of_the_full_render() {
    let fonts = LoadedFonts::from_bytes([]);
    let tree = svg_to_tree(SHADOW_ON_LARGE_CANVAS, &fonts).unwrap();
    let scale = 4.0;
    let full = tree_to_pixmap(&tree, scale).unwrap();
    assert!(full.width() > REGION_RENDER_MAX_SIDE);

    for region in [
        square(480.0, 640.0, 40.0),
        square(280.0, 600.0, 40.0),
        square(480.0, 700.0, 40.0),
        square(700.0, 300.0, 10.0),
    ] {
        let drawn = assert_is_the_cut(&tree, &full, region, scale);
        let (width, height) = region.pixel_size(scale);
        assert!(
            drawn.0 > width || drawn.1 > height,
            "{region:?}: the shadow reaches past two region sizes, so the render is padded"
        );
    }
}

/// A dark square that covers the canvas, inside `depth` groups with an
/// opacity. Each such group is one image of its own in the rasterizer.
fn nested_opacity_svg(canvas: u32, depth: usize) -> String {
    format!(
        r##"<svg xmlns="http://www.w3.org/2000/svg" width="{canvas}" height="{canvas}" viewBox="0 0 {canvas} {canvas}"><rect width="{canvas}" height="{canvas}" fill="#ffffff"/>{open}<rect width="{canvas}" height="{canvas}" fill="#102030"/>{close}</svg>"##,
        open = r#"<g opacity="0.9">"#.repeat(depth),
        close = "</g>".repeat(depth),
    )
}

// The window of a group inside a group starts at the image of the parent
// group. Three groups deep, the window of the last group was fully left of
// and above a small region that is not near the corner of the canvas: the
// group was not drawn at all, and each pixel of the region was wrong.
#[test]
fn a_small_region_inside_nested_groups_is_the_cut_of_the_full_render() {
    let fonts = LoadedFonts::from_bytes([]);
    let scale = 4.0;
    for depth in 1..=4 {
        let tree = svg_to_tree(&nested_opacity_svg(1100, depth), &fonts).unwrap();
        let full = tree_to_pixmap(&tree, scale).unwrap();
        for (x, y) in [(10.0, 10.0), (500.0, 500.0), (900.0, 900.0)] {
            let region = square(x, y, 20.0);
            let drawn = assert_is_the_cut(&tree, &full, region, scale);
            if depth <= 2 {
                assert_eq!(drawn, (80, 80), "depth {depth}: no padding is necessary");
            }
        }
    }
}

// When no image inside the limit gives the right pixels, the answer is a
// refusal with a type. It is never an image with wrong pixels.
#[test]
fn a_region_that_cannot_be_rendered_right_is_refused() {
    let fonts = LoadedFonts::from_bytes([]);
    let far = square(2900.0, 2900.0, 20.0);
    let scale = 8.0;

    let deep = svg_to_tree(&nested_opacity_svg(3000, 3), &fonts).unwrap();
    match tree_region_to_pixmap(&deep, far, scale) {
        Err(RenderError::RegionRenderTooLarge { limit }) => {
            assert_eq!(limit, REGION_RENDER_MAX_SIDE);
        }
        Err(other) => panic!("the wrong refusal: {other}"),
        Ok(_) => panic!("a region that the cut changes was rendered"),
    }
    assert!(matches!(
        region_render_size(&deep, far, scale),
        Err(RenderError::RegionRenderTooLarge { .. })
    ));
    // The same region near the corner of the canvas needs no padding.
    assert_eq!(
        region_render_size(&deep, square(10.0, 10.0, 20.0), scale).unwrap(),
        (160, 160)
    );

    // One group deep, the same far region needs no padding and is rendered.
    let shallow = svg_to_tree(&nested_opacity_svg(3000, 1), &fonts).unwrap();
    assert_eq!(
        region_render_size(&shallow, far, scale).unwrap(),
        (160, 160)
    );
    let part = tree_region_to_pixmap(&shallow, far, scale).unwrap();
    // 90 % of #102030 on white.
    assert_eq!(&part.data()[..4], &[40, 54, 69, 255]);
}

// A tree with no group that the rasterizer draws into its own image has no
// cut, so its region render has no check and no padding at any size.
#[test]
fn a_region_of_a_tree_with_no_layers_is_drawn_with_no_padding() {
    let fonts = LoadedFonts::from_bytes([]);
    let tree = svg_to_tree(&pixel_aligned_svg(), &fonts).unwrap();
    for (region, scale) in [
        (square(84.0, 4.0, 2.0), 32.0_f32),
        (square(20.0, 15.0, 40.0), 8.0),
        (square(0.5, 0.25, 30.0), 1.0),
    ] {
        assert_eq!(
            region_render_size(&tree, region, scale).unwrap(),
            region.pixel_size(scale),
            "{region:?} at scale {scale}"
        );
    }
}
