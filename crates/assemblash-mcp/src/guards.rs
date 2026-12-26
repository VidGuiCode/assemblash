//! A guard that an agent names is obeyed, or the call is refused.
//!
//! Most tools ignore an argument that they do not know. For a guard, that is
//! dangerous: `delete_project` with `dryRun: true` deleted the project, and
//! `update_layer` with `expected_version` checked no version. A guard in
//! another place than `arguments` is the matter of [`crate::messages`].

use rmcp::model::Tool;
use serde_json::{Map, Value};

use crate::messages::short;

const DRY_RUN: &str = "dryRun";
const VERSION: &str = "expectedVersion";
const REVISION: &str = "expectedRevision";
const TRANSACTION: &str = "expectedTransaction";
const PAGES: &str = "expectedPages";
const GUARDS: [&str; 5] = [DRY_RUN, VERSION, REVISION, TRANSACTION, PAGES];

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

/// Whether a tool has nothing that a guard could protect. `open_project`
/// writes no file, but it decides which project the next calls change.
pub(crate) fn only_reads(tool: &str) -> bool {
    READ_ONLY.contains(&tool) && tool != "open_project"
}

/// Whether a call can have changed something, so that it must not run two
/// times. A tool that this program does not know can do that.
pub(crate) fn can_change(tool: &str) -> bool {
    !READ_ONLY.contains(&tool)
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
pub(crate) fn same_name(sent: &str, known: &str) -> bool {
    let plain = |name: &str| -> String {
        name.chars()
            .filter(|character| character.is_alphanumeric())
            .flat_map(char::to_lowercase)
            .collect()
    };
    plain(sent) == plain(known)
}

/// The guard that a name with this value asks for, in each spelling. `null`
/// asks for nothing, and `dryRun: false` neither.
pub(crate) fn guard(name: &str, value: &Value) -> Option<&'static str> {
    GUARDS.into_iter().find(|known| {
        same_name(name, known)
            && !value.is_null()
            && !(*known == DRY_RUN && *value == Value::Bool(false))
    })
}

/// Whether the tool obeys this guard in its `arguments`.
pub(crate) fn checks(tool: &Tool, guard: &str) -> bool {
    let known = tool.input_schema.get("properties");
    known.is_some_and(|known| known.get(guard).is_some())
        && !(guard == DRY_RUN && NO_DRY_RUN.contains(&tool.name.as_ref()))
}

/// The refusal of a guard that the tool does not check.
pub(crate) fn not_checked(tool: &str, guard: &str, sent: &str) -> String {
    let sent = short(sent);
    match guard {
        REVISION if tool == "change_pages" => format!(
            "{tool} checks `{REVISION}` only in `change`, with the action removeUnchanged, so \
             `{sent}` cannot protect anything here. Nothing was changed. Put it there, or send \
             the call without `{sent}` when the tool must really do it"
        ),
        DRY_RUN => format!(
            "{tool} has no dry run, so `{sent}` cannot protect anything. Nothing was changed. \
             Send the call without `{sent}` only when the tool must really do it"
        ),
        VERSION if matches!(tool, "delete_project" | "rename_project") => format!(
            "{tool} does not check a version, so `{sent}` cannot protect anything. Nothing \
             was changed. Read the project with get_document_state, then send the call \
             without `{sent}` when it must really be done"
        ),
        _ => format!(
            "{tool} does not check `{sent}`, so it cannot protect anything. Nothing was \
             changed. Send the call without `{sent}` only when the tool must really do it"
        ),
    }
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
    if only_reads(name) {
        return None;
    }
    let spelling = |sent: &str, known: &str| {
        let sent = short(sent);
        format!(
            "{name} does not know the argument `{sent}`; its name is `{known}`. Nothing was \
             changed. Send the call again with `{known}`"
        )
    };

    if checks(tool, DRY_RUN) {
        if let Some(sent) = asks_for_dry_run(arguments, DRY_RUN) {
            return Some(spelling(sent, DRY_RUN));
        }
    } else if let Some(sent) = asks_for_dry_run(arguments, "") {
        return Some(not_checked(name, DRY_RUN, sent));
    }

    if let Some(change) = arguments.get("change").and_then(Value::as_object) {
        if name == "change_pages" {
            if let Some(sent) = asks_for_dry_run(change, "").map(short) {
                return Some(format!(
                    "`{sent}` is not a part of a page change. Nothing was changed. For a dry \
                     run, put `{DRY_RUN}` beside `change`, not in it"
                ));
            }
            if let Some(sent) = misspelled(change, REVISION).map(short) {
                return Some(format!(
                    "a page change does not know `{sent}`; its name is `{REVISION}`, for the \
                     action removeUnchanged. Nothing was changed. Send the call again with \
                     `{REVISION}`"
                ));
            }
            let other = change.iter().find_map(|(sent, value)| {
                let known = guard(sent, value).filter(|known| *known != REVISION)?;
                Some((short(sent), known))
            });
            if let Some((sent, known)) = other {
                let next = if checks(tool, known) {
                    format!("Put `{known}` beside `change`, not in it")
                } else {
                    format!("{name} does not check `{known}`")
                };
                return Some(format!(
                    "`{sent}` is not a part of a page change. Nothing was changed. {next}"
                ));
            }
        }
    }
    if name == "render_variants" {
        let variants = arguments.get("variants").and_then(Value::as_array);
        let sent = variants
            .into_iter()
            .flatten()
            .filter_map(Value::as_object)
            .flatten()
            .find(|(sent, value)| guard(sent, value).is_some());
        if let Some(sent) = sent.map(|(sent, _)| short(sent)) {
            return Some(format!(
                "`{sent}` is not a part of a variant, and {name} does not check it. Nothing was \
                 changed. Send the call without `{sent}` only when the tool must really do it"
            ));
        }
    }

    [VERSION, REVISION, TRANSACTION, PAGES]
        .into_iter()
        .find_map(|known| {
            if checks(tool, known) {
                return misspelled(arguments, known).map(|sent| spelling(sent, known));
            }
            let (sent, _) = arguments
                .iter()
                .find(|(sent, value)| guard(sent, value) == Some(known))?;
            Some(not_checked(name, known, sent))
        })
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
                WITHOUT_GUARDS.contains(&name)
                    || NO_DRY_RUN.contains(&name)
                    || name == "open_project",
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

    /// Each tool that does something, and each guard: the tool has it in its
    /// schema, or the call is refused.
    #[test]
    fn a_guard_that_a_tool_does_not_check_is_refused_for_each_tool() {
        let router = AssemblashMcp::all_tools();
        for tool in router.list_all() {
            let name = tool.name.as_ref();
            let reads = READ_ONLY.contains(&name) && name != "open_project";
            for (guard, value) in [
                (DRY_RUN, json!(true)),
                (VERSION, json!(1)),
                (REVISION, json!("1-a")),
                (TRANSACTION, json!("txn_x")),
                ("expectedPages", json!(["x"])),
            ] {
                let has = tool.input_schema["properties"].get(guard).is_some()
                    && !(guard == DRY_RUN && NO_DRY_RUN.contains(&name));
                let refused = |sent: &Value| refusal(&tool, sent.as_object().unwrap());
                let answer = refused(&json!({ guard: value }));
                assert_eq!(answer.is_none(), has || reads, "{name} {guard}: {answer:?}");
                if let Some(text) = answer {
                    assert!(text.contains(name) && text.contains(guard), "{text}");
                    assert!(text.contains("Nothing was changed"), "{text}");
                }
                // No value asks for nothing.
                assert_eq!(refused(&json!({ guard: null })), None, "{name} {guard}");
            }
            assert_eq!(
                refusal(&tool, json!({ "dryRun": false }).as_object().unwrap()),
                None,
                "{name}"
            );
        }
    }

    /// `change_pages` checks the revision, but only in one place.
    #[test]
    fn a_revision_beside_a_page_change_is_told_where_it_belongs() {
        let router = AssemblashMcp::all_tools();
        let tool = router.get("change_pages").unwrap();
        for sent in [REVISION, "expected_revision"] {
            let arguments = json!({ "change": { "action": "remove" }, sent: "1-a" });
            let text = refusal(tool, arguments.as_object().unwrap()).unwrap();
            for part in [
                "only in `change`, with the action removeUnchanged",
                "Nothing was changed",
                "Put it there",
                sent,
            ] {
                assert!(text.contains(part), "{part}: {text}");
            }
        }
    }

    /// A client can send a name of each length. The answer has a part of it.
    #[test]
    fn a_refusal_has_only_a_part_of_a_long_name() {
        let router = AssemblashMcp::all_tools();
        // Signs do not count, so this is still the name of a guard.
        let long = |known: &str| format!("{known}{}", "-".repeat(5000));
        for tool in router.list_all() {
            for known in GUARDS {
                let name = long(known);
                let value = if known == DRY_RUN {
                    json!(true)
                } else {
                    json!("x")
                };
                for arguments in [
                    json!({ name.clone(): value }),
                    json!({ "change": { name.clone(): value } }),
                    json!({ "variants": [{ name.clone(): value }] }),
                ] {
                    if let Some(text) = refusal(&tool, arguments.as_object().unwrap()) {
                        assert!(text.chars().count() < 600, "{}: {text}", tool.name);
                    }
                }
            }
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
