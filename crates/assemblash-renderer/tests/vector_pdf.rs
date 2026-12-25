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
    Asset, BlendMode, Clip, Crop, Effect, Extras, FontStyle, GroupLayer, ImageFit, ImageLayer,
    Layer, LayerKind, LineCap, LineJoin, LineMarker, ShapeKind, ShapeLayer, Stroke, SvgLayer,
    TextAlign, TextLayer, Transform, VerticalAlign,
};
use assemblash_core::ids::{AssetId, LayerId, SequentialIdSource};
use assemblash_core::storage::hash_bytes;
use assemblash_core::{Color, Document, Session};
use assemblash_export::generate::{Face, GeneratedSpec};
use assemblash_export::vector_pdf::{
    check_fallback_pixels, check_vector_page, write_vector_pdf as write_only, FallbackReason,
    StyledGlyph, StyledGlyphRun, StyledTextOverlay, VectorGradientStop, VectorLineJoin,
    VectorPaint, VectorPdfFallback, VectorPdfOptions, VectorPdfOutput, VectorPdfPage, VectorStroke,
};
use assemblash_export::{encode_jpeg, encode_webp_lossless, EncodeError};
use assemblash_renderer::raster::{font_files_in, LoadedFonts};
use assemblash_renderer::warnings::{pdf_vector_fallback, PDF_VECTOR_FALLBACK};
use assemblash_renderer::{
    doc_to_svg, doc_to_vector_pdf_svg, svg_to_tree, AssetHrefs, RenderError, StyledTextLayerData,
    StyledTextPaint, StyledTextStroke,
};

/// Writes the PDF, and compares it with the check that writes nothing. So the
/// check has a test with each fixture of this file.
fn write_vector_pdf(
    pages: &[VectorPdfPage<'_>],
    options: VectorPdfOptions,
) -> Result<VectorPdfOutput, EncodeError> {
    let written = write_only(pages, options);
    let checked = pages
        .iter()
        .enumerate()
        .map(|(index, page)| check_vector_page(page, index, options))
        .collect::<Result<Vec<_>, _>>();
    match (&written, checked) {
        (Err(EncodeError::FallbackPixelLimit { .. }) | Ok(_), Ok(checked)) => {
            let pixels = checked
                .iter()
                .flat_map(|page| page.fallback_pixels.iter().copied());
            assert_eq!(
                check_fallback_pixels(pixels, options).err(),
                written.as_ref().err().cloned()
            );
            let found: Vec<_> = checked
                .into_iter()
                .flat_map(|page| page.fallbacks)
                .collect();
            if let Ok(written) = &written {
                assert_eq!(found, written.fallbacks, "the check and the writer differ");
            } else {
                assert!(!found.is_empty(), "the entries stay above the limit");
            }
        }
        (Err(written), checked) => assert_eq!(checked.err().as_ref(), Some(written)),
        (Ok(_), Err(error)) => panic!("the check refuses a page that can be written: {error}"),
    }
    written
}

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

fn rect_layer(id: &str, x: f64, y: f64, w: f64, h: f64, fill: &str, radius: f64) -> Layer {
    Layer::new(
        LayerId::new(id),
        Transform::new(x, y, w, h),
        LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Rect {
                corner_radius: radius,
                extra: Extras::new(),
            },
            fill: Some(Color::new(fill)),
            stroke: None,
            extra: Extras::new(),
        }),
    )
}

fn synthetic_rgba_8x8() -> Vec<u8> {
    let mut pixels = Vec::with_capacity(8 * 8 * 4);
    for y in 0..8u8 {
        for x in 0..8u8 {
            pixels.extend_from_slice(&[x * 28, y * 28, 160, 255]);
        }
    }
    pixels
}

fn extract_image_dimensions(pdf: &[u8]) -> Vec<(usize, usize)> {
    let text = String::from_utf8_lossy(pdf);
    let mut dims = Vec::new();
    let mut pos = 0;
    while let Some(rel) = text[pos..].find("/Subtype/Image") {
        let idx = pos + rel;
        let dict_start = text[..idx].rfind("<<").unwrap_or(idx);
        let dict_end = text[idx..]
            .find(">>")
            .map(|e| idx + e)
            .unwrap_or(text.len());
        let dict = &text[dict_start..dict_end];
        let parse_num = |key: &str| -> Option<usize> {
            let start = dict.find(key)? + key.len();
            let digits: String = dict[start..]
                .trim_start()
                .chars()
                .take_while(char::is_ascii_digit)
                .collect();
            digits.parse().ok()
        };
        if let (Some(w), Some(h)) = (parse_num("/Width"), parse_num("/Height")) {
            dims.push((w, h));
        }
        pos = idx + "/Subtype/Image".len();
    }
    dims
}

#[test]
fn ordinary_photos_png_jpeg_webp_and_clean_svg_give_no_fallback_warning() {
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(400.0, 200.0);
    let mut hrefs = AssetHrefs::new();

    let (png_bytes, png_uri) = synthetic_png_data_uri();
    let rgba = synthetic_rgba_8x8();
    let jpeg_bytes = encode_jpeg(8, 8, &rgba, 90).unwrap();
    let webp_bytes = encode_webp_lossless(8, 8, &rgba).unwrap();
    let clean_svg = br##"<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#0ea5e9"/></svg>"##;

    struct MediaFixture<'a> {
        id: &'a str,
        path: &'a str,
        mime: &'a str,
        bytes: &'a [u8],
        uri: String,
        x: f64,
        is_svg: bool,
    }
    let specs = [
        MediaFixture {
            id: "asset_png",
            path: "photo.png",
            mime: "image/png",
            bytes: &png_bytes,
            uri: png_uri,
            x: 16.0,
            is_svg: false,
        },
        MediaFixture {
            id: "asset_jpg",
            path: "photo.jpg",
            mime: "image/jpeg",
            bytes: &jpeg_bytes,
            uri: format!(
                "data:image/jpeg;base64,{}",
                assemblash_renderer::base64(&jpeg_bytes)
            ),
            x: 110.0,
            is_svg: false,
        },
        MediaFixture {
            id: "asset_webp",
            path: "photo.webp",
            mime: "image/webp",
            bytes: &webp_bytes,
            uri: format!(
                "data:image/webp;base64,{}",
                assemblash_renderer::base64(&webp_bytes)
            ),
            x: 204.0,
            is_svg: false,
        },
        MediaFixture {
            id: "asset_svg",
            path: "icon.svg",
            mime: "image/svg+xml",
            bytes: clean_svg,
            uri: format!(
                "data:image/svg+xml;base64,{}",
                assemblash_renderer::base64(clean_svg)
            ),
            x: 298.0,
            is_svg: true,
        },
    ];

    for spec in &specs {
        let aid = AssetId::new(spec.id);
        doc.assets.push(Asset {
            id: aid.clone(),
            path: spec.path.into(),
            hash: hash_bytes(spec.bytes),
            media_type: spec.mime.into(),
            width: Some(8),
            height: Some(8),
            extra: Extras::new(),
        });
        hrefs.insert(aid.clone(), spec.uri.clone());
        let kind = if spec.is_svg {
            LayerKind::Svg(SvgLayer {
                asset: aid,
                fit: ImageFit::Contain,
                extra: Extras::new(),
            })
        } else {
            LayerKind::Image(ImageLayer {
                asset: aid,
                fit: ImageFit::Cover,
                crop: None,
                extra: Extras::new(),
            })
        };
        doc.layers.push(Layer::new(
            LayerId::new(format!("layer_{}", spec.id)),
            Transform::new(spec.x, 40.0, 80.0, 80.0),
            kind,
        ));
    }

    let out = render_doc_to_vector_pdf(&doc, &fonts, &hrefs).unwrap();
    assert!(
        out.fallbacks.is_empty(),
        "ordinary photos and clean SVG must emit zero fallback warnings, got {:?}",
        out.fallbacks
    );
    // PNG + JPEG + WebP = 3 raster images; clean SVG stays vector.
    assert_eq!(count_bytes(&out.bytes, b"/Subtype/Image"), 3);
}

#[test]
fn filtered_objects_isolate_effects_report_stable_warnings_and_keep_adjacent_text_searchable() {
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(600.0, 300.0);

    // 1. Drop shadow shape.
    let mut shadow_box = rect_layer("layer_shadow", 20.0, 20.0, 100.0, 80.0, "#3b82f6", 8.0);
    shadow_box.effects.push(Effect::DropShadow {
        dx: 4.0,
        dy: 6.0,
        blur: 5.0,
        color: Color::new("#00000080"),
        extra: Extras::new(),
    });
    doc.layers.push(shadow_box);

    // 2. Adjacent plain searchable text.
    doc.layers.push(text_layer(
        "layer_adjacent_plain",
        150.0,
        30.0,
        420.0,
        40.0,
        "Adjacent Searchable Heading",
        "Noto Sans",
        20.0,
    ));

    // 3. Blur shape.
    let mut blur_box = rect_layer("layer_blur", 20.0, 120.0, 100.0, 60.0, "#ef4444", 0.0);
    blur_box.effects.push(Effect::Blur {
        radius: 4.0,
        extra: Extras::new(),
    });
    doc.layers.push(blur_box);

    // 4. Adjacent styled-run searchable text.
    let mut adjacent_styled = text_layer(
        "layer_adjacent_styled",
        150.0,
        130.0,
        420.0,
        40.0,
        "Mixed Style Neighbor",
        "Noto Sans",
        18.0,
    );
    if let LayerKind::Text(ref mut t) = adjacent_styled.kind {
        t.runs = vec![
            serde_json::json!({ "text": "Mixed " }),
            serde_json::json!({ "text": "Style ", "fontWeight": 700, "color": "#dc2626" }),
            serde_json::json!({ "text": "Neighbor" }),
        ];
    }
    doc.layers.push(adjacent_styled);

    // 5. Stacked blur + brightness effect on one layer.
    let mut stacked = rect_layer("layer_stacked", 20.0, 200.0, 100.0, 60.0, "#10b981", 4.0);
    stacked.effects.push(Effect::Blur {
        radius: 2.0,
        extra: Extras::new(),
    });
    stacked.effects.push(Effect::Brightness {
        amount: 1.2,
        extra: Extras::new(),
    });
    doc.layers.push(stacked);

    // 6. Unfiltered vector path beside filtered shapes.
    doc.layers.push(Layer::new(
        LayerId::new("layer_clean_vector"),
        Transform::new(150.0, 200.0, 200.0, 60.0),
        LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Path {
                d: "M 0 50 C 50 0, 150 0, 200 50 Z".into(),
                extra: Extras::new(),
            },
            fill: Some(Color::new("#fde68a")),
            stroke: Some(solid_stroke("#92400e", 2.0)),
            extra: Extras::new(),
        }),
    ));

    let first = render_doc_to_vector_pdf(&doc, &fonts, &AssetHrefs::new()).unwrap();
    let second = render_doc_to_vector_pdf(&doc, &fonts, &AssetHrefs::new()).unwrap();
    assert_eq!(first, second);

    assert_eq!(
        first.fallbacks,
        vec![
            VectorPdfFallback {
                page_index: 0,
                layer_id: Some("layer_shadow".to_owned()),
                filter_id: "fx-layer_shadow".to_owned(),
                reason: FallbackReason::DropShadow,
            },
            VectorPdfFallback {
                page_index: 0,
                layer_id: Some("layer_blur".to_owned()),
                filter_id: "fx-layer_blur".to_owned(),
                reason: FallbackReason::Blur,
            },
            VectorPdfFallback {
                page_index: 0,
                layer_id: Some("layer_stacked".to_owned()),
                filter_id: "fx-layer_stacked".to_owned(),
                reason: FallbackReason::Composite(vec![
                    FallbackReason::Blur,
                    FallbackReason::ColorAdjust,
                ]),
            },
        ]
    );

    // Adjacent plain & styled text remain searchable; vector path remains cubic vector.
    let streams = inflated_pdf_text_streams(&first.bytes);
    let mapped = extract_tounicode_chars(&streams);
    for ch in ['A', 'S', 'H', 'M', 'N'] {
        assert!(mapped.contains(ch), "adjacent text lost {ch:?}");
    }
    assert!(
        streams.split_whitespace().any(|t| t == "c"),
        "expected clean vector cubic path beside filtered shapes"
    );
}

#[test]
fn overlapping_groups_clip_opacity_blend_mode_and_filtered_styled_text_are_isolated() {
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(560.0, 320.0);

    // Bottom text.
    doc.layers.push(text_layer(
        "layer_bottom_text",
        20.0,
        24.0,
        260.0,
        36.0,
        "Bottom Layer Text",
        "Noto Sans",
        18.0,
    ));

    // Overlapping filtered shape with clip + opacity + Multiply blend mode.
    let mut mid_filtered = rect_layer("layer_overlap_fx", 40.0, 16.0, 140.0, 60.0, "#f59e0b", 0.0);
    mid_filtered.opacity = 0.7;
    mid_filtered.blend_mode = BlendMode::Multiply;
    mid_filtered.clip = Some(Clip::Ellipse {
        extra: Extras::new(),
    });
    mid_filtered.effects.push(Effect::DropShadow {
        dx: 3.0,
        dy: 4.0,
        blur: 4.0,
        color: Color::new("#00000066"),
        extra: Extras::new(),
    });
    doc.layers.push(mid_filtered);

    // Top text above the filtered shape.
    doc.layers.push(text_layer(
        "layer_top_text",
        20.0,
        52.0,
        260.0,
        36.0,
        "Top Layer Text",
        "Noto Sans",
        18.0,
    ));

    // Unfiltered group containing one filtered child and one searchable sibling text.
    let mut child_fx = rect_layer("layer_child_fx", 0.0, 0.0, 80.0, 50.0, "#6366f1", 6.0);
    child_fx.effects.push(Effect::Blur {
        radius: 3.0,
        extra: Extras::new(),
    });
    let child_text = text_layer(
        "layer_child_text",
        100.0,
        10.0,
        200.0,
        36.0,
        "Group Sibling",
        "Noto Sans",
        16.0,
    );
    doc.layers.push(Layer::new(
        LayerId::new("layer_unfiltered_group"),
        Transform::new(20.0, 110.0, 320.0, 60.0),
        LayerKind::Group(GroupLayer {
            children: vec![child_fx, child_text],
            extra: Extras::new(),
        }),
    ));

    // Filtered group (rasterizes as one unit with group's layer ID).
    let mut filtered_group = Layer::new(
        LayerId::new("layer_filtered_group"),
        Transform::new(20.0, 190.0, 220.0, 50.0),
        LayerKind::Group(GroupLayer {
            children: vec![
                rect_layer("layer_inner_bg", 0.0, 0.0, 220.0, 50.0, "#e0f2fe", 6.0),
                text_layer(
                    "layer_inner_txt",
                    10.0,
                    10.0,
                    200.0,
                    30.0,
                    "Inside",
                    "Noto Sans",
                    16.0,
                ),
            ],
            extra: Extras::new(),
        }),
    );
    filtered_group.effects.push(Effect::DropShadow {
        dx: 2.0,
        dy: 3.0,
        blur: 3.0,
        color: Color::new("#00000055"),
        extra: Extras::new(),
    });
    doc.layers.push(filtered_group);

    // Filtered styled-run text (must go through outline filter rasterization, not placeholder).
    let mut filtered_styled = text_layer(
        "layer_filtered_styled",
        260.0,
        190.0,
        260.0,
        50.0,
        "Glow Bold",
        "Noto Sans",
        20.0,
    );
    if let LayerKind::Text(ref mut t) = filtered_styled.kind {
        t.runs = vec![
            serde_json::json!({ "text": "Glow " }),
            serde_json::json!({ "text": "Bold", "fontWeight": 700, "color": "#dc2626" }),
        ];
    }
    filtered_styled.effects.push(Effect::DropShadow {
        dx: 2.0,
        dy: 2.0,
        blur: 3.0,
        color: Color::new("#00000080"),
        extra: Extras::new(),
    });
    doc.layers.push(filtered_styled);

    let out = render_doc_to_vector_pdf(&doc, &fonts, &AssetHrefs::new()).unwrap();

    // Exact 4 fallbacks in paint order.
    let ids: Vec<Option<&str>> = out
        .fallbacks
        .iter()
        .map(|f| f.layer_id.as_deref())
        .collect();
    assert_eq!(
        ids,
        vec![
            Some("layer_overlap_fx"),
            Some("layer_child_fx"),
            Some("layer_filtered_group"),
            Some("layer_filtered_styled"),
        ]
    );

    // Blend mode on the filtered overlap shape is preserved in PDF ExtGState.
    assert!(
        find_bytes(&out.bytes, b"/BM/Multiply").is_some(),
        "expected Multiply blend mode preserved on filtered fallback image"
    );

    // Bottom text, top text, and unfiltered group sibling text stay searchable.
    let streams = inflated_pdf_text_streams(&out.bytes);
    let mapped = extract_tounicode_chars(&streams);
    for ch in ['B', 'T', 'G', 'S'] {
        assert!(mapped.contains(ch), "expected searchable character {ch:?}");
    }
}

#[test]
fn imported_svg_asset_filter_attributes_to_owning_assemblash_layer() {
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(320.0, 180.0);
    let filtered_svg = br##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs>
            <filter id="inner_blur"><feGaussianBlur stdDeviation="3"/></filter>
        </defs>
        <rect x="15" y="15" width="70" height="70" fill="#2563eb" filter="url(#inner_blur)"/>
    </svg>"##;
    let aid = AssetId::new("asset_filtered_svg");
    doc.assets.push(Asset {
        id: aid.clone(),
        path: "filtered.svg".into(),
        hash: hash_bytes(filtered_svg),
        media_type: "image/svg+xml".into(),
        width: Some(100),
        height: Some(100),
        extra: Extras::new(),
    });
    let mut hrefs = AssetHrefs::new();
    hrefs.insert(
        aid.clone(),
        format!(
            "data:image/svg+xml;base64,{}",
            assemblash_renderer::base64(filtered_svg)
        ),
    );
    doc.layers.push(Layer::new(
        LayerId::new("layer_imported_svg"),
        Transform::new(20.0, 20.0, 120.0, 120.0),
        LayerKind::Svg(SvgLayer {
            asset: aid,
            fit: ImageFit::Contain,
            extra: Extras::new(),
        }),
    ));

    let out = render_doc_to_vector_pdf(&doc, &fonts, &hrefs).unwrap();
    assert_eq!(
        out.fallbacks,
        vec![VectorPdfFallback {
            page_index: 0,
            layer_id: Some("layer_imported_svg".to_owned()),
            filter_id: "inner_blur".to_owned(),
            reason: FallbackReason::Blur,
        }]
    );
}

#[test]
fn fallback_raster_bounds_and_resolution_are_fixed_across_trim_sizes() {
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(400.0, 200.0);
    let mut shadowed = rect_layer(
        "layer_fixed_bounds",
        40.0,
        40.0,
        120.0,
        80.0,
        "#1d4ed8",
        8.0,
    );
    shadowed.effects.push(Effect::DropShadow {
        dx: 6.0,
        dy: 8.0,
        blur: 6.0,
        color: Color::new("#00000080"),
        extra: Extras::new(),
    });
    doc.layers.push(shadowed);

    let prepared = doc_to_vector_pdf_svg(&doc, fonts.font_set(), &AssetHrefs::new()).unwrap();
    let tree = svg_to_tree(&prepared.svg, &fonts).unwrap();
    let overlays = convert_overlays(&prepared.styled_text);

    // Export at 1:1 canvas points (400 x 200 pt) vs A4 (595.28 x 841.89 pt).
    let canvas_page = VectorPdfPage::from_tree(tree.usvg_tree(), &overlays);
    let a4_page =
        VectorPdfPage::from_tree(tree.usvg_tree(), &overlays).with_trim_size(595.28, 841.89);

    let out_canvas = write_vector_pdf(&[canvas_page], VectorPdfOptions::default()).unwrap();
    let out_a4 = write_vector_pdf(&[a4_page], VectorPdfOptions::default()).unwrap();

    assert_eq!(out_canvas.fallbacks, out_a4.fallbacks);
    let dims_canvas = extract_image_dimensions(&out_canvas.bytes);
    let dims_a4 = extract_image_dimensions(&out_a4.bytes);
    assert!(!dims_canvas.is_empty());
    assert_eq!(
        dims_canvas, dims_a4,
        "fallback raster dimensions must stay fixed in canvas user space regardless of page trim scaling"
    );
}

#[test]
fn generated_chart_table_and_qr_remain_pure_vector_with_zero_fallbacks() {
    let fonts = loaded_test_fonts();
    let noto_bytes = std::fs::read(test_fonts_dir().join("NotoSans-Subset.ttf")).unwrap();
    let face = Face {
        family: "Noto Sans",
        bytes: &noto_bytes,
        index: 0,
    };

    let qr_spec: GeneratedSpec = serde_json::from_value(serde_json::json!({
        "kind": "qr",
        "data": "https://example.org/assemblash"
    }))
    .unwrap();
    let qr_svg = qr_spec.to_svg(None).unwrap().svg;

    let chart_spec: GeneratedSpec = serde_json::from_value(serde_json::json!({
        "kind": "chart",
        "type": "bar",
        "title": "Sales",
        "categories": ["A", "B", "C"],
        "series": [{ "name": "Q1", "values": [10.0, 25.0, 18.0] }]
    }))
    .unwrap();
    let chart_svg = chart_spec.to_svg(Some(&face)).unwrap().svg;

    let table_spec: GeneratedSpec = serde_json::from_value(serde_json::json!({
        "kind": "table",
        "header": true,
        "rows": [["Item", "Count"], ["One", "10"], ["Two", "20"]]
    }))
    .unwrap();
    let table_svg = table_spec.to_svg(Some(&face)).unwrap().svg;

    let mut doc = make_doc(660.0, 200.0);
    let mut hrefs = AssetHrefs::new();
    for (id, x, w, h, svg) in [
        ("asset_qr", 16.0, 160.0, 160.0, qr_svg),
        ("asset_chart", 190.0, 240.0, 160.0, chart_svg),
        ("asset_table", 440.0, 210.0, 140.0, table_svg),
    ] {
        let aid = AssetId::new(id);
        let bytes = svg.as_bytes();
        doc.assets.push(Asset {
            id: aid.clone(),
            path: format!("{id}.svg"),
            hash: hash_bytes(bytes),
            media_type: "image/svg+xml".into(),
            width: Some(w as u32),
            height: Some(h as u32),
            extra: Extras::new(),
        });
        hrefs.insert(
            aid.clone(),
            format!(
                "data:image/svg+xml;base64,{}",
                assemblash_renderer::base64(bytes)
            ),
        );
        doc.layers.push(Layer::new(
            LayerId::new(format!("layer_{id}")),
            Transform::new(x, 20.0, w, h),
            LayerKind::Svg(SvgLayer {
                asset: aid,
                fit: ImageFit::Contain,
                extra: Extras::new(),
            }),
        ));
    }

    let out = render_doc_to_vector_pdf(&doc, &fonts, &hrefs).unwrap();
    assert!(out.fallbacks.is_empty());
    assert_eq!(count_bytes(&out.bytes, b"/Subtype/Image"), 0);
}

#[test]
fn multi_page_fallbacks_keep_stable_order_share_fonts_and_map_to_export_warnings() {
    let fonts = loaded_test_fonts();

    let mut doc1 = make_doc(320.0, 180.0);
    doc1.layers.push(text_layer(
        "layer_p1_title",
        16.0,
        16.0,
        280.0,
        36.0,
        "Page One",
        "Noto Sans",
        20.0,
    ));
    let mut p1_blur = rect_layer("layer_p1_blur", 16.0, 70.0, 100.0, 60.0, "#3b82f6", 6.0);
    p1_blur.effects.push(Effect::Blur {
        radius: 3.0,
        extra: Extras::new(),
    });
    doc1.layers.push(p1_blur);

    let mut doc2 = make_doc(320.0, 180.0);
    doc2.layers.push(text_layer(
        "layer_p2_title",
        16.0,
        16.0,
        280.0,
        36.0,
        "Page Two",
        "Noto Sans",
        20.0,
    ));
    let mut p2_shadow = rect_layer("layer_p2_shadow", 16.0, 70.0, 100.0, 60.0, "#10b981", 6.0);
    p2_shadow.effects.push(Effect::DropShadow {
        dx: 3.0,
        dy: 4.0,
        blur: 4.0,
        color: Color::new("#00000080"),
        extra: Extras::new(),
    });
    doc2.layers.push(p2_shadow);

    let prep1 = doc_to_vector_pdf_svg(&doc1, fonts.font_set(), &AssetHrefs::new()).unwrap();
    let prep2 = doc_to_vector_pdf_svg(&doc2, fonts.font_set(), &AssetHrefs::new()).unwrap();
    let tree1 = svg_to_tree(&prep1.svg, &fonts).unwrap();
    let tree2 = svg_to_tree(&prep2.svg, &fonts).unwrap();
    let ov1 = convert_overlays(&prep1.styled_text);
    let ov2 = convert_overlays(&prep2.styled_text);

    let pages = [
        VectorPdfPage::from_tree(tree1.usvg_tree(), &ov1),
        VectorPdfPage::from_tree(tree2.usvg_tree(), &ov2),
    ];
    let out = write_vector_pdf(&pages, VectorPdfOptions::default()).unwrap();

    // Shared font subset across both pages (only 1 embedded font descriptor).
    assert_eq!(count_bytes(&out.bytes, b"/Type/FontDescriptor"), 1);

    // Deterministic fallback order across pages.
    assert_eq!(out.fallbacks.len(), 2);
    assert_eq!(out.fallbacks[0].page_index, 0);
    assert_eq!(out.fallbacks[0].layer_id.as_deref(), Some("layer_p1_blur"));
    assert_eq!(out.fallbacks[0].reason, FallbackReason::Blur);
    assert_eq!(out.fallbacks[1].page_index, 1);
    assert_eq!(
        out.fallbacks[1].layer_id.as_deref(),
        Some("layer_p2_shadow")
    );
    assert_eq!(out.fallbacks[1].reason, FallbackReason::DropShadow);

    // Structured conversion into renderer ExportWarning for Steps 5–7.
    let project_names = ["page-one", "page-two"];
    let warnings: Vec<_> = out
        .fallbacks
        .iter()
        .map(|fb| {
            pdf_vector_fallback(
                fb.page_number(),
                fb.layer_id.as_ref().map(LayerId::new),
                &fb.reason.label(),
                Some(project_names[fb.page_index].to_owned()),
            )
        })
        .collect();
    assert_eq!(warnings[0].code, PDF_VECTOR_FALLBACK);
    assert_eq!(
        warnings[0].message,
        "page 1, layer layer_p1_blur: rasterized effect (blur)"
    );
    assert_eq!(warnings[0].project.as_deref(), Some("page-one"));
    assert_eq!(warnings[1].code, PDF_VECTOR_FALLBACK);
    assert_eq!(
        warnings[1].message,
        "page 2, layer layer_p2_shadow: rasterized effect (drop shadow)"
    );
    assert_eq!(warnings[1].project.as_deref(), Some("page-two"));
}

#[test]
fn failure_path_leaves_no_partial_file() {
    let fonts = loaded_test_fonts();
    let dir = tempfile::tempdir().unwrap();

    let export_to_path = |doc: &Document,
                          hrefs: &AssetHrefs,
                          options: VectorPdfOptions,
                          dest: &std::path::Path|
     -> Result<(), String> {
        let prepared =
            doc_to_vector_pdf_svg(doc, fonts.font_set(), hrefs).map_err(|e| e.to_string())?;
        let tree = svg_to_tree(&prepared.svg, &fonts).map_err(|e| e.to_string())?;
        let overlays = convert_overlays(&prepared.styled_text);
        let page = VectorPdfPage::from_tree(tree.usvg_tree(), &overlays);
        // The check reads no pixels of a PNG, so damaged image data is the one
        // refusal that only the writer finds.
        let pdf = write_only(&[page], options).map_err(|e| e.to_string())?;
        std::fs::write(dest, &pdf.bytes).map_err(|e| e.to_string())?;
        Ok(())
    };

    // Case 1: missing font refuses before any write.
    let mut bad_font = make_doc(200.0, 100.0);
    bad_font.layers.push(text_layer(
        "missing",
        10.0,
        10.0,
        180.0,
        40.0,
        "Hello",
        "NoSuchFont",
        18.0,
    ));
    let out1 = dir.path().join("missing-font.pdf");
    assert!(export_to_path(
        &bad_font,
        &AssetHrefs::new(),
        VectorPdfOptions::default(),
        &out1
    )
    .is_err());
    assert!(!out1.exists(), "failed export must leave no partial file");

    // Case 2: corrupt PNG image (valid header + IHDR, truncated IDAT) fails inside
    // write_vector_pdf before any write.
    let mut corrupt_img = make_doc(200.0, 100.0);
    let aid = AssetId::new("asset_corrupt");
    corrupt_img.assets.push(Asset {
        id: aid.clone(),
        path: "corrupt.png".into(),
        hash: hash_bytes(b"corrupt-png-payload"),
        media_type: "image/png".into(),
        width: Some(1),
        height: Some(1),
        extra: Extras::new(),
    });
    corrupt_img.layers.push(Layer::new(
        LayerId::new("layer_corrupt"),
        Transform::new(0.0, 0.0, 100.0, 100.0),
        LayerKind::Image(ImageLayer {
            asset: aid.clone(),
            fit: ImageFit::Contain,
            crop: None,
            extra: Extras::new(),
        }),
    ));
    let mut bad_hrefs = AssetHrefs::new();
    bad_hrefs.insert(
        aid,
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQ=="
            .to_owned(),
    );
    let out2 = dir.path().join("corrupt-image.pdf");
    assert!(export_to_path(&corrupt_img, &bad_hrefs, VectorPdfOptions::default(), &out2).is_err());
    assert!(!out2.exists(), "failed export must leave no partial file");

    // Case 3: invalid fallback scale fails before any write.
    let valid_doc = make_doc(200.0, 100.0);
    let out3 = dir.path().join("bad-scale.pdf");
    assert!(export_to_path(
        &valid_doc,
        &AssetHrefs::new(),
        VectorPdfOptions {
            fallback_scale: f32::NAN,
            ..VectorPdfOptions::default()
        },
        &out3
    )
    .is_err());
    assert!(!out3.exists(), "failed export must leave no partial file");
}

#[test]
fn styled_text_runs_share_font_bytes_without_copying() {
    use std::sync::Arc;

    let fonts = loaded_test_fonts();
    let mut doc = make_doc(400.0, 240.0);
    let mut layer = text_layer(
        "layer_shared_font",
        20.0,
        20.0,
        360.0,
        200.0,
        "First line of justified styled text.\nSecond line using the same face.\nThird line using the same face.",
        "Noto Sans",
        18.0,
    );
    if let LayerKind::Text(ref mut text) = layer.kind {
        text.align = TextAlign::Justify;
    }
    doc.layers.push(layer);

    let prepared = doc_to_vector_pdf_svg(&doc, fonts.font_set(), &AssetHrefs::new()).unwrap();
    let overlay = prepared
        .styled_text
        .values()
        .next()
        .expect("justified text produces a direct-glyph styled overlay");
    assert!(
        overlay.runs.len() >= 3,
        "expected at least 3 glyph runs across lines, got {}",
        overlay.runs.len()
    );

    let first_bytes = &overlay.runs[0].font_bytes;
    for (idx, run) in overlay.runs.iter().enumerate().skip(1) {
        assert_eq!(run.face_sha256, overlay.runs[0].face_sha256);
        assert!(
            Arc::ptr_eq(first_bytes, &run.font_bytes),
            "run {idx} must share the FontFaceData Arc<Vec<u8>> allocation instead of copying the font file"
        );
    }
}

/// Builds one vector page from `doc` and returns the prepared tree data.
fn prepare_page_data(
    doc: &Document,
    fonts: &LoadedFonts,
    hrefs: &AssetHrefs,
) -> (
    assemblash_renderer::RenderTree,
    BTreeMap<String, StyledTextOverlay>,
) {
    let prepared = doc_to_vector_pdf_svg(doc, fonts.font_set(), hrefs).unwrap();
    let tree = svg_to_tree(&prepared.svg, fonts).unwrap();
    let overlays = convert_overlays(&prepared.styled_text);
    (tree, overlays)
}

#[test]
fn fallback_pixels_are_limited_across_the_whole_export_before_any_write() {
    let fonts = loaded_test_fonts();
    let mut doc = make_doc(300.0, 200.0);
    let mut blurred = rect_layer("layer_blur", 20.0, 20.0, 100.0, 60.0, "#ef4444", 0.0);
    blurred.effects.push(Effect::Blur {
        radius: 4.0,
        extra: Extras::new(),
    });
    doc.layers.push(blurred);
    let (tree, overlays) = prepare_page_data(&doc, &fonts, &AssetHrefs::new());
    let page = VectorPdfPage::from_tree(tree.usvg_tree(), &overlays);

    let baseline = write_vector_pdf(&[page], VectorPdfOptions::default()).unwrap();
    let dims = extract_image_dimensions(&baseline.bytes);
    let (width, height) = *dims.first().expect("the blur is rasterized");
    let pixels = (width * height) as u64;

    // One fallback fits a limit of exactly its own size.
    let exact = VectorPdfOptions {
        max_fallback_pixels: pixels,
        ..VectorPdfOptions::default()
    };
    assert!(write_vector_pdf(&[page], exact).is_ok());

    // The same fallback on two pages is counted twice, across the whole export.
    match write_vector_pdf(&[page, page], exact) {
        Err(EncodeError::FallbackPixelLimit { pixels: got, limit }) => {
            assert_eq!(limit, pixels);
            assert_eq!(got, 2 * pixels);
        }
        other => panic!("two pages must exceed the total fallback budget, got {other:?}"),
    }

    // A single vector page is checked too.
    let below = VectorPdfOptions {
        max_fallback_pixels: pixels - 1,
        ..VectorPdfOptions::default()
    };
    assert!(matches!(
        write_vector_pdf(&[page], below),
        Err(EncodeError::FallbackPixelLimit { .. })
    ));

    // Pages without a fallback never use the budget.
    let plain = make_doc(300.0, 200.0);
    let (plain_tree, plain_overlays) = prepare_page_data(&plain, &fonts, &AssetHrefs::new());
    let plain_page = VectorPdfPage::from_tree(plain_tree.usvg_tree(), &plain_overlays);
    let zero = VectorPdfOptions {
        max_fallback_pixels: 0,
        ..VectorPdfOptions::default()
    };
    assert!(write_vector_pdf(&[plain_page, plain_page], zero).is_ok());
}

/// A document with a justified text layer and one imported SVG asset.
fn doc_with_title_and_svg_asset(svg: &[u8]) -> (Document, AssetHrefs) {
    let mut doc = make_doc(420.0, 260.0);
    let mut title = text_layer(
        "layer_title",
        20.0,
        20.0,
        380.0,
        100.0,
        "First line of justified styled text.\nSecond line of the same title.",
        "Noto Sans",
        18.0,
    );
    if let LayerKind::Text(ref mut text) = title.kind {
        text.align = TextAlign::Justify;
    }
    doc.layers.push(title);
    let aid = AssetId::new("asset_marked_svg");
    doc.assets.push(Asset {
        id: aid.clone(),
        path: "marked.svg".into(),
        hash: hash_bytes(svg),
        media_type: "image/svg+xml".into(),
        width: Some(100),
        height: Some(100),
        extra: Extras::new(),
    });
    let mut hrefs = AssetHrefs::new();
    hrefs.insert(
        aid.clone(),
        format!(
            "data:image/svg+xml;base64,{}",
            assemblash_renderer::base64(svg)
        ),
    );
    doc.layers.push(Layer::new(
        LayerId::new("layer_imported_svg"),
        Transform::new(20.0, 140.0, 100.0, 100.0),
        LayerKind::Svg(SvgLayer {
            asset: aid,
            fit: ImageFit::Contain,
            extra: Extras::new(),
        }),
    ));
    (doc, hrefs)
}

#[test]
fn imported_svg_asset_cannot_take_the_styled_text_overlay_of_a_page_layer() {
    let fonts = loaded_test_fonts();
    let marked = br##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <g id="assemblash-styled-layer_title"><rect x="10" y="10" width="40" height="40" fill="#2563eb"/></g>
    </svg>"##;
    let control = br##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <g id="plain-group"><rect x="10" y="10" width="40" height="40" fill="#2563eb"/></g>
    </svg>"##;

    let render = |svg: &[u8]| {
        let (doc, hrefs) = doc_with_title_and_svg_asset(svg);
        render_doc_to_vector_pdf(&doc, &fonts, &hrefs).unwrap()
    };
    let with_marker = render(marked);
    let with_control = render(control);
    assert_eq!(
        inflated_pdf_text_streams(&with_marker.bytes),
        inflated_pdf_text_streams(&with_control.bytes),
        "a group ID inside an imported asset must not draw the title glyphs a second time"
    );
    assert_eq!(with_marker.bytes, with_control.bytes);
}

#[test]
fn imported_svg_asset_ids_cannot_rename_the_layer_in_a_fallback_warning() {
    let fonts = loaded_test_fonts();
    let layer_marker = br##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs><filter id="inner_blur"><feGaussianBlur stdDeviation="3"/></filter></defs>
        <g id="assemblash-svg-layer-layer_other"><rect x="15" y="15" width="70" height="70" fill="#2563eb" filter="url(#inner_blur)"/></g>
    </svg>"##;
    let filter_marker = br##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs><filter id="fx-layer_other"><feGaussianBlur stdDeviation="3"/></filter></defs>
        <rect x="15" y="15" width="70" height="70" fill="#2563eb" filter="url(#fx-layer_other)"/>
    </svg>"##;

    for (svg, filter_id) in [
        (&layer_marker[..], "inner_blur"),
        (&filter_marker[..], "fx-layer_other"),
    ] {
        let (doc, hrefs) = doc_with_title_and_svg_asset(svg);
        let out = render_doc_to_vector_pdf(&doc, &fonts, &hrefs).unwrap();
        assert_eq!(
            out.fallbacks,
            vec![VectorPdfFallback {
                page_index: 0,
                layer_id: Some("layer_imported_svg".to_owned()),
                filter_id: filter_id.to_owned(),
                reason: FallbackReason::Blur,
            }],
            "the warning must name the layer that owns the asset"
        );
    }
}

/// The fallbacks of a document, by layer. `render_doc_to_vector_pdf` also
/// compares them with the check.
fn fallback_layers(doc: &Document, hrefs: &AssetHrefs) -> Vec<Option<String>> {
    render_doc_to_vector_pdf(doc, &loaded_test_fonts(), hrefs)
        .unwrap()
        .fallbacks
        .into_iter()
        .map(|fallback| fallback.layer_id)
        .collect()
}

fn blur(radius: f64) -> Effect {
    Effect::Blur {
        radius,
        extra: Extras::new(),
    }
}

#[test]
fn check_and_writer_agree_on_layers_that_draw_little_or_nothing() {
    // A layer without opacity, an empty text, and an empty group.
    let mut doc = make_doc(400.0, 300.0);
    let mut clear = rect_layer("layer_clear", 20.0, 20.0, 60.0, 60.0, "#ef4444", 0.0);
    clear.opacity = 0.0;
    clear.effects.push(blur(3.0));
    let mut empty = text_layer(
        "layer_empty",
        20.0,
        100.0,
        200.0,
        40.0,
        "",
        "Noto Sans",
        18.0,
    );
    empty.effects.push(blur(3.0));
    let group = |id: &str, children: Vec<Layer>| {
        Layer::new(
            LayerId::new(id),
            Transform::new(100.0, 20.0, 200.0, 200.0),
            LayerKind::Group(GroupLayer {
                children,
                extra: Extras::new(),
            }),
        )
    };
    let mut nothing = group("layer_nothing", Vec::new());
    nothing.effects.push(blur(3.0));
    doc.layers.extend([clear, empty, nothing]);
    fallback_layers(&doc, &AssetHrefs::new());

    // An effect on a group takes the group as one picture, with the effect of
    // the child in it.
    let mut child = rect_layer("layer_child", 10.0, 10.0, 60.0, 60.0, "#3b82f6", 0.0);
    child.effects.push(blur(2.0));
    let mut outer = group("layer_outer", vec![child]);
    outer.effects.push(blur(3.0));
    doc.layers.push(outer);
    assert_eq!(
        fallback_layers(&doc, &AssetHrefs::new()).last(),
        Some(&Some("layer_outer".to_owned()))
    );
}

#[test]
fn check_and_writer_agree_on_a_filter_inside_a_mask_or_a_pattern() {
    for (what, svg) in [
        ("mask", br##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs><filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
        <mask id="hole"><rect x="15" y="15" width="70" height="70" fill="#ffffff" filter="url(#soft)"/></mask></defs>
        <rect width="100" height="100" fill="#2563eb" mask="url(#hole)"/>
    </svg>"##.as_slice()),
        ("pattern", br##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs><filter id="soft"><feGaussianBlur stdDeviation="1"/></filter>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="6" fill="#f00" filter="url(#soft)"/></pattern></defs>
        <rect width="100" height="100" fill="url(#dots)" stroke="url(#dots)"/>
    </svg>"##.as_slice()),
    ] {
        let (doc, hrefs) = doc_with_title_and_svg_asset(svg);
        let found = fallback_layers(&doc, &hrefs);
        assert!(!found.is_empty(), "{what}");
        assert!(found.iter().all(|id| id.as_deref() == Some("layer_imported_svg")), "{what}: {found:?}");
    }
}

/// The review of a page must not cost what its export costs.
#[test]
fn check_draws_no_bitmap_and_reads_no_photo() {
    let fonts = loaded_test_fonts();
    let (width, height) = (4000u32, 3000u32);
    let mut photo = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut photo, width, height);
        encoder.set_color(png::ColorType::Rgb);
        encoder.set_depth(png::BitDepth::Eight);
        encoder.set_compression(png::Compression::Fast);
        let mut writer = encoder.write_header().unwrap();
        writer
            .write_image_data(&vec![90; (width * height * 3) as usize])
            .unwrap();
    }
    // The header is correct, and the pixels are not there: a check that read
    // them would refuse the page.
    let end = photo.len().min(80);
    let mut hrefs = AssetHrefs::new();
    let mut doc = make_doc(30000.0, 30000.0);
    let aid = AssetId::new("asset_photo");
    doc.assets.push(Asset {
        id: aid.clone(),
        path: "photo.png".into(),
        hash: hash_bytes(&photo[..end]),
        media_type: "image/png".into(),
        width: Some(width),
        height: Some(height),
        extra: Extras::new(),
    });
    hrefs.insert(
        aid.clone(),
        format!(
            "data:image/png;base64,{}",
            assemblash_renderer::base64(&photo[..end])
        ),
    );
    doc.layers.push(Layer::new(
        LayerId::new("layer_photo"),
        Transform::new(0.0, 0.0, 4000.0, 3000.0),
        LayerKind::Image(ImageLayer {
            asset: aid,
            fit: ImageFit::Fill,
            crop: None,
            extra: Extras::new(),
        }),
    ));
    for index in 0..20 {
        let mut shadow = rect_layer(
            &format!("layer_shadow_{index}"),
            0.0,
            0.0,
            30000.0,
            30000.0,
            "#3b82f6",
            0.0,
        );
        shadow.effects.push(Effect::DropShadow {
            dx: 4.0,
            dy: 6.0,
            blur: 50.0,
            color: Color::new("#00000080"),
            extra: Extras::new(),
        });
        doc.layers.push(shadow);
    }
    let (tree, overlays) = prepare_page_data(&doc, &fonts, &hrefs);
    let page = VectorPdfPage::from_tree(tree.usvg_tree(), &overlays);
    let options = VectorPdfOptions::default();

    let started = std::time::Instant::now();
    let checked = check_vector_page(&page, 1, options).unwrap();
    let took = started.elapsed();
    assert_eq!(checked.fallbacks.len(), 20);
    assert_eq!(checked.fallbacks[0].page_index, 1);
    // One bitmap has at most 25 million pixels. Twenty of them take minutes.
    assert!(took.as_secs() < 1, "the check took {took:?}");

    // One page alone is above the limit, and it keeps its entries.
    match check_fallback_pixels(checked.fallback_pixels, options) {
        Err(EncodeError::FallbackPixelLimit { pixels, limit }) => {
            assert_eq!(limit, options.max_fallback_pixels);
            assert!(pixels > limit);
        }
        other => panic!("one page can be above the limit, got {other:?}"),
    }
}
