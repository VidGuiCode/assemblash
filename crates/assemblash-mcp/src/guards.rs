//! A guard that an agent names is obeyed, or the call is refused.
//!
//! Most tools ignore an argument that they do not know. For a guard, that is
//! dangerous: `delete_project` with `dryRun: true` deleted the project, and
//! `update_layer` with `expected_version` checked no version.

use rmcp::model::Tool;
use serde_json::{Map, Value};

const DRY_RUN: &str = "dryRun";
const VERSION: &str = "expectedVersion";
const REVISION: &str = "expectedRevision";
const TRANSACTION: &str = "expectedTransaction";

/// The tools that only read. They have nothing to protect, so an argument
/// that they do not know stays without effect.
const READ_ONLY: [&str; 17] = [
    "find_overlaps",
    "get_canvas_preview",
    "get_document_state",
    "get_history",
    "get_layer",
    "get_page_set",
    "list_capabilities",
    "list_fonts",
    "list_layers",
    "list_page_sets",
    "list_pages",
    "list_presets",
    "list_projects",
    "list_slots",
    // Selects the project for the next calls.
    "open_project",
    "render_document",
    "validate_document",
];

/// Whether the answer of a tool only reads, and has something of the
/// workspace or of a project in it.
pub(crate) fn reads_workspace(tool: &str) -> bool {
    READ_ONLY.contains(&tool) && tool != "list_capabilities"
}

/// The tools that do something and have no `dryRun` and no
/// `expectedVersion`, for the instructions of the server. A test compares
/// this list with the schemas.
pub(crate) const WITHOUT_GUARDS: [&str; 9] = [
    "create_project",
    "delete_project",
    "duplicate_project",
    "export_document",
    "import_asset",
    "install_font_pack",
    "remove_font_family",
    "rename_project",
    "render_variants",
];

/// The tools that have `dryRun` in the schema, with the other arguments of a
/// change, and cannot do it: they import a file before the change.
pub(crate) const NO_DRY_RUN: [&str; 4] = [
    "add_chart_layer",
    "add_qr_layer",
    "add_table_layer",
    "regenerate_layer",
];

/// Whether two names are equal without letter case and without each character
/// that is not a letter or a digit: `dry-run` is `dryRun`.
fn same_name(sent: &str, known: &str) -> bool {
    let plain = |name: &str| -> String {
        name.chars()
            .filter(|character| character.is_alphanumeric())
            .flat_map(char::to_lowercase)
            .collect()
    };
    plain(sent) == plain(known)
}

/// The name in `arguments` that asks for a dry run and is not `except`.
fn asks_for_dry_run<'a>(arguments: &'a Map<String, Value>, except: &str) -> Option<&'a str> {
    arguments
        .iter()
        .filter(|(name, value)| {
            *name != except
                && same_name(name, DRY_RUN)
                && !matches!(value, Value::Null | Value::Bool(false))
        })
        .map(|(name, _)| name.as_str())
        .next()
}

/// Another spelling of `known` in `arguments` that has a value.
fn misspelled<'a>(arguments: &'a Map<String, Value>, known: &str) -> Option<&'a str> {
    arguments
        .iter()
        .filter(|(name, value)| *name != known && same_name(name, known) && !value.is_null())
        .map(|(name, _)| name.as_str())
        .next()
}

/// Why `tool` cannot obey a guard in `arguments`, and how to go on. `None`
/// when the call can run.
pub(crate) fn refusal(tool: &Tool, arguments: &Map<String, Value>) -> Option<String> {
    let name = tool.name.as_ref();
    if READ_ONLY.contains(&name) {
        return None;
    }
    let properties = tool.input_schema.get("properties");
    let takes = |argument: &str| properties.is_some_and(|known| known.get(argument).is_some());
    let spelling = |sent: &str, known: &str| {
        format!(
            "{name} does not know the argument `{sent}`; its name is `{known}`. Nothing was \
             changed. Send the call again with `{known}`"
        )
    };

    if takes(DRY_RUN) && !NO_DRY_RUN.contains(&name) {
        if let Some(sent) = asks_for_dry_run(arguments, DRY_RUN) {
            return Some(spelling(sent, DRY_RUN));
        }
    } else if let Some(sent) = asks_for_dry_run(arguments, "") {
        return Some(format!(
            "{name} has no dry run, so `{sent}` cannot protect anything. Nothing was changed. \
             Send the call without `{sent}` only when the tool must really do it"
        ));
    }

    if let Some(change) = arguments.get("change").and_then(Value::as_object) {
        if name == "change_pages" {
            if let Some(sent) = asks_for_dry_run(change, "") {
                return Some(format!(
                    "`{sent}` is not a part of a page change. Nothing was changed. For a dry \
                     run, put `{DRY_RUN}` beside `change`, not in it"
                ));
            }
            if let Some(sent) = misspelled(change, REVISION) {
                return Some(format!(
                    "a page change does not know `{sent}`; its name is `{REVISION}`, for the \
                     action removeUnchanged. Nothing was changed. Send the call again with \
                     `{REVISION}`"
                ));
            }
        }
    }

    if matches!(name, "delete_project" | "rename_project") {
        let correct = arguments
            .get(VERSION)
            .filter(|value| !value.is_null())
            .map(|_| VERSION);
        if let Some(sent) = correct.or_else(|| misspelled(arguments, VERSION)) {
            return Some(format!(
                "{name} does not check a version, so `{sent}` cannot protect anything. Nothing \
                 was changed. Read the project with get_document_state, then send the call \
                 without `{sent}` when it must really be done"
            ));
        }
    }

    [VERSION, REVISION, TRANSACTION]
        .into_iter()
        .filter(|known| takes(known))
        .find_map(|known| misspelled(arguments, known).map(|sent| spelling(sent, known)))
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use serde_json::json;

    use super::*;
    use crate::AssemblashMcp;

    /// A new tool that does something has a dry run, or somebody decides
    /// here that it has none.
    #[test]
    fn every_tool_has_a_dry_run_or_is_in_one_list() {
        let router = AssemblashMcp::all_tools();
        let tools = router.list_all();
        for tool in &tools {
            let name = tool.name.as_ref();
            let has = |argument: &str| tool.input_schema["properties"].get(argument).is_some();
            let lists = [
                has(DRY_RUN),
                READ_ONLY.contains(&name),
                WITHOUT_GUARDS.contains(&name),
            ];
            assert_eq!(
                lists.iter().filter(|is| **is).count(),
                1,
                "{name}: {lists:?}"
            );
            // The instructions say which tools check a version.
            assert_eq!(
                has(VERSION),
                has(DRY_RUN) && name != "change_pages",
                "{name}"
            );
            // Without a dry run, asking for one is refused. `tests/guards.rs`
            // runs the dry run of each other tool.
            let asked = json!({ "dryRun": true });
            assert_eq!(
                refusal(tool, asked.as_object().unwrap()).is_some(),
                WITHOUT_GUARDS.contains(&name) || NO_DRY_RUN.contains(&name),
                "{name}"
            );
        }
        for name in NO_DRY_RUN {
            let tool = router.get(name).unwrap();
            assert!(tool.input_schema["properties"].get(DRY_RUN).is_some());
        }
        for name in READ_ONLY.iter().chain(&WITHOUT_GUARDS) {
            assert!(tools.iter().any(|tool| tool.name == *name), "{name}");
        }
    }

    #[test]
    fn letter_case_and_signs_are_another_spelling() {
        for sent in [
            "dryRun",
            "dry_run",
            "dryrun",
            "DRY_RUN",
            "dry-run",
            "dry run",
            "dry.run",
            "--dry-run",
        ] {
            assert!(same_name(sent, DRY_RUN), "{sent}");
        }
        for sent in ["dryRuns", "dry", "run", "", "dryRun2"] {
            assert!(!same_name(sent, DRY_RUN), "{sent}");
        }
    }
}
