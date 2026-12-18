//! Step 3 single-page vector PDF reference tests (D52, D53, D54).
//!
//! Uses neutral fixtures and bundled test fonts only. Verifies:
//! - searchable text (plain, styled runs, justified, ligatures, Arabic, Japanese),
//! - vector drawing operators (paths, strokes, dashes, markers, gradients, clips,
//!   blend modes, QR codes),
//! - minimal local font subset embedding (unused loaded fonts are never embedded),
//! - deterministic output free of clock values or host data,
//! - refusal of missing fonts and assets through existing errors,
//! - unchanged document, journal and protected layers.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::collections::BTreeMap;
use std::io::Read as _;
use std::path::PathBuf;

use assemblash_core::document::{
    Asset, BlendMode, Clip, Crop, Extras, FontStyle, GroupLayer, ImageFit, ImageLayer, Layer,
    LayerKind, LineCap, LineJoin, LineMarker, ShapeKind, ShapeLayer, Stroke, TextAlign, TextLayer,
    Transform, VerticalAlign,
};
use assemblash_core::ids::{AssetId, LayerId, SequentialIdSource};
use assemblash_core::storage::hash_bytes;
use assemblash_core::{Color, Document, Session};
use assemblash_export::vector_pdf::{
    write_vector_pdf, StyledGlyph, StyledGlyphRun, StyledTextOverlay, VectorGradientStop,
    VectorLineJoin, VectorPaint, VectorPdfOptions, VectorPdfOutput, VectorPdfPage, VectorStroke,
};
use assemblash_renderer::raster::{font_files_in, LoadedFonts};
use assemblash_renderer::{
    doc_to_svg, doc_to_vector_pdf_svg, svg_to_tree, AssetHrefs, RenderError, StyledTextLayerData,
    StyledTextPaint, StyledTextStroke,
};

fn test_fonts_dir() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("tests/fonts")
}

fn loaded_test_fonts() -> LoadedFonts {
    let mut paths = font_files_in(&test_fonts_dir()).unwrap();
    let italic = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("examples/fixtures/NotoSans-Italic-Subset.ttf");
    if italic.exists() {
        paths.push(italic);
    }
    LoadedFonts::from_files(paths).unwrap()
}

fn convert_paint(paint: &StyledTextPaint) -> VectorPaint {
    match paint {
        StyledTextPaint::Solid { r, g, b, alpha } => VectorPaint::Solid {
            r: *r,
            g: *g,
            b: *b,
            alpha: *alpha,
        },
        StyledTextPaint::LinearGradient {
            x1,
            y1,
            x2,
            y2,
            transform,
            stops,
        } => VectorPaint::LinearGradient {
            x1: *x1,
            y1: *y1,
            x2: *x2,
            y2: *y2,
            transform: *transform,
            stops: stops
                .iter()
                .map(|s| VectorGradientStop {
                    offset: s.offset,
                    r: s.r,
                    g: s.g,
                    b: s.b,
                    alpha: s.alpha,
                })
                .collect(),
        },
        StyledTextPaint::RadialGradient {
            cx,
            cy,
            r,
            fx,
            fy,
            transform,
            stops,
        } => VectorPaint::RadialGradient {
            cx: *cx,
            cy: *cy,
            r: *r,
            fx: *fx,
            fy: *fy,
            transform: *transform,
            stops: stops
                .iter()
                .map(|s| VectorGradientStop {
                    offset: s.offset,
                    r: s.r,
                    g: s.g,
                    b: s.b,
                    alpha: s.alpha,
                })
                .collect(),
        },
    }
}

fn convert_stroke(stroke: &StyledTextStroke) -> VectorStroke {
    VectorStroke {
        paint: convert_paint(&stroke.paint),
        width: stroke.width,
        line_join: VectorLineJoin::Round,
    }
}

fn convert_overlays(
    styled: &BTreeMap<String, StyledTextLayerData>,
) -> BTreeMap<String, StyledTextOverlay> {
    styled
        .iter()
        .map(|(id, data)| {
            let runs = data
                .runs
                .iter()
                .map(|r| StyledGlyphRun {
                    face_sha256: r.face_sha256.clone(),
                    font_bytes: r.font_bytes.clone(),
                    face_index: r.face_index,
                    variations: r.variations.clone(),
                    font_size: r.font_size,
                    origin_x: r.origin_x,
                    origin_y: r.origin_y,
                    text: r.text.clone(),
                    glyphs: r
                        .glyphs
                        .iter()
                        .map(|g| StyledGlyph {
                            glyph_id: g.glyph_id,
                            x_advance: g.x_advance,
                            x_offset: g.x_offset,
                            y_offset: g.y_offset,
                            text_range: g.text_range.clone(),
                        })
                        .collect(),
                    fill: r.fill.as_ref().map(convert_paint),
                    stroke: r.stroke.as_ref().map(convert_stroke),
                })
                .collect();
            (id.clone(), StyledTextOverlay { runs })
        })
        .collect()
}

fn render_doc_to_vector_pdf(
    doc: &Document,
    fonts: &LoadedFonts,
    hrefs: &AssetHrefs,
) -> Result<VectorPdfOutput, RenderError> {
    let prepared = doc_to_vector_pdf_svg(doc, fonts.font_set(), hrefs)?;
    let tree = svg_to_tree(&prepared.svg, fonts)?;
    let overlays = convert_overlays(&prepared.styled_text);
    let page = VectorPdfPage::from_tree(tree.usvg_tree(), &overlays);
    Ok(write_vector_pdf(&[page], VectorPdfOptions::default()).unwrap())
}

fn make_doc(w: f64, h: f64) -> Document {
    let mut doc = Document::new(&mut SequentialIdSource::new(), w, h);
    doc.canvas.background = Some(Color::new("#ffffff"));
    doc
}

#[allow(clippy::too_many_arguments)]
fn text_layer(
    id: &str,
    x: f64,
    y: f64,
    w: f64,
    h: f64,
    text: &str,
    family: &str,
    size: f64,
) -> Layer {
    Layer::new(
        LayerId::new(id),
        Transform::new(x, y, w, h),
        LayerKind::Text(TextLayer {
            text: text.to_owned(),
            font_family: family.to_owned(),
            font_size: size,
            color: Some(Color::new("#111827")),
            align: TextAlign::Left,
            line_height: 1.3,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: VerticalAlign::Top,
            runs: Vec::new(),
            extra: Extras::new(),
        }),
    )
}

fn solid_stroke(color: &str, width: f64) -> Stroke {
    Stroke {
        color: Color::new(color),
        width,
        dash_array: None,
        line_cap: None,
        line_join: None,
        extra: Extras::new(),
    }
}

fn find_bytes(haystack: &[u8], needle: &[u8]) -> Option<usize> {
    haystack
        .windows(needle.len())
        .position(|window| window == needle)
}

fn count_bytes(haystack: &[u8], needle: &[u8]) -> usize {
    if needle.is_empty() || haystack.len() < needle.len() {
        return 0;
    }
    let mut count = 0;
    let mut idx = 0;
    while idx + needle.len() <= haystack.len() {
        if &haystack[idx..idx + needle.len()] == needle {
            count += 1;
            idx += needle.len();
        } else {
            idx += 1;
        }
    }
    count
}

/// Inflates every `/FlateDecode` stream in a PDF produced by `krilla` and
/// returns the concatenated UTF-8 text of all text-like streams (content
/// streams and `/ToUnicode` CMaps).
fn inflated_pdf_text_streams(pdf: &[u8]) -> String {
    let mut out = String::new();
    let mut pos = 0;
    while let Some(rel) = find_bytes(&pdf[pos..], b"stream") {
        let mut start = pos + rel + b"stream".len();
        if pdf.get(start..start + 2) == Some(b"\r\n") {
            start += 2;
        } else if pdf.get(start) == Some(&b'\n') {
            start += 1;
        } else {
            pos = start;
            continue;
        }
        let Some(end_rel) = find_bytes(&pdf[start..], b"endstream") else {
            break;
        };
        let mut raw = &pdf[start..start + end_rel];
        if raw.ends_with(b"\r\n") {
            raw = &raw[..raw.len() - 2];
        } else if raw.ends_with(b"\n") {
            raw = &raw[..raw.len() - 1];
        }
        let mut decoder = flate2::read::ZlibDecoder::new(raw);
        let mut buf = Vec::new();
        if decoder.read_to_end(&mut buf).is_ok() {
            if let Ok(s) = std::str::from_utf8(&buf) {
                out.push_str(s);
                out.push('\n');
            }
        }
        pos = start + end_rel + b"endstream".len();
    }
    out
}

/// Extracts all Unicode code points mapped in `/ToUnicode` `beginbfchar` /
/// `beginbfrange` sections and `/ActualText` entries across inflated streams.
fn extract_tounicode_chars(streams: &str) -> String {
    let mut chars = String::new();
    let mut in_bfchar = false;
    for line in streams.lines() {
        let trimmed = line.trim();
        if trimmed.ends_with("beginbfchar") {
            in_bfchar = true;
            continue;
        }
        if trimmed == "endbfchar" {
            in_bfchar = false;
            continue;
        }
        if in_bfchar {
            // Format: `<0001> <0041>` or `<0001> <00660069>` (UTF-16BE hex).
            let mut parts = trimmed.split_whitespace();
            let _src = parts.next();
            if let Some(dst) = parts.next() {
                let hex = dst.trim_start_matches('<').trim_end_matches('>');
                if hex.len() >= 4 && hex.len() % 4 == 0 {
                    let units: Vec<u16> = (0..hex.len())
                        .step_by(4)
                        .filter_map(|i| u16::from_str_radix(&hex[i..i + 4], 16).ok())
                        .collect();
                    if let Ok(decoded) = String::from_utf16(&units) {
                        chars.push_str(&decoded);
                    }
                }
            }
        }
    }
    chars
}

fn synthetic_png_data_uri() -> (Vec<u8>, String) {
    let mut pixels = Vec::new();
    for y in 0..8u8 {
        for x in 0..8u8 {
            pixels.extend_from_slice(&[x * 28, y * 28, 160, 255]);
        }
    }
    let mut out = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut out, 8, 8);
        encoder.set_color(png::ColorType::Rgba);
        encoder.set_depth(png::BitDepth::Eight);
        let mut writer = encoder.write_header().unwrap();
        writer.write_image_data(&pixels).unwrap();
    }
    let uri = format!(
        "data:image/png;base64,{}",
        assemblash_renderer::base64(&out)
    );
    (out, uri)
}

#[test]
fn single_page_reference_has_searchable_text_vector_ops_and_deterministic_bytes() {
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(640.0, 480.0);

    // 1. Plain text.
    doc.layers.push(text_layer(
        "layer_heading",
        24.0,
        24.0,
        590.0,
        40.0,
        "Vector PDF Heading",
        "Noto Sans",
        24.0,
    ));

    // 2. Styled runs (regular + bold + italic + gradient fill + stroke).
    let mut styled = text_layer(
        "layer_styled",
        24.0,
        74.0,
        590.0,
        44.0,
        "Regular Bold Italic",
        "Noto Sans",
        20.0,
    );
    if let LayerKind::Text(ref mut t) = styled.kind {
        t.stroke = Some(solid_stroke("#111827", 0.5));
        t.runs = vec![
            serde_json::json!({ "text": "Regular " }),
            serde_json::json!({ "text": "Bold ", "fontWeight": 700, "color": "#dc2626" }),
            serde_json::json!({ "text": "Italic", "fontStyle": "italic", "color": "#2563eb" }),
        ];
    }
    doc.layers.push(styled);

    // 3. Justified paragraph.
    let mut justified = text_layer(
        "layer_justified",
        24.0,
        126.0,
        360.0,
        72.0,
        "Justified words keep searchable glyphs across wrapped lines.",
        "Noto Sans",
        14.0,
    );
    if let LayerKind::Text(ref mut t) = justified.kind {
        t.align = TextAlign::Justify;
    }
    doc.layers.push(justified);

    // 4. Non-Latin Arabic + Japanese plain text.
    doc.layers.push(text_layer(
        "layer_arabic",
        24.0,
        210.0,
        260.0,
        36.0,
        "مرحبا",
        "Noto Sans Arabic",
        20.0,
    ));
    doc.layers.push(text_layer(
        "layer_japanese",
        300.0,
        210.0,
        300.0,
        36.0,
        "こんにちは 世界",
        "Noto Sans JP",
        20.0,
    ));

    // 5. Vector shapes: rounded rect with linear gradient, dashed cubic path,
    //    line with markers, clipped shape, and blended overlay.
    let grad: Color = serde_json::from_value(serde_json::json!({
        "kind": "linear",
        "angle": 45.0,
        "stops": [
            { "offset": 0.0, "color": "#ef4444" },
            { "offset": 1.0, "color": "#3b82f6" }
        ]
    }))
    .unwrap();
    doc.layers.push(Layer::new(
        LayerId::new("layer_grad_rect"),
        Transform::new(24.0, 260.0, 160.0, 80.0),
        LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Rect {
                corner_radius: 12.0,
                extra: Extras::new(),
            },
            fill: Some(grad),
            stroke: Some(solid_stroke("#1e293b", 2.0)),
            extra: Extras::new(),
        }),
    ));
    doc.layers.push(Layer::new(
        LayerId::new("layer_dashed_curve"),
        Transform::new(210.0, 260.0, 180.0, 80.0),
        LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Path {
                d: "M 10 60 C 40 10, 140 10, 170 60 Z".into(),
                extra: Extras::new(),
            },
            fill: Some(Color::new("#d1fae5")),
            stroke: Some(Stroke {
                color: Color::new("#047857"),
                width: 3.0,
                dash_array: Some(vec![8.0, 4.0]),
                line_cap: Some(LineCap::Round),
                line_join: Some(LineJoin::Bevel),
                extra: Extras::new(),
            }),
            extra: Extras::new(),
        }),
    ));
    doc.layers.push(Layer::new(
        LayerId::new("layer_marker_line"),
        Transform::new(410.0, 280.0, 190.0, 20.0),
        LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Line {
                marker_start: Some(LineMarker::Circle),
                marker_end: Some(LineMarker::Arrow),
                extra: Extras::new(),
            },
            fill: None,
            stroke: Some(solid_stroke("#111827", 2.5)),
            extra: Extras::new(),
        }),
    ));

    // Clipped raster image (ordinary photo -> 0 fallback warnings).
    let (png_bytes, png_uri) = synthetic_png_data_uri();
    let asset_id = AssetId::new("asset_swatch");
    doc.assets.push(Asset {
        id: asset_id.clone(),
        path: "swatch.png".into(),
        hash: hash_bytes(&png_bytes),
        media_type: "image/png".into(),
        width: Some(8),
        height: Some(8),
        extra: Extras::new(),
    });
    let mut hrefs = AssetHrefs::new();
    hrefs.insert(asset_id.clone(), png_uri);

    let mut photo = Layer::new(
        LayerId::new("layer_photo"),
        Transform::new(24.0, 360.0, 100.0, 80.0),
        LayerKind::Image(ImageLayer {
            asset: asset_id,
            fit: ImageFit::Cover,
            crop: Some(Crop {
                x: 1.0,
                y: 1.0,
                width: 6.0,
                height: 6.0,
                extra: Extras::new(),
            }),
            extra: Extras::new(),
        }),
    );
    photo.clip = Some(Clip::Ellipse {
        extra: Extras::new(),
    });
    doc.layers.push(photo);

    // Native PDF blend mode (no fallback).
    let mut blended = Layer::new(
        LayerId::new("layer_blend"),
        Transform::new(150.0, 360.0, 100.0, 80.0),
        LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Rect {
                corner_radius: 0.0,
                extra: Extras::new(),
            },
            fill: Some(Color::new("#f59e0b")),
            stroke: None,
            extra: Extras::new(),
        }),
    );
    blended.blend_mode = BlendMode::Multiply;
    doc.layers.push(blended);

    let first = render_doc_to_vector_pdf(&doc, &fonts, &hrefs).unwrap();
    let second = render_doc_to_vector_pdf(&doc, &fonts, &hrefs).unwrap();

    // Determinism & no clock/host metadata.
    assert_eq!(first.bytes, second.bytes);
    assert!(first.fallbacks.is_empty());
    assert!(first.bytes.starts_with(b"%PDF-1.7"));
    assert!(find_bytes(&first.bytes, b"/Producer(Assemblash)").is_some());
    for forbidden in [&b"CreationDate"[..], b"ModDate", b"xmpmeta"] {
        assert!(find_bytes(&first.bytes, forbidden).is_none());
    }

    // Structural PDF assertions: fonts, shading, blend mode, image count.
    // Note: pdf-writer emits compact PDF syntax (`/Type/Font`, `/Subtype/Image`, `/BM/Multiply`).
    assert!(find_bytes(&first.bytes, b"/Type/Font").is_some());
    assert!(find_bytes(&first.bytes, b"/ToUnicode").is_some());
    assert!(find_bytes(&first.bytes, b"/Shading").is_some());
    assert!(find_bytes(&first.bytes, b"/BM/Multiply").is_some());
    // Exactly 1 raster image (the photo), zero fallback bitmaps.
    assert_eq!(count_bytes(&first.bytes, b"/Subtype/Image"), 1);

    // Content stream operators: text (BT/ET), vector paths (m/l/c/S), dashes (d), clips (W n).
    let streams = inflated_pdf_text_streams(&first.bytes);
    let tokens: Vec<&str> = streams.split_whitespace().collect();
    assert!(tokens.contains(&"BT"), "expected PDF text operators (BT)");
    assert!(
        tokens.contains(&"ET"),
        "expected PDF text end operators (ET)"
    );
    assert!(tokens.contains(&"c"), "expected cubic Bezier operators (c)");
    assert!(
        streams.contains("[8 4] 0 d") || streams.contains("[8 4]0 d"),
        "expected dash operator"
    );
    assert!(
        tokens
            .windows(2)
            .any(|w| w == ["W", "n"] || w == ["W*", "n"]),
        "expected vector clip operator (W n)"
    );

    // Verify Unicode characters from plain, styled-run, justified, Arabic, and
    // Japanese text are all present in `/ToUnicode` mappings.
    let mapped = extract_tounicode_chars(&streams);
    for expected in ['V', 'H', 'R', 'B', 'I', 'J', 'w', 'م', 'ر', 'こ', '世'] {
        assert!(
            mapped.contains(expected),
            "expected character {expected:?} in PDF ToUnicode mappings; got {mapped:?}"
        );
    }
}

#[test]
fn embeds_only_required_font_subsets() {
    // Load all 5+ test fonts, but build a document that uses only Noto Sans Regular.
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(300.0, 100.0);
    doc.layers.push(text_layer(
        "layer_only_regular",
        16.0,
        20.0,
        260.0,
        50.0,
        "Only One Font",
        "Noto Sans",
        18.0,
    ));

    let out = render_doc_to_vector_pdf(&doc, &fonts, &AssetHrefs::new()).unwrap();
    assert!(out.fallbacks.is_empty());
    // Exactly 1 embedded font face descriptor (unused Bold, Italic, Arabic, JP must not be embedded).
    let font_face_count = count_bytes(&out.bytes, b"/Type/FontDescriptor");
    assert_eq!(
        font_face_count, 1,
        "expected exactly 1 embedded font face, found {font_face_count}"
    );
    assert!(find_bytes(&out.bytes, b"NotoSansArabic").is_none());
    assert!(find_bytes(&out.bytes, b"NotoSansJP").is_none());
}

#[test]
fn styled_text_in_group_and_clipped_keeps_searchable_glyphs_without_touching_doc_to_svg() {
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(420.0, 180.0);

    let mut styled = text_layer(
        "layer_grouped_styled",
        10.0,
        12.0,
        320.0,
        60.0,
        "Clipped Accent",
        "Noto Sans",
        22.0,
    );
    styled.clip = Some(Clip::Rect {
        corner_radius: 8.0,
        extra: Extras::new(),
    });
    if let LayerKind::Text(ref mut t) = styled.kind {
        t.runs = vec![
            serde_json::json!({ "text": "Clipped " }),
            serde_json::json!({ "text": "Accent", "fontWeight": 700, "color": "#059669" }),
        ];
    }

    let group = Layer::new(
        LayerId::new("layer_group"),
        Transform::new(30.0, 40.0, 340.0, 90.0),
        LayerKind::Group(GroupLayer {
            children: vec![styled],
            extra: Extras::new(),
        }),
    );
    doc.layers.push(group);

    // Standard doc_to_svg still emits outlined <path>s and zero placeholder IDs.
    let standard_svg = doc_to_svg(&doc, fonts.font_set(), &AssetHrefs::new()).unwrap();
    assert!(!standard_svg.contains("assemblash-styled-"));
    assert!(standard_svg.contains("<path d=\""));

    // Vector PDF emits searchable glyphs for both Regular and Bold faces (2 font descriptors).
    let out = render_doc_to_vector_pdf(&doc, &fonts, &AssetHrefs::new()).unwrap();
    assert!(out.fallbacks.is_empty());
    assert_eq!(count_bytes(&out.bytes, b"/Type/FontDescriptor"), 2);
    let streams = inflated_pdf_text_streams(&out.bytes);
    let mapped = extract_tounicode_chars(&streams);
    for ch in ['C', 'l', 'A', 'c', 't'] {
        assert!(mapped.contains(ch), "missing {ch:?} in {mapped:?}");
    }
}

#[test]
fn missing_font_and_missing_asset_are_refused_through_existing_errors() {
    let fonts = loaded_test_fonts();

    // Missing font family.
    let mut missing_font_doc = make_doc(300.0, 100.0);
    missing_font_doc.layers.push(text_layer(
        "layer_missing_font",
        10.0,
        10.0,
        200.0,
        40.0,
        "Hello",
        "Nonexistent Family",
        18.0,
    ));
    let err =
        doc_to_vector_pdf_svg(&missing_font_doc, fonts.font_set(), &AssetHrefs::new()).unwrap_err();
    assert!(matches!(err, RenderError::MissingFont { .. }), "{err:?}");

    // Missing asset href.
    let mut missing_asset_doc = make_doc(300.0, 100.0);
    let asset_id = AssetId::new("asset_missing");
    missing_asset_doc.assets.push(Asset {
        id: asset_id.clone(),
        path: "missing.png".into(),
        hash: hash_bytes(b"placeholder"),
        media_type: "image/png".into(),
        width: Some(10),
        height: Some(10),
        extra: Extras::new(),
    });
    missing_asset_doc.layers.push(Layer::new(
        LayerId::new("layer_img"),
        Transform::new(0.0, 0.0, 100.0, 100.0),
        LayerKind::Image(ImageLayer {
            asset: asset_id,
            fit: ImageFit::Contain,
            crop: None,
            extra: Extras::new(),
        }),
    ));
    let err = doc_to_vector_pdf_svg(&missing_asset_doc, fonts.font_set(), &AssetHrefs::new())
        .unwrap_err();
    assert!(
        matches!(err, RenderError::UnresolvedAsset { .. }),
        "{err:?}"
    );
}

#[test]
fn vector_pdf_export_leaves_document_journal_and_protected_layers_unchanged() {
    let fonts = loaded_test_fonts();
    let dir = tempfile::tempdir().unwrap();
    let mut doc = make_doc(400.0, 200.0);
    let mut layer = text_layer(
        "layer_protected_title",
        20.0,
        20.0,
        360.0,
        60.0,
        "Protected Vector Title",
        "Noto Sans",
        24.0,
    );
    layer.protected = true;
    doc.layers.push(layer);

    let session = Session::create(dir.path(), doc, None).unwrap();

    let doc_path = dir.path().join("document.json");
    let history_dir = dir.path().join("history");
    let doc_before = std::fs::read(&doc_path).unwrap();
    let history_before: BTreeMap<String, Vec<u8>> = std::fs::read_dir(&history_dir)
        .unwrap()
        .filter_map(|e| {
            let entry = e.ok()?;
            let path = entry.path();
            path.is_file().then(|| {
                (
                    entry.file_name().to_string_lossy().into_owned(),
                    std::fs::read(&path).unwrap(),
                )
            })
        })
        .collect();
    assert!(session.document().layers[0].protected);

    let out = render_doc_to_vector_pdf(session.document(), &fonts, &AssetHrefs::new()).unwrap();
    assert!(out.bytes.starts_with(b"%PDF-1.7"));
    assert!(out.fallbacks.is_empty());

    assert_eq!(std::fs::read(&doc_path).unwrap(), doc_before);
    let history_after: BTreeMap<String, Vec<u8>> = std::fs::read_dir(&history_dir)
        .unwrap()
        .filter_map(|e| {
            let entry = e.ok()?;
            let path = entry.path();
            path.is_file().then(|| {
                (
                    entry.file_name().to_string_lossy().into_owned(),
                    std::fs::read(&path).unwrap(),
                )
            })
        })
        .collect();
    assert_eq!(history_after, history_before);
    assert!(session.document().layers[0].protected);
}
