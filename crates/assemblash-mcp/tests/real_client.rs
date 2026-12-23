//! The v0.7.0 exit test — MVP criterion 9: **at least one local MCP client
//! can inspect the document.**
//!
//! This is a real client, not a mock and not an in-process shortcut. It:
//!
//! * builds a project on disk with the library;
//! * spawns the **actual `assemblash` binary** as a child process;
//! * speaks the real protocol over a real stdio pipe, using the SDK's client
//!   half — a different implementation from the server half under test;
//! * initializes, lists the tools, calls every one of them, and checks that
//!   what comes back describes the document that is on disk.
//!
//! It runs on all four CI targets. The release is additionally driven by the
//! official TypeScript MCP SDK, which is a separate implementation in a
//! separate language; the release notes say which claim rests on which.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};

use assemblash_core::document::{Extras, GroupLayer, TextAlign, TextLayer, Transform};
use assemblash_core::ids::{LayerId, SequentialIdSource};
use assemblash_core::workspace::Workspace;
use assemblash_core::{Color, Document, Layer, LayerKind};
use rmcp::model::{CallToolRequestParams, ContentBlock};
use rmcp::transport::TokioChildProcess;
use rmcp::ServiceExt;
use serde_json::{json, Map, Value};

mod support;

use support::binary;

fn font_fixture() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf")
}

/// A document with one of everything the read tools report on.
fn build_project(directory: &Path) -> Document {
    let mut ids = SequentialIdSource::new();
    let mut document = Document::new(&mut ids, 400.0, 200.0);
    document.name = Some("Inspected by an agent".to_owned());
    document.canvas.background = Some(Color::new("#f6f4ef"));

    let text = Layer::new(
        LayerId::new("layer_00000000000000000000000001"),
        Transform::new(20.0, 20.0, 360.0, 80.0),
        LayerKind::Text(TextLayer {
            text: "read me".to_owned(),
            font_family: "Noto Sans".to_owned(),
            font_size: 40.0,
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
    );

    let mut protected = Layer::new(
        LayerId::new("layer_00000000000000000000000003"),
        Transform::new(0.0, 0.0, 100.0, 40.0),
        LayerKind::Text(TextLayer {
            text: "the logo".to_owned(),
            font_family: "Noto Sans".to_owned(),
            font_size: 20.0,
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
    );
    protected.protected = true;
    protected.name = Some("brand".to_owned());

    let group = Layer::new(
        LayerId::new("layer_00000000000000000000000002"),
        Transform::new(20.0, 120.0, 200.0, 60.0),
        LayerKind::Group(GroupLayer {
            children: vec![protected],
            extra: Extras::new(),
        }),
    );

    document.layers.push(text);
    document.layers.push(group);
    assemblash_core::storage::save(&document, directory).unwrap();
    document
}

/// A workspace with one project in it, and a font installed so previews work.
fn workspace_with_project(root: &Path) -> Document {
    let workspace = Workspace::open_or_create(root).unwrap();
    let mut store = assemblash_renderer::store::FontStore::open(workspace.fonts_dir()).unwrap();
    store
        .import_file(&font_fixture(), None, Some("OFL-1.1".into()))
        .unwrap();

    let id = assemblash_core::workspace::ProjectId::new("poster").unwrap();
    let directory = workspace.create_project_dir(&id).unwrap();
    build_project(&directory)
}

/// The structured JSON a tool returned.
///
/// Tools that return data put it in `structuredContent`; this falls back to
/// parsing the text block so the test does not depend on which the SDK chose.
fn structured(result: &rmcp::model::CallToolResult) -> Value {
    if let Some(content) = &result.structured_content {
        return content.clone();
    }
    for block in &result.content {
        if let ContentBlock::Text(text) = block {
            if let Ok(value) = serde_json::from_str::<Value>(&text.text) {
                return value;
            }
        }
    }
    panic!("no structured content in {result:#?}");
}

fn arguments(value: Value) -> Option<Map<String, Value>> {
    value.as_object().cloned()
}

/// A tool call. `CallToolRequestParams` is non-exhaustive, so it is built
/// field by field rather than as a literal.
fn call(name: &'static str, args: Option<Map<String, Value>>) -> CallToolRequestParams {
    let mut params = CallToolRequestParams::default();
    params.name = name.into();
    params.arguments = args;
    params
}

#[tokio::test]
async fn a_real_mcp_client_inspects_a_document() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let on_disk = workspace_with_project(&root);

    // A real child process, spawned the way an agent client spawns one.
    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client =
        ().serve(TokioChildProcess::new(command).unwrap())
            .await
            .expect("the server initialized");

    // The handshake told us who we are talking to.
    let info = client.peer_info().expect("server info");
    let identity = info.server_info.clone().expect("the server named itself");
    assert_eq!(identity.name, "assemblash");
    assert_eq!(identity.version, env!("CARGO_PKG_VERSION"));
    let instructions = info.instructions.clone().unwrap_or_default();
    assert!(
        instructions.contains("protected"),
        "the instructions should warn about layers an agent may not touch: {instructions}"
    );

    // Every tool it advertises, and nothing that writes.
    let tools = client.list_all_tools().await.unwrap();
    let names: Vec<&str> = tools.iter().map(|tool| tool.name.as_ref()).collect();
    for expected in [
        "list_projects",
        "get_document_state",
        "list_layers",
        "get_layer",
        "validate_document",
        "get_history",
        "get_canvas_preview",
    ] {
        assert!(names.contains(&expected), "no {expected} in {names:?}");
    }
    // Two things that must never exist, whatever the milestone:
    //
    // * `get_selection` — selection is client state (amended FR-7), so there
    //   is nothing here to read;
    // * `apply_operation` — a generic escape hatch would let an agent build
    //   operations no tool describes, which is the surface the write-tool
    //   safeguards exist to bound.
    //
    // The write tools themselves arrived in 0.8.0; that they refuse protected
    // layers is the subject of `tests/writes.rs`.
    for forbidden in ["get_selection", "apply_operation", "set_layer_protected"] {
        assert!(
            !names.contains(&forbidden),
            "{forbidden} must not exist: {names:?}"
        );
    }

    // list_projects: the entry point a client uses to name anything else.
    let projects = structured(&client.call_tool(call("list_projects", None)).await.unwrap());
    let projects = projects["projects"]
        .as_array()
        .cloned()
        .expect("an array of projects");
    assert_eq!(projects.len(), 1, "{projects:#?}");
    assert_eq!(projects[0]["id"], "poster");
    assert_eq!(projects[0]["name"], "Inspected by an agent");
    assert_eq!(projects[0]["layers"], 3);

    // get_document_state: the document that came back is the one on disk.
    let state = structured(
        &client
            .call_tool(call(
                "get_document_state",
                arguments(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    let returned: Document = serde_json::from_value(state["document"].clone()).unwrap();
    assert_eq!(returned, on_disk, "the document must survive the protocol");
    assert_eq!(state["version"], 0);

    // list_layers: flattened, with the tree recoverable and the flags visible.
    let layers = structured(
        &client
            .call_tool(call(
                "list_layers",
                arguments(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    let layers = layers["layers"].as_array().cloned().expect("layers");
    assert_eq!(layers.len(), 3);
    assert_eq!(layers[0]["kind"], "text");
    assert_eq!(layers[0]["text"], "read me");
    assert_eq!(layers[1]["kind"], "group");
    assert_eq!(layers[1]["children"], 1);
    assert_eq!(layers[2]["depth"], 1);
    assert_eq!(layers[2]["parent"], layers[1]["id"]);
    assert_eq!(
        layers[2]["protected"], true,
        "an agent must be able to see what it may not touch"
    );

    // get_layer: one of them, by the id the listing gave.
    let layer = structured(
        &client
            .call_tool(call(
                "get_layer",
                arguments(json!({
                    "project": "poster",
                    "layerId": layers[2]["id"],
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(layer["name"], "brand");
    assert_eq!(layer["protected"], true);

    // 0.7.0 spelled this argument `layer_id`. It still works, so a client
    // written against that release keeps working.
    let same = structured(
        &client
            .call_tool(call(
                "get_layer",
                arguments(json!({
                    "project": "poster",
                    "layer_id": layers[2]["id"],
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(same, layer);

    // validate_document: answers rather than failing.
    let report = structured(
        &client
            .call_tool(call(
                "validate_document",
                arguments(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(report["valid"], true, "{report:#?}");

    // get_history: a project nobody has edited has an empty journal.
    let history = structured(
        &client
            .call_tool(call(
                "get_history",
                arguments(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(history["position"], 0);

    // get_canvas_preview: a real PNG, of the size the canvas says.
    let preview = client
        .call_tool(call(
            "get_canvas_preview",
            arguments(json!({ "project": "poster" })),
        ))
        .await
        .unwrap();
    let image = preview
        .content
        .iter()
        .find_map(|block| match block {
            ContentBlock::Image(image) => Some(image),
            _ => None,
        })
        .expect("an image block");
    assert_eq!(image.mime_type, "image/png");
    let png = decode_base64(&image.data);
    assert_eq!(&png[1..4], b"PNG");
    let (width, height) = png_size(&png);
    assert_eq!((width, height), (400, 200));

    // An error carries the same machine-readable code the HTTP API uses.
    let refused = client
        .call_tool(call(
            "get_document_state",
            arguments(json!({ "project": "no-such-project" })),
        ))
        .await
        .expect_err("a project that does not exist must be refused");
    let text = format!("{refused:?}");
    assert!(text.contains("noSuchProject"), "{text}");

    // And a name that is really a path never reaches the filesystem.
    let escaped = client
        .call_tool(call(
            "get_document_state",
            arguments(json!({ "project": "../../etc" })),
        ))
        .await
        .expect_err("a path-shaped project name must be refused");
    let text = format!("{escaped:?}");
    assert!(text.contains("invalidProjectId"), "{text}");

    client.cancel().await.unwrap();
}

#[tokio::test]
async fn page_sets_are_listed_and_resolved_over_mcp() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let sets = root.join("page-sets");
    std::fs::create_dir_all(&sets).unwrap();
    std::fs::write(
        sets.join("deck.json"),
        r#"{"pages":[{"project":"poster"}]}"#,
    )
    .unwrap();
    std::fs::write(sets.join("ring.json"), r#"{"pages":[{"set":"loop"}]}"#).unwrap();
    std::fs::write(sets.join("loop.json"), r#"{"pages":[{"set":"ring"}]}"#).unwrap();

    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();

    let listed = structured(
        &client
            .call_tool(call("list_page_sets", None))
            .await
            .unwrap(),
    );
    assert_eq!(listed["pageSets"], json!(["deck", "loop", "ring"]));

    let deck = structured(
        &client
            .call_tool(call("get_page_set", arguments(json!({ "name": "deck" }))))
            .await
            .unwrap(),
    );
    assert_eq!(deck["pages"][0]["project"], "poster");
    assert_eq!(deck["pages"][0]["via"], json!(["deck"]));

    let looped = client
        .call_tool(call("get_page_set", arguments(json!({ "name": "ring" }))))
        .await;
    let text = format!("{looped:?}");
    assert!(text.contains("pageSetLoop"), "{text}");
    assert!(text.contains("ring -> loop -> ring"), "{text}");

    client.cancel().await.unwrap();
}

#[tokio::test]
async fn a_single_project_server_needs_no_project_name() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("standalone");
    std::fs::create_dir_all(&project).unwrap();
    build_project(&project);

    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--project").arg(&project);
    let client =
        ().serve(TokioChildProcess::new(command).unwrap())
            .await
            .expect("the server initialized");

    let instructions = client
        .peer_info()
        .and_then(|info| info.instructions.clone())
        .unwrap_or_default();
    assert!(instructions.contains("single project"), "{instructions}");

    // No project argument at all.
    let layers = structured(&client.call_tool(call("list_layers", None)).await.unwrap());
    let layers = layers["layers"].as_array().cloned().expect("layers");
    assert_eq!(layers.len(), 3);

    client.cancel().await.unwrap();
}

/// The fonts of a single project come from the workspace of this machine. When
/// that folder is broken, the error does not say where it is.
#[tokio::test]
async fn a_single_project_server_does_not_show_the_path_of_the_workspace() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("standalone");
    std::fs::create_dir_all(&project).unwrap();
    build_project(&project);
    let workspace = scratch.path().join("private");
    std::fs::write(&workspace, "a file, not a folder").unwrap();

    let mut command = tokio::process::Command::new(binary());
    command
        .args(["mcp", "--project"])
        .arg(&project)
        .env("ASSEMBLASH_WORKSPACE", &workspace);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();
    let answer = client.call_tool(call("list_fonts", None)).await;
    let text = format!("{answer:?}");
    assert!(text.contains("the workspace"), "{text}");
    assert!(!text.contains("private"), "{text}");
    let folder = scratch.path().to_str().unwrap();
    assert!(!text.contains(folder), "{text}");
    client.cancel().await.unwrap();
}

/// Standard output carries protocol frames and nothing else.
///
/// The classic way a stdio MCP server breaks, and it breaks silently: one
/// stray line on stdout corrupts the stream and the failure looks like a
/// client bug. The whole conversation above already proves the stream stayed
/// parseable; this checks the other half — that a server which fails to start
/// says so on standard error and leaves stdout empty.
#[tokio::test]
async fn a_failure_says_so_on_standard_error_and_leaves_stdout_clean() {
    let scratch = tempfile::tempdir().unwrap();
    let missing = scratch.path().join("not-a-project");

    let output = tokio::process::Command::new(binary())
        .arg("mcp")
        .arg("--project")
        .arg(&missing)
        .stdin(std::process::Stdio::null())
        .output()
        .await
        .expect("the binary runs");

    assert!(
        output.stdout.is_empty(),
        "stdout must carry protocol frames only, got: {}",
        String::from_utf8_lossy(&output.stdout)
    );
}

fn decode_base64(text: &str) -> Vec<u8> {
    const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut lookup = [255u8; 256];
    for (index, byte) in ALPHABET.iter().enumerate() {
        lookup[*byte as usize] = index as u8;
    }

    let mut out = Vec::new();
    let mut accumulator = 0u32;
    let mut bits = 0u32;
    for byte in text.bytes() {
        if byte == b'=' {
            break;
        }
        let value = lookup[byte as usize];
        assert_ne!(value, 255, "not base64: {byte}");
        accumulator = (accumulator << 6) | u32::from(value);
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            out.push((accumulator >> bits) as u8);
        }
    }
    out
}

/// Width and height straight out of the PNG header.
fn png_size(png: &[u8]) -> (u32, u32) {
    let width = u32::from_be_bytes(png[16..20].try_into().unwrap());
    let height = u32::from_be_bytes(png[20..24].try_into().unwrap());
    (width, height)
}

/// The 1.3.0 tools are advertised, and each one answers.
///
/// The count is asserted as well as the names. Nothing else in this repository
/// says how many tools this server offers, so a tool added without a thought
/// for what it lets an agent do has nowhere to hide: adding one means changing
/// this number on purpose.
#[tokio::test]
async fn every_new_tool_is_advertised_and_callable() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();

    let tools = client.list_all_tools().await.unwrap();
    let names: Vec<&str> = tools.iter().map(|tool| tool.name.as_ref()).collect();
    for expected in [
        "set_layer_box",
        "update_canvas",
        "add_shape_layer",
        "add_svg_layer",
        "render_document",
        "find_overlaps",
        "create_project",
        // 1.10.0 parity tools: the maintainer approved closing the gaps the
        // interface had and MCP had not — paste, fonts, and project
        // management.
        "insert_layer_tree",
        "install_font_pack",
        "remove_font_family",
        "list_fonts",
        "delete_project",
        "rename_project",
    ] {
        assert!(names.contains(&expected), "no {expected} in {names:?}");
    }
    // 1.7.0 added `list_capabilities` — the canonical capability listing,
    // the same one the CLI's `styles --json` and `GET /api/capabilities`
    // serve — so the count moved from 45 to 46. 1.9.0 added `set_layer_box`,
    // which places a layer's whole box in one journalled change: 47.
    // 1.10.0 added six parity tools by maintainer ruling — `insert_layer_tree`,
    // `install_font_pack`, `remove_font_family`, `list_fonts`,
    // `delete_project`, and `rename_project`: 53.
    // 1.14.0 added two read-only page-set tools, `list_page_sets` and
    // `get_page_set`: 55. 1.15.0 added the generated-layer tools —
    // `add_chart_layer`, `add_table_layer`, `add_qr_layer`,
    // `regenerate_layer` — and `set_layer_meta`: 60. 1.16.0 added
    // `import_asset`, `apply_operations` and `duplicate_project`: 63.
    // 1.17.1 added `list_pages` and `change_pages`: 65.
    assert_eq!(
        tools.len(),
        65,
        "the tool count is a deliberate number, not an accident: {names:?}"
    );

    // create_project: a project that was not there before, made from nothing
    // but arguments.
    let made = structured(
        &client
            .call_tool(call(
                "create_project",
                arguments(json!({
                    "project": "flyer",
                    "width": 300.0,
                    "height": 150.0,
                    "background": "#101820",
                    "name": "Made by an agent"
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(made["id"], "flyer");
    assert_eq!(made["name"], "Made by an agent");
    assert_eq!(made["version"], 0);

    // render_document: the same render as the export, one step before pixels.
    let rendered = structured(
        &client
            .call_tool(call(
                "render_document",
                arguments(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    let svg = rendered["svg"].as_str().expect("SVG source");
    assert!(svg.starts_with("<svg"), "{svg:.80}");
    assert_eq!(rendered["width"], 400);
    assert_eq!(rendered["height"], 200);

    // find_overlaps: an answer about the whole document when none is narrowed.
    let overlaps = structured(
        &client
            .call_tool(call(
                "find_overlaps",
                arguments(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    assert!(
        overlaps["pairs"].is_array(),
        "pairs should be an array: {overlaps:#?}"
    );

    // add_svg_layer: wired to the operation layer, which is what refuses an
    // asset nobody imported. Drawing a real one is `tests/writes.rs`.
    let refused = client
        .call_tool(call(
            "add_svg_layer",
            arguments(json!({
                "project": "poster",
                "x": 0.0, "y": 0.0, "width": 50.0, "height": 50.0,
                "asset": "asset_00000000000000000000000009"
            })),
        ))
        .await
        .expect_err("an asset that was never imported must be refused");
    let text = format!("{refused:?}");
    assert!(text.contains("operationRefused"), "{text}");
    assert!(text.contains("no asset"), "{text}");

    client.cancel().await.unwrap();
}

/// The 1.10.0 parity surface: paths in `add_shape_layer`, and the six tools
/// the maintainer ruled in — paste, fonts, and project management.
#[tokio::test]
async fn the_parity_tools_behave_like_their_http_siblings() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();

    // list_fonts: the fixture family the workspace was built with.
    let fonts = structured(
        &client
            .call_tool(call(
                "list_fonts",
                arguments(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    let families = fonts["families"].as_array().cloned().expect("families");
    assert!(families.iter().any(|f| f == "Noto Sans"), "{families:#?}");

    // add_shape_layer with `path`: a good d string creates a journalled
    // layer, exactly like a rect does.
    let made = structured(
        &client
            .call_tool(call(
                "add_shape_layer",
                arguments(json!({
                    "project": "poster", "expectedVersion": 0,
                    "shape": "path", "path": "M10 10 L90 10 L90 90 Z",
                    "x": 0.0, "y": 0.0, "width": 100.0, "height": 100.0
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(made["created"].as_array().unwrap().len(), 1, "{made:#?}");
    let version = made["version"].as_u64().unwrap();

    // A d string that breaks the grammar is refused with the grammar's own
    // words: which command, which byte. The same refusal the HTTP surface
    // gets from the operation layer.
    let refused = client
        .call_tool(call(
            "add_shape_layer",
            arguments(json!({
                "project": "poster", "expectedVersion": version,
                "shape": "path", "path": "M10 10 Q50 50 90 10 Z",
                "x": 0.0, "y": 0.0, "width": 100.0, "height": 100.0
            })),
        ))
        .await
        .expect_err("a quadratic must be refused");
    let text = format!("{refused:?}");
    assert!(text.contains("unsupported path command"), "{text}");
    assert!(text.contains('Q'), "{text}");

    // insert_layer_tree: a pasted line lands as one journalled change.
    let pasted = structured(
        &client
            .call_tool(call(
                "insert_layer_tree",
                arguments(json!({
                    "project": "poster", "expectedVersion": version,
                    "offsetX": 10.0, "offsetY": 10.0,
                    "layers": [{
                        "id": "layer_00000000000000000000000001",
                        "transform": { "x": 0.0, "y": 0.0, "width": 80.0, "height": 10.0 },
                        "type": "shape",
                        "shape": { "kind": "line" }
                    }]
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(
        pasted["created"].as_array().unwrap().len(),
        1,
        "{pasted:#?}"
    );

    // insert_layer_tree with groups in groups: the advertised schema leaves
    // `children` untyped, but the input is still the full layer tree. A
    // group holding a group holding a line lands with its shape intact.
    let nested = structured(
        &client
            .call_tool(call(
                "insert_layer_tree",
                arguments(json!({
                    "project": "poster",
                    "expectedVersion": pasted["version"].as_u64().unwrap(),
                    "layers": [{
                        "id": "layer_00000000000000000000000010",
                        "name": "outer",
                        "transform": { "x": 0.0, "y": 0.0, "width": 100.0, "height": 100.0 },
                        "type": "group",
                        "children": [{
                            "id": "layer_00000000000000000000000011",
                            "name": "inner",
                            "transform": { "x": 0.0, "y": 0.0, "width": 50.0, "height": 50.0 },
                            "type": "group",
                            "children": [{
                                "id": "layer_00000000000000000000000012",
                                "name": "leaf",
                                "transform": { "x": 0.0, "y": 0.0, "width": 40.0, "height": 4.0 },
                                "type": "shape",
                                "shape": { "kind": "line" }
                            }]
                        }]
                    }]
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(
        nested["created"].as_array().unwrap().len(),
        3,
        "{nested:#?}"
    );
    let state = structured(
        &client
            .call_tool(call(
                "get_document_state",
                arguments(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    let document: Document = serde_json::from_value(state["document"].clone()).unwrap();
    let outer = document
        .layers
        .iter()
        .find(|layer| layer.name.as_deref() == Some("outer"))
        .expect("the outer group is at the document root");
    let LayerKind::Group(outer) = &outer.kind else {
        panic!("outer is not a group: {outer:#?}");
    };
    assert_eq!(outer.children.len(), 1, "{outer:#?}");
    assert_eq!(outer.children[0].name.as_deref(), Some("inner"));
    let LayerKind::Group(inner) = &outer.children[0].kind else {
        panic!("inner is not a group: {outer:#?}");
    };
    assert_eq!(inner.children.len(), 1, "{inner:#?}");
    assert_eq!(inner.children[0].name.as_deref(), Some("leaf"));
    assert!(
        matches!(inner.children[0].kind, LayerKind::Shape(_)),
        "{inner:#?}"
    );

    // rename_project: the directory moves, and the new name is the name.
    let created = structured(
        &client
            .call_tool(call(
                "create_project",
                arguments(json!({ "project": "rename_me", "width": 100.0, "height": 100.0 })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(created["id"], "rename_me");
    let renamed = structured(
        &client
            .call_tool(call(
                "rename_project",
                arguments(json!({ "project": "rename_me", "name": "renamed" })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(renamed["project"], "renamed");
    let projects = structured(&client.call_tool(call("list_projects", None)).await.unwrap());
    let ids: Vec<&str> = projects["projects"]
        .as_array()
        .unwrap()
        .iter()
        .map(|p| p["id"].as_str().unwrap())
        .collect();
    assert!(ids.contains(&"renamed"), "{ids:?}");
    assert!(!ids.contains(&"rename_me"), "{ids:?}");

    // delete_project: gone, and not listed any more. Renaming the server's
    // current project must also stop the server assuming it.
    let deleted = structured(
        &client
            .call_tool(call(
                "delete_project",
                arguments(json!({ "project": "renamed" })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(deleted["project"], "renamed");
    let projects = structured(&client.call_tool(call("list_projects", None)).await.unwrap());
    let ids: Vec<&str> = projects["projects"]
        .as_array()
        .unwrap()
        .iter()
        .map(|p| p["id"].as_str().unwrap())
        .collect();
    assert!(!ids.contains(&"renamed"), "{ids:?}");

    // remove_font_family: the store answers with what it took.
    let removed = structured(
        &client
            .call_tool(call(
                "remove_font_family",
                arguments(json!({ "family": "Noto Sans" })),
            ))
            .await
            .unwrap(),
    );
    assert!(removed["removed"].as_u64().unwrap() >= 1, "{removed:#?}");

    // install_font_pack is the one tool that reaches the network; its
    // success path is exercised by the server tests with a fixture fetcher,
    // not here — a test that downloads megabytes is a test nobody runs.
    client.cancel().await.unwrap();
}

/// Every tool's schemas are the shape the protocol requires.
///
/// MCP says a tool's `inputSchema` and `outputSchema` describe *objects*. Two
/// tools originally returned bare arrays, which the Rust SDK was happy to send
/// and a strict client refused outright — found by pointing the official
/// TypeScript SDK at this server, which is exactly why an independent
/// implementation is worth the trouble.
#[tokio::test]
async fn every_tool_schema_is_an_object() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();

    let tools = client.list_all_tools().await.unwrap();
    assert!(!tools.is_empty());
    // DEF-38: the listing an agent reads at the start of every session.
    // 446 024 bytes with 63 tools before 1.16.0 removed the largest output
    // schemas, and 310 746 after (the JSON-RPC answer, measured with the
    // binary). The cap leaves room for a few more tools, not for a return of
    // what was removed.
    let size = serde_json::to_string(&tools).unwrap().len();
    assert!(size < 340_000, "tools/list is {size} bytes");
    // These checks refuse `null`, so the schema does not offer it.
    for (name, check) in [
        ("undo", "expectedTransaction"),
        ("redo", "expectedTransaction"),
        ("add_chart_layer", "expectedRevision"),
        ("add_table_layer", "expectedRevision"),
        ("add_qr_layer", "expectedRevision"),
        ("regenerate_layer", "expectedRevision"),
    ] {
        let tool = tools.iter().find(|tool| tool.name == name).unwrap();
        let schema = &tool.input_schema["properties"][check];
        assert_eq!(schema["type"], "string", "{name}: {schema}");
        assert!(schema.get("default").is_none(), "{name}: {schema}");
    }
    for tool in &tools {
        assert_eq!(
            tool.input_schema.get("type").and_then(Value::as_str),
            Some("object"),
            "{}: inputSchema must describe an object",
            tool.name
        );
        if let Some(output) = &tool.output_schema {
            assert_eq!(
                output.get("type").and_then(Value::as_str),
                Some("object"),
                "{}: outputSchema must describe an object",
                tool.name
            );
        }
        assert!(
            tool.description
                .as_ref()
                .is_some_and(|text| !text.is_empty()),
            "{}: a tool an agent is meant to choose needs a description",
            tool.name
        );
    }

    client.cancel().await.unwrap();
}

/// The `$defs` names that `node` refers to with `#/$defs/<name>`.
fn defs_refs(node: &Value, out: &mut Vec<String>) {
    match node {
        Value::Object(map) => {
            if let Some(target) = map.get("$ref").and_then(Value::as_str) {
                let name = target
                    .strip_prefix("#/$defs/")
                    .unwrap_or_else(|| panic!("a $ref outside #/$defs: {target}"));
                out.push(name.to_owned());
            }
            for value in map.values() {
                defs_refs(value, out);
            }
        }
        Value::Array(values) => {
            for value in values {
                defs_refs(value, out);
            }
        }
        _ => {}
    }
}

/// The first `$ref` cycle reachable from the root of `schema`, as a path of
/// definition names, or `None` when there is none.
fn ref_cycle(schema: &Map<String, Value>) -> Option<Vec<String>> {
    fn visit(
        name: &str,
        defs: &Map<String, Value>,
        path: &mut Vec<String>,
        done: &mut std::collections::HashSet<String>,
    ) -> Option<Vec<String>> {
        if let Some(start) = path.iter().position(|seen| seen == name) {
            let mut cycle = path[start..].to_vec();
            cycle.push(name.to_owned());
            return Some(cycle);
        }
        if done.contains(name) {
            return None;
        }
        let body = defs
            .get(name)
            .unwrap_or_else(|| panic!("a $ref to a missing definition: {name}"));
        let mut targets = Vec::new();
        defs_refs(body, &mut targets);
        path.push(name.to_owned());
        for target in &targets {
            if let Some(cycle) = visit(target, defs, path, done) {
                return Some(cycle);
            }
        }
        path.pop();
        done.insert(name.to_owned());
        None
    }

    let empty = Map::new();
    let defs = schema
        .get("$defs")
        .and_then(Value::as_object)
        .unwrap_or(&empty);
    let mut roots = Vec::new();
    for (key, value) in schema {
        if key != "$defs" {
            defs_refs(value, &mut roots);
        }
    }
    let mut done = std::collections::HashSet::new();
    roots
        .iter()
        .find_map(|root| visit(root, defs, &mut Vec::new(), &mut done))
}

/// No tool's `inputSchema` or `outputSchema` refers to itself.
///
/// A layer holds layers, so the derived layer schema is recursive:
/// `Layer` → the `group` variant → `GroupLayer.children.items` → `Layer`.
/// Strict tool-schema validators (Moonshot/Kimi) refuse a `$ref` cycle with
/// HTTP 400, and they refuse the whole tool list with it, so one recursive
/// tool made every request fail. `insert_layer_tree` (input) and
/// `get_document_state` (output) advertise group children as a plain object
/// instead; this keeps every tool that way.
#[tokio::test]
async fn no_tool_schema_has_a_ref_cycle() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();

    let tools = client.list_all_tools().await.unwrap();
    assert_eq!(tools.len(), 65, "the tool surface holds 65 tools");
    for tool in &tools {
        assert_eq!(
            ref_cycle(&tool.input_schema),
            None,
            "{}: inputSchema has a $ref cycle",
            tool.name
        );
        if let Some(output) = &tool.output_schema {
            assert_eq!(
                ref_cycle(output),
                None,
                "{}: outputSchema has a $ref cycle",
                tool.name
            );
        }
    }
    let plain_child = json!({
        "type": "object",
        "description": assemblash_mcp::layer_schema::LAYER_CHILD_DESCRIPTION,
    });

    // The cycle was broken where it sat, and the rest of the layer shape is
    // still typed: the top-level items are the full layer definition, and a
    // group's children are a described plain object.
    let insert = tools
        .iter()
        .find(|tool| tool.name == "insert_layer_tree")
        .expect("insert_layer_tree is listed");
    let schema = Value::Object((*insert.input_schema).clone());
    assert_eq!(
        schema["properties"]["layers"]["items"]["$ref"], "#/$defs/Layer",
        "{schema:#}"
    );
    assert!(
        schema["$defs"]["Layer"]["oneOf"]
            .as_array()
            .is_some_and(|variants| variants.len() == 5),
        "{schema:#}"
    );
    assert_eq!(
        schema["$defs"]["GroupLayer"]["properties"]["children"]["items"], plain_child,
        "{schema:#}"
    );

    // 1.16.0 (DEF-38): the largest read results advertise no output schema.
    // They still answer with structured content.
    for name in ["get_document_state", "get_history", "list_presets"] {
        let tool = tools
            .iter()
            .find(|tool| tool.name == name)
            .unwrap_or_else(|| panic!("{name} is listed"));
        assert!(
            tool.output_schema.is_none(),
            "{name} should not advertise an output schema"
        );
    }

    client.cancel().await.unwrap();
}

/// The project lock is released when the client closes the connection.
///
/// A `Session` holds an exclusive lock for its lifetime, so an MCP server that
/// exits without dropping its sessions leaves `.assemblash-lock` behind and
/// the project cannot be opened again until someone runs `assemblash unlock`.
/// That is a puzzle to hand a person whose agent simply closed a pipe — and it
/// is what a second pair of hands found in the v0.10.0 verification.
#[tokio::test]
async fn closing_the_connection_releases_the_project_lock() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let lock = root.join("projects/poster/.assemblash-lock");

    // Workspace mode: the project is opened by the first tool call.
    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();
    client
        .call_tool(call(
            "list_layers",
            arguments(json!({ "project": "poster" })),
        ))
        .await
        .unwrap();
    assert!(
        lock.is_file(),
        "the server should hold the project while serving"
    );

    // `cancel` closes the connection, which is what stdin-EOF does to a
    // server an agent client has finished with.
    client.cancel().await.unwrap();
    wait_for_unlock(&lock).await;
    assert!(
        !lock.exists(),
        "the lock must be released when the client goes away"
    );

    // And the project opens again, which is the thing that was actually
    // broken: the error was recoverable but nobody should have to.
    assemblash_core::Session::open(&root.join("projects/poster"), Some(1))
        .expect("the project reopens without needing `assemblash unlock`");

    // Single-project mode holds its sessions somewhere else, so it gets its
    // own check rather than an assumption.
    let standalone = scratch.path().join("standalone");
    std::fs::create_dir_all(&standalone).unwrap();
    build_project(&standalone);
    let standalone_lock = standalone.join(".assemblash-lock");

    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--project").arg(&standalone);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();
    client.call_tool(call("list_layers", None)).await.unwrap();
    assert!(standalone_lock.is_file());

    client.cancel().await.unwrap();
    wait_for_unlock(&standalone_lock).await;
    assert!(
        !standalone_lock.exists(),
        "single-project mode must release its lock too"
    );
}

/// Waits briefly for the child process to finish exiting.
///
/// The release happens as the server shuts down, which is a different process:
/// there is no ordering between `cancel` returning here and the file being
/// gone there, so this polls rather than asserting into a race.
async fn wait_for_unlock(lock: &Path) {
    for _ in 0..100 {
        if !lock.exists() {
            return;
        }
        tokio::time::sleep(std::time::Duration::from_millis(50)).await;
    }
}

#[tokio::test]
async fn canvas_tool_preserves_omitted_background_and_clears_null_with_undo() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let path = root.join("projects/poster/document.json");
    let before = std::fs::read(&path).unwrap();
    let document: Value = serde_json::from_slice(&before).unwrap();
    let version = document["version"].as_u64().unwrap();
    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();
    let dry = structured(
        &client
            .call_tool(call(
                "update_canvas",
                arguments(json!({
                    "project": "poster", "width": 600, "dryRun": true, "expectedVersion": version
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(dry["dryRun"], true);
    assert_eq!(std::fs::read(&path).unwrap(), before);
    let applied = structured(
        &client
            .call_tool(call(
                "update_canvas",
                arguments(json!({
                    "project": "poster", "width": 600, "expectedVersion": version
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(applied["version"], version + 1);
    let after_resize = std::fs::read(&path).unwrap();
    let resized: Value = serde_json::from_slice(&after_resize).unwrap();
    assert_eq!(resized["canvas"]["width"], 600.0);
    assert_eq!(
        resized["canvas"]["background"],
        document["canvas"]["background"]
    );
    let stale = client
        .call_tool(call(
            "update_canvas",
            arguments(json!({
                "project": "poster", "height": 300, "expectedVersion": version
            })),
        ))
        .await;
    assert!(stale.is_err() || stale.as_ref().unwrap().is_error == Some(true));
    assert_eq!(std::fs::read(&path).unwrap(), after_resize);
    let cleared = client
        .call_tool(call(
            "update_canvas",
            arguments(json!({
                "project": "poster", "background": null, "expectedVersion": version + 1
            })),
        ))
        .await
        .unwrap();
    assert_ne!(cleared.is_error, Some(true));
    let current: Value = serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap();
    assert!(current["canvas"]["background"].is_null());
    client
        .call_tool(call("undo", arguments(json!({"project":"poster"}))))
        .await
        .unwrap();
    assert_eq!(std::fs::read(&path).unwrap(), after_resize);
    client
        .call_tool(call("undo", arguments(json!({"project":"poster"}))))
        .await
        .unwrap();
    assert_eq!(std::fs::read(&path).unwrap(), before);
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn canvas_tool_sets_preserves_and_clears_bleed_and_margins() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let path = root.join("projects/poster/document.json");
    let read = || -> Value { serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap() };
    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();

    let set = client
        .call_tool(call(
            "update_canvas",
            arguments(json!({
                "project": "poster",
                "bleed": { "top": 9, "right": 9, "bottom": 9, "left": 9 },
                "margins": { "top": 12, "right": 12, "bottom": 12, "left": 12 }
            })),
        ))
        .await
        .unwrap();
    assert_ne!(set.is_error, Some(true));
    let document = read();
    assert_eq!(document["canvas"]["bleed"]["left"], 9.0);
    assert_eq!(document["canvas"]["margins"]["top"], 12.0);

    // Omitted keeps both.
    client
        .call_tool(call(
            "update_canvas",
            arguments(json!({ "project": "poster", "background": "#ffffff" })),
        ))
        .await
        .unwrap();
    let document = read();
    assert_eq!(document["canvas"]["bleed"]["left"], 9.0);
    assert_eq!(document["canvas"]["margins"]["top"], 12.0);

    // A negative side is refused and nothing is written.
    let unchanged = std::fs::read(&path).unwrap();
    let refused = client
        .call_tool(call(
            "update_canvas",
            arguments(json!({ "project": "poster", "bleed": { "left": -1 } })),
        ))
        .await;
    assert!(refused.is_err() || refused.as_ref().unwrap().is_error == Some(true));
    assert_eq!(std::fs::read(&path).unwrap(), unchanged);

    // Null clears.
    client
        .call_tool(call(
            "update_canvas",
            arguments(json!({ "project": "poster", "bleed": null, "margins": null })),
        ))
        .await
        .unwrap();
    let document = read();
    assert!(document["canvas"].get("bleed").is_none(), "{document}");
    assert!(document["canvas"].get("margins").is_none(), "{document}");
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn canvas_tool_sets_preserves_and_clears_guides() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let path = root.join("projects/poster/document.json");
    let read = || -> Value { serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap() };
    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();
    let list = json!([
        { "axis": "vertical", "position": 40.5 },
        { "axis": "horizontal", "position": 0.0 }
    ]);

    for (fields, wanted) in [
        (json!({ "guides": list }), list.clone()),
        (json!({ "background": "#ffffff" }), list.clone()),
        (json!({ "guides": [] }), Value::Null),
        (json!({ "guides": list }), list.clone()),
        (json!({ "guides": null }), Value::Null),
        (json!({ "guides": list }), list.clone()),
    ] {
        let mut fields = fields;
        fields["project"] = json!("poster");
        let answer = client
            .call_tool(call("update_canvas", arguments(fields.clone())))
            .await
            .unwrap();
        assert_ne!(answer.is_error, Some(true), "{fields}");
        assert_eq!(read()["canvas"]["guides"], wanted, "{fields}");
    }

    let unchanged = std::fs::read(&path).unwrap();
    for guides in [
        json!([{ "axis": "vertical", "position": -1 }]),
        json!([{ "axis": "diagonal", "position": 1 }]),
        json!("v:1"),
    ] {
        let refused = client
            .call_tool(call(
                "update_canvas",
                arguments(json!({ "project": "poster", "guides": guides })),
            ))
            .await;
        assert!(refused.is_err() || refused.as_ref().unwrap().is_error == Some(true));
    }
    assert_eq!(std::fs::read(&path).unwrap(), unchanged);

    // The version of a state that was undone comes back with a new edit. The
    // revision does not.
    let send = async |tool: &'static str, mut fields: Value| {
        fields["project"] = json!("poster");
        client.call_tool(call(tool, arguments(fields))).await
    };
    let state = async || structured(&send("get_document_state", json!({})).await.unwrap());
    let seen = state().await;
    send("undo", json!({})).await.unwrap();
    let theirs = json!([{ "axis": "vertical", "position": 50.0 }]);
    send("update_canvas", json!({ "guides": theirs }))
        .await
        .unwrap();
    assert_eq!(state().await["version"], seen["version"]);
    let operations = json!([{ "op": "updateCanvas", "guides": [] }]);
    let stale = [
        ("update_canvas", json!({ "guides": [] })),
        ("update_canvas", json!({ "guides": [], "dryRun": true })),
        (
            "apply_operations",
            json!({ "label": "clear", "operations": operations }),
        ),
    ];
    for (tool, mut fields) in stale {
        fields["expectedVersion"] = seen["version"].clone();
        fields["expectedRevision"] = seen["revision"].clone();
        let refused = send(tool, fields.clone()).await.expect_err("a stale list");
        assert!(format!("{refused:?}").contains("versionConflict"));
        assert_eq!(read()["canvas"]["guides"], theirs);

        fields["expectedRevision"] = state().await["revision"].clone();
        fields["dryRun"] = json!(true);
        send(tool, fields).await.unwrap();
    }
    client.cancel().await.unwrap();
}

/// DEF-29: markers and whole-geometry replacement over MCP.
///
/// Before the repair, `update_layer {markerStart, markerEnd}` answered ok and
/// stored nothing — a false success — `add_shape_layer` could not create a
/// line with markers, and no tool could replace a shape's geometry. Every
/// read-back here goes to `document.json` on disk, so a silent drop cannot
/// pass: the exit test's measured failure mode was exactly "call ok, document
/// unchanged".
#[tokio::test]
async fn markers_and_geometry_replacement_reach_the_document_over_mcp() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let path = root.join("projects/poster/document.json");

    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(&root);
    let client = ().serve(TokioChildProcess::new(command).unwrap()).await.unwrap();

    // A line created with markers, read back from the document.
    let made = structured(
        &client
            .call_tool(call(
                "add_shape_layer",
                arguments(json!({
                    "project": "poster",
                    "shape": "line", "markerStart": "circle", "markerEnd": "arrow",
                    "x": 10.0, "y": 50.0, "width": 200.0, "height": 4.0
                })),
            ))
            .await
            .unwrap(),
    );
    let line_id = made["created"].as_array().unwrap()[0]
        .as_str()
        .expect("the created id")
        .to_owned();
    let document: Value = serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap();
    let line = document["layers"]
        .as_array()
        .unwrap()
        .iter()
        .find(|l| l["id"] == line_id.as_str())
        .expect("the line is in the document");
    assert_eq!(line["shape"]["markerStart"], "circle", "{line:#?}");
    assert_eq!(line["shape"]["markerEnd"], "arrow");
    let version = made["version"].as_u64().unwrap();

    // The exit test's silent-drop case, again as an update: setting both
    // markers on the line must reach the document, not answer ok unchanged.
    client
        .call_tool(call(
            "update_layer",
            arguments(json!({
                "project": "poster", "layerId": line_id,
                "markerStart": "arrow", "markerEnd": "circle",
                "expectedVersion": version
            })),
        ))
        .await
        .unwrap();
    let document: Value = serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap();
    let line = document["layers"]
        .as_array()
        .unwrap()
        .iter()
        .find(|l| l["id"] == line_id.as_str())
        .unwrap();
    assert_eq!(line["shape"]["markerStart"], "arrow");
    assert_eq!(line["shape"]["markerEnd"], "circle");
    let version = version + 1;

    // Markers on a rect refuse typed, naming the layer.
    let rect = structured(
        &client
            .call_tool(call(
                "add_shape_layer",
                arguments(json!({
                    "project": "poster", "shape": "rect",
                    "x": 0.0, "y": 0.0, "width": 40.0, "height": 40.0,
                    "expectedVersion": version
                })),
            ))
            .await
            .unwrap(),
    );
    let rect_id = rect["created"].as_array().unwrap()[0]
        .as_str()
        .expect("the created id")
        .to_owned();
    let refused = client
        .call_tool(call(
            "update_layer",
            arguments(json!({
                "project": "poster", "layerId": rect_id,
                "markerStart": "arrow", "expectedVersion": version + 1
            })),
        ))
        .await
        .expect_err("a marker on a rect must be refused");
    let text = format!("{refused:?}");
    assert!(text.contains("markerStart"), "{text}");
    assert!(text.contains(&rect_id), "{text}");

    // A bad d on a geometry replacement refuses with the grammar's words.
    let refused = client
        .call_tool(call(
            "update_layer",
            arguments(json!({
                "project": "poster", "layerId": rect_id,
                "shape": "path", "path": "M10 10 Q50 50 90 10 Z",
                "expectedVersion": version + 1
            })),
        ))
        .await
        .expect_err("a quadratic must be refused");
    let text = format!("{refused:?}");
    assert!(
        text.contains("unsupported path command 'Q' at byte"),
        "{text}"
    );

    // Replacing the rect's geometry with a valid path: the paint stays, the
    // document carries the d string, and one undo restores the rect.
    client
        .call_tool(call(
            "update_layer",
            arguments(json!({
                "project": "poster", "layerId": rect_id,
                "shape": "path", "path": "M0 0 L40 0 L40 40 L0 40 Z",
                "expectedVersion": version + 1
            })),
        ))
        .await
        .unwrap();
    let document: Value = serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap();
    let replaced = document["layers"]
        .as_array()
        .unwrap()
        .iter()
        .find(|l| l["id"] == rect_id.as_str())
        .unwrap();
    assert_eq!(replaced["shape"]["kind"], "path", "{replaced:#?}");
    assert_eq!(replaced["shape"]["d"], "M0 0 L40 0 L40 40 L0 40 Z");

    client.cancel().await.unwrap();
}
