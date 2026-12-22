//! Export formats, page sets, print geometry and variants over MCP.
//!
//! Each test drives the real `assemblash mcp` binary over a stdio pipe, the
//! same way `writes.rs` does. Nothing here reaches into the library to make
//! an export.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};

use assemblash_core::document::{Extras, TextAlign, TextLayer, Transform};
use assemblash_core::workspace::{ProjectId, Workspace};
use assemblash_core::{Color, Document, Layer, LayerId, SequentialIdSource, Slot, SlotKind};
use rmcp::model::CallToolRequestParams;
use rmcp::service::RunningService;
use rmcp::transport::TokioChildProcess;
use rmcp::{RoleClient, ServiceExt};
use serde_json::{json, Map, Value};

mod support;

use support::binary;

fn font_fixture() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf")
}

/// A workspace with the test font installed.
fn workspace(root: &Path) -> Workspace {
    let workspace = Workspace::open_or_create(root).unwrap();
    let mut store = assemblash_renderer::store::FontStore::open(workspace.fonts_dir()).unwrap();
    store
        .import_file(&font_fixture(), None, Some("OFL-1.1".into()))
        .unwrap();
    workspace
}

/// A project with one background colour and nothing else.
fn coloured(workspace: &Workspace, id: &str, colour: &str) -> PathBuf {
    let directory = workspace
        .create_project_dir(&ProjectId::new(id).unwrap())
        .unwrap();
    let mut document = Document::new(&mut SequentialIdSource::new(), 120.0, 80.0);
    document.canvas.background = Some(Color::new(colour));
    assemblash_core::storage::save(&document, &directory).unwrap();
    directory
}

/// Three visibly different pages, and a deck whose middle page comes from a
/// nested set.
fn three_page_deck(workspace: &Workspace) {
    coloured(workspace, "cover", "#c0392b");
    coloured(workspace, "inside", "#27ae60");
    coloured(workspace, "back", "#2980b9");
    let sets = workspace.page_sets_dir();
    std::fs::create_dir_all(&sets).unwrap();
    std::fs::write(
        sets.join("middle.json"),
        r#"{"pages":[{"project":"inside"}]}"#,
    )
    .unwrap();
    std::fs::write(
        sets.join("deck.json"),
        r#"{"pages":[{"project":"cover"},{"set":"middle"},{"project":"back"}]}"#,
    )
    .unwrap();
}

fn text_layer(id: &str, transform: Transform, body: &str) -> Layer {
    Layer::new(
        LayerId::new(id),
        transform,
        assemblash_core::LayerKind::Text(TextLayer {
            text: body.to_owned(),
            font_family: "Noto Sans".to_owned(),
            font_size: 24.0,
            color: Some(Color::new("#101820")),
            align: TextAlign::Left,
            line_height: 1.2,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: assemblash_core::FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: assemblash_core::VerticalAlign::Top,
            runs: Vec::new(),
            extra: Extras::new(),
        }),
    )
}

async fn connect(root: &Path) -> RunningService<RoleClient, ()> {
    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(root);
    ().serve(TokioChildProcess::new(command).unwrap())
        .await
        .expect("the server initialized")
}

fn call(name: &'static str, arguments: Value) -> CallToolRequestParams {
    let mut params = CallToolRequestParams::default();
    params.name = name.into();
    params.arguments = arguments.as_object().cloned().or_else(|| Some(Map::new()));
    params
}

fn structured(result: &rmcp::model::CallToolResult) -> Value {
    result
        .structured_content
        .clone()
        .unwrap_or_else(|| panic!("no structured content in {result:#?}"))
}

async fn export(client: &RunningService<RoleClient, ()>, arguments: Value) -> Value {
    structured(
        &client
            .call_tool(call("export_document", arguments))
            .await
            .unwrap(),
    )
}

fn decode_png(bytes: &[u8]) -> (u32, u32, Vec<u8>) {
    let decoder = png::Decoder::new(std::io::Cursor::new(bytes));
    let mut reader = decoder.read_info().unwrap();
    let mut buffer = vec![0; reader.output_buffer_size().unwrap()];
    let info = reader.next_frame(&mut buffer).unwrap();
    buffer.truncate(info.buffer_size());
    (info.width, info.height, buffer)
}

fn export_files(root: &Path, project: &str) -> Vec<String> {
    let Ok(entries) = std::fs::read_dir(root.join("projects").join(project).join("exports")) else {
        return Vec::new();
    };
    let mut names: Vec<String> = entries
        .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    names.sort();
    names
}

#[tokio::test]
async fn export_document_without_the_new_fields_is_the_png_export_it_always_was() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    let directory = coloured(&workspace, "poster", "#c0392b");
    let client = connect(&root).await;

    let exported = export(&client, json!({ "project": "poster" })).await;
    let mut keys: Vec<&String> = exported.as_object().unwrap().keys().collect();
    keys.sort();
    assert_eq!(
        keys,
        ["bytes", "hash", "height", "path", "replaced", "warnings", "width"]
    );
    assert_eq!(exported["path"], "exports/export.png");
    client.cancel().await.unwrap();

    let document = assemblash_core::Session::open_read_only(&directory)
        .unwrap()
        .document()
        .clone();
    let store = assemblash_renderer::store::FontStore::open(workspace.fonts_dir()).unwrap();
    let direct = assemblash_server::render::png_for(&document, &directory, &store, 1.0).unwrap();
    assert_eq!(
        std::fs::read(directory.join("exports/export.png")).unwrap(),
        direct.bytes
    );
}

#[tokio::test]
async fn export_document_writes_each_new_format() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    let directory = coloured(&workspace, "poster", "#c0392b");
    let client = connect(&root).await;

    for (format, file) in [
        ("pdf", "out.pdf"),
        ("jpeg", "out.jpg"),
        ("webp", "out.webp"),
        ("svg", "out.svg"),
    ] {
        let exported = export(
            &client,
            json!({ "project": "poster", "name": "out", "format": format }),
        )
        .await;
        assert_eq!(exported["path"], format!("exports/{file}"), "{format}");
        assert!(exported.get("pages").is_none(), "{exported}");
        let bytes = std::fs::read(directory.join("exports").join(file)).unwrap();
        assert_eq!(bytes.len(), exported["bytes"].as_u64().unwrap() as usize);
        match format {
            "pdf" => assert!(bytes.starts_with(b"%PDF-")),
            "jpeg" => assert!(bytes.starts_with(&[0xFF, 0xD8, 0xFF])),
            "webp" => {
                assert!(bytes.starts_with(b"RIFF"));
                assert_eq!(&bytes[8..12], b"WEBP");
            }
            _ => assert!(String::from_utf8_lossy(&bytes).contains("<svg")),
        }
    }

    // The overwrite rule holds for every extension.
    let again = client
        .call_tool(call(
            "export_document",
            json!({ "project": "poster", "name": "out", "format": "jpg" }),
        ))
        .await;
    assert!(format!("{again:?}").contains("exportExists"), "{again:?}");
    let replaced = export(
        &client,
        json!({ "project": "poster", "name": "out", "format": "jpg", "overwrite": true }),
    )
    .await;
    assert_eq!(replaced["replaced"], true);
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn export_document_refusals_are_typed_and_write_nothing() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    three_page_deck(&workspace);
    let client = connect(&root).await;

    for (arguments, code) in [
        (json!({ "format": "gif" }), "exportFormatNotSupported"),
        (
            json!({ "format": "webp", "quality": 80 }),
            "lossyWebpNotSupported",
        ),
        (
            json!({ "format": "jpeg", "quality": 101 }),
            "exportQualityOutOfRange",
        ),
        (json!({ "quality": 80 }), "exportQualityNotApplicable"),
        (json!({ "format": "webp", "print": true }), "printNeedsPdf"),
        (
            json!({ "format": "pdf", "pdfMode": "hybrid" }),
            "pdfModeNotSupported",
        ),
        (json!({ "pdfMode": "vector" }), "pdfModeNeedsPdf"),
        (
            json!({ "format": "png", "pdfMode": "raster" }),
            "pdfModeNeedsPdf",
        ),
        (
            json!({ "format": "pdf", "pageSize": "a5" }),
            "pageSizeNotSupported",
        ),
        (json!({ "pageSize": "a4" }), "pageSizeNeedsPdf"),
        (
            json!({ "format": "svg", "pageSize": "canvas" }),
            "pageSizeNeedsPdf",
        ),
        (
            json!({ "format": "pdf", "pages": "deck:0" }),
            "invalidPageSelection",
        ),
        (
            json!({ "format": "pdf", "pages": "deck:4" }),
            "invalidPageSelection",
        ),
        (json!({ "format": "png", "pages": "deck" }), "pagesNeedPdf"),
        (
            json!({ "format": "pdf", "pages": "nope" }),
            "pageSetNotFound",
        ),
    ] {
        let mut arguments = arguments;
        arguments["project"] = json!("cover");
        let refused = client
            .call_tool(call("export_document", arguments.clone()))
            .await;
        let text = format!("{refused:?}");
        assert!(text.contains(code), "{arguments}: {text}");
        if code == "lossyWebpNotSupported" {
            assert!(text.contains("lossless WebP"), "{text}");
            assert!(text.contains("jpeg"), "{text}");
        }
        for project in ["cover", "inside", "back"] {
            assert!(
                export_files(&root, project).is_empty(),
                "{arguments} wrote into {project}"
            );
        }
    }
    client.cancel().await.unwrap();
}

/// Rung exit test 2 over MCP, and the same PDF twice.
#[tokio::test]
async fn a_page_set_exports_to_one_pdf_of_the_png_pages_every_time_the_same() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    three_page_deck(&workspace);
    coloured(&workspace, "office", "#ffffff");
    let client = connect(&root).await;

    let mut runs = Vec::new();
    for run in ["deck-a", "deck-b"] {
        let exported = export(
            &client,
            json!({ "project": "office", "name": run, "format": "pdf", "pages": "deck" }),
        )
        .await;
        assert_eq!(exported["path"], format!("exports/{run}.pdf"));
        assert_eq!(exported["pages"], 3);
        runs.push(std::fs::read(root.join(format!("projects/office/exports/{run}.pdf"))).unwrap());
    }
    assert_eq!(runs[0], runs[1], "the same pages give the same bytes");

    let images = assemblash_export::pdf::extract_page_images(&runs[0]).unwrap();
    assert_eq!(images.len(), 3);
    for (page, project) in ["cover", "inside", "back"].iter().enumerate() {
        export(&client, json!({ "project": project, "name": "page" })).await;
        let png = std::fs::read(root.join(format!("projects/{project}/exports/page.png"))).unwrap();
        assert_eq!(images[page], decode_png(&png), "page {page}");
    }
    assert_ne!(images[0].2, images[1].2);
    assert_ne!(images[1].2, images[2].2);
    client.cancel().await.unwrap();
}

/// Rung exit test 4 over MCP.
#[tokio::test]
async fn print_gives_crop_marks_only_when_asked() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    let directory = coloured(&workspace, "poster", "#c0392b");
    let mut document = assemblash_core::storage::load(&directory).unwrap();
    document.canvas.bleed = Some(assemblash_core::Insets {
        top: 9.0,
        right: 9.0,
        bottom: 9.0,
        left: 9.0,
        extra: Extras::new(),
    });
    assemblash_core::storage::save(&document, &directory).unwrap();
    let client = connect(&root).await;

    export(
        &client,
        json!({ "project": "poster", "name": "marked", "format": "pdf", "print": true }),
    )
    .await;
    export(
        &client,
        json!({ "project": "poster", "name": "plain", "format": "pdf" }),
    )
    .await;
    client.cancel().await.unwrap();

    let marked = std::fs::read(directory.join("exports/marked.pdf")).unwrap();
    let streams = assemblash_export::pdf::page_content_streams(&marked).unwrap();
    assert!(streams[0].contains(" l S"), "{}", streams[0]);
    let boxes = assemblash_export::pdf::page_dictionaries(&marked).unwrap();
    assert!(boxes[0].contains("/TrimBox") && boxes[0].contains("/BleedBox"));

    let plain = std::fs::read(directory.join("exports/plain.pdf")).unwrap();
    let streams = assemblash_export::pdf::page_content_streams(&plain).unwrap();
    assert!(!streams[0].contains(" l S"), "{}", streams[0]);
}

#[tokio::test]
async fn every_format_reports_content_outside_margins() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    let directory = workspace
        .create_project_dir(&ProjectId::new("print").unwrap())
        .unwrap();
    let mut document = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    document.canvas.margins = Some(assemblash_core::Insets {
        top: 20.0,
        right: 20.0,
        bottom: 20.0,
        left: 20.0,
        extra: Extras::new(),
    });
    document.layers.push(text_layer(
        "layer_across",
        Transform::new(8.0, 40.0, 300.0, 60.0),
        "Across the margin",
    ));
    assemblash_core::storage::save(&document, &directory).unwrap();
    let client = connect(&root).await;

    let png = export(&client, json!({ "project": "print", "name": "png" })).await;
    let expected = png["warnings"].clone();
    assert!(
        expected.as_array().unwrap().iter().any(|warning| {
            warning["code"] == "contentOutsideMargins" && warning["layerId"] == "layer_across"
        }),
        "{expected}"
    );
    for format in ["pdf", "jpeg", "webp"] {
        let exported = export(
            &client,
            json!({ "project": "print", "name": format, "format": format }),
        )
        .await;
        assert_eq!(exported["warnings"], expected, "{format}");
    }
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn render_variants_as_a_pdf_is_one_page_each_in_order() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    let directory = workspace
        .create_project_dir(&ProjectId::new("flyer").unwrap())
        .unwrap();
    let mut document = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    document.canvas.background = Some(Color::new("#ffffff"));
    document.layers.push(text_layer(
        "layer_headline",
        Transform::new(10.0, 10.0, 380.0, 80.0),
        "placeholder",
    ));
    document.slots = vec![Slot {
        name: "headline".to_owned(),
        layer: LayerId::new("layer_headline"),
        kind: SlotKind::Text,
        description: None,
        required: true,
        extra: Extras::new(),
    }];
    assemblash_core::storage::save(&document, &directory).unwrap();
    let client = connect(&root).await;

    let variants = json!([
        { "name": "one", "values": { "headline": "First" } },
        { "name": "two", "values": { "headline": "Second" } }
    ]);
    let pngs = structured(
        &client
            .call_tool(call(
                "render_variants",
                json!({ "project": "flyer", "variants": variants }),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(pngs["variants"][0]["path"], "exports/one.png");
    assert!(pngs["variants"][0].get("page").is_none());

    let pdf = structured(
        &client
            .call_tool(call(
                "render_variants",
                json!({ "project": "flyer", "variants": variants, "format": "pdf" }),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(pdf["variants"][1]["path"], "exports/variants.pdf");
    assert_eq!(pdf["variants"][1]["page"], 2);

    // Vector mode + A4 on render_variants preserves raster default above and
    // embeds searchable font subset once across both variant pages.
    let vec_pdf = structured(
        &client
            .call_tool(call(
                "render_variants",
                json!({
                    "project": "flyer",
                    "variants": variants,
                    "format": "pdf",
                    "name": "variants-vec",
                    "pdfMode": "vector",
                    "pageSize": "a4"
                }),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(vec_pdf["variants"][0]["path"], "exports/variants-vec.pdf");
    assert_eq!(vec_pdf["variants"][1]["page"], 2);
    let vec_bytes = std::fs::read(directory.join("exports/variants-vec.pdf")).unwrap();
    assert!(vec_bytes.starts_with(b"%PDF-1.7"));
    assert_eq!(
        vec_bytes
            .windows(b"/FontFile2".len())
            .filter(|w| *w == b"/FontFile2")
            .count(),
        1
    );

    // Refused pdfMode without format pdf on render_variants writes nothing.
    let refused = client
        .call_tool(call(
            "render_variants",
            json!({
                "project": "flyer",
                "variants": variants,
                "pdfMode": "vector"
            }),
        ))
        .await;
    assert!(format!("{refused:?}").contains("pdfModeNeedsPdf"));
    client.cancel().await.unwrap();

    let bytes = std::fs::read(directory.join("exports/variants.pdf")).unwrap();
    let images = assemblash_export::pdf::extract_page_images(&bytes).unwrap();
    assert_eq!(images.len(), 2);
    for (index, name) in ["one", "two"].iter().enumerate() {
        let png = std::fs::read(directory.join(format!("exports/{name}.png"))).unwrap();
        assert_eq!(images[index], decode_png(&png), "{name}");
    }
}

#[tokio::test]
async fn export_document_vector_pdf_reports_fallback_warnings_and_supports_pages_and_page_size() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);

    let dir = workspace
        .create_project_dir(&ProjectId::new("card").unwrap())
        .unwrap();
    let mut doc = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    doc.canvas.background = Some(Color::new("#ffffff"));
    let mut shadow_rect = Layer::new(
        LayerId::new("layer_shadow"),
        Transform::new(16.0, 16.0, 120.0, 60.0),
        assemblash_core::LayerKind::Shape(assemblash_core::document::ShapeLayer {
            shape: assemblash_core::document::ShapeKind::Rect {
                corner_radius: 4.0,
                extra: Extras::new(),
            },
            fill: Some(Color::new("#2563eb")),
            stroke: None,
            extra: Extras::new(),
        }),
    );
    shadow_rect
        .effects
        .push(assemblash_core::document::Effect::DropShadow {
            dx: 0.0,
            dy: 4.0,
            blur: 6.0,
            color: Color::new("#00000044"),
            extra: Extras::new(),
        });
    doc.layers.push(shadow_rect);
    doc.layers.push(text_layer(
        "layer_title",
        Transform::new(160.0, 20.0, 200.0, 60.0),
        "Searchable",
    ));
    assemblash_core::storage::save(&doc, &dir).unwrap();

    let client = connect(&root).await;
    let out = export(
        &client,
        json!({
            "project": "card",
            "name": "card-vec",
            "format": "pdf",
            "pdfMode": "vector",
            "pageSize": "letter"
        }),
    )
    .await;
    assert_eq!(out["path"], "exports/card-vec.pdf");
    let warnings = out["warnings"].as_array().unwrap();
    assert_eq!(warnings.len(), 1, "{warnings:?}");
    assert_eq!(warnings[0]["code"], "pdfVectorFallback");
    assert_eq!(warnings[0]["layerId"], "layer_shadow");
    assert!(warnings[0]["message"]
        .as_str()
        .unwrap()
        .contains("drop shadow"));

    let bytes = std::fs::read(dir.join("exports/card-vec.pdf")).unwrap();
    assert!(bytes.starts_with(b"%PDF-1.7"));
    // 400x200 landscape Letter -> 792 x 612 pt.
    let text = String::from_utf8_lossy(&bytes);
    assert!(text.contains("/MediaBox[0 0 792 612]"), "{text}");

    client.cancel().await.unwrap();
}

#[tokio::test]
async fn render_variants_vector_pdf_reports_the_fallback_warnings_of_each_page() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    let directory = workspace
        .create_project_dir(&ProjectId::new("shadowed").unwrap())
        .unwrap();
    let mut document = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    document.canvas.background = Some(Color::new("#ffffff"));
    let mut shadow_rect = Layer::new(
        LayerId::new("layer_shadow"),
        Transform::new(16.0, 16.0, 120.0, 60.0),
        assemblash_core::LayerKind::Shape(assemblash_core::document::ShapeLayer {
            shape: assemblash_core::document::ShapeKind::Rect {
                corner_radius: 4.0,
                extra: Extras::new(),
            },
            fill: Some(Color::new("#2563eb")),
            stroke: None,
            extra: Extras::new(),
        }),
    );
    shadow_rect
        .effects
        .push(assemblash_core::document::Effect::DropShadow {
            dx: 0.0,
            dy: 4.0,
            blur: 6.0,
            color: Color::new("#00000044"),
            extra: Extras::new(),
        });
    document.layers.push(shadow_rect);
    document.layers.push(text_layer(
        "layer_headline",
        Transform::new(160.0, 20.0, 200.0, 60.0),
        "placeholder",
    ));
    document.slots = vec![Slot {
        name: "headline".to_owned(),
        layer: LayerId::new("layer_headline"),
        kind: SlotKind::Text,
        description: None,
        required: true,
        extra: Extras::new(),
    }];
    assemblash_core::storage::save(&document, &directory).unwrap();
    let client = connect(&root).await;
    let variants = json!([
        { "name": "one", "values": { "headline": "First" } },
        { "name": "two", "values": { "headline": "Second" } }
    ]);
    let call_variants = |extra: Value| {
        let mut args = json!({ "project": "shadowed", "variants": variants.clone() });
        args.as_object_mut()
            .unwrap()
            .extend(extra.as_object().unwrap().clone());
        client.call_tool(call("render_variants", args))
    };

    // Vector mode: one warning for each page, in page order.
    let vector = structured(
        &call_variants(json!({ "format": "pdf", "pdfMode": "vector", "name": "vec" }))
            .await
            .unwrap(),
    );
    let warnings = vector["warnings"].as_array().unwrap();
    assert_eq!(warnings.len(), 2, "{warnings:?}");
    for (index, warning) in warnings.iter().enumerate() {
        assert_eq!(warning["code"], "pdfVectorFallback");
        assert_eq!(warning["layerId"], "layer_shadow");
        let message = warning["message"].as_str().unwrap();
        assert!(message.starts_with(&format!("page {}, layer", index + 1)));
        assert!(message.contains("drop shadow"), "{message}");
    }

    // Raster PDF and PNG batches keep the response they always had.
    let raster = structured(&call_variants(json!({ "format": "pdf" })).await.unwrap());
    assert!(raster.get("warnings").is_none(), "{raster}");
    let png = structured(&call_variants(json!({})).await.unwrap());
    assert!(png.get("warnings").is_none(), "{png}");
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn export_document_takes_a_page_selection_and_keeps_the_files_of_a_refused_one() {
    use assemblash_core::history::{Actor, ActorKind};
    use assemblash_core::ids::UlidIdSource;
    use assemblash_core::pages::ProjectPages;

    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    let directory = coloured(&workspace, "deck", "#c0392b");
    let actor = Actor::named(ActorKind::Human, "test");
    let mut pages = ProjectPages::open(&directory, None).unwrap();
    for at in 1..3 {
        pages
            .insert_blank(at, 120.0, 80.0, &actor, None, &mut UlidIdSource)
            .unwrap();
    }
    let ids: Vec<String> = pages
        .pages()
        .iter()
        .map(|page| page.as_str().to_owned())
        .collect();
    drop(pages);
    let client = connect(&root).await;
    let read = |file: &str| std::fs::read(directory.join("exports").join(file)).unwrap();

    let two = export(
        &client,
        json!({ "project": "deck", "name": "two", "format": "pdf", "pageNumbers": "3,1" }),
    )
    .await;
    assert_eq!(two["pages"], 2);
    assert_eq!(two["pageIds"], json!([ids[0], ids[2]]));
    assert!(String::from_utf8_lossy(&read("two.pdf")).contains("/Count 2"));

    let files = export(
        &client,
        json!({ "project": "deck", "name": "card", "pageIds": [ids[2], ids[0]],
            "expectedPages": ids, "separateFiles": true }),
    )
    .await;
    assert_eq!(files["files"][0]["path"], "exports/card-1.png");
    assert_eq!(files["files"][1]["path"], "exports/card-3.png");
    assert_eq!(files["replaced"], false);
    export(&client, json!({ "project": "deck", "name": "plain" })).await;
    assert_eq!(read("card-1.png"), read("plain.png"));

    // A name that exists stops the whole export, also when only one file of
    // the selection has it.
    let before = export_files(&root, "deck");
    let old = read("card-3.png");
    for (arguments, code) in [
        (
            json!({ "name": "card", "pageNumbers": "2-3", "separateFiles": true }),
            "exportExists",
        ),
        (
            json!({ "name": "new", "pageNumbers": "4" }),
            "invalidPageSelection",
        ),
        (
            json!({ "name": "new", "pageNumbers": "1-2" }),
            "pagesNeedPdf",
        ),
        (
            json!({ "name": "new", "expectedPages": [ids[0]] }),
            "pageListChanged",
        ),
        (
            json!({ "name": "new", "pageIds": ["doc_UNKNOWN"] }),
            "noSuchPage",
        ),
    ] {
        let mut arguments = arguments;
        arguments["project"] = json!("deck");
        let refused = client
            .call_tool(call("export_document", arguments.clone()))
            .await;
        assert!(
            format!("{refused:?}").contains(code),
            "{arguments}: {refused:?}"
        );
        assert_eq!(export_files(&root, "deck"), before, "{arguments}");
    }
    assert_eq!(read("card-3.png"), old);
    let replaced = export(
        &client,
        json!({ "project": "deck", "name": "card", "pageNumbers": "2-3", "separateFiles": true, "overwrite": true }),
    )
    .await;
    assert_eq!(replaced["replaced"], true);
    client.cancel().await.unwrap();
}

/// The folder of the exports leads out of the project, a file does, and a
/// page is damaged. No answer names a path of the machine.
#[cfg(unix)]
#[tokio::test]
async fn export_document_stays_in_the_project_and_names_no_path_of_the_machine() {
    use assemblash_core::history::{Actor, ActorKind};
    use assemblash_core::ids::UlidIdSource;
    use assemblash_core::pages::ProjectPages;

    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let workspace = workspace(&root);
    three_page_deck(&workspace);
    let directory = coloured(&workspace, "deck", "#c0392b");
    let actor = Actor::named(ActorKind::Human, "test");
    let mut pages = ProjectPages::open(&directory, None).unwrap();
    let second = pages
        .insert_blank(1, 120.0, 80.0, &actor, None, &mut UlidIdSource)
        .unwrap();
    drop(pages);
    let outside = scratch.path().join("outside");
    std::fs::create_dir(&outside).unwrap();
    std::fs::write(outside.join("secret"), b"secret").unwrap();
    let exports = directory.join("exports");
    let client = connect(&root).await;
    let refusal = async |arguments: Value, code: &str| {
        let mut arguments = arguments;
        arguments["project"] = json!("deck");
        arguments["overwrite"] = json!(true);
        let refused = client
            .call_tool(call("export_document", arguments.clone()))
            .await;
        let text = format!("{refused:?}");
        assert!(text.contains(code), "{arguments}: {text}");
        assert!(
            !text.contains(scratch.path().to_str().unwrap()),
            "{arguments}: {text}"
        );
        assert_eq!(std::fs::read(outside.join("secret")).unwrap(), b"secret");
        assert_eq!(
            std::fs::read_dir(&outside).unwrap().count(),
            1,
            "{arguments}"
        );
        text
    };
    let requests = [
        json!({ "name": "a" }),
        json!({ "name": "a", "format": "pdf" }),
        json!({ "name": "a", "format": "pdf", "pages": "deck" }),
        json!({ "name": "a", "pageNumbers": "1" }),
        json!({ "name": "a", "separateFiles": true }),
    ];
    std::os::unix::fs::symlink(&outside, &exports).unwrap();
    for request in &requests {
        refusal(request.clone(), "exportOutsideProject").await;
    }
    std::fs::remove_file(&exports).unwrap();
    std::fs::create_dir(&exports).unwrap();
    for name in ["a.png", "a.pdf", "a-2.png"] {
        std::os::unix::fs::symlink(outside.join("secret"), exports.join(name)).unwrap();
    }
    for request in &requests {
        refusal(request.clone(), "exportOutsideProject").await;
    }

    let page = format!("pages/{}/document.json", second.as_str());
    std::fs::write(directory.join(&page), "{ not json").unwrap();
    let text = refusal(json!({ "name": "b", "pageNumbers": "2" }), &page).await;
    assert!(text.contains("deck"), "{text}");
    std::fs::write(root.join("projects/cover/document.json"), "{ not json").unwrap();
    let list = client
        .call_tool(call("list_projects", json!({})))
        .await
        .unwrap();
    let list = structured(&list).to_string();
    assert!(list.contains("cover"), "{list}");
    assert!(!list.contains(scratch.path().to_str().unwrap()), "{list}");
    client.cancel().await.unwrap();
}
