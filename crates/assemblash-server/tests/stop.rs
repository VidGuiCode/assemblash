//! Stopping a server from the page or the command line.
//!
//! `POST /api/shutdown` is how the page stops a friendly server. A person at
//! a terminal presses Ctrl-C instead, and the command line needs the same
//! graceful stop for that: in-flight requests finish, and every open project
//! is released rather than left locked. This covers the handle that does it.
//! The signal itself belongs to the command line and is not simulated here.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::time::Duration;

use assemblash_core::workspace::Workspace;
use assemblash_server::Server;

/// Send the headers separately. The client waits for the server to read the
/// body before it sends the two bytes. Closing first can reset the connection
/// on Windows and lose the shutdown response.
#[tokio::test(flavor = "multi_thread", worker_threads = 2)]
async fn shutdown_reads_the_request_before_stopping() {
    use std::io::{Read as _, Write as _};
    use std::net::TcpStream;

    let directory = tempfile::tempdir().unwrap();
    let workspace = Workspace::open_or_create(directory.path()).unwrap();
    let server = Server::bind_with(
        workspace,
        0,
        Default::default(),
        assemblash_server::Shutdown::Allowed,
    )
    .await
    .unwrap();
    let address = server.address();
    let serving = tokio::spawn(server.serve());
    let mut client = TcpStream::connect(address).unwrap();
    client
        .set_read_timeout(Some(Duration::from_secs(10)))
        .unwrap();
    write!(
        client,
        "POST /api/shutdown HTTP/1.1\r\nHost: {address}\r\nConnection: close\r\n\
         Content-Length: 2\r\nExpect: 100-continue\r\n\r\n"
    )
    .unwrap();
    const EXPECTED: &[u8] = b"HTTP/1.1 100 Continue\r\n\r\n";
    let mut interim = [0; EXPECTED.len()];
    client.read_exact(&mut interim).unwrap();
    assert_eq!(&interim, EXPECTED);
    client.write_all(b"{}").unwrap();
    let mut response = String::new();
    client.read_to_string(&mut response).unwrap();
    assert!(response.starts_with("HTTP/1.1 200 OK"));
    assert!(response.ends_with(r#"{"stopping":true}"#));
    tokio::time::timeout(Duration::from_secs(10), serving)
        .await
        .unwrap()
        .unwrap()
        .unwrap();
}

#[test]
fn the_stop_handle_ends_serving_and_releases_the_projects() {
    let directory = tempfile::tempdir().unwrap();
    let root = directory.path().join("workspace");
    let workspace = Workspace::open_or_create(&root).unwrap();
    let id = assemblash_core::workspace::ProjectId::new("held").unwrap();
    let project = workspace.create_project_dir(&id).unwrap();
    let document = assemblash_core::Document::new(
        &mut assemblash_core::ids::SequentialIdSource::new(),
        100.0,
        100.0,
    );
    drop(assemblash_core::Session::create(&project, document, Some(1)).unwrap());
    let lock = project.join(assemblash_core::session::LOCK_FILE);
    assert!(!lock.exists());

    let (ready, started) = std::sync::mpsc::channel();
    let (ended, stopped) = std::sync::mpsc::channel();
    std::thread::spawn(move || {
        let runtime = tokio::runtime::Builder::new_current_thread()
            .enable_all()
            .build()
            .unwrap();
        runtime.block_on(async move {
            let server = Server::bind(workspace, 0, Default::default())
                .await
                .unwrap();
            // The server holds the project open, as it does for any request.
            let opened = server
                .state()
                .project(
                    &assemblash_core::workspace::ProjectId::new("held").unwrap(),
                    None,
                )
                .unwrap();
            drop(opened);
            ready.send(server.stop_handle()).unwrap();
            let _ = server.serve().await;
            // Dropping the state is what releases the lock; the server owns
            // it until `serve` returns.
            ended.send(()).unwrap();
        });
    });

    let stop = started.recv().unwrap();
    assert!(
        lock.exists(),
        "the server holds the project while it serves"
    );
    assert!(stop.send(true).is_ok());
    stopped
        .recv_timeout(Duration::from_secs(20))
        .expect("the stop handle ends serving");
    // The runtime drops the state when the task ends; give the drop a moment.
    let deadline = std::time::Instant::now() + Duration::from_secs(10);
    while lock.exists() {
        assert!(
            std::time::Instant::now() < deadline,
            "the project stayed locked after the server stopped"
        );
        std::thread::sleep(Duration::from_millis(20));
    }
}
