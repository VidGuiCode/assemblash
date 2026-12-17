mod usvg48_walker;

use std::collections::BTreeMap;
use std::path::{Path, PathBuf};
use std::sync::Arc;

use assemblash_core::document::{
    Asset, BlendMode, Clip, Crop, Effect, Extras, FontStyle, GroupLayer, ImageFit, ImageLayer,
    Layer, LayerKind, LineCap, LineJoin, LineMarker, ShapeKind, ShapeLayer, Stroke, SvgLayer,
    TextAlign, TextLayer, Transform as CoreTransform, VerticalAlign,
};
use assemblash_core::ids::{AssetId, LayerId, SequentialIdSource};
use assemblash_core::{Color, Document, Session};
use assemblash_export::generate::{Face, GeneratedSpec, QrSpec};
use assemblash_renderer::{doc_to_svg, layout_text_layer, svg_to_pixmap, LoadedFonts, PngMetadata};
use krilla::color::rgb;
use krilla::geom::{Point, Size, Transform};
use krilla::metadata::Metadata;
use krilla::num::NormalizedF32;
use krilla::page::PageSettings;
use krilla::paint::Fill;
use krilla::text::{Font, GlyphId, KrillaGlyph};
use krilla::{Document as KrillaDocument, SerializeSettings};
use krilla_svg::{SurfaceExt, SvgSettings};
use serde::Serialize;
use sha2::{Digest, Sha256};

use usvg48_walker::{draw_usvg_tree, FallbackWarning, KrillaFontCache, WalkSettings};

fn sha256_hex(bytes: &[u8]) -> String {
    let mut h = Sha256::new();
    h.update(bytes);
    let d = h.finalize();
    d.iter().map(|b| format!("{b:02x}")).collect()
}

fn base64_encode(input: &[u8]) -> String {
    const TABLE: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::with_capacity((input.len() + 2) / 3 * 4);
    for chunk in input.chunks(3) {
        let b0 = chunk[0] as u32;
        let b1 = if chunk.len() > 1 { chunk[1] as u32 } else { 0 };
        let b2 = if chunk.len() > 2 { chunk[2] as u32 } else { 0 };
        let n = (b0 << 16) | (b1 << 8) | b2;
        out.push(TABLE[((n >> 18) & 63) as usize] as char);
        out.push(TABLE[((n >> 12) & 63) as usize] as char);
        if chunk.len() > 1 {
            out.push(TABLE[((n >> 6) & 63) as usize] as char);
        } else {
            out.push('=');
        }
        if chunk.len() > 2 {
            out.push(TABLE[(n & 63) as usize] as char);
        } else {
            out.push('=');
        }
    }
    out
}

fn data_uri(mime: &str, bytes: &[u8]) -> String {
    format!("data:{mime};base64,{}", base64_encode(bytes))
}

fn make_doc(w: f64, h: f64, bg: &str) -> Document {
    let mut doc = Document::new(&mut SequentialIdSource::new(), w, h);
    doc.canvas.background = Some(Color::new(bg));
    doc
}

fn text_layer(
    id: &str,
    x: f64,
    y: f64,
    w: f64,
    h: f64,
    text: &str,
    family: &str,
    size: f64,
    color: &str,
) -> Layer {
    Layer::new(
        LayerId::new(id),
        CoreTransform::new(x, y, w, h),
        LayerKind::Text(TextLayer {
            text: text.to_owned(),
            font_family: family.to_owned(),
            font_size: size,
            color: Some(Color::new(color)),
            align: TextAlign::Left,
            line_height: 1.25,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: VerticalAlign::Top,
            runs: vec![],
            extra: Extras::new(),
        }),
    )
}

fn rect_layer(id: &str, x: f64, y: f64, w: f64, h: f64, fill: &str, radius: f64) -> Layer {
    Layer::new(
        LayerId::new(id),
        CoreTransform::new(x, y, w, h),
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

fn krilla_doc() -> KrillaDocument {
    let mut doc = KrillaDocument::new_with(SerializeSettings {
        compress_content_streams: true,
        xmp_metadata: false,
        enable_tagging: false,
        ..Default::default()
    });
    doc.set_metadata(Metadata::new().producer("Assemblash".to_owned()));
    doc
}

/// Synthetic 96x64 test raster image (colorful checkerboard + smooth alpha ramp) for PNG/JPEG/WebP tests.
fn synthetic_rgba(w: u32, h: u32, with_alpha: bool) -> Vec<u8> {
    let mut buf = Vec::with_capacity((w * h * 4) as usize);
    for y in 0..h {
        for x in 0..w {
            let block = ((x / 16) + (y / 16)) % 2 == 0;
            let r = if block { 40 + (x * 2) as u8 } else { 220 - (x as u8) };
            let g = if block { 120 + (y * 2) as u8 } else { 70 + (y as u8) };
            let b = if block { 210 } else { 50 };
            let a = if with_alpha {
                if x < 8 || y < 8 || x >= w - 8 || y >= h - 8 {
                    128
                } else {
                    255
                }
            } else {
                255
            };
            buf.extend_from_slice(&[r, g, b, a]);
        }
    }
    buf
}

fn encode_png_rgba(w: u32, h: u32, rgba: &[u8]) -> Vec<u8> {
    let mut pm = resvg::tiny_skia::Pixmap::new(w, h).unwrap();
    for (dst, src) in pm.pixels_mut().iter_mut().zip(rgba.chunks_exact(4)) {
        let a = src[3] as u16;
        let r = ((src[0] as u16 * a + 127) / 255) as u8;
        let g = ((src[1] as u16 * a + 127) / 255) as u8;
        let b = ((src[2] as u16 * a + 127) / 255) as u8;
        *dst = resvg::tiny_skia::PremultipliedColorU8::from_rgba(r, g, b, src[3]).unwrap();
    }
    let meta = PngMetadata {
        document_id: "doc_synthetic".to_owned(),
        schema_version: 1,
        renderer_version: "test".to_owned(),
        created: None,
    };
    assemblash_renderer::pixmap_to_png(&pm, &meta).unwrap()
}

#[derive(Debug, Clone, Serialize)]
struct ExpectedText {
    text: String,
    approx_x: f64,
    approx_y: f64,
    searchable_expected: bool,
}

struct TestCase {
    name: String,
    category: &'static str,
    doc: Document,
    hrefs: BTreeMap<AssetId, String>,
    expected_texts: Vec<ExpectedText>,
    filter_scale: f32,
    direct_styled_text: bool,
}

#[derive(Debug, Clone, Serialize)]
struct CaseOutput {
    name: String,
    category: String,
    width: f64,
    height: f64,
    filter_scale: f32,
    expected_texts: Vec<ExpectedText>,
    route_a_sha256: Option<String>,
    route_a_bytes: Option<usize>,
    route_b_sha256: String,
    route_b_bytes: usize,
    route_b_warnings: Vec<FallbackWarning>,
    raster_ref_sha256: Option<String>,
}

fn load_all_font_paths(repo_root: &Path) -> Vec<PathBuf> {
    let rels = [
        "examples/fonts/Caveat-Bold.ttf",
        "examples/fonts/Inter-Regular.ttf",
        "examples/fonts/JetBrainsMono-Regular.ttf",
        "examples/fonts/Montserrat-ExtraBold.ttf",
        "crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf",
        "crates/assemblash-renderer/tests/fonts/NotoSans-Bold-Subset.ttf",
        "crates/assemblash-renderer/examples/fixtures/NotoSans-Italic-Subset.ttf",
        "crates/assemblash-renderer/tests/fonts/NotoSansArabic-Subset.ttf",
        "crates/assemblash-renderer/tests/fonts/NotoSansJP-Subset.ttf",
    ];
    rels.iter().map(|r| repo_root.join(r)).collect()
}

fn build_cases(repo_root: &Path) -> Vec<TestCase> {
    let noto_bytes =
        std::fs::read(repo_root.join("crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf"))
            .expect("read NotoSans-Subset.ttf");
    let face = Face {
        family: "Noto Sans",
        bytes: &noto_bytes,
        index: 0,
    };

    let mut cases = Vec::new();

    // 1. Plain text (single-line, multi-line, alignments, rotation, stroke, gradient fill)
    {
        let mut doc = make_doc(600.0, 360.0, "#FFFFFF");
        doc.layers.push(text_layer(
            "layer_plain_left",
            24.0,
            24.0,
            550.0,
            80.0,
            "Plain left text line one\nSecond line of plain text",
            "Inter",
            20.0,
            "#111111",
        ));

        let mut center = text_layer(
            "layer_plain_center",
            24.0,
            100.0,
            550.0,
            40.0,
            "Centered Heading",
            "Montserrat",
            24.0,
            "#1E40AF",
        );
        if let LayerKind::Text(ref mut t) = center.kind {
            t.font_weight = 800;
            t.align = TextAlign::Center;
        }
        doc.layers.push(center);

        let mut right = text_layer(
            "layer_plain_right",
            24.0,
            150.0,
            550.0,
            40.0,
            "Right Aligned Label",
            "Inter",
            18.0,
            "#047857",
        );
        if let LayerKind::Text(ref mut t) = right.kind {
            t.align = TextAlign::Right;
        }
        doc.layers.push(right);

        let mut stroked = text_layer(
            "layer_plain_stroked",
            24.0,
            205.0,
            320.0,
            50.0,
            "Stroked Title",
            "Montserrat",
            28.0,
            "#F59E0B",
        );
        if let LayerKind::Text(ref mut t) = stroked.kind {
            t.font_weight = 800;
            t.stroke = Some(solid_stroke("#111827", 2.0));
        }
        doc.layers.push(stroked);

        let mut rotated = text_layer(
            "layer_plain_rotated",
            360.0,
            220.0,
            200.0,
            40.0,
            "Rotated Note",
            "Inter",
            18.0,
            "#7C3AED",
        );
        rotated.transform.rotation = -12.0;
        doc.layers.push(rotated);

        let mut grad_text = text_layer(
            "layer_plain_gradient",
            24.0,
            285.0,
            500.0,
            50.0,
            "Gradient Filled Text",
            "Montserrat",
            28.0,
            "#000000",
        );
        if let LayerKind::Text(ref mut t) = grad_text.kind {
            t.font_weight = 800;
            t.color = Some(
                serde_json::from_value(serde_json::json!({
                    "kind": "linear",
                    "angle": 90.0,
                    "stops": [
                        {"offset": 0.0, "color": "#DC2626"},
                        {"offset": 1.0, "color": "#2563EB"}
                    ]
                }))
                .unwrap(),
            );
        }
        doc.layers.push(grad_text);

        cases.push(TestCase {
            name: "text_plain".into(),
            category: "text",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![
                ExpectedText { text: "Plain left text line one".into(), approx_x: 24.0, approx_y: 24.0, searchable_expected: true },
                ExpectedText { text: "Second line of plain text".into(), approx_x: 24.0, approx_y: 49.0, searchable_expected: true },
                ExpectedText { text: "Centered Heading".into(), approx_x: 180.0, approx_y: 100.0, searchable_expected: true },
                ExpectedText { text: "Right Aligned Label".into(), approx_x: 400.0, approx_y: 150.0, searchable_expected: true },
                ExpectedText { text: "Stroked Title".into(), approx_x: 24.0, approx_y: 205.0, searchable_expected: true },
                ExpectedText { text: "Rotated Note".into(), approx_x: 360.0, approx_y: 220.0, searchable_expected: true },
                ExpectedText { text: "Gradient Filled Text".into(), approx_x: 24.0, approx_y: 285.0, searchable_expected: true },
            ],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 2a. Styled runs via doc_to_svg (proves doc_to_svg outlines styled runs to <path>)
    // 2b. Styled runs with direct glyph embedding from layout_text_layer (proves Route b recovery!)
    for (name, direct) in [
        ("text_styled_runs_via_svg", false),
        ("text_styled_runs_direct_glyphs", true),
    ] {
        let mut doc = make_doc(560.0, 140.0, "#FFFFFF");
        let mut layer = text_layer(
            "layer_styled",
            24.0,
            32.0,
            500.0,
            80.0,
            "Regular Bold Italic Accent",
            "Noto Sans",
            24.0,
            "#111827",
        );
        if let LayerKind::Text(ref mut t) = layer.kind {
            t.runs = vec![
                serde_json::json!({ "text": "Regular " }),
                serde_json::json!({ "text": "Bold ", "fontWeight": 700, "color": "#DC2626" }),
                serde_json::json!({ "text": "Italic ", "fontStyle": "italic", "color": "#2563EB" }),
                serde_json::json!({ "text": "Accent", "fontWeight": 700, "color": "#059669" }),
            ];
        }
        doc.layers.push(layer);

        cases.push(TestCase {
            name: name.into(),
            category: "text",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Regular Bold Italic Accent".into(),
                approx_x: 24.0,
                approx_y: 32.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: direct,
        });
    }

    // 3. Justified text via doc_to_svg vs direct glyph embedding
    for (name, direct) in [
        ("text_justified_via_svg", false),
        ("text_justified_direct_glyphs", true),
    ] {
        let mut doc = make_doc(420.0, 160.0, "#FFFFFF");
        let mut layer = text_layer(
            "layer_justified",
            24.0,
            24.0,
            370.0,
            120.0,
            "Vector PDF export preserves readable words across justified lines cleanly.",
            "Noto Sans",
            18.0,
            "#111827",
        );
        if let LayerKind::Text(ref mut t) = layer.kind {
            t.align = TextAlign::Justify;
        }
        doc.layers.push(layer);

        cases.push(TestCase {
            name: name.into(),
            category: "text",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Vector PDF export preserves readable words across justified lines cleanly.".into(),
                approx_x: 24.0,
                approx_y: 24.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: direct,
        });
    }

    // 4. Ligatures (standard Latin fi/fl/ffi + JetBrains Mono contextual ligatures)
    {
        let mut doc = make_doc(560.0, 220.0, "#FFFFFF");
        doc.layers.push(text_layer(
            "layer_lig_noto",
            24.0,
            24.0,
            510.0,
            48.0,
            "office waffle offline fifty",
            "Noto Sans",
            24.0,
            "#111111",
        ));
        let mut mont = text_layer(
            "layer_lig_mont",
            24.0,
            84.0,
            510.0,
            48.0,
            "office waffle offline",
            "Montserrat",
            24.0,
            "#1D4ED8",
        );
        if let LayerKind::Text(ref mut t) = mont.kind {
            t.font_weight = 800;
        }
        doc.layers.push(mont);
        doc.layers.push(text_layer(
            "layer_lig_mono",
            24.0,
            144.0,
            510.0,
            48.0,
            "a != b && x -> y === z",
            "JetBrains Mono",
            20.0,
            "#0F766E",
        ));

        cases.push(TestCase {
            name: "text_ligatures".into(),
            category: "text",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![
                ExpectedText { text: "office waffle offline fifty".into(), approx_x: 24.0, approx_y: 24.0, searchable_expected: true },
                ExpectedText { text: "office waffle offline".into(), approx_x: 24.0, approx_y: 84.0, searchable_expected: true },
                ExpectedText { text: "a != b && x -> y === z".into(), approx_x: 24.0, approx_y: 144.0, searchable_expected: true },
            ],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 5. Non-Latin Arabic RTL (with Lam-Alef ligature)
    {
        let mut doc = make_doc(520.0, 160.0, "#FFFFFF");
        doc.layers.push(text_layer(
            "layer_arabic_1",
            24.0,
            28.0,
            470.0,
            50.0,
            "Ù…Ø±Ø­Ø¨Ø§",
            "Noto Sans Arabic",
            28.0,
            "#111827",
        ));
        doc.layers.push(text_layer(
            "layer_arabic_2",
            24.0,
            88.0,
            470.0,
            50.0,
            "Ø§Ù„Ø³Ù„Ø§Ù… Ø¹Ù„ÙŠÙƒÙ…",
            "Noto Sans Arabic",
            28.0,
            "#1E3A8A",
        ));

        cases.push(TestCase {
            name: "text_non_latin_arabic".into(),
            category: "text",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![
                ExpectedText { text: "Ù…Ø±Ø­Ø¨Ø§".into(), approx_x: 24.0, approx_y: 28.0, searchable_expected: true },
                ExpectedText { text: "Ø§Ù„Ø³Ù„Ø§Ù… Ø¹Ù„ÙŠÙƒÙ…".into(), approx_x: 24.0, approx_y: 88.0, searchable_expected: true },
            ],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 6. Non-Latin Japanese CJK
    {
        let mut doc = make_doc(560.0, 140.0, "#FFFFFF");
        doc.layers.push(text_layer(
            "layer_jp",
            24.0,
            40.0,
            510.0,
            60.0,
            "ã“ã‚“ã«ã¡ã¯ ä¸–ç•Œ æ—¥æœ¬èªž ãƒ†ã‚¹ãƒˆ çµ„ç‰ˆ",
            "Noto Sans JP",
            24.0,
            "#111827",
        ));

        cases.push(TestCase {
            name: "text_non_latin_jp".into(),
            category: "text",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "ã“ã‚“ã«ã¡ã¯ ä¸–ç•Œ æ—¥æœ¬èªž ãƒ†ã‚¹ãƒˆ çµ„ç‰ˆ".into(),
                approx_x: 24.0,
                approx_y: 40.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 7. Graphics: paths, strokes, caps, joins, dashes
    {
        let mut doc = make_doc(560.0, 320.0, "#FFFFFF");
        // Rounded rect with solid stroke
        let mut rr = rect_layer("layer_rrect", 24.0, 24.0, 140.0, 80.0, "#DBEAFE", 16.0);
        if let LayerKind::Shape(ref mut s) = rr.kind {
            s.stroke = Some(solid_stroke("#1D4ED8", 3.0));
        }
        doc.layers.push(rr);

        // Ellipse
        doc.layers.push(Layer::new(
            LayerId::new("layer_ellipse"),
            CoreTransform::new(190.0, 24.0, 130.0, 80.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Ellipse { extra: Extras::new() },
                fill: Some(Color::new("#FEE2E2")),
                stroke: Some(solid_stroke("#B91C1C", 2.5)),
                extra: Extras::new(),
            }),
        ));

        // Closed cubic Bezier path
        doc.layers.push(Layer::new(
            LayerId::new("layer_bezier"),
            CoreTransform::new(350.0, 20.0, 180.0, 100.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Path {
                    d: "M 10 80 C 40 10, 140 10, 170 80 C 120 100, 60 100, 10 80 Z".into(),
                    extra: Extras::new(),
                },
                fill: Some(Color::new("#D1FAE5")),
                stroke: Some(Stroke {
                    color: Color::new("#047857"),
                    width: 3.0,
                    dash_array: None,
                    line_cap: Some(LineCap::Round),
                    line_join: Some(LineJoin::Round),
                    extra: Extras::new(),
                }),
                extra: Extras::new(),
            }),
        ));

        // Dashed path with cap/join/dashoffset
        doc.layers.push(Layer::new(
            LayerId::new("layer_dashed_1"),
            CoreTransform::new(24.0, 140.0, 500.0, 40.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Path {
                    d: "M 0 20 L 160 5 L 320 35 L 500 20 L 500 38 L 0 38 Z".into(),
                    extra: Extras::new(),
                },
                fill: None,
                stroke: Some(Stroke {
                    color: Color::new("#7C3AED"),
                    width: 4.0,
                    dash_array: Some(vec![12.0, 6.0, 3.0, 6.0]),
                    line_cap: Some(LineCap::Square),
                    line_join: Some(LineJoin::Bevel),
                    extra: Extras::new(),
                }),
                extra: Extras::new(),
            }),
        ));

        // Gradient-stroked path
        let grad_stroke: Color = serde_json::from_value(serde_json::json!({
            "kind": "linear",
            "angle": 90.0,
            "stops": [
                {"offset": 0.0, "color": "#F97316"},
                {"offset": 1.0, "color": "#0EA5E9"}
            ]
        }))
        .unwrap();
        doc.layers.push(Layer::new(
            LayerId::new("layer_grad_stroke"),
            CoreTransform::new(24.0, 210.0, 500.0, 80.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Path {
                    d: "M 10 60 C 120 0, 380 80, 490 20 L 490 70 L 10 70 Z".into(),
                    extra: Extras::new(),
                },
                fill: None,
                stroke: Some(Stroke {
                    color: grad_stroke,
                    width: 8.0,
                    dash_array: None,
                    line_cap: Some(LineCap::Round),
                    line_join: Some(LineJoin::Miter),
                    extra: Extras::new(),
                }),
                extra: Extras::new(),
            }),
        ));

        cases.push(TestCase {
            name: "gfx_paths_strokes_dashes".into(),
            category: "graphics",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 8. Markers (Line with Circle start and Arrow end)
    {
        let mut doc = make_doc(460.0, 180.0, "#FFFFFF");
        doc.layers.push(Layer::new(
            LayerId::new("layer_marker_line_1"),
            CoreTransform::new(40.0, 50.0, 380.0, 40.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Line {
                    marker_start: Some(LineMarker::Circle),
                    marker_end: Some(LineMarker::Arrow),
                    extra: Extras::new(),
                },
                fill: None,
                stroke: Some(solid_stroke("#111827", 3.0)),
                extra: Extras::new(),
            }),
        ));
        doc.layers.push(Layer::new(
            LayerId::new("layer_marker_line_2"),
            CoreTransform::new(40.0, 120.0, 380.0, 30.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Line {
                    marker_start: Some(LineMarker::Arrow),
                    marker_end: Some(LineMarker::Circle),
                    extra: Extras::new(),
                },
                fill: None,
                stroke: Some(Stroke {
                    color: Color::new("#DC2626"),
                    width: 4.0,
                    dash_array: Some(vec![10.0, 5.0]),
                    line_cap: Some(LineCap::Butt),
                    line_join: None,
                    extra: Extras::new(),
                }),
                extra: Extras::new(),
            }),
        ));

        cases.push(TestCase {
            name: "gfx_markers".into(),
            category: "graphics",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 9. Gradients (linear multi-stop with alpha + radial)
    {
        let mut doc = make_doc(520.0, 240.0, "#FFFFFF");
        let linear: Color = serde_json::from_value(serde_json::json!({
            "kind": "linear",
            "angle": 45.0,
            "stops": [
                {"offset": 0.0, "color": "#EF4444"},
                {"offset": 0.5, "color": "#F59E0B80"},
                {"offset": 1.0, "color": "#3B82F6"}
            ]
        }))
        .unwrap();
        let radial: Color = serde_json::from_value(serde_json::json!({
            "kind": "radial",
            "stops": [
                {"offset": 0.0, "color": "#FEF08A"},
                {"offset": 0.6, "color": "#10B981"},
                {"offset": 1.0, "color": "#064E3B"}
            ]
        }))
        .unwrap();

        doc.layers.push(Layer::new(
            LayerId::new("layer_linear_grad"),
            CoreTransform::new(24.0, 24.0, 220.0, 190.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Rect { corner_radius: 12.0, extra: Extras::new() },
                fill: Some(linear),
                stroke: None,
                extra: Extras::new(),
            }),
        ));
        doc.layers.push(Layer::new(
            LayerId::new("layer_radial_grad"),
            CoreTransform::new(276.0, 24.0, 220.0, 190.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Ellipse { extra: Extras::new() },
                fill: Some(radial),
                stroke: None,
                extra: Extras::new(),
            }),
        ));

        cases.push(TestCase {
            name: "gfx_gradients".into(),
            category: "graphics",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 10. Clips and Crops
    {
        let mut doc = make_doc(540.0, 260.0, "#FFFFFF");
        let png_bytes = encode_png_rgba(96, 64, &synthetic_rgba(96, 64, false));
        let asset_id = AssetId::new("asset_crop_png");
        doc.assets.push(Asset {
            id: asset_id.clone(),
            path: "crop.png".into(),
            hash: format!("sha256:{}", sha256_hex(&png_bytes)),
            media_type: "image/png".into(),
            width: Some(96),
            height: Some(64),
            extra: Extras::new(),
        });
        let mut hrefs = BTreeMap::new();
        hrefs.insert(asset_id.clone(), data_uri("image/png", &png_bytes));

        // Ellipse-clipped rectangle
        let mut clipped_shape = rect_layer("layer_clip_ellipse", 24.0, 24.0, 140.0, 140.0, "#2563EB", 0.0);
        clipped_shape.clip = Some(Clip::Ellipse { extra: Extras::new() });
        doc.layers.push(clipped_shape);

        // Path-clipped rotated group
        let mut g = Layer::new(
            LayerId::new("layer_clip_group"),
            CoreTransform::new(190.0, 24.0, 140.0, 140.0),
            LayerKind::Group(GroupLayer {
                children: vec![
                    rect_layer("layer_clip_child_1", 0.0, 0.0, 140.0, 70.0, "#F97316", 0.0),
                    rect_layer("layer_clip_child_2", 0.0, 70.0, 140.0, 70.0, "#10B981", 0.0),
                ],
                extra: Extras::new(),
            }),
        );
        g.clip = Some(Clip::Path {
            d: "M 70 0 L 140 70 L 70 140 L 0 70 Z".into(),
            extra: Extras::new(),
        });
        doc.layers.push(g);

        // Cropped image with fit=Cover and rounded-rect clip
        let mut img_layer = Layer::new(
            LayerId::new("layer_cropped_img"),
            CoreTransform::new(360.0, 24.0, 150.0, 150.0),
            LayerKind::Image(ImageLayer {
                asset: asset_id,
                fit: ImageFit::Cover,
                crop: Some(Crop {
                    x: 16.0,
                    y: 8.0,
                    width: 64.0,
                    height: 48.0,
                    extra: Extras::new(),
                }),
                extra: Extras::new(),
            }),
        );
        img_layer.clip = Some(Clip::Rect {
            corner_radius: 18.0,
            extra: Extras::new(),
        });
        doc.layers.push(img_layer);

        cases.push(TestCase {
            name: "gfx_clips_and_crops".into(),
            category: "graphics",
            doc,
            hrefs,
            expected_texts: vec![],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 11. Chart (generated via assemblash_export::generate::chart)
    {
        let spec: GeneratedSpec = serde_json::from_value(serde_json::json!({
            "kind": "chart",
            "type": "column",
            "title": "Quarterly Output",
            "categories": ["Q1", "Q2", "Q3", "Q4"],
            "series": [
                {"name": "Alpha", "values": [24.0, 42.0, 35.0, 58.0], "color": "#2563EB"},
                {"name": "Beta", "values": [18.0, 29.0, 44.0, 51.0], "color": "#10B981"}
            ],
            "width": 480.0,
            "height": 280.0
        }))
        .unwrap();
        let gen = spec.to_svg(Some(&face)).unwrap();
        let mut doc = make_doc(520.0, 320.0, "#FFFFFF");
        let asset_id = AssetId::new("asset_chart");
        doc.assets.push(Asset {
            id: asset_id.clone(),
            path: "chart.svg".into(),
            hash: format!("sha256:{}", sha256_hex(gen.svg.as_bytes())),
            media_type: "image/svg+xml".into(),
            width: Some(gen.width as u32),
            height: Some(gen.height as u32),
            extra: Extras::new(),
        });
        doc.layers.push(Layer::new(
            LayerId::new("layer_chart"),
            CoreTransform::new(20.0, 20.0, gen.width, gen.height),
            LayerKind::Svg(SvgLayer {
                asset: asset_id.clone(),
                fit: ImageFit::Contain,
                extra: Extras::new(),
            }),
        ));
        let mut hrefs = BTreeMap::new();
        hrefs.insert(asset_id, data_uri("image/svg+xml", gen.svg.as_bytes()));

        cases.push(TestCase {
            name: "gfx_chart".into(),
            category: "graphics",
            doc,
            hrefs,
            expected_texts: vec![],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 12. Table (generated via assemblash_export::generate::table)
    {
        let spec: GeneratedSpec = serde_json::from_value(serde_json::json!({
            "kind": "table",
            "width": 480.0,
            "header": true,
            "rows": [
                ["Item", "Count", "Status"],
                ["Alpha", "12", "Ready"],
                ["Beta", "34", "Done"]
            ]
        }))
        .unwrap();
        let gen = spec.to_svg(Some(&face)).unwrap();
        let mut doc = make_doc(520.0, gen.height + 40.0, "#FFFFFF");
        let asset_id = AssetId::new("asset_table");
        doc.assets.push(Asset {
            id: asset_id.clone(),
            path: "table.svg".into(),
            hash: format!("sha256:{}", sha256_hex(gen.svg.as_bytes())),
            media_type: "image/svg+xml".into(),
            width: Some(gen.width as u32),
            height: Some(gen.height as u32),
            extra: Extras::new(),
        });
        doc.layers.push(Layer::new(
            LayerId::new("layer_table"),
            CoreTransform::new(20.0, 20.0, gen.width, gen.height),
            LayerKind::Svg(SvgLayer {
                asset: asset_id.clone(),
                fit: ImageFit::Contain,
                extra: Extras::new(),
            }),
        ));
        let mut hrefs = BTreeMap::new();
        hrefs.insert(asset_id, data_uri("image/svg+xml", gen.svg.as_bytes()));

        cases.push(TestCase {
            name: "gfx_table".into(),
            category: "graphics",
            doc,
            hrefs,
            expected_texts: vec![],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 13. QR code (generated via assemblash_export::generate::qr)
    {
        let spec = GeneratedSpec::Qr(QrSpec::new("https://example.org/assemblash-1.17.0"));
        let gen = spec.to_svg(None).unwrap();
        let mut doc = make_doc(260.0, 260.0, "#FFFFFF");
        let asset_id = AssetId::new("asset_qr");
        doc.assets.push(Asset {
            id: asset_id.clone(),
            path: "qr.svg".into(),
            hash: format!("sha256:{}", sha256_hex(gen.svg.as_bytes())),
            media_type: "image/svg+xml".into(),
            width: Some(gen.width as u32),
            height: Some(gen.height as u32),
            extra: Extras::new(),
        });
        doc.layers.push(Layer::new(
            LayerId::new("layer_qr"),
            CoreTransform::new(20.0, 20.0, 220.0, 220.0),
            LayerKind::Svg(SvgLayer {
                asset: asset_id.clone(),
                fit: ImageFit::Contain,
                extra: Extras::new(),
            }),
        ));
        let mut hrefs = BTreeMap::new();
        hrefs.insert(asset_id, data_uri("image/svg+xml", gen.svg.as_bytes()));

        cases.push(TestCase {
            name: "gfx_qr".into(),
            category: "graphics",
            doc,
            hrefs,
            expected_texts: vec![],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 14. Images (PNG with alpha, JPEG, lossless WebP, embedded SVG asset) -> ZERO fallback warnings
    {
        let mut doc = make_doc(560.0, 220.0, "#F8FAFC");
        let rgba_alpha = synthetic_rgba(96, 64, true);
        let rgba_opaque = synthetic_rgba(96, 64, false);
        let png_bytes = encode_png_rgba(96, 64, &rgba_alpha);
        let jpg_bytes = assemblash_export::encode_jpeg(96, 64, &rgba_opaque, 90).unwrap();
        let webp_bytes = assemblash_export::encode_webp_lossless(96, 64, &rgba_alpha).unwrap();
        let svg_asset = r##"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#0EA5E9"/><text x="50" y="56" font-family="Inter" font-size="16" fill="#FFFFFF" text-anchor="middle">SVG</text></svg>"##;

        let mut hrefs = BTreeMap::new();
        let items: Vec<(&str, &str, &str, Vec<u8>, bool, f64)> = vec![
            ("asset_png", "a.png", "image/png", png_bytes, false, 20.0),
            ("asset_jpg", "a.jpg", "image/jpeg", jpg_bytes, false, 155.0),
            ("asset_webp", "a.webp", "image/webp", webp_bytes, false, 290.0),
            ("asset_svg", "a.svg", "image/svg+xml", svg_asset.as_bytes().to_vec(), true, 425.0),
        ];
        for (aid, path, mime, bytes, is_svg, x) in items {
            let asset_id = AssetId::new(aid);
            doc.assets.push(Asset {
                id: asset_id.clone(),
                path: path.into(),
                hash: format!("sha256:{}", sha256_hex(&bytes)),
                media_type: mime.into(),
                width: Some(96),
                height: Some(64),
                extra: Extras::new(),
            });
            hrefs.insert(asset_id.clone(), data_uri(mime, &bytes));
            let kind = if is_svg {
                LayerKind::Svg(SvgLayer {
                    asset: asset_id,
                    fit: ImageFit::Contain,
                    extra: Extras::new(),
                })
            } else {
                LayerKind::Image(ImageLayer {
                    asset: asset_id,
                    fit: ImageFit::Contain,
                    crop: None,
                    extra: Extras::new(),
                })
            };
            doc.layers.push(Layer::new(
                LayerId::new(format!("layer_{aid}")),
                CoreTransform::new(x, 40.0, 115.0, 115.0),
                kind,
            ));
        }

        cases.push(TestCase {
            name: "gfx_images".into(),
            category: "graphics",
            doc,
            hrefs,
            expected_texts: vec![ExpectedText {
                text: "SVG".into(),
                approx_x: 455.0,
                approx_y: 95.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 15. Fallback: Drop shadow beside searchable text and vector path
    {
        let mut doc = make_doc(560.0, 220.0, "#FFFFFF");
        let mut shadowed = rect_layer("layer_shadow_box", 24.0, 36.0, 140.0, 120.0, "#3B82F6", 12.0);
        shadowed.effects.push(Effect::DropShadow {
            dx: 6.0,
            dy: 10.0,
            blur: 8.0,
            color: Color::new("#00000066"),
            extra: Extras::new(),
        });
        doc.layers.push(shadowed);
        doc.layers.push(text_layer(
            "layer_neighbor_text",
            200.0,
            40.0,
            320.0,
            50.0,
            "Adjacent Searchable Text",
            "Inter",
            22.0,
            "#111827",
        ));
        doc.layers.push(Layer::new(
            LayerId::new("layer_neighbor_path"),
            CoreTransform::new(200.0, 105.0, 320.0, 60.0),
            LayerKind::Shape(ShapeLayer {
                shape: ShapeKind::Path {
                    d: "M 0 40 C 80 0, 240 60, 320 10 L 320 55 L 0 55 Z".into(),
                    extra: Extras::new(),
                },
                fill: None,
                stroke: Some(solid_stroke("#059669", 4.0)),
                extra: Extras::new(),
            }),
        ));

        cases.push(TestCase {
            name: "fb_shadow_beside_text_path".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Adjacent Searchable Text".into(),
                approx_x: 200.0,
                approx_y: 40.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 16. Fallback: Gaussian blur beside searchable text and vector path
    {
        let mut doc = make_doc(560.0, 220.0, "#FFFFFF");
        let mut blurred = rect_layer("layer_blur_box", 24.0, 36.0, 140.0, 120.0, "#EC4899", 18.0);
        blurred.effects.push(Effect::Blur {
            radius: 6.0,
            extra: Extras::new(),
        });
        doc.layers.push(blurred);
        doc.layers.push(text_layer(
            "layer_blur_neighbor_text",
            200.0,
            40.0,
            320.0,
            50.0,
            "Text Beside Blurred Shape",
            "Inter",
            22.0,
            "#111827",
        ));
        doc.layers.push(rect_layer(
            "layer_blur_neighbor_path",
            200.0,
            110.0,
            260.0,
            40.0,
            "#F59E0B",
            8.0,
        ));

        cases.push(TestCase {
            name: "fb_blur_beside_text_path".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Text Beside Blurred Shape".into(),
                approx_x: 200.0,
                approx_y: 40.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 17. Fallback: Overlapping objects (text under filtered box + filtered box + text over filtered box)
    {
        let mut doc = make_doc(520.0, 240.0, "#FFFFFF");
        doc.layers.push(text_layer(
            "layer_overlap_bottom_text",
            40.0,
            45.0,
            440.0,
            50.0,
            "Bottom Searchable Text",
            "Inter",
            24.0,
            "#111827",
        ));
        let mut mid = rect_layer("layer_overlap_filtered", 90.0, 60.0, 280.0, 110.0, "#3B82F6", 12.0);
        mid.opacity = 0.65;
        mid.effects.push(Effect::DropShadow {
            dx: 4.0,
            dy: 8.0,
            blur: 6.0,
            color: Color::new("#00000080"),
            extra: Extras::new(),
        });
        doc.layers.push(mid);
        doc.layers.push(text_layer(
            "layer_overlap_top_text",
            110.0,
            100.0,
            360.0,
            50.0,
            "Top Searchable Text",
            "Inter",
            24.0,
            "#FFFFFF",
        ));

        cases.push(TestCase {
            name: "fb_overlapping_objects".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![
                ExpectedText { text: "Bottom Searchable Text".into(), approx_x: 40.0, approx_y: 45.0, searchable_expected: true },
                ExpectedText { text: "Top Searchable Text".into(), approx_x: 110.0, approx_y: 100.0, searchable_expected: true },
            ],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 18. Fallback: Unfiltered group containing text + path + filtered child
    {
        let mut doc = make_doc(560.0, 220.0, "#FFFFFF");
        let mut child_shadow = rect_layer("layer_child_filtered", 10.0, 10.0, 130.0, 110.0, "#6366F1", 10.0);
        child_shadow.effects.push(Effect::DropShadow {
            dx: 5.0,
            dy: 8.0,
            blur: 7.0,
            color: Color::new("#00000066"),
            extra: Extras::new(),
        });
        let grp = Layer::new(
            LayerId::new("layer_plain_group"),
            CoreTransform::new(20.0, 24.0, 500.0, 170.0),
            LayerKind::Group(GroupLayer {
                children: vec![
                    child_shadow,
                    text_layer(
                        "layer_child_text",
                        170.0,
                        20.0,
                        310.0,
                        50.0,
                        "Group Sibling Text",
                        "Inter",
                        22.0,
                        "#111827",
                    ),
                    rect_layer("layer_child_rect", 170.0, 80.0, 220.0, 40.0, "#10B981", 6.0),
                ],
                extra: Extras::new(),
            }),
        );
        doc.layers.push(grp);

        cases.push(TestCase {
            name: "fb_group_unfiltered_with_filtered_child".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Group Sibling Text".into(),
                approx_x: 190.0,
                approx_y: 44.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 19. Fallback: Filtered group beside outside searchable text
    {
        let mut doc = make_doc(560.0, 220.0, "#FFFFFF");
        let mut grp = Layer::new(
            LayerId::new("layer_filtered_group"),
            CoreTransform::new(24.0, 24.0, 220.0, 150.0),
            LayerKind::Group(GroupLayer {
                children: vec![
                    rect_layer("layer_fg_bg", 0.0, 0.0, 200.0, 130.0, "#FEF3C7", 12.0),
                    text_layer("layer_fg_inner_text", 16.0, 44.0, 170.0, 40.0, "Inside Filtered Group", "Inter", 16.0, "#92400E"),
                ],
                extra: Extras::new(),
            }),
        );
        grp.effects.push(Effect::DropShadow {
            dx: 6.0,
            dy: 8.0,
            blur: 6.0,
            color: Color::new("#00000066"),
            extra: Extras::new(),
        });
        doc.layers.push(grp);
        doc.layers.push(text_layer(
            "layer_outside_group_text",
            270.0,
            70.0,
            260.0,
            50.0,
            "Outside Group Text",
            "Inter",
            22.0,
            "#111827",
        ));

        cases.push(TestCase {
            name: "fb_group_filtered".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![
                ExpectedText { text: "Outside Group Text".into(), approx_x: 270.0, approx_y: 70.0, searchable_expected: true },
                ExpectedText { text: "Inside Filtered Group".into(), approx_x: 40.0, approx_y: 68.0, searchable_expected: false },
            ],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 20. Blend modes (native PDF /ExtGState /BM -> NO fallback rasterization!)
    {
        let mut doc = make_doc(560.0, 240.0, "#FFFFFF");
        doc.layers.push(rect_layer("layer_bm_bg", 24.0, 24.0, 512.0, 192.0, "#FDE68A", 12.0));
        let modes = [
            ("layer_bm_mul", BlendMode::Multiply, 44.0, "#3B82F6"),
            ("layer_bm_scr", BlendMode::Screen, 168.0, "#EF4444"),
            ("layer_bm_ovl", BlendMode::Overlay, 292.0, "#10B981"),
            ("layer_bm_dif", BlendMode::Difference, 416.0, "#8B5CF6"),
        ];
        for (id, mode, x, col) in modes {
            let mut l = rect_layer(id, x, 50.0, 100.0, 100.0, col, 16.0);
            l.blend_mode = mode;
            doc.layers.push(l);
        }
        let mut bm_text = text_layer("layer_bm_text", 44.0, 168.0, 470.0, 40.0, "Blended Searchable Label", "Inter", 22.0, "#1E40AF");
        bm_text.blend_mode = BlendMode::Multiply;
        doc.layers.push(bm_text);

        cases.push(TestCase {
            name: "fb_blend_modes".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Blended Searchable Label".into(),
                approx_x: 44.0,
                approx_y: 168.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 21. Filtered object WITH Multiply blend mode (exposes krilla-svg 0.8.1 bug!)
    {
        let mut doc = make_doc(460.0, 220.0, "#FFFFFF");
        doc.layers.push(rect_layer("layer_fb_bm_bg", 24.0, 24.0, 220.0, 160.0, "#FDE047", 8.0));
        let mut top = rect_layer("layer_fb_bm_box", 70.0, 50.0, 140.0, 100.0, "#3B82F6", 12.0);
        top.blend_mode = BlendMode::Multiply;
        top.effects.push(Effect::DropShadow {
            dx: 6.0,
            dy: 8.0,
            blur: 5.0,
            color: Color::new("#00000066"),
            extra: Extras::new(),
        });
        doc.layers.push(top);
        doc.layers.push(text_layer("layer_fb_bm_text", 265.0, 80.0, 180.0, 40.0, "Blend Plus Filter", "Inter", 20.0, "#111827"));

        cases.push(TestCase {
            name: "fb_filtered_with_blend_mode".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Blend Plus Filter".into(),
                approx_x: 265.0,
                approx_y: 80.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 22. Clipped + Filtered shape (shadow follows clipped ellipse)
    {
        let mut doc = make_doc(460.0, 220.0, "#FFFFFF");
        let mut clipped = rect_layer("layer_clip_shadow", 36.0, 36.0, 130.0, 130.0, "#0EA5E9", 0.0);
        clipped.clip = Some(Clip::Ellipse { extra: Extras::new() });
        clipped.effects.push(Effect::DropShadow {
            dx: 6.0,
            dy: 10.0,
            blur: 6.0,
            color: Color::new("#00000080"),
            extra: Extras::new(),
        });
        doc.layers.push(clipped);
        doc.layers.push(text_layer("layer_clip_shadow_text", 200.0, 80.0, 240.0, 40.0, "Clipped Shadow Neighbor", "Inter", 20.0, "#111827"));

        cases.push(TestCase {
            name: "fb_clip_and_filter".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Clipped Shadow Neighbor".into(),
                approx_x: 200.0,
                approx_y: 80.0,
                searchable_expected: true,
            }],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 23. Filtered text beside plain neighbor text
    {
        let mut doc = make_doc(520.0, 180.0, "#FFFFFF");
        let mut ft = text_layer("layer_filtered_text", 24.0, 30.0, 470.0, 50.0, "Shadowed Title", "Montserrat", 28.0, "#1E40AF");
        if let LayerKind::Text(ref mut t) = ft.kind {
            t.font_weight = 800;
        }
        ft.effects.push(Effect::DropShadow {
            dx: 3.0,
            dy: 4.0,
            blur: 3.0,
            color: Color::new("#00000080"),
            extra: Extras::new(),
        });
        doc.layers.push(ft);
        doc.layers.push(text_layer("layer_plain_neighbor", 24.0, 105.0, 470.0, 40.0, "Plain Neighbor Text", "Inter", 22.0, "#111827"));

        cases.push(TestCase {
            name: "fb_filtered_text".into(),
            category: "fallback",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![
                ExpectedText { text: "Plain Neighbor Text".into(), approx_x: 24.0, approx_y: 105.0, searchable_expected: true },
                ExpectedText { text: "Shadowed Title".into(), approx_x: 24.0, approx_y: 30.0, searchable_expected: false },
            ],
            filter_scale: 2.0,
            direct_styled_text: false,
        });
    }

    // 24. Scale comparison variants on drop shadow (1.0 and 4.0; 2.0 already tested above)
    for (suffix, scale) in [("scale1", 1.0_f32), ("scale4", 4.0_f32)] {
        let mut doc = make_doc(560.0, 220.0, "#FFFFFF");
        let mut shadowed = rect_layer("layer_shadow_box", 24.0, 36.0, 140.0, 120.0, "#3B82F6", 12.0);
        shadowed.effects.push(Effect::DropShadow {
            dx: 6.0,
            dy: 10.0,
            blur: 8.0,
            color: Color::new("#00000066"),
            extra: Extras::new(),
        });
        doc.layers.push(shadowed);
        doc.layers.push(text_layer(
            "layer_neighbor_text",
            200.0,
            40.0,
            320.0,
            50.0,
            "Adjacent Searchable Text",
            "Inter",
            22.0,
            "#111827",
        ));
        cases.push(TestCase {
            name: format!("fb_shadow_{suffix}"),
            category: "fallback_scale",
            doc,
            hrefs: BTreeMap::new(),
            expected_texts: vec![ExpectedText {
                text: "Adjacent Searchable Text".into(),
                approx_x: 200.0,
                approx_y: 40.0,
                searchable_expected: true,
            }],
            filter_scale: scale,
            direct_styled_text: false,
        });
    }

    // 25. Baseline example projects (readme-hero, readme-capabilities, readme-pipeline)
    let examples_dir = repo_root.join("examples");
    for ex in ["readme-hero", "readme-capabilities", "readme-pipeline"] {
        let dir = examples_dir.join(ex);
        if dir.exists() {
            let session = Session::open_read_only(&dir).expect("open example");
            let doc = session.document().clone();
            let hrefs = assemblash_renderer::data_uris(&doc, &dir).expect("data_uris");
            cases.push(TestCase {
                name: format!("example_{ex}"),
                category: "baseline_example",
                doc,
                hrefs,
                expected_texts: vec![],
                filter_scale: 2.0,
                direct_styled_text: false,
            });
        }
    }

    cases
}

fn render_route_a(svg: &str, usvg47_db: Arc<usvg::fontdb::Database>, filter_scale: f32) -> Vec<u8> {
    let opts = usvg::Options {
        fontdb: usvg47_db,
        ..Default::default()
    };
    let tree = usvg::Tree::from_str(svg, &opts).expect("usvg 0.47 parse");
    let w = tree.size().width();
    let h = tree.size().height();
    let mut kdoc = krilla_doc();
    let mut page = kdoc.start_page_with(PageSettings::from_wh(w, h).unwrap());
    let mut surface = page.surface();
    surface
        .draw_svg(
            &tree,
            Size::from_wh(w, h).unwrap(),
            SvgSettings {
                embed_text: true,
                filter_scale,
            },
        )
        .expect("krilla-svg draw");
    surface.finish();
    page.finish();
    kdoc.finish().expect("krilla finish")
}

fn render_route_b(
    svg: &str,
    usvg48_db: Arc<resvg::usvg::fontdb::Database>,
    filter_scale: f32,
) -> (Vec<u8>, Vec<FallbackWarning>) {
    let opts = resvg::usvg::Options {
        fontdb: usvg48_db,
        ..Default::default()
    };
    let tree = resvg::usvg::Tree::from_str(svg, &opts).expect("usvg 0.48 parse");
    let w = tree.size().width();
    let h = tree.size().height();
    let mut kdoc = krilla_doc();
    let mut font_cache = KrillaFontCache::new();
    let mut page = kdoc.start_page_with(PageSettings::from_wh(w, h).unwrap());
    let mut surface = page.surface();
    let warnings = draw_usvg_tree(
        &tree,
        Size::from_wh(w, h).unwrap(),
        0,
        WalkSettings {
            embed_text: true,
            filter_scale,
        },
        &mut surface,
        &mut font_cache,
    );
    surface.finish();
    page.finish();
    let bytes = kdoc.finish().expect("krilla finish");
    (bytes, warnings)
}

/// Prototype proving Route (b) can also embed styled-run & justified text as real searchable PDF
/// glyphs using `assemblash_renderer::layout_text_layer` instead of outlined SVG paths.
fn render_direct_styled_text_pdf(doc: &Document, fonts: &LoadedFonts) -> Vec<u8> {
    let w = doc.canvas.width as f32;
    let h = doc.canvas.height as f32;
    let mut kdoc = krilla_doc();
    let mut page = kdoc.start_page_with(PageSettings::from_wh(w, h).unwrap());
    let mut surface = page.surface();

    // Background
    let mut pb = krilla::geom::PathBuilder::new();
    pb.move_to(0.0, 0.0);
    pb.line_to(w, 0.0);
    pb.line_to(w, h);
    pb.line_to(0.0, h);
    pb.close();
    surface.set_fill(Some(Fill {
        paint: rgb::Color::new(255, 255, 255).into(),
        opacity: NormalizedF32::ONE,
        rule: Default::default(),
    }));
    surface.draw_path(&pb.finish().unwrap());

    for layer in &doc.layers {
        let LayerKind::Text(text) = &layer.kind else {
            continue;
        };
        let layout = layout_text_layer(layer, layer.transform.width, fonts.font_set()).expect("layout_text_layer");
        let interpreted = if text.runs.is_empty() {
            None
        } else {
            Some(text.interpreted_runs().expect("interpreted_runs"))
        };
        let glyphs = layout.glyphs();

        // Build per-glyph text slice using byte_index within the run/text
        let mut font_map: BTreeMap<(usize, u32), Font> = BTreeMap::new();
        for (idx, g) in glyphs.iter().enumerate() {
            let face = g.face();
            let key = (face.bytes().as_ptr() as usize, face.index());
            let font = font_map
                .entry(key)
                .or_insert_with(|| {
                    Font::new(Arc::new(face.bytes().to_vec()).into(), face.index())
                        .expect("krilla Font")
                })
                .clone();

            // Determine source text for this glyph from byte_index to next glyph's byte_index
            let full_text = &text.text;
            let start = g.byte_index.min(full_text.len());
            let end = glyphs
                .get(idx + 1)
                .map(|next| {
                    if next.byte_index > start && next.byte_index <= full_text.len() {
                        next.byte_index
                    } else {
                        full_text[start..]
                            .chars()
                            .next()
                            .map(|c| start + c.len_utf8())
                            .unwrap_or(start)
                    }
                })
                .unwrap_or(full_text.len());
            let slice = full_text.get(start..end).unwrap_or("");

            // Resolve fill color from run or base layer
            let hex = interpreted
                .as_ref()
                .and_then(|runs| runs.get(g.run_index))
                .and_then(|r| r.color.as_ref())
                .or(text.color.as_ref())
                .and_then(|c| match c {
                    Color::Solid(s) => Some(s.as_str()),
                    _ => None,
                })
                .unwrap_or("#000000");
            let hex_digits = hex.trim_start_matches('#');
            let r = u8::from_str_radix(&hex_digits[0..2], 16).unwrap_or(0);
            let gr = u8::from_str_radix(&hex_digits[2..4], 16).unwrap_or(0);
            let b = u8::from_str_radix(&hex_digits[4..6], 16).unwrap_or(0);

            surface.set_fill(Some(Fill {
                paint: rgb::Color::new(r, gr, b).into(),
                opacity: NormalizedF32::ONE,
                rule: Default::default(),
            }));
            surface.set_stroke(None);

            let gx = layer.transform.x as f32 + g.x;
            let gy = layer.transform.y as f32 + g.y;
            let upem = font.units_per_em();
            let adv = if upem > 0.0 {
                g.source_advance as f32 / upem
            } else {
                0.0
            };

            surface.push_transform(&Transform::from_translate(gx, gy));
            surface.draw_glyphs(
                Point::from_xy(0.0, 0.0),
                &[KrillaGlyph::new(
                    GlyphId::new(g.glyph_id),
                    adv,
                    0.0,
                    0.0,
                    0.0,
                    0..slice.len(),
                    None,
                )],
                font,
                slice,
                g.font_size,
                false,
            );
            surface.pop();
        }
    }

    surface.finish();
    page.finish();
    kdoc.finish().expect("krilla finish")
}

fn main() {
    let args: Vec<String> = std::env::args().collect();
    let mut repo_root = PathBuf::from(".");
    let mut out_dir: Option<PathBuf> = None;
    let mut determinism_only = false;

    let mut i = 1;
    while i < args.len() {
        match args[i].as_str() {
            "--repo" => {
                repo_root = PathBuf::from(&args[i + 1]);
                i += 2;
            }
            "--out" => {
                out_dir = Some(PathBuf::from(&args[i + 1]));
                i += 2;
            }
            "--determinism-only" => {
                determinism_only = true;
                i += 1;
            }
            other => panic!("unknown arg: {other}"),
        }
    }

    let font_paths = load_all_font_paths(&repo_root);
    let loaded_fonts = LoadedFonts::from_files(&font_paths).expect("LoadedFonts");

    let mut db47 = usvg::fontdb::Database::new();
    let mut db48 = resvg::usvg::fontdb::Database::new();
    for p in &font_paths {
        let data = std::fs::read(p).expect("read font");
        db47.load_font_data(data.clone());
        db48.load_font_data(data);
    }
    let db47 = Arc::new(db47);
    let db48 = Arc::new(db48);

    if let Some(ref dir) = out_dir {
        std::fs::create_dir_all(dir).expect("create out dir");
    }

    let cases = build_cases(&repo_root);
    let mut results = Vec::new();

    for tc in &cases {
        let svg = doc_to_svg(&tc.doc, loaded_fonts.font_set(), &tc.hrefs)
            .unwrap_or_else(|e| panic!("doc_to_svg failed for {}: {e}", tc.name));

        let (route_a_sha, route_a_len, route_b_bytes, route_b_warnings) = if tc.direct_styled_text {
            let b = render_direct_styled_text_pdf(&tc.doc, &loaded_fonts);
            (None, None, b, Vec::new())
        } else {
            let a = render_route_a(&svg, Arc::clone(&db47), tc.filter_scale);
            let (b, warnings) = render_route_b(&svg, Arc::clone(&db48), tc.filter_scale);
            if let Some(ref dir) = out_dir {
                if !determinism_only {
                    std::fs::write(dir.join(format!("{}_route_a.pdf", tc.name)), &a).unwrap();
                }
            }
            (Some(sha256_hex(&a)), Some(a.len()), b, warnings)
        };

        let raster_sha = if !determinism_only {
            let pm = svg_to_pixmap(&svg, &loaded_fonts, 1.0).expect("raster ref");
            let png = assemblash_renderer::pixmap_to_png(&pm, &PngMetadata::for_document(&tc.doc))
                .expect("png");
            let sha = sha256_hex(&png);
            if let Some(ref dir) = out_dir {
                std::fs::write(dir.join(format!("{}_ref.png", tc.name)), &png).unwrap();
                std::fs::write(dir.join(format!("{}_route_b.pdf", tc.name)), &route_b_bytes)
                    .unwrap();
                std::fs::write(dir.join(format!("{}.svg", tc.name)), svg.as_bytes()).unwrap();
            }
            Some(sha)
        } else {
            None
        };

        results.push(CaseOutput {
            name: tc.name.clone(),
            category: tc.category.to_owned(),
            width: tc.doc.canvas.width,
            height: tc.doc.canvas.height,
            filter_scale: tc.filter_scale,
            expected_texts: tc.expected_texts.clone(),
            route_a_sha256: route_a_sha,
            route_a_bytes: route_a_len,
            route_b_sha256: sha256_hex(&route_b_bytes),
            route_b_bytes: route_b_bytes.len(),
            route_b_warnings,
            raster_ref_sha256: raster_sha,
        });
    }

    let json = serde_json::to_string_pretty(&results).unwrap();
    if let Some(ref dir) = out_dir {
        std::fs::write(dir.join("manifest.json"), &json).unwrap();
    } else {
        println!("{json}");
    }
}
