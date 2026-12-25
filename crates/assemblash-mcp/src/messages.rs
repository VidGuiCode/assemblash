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

use rmcp::model::Tool;
use serde::de::{DeserializeSeed, MapAccess, SeqAccess, Visitor};
use serde_json::{json, Map, Value};

use crate::guards::{self, same_name};

/// JSON-RPC: the message is no request that a server can do.
const INVALID_REQUEST: i64 = -32600;
/// JSON-RPC: the tool cannot do the call with these arguments.
const INVALID_PARAMS: i64 = -32602;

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

/// The names beside `arguments` that belong to the protocol.
const PROTOCOL: [&str; 4] = ["_meta", "task", "inputResponses", "requestState"];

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
fn short(name: &str) -> String {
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

/// A name in a place where no tool reads it.
struct Outside<'a> {
    name: &'a str,
    value: &'a Value,
    place: &'static str,
    /// The own names of the client are here, so a project or a page in it is
    /// not ours.
    meta: bool,
}

/// Why a tool call has a guard or a target in a place where no tool reads it.
/// `None` when the call can go to its tool.
///
/// The tool itself checks the names in `arguments`; see
/// [`guards::refusal`].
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
    let outside = outside(message, params);
    let refused = |reason| Some(Refusal::new(message, INVALID_PARAMS, reason));

    // The same value in both places has one meaning.
    let same = |found: &Outside| arguments.get(found.name) == Some(found.value);
    if !guards::only_reads(&tool.name) {
        for found in outside.iter().filter(|found| !same(found)) {
            if let Some(guard) = guards::guard(found.name, found.value) {
                return refused(guard_outside(tool, guard, found));
            }
        }
    }
    let schema = tool.input_schema.get("properties");
    let takes = |name: &str| schema.is_some_and(|known| known.get(name).is_some());
    for found in outside
        .iter()
        .filter(|found| !found.meta && !found.value.is_null() && !same(found))
    {
        let selector = SELECTORS
            .into_iter()
            .find(|known| same_name(found.name, known) && takes(known));
        match (selector, holds) {
            (None, _) => {}
            (Some("project"), Holds::One(held)) if found.value == held => {}
            (Some("project"), Holds::One(held)) if found.value.is_string() => {
                let asked = found.value.as_str().unwrap_or_default();
                let error =
                    crate::server::to_error(crate::backend::holds_another_project(held, asked));
                return Some(Refusal {
                    data: error.data,
                    ..Refusal::new(message, i64::from(error.code.0), error.message.into_owned())
                });
            }
            (Some(known), _) => {
                return refused(format!(
                    "`{}` is {}, where no tool reads it. Nothing was changed. Put `{known}` in \
                     `arguments` and send the call again",
                    short(found.name),
                    found.place
                ));
            }
        }
    }

    // An object that the tool does not know, with a name that would matter.
    if message
        .get("arguments")
        .is_some_and(|value| !value.is_null())
    {
        return refused(
            "`arguments` is beside `params`, where no tool reads it. Nothing was changed. Put \
             `arguments` in `params` and send the call again"
                .to_owned(),
        );
    }
    let inside = arguments.iter().filter(|(name, _)| !takes(name));
    let beside = outside
        .iter()
        .filter(|found| !found.meta)
        .map(|found| (found.name, found.value));
    for (name, value) in inside
        .map(|(name, value)| (name.as_str(), value))
        .chain(beside)
    {
        let hidden = value.as_object().and_then(|object| {
            object.iter().find_map(|(inner, value)| {
                let target = ["project", "pageId", "layerId"]
                    .into_iter()
                    .find(|known| same_name(inner, known) && !value.is_null());
                guards::guard(inner, value).or(target)
            })
        });
        if let Some(known) = hidden {
            return refused(format!(
                "`{}` is an object that {} does not know, so `{known}` in it has no effect. \
                 Nothing was changed. Put `{known}` directly in `arguments` and send the call \
                 again",
                short(name),
                tool.name
            ));
        }
    }
    None
}

/// The text for a guard beside `arguments`: where it must go, or that no
/// place helps.
fn guard_outside(tool: &Tool, guard: &'static str, found: &Outside) -> String {
    if !guards::checks(tool, guard) {
        return guards::not_checked(&tool.name, guard, &short(found.name));
    }
    format!(
        "`{}` is {}, where no tool reads it. Nothing was changed. Put `{guard}` in `arguments` \
         and send the call again",
        short(found.name),
        found.place
    )
}

/// Each name of a call that is not in `arguments` and not a part of the
/// protocol.
fn outside<'a>(message: &'a Value, params: &'a Map<String, Value>) -> Vec<Outside<'a>> {
    let mut found = Vec::new();
    let mut add = |object: Option<&'a Map<String, Value>>, own: &[&str], place, meta| {
        for (name, value) in object.into_iter().flatten() {
            if !own.contains(&name.as_str()) && (meta || !PROTOCOL.contains(&name.as_str())) {
                found.push(Outside {
                    name,
                    value,
                    place,
                    meta,
                });
            }
        }
    };
    let meta = |object: Option<&'a Value>| object.and_then(Value::as_object);
    add(
        Some(params),
        &["name", "arguments"],
        "beside `arguments`",
        false,
    );
    add(
        message.as_object(),
        &["jsonrpc", "id", "method", "params", "arguments"],
        "beside `params`",
        false,
    );
    add(meta(params.get("_meta")), &[], "in `_meta`", true);
    add(meta(message.get("_meta")), &[], "in `_meta`", true);
    found
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::panic)]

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
