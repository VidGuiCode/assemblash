//! An update owns the running path, never a path from an HTTP request.
//! Keep the old binaries until the caller has checked the replacement.

use super::package::{digest, download_components, io_error};
use super::{
    classify_install, old_binary_path, rename_retrying, swap_into, InstallKind, ReleaseFetcher,
    UpdateError,
};
use std::fs::{self, File};
use std::path::{Path, PathBuf};

const LAUNCHER: &str = "assemblash-studio.exe";
const SETUP: &str = ".assemblash-setup";
const PORTABLE: &str = ".assemblash-portable";
const MARKER: &str = "assemblash-studio-v1";

#[cfg(test)]
mod tests;

/// The owner of a single executable or a matched Windows pair.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Installation {
    executable: PathBuf,
    windows: bool,
    stamp: Option<(u64, std::time::SystemTime)>,
    owner: &'static str,
    launcher: Option<PathBuf>,
    manager: Option<&'static str>,
}

fn ordinary(path: &Path) -> bool {
    fs::symlink_metadata(path).is_ok_and(|m| m.is_file())
}

fn lock(exe: &Path) -> Result<File, UpdateError> {
    let path = exe.with_added_extension("update.lock");
    if path.try_exists().unwrap_or(true) && !ordinary(&path) {
        return Err(UpdateError::Busy);
    }
    let file = File::options()
        .create(true)
        .truncate(false)
        .write(true)
        .open(path)
        .map_err(|e| io_error("opening the installation lock", e))?;
    file.try_lock().map_err(|_| UpdateError::Busy)?;
    Ok(file)
}

impl Installation {
    /// Only an extracted distribution can start a sibling engine. A launcher
    /// downloaded by itself must not run a file it finds in Downloads.
    #[cfg(windows)]
    pub fn studio_engine(launcher: &Path) -> Option<PathBuf> {
        if !launcher.is_absolute()
            || !ordinary(launcher)
            || !launcher.file_name()?.eq_ignore_ascii_case(LAUNCHER)
        {
            return None;
        }
        let engine = launcher.with_file_name("assemblash.exe");
        let marker = launcher.with_file_name(SETUP);
        let portable = launcher.with_file_name(PORTABLE);
        if marker.try_exists().ok()? == portable.try_exists().ok()? || !ordinary(&engine) {
            return None;
        }
        let path = if marker.exists() { marker } else { portable };
        (ordinary(&path) && fs::read_to_string(path).ok()?.trim() == MARKER).then_some(engine)
    }

    /// Resolve ownership from the actual process path. A marker left without
    /// its launcher means a repair is required, not a single-file install.
    pub fn current() -> Result<Self, UpdateError> {
        let path = std::env::current_exe().map_err(|e| io_error("locating this executable", e))?;
        Ok(Self::detect(path, cfg!(windows)))
    }

    fn detect(executable: PathBuf, windows: bool) -> Self {
        let stamp = fs::symlink_metadata(&executable)
            .ok()
            .and_then(|meta| Some((meta.len(), meta.modified().ok()?)));
        let mut this = Self {
            executable,
            windows,
            stamp,
            owner: "standalone",
            launcher: None,
            manager: None,
        };
        if let InstallKind::Managed { manager } = classify_install(&this.executable) {
            this.owner = "managed";
            this.manager = Some(manager);
        } else if windows
            && this
                .executable
                .file_name()
                .is_some_and(|s| s.eq_ignore_ascii_case("assemblash.exe"))
        {
            let setup = this.executable.with_file_name(SETUP);
            let portable = this.executable.with_file_name(PORTABLE);
            let launcher = this.executable.with_file_name(LAUNCHER);
            let installed = setup.try_exists().unwrap_or(true);
            let extracted = portable.try_exists().unwrap_or(true);
            if installed || extracted || launcher.try_exists().unwrap_or(true) {
                let marker = if installed { setup } else { portable };
                if installed == extracted
                    || !ordinary(&launcher)
                    || !ordinary(&marker)
                    || !fs::read_to_string(marker).is_ok_and(|s| s.trim() == MARKER)
                {
                    this.owner = "repair";
                } else {
                    this.owner = if installed { "setup" } else { "portable" };
                    this.launcher = Some(launcher);
                }
            }
        }
        this
    }

    /// The actual engine path. Never expose a replacement path in a request.
    pub fn executable(&self) -> &Path {
        &self.executable
    }
    /// Stable identifier for a localized label.
    pub fn owner(&self) -> &'static str {
        self.owner
    }
    /// The external installer, if there is one.
    pub fn manager(&self) -> Option<&'static str> {
        self.manager
    }
    /// May Studio or the CLI replace these files?
    pub fn can_install(&self) -> bool {
        self.manager.is_none() && self.owner != "repair"
    }

    fn unchanged(&self) -> Result<(), UpdateError> {
        if self != &Self::detect(self.executable.clone(), self.windows) {
            return Err(UpdateError::Busy);
        }
        Ok(())
    }

    /// Verify both components before returning anything that can be installed.
    /// Stage beside the executable, also when the workspace is on another disk.
    pub fn prepare(
        &self,
        base: &str,
        tag: &str,
        fetcher: &dyn ReleaseFetcher,
    ) -> Result<PreparedUpdate, UpdateError> {
        if !self.can_install() {
            return Err(UpdateError::InvalidPackage(
                "this installation requires its installer".to_owned(),
            ));
        }
        // An MCP process can keep the old Windows image mapped beyond the
        // startup cleanup period. Try again before reserving the next update.
        clean_confirmed(&self.executable);
        let guard = lock(&self.executable)?;
        self.unchanged()?;
        let parent = self.executable.parent().ok_or(UpdateError::Busy)?;
        let stage = tempfile::Builder::new()
            .prefix(".assemblash-update-")
            .tempdir_in(parent)
            .map_err(|e| io_error("staging the update", e))?;
        let mut parts = Vec::new();
        for path in std::iter::once(&self.executable).chain(&self.launcher) {
            if !ordinary(path)
                || fs::symlink_metadata(old_binary_path(path)).is_ok()
                || fs::symlink_metadata(old_binary_path(path).with_added_extension("confirmed"))
                    .is_ok()
            {
                return Err(UpdateError::Busy);
            }
            parts.push(Part {
                path: path.clone(),
                staged: stage
                    .path()
                    .join(path.file_name().ok_or(UpdateError::Busy)?),
                previous: digest(path)
                    .map_err(|e| io_error("reading the previous executable", e))?,
                verified: String::new(),
            });
        }
        let components =
            download_components(base, tag, stage.path(), self.launcher.is_some(), fetcher)?;
        for (part, file) in parts
            .iter_mut()
            .zip(std::iter::once(components.engine).chain(components.launcher))
        {
            part.verified =
                digest(&file).map_err(|e| io_error("checking the staged executable", e))?;
            file.persist_noclobber(&part.staged)
                .map_err(|e| io_error("staging an executable", e.error))?;
            let permissions = fs::metadata(&part.path)
                .map_err(|e| io_error("reading executable permissions", e))?
                .permissions();
            fs::set_permissions(&part.staged, permissions)
                .map_err(|e| io_error("preserving executable permissions", e))?;
        }
        let prepared = PreparedUpdate {
            install: self.clone(),
            parts,
            _guard: guard,
            _stage: stage,
        };
        prepared.validate()?;
        Ok(prepared)
    }
}

#[derive(Debug)]
struct Part {
    path: PathBuf,
    staged: PathBuf,
    previous: String,
    verified: String,
}

/// A cancelled download or abandoned confirmation deletes its own staging directory.
#[derive(Debug)]
pub struct PreparedUpdate {
    install: Installation,
    parts: Vec<Part>,
    _guard: File,
    _stage: tempfile::TempDir,
}

impl PreparedUpdate {
    /// Check again after downloads, before shutdown and immediately before replacement.
    pub fn validate(&self) -> Result<(), UpdateError> {
        self.install.unchanged()?;
        for part in &self.parts {
            if !ordinary(&part.path)
                || !ordinary(&part.staged)
                || fs::symlink_metadata(old_binary_path(&part.path)).is_ok()
                || fs::symlink_metadata(
                    old_binary_path(&part.path).with_added_extension("confirmed"),
                )
                .is_ok()
                || digest(&part.path).as_ref().ok() != Some(&part.previous)
                || digest(&part.staged).as_ref().ok() != Some(&part.verified)
            {
                return Err(UpdateError::Busy);
            }
        }
        Ok(())
    }

    /// Replace the engine and optional launcher. Any partial change is reversible.
    pub fn replace(self) -> Result<Replacement, UpdateError> {
        self.validate()?;
        let mut replacement = Replacement {
            update: self,
            installed: 0,
        };
        for part in &replacement.update.parts {
            swap_into(&part.path, &part.staged, false)?;
            replacement.installed += 1;
        }
        Ok(replacement)
    }
}

/// A replacement rolls back on drop until the caller confirms a successful startup.
#[derive(Debug)]
#[must_use]
pub struct Replacement {
    update: PreparedUpdate,
    installed: usize,
}

impl Replacement {
    /// The installed engine and optional launcher. Both paths come from
    /// the local installation, never a client or a release manifest.
    pub fn programs(&self) -> (&Path, Option<&Path>) {
        let install = &self.update.install;
        (&install.executable, install.launcher.as_deref())
    }

    /// Release backups only after the new instance reports the right address and version.
    pub fn confirm(mut self) {
        self.installed = 0;
        for part in &self.update.parts {
            // Windows can keep a running image mapped until its process exits.
            // A cleanup receipt contains only the two expected digests, never paths.
            confirm_file(&part.path, &part.previous, &part.verified);
        }
    }

    /// Restore the launcher before the engine. A failure retains the original
    /// at its fixed backup path for manual recovery.
    pub fn rollback(&mut self) -> Result<(), UpdateError> {
        while self.installed > 0 {
            let part = &self.update.parts[self.installed - 1];
            let old = old_binary_path(&part.path);
            if !ordinary(&old)
                || digest(&old).as_ref().ok() != Some(&part.previous)
                || !ordinary(&part.path)
                || digest(&part.path).as_ref().ok() != Some(&part.verified)
            {
                return Err(UpdateError::Busy);
            }
            rename_retrying(&part.path, &part.staged)
                .map_err(|e| io_error("moving the failed update", e))?;
            if let Err(e) = rename_retrying(&old, &part.path) {
                let _ = rename_retrying(&part.staged, &part.path);
                return Err(io_error("restoring the previous executable", e));
            }
            self.installed -= 1;
        }
        Ok(())
    }
}

fn confirm_file(path: &Path, before: &str, after: &str) {
    let receipt = old_binary_path(path).with_added_extension("confirmed");
    if let Ok(mut file) = File::create_new(receipt) {
        use std::io::Write;
        let _ = writeln!(file, "{before} {after}");
    }
}

/// Keep the original single-file API for standalone installations.
pub(super) fn swap_standalone(new_binary: &Path) -> Result<(), UpdateError> {
    let install = Installation::current()?;
    let exe = install.executable();
    if install.owner != "standalone"
        || !ordinary(exe)
        || !ordinary(new_binary)
        || old_binary_path(exe)
            .with_added_extension("confirmed")
            .try_exists()
            .unwrap_or(true)
    {
        return Err(UpdateError::Busy);
    }
    let _guard = lock(exe)?;
    install.unchanged()?;
    let before = digest(exe).map_err(|e| io_error("reading the previous executable", e))?;
    let after = digest(new_binary).map_err(|e| io_error("reading the verified download", e))?;
    swap_into(exe, new_binary, false)?;
    confirm_file(exe, &before, &after);
    Ok(())
}

impl Drop for Replacement {
    fn drop(&mut self) {
        let _ = self.rollback();
    }
}

/// A CLI invocation, an MCP client or a second launch must never delete a
/// rollback image while the replacement is still being checked.
pub(super) fn clean_confirmed(exe: &Path) {
    let mut files = vec![exe.to_path_buf()];
    if cfg!(windows)
        && exe
            .file_name()
            .is_some_and(|s| s.eq_ignore_ascii_case("assemblash.exe"))
    {
        files.push(exe.with_file_name(LAUNCHER));
    }
    for path in files {
        let old = old_binary_path(&path);
        let receipt = old.with_added_extension("confirmed");
        if !ordinary(&receipt) || !ordinary(&old) {
            continue;
        }
        let Ok(_guard) = lock(exe) else {
            continue;
        };
        let Ok(text) = fs::read_to_string(&receipt) else {
            continue;
        };
        let Some((before, after)) = text.trim().split_once(' ') else {
            continue;
        };
        if digest(&old).as_deref().ok() == Some(before)
            && digest(&path).as_deref().ok() == Some(after)
            && fs::remove_file(old).is_ok()
        {
            let _ = fs::remove_file(receipt);
        }
    }
}
