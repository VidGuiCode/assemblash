//! Where `export` may write, and how (1.17.3).

use std::path::Path;

#[cfg(unix)]
use super::decode_png;
use super::{paged_project, run, run_failing, text};

/// The three kinds of export: without a selection, one file, and numbered
/// files.
const KINDS: [&[&str]; 3] = [&[], &["--page-numbers", "1"], &["--separate-files"]];

/// Each file of the project, with its bytes.
fn files(root: &Path) -> Vec<(std::path::PathBuf, Vec<u8>)> {
    let mut found = Vec::new();
    let mut folders = vec![root.to_path_buf()];
    while let Some(folder) = folders.pop() {
        for entry in std::fs::read_dir(folder).unwrap() {
            let path = entry.unwrap().path();
            if path.is_dir() {
                folders.push(path);
            } else {
                found.push((path.clone(), std::fs::read(&path).unwrap()));
            }
        }
    }
    found.sort();
    found
}

#[test]
fn an_export_never_replaces_a_file_of_a_project() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, ids) = paged_project(scratch.path());
    let other = scratch.path().join("other");
    run(&["new", text(&other), "--width", "10", "--height", "10"]);
    let page = format!("pages/{}/document.json", ids[1]);
    let before = (files(&project), files(&other));
    for kind in KINDS {
        for output in [
            project.join("document.json"),
            project.join("pages.json"),
            project.join("history/journal.jsonl"),
            project.join("pages/journal.jsonl"),
            project.join(&page),
            project.join("assets/new.png"),
            project.join(".assemblash-lock"),
            project.join("exports/../document.json"),
            project.join("new/../assets/new.png"),
            // Also a project that is not the source.
            other.join("document.json"),
            other.join("assets/new.png"),
        ] {
            // Numbered files have other names: `document-1.json` is free.
            let folder = output.parent().unwrap();
            if kind == KINDS[2]
                && !folder.ends_with("assets")
                && !folder.starts_with(project.join("pages"))
                && !folder.ends_with("history")
            {
                continue;
            }
            let mut args = vec!["export", text(&project), text(&output)];
            args.extend(kind);
            let message = run_failing(&args);
            assert!(
                message.contains("file of a project"),
                "{kind:?} {}: {message}",
                output.display()
            );
            assert!(
                (files(&project), files(&other)) == before,
                "{kind:?} {}",
                output.display()
            );
        }
    }
    // The folder for exports is free, and so is a folder beside the project.
    for kind in KINDS {
        for output in [
            project.join("exports/a.png"),
            scratch.path().join("assets/a.png"),
        ] {
            let mut args = vec!["export", text(&project), text(&output)];
            args.extend(kind);
            run(&args);
        }
    }
}

#[cfg(unix)]
#[test]
fn a_link_to_a_file_of_a_project_is_refused() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, _) = paged_project(scratch.path());
    let before = files(&project);
    let document = project.join("document.json");
    let at = |name: &str| scratch.path().join(name);
    for name in ["soft.png", "soft-2.png"] {
        std::os::unix::fs::symlink(&document, at(name)).unwrap();
    }
    std::os::unix::fs::symlink("soft.png", at("chain.png")).unwrap();
    std::os::unix::fs::symlink(project.join("assets"), at("folder")).unwrap();
    std::os::unix::fs::symlink(project.join("pages/later.png"), at("nowhere.png")).unwrap();
    for name in ["hard.png", "hard-2.png"] {
        std::fs::hard_link(&document, at(name)).unwrap();
    }
    for (name, separate) in [
        ("soft.png", false),
        ("chain.png", false),
        ("folder/a.png", false),
        ("nowhere.png", false),
        ("hard.png", false),
        ("soft.png", true),
        ("hard.png", true),
        ("folder/a.png", true),
    ] {
        let kinds: &[&[&str]] = if separate { &KINDS[2..] } else { &KINDS[..2] };
        for kind in kinds {
            let output = at(name);
            let mut args = vec!["export", text(&project), text(&output)];
            args.extend(*kind);
            let message = run_failing(&args);
            assert!(
                message.contains("file of a project"),
                "{kind:?} {name}: {message}"
            );
            assert!(files(&project) == before, "{kind:?} {name}");
        }
    }
    assert!(
        !at("soft-1.png").exists(),
        "no file of a refused set is written"
    );
}

/// A write that fails in the middle. The shell limits the size of a file, so
/// the bytes of the export do not fit.
#[cfg(unix)]
#[test]
fn a_selection_that_cannot_be_written_leaves_the_old_file() {
    use std::os::unix::fs::PermissionsExt as _;
    let scratch = tempfile::tempdir().unwrap();
    let (project, _) = paged_project(scratch.path());
    let folder = scratch.path().join("closed");
    std::fs::create_dir(&folder).unwrap();
    let output = folder.join("a.png");
    let old = vec![b'o'; 100];
    for mode in [0o555, 0o755] {
        std::fs::write(&output, &old).unwrap();
        std::fs::set_permissions(&folder, std::fs::Permissions::from_mode(mode)).unwrap();
        let result = std::process::Command::new("sh")
            .args(["-c", "trap '' XFSZ; ulimit -f 0; exec \"$@\"", "sh"])
            .arg(env!("CARGO_BIN_EXE_assemblash"))
            .args([
                "export",
                text(&project),
                text(&output),
                "--page-numbers",
                "1",
            ])
            .output()
            .unwrap();
        std::fs::set_permissions(&folder, std::fs::Permissions::from_mode(0o755)).unwrap();
        let message = String::from_utf8_lossy(&result.stderr).into_owned();
        assert!(!result.status.success(), "{mode:o}");
        assert!(message.contains(text(&output)), "{mode:o}: {message}");
        assert_eq!(std::fs::read(&output).unwrap(), old, "{mode:o}: {message}");
        assert_eq!(std::fs::read_dir(&folder).unwrap().count(), 1, "{mode:o}");
    }
}

/// Without a selection, an export writes into the file that is there, as
/// 1.17.1 does. A second name of the file sees the new export, and a folder
/// that is closed for new files does not matter.
#[cfg(unix)]
#[test]
fn an_export_without_a_selection_writes_into_the_old_file() {
    use std::os::unix::fs::{MetadataExt as _, PermissionsExt as _};
    let scratch = tempfile::tempdir().unwrap();
    let (project, _) = paged_project(scratch.path());
    let folder = scratch.path().join("closed");
    std::fs::create_dir(&folder).unwrap();
    let (first, second) = (folder.join("a.png"), scratch.path().join("b.png"));
    std::fs::write(&first, b"old").unwrap();
    std::fs::hard_link(&first, &second).unwrap();
    let inode = std::fs::metadata(&first).unwrap().ino();
    for mode in [0o555, 0o755] {
        std::fs::write(&first, b"old").unwrap();
        std::fs::set_permissions(&folder, std::fs::Permissions::from_mode(mode)).unwrap();
        let result = std::panic::catch_unwind(|| run(&["export", text(&project), text(&first)]));
        std::fs::set_permissions(&folder, std::fs::Permissions::from_mode(0o755)).unwrap();
        result.unwrap();
        assert_eq!(std::fs::metadata(&first).unwrap().ino(), inode, "{mode:o}");
        assert_eq!(
            decode_png(&std::fs::read(&second).unwrap()).0,
            120,
            "{mode:o}"
        );
    }
}

#[cfg(unix)]
#[test]
fn a_pipe_is_an_output_only_when_a_person_names_it() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, _) = paged_project(scratch.path());
    let mkfifo = |name: &str| {
        let path = scratch.path().join(name);
        assert!(std::process::Command::new("mkfifo")
            .arg(&path)
            .status()
            .unwrap()
            .success());
        path
    };
    for (kind, name) in [(KINDS[0], "one.png"), (KINDS[1], "two.png")] {
        let pipe = mkfifo(name);
        let reader = {
            let pipe = pipe.clone();
            std::thread::spawn(move || std::fs::read(pipe).unwrap())
        };
        let mut args = vec!["export", text(&project), text(&pipe)];
        args.extend(kind);
        run(&args);
        assert_eq!(decode_png(&reader.join().unwrap()).0, 120, "{kind:?}");
        assert!(!std::fs::metadata(&pipe).unwrap().is_file(), "{kind:?}");
        let mut args = vec!["export", text(&project), "/dev/stdout"];
        args.extend(kind);
        let output = std::process::Command::new(env!("CARGO_BIN_EXE_assemblash"))
            .args(&args)
            .output()
            .unwrap();
        assert!(output.status.success(), "{kind:?}");
        assert!(output.stdout.starts_with(b"\x89PNG"), "{kind:?}");
    }
    let pipe = mkfifo("set-2.png");
    let message = run_failing(&[
        "export",
        text(&project),
        text(&scratch.path().join("set.png")),
        "--separate-files",
    ]);
    assert!(message.contains("set-2.png"), "{message}");
    assert!(!std::fs::metadata(&pipe).unwrap().is_file());
    assert!(!scratch.path().join("set-1.png").exists());
}

#[test]
fn an_output_that_names_a_folder_is_refused() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, _) = paged_project(scratch.path());
    let mut names = vec!["plain/", "plain/.", "new/plain/"];
    if cfg!(windows) {
        names.push("plain\\");
    }
    for name in names {
        for kind in KINDS {
            let output = format!("{}/{name}", text(scratch.path()));
            let mut args = vec!["export", text(&project), &output];
            args.extend(kind);
            run_failing(&args);
            assert!(!scratch.path().join("plain").exists(), "{kind:?} {name}");
            assert!(!scratch.path().join("plain-1").exists(), "{kind:?} {name}");
        }
    }
}

/// The command line is on the machine of the person: it says the full path.
#[test]
fn a_damaged_file_is_named_with_its_full_path() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, ids) = paged_project(scratch.path());
    let output = scratch.path().join("a.png");
    let page = project.join("pages").join(&ids[1]).join("document.json");
    let kept = std::fs::read(&page).unwrap();
    let export = [
        "export",
        text(&project),
        text(&output),
        "--page-numbers",
        "2",
    ];

    std::fs::copy(
        project.join("pages").join(&ids[2]).join("document.json"),
        &page,
    )
    .unwrap();
    let message = run_failing(&export);
    assert!(
        message.contains(&ids[1]) && message.contains(&ids[2]),
        "{message}"
    );
    run_failing(&["export", text(&project), text(&output), "--page", &ids[1]]);

    std::fs::write(&page, "{ not json").unwrap();
    let message = run_failing(&export);
    assert!(message.contains(text(&page)), "{message}");
    std::fs::write(&page, kept).unwrap();

    // The first page holds the information of the project.
    let root = project.join("document.json");
    std::fs::write(&root, "{ not json").unwrap();
    let message = run_failing(&export);
    assert!(message.contains(text(&root)), "{message}");
    assert!(message.contains("no page can be exported"), "{message}");
    assert!(!output.exists());
}
