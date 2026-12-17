//! Resolve published assets from a single checksum manifest. Archive names
//! are never used as destination paths.

use super::{binary_asset_name, parse_version, pinned_hash, tag_of, ReleaseFetcher, UpdateError};
use flate2::read::GzDecoder;
use sha2::{Digest, Sha256};
use std::fs::File;
use std::io::{self, Read};
use std::path::{Component, Path, PathBuf};
use tempfile::{NamedTempFile, TempPath};

pub(super) const MAX_DOWNLOAD: u64 = 256 * 1024 * 1024;
const MAX_ARCHIVE: u64 = 512 * 1024 * 1024;

pub(super) fn io_error(what: &str, source: io::Error) -> UpdateError {
    UpdateError::Io {
        what: what.to_owned(),
        source,
    }
}

pub(super) fn digest(path: &Path) -> io::Result<String> {
    let mut input = File::open(path)?;
    if input.metadata()?.len() > MAX_DOWNLOAD {
        return Err(io::Error::other("update component exceeds the size limit"));
    }
    let mut digest = Sha256::new();
    let mut buffer = [0; 65536];
    loop {
        let n = input.read(&mut buffer)?;
        if n == 0 {
            break;
        }
        digest.update(&buffer[..n]);
    }
    use std::fmt::Write as _;
    let mut hex = String::with_capacity(64);
    for byte in digest.finalize() {
        let _ = write!(hex, "{byte:02x}");
    }
    Ok(hex)
}

struct Manifest {
    prefix: String,
    tag: String,
    sums: String,
}

impl Manifest {
    fn missing(tag: &str, name: &str) -> UpdateError {
        UpdateError::AssetMissing {
            tag: tag.to_owned(),
            name: name.to_owned(),
            page: format!("https://github.com/VidGuiCode/assemblash/releases/tag/{tag}"),
        }
    }

    fn fetch(base: &str, tag: &str, fetcher: &dyn ReleaseFetcher) -> Result<Self, UpdateError> {
        if !matches!(parse_version(tag), Some((ref core, false)) if tag_of(core) == tag) {
            return Err(UpdateError::InvalidPackage("invalid stable tag".to_owned()));
        }
        let prefix = format!("{base}/{tag}");
        let url = format!("{prefix}/SHA256SUMS");
        let sums = fetcher.fetch_text(&url).map_err(|reason| {
            if reason.contains("404") || reason.to_lowercase().contains("not found") {
                Self::missing(tag, &binary_asset_name())
            } else {
                UpdateError::Fetch { url, reason }
            }
        })?;
        Ok(Self {
            prefix,
            tag: tag.to_owned(),
            sums,
        })
    }

    fn download(
        &self,
        name: &str,
        root: &Path,
        fetcher: &dyn ReleaseFetcher,
    ) -> Result<TempPath, UpdateError> {
        let expected = pinned_hash(&self.sums, name)
            .filter(|value| value.len() == 64 && value.bytes().all(|c| c.is_ascii_hexdigit()))
            .ok_or_else(|| Self::missing(&self.tag, name))?
            .to_ascii_lowercase();
        let url = format!("{}/{name}", self.prefix);
        let temp = tempfile::Builder::new()
            .prefix("update-")
            .suffix(".part")
            .tempfile_in(root)
            .map_err(|e| io_error("staging the download", e))?
            .into_temp_path();
        let size = fetcher
            .download(&url, &temp)
            .map_err(|reason| UpdateError::Fetch { url, reason })?;
        if size == 0 || size > MAX_DOWNLOAD {
            return Err(UpdateError::InvalidPackage("invalid file size".to_owned()));
        }
        let actual = digest(&temp).map_err(|e| io_error("reading the download", e))?;
        if actual != expected {
            return Err(UpdateError::HashMismatch { expected, actual });
        }
        Ok(temp)
    }
}

/// Prefer today's versioned assets. A release with an invalid manifest
/// entry must never silently select an older file spelling.
fn engine_asset(sums: &str, stem: &str, windows: bool, legacy: &str) -> String {
    let name = if windows {
        format!("{stem}.exe")
    } else {
        format!("{stem}.tar.gz")
    };
    if sums
        .lines()
        .any(|line| line.split_whitespace().nth(1) == Some(&name))
    {
        name
    } else {
        legacy.to_owned()
    }
}

/// Read the one executable. A tar entry can never create a file or link.
/// Consume the entire stream to detect duplicates, truncation and a bad gzip trailer.
fn read_engine(archive: &Path, stem: &str, root: &Path) -> io::Result<TempPath> {
    let compressed = File::open(archive)?;
    let mut tar = tar::Archive::new(GzDecoder::new(compressed).take(MAX_ARCHIVE + 1));
    let wanted = format!("{stem}/assemblash");
    let mut engine = None;
    for entry in tar.entries()? {
        let mut entry = entry?;
        let path = entry.path()?;
        if path
            .components()
            .any(|part| !matches!(part, Component::Normal(_)))
        {
            return Err(io::Error::other("unsafe release path"));
        }
        let kind = entry.header().entry_type();
        if !kind.is_file() && !kind.is_dir() {
            return Err(io::Error::other("unexpected link or special file"));
        }
        if path != Path::new(&wanted) {
            continue;
        }
        if engine.is_some() || !kind.is_file() || !(1..=MAX_DOWNLOAD).contains(&entry.size()) {
            return Err(io::Error::other("invalid or duplicate executable"));
        }
        let mut temp = NamedTempFile::new_in(root)?;
        if io::copy(&mut entry, &mut temp)? != entry.size() {
            return Err(io::Error::other("truncated executable"));
        }
        temp.as_file().sync_all()?;
        engine = Some(temp.into_temp_path());
    }
    let mut rest = tar.into_inner();
    io::copy(&mut rest, &mut io::sink())?;
    if rest.limit() == 0 {
        return Err(io::Error::other("release archive exceeds the size limit"));
    }
    engine.ok_or_else(|| io::Error::other("no matching executable in release archive"))
}

pub(super) struct Components {
    pub engine: TempPath,
    pub launcher: Option<TempPath>,
}

pub(super) fn download_components(
    base: &str,
    tag: &str,
    root: &Path,
    pair: bool,
    fetcher: &dyn ReleaseFetcher,
) -> Result<Components, UpdateError> {
    let manifest = Manifest::fetch(base, tag, fetcher)?;
    let stem = format!(
        "assemblash-{tag}-{}-{}",
        std::env::consts::OS,
        std::env::consts::ARCH
    );
    let name = engine_asset(&manifest.sums, &stem, cfg!(windows), &binary_asset_name());
    if pair && name != format!("{stem}.exe") {
        return Err(Manifest::missing(tag, &format!("{stem}.exe")));
    }
    let downloaded = manifest.download(&name, root, fetcher)?;
    let engine = if name.ends_with(".tar.gz") {
        read_engine(&downloaded, &stem, root)
            .map_err(|e| UpdateError::InvalidPackage(e.to_string()))?
    } else {
        downloaded
    };
    let launcher = if pair {
        Some(manifest.download(&format!("{stem}-studio.exe"), root, fetcher)?)
    } else {
        None
    };
    Ok(Components { engine, launcher })
}

/// Download the single executable for the CLI. The caller owns the verified temporary file.
pub fn download_verified(
    base: &str,
    tag: &str,
    root: &Path,
    fetcher: &dyn ReleaseFetcher,
) -> Result<PathBuf, UpdateError> {
    download_components(base, tag, root, false, fetcher)?
        .engine
        .keep()
        .map_err(|e| io_error("retaining the verified download", e.error))
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]
    use super::*;
    use flate2::write::GzEncoder;
    use flate2::Compression;

    #[test]
    fn published_asset_names_cover_the_six_targets() {
        for os in ["linux", "macos", "windows"] {
            for arch in ["x86_64", "aarch64"] {
                let stem = format!("assemblash-v1.16.6-{os}-{arch}");
                let name = format!("{stem}.{}", if os == "windows" { "exe" } else { "tar.gz" });
                assert_eq!(
                    engine_asset(&format!("abcd  {name}\n"), &stem, os == "windows", "legacy"),
                    name
                );
            }
        }
        assert!(pinned_hash("a  one\nb  one", "one").is_none());
    }

    fn archive(entries: &[(&str, tar::EntryType)]) -> Vec<u8> {
        let mut out = tar::Builder::new(GzEncoder::new(Vec::new(), Compression::fast()));
        for (path, kind) in entries {
            let mut header = tar::Header::new_gnu();
            header.set_entry_type(*kind);
            header.set_size(6);
            header.set_cksum();
            out.append_data(&mut header, path, &b"engine"[..]).unwrap();
        }
        out.into_inner().unwrap().finish().unwrap()
    }

    #[test]
    fn unix_release_reads_one_exact_regular_file_and_rejects_bad_archives() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("release.tar.gz");
        let file = ("root/assemblash", tar::EntryType::Regular);
        std::fs::write(
            &path,
            archive(&[file, ("root/NOTICE", tar::EntryType::Regular)]),
        )
        .unwrap();
        let engine = read_engine(&path, "root", dir.path()).unwrap();
        assert_eq!(std::fs::read(engine).unwrap(), b"engine");
        assert!(!dir.path().join("root").exists());
        let mut truncated = archive(&[file]);
        truncated.truncate(truncated.len() - 3);
        for invalid in [
            archive(&[file, file]),
            archive(&[("root/assemblash", tar::EntryType::Symlink)]),
            archive(&[("other/assemblash", tar::EntryType::Regular)]),
            truncated,
        ] {
            std::fs::write(&path, invalid).unwrap();
            assert!(read_engine(&path, "root", dir.path()).is_err());
        }
    }
}
