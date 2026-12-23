//! The v0.8.0 exit tests — MVP criteria **10** and **11**.
//!
//! * **#10** — at least one local MCP client can apply a *reversible* layer
//!   operation. Reversible is the load-bearing word: the test undoes the
//!   change and compares the document byte for byte with what it was.
//! * **#11** — protected or locked layers cannot be modified through normal
//!   agent tools. Every mutating tool is tried against a protected layer, and
//!   every one must be refused with the document unchanged.
//!
//! Both drive the **actual `assemblash` binary** as a child process over a
//! real stdio pipe, with the SDK's client half. Nothing here reaches into the
//! library to make a change.
//!
//! #11 is the test that earns its keep later: a write tool added in some
//! future version that forgot to go through `Session::apply` would pass every
//! other test in this repository and fail this one.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};

use assemblash_core::document::{Extras, GroupLayer, TextAlign, TextLayer, Transform};
use assemblash_core::ids::{LayerId, SequentialIdSource};
use assemblash_core::workspace::{ProjectId, Workspace};
use assemblash_core::{Color, Document, Layer, LayerKind};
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

/// Ids the layers in the fixture get, so tests can name them.
const PLAIN: &str = "layer_00000000000000000000000001";
const GROUP: &str = "layer_00000000000000000000000002";
const PROTECTED: &str = "layer_00000000000000000000000003";
const LOCKED: &str = "layer_00000000000000000000000004";

fn text_layer(id: &str, transform: Transform, body: &str) -> Layer {
    Layer::new(
        LayerId::new(id),
        transform,
        LayerKind::Text(TextLayer {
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

/// A document with an ordinary layer, a protected one, and a locked one.
fn build_project(directory: &Path) -> Document {
    let mut document = Document::new(&mut SequentialIdSource::new(), 400.0, 300.0);
    document.name = Some("Written by an agent".to_owned());
    document.canvas.background = Some(Color::new("#ffffff"));

    document.layers.push(text_layer(
        PLAIN,
        Transform::new(20.0, 20.0, 200.0, 40.0),
        "ordinary",
    ));

    let mut protected = text_layer(PROTECTED, Transform::new(0.0, 0.0, 160.0, 40.0), "the logo");
    protected.protected = true;
    protected.name = Some("brand".to_owned());

    document.layers.push(Layer::new(
        LayerId::new(GROUP),
        Transform::new(20.0, 100.0, 200.0, 60.0),
        LayerKind::Group(GroupLayer {
            children: vec![protected],
            extra: Extras::new(),
        }),
    ));

    let mut locked = text_layer(
        LOCKED,
        Transform::new(20.0, 200.0, 200.0, 40.0),
        "pinned down",
    );
    locked.locked = true;
    document.layers.push(locked);

    assemblash_core::storage::save(&document, directory).unwrap();
    document
}

fn workspace_with_project(root: &Path) -> Document {
    let workspace = Workspace::open_or_create(root).unwrap();
    let mut store = assemblash_renderer::store::FontStore::open(workspace.fonts_dir()).unwrap();
    store
        .import_file(&font_fixture(), None, Some("OFL-1.1".into()))
        .unwrap();
    let id = ProjectId::new("poster").unwrap();
    let directory = workspace.create_project_dir(&id).unwrap();
    build_project(&directory)
}

async fn connect(root: &Path) -> RunningService<RoleClient, ()> {
    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(root);
    ().serve(TokioChildProcess::new(command).unwrap())
        .await
        .expect("the server initialized")
}

fn args(value: Value) -> Option<Map<String, Value>> {
    value.as_object().cloned()
}

fn call(name: &'static str, arguments: Option<Map<String, Value>>) -> CallToolRequestParams {
    let mut params = CallToolRequestParams::default();
    params.name = name.into();
    params.arguments = arguments;
    params
}

fn structured(result: &rmcp::model::CallToolResult) -> Value {
    result
        .structured_content
        .clone()
        .unwrap_or_else(|| panic!("no structured content in {result:#?}"))
}

/// The bytes of `document.json`, for comparing a document with itself later.
fn document_bytes(root: &Path) -> Vec<u8> {
    std::fs::read(root.join("projects/poster/document.json")).unwrap()
}

/// MVP criterion 10 — a real client applies a reversible layer operation.
#[tokio::test]
async fn a_real_client_applies_a_reversible_operation() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let before = document_bytes(&root);

    let client = connect(&root).await;

    // The tools this milestone is about are advertised.
    let tools = client.list_all_tools().await.unwrap();
    let names: Vec<&str> = tools.iter().map(|tool| tool.name.as_ref()).collect();
    for expected in [
        "add_text_layer",
        "update_layer",
        "move_layer",
        "resize_layer",
        "group_layers",
        "duplicate_layer",
        "delete_layer",
        "undo",
        "redo",
        "export_document",
        "open_project",
    ] {
        assert!(names.contains(&expected), "no {expected} in {names:?}");
    }
    // Still no selection to read, and still no generic escape hatch.
    assert!(!names.contains(&"get_selection"));
    assert!(!names.contains(&"apply_operation"));

    // A conversation names the project once.
    let opened = structured(
        &client
            .call_tool(call("open_project", args(json!({ "project": "poster" }))))
            .await
            .unwrap(),
    );
    assert_eq!(opened["project"], "poster");
    assert_eq!(opened["version"], 0);

    // A dry run reports what it would do and changes nothing.
    let dry = structured(
        &client
            .call_tool(call(
                "add_text_layer",
                args(json!({
                    "x": 20.0, "y": 250.0, "width": 300.0, "height": 40.0,
                    "text": "added by an agent",
                    "fontFamily": "Noto Sans",
                    "fontSize": 28.0,
                    "dryRun": true
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(dry["dryRun"], true);
    assert_eq!(dry["version"], 0);
    assert!(dry["transaction"].is_null());
    assert_eq!(dry["created"].as_array().unwrap().len(), 1);
    assert_eq!(
        document_bytes(&root),
        before,
        "a dry run must change nothing"
    );

    // For real this time, with the version it read.
    let applied = structured(
        &client
            .call_tool(call(
                "add_text_layer",
                args(json!({
                    "x": 20.0, "y": 250.0, "width": 300.0, "height": 40.0,
                    "text": "added by an agent",
                    "fontFamily": "Noto Sans",
                    "fontSize": 28.0,
                    "expectedVersion": 0,
                    "actor": "the exit test"
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(applied["dryRun"], false);
    assert_eq!(applied["version"], 1);
    let transaction = applied["transaction"]
        .as_str()
        .expect("a transaction id, so the change can be undone")
        .to_owned();
    assert!(transaction.starts_with("txn_"), "{transaction}");
    let created = applied["created"][0].as_str().unwrap().to_owned();

    // It is really there, and the journal says who did it.
    let layers = structured(&client.call_tool(call("list_layers", None)).await.unwrap());
    let layers = layers["layers"].as_array().unwrap();
    assert!(layers.iter().any(|layer| layer["id"] == created.as_str()));

    let history = structured(&client.call_tool(call("get_history", None)).await.unwrap());
    assert_eq!(history["position"], 1);
    assert_eq!(history["entries"][0]["actor"]["kind"], "agent");
    assert_eq!(history["entries"][0]["actor"]["detail"], "the exit test");
    assert_eq!(history["entries"][0]["transaction"], transaction.as_str());

    // A stale version is refused, and changes nothing.
    let stale = client
        .call_tool(call(
            "move_layer",
            args(json!({ "layerId": created, "dx": 5.0, "dy": 5.0, "expectedVersion": 0 })),
        ))
        .await
        .expect_err("a stale version must be refused");
    assert!(
        format!("{stale:?}").contains("versionConflict"),
        "{stale:?}"
    );

    // **Reversible**: undo puts the document back byte for byte, and the
    // version follows the history position back to where it was.
    let undone = structured(&client.call_tool(call("undo", None)).await.unwrap());
    assert_eq!(undone["version"], 0);
    assert!(
        undone["transaction"].is_some_and_str(),
        "an undo is itself a transaction, and says which"
    );
    assert_eq!(
        document_bytes(&root),
        before,
        "undo must restore the document byte for byte"
    );

    // And redo brings it back.
    client.call_tool(call("redo", None)).await.unwrap();
    let layers = structured(&client.call_tool(call("list_layers", None)).await.unwrap());
    assert!(layers["layers"]
        .as_array()
        .unwrap()
        .iter()
        .any(|layer| layer["id"] == created.as_str()));

    // Export lands inside the project, wherever the client would rather it
    // went.
    let exported = structured(
        &client
            .call_tool(call("export_document", args(json!({ "name": "final" }))))
            .await
            .unwrap(),
    );
    assert_eq!(exported["path"], "exports/final.png");
    assert!(root.join("projects/poster/exports/final.png").is_file());
    assert!(exported["bytes"].as_u64().unwrap() > 0);

    for hostile in ["../escape", "a/b", ".hidden", "with space"] {
        let refused = client
            .call_tool(call("export_document", args(json!({ "name": hostile }))))
            .await
            .expect_err("an export name that is a path must be refused");
        assert!(
            format!("{refused:?}").contains("invalidExportName"),
            "{hostile}: {refused:?}"
        );
    }

    client.cancel().await.unwrap();
}

/// Shape creation, paint clearing, and undo use the real MCP transport.
#[tokio::test]
async fn shape_tools_apply_defaults_clear_paint_and_undo() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();

    let rect = structured(
        &client
            .call_tool(call(
                "add_shape_layer",
                args(json!({
                    "shape": "rect",
                    "x": 20.0,
                    "y": 20.0,
                    "width": 120.0,
                    "height": 80.0
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(rect["version"], 1);
    let rect_id = rect["created"][0].as_str().unwrap().to_owned();
    let journal =
        std::fs::read_to_string(root.join("projects/poster/history/journal.jsonl")).unwrap();
    assert_eq!(journal.lines().count(), 1, "one shape create is journalled");

    let listed = structured(&client.call_tool(call("list_layers", None)).await.unwrap());
    let rect_summary = listed["layers"]
        .as_array()
        .unwrap()
        .iter()
        .find(|layer| layer["id"] == rect_id.as_str())
        .unwrap();
    assert_eq!(rect_summary["kind"], "shape");
    assert_eq!(rect_summary["shape"], "rect");

    let state = structured(
        &client
            .call_tool(call("get_document_state", None))
            .await
            .unwrap(),
    );
    assert_eq!(layer_of(&state, &rect_id)["fill"], "#000000");
    assert!(layer_of(&state, &rect_id)["stroke"].is_null());

    let line = structured(
        &client
            .call_tool(call(
                "add_shape_layer",
                args(json!({
                    "shape": "line",
                    "x": 20.0,
                    "y": 120.0,
                    "width": 120.0,
                    "height": 10.0
                })),
            ))
            .await
            .unwrap(),
    );
    let line_id = line["created"][0].as_str().unwrap().to_owned();
    let state = structured(
        &client
            .call_tool(call("get_document_state", None))
            .await
            .unwrap(),
    );
    let line_layer = layer_of(&state, &line_id);
    assert!(line_layer["fill"].is_null());
    assert_eq!(line_layer["stroke"]["color"], "#000000");
    assert_eq!(line_layer["stroke"]["width"], 1.0);

    let ellipse = structured(
        &client
            .call_tool(call(
                "add_shape_layer",
                args(json!({
                    "shape": "ellipse",
                    "x": 20.0,
                    "y": 160.0,
                    "width": 120.0,
                    "height": 80.0
                })),
            ))
            .await
            .unwrap(),
    );
    let ellipse_id = ellipse["created"][0].as_str().unwrap().to_owned();
    let before_invalid_create = document_bytes(&root);
    let invalid_create = client
        .call_tool(call(
            "add_shape_layer",
            args(json!({
                "shape": "ellipse",
                "cornerRadius": 4.0,
                "x": 20.0,
                "y": 160.0,
                "width": 120.0,
                "height": 80.0
            })),
        ))
        .await
        .expect_err("an ellipse cannot receive a corner radius at create time");
    let invalid_create_text = format!("{invalid_create:?}");
    assert!(
        invalid_create_text.contains("ellipse"),
        "{invalid_create_text}"
    );
    assert_eq!(document_bytes(&root), before_invalid_create);

    let filled = structured(
        &client
            .call_tool(call(
                "update_layer",
                args(json!({ "layerId": rect_id, "fill": "#ff0000" })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(filled["version"], 4);
    let before_clear = document_bytes(&root);

    let conflict = client
        .call_tool(call(
            "update_layer",
            args(json!({
                "layerId": rect_id,
                "fill": "#00ff00",
                "clearFill": true
            })),
        ))
        .await
        .expect_err("fill and clearFill must be rejected before writing");
    let conflict_text = format!("{conflict:?}");
    assert!(conflict_text.contains("clearFill"), "{conflict_text}");
    assert_eq!(document_bytes(&root), before_clear);
    let unchanged = structured(
        &client
            .call_tool(call("get_document_state", None))
            .await
            .unwrap(),
    );
    assert_eq!(unchanged["version"], 4);
    assert_eq!(layer_of(&unchanged, &rect_id)["fill"], "#ff0000");

    let cleared = structured(
        &client
            .call_tool(call(
                "update_layer",
                args(json!({ "layerId": rect_id, "clearFill": true })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(cleared["version"], 5);
    let state = structured(
        &client
            .call_tool(call("get_document_state", None))
            .await
            .unwrap(),
    );
    assert!(layer_of(&state, &rect_id)["fill"].is_null());

    let wrong_kind_before = document_bytes(&root);
    let wrong_kind = client
        .call_tool(call(
            "update_layer",
            args(json!({ "layerId": ellipse_id, "cornerRadius": 4.0 })),
        ))
        .await
        .expect_err("an ellipse has no corner radius");
    let wrong_kind_text = format!("{wrong_kind:?}");
    assert!(wrong_kind_text.contains("ellipse"), "{wrong_kind_text}");
    assert!(
        wrong_kind_text.contains("operationRefused"),
        "{wrong_kind_text}"
    );
    assert_eq!(document_bytes(&root), wrong_kind_before);

    let undone = structured(&client.call_tool(call("undo", None)).await.unwrap());
    assert_eq!(undone["version"], 4);
    assert_eq!(document_bytes(&root), before_clear);

    client.cancel().await.unwrap();
}

#[tokio::test]
async fn render_document_renders_a_shape_layer() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();
    client
        .call_tool(call(
            "add_shape_layer",
            args(json!({
                "shape": "rect",
                "x": 20.0,
                "y": 20.0,
                "width": 120.0,
                "height": 80.0
            })),
        ))
        .await
        .unwrap();

    let rendered = structured(
        &client
            .call_tool(call("render_document", None))
            .await
            .unwrap(),
    );
    assert!(rendered["svg"].as_str().unwrap().starts_with("<svg"));
    assert_eq!(rendered["width"], 400);
    assert_eq!(rendered["height"], 300);

    client.cancel().await.unwrap();
}

/// MVP criterion 11 — protected and locked layers refuse every agent tool.
#[tokio::test]
async fn protected_and_locked_layers_refuse_every_mutating_tool() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let before = document_bytes(&root);

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();

    // Every mutating tool that can name a layer, aimed at the protected one.
    let attempts: Vec<(&'static str, Value)> = vec![
        (
            "update_layer",
            json!({ "layerId": PROTECTED, "text": "hijacked" }),
        ),
        (
            "update_layer",
            json!({ "layerId": PROTECTED, "opacity": 0.1 }),
        ),
        (
            "move_layer",
            json!({ "layerId": PROTECTED, "dx": 10.0, "dy": 10.0 }),
        ),
        (
            "resize_layer",
            json!({ "layerId": PROTECTED, "width": 10.0, "height": 10.0 }),
        ),
        (
            "rotate_layer",
            json!({ "layerId": PROTECTED, "degrees": 45.0 }),
        ),
        ("reorder_layer", json!({ "layerId": PROTECTED, "index": 0 })),
        ("delete_layer", json!({ "layerId": PROTECTED })),
        (
            "set_layer_visible",
            json!({ "layerId": PROTECTED, "value": false }),
        ),
        (
            "set_layer_locked",
            json!({ "layerId": PROTECTED, "value": true }),
        ),
        (
            "rename_layer",
            json!({ "layerId": PROTECTED, "name": "mine now" }),
        ),
        ("ungroup_layer", json!({ "layerId": GROUP })),
        ("delete_layer", json!({ "layerId": GROUP })),
        (
            "align_layers",
            json!({ "layerIds": [PROTECTED, PLAIN], "edge": "left" }),
        ),
        (
            "center_on_canvas",
            json!({ "layerIds": [PROTECTED], "axis": "both" }),
        ),
        (
            "distribute_layers",
            json!({ "layerIds": [PROTECTED, PLAIN], "axis": "horizontal" }),
        ),
        (
            "snap_layer",
            json!({ "layerId": PROTECTED, "edge": "left" }),
        ),
        (
            "set_layer_meta",
            json!({ "layerId": PROTECTED, "key": "assemblash.chart", "value": {} }),
        ),
        // 1.16.0: a batch that touches a protected layer is refused whole,
        // also when its first operation is allowed.
        (
            "apply_operations",
            json!({ "label": "x", "operations": [
                { "op": "move", "id": PROTECTED, "dx": 1.0, "dy": 0.0 }
            ] }),
        ),
        (
            "apply_operations",
            json!({ "label": "x", "operations": [
                { "op": "move", "id": PLAIN, "dx": 1.0, "dy": 0.0 },
                { "op": "delete", "id": PROTECTED }
            ] }),
        ),
    ];

    for (tool, arguments) in &attempts {
        let result = client.call_tool(call(tool, args(arguments.clone()))).await;
        // A refusal comes back as a tool error carrying `operationRefused` —
        // the same machine-readable code the HTTP API reports.
        let error = result.expect_err(&format!(
            "{tool} with {arguments} was allowed to touch a protected layer"
        ));
        let text = format!("{error:?}");
        assert!(
            text.contains("operationRefused"),
            "{tool}: refused, but not as a typed refusal: {text}"
        );
        assert!(
            text.contains("protected") || text.contains("locked"),
            "{tool}: the message should say why: {text}"
        );
        assert_eq!(
            document_bytes(&root),
            before,
            "{tool} with {arguments} changed the document"
        );
    }

    // Duplicating is the one thing that is *not* refused, and should not be:
    // it does not touch the original. What matters is that the copy is
    // protected too, so an agent cannot obtain an editable clone of the brand.
    let copied = structured(
        &client
            .call_tool(call(
                "duplicate_layer",
                args(json!({ "layerId": PROTECTED })),
            ))
            .await
            .expect("duplicating does not modify the original"),
    );
    let copy = copied["created"][0].as_str().unwrap().to_owned();
    let duplicate = structured(
        &client
            .call_tool(call("get_layer", args(json!({ "layerId": copy }))))
            .await
            .unwrap(),
    );
    assert_eq!(
        duplicate["protected"], true,
        "a copy of a protected layer must be protected too"
    );
    let refused = client
        .call_tool(call(
            "update_layer",
            args(json!({ "layerId": copy, "text": "mine" })),
        ))
        .await
        .expect_err("the copy is protected, so it refuses changes as well");
    assert!(format!("{refused:?}").contains("operationRefused"));

    // Put the document back where the rest of this test expects it.
    client.call_tool(call("undo", None)).await.unwrap();
    let before = document_bytes(&root);

    // A locked layer refuses ordinary changes as well.
    for (tool, arguments) in [
        (
            "move_layer",
            json!({ "layerId": LOCKED, "dx": 5.0, "dy": 5.0 }),
        ),
        ("update_layer", json!({ "layerId": LOCKED, "text": "nope" })),
        ("delete_layer", json!({ "layerId": LOCKED })),
    ] {
        let error = client
            .call_tool(call(tool, args(arguments.clone())))
            .await
            .expect_err(&format!("{tool} was allowed to touch a locked layer"));
        assert!(
            format!("{error:?}").contains("operationRefused"),
            "{tool}: {error:?}"
        );
        assert_eq!(
            document_bytes(&root),
            before,
            "{tool} changed a locked layer"
        );
    }

    // Nothing above was a false negative: the same tools work on an ordinary
    // layer, so the refusals were about the flags and not about the calls.
    let moved = structured(
        &client
            .call_tool(call(
                "move_layer",
                args(json!({ "layerId": PLAIN, "dx": 5.0, "dy": 5.0 })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(moved["changed"][0], PLAIN);
    assert_ne!(document_bytes(&root), before);

    // And there is still no tool that can clear `protected`.
    let tools = client.list_all_tools().await.unwrap();
    let names: Vec<&str> = tools.iter().map(|tool| tool.name.as_ref()).collect();
    for forbidden in ["set_layer_protected", "set_protected", "unprotect_layer"] {
        assert!(
            !names.contains(&forbidden),
            "{forbidden} must not exist: an agent that can unprotect a layer \
             is not held by protection at all"
        );
    }

    client.cancel().await.unwrap();
}

/// An SVG asset in the project, drawing text in a family nothing has.
///
/// Imported through the library before the server starts, because importing a
/// file from a path is deliberately not something a tool does.
fn import_svg_asset(root: &Path) -> String {
    let directory = root.join("projects/poster");
    let source_dir = tempfile::tempdir().unwrap();
    let source = source_dir.path().join("badge.svg");
    std::fs::write(
        &source,
        "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"50\">\
         <rect width=\"100\" height=\"50\" fill=\"#c8102e\"/>\
         <text x=\"6\" y=\"30\" font-family=\"Nowhere Sans\" font-size=\"16\">new</text>\
         </svg>",
    )
    .unwrap();

    let mut ids = SequentialIdSource::new();
    let asset = assemblash_core::storage::import_asset(&directory, &source, &mut ids).unwrap();
    let id = asset.id.to_string();

    let mut document = assemblash_core::storage::load(&directory).unwrap();
    document.assets.push(asset);
    assemblash_core::storage::save(&document, &directory).unwrap();
    id
}

/// The document as it is on disk, for computing an expected answer the way the
/// other surfaces compute theirs.
fn document_on_disk(root: &Path) -> Document {
    assemblash_core::storage::load(&root.join("projects/poster")).unwrap()
}

/// A layer of a document state response, by id.
fn layer_of(state: &Value, id: &str) -> Value {
    fn find(layers: &[Value], id: &str) -> Option<Value> {
        for layer in layers {
            if layer["id"] == id {
                return Some(layer.clone());
            }
            if let Some(children) = layer["children"].as_array() {
                if let Some(found) = find(children, id) {
                    return Some(found);
                }
            }
        }
        None
    }
    find(state["document"]["layers"].as_array().unwrap(), id)
        .unwrap_or_else(|| panic!("no layer {id} in {state:#?}"))
}

/// `add_svg_layer` draws an asset that is already in the document.
///
/// The image tool's twin, and refused in the same place when the asset was
/// never imported — there is still no tool that reads a file from a path.
#[tokio::test]
async fn add_svg_layer_draws_an_imported_asset() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let asset = import_svg_asset(&root);

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();

    let before = document_bytes(&root);
    let dry = structured(
        &client
            .call_tool(call(
                "add_svg_layer",
                args(json!({
                    "x": 10.0, "y": 10.0, "width": 100.0, "height": 50.0,
                    "asset": asset,
                    "fit": "cover",
                    "dryRun": true
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(dry["dryRun"], true);
    assert_eq!(
        document_bytes(&root),
        before,
        "a dry run must change nothing"
    );

    let applied = structured(
        &client
            .call_tool(call(
                "add_svg_layer",
                args(json!({
                    "x": 10.0, "y": 10.0, "width": 100.0, "height": 50.0,
                    "asset": asset,
                    "fit": "cover",
                    "name": "the badge"
                })),
            ))
            .await
            .unwrap(),
    );
    let created = applied["created"][0].as_str().unwrap().to_owned();

    let state = structured(
        &client
            .call_tool(call("get_document_state", None))
            .await
            .unwrap(),
    );
    let layer = layer_of(&state, &created);
    assert_eq!(layer["type"], "svg");
    assert_eq!(layer["asset"], asset.as_str());
    assert_eq!(layer["fit"], "cover");
    assert_eq!(layer["name"], "the badge");

    // An asset nobody imported is refused by the operation layer, naming it.
    let refused = client
        .call_tool(call(
            "add_svg_layer",
            args(json!({
                "x": 0.0, "y": 0.0, "width": 10.0, "height": 10.0,
                "asset": "asset_00000000000000000000000099"
            })),
        ))
        .await
        .expect_err("an asset that is not in the document must be refused");
    let text = format!("{refused:?}");
    assert!(text.contains("operationRefused"), "{text}");
    assert!(
        text.contains("asset_00000000000000000000000099"),
        "the refusal should name the asset asked for: {text}"
    );

    client.cancel().await.unwrap();
}

/// `update_layer` sets line height, the one `UpdateLayer` field it omitted.
#[tokio::test]
async fn update_layer_sets_line_height() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();

    let changed = structured(
        &client
            .call_tool(call(
                "update_layer",
                args(json!({ "layerId": PLAIN, "lineHeight": 2.5 })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(changed["changed"][0], PLAIN);

    let state = structured(
        &client
            .call_tool(call("get_document_state", None))
            .await
            .unwrap(),
    );
    assert_eq!(
        layer_of(&state, PLAIN)["lineHeight"],
        2.5,
        "the one property the MCP update could not reach"
    );

    // And it is a change like any other: undo puts it back.
    client.call_tool(call("undo", None)).await.unwrap();
    let state = structured(
        &client
            .call_tool(call("get_document_state", None))
            .await
            .unwrap(),
    );
    assert_eq!(layer_of(&state, PLAIN)["lineHeight"], 1.2);

    client.cancel().await.unwrap();
}

/// `render_document` returns exactly what `GET .../preview.svg` serves.
#[tokio::test]
async fn render_document_returns_the_svg_the_http_preview_serves() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let client = connect(&root).await;
    let rendered = structured(
        &client
            .call_tool(call(
                "render_document",
                args(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    let svg = rendered["svg"].as_str().expect("SVG source").to_owned();
    assert_eq!(rendered["width"], 400);
    assert_eq!(rendered["height"], 300);

    // The expected answer is produced by the function the HTTP route calls, on
    // the document that is on disk, so the two surfaces cannot drift.
    let workspace = Workspace::open_or_create(&root).unwrap();
    let store = assemblash_renderer::store::FontStore::open(workspace.fonts_dir()).unwrap();
    let expected = assemblash_server::render::svg_for(
        &document_on_disk(&root),
        &root.join("projects/poster"),
        &store,
    )
    .unwrap();
    assert_eq!(
        svg.as_bytes(),
        expected.bytes.as_slice(),
        "MCP and HTTP must serve the same SVG"
    );

    client.cancel().await.unwrap();
}

/// `find_overlaps` reports the pairs the HTTP route and the command report.
#[tokio::test]
async fn find_overlaps_matches_the_http_route() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();

    // Two layers that certainly overlap, added through the tools.
    for y in [10.0_f64, 20.0] {
        client
            .call_tool(call(
                "add_text_layer",
                args(json!({
                    "x": 40.0, "y": y, "width": 120.0, "height": 60.0,
                    "text": "on top", "fontFamily": "Noto Sans", "fontSize": 12.0
                })),
            ))
            .await
            .unwrap();
    }

    let document = document_on_disk(&root);
    let ids = assemblash_core::layout::all_layer_ids(&document);
    let expected = assemblash_core::layout::find_overlaps(&document, &ids).unwrap();
    assert!(!expected.is_empty(), "the fixture should overlap somewhere");

    let reported = structured(&client.call_tool(call("find_overlaps", None)).await.unwrap());
    assert_eq!(
        reported["pairs"],
        serde_json::to_value(&expected).unwrap(),
        "MCP must report the same pairs, in the same order"
    );

    // Narrowing works the way the route's `?layers=` does.
    let narrowed = structured(
        &client
            .call_tool(call(
                "find_overlaps",
                args(json!({ "layerIds": [PLAIN, LOCKED] })),
            ))
            .await
            .unwrap(),
    );
    let chosen = vec![LayerId::new(PLAIN), LayerId::new(LOCKED)];
    assert_eq!(
        narrowed["pairs"],
        serde_json::to_value(assemblash_core::layout::find_overlaps(&document, &chosen).unwrap())
            .unwrap()
    );

    // A layer that is not there is refused, not answered about.
    let refused = client
        .call_tool(call(
            "find_overlaps",
            args(json!({ "layerIds": ["layer_00000000000000000000000099"] })),
        ))
        .await
        .expect_err("a layer that does not exist must be refused");
    assert!(
        format!("{refused:?}").contains("operationRefused"),
        "{refused:?}"
    );

    client.cancel().await.unwrap();
}

/// `create_project` makes a project the other tools can then use.
#[tokio::test]
async fn create_project_makes_an_openable_project() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let client = connect(&root).await;
    let made = structured(
        &client
            .call_tool(call(
                "create_project",
                args(json!({
                    "project": "flyer",
                    "width": 320.0,
                    "height": 180.0,
                    "background": "#101820",
                    "name": "Made by an agent"
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(made["id"], "flyer");
    assert_eq!(made["version"], 0);
    assert_eq!(made["layers"], 0);

    // It is on disk, with the canvas it was asked for.
    let document = assemblash_core::storage::load(&root.join("projects/flyer")).unwrap();
    assert_eq!(document.canvas.width, 320.0);
    assert_eq!(document.canvas.height, 180.0);
    assert_eq!(
        document
            .canvas
            .background
            .as_ref()
            .and_then(Color::as_solid)
            .map(assemblash_core::SolidColor::as_str),
        Some("#101820")
    );

    // And the rest of the server can see it: listed, opened, and written to.
    let projects = structured(&client.call_tool(call("list_projects", None)).await.unwrap());
    let ids: Vec<&str> = projects["projects"]
        .as_array()
        .unwrap()
        .iter()
        .map(|project| project["id"].as_str().unwrap())
        .collect();
    assert!(ids.contains(&"flyer"), "{ids:?}");

    let opened = structured(
        &client
            .call_tool(call("open_project", args(json!({ "project": "flyer" }))))
            .await
            .unwrap(),
    );
    assert_eq!(opened["project"], "flyer");
    client
        .call_tool(call(
            "add_text_layer",
            args(json!({
                "x": 10.0, "y": 10.0, "width": 200.0, "height": 40.0,
                "text": "hello", "fontFamily": "Noto Sans", "fontSize": 18.0
            })),
        ))
        .await
        .expect("a new project takes changes like any other");

    // A name that is really a path never reaches the filesystem, and a name
    // that is taken is refused rather than overwriting a project.
    let escaped = client
        .call_tool(call(
            "create_project",
            args(json!({ "project": "../../etc", "width": 10.0, "height": 10.0 })),
        ))
        .await
        .expect_err("a path-shaped project name must be refused");
    assert!(
        format!("{escaped:?}").contains("invalidProjectId"),
        "{escaped:?}"
    );
    let taken = client
        .call_tool(call(
            "create_project",
            args(json!({ "project": "poster", "width": 10.0, "height": 10.0 })),
        ))
        .await
        .expect_err("a project that already exists must not be overwritten");
    assert!(!format!("{taken:?}").is_empty());

    client.cancel().await.unwrap();
}

/// `export_document` reports what the export noticed (FR-11).
///
/// Advisory: the file is written either way, and the warnings never change a
/// pixel. The subject is the warnings channel over MCP — that the field is
/// always present, that a real warning arrives with its code and its layer,
/// and that the export still succeeds — not any particular producer. It used
/// an SVG asset with no font for that until 1.5.0, when that condition became
/// a refusal (see `tests/svg_asset_text.rs`); an over-tall text layer is a
/// warning that still fires, so the channel is still tested here.
#[tokio::test]
async fn export_document_refuses_cmyk() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();
    let refused = client
        .call_tool(call(
            "export_document",
            args(json!({ "name": "cmyk", "colorSpace": "cmyk" })),
        ))
        .await;
    let text = format!("{refused:?}");
    assert!(text.contains("colorSpaceNotSupported"), "{text}");
    assert!(!root.join("projects/poster/exports/cmyk.png").exists());
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn export_document_reports_content_outside_margins() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    // No operation sets margins in this build, so add them as a hand edit
    // before the server opens the project.
    let path = root.join("projects/poster/document.json");
    let mut document: Value =
        serde_json::from_str(&std::fs::read_to_string(&path).unwrap()).unwrap();
    document["canvas"]["margins"] = json!({ "top": 10, "right": 10, "bottom": 10, "left": 10 });
    std::fs::write(&path, serde_json::to_string_pretty(&document).unwrap()).unwrap();

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();
    let added = structured(
        &client
            .call_tool(call(
                "add_text_layer",
                args(json!({
                    "text": "edge",
                    "x": 4.0, "y": 40.0, "width": 120.0, "height": 40.0,
                    "fontFamily": "Noto Sans",
                    "fontSize": 12.0
                })),
            ))
            .await
            .unwrap(),
    );
    let created = added["created"][0].as_str().unwrap().to_owned();

    let exported = structured(
        &client
            .call_tool(call("export_document", args(json!({ "name": "proof" }))))
            .await
            .unwrap(),
    );
    let warnings = exported["warnings"].as_array().unwrap();
    assert!(
        warnings
            .iter()
            .any(|warning| warning["code"] == "contentOutsideMargins"
                && warning["layerId"] == created.as_str()),
        "{warnings:#?}"
    );
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn export_document_reports_export_warnings() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();

    // Nothing to say yet, and the field is there anyway.
    let quiet = structured(
        &client
            .call_tool(call("export_document", args(json!({ "name": "quiet" }))))
            .await
            .unwrap(),
    );
    assert_eq!(
        quiet["warnings"],
        json!([]),
        "warnings is always present, empty when there is nothing to say"
    );

    // A caption in a box shorter than one line of it: the text spills past the
    // bottom, which is surprising but not wrong — the file says exactly what
    // the document says, so it is a warning and not a refusal.
    let added = structured(
        &client
            .call_tool(call(
                "add_text_layer",
                args(json!({
                    "text": "spills",
                    "x": 10.0, "y": 10.0, "width": 200.0, "height": 10.0,
                    "fontFamily": "Noto Sans",
                    "fontSize": 24.0
                })),
            ))
            .await
            .unwrap(),
    );
    let created = added["created"][0].as_str().unwrap().to_owned();

    let noisy = structured(
        &client
            .call_tool(call("export_document", args(json!({ "name": "noisy" }))))
            .await
            .unwrap(),
    );
    let warnings = noisy["warnings"].as_array().unwrap();
    assert_eq!(warnings.len(), 1, "{warnings:#?}");
    assert_eq!(warnings[0]["code"], "textOverflowsBox");
    assert_eq!(warnings[0]["layerId"], created.as_str());
    assert!(warnings[0]["message"]
        .as_str()
        .unwrap()
        .contains("spills past the bottom"));

    // Advisory: the file was written regardless.
    assert_eq!(noisy["path"], "exports/noisy.png");
    assert!(root.join("projects/poster/exports/noisy.png").is_file());

    client.cancel().await.unwrap();
}

/// Convenience for asserting a JSON value is a non-empty string.
trait IsSomeStr {
    fn is_some_and_str(&self) -> bool;
}

impl IsSomeStr for Value {
    fn is_some_and_str(&self) -> bool {
        self.as_str().is_some_and(|text| !text.is_empty())
    }
}

/// An agent cannot see its own render, so a write says at once when the text
/// it just wrote does not fit. Before, the same words arrived only at export.
#[tokio::test]
async fn a_text_write_reports_what_the_export_would_report() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let client = connect(&root).await;

    let outcome = structured(
        &client
            .call_tool(call(
                "add_text_layer",
                args(json!({
                    "project": "poster",
                    "expectedVersion": 0,
                    "x": 0.0, "y": 0.0, "width": 120.0, "height": 12.0,
                    "text": "this line needs far more height than twelve pixels",
                    "fontFamily": "Noto Sans",
                    "fontSize": 24.0
                })),
            ))
            .await
            .unwrap(),
    );
    let codes: Vec<&str> = outcome["warnings"]
        .as_array()
        .unwrap()
        .iter()
        .map(|warning| warning["code"].as_str().unwrap())
        .collect();
    assert!(codes.contains(&"textOverflowsBox"), "{outcome}");
    let layer = outcome["created"][0].as_str().unwrap();
    assert!(
        outcome["warnings"][0]["layerId"] == json!(layer),
        "{outcome}"
    );

    // Making the box tall enough is one change, and it says nothing more.
    let fixed = structured(
        &client
            .call_tool(call(
                "set_layer_box",
                args(json!({
                    "project": "poster",
                    "expectedVersion": 1,
                    "layerId": layer,
                    "y": 20.0,
                    "height": 260.0
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(fixed["version"], 2, "one transaction, not two: {fixed}");
    let after: Vec<&str> = fixed["warnings"]
        .as_array()
        .map(|warnings| {
            warnings
                .iter()
                .map(|warning| warning["code"].as_str().unwrap())
                .collect()
        })
        .unwrap_or_default();
    assert!(
        !after.contains(&"textOverflowsBox"),
        "the text fits its box now: {fixed}"
    );

    // One undo puts the box back, because it was one transaction.
    client
        .call_tool(call("undo", args(json!({ "project": "poster" }))))
        .await
        .unwrap();
    let state = structured(
        &client
            .call_tool(call(
                "get_document_state",
                args(json!({ "project": "poster" })),
            ))
            .await
            .unwrap(),
    );
    let placed = layer_of(&state, layer);
    assert_eq!(placed["transform"]["height"], 12.0);
    assert_eq!(placed["transform"]["y"], 0.0);
    client.cancel().await.unwrap();
}

/// An export never replaces a file unless the call says so.
#[tokio::test]
async fn an_export_refuses_to_replace_a_file_unless_asked() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let client = connect(&root).await;

    let first = structured(
        &client
            .call_tool(call(
                "export_document",
                args(json!({ "project": "poster", "name": "sheet" })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(first["path"], "exports/sheet.png");
    assert_eq!(first["replaced"], false);

    let again = client
        .call_tool(call(
            "export_document",
            args(json!({ "project": "poster", "name": "sheet" })),
        ))
        .await;
    let refusal = format!("{:?}", again.unwrap_err());
    assert!(refusal.contains("exportExists"), "{refusal}");

    let replaced = structured(
        &client
            .call_tool(call(
                "export_document",
                args(json!({ "project": "poster", "name": "sheet", "overwrite": true })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(replaced["replaced"], true);
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn unsupported_creation_paints_and_image_shape_fills_are_refused_without_writes() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let client = connect(&root).await;
    for (project, width, background) in [
        ("invalid-dimension", -1, "#ffffff"),
        ("invalid-color", 40, "#invalid"),
    ] {
        let refused = client
            .call_tool(call(
                "create_project",
                args(json!({
                    "project": project, "width": width, "height": 20, "background": background
                })),
            ))
            .await
            .unwrap_err();
        assert!(
            format!("{refused:?}").contains("invalidDocument"),
            "{refused:?}"
        );
        assert!(!root.join("projects").join(project).exists());
    }
    let refused = client
        .call_tool(call(
            "create_project",
            args(json!({
                "project": "invalid", "width": 40, "height": 20, "background": { "kind": "conic" }
            })),
        ))
        .await
        .unwrap_err();
    assert!(
        format!("{refused:?}").contains("operationRefused"),
        "{refused:?}"
    );
    assert!(!root.join("projects/invalid").exists());

    let path = root.join("projects/poster/document.json");
    let before = std::fs::read(&path).unwrap();
    for fill in [
        json!("asset_background"),
        json!({ "kind": "image", "asset": "asset_background" }),
    ] {
        let refused = client
            .call_tool(call(
                "add_shape_layer",
                args(json!({
                    "project": "poster", "x": 0, "y": 0, "width": 10, "height": 10,
                    "shape": "rect", "fill": fill
                })),
            ))
            .await
            .unwrap_err();
        let message = format!("{refused:?}");
        assert!(message.contains("operationRefused"), "{message}");
        assert!(message.contains("image layer and clip"), "{message}");
        assert_eq!(std::fs::read(&path).unwrap(), before);
    }
    client.cancel().await.unwrap();
}

#[tokio::test]
async fn paint_tools_accept_gradient_objects_and_preserve_dry_run() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let client = connect(&root).await;
    let gradient = json!({
        "kind": "linear",
        "angle": 0.0,
        "stops": [
            { "offset": 0.0, "color": "#112233", "alpha": 1.0 },
            { "offset": 1.0, "color": "#ddeeff", "alpha": 1.0 }
        ]
    });

    let created = structured(
        &client
            .call_tool(call(
                "create_project",
                args(json!({
                    "project": "paint",
                    "width": 200.0,
                    "height": 120.0,
                    "background": gradient
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(created["id"], "paint");
    let directory = root.join("projects/paint");
    let initial = std::fs::read(directory.join("document.json")).unwrap();

    let dry_run = structured(
        &client
            .call_tool(call(
                "update_canvas",
                args(json!({
                    "background": gradient,
                    "dryRun": true,
                    "expectedVersion": 0
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(dry_run["dryRun"], true);
    assert_eq!(dry_run["version"], 0);
    assert_eq!(
        std::fs::read(directory.join("document.json")).unwrap(),
        initial
    );

    let updated = structured(
        &client
            .call_tool(call(
                "update_canvas",
                args(json!({ "background": gradient, "expectedVersion": 0 })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(updated["version"], 1);

    let shape = structured(
        &client
            .call_tool(call(
                "add_shape_layer",
                args(json!({
                    "shape": "rect",
                    "x": 10.0,
                    "y": 10.0,
                    "width": 80.0,
                    "height": 50.0,
                    "fill": gradient,
                    "stroke": { "color": gradient, "width": 2.0 },
                    "expectedVersion": 1
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(shape["version"], 2);

    let text = structured(
        &client
            .call_tool(call(
                "add_text_layer",
                args(json!({
                    "x": 10.0,
                    "y": 70.0,
                    "width": 150.0,
                    "height": 30.0,
                    "text": "paint",
                    "fontFamily": "Noto Sans",
                    "fontSize": 16.0,
                    "color": gradient,
                    "stroke": { "color": gradient, "width": 1.0 },
                    "expectedVersion": 2
                })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(text["version"], 3);

    let document = assemblash_core::storage::load(&directory).unwrap();
    let json = serde_json::to_value(&document).unwrap();
    assert_eq!(json["canvas"]["background"], gradient);
    assert_eq!(json["layers"][0]["fill"], gradient);
    assert_eq!(json["layers"][0]["stroke"]["color"], gradient);
    assert_eq!(json["layers"][1]["color"], gradient);
    assert_eq!(json["layers"][1]["stroke"]["color"], gradient);

    client.cancel().await.unwrap();
}

/// 1.17.1: a write goes to the page it names, or to the page of its layers.
/// Undo steps back through the whole project.
#[tokio::test]
async fn writes_reach_the_page_they_name_or_the_page_of_their_layers() {
    use assemblash_core::history::{Actor, ActorKind};
    use assemblash_core::ids::UlidIdSource;
    use assemblash_core::pages::ProjectPages;

    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let project = root.join("projects/poster");
    let (root_page, blank) = {
        let mut pages = ProjectPages::open(&project, None).unwrap();
        let actor = Actor::named(ActorKind::Human, "test");
        let blank = pages
            .insert_blank(1, 400.0, 300.0, &actor, None, &mut UlidIdSource)
            .unwrap();
        (
            pages.root_id().as_str().to_owned(),
            blank.as_str().to_owned(),
        )
    };
    let blank_layers = || {
        let path = project.join("pages").join(&blank).join("document.json");
        let document: Document =
            serde_json::from_str(&std::fs::read_to_string(path).unwrap()).unwrap();
        document.layers.len()
    };

    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();

    let text = |page: Option<&str>| {
        let mut value = json!({
            "x": 20.0, "y": 20.0, "width": 200.0, "height": 40.0,
            "text": "on a page",
            "fontFamily": "Noto Sans",
            "fontSize": 20.0
        });
        if let Some(page) = page {
            value["pageId"] = json!(page);
        }
        args(value)
    };

    // A dry run on the named page changes nothing and names the page.
    let mut dry = text(Some(&blank)).unwrap();
    dry.insert("dryRun".into(), json!(true));
    let dry = structured(
        &client
            .call_tool(call("add_text_layer", Some(dry)))
            .await
            .unwrap(),
    );
    assert_eq!(dry["pageId"], blank.as_str());
    assert_eq!(dry["version"], 0);
    assert_eq!(blank_layers(), 0);

    let added = structured(
        &client
            .call_tool(call("add_text_layer", text(Some(&blank))))
            .await
            .unwrap(),
    );
    assert_eq!(added["pageId"], blank.as_str());
    assert_eq!(added["version"], 1);
    assert_eq!(blank_layers(), 1);
    let created = added["created"][0].as_str().unwrap().to_owned();

    // Without a page, the page of the layer the write names.
    let moved = structured(
        &client
            .call_tool(call(
                "move_layer",
                args(json!({ "layerId": created, "dx": 5.0, "dy": 5.0 })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(moved["pageId"], blank.as_str());
    let moved_root = structured(
        &client
            .call_tool(call(
                "move_layer",
                args(json!({ "layerId": PLAIN, "dx": 5.0, "dy": 5.0 })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(moved_root["pageId"], root_page.as_str());

    // A layer on another page than the one named is refused.
    let refused = client
        .call_tool(call(
            "move_layer",
            args(json!({ "layerId": created, "dx": 1.0, "dy": 1.0, "pageId": root_page })),
        ))
        .await
        .expect_err("a layer on another page must be refused");
    assert!(
        format!("{refused:?}").contains("layerOnOtherPage"),
        "{refused:?}"
    );
    let refused = client
        .call_tool(call("add_text_layer", text(Some("../escape"))))
        .await
        .expect_err("an id that cannot name a page must be refused");
    assert!(
        format!("{refused:?}").contains("invalidPageId"),
        "{refused:?}"
    );

    // Undo steps back through the project, newest first, on any page.
    let undone = structured(&client.call_tool(call("undo", None)).await.unwrap());
    assert_eq!(undone["pageId"], root_page.as_str());
    let undone = structured(&client.call_tool(call("undo", None)).await.unwrap());
    assert_eq!(undone["pageId"], blank.as_str());
    let undone = structured(&client.call_tool(call("undo", None)).await.unwrap());
    assert_eq!(undone["pageId"], blank.as_str());
    assert_eq!(undone["version"], 0);
    assert_eq!(blank_layers(), 0);

    client.cancel().await.unwrap();
}

/// 1.17.1: `list_pages` and `change_pages`, with a dry run, the page-list
/// check, protection and undo.
#[tokio::test]
async fn change_pages_inserts_moves_and_removes_pages_with_the_safeguards() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();
    let list = || async { structured(&client.call_tool(call("list_pages", None)).await.unwrap()) };
    let change = |value: Value| call("change_pages", args(value));

    let listed = list().await;
    let first = listed["root"].as_str().unwrap().to_owned();
    assert_eq!(listed["pages"].as_array().unwrap().len(), 1);

    // A dry run changes nothing.
    let dry = structured(
        &client
            .call_tool(change(
                json!({ "change": { "action": "insert" }, "dryRun": true }),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(dry["dryRun"], true);
    assert!(dry["transaction"].is_null());
    assert_eq!(list().await["pages"].as_array().unwrap().len(), 1);
    assert!(!root.join("projects/poster/pages.json").exists());

    let added = structured(
        &client
            .call_tool(change(json!({
                "change": { "action": "insert", "width": 200.0, "height": 100.0 },
                "expectedPages": [first]
            })))
            .await
            .unwrap(),
    );
    let blank = added["pageIds"][0].as_str().unwrap().to_owned();
    assert_eq!(added["pages"], json!([first, blank]));
    let listed = list().await;
    assert_eq!(listed["pages"][1]["width"], 200.0);

    // A stale page list is refused.
    let stale = client
        .call_tool(change(json!({
            "change": { "action": "move", "pageId": blank, "to": 0 },
            "expectedPages": [first]
        })))
        .await
        .expect_err("a stale page list must be refused");
    assert!(
        format!("{stale:?}").contains("pageListChanged"),
        "{stale:?}"
    );

    // The first page holds a protected and a locked layer: it stays, also
    // in a dry run.
    for dry_run in [true, false] {
        let kept = client
            .call_tool(change(json!({
                "change": { "action": "remove", "pageId": first },
                "dryRun": dry_run
            })))
            .await
            .expect_err("a page with a protected layer must stay");
        assert!(
            format!("{kept:?}").contains("pageHasProtectedLayer"),
            "{kept:?}"
        );
    }

    let moved = structured(
        &client
            .call_tool(change(
                json!({ "change": { "action": "move", "pageId": blank, "to": 0 } }),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(moved["pages"], json!([blank, first]));
    let removed = structured(
        &client
            .call_tool(change(
                json!({ "change": { "action": "remove", "pageId": blank } }),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(removed["pages"], json!([first]));

    // Undo steps back over the removal, then the move.
    client.call_tool(call("undo", None)).await.unwrap();
    let pages: Vec<Value> = list().await["pages"]
        .as_array()
        .unwrap()
        .iter()
        .map(|page| page["pageId"].clone())
        .collect();
    assert_eq!(pages, vec![json!(blank), json!(first)]);

    client.cancel().await.unwrap();
}

/// 1.17.1: the read tools and the export read one page, and a PDF export
/// holds every page (D63).
#[tokio::test]
async fn reads_and_exports_reach_one_page_and_a_pdf_holds_every_page() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let client = connect(&root).await;
    client
        .call_tool(call("open_project", args(json!({ "project": "poster" }))))
        .await
        .unwrap();
    let small = structured(
        &client
            .call_tool(call(
                "change_pages",
                args(json!({ "change": { "action": "insert", "width": 40.0, "height": 30.0 } })),
            ))
            .await
            .unwrap(),
    )["pageIds"][0]
        .as_str()
        .unwrap()
        .to_owned();
    let added = structured(
        &client
            .call_tool(call(
                "apply_operations",
                args(json!({
                    "label": "a box",
                    "pageId": small,
                    "operations": [{
                        "op": "create", "position": { "at": "root" },
                        "transform": { "x": 1, "y": 2, "width": 3, "height": 4 },
                        "type": "shape", "shape": { "kind": "rect" }, "fill": "#ff0000"
                    }]
                })),
            ))
            .await
            .unwrap(),
    );
    let layer = added["created"][0].as_str().unwrap().to_owned();

    let state = structured(
        &client
            .call_tool(call("get_document_state", args(json!({ "pageId": small }))))
            .await
            .unwrap(),
    );
    assert_eq!(state["document"]["canvas"]["width"], 40.0);
    let root_state = structured(
        &client
            .call_tool(call("get_document_state", None))
            .await
            .unwrap(),
    );
    assert_eq!(root_state["document"]["canvas"]["width"], 400.0);
    let layers = structured(
        &client
            .call_tool(call("list_layers", args(json!({ "pageId": small }))))
            .await
            .unwrap(),
    );
    assert_eq!(layers["layers"].as_array().unwrap().len(), 1);
    // Without a pageId, get_layer finds the layer on its page.
    let found = structured(
        &client
            .call_tool(call("get_layer", args(json!({ "layerId": layer }))))
            .await
            .unwrap(),
    );
    assert_eq!(found["id"], layer.as_str());
    // set_layer_box reads the layer on its page too.
    let boxed = structured(
        &client
            .call_tool(call(
                "set_layer_box",
                args(json!({ "layerId": layer, "x": 5.0 })),
            ))
            .await
            .unwrap(),
    );
    assert_eq!(boxed["pageId"], small.as_str());
    let svg = structured(
        &client
            .call_tool(call("render_document", args(json!({ "pageId": small }))))
            .await
            .unwrap(),
    );
    assert_eq!(svg["width"], 40);

    let export = |value: Value| call("export_document", args(value));
    let png = structured(
        &client
            .call_tool(export(json!({ "name": "small", "pageId": small })))
            .await
            .unwrap(),
    );
    assert_eq!(
        (png["width"].as_u64(), png["height"].as_u64()),
        (Some(40), Some(30))
    );
    let pdf = structured(
        &client
            .call_tool(export(json!({ "name": "all", "format": "pdf" })))
            .await
            .unwrap(),
    );
    assert_eq!(pdf["pages"], 2, "{pdf}");
    let one = structured(
        &client
            .call_tool(export(
                json!({ "name": "one", "format": "pdf", "pageId": small }),
            ))
            .await
            .unwrap(),
    );
    assert!(one["pages"].is_null(), "{one}");

    client.cancel().await.unwrap();
}

/// 1.17.7: undo and redo of one named step, the checked removal of a page
/// and generated layers that compare the revision. A dry run and a field in
/// the wrong place never report a success for a check that was not made.
#[tokio::test]
async fn checked_steps_removals_and_generated_layers_refuse_other_content() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace_with_project(&root);
    let client = connect(&root).await;
    let run = |tool: &'static str, value: Value| client.call_tool(call(tool, args(value)));
    run("open_project", json!({ "project": "poster" }))
        .await
        .unwrap();
    let list = || async { structured(&client.call_tool(call("list_pages", None)).await.unwrap()) };

    let qr = structured(&run("add_qr_layer", json!({ "data": "a" })).await.unwrap());
    let seen = list().await;
    assert_eq!(seen["undoStep"]["transaction"], qr["transaction"]);
    assert_eq!(seen["undoStep"]["actor"]["kind"], "agent");
    let revision = seen["pages"][0]["revision"].clone();
    run(
        "add_qr_layer",
        json!({ "data": "b", "expectedRevision": revision }),
    )
    .await
    .unwrap();
    run("change_pages", json!({ "change": { "action": "insert" } }))
        .await
        .unwrap();
    let before = list().await;
    let page = before["pages"][1]["pageId"].clone();

    let remove = |extra: Value| {
        let mut change = json!({ "action": "removeUnchanged", "pageId": page });
        change
            .as_object_mut()
            .unwrap()
            .extend(extra.as_object().unwrap().clone());
        change
    };
    let old = qr["transaction"].clone();
    for (tool, value, reason) in [
        (
            "undo",
            json!({ "expectedTransaction": old }),
            "historyStepChanged",
        ),
        (
            "undo",
            json!({ "expectedTransaction": old, "dryRun": true }),
            "historyStepChanged",
        ),
        (
            "redo",
            json!({ "expectedTransaction": old }),
            "historyStepChanged",
        ),
        ("undo", json!({ "expectedTransaction": null }), "null"),
        (
            "add_qr_layer",
            json!({ "data": "c", "expectedRevision": revision }),
            "versionConflict",
        ),
        (
            "regenerate_layer",
            json!({
                "layerId": qr["layerId"], "spec": { "kind": "qr", "data": "d" },
                "expectedRevision": revision
            }),
            "versionConflict",
        ),
        (
            "change_pages",
            json!({ "change": remove(json!({ "expectedRevision": revision })) }),
            "versionConflict",
        ),
        (
            "change_pages",
            json!({ "change": remove(json!({ "expectedRevision": null })) }),
            "expected",
        ),
        (
            "change_pages",
            json!({ "change": remove(json!({ "action": "remove", "expectedRevision": revision })) }),
            "removeUnchanged",
        ),
        (
            "change_pages",
            json!({ "change": { "action": "remove", "pageId": page }, "expectedRevision": revision }),
            "expectedRevision",
        ),
    ] {
        // A refusal of the engine is an error; an argument that does not
        // parse is a result with an error.
        let refused = match run(tool, value.clone()).await {
            Err(error) => format!("{error:?}"),
            Ok(result) => {
                assert_eq!(result.is_error, Some(true), "{tool} {value}: {result:?}");
                format!("{result:?}")
            }
        };
        assert!(refused.contains(reason), "{tool} {value}: {refused}");
    }
    assert_eq!(list().await, before);

    let top = before["undoStep"]["transaction"].clone();
    run(
        "undo",
        json!({ "expectedTransaction": top, "dryRun": true }),
    )
    .await
    .unwrap();
    assert_eq!(list().await, before);
    run("undo", json!({ "expectedTransaction": top }))
        .await
        .unwrap();
    assert_eq!(list().await["redoStep"]["transaction"], top);
    run("redo", json!({ "expectedTransaction": top }))
        .await
        .unwrap();
    let now = before["pages"][1]["revision"].clone();
    run(
        "change_pages",
        json!({ "change": remove(json!({ "expectedRevision": now })) }),
    )
    .await
    .unwrap();
    assert_eq!(list().await["pages"].as_array().unwrap().len(), 1);
    client.cancel().await.unwrap();
}
