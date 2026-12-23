//! Run the installed engine without inheriting a console. The engine serializes
//! competing launches and publishes the selected port in the existing workspace.

mod messages;

use assemblash_core::workspace::Workspace;
use assemblash_desktop as desktop;
use assemblash_renderer::update::Installation;
use assemblash_server::instance::{self, Running};
use messages::{messages, Messages};
use std::os::windows::process::CommandExt;
use std::process::{Command, ExitCode, Stdio};
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, Instant};

const VERSION: &str = env!("CARGO_PKG_VERSION");
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

#[derive(Clone, Copy, Debug)]
enum Failure {
    Pair,
    Workspace,
    Startup,
}

struct Editor {
    workspace: Workspace,
    running: Running,
    can_stop: bool,
}

impl Editor {
    fn request(&self, path: &str, stop: bool) -> Option<serde_json::Value> {
        let agent: ureq::Agent = ureq::Agent::config_builder()
            .proxy(None)
            .max_redirects(0)
            .timeout_global(Some(Duration::from_secs(3)))
            .build()
            .into();
        let url = format!("{}{path}", self.running.url);
        let token = self.workspace.config().token.as_deref();
        let mut response = if stop {
            let mut request = agent.post(url).header("Content-Type", "application/json");
            if let Some(token) = token {
                request = request.header("Authorization", format!("Bearer {token}"));
            }
            request.send("{}").ok()?
        } else {
            let mut request = agent.get(url);
            if let Some(token) = token {
                request = request.header("Authorization", format!("Bearer {token}"));
            }
            request.call().ok()?
        };
        let text = response
            .body_mut()
            .with_config()
            .limit(65536)
            .read_to_string()
            .ok()?;
        serde_json::from_str(&text).ok()
    }

    fn verify(&self) -> bool {
        matches!(instance::verified_editor(self.workspace.folder(), self.workspace.config().token.as_deref()),
            Ok(Some(editor)) if editor.url == self.running.url && editor.pid == self.running.pid)
    }

    fn open(&self) -> bool {
        self.verify() && instance::open_browser(&self.running.url)
    }

    fn stop(&self) -> bool {
        self.can_stop
            && self.verify()
            && self
                .request("/api/shutdown", true)
                .is_some_and(|answer| answer["stopping"] == true)
    }
}

fn launch(check: bool) -> Result<Editor, Failure> {
    let own = std::env::current_exe().map_err(|_| Failure::Pair)?;
    let engine = Installation::studio_engine(&own).ok_or(Failure::Pair)?;
    let root = Workspace::default_dir().map_err(|_| Failure::Workspace)?;
    let workspace = Workspace::open_or_create(&root).map_err(|_| Failure::Workspace)?;
    let config = workspace.config();
    if !config
        .bind
        .parse::<std::net::IpAddr>()
        .is_ok_and(|ip| ip.is_loopback())
        || (check && config.open_browser)
    {
        return Err(Failure::Workspace);
    }
    desktop::keep_standard_handles_local();
    let mut child = Command::new(&engine)
        .args(["serve", "--friendly", "--workspace"])
        .arg(&root)
        .env_remove("ASSEMBLASH_INTERNAL_RESTART")
        .env_remove("ASSEMBLASH_BIND")
        .env("ASSEMBLASH_INTERNAL_STUDIO", VERSION)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .creation_flags(CREATE_NO_WINDOW)
        .spawn()
        .map_err(|_| Failure::Pair)?;
    let started = Instant::now();
    while started.elapsed() < Duration::from_secs(45) {
        let ended = child.try_wait().map_err(|_| Failure::Startup)?;
        if ended.is_some_and(|code| !code.success()) {
            return Err(Failure::Startup);
        }
        if let Ok(Some(running)) = instance::read(&root) {
            // A second launch exits after it verifies the first one. Never
            // use an earlier instance record while our child is starting.
            if (running.pid == child.id() || ended.is_some())
                && instance::local_address(&running.url).is_some()
                && running.version.len() <= 32
                && running
                    .version
                    .bytes()
                    .all(|c| c.is_ascii_digit() || c == b'.')
            {
                let mut editor = Editor {
                    workspace,
                    running,
                    can_stop: false,
                };
                while started.elapsed() < Duration::from_secs(45) {
                    if editor.verify() {
                        if let Some(info) = editor.request("/api/version", false) {
                            if info["name"] != "assemblash"
                                || info["version"] != editor.running.version
                            {
                                return Err(Failure::Startup);
                            }
                            if editor.running.pid == child.id()
                                && !info["executable"].as_str().is_some_and(|path| {
                                    instance::same_directory(std::path::Path::new(path), &engine)
                                })
                            {
                                return Err(Failure::Pair);
                            }
                            editor.can_stop = info["canShutdown"] == true;
                            return Ok(editor);
                        }
                    }
                    std::thread::sleep(Duration::from_millis(100));
                }
                break;
            }
        }
        std::thread::sleep(Duration::from_millis(60));
    }
    Err(Failure::Startup)
}

fn with_progress(text: &Messages) -> Result<Editor, Failure> {
    let done = AtomicBool::new(false);
    std::thread::scope(|scope| {
        let worker = scope.spawn(|| {
            let result = launch(false);
            done.store(true, Ordering::Release);
            result
        });
        let start = Instant::now();
        while !worker.is_finished() && start.elapsed() < Duration::from_millis(900) {
            std::thread::sleep(Duration::from_millis(25));
        }
        if !worker.is_finished() {
            desktop::starting(text.starting, text.hide, &done);
        }
        worker.join().unwrap_or(Err(Failure::Startup))
    })
}

fn activate(editor: Editor, text: &Messages) -> Result<(), Failure> {
    let previous = editor.running.version != VERSION;
    let automatic = !previous && editor.workspace.config().open_browser;
    if automatic && editor.open() {
        return Ok(());
    }
    let mut failed = automatic;
    loop {
        let heading = if failed { text.browser } else { text.running };
        let reason = if failed {
            text.copy_help
        } else if previous {
            text.previous
        } else {
            text.manual
        };
        let body = format!(
            "Assemblash {}\n{}\n\n{}",
            editor.running.version, editor.running.url, reason
        );
        let mut choices = vec![if failed { text.reopen } else { text.open }, text.close];
        if editor.can_stop {
            choices.push(text.stop);
        }
        match desktop::choose(
            heading,
            &body,
            &choices,
            Some((text.address, &editor.running.url)),
        ) {
            Some(0) if !editor.open() => failed = true,
            Some(2) if !editor.stop() => return Err(Failure::Startup),
            _ => return Ok(()),
        }
    }
}

pub(super) fn run() -> ExitCode {
    let args: Vec<_> = std::env::args_os().skip(1).collect();
    if args.len() == 1 && args[0] == "--version" {
        println!("assemblash-studio {VERSION}");
        return ExitCode::SUCCESS;
    }
    // Packaging checks require a separate named workspace with browser
    // activation disabled. No argument can choose an executable or a URL.
    if args.len() == 1
        && args[0] == "--check"
        && std::env::var_os("ASSEMBLASH_WORKSPACE").is_some_and(|v| !v.is_empty())
    {
        return match launch(true) {
            Ok(editor) => {
                println!(
                    "{}",
                    serde_json::json!({
                        "pid": editor.running.pid, "url": editor.running.url, "version": editor.running.version,
                        "canStop": editor.can_stop, "console": desktop::has_console(),
                    })
                );
                ExitCode::SUCCESS
            }
            Err(error) => {
                eprintln!("Assemblash {VERSION} · {error:?}");
                ExitCode::FAILURE
            }
        };
    }
    if !args.is_empty() {
        return ExitCode::FAILURE;
    }
    let text = messages();
    loop {
        let error = match with_progress(&text).and_then(|editor| activate(editor, &text)) {
            Ok(()) => return ExitCode::SUCCESS,
            Err(error) => error,
        };
        let help = match error {
            Failure::Pair => text.missing,
            Failure::Workspace => text.workspace,
            Failure::Startup => text.unavailable,
        };
        let details = format!(
            "Assemblash {VERSION} · Windows {} · {error:?}",
            std::env::consts::ARCH
        );
        let choice = desktop::choose(
            text.failed,
            help,
            &[text.again, text.close],
            Some((text.details, &details)),
        );
        if choice != Some(0) {
            return ExitCode::FAILURE;
        }
    }
}
