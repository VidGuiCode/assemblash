//! Export formats, page sets, print geometry and variants at the command
//! line, through the real binary.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::{Path, PathBuf};
use std::process::Command;

use assemblash_core::document::{Extras, TextAlign, TextLayer, Transform};
use assemblash_core::{Color, Document, Layer, LayerId, SequentialIdSource, Slot, SlotKind};

/// The binary, with the ambient workspace and font store removed, so a
/// machine that sets them cannot change what a test means.
fn assemblash() -> Command {
    let mut command = Command::new(env!("CARGO_BIN_EXE_assemblash"));
    command
        .env_remove("ASSEMBLASH_FONT_STORE")
        .env_remove("ASSEMBLASH_WORKSPACE");
    command
}

fn font_dir() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../assemblash-renderer/tests/fonts")
}

#[track_caller]
fn run(args: &[&str]) -> (String, String) {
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

#[track_caller]
fn run_failing(args: &[&str]) -> String {
    let output = assemblash().args(args).output().expect("the binary runs");
    assert!(!output.status.success(), "assemblash {args:?} should fail");
    String::from_utf8_lossy(&output.stderr).into_owned()
}

fn text(path: &Path) -> &str {
    path.to_str().unwrap()
}

fn decode_png(bytes: &[u8]) -> (u32, u32, Vec<u8>) {
    let decoder = png::Decoder::new(std::io::Cursor::new(bytes));
    let mut reader = decoder.read_info().unwrap();
    let mut buffer = vec![0; reader.output_buffer_size().unwrap()];
    let info = reader.next_frame(&mut buffer).unwrap();
    buffer.truncate(info.buffer_size());
    (info.width, info.height, buffer)
}

/// A workspace with three visibly different projects and a deck whose
/// middle page comes from a nested set.
fn deck_workspace(root: &Path) {
    for (id, colour) in [
        ("cover", "#c0392b"),
        ("inside", "#27ae60"),
        ("back", "#2980b9"),
    ] {
        let project = root.join("projects").join(id);
        run(&[
            "new",
            text(&project),
            "--width",
            "120",
            "--height",
            "80",
            "--background",
            colour,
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
}

fn text_layer(id: &str, transform: Transform, body: &str) -> Layer {
    Layer::new(
        LayerId::new(id),
        transform,
        assemblash_core::LayerKind::Text(TextLayer {
            text: body.to_owned(),
            font_family: "Noto Sans".to_owned(),
            font_size: 24.0,
            color: Some(Color::new("#101820")),
            align: TextAlign::Left,
            line_height: 1.2,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: assemblash_core::FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: assemblash_core::VerticalAlign::Top,
            runs: Vec::new(),
            extra: Extras::new(),
        }),
    )
}

/// A project whose text crosses a 20 px margin.
fn across_the_margin(directory: &Path, layer: &str) {
    std::fs::create_dir_all(directory).unwrap();
    let mut document = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    document.canvas.margins = Some(assemblash_core::Insets {
        top: 20.0,
        right: 20.0,
        bottom: 20.0,
        left: 20.0,
        extra: Extras::new(),
    });
    document.layers.push(text_layer(
        layer,
        Transform::new(8.0, 40.0, 300.0, 60.0),
        "Across the margin",
    ));
    assemblash_core::storage::save(&document, directory).unwrap();
}

#[test]
fn an_export_without_the_new_flags_is_the_png_export_it_always_was() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("p");
    run(&[
        "new",
        text(&project),
        "--width",
        "40",
        "--height",
        "20",
        "--background",
        "#c0392b",
    ]);
    let plain = scratch.path().join("plain.png");
    let explicit = scratch.path().join("explicit.png");
    run(&["export", text(&project), text(&plain)]);
    run(&["export", text(&project), text(&explicit), "--format", "png"]);
    let written = std::fs::read(&plain).unwrap();
    assert_eq!(written, std::fs::read(&explicit).unwrap());

    // The same bytes as the direct PNG path of the renderer.
    let document = assemblash_core::Session::open_read_only(&project)
        .unwrap()
        .document()
        .clone();
    let hrefs = assemblash_renderer::data_uris(&document, &project).unwrap();
    let direct = assemblash_renderer::document_to_png(
        &document,
        &assemblash_renderer::LoadedFonts::from_bytes([]),
        &hrefs,
        1.0,
        &assemblash_renderer::PngMetadata::for_document(&document),
    )
    .unwrap();
    assert_eq!(written, direct);

    // The format never comes from the extension: out.pdf without --format
    // is a PNG.
    let named_pdf = scratch.path().join("out.pdf");
    run(&["export", text(&project), text(&named_pdf)]);
    assert_eq!(std::fs::read(&named_pdf).unwrap(), written);
}

#[test]
fn each_new_format_writes_its_own_bytes() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("p");
    run(&[
        "new",
        text(&project),
        "--width",
        "40",
        "--height",
        "20",
        "--background",
        "#c0392b",
    ]);
    for format in ["pdf", "jpeg", "jpg", "webp", "svg"] {
        let out = scratch.path().join(format!("out-{format}.bin"));
        let (printed, _) = run(&["export", text(&project), text(&out), "--format", format]);
        assert!(printed.starts_with(text(&out)), "{printed}");
        let bytes = std::fs::read(&out).unwrap();
        match format {
            "pdf" => assert!(bytes.starts_with(b"%PDF-")),
            "jpeg" | "jpg" => assert!(bytes.starts_with(&[0xFF, 0xD8, 0xFF])),
            "webp" => {
                assert!(bytes.starts_with(b"RIFF"));
                assert_eq!(&bytes[8..12], b"WEBP");
            }
            _ => assert!(String::from_utf8_lossy(&bytes).contains("<svg")),
        }
    }

    // The same JPEG twice is the same bytes.
    let first = scratch.path().join("first.jpg");
    let second = scratch.path().join("second.jpg");
    for out in [&first, &second] {
        run(&[
            "export",
            text(&project),
            text(out),
            "--format",
            "jpeg",
            "--quality",
            "70",
        ]);
    }
    assert_eq!(
        std::fs::read(first).unwrap(),
        std::fs::read(second).unwrap()
    );
}

#[test]
fn every_export_refusal_names_its_code_and_writes_nothing() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    deck_workspace(&root);
    let project = root.join("projects/cover");
    let out = scratch.path().join("refused.out");
    let workspace = text(&root);
    for (flags, code) in [
        (vec!["--format", "gif"], "exportFormatNotSupported"),
        (
            vec!["--format", "webp", "--quality", "80"],
            "lossyWebpNotSupported",
        ),
        (
            vec!["--format", "jpeg", "--quality", "0"],
            "exportQualityOutOfRange",
        ),
        (vec!["--quality", "80"], "exportQualityNotApplicable"),
        (vec!["--print"], "printNeedsPdf"),
        (
            vec!["--format", "pdf", "--pdf-mode", "hybrid"],
            "pdfModeNotSupported",
        ),
        (vec!["--pdf-mode", "vector"], "pdfModeNeedsPdf"),
        (
            vec!["--format", "png", "--pdf-mode", "raster"],
            "pdfModeNeedsPdf",
        ),
        (
            vec!["--format", "pdf", "--page-size", "a5"],
            "pageSizeNotSupported",
        ),
        (vec!["--page-size", "a4"], "pageSizeNeedsPdf"),
        (
            vec!["--format", "svg", "--page-size", "canvas"],
            "pageSizeNeedsPdf",
        ),
        (
            vec!["--format", "pdf", "--timestamp", "2026-11-20T00:00:00Z"],
            "timestampNeedsPng",
        ),
    ] {
        let mut args = vec!["export", text(&project), text(&out)];
        args.extend(flags.iter().copied());
        let complaint = run_failing(&args);
        assert!(complaint.contains(code), "{flags:?}: {complaint}");
        if code == "lossyWebpNotSupported" {
            assert!(complaint.contains("lossless WebP"), "{complaint}");
            assert!(complaint.contains("jpeg"), "{complaint}");
        }
        assert!(!out.exists(), "{flags:?} wrote a file");
    }

    for (pages, format, code) in [
        ("deck:x", "pdf", "invalidPageSelection"),
        ("deck:0", "pdf", "invalidPageSelection"),
        ("deck:4", "pdf", "invalidPageSelection"),
        ("deck:", "pdf", "invalidPageSelection"),
        ("deck", "png", "pagesNeedPdf"),
        ("deck:1-2", "webp", "pagesNeedPdf"),
        ("nope", "pdf", "pageSetNotFound"),
    ] {
        let complaint = run_failing(&[
            "export",
            "--workspace",
            workspace,
            "--pages",
            pages,
            "--format",
            format,
            text(&out),
        ]);
        assert!(complaint.contains(code), "{pages}: {complaint}");
        if code == "pagesNeedPdf" {
            assert!(complaint.contains("use format pdf"), "{complaint}");
        }
        assert!(!out.exists(), "{pages} wrote a file");
    }

    // A project and --pages together are refused: which pages would it be?
    let both = run_failing(&[
        "export",
        text(&project),
        text(&out),
        "--workspace",
        workspace,
        "--pages",
        "deck",
        "--format",
        "pdf",
    ]);
    assert!(both.contains("not both"), "{both}");
    assert!(!out.exists());
    // Neither is a usage error.
    let neither = run_failing(&["export", "--format", "pdf"]);
    assert!(neither.contains("PROJECT"), "{neither}");
}

/// Rung exit test 2 at the command line, and the same PDF twice.
#[test]
fn a_page_set_exports_to_one_pdf_whose_pages_are_the_png_exports() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    deck_workspace(&root);

    let pdf_a = scratch.path().join("deck-a.pdf");
    let pdf_b = scratch.path().join("deck-b.pdf");
    for out in [&pdf_a, &pdf_b] {
        run(&[
            "export",
            "--workspace",
            text(&root),
            "--pages",
            "deck",
            "--format",
            "pdf",
            text(out),
        ]);
    }
    let pdf = std::fs::read(&pdf_a).unwrap();
    assert_eq!(pdf, std::fs::read(&pdf_b).unwrap());

    let images = assemblash_export::pdf::extract_page_images(&pdf).unwrap();
    assert_eq!(images.len(), 3);
    for (page, project) in ["cover", "inside", "back"].iter().enumerate() {
        let png = scratch.path().join(format!("{project}.png"));
        run(&[
            "export",
            text(&root.join("projects").join(project)),
            text(&png),
        ]);
        assert_eq!(
            images[page],
            decode_png(&std::fs::read(png).unwrap()),
            "page {page}"
        );
    }
    assert_ne!(images[0].2, images[1].2);
    assert_ne!(images[1].2, images[2].2);

    // One page with a single-image format, given with --out.
    let second = scratch.path().join("second.webp");
    run(&[
        "export",
        "--workspace",
        text(&root),
        "--pages",
        "deck:2",
        "--format",
        "webp",
        "--out",
        text(&second),
    ]);
    assert!(std::fs::read(second).unwrap().starts_with(b"RIFF"));
}

/// Rung exit test 4 at the command line.
#[test]
fn print_gives_crop_marks_from_the_bleed_and_the_png_does_not_change() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("p");
    run(&[
        "new",
        text(&project),
        "--width",
        "60",
        "--height",
        "40",
        "--background",
        "#c0392b",
    ]);
    let before = scratch.path().join("before.png");
    run(&["export", text(&project), text(&before)]);
    run(&["canvas", "set", text(&project), "--bleed", "9"]);
    let after = scratch.path().join("after.png");
    run(&["export", text(&project), text(&after)]);
    assert_eq!(
        std::fs::read(&before).unwrap(),
        std::fs::read(&after).unwrap()
    );

    let marked = scratch.path().join("marked.pdf");
    run(&[
        "export",
        text(&project),
        text(&marked),
        "--format",
        "pdf",
        "--print",
    ]);
    let pdf = std::fs::read(&marked).unwrap();
    let streams = assemblash_export::pdf::page_content_streams(&pdf).unwrap();
    assert!(streams[0].contains(" l S"), "{}", streams[0]);
    let boxes = assemblash_export::pdf::page_dictionaries(&pdf).unwrap();
    assert!(boxes[0].contains("/TrimBox") && boxes[0].contains("/BleedBox"));

    let plain = scratch.path().join("plain.pdf");
    run(&["export", text(&project), text(&plain), "--format", "pdf"]);
    let pdf = std::fs::read(&plain).unwrap();
    let streams = assemblash_export::pdf::page_content_streams(&pdf).unwrap();
    assert!(!streams[0].contains(" l S"), "{}", streams[0]);
    let boxes = assemblash_export::pdf::page_dictionaries(&pdf).unwrap();
    assert!(!boxes[0].contains("/TrimBox"), "{}", boxes[0]);
}

#[test]
fn every_format_reports_content_outside_margins_and_a_page_set_in_page_order() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    let first = root.join("projects/first");
    let second = root.join("projects/second");
    across_the_margin(&first, "layer_first");
    across_the_margin(&second, "layer_second");
    let fonts = font_dir();

    let png = scratch.path().join("proof.png");
    let (printed, _) = run(&[
        "export",
        text(&first),
        text(&png),
        "--font-dir",
        text(&fonts),
        "--warnings-json",
    ]);
    let expected = printed.lines().nth(1).unwrap().to_owned();
    assert!(expected.contains("contentOutsideMargins"), "{expected}");
    assert!(expected.contains("layer_first"), "{expected}");
    for format in ["pdf", "jpeg", "webp"] {
        let out = scratch.path().join(format!("proof-{format}"));
        let (printed, _) = run(&[
            "export",
            text(&first),
            text(&out),
            "--format",
            format,
            "--font-dir",
            text(&fonts),
            "--warnings-json",
        ]);
        assert_eq!(printed.lines().nth(1).unwrap(), expected, "{format}");
    }

    // A page set: the warnings of each page, in page order, each with its
    // project. The fonts come from the workspace's store.
    let mut store = assemblash_renderer::store::FontStore::open(
        root.join(assemblash_core::workspace::FONTS_DIR),
    )
    .unwrap();
    store
        .import_file(
            &fonts.join("NotoSans-Subset.ttf"),
            None,
            Some("OFL-1.1".into()),
        )
        .unwrap();
    std::fs::create_dir_all(root.join("page-sets")).unwrap();
    std::fs::write(
        root.join("page-sets/proofs.json"),
        r#"{"pages":[{"project":"second"},{"project":"first"}]}"#,
    )
    .unwrap();
    let out = scratch.path().join("proofs.pdf");
    let (_, stderr) = run(&[
        "export",
        "--workspace",
        text(&root),
        "--pages",
        "proofs",
        "--format",
        "pdf",
        text(&out),
    ]);
    let outside: Vec<&str> = stderr
        .lines()
        .filter(|line| line.starts_with("contentOutsideMargins"))
        .collect();
    assert_eq!(outside.len(), 2, "{stderr}");
    assert!(outside[0].contains("layer_second") && outside[0].ends_with("\tsecond"));
    assert!(outside[1].contains("layer_first") && outside[1].ends_with("\tfirst"));
}

#[test]
fn variants_as_a_pdf_are_one_page_each_in_the_order_asked_for() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("flyer");
    std::fs::create_dir_all(&project).unwrap();
    let mut document = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    document.canvas.background = Some(Color::new("#ffffff"));
    document.layers.push(text_layer(
        "layer_headline",
        Transform::new(10.0, 10.0, 380.0, 80.0),
        "placeholder",
    ));
    document.slots = vec![Slot {
        name: "headline".to_owned(),
        layer: LayerId::new("layer_headline"),
        kind: SlotKind::Text,
        description: None,
        required: true,
        extra: Extras::new(),
    }];
    assemblash_core::storage::save(&document, &project).unwrap();

    let store_dir = scratch.path().join("fonts");
    let mut store = assemblash_renderer::store::FontStore::open(&store_dir).unwrap();
    store
        .import_file(
            &font_dir().join("NotoSans-Subset.ttf"),
            None,
            Some("OFL-1.1".into()),
        )
        .unwrap();
    let values = scratch.path().join("values.json");
    std::fs::write(
        &values,
        r#"[{"name":"one","values":{"headline":"First"}},
            {"name":"two","values":{"headline":"Second"}},
            {"name":"three","values":{"headline":"Third"}}]"#,
    )
    .unwrap();

    let (pngs, _) = run(&[
        "variants",
        text(&project),
        "--values",
        text(&values),
        "--font-store",
        text(&store_dir),
    ]);
    assert_eq!(pngs.lines().count(), 3, "{pngs}");
    assert!(
        pngs.lines().next().unwrap().contains("exports/one.png"),
        "{pngs}"
    );

    let (pdf, _) = run(&[
        "variants",
        text(&project),
        "--values",
        text(&values),
        "--font-store",
        text(&store_dir),
        "--format",
        "pdf",
        "--name",
        "batch",
    ]);
    assert!(
        pdf.lines().all(|line| line.contains("exports/batch.pdf")),
        "{pdf}"
    );
    let bytes = std::fs::read(project.join("exports/batch.pdf")).unwrap();
    let images = assemblash_export::pdf::extract_page_images(&bytes).unwrap();
    assert_eq!(images.len(), 3);
    for (index, name) in ["one", "two", "three"].iter().enumerate() {
        let png = std::fs::read(project.join(format!("exports/{name}.png"))).unwrap();
        assert_eq!(images[index], decode_png(&png), "{name}");
    }

    // Guides on the template change no variant.
    let read = |name: &str| std::fs::read(project.join("exports").join(name)).unwrap();
    let files = ["one.png", "two.png", "three.png", "batch.pdf"];
    let without = files.map(read);
    run(&[
        "canvas",
        "set",
        text(&project),
        "--guides",
        "v:133.333,v:266.667,h:66.667,h:133.333",
    ]);
    for more in [&[][..], &["--format", "pdf", "--name", "batch"][..]] {
        let mut args = vec![
            "variants",
            text(&project),
            "--values",
            text(&values),
            "--font-store",
            text(&store_dir),
        ];
        args.extend(more);
        for name in &files {
            let _ = std::fs::remove_file(project.join("exports").join(name));
        }
        run(&args);
        for (name, wanted) in files.iter().zip(&without) {
            if name.ends_with(".pdf") != more.is_empty() {
                assert!(read(name) == *wanted, "guides changed {name}");
            }
        }
    }

    // A name without pdf is refused before anything is written.
    let complaint = run_failing(&[
        "variants",
        text(&project),
        "--values",
        text(&values),
        "--font-store",
        text(&store_dir),
        "--name",
        "batch2",
    ]);
    assert!(complaint.contains("variantsNameNeedsPdf"), "{complaint}");
    assert!(!project.join("exports/batch2.pdf").exists());

    // Variants supports --pdf-mode vector and --page-size a4 on PDF, and refuses them without PDF.
    let (vec_variants, _) = run(&[
        "variants",
        text(&project),
        "--values",
        text(&values),
        "--font-store",
        text(&store_dir),
        "--format",
        "pdf",
        "--pdf-mode",
        "vector",
        "--page-size",
        "a4",
        "--name",
        "batch-vec",
    ]);
    assert!(
        vec_variants
            .lines()
            .all(|line| line.contains("exports/batch-vec.pdf")),
        "{vec_variants}"
    );
    let vec_bytes = std::fs::read(project.join("exports/batch-vec.pdf")).unwrap();
    assert!(vec_bytes.starts_with(b"%PDF-1.7"));
    assert_eq!(
        vec_bytes
            .windows(b"/FontFile2".len())
            .filter(|w| *w == b"/FontFile2")
            .count(),
        1
    );
    let bad_var = run_failing(&[
        "variants",
        text(&project),
        "--values",
        text(&values),
        "--font-store",
        text(&store_dir),
        "--pdf-mode",
        "vector",
    ]);
    assert!(bad_var.contains("pdfModeNeedsPdf"), "{bad_var}");
}

#[test]
fn variants_as_a_vector_pdf_say_which_parts_became_an_image() {
    let scratch = tempfile::tempdir().unwrap();
    let project = scratch.path().join("shadowed");
    std::fs::create_dir_all(&project).unwrap();
    let mut document = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    document.canvas.background = Some(Color::new("#ffffff"));
    let mut card = Layer::new(
        LayerId::new("layer_shadow_card"),
        Transform::new(20.0, 100.0, 120.0, 60.0),
        assemblash_core::LayerKind::Shape(assemblash_core::document::ShapeLayer {
            shape: assemblash_core::document::ShapeKind::Rect {
                corner_radius: 4.0,
                extra: Extras::new(),
            },
            fill: Some(Color::new("#2563eb")),
            stroke: None,
            extra: Extras::new(),
        }),
    );
    card.effects
        .push(assemblash_core::document::Effect::DropShadow {
            dx: 0.0,
            dy: 4.0,
            blur: 6.0,
            color: Color::new("#00000044"),
            extra: Extras::new(),
        });
    document.layers.push(card);
    document.layers.push(text_layer(
        "layer_headline",
        Transform::new(10.0, 10.0, 380.0, 80.0),
        "placeholder",
    ));
    document.slots = vec![Slot {
        name: "headline".to_owned(),
        layer: LayerId::new("layer_headline"),
        kind: SlotKind::Text,
        description: None,
        required: true,
        extra: Extras::new(),
    }];
    assemblash_core::storage::save(&document, &project).unwrap();
    let store_dir = scratch.path().join("fonts");
    let mut store = assemblash_renderer::store::FontStore::open(&store_dir).unwrap();
    store
        .import_file(
            &font_dir().join("NotoSans-Subset.ttf"),
            None,
            Some("OFL-1.1".into()),
        )
        .unwrap();
    let values = scratch.path().join("values.json");
    std::fs::write(
        &values,
        r#"[{"name":"one","values":{"headline":"First"}},
            {"name":"two","values":{"headline":"Second"}}]"#,
    )
    .unwrap();
    let base = [
        "variants",
        text(&project),
        "--values",
        text(&values),
        "--font-store",
        text(&store_dir),
        "--format",
        "pdf",
    ];

    // Vector mode: one line on standard error for each page.
    let mut args = base.to_vec();
    args.extend(["--pdf-mode", "vector", "--name", "vec"]);
    let (stdout, stderr) = run(&args);
    assert_eq!(stdout.lines().count(), 2, "{stdout}");
    let lines: Vec<&str> = stderr
        .lines()
        .filter(|line| line.starts_with("pdfVectorFallback"))
        .collect();
    assert_eq!(lines.len(), 2, "{stderr}");
    for (index, line) in lines.iter().enumerate() {
        assert!(line.contains("layer_shadow_card"), "{line}");
        assert!(
            line.contains(&format!("page {}, layer layer_shadow_card", index + 1)),
            "{line}"
        );
    }

    // With --warnings-json they are one JSON array on standard output.
    let mut args = base.to_vec();
    args.extend([
        "--pdf-mode",
        "vector",
        "--name",
        "vec-json",
        "--warnings-json",
    ]);
    let (stdout, stderr) = run(&args);
    assert!(!stderr.contains("pdfVectorFallback"), "{stderr}");
    let json_line = stdout.lines().last().unwrap();
    let warnings: serde_json::Value = serde_json::from_str(json_line).unwrap();
    assert_eq!(warnings.as_array().unwrap().len(), 2, "{warnings}");
    assert_eq!(warnings[0]["code"], "pdfVectorFallback");

    // A raster PDF batch says nothing.
    let mut args = base.to_vec();
    args.extend(["--name", "raster"]);
    let (_, stderr) = run(&args);
    assert!(!stderr.contains("pdfVectorFallback"), "{stderr}");
}

/// Step 6 parity: identical PDF bytes and warnings across CLI (direct and with
/// running editor), HTTP, and MCP (direct and relayed through the editor), for
/// both single-page and page-set vector PDF with physical page sizes.
#[test]
fn vector_pdf_bytes_and_warnings_match_across_cli_http_and_mcp_direct_and_forwarded() {
    use std::io::{BufRead as _, Read as _, Write as _};
    use std::net::TcpStream;
    use std::process::Stdio;

    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    run(&["workspace", "--workspace", text(&root)]);
    std::fs::write(
        root.join("config.toml"),
        "port = 0\nopen-browser = false\nbind = '127.0.0.1'\n",
    )
    .unwrap();
    run(&[
        "font",
        "add",
        text(&font_dir().join("NotoSans-Subset.ttf")),
        "--license",
        "OFL-1.1",
        "--font-store",
        text(&root.join("fonts")),
    ]);

    // Build two projects: p1 (shadowed rect + searchable text + bleed) and p2 (plain text + bleed).
    let p1 = root.join("projects/p1");
    let mut doc1 = Document::new(&mut SequentialIdSource::new(), 400.0, 200.0);
    doc1.canvas.background = Some(Color::new("#ffffff"));
    doc1.canvas.bleed = Some(assemblash_core::Insets {
        top: 12.0,
        right: 12.0,
        bottom: 12.0,
        left: 12.0,
        extra: Extras::new(),
    });
    let mut shadowed = Layer::new(
        LayerId::new("layer_shadow_card"),
        Transform::new(20.0, 20.0, 140.0, 80.0),
        assemblash_core::LayerKind::Shape(assemblash_core::document::ShapeLayer {
            shape: assemblash_core::document::ShapeKind::Rect {
                corner_radius: 6.0,
                extra: Extras::new(),
            },
            fill: Some(Color::new("#1d4ed8")),
            stroke: None,
            extra: Extras::new(),
        }),
    );
    shadowed
        .effects
        .push(assemblash_core::document::Effect::DropShadow {
            dx: 0.0,
            dy: 4.0,
            blur: 6.0,
            color: Color::new("#00000044"),
            extra: Extras::new(),
        });
    doc1.layers.push(shadowed);
    doc1.layers.push(text_layer(
        "layer_p1_text",
        Transform::new(180.0, 30.0, 180.0, 60.0),
        "Page One",
    ));
    std::fs::create_dir_all(&p1).unwrap();
    assemblash_core::storage::save(&doc1, &p1).unwrap();

    let p2 = root.join("projects/p2");
    let mut doc2 = Document::new(&mut SequentialIdSource::new(), 200.0, 320.0);
    doc2.canvas.background = Some(Color::new("#f8fafc"));
    doc2.canvas.bleed = Some(assemblash_core::Insets {
        top: 12.0,
        right: 12.0,
        bottom: 12.0,
        left: 12.0,
        extra: Extras::new(),
    });
    doc2.layers.push(text_layer(
        "layer_p2_text",
        Transform::new(20.0, 30.0, 160.0, 60.0),
        "Page Two",
    ));
    std::fs::create_dir_all(&p2).unwrap();
    assemblash_core::storage::save(&doc2, &p2).unwrap();

    let sets_dir = root.join("page-sets");
    std::fs::create_dir_all(&sets_dir).unwrap();
    std::fs::write(
        sets_dir.join("pair.json"),
        r#"{"pages":[{"project":"p1"},{"project":"p2"}]}"#,
    )
    .unwrap();

    // 1. CLI direct (--no-forward): single-page and page-set.
    let cli_single_direct = scratch.path().join("cli-single-direct.pdf");
    let (_, cli_single_err) = run(&[
        "--no-forward",
        "export",
        text(&p1),
        text(&cli_single_direct),
        "--format",
        "pdf",
        "--pdf-mode",
        "vector",
        "--page-size",
        "a4",
        "--print",
        "--font-store",
        text(&root.join("fonts")),
    ]);
    assert!(
        cli_single_err.contains("pdfVectorFallback"),
        "{cli_single_err}"
    );
    assert!(
        cli_single_err.contains("layer_shadow_card"),
        "{cli_single_err}"
    );

    let cli_set_direct = scratch.path().join("cli-set-direct.pdf");
    let (_, cli_set_err) = run(&[
        "--no-forward",
        "export",
        "--workspace",
        text(&root),
        "--pages",
        "pair",
        "--format",
        "pdf",
        "--pdf-mode",
        "vector",
        "--page-size",
        "a4",
        "--print",
        text(&cli_set_direct),
    ]);
    assert!(cli_set_err.contains("pdfVectorFallback"), "{cli_set_err}");
    assert!(cli_set_err.contains("p1"), "{cli_set_err}");

    let direct_single_bytes = std::fs::read(&cli_single_direct).unwrap();
    let direct_set_bytes = std::fs::read(&cli_set_direct).unwrap();

    // Helper for simple HTTP POST to loopback server.
    fn http_post(base: &str, path: &str, body: &serde_json::Value) -> (u16, serde_json::Value) {
        let rest = base.strip_prefix("http://").unwrap();
        let mut stream = TcpStream::connect(rest).unwrap();
        let payload = serde_json::to_vec(body).unwrap();
        write!(
            stream,
            "POST {path} HTTP/1.1\r\nHost: {rest}\r\nOrigin: {base}\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
            payload.len()
        )
        .unwrap();
        stream.write_all(&payload).unwrap();
        let mut raw = Vec::new();
        stream.read_to_end(&mut raw).unwrap();
        let sep = raw.windows(4).position(|w| w == b"\r\n\r\n").unwrap();
        let header = std::str::from_utf8(&raw[..sep]).unwrap();
        let status: u16 = header
            .lines()
            .next()
            .unwrap()
            .split_whitespace()
            .nth(1)
            .unwrap()
            .parse()
            .unwrap();
        let json: serde_json::Value = serde_json::from_slice(&raw[sep + 4..]).unwrap();
        (status, json)
    }

    // Helper to call MCP `export_document` via real stdio child process.
    fn mcp_export(workspace: &Path, args: serde_json::Value) -> serde_json::Value {
        let mut child = assemblash()
            .args(["mcp", "--workspace", text(workspace)])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        let mut stdin = child.stdin.take().unwrap();
        let mut reader = std::io::BufReader::new(child.stdout.take().unwrap());
        let init = serde_json::json!({
            "jsonrpc": "2.0", "id": 1, "method": "initialize",
            "params": {
                "protocolVersion": "2025-06-18",
                "capabilities": {},
                "clientInfo": { "name": "test", "version": "1.0" }
            }
        });
        writeln!(stdin, "{init}").unwrap();
        let mut line = String::new();
        reader.read_line(&mut line).unwrap();
        writeln!(
            stdin,
            "{}",
            serde_json::json!({"jsonrpc": "2.0", "method": "notifications/initialized"})
        )
        .unwrap();
        let call = serde_json::json!({
            "jsonrpc": "2.0", "id": 2, "method": "tools/call",
            "params": { "name": "export_document", "arguments": args }
        });
        writeln!(stdin, "{call}").unwrap();
        stdin.flush().unwrap();
        let mut resp = String::new();
        let structured = loop {
            resp.clear();
            let n = reader.read_line(&mut resp).unwrap();
            assert!(n > 0, "MCP closed before answering");
            let msg: serde_json::Value = serde_json::from_str(&resp).unwrap();
            if msg.get("id") == Some(&serde_json::json!(2)) {
                break msg["result"]["structuredContent"].clone();
            }
        };
        drop(stdin);
        let _ = child.wait();
        structured
    }

    // 2. MCP direct (no editor running).
    let mcp_direct_single = mcp_export(
        &root,
        serde_json::json!({
            "project": "p1",
            "name": "mcp-direct-single",
            "format": "pdf",
            "pdfMode": "vector",
            "pageSize": "a4",
            "print": true
        }),
    );
    let mcp_direct_set = mcp_export(
        &root,
        serde_json::json!({
            "project": "p1",
            "name": "mcp-direct-set",
            "format": "pdf",
            "pages": "pair",
            "pdfMode": "vector",
            "pageSize": "a4",
            "print": true
        }),
    );
    assert_eq!(
        std::fs::read(p1.join("exports/mcp-direct-single.pdf")).unwrap(),
        direct_single_bytes
    );
    assert_eq!(
        std::fs::read(p1.join("exports/mcp-direct-set.pdf")).unwrap(),
        direct_set_bytes
    );

    // 3. Start running editor (`assemblash serve`) — test HTTP, CLI without --no-forward,
    //    and MCP relayed/forwarded through the running editor!
    let mut editor = assemblash()
        .args(["serve", "--port", "0", "--workspace", text(&root)])
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn()
        .unwrap();
    let mut editor_stdout = std::io::BufReader::new(editor.stdout.take().unwrap());
    let mut ready_line = String::new();
    let base_url = loop {
        ready_line.clear();
        assert!(editor_stdout.read_line(&mut ready_line).unwrap() > 0);
        if let Some(url) = ready_line
            .split_whitespace()
            .find(|tok| tok.starts_with("http://127.0.0.1:"))
        {
            break url.trim_end_matches('/').to_owned();
        }
    };

    // HTTP single-page and page-set exports.
    let (status, http_single) = http_post(
        &base_url,
        "/api/projects/p1/export",
        &serde_json::json!({
            "name": "http-single",
            "format": "pdf",
            "pdfMode": "vector",
            "pageSize": "a4",
            "print": true
        }),
    );
    assert_eq!(status, 200, "{http_single}");
    let (status, http_set) = http_post(
        &base_url,
        "/api/projects/p1/export",
        &serde_json::json!({
            "name": "http-set",
            "format": "pdf",
            "pages": "pair",
            "pdfMode": "vector",
            "pageSize": "a4",
            "print": true
        }),
    );
    assert_eq!(status, 200, "{http_set}");

    // CLI without --no-forward while editor holds p1 open.
    let cli_single_live = scratch.path().join("cli-single-live.pdf");
    run(&[
        "export",
        text(&p1),
        text(&cli_single_live),
        "--format",
        "pdf",
        "--pdf-mode",
        "vector",
        "--page-size",
        "a4",
        "--print",
        "--font-store",
        text(&root.join("fonts")),
    ]);
    let cli_set_live = scratch.path().join("cli-set-live.pdf");
    run(&[
        "export",
        "--workspace",
        text(&root),
        "--pages",
        "pair",
        "--format",
        "pdf",
        "--pdf-mode",
        "vector",
        "--page-size",
        "a4",
        "--print",
        text(&cli_set_live),
    ]);

    // MCP relayed through the running editor (automatic relay via running.json).
    let mcp_relayed_single = mcp_export(
        &root,
        serde_json::json!({
            "project": "p1",
            "name": "mcp-relayed-single",
            "format": "pdf",
            "pdfMode": "vector",
            "pageSize": "a4",
            "print": true
        }),
    );
    let mcp_relayed_set = mcp_export(
        &root,
        serde_json::json!({
            "project": "p1",
            "name": "mcp-relayed-set",
            "format": "pdf",
            "pages": "pair",
            "pdfMode": "vector",
            "pageSize": "a4",
            "print": true
        }),
    );

    let _ = editor.kill();
    let _ = editor.wait();

    // Every single transport produced bit-identical PDF bytes!
    assert_eq!(
        std::fs::read(&cli_single_live).unwrap(),
        direct_single_bytes
    );
    assert_eq!(
        std::fs::read(p1.join("exports/http-single.pdf")).unwrap(),
        direct_single_bytes
    );
    assert_eq!(
        std::fs::read(p1.join("exports/mcp-relayed-single.pdf")).unwrap(),
        direct_single_bytes
    );
    assert_eq!(std::fs::read(&cli_set_live).unwrap(), direct_set_bytes);
    assert_eq!(
        std::fs::read(p1.join("exports/http-set.pdf")).unwrap(),
        direct_set_bytes
    );
    assert_eq!(
        std::fs::read(p1.join("exports/mcp-relayed-set.pdf")).unwrap(),
        direct_set_bytes
    );

    // Every single transport produced identical structured warnings!
    assert_eq!(http_single["warnings"], mcp_direct_single["warnings"]);
    assert_eq!(http_single["warnings"], mcp_relayed_single["warnings"]);
    assert_eq!(http_set["warnings"], mcp_direct_set["warnings"]);
    assert_eq!(http_set["warnings"], mcp_relayed_set["warnings"]);
    assert_eq!(http_single["warnings"][0]["code"], "pdfVectorFallback");
    assert_eq!(http_set["warnings"][0]["code"], "pdfVectorFallback");
    assert_eq!(http_set["warnings"][0]["project"], "p1");
}

/// Three coloured pages of one project. Answers the folder and the page ids.
fn paged_project(root: &Path) -> (PathBuf, Vec<String>) {
    let project = root.join("deck");
    let colours = ["#c0392b", "#27ae60", "#2980b9"];
    run(&[
        "new",
        text(&project),
        "--width",
        "120",
        "--height",
        "80",
        "--background",
        colours[0],
    ]);
    for colour in &colours[1..] {
        let actor = assemblash_core::history::Actor::named(
            assemblash_core::history::ActorKind::Human,
            "test",
        );
        let mut pages = assemblash_core::pages::ProjectPages::open(&project, None).unwrap();
        let mut document = Document::new(&mut assemblash_core::ids::UlidIdSource, 120.0, 80.0);
        document.canvas.background = Some(Color::new(*colour));
        let at = pages.pages().len();
        pages
            .insert_documents(
                at,
                vec![document],
                &actor,
                None,
                &mut assemblash_core::ids::UlidIdSource,
            )
            .unwrap();
    }
    let ids = assemblash_core::pages::ProjectPages::open(&project, None)
        .unwrap()
        .pages()
        .iter()
        .map(|page| page.as_str().to_owned())
        .collect();
    (project, ids)
}

#[test]
fn an_export_holds_the_selected_pages_of_a_project() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, ids) = paged_project(scratch.path());
    let out = |name: &str| scratch.path().join(name);
    let export = |name: &str, extra: &[&str]| {
        let path = out(name);
        let mut args = vec!["export", text(&project), text(&path)];
        args.extend(extra);
        run(&args).0
    };

    export("two.pdf", &["--format", "pdf", "--page-numbers", "3,1,1"]);
    let two = std::fs::read(out("two.pdf")).unwrap();
    assert!(String::from_utf8_lossy(&two).contains("/Count 2"));
    let both = format!("{},{}", ids[2], ids[0]);
    let list = ids.join(",");
    export(
        "ids.pdf",
        &[
            "--format",
            "pdf",
            "--page-ids",
            &both,
            "--expect-pages",
            &list,
        ],
    );
    assert_eq!(std::fs::read(out("ids.pdf")).unwrap(), two);

    // One page: the same file as `--page` writes.
    export("old.png", &["--page", &ids[1]]);
    export("new.png", &["--page-numbers", "2"]);
    let green = std::fs::read(out("old.png")).unwrap();
    assert_eq!(std::fs::read(out("new.png")).unwrap(), green);

    // All pages: the same file as no selection writes.
    export("all.pdf", &["--format", "pdf"]);
    export("range.pdf", &["--format", "pdf", "--page-numbers", "1-3"]);
    assert_eq!(
        std::fs::read(out("all.pdf")).unwrap(),
        std::fs::read(out("range.pdf")).unwrap()
    );

    // One file for each page, with the page numbers of the project.
    let printed = export(
        "sep/card.png",
        &["--page-numbers", "2-3", "--separate-files"],
    );
    let paths: Vec<&str> = printed
        .lines()
        .map(|line| line.split('\t').next().unwrap())
        .collect();
    // The program joins the names with the separator of the system.
    let folder = out("sep");
    assert_eq!(
        paths,
        [
            text(&folder.join("card-2.png")),
            text(&folder.join("card-3.png"))
        ]
    );
    assert_eq!(std::fs::read(out("sep/card-2.png")).unwrap(), green);
    assert_eq!(std::fs::read_dir(out("sep")).unwrap().count(), 2);
}

#[test]
fn a_refused_page_selection_leaves_the_output_file_as_it_was() {
    let scratch = tempfile::tempdir().unwrap();
    let (project, ids) = paged_project(scratch.path());
    let kept = scratch.path().join("kept.pdf");
    std::fs::write(&kept, b"before").unwrap();
    let stale = format!("{},{}", ids[1], ids[0]);
    for (extra, expected) in [
        (vec!["--page-numbers", ""], "invalidPageSelection"),
        (vec!["--page-numbers", "4"], "invalidPageSelection"),
        (vec!["--page-numbers", "3-2"], "invalidPageSelection"),
        (vec!["--page-ids", "doc_UNKNOWN"], "doc_UNKNOWN"),
        (vec!["--expect-pages", &stale], "page list"),
        (vec!["--separate-files"], "separateFilesNeedImage"),
        (vec!["--page-numbers", "1", "--pages", "deck"], "page set"),
        (
            vec!["--page-numbers", "1", "--page", &ids[0]],
            "only one of",
        ),
        (
            vec!["--page-numbers", "1", "--timestamp", "1"],
            "--timestamp",
        ),
    ] {
        let mut args = vec!["export", text(&project), text(&kept), "--format", "pdf"];
        args.extend(&extra);
        let message = run_failing(&args);
        assert!(message.contains(expected), "{extra:?}: {message}");
        assert_eq!(std::fs::read(&kept).unwrap(), b"before", "{extra:?}");
    }
    let png = scratch.path().join("two.png");
    let message = run_failing(&[
        "export",
        text(&project),
        text(&png),
        "--page-numbers",
        "1-2",
    ]);
    assert!(
        message.contains("--separate-files") || message.contains("separateFiles"),
        "{message}"
    );
    assert!(!png.exists());
}

#[path = "export_formats/writes.rs"]
mod writes;

#[path = "export_formats/together.rs"]
mod together;

/// `export --pages` holds the pages of now: not a root page that was removed.
#[test]
fn a_page_set_of_the_command_line_holds_no_removed_page() {
    let scratch = tempfile::tempdir().unwrap();
    let root = scratch.path().join("workspace");
    deck_workspace(&root);
    let cover = root.join("projects/cover");
    let list = || {
        let (out, _) = run(&["--no-forward", "page", "list", text(&cover)]);
        out.lines()
            .map(|line| line.split('\t').next().unwrap().to_owned())
            .collect::<Vec<_>>()
    };
    run(&["--no-forward", "page", "add", text(&cover)]);
    let first = list()[0].clone();
    let export = |name: &str, arguments: &[&str]| {
        let file = scratch.path().join(name);
        let mut all = vec!["--no-forward", "export"];
        all.extend(arguments);
        all.push(text(&file));
        run(&all);
        std::fs::read(&file).unwrap()
    };
    let set = ["--workspace", text(&root), "--pages", "deck:1"];
    let before = export("before.png", &set);
    assert_eq!(before, export("alone-before.png", &[text(&cover)]));
    run(&["--no-forward", "page", "remove", text(&cover), &first]);
    assert_ne!(list()[0], first);
    let after = export("after.png", &set);
    assert!(
        after == export("alone.png", &[text(&cover)]),
        "another page"
    );
    assert!(after != before, "the removed page");
    // All pages of the set, as a PDF.
    let set = [
        "--workspace",
        text(&root),
        "--pages",
        "deck",
        "--format",
        "pdf",
    ];
    export("all.pdf", &set);

    // Without the folder of its page, the set is refused as the project alone.
    std::fs::rename(
        cover.join("pages").join(&list()[0]),
        scratch.path().join("away"),
    )
    .unwrap();
    let refusal = |name: &str, arguments: &[&str]| {
        let file = scratch.path().join(name);
        let mut all = vec!["--no-forward", "export"];
        all.extend(arguments);
        all.push(text(&file));
        let output = assemblash().args(&all).output().unwrap();
        assert!(!file.exists(), "{all:?} wrote a file");
        // A path in the message can have the two separators of Windows.
        let said = String::from_utf8_lossy(&output.stderr).replace('\\', "/");
        assert!(said.contains("noSuchProject"), "{all:?}: {said}");
        (output.status.code(), said)
    };
    let set = ["--workspace", text(&root), "--pages", "deck:1"];
    assert_eq!(
        refusal("no-page.png", &set),
        refusal("no-page-alone.png", &[text(&cover)])
    );
}
