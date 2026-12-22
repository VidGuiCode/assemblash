//! Step 5 vector PDF page-set, print-output, and resource-isolation tests.
//!
//! Exercises `assemblash_server::render` (`render_page_sources`,
//! `export_into_project_as`, `PageRequest`, `check_pdf_limits`) with true
//! vector PDF mode (`PdfMode::Vector`):
//! - shared font subsetting across pages in one `write_vector_pdf` call,
//! - mixed page sizes and selected page ranges (`deck:1,3`, `deck:2-3`),
//! - `/MediaBox`, `/BleedBox`, `/TrimBox` parity with the raster PDF route for
//!   both uniform and unequal bleeds, plus vector crop marks,
//! - cross-project isolation of fonts and assets,
//! - page-count and pixel-budget limits enforced before loading pages,
//! - three-page, ten-page, and three-print reference tests on the example
//!   projects.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::path::PathBuf;
use std::sync::Arc;

use assemblash_core::document::{
    Effect, Extras, Insets, Layer, LayerKind, ShapeKind, ShapeLayer, TextAlign, TextLayer,
    Transform,
};
use assemblash_core::ids::{LayerId, SequentialIdSource};
use assemblash_core::workspace::{ProjectId, Workspace};
use assemblash_core::{Color, Document, FontStyle, Session, VerticalAlign};
use assemblash_export::pdf;
use assemblash_export::POINTS_PER_MM;
use assemblash_renderer::raster::{font_files_in, LoadedFonts};
use assemblash_renderer::warnings::PDF_VECTOR_FALLBACK;
use assemblash_server::render::{
    check_pdf_limits_for, encode_document_with_warnings, render_page_sources, ExportSettings,
    PageAssets, PageRequest, PageSize, PageSource, PdfMode, MAX_PDF_PAGES, PAGE_SIZE_NEEDS_PDF,
    PDF_MODE_NEEDS_PDF, PDF_PAGE_LIMIT_EXCEEDED, PDF_PIXEL_LIMIT_EXCEEDED,
};

fn repo_root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .unwrap()
        .parent()
        .unwrap()
        .to_path_buf()
}

fn test_fonts_dir() -> PathBuf {
    repo_root().join("crates/assemblash-renderer/tests/fonts")
}

fn example_fonts_dir() -> PathBuf {
    repo_root().join("examples/fonts")
}

fn count_subslice(haystack: &[u8], needle: &[u8]) -> usize {
    if needle.is_empty() || haystack.len() < needle.len() {
        return 0;
    }
    haystack
        .windows(needle.len())
        .filter(|window| *window == needle)
        .count()
}

/// Parses a PDF box array (`[x0 y0 x1 y1]`) after `key` from either raster
/// (`/MediaBox [0 0 100 50]`) or krilla (`/MediaBox[0 0 100 50]`) PDF bytes.
fn extract_boxes(pdf_bytes: &[u8], key: &str) -> Vec<[f64; 4]> {
    let text = String::from_utf8_lossy(pdf_bytes);
    let mut boxes = Vec::new();
    let mut search = text.as_ref();
    while let Some(pos) = search.find(key) {
        let after = &search[pos + key.len()..];
        let trimmed = after.trim_start();
        if let Some(rest) = trimmed.strip_prefix('[') {
            if let Some(end) = rest.find(']') {
                let nums: Vec<f64> = rest[..end]
                    .split_whitespace()
                    .filter_map(|token| token.parse::<f64>().ok())
                    .collect();
                if nums.len() == 4 {
                    boxes.push([nums[0], nums[1], nums[2], nums[3]]);
                }
            }
        }
        search = &search[pos + key.len()..];
    }
    boxes
}

/// Inflates all zlib content streams in a PDF and concatenates their ASCII text.
fn inflate_pdf_streams(pdf_bytes: &[u8]) -> String {
    assemblash_export::vector_pdf::inflate_text_streams(pdf_bytes).join("\n")
}

fn text_layer(id: &str, text: &str, font_family: &str, y: f64) -> Layer {
    Layer::new(
        LayerId::new(id),
        Transform::new(20.0, y, 260.0, 40.0),
        LayerKind::Text(TextLayer {
            text: text.to_owned(),
            font_family: font_family.to_owned(),
            font_size: 20.0,
            color: Some(Color::new("#111827")),
            align: TextAlign::Left,
            line_height: 1.2,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: VerticalAlign::Top,
            runs: Vec::new(),
            extra: Extras::new(),
        }),
    )
}

fn make_text_project(
    workspace: &Workspace,
    id: &str,
    width: f64,
    height: f64,
    bg: &str,
    body: &str,
    with_shadow: bool,
) -> PathBuf {
    let dir = workspace
        .create_project_dir(&ProjectId::new(id).unwrap())
        .unwrap();
    let mut doc = Document::new(&mut SequentialIdSource::new(), width, height);
    doc.canvas.background = Some(Color::new(bg));
    let mut shape = Layer::new(
        LayerId::new(format!("layer_card_{id}")),
        Transform::new(16.0, 16.0, (width - 32.0).max(20.0), 40.0),
        LayerKind::Shape(ShapeLayer {
            shape: ShapeKind::Rect {
                corner_radius: 6.0,
                extra: Extras::new(),
            },
            fill: Some(Color::new("#dbeafe")),
            stroke: None,
            extra: Extras::new(),
        }),
    );
    if with_shadow {
        shape.effects.push(Effect::DropShadow {
            dx: 0.0,
            dy: 4.0,
            blur: 6.0,
            color: Color::new("#00000044"),
            extra: Extras::new(),
        });
    }
    doc.layers.push(shape);
    doc.layers.push(text_layer(
        &format!("layer_text_{id}"),
        body,
        "Noto Sans",
        24.0,
    ));
    assemblash_core::storage::save(&doc, &dir).unwrap();
    dir
}

fn vector_settings(print: bool) -> ExportSettings {
    ExportSettings::from_request(Some("pdf"), None, Some(print))
        .unwrap()
        .with_pdf_mode(PdfMode::Vector)
}

fn raster_settings(print: bool) -> ExportSettings {
    ExportSettings::from_request(Some("pdf"), None, Some(print)).unwrap()
}

fn load_page_assets(page: &PageSource, font_paths: &[PathBuf]) -> PageAssets {
    let hrefs = assemblash_renderer::data_uris(&page.document, &page.directory).unwrap();
    let fonts = LoadedFonts::from_files(font_paths).unwrap();
    PageAssets {
        fonts,
        hrefs: Arc::new(hrefs),
    }
}

fn sources_for_request(
    workspace: &Workspace,
    spec: &str,
    settings: ExportSettings,
) -> Vec<PageSource> {
    let request = PageRequest::parse(spec).unwrap();
    let resolved = workspace.resolve_page_set(&request.set).unwrap();
    let selected = request.select(&resolved).unwrap();
    assemblash_server::render::check_page_count(settings, selected.len()).unwrap();
    selected
        .into_iter()
        .map(|page| {
            let directory = workspace.existing_project_dir(&page.project).unwrap();
            let document = Session::open_read_only(&directory)
                .unwrap()
                .document()
                .clone();
            PageSource {
                page: None,
                project: page.project.to_string(),
                document,
                directory,
            }
        })
        .collect()
}

#[test]
fn vector_page_set_shares_fonts_preserves_mixed_sizes_and_selected_ranges() {
    let tmp = tempfile::tempdir().unwrap();
    let workspace = Workspace::open_or_create(tmp.path()).unwrap();
    make_text_project(&workspace, "p1", 320.0, 200.0, "#ffffff", "Page One", false);
    make_text_project(&workspace, "p2", 240.0, 420.0, "#f8fafc", "Page Two", true);
    make_text_project(
        &workspace,
        "p3",
        500.0,
        180.0,
        "#f1f5f9",
        "Page Three",
        false,
    );

    let sets_dir = workspace.page_sets_dir();
    std::fs::create_dir_all(&sets_dir).unwrap();
    std::fs::write(
        sets_dir.join("deck.json"),
        r#"{"pages":[{"project":"p1"},{"project":"p2"},{"project":"p3"}]}"#,
    )
    .unwrap();

    let font_paths = font_files_in(&test_fonts_dir()).unwrap();
    let settings = vector_settings(false);

    // Full deck: 3 pages with mixed sizes, all sharing Noto Sans Regular.
    let all_sources = sources_for_request(&workspace, "deck", settings);
    let rendered_a = render_page_sources(
        &all_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        settings,
    )
    .unwrap();
    let rendered_b = render_page_sources(
        &all_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        settings,
    )
    .unwrap();
    assert_eq!(rendered_a.rendered.bytes, rendered_b.rendered.bytes);
    assert_eq!(rendered_a.warnings, rendered_b.warnings);

    // One font subset shared across all 3 pages (not 3 separate FontFile2 streams).
    assert_eq!(
        count_subslice(&rendered_a.rendered.bytes, b"/FontFile2"),
        1,
        "repeated Noto Sans Regular must embed once across the 3-page set"
    );

    // Exact mixed page boxes in manifest order.
    let media_boxes = extract_boxes(&rendered_a.rendered.bytes, "/MediaBox");
    assert_eq!(
        media_boxes,
        vec![
            [0.0, 0.0, 320.0, 200.0],
            [0.0, 0.0, 240.0, 420.0],
            [0.0, 0.0, 500.0, 180.0],
        ]
    );

    // Structured fallback warning attributes page 2 and project "p2" only.
    let fallbacks: Vec<_> = rendered_a
        .warnings
        .iter()
        .filter(|w| w.code == PDF_VECTOR_FALLBACK)
        .collect();
    assert_eq!(fallbacks.len(), 1);
    assert_eq!(fallbacks[0].project.as_deref(), Some("p2"));
    assert_eq!(
        fallbacks[0].layer_id.as_ref().map(|id| id.as_str()),
        Some("layer_card_p2")
    );
    assert!(fallbacks[0].message.contains("page 2"));
    assert!(fallbacks[0].message.contains("drop shadow"));

    // Selected range `deck:1,3`: skips page 2 (no shadow fallback, 2 pages).
    let range_sources = sources_for_request(&workspace, "deck:1,3", settings);
    let range_out = render_page_sources(
        &range_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        settings,
    )
    .unwrap();
    assert_eq!(
        extract_boxes(&range_out.rendered.bytes, "/MediaBox"),
        vec![[0.0, 0.0, 320.0, 200.0], [0.0, 0.0, 500.0, 180.0]]
    );
    assert!(
        range_out
            .warnings
            .iter()
            .all(|w| w.code != PDF_VECTOR_FALLBACK),
        "selected range 1,3 excludes shadowed page 2"
    );
    assert_eq!(count_subslice(&range_out.rendered.bytes, b"/FontFile2"), 1);
}

#[test]
fn vector_print_boxes_and_crop_marks_match_raster_route() {
    let tmp = tempfile::tempdir().unwrap();
    let workspace = Workspace::open_or_create(tmp.path()).unwrap();

    // Page 1: uniform bleed; Page 2: unequal bleed on all 4 sides.
    let p1_dir = make_text_project(
        &workspace, "uniform", 200.0, 120.0, "#ffffff", "Uniform", false,
    );
    let mut p1_doc = Session::open_read_only(&p1_dir).unwrap().document().clone();
    p1_doc.canvas.bleed = Some(Insets {
        top: 9.0,
        right: 9.0,
        bottom: 9.0,
        left: 9.0,
        extra: Extras::new(),
    });
    assemblash_core::storage::save(&p1_doc, &p1_dir).unwrap();

    let p2_dir = make_text_project(
        &workspace, "unequal", 160.0, 100.0, "#ffffff", "Unequal", false,
    );
    let mut p2_doc = Session::open_read_only(&p2_dir).unwrap().document().clone();
    p2_doc.canvas.bleed = Some(Insets {
        top: 12.0,
        right: 9.0,
        bottom: 6.0,
        left: 3.0,
        extra: Extras::new(),
    });
    assemblash_core::storage::save(&p2_doc, &p2_dir).unwrap();

    let sets_dir = workspace.page_sets_dir();
    std::fs::create_dir_all(&sets_dir).unwrap();
    std::fs::write(
        sets_dir.join("printset.json"),
        r#"{"pages":[{"project":"uniform"},{"project":"unequal"}]}"#,
    )
    .unwrap();

    let font_paths = font_files_in(&test_fonts_dir()).unwrap();
    let sources = sources_for_request(&workspace, "printset", vector_settings(true));

    let raster = render_page_sources(
        &sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        raster_settings(true),
    )
    .unwrap();
    let vector = render_page_sources(
        &sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        vector_settings(true),
    )
    .unwrap();

    // Every print box on every page must match the raster route exactly.
    for key in ["/MediaBox", "/BleedBox", "/TrimBox"] {
        let raster_boxes = extract_boxes(&raster.rendered.bytes, key);
        let vector_boxes = extract_boxes(&vector.rendered.bytes, key);
        assert_eq!(raster_boxes.len(), 2, "{key}");
        assert_eq!(
            vector_boxes, raster_boxes,
            "{key} differs between vector and raster PDF"
        );
    }

    // Check vector crop marks: 8 hairline strokes per page at 0.25 pt width.
    let streams = inflate_pdf_streams(&vector.rendered.bytes);
    assert!(
        streams.contains("0.25 w"),
        "expected 0.25 pt crop mark stroke width in vector PDF streams"
    );
    // Each page draws 8 crop mark segments (move + line) after `0.25 w`.
    let crop_blocks: Vec<&str> = streams.split("0.25 w").skip(1).collect();
    assert_eq!(
        crop_blocks.len(),
        2,
        "expected one 0.25 w crop mark block per page"
    );
    for (idx, block) in crop_blocks.iter().enumerate() {
        let up_to_stroke = block.split('S').next().unwrap_or("");
        let moves = up_to_stroke
            .split_whitespace()
            .filter(|&tok| tok == "m")
            .count();
        let lines = up_to_stroke
            .split_whitespace()
            .filter(|&tok| tok == "l")
            .count();
        assert_eq!(
            moves,
            8,
            "page {} expected 8 crop mark moves in: {up_to_stroke}",
            idx + 1
        );
        assert_eq!(
            lines,
            8,
            "page {} expected 8 crop mark lines in: {up_to_stroke}",
            idx + 1
        );
    }
    // Raster crop marks sanity check.
    let raster_streams = pdf::page_content_streams(&raster.rendered.bytes).unwrap();
    assert_eq!(raster_streams[0].matches(" l S\n").count(), 8);
    assert_eq!(raster_streams[1].matches(" l S\n").count(), 8);
}

#[test]
fn separate_projects_never_share_private_fonts_and_limits_apply_to_vector_mode() {
    let tmp = tempfile::tempdir().unwrap();
    let workspace = Workspace::open_or_create(tmp.path()).unwrap();

    // Project A uses Inter (from examples/fonts); Project B uses Montserrat.
    let dir_a = workspace
        .create_project_dir(&ProjectId::new("proj-a").unwrap())
        .unwrap();
    let mut doc_a = Document::new(&mut SequentialIdSource::new(), 300.0, 120.0);
    doc_a
        .layers
        .push(text_layer("layer_a", "Only Inter", "Inter", 30.0));
    assemblash_core::storage::save(&doc_a, &dir_a).unwrap();

    let dir_b = workspace
        .create_project_dir(&ProjectId::new("proj-b").unwrap())
        .unwrap();
    let mut doc_b = Document::new(&mut SequentialIdSource::new(), 300.0, 120.0);
    doc_b
        .layers
        .push(text_layer("layer_b", "Only Montserrat", "Montserrat", 30.0));
    assemblash_core::storage::save(&doc_b, &dir_b).unwrap();

    let inter_only =
        LoadedFonts::from_files([example_fonts_dir().join("Inter-Regular.ttf")]).unwrap();
    let hrefs_a = assemblash_renderer::data_uris(&doc_a, &dir_a).unwrap();
    let hrefs_b = assemblash_renderer::data_uris(&doc_b, &dir_b).unwrap();

    let settings = vector_settings(false);
    let out_a = assemblash_server::render::export_into_project_as(
        &doc_a,
        &dir_a,
        &inter_only,
        &hrefs_a,
        1.0,
        Some("only-a"),
        settings,
    )
    .unwrap();
    let bytes_a = std::fs::read(dir_a.join(&out_a.path)).unwrap();
    assert_eq!(count_subslice(&bytes_a, b"/FontFile2"), 1);

    // Exporting Project B with only Project A's loaded fonts must fail with missingFont.
    let err = assemblash_server::render::export_into_project_as(
        &doc_b,
        &dir_b,
        &inter_only,
        &hrefs_b,
        1.0,
        Some("fail-b"),
        settings,
    )
    .unwrap_err();
    assert_eq!(err.code(), "missingFont");
    assert!(!dir_b.join("exports/fail-b.pdf").exists());

    // The page limit applies before loading any page in vector mode. The
    // raster pixel budget is checked below, for the raster route.
    let tiny = Document::new(&mut SequentialIdSource::new(), 100.0, 100.0);
    let too_many: Vec<PageSource> = (0..=MAX_PDF_PAGES)
        .map(|i| PageSource {
            page: None,
            project: format!("p{i}"),
            document: tiny.clone(),
            directory: tmp.path().to_path_buf(),
        })
        .collect();
    let loaded = std::sync::atomic::AtomicBool::new(false);
    let err = render_page_sources::<_, assemblash_server::ApiError>(
        &too_many,
        |_| {
            loaded.store(true, std::sync::atomic::Ordering::SeqCst);
            unreachable!("must fail before loading")
        },
        1.0,
        settings,
    )
    .unwrap_err();
    assert_eq!(err.code(), PDF_PAGE_LIMIT_EXCEEDED);
    assert!(!loaded.load(std::sync::atomic::Ordering::SeqCst));

    let huge = Document::new(&mut SequentialIdSource::new(), 10_000.0, 10_000.0);
    let too_many_pixels: Vec<PageSource> = (0..5)
        .map(|i| PageSource {
            page: None,
            project: format!("big{i}"),
            document: huge.clone(),
            directory: tmp.path().to_path_buf(),
        })
        .collect();
    let err = render_page_sources::<_, assemblash_server::ApiError>(
        &too_many_pixels,
        |_| {
            loaded.store(true, std::sync::atomic::Ordering::SeqCst);
            unreachable!("must fail before loading")
        },
        1.0,
        raster_settings(false),
    )
    .unwrap_err();
    assert_eq!(err.code(), PDF_PIXEL_LIMIT_EXCEEDED);
    assert!(!loaded.load(std::sync::atomic::Ordering::SeqCst));
}

/// A vector PDF never renders a page at `scale`, so the raster pixel budget
/// at `scale` must not refuse it. The total of its raster fallbacks has its
/// own limit, which gives the same code.
#[test]
fn vector_page_sets_are_not_checked_against_the_raster_pixel_budget() {
    let huge = Document::new(&mut SequentialIdSource::new(), 10_000.0, 10_000.0);
    let pages: Vec<Document> = (0..5).map(|_| huge.clone()).collect();

    // 5 pages of 100 Mpx are above the raster budget at scale 1, and more so
    // at scale 4.
    for scale in [1.0, 4.0] {
        let err = check_pdf_limits_for(pages.iter(), scale, raster_settings(false)).unwrap_err();
        assert_eq!(err.code(), PDF_PIXEL_LIMIT_EXCEEDED);
        check_pdf_limits_for(pages.iter(), scale, vector_settings(false))
            .expect("a vector PDF must not be refused with `use a smaller scale`");
    }

    // The page count limit still applies to a vector PDF.
    let tiny = Document::new(&mut SequentialIdSource::new(), 100.0, 100.0);
    let too_many: Vec<Document> = (0..=MAX_PDF_PAGES).map(|_| tiny.clone()).collect();
    let err = check_pdf_limits_for(too_many.iter(), 1.0, vector_settings(false)).unwrap_err();
    assert_eq!(err.code(), PDF_PAGE_LIMIT_EXCEEDED);
}

/// The fallback pixel limit of the writer reaches the caller as the existing
/// `pdfPixelLimitExceeded` refusal, with the pixel counts as details.
#[test]
fn a_fallback_pixel_overrun_is_the_pdf_pixel_limit_refusal() {
    let error =
        assemblash_server::ApiError::from(assemblash_export::EncodeError::FallbackPixelLimit {
            pixels: 450_000_000,
            limit: 400_000_000,
        });
    assert_eq!(error.code(), PDF_PIXEL_LIMIT_EXCEEDED);
}

#[test]
fn three_ten_and_print_example_sets_are_deterministic_and_share_font_subsets() {
    let root = repo_root();
    let examples = root.join("examples");
    let font_paths = font_files_in(&example_fonts_dir()).unwrap();
    let cycle = ["readme-capabilities", "readme-hero", "readme-pipeline"];

    let load_example = |name: &str, project_label: &str, bleed_px: Option<f64>| -> PageSource {
        let dir = examples.join(name);
        let mut doc = Session::open_read_only(&dir).unwrap().document().clone();
        if let Some(bleed) = bleed_px {
            doc.canvas.bleed = Some(Insets {
                top: bleed,
                right: bleed,
                bottom: bleed,
                left: bleed,
                extra: Extras::new(),
            });
        }
        PageSource {
            page: None,
            project: project_label.to_owned(),
            document: doc,
            directory: dir,
        }
    };

    // Three-page reference set.
    let three_sources: Vec<PageSource> = cycle
        .iter()
        .map(|name| load_example(name, name, None))
        .collect();
    let three_a = render_page_sources(
        &three_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        vector_settings(false),
    )
    .unwrap();
    let three_b = render_page_sources(
        &three_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        vector_settings(false),
    )
    .unwrap();
    assert_eq!(three_a.rendered.bytes, three_b.rendered.bytes);
    assert_eq!(three_a.warnings, three_b.warnings);
    assert_eq!(
        extract_boxes(&three_a.rendered.bytes, "/MediaBox"),
        vec![
            [0.0, 0.0, 1200.0, 606.0],
            [0.0, 0.0, 1200.0, 560.0],
            [0.0, 0.0, 1200.0, 309.0],
        ]
    );
    // 3 used fonts across the 3 pages (JetBrainsMono is unused and not embedded).
    assert_eq!(count_subslice(&three_a.rendered.bytes, b"/FontFile2"), 3);
    // Expected filter fallbacks on readme-capabilities and readme-pipeline, none on readme-hero.
    let three_fb_projects: Vec<_> = three_a
        .warnings
        .iter()
        .filter(|w| w.code == PDF_VECTOR_FALLBACK)
        .filter_map(|w| w.project.as_deref())
        .collect();
    assert!(!three_fb_projects.is_empty());
    assert!(!three_fb_projects.contains(&"readme-hero"));

    // Ten-page reference set (same 3-project cycle).
    let ten_sources: Vec<PageSource> = (0..10)
        .map(|idx| {
            let name = cycle[idx % 3];
            load_example(name, &format!("ten-{:02}-{name}", idx + 1), None)
        })
        .collect();
    let ten_a = render_page_sources(
        &ten_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        vector_settings(false),
    )
    .unwrap();
    let ten_b = render_page_sources(
        &ten_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        vector_settings(false),
    )
    .unwrap();
    assert_eq!(ten_a.rendered.bytes, ten_b.rendered.bytes);
    assert_eq!(extract_boxes(&ten_a.rendered.bytes, "/MediaBox").len(), 10);
    // Still only 3 font subsets across all 10 pages!
    assert_eq!(count_subslice(&ten_a.rendered.bytes, b"/FontFile2"), 3);

    // Three-print reference set (12 px bleed + --print), compared against raster boxes.
    let print_sources: Vec<PageSource> = cycle
        .iter()
        .map(|name| load_example(name, &format!("print-{name}"), Some(12.0)))
        .collect();
    let print_vec = render_page_sources(
        &print_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        vector_settings(true),
    )
    .unwrap();
    let print_ras = render_page_sources(
        &print_sources,
        |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
        1.0,
        raster_settings(true),
    )
    .unwrap();
    for key in ["/MediaBox", "/BleedBox", "/TrimBox"] {
        assert_eq!(
            extract_boxes(&print_vec.rendered.bytes, key),
            extract_boxes(&print_ras.rendered.bytes, key),
            "three-print {key} must match raster PDF"
        );
    }
    assert_eq!(
        extract_boxes(&print_vec.rendered.bytes, "/MediaBox")[0],
        [0.0, 0.0, 1260.0, 666.0]
    );
    assert_eq!(
        extract_boxes(&print_vec.rendered.bytes, "/BleedBox")[0],
        [18.0, 18.0, 1242.0, 648.0]
    );
    assert_eq!(
        extract_boxes(&print_vec.rendered.bytes, "/TrimBox")[0],
        [30.0, 30.0, 1230.0, 636.0]
    );
    assert_eq!(count_subslice(&print_vec.rendered.bytes, b"/FontFile2"), 3);
}

#[test]
fn physical_page_sizes_fit_portrait_landscape_mixed_and_bleed_in_both_modes() {
    let tmp = tempfile::tempdir().unwrap();
    let workspace = Workspace::open_or_create(tmp.path()).unwrap();

    // Portrait canvas (2480 x 3508 — Print A4 preset dimensions; must NOT infer A4 under `canvas`).
    let portrait_dir = make_text_project(
        &workspace, "portrait", 2480.0, 3508.0, "#ffffff", "Portrait", false,
    );
    // Landscape wide banner (1200 x 500 — different aspect ratio from A4/A3/Letter -> needs padding).
    let landscape_dir = make_text_project(
        &workspace,
        "landscape",
        1200.0,
        500.0,
        "#f0f9ff",
        "Landscape",
        false,
    );
    // Portrait with 36 px uniform bleed.
    let print_dir = make_text_project(
        &workspace, "a4print", 1000.0, 1500.0, "#ffffff", "Print A4", false,
    );
    let mut print_doc = Session::open_read_only(&print_dir)
        .unwrap()
        .document()
        .clone();
    print_doc.canvas.bleed = Some(Insets {
        top: 36.0,
        right: 36.0,
        bottom: 36.0,
        left: 36.0,
        extra: Extras::new(),
    });
    assemblash_core::storage::save(&print_doc, &print_dir).unwrap();

    let sets_dir = workspace.page_sets_dir();
    std::fs::create_dir_all(&sets_dir).unwrap();
    std::fs::write(
        sets_dir.join("mixed.json"),
        r#"{"pages":[{"project":"portrait"},{"project":"landscape"}]}"#,
    )
    .unwrap();

    let font_paths = font_files_in(&test_fonts_dir()).unwrap();
    let fonts = LoadedFonts::from_files(&font_paths).unwrap();
    let portrait_doc = Session::open_read_only(&portrait_dir)
        .unwrap()
        .document()
        .clone();
    let portrait_hrefs = assemblash_renderer::data_uris(&portrait_doc, &portrait_dir).unwrap();
    let landscape_doc = Session::open_read_only(&landscape_dir)
        .unwrap()
        .document()
        .clone();
    let landscape_hrefs = assemblash_renderer::data_uris(&landscape_doc, &landscape_dir).unwrap();
    let print_hrefs = assemblash_renderer::data_uris(&print_doc, &print_dir).unwrap();

    // Omitted pageSize and explicit `canvas` keep 2480 x 3508 pt (never infer A4)
    // and produce identical raster bytes.
    let raster_default = ExportSettings::from_request(Some("pdf"), None, None).unwrap();
    let raster_canvas = ExportSettings::from_request_with_pdf(
        Some("pdf"),
        None,
        None,
        Some("raster"),
        Some("canvas"),
    )
    .unwrap();
    let (r_def, _) = encode_document_with_warnings(
        &portrait_doc,
        &fonts,
        &portrait_hrefs,
        0.25,
        raster_default,
        &assemblash_renderer::raster::PngMetadata::for_document(&portrait_doc),
    )
    .unwrap();
    let (r_can, _) = encode_document_with_warnings(
        &portrait_doc,
        &fonts,
        &portrait_hrefs,
        0.25,
        raster_canvas,
        &assemblash_renderer::raster::PngMetadata::for_document(&portrait_doc),
    )
    .unwrap();
    assert_eq!(r_def.bytes, r_can.bytes);
    assert_eq!(
        extract_boxes(&r_def.bytes, "/MediaBox"),
        vec![[0.0, 0.0, 2480.0, 3508.0]]
    );

    // Check A4, A3 and Letter nominal trim sizes within 0.1 mm in both raster and vector modes,
    // for both portrait and landscape canvases.
    let expectations = [
        (PageSize::A4, 210.0, 297.0),
        (PageSize::A3, 297.0, 420.0),
        (PageSize::Letter, 215.9, 279.4),
    ];
    for (size, short_mm, long_mm) in expectations {
        for mode in [PdfMode::Raster, PdfMode::Vector] {
            let settings = ExportSettings::from_request(Some("pdf"), None, None)
                .unwrap()
                .with_pdf_mode(mode)
                .with_page_size(size);

            // Mixed portrait + landscape page set.
            let sources = sources_for_request(&workspace, "mixed", settings);
            let out = render_page_sources(
                &sources,
                |page| Ok::<_, assemblash_server::ApiError>(load_page_assets(page, &font_paths)),
                0.25,
                settings,
            )
            .unwrap();
            let boxes = extract_boxes(&out.rendered.bytes, "/MediaBox");
            assert_eq!(boxes.len(), 2, "{size:?} {mode:?}");

            // Page 1 (portrait): short_mm x long_mm within 0.1 mm.
            let p1_w_mm = (boxes[0][2] - boxes[0][0]) / POINTS_PER_MM;
            let p1_h_mm = (boxes[0][3] - boxes[0][1]) / POINTS_PER_MM;
            assert!(
                (p1_w_mm - short_mm).abs() < 0.1 && (p1_h_mm - long_mm).abs() < 0.1,
                "{size:?} {mode:?} portrait: got {p1_w_mm:.3}x{p1_h_mm:.3} mm"
            );

            // Page 2 (landscape): long_mm x short_mm within 0.1 mm.
            let p2_w_mm = (boxes[1][2] - boxes[1][0]) / POINTS_PER_MM;
            let p2_h_mm = (boxes[1][3] - boxes[1][1]) / POINTS_PER_MM;
            assert!(
                (p2_w_mm - long_mm).abs() < 0.1 && (p2_h_mm - short_mm).abs() < 0.1,
                "{size:?} {mode:?} landscape: got {p2_w_mm:.3}x{p2_h_mm:.3} mm"
            );

            // Landscape wide banner (2.4:1) on physical paper needs white padding (never cropped/stretched).
            if mode == PdfMode::Raster {
                let streams = pdf::page_content_streams(&out.rendered.bytes).unwrap();
                assert!(
                    streams[1].contains("q 1 g 0 0 "),
                    "{size:?} raster landscape expected white padding in: {}",
                    streams[1]
                );
            }
        }
    }

    // Changing raster resolution (scale 0.5 vs 1.0) changes image pixels but keeps exact trim & placement.
    let raster_a4 = ExportSettings::from_request(Some("pdf"), None, None)
        .unwrap()
        .with_page_size(PageSize::A4);
    let (scale_half, _) = encode_document_with_warnings(
        &landscape_doc,
        &fonts,
        &landscape_hrefs,
        0.5,
        raster_a4,
        &assemblash_renderer::raster::PngMetadata::for_document(&landscape_doc),
    )
    .unwrap();
    let (scale_one, _) = encode_document_with_warnings(
        &landscape_doc,
        &fonts,
        &landscape_hrefs,
        1.0,
        raster_a4,
        &assemblash_renderer::raster::PngMetadata::for_document(&landscape_doc),
    )
    .unwrap();
    assert_eq!(scale_half.width * 2, scale_one.width);
    assert_eq!(scale_half.height * 2, scale_one.height);
    assert_eq!(
        extract_boxes(&scale_half.bytes, "/MediaBox"),
        extract_boxes(&scale_one.bytes, "/MediaBox")
    );
    assert_eq!(
        pdf::page_content_streams(&scale_half.bytes).unwrap(),
        pdf::page_content_streams(&scale_one.bytes).unwrap()
    );

    // Physical A4 with print bleed: bleed scales with artwork scale, mark zone stays 18 pt,
    // trim box stays 210 x 297 mm within 0.1 mm, and raster & vector boxes agree!
    for mode in [PdfMode::Raster, PdfMode::Vector] {
        let settings = ExportSettings::from_request(Some("pdf"), None, Some(true))
            .unwrap()
            .with_pdf_mode(mode)
            .with_page_size(PageSize::A4);
        let (out, _) = encode_document_with_warnings(
            &print_doc,
            &fonts,
            &print_hrefs,
            0.5,
            settings,
            &assemblash_renderer::raster::PngMetadata::for_document(&print_doc),
        )
        .unwrap();
        let media = extract_boxes(&out.bytes, "/MediaBox")[0];
        let bleed = extract_boxes(&out.bytes, "/BleedBox")[0];
        let trim = extract_boxes(&out.bytes, "/TrimBox")[0];

        // Trim box measures A4 (210 x 297 mm) within 0.1 mm.
        let trim_w_mm = (trim[2] - trim[0]) / POINTS_PER_MM;
        let trim_h_mm = (trim[3] - trim[1]) / POINTS_PER_MM;
        assert!(
            (trim_w_mm - 210.0).abs() < 0.1 && (trim_h_mm - 297.0).abs() < 0.1,
            "{mode:?} A4 print trim: {trim_w_mm:.3}x{trim_h_mm:.3} mm"
        );
        // Mark zone stays 18 pt on every side.
        assert!((bleed[0] - 18.0).abs() < 0.01);
        assert!((bleed[1] - 18.0).abs() < 0.01);
        assert!((media[2] - bleed[2] - 18.0).abs() < 0.01);
        assert!((media[3] - bleed[3] - 18.0).abs() < 0.01);

        // Bleed is 36 px * artwork_scale(1000x1500 -> A4).
        let expected_bleed = f64::from(36.0 * PageSize::A4.artwork_scale(1000.0, 1500.0));
        let actual_left_bleed = trim[0] - bleed[0];
        assert!(
            (actual_left_bleed - expected_bleed).abs() < 0.05,
            "{mode:?} bleed {actual_left_bleed} != expected {expected_bleed}"
        );
    }
}

#[test]
fn pdf_mode_and_page_size_validation_refuses_invalid_requests_with_typed_codes() {
    let err = ExportSettings::from_request_with_pdf(Some("pdf"), None, None, Some("hybrid"), None)
        .unwrap_err();
    assert_eq!(err.code(), "pdfModeNotSupported");

    let err = ExportSettings::from_request_with_pdf(Some("png"), None, None, Some("vector"), None)
        .unwrap_err();
    assert_eq!(err.code(), PDF_MODE_NEEDS_PDF);

    // Even `pdfMode: "raster"` without PDF is refused (D51).
    let err =
        ExportSettings::from_request_with_pdf(None, None, None, Some("raster"), None).unwrap_err();
    assert_eq!(err.code(), PDF_MODE_NEEDS_PDF);

    let err = ExportSettings::from_request_with_pdf(Some("pdf"), None, None, None, Some("a5"))
        .unwrap_err();
    assert_eq!(err.code(), "pageSizeNotSupported");

    let err = ExportSettings::from_request_with_pdf(Some("png"), None, None, None, Some("a4"))
        .unwrap_err();
    assert_eq!(err.code(), PAGE_SIZE_NEEDS_PDF);

    let err =
        ExportSettings::from_request_with_pdf(None, None, None, None, Some("canvas")).unwrap_err();
    assert_eq!(err.code(), PAGE_SIZE_NEEDS_PDF);
}
