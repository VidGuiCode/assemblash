//! The serving process supervises its own replacement. Only local program
//! state supplies the executable, workspace, bind address and arguments.

use crate::CliError;
use assemblash_renderer::update::{Replacement, UpdateError};
use assemblash_server::instance;
use assemblash_server::update::{RestartPlan, RestartReceipt};
use std::fs::File;
use std::io::{Read, Write};
use std::net::SocketAddr;
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::time::{Duration, Instant};

const RESTART: &str = "ASSEMBLASH_INTERNAL_RESTART";
pub(super) const LAUNCHER: &str = "ASSEMBLASH_INTERNAL_STUDIO";

/// Serialize double clicks from workspace discovery through instance publication.
pub(super) fn launch_lock(root: &Path) -> Result<File, CliError> {
    let start = Instant::now();
    loop {
        match instance::try_launch_lock(root) {
            Ok(file) => return Ok(file),
            Err(error)
                if error.kind() == std::io::ErrorKind::WouldBlock
                    && start.elapsed() < Duration::from_secs(30) =>
            {
                std::thread::sleep(Duration::from_millis(50))
            }
            Err(source) => return Err(CliError::Runtime { source }),
        }
    }
}

/// A child must have the expected version before it binds a port or opens a browser.
pub(super) fn receipt() -> Result<Option<RestartReceipt>, CliError> {
    let Ok(value) = std::env::var(RESTART) else {
        return Ok(None);
    };
    let parts: Vec<_> = value.split(':').collect();
    if let [version, id, result @ ("updated" | "restored")] = parts.as_slice() {
        if *version == env!("CARGO_PKG_VERSION")
            && id.len() == 32
            && id.bytes().all(|b| b.is_ascii_hexdigit())
        {
            return Ok(Some(RestartReceipt {
                request_id: (*id).to_owned(),
                rolled_back: *result == "restored",
            }));
        }
    }
    Err(CliError::Restart("the replacement version is incorrect"))
}

/// The pipe is inherited only by the replacement. Until its parent accepts
/// the health check, neither clients nor the browser may start editing.
pub(super) fn supervise_start(
    server: assemblash_server::Server,
    id: String,
) -> assemblash_server::Server {
    use std::sync::{
        atomic::{AtomicBool, Ordering},
        Arc,
    };
    let ready = Arc::new(AtomicBool::new(false));
    let stop = server.stop_handle();
    let server = server.guard_startup(id, ready.clone());
    std::thread::spawn(move || {
        let mut byte = [0];
        if std::io::stdin().read_exact(&mut byte).is_err() || byte != [1] {
            let _ = stop.send(true);
            return;
        }
        ready.store(true, Ordering::Release);
        // Windows keeps a running image mapped until the parent exits.
        for _ in 0..60 {
            std::thread::sleep(Duration::from_millis(500));
            assemblash_renderer::update::remove_old_binary();
            if std::env::current_exe().is_ok_and(|exe| {
                !exe.with_added_extension("old").exists()
                    && (!cfg!(windows) || !exe.with_file_name("assemblash-studio.exe.old").exists())
            }) {
                break;
            }
        }
    });
    server
}

pub(super) struct Restart {
    pub root: PathBuf,
    pub address: SocketAddr,
    pub plan: RestartPlan,
    pub released: bool,
}

/// Check each program before confirmation. A matching checksum alone does
/// not establish that the program starts and reports the requested version.
pub(super) fn verify_installation(
    replacement: &Replacement,
    version: &str,
) -> Result<(), CliError> {
    let (engine, launcher) = replacement.programs();
    let programs = std::iter::once((engine, "assemblash"))
        .chain(launcher.map(|path| (path, "assemblash-studio")));
    for (path, name) in programs {
        let mut command = Command::new(path);
        command
            .arg("--version")
            .stdin(Stdio::null())
            .stdout(Stdio::piped())
            .stderr(Stdio::null());
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            command.creation_flags(0x0800_0000); // CREATE_NO_WINDOW
        }
        let mut child = command.spawn().map_err(|source| UpdateError::Io {
            what: "starting the updated program".to_owned(),
            source,
        })?;
        let start = Instant::now();
        loop {
            if let Some(result) = child.try_wait().map_err(|source| UpdateError::Io {
                what: "checking the updated program".to_owned(),
                source,
            })? {
                let mut output = String::new();
                if result.success()
                    && child
                        .stdout
                        .take()
                        .is_some_and(|stream| stream.take(256).read_to_string(&mut output).is_ok())
                    && output.trim() == format!("{name} {version}")
                {
                    break;
                }
                return Err(UpdateError::InvalidPackage(
                    "the installed files do not match the release".to_owned(),
                )
                .into());
            }
            if start.elapsed() > Duration::from_secs(8) {
                let _ = child.kill();
                let _ = child.wait();
                return Err(UpdateError::InvalidPackage(
                    "the installed files did not respond".to_owned(),
                )
                .into());
            }
            std::thread::sleep(Duration::from_millis(40));
        }
    }
    Ok(())
}

impl Restart {
    pub(super) fn run(self) -> Result<(), CliError> {
        let exe = std::env::current_exe().map_err(|source| CliError::Runtime { source })?;
        let target = Target {
            exe,
            root: self.root,
            address: self.address,
            id: self.plan.request_id,
        };
        if self.released {
            match self.plan.prepared.replace() {
                Ok(mut replacement) => match verify_installation(&replacement, &self.plan.version)
                    .and_then(|()| target.start(&self.plan.version, false))
                {
                    Ok(()) => {
                        replacement.confirm();
                        return Ok(());
                    }
                    Err(error) => {
                        eprintln!("The updated editor did not start: {error}. Restoring the previous version.");
                        replacement.rollback()?;
                    }
                },
                Err(error) => {
                    eprintln!("The update failed: {error}. Restarting the previous version.")
                }
            }
        }
        // Exactly one attempt. A rollback child never launches an updater.
        target.start(env!("CARGO_PKG_VERSION"), true)
    }
}

struct Target {
    exe: PathBuf,
    root: PathBuf,
    address: SocketAddr,
    id: String,
}

impl Target {
    fn start(&self, version: &str, restored: bool) -> Result<(), CliError> {
        let result = if restored { "restored" } else { "updated" };
        let mut command = Command::new(&self.exe);
        command
            .args(["serve", "--friendly", "--workspace"])
            .arg(&self.root)
            .arg("--bind")
            .arg(self.address.ip().to_string())
            .arg("--port")
            .arg(self.address.port().to_string())
            .env(RESTART, format!("{version}:{}:{result}", self.id))
            .env_remove(LAUNCHER)
            .stdin(Stdio::piped())
            .stdout(Stdio::null())
            .stderr(Stdio::null());
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            assemblash_desktop::keep_standard_handles_local();
            command.creation_flags(0x0800_0000); // CREATE_NO_WINDOW
        }
        let mut child = command
            .spawn()
            .map_err(|source| CliError::Runtime { source })?;
        let start = Instant::now();
        while start.elapsed() < Duration::from_secs(20) {
            if child
                .try_wait()
                .map_err(|source| CliError::Runtime { source })?
                .is_some()
            {
                return Err(CliError::Restart("the replacement exited during startup"));
            }
            if self.ready(&child, version, restored) {
                if child
                    .stdin
                    .take()
                    .is_some_and(|mut pipe| pipe.write_all(&[1]).is_ok())
                {
                    return Ok(());
                }
                break;
            }
            std::thread::sleep(Duration::from_millis(100));
        }
        // Kill only our child. A different process on this port is never a target.
        let _ = child.kill();
        let _ = child.wait();
        Err(CliError::Restart(
            "the replacement failed its startup check",
        ))
    }

    fn ready(&self, child: &Child, version: &str, restored: bool) -> bool {
        let base = format!("http://{}", self.address);
        let Ok(Some(running)) = instance::read(&self.root) else {
            return false;
        };
        if running.pid != child.id() || running.url != base || running.version != version {
            return false;
        }
        let agent: ureq::Agent = ureq::Agent::config_builder()
            .proxy(None)
            .max_redirects(0)
            .timeout_global(Some(Duration::from_secs(2)))
            .build()
            .into();
        let get = |path: &str| -> Option<serde_json::Value> {
            let mut answer = agent
                .get(format!("{base}{path}"))
                .header("X-Assemblash-Startup", self.id.as_str())
                .call()
                .ok()?;
            serde_json::from_str(
                &answer
                    .body_mut()
                    .with_config()
                    .limit(65536)
                    .read_to_string()
                    .ok()?,
            )
            .ok()
        };
        let Some(info) = get("/api/version") else {
            return false;
        };
        let Some(status) = get("/api/update-status") else {
            return false;
        };
        let Some(access) = get("/api/agent-access") else {
            return false;
        };
        info["version"] == version
            && info["name"] == "assemblash"
            && info["canShutdown"] == true
            && info["executable"]
                .as_str()
                .is_some_and(|path| instance::same_directory(Path::new(path), &self.exe))
            && access["workspace"]
                .as_str()
                .is_some_and(|path| instance::same_directory(Path::new(path), &self.root))
            && status["studio"]["restart"]["requestId"] == self.id
            && status["studio"]["restart"]["rolledBack"] == restored
    }
}
