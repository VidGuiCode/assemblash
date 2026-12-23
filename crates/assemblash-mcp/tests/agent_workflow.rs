//! The 1.16.0 agent workflow tools, through the real binary over stdio.
//!
//! * `import_asset` — an image or SVG from base64 bytes, so an agent needs no
//!   file on the server's disk (A2);
//! * `apply_operations` — several operations as one change (A3);
//! * `clip` and `effects` on `add_shape_layer` and `add_image_layer` (A3);
//! * `duplicate_project` — a copy with fresh ids, to start from a template.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::Path;

use assemblash_core::workspace::{ProjectId, Workspace};
use rmcp::model::{CallToolRequestParams, ContentBlock};
use rmcp::service::RunningService;
use rmcp::transport::TokioChildProcess;
use rmcp::{RoleClient, ServiceExt};
use serde_json::{json, Value};

mod support;

use support::binary;

/// A workspace with one empty project, `poster`.
fn workspace(root: &Path) {
    let workspace = Workspace::open_or_create(root).unwrap();
    let id = ProjectId::new("poster").unwrap();
    let directory = workspace.create_project_dir(&id).unwrap();
    let document = assemblash_core::Document::new(
        &mut assemblash_core::ids::SequentialIdSource::new(),
        200.0,
        100.0,
    );
    assemblash_core::storage::save(&document, &directory).unwrap();
}

fn document(root: &Path) -> Value {
    let text = std::fs::read_to_string(root.join("projects/poster/document.json")).unwrap();
    serde_json::from_str(&text).unwrap()
}

async fn connect(root: &Path) -> RunningService<RoleClient, ()> {
    let mut command = tokio::process::Command::new(binary());
    command.arg("mcp").arg("--workspace").arg(root);
    ().serve(TokioChildProcess::new(command).unwrap())
        .await
        .unwrap()
}

fn call(name: &'static str, value: Value) -> CallToolRequestParams {
    let mut params = CallToolRequestParams::default();
    params.name = name.into();
    params.arguments = value.as_object().cloned();
    params
}

/// The structured result of a successful call, or the error message.
async fn invoke(
    client: &RunningService<RoleClient, ()>,
    name: &'static str,
    value: Value,
) -> Result<Value, String> {
    match client.call_tool(call(name, value)).await {
        Ok(result) => {
            // A refused argument comes back as a tool result marked as an
            // error, with the message as its text.
            if result.is_error == Some(true) {
                return Err(result
                    .content
                    .iter()
                    .filter_map(|block| match block {
                        ContentBlock::Text(text) => Some(text.text.clone()),
                        _ => None,
                    })
                    .collect::<Vec<_>>()
                    .join("\n"));
            }
            if let Some(content) = &result.structured_content {
                return Ok(content.clone());
            }
            for block in &result.content {
                if let ContentBlock::Text(text) = block {
                    if let Ok(value) = serde_json::from_str::<Value>(&text.text) {
                        return Ok(value);
                    }
                }
            }
            panic!("no structured content in {result:#?}");
        }
        Err(error) => Err(error.to_string()),
    }
}

/// Standard base64, for the test's own input.
fn base64(bytes: &[u8]) -> String {
    const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::new();
    for chunk in bytes.chunks(3) {
        let mut word = [0u8; 3];
        word[..chunk.len()].copy_from_slice(chunk);
        let value = u32::from(word[0]) << 16 | u32::from(word[1]) << 8 | u32::from(word[2]);
        for index in 0..4 {
            if index <= chunk.len() {
                out.push(ALPHABET[(value >> (18 - 6 * index) & 63) as usize] as char);
            } else {
                out.push('=');
            }
        }
    }
    out
}

/// A 3 × 2 PNG.
fn png() -> Vec<u8> {
    let mut bytes = Vec::new();
    let mut encoder = png::Encoder::new(&mut bytes, 3, 2);
    encoder.set_color(png::ColorType::Rgba);
    encoder.set_depth(png::BitDepth::Eight);
    let mut writer = encoder.write_header().unwrap();
    writer.write_image_data(&[200u8; 3 * 2 * 4]).unwrap();
    writer.finish().unwrap();
    bytes
}

#[tokio::test]
async fn import_asset_takes_base64_bytes_and_the_asset_draws() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace(&root);
    let client = connect(&root).await;

    let imported = invoke(
        &client,
        "import_asset",
        json!({ "project": "poster", "filename": "dot.png", "dataBase64": base64(&png()) }),
    )
    .await
    .unwrap();
    assert_eq!(imported["mediaType"], "image/png", "{imported}");
    assert_eq!(imported["width"], 3);
    assert_eq!(imported["height"], 2);
    let asset = imported["asset"].as_str().unwrap().to_owned();
    assert!(root
        .join("projects/poster/assets")
        .join(imported["path"].as_str().unwrap())
        .is_file());
    assert_eq!(document(&root)["assets"][0]["id"], asset.as_str());

    let layer = invoke(
        &client,
        "add_image_layer",
        json!({ "project": "poster", "asset": asset, "x": 0, "y": 0, "width": 30, "height": 20 }),
    )
    .await
    .unwrap();
    assert_eq!(layer["created"].as_array().unwrap().len(), 1, "{layer}");

    // An SVG is sanitised on the way in: the script does not reach the disk.
    let svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"10\" height=\"10\">\
               <script>alert(1)</script><rect width=\"10\" height=\"10\"/></svg>";
    let imported = invoke(
        &client,
        "import_asset",
        json!({ "project": "poster", "filename": "mark.svg", "dataBase64": base64(svg.as_bytes()) }),
    )
    .await
    .unwrap();
    assert_eq!(imported["mediaType"], "image/svg+xml");
    let stored = std::fs::read_to_string(
        root.join("projects/poster/assets")
            .join(imported["path"].as_str().unwrap()),
    )
    .unwrap();
    assert!(!stored.contains("script"), "{stored}");
    invoke(
        &client,
        "add_svg_layer",
        json!({ "project": "poster", "asset": imported["asset"], "x": 0, "y": 0, "width": 10, "height": 10 }),
    )
    .await
    .unwrap();

    client.cancel().await.unwrap();
}

#[tokio::test]
async fn import_asset_refuses_bad_input_and_changes_nothing() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace(&root);
    let before = document(&root);
    let client = connect(&root).await;

    for (arguments, expected) in [
        (
            json!({ "project": "poster", "filename": "dot.png", "dataBase64": "not base64!" }),
            "base64",
        ),
        (
            json!({ "project": "poster", "filename": "../dot.png", "dataBase64": base64(&png()) }),
            "plain file name",
        ),
        (
            json!({ "project": "poster", "filename": "dot", "dataBase64": base64(&png()) }),
            "extension",
        ),
        (
            json!({ "project": "poster", "filename": "x.svg", "dataBase64": base64(b"<svg") }),
            "",
        ),
        (
            json!({ "project": "poster", "filename": "dot.png", "dataBase64": "", "path": "/etc" }),
            "",
        ),
    ] {
        let error = invoke(&client, "import_asset", arguments.clone())
            .await
            .expect_err(&format!("{arguments} was accepted"));
        assert!(error.contains(expected), "{arguments}: {error}");
    }
    assert_eq!(document(&root), before);

    client.cancel().await.unwrap();
}

/// Adds a rectangle and answers its id.
async fn rectangle(client: &RunningService<RoleClient, ()>, x: f64) -> String {
    let added = invoke(
        client,
        "add_shape_layer",
        json!({ "project": "poster", "shape": "rect", "x": x, "y": 0, "width": 20, "height": 20 }),
    )
    .await
    .unwrap();
    added["created"][0].as_str().unwrap().to_owned()
}

fn layer_x(document: &Value, id: &str) -> f64 {
    document["layers"]
        .as_array()
        .unwrap()
        .iter()
        .find(|layer| layer["id"] == id)
        .unwrap_or_else(|| panic!("no layer {id} in {document}"))["transform"]["x"]
        .as_f64()
        .unwrap()
}

#[tokio::test]
async fn apply_operations_is_one_change_and_one_undo() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace(&root);
    let client = connect(&root).await;
    let first = rectangle(&client, 0.0).await;
    let second = rectangle(&client, 40.0).await;
    let before = document(&root);
    let version = before["version"].as_u64().unwrap();

    let moves = json!([
        { "op": "move", "id": first, "dx": 5.0, "dy": 0.0 },
        { "op": "move", "id": second, "dx": 7.0, "dy": 0.0 },
        { "op": "move", "id": first, "dx": 1.0, "dy": 0.0 }
    ]);

    // A dry run reports and saves nothing.
    let dry = invoke(
        &client,
        "apply_operations",
        json!({ "project": "poster", "label": "Nudge", "operations": moves, "dryRun": true }),
    )
    .await
    .unwrap();
    assert_eq!(dry["dryRun"], true, "{dry}");
    assert_eq!(document(&root), before);

    // A stale version is refused, and nothing changes.
    let stale = invoke(
        &client,
        "apply_operations",
        json!({ "project": "poster", "label": "Nudge", "operations": moves,
                "expectedVersion": version - 1 }),
    )
    .await
    .expect_err("a stale version was accepted");
    assert!(stale.to_lowercase().contains("version"), "{stale}");
    assert_eq!(document(&root), before);

    // One refused operation refuses the batch.
    let refused = invoke(
        &client,
        "apply_operations",
        json!({ "project": "poster", "label": "Nudge", "operations": [
            { "op": "move", "id": first, "dx": 5.0, "dy": 0.0 },
            { "op": "move", "id": "layer_missing", "dx": 5.0, "dy": 0.0 }
        ] }),
    )
    .await
    .expect_err("a batch with a missing layer was accepted");
    assert!(refused.contains("layer_missing"), "{refused}");
    assert_eq!(document(&root), before);

    // Bad input is refused before anything is read.
    for (arguments, expected) in [
        (
            json!({ "project": "poster", "label": " ", "operations": moves }),
            "label",
        ),
        (
            json!({ "project": "poster", "label": "x", "operations": [] }),
            "at least one",
        ),
        (
            json!({ "project": "poster", "label": "x",
                    "operations": [{ "op": "move", "id": first, "dx": 1.0, "dy": 0.0, "extra": 1 }] }),
            "operation 0",
        ),
    ] {
        let error = invoke(&client, "apply_operations", arguments.clone())
            .await
            .expect_err(&format!("{arguments} was accepted"));
        assert!(error.contains(expected), "{arguments}: {error}");
    }
    assert_eq!(document(&root), before);

    let applied = invoke(
        &client,
        "apply_operations",
        json!({ "project": "poster", "label": "Nudge", "operations": moves,
                "expectedVersion": version }),
    )
    .await
    .unwrap();
    assert_eq!(applied["dryRun"], false);
    assert!(applied["transaction"].is_string(), "{applied}");
    let after = document(&root);
    assert_eq!(layer_x(&after, &first), 6.0);
    assert_eq!(layer_x(&after, &second), 47.0);

    // One undo reverts all three operations.
    invoke(&client, "undo", json!({ "project": "poster" }))
        .await
        .unwrap();
    let undone = document(&root);
    assert_eq!(layer_x(&undone, &first), 0.0);
    assert_eq!(layer_x(&undone, &second), 40.0);

    client.cancel().await.unwrap();
}

#[tokio::test]
async fn a_shape_takes_clip_and_effects_at_create_in_one_change() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace(&root);
    let client = connect(&root).await;

    let added = invoke(
        &client,
        "add_shape_layer",
        json!({ "project": "poster", "shape": "rect", "x": 10, "y": 10, "width": 50, "height": 40,
                "clip": { "shape": "ellipse" },
                "effects": [{ "type": "blur", "radius": 3 }] }),
    )
    .await
    .unwrap();
    let created = added["created"].as_array().unwrap();
    assert_eq!(created.len(), 1, "{added}");
    let id = created[0].as_str().unwrap();
    let document_now = document(&root);
    let layer = &document_now["layers"][0];
    assert_eq!(layer["id"], id);
    assert_eq!(layer["clip"]["shape"], "ellipse", "{layer}");
    assert_eq!(layer["effects"][0]["type"], "blur", "{layer}");

    // A dry run with effects saves nothing.
    invoke(
        &client,
        "add_shape_layer",
        json!({ "project": "poster", "shape": "ellipse", "x": 0, "y": 0, "width": 5, "height": 5,
                "effects": [{ "type": "blur", "radius": 1 }], "dryRun": true }),
    )
    .await
    .unwrap();
    assert_eq!(document(&root)["layers"].as_array().unwrap().len(), 1);

    // One undo removes the layer with its clip and effects.
    invoke(&client, "undo", json!({ "project": "poster" }))
        .await
        .unwrap();
    assert_eq!(document(&root)["layers"], json!([]));

    client.cancel().await.unwrap();
}

#[tokio::test]
async fn duplicate_project_makes_a_copy_with_fresh_ids() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    workspace(&root);
    let client = connect(&root).await;
    let shape = rectangle(&client, 0.0).await;

    let copied = invoke(
        &client,
        "duplicate_project",
        json!({ "project": "poster", "newProject": "poster-2", "name": "Second" }),
    )
    .await
    .unwrap();
    assert_eq!(copied["id"], "poster-2", "{copied}");
    let copy: Value = serde_json::from_str(
        &std::fs::read_to_string(root.join("projects/poster-2/document.json")).unwrap(),
    )
    .unwrap();
    assert_eq!(copy["name"], "Second");
    assert_eq!(copy["layers"].as_array().unwrap().len(), 1);
    assert_ne!(copy["layers"][0]["id"], shape.as_str());
    assert_ne!(copy["id"], document(&root)["id"]);

    // The guides go with the copy, and an edit of the copy stays in it.
    let columns = json!([{ "axis": "vertical", "position": 33.333 }, { "axis": "vertical", "position": 66.667 }]);
    invoke(
        &client,
        "update_canvas",
        json!({ "project": "poster", "guides": columns }),
    )
    .await
    .unwrap();
    let source = std::fs::read(root.join("projects/poster/document.json")).unwrap();
    invoke(
        &client,
        "duplicate_project",
        json!({ "project": "poster", "newProject": "poster-3" }),
    )
    .await
    .unwrap();
    let guides = || -> Value {
        let path = root.join("projects/poster-3/document.json");
        let text = std::fs::read_to_string(path).unwrap();
        serde_json::from_str::<Value>(&text).unwrap()["canvas"]["guides"].clone()
    };
    assert_eq!(guides(), columns);
    let one = json!([{ "axis": "horizontal", "position": 5.0 }]);
    let edit = json!({ "project": "poster-3", "guides": one });
    invoke(&client, "update_canvas", edit).await.unwrap();
    for (tool, wanted) in [("undo", &columns), ("redo", &one)] {
        invoke(&client, tool, json!({ "project": "poster-3" }))
            .await
            .unwrap();
        assert_eq!(guides(), *wanted, "{tool}");
    }
    assert_eq!(
        std::fs::read(root.join("projects/poster/document.json")).unwrap(),
        source
    );

    let taken = invoke(
        &client,
        "duplicate_project",
        json!({ "project": "poster", "newProject": "poster-2" }),
    )
    .await
    .expect_err("a taken id was accepted");
    assert!(taken.contains("already there"), "{taken}");

    client.cancel().await.unwrap();
}
