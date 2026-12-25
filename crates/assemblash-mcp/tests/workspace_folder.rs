//! What an agent reads belongs to the workspace that the editor opened, and a
//! page set holds the pages of now.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

mod support;

use std::io::{BufRead as _, BufReader, Write as _};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, Command, Stdio};

use serde_json::{json, Value};

const PROTOCOL: &str = "2025-06-18";

/// A process that ends with the test.
struct Process(Child);

impl Drop for Process {
    fn drop(&mut self) {
        let _ = self.0.kill();
        let _ = self.0.wait();
    }
}

fn run(arguments: &[&str]) {
    let done = Command::new(support::binary())
        .args(arguments)
        .output()
        .unwrap();
    assert!(done.status.success(), "{arguments:?}: {done:?}");
}

fn text(path: &Path) -> &str {
    path.to_str().unwrap()
}

/// A workspace with one project and one page set with this project.
fn workspace(root: &Path, project: &str, colour: &str) -> PathBuf {
    std::fs::create_dir_all(root.join("page-sets")).unwrap();
    std::fs::write(root.join("config.toml"), "open-browser = false\n").unwrap();
    let folder = root.join("projects").join(project);
    run(&[
        "--no-forward",
        "new",
        text(&folder),
        "--width",
        "40",
        "--height",
        "20",
        "--background",
        colour,
    ]);
    let set = json!({ "pages": [{ "project": project }] }).to_string();
    std::fs::write(root.join(format!("page-sets/{project}.json")), set).unwrap();
    folder
}

/// The two ways without a relay: the endpoint of the editor, and a server
/// that has no editor.
enum Agent {
    Editor {
        endpoint: String,
        session: Option<String>,
        _child: Process,
    },
    Alone {
        stdin: ChildStdin,
        stdout: BufReader<std::process::ChildStdout>,
        _child: Process,
    },
}

impl Agent {
    fn start(root: &Path, editor: bool) -> Self {
        let mut command = Command::new(support::binary());
        if editor {
            command.args(["serve", "--port", "0"]);
        } else {
            command.arg("mcp");
        }
        let mut child = command
            .arg("--workspace")
            .arg(root)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        let mut stdout = BufReader::new(child.stdout.take().unwrap());
        let mut agent = if editor {
            let mut line = String::new();
            stdout.read_line(&mut line).unwrap();
            Self::Editor {
                endpoint: format!("{}/mcp", line.trim()),
                session: None,
                _child: Process(child),
            }
        } else {
            Self::Alone {
                stdin: child.stdin.take().unwrap(),
                stdout,
                _child: Process(child),
            }
        };
        agent.begin();
        agent
    }

    /// A server for one project, with this default workspace.
    fn one_project(project: &Path, root: &Path) -> Self {
        let mut child = Command::new(support::binary())
            .args(["mcp", "--project", text(project)])
            .env("ASSEMBLASH_WORKSPACE", root)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        let mut agent = Self::Alone {
            stdin: child.stdin.take().unwrap(),
            stdout: BufReader::new(child.stdout.take().unwrap()),
            _child: Process(child),
        };
        agent.begin();
        agent
    }

    fn begin(&mut self) {
        self.send(&json!({
            "jsonrpc": "2.0", "id": 1, "method": "initialize",
            "params": {
                "protocolVersion": PROTOCOL,
                "capabilities": {},
                "clientInfo": { "name": "folder-test", "version": "0" }
            }
        }));
        self.send(&json!({ "jsonrpc": "2.0", "method": "notifications/initialized" }));
    }

    fn send(&mut self, message: &Value) -> Value {
        let is_answer = |line: &str| {
            let line = line.strip_prefix("data:").unwrap_or(line).trim();
            serde_json::from_str::<Value>(line)
                .ok()
                .filter(|answer| answer["id"] == message["id"])
        };
        let request = message.get("id").is_some();
        match self {
            Self::Alone { stdin, stdout, .. } => {
                writeln!(stdin, "{message}").unwrap();
                stdin.flush().unwrap();
                if !request {
                    return Value::Null;
                }
                stdout
                    .lines()
                    .find_map(|line| is_answer(&line.unwrap()))
                    .expect("the server answers")
            }
            Self::Editor {
                endpoint, session, ..
            } => {
                let mut post = ureq::post(endpoint.as_str())
                    .header("Content-Type", "application/json")
                    .header("Accept", "application/json, text/event-stream");
                if let Some(session) = session {
                    post = post
                        .header("Mcp-Session-Id", session.as_str())
                        .header("MCP-Protocol-Version", PROTOCOL);
                }
                let response = post.send(message.to_string()).unwrap();
                if let Some(id) = response.headers().get("mcp-session-id") {
                    *session = Some(id.to_str().unwrap().to_owned());
                }
                if !request {
                    return Value::Null;
                }
                BufReader::new(response.into_body().into_reader())
                    .lines()
                    .find_map(|line| is_answer(&line.unwrap()))
                    .expect("the stream has the answer")
            }
        }
    }

    /// The structured result, or the code of the refusal.
    fn call(&mut self, tool: &str, arguments: Value) -> Result<Value, String> {
        let answer = self.send(&json!({
            "jsonrpc": "2.0", "id": 2, "method": "tools/call",
            "params": { "name": tool, "arguments": arguments }
        }));
        match answer.get("error") {
            Some(error) => Err(error["data"]["code"]
                .as_str()
                .map_or_else(|| error.to_string(), str::to_owned)),
            None => Ok(answer["result"]["structuredContent"].clone()),
        }
    }
}

/// The page sets of the editor are the sets of its folder, or a refusal.
/// Before 1.17.10, the answer was an empty list, or the sets of the folder
/// that had taken the path.
#[cfg(unix)]
#[test]
fn page_sets_come_only_from_the_folder_that_the_editor_opened() {
    for editor in [true, false] {
        let scratch = tempfile::tempdir().unwrap();
        let root = scratch.path().join("workspace");
        let away = scratch.path().join("away");
        let other = scratch.path().join("other");
        workspace(&root, "mine", "#ff0000");
        workspace(&other, "theirs", "#00ff00");
        if assemblash_core::folder::Folder::open(&root).id().is_none() {
            return;
        }
        let mut agent = Agent::start(&root, editor);
        let good = |agent: &mut Agent| {
            let list = agent.call("list_page_sets", json!({})).unwrap();
            assert_eq!(list["pageSets"], json!(["mine"]));
            let set = agent.call("get_page_set", json!({ "name": "mine" }));
            assert_eq!(set.unwrap()["pages"][0]["project"], "mine");
            let missing = agent.call("get_page_set", json!({ "name": "none" }));
            assert_eq!(missing.unwrap_err(), "pageSetNotFound");
        };
        let refused = |agent: &mut Agent, case: &str| {
            let export = json!({ "project": "mine", "format": "pdf", "pages": "mine" });
            for (tool, arguments) in [
                ("list_page_sets", json!({})),
                ("get_page_set", json!({ "name": "mine" })),
                ("get_page_set", json!({ "name": "theirs" })),
                ("export_document", export),
            ] {
                let answer = agent.call(tool, arguments.clone());
                // The connection of a server alone says it without the code.
                assert!(
                    answer.as_ref().is_err_and(|error| {
                        error == "folderReplaced"
                            || (!editor && error.contains("the workspace folder was replaced"))
                    }),
                    "editor {editor}, {case}: {tool} {arguments}: {answer:?}"
                );
            }
        };
        good(&mut agent);
        std::fs::rename(&root, &away).unwrap();
        refused(&mut agent, "renamed");
        assert!(!root.exists(), "a read made the folder again");
        std::fs::rename(&other, &root).unwrap();
        refused(&mut agent, "another folder");
        std::fs::rename(&root, &other).unwrap();
        std::fs::rename(&away, &root).unwrap();
        good(&mut agent);
    }
}

/// The folder of the workspace changes while the list is read. The answer has
/// the projects of the folder that the editor opened, or it is a refusal.
#[cfg(unix)]
#[test]
fn a_project_list_never_mixes_two_workspaces() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let away = scratch.path().join("away");
    let other = scratch.path().join("other");
    for (root, colour) in [(&root, "#ff0000"), (&other, "#00ff00")] {
        let first = workspace(root, "p", colour);
        let document = std::fs::read_to_string(first.join("document.json")).unwrap();
        for number in 0..60 {
            let folder = root.join(format!("projects/p{number}"));
            std::fs::create_dir(&folder).unwrap();
            std::fs::write(folder.join("document.json"), &document).unwrap();
        }
    }
    if assemblash_core::folder::Folder::open(&root).id().is_none() {
        return;
    }
    for editor in [true, false] {
        let mut agent = Agent::start(&root, editor);
        let whole = agent.call("list_projects", json!({})).unwrap();
        assert_eq!(whole["projects"].as_array().unwrap().len(), 61);
        for step in 0..60 {
            let answer = std::thread::scope(|scope| {
                scope.spawn(|| {
                    std::thread::sleep(std::time::Duration::from_micros(step * 100));
                    std::fs::rename(&root, &away).unwrap();
                    std::fs::rename(&other, &root).unwrap();
                });
                agent.call("list_projects", json!({}))
            });
            std::fs::rename(&root, &other).unwrap();
            std::fs::rename(&away, &root).unwrap();
            if let Ok(list) = answer {
                assert_eq!(list, whole, "editor {editor}, step {step}");
            }
        }
        assert_eq!(agent.call("list_projects", json!({})).unwrap(), whole);
    }
}

/// Another workspace takes the path between two asset files of one picture. The
/// pipe in the place of the first file says when. No picture shows a file of
/// the other workspace, and "no such file" is not the answer either.
#[cfg(unix)]
#[test]
fn a_picture_never_shows_an_asset_of_another_workspace() {
    const WAYS: [&str; 7] = [
        "http preview.svg",
        "http preview.png",
        "http thumbnail.png",
        "http thumbnail.png?view=gallery",
        "http thumbnail.png?view=tab",
        "render_document",
        "get_canvas_preview",
    ];
    for (way, there, editor) in WAYS.iter().flat_map(|way| {
        let both = if way.starts_with("http") {
            &[true][..]
        } else {
            &[true, false]
        };
        both.iter()
            .flat_map(move |editor| [(*way, true, *editor), (*way, false, *editor)])
    }) {
        let case = format!("{way}, the file is there: {there}, editor {editor}");
        let scratch = tempfile::tempdir().unwrap();
        let root = scratch.path().join("workspace");
        let (away, other) = (scratch.path().join("away"), scratch.path().join("other"));
        let project = workspace(&root, "deck", "#ffffff");
        if assemblash_core::folder::Folder::open(&root).id().is_none() {
            return;
        }
        for colour in ["aa0000", "0000aa"] {
            let picture = scratch.path().join(format!("{colour}.png"));
            let source = workspace(&scratch.path().join(colour), "one", &format!("#{colour}"));
            run(&["--no-forward", "export", text(&source), text(&picture)]);
            run(&["--no-forward", "add-image", text(&project), text(&picture)]);
        }
        let document = std::fs::read_to_string(project.join("document.json")).unwrap();
        let document: Value = serde_json::from_str(&document).unwrap();
        let file = |number: usize| {
            let path = document["assets"][number]["path"].as_str().unwrap();
            project.join("assets").join(path)
        };
        let (first, second) = (file(0), file(1));
        std::fs::create_dir_all(other.join("projects/deck/assets")).unwrap();
        let theirs = b"THEIR SECOND FILE";
        if there {
            let name = second.strip_prefix(&root).unwrap();
            std::fs::write(other.join(name), theirs).unwrap();
        }
        let mut agent = Agent::start(&root, editor);
        let base = match &agent {
            Agent::Editor { endpoint, .. } => endpoint.trim_end_matches("/mcp").to_owned(),
            Agent::Alone { .. } => String::new(),
        };
        // The project opens with all its files.
        agent
            .call("get_document_state", json!({ "project": "deck" }))
            .unwrap();
        let bytes = std::fs::read(&first).unwrap();
        std::fs::remove_file(&first).unwrap();
        assert!(Command::new("mkfifo")
            .arg(&first)
            .status()
            .unwrap()
            .success());
        let answer = std::thread::scope(|scope| {
            scope.spawn(|| {
                // This waits until the server opens the first file.
                let mut pipe = std::fs::OpenOptions::new()
                    .write(true)
                    .open(&first)
                    .unwrap();
                std::fs::rename(&root, &away).unwrap();
                std::fs::rename(&other, &root).unwrap();
                pipe.write_all(&bytes).unwrap();
            });
            let answer = match way.strip_prefix("http ") {
                Some(route) => {
                    let agent = ureq::Agent::config_builder().http_status_as_error(false);
                    let agent: ureq::Agent = agent.build().into();
                    let url = format!("{base}/api/projects/deck/{route}");
                    let answer = agent.get(&url).call().unwrap();
                    (
                        answer.status().as_u16(),
                        answer.into_body().read_to_string(),
                    )
                }
                None => {
                    let answer = agent.call(way, json!({ "project": "deck" }));
                    (
                        if answer.is_ok() { 200 } else { 409 },
                        Ok(format!("{answer:?}")),
                    )
                }
            };
            // An answer without a read of the file: the other thread can go on.
            let _ = std::fs::OpenOptions::new()
                .read(true)
                .write(true)
                .open(&first);
            answer
        });
        assert_eq!(
            answer.0,
            409,
            "{case}: {:?}",
            answer.1.as_ref().map(|text| text.len())
        );
        let said = answer.1.unwrap();
        // The connection of a server alone says it without the code.
        assert!(
            said.contains("folderReplaced") || said.contains("the workspace folder was replaced"),
            "{case}: {said}"
        );
    }
}

/// A server for one project reads the fonts of the default workspace. It does
/// not make this workspace. Before 1.17.10, `list_fonts` made three folders and
/// a configuration.
#[test]
fn a_server_for_one_project_makes_no_default_workspace() {
    let scratch = tempfile::tempdir().unwrap();
    for there in [false, true] {
        let mine = scratch.path().join(format!("mine-{there}"));
        let project = workspace(&mine, "deck", "#ffffff");
        let root = scratch.path().join(format!("default-{there}"));
        let fonts = root.join("fonts");
        if there {
            let font = Path::new(env!("CARGO_MANIFEST_DIR"))
                .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
            run(&[
                "font",
                "add",
                text(&font),
                "--license",
                "OFL-1.1",
                "--font-store",
                text(&fonts),
            ]);
        }
        let mut agent = Agent::one_project(&project, &root);
        let families = agent.call("list_fonts", json!({})).unwrap()["families"].clone();
        let text = json!({ "text": "a", "fontFamily": "Noto Sans", "fontSize": 9,
            "x": 0, "y": 0, "width": 30, "height": 15 });
        let added = agent.call("add_text_layer", text);
        let drawn = agent.call("render_document", json!({}));
        if there {
            assert_eq!(families, json!(["Noto Sans"]));
            assert!(added.is_ok() && drawn.is_ok(), "{added:?}, {drawn:?}");
            assert!(!root.join("projects").exists() && !root.join("config.toml").exists());
        } else {
            assert_eq!(families, json!([]));
            assert_eq!(added.and(drawn).unwrap_err(), "missingFont");
            assert!(!root.exists(), "a read made {root:?}");
        }
    }
}

/// A default workspace that is broken is not an empty one: the list of fonts
/// says so, as an opened workspace does. What is only not complete gives its
/// fonts. In each case the server makes nothing and shows no path.
#[test]
fn a_server_for_one_project_reads_the_default_workspace_as_it_is() {
    const HEALTHY: [&str; 4] = ["nothing", "without fonts", "without projects", "empty"];
    const BROKEN: [&str; 7] = [
        "a file",
        "a dead link",
        "no permission",
        "fonts",
        "projects",
        "config.toml",
        "config.toml is a folder",
    ];
    let font = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
    let scratch = tempfile::tempdir().unwrap();
    let whole = scratch.path().join("whole");
    workspace(&whole, "deck", "#ffffff");
    let add = [
        "font",
        "add",
        text(&font),
        "--license",
        "OFL-1.1",
        "--font-store",
    ];
    run(&[&add[..], &[text(&whole.join("fonts"))]].concat());
    for case in HEALTHY.into_iter().chain(BROKEN) {
        let folder = scratch.path().join(case.replace(' ', "-"));
        let project = workspace(&folder.join("mine"), "deck", "#ffffff");
        let root = folder.join("private");
        if !["nothing", "a file", "a dead link"].contains(&case) {
            std::fs::create_dir(&root).unwrap();
        }
        if !["nothing", "a file", "a dead link", "empty"].contains(&case) {
            std::fs::write(root.join("config.toml"), "open-browser = false\n").unwrap();
            for name in ["fonts", "projects"] {
                std::fs::create_dir(root.join(name)).unwrap();
            }
            for entry in std::fs::read_dir(whole.join("fonts")).unwrap() {
                let entry = entry.unwrap();
                std::fs::copy(entry.path(), root.join("fonts").join(entry.file_name())).unwrap();
            }
        }
        match case {
            "a file" => std::fs::write(&root, "= a file").unwrap(),
            "without fonts" | "fonts" => std::fs::remove_dir_all(root.join("fonts")).unwrap(),
            "without projects" | "projects" => std::fs::remove_dir(root.join("projects")).unwrap(),
            "config.toml is a folder" => {
                std::fs::remove_file(root.join("config.toml")).unwrap();
                std::fs::create_dir(root.join("config.toml")).unwrap();
            }
            #[cfg(unix)]
            "a dead link" => {
                std::os::unix::fs::symlink(folder.join("nowhere"), &root).unwrap();
            }
            #[cfg(unix)]
            "no permission" => {
                use std::os::unix::fs::PermissionsExt as _;
                std::fs::set_permissions(&root, std::fs::Permissions::from_mode(0o0)).unwrap();
                // The administrator can read each folder.
                if std::fs::read_dir(&root).is_ok() {
                    continue;
                }
            }
            #[cfg(not(unix))]
            "a dead link" | "no permission" => continue,
            _ => {}
        }
        if ["fonts", "projects", "config.toml"].contains(&case) {
            std::fs::write(root.join(case), "= a file").unwrap();
        }
        let names = || std::fs::read_dir(&root).map_or(0, |entries| entries.count());
        let before = names();
        let mut agent = Agent::one_project(&project, &root);
        let answer = agent.call("list_fonts", json!({}));
        assert_eq!(names(), before, "{case}: a read made something");
        #[cfg(unix)]
        if case == "no permission" {
            use std::os::unix::fs::PermissionsExt as _;
            std::fs::set_permissions(&root, std::fs::Permissions::from_mode(0o700)).unwrap();
        }
        assert!(
            !format!("{answer:?}").contains("private"),
            "{case}: {answer:?}"
        );
        if BROKEN.contains(&case) {
            assert!(answer.is_err(), "{case}: {answer:?}");
        } else {
            let fonts = if case == "without projects" { 1 } else { 0 };
            let families = answer.unwrap()["families"].as_array().unwrap().len();
            assert_eq!(families, fonts, "{case}");
        }
    }
}

/// The root page is not in the page list, so the set holds the first page.
#[test]
fn a_page_set_export_of_an_agent_holds_no_removed_page() {
    for editor in [true, false] {
        let scratch = tempfile::tempdir().unwrap();
        let root = scratch.path().join("workspace");
        let project = workspace(&root, "deck", "#ff0000");
        let mut agent = Agent::start(&root, editor);
        let page = json!({ "project": "deck", "change": { "action": "insert" } });
        agent.call("change_pages", page).unwrap();
        let list = agent
            .call("list_pages", json!({ "project": "deck" }))
            .unwrap();
        let first = list["root"].clone();
        let export = |agent: &mut Agent, name: &str, more: Value| {
            let mut arguments = json!({ "project": "deck", "name": name });
            arguments
                .as_object_mut()
                .unwrap()
                .extend(more.as_object().unwrap().clone());
            agent.call("export_document", arguments).unwrap();
            std::fs::read(project.join(format!("exports/{name}.png"))).unwrap()
        };
        let before = export(&mut agent, "before", json!({ "pages": "deck" }));
        assert_eq!(
            before,
            export(&mut agent, "root", json!({ "pageId": first }))
        );
        let remove = json!({ "project": "deck",
            "change": { "action": "remove", "pageId": first } });
        agent.call("change_pages", remove).unwrap();
        let alone = export(&mut agent, "alone", json!({}));
        let set = export(&mut agent, "set", json!({ "pages": "deck" }));
        assert!(
            set == alone,
            "editor {editor}: another page than the project alone"
        );
        assert!(set != before, "editor {editor}: the removed page");

        // Without the folder of this page, the set is refused as the project
        // alone, and no file is written.
        let pages = agent
            .call("list_pages", json!({ "project": "deck" }))
            .unwrap();
        let second = pages["pages"][0]["pageId"].as_str().unwrap().to_owned();
        std::fs::rename(
            project.join("pages").join(second),
            scratch.path().join("away"),
        )
        .unwrap();
        let mut refusal = |name: &str, more: Value| {
            let mut arguments = json!({ "project": "deck", "name": name });
            arguments
                .as_object_mut()
                .unwrap()
                .extend(more.as_object().unwrap().clone());
            let answer = agent.call("export_document", arguments).unwrap_err();
            assert!(!project.join(format!("exports/{name}.png")).exists());
            answer
        };
        let alone = refusal("alone-2", json!({}));
        assert_eq!(refusal("set-2", json!({ "pages": "deck" })), alone);
    }
}

/// The configuration of the default workspace is a link. The list of fonts
/// refuses what [`assemblash_core::workspace::Workspace::open_default`]
/// refuses, and reads what it opens: the command `workspace` opens the same
/// folder after it. Before 1.17.11, each link to nothing was "no
/// configuration".
#[cfg(unix)]
#[test]
fn a_linked_configuration_is_read_as_an_opened_workspace_reads_it() {
    use std::os::unix::fs::{symlink, PermissionsExt as _};
    let font = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../assemblash-renderer/tests/fonts/NotoSans-Subset.ttf");
    let scratch = tempfile::tempdir().unwrap();
    let mut wrong = Vec::new();
    for (case, opens) in [
        ("no file", true),
        ("a file", true),
        ("a file that nobody can read", false),
        ("a folder", false),
        ("a link to a file", true),
        ("a link to a broken file", false),
        ("a link to a folder", false),
        // The folder is there, so the configuration can be made there.
        ("a link to nothing", true),
        ("a relative link to nothing", true),
        ("a chain of links to nothing", true),
        ("a link to nothing in no folder", false),
        ("a chain of links to no folder", false),
        ("a link into a locked folder", false),
        ("a link to itself", false),
    ] {
        let folder = scratch.path().join(case.replace(' ', "-"));
        let project = workspace(&folder.join("mine"), "deck", "#ffffff");
        let root = folder.join("private");
        let away = folder.join("away");
        std::fs::create_dir_all(root.join("projects")).unwrap();
        std::fs::create_dir(&away).unwrap();
        run(&[
            "font",
            "add",
            text(&font),
            "--license",
            "OFL-1.1",
            "--font-store",
            text(&root.join("fonts")),
        ]);
        let config = root.join("config.toml");
        let target = away.join("config.toml");
        let mode = |path: &Path, mode: u32| {
            std::fs::set_permissions(path, std::fs::Permissions::from_mode(mode)).unwrap();
        };
        match case {
            "no file" => {}
            "a file" | "a file that nobody can read" => {
                std::fs::write(&config, "open-browser = false\n").unwrap();
            }
            "a folder" => std::fs::create_dir(&config).unwrap(),
            "a relative link to nothing" => {
                symlink("../away/config.toml", &config).unwrap();
            }
            "a chain of links to nothing" => {
                symlink(&target, folder.join("second")).unwrap();
                symlink("../second", &config).unwrap();
            }
            "a link to nothing in no folder" => {
                symlink(folder.join("nowhere/config.toml"), &config).unwrap();
            }
            "a chain of links to no folder" => {
                symlink(folder.join("nowhere/config.toml"), folder.join("second")).unwrap();
                symlink("../second", &config).unwrap();
            }
            "a link to itself" => symlink(&config, &config).unwrap(),
            _ => symlink(&target, &config).unwrap(),
        }
        match case {
            "a link to a file" | "a link into a locked folder" => {
                std::fs::write(&target, "open-browser = false\n").unwrap();
            }
            "a link to a broken file" => std::fs::write(&target, "= a file").unwrap(),
            "a link to a folder" => std::fs::create_dir(&target).unwrap(),
            _ => {}
        }
        let locked = match case {
            "a file that nobody can read" => Some(&config),
            "a link into a locked folder" => Some(&away),
            _ => None,
        };
        if let Some(locked) = locked {
            mode(locked, 0o0);
            // The administrator can read each file.
            if std::fs::read(&config).is_ok() {
                mode(locked, 0o700);
                continue;
            }
        }

        let mut agent = Agent::one_project(&project, &root);
        let answer = agent.call("list_fonts", json!({}));
        let made = std::fs::read_dir(&root).unwrap().count();
        let kept = if case == "no file" { 2 } else { 3 };
        let there = target.symlink_metadata().is_ok();
        let opened = Command::new(support::binary())
            .arg("workspace")
            .env("ASSEMBLASH_WORKSPACE", &root)
            .output()
            .unwrap();
        if let Some(locked) = locked {
            mode(locked, 0o700);
        }
        let told = format!("{answer:?}");
        let right = match &answer {
            Ok(list) => opens && list["families"] == json!(["Noto Sans"]),
            Err(_) => !opens && !told.contains("private") && !told.contains("away"),
        };
        if !right || opened.status.success() != opens || made != kept {
            wrong.push(format!(
                "{case}: {told}, {made} entries, workspace: {}",
                opened.status
            ));
        }
        // Only the command makes the file at the end of the link.
        let linked_file = ["a link to a file", "a link to a broken file"];
        let linked = linked_file.contains(&case) || case == "a link to a folder";
        if locked.is_none() && there != linked {
            wrong.push(format!("{case}: the read made {target:?}"));
        }
    }
    assert!(wrong.is_empty(), "{}", wrong.join("\n"));
}
