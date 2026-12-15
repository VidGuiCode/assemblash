//! Exercise the public stream through the same HTTP and access layers as Studio.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::io::{BufRead, BufReader, Read};
use std::time::Duration;

use assemblash_core::Workspace;
use assemblash_server::Server;
use serde_json::{json, Value};

/// Read the stream like EventSource. No private server state or test routes.
fn frames(reader: impl Read) -> impl Iterator<Item = (String, Value)> {
    let mut id = String::new();
    BufReader::new(reader).lines().filter_map(move |line| {
        let line = line.unwrap();
        if let Some(value) = line.strip_prefix("id:") {
            id = value.trim().to_owned();
        }
        let data = line.strip_prefix("data:")?;
        assert!(!id.is_empty());
        Some((
            std::mem::take(&mut id),
            serde_json::from_str(data.trim()).unwrap(),
        ))
    })
}

#[tokio::test]
async fn browser_cookie_bearer_replay_and_shutdown_work_over_a_real_socket() {
    let dir = tempfile::tempdir().unwrap();
    let mut workspace = Workspace::open_or_create(dir.path()).unwrap();
    let mut config = workspace.config().clone();
    let token = "event-test-token";
    config.token = Some(token.to_owned());
    workspace.set_config(config).unwrap();
    let server = Server::bind(workspace, 0, Default::default())
        .await
        .unwrap();
    let base = server.url();
    let stop = server.stop_handle();
    let task = tokio::spawn(server.serve());
    tokio::task::spawn_blocking(move || {
        let agent: ureq::Agent = ureq::Agent::config_builder()
            .http_status_as_error(false)
            .timeout_global(Some(Duration::from_secs(20)))
            .build()
            .into();
        let url = format!("{base}/api/events");
        let bearer = format!("Bearer {token}");
        for path in ["events", "activity", "schema/event"] {
            let response = agent.get(format!("{base}/api/{path}")).call().unwrap();
            assert_eq!(response.status().as_u16(), 401);
        }
        let mut schema = agent
            .get(format!("{base}/api/schema/event"))
            .header("authorization", &bearer)
            .call()
            .unwrap();
        assert_eq!(schema.headers()["content-type"], "application/schema+json");
        assert_eq!(
            schema.body_mut().read_to_string().unwrap(),
            assemblash_server::events::event_schema_json()
        );
        let session = agent
            .post(format!("{base}/api/browser-session"))
            .header("authorization", &bearer)
            .send_empty()
            .unwrap();
        let cookie = session.headers()["set-cookie"]
            .to_str()
            .unwrap()
            .split(';')
            .next()
            .unwrap();
        let response = agent.get(&url).header("cookie", cookie).call().unwrap();
        assert_eq!(response.status().as_u16(), 200);
        assert_eq!(response.headers()["content-type"], "text/event-stream");
        assert_eq!(
            response.headers()["cache-control"],
            "no-store, no-transform"
        );
        let mut live = frames(response.into_body().into_reader());
        let (initial, snapshot) = live.next().unwrap();
        assert_eq!(
            snapshot,
            json!({"type":"snapshot","activity":[],"agents":[]})
        );

        let post = |path: &str, body: Value| {
            let response = agent
                .post(format!("{base}/api/projects{path}"))
                .header("authorization", &bearer)
                .header("content-type", "application/json")
                .send(body.to_string())
                .unwrap();
            assert!(response.status().is_success());
        };
        post("", json!({"id":"poster","width":120,"height":120}));
        let (created, change) = live.next().unwrap();
        assert_ne!(initial, created);
        assert_eq!(change["type"], "workspace");
        drop(live);

        // Both writes happen while disconnected. Resume immediately after
        // the acknowledged workspace change and deliver the two edits once.
        for width in [140, 180] {
            post(
                "/poster/operations",
                json!({"operation":{"op":"updateCanvas","width":width}}),
            );
        }
        let stream = |last: &str| {
            let response = agent
                .get(&url)
                .header("authorization", &bearer)
                .header("last-event-id", last)
                .call()
                .unwrap();
            frames(response.into_body().into_reader())
        };
        let mut replay = stream(&created);
        for sequence in 1..=2 {
            let (id, message) = replay.next().unwrap();
            assert_ne!(created, id);
            assert_eq!(message["type"], "project");
            let edit = &message["activity"];
            assert_eq!(edit["project"], "poster");
            assert_eq!(edit["source"], "http");
            assert_eq!(edit["operation"], "updateCanvas");
            assert_eq!(edit["sequence"], sequence);
            assert_eq!(edit["version"], sequence);
            assert!(edit["committedAt"].as_u64().unwrap() > 0);
            assert!(!message.to_string().contains(token));
        }
        let (current, reset) = stream("another-instance.1").next().unwrap();
        assert_eq!(reset["type"], "snapshot");
        assert_eq!(reset["activity"].as_array().unwrap().len(), 2);
        assert_eq!(stream("invalid").next().unwrap(), (current.clone(), reset));
        // A second client resumes at the current cursor. It must not get a
        // duplicate snapshot, even when the next change has the same version.
        let mut caught_up = stream(&current);
        let imported = agent
            .post(format!("{base}/api/projects/poster/assets?filename=stamp.svg"))
            .header("authorization", &bearer)
            .header("content-type", "image/svg+xml")
            .send(r#"<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>"#)
            .unwrap();
        assert_eq!(imported.status().as_u16(), 201);
        let asset = replay.next().unwrap();
        assert_eq!(asset.1["type"], "assets");
        assert_eq!(asset.1["version"], 2);
        assert_eq!(asset.1["project"], "poster");
        assert!(!asset.1.to_string().contains("stamp"));
        assert_eq!(caught_up.next().unwrap(), asset);
        drop(caught_up);
        post(
            "/poster/operations",
            json!({"operation":{"op":"updateCanvas","width":240}}),
        );
        assert_eq!(replay.next().unwrap().1["activity"]["sequence"], 3);

        // A live, idle connection must not keep graceful shutdown waiting.
        stop.send(true).unwrap();
        assert!(replay.next().is_none());
    })
    .await
    .unwrap();
    tokio::time::timeout(Duration::from_secs(10), task)
        .await
        .unwrap()
        .unwrap()
        .unwrap();
}
