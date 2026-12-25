//! The text of a client message, checked before a server reads it.
//!
//! JSON permits two equal names in one object, and each reader keeps only the
//! last one. A name beside `arguments` is in no reader's way at all. So
//! `delete_project` with `"dryRun":true,"dryRun":false`, or with `dryRun`
//! beside `arguments`, deleted the project. [`read`] refuses the first, and
//! [`misplaced`] the second.
//!
//! Each way to the tools uses it: [`crate::relay`], the server of one project
//! ([`crate::project_stdio`]) and the endpoint of the editor
//! ([`crate::hosted`]).

use std::sync::LazyLock;

use rmcp::model::{ErrorData, Tool};
use serde::de::{DeserializeSeed, MapAccess, SeqAccess, Visitor};
use serde_json::{json, Map, Value};

use crate::guards::{self, same_name};

/// JSON-RPC: the message is no request that a server can do.
const INVALID_REQUEST: i64 = -32600;

/// The arguments that say which project, page or layer a call is for. A test
/// compares this list with the schemas.
const SELECTORS: [&str; 10] = [
    "project",
    "newProject",
    "pageId",
    "pageIds",
    "pages",
    "pageNumbers",
    "layerId",
    "layerIds",
    "targetLayerId",
    "parent",
];

/// The names beside `arguments` that belong to the protocol and have answers
/// of the client in them. `_meta` and `task` have none.
const ANSWERS: [&str; 2] = ["inputResponses", "requestState"];

/// A message that must not reach a tool.
#[derive(Debug, Clone, PartialEq)]
pub(crate) struct Refusal {
    /// The id for the answer. `None`: a notification, which has no answer.
    pub(crate) id: Option<Value>,
    pub(crate) code: i64,
    pub(crate) reason: String,
    pub(crate) data: Option<Value>,
}

impl Refusal {
    fn new(message: &Value, code: i64, reason: String) -> Self {
        Self {
            id: message.get("id").cloned(),
            code,
            reason,
            data: None,
        }
    }

    /// The JSON-RPC answer, if the message can have one.
    pub(crate) fn answer(&self) -> Option<Value> {
        let id = self.id.as_ref()?;
        let mut error = json!({ "code": self.code, "message": self.reason });
        if let Some(data) = &self.data {
            error["data"] = data.clone();
        }
        Some(json!({ "jsonrpc": "2.0", "id": id, "error": error }))
    }
}

/// What a text is.
#[derive(Debug)]
pub(crate) enum Text {
    Message(Value),
    Refused(Refusal),
    /// No JSON for the reader that every server here uses. It must not go to
    /// another reader, which could find a message in it.
    Unreadable(serde_json::Error),
}

/// Reads the text of one message, and refuses a tool call with two equal
/// names in one object: the server would not see the first one.
///
/// A message without a tool call passes: its equal names protect nothing.
pub(crate) fn read(text: &[u8]) -> Text {
    let mut names = Names::default();
    let mut reader = serde_json::Deserializer::from_slice(text);
    let read = Reader {
        names: &mut names,
        top: true,
    }
    .deserialize(&mut reader)
    .and_then(|message| reader.end().map(|()| message));
    let message = match read {
        Ok(message) => message,
        Err(error) => return Text::Unreadable(error),
    };
    let call = message["method"] == "tools/call" || names.methods > 1;
    let Some(twice) = names.twice.filter(|_| call) else {
        return Text::Message(message);
    };
    let mut refusal = Refusal::new(
        &message,
        INVALID_REQUEST,
        format!(
            "the message has the name `{}` two times in one object, and only the last one would \
             count. Nothing was changed. Send each name one time",
            short(&twice)
        ),
    );
    if names.ids > 1 {
        // Nobody can say for which one the answer is.
        refusal.id = Some(Value::Null);
    }
    Text::Refused(refusal)
}

/// A name of the client for a message to it. It can be very long.
pub(crate) fn short(name: &str) -> String {
    if name.chars().count() <= 80 {
        return name.to_owned();
    }
    let mut cut: String = name.chars().take(79).collect();
    cut.push('…');
    cut
}

/// What [`Reader`] saw.
#[derive(Default)]
struct Names {
    /// The first name that an object has two times.
    twice: Option<String>,
    /// How often the message itself has these names.
    methods: usize,
    ids: usize,
}

/// Reads a [`Value`] as `serde_json` does, and remembers equal names.
struct Reader<'a> {
    names: &'a mut Names,
    top: bool,
}

impl<'de> DeserializeSeed<'de> for Reader<'_> {
    type Value = Value;

    fn deserialize<D: serde::Deserializer<'de>>(self, input: D) -> Result<Value, D::Error> {
        input.deserialize_any(self)
    }
}

impl<'de> Visitor<'de> for Reader<'_> {
    type Value = Value;

    fn expecting(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str("a JSON value")
    }

    fn visit_unit<E>(self) -> Result<Value, E> {
        Ok(Value::Null)
    }

    fn visit_bool<E>(self, value: bool) -> Result<Value, E> {
        Ok(Value::Bool(value))
    }

    fn visit_i64<E>(self, value: i64) -> Result<Value, E> {
        Ok(value.into())
    }

    fn visit_u64<E>(self, value: u64) -> Result<Value, E> {
        Ok(value.into())
    }

    fn visit_f64<E: serde::de::Error>(self, value: f64) -> Result<Value, E> {
        serde_json::Number::from_f64(value)
            .map(Value::Number)
            .ok_or_else(|| E::custom("number out of range"))
    }

    fn visit_str<E>(self, value: &str) -> Result<Value, E> {
        Ok(Value::String(value.to_owned()))
    }

    fn visit_string<E>(self, value: String) -> Result<Value, E> {
        Ok(Value::String(value))
    }

    fn visit_seq<A: SeqAccess<'de>>(self, mut items: A) -> Result<Value, A::Error> {
        let mut list = Vec::new();
        while let Some(item) = items.next_element_seed(Reader {
            names: self.names,
            top: false,
        })? {
            list.push(item);
        }
        Ok(Value::Array(list))
    }

    fn visit_map<A: MapAccess<'de>>(self, mut entries: A) -> Result<Value, A::Error> {
        let mut object = Map::new();
        while let Some(name) = entries.next_key::<String>()? {
            if self.top {
                self.names.methods += usize::from(name == "method");
                self.names.ids += usize::from(name == "id");
            }
            let value = entries.next_value_seed(Reader {
                names: self.names,
                top: false,
            })?;
            if self.names.twice.is_none() && object.contains_key(&name) {
                self.names.twice = Some(name.clone());
            }
            object.insert(name, value);
        }
        Ok(Value::Object(object))
    }
}

/// The projects that a server has.
#[derive(Debug, Clone, Copy)]
pub(crate) enum Holds<'a> {
    Workspace,
    /// One project, with this name.
    One(&'a str),
}

/// Where a name is that no tool reads.
#[derive(Debug, Clone, Copy)]
enum Place<'a> {
    BesideArguments,
    BesideParams,
    /// In `_meta` or in the `task` of the protocol. The own names of the
    /// client are here, so a project in it is not ours.
    Own(&'a str),
    /// Directly in an object that the tool does not know. The object is in
    /// one of the places above, or in `arguments`.
    Unknown(&'a str),
}

impl std::fmt::Display for Place<'_> {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::BesideArguments => f.write_str("beside `arguments`"),
            Self::BesideParams => f.write_str("beside `params`"),
            Self::Own(object) => write!(f, "in `{object}`"),
            Self::Unknown(object) => write!(f, "in `{}`", short(object)),
        }
    }
}

/// A name of the client in such a place.
struct Found<'a> {
    name: &'a str,
    value: &'a Value,
    place: Place<'a>,
}

/// Why a tool call has a guard or a target in a place where no tool reads it.
/// `None` when the call can go to its tool.
///
/// [`judge`] has the rules. The tool itself checks the names in `arguments`;
/// see [`guards::refusal`].
pub(crate) fn misplaced(message: &Value, holds: Holds) -> Option<Refusal> {
    if message["method"] != "tools/call" {
        return None;
    }
    let params = message.get("params")?.as_object()?;
    // The router makes each schema again, so the list is made one time.
    static TOOLS: LazyLock<Vec<Tool>> =
        LazyLock::new(|| crate::AssemblashMcp::all_tools().list_all());
    let name = params.get("name")?.as_str()?;
    let tool = TOOLS.iter().find(|tool| tool.name == name)?;
    let empty = Map::new();
    let arguments = params
        .get("arguments")
        .and_then(Value::as_object)
        .unwrap_or(&empty);
    let fault = find(message, params, arguments, tool)
        .iter()
        .find_map(|found| judge(tool, found, arguments, holds));
    let error = fault.or_else(|| {
        // Its names are the ones of a call, so nobody can say which call the
        // client means.
        message
            .get("arguments")
            .is_some_and(|value| !value.is_null())
            .then(|| {
                let reason = "`arguments` is beside `params`, where no tool reads it. Nothing was \
                              changed. Put `arguments` in `params` and send the call again";
                ErrorData::invalid_params(reason, None)
            })
    })?;
    Some(Refusal {
        data: error.data,
        ..Refusal::new(message, error.code.0.into(), error.message.into_owned())
    })
}

/// The one place with the rules for a name that no tool reads.
///
/// | The tool | Guard | Target |
/// |---|---|---|
/// | reads it, and `arguments` has the same value under the correct name | permitted | permitted |
/// | reads it, with another value or none | refused: "put it in `arguments`" | the same |
/// | does not read it | refused: "does not check" | permitted: it has no meaning there |
/// | only reads files | permitted | as the first two rows |
///
/// In `_meta` and `task`, only a guard counts. `null` asks for nothing, and
/// neither does `dryRun: false`. A server of one project uses it for each
/// call, so its name is always the same value.
fn judge(
    tool: &Tool,
    found: &Found,
    arguments: &Map<String, Value>,
    holds: Holds,
) -> Option<ErrorData> {
    let guard = guards::guard(found.name, found.value);
    let target = || {
        SELECTORS
            .into_iter()
            .find(|known| same_name(found.name, known) && !found.value.is_null())
    };
    // The name that the tool reads, in whatever spelling the client sent it.
    let known = guard.or_else(target)?;
    let reads = if guard.is_some() {
        guards::checks(tool, known)
    } else {
        takes(tool, known)
    };
    let permitted = if guard.is_some() {
        guards::only_reads(&tool.name)
    } else {
        !reads || matches!(found.place, Place::Own(_))
    };
    if permitted || (reads && arguments.get(known) == Some(found.value)) {
        return None;
    }
    if !reads {
        let reason = guards::not_checked(&tool.name, known, found.name);
        return Some(ErrorData::invalid_params(reason, None));
    }
    if let (Holds::One(held), "project", Some(asked)) = (holds, known, found.value.as_str()) {
        return (asked != held)
            .then(|| crate::server::to_error(crate::backend::holds_another_project(held, asked)));
    }
    let reason = format!(
        "`{}` is {}, where no tool reads it. Nothing was changed. Put `{known}` in `arguments` \
         and send the call again",
        short(found.name),
        found.place
    );
    Some(ErrorData::invalid_params(reason, None))
}

fn takes(tool: &Tool, name: &str) -> bool {
    let known = tool.input_schema.get("properties");
    known.is_some_and(|known| known.get(name).is_some())
}

/// Each name of a call in a place where no tool reads it, without the ones
/// that belong to the protocol there.
fn find<'a>(
    message: &'a Value,
    params: &'a Map<String, Value>,
    arguments: &'a Map<String, Value>,
    tool: &Tool,
) -> Vec<Found<'a>> {
    let mut all = Vec::new();
    let mut objects = Vec::new();
    let beside = params
        .iter()
        .filter(|(name, _)| !["name", "arguments"].contains(&name.as_str()))
        .map(|entry| (entry, Place::BesideArguments));
    let outside = message
        .as_object()
        .into_iter()
        .flatten()
        .filter(|(name, _)| {
            !["jsonrpc", "id", "method", "params", "arguments"].contains(&name.as_str())
        })
        .map(|entry| (entry, Place::BesideParams));
    for ((name, value), place) in beside.chain(outside) {
        // Beside `params`, the protocol has none of its names but `_meta`.
        let protocol = matches!(place, Place::BesideArguments);
        if name == "_meta" || (protocol && name == "task") {
            objects.push((value, Place::Own(name)));
        } else if !(protocol && ANSWERS.contains(&name.as_str())) {
            all.push(Found { name, value, place });
            objects.push((value, Place::Unknown(name)));
        }
    }
    for (name, value) in arguments {
        if !takes(tool, name) {
            objects.push((value, Place::Unknown(name)));
        }
    }
    for (object, place) in objects {
        for (name, value) in object.as_object().into_iter().flatten() {
            all.push(Found { name, value, place });
        }
    }
    all
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::panic)]

    use rmcp::model::ErrorCode;

    use super::*;

    fn call(tool: &str, arguments: Value) -> Value {
        json!({ "jsonrpc": "2.0", "id": 1, "method": "tools/call",
                "params": { "name": tool, "arguments": arguments } })
    }

    /// A new argument that says which project, page or layer a call is for
    /// is in the list, or somebody decides here that it is not one.
    #[test]
    fn each_target_in_a_schema_is_a_selector() {
        let mut used = std::collections::BTreeSet::new();
        for tool in crate::AssemblashMcp::all_tools().list_all() {
            let schema = &tool.input_schema;
            for name in schema["properties"].as_object().into_iter().flatten() {
                let name = name.0.as_str();
                let lower = name.to_lowercase();
                let target = ["project", "page", "layer", "parent"]
                    .iter()
                    .any(|part| lower.contains(part));
                let known = SELECTORS.contains(&name);
                if known {
                    used.insert(name.to_owned());
                }
                // A guard, the size of the paper, and new content.
                let other = ["expectedPages", "pageSize"].contains(&name)
                    || (tool.name == "insert_layer_tree" && name == "layers");
                assert!(known || other || !target, "{}: {name}", tool.name);
            }
        }
        // Beside `arguments`, this is the name of the tool.
        assert!(!SELECTORS.contains(&"name"));
        assert_eq!(used.len(), SELECTORS.len(), "{used:?}");
    }

    /// Each argument in its place passes, for each tool, with `null` beside.
    #[test]
    fn an_argument_in_its_place_is_never_misplaced() {
        for tool in crate::AssemblashMcp::all_tools().list_all() {
            let mut arguments = Map::new();
            for (name, _) in tool.input_schema["properties"]
                .as_object()
                .into_iter()
                .flatten()
            {
                // Data can have each name in it.
                let value = json!({ "dryRun": true, "project": "x", "expectedVersion": 1 });
                arguments.insert(name.clone(), value);
            }
            let mut message = call(&tool.name, Value::Object(arguments));
            assert_eq!(misplaced(&message, Holds::Workspace), None, "{}", tool.name);
            for name in SELECTORS.iter().chain(&["dryRun", "expectedVersion"]) {
                message["params"][*name] = Value::Null;
                message[*name] = Value::Null;
            }
            assert_eq!(misplaced(&message, Holds::Workspace), None, "{}", tool.name);
        }
    }

    /// The table of the rules, for each tool, place, name and spelling, and
    /// for each value that `arguments` can have. The cells are made here from
    /// the schemas, and not with [`judge`].
    #[test]
    fn each_cell_of_the_table_has_its_answer() {
        const GUARDS: [&str; 5] = [
            "dryRun",
            "expectedVersion",
            "expectedRevision",
            "expectedTransaction",
            "expectedPages",
        ];
        let snake = |name: &str| {
            let mut text = String::new();
            for letter in name.chars() {
                if letter.is_uppercase() {
                    text.push('_');
                }
                text.extend(letter.to_lowercase());
            }
            text
        };
        let capital = |name: &str| name[..1].to_uppercase() + &name[1..];
        let (mut cells, mut refused, mut wrong) = (0, 0, Vec::new());
        for tool in crate::AssemblashMcp::all_tools().list_all() {
            let name = tool.name.as_ref();
            for known in GUARDS.into_iter().chain(SELECTORS) {
                let is_guard = GUARDS.contains(&known);
                let reads = tool.input_schema["properties"].get(known).is_some()
                    && !(known == "dryRun" && guards::NO_DRY_RUN.contains(&name));
                let value = if known == "dryRun" {
                    json!(true)
                } else {
                    json!("x")
                };
                for sent in [known.to_owned(), snake(known), capital(known)] {
                    for (state, inside) in [
                        ("the same", json!({ known: value })),
                        ("another", json!({ known: "y" })),
                        ("null", json!({ known: null })),
                        ("none", json!({})),
                        // Only the name that the tool reads counts.
                        (
                            "the wrong name",
                            if sent == known {
                                json!({})
                            } else {
                                json!({ sent.clone(): value })
                            },
                        ),
                    ] {
                        for place in [
                            "beside arguments",
                            "beside params",
                            "_meta",
                            "_meta beside params",
                            "object in arguments",
                            "object beside arguments",
                            "object beside params",
                            "task",
                            "inputResponses",
                            "requestState",
                            "task beside params",
                            "inputResponses beside params",
                            "requestState beside params",
                        ] {
                            let mut message = call(name, inside.clone());
                            let object = json!({ sent.clone(): value });
                            match place {
                                "beside arguments" => message["params"][&sent] = value.clone(),
                                "beside params" => message[&sent] = value.clone(),
                                "_meta" => message["params"]["_meta"] = object,
                                "_meta beside params" => message["_meta"] = object,
                                "object in arguments" => {
                                    message["params"]["arguments"]["ownThing"] = object;
                                }
                                "object beside arguments" => {
                                    message["params"]["ownThing"] = object;
                                }
                                "object beside params" => message["ownThing"] = object,
                                _ => match place.split_once(' ') {
                                    Some((part, _)) => message[part] = object,
                                    None => message["params"][place] = object,
                                },
                            }
                            let same = state == "the same";
                            // The protocol has these two, for the client.
                            let free = ["inputResponses", "requestState"].contains(&place);
                            let want = if free {
                                None
                            } else if is_guard {
                                if guards::only_reads(name) || (reads && same) {
                                    None
                                } else if reads {
                                    Some("in `arguments` and send")
                                } else if known == "dryRun" {
                                    Some("has no dry run")
                                } else if name == "change_pages" && known == "expectedRevision" {
                                    Some("only in `change`, with the action removeUnchanged")
                                } else {
                                    Some("does not check")
                                }
                            } else if !reads
                                || same
                                || place.starts_with("_meta")
                                || place == "task"
                            {
                                None
                            } else {
                                Some("in `arguments` and send")
                            };
                            let got = misplaced(&message, Holds::Workspace);
                            cells += 1;
                            refused += usize::from(want.is_some());
                            let right = match (want, &got) {
                                (None, None) => true,
                                (Some(want), Some(got)) => {
                                    got.code == i64::from(ErrorCode::INVALID_PARAMS.0)
                                        && got.reason.contains(want)
                                        && got.reason.contains("Nothing was changed")
                                        // The text helps only with a name that
                                        // the tool reads, in the right place.
                                        && (!reads
                                            || got.reason.contains(&format!("Put `{known}`")))
                                }
                                _ => false,
                            };
                            if !right {
                                wrong.push(format!(
                                    "{name}, {sent} {place}, {state} in arguments: {want:?}, {got:?}"
                                ));
                            }
                        }
                    }
                }
            }
        }
        assert!(cells > 100_000 && refused > 10_000, "{refused} of {cells}");
        assert!(
            wrong.is_empty(),
            "{} of {cells} cells:\n{}",
            wrong.len(),
            wrong
                .iter()
                .step_by(wrong.len().div_ceil(25))
                .cloned()
                .collect::<Vec<_>>()
                .join("\n")
        );
    }

    /// A server of one project uses it for a call without `project`. So its
    /// name is the same value in each place, and another name gets the answer
    /// that it has in `arguments`.
    #[test]
    fn the_name_of_the_held_project_is_the_same_value() {
        for (name, permitted) in [("held", true), ("other", false)] {
            for place in ["beside", "object", "object beside"] {
                let mut message = call("move_layer", json!({}));
                match place {
                    "beside" => message["params"]["Project"] = json!(name),
                    "object" => {
                        message["params"]["arguments"]["own"] = json!({ "project": name });
                    }
                    _ => message["params"]["own"] = json!({ "project": name }),
                }
                let got = misplaced(&message, Holds::One("held"));
                assert_eq!(got.is_none(), permitted, "{name} {place}: {got:?}");
                if let Some(got) = got {
                    assert!(got.reason.contains("holds only"), "{}", got.reason);
                }
            }
        }
    }

    #[test]
    fn a_text_is_read_as_the_present_reader_reads_it() {
        for text in [
            r#"{"a":[1,-2,3.5,1e3,true,null,"\u00e9",{}],"b":{"c":18446744073709551615}}"#,
            "[1,2]",
            "5",
            r#"{"method":"ping","a":1,"a":2}"#,
        ] {
            let Text::Message(read) = read(text.as_bytes()) else {
                panic!("{text}");
            };
            assert_eq!(read, serde_json::from_str::<Value>(text).unwrap());
        }
        for text in ["", "{", "{} {}", "1e400", r#""\ud800""#, "\u{feff}{}"] {
            assert!(serde_json::from_str::<Value>(text).is_err(), "{text}");
            assert!(matches!(read(text.as_bytes()), Text::Unreadable(_)));
        }
    }

    /// A refusal has a part of a long name, and the id of its message.
    #[test]
    fn a_refusal_is_short_and_has_the_right_id() {
        let long = "é".repeat(5000);
        let text =
            format!(r#"{{"id":"a","method":"tools/call","params":{{"{long}":1,"{long}":2}}}}"#);
        let Text::Refused(refusal) = read(text.as_bytes()) else {
            panic!("not refused");
        };
        assert!(refusal.reason.chars().count() < 300);
        assert_eq!(refusal.answer().unwrap()["id"], "a");
        let Text::Refused(refusal) = read(br#"{"id":1,"id":1,"method":"tools/call"}"#) else {
            panic!("not refused");
        };
        assert_eq!(refusal.answer().unwrap()["id"], Value::Null);
        let Text::Refused(refusal) = read(br#"{"a":1,"a":1,"method":"tools/call"}"#) else {
            panic!("not refused");
        };
        assert_eq!(refusal.answer(), None);
    }
}
