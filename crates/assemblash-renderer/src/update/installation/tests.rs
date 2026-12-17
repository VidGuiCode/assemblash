#![allow(clippy::unwrap_used)]
use super::*;
use crate::store::hash_bytes;
use crate::update::binary_asset_name;

struct Local;

impl ReleaseFetcher for Local {
    fn fetch_text(&self, _: &str) -> Result<String, String> {
        Ok(format!("{}  {}\n", hash_bytes(b"new"), binary_asset_name()))
    }
    fn download(&self, _: &str, dest: &Path) -> Result<u64, String> {
        fs::write(dest, b"new").unwrap();
        Ok(3)
    }
}

#[cfg(windows)]
fn hold_reader(path: &Path) -> File {
    use std::os::windows::fs::OpenOptionsExt;
    // Share reads and writes, but keep the name in place until the reader closes.
    File::options().read(true).share_mode(3).open(path).unwrap()
}

#[cfg(windows)]
#[test]
fn temporary_windows_readers_allow_replacement_and_rollback() {
    fn release_later(path: &Path) -> std::thread::JoinHandle<()> {
        let reader = hold_reader(path);
        std::thread::spawn(move || {
            std::thread::sleep(std::time::Duration::from_millis(200));
            drop(reader);
        })
    }

    let dir = tempfile::tempdir().unwrap();
    let exe = dir.path().join("test.exe");
    fs::write(&exe, "original").unwrap();
    let prepared = Installation::detect(exe.clone(), true)
        .prepare("local", "v2.0.0", &Local)
        .unwrap();
    let release = release_later(&exe);
    let mut change = prepared.replace().unwrap();
    release.join().unwrap();
    assert_eq!(fs::read(&exe).unwrap(), b"new");
    let release = release_later(&old_binary_path(&exe));
    change.rollback().unwrap();
    release.join().unwrap();
    assert_eq!(fs::read(&exe).unwrap(), b"original");
    assert!(!old_binary_path(&exe).exists());
}

#[cfg(windows)]
#[test]
fn a_persistent_windows_reader_leaves_the_original_in_place() {
    let dir = tempfile::tempdir().unwrap();
    let exe = dir.path().join("test.exe");
    fs::write(&exe, "original").unwrap();
    let prepared = Installation::detect(exe.clone(), true)
        .prepare("local", "v2.0.0", &Local)
        .unwrap();
    let _reader = hold_reader(&exe);
    let error = prepared.replace().unwrap_err();
    assert!(matches!(error, UpdateError::Io { source, .. } if source.raw_os_error() == Some(32)));
    assert_eq!(fs::read(&exe).unwrap(), b"original");
    assert!(!old_binary_path(&exe).exists());
}

#[test]
fn an_unconfirmed_update_cannot_lose_its_backup_and_drop_restores_it() {
    let dir = tempfile::tempdir().unwrap();
    let exe = dir.path().join("test");
    fs::write(&exe, "original").unwrap();
    let install = Installation::detect(exe.clone(), false);
    let prepare = || install.prepare("local", "v2.0.0", &Local);
    let prepared = prepare().unwrap();
    assert!(matches!(prepare(), Err(UpdateError::Busy)));
    let change = prepared.replace().unwrap();
    clean_confirmed(&exe);
    assert_eq!(fs::read(&exe).unwrap(), b"new");
    assert_eq!(fs::read(old_binary_path(&exe)).unwrap(), b"original");
    drop(change);
    assert_eq!(fs::read(&exe).unwrap(), b"original");
    prepare().unwrap().replace().unwrap().confirm();
    clean_confirmed(&exe);
    assert_eq!(fs::read(&exe).unwrap(), b"new");
    assert!(!old_binary_path(&exe).exists());
}

#[test]
fn a_later_update_retries_cleanup_after_a_client_releases_the_old_image() {
    let dir = tempfile::tempdir().unwrap();
    let exe = dir.path().join("test");
    fs::write(&exe, "original").unwrap();
    let original = Installation::detect(exe.clone(), false);
    original
        .prepare("local", "v2.0.0", &Local)
        .unwrap()
        .replace()
        .unwrap()
        .confirm();
    let updated = Installation::detect(exe.clone(), false);
    let old = old_binary_path(&exe);
    let receipt = old.with_added_extension("confirmed");
    let holder = lock(&exe).unwrap();
    assert!(matches!(
        updated.prepare("local", "v2.0.1", &Local),
        Err(UpdateError::Busy)
    ));
    assert!(old.exists() && receipt.exists());
    drop(holder);
    let next = updated.prepare("local", "v2.0.1", &Local).unwrap();
    assert!(!old.exists() && !receipt.exists());
    next.validate().unwrap();
}

#[test]
fn an_unrelated_backup_a_changed_executable_and_a_tampered_stage_are_never_overwritten() {
    let dir = tempfile::tempdir().unwrap();
    let exe = dir.path().join("test");
    let probe = dir.path().join(".assemblash-write-probe");
    fs::write(&probe, "mine").unwrap();
    fs::write(&exe, "before").unwrap();
    let install = Installation::detect(exe.clone(), false);
    assert_eq!(fs::read(probe).unwrap(), b"mine");
    let prepare = || install.prepare("local", "v2.0.0", &Local);
    let first = prepare().unwrap();
    fs::write(&first.parts[0].staged, "other bytes").unwrap();
    assert!(matches!(first.replace(), Err(UpdateError::Busy)));
    let second = prepare().unwrap();
    fs::write(&exe, "other installation").unwrap();
    assert!(matches!(second.replace(), Err(UpdateError::Busy)));
    fs::write(old_binary_path(&exe), "mine").unwrap();
    clean_confirmed(&exe);
    assert!(matches!(prepare(), Err(UpdateError::Busy)));
    assert_eq!(fs::read(old_binary_path(&exe)).unwrap(), b"mine");
    assert_eq!(fs::read(&exe).unwrap(), b"other installation");
}

#[test]
fn a_windows_pair_requires_an_explicit_owner_and_both_components() {
    let dir = tempfile::tempdir().unwrap();
    let exe = dir.path().join("assemblash.exe");
    fs::write(&exe, "old engine").unwrap();
    let owner = || Installation::detect(exe.clone(), true);
    assert_eq!(owner().owner(), "standalone");
    fs::write(dir.path().join(SETUP), MARKER).unwrap();
    assert_eq!(owner().owner(), "repair");
    assert!(!owner().can_install());
    fs::write(dir.path().join(LAUNCHER), "old launcher").unwrap();
    assert_eq!(owner().owner(), "setup");
    assert!(owner().prepare("local", "v2.0.0", &Local).is_err());
    fs::write(dir.path().join(PORTABLE), MARKER).unwrap();
    assert!(!owner().can_install());
    fs::remove_file(dir.path().join(SETUP)).unwrap();
    assert_eq!(owner().owner(), "portable");
    fs::remove_file(dir.path().join(PORTABLE)).unwrap();
    assert!(!owner().can_install());
}

#[test]
fn rollback_restores_both_files_as_a_unit() {
    let dir = tempfile::tempdir().unwrap();
    let stage = tempfile::tempdir_in(dir.path()).unwrap();
    let mut parts = Vec::new();
    for filename in ["assemblash.exe", LAUNCHER] {
        let path = dir.path().join(filename);
        let staged = stage.path().join(filename);
        fs::write(&path, format!("old {filename}")).unwrap();
        fs::write(&staged, format!("new {filename}")).unwrap();
        parts.push(Part {
            previous: digest(&path).unwrap(),
            verified: digest(&staged).unwrap(),
            path,
            staged,
        });
    }
    let change = PreparedUpdate {
        install: Installation::detect(parts[0].path.clone(), true),
        _guard: lock(&parts[0].path).unwrap(),
        _stage: stage,
        parts,
    };
    let mut changed = change.replace().unwrap();
    assert_eq!(
        fs::read(dir.path().join(LAUNCHER)).unwrap(),
        b"new assemblash-studio.exe"
    );
    changed.rollback().unwrap();
    for name in ["assemblash.exe", LAUNCHER] {
        assert_eq!(
            fs::read_to_string(dir.path().join(name)).unwrap(),
            format!("old {name}")
        );
    }
}
