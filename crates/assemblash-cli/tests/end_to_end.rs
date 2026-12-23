//! Step 6 exit test: the scripted round trip the Phase 0 gate needs —
//! create a project, add layers, save, reload, and export a PNG, all through
//! the binary rather than the library.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};
use std::process::Command;

fn binary() -> &'static str {
    env!("CARGO_BIN_EXE_assemblash")
}

/// Spawns the binary with the ambient font-store configuration removed.
///
/// `--font-store` also reads `ASSEMBLASH_FONT_STORE`, so a machine that sets
/// it would turn every spawn into "a store was given" — and the add-text
/// family check that is a courtesy of an explicit store would refuse fonts
/// these fixtures never installed. Several tests here mean "no store given"
/// on purpose, and now say so.
fn assemblash() -> Command {
    let mut command = Command::new(binary());
    command.env_remove("ASSEMBLASH_FONT_STORE");
    command
}

fn font_dir() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../assemblash-renderer/tests/fonts")
}

#[track_caller]
fn run(args: &[&str]) -> String {
    let output = assemblash().args(args).output().expect("the binary runs");
    assert!(
        output.status.success(),
        "assemblash {args:?} failed: {}",
        String::from_utf8_lossy(&output.stderr)
    );
    String::from_utf8(output.stdout).expect("stdout is UTF-8")
}

#[track_caller]
fn run_failing(args: &[&str]) -> String {
    let output = assemblash().args(args).output().expect("the binary runs");
    assert!(!output.status.success(), "assemblash {args:?} should fail");
    String::from_utf8_lossy(&output.stderr).into_owned()
}

/// Both streams of a command that must succeed: stdout, then stderr.
///
/// Warnings go to stderr and the exported file's hash goes to stdout, so a
/// test about warnings has to read both and keep them apart.
#[track_caller]
fn run_output(args: &[&str]) -> (String, String) {
    let output = assemblash().args(args).output().expect("the binary runs");
    assert!(
        output.status.success(),
        "assemblash {args:?} failed: {}",
        String::from_utf8_lossy(&output.stderr)
    );
    (
        String::from_utf8(output.stdout).expect("stdout is UTF-8"),
        String::from_utf8_lossy(&output.stderr).into_owned(),
    )
}

/// The `<path>\t<sha256:…>` line `render` and `export` print.
#[track_caller]
fn hash_line(printed: &str) -> (String, String) {
    let line = printed.lines().next().unwrap_or_default();
    let (path, hash) = line
        .split_once('\t')
        .unwrap_or_else(|| panic!("expected `<path>\\t<sha256:…>`, got {printed:?}"));
    (path.to_owned(), hash.to_owned())
}

fn write_test_png(path: &Path) {
    let file = std::fs::File::create(path).unwrap();
    let mut encoder = png::Encoder::new(std::io::BufWriter::new(file), 2, 2);
    encoder.set_color(png::ColorType::Rgba);
    encoder.set_depth(png::BitDepth::Eight);
    let mut writer = encoder.write_header().unwrap();
    writer
        .write_image_data(&[
            255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 255, 255, 0, 255,
        ])
        .unwrap();
}

#[test]
fn create_add_layers_save_reload_export() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("poster");
    let project_arg = project.to_str().unwrap();
    let source_image = workspace.path().join("swatch.png");
    write_test_png(&source_image);

    let document_id = run(&[
        "new",
        project_arg,
        "--width",
        "400",
        "--height",
        "300",
        "--background",
        "#ffffff",
        "--name",
        "Poster",
    ])
    .trim()
    .to_owned();
    assert!(document_id.starts_with("doc_"), "{document_id}");
    assert!(project.join("document.json").is_file());

    let text_layer = run(&[
        "add-text",
        project_arg,
        "--text",
        "Hello\nAssemblash",
        "--font",
        "Noto Sans",
        "--size",
        "36",
        "--x",
        "20",
        "--y",
        "20",
        "--width",
        "360",
        "--height",
        "120",
    ])
    .trim()
    .to_owned();
    assert!(text_layer.starts_with("layer_"), "{text_layer}");

    let image_layer = run(&[
        "add-image",
        project_arg,
        "--file",
        source_image.to_str().unwrap(),
        "--x",
        "20",
        "--y",
        "160",
        "--width",
        "120",
        "--height",
        "120",
        "--fit",
        "cover",
    ])
    .trim()
    .to_owned();
    assert!(image_layer.starts_with("layer_"), "{image_layer}");

    // Reload through the binary: the document it prints must contain both
    // layers and the imported asset.
    let shown = run(&["show", project_arg]);
    let document: serde_json::Value = serde_json::from_str(&shown).unwrap();
    assert_eq!(document["schemaVersion"], 1);
    assert_eq!(document["id"], document_id);
    assert_eq!(document["layers"].as_array().unwrap().len(), 2);
    assert_eq!(document["assets"].as_array().unwrap().len(), 1);

    // SVG, with the asset embedded so the file stands alone.
    let svg_path = workspace.path().join("out.svg");
    run(&[
        "render",
        project_arg,
        "--out",
        svg_path.to_str().unwrap(),
        "--font-dir",
        font_dir().to_str().unwrap(),
    ]);
    let svg = std::fs::read_to_string(&svg_path).unwrap();
    assert!(svg.starts_with("<svg"), "{svg}");
    assert!(svg.contains("Assemblash"));
    assert!(svg.contains("data:image/png;base64,"));

    // PNG.
    let png_path = workspace.path().join("out.png");
    run(&[
        "export",
        project_arg,
        "--out",
        png_path.to_str().unwrap(),
        "--scale",
        "2",
        "--font-dir",
        font_dir().to_str().unwrap(),
    ]);
    let png_bytes = std::fs::read(&png_path).unwrap();
    let decoder = png::Decoder::new(std::io::Cursor::new(&png_bytes));
    let reader = decoder.read_info().unwrap();
    assert_eq!((reader.info().width, reader.info().height), (800, 600));

    let metadata = assemblash_renderer::raster::read_png_metadata(&png_bytes).unwrap();
    assert!(
        metadata.contains(&("assemblash:documentId".to_owned(), document_id.clone())),
        "{metadata:?}"
    );
    assert!(
        !metadata
            .iter()
            .any(|(keyword, _)| keyword == "assemblash:created"),
        "no timestamp was asked for, so none should be written: {metadata:?}"
    );

    // Exporting again must produce the same bytes: this is the round trip the
    // gate depends on.
    let second_png = workspace.path().join("out2.png");
    run(&[
        "export",
        project_arg,
        "--out",
        second_png.to_str().unwrap(),
        "--scale",
        "2",
        "--font-dir",
        font_dir().to_str().unwrap(),
    ]);
    assert_eq!(png_bytes, std::fs::read(&second_png).unwrap());
}

#[test]
fn creating_a_project_twice_is_refused() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    run(&["new", project.to_str().unwrap()]);
    let stderr = run_failing(&["new", project.to_str().unwrap()]);
    assert!(stderr.contains("already contains a project"), "{stderr}");
}

#[test]
fn a_missing_font_stops_the_export() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg]);
    run(&[
        "add-text",
        project_arg,
        "--text",
        "x",
        "--font",
        "Definitely Not Installed",
    ]);

    let stderr = run_failing(&[
        "export",
        project_arg,
        "--out",
        workspace.path().join("o.png").to_str().unwrap(),
        "--font-dir",
        font_dir().to_str().unwrap(),
    ]);
    assert!(stderr.contains("is not available"), "{stderr}");
}

#[test]
fn opening_a_directory_that_is_not_a_project_is_refused() {
    let workspace = tempfile::tempdir().unwrap();
    let stderr = run_failing(&["show", workspace.path().to_str().unwrap()]);
    assert!(stderr.contains("is not an Assemblash project"), "{stderr}");
}

#[test]
fn an_imported_svg_is_sanitised_and_still_renders() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("vector");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "200", "--height", "200"]);

    let hostile = workspace.path().join("logo.svg");
    std::fs::write(
        &hostile,
        concat!(
            "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" ",
            "onload=\"steal()\">",
            "<script>fetch('https://example.com')</script>",
            "<image href=\"https://example.com/tracker.png\" width=\"1\" height=\"1\"/>",
            "<circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"#3355ff\"/>",
            "</svg>",
        ),
    )
    .unwrap();

    run(&[
        "add-svg",
        project_arg,
        "--file",
        hostile.to_str().unwrap(),
        "--x",
        "20",
        "--y",
        "20",
        "--width",
        "160",
        "--height",
        "160",
    ]);

    // What was stored must be safe: this is the invariant the whole import
    // path exists to hold.
    let assets = std::fs::read_dir(project.join("assets")).unwrap();
    let mut checked = 0;
    for entry in assets {
        let stored = std::fs::read_to_string(entry.unwrap().path()).unwrap();
        assert!(!stored.contains("script"), "{stored}");
        assert!(!stored.contains("onload"), "{stored}");
        assert!(!stored.contains("example.com"), "{stored}");
        assert!(stored.contains("<circle"), "the drawing survived: {stored}");
        checked += 1;
    }
    assert_eq!(checked, 1);

    // And it still renders.
    let png_path = workspace.path().join("vector.png");
    run(&[
        "export",
        project_arg,
        "--out",
        png_path.to_str().unwrap(),
        "--font-dir",
        font_dir().to_str().unwrap(),
    ]);
    let png_bytes = std::fs::read(&png_path).unwrap();
    let decoder = png::Decoder::new(std::io::Cursor::new(&png_bytes));
    let mut reader = decoder.read_info().unwrap();
    let mut buffer = vec![0; reader.output_buffer_size().unwrap()];
    let info = reader.next_frame(&mut buffer).unwrap();
    buffer.truncate(info.buffer_size());

    let blue = buffer
        .chunks_exact(4)
        .filter(|p| p[3] > 128 && p[2] > 200 && p[0] < 120)
        .count();
    assert!(
        blue > 1000,
        "the circle should have been drawn, found {blue} blue pixels"
    );
}

#[test]
fn an_svg_with_a_doctype_is_refused() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg]);

    let bomb = workspace.path().join("bomb.svg");
    std::fs::write(
        &bomb,
        "<!DOCTYPE svg [<!ENTITY a \"aaaaaaaaaa\">]><svg xmlns=\"http://www.w3.org/2000/svg\"/>",
    )
    .unwrap();

    let stderr = run_failing(&["add-svg", project_arg, "--file", bomb.to_str().unwrap()]);
    assert!(stderr.contains("DOCTYPE"), "{stderr}");
    // Nothing was stored.
    assert_eq!(
        std::fs::read_dir(project.join("assets")).unwrap().count(),
        0
    );
}

#[test]
fn layout_commands_align_and_report_through_the_binary() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("layout");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "1000", "--height", "1000"]);

    let mut ids = Vec::new();
    for (x, y) in [(100.0, 10.0), (30.0, 200.0), (400.0, 500.0)] {
        ids.push(
            run(&[
                "add-text",
                project_arg,
                "--text",
                "x",
                "--font",
                "Noto Sans",
                "--x",
                &x.to_string(),
                "--y",
                &y.to_string(),
                "--width",
                "80",
                "--height",
                "40",
            ])
            .trim()
            .to_owned(),
        );
    }

    // Before aligning, the three sit at different left edges.
    let before = run(&["bounds", project_arg]);
    assert_eq!(before.split_whitespace().next(), Some("30"), "{before}");

    let moved = run(&[
        "align",
        project_arg,
        "--layer",
        &ids.join(","),
        "--edge",
        "left",
        "--actor",
        "agent",
        "--actor-name",
        "layout-test",
    ]);
    assert_eq!(moved.lines().count(), 2, "one layer was already aligned");

    let shown = run(&["show", project_arg]);
    let document: serde_json::Value = serde_json::from_str(&shown).unwrap();
    for layer in document["layers"].as_array().unwrap() {
        assert_eq!(layer["transform"]["x"], 30.0, "{layer}");
    }

    // The layout change is in the audit trail, and undoable like anything else.
    let history = run(&["history", project_arg]);
    assert!(history.contains("layout-test"), "{history}");
    // The audit trail names the operation, rather than calling everything it
    // does not recognise "operation".
    assert!(history.contains("align"), "{history}");
    run(&["undo", project_arg]);
    let after_undo = run(&["show", project_arg]);
    let restored: serde_json::Value = serde_json::from_str(&after_undo).unwrap();
    assert_eq!(restored["layers"][0]["transform"]["x"], 100.0);

    // Overlap reporting: two layers put on top of each other are found.
    run(&["center", project_arg, "--layer", &ids[0], "--axis", "both"]);
    run(&["center", project_arg, "--layer", &ids[1], "--axis", "both"]);
    let overlaps = run(&["overlaps", project_arg]);
    // The two centred layers are now on top of each other. Others may overlap
    // them too — the check is that this pair is reported, not how many pairs
    // the layout happens to produce.
    assert!(
        overlaps
            .lines()
            .any(|line| line.contains(&ids[0]) && line.contains(&ids[1])),
        "{overlaps}"
    );
}

#[test]
fn the_font_store_is_driven_from_the_command_line() {
    let workspace = tempfile::tempdir().unwrap();
    let store = workspace.path().join("fonts");
    let store_arg = store.to_str().unwrap();
    let font = font_dir().join("NotoSans-Subset.ttf");

    let added = run(&[
        "font",
        "add",
        font.to_str().unwrap(),
        "--license",
        "OFL-1.1",
        "--font-store",
        store_arg,
    ]);
    assert!(added.contains("Noto Sans"), "{added}");

    let families = run(&["font", "list", "--font-store", store_arg]);
    assert_eq!(families.trim(), "Noto Sans");

    let faces = run(&["font", "list", "--faces", "--font-store", store_arg]);
    assert!(faces.contains("sha256:"), "{faces}");

    let licenses = run(&["font", "licenses", "--font-store", store_arg]);
    assert!(licenses.contains("OFL-1.1"), "{licenses}");

    assert!(run(&["font", "verify", "--font-store", store_arg]).contains("matches"));

    // What could be installed, without touching the network.
    let installable = run(&["font", "install", "--list"]);
    assert!(installable.contains("Noto Sans"), "{installable}");

    // A project that renders through the store, and one that asks for a family
    // the store does not have.
    let project = workspace.path().join("poster");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "300", "--height", "120"]);
    run(&[
        "add-text",
        project_arg,
        "--text",
        "stored",
        "--font",
        "Noto Sans",
        "--size",
        "32",
        "--x",
        "10",
        "--y",
        "10",
        "--width",
        "280",
        "--height",
        "60",
    ]);

    let png = workspace.path().join("out.png");
    run(&[
        "export",
        project_arg,
        "--out",
        png.to_str().unwrap(),
        "--font-store",
        store_arg,
    ]);
    assert!(png.is_file());

    // Naming no fonts at all is refused rather than quietly placing text by a
    // different rule.
    let error = run_failing(&["export", project_arg, "--out", png.to_str().unwrap()]);
    assert!(error.contains("name its fonts"), "{error}");

    // A family the store does not have is a structured refusal, never a
    // substitution.
    let other = workspace.path().join("other");
    let other_arg = other.to_str().unwrap();
    run(&["new", other_arg, "--width", "300", "--height", "120"]);
    run(&[
        "add-text",
        other_arg,
        "--text",
        "missing",
        "--font",
        "Helvetica Neue",
        "--size",
        "32",
        "--x",
        "10",
        "--y",
        "10",
        "--width",
        "280",
        "--height",
        "60",
    ]);
    let error = run_failing(&[
        "export",
        other_arg,
        "--out",
        png.to_str().unwrap(),
        "--font-store",
        store_arg,
    ]);
    assert!(error.contains("Helvetica Neue"), "{error}");
    assert!(error.contains("font store"), "{error}");
    assert!(error.contains(store_arg), "{error}");
    assert!(error.contains("weight 400 normal"), "{error}");

    // Removing takes the file with it.
    assert_eq!(
        run(&["font", "remove", "Noto Sans", "--font-store", store_arg]).trim(),
        "1"
    );
    assert_eq!(run(&["font", "list", "--font-store", store_arg]).trim(), "");
}

#[test]
fn the_workspace_command_creates_a_workspace_on_first_run() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("data");

    let output = assemblash()
        .args(["workspace"])
        .env("ASSEMBLASH_WORKSPACE", &root)
        .output()
        .expect("the binary runs");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    assert_eq!(
        String::from_utf8_lossy(&output.stdout).trim(),
        root.to_string_lossy()
    );

    assert!(root.join("projects").is_dir());
    assert!(root.join("fonts").is_dir());
    assert!(root.join("config.toml").is_file());

    // Running it again reports the same place and changes nothing.
    let settings = std::fs::read_to_string(root.join("config.toml")).unwrap();
    assemblash()
        .args(["workspace"])
        .env("ASSEMBLASH_WORKSPACE", &root)
        .output()
        .unwrap();
    assert_eq!(
        std::fs::read_to_string(root.join("config.toml")).unwrap(),
        settings
    );
}

/// `add-text` checks the family against the store when told where it is.
///
/// Naming a font that is not installed used to succeed and then fail at
/// export, several commands later, looking like a rendering problem rather
/// than a typo. Found in the v0.10.0 independent verification.
#[test]
fn add_text_checks_the_font_family_against_the_store() {
    let workspace = tempfile::tempdir().unwrap();
    let store = workspace.path().join("fonts");
    let store_arg = store.to_str().unwrap();
    run(&[
        "font",
        "add",
        font_dir().join("NotoSans-Subset.ttf").to_str().unwrap(),
        "--font-store",
        store_arg,
    ]);

    let project = workspace.path().join("poster");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "200", "--height", "100"]);

    let add = |family: &'static str| {
        [
            "add-text",
            project_arg,
            "--text",
            "hello",
            "--font",
            family,
            "--size",
            "20",
            "--x",
            "0",
            "--y",
            "0",
            "--width",
            "100",
            "--height",
            "30",
            "--font-store",
            store_arg,
        ]
    };

    // A family the store has goes through.
    run(&add("Noto Sans"));

    // One it does not have is refused here, with what is available.
    let error = run_failing(&add("Helvetica Neue"));
    assert!(error.contains("Helvetica Neue"), "{error}");
    assert!(
        error.contains("Noto Sans"),
        "the error should say what is available: {error}"
    );

    // The document was not touched by the refusal.
    let shown = run(&["show", project_arg]);
    let document: serde_json::Value = serde_json::from_str(&shown).unwrap();
    assert_eq!(document["layers"].as_array().unwrap().len(), 1);

    // Without the flag it still works, because the check is a courtesy and
    // not a new requirement — the store is optional and export is where a
    // missing font has always been fatal.
    run(&[
        "add-text",
        project_arg,
        "--text",
        "unchecked",
        "--font",
        "Whatever",
        "--size",
        "20",
        "--x",
        "0",
        "--y",
        "40",
        "--width",
        "100",
        "--height",
        "30",
    ]);
}

/// DEF-10: an output path is a positional argument, and both commands say
/// what they wrote by printing its hash.
///
/// The hash is what lets the exit test compare transports without shelling
/// out to a hasher: the same document exported over the CLI, over HTTP and
/// over MCP must produce the same bytes, and this is how the CLI says which
/// bytes it produced.
#[test]
fn export_accepts_a_positional_output_and_prints_its_hash() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    let project_arg = project.to_str().unwrap();
    run(&[
        "new",
        project_arg,
        "--width",
        "40",
        "--height",
        "40",
        "--background",
        "#ffffff",
    ]);

    let positional = workspace.path().join("positional.png");
    let (path, hash) = hash_line(&run(&["export", project_arg, positional.to_str().unwrap()]));
    assert_eq!(path, positional.to_string_lossy());
    assert_eq!(
        hash,
        assemblash_core::storage::hash_bytes(&std::fs::read(&positional).unwrap()),
        "the printed hash is not the hash of the file on disk"
    );

    // `--out` is the older spelling of the same thing and prints the same
    // hash, because it is the same document.
    let flagged = workspace.path().join("flagged.png");
    let (path, flagged_hash) = hash_line(&run(&[
        "export",
        project_arg,
        "--out",
        flagged.to_str().unwrap(),
    ]));
    assert_eq!(path, flagged.to_string_lossy());
    assert_eq!(flagged_hash, hash, "the same document exported differently");

    // `render` does both as well.
    let svg = workspace.path().join("out.svg");
    let (path, svg_hash) = hash_line(&run(&["render", project_arg, svg.to_str().unwrap()]));
    assert_eq!(path, svg.to_string_lossy());
    assert_eq!(
        svg_hash,
        assemblash_core::storage::hash_bytes(&std::fs::read(&svg).unwrap())
    );

    // Saying where twice is a mistake worth catching, and saying it not at
    // all is the error it always was.
    let refused = run_failing(&[
        "export",
        project_arg,
        positional.to_str().unwrap(),
        "--out",
        flagged.to_str().unwrap(),
    ]);
    assert!(refused.contains("cannot be used with"), "{refused}");
    let refused = run_failing(&["export", project_arg]);
    assert!(refused.contains("required"), "{refused}");
}

/// DEF-12: the file an import reads is a positional argument.
///
/// `font add` already took one, so `assemblash add-svg p logo.svg` looked as
/// though it should work and exited 2 with `unexpected argument`.
#[test]
fn add_svg_accepts_a_positional_file_and_the_flag() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "200", "--height", "200"]);

    let logo = workspace.path().join("logo.svg");
    std::fs::write(
        &logo,
        concat!(
            "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\">",
            "<circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"#3355ff\"/></svg>",
        ),
    )
    .unwrap();

    let positional = run(&["add-svg", project_arg, logo.to_str().unwrap()])
        .trim()
        .to_owned();
    assert!(positional.starts_with("layer_"), "{positional}");

    let flagged = run(&["add-svg", project_arg, "--file", logo.to_str().unwrap()])
        .trim()
        .to_owned();
    assert!(flagged.starts_with("layer_"), "{flagged}");

    // Images too, and saying it both ways is refused rather than half-obeyed.
    let swatch = workspace.path().join("swatch.png");
    write_test_png(&swatch);
    let image = run(&["add-image", project_arg, swatch.to_str().unwrap()])
        .trim()
        .to_owned();
    assert!(image.starts_with("layer_"), "{image}");

    let refused = run_failing(&[
        "add-image",
        project_arg,
        swatch.to_str().unwrap(),
        "--file",
        swatch.to_str().unwrap(),
    ]);
    assert!(refused.contains("cannot be used with"), "{refused}");

    // Naming no file at all is a parser error, not a panic.
    let refused = run_failing(&["add-svg", project_arg]);
    assert!(refused.contains("required"), "{refused}");
}

/// DEF-12: inline JSON is what a shell mangles, so a file may say it instead.
#[test]
fn preset_define_reads_properties_from_a_file() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg]);

    let properties = workspace.path().join("heading.json");
    std::fs::write(&properties, r##"{"fontSize":48,"color":"#101820"}"##).unwrap();

    run(&[
        "preset",
        "define",
        project_arg,
        "--name",
        "heading",
        "--properties-file",
        properties.to_str().unwrap(),
    ]);

    let listed = run(&["preset", "list", project_arg]);
    assert!(listed.contains("heading"), "{listed}");
    assert!(listed.contains("48"), "{listed}");
    assert!(listed.contains("#101820"), "{listed}");

    // Both spellings at once is refused, and neither is a parser error.
    let refused = run_failing(&[
        "preset",
        "define",
        project_arg,
        "--name",
        "other",
        "--properties",
        "{}",
        "--properties-file",
        properties.to_str().unwrap(),
    ]);
    assert!(refused.contains("cannot be used with"), "{refused}");
    let refused = run_failing(&["preset", "define", project_arg, "--name", "other"]);
    assert!(refused.contains("required"), "{refused}");
}

/// FR-11 on the command line: an export says what it noticed, and succeeds
/// anyway. A warning is not a failure — the file is exactly what the document
/// says; it is the document that is surprising.
/// Adds `canvas.margins` to a project on disk, as a hand edit would.
fn set_margins(project: &Path, margin: f64) {
    let path = project.join("document.json");
    let mut document: serde_json::Value =
        serde_json::from_str(&std::fs::read_to_string(&path).unwrap()).unwrap();
    document["canvas"]["margins"] =
        serde_json::json!({ "top": margin, "right": margin, "bottom": margin, "left": margin });
    std::fs::write(&path, serde_json::to_string_pretty(&document).unwrap()).unwrap();
}

#[test]
fn text_across_the_margin_warns_on_export_and_the_png_does_not_change() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "200", "--height", "100"]);
    let layer = run(&[
        "add-text",
        project_arg,
        "--text",
        "Hi",
        "--font",
        "Noto Sans",
        "--size",
        "12",
        "--x",
        "4",
        "--y",
        "20",
        "--width",
        "100",
        "--height",
        "40",
    ])
    .trim()
    .to_owned();

    let export = |name: &str| {
        let png = workspace.path().join(name);
        let (printed, _) = run_output(&[
            "export",
            project_arg,
            png.to_str().unwrap(),
            "--warnings-json",
            "--font-dir",
            font_dir().to_str().unwrap(),
        ]);
        let warnings: serde_json::Value =
            serde_json::from_str(printed.lines().nth(1).unwrap_or_default()).unwrap();
        (std::fs::read(png).unwrap(), warnings)
    };

    let (before, quiet) = export("before.png");
    assert!(
        !quiet.to_string().contains("contentOutsideMargins"),
        "no margins, no margin warning: {quiet}"
    );

    set_margins(&project, 10.0);
    let (after, noticed) = export("after.png");
    let warning = noticed
        .as_array()
        .unwrap()
        .iter()
        .find(|warning| warning["code"] == "contentOutsideMargins")
        .unwrap_or_else(|| panic!("no contentOutsideMargins in {noticed}"));
    assert_eq!(warning["layerId"], layer.as_str());
    assert_eq!(before, after, "margins never change the PNG bytes");
}

#[test]
fn a_cmyk_export_is_refused_and_writes_nothing() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "20", "--height", "10"]);

    let refused = workspace.path().join("cmyk.png");
    let complaint = run_failing(&[
        "export",
        project_arg,
        refused.to_str().unwrap(),
        "--color-space",
        "cmyk",
    ]);
    assert!(complaint.contains("colorSpaceNotSupported"), "{complaint}");
    assert!(complaint.contains("out of scope"), "{complaint}");
    assert!(!refused.exists(), "a refused export writes no file");

    let plain = workspace.path().join("plain.png");
    let srgb = workspace.path().join("srgb.png");
    run(&["export", project_arg, plain.to_str().unwrap()]);
    run(&[
        "export",
        project_arg,
        srgb.to_str().unwrap(),
        "--color-space",
        "srgb",
    ]);
    assert_eq!(std::fs::read(plain).unwrap(), std::fs::read(srgb).unwrap());
}

#[test]
fn overflowing_text_warns_on_stderr_and_still_exits_zero() {
    let workspace = tempfile::tempdir().unwrap();
    let project = workspace.path().join("p");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "200", "--height", "200"]);

    let layer = run(&[
        "add-text",
        project_arg,
        "--text",
        "Assemblash renders more text than this box can hold",
        "--font",
        "Noto Sans",
        "--size",
        "24",
        "--x",
        "0",
        "--y",
        "0",
        "--width",
        "180",
        "--height",
        "20",
    ])
    .trim()
    .to_owned();

    let png = workspace.path().join("out.png");
    let (printed, complaints) = run_output(&[
        "export",
        project_arg,
        png.to_str().unwrap(),
        "--font-dir",
        font_dir().to_str().unwrap(),
    ]);
    assert!(
        complaints.contains("textOverflowsBox") && complaints.contains(&layer),
        "the overflow should be one line on stderr: {complaints:?}"
    );
    // Nothing about the warning may reach stdout, which carries the hash.
    assert_eq!(printed.lines().count(), 1, "{printed:?}");
    assert!(!printed.contains("textOverflowsBox"), "{printed:?}");
    assert!(png.is_file(), "the export still wrote its file");

    // Asked for as JSON, the array goes to stdout under the hash, and stderr
    // stays quiet.
    let (printed, complaints) = run_output(&[
        "export",
        project_arg,
        png.to_str().unwrap(),
        "--warnings-json",
        "--font-dir",
        font_dir().to_str().unwrap(),
    ]);
    assert!(
        !complaints.contains("textOverflowsBox"),
        "asked for JSON, stderr should stay quiet: {complaints:?}"
    );
    let mut lines = printed.lines();
    assert!(lines.next().unwrap_or_default().contains("sha256:"));
    let warnings: serde_json::Value = serde_json::from_str(lines.next().unwrap_or_default())
        .unwrap_or_else(|error| panic!("stdout should end in a JSON array: {printed:?} ({error})"));
    let first = &warnings[0];
    assert_eq!(first["code"], "textOverflowsBox", "{warnings}");
    assert_eq!(first["layerId"], layer, "{warnings}");
    assert!(first["message"].as_str().is_some(), "{warnings}");

    // `render` says the same things about the same document.
    let svg = workspace.path().join("out.svg");
    let (printed, _) = run_output(&[
        "render",
        project_arg,
        svg.to_str().unwrap(),
        "--warnings-json",
        "--font-dir",
        font_dir().to_str().unwrap(),
    ]);
    assert!(printed.contains("textOverflowsBox"), "{printed:?}");

    // A document with nothing to say says nothing at all.
    let quiet = workspace.path().join("quiet");
    run(&[
        "new",
        quiet.to_str().unwrap(),
        "--width",
        "20",
        "--height",
        "20",
    ]);
    let (printed, complaints) = run_output(&[
        "export",
        quiet.to_str().unwrap(),
        workspace.path().join("quiet.png").to_str().unwrap(),
        "--warnings-json",
    ]);
    assert_eq!(printed.lines().nth(1), Some("[]"), "{printed:?}");
    assert!(complaints.is_empty(), "{complaints:?}");
}

#[test]
fn page_set_commands_list_and_resolve_a_workspace_set() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let root_arg = root.to_str().unwrap();
    for id in ["cover", "inside", "back"] {
        let project = root.join("projects").join(id);
        run(&[
            "new",
            project.to_str().unwrap(),
            "--width",
            "10",
            "--height",
            "10",
        ]);
    }
    let sets = root.join("page-sets");
    std::fs::create_dir_all(&sets).unwrap();
    std::fs::write(
        sets.join("middle.json"),
        r#"{"pages":[{"project":"inside"}]}"#,
    )
    .unwrap();
    std::fs::write(
        sets.join("deck.json"),
        r#"{"pages":[{"project":"cover"},{"set":"middle"},{"project":"back"}]}"#,
    )
    .unwrap();
    std::fs::write(
        sets.join("twice.json"),
        r#"{"pages":[{"project":"cover"},{"project":"cover"}]}"#,
    )
    .unwrap();
    std::fs::write(sets.join("holes.json"), r#"{"pages":[{"project":"gone"}]}"#).unwrap();

    assert_eq!(
        run(&["page-set", "list", "--workspace", root_arg]),
        "deck
holes
middle
twice
"
    );
    let listed: serde_json::Value = serde_json::from_str(&run(&[
        "page-set",
        "list",
        "--workspace",
        root_arg,
        "--json",
    ]))
    .unwrap();
    assert_eq!(listed["pageSets"][0], "deck");

    assert_eq!(
        run(&["page-set", "show", "deck", "--workspace", root_arg]),
        "0	cover
1	inside
2	back
"
    );
    let shown: serde_json::Value = serde_json::from_str(&run(&[
        "page-set",
        "show",
        "deck",
        "--workspace",
        root_arg,
        "--json",
    ]))
    .unwrap();
    assert_eq!(
        shown["pages"][1]["via"],
        serde_json::json!(["deck", "middle"])
    );

    let twice = run_failing(&["page-set", "show", "twice", "--workspace", root_arg]);
    assert!(twice.contains("pageSetDuplicatePage"), "{twice}");
    let holes = run_failing(&["page-set", "show", "holes", "--workspace", root_arg]);
    assert!(
        holes.contains("pageSetMemberMissing") && holes.contains("gone"),
        "{holes}"
    );
    let none = run_failing(&["page-set", "show", "none", "--workspace", root_arg]);
    assert!(none.contains("pageSetNotFound"), "{none}");
}

#[test]
fn canvas_set_sets_and_clears_bleed_and_margins_and_undoes() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("print");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "200", "--height", "100"]);
    let read = || -> serde_json::Value {
        serde_json::from_str(&std::fs::read_to_string(project.join("document.json")).unwrap())
            .unwrap()
    };
    let before = std::fs::read(project.join("document.json")).unwrap();
    let png = scratch.path().join("before.png");
    run(&["export", project_arg, png.to_str().unwrap()]);

    run(&[
        "canvas",
        "set",
        project_arg,
        "--bleed",
        "9",
        "--margins",
        "10,12,10,12",
    ]);
    let canvas = read()["canvas"].clone();
    assert_eq!(canvas["bleed"]["right"], 9.0);
    assert_eq!(canvas["margins"]["right"], 12.0);
    assert_eq!(canvas["margins"]["top"], 10.0);

    // The PNG does not change.
    let with = scratch.path().join("with.png");
    run(&["export", project_arg, with.to_str().unwrap()]);
    assert_eq!(std::fs::read(&png).unwrap(), std::fs::read(&with).unwrap());

    // A malformed value and a margin with no safe area are refused.
    let bad = run_failing(&["canvas", "set", project_arg, "--bleed", "1,2"]);
    assert!(bad.contains("--bleed"), "{bad}");
    run_failing(&["canvas", "set", project_arg, "--margins", "0,100,0,100"]);
    run_failing(&["canvas", "set", project_arg, "--bleed", "9", "--no-bleed"]);

    run(&["canvas", "set", project_arg, "--no-bleed", "--no-margins"]);
    let canvas = read()["canvas"].clone();
    assert!(
        canvas.get("bleed").is_none() && canvas.get("margins").is_none(),
        "{canvas}"
    );

    run(&["undo", project_arg]);
    assert_eq!(read()["canvas"]["bleed"]["left"], 9.0);
    run(&["undo", project_arg]);
    assert_eq!(
        std::fs::read(project.join("document.json")).unwrap(),
        before
    );
}

#[test]
fn canvas_set_resizes_clears_background_and_undoes() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("canvas");
    let project_arg = project.to_str().unwrap();
    run(&[
        "new",
        project_arg,
        "--width",
        "100",
        "--height",
        "80",
        "--background",
        "#ffffff",
    ]);
    let before = std::fs::read(project.join("document.json")).unwrap();
    run(&[
        "canvas",
        "set",
        project_arg,
        "--width",
        "200",
        "--height",
        "120",
        "--no-background",
        "--anchor",
        "center",
    ]);
    let shown: serde_json::Value = serde_json::from_str(&run(&["show", project_arg])).unwrap();
    assert_eq!(shown["canvas"]["width"], 200.0);
    assert_eq!(shown["canvas"]["height"], 120.0);
    assert!(shown["canvas"]["background"].is_null());
    assert!(run(&["history", project_arg]).contains("updateCanvas"));
    run(&["undo", project_arg]);
    assert_eq!(
        std::fs::read(project.join("document.json")).unwrap(),
        before
    );
    let output = assemblash()
        .args([
            "canvas",
            "set",
            project_arg,
            "--background",
            "#ffffff",
            "--no-background",
        ])
        .output()
        .unwrap();
    assert!(!output.status.success());
}

#[test]
fn canvas_background_image_flags_set_default_clear_and_refuse_bad_requests() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("canvas-image");
    let project_arg = project.to_str().unwrap();
    let source = scratch.path().join("swatch.png");
    write_test_png(&source);
    run(&["new", project_arg, "--width", "100", "--height", "80"]);
    run(&["add-image", project_arg, source.to_str().unwrap()]);
    let document: serde_json::Value = serde_json::from_str(&run(&["show", project_arg])).unwrap();
    let asset = document["assets"][0]["id"].as_str().unwrap();
    let before = std::fs::read(project.join("document.json")).unwrap();

    run(&[
        "canvas",
        "set",
        project_arg,
        "--background-image",
        asset,
        "--background-image-fit",
        "contain",
    ]);
    let shown: serde_json::Value = serde_json::from_str(&run(&["show", project_arg])).unwrap();
    assert_eq!(shown["canvas"]["backgroundImage"]["asset"], asset);
    assert_eq!(shown["canvas"]["backgroundImage"]["fit"], "contain");
    run(&["undo", project_arg]);
    assert_eq!(
        std::fs::read(project.join("document.json")).unwrap(),
        before
    );

    run(&["canvas", "set", project_arg, "--background-image", asset]);
    let shown: serde_json::Value = serde_json::from_str(&run(&["show", project_arg])).unwrap();
    assert_eq!(shown["canvas"]["backgroundImage"]["fit"], "fill");
    run(&["canvas", "set", project_arg, "--clear-background-image"]);
    let shown: serde_json::Value = serde_json::from_str(&run(&["show", project_arg])).unwrap();
    assert!(shown["canvas"]["backgroundImage"].is_null());
    run(&["undo", project_arg]);
    run(&["undo", project_arg]);
    assert_eq!(
        std::fs::read(project.join("document.json")).unwrap(),
        before
    );

    let missing = run_failing(&[
        "canvas",
        "set",
        project_arg,
        "--background-image",
        "asset_missing",
    ]);
    assert!(!missing.is_empty());
    for args in [
        vec![
            "canvas",
            "set",
            project_arg,
            "--background-image",
            asset,
            "--clear-background-image",
        ],
        vec![
            "canvas",
            "set",
            project_arg,
            "--background-image-fit",
            "contain",
        ],
    ] {
        assert!(!run_failing(&args).is_empty());
    }
    assert_eq!(
        std::fs::read(project.join("document.json")).unwrap(),
        before
    );
}

#[test]
fn read_only_page_set_commands_refuse_a_missing_workspace_and_create_nothing() {
    let scratch = tempfile::tempdir().unwrap();
    let missing = scratch.path().join("typo");
    let missing_arg = missing.to_str().unwrap();
    let out = scratch.path().join("deck.pdf");
    let out_arg = out.to_str().unwrap();

    for args in [
        vec!["page-set", "list", "--workspace", missing_arg],
        vec!["page-set", "show", "deck", "--workspace", missing_arg],
        vec![
            "export",
            "--pages",
            "deck",
            "--format",
            "pdf",
            "--workspace",
            missing_arg,
            out_arg,
        ],
    ] {
        let error = run_failing(&args);
        assert!(error.contains("no workspace"), "{args:?}: {error}");
        assert!(!missing.exists(), "{args:?} created {}", missing.display());
        assert!(!out.exists(), "{args:?} wrote {}", out.display());
    }
}

#[test]
fn canvas_set_sets_keeps_and_clears_guides_and_no_export_changes() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("layout");
    let project_arg = project.to_str().unwrap();
    run(&["new", project_arg, "--width", "200", "--height", "100"]);
    run(&["canvas", "set", project_arg, "--background", "#ffffff"]);
    run(&["canvas", "set", project_arg, "--bleed", "9"]);
    let bytes = || std::fs::read(project.join("document.json")).unwrap();
    let guides = || -> serde_json::Value {
        serde_json::from_slice::<serde_json::Value>(&bytes()).unwrap()["canvas"]["guides"].clone()
    };
    let before = bytes();
    let export = |name: &str, more: &[&str]| -> Vec<u8> {
        let out = scratch.path().join(name);
        let mut args = vec!["export", project_arg, out.to_str().unwrap()];
        args.extend(more);
        run(&args);
        std::fs::read(&out).unwrap()
    };
    let formats: [(&str, &[&str]); 7] = [
        ("a.png", &[]),
        ("a.svg", &["--format", "svg"]),
        ("a.jpg", &["--format", "jpeg"]),
        ("a.webp", &["--format", "webp"]),
        ("a.pdf", &["--format", "pdf"]),
        ("b.pdf", &["--format", "pdf", "--pdf-mode", "vector"]),
        ("c.pdf", &["--format", "pdf", "--print"]),
    ];
    let without: Vec<_> = formats
        .iter()
        .map(|(name, more)| export(name, more))
        .collect();

    run(&[
        "canvas",
        "set",
        project_arg,
        "--guides",
        "v:0, v:120.5, vertical:200, h:33.25, horizontal:100",
    ]);
    assert_eq!(guides().as_array().unwrap().len(), 5);
    assert_eq!(guides()[1]["position"], 120.5);
    assert_eq!(guides()[4]["axis"], "horizontal");
    for ((name, more), wanted) in formats.iter().zip(&without) {
        assert!(
            export(name, more) == *wanted,
            "guides changed the bytes of {name}"
        );
    }

    // Neither do the lists of Studio: 3 columns, 12 columns with the edges of
    // the safe area, and a grid. A fraction of a pixel is a place too.
    for list in [
        "v:66.667,v:133.333",
        "v:4,v:20,v:36,v:52,v:68,v:84,v:100,v:116,v:132,v:148,v:164,v:180,v:196",
        "v:4.0004,v:68.111,v:132.222,v:195.9996,h:4,h:34.667,h:65.333,h:96",
    ] {
        run(&["canvas", "set", project_arg, "--guides", list]);
        for ((name, more), wanted) in formats.iter().zip(&without) {
            assert!(export(name, more) == *wanted, "{list} changed {name}");
        }
        run(&["undo", project_arg]);
        assert_eq!(guides().as_array().unwrap().len(), 5);
    }

    // Another canvas change keeps them. A refusal changes nothing.
    run(&["canvas", "set", project_arg, "--margins", "4"]);
    assert_eq!(guides().as_array().unwrap().len(), 5);
    let kept = bytes();
    for (list, wanted) in [
        ("v:201", "use 0 to 200"),
        ("v:-1", "use 0 to 200"),
        ("v:5,v:5", "more than one vertical guide at 5"),
        ("x:5", "--guides"),
        ("5", "--guides"),
        ("v:5,,h:5", "--guides"),
        ("v:NaN", "--guides"),
    ] {
        let error = run_failing(&["canvas", "set", project_arg, "--guides", list]);
        assert!(error.contains(wanted), "{list}: {error}");
    }
    run_failing(&[
        "canvas",
        "set",
        project_arg,
        "--guides",
        "v:5",
        "--no-guides",
    ]);
    run_failing(&[
        "canvas",
        "set",
        project_arg,
        "--guides",
        "v:5",
        "--expect-version",
        "0",
    ]);
    assert_eq!(bytes(), kept);

    // A copy has the guides of its source.
    let copy = scratch.path().join("copy");
    run(&["new", copy.to_str().unwrap(), "--from", project_arg]);
    let copied: serde_json::Value =
        serde_json::from_slice(&std::fs::read(copy.join("document.json")).unwrap()).unwrap();
    assert_eq!(copied["canvas"]["guides"], guides());

    run(&["canvas", "set", project_arg, "--no-guides"]);
    assert!(guides().is_null());
    run(&["undo", project_arg]);
    assert_eq!(bytes(), kept);
    run(&["canvas", "set", project_arg, "--guides", ""]);
    assert!(guides().is_null());
    for _ in 0..3 {
        run(&["undo", project_arg]);
    }
    assert_eq!(bytes(), before);
}

/// Studio puts the edge guides of a layout exactly on the safe area. A layer
/// that snaps to one is inside the margins, also on a page with fractions.
#[test]
fn a_layer_on_the_edge_guides_of_a_layout_is_inside_the_margins() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("a4");
    let project_arg = project.to_str().unwrap();
    // A4 with margins of 10 mm at 96 pixels per inch.
    let (width, margin) = (793.7007874_f64, 37.7952756_f64);
    run(&[
        "new",
        project_arg,
        "--width",
        "793.7007874",
        "--height",
        "1122.519685",
    ]);
    set_margins(&project, margin);
    run(&[
        "canvas",
        "set",
        project_arg,
        "--guides",
        "v:37.7952756,v:277.165,v:516.535,v:755.9055118",
    ]);
    let box_width = 201.3;
    // One layer starts on the first guide, and one ends on the last guide.
    for x in [margin, 755.9055118 - box_width] {
        assert!(x >= margin && x + box_width <= width);
        run(&[
            "add-text",
            project_arg,
            "--text",
            "Hi",
            "--font",
            "Noto Sans",
            "--size",
            "12",
            "--x",
            &x.to_string(),
            "--y",
            "60",
            "--width",
            &box_width.to_string(),
            "--height",
            "40",
        ]);
    }
    let warnings = |name: &str| {
        run_output(&[
            "export",
            project_arg,
            scratch.path().join(name).to_str().unwrap(),
            "--warnings-json",
            "--font-dir",
            font_dir().to_str().unwrap(),
        ])
        .0
    };
    let printed = warnings("on.png");
    assert!(!printed.contains("contentOutsideMargins"), "{printed}");
    // The check looks at these layers: a larger margin gives the warnings.
    set_margins(&project, margin + 0.001);
    let printed = warnings("off.png");
    assert_eq!(
        printed.matches("contentOutsideMargins").count(),
        2,
        "{printed}"
    );
}
