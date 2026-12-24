//! SVG to PNG.
//!
//! Rasterization is where determinism is won or lost, so two things are
//! deliberate:
//!
//! * **Fonts come from files the caller names.** No system font lookup, ever.
//!   The same document plus the same font files must produce the same pixels
//!   on every machine (NFR-1); a machine-dependent font list would silently
//!   break that.
//! * **The clock is an argument.** Export metadata can carry a timestamp
//!   (FR-11), but the renderer never reads a clock itself — otherwise two
//!   runs of the same document could never be byte-compared.

use std::path::{Path, PathBuf};
use std::sync::Arc;

use resvg::tiny_skia;
use resvg::usvg;

use crate::error::RenderError;
use crate::fonts::FontSet;

mod region_plan;

pub use region_plan::REGION_RENDER_MAX_SIDE;

/// Font files available to a rasterization, and the families they provide.
#[derive(Debug, Clone)]
pub struct LoadedFonts {
    database: Arc<usvg::fontdb::Database>,
    families: FontSet,
}

impl LoadedFonts {
    /// Loads fonts from explicit files.
    ///
    /// Directories are not scanned and the system font list is never
    /// consulted: what is listed here is exactly what a render may use.
    pub fn from_files<I, P>(paths: I) -> Result<Self, RenderError>
    where
        I: IntoIterator<Item = P>,
        P: AsRef<Path>,
    {
        let mut database = usvg::fontdb::Database::new();
        for path in paths {
            let path = path.as_ref();
            let data = std::fs::read(path).map_err(|source| RenderError::FontFile {
                path: path.to_path_buf(),
                source,
            })?;
            database.load_font_data(data);
        }
        Ok(Self::from_database(database))
    }

    /// Loads fonts already held in memory — for embedded fonts, or a caller
    /// that has its own cache.
    pub fn from_bytes<I>(fonts: I) -> Self
    where
        I: IntoIterator<Item = Vec<u8>>,
    {
        let mut database = usvg::fontdb::Database::new();
        for data in fonts {
            database.load_font_data(data);
        }
        Self::from_database(database)
    }

    fn from_database(database: usvg::fontdb::Database) -> Self {
        // Measured here, once, so `doc_to_svg` can stay a pure function of the
        // document and the font set. A face whose metrics cannot be read still
        // contributes its family name: the family exists, so a document naming
        // it is not "missing font", and the baseline falls back rather than
        // the whole render failing.
        let mut faces = Vec::new();
        let mut face_data = std::collections::BTreeMap::new();
        for face in database.faces() {
            let (metrics, advances) = database
                .with_face_data(face.id, |data, index| {
                    (
                        crate::fonts::read_metrics(data, index),
                        crate::fonts::read_advances(data, index),
                    )
                })
                .unwrap_or((None, None));
            let data = database.with_face_data(face.id, |bytes, index| {
                Arc::new(crate::fonts::FontFaceData::new(bytes.to_vec(), index))
            });
            // The weight and style come from the face's own name tables, the
            // same place fontdb matches from — so what the membership check
            // sees is exactly what the rasterizer would use.
            let weight = face.weight.0;
            let italic = matches!(
                face.style,
                usvg::fontdb::Style::Italic | usvg::fontdb::Style::Oblique
            );
            for (name, _) in &face.families {
                faces.push((name.clone(), metrics, advances.clone(), weight, italic));
                if let Some(data) = &data {
                    // Exact weight/style are required. Within that key, match the pinned
                    // normal-stretch and Italic-before-Oblique preferences. First ties win.
                    let width = face.stretch.to_number();
                    let stretch = if width <= 5 { 5 - width } else { 100 + width };
                    let preference = u16::from(face.style == usvg::fontdb::Style::Oblique);
                    let rank = (stretch, preference);
                    let key = (name.clone(), weight, italic);
                    let entry = face_data
                        .entry(key)
                        .or_insert_with(|| (rank, data.clone(), metrics, advances.clone()));
                    if rank < entry.0 {
                        *entry = (rank, data.clone(), metrics, advances.clone());
                    }
                }
            }
        }
        let mut families = FontSet::measured_with_advances(faces);
        for ((family, weight, italic), (_, data, metrics, advances)) in face_data {
            families.set_exact_face(family, weight, italic, data, metrics, advances);
        }
        let database = Arc::new(database);
        families.set_database(database.clone());
        Self { database, families }
    }

    /// The families these files provide, for checking a document before it is
    /// rendered.
    pub fn font_set(&self) -> &FontSet {
        &self.families
    }

    /// Whether no font was loaded.
    pub fn is_empty(&self) -> bool {
        self.database.is_empty()
    }
}

/// Provenance written into an exported PNG (FR-11).
///
/// `created` is optional and excluded from any byte comparison of two renders:
/// it is the one field that is expected to differ between runs.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct PngMetadata {
    /// Id of the document rendered.
    pub document_id: String,
    /// Schema version of that document.
    pub schema_version: u32,
    /// Version of the renderer that produced the image.
    pub renderer_version: String,
    /// When it was rendered, if the caller wants it recorded.
    pub created: Option<String>,
}

impl PngMetadata {
    /// Metadata for a document, without a timestamp.
    pub fn for_document(document: &assemblash_core::Document) -> Self {
        Self {
            document_id: document.id.to_string(),
            schema_version: document.schema_version,
            renderer_version: crate::RENDERER_VERSION.to_owned(),
            created: None,
        }
    }

    /// The same metadata with a timestamp recorded.
    pub fn created_at(mut self, timestamp: impl Into<String>) -> Self {
        self.created = Some(timestamp.into());
        self
    }
}

/// Keyword prefix of the PNG text chunks this renderer writes.
pub const METADATA_PREFIX: &str = "assemblash";

/// A parsed SVG, kept so that one parse serves many rasterizations.
///
/// Parsing is the part of a render that does not depend on the scale or on
/// the region: it reads the SVG text and decodes every embedded image out of
/// its data URI. A caller that renders one document many times (the editor,
/// when a person zooms and pans) parses once with [`svg_to_tree`] or
/// [`document_to_tree`] and rasterizes with [`tree_to_pixmap`] or
/// [`tree_region_to_pixmap`]. The pixels are the ones [`svg_to_pixmap`]
/// gives, because [`svg_to_pixmap`] is exactly these two steps.
#[derive(Debug, Clone)]
pub struct RenderTree {
    tree: usvg::Tree,
    source_bytes: usize,
    /// Whether the rasterizer draws a group of this tree into an image of its
    /// own. Only such a tree needs the check that a region render makes.
    layered: bool,
}

// A tree is shared between the threads that render from it. This fails to
// compile if a dependency update makes the parsed tree thread-bound.
const _: () = {
    const fn assert_send_sync<T: Send + Sync>() {}
    assert_send_sync::<RenderTree>();
};

impl RenderTree {
    /// The width of the canvas, in document units.
    pub fn width(&self) -> f32 {
        self.tree.size().width()
    }

    /// The height of the canvas, in document units.
    pub fn height(&self) -> f32 {
        self.tree.size().height()
    }

    /// The parsed `usvg` tree, for consumers such as the vector PDF writer.
    pub fn usvg_tree(&self) -> &usvg::Tree {
        &self.tree
    }

    /// The length in bytes of the SVG text this tree was parsed from.
    ///
    /// An estimate of the memory the tree holds: the embedded images are the
    /// bulk of both. A cache uses it to bound what it keeps.
    pub fn source_bytes(&self) -> usize {
        self.source_bytes
    }

    /// The pixel size of the whole canvas at a scale.
    fn pixel_size(&self, scale: f32) -> (u32, u32) {
        let size = self.tree.size();
        let width = (f64::from(size.width()) * f64::from(scale)).round() as u32;
        let height = (f64::from(size.height()) * f64::from(scale)).round() as u32;
        (width, height)
    }
}

/// A rectangle of the canvas, in document units.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Region {
    /// The left edge.
    pub x: f64,
    /// The top edge.
    pub y: f64,
    /// The width. Positive.
    pub width: f64,
    /// The height. Positive.
    pub height: f64,
}

impl Region {
    /// The pixel size of this region at a scale: `round(width × scale)` by
    /// `round(height × scale)`.
    pub fn pixel_size(&self, scale: f32) -> (u32, u32) {
        let width = (self.width * f64::from(scale)).round() as u32;
        let height = (self.height * f64::from(scale)).round() as u32;
        (width, height)
    }

    fn is_valid(&self) -> bool {
        self.x.is_finite()
            && self.y.is_finite()
            && self.width.is_finite()
            && self.height.is_finite()
            && self.width > 0.0
            && self.height > 0.0
    }
}

fn check_scale(scale: f32) -> Result<(), RenderError> {
    if !scale.is_finite() || scale <= 0.0 {
        return Err(RenderError::InvalidScale(scale));
    }
    Ok(())
}

/// Parses an SVG string for rasterization.
pub fn svg_to_tree(svg: &str, fonts: &LoadedFonts) -> Result<RenderTree, RenderError> {
    let options = usvg::Options {
        fontdb: Arc::clone(&fonts.database),
        ..usvg::Options::default()
    };

    let tree = usvg::Tree::from_str(svg, &options)
        .map_err(|source| RenderError::MalformedSvg(source.to_string()))?;

    let layered = region_plan::has_layers(&tree);
    Ok(RenderTree {
        tree,
        source_bytes: svg.len(),
        layered,
    })
}

/// Renders a document to SVG and parses it for rasterization.
///
/// The first half of [`document_to_png`]: the same SVG, parsed the same way.
pub fn document_to_tree(
    document: &assemblash_core::Document,
    fonts: &LoadedFonts,
    assets: &crate::svg::AssetHrefs,
) -> Result<RenderTree, RenderError> {
    let svg = crate::svg::doc_to_svg(document, fonts.font_set(), assets)?;
    svg_to_tree(&svg, fonts)
}

/// The pixel size of [`tree_to_pixmap`], or its refusal of the scale or of
/// the size. Nothing is drawn, and no memory is taken for the image.
pub fn check_canvas_render(tree: &RenderTree, scale: f32) -> Result<(u32, u32), RenderError> {
    check_scale(scale)?;
    let (width, height) = tree.pixel_size(scale);
    // The one size limit of `tiny_skia::Pixmap::new`: a row of four bytes for
    // each pixel fits in an `i32`.
    if width > i32::MAX as u32 / 4 {
        return Err(RenderError::CanvasTooLarge { width, height });
    }
    Ok((width, height))
}

/// Rasterizes the whole canvas of a parsed SVG.
///
/// `scale` multiplies the SVG's own size — 2.0 renders a 1000×500 document at
/// 2000×1000.
pub fn tree_to_pixmap(tree: &RenderTree, scale: f32) -> Result<tiny_skia::Pixmap, RenderError> {
    let (width, height) = check_canvas_render(tree, scale)?;

    let mut pixmap = tiny_skia::Pixmap::new(width.max(1), height.max(1))
        .ok_or(RenderError::CanvasTooLarge { width, height })?;

    resvg::render(
        &tree.tree,
        tiny_skia::Transform::from_scale(scale, scale),
        &mut pixmap.as_mut(),
    );

    Ok(pixmap)
}

/// Rasterizes one region of a parsed SVG.
///
/// The image is [`Region::pixel_size`] pixels. It shows what the same
/// rectangle of [`tree_to_pixmap`] at this scale shows: the canvas is scaled,
/// then moved so the corner of the region is the corner of the image.
///
/// When `x × scale` and `y × scale` are whole numbers the move is a whole
/// number of pixels, and the region lines up with the pixel grid of the full
/// render.
///
/// # Memory
///
/// The image of the region is not the only allocation. The rasterizer draws
/// each group that has an opacity, a blend mode, a clip, a mask, or a filter
/// into an image of its own. That image can be 5 times as wide and 5 times as
/// high as the image the render draws into: 25 times its bytes, for each
/// such group that is inside another one. A filter adds some copies of the
/// image of its group.
///
/// # Padding
///
/// The rasterizer cuts the image of each such group to that 5 by 5 window. In
/// a small region the cut can remove pixels that a blur or a shadow reads, or
/// a whole group that is inside two others. This function checks the tree for
/// that. If the cut changes the region, the render draws into a larger image
/// and this function copies the region out of it. The larger image has a
/// maximum side of [`REGION_RENDER_MAX_SIDE`] pixels.
///
/// If no image inside that limit gives the right pixels, the answer is
/// [`RenderError::RegionRenderTooLarge`]. The answer is never an image with
/// pixels that the cut changed. A tree with no such group has no check and no
/// padding.
pub fn tree_region_to_pixmap(
    tree: &RenderTree,
    region: Region,
    scale: f32,
) -> Result<tiny_skia::Pixmap, RenderError> {
    let PlannedRegion { plan, size, start } = plan_region(tree, region, scale)?;
    let (width, height) = size;

    let mut pixmap = tiny_skia::Pixmap::new(plan.width, plan.height)
        .ok_or(RenderError::CanvasTooLarge { width, height })?;

    resvg::render(
        &tree.tree,
        region_plan::transform(scale, start, plan.left, plan.top),
        &mut pixmap.as_mut(),
    );

    if plan == region_plan::RegionPlan::exact(size) {
        return Ok(pixmap);
    }
    // Whole pixels are copied, so the region has the pixels the larger image
    // has, bit for bit.
    i32::try_from(plan.left)
        .ok()
        .zip(i32::try_from(plan.top).ok())
        .and_then(|(left, top)| tiny_skia::IntRect::from_xywh(left, top, width, height))
        .and_then(|rect| pixmap.clone_rect(rect))
        .filter(|cut| (cut.width(), cut.height()) == size)
        .ok_or(RenderError::CanvasTooLarge { width, height })
}

/// The size, in pixels, of the image that [`tree_region_to_pixmap`] draws
/// into for a region. It is the size of the region when the render needs no
/// padding. For tests and for measurements.
#[doc(hidden)]
pub fn region_render_size(
    tree: &RenderTree,
    region: Region,
    scale: f32,
) -> Result<(u32, u32), RenderError> {
    let planned = plan_region(tree, region, scale)?;
    Ok((planned.plan.width, planned.plan.height))
}

/// A region request that is checked, and the image its render draws into.
struct PlannedRegion {
    plan: region_plan::RegionPlan,
    /// The size of the region in pixels.
    size: (u32, u32),
    /// The corner of the region in pixels of the full render.
    start: (f64, f64),
}

/// Checks a region request and finds the image its render draws into.
fn plan_region(
    tree: &RenderTree,
    region: Region,
    scale: f32,
) -> Result<PlannedRegion, RenderError> {
    check_scale(scale)?;
    if !region.is_valid() {
        return Err(RenderError::InvalidRegion {
            x: region.x,
            y: region.y,
            width: region.width,
            height: region.height,
        });
    }

    let (width, height) = region.pixel_size(scale);
    let size = (width.max(1), height.max(1));
    let start = (region.x * f64::from(scale), region.y * f64::from(scale));
    let plan = if tree.layered {
        region_plan::plan(&tree.tree, scale, start, size, tree.pixel_size(scale)).ok_or(
            RenderError::RegionRenderTooLarge {
                limit: REGION_RENDER_MAX_SIDE,
            },
        )?
    } else {
        region_plan::RegionPlan::exact(size)
    };
    Ok(PlannedRegion { plan, size, start })
}

/// Rasterizes an SVG string.
///
/// `scale` multiplies the SVG's own size — 2.0 renders a 1000×500 document at
/// 2000×1000.
pub fn svg_to_pixmap(
    svg: &str,
    fonts: &LoadedFonts,
    scale: f32,
) -> Result<tiny_skia::Pixmap, RenderError> {
    // Checked before the parse, as it always was: a bad scale is reported
    // even when the SVG is also malformed.
    check_scale(scale)?;
    let tree = svg_to_tree(svg, fonts)?;
    tree_to_pixmap(&tree, scale)
}

/// Gives the straight-alpha RGBA pixels of a rasterized canvas.
///
/// These are exactly the pixels that [`pixmap_to_png`] stores in the PNG.
/// The other export encoders (JPEG, WebP, PDF) start from these bytes, so
/// every format shows the same image.
pub fn pixmap_to_rgba(pixmap: &tiny_skia::Pixmap) -> Vec<u8> {
    // tiny-skia stores premultiplied pixels; PNG wants straight alpha.
    let mut rgba = Vec::with_capacity(pixmap.data().len());
    for pixel in pixmap.pixels() {
        let demultiplied = pixel.demultiply();
        rgba.extend_from_slice(&[
            demultiplied.red(),
            demultiplied.green(),
            demultiplied.blue(),
            demultiplied.alpha(),
        ]);
    }
    rgba
}

/// Encodes a rasterized canvas as a PNG carrying its provenance.
pub fn pixmap_to_png(
    pixmap: &tiny_skia::Pixmap,
    metadata: &PngMetadata,
) -> Result<Vec<u8>, RenderError> {
    encode_png(pixmap, metadata, None)
}

/// Encodes a rasterized canvas as a PNG, fast.
///
/// The pixels and the provenance text chunks are the ones [`pixmap_to_png`]
/// writes. Only the compression differs: a fast DEFLATE and one cheap row
/// filter, so the file is larger and the encode takes a fraction of the time.
/// For an image a person looks at once on a screen. An export uses
/// [`pixmap_to_png`], never this.
pub fn pixmap_to_png_fast(
    pixmap: &tiny_skia::Pixmap,
    metadata: &PngMetadata,
) -> Result<Vec<u8>, RenderError> {
    encode_png(pixmap, metadata, Some(png::Compression::Fastest))
}

/// The one PNG writer. `None` leaves the encoder at its default compression,
/// which is what every export is written with.
fn encode_png(
    pixmap: &tiny_skia::Pixmap,
    metadata: &PngMetadata,
    compression: Option<png::Compression>,
) -> Result<Vec<u8>, RenderError> {
    let rgba = pixmap_to_rgba(pixmap);

    let mut out = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut out, pixmap.width(), pixmap.height());
        encoder.set_color(png::ColorType::Rgba);
        encoder.set_depth(png::BitDepth::Eight);
        if let Some(compression) = compression {
            encoder.set_compression(compression);
        }

        let mut text = vec![
            (
                format!("{METADATA_PREFIX}:documentId"),
                metadata.document_id.clone(),
            ),
            (
                format!("{METADATA_PREFIX}:schemaVersion"),
                metadata.schema_version.to_string(),
            ),
            (
                format!("{METADATA_PREFIX}:renderer"),
                metadata.renderer_version.clone(),
            ),
        ];
        if let Some(created) = &metadata.created {
            text.push((format!("{METADATA_PREFIX}:created"), created.clone()));
        }
        for (keyword, value) in text {
            encoder
                .add_text_chunk(keyword, value)
                .map_err(|source| RenderError::PngEncoding(source.to_string()))?;
        }

        let mut writer = encoder
            .write_header()
            .map_err(|source| RenderError::PngEncoding(source.to_string()))?;
        writer
            .write_image_data(&rgba)
            .map_err(|source| RenderError::PngEncoding(source.to_string()))?;
    }

    Ok(out)
}

/// Renders a document all the way to PNG bytes.
pub fn document_to_png(
    document: &assemblash_core::Document,
    fonts: &LoadedFonts,
    assets: &crate::svg::AssetHrefs,
    scale: f32,
    metadata: &PngMetadata,
) -> Result<Vec<u8>, RenderError> {
    let svg = crate::svg::doc_to_svg(document, fonts.font_set(), assets)?;
    let pixmap = svg_to_pixmap(&svg, fonts, scale)?;
    pixmap_to_png(&pixmap, metadata)
}

/// Reads back the `assemblash:*` text chunks of a PNG.
///
/// Used by tests and by anything that needs to know which document and
/// renderer produced a file.
pub fn read_png_metadata(png_bytes: &[u8]) -> Result<Vec<(String, String)>, RenderError> {
    let decoder = png::Decoder::new(std::io::Cursor::new(png_bytes));
    let reader = decoder
        .read_info()
        .map_err(|source| RenderError::PngEncoding(source.to_string()))?;
    let info = reader.info();
    let mut found: Vec<(String, String)> = info
        .uncompressed_latin1_text
        .iter()
        .map(|chunk| (chunk.keyword.clone(), chunk.text.clone()))
        .chain(
            info.compressed_latin1_text
                .iter()
                .filter_map(|chunk| Some((chunk.keyword.clone(), chunk.get_text().ok()?))),
        )
        .filter(|(keyword, _)| keyword.starts_with(METADATA_PREFIX))
        .collect();
    found.sort();
    Ok(found)
}

/// Convenience for callers holding font paths in a directory listing.
pub fn font_files_in(directory: &Path) -> Result<Vec<PathBuf>, RenderError> {
    let entries = std::fs::read_dir(directory).map_err(|source| RenderError::FontFile {
        path: directory.to_path_buf(),
        source,
    })?;
    let mut paths = Vec::new();
    for entry in entries {
        let entry = entry.map_err(|source| RenderError::FontFile {
            path: directory.to_path_buf(),
            source,
        })?;
        let path = entry.path();
        let is_font = path
            .extension()
            .and_then(|e| e.to_str())
            .map(|e| e.to_ascii_lowercase())
            .is_some_and(|e| matches!(e.as_str(), "ttf" | "otf" | "ttc" | "otc"));
        if is_font {
            paths.push(path);
        }
    }
    // Directory order is not defined; sorting keeps font resolution — and so
    // the pixels — the same on every machine.
    paths.sort();
    Ok(paths)
}
