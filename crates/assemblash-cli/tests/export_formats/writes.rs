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
            let plain = scratch.path().join("plain");
            if cfg!(windows) && name == "plain/." && kind == KINDS[0] {
                // Windows takes this as `plain`, and so did 1.17.1.
                run(&args);
                std::fs::remove_file(plain).unwrap();
                continue;
            }
            run_failing(&args);
            assert!(!plain.exists(), "{kind:?} {name}");
            assert!(!scratch.path().join("plain-1").exists(), "{kind:?} {name}");
        }
    }
}

/// Windows takes `document.json/.` as `document.json`. Other systems refuse
/// the path. In no case does the project change.
#[test]
fn a_project_file_with_the_form_of_a_folder_is_refused() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, ids) = paged_project(scratch.path());
    let before = files(&project);
    for file in [
        "document.json/.",
        "document.json/",
        "pages.json/.",
        "history/.",
        "assets/new.png/.",
        &format!("pages/{}/document.json/.", ids[1]),
    ] {
        for kind in KINDS {
            let output = format!("{}/{file}", text(&project));
            let mut args = vec!["export", text(&project), &output];
            args.extend(kind);
            run_failing(&args);
            assert!(files(&project) == before, "{kind:?} {file}");
        }
    }
}

/// A set of files writes `a-1.png` for the output `a.png`.
#[cfg(unix)]
fn output_of(kind: &[&str], target: &Path) -> std::path::PathBuf {
    let name = target.file_name().unwrap().to_str().unwrap();
    match kind == KINDS[2] {
        true => target.with_file_name(name.replacen("-1.png", ".png", 1)),
        false => target.to_path_buf(),
    }
}

/// What one export does to the thing at its output, in some words.
#[cfg(unix)]
fn outcome(project: &Path, target: &Path, kind: &[&str]) -> String {
    use std::os::unix::fs::MetadataExt as _;
    let special = std::fs::metadata(target).is_ok_and(|found| !found.is_file() && !found.is_dir());
    let old = std::fs::metadata(target).ok().map(|found| found.ino());
    let was_link = target.is_symlink();
    let behind = std::fs::read_link(target)
        .ok()
        .map(|to| target.parent().unwrap().join(to));
    let kept = behind
        .as_ref()
        .filter(|_| !special)
        .and_then(|path| std::fs::read(path).ok());
    let output = output_of(kind, target);
    let mut args = vec!["export", text(project), text(&output)];
    args.extend(kind);
    if kind == KINDS[2] {
        args.extend(["--page-numbers", "1"]);
    }
    let result = std::process::Command::new(env!("CARGO_BIN_EXE_assemblash"))
        .args(&args)
        .output()
        .unwrap();
    if !result.status.success() {
        let message = String::from_utf8_lossy(&result.stderr).into_owned();
        let reason = [
            ("file of a project", "project file"),
            ("not a normal file", "special file"),
            ("directory", "folder"),
        ]
        .into_iter()
        .find_map(|(part, reason)| message.contains(part).then_some(reason));
        return format!("refused: {}", reason.unwrap_or(&message));
    }
    if special {
        let same = std::fs::metadata(target).unwrap().ino() == old.unwrap();
        return if same { "direct" } else { "REPLACED" }.to_owned();
    }
    assert_eq!(decode_png(&std::fs::read(target).unwrap()).0, 120);
    let now = std::fs::metadata(target).unwrap().ino();
    let how = match old {
        None => "new",
        Some(old) if old == now => "same file",
        Some(_) => "other file",
    };
    match (was_link, target.is_symlink()) {
        (true, true) => format!("{how} behind the link"),
        (true, false) => {
            let same = std::fs::read(behind.unwrap()).ok() == kept;
            format!("link replaced{}", if same { "" } else { " AND ITS FILE" })
        }
        (false, _) => how.to_owned(),
    }
}

/// Every kind of output with every kind of export, in one place. The table
/// is what the command line does.
#[cfg(unix)]
#[test]
fn each_kind_of_output_with_each_kind_of_export() {
    use std::os::unix::fs::symlink;
    type Make = fn(&Path, &Path, &Path);
    // How each output starts. The arguments: the output, the project, and a
    // folder outside it that has `old.png`.
    let makes: &[(&str, &str, Make)] = &[
        ("new file", "", |_, _, _| {}),
        ("old file", "", |at, _, _| {
            std::fs::write(at, "old").unwrap()
        }),
        ("link to a file outside", "", |at, _, out| {
            symlink(out.join("old.png"), at).unwrap()
        }),
        ("link into exports/", "", |at, project, _| {
            symlink(project.join("exports/old.png"), at).unwrap();
        }),
        ("link to nothing", "", |at, _, out| {
            symlink(out.join("later.png"), at).unwrap()
        }),
        ("link to a project file", "", |at, project, _| {
            symlink(project.join("document.json"), at).unwrap()
        }),
        ("second name of a project file", "", |at, project, _| {
            std::fs::hard_link(project.join("document.json"), at).unwrap();
        }),
        ("in exports/, new file", "exports", |_, _, _| {}),
        ("in exports/, link outside", "exports", |at, _, out| {
            symlink(out.join("old.png"), at).unwrap()
        }),
        ("in assets/, new file", "assets", |_, _, _| {}),
        ("folder", "", |at, _, _| std::fs::create_dir(at).unwrap()),
        ("pipe", "", |at, _, _| {
            assert!(std::process::Command::new("mkfifo")
                .arg(at)
                .status()
                .unwrap()
                .success());
        }),
        ("link to a device", "", |at, _, _| {
            symlink("/dev/null", at).unwrap()
        }),
        #[cfg(target_os = "linux")]
        ("in Assets/, new file", "Assets", |_, _, _| {}),
    ];
    let mut table = String::new();
    for (name, folder, make) in makes {
        let mut row = format!("{name:<30}");
        for kind in KINDS {
            let scratch = tempfile::tempdir().unwrap();
            let (project, _) = paged_project(scratch.path());
            let out = scratch.path().join("outside");
            for folder in [&out, &project.join("exports")] {
                std::fs::create_dir_all(folder).unwrap();
                std::fs::write(folder.join("old.png"), "old").unwrap();
            }
            let parent = match folder.is_empty() {
                true => scratch.path().join("out"),
                false => project.join(folder),
            };
            std::fs::create_dir_all(&parent).unwrap();
            let target = parent.join(if kind == KINDS[2] { "a-1.png" } else { "a.png" });
            make(&target, &project, &out);
            let read = |project: &Path| -> Vec<_> {
                files(project)
                    .into_iter()
                    .filter(|(path, _)| {
                        !path.starts_with(project.join("exports")) && *path != target
                    })
                    .collect()
            };
            let before = read(&project);
            let pipe = (*name == "pipe" && kind != KINDS[2]).then(|| {
                let pipe = target.clone();
                std::thread::spawn(move || std::fs::read(pipe).unwrap())
            });
            let what = outcome(&project, &target, kind);
            if let Some(pipe) = pipe {
                assert!(
                    pipe.join().unwrap().starts_with(b"\x89PNG"),
                    "{name} {kind:?}"
                );
            }
            assert!(
                read(&project) == before,
                "{name} {kind:?} changed the project"
            );
            let left: Vec<_> = std::fs::read_dir(&parent)
                .unwrap()
                .map(|entry| entry.unwrap().file_name().into_string().unwrap())
                .filter(|name| name.starts_with('.'))
                .collect();
            assert!(left.is_empty(), "{name} {kind:?} leaves {left:?}");
            row.push_str(&format!("| {what:<27}"));
        }
        table.push_str(row.trim_end());
        table.push('\n');
    }
    let wanted = "\
new file                      | new                        | new                        | new
old file                      | same file                  | other file                 | other file
link to a file outside        | same file behind the link  | other file behind the link | link replaced
link into exports/            | same file behind the link  | other file behind the link | link replaced
link to nothing               | new behind the link        | new behind the link        | link replaced
link to a project file        | refused: project file      | refused: project file      | refused: project file
second name of a project file | refused: project file      | refused: project file      | refused: project file
in exports/, new file         | new                        | new                        | new
in exports/, link outside     | same file behind the link  | other file behind the link | link replaced
in assets/, new file          | refused: project file      | refused: project file      | refused: project file
folder                        | refused: folder            | refused: folder            | refused: folder
pipe                          | direct                     | direct                     | refused: special file
link to a device              | direct                     | direct                     | refused: special file
in Assets/, new file          | new                        | new                        | new
";
    let wanted: String = wanted
        .lines()
        .take(makes.len())
        .map(|line| format!("{line}\n"))
        .collect();
    assert_eq!(table, wanted, "\n{table}");
}

/// The files of a project can be links, for example into a shared folder.
/// The file behind the link is the file of the project.
#[cfg(unix)]
#[test]
fn the_file_behind_a_linked_project_file_is_a_project_file() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, ids) = paged_project(scratch.path());
    let behind = scratch.path().join("behind");
    std::fs::create_dir(&behind).unwrap();
    std::fs::create_dir_all(project.join("assets")).unwrap();
    std::fs::create_dir_all(project.join("history")).unwrap();
    std::fs::write(project.join("history/more.json"), "{}").unwrap();
    for (index, file) in [
        "document.json".to_owned(),
        "history/more.json".to_owned(),
        // First the file in the folder of a page, then that folder.
        format!("pages/{}/document.json", ids[1]),
        format!("pages/{}", ids[1]),
        "assets".to_owned(),
    ]
    .iter()
    .enumerate()
    {
        let moved = behind.join(format!("ordinary-{index}"));
        std::fs::rename(project.join(file), &moved).unwrap();
        std::os::unix::fs::symlink(&moved, project.join(file)).unwrap();
        let mut outputs = match moved.is_dir() {
            true => vec![moved.join("a.png"), project.join(file).join("a.png")],
            false => vec![moved.clone(), project.join(file)],
        };
        // Behind two links after the folder is moved too.
        outputs.extend((index > 2).then(|| behind.join("ordinary-2")));
        let before = (files(&behind), files(&project));
        for output in outputs {
            for kind in &KINDS[..2] {
                let mut args = vec!["export", text(&project), text(&output)];
                args.extend(*kind);
                let message = run_failing(&args);
                assert!(
                    message.contains("file of a project"),
                    "{file} {kind:?}: {message}"
                );
                assert!(
                    (files(&behind), files(&project)) == before,
                    "{file} {kind:?}"
                );
            }
        }
    }
}

/// `/proc/self/cwd/a.pdf` is an ordinary file, and so is `/dev/stdout` when
/// the shell sends it to one. A write that fails leaves it as it was.
#[cfg(target_os = "linux")]
#[test]
fn a_name_of_the_system_for_a_normal_file_is_a_normal_file() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, _) = paged_project(scratch.path());
    let output = scratch.path().join("a.png");
    let export = |path: &str, limit: &str, stdout: std::process::Stdio| {
        std::process::Command::new("sh")
            .args(["-c", &format!("trap '' XFSZ; {limit} exec \"$@\""), "sh"])
            .arg(env!("CARGO_BIN_EXE_assemblash"))
            .args(["export", text(&project), path, "--page-numbers", "1"])
            .current_dir(scratch.path())
            .stdout(stdout)
            .output()
            .unwrap()
    };
    for path in ["/proc/self/cwd/a.png", "/dev/stdout"] {
        std::fs::write(&output, "old").unwrap();
        let open = || {
            std::fs::OpenOptions::new()
                .append(true)
                .open(&output)
                .unwrap()
                .into()
        };
        assert!(!export(path, "ulimit -f 0;", open()).status.success());
        assert_eq!(std::fs::read(&output).unwrap(), b"old", "{path}");
        let done = export(path, "", open());
        assert!(done.status.success(), "{path}: {done:?}");
        assert_eq!(
            decode_png(&std::fs::read(&output).unwrap()).0,
            120,
            "{path}"
        );
    }
    // A file without a name has no place for a new one. No file appears.
    let nameless = tempfile::tempfile().unwrap();
    let before = files(scratch.path());
    let done = export("/dev/stdout", "", nameless.into());
    assert!(!done.status.success());
    assert!(files(scratch.path()) == before);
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
