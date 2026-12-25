//! The update check and the self-update (decision D28).
//!
//! This module sits beside the font installer's fetch code on purpose: it is
//! the second and last place in the workspace that may open a network
//! connection, and it keeps assemblash-core free of network code (the plan's
//! Step 0 instruction, note 9 of the anchor pass).
//!
//! The rules it implements, from the decision file:
//!
//! - One `GET` to the GitHub releases atom feed. No identifiers, no document
//!   data. At most once every 24 hours when asked by the config; on demand
//!   from the CLI. The result is cached in the workspace.
//! - MCP mode never calls into this module, and the render path never does
//!   either.
//! - A download is verified against the `SHA256SUMS` file of the same release
//!   before anything is replaced. The download lands in a temporary file in
//!   the workspace; a failed or interrupted download is deleted, and nothing
//!   else changes.
//! - The swap renames the running binary to `<name>.old`, moves the new one
//!   into place, and leaves `.old` for the next start to delete. When the
//!   download sits on another volume from the binary — a rename cannot cross
//!   volumes — it copies the download beside the binary instead, verifies the
//!   copy's SHA-256, and renames that into place.
//! - The notification names the latest stable release, preferring the `x.y.1`
//!   of a minor over its `.0`; pre-releases are never named.
//!
//! The atom feed lists entries newest first; the parser walks them in
//! document order and takes the first stable semver, which is what makes the
//! `x.y.1` preference fall out of the order rather than out of a second
//! query.

use std::path::{Path, PathBuf};
use std::time::Duration;

use serde::{Deserialize, Serialize};

use crate::store::hash_bytes;

mod package;
pub use package::download_verified;
mod installation;
pub use installation::{Installation, PreparedUpdate, Replacement};

/// The releases atom feed of this repository (decision D28, U2).
pub const RELEASES_ATOM: &str = "https://github.com/VidGuiCode/assemblash/releases.atom";

/// The base URL every release asset is downloaded from.
pub const RELEASES_DOWNLOAD: &str = "https://github.com/VidGuiCode/assemblash/releases/download";

/// How often a consented check may run.
pub const CHECK_INTERVAL: Duration = Duration::from_secs(24 * 60 * 60);

/// The workspace file the last check is cached in.
pub const CACHE_FILE: &str = "update-cache.json";

/// The suffix left behind by a swap, deleted at the next start.
pub const OLD_SUFFIX: &str = ".old";

/// The name of the download's temporary file, inside the workspace. A
/// distinct suffix from [`OLD_SUFFIX`]: only a swapped-out binary is `.old`,
/// so the next-start cleanup can name it exactly.
pub const DOWNLOAD_TEMP: &str = "update-download.part";

/// Something that stopped an update check or a self-update.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum UpdateError {
    /// The feed or a download did not happen.
    #[error("fetching {url}: {reason}")]
    Fetch {
        /// What was being fetched.
        url: String,
        /// What went wrong.
        reason: String,
    },

    /// The feed did not contain a stable release this build can name.
    #[error("the release feed is unreadable: {reason}")]
    MalformedFeed {
        /// What is wrong with it.
        reason: String,
    },

    /// The downloaded binary is not the bytes the release's `SHA256SUMS`
    /// pins. Refused: the partial file is deleted, and the running binary
    /// keeps running.
    #[error("the downloaded update does not match SHA256SUMS — expected {expected}, got {actual}")]
    HashMismatch {
        /// Hash `SHA256SUMS` pins.
        expected: String,
        /// Hash of what arrived.
        actual: String,
    },

    /// No matching package is in the release manifest.
    #[error("release {tag} has no verified {name} package. Check {page}.")]
    AssetMissing {
        /// The release tag that was looked at.
        tag: String,
        /// The asset name this build wants.
        name: String,
        /// The release page a person downloads from.
        page: String,
    },

    /// An incomplete or ambiguous package cannot be installed.
    #[error("invalid update package: {0}")]
    InvalidPackage(String),

    /// An installer or another instance owns the executable.
    #[error("this installation is busy or has changed. Close other copies and try again.")]
    Busy,

    /// The filesystem refused part of the update.
    #[error("{what}: {source}")]
    Io {
        /// What was being done.
        what: String,
        /// What went wrong.
        source: std::io::Error,
    },
}

/// Where update bytes and text come from.
///
/// A trait, the way [`crate::install::FontFetcher`] is one: production hands
/// in the HTTPS implementation, and the tests point the same implementation
/// at a local HTTP server, so CI never reaches the network.
pub trait ReleaseFetcher: Send + Sync {
    /// Fetches a small text document — the atom feed, the `SHA256SUMS` file.
    fn fetch_text(&self, url: &str) -> Result<String, String>;

    /// Downloads bytes to a file, streaming. Returns the byte count.
    fn download(&self, url: &str, dest: &Path) -> Result<u64, String>;
}

/// Downloads over HTTPS.
#[derive(Debug, Clone, Copy, Default)]
pub struct HttpReleaseFetcher;

fn release_client(url: &str, seconds: u64) -> ureq::Agent {
    ureq::Agent::config_builder()
        .https_only(url.starts_with("https://"))
        .timeout_global(Some(Duration::from_secs(seconds)))
        .timeout_connect(Some(Duration::from_secs(8)))
        .build()
        .into()
}

impl ReleaseFetcher for HttpReleaseFetcher {
    fn fetch_text(&self, url: &str) -> Result<String, String> {
        let mut response = release_client(url, 20)
            .get(url)
            .call()
            .map_err(|error| error.to_string())?;
        response
            .body_mut()
            .with_config()
            .limit(16 * 1024 * 1024)
            .read_to_string()
            .map_err(|error| error.to_string())
    }

    fn download(&self, url: &str, dest: &Path) -> Result<u64, String> {
        let mut response = release_client(url, 300)
            .get(url)
            .call()
            .map_err(|error| error.to_string())?;
        let mut reader = response
            .body_mut()
            .with_config()
            .limit(package::MAX_DOWNLOAD)
            .reader();
        let mut file = std::fs::File::options()
            .write(true)
            .truncate(true)
            .open(dest)
            .map_err(|error| format!("creating {}: {error}", dest.display()))?;
        std::io::copy(&mut reader, &mut file).map_err(|error| format!("reading the body: {error}"))
    }
}

/// One release, as the feed names it.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Release {
    /// The version, with any leading `v` removed.
    pub version: String,
    /// The release page URL from the entry's link, when the feed carries one.
    pub url: Option<String>,
}

/// What a check found.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdateInfo {
    /// The version of this build.
    pub local: String,
    /// The version the feed names.
    pub remote: String,
    /// Whether `remote` is newer than `local`.
    pub newer: bool,
    /// The release-notes page of the named release.
    pub notes_url: Option<String>,
}

/// The cached answer of the last check, stored in the workspace.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdateCache {
    /// Format version of this file.
    pub version: u32,
    /// The version the feed named.
    pub latest: String,
    /// The release-notes page of that version.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub notes_url: Option<String>,
    /// Milliseconds since the Unix epoch when the check ran.
    pub checked_at_ms: u64,
}

/// Whether a passive check may run now (decision D28, U1 + U2).
///
/// `Off` never checks. `None` — the consent question not yet answered — never
/// checks either: nothing is fetched before the answer. `Notify` checks when
/// there is no cache, or the cache is older than 24 hours.
pub fn should_check(
    consent: Option<assemblash_core::workspace::UpdateCheck>,
    cache: Option<&UpdateCache>,
    now_ms: u64,
) -> bool {
    match consent {
        Some(assemblash_core::workspace::UpdateCheck::Notify) => match cache {
            None => true,
            Some(cache) => {
                now_ms.saturating_sub(cache.checked_at_ms) >= CHECK_INTERVAL.as_millis() as u64
            }
        },
        _ => false,
    }
}

/// The path of the cache file in a workspace.
pub fn cache_path(root: &Path) -> PathBuf {
    root.join(CACHE_FILE)
}

/// Reads the cached answer, when one is there and well-formed.
///
/// A damaged cache is the same as no cache: the next check fetches again and
/// rewrites it, so there is nothing to refuse.
pub fn read_cache(root: &Path) -> Option<UpdateCache> {
    let text = std::fs::read_to_string(cache_path(root)).ok()?;
    let cache: UpdateCache = serde_json::from_str(&text).ok()?;
    (cache.version == 1).then_some(cache)
}

fn write_cache(root: &Path, cache: &UpdateCache) -> Result<(), UpdateError> {
    // `to_string` on a plain data struct cannot fail; an explicit refusal
    // keeps the lint honest without an allow.
    let text = serde_json::to_string(cache).map_err(|error| UpdateError::Io {
        what: format!("serialising {CACHE_FILE}"),
        source: std::io::Error::new(std::io::ErrorKind::InvalidData, error),
    })?;
    let mut temp = tempfile::NamedTempFile::new_in(root).map_err(|source| UpdateError::Io {
        what: format!("staging {CACHE_FILE}"),
        source,
    })?;
    std::io::Write::write_all(&mut temp, text.as_bytes()).map_err(|source| UpdateError::Io {
        what: format!("writing {CACHE_FILE}"),
        source,
    })?;
    temp.persist(cache_path(root))
        .map_err(|error| UpdateError::Io {
            what: format!("replacing {CACHE_FILE}"),
            source: error.error,
        })?;
    Ok(())
}

/// Runs the check, honouring the 24-hour cache.
///
/// A fresh cache answers without a fetch; a stale or missing one costs one
/// `GET` and is rewritten. A failed fetch leaves the old cache in place.
pub fn check_with_cache(
    root: &Path,
    endpoint: &str,
    local_version: &str,
    fetcher: &dyn ReleaseFetcher,
    now_ms: u64,
) -> Result<UpdateInfo, UpdateError> {
    if let Some(cache) = read_cache(root) {
        if now_ms.saturating_sub(cache.checked_at_ms) < CHECK_INTERVAL.as_millis() as u64 {
            return Ok(info_for(local_version, &cache.latest, cache.notes_url));
        }
    }
    check_now(root, endpoint, local_version, fetcher, now_ms)
}

/// Check once at the user's request. This does not grant consent for scheduled checks.
pub fn check_now(
    root: &Path,
    endpoint: &str,
    local_version: &str,
    fetcher: &dyn ReleaseFetcher,
    now_ms: u64,
) -> Result<UpdateInfo, UpdateError> {
    let release = check(endpoint, local_version, fetcher)?;
    write_cache(
        root,
        &UpdateCache {
            version: 1,
            latest: release.version.clone(),
            notes_url: release.url.clone(),
            checked_at_ms: now_ms,
        },
    )?;
    Ok(info_for(local_version, &release.version, release.url))
}

/// The answer built from a version pair, without touching the network.
pub fn info_for(local: &str, remote: &str, notes_url: Option<String>) -> UpdateInfo {
    UpdateInfo {
        local: local.to_owned(),
        remote: remote.to_owned(),
        newer: is_newer(local, remote),
        notes_url,
    }
}

/// Checks the feed once, on demand. No cache is read or written.
pub fn check(
    endpoint: &str,
    local_version: &str,
    fetcher: &dyn ReleaseFetcher,
) -> Result<Release, UpdateError> {
    let _ = local_version;
    let body = fetcher
        .fetch_text(endpoint)
        .map_err(|reason| UpdateError::Fetch {
            url: endpoint.to_owned(),
            reason,
        })?;
    latest_stable(&body)
}

/// Parses an atom feed and answers the release the notification names (U5).
///
/// The feed lists entries newest first. Each entry's version comes from its
/// tag ([`entry_version`]); entries that name no version, and pre-releases,
/// are skipped. So the first hit is the newest stable of the newest minor
/// that has one, which is the `x.y.1` whenever it exists. No second query is
/// made.
pub fn latest_stable(atom: &str) -> Result<Release, UpdateError> {
    let mut seen = 0usize;
    for entry in atom.split("<entry>").skip(1) {
        let entry = match entry.split_once("</entry>") {
            Some((inner, _)) => inner,
            None => entry,
        };
        seen += 1;
        // U5: a pre-release is never named. Only a stable `x.y.z` can be.
        if let Some((version, false)) = entry_version(entry) {
            return Ok(Release {
                version,
                url: xml_link(entry),
            });
        }
    }
    Err(UpdateError::MalformedFeed {
        reason: if seen == 0 {
            "the feed carries no entries".to_owned()
        } else {
            "no entry names a stable x.y.z version".to_owned()
        },
    })
}

/// The version one feed entry names, as [`parse_version`] reads it.
///
/// GitHub titles a release with free text ("Assemblash 1.15.0"), so the tag
/// decides first: the last segment of `<id>`
/// (`tag:github.com,2008:Repository/…/v1.15.0`), then the last segment of the
/// `<link href=".../releases/tag/v1.15.0">`. A title is read last, for its
/// first `x.y.z` or `x.y.z-pre` token. The first source that names a version
/// decides, so a pre-release tag is never rescued by its title. An entry that
/// names no version (an `archive/spike/…` tag) is `None`.
fn entry_version(entry: &str) -> Option<(String, bool)> {
    let last_segment = |text: &str| -> Option<(String, bool)> {
        let text = text.trim().trim_end_matches('/');
        let segment = text.rsplit('/').next()?;
        parse_version(segment)
    };
    if let Some(version) = xml_element(entry, "id").and_then(|id| last_segment(&id)) {
        return Some(version);
    }
    if let Some(version) = xml_link(entry).and_then(|href| last_segment(&href)) {
        return Some(version);
    }
    let title = xml_element(entry, "title")?;
    title
        .split(|c: char| !(c.is_ascii_alphanumeric() || c == '.' || c == '-'))
        .find_map(|token| parse_version(token.trim_end_matches(['.', '-'])))
}

/// The text of the first `<tag>…</tag>` element, if it is there.
fn xml_element(fragment: &str, tag: &str) -> Option<String> {
    let open = format!("<{tag}");
    let start = fragment.find(&open)? + open.len();
    let start = fragment[start..].find('>')? + start + 1;
    let end = fragment[start..].find(&format!("</{tag}>"))? + start;
    Some(fragment[start..end].trim().to_owned())
}

/// The `href` of the entry's `<link …>`, if it is there.
fn xml_link(fragment: &str) -> Option<String> {
    let start = fragment.find("<link")? + 5;
    let end = fragment[start..].find('>')? + start;
    let tag = &fragment[start..end];
    let at = tag.find("href=\"")? + 6;
    let rest = &tag[at..];
    let end = rest.find('"')?;
    Some(rest[..end].to_owned())
}

/// Reads a version like `v1.10.1`, `1.10.1`, or `1.10.1-rc.1`.
///
/// Answers `(core, is_pre_release)`. A title without a three-number core is
/// `None` — a release may carry any name, and only stable versions are ever
/// named.
pub fn parse_version(title: &str) -> Option<(String, bool)> {
    let bare = title.trim().trim_start_matches(['v', 'V']);
    let (core, pre) = match bare.split_once('-') {
        Some((core, _pre)) => (core, true),
        None => (bare, false),
    };
    let mut numbers = core.split('.');
    let parsed = (
        numbers.next().unwrap_or("").parse::<u64>(),
        numbers.next().unwrap_or("").parse::<u64>(),
        numbers.next().unwrap_or("").parse::<u64>(),
    );
    if numbers.next().is_some() {
        return None;
    }
    match parsed {
        (Ok(major), Ok(minor), Ok(patch)) => Some((format!("{major}.{minor}.{patch}"), pre)),
        _ => None,
    }
}

/// Whether `remote` is a strictly newer stable than `local`.
pub fn is_newer(local: &str, remote: &str) -> bool {
    match (parse_version(local), parse_version(remote)) {
        // A local pre-release is older than anything stable, by convention:
        // the notification names a stable, and a stable is what ships.
        (Some((_, true)), Some((_, false))) => true,
        (Some((l, false)), Some((r, false))) => version_key(&r) > version_key(&l),
        _ => false,
    }
}

fn version_key(version: &str) -> (u64, u64, u64) {
    let mut numbers = version.split('.');
    (
        numbers.next().and_then(|n| n.parse().ok()).unwrap_or(0),
        numbers.next().and_then(|n| n.parse().ok()).unwrap_or(0),
        numbers.next().and_then(|n| n.parse().ok()).unwrap_or(0),
    )
}

/// The raw-binary asset name this build wants from a release.
pub fn binary_asset_name() -> String {
    let os = match std::env::consts::OS {
        "macos" => "macos".to_owned(),
        other => other.to_owned(),
    };
    let arch = std::env::consts::ARCH;
    let suffix = std::env::consts::EXE_SUFFIX;
    format!("assemblash-{os}-{arch}{suffix}")
}

/// The tag of a release version, the way GitHub spells it.
pub fn tag_of(version: &str) -> String {
    format!("v{}", version.trim_start_matches('v'))
}

/// The hex hash `SHA256SUMS` pins for `name`, if a line carries it.
///
/// Lines are `<hex>  <name>` (two spaces is the convention, one is accepted).
/// A `sha256:` prefix is accepted and stripped, so a sums file written with
/// the engine's own `hash_bytes` spelling compares equal to a bare-hex one.
fn pinned_hash(sums: &str, name: &str) -> Option<String> {
    let mut found = None;
    for line in sums.lines() {
        let line = line.trim();
        if let Some((hash, file)) = line.split_once(char::is_whitespace) {
            if file.trim() == name {
                if found.is_some() {
                    return None;
                }
                found = Some(
                    hash.trim()
                        .strip_prefix("sha256:")
                        .unwrap_or(hash.trim())
                        .to_owned(),
                );
            }
        }
    }
    found
}

/// What kind of install this binary came from, and whether it may be swapped.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum InstallKind {
    /// A plain copy this build may replace in place.
    Swappable,
    /// A package manager owns this path, or the path cannot be written; a
    /// swap would fight it or fail halfway.
    Managed {
        /// The manager that appears to own the install.
        manager: &'static str,
    },
}

/// Classifies the running install.
///
/// A binary under a package manager's directory is never swapped. A binary
/// whose own directory this process cannot write to is treated the same way:
/// the swap would fail halfway, and advice travels further than an error.
///
/// A symbolic link is classified by the file it points to. Homebrew links
/// `/usr/local/bin/assemblash` into its `Cellar`, and on macOS the path of
/// the running program can be the link itself. A link to another place is
/// never swapped: the swap would replace the link, not the program.
pub fn classify_install(exe: &Path) -> InstallKind {
    if let Some(manager) = package_manager_of(exe) {
        return InstallKind::Managed { manager };
    }
    if std::fs::symlink_metadata(exe).is_ok_and(|m| m.file_type().is_symlink()) {
        let manager = std::fs::canonicalize(exe)
            .ok()
            .and_then(|target| package_manager_of(&target))
            .unwrap_or("another installer");
        return InstallKind::Managed { manager };
    }
    let directory = exe.parent().unwrap_or_else(|| Path::new("."));
    match tempfile::Builder::new()
        .prefix(".assemblash-write-probe-")
        .tempfile_in(directory)
    {
        Ok(_) => InstallKind::Swappable,
        Err(_) => InstallKind::Managed {
            manager: "another installer",
        },
    }
}

/// Names the package manager that owns a path, from its location only.
fn package_manager_of(exe: &Path) -> Option<&'static str> {
    if [
        "/usr/bin",
        "/usr/sbin",
        "/bin",
        "/sbin",
        "/nix/store",
        "/snap",
        "/app/bin",
    ]
    .iter()
    .any(|root| exe.starts_with(root))
    {
        return Some("the system package manager");
    }
    let mut previous = String::new();
    for component in exe.components() {
        let name = component.as_os_str().to_string_lossy().to_lowercase();
        let manager = match name.as_str() {
            "cellar" | "homebrew" => Some("Homebrew"),
            "windowsapps" => Some("Microsoft Store"),
            "packages" if previous == "local" => Some("Microsoft Store"),
            "winget" => Some("winget"),
            "scoop" => Some("scoop"),
            "chocolatey" => Some("Chocolatey"),
            _ => None,
        };
        if manager.is_some() {
            return manager;
        }
        previous = name;
    }
    None
}

/// Swaps the verified file in for the running binary (U4).
///
/// The running binary is renamed to `<name>.old`; the new one takes its
/// place. If the second rename fails, the old binary is renamed back, so a
/// half-swap never stays behind. The `.old` file is deleted at the next
/// start — see [`remove_old_binary`].
///
/// A rename only moves a file inside one volume. When the verified download
/// sits in the workspace on another drive from the binary — the real shape
/// of `Program Files` versus `AppData` — the rename fails, and the swap
/// falls back to copying: the new binary is copied to a staging file next to
/// the running one, the copy's SHA-256 is checked against the verified
/// download's, and the copy is renamed into place. The same `.old` semantics
/// and the same no-partial guarantee hold; any step that fails puts the old
/// binary back and refuses typed.
pub fn swap(new_binary: &Path) -> Result<(), UpdateError> {
    installation::swap_standalone(new_binary)
}

/// The staging file a cross-volume copy lands in, beside the binary.
fn staging_path(exe: &Path) -> PathBuf {
    let mut name = exe.file_name().unwrap_or_default().to_os_string();
    name.push(".swap-new");
    exe.with_file_name(name)
}

/// Whether a rename failure means source and target sit on different volumes.
///
/// Windows answers `ERROR_NOT_SAME_DEVICE` (17); POSIX answers `EXDEV` (18).
/// Any other failure is not a volume boundary and is reported as it is.
fn is_cross_volume(source: &std::io::Error) -> bool {
    matches!(source.raw_os_error(), Some(17) | Some(18))
}

/// How long a rename waits for a short Windows file lock to clear.
const SHARING_RETRY: std::time::Duration = std::time::Duration::from_millis(100);
/// Rename attempts before a sharing violation is reported.
const SHARING_ATTEMPTS: u32 = 30;

/// Whether an error is a Windows sharing or lock violation.
///
/// An antivirus scan or the search indexer can open a new executable for a
/// short time. Windows then refuses a rename with `ERROR_SHARING_VIOLATION`
/// (32) or `ERROR_LOCK_VIOLATION` (33). Other platforms do not use these codes
/// for a rename.
fn is_sharing_violation(source: &std::io::Error) -> bool {
    cfg!(windows) && matches!(source.raw_os_error(), Some(32) | Some(33))
}

/// Runs `operation` again while it fails with a sharing violation.
///
/// The wait is limited, so a persistent lock still fails with its original
/// error. Other errors are returned immediately.
fn retry_sharing<T>(
    attempts: u32,
    delay: std::time::Duration,
    mut operation: impl FnMut() -> std::io::Result<T>,
) -> std::io::Result<T> {
    let mut remaining = attempts.max(1);
    loop {
        match operation() {
            Err(error) if remaining > 1 && is_sharing_violation(&error) => {
                remaining -= 1;
                std::thread::sleep(delay);
            }
            result => return result,
        }
    }
}

/// [`std::fs::rename`] that waits for a short Windows file lock to clear.
pub(super) fn rename_retrying(from: &Path, to: &Path) -> std::io::Result<()> {
    retry_sharing(SHARING_ATTEMPTS, SHARING_RETRY, || {
        std::fs::rename(from, to)
    })
}

/// [`swap`]'s rename pair over an explicit binary path, with a test seam.
///
/// `force_copy` short-circuits the direct rename and takes the copy path
/// unconditionally, so the fallback branch is testable on a machine that has
/// only one volume. Production always passes `false` and lets
/// [`is_cross_volume`] decide.
fn swap_into(exe: &Path, new_binary: &Path, force_copy: bool) -> Result<(), UpdateError> {
    // A downloaded file has the workspace's default mode, which can omit the
    // execute bit on Unix. Keep the installed binary's permissions on both
    // the direct rename and the cross-volume staging copy.
    let permissions = std::fs::metadata(exe)
        .map_err(|source| UpdateError::Io {
            what: format!("reading permissions of {}", exe.display()),
            source,
        })?
        .permissions();
    std::fs::set_permissions(new_binary, permissions.clone()).map_err(|source| {
        UpdateError::Io {
            what: format!("setting permissions of {}", new_binary.display()),
            source,
        }
    })?;
    let old = old_binary_path(exe);

    // An unconfirmed backup may be the only working copy.
    if std::fs::symlink_metadata(&old).is_ok() {
        return Err(UpdateError::Busy);
    }
    rename_retrying(exe, &old).map_err(|source| UpdateError::Io {
        what: format!("renaming {} to {}", exe.display(), old.display()),
        source,
    })?;
    let moved = if force_copy {
        Err(std::io::Error::other("the copy path was forced"))
    } else {
        rename_retrying(new_binary, exe)
    };
    if let Err(source) = moved {
        if !force_copy && !is_cross_volume(&source) {
            // Put the running binary back rather than leave nothing behind.
            let _ = rename_retrying(&old, exe);
            let _ = std::fs::remove_file(new_binary);
            return Err(UpdateError::Io {
                what: format!("moving {} into place", new_binary.display()),
                source,
            });
        }
        if let Err(copy_error) = copy_into_place(exe, new_binary, &permissions) {
            let _ = rename_retrying(&old, exe);
            let _ = std::fs::remove_file(new_binary);
            return Err(copy_error);
        }
    }
    Ok(())
}

/// The cross-volume fallback: copy the verified download to a staging file
/// next to the binary, verify the copy against the download's own hash, and
/// rename the copy into place.
///
/// The download's hash was already checked against `SHA256SUMS`; hashing it
/// again here and comparing the copy against *that* catches a torn copy, so
/// a half-written binary can never be renamed onto the running one. A
/// failure at any step removes the staging file and refuses typed.
fn copy_into_place(
    exe: &Path,
    new_binary: &Path,
    permissions: &std::fs::Permissions,
) -> Result<(), UpdateError> {
    let staging = staging_path(exe);
    let io = |what: &str, source: std::io::Error| UpdateError::Io {
        what: format!("{what} {}", staging.display()),
        source,
    };
    let source = std::fs::read(new_binary).map_err(|source| UpdateError::Io {
        what: format!("reading {} for the cross-volume copy", new_binary.display()),
        source,
    })?;
    let expected = hash_bytes(&source);
    let mut file =
        std::fs::File::create_new(&staging).map_err(|e| io("creating the staged copy", e))?;
    if let Err(error) = std::io::Write::write_all(&mut file, &source) {
        drop(file);
        let _ = std::fs::remove_file(&staging);
        return Err(io("writing the staged copy", error));
    }
    drop(file);
    let copied = match std::fs::read(&staging) {
        Ok(bytes) => bytes,
        Err(source) => {
            let _ = std::fs::remove_file(&staging);
            return Err(io("verifying", source));
        }
    };
    if hash_bytes(&copied) != expected {
        let _ = std::fs::remove_file(&staging);
        return Err(UpdateError::Io {
            what: format!(
                "the staged copy of {} does not match the verified download",
                new_binary.display()
            ),
            source: std::io::Error::new(
                std::io::ErrorKind::InvalidData,
                "sha256 mismatch between the copy and the verified download",
            ),
        });
    }
    if let Err(source) = std::fs::set_permissions(&staging, permissions.clone()) {
        let _ = std::fs::remove_file(&staging);
        return Err(io("setting permissions on", source));
    }
    if let Err(source) = rename_retrying(&staging, exe) {
        let _ = std::fs::remove_file(&staging);
        return Err(UpdateError::Io {
            what: format!("moving the staged copy onto {}", exe.display()),
            source,
        });
    }
    Ok(())
}

/// The `.old` path beside a binary.
fn old_binary_path(exe: &Path) -> PathBuf {
    let mut name = exe.file_name().unwrap_or_default().to_os_string();
    name.push(OLD_SUFFIX);
    exe.with_file_name(name)
}

/// Deletes the previous binary's `.old` leftover at start-up (U4).
///
/// Best effort, on purpose: a file that will not delete must never stop the
/// program from starting.
pub fn remove_old_binary() {
    if let Ok(exe) = std::env::current_exe() {
        installation::clean_confirmed(&exe);
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;
    use std::io::{Read, Write};
    use std::net::{TcpListener, TcpStream};
    use std::sync::atomic::{AtomicBool, AtomicUsize, Ordering};

    const LOCAL: &str = "1.9.0";

    fn now() -> u64 {
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_millis() as u64
    }

    /// A folder for one test. It goes away with the first value.
    fn temp_root(tag: &str) -> (tempfile::TempDir, PathBuf) {
        let folder = tempfile::Builder::new()
            .prefix(&format!("assemblash-update-{tag}-"))
            .tempdir()
            .unwrap();
        let root = folder.path().to_path_buf();
        (folder, root)
    }

    /// One local HTTP server answering canned paths, counting its requests.
    ///
    /// The decision file's exit test is that CI never reaches the network, so
    /// every fetch in these tests goes to this server on 127.0.0.1.
    struct TestServer {
        base: String,
        shutdown: std::sync::Arc<AtomicBool>,
        requests: std::sync::Arc<AtomicUsize>,
        handle: Option<std::thread::JoinHandle<()>>,
    }

    impl TestServer {
        fn start(responses: Vec<(String, Vec<u8>)>) -> Self {
            let listener = TcpListener::bind("127.0.0.1:0").unwrap();
            let base = format!("http://127.0.0.1:{}", listener.local_addr().unwrap().port());
            let shutdown = std::sync::Arc::new(AtomicBool::new(false));
            let requests = std::sync::Arc::new(AtomicUsize::new(0));
            let handle = {
                let shutdown = std::sync::Arc::clone(&shutdown);
                let requests = std::sync::Arc::clone(&requests);
                std::thread::spawn(move || {
                    for stream in listener.incoming() {
                        if shutdown.load(Ordering::SeqCst) {
                            return;
                        }
                        let Ok(mut stream) = stream else { return };
                        requests.fetch_add(1, Ordering::SeqCst);
                        let mut buffer = [0u8; 8192];
                        let _ = stream.read(&mut buffer);
                        let request = String::from_utf8_lossy(&buffer);
                        let path = request.split_whitespace().nth(1).unwrap_or("/").to_owned();
                        match responses.iter().find(|(p, _)| *p == path) {
                            Some((_, body)) => write_response(&mut stream, "200 OK", body),
                            None => write_response(&mut stream, "404 Not Found", b"nope"),
                        }
                    }
                })
            };
            Self {
                base,
                shutdown,
                requests,
                handle: Some(handle),
            }
        }

        fn count(&self) -> usize {
            self.requests.load(Ordering::SeqCst)
        }
    }

    impl Drop for TestServer {
        fn drop(&mut self) {
            self.shutdown.store(true, Ordering::SeqCst);
            // One last connect wakes the accept loop so the thread can exit.
            if let Ok(stream) = TcpStream::connect(self.base.trim_start_matches("http://")) {
                drop(stream);
            }
            if let Some(handle) = self.handle.take() {
                let _ = handle.join();
            }
        }
    }

    fn write_response(stream: &mut TcpStream, status: &str, body: &[u8]) {
        let head = format!(
            "HTTP/1.1 {status}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
            body.len()
        );
        let _ = stream.write_all(head.as_bytes());
        let _ = stream.write_all(body);
    }

    /// A server whose body is cut off mid-stream: the interrupted download.
    struct TruncatingServer {
        base: String,
    }

    impl TruncatingServer {
        fn start(body: &[u8]) -> Self {
            let listener = TcpListener::bind("127.0.0.1:0").unwrap();
            let base = format!("http://127.0.0.1:{}", listener.local_addr().unwrap().port());
            let body = body.to_vec();
            std::thread::spawn(move || {
                if let Some(Ok(mut stream)) = listener.incoming().next() {
                    let mut buffer = [0u8; 8192];
                    let _ = stream.read(&mut buffer);
                    // Promise more bytes than are sent, then close: the
                    // client sees a body that ends before its headers say.
                    let head = format!(
                        "HTTP/1.1 200 OK\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
                        body.len() + 4096
                    );
                    let _ = stream.write_all(head.as_bytes());
                    let _ = stream.write_all(&body);
                    let _ = stream.flush();
                }
            });
            Self { base }
        }
    }

    fn atom(titles: &[&str]) -> String {
        let mut feed = String::from("<?xml version=\"1.0\"?><feed>");
        for title in titles {
            feed.push_str(&format!(
                "<entry><id>x</id><title>{title}</title><link href=\"https://example.com/tag/{title}\"/></entry>"
            ));
        }
        feed.push_str("</feed>");
        feed
    }

    #[test]
    fn the_first_stable_title_is_newest_and_the_v_prefix_is_stripped() {
        let release = latest_stable(&atom(&["v1.10.1", "v1.10.0", "v1.9.0"])).unwrap();
        assert_eq!(release.version, "1.10.1");
        assert_eq!(
            release.url.as_deref(),
            Some("https://example.com/tag/v1.10.1")
        );
    }

    #[test]
    fn a_pre_release_is_never_named_and_the_x_y_1_is_preferred() {
        // Newest entry is a pre-release; the newest stable of the newest
        // minor that has one is the .1. Both rules in one feed (U5).
        let release = latest_stable(&atom(&["1.11.0-rc.1", "v1.10.1", "1.10.0", "1.9.2"])).unwrap();
        assert_eq!(release.version, "1.10.1");
    }

    #[test]
    fn a_feed_without_a_stable_version_is_a_typed_refusal() {
        let error = latest_stable(&atom(&["1.11.0-rc.1", "1.11.0-rc.2"])).unwrap_err();
        assert!(
            matches!(error, UpdateError::MalformedFeed { .. }),
            "{error}"
        );
        let error = latest_stable("<feed></feed>").unwrap_err();
        assert!(matches!(error, UpdateError::MalformedFeed { .. }));
    }

    /// The real feed of 2026-11-28 (release notes cut out). Its titles carry
    /// a product name ("Assemblash 1.15.0"), a subtitle ("v1.11.0 — …") and
    /// three `archive/spike/…` tags. Builds 1.10.0 to 1.15.0 read the title
    /// alone and refused this feed (DEF-31).
    const REAL_FEED: &str = include_str!("../tests/feeds/releases-2026-11-28.atom");

    #[test]
    fn the_real_feed_names_its_newest_stable() {
        let release = latest_stable(REAL_FEED).unwrap();
        assert_eq!(release.version, "1.15.0");
        assert_eq!(
            release.url.as_deref(),
            Some("https://github.com/VidGuiCode/assemblash/releases/tag/v1.15.0")
        );
    }

    #[test]
    fn every_real_entry_reads_its_tag_and_the_spikes_name_nothing() {
        let versions: Vec<Option<(String, bool)>> = REAL_FEED
            .split("<entry>")
            .skip(1)
            .map(entry_version)
            .collect();
        let named: Vec<&str> = versions
            .iter()
            .flatten()
            .map(|(version, _)| version.as_str())
            .collect();
        assert_eq!(
            named,
            ["1.15.0", "1.14.0", "1.13.1", "1.13.0", "1.12.0", "1.11.0", "1.10.0"]
        );
        assert_eq!(versions.iter().filter(|v| v.is_none()).count(), 3);
    }

    #[test]
    fn a_free_text_title_with_a_tag_in_the_id_parses() {
        let feed = "<feed><entry><id>tag:github.com,2008:Repository/1/v2.0.1</id>                    <title>A release with no number</title></entry></feed>";
        assert_eq!(latest_stable(feed).unwrap().version, "2.0.1");
    }

    #[test]
    fn the_link_tag_is_read_when_the_id_names_none() {
        let feed = "<feed><entry><id>x</id>                    <link rel=\"alternate\" href=\"https://github.com/o/r/releases/tag/v1.16.1\"/>                    <title>Assemblash</title></entry></feed>";
        assert_eq!(latest_stable(feed).unwrap().version, "1.16.1");
    }

    #[test]
    fn the_title_token_is_the_last_fallback() {
        let feed =
            "<feed><entry><id>x</id><title>Assemblash 1.16.0: layout aids</title></entry></feed>";
        assert_eq!(latest_stable(feed).unwrap().version, "1.16.0");
    }

    #[test]
    fn a_pre_release_tag_is_skipped_even_when_its_title_looks_stable() {
        let feed = "<feed>            <entry><id>tag:github.com,2008:Repository/1/v1.16.0-rc.1</id>            <title>Assemblash 1.16.0</title></entry>            <entry><id>tag:github.com,2008:Repository/1/v1.15.1</id>            <title>v1.15.1</title></entry></feed>";
        assert_eq!(latest_stable(feed).unwrap().version, "1.15.1");
    }

    #[test]
    fn versions_compare_numerically() {
        assert!(is_newer("1.9.0", "1.10.0"));
        assert!(is_newer("1.10.0", "1.10.1"));
        assert!(!is_newer("1.10.1", "1.10.0"));
        assert!(!is_newer("1.10.0", "1.10.0"));
        assert!(is_newer("1.10.0-rc.1", "1.10.0"));
        assert!(!is_newer("1.10.0", "not-a-version"));
    }

    #[test]
    fn the_check_answers_the_feed_over_local_http() {
        let server = TestServer::start(vec![(
            "/releases.atom".to_owned(),
            atom(&["v1.10.1", "v1.10.0"]).into_bytes(),
        )]);
        let endpoint = format!("{}/releases.atom", server.base);
        let release = check(&endpoint, LOCAL, &HttpReleaseFetcher).unwrap();
        assert_eq!(release.version, "1.10.1");
        assert_eq!(server.count(), 1);
    }

    #[test]
    fn an_offline_check_is_a_typed_error() {
        // Port 1 on loopback is closed by construction: no server listens.
        let error = check(
            "http://127.0.0.1:1/releases.atom",
            LOCAL,
            &HttpReleaseFetcher,
        )
        .unwrap_err();
        assert!(matches!(error, UpdateError::Fetch { .. }), "{error}");
    }

    #[test]
    fn the_24h_cache_answers_without_a_second_request() {
        let server = TestServer::start(vec![(
            "/releases.atom".to_owned(),
            atom(&["v1.10.1"]).into_bytes(),
        )]);
        let endpoint = format!("{}/releases.atom", server.base);
        let (_folder, root) = temp_root("cache");

        let first = check_with_cache(&root, &endpoint, LOCAL, &HttpReleaseFetcher, now()).unwrap();
        assert_eq!(first.remote, "1.10.1");
        assert!(first.newer);

        // Well inside the window: the second call must not hit the server.
        let second =
            check_with_cache(&root, &endpoint, LOCAL, &HttpReleaseFetcher, now() + 60_000).unwrap();
        assert_eq!(second.remote, "1.10.1");
        assert_eq!(server.count(), 1, "the cache must answer the second check");

        // Past the window, the server is asked again.
        let later = check_with_cache(
            &root,
            &endpoint,
            LOCAL,
            &HttpReleaseFetcher,
            now() + CHECK_INTERVAL.as_millis() as u64 + 1,
        )
        .unwrap();
        assert_eq!(later.remote, "1.10.1");
        assert_eq!(server.count(), 2);
    }

    #[test]
    fn a_written_cache_carries_the_version_and_the_notes_url() {
        let server = TestServer::start(vec![(
            "/releases.atom".to_owned(),
            atom(&["v1.10.1"]).into_bytes(),
        )]);
        let endpoint = format!("{}/releases.atom", server.base);
        let (_folder, root) = temp_root("cache-shape");
        check_with_cache(&root, &endpoint, LOCAL, &HttpReleaseFetcher, now()).unwrap();
        let cache = read_cache(&root).unwrap();
        assert_eq!(cache.version, 1);
        assert_eq!(cache.latest, "1.10.1");
        assert_eq!(
            cache.notes_url.as_deref(),
            Some("https://example.com/tag/v1.10.1")
        );
    }

    #[test]
    fn consent_gates_the_passive_check() {
        use assemblash_core::workspace::UpdateCheck;
        let cache = UpdateCache {
            version: 1,
            latest: "1.10.1".to_owned(),
            notes_url: None,
            checked_at_ms: now(),
        };
        // Off never checks. Unanswered never checks.
        assert!(!should_check(Some(UpdateCheck::Off), None, now()));
        assert!(!should_check(None, None, now()));
        // Notify with no cache checks; a fresh cache does not; a stale one does.
        assert!(should_check(Some(UpdateCheck::Notify), None, now()));
        assert!(!should_check(
            Some(UpdateCheck::Notify),
            Some(&cache),
            now()
        ));
        let stale = UpdateCache {
            checked_at_ms: now() - CHECK_INTERVAL.as_millis() as u64,
            ..cache
        };
        assert!(should_check(Some(UpdateCheck::Notify), Some(&stale), now()));
    }

    #[test]
    fn a_matching_download_verifies_and_lands_in_the_workspace() {
        let payload = b"a fake assemblash binary".to_vec();
        let hash = hash_bytes(&payload);
        let name = binary_asset_name();
        let sums = format!("{hash}  {name}\n");
        let server = TestServer::start(vec![
            ("/v1.10.1/SHA256SUMS".to_owned(), sums.into_bytes()),
            (format!("/v1.10.1/{name}"), payload.clone()),
        ]);
        let (_folder, root) = temp_root("download");
        let temp = download_verified(&server.base, "v1.10.1", &root, &HttpReleaseFetcher).unwrap();
        assert_eq!(std::fs::read(&temp).unwrap(), payload);
        assert!(
            temp.starts_with(&root),
            "the download stays inside the workspace"
        );
        assert_eq!(server.count(), 2);
    }

    #[test]
    fn a_hash_mismatch_refuses_and_deletes_the_partial() {
        let payload = b"bytes nobody pinned".to_vec();
        let wrong = hash_bytes(b"other bytes entirely");
        let name = binary_asset_name();
        let sums = format!("{wrong}  {name}\n");
        let server = TestServer::start(vec![
            ("/v1.10.1/SHA256SUMS".to_owned(), sums.into_bytes()),
            (format!("/v1.10.1/{name}"), payload),
        ]);
        let (_folder, root) = temp_root("mismatch");
        let error =
            download_verified(&server.base, "v1.10.1", &root, &HttpReleaseFetcher).unwrap_err();
        assert!(matches!(error, UpdateError::HashMismatch { .. }), "{error}");
        assert!(!root.join(DOWNLOAD_TEMP).exists());
    }

    #[test]
    fn an_interrupted_download_refuses_and_leaves_no_partial_file() {
        let name = binary_asset_name();
        let sums = format!("{}  {name}\n", "0".repeat(64));
        let sums_server =
            TestServer::start(vec![("/v1.10.1/SHA256SUMS".to_owned(), sums.into_bytes())]);
        let truncating = TruncatingServer::start(b"partial bytes");
        let (_folder, root) = temp_root("interrupted");
        // Text comes from the well-behaved server; the download from the one
        // that cuts the body off.
        let fetcher = SplitFetch {
            text_base: sums_server.base.clone(),
            download_base: truncating.base.clone(),
        };
        let error = download_verified("ignored", "v1.10.1", &root, &fetcher).unwrap_err();
        assert!(matches!(error, UpdateError::Fetch { .. }), "{error}");
        assert!(!root.join(DOWNLOAD_TEMP).exists());
    }

    #[test]
    fn a_missing_sums_file_is_a_typed_asset_refusal() {
        let server = TestServer::start(vec![]);
        let (_folder, root) = temp_root("no-sums");
        let error =
            download_verified(&server.base, "v1.10.1", &root, &HttpReleaseFetcher).unwrap_err();
        assert!(
            matches!(error, UpdateError::AssetMissing { .. }),
            "expected AssetMissing, got {error}"
        );
        if let UpdateError::AssetMissing { tag, name, page } = error {
            assert_eq!(tag, "v1.10.1");
            assert!(name.starts_with("assemblash-"));
            assert!(page.contains("/tag/v1.10.1"));
        }
    }

    /// Sends text fetches to one base and downloads to another.
    struct SplitFetch {
        text_base: String,
        download_base: String,
    }

    impl ReleaseFetcher for SplitFetch {
        fn fetch_text(&self, _url: &str) -> Result<String, String> {
            HttpReleaseFetcher.fetch_text(&format!("{}/v1.10.1/SHA256SUMS", self.text_base))
        }
        fn download(&self, _url: &str, dest: &Path) -> Result<u64, String> {
            let name = binary_asset_name();
            HttpReleaseFetcher.download(&format!("{}/v1.10.1/{name}", self.download_base), dest)
        }
    }

    #[test]
    fn the_swap_rename_pair_leaves_the_old_beside_the_new() {
        // The real `swap` works on `current_exe`, which a test must not
        // replace — it would delete the cargo binary. The behaviour under
        // test is the rename pair plus the next-start cleanup, exercised on
        // files this test owns.
        let (_folder, root) = temp_root("swap");
        let running = root.join("assemblash-test.exe");
        let replacement = root.join("verified-new");
        std::fs::write(&running, b"old binary").unwrap();
        std::fs::write(&replacement, b"new binary").unwrap();
        let old = old_binary_path(&running);
        std::fs::rename(&running, &old).unwrap();
        std::fs::rename(&replacement, &running).unwrap();
        assert_eq!(std::fs::read(&running).unwrap(), b"new binary");
        assert_eq!(std::fs::read(&old).unwrap(), b"old binary");
        // The next start removes the leftover (U4).
        std::fs::remove_file(&old).unwrap();
        assert!(!old.exists());
    }

    #[cfg(unix)]
    #[test]
    fn both_swap_paths_keep_executable_permissions() {
        use std::os::unix::fs::PermissionsExt as _;

        for force_copy in [false, true] {
            let (_folder, root) = temp_root(if force_copy {
                "copy-mode"
            } else {
                "rename-mode"
            });
            let exe = root.join("assemblash");
            let replacement = root.join("download.part");
            std::fs::write(&exe, b"old binary").unwrap();
            std::fs::write(&replacement, b"new binary").unwrap();
            std::fs::set_permissions(&exe, std::fs::Permissions::from_mode(0o755)).unwrap();

            swap_into(&exe, &replacement, force_copy).unwrap();
            let mode = std::fs::metadata(&exe).unwrap().permissions().mode();
            assert_eq!(mode & 0o777, 0o755);
        }
    }

    #[test]
    fn old_binary_path_appends_the_suffix() {
        let path = Path::new("/tools/assemblash");
        assert_eq!(
            old_binary_path(path),
            PathBuf::from("/tools/assemblash.old")
        );
    }

    #[test]
    fn a_managed_install_is_named_for_its_package_manager() {
        assert_eq!(
            classify_install(Path::new(
                "/opt/homebrew/Cellar/assemblash/1.9.0/bin/assemblash"
            )),
            InstallKind::Managed {
                manager: "Homebrew"
            }
        );
        #[cfg(windows)]
        assert_eq!(
            classify_install(Path::new(
                "C:\\Users\\a\\AppData\\Local\\Microsoft\\WinGet\\Packages\\assemblash\\assemblash.exe"
            )),
            InstallKind::Managed { manager: "winget" }
        );
        // A directory this process can write to is swappable.
        let (_folder, writable) = temp_root("swappable");
        let packages = writable.join("packages");
        std::fs::create_dir(&packages).unwrap();
        assert_eq!(
            classify_install(&packages.join("assemblash.exe")),
            InstallKind::Swappable
        );
        assert_eq!(
            classify_install(&writable.join("Local/Packages/Example/assemblash.exe")),
            InstallKind::Managed {
                manager: "Microsoft Store"
            }
        );
        assert_eq!(
            classify_install(&writable.join("assemblash.exe")),
            InstallKind::Swappable
        );
        // A link into a Homebrew Cellar belongs to Homebrew. On macOS the
        // path of the running program can be such a link.
        #[cfg(unix)]
        {
            let cellar = writable.join("Cellar/assemblash/1.16.6/bin");
            std::fs::create_dir_all(&cellar).unwrap();
            std::fs::write(cellar.join("assemblash"), b"binary").unwrap();
            let bin = writable.join("bin");
            std::fs::create_dir(&bin).unwrap();
            std::os::unix::fs::symlink(cellar.join("assemblash"), bin.join("assemblash")).unwrap();
            assert_eq!(
                classify_install(&bin.join("assemblash")),
                InstallKind::Managed {
                    manager: "Homebrew"
                }
            );
            // A link to any other place is not swapped either.
            let tools = writable.join("tools");
            std::fs::create_dir(&tools).unwrap();
            std::fs::write(tools.join("assemblash"), b"binary").unwrap();
            std::os::unix::fs::symlink(tools.join("assemblash"), bin.join("linked")).unwrap();
            assert_eq!(
                classify_install(&bin.join("linked")),
                InstallKind::Managed {
                    manager: "another installer"
                }
            );
        }
        // A directory this process cannot write to is treated as managed.
        assert_eq!(
            classify_install(Path::new("/proc/version/assemblash")),
            InstallKind::Managed {
                manager: "another installer"
            }
        );
    }

    #[test]
    fn pinned_hash_reads_the_sums_line_for_the_asset() {
        let sums = "aaa111  assemblash-linux-x86_64\nbbb222  assemblash-windows-x86_64.exe\n";
        assert_eq!(
            pinned_hash(sums, "assemblash-windows-x86_64.exe"),
            Some("bbb222".to_owned())
        );
        assert_eq!(pinned_hash(sums, "assemblash-missing"), None);
    }

    /// A real two-volume run — the binary on one drive, the workspace on
    /// another — cannot be made on a single-volume machine. The fallback
    /// branch is therefore exercised through the `force_copy` seam, and a
    /// genuine cross-drive swap stays a CI or person item.
    #[test]
    fn the_forced_copy_fallback_swaps_and_leaves_the_old() {
        let (_folder, root) = temp_root("swap-copy");
        let exe = root.join("assemblash-test.exe");
        let replacement = root.join("workspace").join("update-download.part");
        std::fs::create_dir_all(replacement.parent().unwrap()).unwrap();
        std::fs::write(&exe, b"old binary").unwrap();
        std::fs::write(&replacement, b"new binary").unwrap();

        swap_into(&exe, &replacement, true).unwrap();

        assert_eq!(std::fs::read(&exe).unwrap(), b"new binary");
        let old = old_binary_path(&exe);
        assert_eq!(std::fs::read(&old).unwrap(), b"old binary");
        // The staging file is gone: it was renamed onto the binary.
        assert!(!staging_path(&exe).exists());
        // The download temp is left where cleanup rules put it — the next
        // start removes `.old`, and the workspace owns its own `.part`.
        assert!(replacement.exists());
    }

    #[test]
    fn a_failing_copy_puts_the_old_binary_back_and_refuses_typed() {
        let (_folder, root) = temp_root("swap-copy-fail");
        let exe = root.join("assemblash-test.exe");
        let missing = root.join("no-such-download.part");
        std::fs::write(&exe, b"old binary").unwrap();

        let error = swap_into(&exe, &missing, true).unwrap_err();
        assert!(matches!(error, UpdateError::Io { .. }), "{error}");
        // The running binary is back; nothing half-done stays behind.
        assert_eq!(std::fs::read(&exe).unwrap(), b"old binary");
        assert!(!old_binary_path(&exe).exists());
        assert!(!staging_path(&exe).exists());
    }

    #[test]
    fn cross_volume_rename_errors_are_recognised_and_others_are_not() {
        // 17 is ERROR_NOT_SAME_DEVICE on Windows; 18 is EXDEV on POSIX.
        assert!(is_cross_volume(&std::io::Error::from_raw_os_error(17)));
        assert!(is_cross_volume(&std::io::Error::from_raw_os_error(18)));
        assert!(!is_cross_volume(&std::io::Error::from_raw_os_error(13)));
        assert!(!is_cross_volume(&std::io::Error::new(
            std::io::ErrorKind::NotFound,
            "no os code"
        )));
    }

    #[test]
    fn a_short_sharing_violation_is_retried_and_others_are_not() {
        let sharing = || std::io::Error::from_raw_os_error(32);
        let mut calls = 0;
        let result = retry_sharing(5, std::time::Duration::ZERO, || {
            calls += 1;
            if calls < 3 {
                Err(sharing())
            } else {
                Ok(calls)
            }
        });
        if cfg!(windows) {
            assert_eq!(result.unwrap(), 3);
        } else {
            // Other platforms never treat code 32 as a file lock.
            assert_eq!(result.unwrap_err().raw_os_error(), Some(32));
            assert_eq!(calls, 1);
        }

        // A persistent lock still fails, with its own error, after the limit.
        let mut calls = 0;
        let error = retry_sharing(4, std::time::Duration::ZERO, || -> std::io::Result<()> {
            calls += 1;
            Err(sharing())
        })
        .unwrap_err();
        assert_eq!(error.raw_os_error(), Some(32));
        assert_eq!(calls, if cfg!(windows) { 4 } else { 1 });

        // Any other failure returns at once.
        let mut calls = 0;
        let error = retry_sharing(4, std::time::Duration::ZERO, || -> std::io::Result<()> {
            calls += 1;
            Err(std::io::Error::from_raw_os_error(5))
        })
        .unwrap_err();
        assert_eq!(error.raw_os_error(), Some(5));
        assert_eq!(calls, 1);
    }

    /// Windows: a file opened without delete sharing cannot be renamed.
    /// A lock that outlasts the retries must leave the original in place.
    #[cfg(windows)]
    #[test]
    fn a_persistent_lock_refuses_and_keeps_the_original_binary() {
        use std::os::windows::fs::OpenOptionsExt;
        let (_folder, root) = temp_root("swap-locked");
        let exe = root.join("assemblash-test.exe");
        let replacement = root.join("update-download.part");
        std::fs::write(&exe, b"old binary").unwrap();
        std::fs::write(&replacement, b"new binary").unwrap();
        let holder = std::fs::OpenOptions::new()
            .read(true)
            .share_mode(1) // FILE_SHARE_READ only: no rename or delete.
            .open(&exe)
            .unwrap();

        let error = swap_into(&exe, &replacement, false).unwrap_err();
        drop(holder);

        assert!(
            matches!(&error, UpdateError::Io { source, .. } if is_sharing_violation(source)),
            "expected a typed sharing refusal, got {error}"
        );
        assert_eq!(std::fs::read(&exe).unwrap(), b"old binary");
        assert!(!old_binary_path(&exe).exists());
        assert!(!staging_path(&exe).exists());
        assert_eq!(std::fs::read(&replacement).unwrap(), b"new binary");
    }

    /// Windows: a lock released during the retry window does not stop the swap.
    #[cfg(windows)]
    #[test]
    fn a_short_lock_on_the_binary_does_not_stop_the_swap() {
        use std::os::windows::fs::OpenOptionsExt;
        let (_folder, root) = temp_root("swap-brief-lock");
        let exe = root.join("assemblash-test.exe");
        let replacement = root.join("update-download.part");
        std::fs::write(&exe, b"old binary").unwrap();
        std::fs::write(&replacement, b"new binary").unwrap();
        let holder = std::fs::OpenOptions::new()
            .read(true)
            .share_mode(1)
            .open(&exe)
            .unwrap();
        let release = std::thread::spawn(move || {
            std::thread::sleep(std::time::Duration::from_millis(300));
            drop(holder);
        });

        swap_into(&exe, &replacement, false).unwrap();
        release.join().unwrap();

        assert_eq!(std::fs::read(&exe).unwrap(), b"new binary");
        assert_eq!(std::fs::read(old_binary_path(&exe)).unwrap(), b"old binary");
    }

    #[test]
    fn the_staging_file_sits_beside_the_binary() {
        assert_eq!(
            staging_path(Path::new("/tools/assemblash")),
            PathBuf::from("/tools/assemblash.swap-new")
        );
    }
}
