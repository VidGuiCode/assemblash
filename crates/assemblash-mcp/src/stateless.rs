//! A client that starts no session, in front of an editor that has one.
//!
//! Since the protocol 2026-07-28, a client can work without `initialize`.
//! Each of its requests then names the protocol, the client and what the
//! client can do, in `_meta`. The server in this process takes such a
//! request. The relay needs a session at the editor all the same: a session
//! belongs to one process, so no request can go to the editor of another
//! workspace, and a cancellation finds its request.
//!
//! So the relay starts the session itself, with [`own_initialize`]. Inside a
//! session, an editor refuses a request that names the protocol.
//! [`to_session`] removes the three names, and [`from_session`] gives the
//! answer the form that the server in this process gives it.
//!
//! The `_meta` of each request decides, and not the client. A message without
//! these names never changes, nor does its answer.

use rmcp::model::{
    ClientJsonRpcMessage, ClientRequest, ErrorCode, GetMeta as _, ProtocolVersion,
    RequestMetaObject,
};
use serde_json::{json, Map, Value};

use crate::messages::Refusal;

const PROTOCOL: &str = "io.modelcontextprotocol/protocolVersion";
const CLIENT: &str = "io.modelcontextprotocol/clientInfo";
const CAPABILITIES: &str = "io.modelcontextprotocol/clientCapabilities";

/// The protocol of the own session. Each editor with an MCP endpoint has it.
const SESSION_PROTOCOL: &str = "2025-06-18";

/// The `_meta` of a request that names the protocol 2026-07-28.
///
/// `server/discover` does not count: it asks which protocols there are. A
/// client that gets an error for it can still use `initialize`, and both
/// Claude Code and Codex do.
fn meta(message: &Value) -> Option<&Map<String, Value>> {
    let method = message.get("method")?;
    message.get("id")?;
    if method == "server/discover" {
        return None;
    }
    let meta = message.get("params")?.get("_meta")?.as_object()?;
    (meta.get(PROTOCOL)? == ProtocolVersion::V_2026_07_28.as_str()).then_some(meta)
}

/// The `initialize` for a client that sends none, made from its request.
/// `None` when the request does not show such a client.
pub(crate) fn own_initialize(message: &Value) -> Option<Value> {
    let sent = meta(message)?.get(CLIENT);
    let text = |name: &str| sent.and_then(|client| client.get(name)?.as_str());
    // A person sees the name in the editor. An editor refuses an `initialize`
    // without a name or a version, but the client may omit them.
    let client = match (text("name"), text("version")) {
        (Some(name), Some(version)) => json!({ "name": name, "version": version }),
        _ => json!({ "name": "MCP client", "version": "unknown" }),
    };
    Some(json!({
        "jsonrpc": "2.0",
        "id": "assemblash-relay",
        "method": "initialize",
        "params": {
            "protocolVersion": SESSION_PROTOCOL,
            "capabilities": {},
            "clientInfo": client,
        },
    }))
}

/// Whether the server in this process has a client from this message on.
/// Before that, a notification stops it. `ping` and `server/discover` leave it
/// in its first state.
pub(crate) fn opens(message: &Value) -> bool {
    let Ok(ClientJsonRpcMessage::Request(sent)) = serde_json::from_value(message.clone()) else {
        return false;
    };
    match &sent.request {
        ClientRequest::InitializeRequest(_) => true,
        ClientRequest::PingRequest(_) | ClientRequest::DiscoverRequest(_) => false,
        request => {
            let meta = request.get_meta();
            meta.missing_required_keys(&ProtocolVersion::V_2026_07_28)
                .is_empty()
                && meta
                    .protocol_version()
                    .is_some_and(|version| ProtocolVersion::KNOWN_VERSIONS.contains(&version))
        }
    }
}

/// The request for a session at the editor. `None` when it goes there as it
/// is, and a refusal when the server in this process would refuse it too.
pub(crate) fn to_session(message: &Value) -> Option<Result<Value, Refusal>> {
    let names = meta(message)?.clone();
    let missing = serde_json::from_value::<RequestMetaObject>(Value::Object(names))
        .map(|meta| meta.missing_required_keys(&ProtocolVersion::V_2026_07_28))
        .unwrap_or_else(|_| RequestMetaObject::DRAFT_REQUIRED_KEYS.to_vec());
    if !missing.is_empty() {
        return Some(Err(Refusal {
            id: message.get("id").cloned(),
            code: ErrorCode::INVALID_PARAMS.0.into(),
            reason: format!(
                "request _meta is missing or has malformed required fields: {}",
                missing.join(", ")
            ),
            data: None,
        }));
    }
    let mut message = message.clone();
    if let Some(meta) = message["params"]["_meta"].as_object_mut() {
        meta.retain(|name, _| ![PROTOCOL, CLIENT, CAPABILITIES].contains(&name.as_str()));
    }
    Some(Ok(message))
}

/// Gives an answer from a session the form of 2026-07-28. An error has the
/// same form in both, and so has the answer to `ping`.
pub(crate) fn from_session(method: &Value, answer: &mut Value) {
    if method == "ping" {
        return;
    }
    let Some(result) = answer.get_mut("result").and_then(Value::as_object_mut) else {
        return;
    };
    let mut complete = Map::new();
    complete.insert("resultType".to_owned(), json!("complete"));
    // As the server in this process says it.
    let scope = match method.as_str() {
        Some("tools/list") => Some("public"),
        Some("resources/list" | "resources/templates/list" | "prompts/list") => Some("private"),
        _ => None,
    };
    if let Some(scope) = scope {
        complete.insert("ttlMs".to_owned(), json!(0));
        complete.insert("cacheScope".to_owned(), json!(scope));
    }
    // What the editor says itself counts.
    complete.append(result);
    *result = complete;
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    fn call(meta: Value) -> Value {
        json!({ "jsonrpc": "2.0", "id": 7, "method": "tools/call", "params": {
            "name": "move_layer", "arguments": { "dx": 1 }, "_meta": meta } })
    }

    fn names() -> Value {
        json!({ PROTOCOL: "2026-07-28", CAPABILITIES: {},
                CLIENT: { "name": "one", "version": "2" } })
    }

    #[test]
    fn a_request_that_names_the_protocol_goes_to_a_session_without_the_names() {
        let mut sent = names();
        sent["progressToken"] = json!(3);
        sent["own.name/x"] = json!({ "protocolVersion": 1 });
        let translated = to_session(&call(sent)).unwrap().unwrap();
        let left = json!({ "progressToken": 3, "own.name/x": { "protocolVersion": 1 } });
        assert_eq!(translated, call(left));
    }

    /// The server in this process answers these itself, and an editor gets
    /// them as they are.
    #[test]
    fn other_messages_do_not_change() {
        let mut other = vec![call(json!({})), call(Value::Null), call(json!("text"))];
        for version in [
            json!("2025-11-25"),
            json!("2027-01-01"),
            json!(20260728),
            Value::Null,
        ] {
            let mut sent = names();
            sent[PROTOCOL] = version;
            other.push(call(sent));
        }
        let mut only = names();
        only.as_object_mut().unwrap().remove(PROTOCOL);
        other.push(call(only));
        let mut discover = call(names());
        discover["method"] = json!("server/discover");
        other.push(discover);
        let mut notification = call(names());
        notification.as_object_mut().unwrap().remove("id");
        notification["method"] = json!("notifications/cancelled");
        other.push(notification);
        // Beside `params`, no server reads it.
        let mut beside = call(json!({}));
        beside["_meta"] = names();
        other.push(beside);
        other.push(json!({ "jsonrpc": "2.0", "id": 1, "method": "tools/list" }));
        other.push(json!([]));
        for message in other {
            assert!(to_session(&message).is_none(), "{message}");
            assert!(own_initialize(&message).is_none(), "{message}");
        }
    }

    #[test]
    fn missing_capabilities_are_refused_as_the_local_server_refuses_them() {
        for capabilities in [None, Some(json!(3)), Some(Value::Null)] {
            let mut sent = names();
            match capabilities {
                Some(value) => sent[CAPABILITIES] = value,
                None => {
                    sent.as_object_mut().unwrap().remove(CAPABILITIES);
                }
            }
            let refusal = to_session(&call(sent)).unwrap().unwrap_err();
            assert_eq!((refusal.id, refusal.code), (Some(json!(7)), -32602));
            assert_eq!(
                refusal.reason,
                "request _meta is missing or has malformed required fields: \
                 io.modelcontextprotocol/clientCapabilities"
            );
        }
    }

    #[test]
    fn the_own_initialize_has_a_client_that_an_editor_takes() {
        let client = |sent: Option<Value>| {
            let mut meta = names();
            match sent {
                Some(value) => meta[CLIENT] = value,
                None => {
                    meta.as_object_mut().unwrap().remove(CLIENT);
                }
            }
            let own = own_initialize(&call(meta)).unwrap();
            assert_eq!(own["params"]["protocolVersion"], "2025-06-18");
            assert_eq!(own["params"]["capabilities"], json!({}));
            own["params"]["clientInfo"].clone()
        };
        assert_eq!(
            client(Some(
                json!({ "name": "one", "version": "2", "title": "One" })
            )),
            json!({ "name": "one", "version": "2" })
        );
        let fixed = json!({ "name": "MCP client", "version": "unknown" });
        for sent in [
            None,
            Some(json!({})),
            Some(json!({ "name": "one" })),
            Some(json!({ "name": "one", "version": 2 })),
            Some(json!("one")),
            Some(Value::Null),
        ] {
            assert_eq!(client(sent.clone()), fixed, "{sent:?}");
        }
    }

    #[test]
    fn an_answer_gets_the_form_of_the_protocol() {
        let answer = |method: &str, mut answer: Value| {
            from_session(&json!(method), &mut answer);
            answer.to_string()
        };
        assert_eq!(
            answer(
                "tools/call",
                json!({ "id": 1, "result": { "content": [] } })
            ),
            r#"{"id":1,"result":{"resultType":"complete","content":[]}}"#
        );
        assert_eq!(
            answer("tools/list", json!({ "id": 1, "result": { "tools": [] } })),
            r#"{"id":1,"result":{"resultType":"complete","ttlMs":0,"cacheScope":"public","tools":[]}}"#
        );
        // A newer editor can say it itself.
        assert_eq!(
            answer("tools/call", json!({ "result": { "resultType": "other" } })),
            r#"{"result":{"resultType":"other"}}"#
        );
        let error = json!({ "id": 1, "error": { "code": -32602, "message": "x" } });
        assert_eq!(answer("tools/call", error.clone()), error.to_string());
    }
}
