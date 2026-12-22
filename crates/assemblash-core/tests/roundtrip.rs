//! Step 2 exit test: an arbitrary valid document survives a JSON round trip
//! unchanged — including keys this build does not understand.
//!
//! This is the property the whole file format rests on. If a document can
//! lose a field by being opened and saved, nothing downstream (history,
//! undo, agent edits) can be trusted.

#![allow(clippy::unwrap_used, clippy::expect_used)]

use std::collections::BTreeMap;

use assemblash_core::{
    document::Effect,
    document::{
        Extras, FontStyle, GroupLayer, ImageFit, ImageLayer, TextAlign, TextLayer, VerticalAlign,
    },
    ids::{AssetId, DocumentId, LayerId},
    validate, Asset, BlendMode, Canvas, CanvasGuides, Color, Document, Guide, GuideAxis,
    GuideEntry, Layer, LayerKind, Transform, SCHEMA_VERSION,
};
use proptest::prelude::*;

/// Finite, unremarkable coordinates. The point of the test is structure, not
/// float edge cases; validation is what rejects the non-finite ones.
fn coordinate() -> impl Strategy<Value = f64> {
    -10_000.0f64..10_000.0
}

fn extent() -> impl Strategy<Value = f64> {
    0.0f64..10_000.0
}

fn color() -> impl Strategy<Value = Color> {
    "#[0-9a-f]{6}".prop_map(Color::new)
}

/// JSON a future version might write and this build must not drop.
fn unknown_value() -> impl Strategy<Value = serde_json::Value> {
    let leaf = prop_oneof![
        Just(serde_json::Value::Null),
        any::<bool>().prop_map(Into::into),
        any::<i32>().prop_map(Into::into),
        "[a-z ]{0,12}".prop_map(Into::into),
    ];
    leaf.prop_recursive(2, 6, 3, |inner| {
        prop_oneof![
            prop::collection::vec(inner.clone(), 0..3).prop_map(Into::into),
            prop::collection::btree_map("[a-z]{1,6}", inner, 0..3)
                .prop_map(|m| serde_json::Value::Object(m.into_iter().collect())),
        ]
    })
}

fn extras() -> impl Strategy<Value = Extras> {
    prop::collection::btree_map("future[A-Z][a-z]{1,6}", unknown_value(), 0..3)
        .prop_map(|m| m.into_iter().collect::<BTreeMap<_, _>>())
}

fn transform() -> impl Strategy<Value = Transform> {
    (
        coordinate(),
        coordinate(),
        extent(),
        extent(),
        -360.0f64..360.0,
        extras(),
    )
        .prop_map(|(x, y, width, height, rotation, extra)| Transform {
            x,
            y,
            width,
            height,
            rotation,
            flip_horizontal: false,
            flip_vertical: false,
            extra,
        })
}

fn text_kind() -> impl Strategy<Value = LayerKind> {
    (
        "[a-zA-Z0-9 \n]{0,40}",
        "[A-Z][a-z]{2,10}",
        1.0f64..400.0,
        color(),
        prop_oneof![
            Just(TextAlign::Left),
            Just(TextAlign::Center),
            Just(TextAlign::Right),
            Just(TextAlign::Justify)
        ],
        0.5f64..3.0,
        prop::collection::vec(unknown_value(), 0..2),
        extras(),
    )
        .prop_map(
            |(text, font_family, font_size, color, align, line_height, runs, extra)| {
                LayerKind::Text(TextLayer {
                    text,
                    font_family,
                    font_size,
                    color: Some(color),
                    align,
                    line_height,
                    paragraph_spacing: 0.0,
                    font_weight: 400,
                    font_style: FontStyle::Normal,
                    letter_spacing: 0.0,
                    stroke: None,
                    vertical_align: VerticalAlign::Top,
                    runs,
                    extra,
                })
            },
        )
}

fn image_kind(assets: Vec<AssetId>) -> impl Strategy<Value = LayerKind> {
    (
        prop::sample::select(assets),
        prop_oneof![
            Just(ImageFit::Fill),
            Just(ImageFit::Contain),
            Just(ImageFit::Cover)
        ],
        extras(),
    )
        .prop_map(|(asset, fit, extra)| {
            LayerKind::Image(ImageLayer {
                asset,
                fit,
                crop: None,
                extra,
            })
        })
}

/// Every mode this build renders, plus one it does not.
///
/// `Other` belongs in the generator precisely because it is the case the
/// round-trip promise exists for: a mode written by a newer build must come
/// back exactly as it went in, even though this build refuses to draw it.
fn blend_mode() -> impl Strategy<Value = BlendMode> {
    let known = BlendMode::RENDERED.to_vec();
    prop_oneof![
        (0..known.len()).prop_map(move |index| known[index].clone()),
        Just(BlendMode::Other("plusdarker".to_owned())),
    ]
}

/// Effects this build renders, plus one it does not — same reasoning as
/// `blend_mode`. Parameters stay inside what validation allows, because the
/// generated documents have to be valid.
fn effect() -> impl Strategy<Value = Effect> {
    prop_oneof![
        (-1080.0f64..1080.0).prop_map(|degrees| Effect::HueRotate {
            degrees,
            extra: Extras::new(),
        }),
        (0.0f64..=1.0).prop_map(|amount| Effect::Invert {
            amount,
            extra: Extras::new(),
        }),
        (0.0f64..4.0).prop_map(|amount| Effect::Brightness {
            amount,
            extra: Extras::new(),
        }),
        (0.0f64..4.0).prop_map(|amount| Effect::Contrast {
            amount,
            extra: Extras::new(),
        }),
        (0.0f64..4.0).prop_map(|amount| Effect::Saturation {
            amount,
            extra: Extras::new(),
        }),
        (0.0f64..50.0).prop_map(|radius| Effect::Blur {
            radius,
            extra: Extras::new(),
        }),
        (0.0f64..=1.0, any::<u32>(), 0.1f64..8.0).prop_map(|(amount, seed, scale)| {
            Effect::Grain {
                amount,
                seed,
                scale,
                extra: Extras::new(),
            }
        }),
        Just(Effect::Other(serde_json::json!({
            "type": "vignette",
            "strength": 0.4
        }))),
    ]
}

/// Presets with distinct names, since duplicates are invalid.
///
/// Includes properties this build understands and one it does not, because
/// preserving a newer build's preset is the same promise as preserving its
/// layers.
fn presets() -> impl Strategy<Value = Vec<assemblash_core::Preset>> {
    prop::collection::vec((0.0f64..=1.0, prop::option::of("[a-z ]{0,10}")), 0..3).prop_map(|rows| {
        rows.into_iter()
            .enumerate()
            .map(|(index, (opacity, description))| assemblash_core::Preset {
                name: format!("preset-{index}"),
                description,
                properties: assemblash_core::PresetProperties {
                    opacity: Some(opacity),
                    effects: Some(vec![Effect::Blur {
                        radius: 2.0,
                        extra: Extras::new(),
                    }]),
                    extra: [(
                        "futureProperty".to_owned(),
                        serde_json::Value::from(index as i64),
                    )]
                    .into_iter()
                    .collect(),
                    ..assemblash_core::PresetProperties::default()
                },
                extra: Extras::new(),
            })
            .collect()
    })
}

/// Builds layers with unique ids: `id_counter` is threaded through the tree
/// after generation, because proptest has no notion of "unique across the
/// whole structure" and duplicate ids would be an invalid document.
fn layer(assets: Vec<AssetId>) -> impl Strategy<Value = Layer> {
    let leaf_kind = if assets.is_empty() {
        text_kind().boxed()
    } else {
        prop_oneof![text_kind(), image_kind(assets)].boxed()
    };

    let leaf = (
        leaf_kind,
        transform(),
        0.0f64..=1.0,
        any::<bool>(),
        any::<bool>(),
        blend_mode(),
        prop::collection::vec(effect(), 0..3),
        any::<bool>(),
        any::<bool>(),
    )
        .prop_map(
            |(
                kind,
                transform,
                opacity,
                visible,
                locked,
                blend_mode,
                effects,
                protected,
                read_only,
            )| Layer {
                id: LayerId::new("layer_placeholder"),
                name: None,
                transform,
                opacity,
                visible,
                locked,
                blend_mode,
                effects,
                constraints: None,
                clip: None,
                protected,
                read_only,
                kind,
            },
        );

    leaf.prop_recursive(3, 12, 3, |inner| {
        (prop::collection::vec(inner, 0..3), transform(), extras()).prop_map(
            |(children, transform, extra)| {
                Layer::new(
                    LayerId::new("layer_placeholder"),
                    transform,
                    LayerKind::Group(GroupLayer { children, extra }),
                )
            },
        )
    })
}

fn assign_ids(layers: &mut [Layer], next: &mut u32) {
    for layer in layers {
        *next += 1;
        layer.id = LayerId::new(format!("layer_{next:026}"));
        if let LayerKind::Group(group) = &mut layer.kind {
            assign_ids(&mut group.children, next);
        }
    }
}

fn asset(index: usize) -> Asset {
    Asset {
        id: AssetId::new(format!("asset_{index:026}")),
        path: format!("images/{index}.png"),
        hash: format!("sha256:{}", "0".repeat(64)),
        media_type: "image/png".to_owned(),
        width: Some(64),
        height: Some(64),
        extra: Extras::new(),
    }
}

fn insets(max: f64) -> impl Strategy<Value = assemblash_core::Insets> {
    (0.0..max, 0.0..max, 0.0..max, 0.0..max, extras()).prop_map(
        |(top, right, bottom, left, extra)| assemblash_core::Insets {
            top,
            right,
            bottom,
            left,
            extra,
        },
    )
}

/// Guides of this release, and entries that only another program knows.
fn guide() -> impl Strategy<Value = GuideEntry> {
    prop_oneof![
        3 => (any::<bool>(), 0.0f64..8000.0, extras()).prop_map(|(vertical, position, extra)| {
            GuideEntry::Guide(Guide {
                axis: if vertical { GuideAxis::Vertical } else { GuideAxis::Horizontal },
                position,
                extra,
            })
        }),
        1 => "[a-z]{1,8}".prop_map(|axis| {
            GuideEntry::Other(serde_json::json!({ "axis": format!("x{axis}"), "position": 1 }))
        }),
    ]
}

fn document() -> impl Strategy<Value = Document> {
    (0usize..3).prop_flat_map(|asset_count| {
        let assets: Vec<Asset> = (0..asset_count).map(asset).collect();
        let asset_ids: Vec<AssetId> = assets.iter().map(|a| a.id.clone()).collect();
        (
            prop::collection::vec(layer(asset_ids), 0..4),
            1.0f64..8000.0,
            1.0f64..8000.0,
            prop::option::of(color()),
            prop::option::of("[a-zA-Z ]{0,20}"),
            extras(),
            extras(),
            presets(),
            prop::option::of(insets(100.0)),
            // Below half of the smallest canvas side, so any two margins
            // still leave a safe area.
            prop::option::of(insets(0.49)),
            prop::option::of(prop::collection::vec(guide(), 0..5)),
        )
            .prop_map(
                move |(
                    mut layers,
                    width,
                    height,
                    background,
                    name,
                    canvas_extra,
                    extra,
                    presets,
                    bleed,
                    margins,
                    guides,
                )| {
                    let mut next = 0;
                    assign_ids(&mut layers, &mut next);
                    Document {
                        schema_version: SCHEMA_VERSION,
                        id: DocumentId::new("doc_00000000000000000000000001"),
                        version: 0,
                        name,
                        canvas: Canvas {
                            width,
                            height,
                            background,
                            background_image: None,
                            bleed,
                            margins,
                            guides: guides.map(CanvasGuides::List),
                            extra: canvas_extra,
                        },
                        assets: assets.clone(),
                        layers,
                        presets: presets.clone(),
                        slots: Vec::new(),
                        extra,
                    }
                },
            )
    })
}

proptest! {
    /// Generated documents are valid: the generator and the validator agree on
    /// what a document is. A failure here means one of them is wrong.
    #[test]
    fn generated_documents_are_valid(document in document()) {
        prop_assert!(validate(&document).is_ok(), "{:?}", validate(&document));
    }

    /// The exit test: serialize, deserialize, and get exactly the same value.
    #[test]
    fn json_round_trip_is_lossless(document in document()) {
        let json = serde_json::to_string(&document).unwrap();
        let parsed: Document = serde_json::from_str(&json).unwrap();
        prop_assert_eq!(&document, &parsed);

        // And serializing again produces identical bytes, so saving a file
        // twice cannot churn the diff.
        prop_assert_eq!(json, serde_json::to_string(&parsed).unwrap());
    }
}

/// A document written by v0.1.0 — before the SVG layer kind existed — must
/// still load unchanged. That is what lets `schemaVersion` stay at 1: the
/// new layer kind is additive, so no migration is owed.
#[test]
fn a_v0_1_0_document_still_loads() {
    let json = r##"{
      "schemaVersion": 1,
      "id": "doc_01JZZZZZZZZZZZZZZZZZZZZZZZ",
      "name": "Poster",
      "canvas": { "width": 400.0, "height": 300.0, "background": "#ffffff" },
      "assets": [{
        "id": "asset_01JZZZZZZZZZZZZZZZZZZZZZZZ",
        "path": "logo.png",
        "hash": "sha256:0000000000000000000000000000000000000000000000000000000000000000",
        "mediaType": "image/png"
      }],
      "layers": [
        {
          "id": "layer_01JZZZZZZZZZZZZZZZZZZZZZZ1",
          "transform": { "x": 20.0, "y": 20.0, "width": 360.0, "height": 120.0, "rotation": 0.0 },
          "opacity": 1.0,
          "visible": true,
          "locked": false,
          "blendMode": "normal",
          "effects": [],
          "type": "text",
          "text": "Hello",
          "fontFamily": "Noto Sans",
          "fontSize": 36.0,
          "color": "#000000",
          "align": "left",
          "lineHeight": 1.2,
          "runs": []
        },
        {
          "id": "layer_01JZZZZZZZZZZZZZZZZZZZZZZ2",
          "transform": { "x": 20.0, "y": 160.0, "width": 120.0, "height": 120.0, "rotation": 0.0 },
          "opacity": 1.0,
          "visible": true,
          "locked": false,
          "blendMode": "normal",
          "effects": [],
          "type": "image",
          "asset": "asset_01JZZZZZZZZZZZZZZZZZZZZZZZ",
          "fit": "cover"
        }
      ]
    }"##;

    let document: Document = serde_json::from_str(json).expect("a v0.1.0 document still parses");
    validate(&document).expect("and is still valid");
    assert_eq!(document.layers.len(), 2);
    assert_eq!(document.schema_version, SCHEMA_VERSION);
}

/// A document written before 1.8.0, re-serialised by this build, is the same
/// bytes.
///
/// The fixture is a real `document.json` written by the released 1.7.1 build:
/// one shape layer and one text layer, no clip, no crop, no flip. Every 1.8.0
/// field is skipped when it is unset, so opening and saving such a document
/// cannot churn the file or the diff. This is exit test 6 of the 1.8.0 rung.
#[test]
fn a_document_from_before_1_8_0_re_serialises_to_the_same_bytes() {
    let json = r##"{
  "schemaVersion": 1,
  "id": "doc_01M2B2600ZF0GZZ00WKVZA0CC8",
  "version": 2,
  "canvas": {
    "width": 200.0,
    "height": 120.0
  },
  "assets": [],
  "layers": [
    {
      "id": "layer_01M2B26021TE4Q3CJJR1X3Z8QS",
      "transform": {
        "x": 10.0,
        "y": 10.0,
        "width": 60.0,
        "height": 40.0,
        "rotation": 0.0
      },
      "opacity": 1.0,
      "visible": true,
      "locked": false,
      "protected": false,
      "readOnly": false,
      "blendMode": "normal",
      "effects": [],
      "type": "shape",
      "shape": {
        "kind": "rect",
        "cornerRadius": 0.0
      },
      "fill": "#3366cc"
    },
    {
      "id": "layer_01M2B2606XQ374JGBSTHR4GTYF",
      "transform": {
        "x": 10.0,
        "y": 60.0,
        "width": 180.0,
        "height": 40.0,
        "rotation": 0.0
      },
      "opacity": 1.0,
      "visible": true,
      "locked": false,
      "protected": false,
      "readOnly": false,
      "blendMode": "normal",
      "effects": [],
      "type": "text",
      "text": "Legacy",
      "fontFamily": "Noto Sans",
      "fontSize": 48.0,
      "color": "#000000",
      "align": "left",
      "lineHeight": 1.2,
      "runs": []
    }
  ]
}
"##;

    let document: Document = serde_json::from_str(json).expect("a pre-1.8.0 document parses");
    validate(&document).expect("and is still valid");

    // The same bytes `storage::save` writes: pretty JSON plus a final newline.
    let mut written = serde_json::to_string_pretty(&document).unwrap();
    written.push('\n');
    assert_eq!(
        written, json,
        "re-serialising a pre-1.8.0 document must not change a byte"
    );
    for absent in ["clip", "crop", "flipHorizontal", "flipVertical"] {
        assert!(
            !written.contains(absent),
            "{absent} must not appear in a document that sets none of them"
        );
    }
}

/// A document written by 1.9.x — every layer kind, a clip, an effect, a
/// preset and a slot — re-serialised by this build, is the same bytes.
///
/// This is the 1.10.0 form of the promise above, and it is the test the D27
/// capture-map change leans on most: every unit enum variant became a struct
/// variant, every payload gained a flattened map, and none of it may move a
/// byte of an older document. All float inputs carry decimal points (the
/// serde_json float-formatting nuance the D27 spike measured), which a 1.9.x
/// build also wrote.
#[test]
fn a_document_from_1_9_x_re_serialises_to_the_same_bytes() {
    let json = r##"{
  "schemaVersion": 1,
  "id": "doc_01M2B2600ZF0GZZ00WKVZA0CC9",
  "version": 4,
  "name": "Flyer",
  "canvas": {
    "width": 400.0,
    "height": 300.0,
    "background": "#ffffff"
  },
  "assets": [
    {
      "id": "asset_01M2B260AABBCCDDEEFF009999",
      "path": "images/photo.png",
      "hash": "sha256:0000000000000000000000000000000000000000000000000000000000000000",
      "mediaType": "image/png",
      "width": 64,
      "height": 64
    },
    {
      "id": "asset_01M2B260AABBCCDDEEFF007777",
      "path": "art/banner.svg",
      "hash": "sha256:1111111111111111111111111111111111111111111111111111111111111111",
      "mediaType": "image/svg+xml"
    }
  ],
  "layers": [
    {
      "id": "layer_01M2B26021TE4Q3CJJR1X3Z8QS",
      "transform": {
        "x": 10.0,
        "y": 10.0,
        "width": 60.0,
        "height": 40.0,
        "rotation": 0.0
      },
      "opacity": 1.0,
      "visible": true,
      "locked": false,
      "protected": false,
      "readOnly": false,
      "blendMode": "normal",
      "effects": [
        {
          "type": "dropShadow",
          "dx": 0.0,
          "dy": 6.0,
          "blur": 12.0,
          "color": "#00000055"
        }
      ],
      "type": "shape",
      "shape": {
        "kind": "rect",
        "cornerRadius": 8.0
      },
      "fill": "#3366cc",
      "stroke": {
        "color": "#112233",
        "width": 2.0
      }
    },
    {
      "id": "layer_01M2B2606XQ374JGBSTHR4GTYF",
      "transform": {
        "x": 10.0,
        "y": 60.0,
        "width": 180.0,
        "height": 40.0,
        "rotation": 0.0
      },
      "opacity": 1.0,
      "visible": true,
      "locked": false,
      "protected": false,
      "readOnly": false,
      "blendMode": "normal",
      "effects": [],
      "type": "text",
      "text": "Legacy",
      "fontFamily": "Noto Sans",
      "fontSize": 48.0,
      "color": "#000000",
      "align": "left",
      "lineHeight": 1.2,
      "runs": []
    },
    {
      "id": "layer_01M2B260AABBCCDDEEFF001122",
      "transform": {
        "x": 200.0,
        "y": 60.0,
        "width": 120.0,
        "height": 120.0,
        "rotation": 0.0
      },
      "opacity": 1.0,
      "visible": true,
      "locked": false,
      "protected": false,
      "readOnly": false,
      "blendMode": "normal",
      "effects": [],
      "type": "image",
      "asset": "asset_01M2B260AABBCCDDEEFF009999",
      "fit": "cover"
    },
    {
      "id": "layer_01M2B260AABBCCDDEEFF003333",
      "transform": {
        "x": 0.0,
        "y": 0.0,
        "width": 400.0,
        "height": 300.0,
        "rotation": 0.0
      },
      "opacity": 1.0,
      "visible": true,
      "locked": false,
      "protected": false,
      "readOnly": false,
      "blendMode": "normal",
      "effects": [],
      "type": "svg",
      "asset": "asset_01M2B260AABBCCDDEEFF007777",
      "fit": "contain"
    },
    {
      "id": "layer_01M2B260AABBCCDDEEFF005555",
      "transform": {
        "x": 0.0,
        "y": 0.0,
        "width": 100.0,
        "height": 100.0,
        "rotation": 0.0
      },
      "opacity": 1.0,
      "visible": true,
      "locked": false,
      "protected": false,
      "readOnly": false,
      "blendMode": "normal",
      "effects": [],
      "type": "group",
      "children": [
        {
          "id": "layer_01M2B260AABBCCDDEEFF006666",
          "transform": {
            "x": 0.0,
            "y": 0.0,
            "width": 40.0,
            "height": 40.0,
            "rotation": 0.0
          },
          "opacity": 1.0,
          "visible": true,
          "locked": false,
          "protected": false,
          "readOnly": false,
          "blendMode": "normal",
          "effects": [],
          "type": "shape",
          "shape": {
            "kind": "line"
          }
        }
      ]
    },
    {
      "id": "layer_01M2B260AABBCCDDEEFF008888",
      "transform": {
        "x": 10.0,
        "y": 110.0,
        "width": 60.0,
        "height": 40.0,
        "rotation": 0.0
      },
      "opacity": 1.0,
      "visible": true,
      "locked": false,
      "protected": false,
      "readOnly": false,
      "blendMode": "normal",
      "effects": [],
      "clip": {
        "shape": "rect",
        "cornerRadius": 4.0
      },
      "type": "shape",
      "shape": {
        "kind": "ellipse"
      }
    }
  ],
  "presets": [
    {
      "name": "heading",
      "description": "The house headline",
      "properties": {
        "fontSize": 48.0,
        "opacity": 0.9
      }
    }
  ],
  "slots": [
    {
      "name": "headline",
      "layer": "layer_01M2B2606XQ374JGBSTHR4GTYF",
      "kind": "text",
      "required": true
    }
  ]
}
"##;

    let document: Document = serde_json::from_str(json).expect("a 1.9.x document parses");
    validate(&document).expect("and is still valid");

    // The same bytes `storage::save` writes: pretty JSON plus a final newline.
    let mut written = serde_json::to_string_pretty(&document).unwrap();
    written.push('\n');
    assert_eq!(
        written, json,
        "re-serialising a 1.9.x document must not change a byte"
    );
    for absent in [
        "dashArray",
        "lineCap",
        "lineJoin",
        "markerStart",
        "markerEnd",
        "\"kind\": \"path\"",
        "\"shape\": \"path\"",
    ] {
        assert!(
            !written.contains(absent),
            "{absent} must not appear in a document that sets none of them"
        );
    }
}
