//! The `assemblash` binary.
//!
//! Scaffolding for the Phase 0 spike: enough commands to build a document,
//! save it, reload it, and export a PNG from a script. It is deliberately
//! thin — the real surfaces are the HTTP API and MCP, over the same operation
//! layer in `assemblash-core`.

use std::path::{Path, PathBuf};
use std::process::ExitCode;

use assemblash_core::document::{
    Clip, Crop, Extras, FontStyle, ImageFit, LayerKind, LineCap, LineJoin, LineMarker, ShapeKind,
    Stroke, TextAlign, Transform, VerticalAlign,
};
use assemblash_core::history::{Actor, ActorKind, EntryKind};
use assemblash_core::ids::UlidIdSource;
use assemblash_core::layout;
use assemblash_core::ops::{
    AlignEdge, Axis, CanvasAnchor, CreateLayer, LayerPosition, NewLayerKind, OpOutcome, Operation,
    SnapTarget, UpdateCanvas,
};
use assemblash_core::session::{self, Session, SessionError};
use assemblash_core::storage::{self, StorageError};
use assemblash_core::workspace::Workspace;
use assemblash_core::{Color, Document};
use assemblash_export::generate::{ChartSpec, ChartType, GeneratedSpec, QrSpec, TableSpec};
use assemblash_renderer::install::{self, HttpFetcher, InstallError, Manifest};
use assemblash_renderer::raster::{font_files_in, LoadedFonts, PngMetadata};
use assemblash_renderer::store::{FontStore, FontStoreError};
use assemblash_renderer::{doc_to_svg, svg_to_pixmap, ExportWarning};
use clap::{Args, Parser, Subcommand, ValueEnum};

mod forward;
mod restart;
use forward::{open_target, Target};

#[derive(Debug, Parser)]
#[command(name = "assemblash", version, about = "Deterministic document engine")]
struct Cli {
    /// What to do. Omitted means friendly mode: create the workspace if it is
    /// not there, serve, and open a browser.
    #[command(subcommand)]
    command: Option<Command>,
    /// Never send a change to a running editor. A project that the editor
    /// has open then fails with `projectLocked`, as before 1.16.0.
    #[arg(long, global = true)]
    no_forward: bool,
    /// The page to read, change or export, in a project with several pages
    /// (ids from `page list`). Without it, a change goes to the page of the
    /// layers it names, or to the root page (the page in `document.json`); a
    /// read and a PNG, JPEG, WebP or SVG export use the root page, or the
    /// first page of the list when the root page was removed; a PDF export
    /// holds every page.
    #[arg(long, global = true, value_name = "PAGE_ID")]
    page: Option<String>,
}

#[derive(Debug, Subcommand)]
// `set` carries one optional flag per layer property and is parsed once, so
// boxing it to shrink the enum would cost a line per field for nothing.
#[allow(clippy::large_enum_variant)]
enum Command {
    /// Changes the canvas without scaling layers.
    #[command(subcommand)]
    Canvas(CanvasCommand),
    /// Creates an empty project directory.
    New {
        /// Directory to create the project in.
        project: PathBuf,
        /// Canvas width in pixels.
        #[arg(long, default_value_t = 1080.0)]
        width: f64,
        /// Canvas height in pixels.
        #[arg(long, default_value_t = 1080.0)]
        height: f64,
        /// Canvas background as a colour or gradient. Use @file.json for a file.
        #[arg(long)]
        background: Option<String>,
        /// Human-facing document name.
        #[arg(long)]
        name: Option<String>,
        /// Project directory to copy. The new project gets the same layers,
        /// slots, assets and canvas, with fresh ids and an empty history.
        #[arg(long, value_name = "PROJECT", conflicts_with_all = ["width", "height", "background"])]
        from: Option<PathBuf>,
    },

    /// Appends a text layer.
    AddText {
        /// Project directory.
        project: PathBuf,
        /// The text, taken verbatim: a shell-typed `\n` is stored as the two
        /// characters, not translated into a line break.
        #[arg(long)]
        text: String,
        /// Raw styled runs as a JSON array. Their text must match --text.
        #[arg(long, conflicts_with = "runs_file")]
        runs: Option<String>,
        /// Read the raw styled-run JSON array from this file.
        #[arg(long, conflicts_with = "runs")]
        runs_file: Option<PathBuf>,
        /// Font family, as named by one of the loaded font files.
        #[arg(long)]
        font: String,
        /// Font size in pixels.
        #[arg(long, default_value_t = 48.0)]
        size: f64,
        /// Fill colour.
        #[arg(long, default_value = "#000000")]
        color: String,
        /// Horizontal alignment inside the layer box.
        #[arg(long, value_enum, default_value_t = Align::Left)]
        align: Align,
        /// Line height, as a multiple of the font size.
        #[arg(long, default_value_t = 1.2)]
        line_height: f64,
        /// Extra pixels between explicit paragraphs, including empty paragraphs.
        #[arg(long, default_value_t = 0.0)]
        paragraph_spacing: f64,
        /// Font weight, 100-900; 400 is the regular face.
        #[arg(long, default_value_t = 400)]
        weight: u16,
        /// Upright or italic.
        #[arg(long, value_enum, default_value_t = FontStyleArg::Normal)]
        font_style: FontStyleArg,
        /// Letter spacing, in pixels. A negative value tightens the text.
        #[arg(long, default_value_t = 0.0, allow_negative_numbers = true)]
        letter_spacing: f64,
        /// Where the text block sits vertically in the box.
        #[arg(long, value_enum, default_value_t = VerticalAlignArg::Top)]
        vertical_align: VerticalAlignArg,
        /// Glyph stroke colour. Omit for no stroke. `none` on `--color`
        /// with a stroke is the hollow style.
        #[arg(long)]
        stroke: Option<String>,
        /// Glyph stroke width in pixels. Defaults to 1 with `--stroke`.
        #[arg(long)]
        stroke_width: Option<f64>,
        /// Font store to check the family against.
        ///
        /// Optional, and only a check: naming a font that is not installed is
        /// a mistake worth catching here rather than at export, which is
        /// several commands later and looks like a rendering problem.
        #[arg(long = "font-store", env = "ASSEMBLASH_FONT_STORE")]
        font_store: Option<PathBuf>,
        #[command(flatten)]
        box_: BoxArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Appends a rectangle shape layer.
    ///
    /// The rectangle fills its transform box. `--fill none` makes it
    /// transparent; the default fill is black. A stroke is omitted unless
    /// `--stroke` is given.
    AddRect {
        /// Project directory.
        project: PathBuf,
        /// Fill colour, or `none` for no fill.
        #[arg(long, default_value = "#000000")]
        fill: String,
        /// Stroke colour, or `none` for no stroke.
        #[arg(long)]
        stroke: Option<String>,
        /// Stroke width in document units. Used only when `--stroke` is given.
        #[arg(long, default_value_t = 1.0)]
        stroke_width: f64,
        /// Corner radius in document units.
        #[arg(long, default_value_t = 0.0)]
        corner_radius: f64,
        #[command(flatten)]
        box_: BoxArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Appends an ellipse shape layer.
    ///
    /// The ellipse is inscribed in its transform box. `--fill none` makes it
    /// transparent; the default fill is black. A stroke is omitted unless
    /// `--stroke` is given.
    AddEllipse {
        /// Project directory.
        project: PathBuf,
        /// Fill colour, or `none` for no fill.
        #[arg(long, default_value = "#000000")]
        fill: String,
        /// Stroke colour, or `none` for no stroke.
        #[arg(long)]
        stroke: Option<String>,
        /// Stroke width in document units. Used only when `--stroke` is given.
        #[arg(long, default_value_t = 1.0)]
        stroke_width: f64,
        #[command(flatten)]
        box_: BoxArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Appends a line shape layer.
    ///
    /// The line runs from the box's left-middle to right-middle. The box
    /// width is its length, its height is layout-only, and `--rotation` gives
    /// the angle. `--stroke none` removes the line.
    AddLine {
        /// Project directory.
        project: PathBuf,
        /// Stroke colour, or `none` for no stroke.
        #[arg(long, default_value = "#000000")]
        stroke: String,
        /// Stroke width in document units.
        #[arg(long, default_value_t = 1.0)]
        stroke_width: f64,
        #[command(flatten)]
        box_: BoxArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Appends a path shape layer.
    ///
    /// The `d` string follows the engine's conservative path grammar: one
    /// leading moveto, straight and cubic segments and arcs only, closed. A
    /// `d` that breaks the grammar is refused with the grammar's own words —
    /// which command, which byte — and nothing is created.
    AddPath {
        /// Project directory.
        project: PathBuf,
        /// Path data, as written in an SVG `d` attribute.
        #[arg(value_name = "D", required_unless_present = "d")]
        input: Option<String>,
        /// Path data. The older spelling of the same thing.
        #[arg(long, conflicts_with = "input")]
        d: Option<String>,
        /// Fill colour, or `none` for no fill.
        #[arg(long, default_value = "#000000")]
        fill: String,
        /// Stroke colour, or `none` for no stroke.
        #[arg(long)]
        stroke: Option<String>,
        /// Stroke width in document units. Used only when `--stroke` is given.
        #[arg(long, default_value_t = 1.0)]
        stroke_width: f64,
        #[command(flatten)]
        box_: BoxArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Imports an image file and appends an image layer for it.
    AddImage {
        /// Project directory.
        project: PathBuf,
        /// Image file to import. It is copied into the project.
        #[arg(value_name = "FILE", required_unless_present = "file")]
        input: Option<PathBuf>,
        /// Image file to import. The older spelling of the same thing.
        #[arg(long, conflicts_with = "input")]
        file: Option<PathBuf>,
        /// How the image fills its box.
        #[arg(long, value_enum, default_value_t = Fit::Contain)]
        fit: Fit,
        #[command(flatten)]
        box_: BoxArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Imports an SVG file and appends a vector layer for it.
    ///
    /// The file is sanitised on the way in: scripts, event handlers, and
    /// references to anything outside the file are removed.
    AddSvg {
        /// Project directory.
        project: PathBuf,
        /// SVG file to import. It is copied into the project.
        #[arg(value_name = "FILE", required_unless_present = "file")]
        input: Option<PathBuf>,
        /// SVG file to import. The older spelling of the same thing.
        #[arg(long, conflicts_with = "input")]
        file: Option<PathBuf>,
        /// How the graphic fills its box.
        #[arg(long, value_enum, default_value_t = Fit::Contain)]
        fit: Fit,
        #[command(flatten)]
        box_: BoxArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Adds a chart as a vector layer, from a spec file or a CSV file.
    ///
    /// Labels are drawn as outlines from the font, so the family the spec
    /// names (default Noto Sans) must be loadable from the font options or
    /// the workspace font store. Prints the layer id and the asset hash,
    /// separated by a tab.
    AddChart {
        /// Project directory.
        project: PathBuf,
        /// JSON chart spec.
        #[arg(long, conflicts_with = "csv", required_unless_present = "csv")]
        spec: Option<PathBuf>,
        /// CSV data: a header row with series names, then one row per
        /// category.
        #[arg(long, requires = "chart_type")]
        csv: Option<PathBuf>,
        /// Chart type, for --csv: bar, column, line, area, pie, donut, scatter.
        #[arg(long = "type", value_name = "TYPE")]
        chart_type: Option<String>,
        /// Chart title, for --csv.
        #[arg(long, requires = "csv")]
        title: Option<String>,
        /// Label font family, for --csv. Default: Noto Sans.
        #[arg(long, requires = "csv")]
        font_family: Option<String>,
        /// Label colour, for --csv, as #rrggbb. Default: #333333. Use a
        /// light colour, for example #ffffff, on a dark background.
        #[arg(long, requires = "csv")]
        text_color: Option<String>,
        #[command(flatten)]
        box_: GeneratedBoxArgs,
        #[command(flatten)]
        fonts: FontArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Adds a table as a vector layer, from a spec file or a CSV file.
    ///
    /// Prints the layer id and the asset hash, separated by a tab.
    AddTable {
        /// Project directory.
        project: PathBuf,
        /// JSON table spec.
        #[arg(long, conflicts_with = "csv", required_unless_present = "csv")]
        spec: Option<PathBuf>,
        /// CSV data; the first row is the header.
        #[arg(long)]
        csv: Option<PathBuf>,
        /// Cell font family, for --csv. Default: Noto Sans.
        #[arg(long, requires = "csv")]
        font_family: Option<String>,
        /// Text colour, for --csv, as #rrggbb. Default: #333333. Use a
        /// light colour, for example #ffffff, on a dark background.
        #[arg(long, requires = "csv")]
        text_color: Option<String>,
        #[command(flatten)]
        box_: GeneratedBoxArgs,
        #[command(flatten)]
        fonts: FontArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Adds a QR code as a vector layer.
    ///
    /// Prints the layer id and the asset hash, separated by a tab.
    AddQr {
        /// Project directory.
        project: PathBuf,
        /// JSON QR spec.
        #[arg(long, conflicts_with = "data", required_unless_present = "data")]
        spec: Option<PathBuf>,
        /// The text to encode, with every other setting at its default.
        #[arg(long)]
        data: Option<String>,
        #[command(flatten)]
        box_: GeneratedBoxArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Makes a chart, table or QR code layer again from its recorded spec.
    ///
    /// --type switches a chart's type with the same data; --spec replaces
    /// the spec with one of the same kind. One undo restores the layer.
    /// Prints the layer id and the new asset hash, separated by a tab.
    Regenerate {
        /// Project directory.
        project: PathBuf,
        /// The generated layer.
        layer: String,
        /// A new JSON spec, with `kind` matching the layer.
        #[arg(long, required_unless_present = "chart_type")]
        spec: Option<PathBuf>,
        /// A new chart type: bar, column, line, area, pie, donut, scatter.
        #[arg(long = "type", value_name = "TYPE")]
        chart_type: Option<String>,
        #[command(flatten)]
        fonts: FontArgs,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Writes the document as SVG.
    ///
    /// Prints the file it wrote and that file's sha256, separated by a tab,
    /// so a script can compare what came out of here with what came out of
    /// the HTTP API without shelling out to a hasher.
    Render {
        /// Project directory.
        project: PathBuf,
        /// Where to write it.
        #[arg(value_name = "OUT", required_unless_present = "out")]
        output: Option<PathBuf>,
        /// Where to write it. The older spelling of the same thing.
        #[arg(long, conflicts_with = "output")]
        out: Option<PathBuf>,
        #[command(flatten)]
        warnings: WarningArgs,
        #[command(flatten)]
        fonts: FontArgs,
    },

    /// Writes the document as PNG, or in another format with --format.
    ///
    /// Prints the file it wrote and that file's sha256, separated by a tab.
    ///
    /// With --pages, the pages come from a page set of the workspace, and the
    /// one path is the output file: `export --pages deck --format pdf
    /// deck.pdf`. The format never comes from the file extension.
    Export {
        /// Project directory. Not used with --pages.
        #[arg(value_name = "PROJECT", required_unless_present = "pages")]
        project: Option<PathBuf>,
        /// Where to write it.
        #[arg(value_name = "OUT", required_unless_present_any = ["out", "pages"])]
        output: Option<PathBuf>,
        /// Where to write it. The older spelling of the same thing.
        #[arg(long, conflicts_with = "output")]
        out: Option<PathBuf>,
        /// Multiplier on the canvas size.
        #[arg(long, default_value_t = 1.0)]
        scale: f32,
        /// Colour space to write. `srgb` is the only one. Any other value,
        /// `cmyk` included, is refused: professional print colour management
        /// is out of scope.
        #[arg(long, value_name = "SPACE")]
        color_space: Option<String>,
        /// File format: png (the default), svg, pdf, jpeg (or jpg), or webp.
        #[arg(long, value_name = "FORMAT")]
        format: Option<String>,
        /// JPEG quality, 1 to 100; 90 when omitted. JPEG only: WebP is
        /// lossless only.
        #[arg(long, value_name = "N")]
        quality: Option<u32>,
        /// Pages of a page set: `<set>` for every page, or `<set>:<pages>`
        /// such as `deck:1-3,5`. A PDF holds every selected page; any other
        /// format needs exactly one.
        #[arg(long, value_name = "SET[:PAGES]")]
        pages: Option<String>,
        /// Pages of the project, by number: `1,3-5`, from 1, as `page list`
        /// orders them. The output has them in document order, each one time.
        #[arg(long, value_name = "NUMBERS")]
        page_numbers: Option<String>,
        /// Pages of the project, by page id from `page list`. Repeat the
        /// flag, or give a comma-separated list. An id names the same page
        /// after the order changes.
        #[arg(long, value_name = "PAGE_ID", value_delimiter = ',')]
        page_ids: Option<Vec<String>>,
        /// The page ids of the project, in order, as you read them. If the
        /// page list is another one now, the export is refused and writes
        /// nothing.
        #[arg(long, value_name = "PAGE_ID", value_delimiter = ',')]
        expect_pages: Option<Vec<String>>,
        /// Write one numbered file for each page: with OUT `poster.png`, page
        /// 3 goes to `poster-3.png`. Image formats only.
        #[arg(long)]
        separate_files: bool,
        /// Workspace that holds the page set. Used with --pages only.
        /// Defaults to this machine's.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
        /// Add trim and bleed boxes and crop marks from the canvas bleed.
        /// PDF only.
        #[arg(long)]
        print: bool,
        /// PDF rendering mode: raster (the default) or vector. PDF only.
        #[arg(long = "pdf-mode", value_name = "MODE")]
        pdf_mode: Option<String>,
        /// Physical PDF page size: canvas (the default), a4, a3, or letter.
        /// PDF only.
        #[arg(long = "page-size", value_name = "SIZE")]
        page_size: Option<String>,
        /// Timestamp to record in the PNG metadata. Omitted by default so
        /// that two exports of the same document are byte-identical. PNG
        /// only.
        #[arg(long)]
        timestamp: Option<String>,
        #[command(flatten)]
        warnings: WarningArgs,
        #[command(flatten)]
        fonts: FontArgs,
    },

    /// Prints the document as JSON, after checking it.
    Show {
        /// Project directory.
        project: PathBuf,
    },

    /// Undoes the last operation.
    Undo {
        /// Project directory.
        project: PathBuf,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Redoes the operation that was last undone.
    Redo {
        /// Project directory.
        project: PathBuf,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Prints the history of the project, oldest first.
    History {
        /// Project directory.
        project: PathBuf,
    },

    /// Lines layers up on an edge or centre line.
    Align {
        /// Project directory.
        project: PathBuf,
        /// Layers to line up. Repeat the flag, or pass a comma-separated list.
        #[arg(long = "layer", required = true, value_delimiter = ',')]
        layers: Vec<String>,
        /// Which edge or centre line.
        #[arg(long, value_enum)]
        edge: EdgeArg,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Moves layers, as one group, onto the centre of the canvas.
    Center {
        /// Project directory.
        project: PathBuf,
        /// Layers to move.
        #[arg(long = "layer", required = true, value_delimiter = ',')]
        layers: Vec<String>,
        /// Which axis to centre on.
        #[arg(long, value_enum, default_value_t = AxisArg::Both)]
        axis: AxisArg,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Spreads layers out with equal gaps.
    Distribute {
        /// Project directory.
        project: PathBuf,
        /// Layers to spread out.
        #[arg(long = "layer", required = true, value_delimiter = ',')]
        layers: Vec<String>,
        /// Which axis to spread along.
        #[arg(long, value_enum, default_value_t = AxisArg::Horizontal)]
        axis: AxisArg,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Moves one layer against an edge of another layer, or of the canvas.
    Snap {
        /// Project directory.
        project: PathBuf,
        /// Layer to move.
        #[arg(long)]
        layer: String,
        /// Layer to snap against. Snaps to the canvas if omitted.
        #[arg(long)]
        to: Option<String>,
        /// Which edge.
        #[arg(long, value_enum)]
        edge: EdgeArg,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Prints the bounding box of the given layers, or of the whole document.
    Bounds {
        /// Project directory.
        project: PathBuf,
        /// Layers to measure. All of them if omitted.
        #[arg(long = "layer", value_delimiter = ',')]
        layers: Vec<String>,
    },

    /// Prints every pair of layers whose boxes overlap.
    Overlaps {
        /// Project directory.
        project: PathBuf,
        /// Layers to check. All of them if omitted.
        #[arg(long = "layer", value_delimiter = ',')]
        layers: Vec<String>,
    },

    /// Lists a template's named slots.
    Slots {
        /// Project directory.
        project: PathBuf,
    },

    /// Renders a template once per set of slot values (PRD use case C).
    ///
    /// The template is not modified: each variant is filled on a copy, so a
    /// batch leaves the project exactly as it found it.
    Variants {
        /// Project directory holding the template.
        project: PathBuf,
        /// JSON file of variants: `[{ "name": "...", "values": { ... } }]`.
        #[arg(long, conflicts_with = "csv", required_unless_present = "csv")]
        values: Option<PathBuf>,
        /// CSV file of variants: a header row with a `name` column and one
        /// column for each slot, then one row for each variant. An empty
        /// cell gives no value. A column that names no slot is refused.
        #[arg(long)]
        csv: Option<PathBuf>,
        /// Multiplier on the canvas size.
        #[arg(long, default_value_t = 1.0)]
        scale: f32,
        /// File format: png (the default), svg, jpeg (or jpg) and webp write
        /// one file for each variant into the project's exports; pdf writes
        /// one PDF there, with one page for each variant in order.
        #[arg(long, value_name = "FORMAT")]
        format: Option<String>,
        /// JPEG quality, 1 to 100; 90 when omitted. JPEG only.
        #[arg(long, value_name = "N")]
        quality: Option<u32>,
        /// File stem of the PDF: `exports/<name>.pdf`. PDF only; `variants`
        /// when omitted.
        #[arg(long)]
        name: Option<String>,
        /// PDF rendering mode: raster (the default) or vector. PDF only.
        #[arg(long = "pdf-mode", value_name = "MODE")]
        pdf_mode: Option<String>,
        /// Physical PDF page size: canvas (the default), a4, a3, or letter.
        /// PDF only.
        #[arg(long = "page-size", value_name = "SIZE")]
        page_size: Option<String>,
        #[command(flatten)]
        warnings: WarningArgs,
        /// Font store to render with.
        #[arg(long = "font-store", env = "ASSEMBLASH_FONT_STORE")]
        font_store: PathBuf,
    },

    /// Manages the local font store.
    #[command(subcommand)]
    Font(FontCommand),

    /// Serves the local HTTP API.
    ///
    /// Listens on 127.0.0.1 only. Making it reachable from the network is a
    /// decision with an authentication question attached, and is not something
    /// this release lets you turn on by accident.
    Serve {
        /// Workspace to serve. Defaults to this machine's data directory,
        /// created on first run.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
        /// Port to try first. Falls back to one the OS picks if it is taken,
        /// but only on loopback: a server meant to be reachable at a known
        /// address should say it could not start rather than move quietly.
        #[arg(long)]
        port: Option<u16>,
        /// Address to bind. Defaults to 127.0.0.1.
        ///
        /// Anything else refuses to start without an access token — serving a
        /// network without one would publish this workspace to it. Create a
        /// token with `assemblash token rotate`.
        #[arg(long, env = "ASSEMBLASH_BIND")]
        bind: Option<String>,
        /// Serve the interface from this directory instead of the copy built
        /// into the binary. For working on the interface itself.
        #[arg(long)]
        ui_dir: Option<PathBuf>,
        /// Open a browser, and let the interface stop this server.
        ///
        /// On by default when the binary is launched with no arguments at all,
        /// which is what a double-click does. Off for `serve`, because a
        /// service manager or a container owns its own lifetime and a web page
        /// must not be able to take it away.
        #[arg(long)]
        friendly: bool,
        /// Clear a project lock left behind by a process that has died.
        ///
        /// Reclaims a lock only when it names this machine and that process is
        /// provably gone. A lock from another machine, or one written by a
        /// build before 1.5.0 that recorded no machine, still needs a person:
        /// `assemblash unlock`, or the confirmation the interface offers. Two
        /// programs writing one project corrupts it, so anything short of
        /// proof leaves the lock alone.
        ///
        /// Implied by --friendly. The environment variable is read the way
        /// a shell toggle is expected to read: empty, `0`, `false`, `no`, and
        /// `off` are off, anything else is on. Without a value parser saying
        /// so, clap would accept only the literals `true` and `false` from the
        /// environment and refuse to start on `=1`.
        #[arg(
            long,
            env = "ASSEMBLASH_RECLAIM_STALE_LOCKS",
            value_parser = clap::builder::FalseyValueParser::new(),
        )]
        reclaim_stale_locks: bool,
    },

    /// Serves the Model Context Protocol over standard input and output.
    ///
    /// Started by an agent client, not by a person: it speaks a protocol on
    /// stdin and stdout and exits when the client closes them. Standard output
    /// carries protocol frames and nothing else; anything to say goes to
    /// standard error.
    Mcp {
        /// Workspace to serve. Tools take a project name from `list_projects`.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
        /// Serve one project directory instead of a workspace. The project
        /// argument on each tool then becomes optional.
        #[arg(long)]
        project: Option<PathBuf>,
        /// Clear a project lock left behind by a process that has died.
        ///
        /// Reclaims a lock only when it names this machine and that process is
        /// provably gone. A lock from another machine, or one written by a
        /// build before 1.5.0 that recorded no machine, still needs a person:
        /// `assemblash unlock`, or the confirmation the interface offers. Two
        /// programs writing one project corrupts it, so anything short of
        /// proof leaves the lock alone.
        ///
        /// The environment variable reads the way a shell toggle is expected
        /// to: empty, `0`, `false`, `no`, and `off` are off, anything else is
        /// on.
        #[arg(
            long,
            env = "ASSEMBLASH_RECLAIM_STALE_LOCKS",
            value_parser = clap::builder::FalseyValueParser::new(),
        )]
        reclaim_stale_locks: bool,
    },

    /// Lists and reads page sets: ordered lists of projects in a workspace.
    ///
    /// A page set is one file, `page-sets/<name>.json`, beside `projects/`.
    /// These commands only read. Write the file to make or change a set.
    #[command(subcommand, name = "page-set")]
    PageSet(PageSetCommand),

    /// Lists and changes the pages of a project.
    ///
    /// Each change is one undo step. Page ids come from `page list`. A
    /// project starts with one page, the root page in `document.json`.
    #[command(subcommand)]
    Page(PageCommand),

    /// Copies a project out of the workspace.
    #[command(subcommand)]
    Project(ProjectCommand),

    /// Manages the access token a non-loopback bind requires.
    #[command(subcommand)]
    Token(TokenCommand),

    /// Prints where this machine's workspace is, creating it if needed.
    Workspace {
        /// Workspace to report on. Defaults to this machine's data directory.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
    },

    /// Checks the release feed for a newer version, and can install it.
    ///
    /// The check is one request, made only because you asked. A download is
    /// verified against the release's `SHA256SUMS` before anything is
    /// replaced; a failed download changes nothing. An install placed by a
    /// package manager is not swapped — the package manager owns that file.
    Upgrade {
        /// Print the local and the latest version, and install nothing.
        #[arg(long)]
        check: bool,
        /// Workspace to download into. Defaults to this machine's.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
    },

    /// Removes a lock left behind by a process that is gone.
    ///
    /// This build cannot tell a crashed process from a slow one, so clearing
    /// the lock is a decision a person makes, not a timeout.
    Unlock {
        /// Project directory.
        project: PathBuf,
    },

    /// Changes any property of a layer.
    ///
    /// One `update` operation however many flags are given: journalled once,
    /// undone once, refused on a protected layer, and checked against the
    /// same version you read. A property the layer's kind does not have —
    /// `--size` on an image, say — is refused by name rather than ignored.
    ///
    /// The box flags are read against the transform the layer already has, so
    /// `--x` on its own moves a layer without resizing it.
    Set {
        /// Project directory.
        project: PathBuf,
        /// The layer to change.
        #[arg(long)]
        layer: String,
        /// Layer name. An empty string removes it.
        #[arg(long)]
        name: Option<String>,
        /// Left edge.
        #[arg(long)]
        x: Option<f64>,
        /// Top edge.
        #[arg(long)]
        y: Option<f64>,
        /// Box width.
        #[arg(long)]
        width: Option<f64>,
        /// Box height.
        #[arg(long)]
        height: Option<f64>,
        /// Clockwise rotation in degrees about the box centre.
        #[arg(long)]
        rotation: Option<f64>,
        /// Opacity from 0 to 1.
        #[arg(long)]
        opacity: Option<f64>,
        /// Show or hide it.
        #[arg(long)]
        visible: Option<bool>,
        /// Lock or unlock it. Unlocking a locked layer needs
        /// `--allow-locked` as well.
        #[arg(long)]
        locked: Option<bool>,
        /// How it composites onto what is beneath it.
        #[arg(long)]
        blend: Option<String>,
        /// The whole effect stack, as JSON:
        /// `[{"type":"blur","radius":3}]`. `[]` clears it.
        #[arg(long)]
        effects: Option<String>,
        /// Read the effect stack from a JSON file instead.
        #[arg(long, conflicts_with = "effects")]
        effects_file: Option<PathBuf>,
        /// Text layers: the text, taken verbatim. A shell-typed `\n` is
        /// stored as the two characters, not a line break.
        #[arg(long)]
        text: Option<String>,
        /// Read the text from a file instead, verbatim.
        ///
        /// A file is the only way to set text containing a real line break
        /// from a shell that will not pass one through.
        #[arg(long, conflicts_with = "text")]
        text_file: Option<PathBuf>,
        /// Replace raw styled runs as JSON. [] clears styling; null omits the update.
        #[arg(long, conflicts_with = "runs_file")]
        runs: Option<String>,
        /// Read replacement styled runs from this JSON file.
        #[arg(long, conflicts_with = "runs")]
        runs_file: Option<PathBuf>,
        /// Text layers: font family.
        #[arg(long)]
        font: Option<String>,
        /// Text layers: font size in pixels.
        #[arg(long)]
        size: Option<f64>,
        /// Text layers: fill colour.
        #[arg(long)]
        color: Option<String>,
        /// Shape layers: fill colour, or `none` for no fill.
        #[arg(long)]
        fill: Option<String>,
        /// Shape layers: stroke colour, or `none` for no stroke.
        ///
        /// When a colour is given, an existing stroke width is preserved
        /// unless `--stroke-width` is also supplied.
        #[arg(long)]
        stroke: Option<String>,
        /// Shape layers: stroke width. With no `--stroke`, the layer must
        /// already have a stroke to supply its colour.
        #[arg(long)]
        stroke_width: Option<f64>,
        /// Rect shape layers: corner radius in document units.
        #[arg(long)]
        corner_radius: Option<f64>,
        /// Path shape layers: new path data, in the engine's conservative
        /// grammar — one leading moveto, straight and cubic segments and
        /// arcs, closed. It replaces the whole geometry; fill and stroke
        /// stay. A `d` that breaks the grammar is refused by the operation
        /// layer, naming the command and the byte.
        #[arg(long)]
        path: Option<String>,
        /// Shape layers: the dash pattern, as a comma list of document units,
        /// alternating paint and gap. At most 8 entries, every one finite and
        /// greater than 0. Needs a stroke: pass `--stroke` when the layer has
        /// none.
        #[arg(long, value_delimiter = ',')]
        dash: Option<Vec<f64>>,
        /// Shape layers: how the stroke ends — `butt`, `round`, or `square`.
        #[arg(long)]
        cap: Option<String>,
        /// Shape layers: how two segments meet — `miter`, `round`, or `bevel`.
        #[arg(long)]
        join: Option<String>,
        /// Line layers: what sits at the start of the segment — `none`,
        /// `arrow`, or `circle`. A marker on a shape that is not a line is
        /// refused by the operation layer, naming the layer.
        #[arg(long)]
        marker_start: Option<String>,
        /// Line layers: what sits at the end of the segment. See
        /// `--marker-start`.
        #[arg(long)]
        marker_end: Option<String>,
        /// Text layers: horizontal alignment inside the box.
        #[arg(long, value_enum)]
        align: Option<Align>,
        /// Text layers: line height, as a multiple of the font size.
        #[arg(long)]
        line_height: Option<f64>,
        /// Extra pixels between explicit paragraphs. Zero resets spacing.
        #[arg(long)]
        paragraph_spacing: Option<f64>,
        /// Text layers: font weight, 100-900. A weight the font store has no
        /// face for is refused at render time, never substituted.
        #[arg(long)]
        weight: Option<u16>,
        /// Text layers: `normal` or `italic`.
        #[arg(long, value_enum)]
        font_style: Option<FontStyleArg>,
        /// Text layers: letter spacing, in pixels. A negative value tightens
        /// the text.
        #[arg(long, allow_negative_numbers = true)]
        letter_spacing: Option<f64>,
        /// Text layers: where the text block sits vertically in the box.
        #[arg(long, value_enum)]
        vertical_align: Option<VerticalAlignArg>,
        /// Image and SVG layers: how the picture fills its box.
        #[arg(long, value_enum)]
        fit: Option<Fit>,
        /// Image and SVG layers: draw a different asset instead.
        ///
        /// The asset must already be in the document: importing copies a
        /// file, which is not something an undo could take back.
        #[arg(long)]
        asset: Option<String>,
        /// Any layer: clip to the transform box, with square corners.
        #[arg(long, conflicts_with_all = ["clip_ellipse", "no_clip"])]
        clip_rect: bool,
        /// A rect clip's corner radius, in document units. Needs
        /// `--clip-rect`; a radius larger than the box makes a stadium.
        #[arg(long, requires = "clip_rect")]
        clip_radius: Option<f64>,
        /// Any layer: clip to the ellipse inscribed in the transform box.
        #[arg(long, conflicts_with_all = ["clip_rect", "no_clip"])]
        clip_ellipse: bool,
        /// Any layer: remove the clip.
        #[arg(long, conflicts_with_all = ["clip_rect", "clip_ellipse"])]
        no_clip: bool,
        /// Image layers: the source rectangle `X,Y,W,H` in source pixels.
        ///
        /// It composes with `--fit`: the rectangle is placed into the box as
        /// if it were the whole image. Out-of-bounds values clamp to the
        /// source when drawn.
        #[arg(long, value_delimiter = ',', conflicts_with = "no_crop")]
        crop: Option<Vec<f64>>,
        /// Image layers: remove the crop.
        #[arg(long)]
        no_crop: bool,
        /// Any layer: mirror the content left-to-right, or stop mirroring.
        #[arg(long)]
        flip_h: Option<bool>,
        /// Any layer: mirror the content top-to-bottom, or stop mirroring.
        #[arg(long)]
        flip_v: Option<bool>,
        /// Change a locked layer.
        #[arg(long)]
        allow_locked: bool,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Sets a layer's blend mode and effect stack.
    ///
    /// Both are ordinary properties of a layer, so this is one `update`
    /// operation: journalled, undoable, refused on a protected layer, and
    /// checked against the same version you read.
    ///
    /// Effects are given as JSON, the same shape the document stores and the
    /// API takes — a list, applied in order, because a blurred thing
    /// desaturated is not a desaturated thing blurred.
    ///
    /// `set` reaches these two properties and every other one; this command
    /// is the older name for them and builds exactly the same update.
    Style {
        /// Project directory.
        project: PathBuf,
        /// The layer to restyle.
        #[arg(long)]
        layer: String,
        /// How it composites onto what is beneath it.
        #[arg(long)]
        blend: Option<String>,
        /// The whole effect stack, as JSON:
        /// `[{"type":"blur","radius":3}]`. `[]` clears it.
        #[arg(long)]
        effects: Option<String>,
        /// Read the effect stack from a JSON file instead.
        #[arg(long, conflicts_with = "effects")]
        effects_file: Option<PathBuf>,
        /// Restyle a locked layer.
        #[arg(long)]
        allow_locked: bool,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Declares, changes, and removes a template's named slots.
    ///
    /// Authoring a template is an ordinary operation, so it is journalled,
    /// undoable, and refused where every other mutation is — including on
    /// protected chrome, which may not be offered as a slot at all.
    #[command(subcommand)]
    Slot(SlotCommand),

    /// Named style bundles stored in the document.
    #[command(subcommand)]
    Preset(PresetCommand),

    /// Lists the blend modes and effects this build renders.
    ///
    /// The list comes from the engine rather than from documentation, so it
    /// cannot describe a mode that does not draw.
    ///
    /// With `--json`, prints exactly the JSON `GET /api/capabilities` and
    /// the MCP `list_capabilities` tool serve — one canonical listing, read
    /// by every discovery surface.
    Styles {
        /// Print the canonical capability listing as JSON.
        #[arg(long)]
        json: bool,
    },
}

/// Authoring a template: the openings a caller may fill.
#[derive(Debug, Subcommand)]
enum SlotCommand {
    /// Declares a slot on a layer.
    Define {
        /// Project directory.
        project: PathBuf,
        /// What the slot is called. Unique within the document.
        #[arg(long)]
        name: String,
        /// The layer it fills.
        #[arg(long)]
        layer: String,
        /// What may be supplied: text, image, or color.
        #[arg(long, value_enum, default_value_t = SlotKindArg::Text)]
        kind: SlotKindArg,
        /// What this slot is for, for whoever fills it.
        #[arg(long)]
        description: Option<String>,
        /// Whether a variant must supply it.
        #[arg(long)]
        required: bool,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Changes an existing slot. Omitted fields keep their current value.
    Update {
        /// Project directory.
        project: PathBuf,
        /// Which slot to change.
        name: String,
        /// A new name for it.
        #[arg(long = "rename")]
        rename: Option<String>,
        /// A different layer to fill.
        #[arg(long)]
        layer: Option<String>,
        /// A different kind.
        #[arg(long, value_enum)]
        kind: Option<SlotKindArg>,
        /// A new description.
        #[arg(long)]
        description: Option<String>,
        /// Whether a variant must supply it.
        #[arg(long)]
        required: Option<bool>,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Removes a slot. The layer it pointed at is untouched.
    Remove {
        /// Project directory.
        project: PathBuf,
        /// Which slot to remove.
        name: String,
        #[command(flatten)]
        who: ActorArgs,
    },
}

#[derive(Debug, Subcommand)]
enum CanvasCommand {
    Set {
        project: PathBuf,
        #[arg(long)]
        width: Option<f64>,
        #[arg(long)]
        height: Option<f64>,
        #[arg(long, conflicts_with = "no_background")]
        background: Option<String>,
        #[arg(long)]
        no_background: bool,
        /// Existing asset id to use as the canvas background image.
        #[arg(long, conflicts_with = "clear_background_image")]
        background_image: Option<String>,
        /// How the background image fits the canvas.
        #[arg(
            long,
            value_enum,
            requires = "background_image",
            conflicts_with = "clear_background_image"
        )]
        background_image_fit: Option<Fit>,
        /// Remove the canvas background image.
        #[arg(long, conflicts_with_all = ["background_image", "background_image_fit"])]
        clear_background_image: bool,
        #[arg(long, value_enum)]
        anchor: Option<CanvasAnchorArg>,
        /// Print bleed in pixels: one number for all sides, or
        /// `top,right,bottom,left`. Never changes a PNG or SVG export.
        #[arg(long, value_name = "PIXELS", conflicts_with = "no_bleed")]
        bleed: Option<String>,
        /// Remove the print bleed.
        #[arg(long)]
        no_bleed: bool,
        /// Print margins in pixels: one number for all sides, or
        /// `top,right,bottom,left`. Never changes a PNG or SVG export.
        #[arg(long, value_name = "PIXELS", conflicts_with = "no_margins")]
        margins: Option<String>,
        /// Remove the print margins.
        #[arg(long)]
        no_margins: bool,
        /// The complete list of guide lines, for example `v:120,h:33.5`. `v`
        /// is a vertical line and its distance from the left edge. `h` is a
        /// horizontal line and its distance from the top edge. The list
        /// replaces all guides. An empty value removes them. Never changes an
        /// export.
        #[arg(
            long,
            value_name = "GUIDES",
            conflicts_with = "no_guides",
            allow_hyphen_values = true
        )]
        guides: Option<String>,
        /// Remove all guide lines.
        #[arg(long)]
        no_guides: bool,
        #[command(flatten)]
        who: ActorArgs,
    },
}
#[derive(Debug, Clone, Copy, ValueEnum)]
enum CanvasAnchorArg {
    TopLeft,
    Top,
    TopRight,
    Left,
    Center,
    Right,
    BottomLeft,
    Bottom,
    BottomRight,
}
impl From<CanvasAnchorArg> for CanvasAnchor {
    fn from(v: CanvasAnchorArg) -> Self {
        match v {
            CanvasAnchorArg::TopLeft => Self::TopLeft,
            CanvasAnchorArg::Top => Self::Top,
            CanvasAnchorArg::TopRight => Self::TopRight,
            CanvasAnchorArg::Left => Self::Left,
            CanvasAnchorArg::Center => Self::Center,
            CanvasAnchorArg::Right => Self::Right,
            CanvasAnchorArg::BottomLeft => Self::BottomLeft,
            CanvasAnchorArg::Bottom => Self::Bottom,
            CanvasAnchorArg::BottomRight => Self::BottomRight,
        }
    }
}
/// What a slot lets a caller supply.
#[derive(Debug, Clone, Copy, ValueEnum)]
enum SlotKindArg {
    /// The text of a text layer.
    Text,
    /// The asset an image layer draws.
    Image,
    /// The fill colour of a text layer.
    Color,
}

impl From<SlotKindArg> for assemblash_core::SlotKind {
    fn from(kind: SlotKindArg) -> Self {
        match kind {
            SlotKindArg::Text => Self::Text,
            SlotKindArg::Image => Self::Image,
            SlotKindArg::Color => Self::Color,
        }
    }
}

/// Presets: named style bundles, stored in the document that uses them.
///
/// In the document rather than beside the workspace so a project directory
/// stays portable — the same document must not render differently depending
/// on what else is installed next to it.
#[derive(Debug, Subcommand)]
enum PresetCommand {
    /// Stores a preset, replacing any with the same name.
    Define {
        /// Project directory.
        project: PathBuf,
        /// What the preset is called.
        #[arg(long)]
        name: String,
        /// What it is for.
        #[arg(long)]
        description: Option<String>,
        /// The properties it sets, as JSON:
        /// `{"fontSize":48,"color":"#101820"}`.
        #[arg(long, required_unless_present = "properties_file")]
        properties: Option<String>,
        /// Read the properties from a JSON file instead.
        ///
        /// A file rather than a quoted argument, because a shell that eats
        /// the quotes turns valid JSON into a parse error several words long.
        #[arg(long, conflicts_with = "properties")]
        properties_file: Option<PathBuf>,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Lists the presets a document offers.
    List {
        /// Project directory.
        project: PathBuf,
    },

    /// Removes a preset.
    ///
    /// Layers styled by it keep their properties: applying a preset sets
    /// properties, it does not create a link, so this cannot change a picture.
    Delete {
        /// Project directory.
        project: PathBuf,
        /// Which preset.
        name: String,
        #[command(flatten)]
        who: ActorArgs,
    },

    /// Applies a preset to a layer.
    Apply {
        /// Project directory.
        project: PathBuf,
        /// Which preset.
        #[arg(long)]
        preset: String,
        /// Which layer.
        #[arg(long)]
        layer: String,
        /// Apply to a locked layer.
        #[arg(long)]
        allow_locked: bool,
        #[command(flatten)]
        who: ActorArgs,
    },
}

/// The font store: a directory of hash-pinned font files.
///
/// The store has no default location in this build. The workspace (v0.6) is
/// what gives it a home; until then it is named explicitly, which also keeps
/// scripted and containerised runs honest about which fonts they used.
#[derive(Debug, Subcommand)]
enum FontCommand {
    /// Imports a font file into the store.
    ///
    /// TTF, OTF, TrueType collections, WOFF, and WOFF2. Web fonts are
    /// decompressed on the way in, so nothing has to decompress anything while
    /// rendering.
    Add {
        /// Font file to import.
        file: PathBuf,
        /// Licence to record against it, e.g. `OFL-1.1`.
        #[arg(long)]
        license: Option<String>,
        #[command(flatten)]
        store: StoreArgs,
    },

    /// Lists what the store holds.
    List {
        /// Print every face rather than one line per family.
        #[arg(long)]
        faces: bool,
        #[command(flatten)]
        store: StoreArgs,
    },

    /// Downloads a font named in the bundled manifest, once, and verifies it.
    ///
    /// This is the only thing in Assemblash that uses the network, and it does
    /// so only when asked. Rendering never does, and fonts already installed
    /// keep working with no network at all.
    Install {
        /// Family to install. Omit to install a whole pack.
        family: Option<String>,
        /// Pack to install instead of a single family.
        #[arg(long)]
        pack: Option<String>,
        /// List what could be installed, and download nothing.
        ///
        /// The list comes from the manifest compiled into this binary, so it
        /// needs neither a store nor a network.
        #[arg(long)]
        list: bool,
        /// Directory holding the font store. Required unless `--list`.
        #[arg(long = "font-store", env = "ASSEMBLASH_FONT_STORE")]
        font_store: Option<PathBuf>,
    },

    /// Re-hashes every file in the store and reports the first that changed.
    Verify {
        #[command(flatten)]
        store: StoreArgs,
    },

    /// Prints the licence recorded for each font in the store.
    Licenses {
        #[command(flatten)]
        store: StoreArgs,
    },

    /// Removes a family and any file it was the last user of.
    Remove {
        /// Family to remove.
        family: String,
        #[command(flatten)]
        store: StoreArgs,
    },
}

/// The access token, which exists only so a non-loopback bind is possible.
///
/// It lives in the workspace configuration and nowhere else. There is
/// deliberately no `--token` argument anywhere: a secret on a command line is
/// a secret in shell history and in every process listing on the machine.
#[derive(Debug, Subcommand)]
enum TokenCommand {
    /// Prints the token, creating one if there is none.
    Show {
        /// Workspace to read. Defaults to this machine's.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
    },
    /// Replaces the token with a new one.
    ///
    /// Every client using the old one stops working, which is the point.
    Rotate {
        /// Workspace to change. Defaults to this machine's.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
    },
    /// Removes the token, so only a loopback bind will start.
    Clear {
        /// Workspace to change. Defaults to this machine's.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
    },
}

/// Lists and changes the pages of a project.
#[derive(Debug, Subcommand)]
enum PageCommand {
    /// Prints the pages in order, one on each line: the page id, a tab, the
    /// width, `x`, the height, and `root` for the page in `document.json`.
    List {
        /// Project directory.
        project: PathBuf,
        /// Print the JSON that `GET /api/projects/{id}/pages` serves.
        #[arg(long)]
        json: bool,
    },
    /// Adds a blank page and prints its id.
    Add {
        /// Project directory.
        project: PathBuf,
        /// Position in the page list; 0 is before the first page. Defaults
        /// to the end.
        #[arg(long)]
        at: Option<usize>,
        /// Canvas width. Defaults to the width of the page before it.
        #[arg(long)]
        width: Option<f64>,
        /// Canvas height. Defaults to the height of the page before it.
        #[arg(long)]
        height: Option<f64>,
        #[command(flatten)]
        who: ActorArgs,
    },
    /// Adds one page for each image file, in the given order, as one undo
    /// step. Each page has the pixel size of its image. Prints the new page
    /// ids, one on each line.
    AddImages {
        /// Project directory.
        project: PathBuf,
        /// Raster image files (PNG, JPEG, WebP, GIF).
        #[arg(required = true)]
        files: Vec<PathBuf>,
        /// Position in the page list. Defaults to the end.
        #[arg(long)]
        at: Option<usize>,
        #[command(flatten)]
        who: ActorArgs,
    },
    /// Copies a page, with fresh ids, directly after it. Prints the id of
    /// the copy.
    Duplicate {
        /// Project directory.
        project: PathBuf,
        /// The page to copy.
        page_id: String,
        #[command(flatten)]
        who: ActorArgs,
    },
    /// Moves a page to another position in the page list.
    Move {
        /// Project directory.
        project: PathBuf,
        /// The page to move.
        page_id: String,
        /// The new position, counted without the page.
        #[arg(long)]
        to: usize,
        #[command(flatten)]
        who: ActorArgs,
    },
    /// Removes a page from the page list. Its files stay, and `undo`
    /// restores it. A page with a protected or locked layer stays.
    Remove {
        /// Project directory.
        project: PathBuf,
        /// The page to remove.
        page_id: String,
        #[command(flatten)]
        who: ActorArgs,
    },
}

/// Works on a whole project.
#[derive(Debug, Subcommand)]
enum ProjectCommand {
    /// Writes a plain copy of a project into a folder, for example a Git
    /// folder.
    ///
    /// The copy keeps the ids: it is the same project in another place, not
    /// a duplicate (use `new --from` for that). It holds `document.json` and
    /// the asset files the document lists, each checked against its hash.
    /// The lock file is never copied. Prints each file written, relative to
    /// the folder, one on each line.
    Export {
        /// Project directory to copy.
        project: PathBuf,
        /// Folder to write the copy into. It must not exist, or be empty.
        #[arg(long)]
        to: PathBuf,
        /// Also copy `exports/`.
        #[arg(long)]
        exports: bool,
        /// Also copy `history/`, so the copy keeps its undo steps. The copy
        /// then holds every file in `assets/`, because an undo can need it.
        #[arg(long)]
        history: bool,
    },
}

/// Reads the page sets of a workspace.
#[derive(Debug, Subcommand)]
enum PageSetCommand {
    /// Prints the name of each page set, one on each line.
    List {
        /// Workspace to read. Defaults to this machine's.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
        /// Print the JSON that `GET /api/page-sets` serves.
        #[arg(long)]
        json: bool,
    },
    /// Resolves one page set and prints its pages in order.
    ///
    /// Each line is the page index, a tab, and the project id. Nested sets add
    /// their pages in place. A loop, a missing member, or a project on two
    /// pages is an error, and nothing is printed.
    Show {
        /// Name of the set: its file name without `.json`.
        name: String,
        /// Workspace to read. Defaults to this machine's.
        #[arg(long, env = "ASSEMBLASH_WORKSPACE")]
        workspace: Option<PathBuf>,
        /// Print the JSON that `GET /api/page-sets/{name}` serves.
        #[arg(long)]
        json: bool,
    },
}

#[derive(Debug, Args)]
struct StoreArgs {
    /// Directory holding the font store.
    #[arg(long = "font-store", env = "ASSEMBLASH_FONT_STORE")]
    font_store: PathBuf,
}

#[derive(Debug, Args)]
struct ActorArgs {
    /// Who is making this change, for the audit trail (PRD §10.5).
    #[arg(long, value_enum, default_value_t = ActorArg::Human)]
    actor: ActorArg,
    /// Which human, agent, script, or adapter.
    #[arg(long)]
    actor_name: Option<String>,
    /// The document version this change was written against.
    ///
    /// If the document has moved on since, the change is refused rather than
    /// overwriting work you never saw (PRD §10.3).
    #[arg(long)]
    expect_version: Option<u64>,
}

impl ActorArgs {
    fn actor(&self) -> Actor {
        let kind = match self.actor {
            ActorArg::Human => ActorKind::Human,
            ActorArg::Agent => ActorKind::Agent,
            ActorArg::Script => ActorKind::Script,
            ActorArg::Adapter => ActorKind::Adapter,
        };
        match &self.actor_name {
            Some(name) => Actor::named(kind, name),
            None => Actor::new(kind),
        }
    }
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum EdgeArg {
    Left,
    Right,
    Top,
    Bottom,
    CenterHorizontal,
    CenterVertical,
}

impl From<EdgeArg> for AlignEdge {
    fn from(edge: EdgeArg) -> Self {
        match edge {
            EdgeArg::Left => Self::Left,
            EdgeArg::Right => Self::Right,
            EdgeArg::Top => Self::Top,
            EdgeArg::Bottom => Self::Bottom,
            EdgeArg::CenterHorizontal => Self::CenterHorizontal,
            EdgeArg::CenterVertical => Self::CenterVertical,
        }
    }
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum AxisArg {
    Horizontal,
    Vertical,
    Both,
}

impl From<AxisArg> for Axis {
    fn from(axis: AxisArg) -> Self {
        match axis {
            AxisArg::Horizontal => Self::Horizontal,
            AxisArg::Vertical => Self::Vertical,
            AxisArg::Both => Self::Both,
        }
    }
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum ActorArg {
    Human,
    Agent,
    Script,
    Adapter,
}

/// Milliseconds since the Unix epoch, for the audit trail.
///
/// The clock is read here, in the transport, and passed in. Nothing in the
/// core reads it — that is what lets a test produce the same journal twice.
fn now_millis() -> Option<u64> {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .ok()
        .map(|elapsed| elapsed.as_millis() as u64)
}

#[derive(Debug, Args)]
struct BoxArgs {
    /// Left edge.
    #[arg(long, default_value_t = 0.0)]
    x: f64,
    /// Top edge.
    #[arg(long, default_value_t = 0.0)]
    y: f64,
    /// Box width.
    #[arg(long, default_value_t = 100.0)]
    width: f64,
    /// Box height.
    #[arg(long, default_value_t = 100.0)]
    height: f64,
    /// Clockwise rotation in degrees about the box centre.
    #[arg(long, default_value_t = 0.0)]
    rotation: f64,
    /// Opacity from 0 to 1.
    #[arg(long, default_value_t = 1.0)]
    opacity: f64,
    /// Layer name.
    #[arg(long)]
    layer_name: Option<String>,
}

/// The box of a generated layer. Width and height default to the size the
/// generator made.
#[derive(Debug, Args)]
struct GeneratedBoxArgs {
    /// Left edge.
    #[arg(long, default_value_t = 0.0)]
    x: f64,
    /// Top edge.
    #[arg(long, default_value_t = 0.0)]
    y: f64,
    /// Box width. Default: the generated width, or the generated aspect
    /// ratio when only --height is set.
    #[arg(long)]
    width: Option<f64>,
    /// Box height. Default: the generated height, or the generated aspect
    /// ratio when only --width is set.
    #[arg(long)]
    height: Option<f64>,
    /// Layer name.
    #[arg(long)]
    layer_name: Option<String>,
}

impl GeneratedBoxArgs {
    /// `generated` is the size of the generated graphic. It is necessary
    /// only when exactly one of --width and --height is set.
    fn placement(&self, generated: Option<(f64, f64)>) -> assemblash_server::generated::Placement {
        // Without a size, the layer is placed at x and y at the generated
        // size; the size is known only after generating, so the shared code
        // fills it in. One side keeps the generated aspect ratio.
        let transform = match (self.width, self.height, generated) {
            (Some(width), Some(height), _) => Some(Transform::new(self.x, self.y, width, height)),
            (Some(width), None, Some((w, h))) if w > 0.0 => {
                Some(Transform::new(self.x, self.y, width, width * h / w))
            }
            (None, Some(height), Some((w, h))) if h > 0.0 => {
                Some(Transform::new(self.x, self.y, height * w / h, height))
            }
            _ => None,
        };
        assemblash_server::generated::Placement {
            position: None,
            origin: (self.x, self.y),
            centered: false,
            transform,
            name: self.layer_name.clone(),
        }
    }
}

/// How an export says what it noticed (FR-11).
///
/// A warning is never a failure and never changes a byte of the file, so the
/// default is one line each on standard error, where it cannot be confused
/// with the hash a script is reading off standard output.
#[derive(Debug, Args)]
struct WarningArgs {
    /// Print what the export noticed as a JSON array on standard output,
    /// under the hash, instead of one line each on standard error.
    #[arg(long = "warnings-json")]
    warnings_json: bool,
}

#[derive(Debug, Args)]
struct FontArgs {
    /// Directory of font files to load. Repeatable. Only fonts named here are
    /// available: the system font list is never consulted.
    #[arg(long = "font-dir")]
    font_dirs: Vec<PathBuf>,
    /// Font file to load. Repeatable.
    #[arg(long = "font")]
    font_files: Vec<PathBuf>,
    /// Font store to resolve the document's families against.
    ///
    /// Only the families the document actually names are loaded, so adding an
    /// unrelated font to the store cannot change an existing document's
    /// pixels.
    #[arg(long = "font-store", env = "ASSEMBLASH_FONT_STORE")]
    font_store: Option<PathBuf>,
}

impl FontArgs {
    fn names_nothing(&self) -> bool {
        self.font_dirs.is_empty() && self.font_files.is_empty() && self.font_store.is_none()
    }
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum Align {
    Left,
    Center,
    Right,
    /// Expand regular word spaces on wrapped lines. Keep paragraph-final lines natural.
    Justify,
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum Fit {
    Fill,
    Contain,
    Cover,
}

impl From<Align> for TextAlign {
    fn from(align: Align) -> Self {
        match align {
            Align::Left => Self::Left,
            Align::Center => Self::Center,
            Align::Right => Self::Right,
            Align::Justify => Self::Justify,
        }
    }
}

impl From<Fit> for ImageFit {
    fn from(fit: Fit) -> Self {
        match fit {
            Fit::Fill => Self::Fill,
            Fit::Contain => Self::Contain,
            Fit::Cover => Self::Cover,
        }
    }
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum FontStyleArg {
    Normal,
    Italic,
}

impl From<FontStyleArg> for FontStyle {
    fn from(style: FontStyleArg) -> Self {
        match style {
            FontStyleArg::Normal => Self::Normal,
            FontStyleArg::Italic => Self::Italic,
        }
    }
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum VerticalAlignArg {
    Top,
    Middle,
    Bottom,
}

impl From<VerticalAlignArg> for VerticalAlign {
    fn from(align: VerticalAlignArg) -> Self {
        match align {
            VerticalAlignArg::Top => Self::Top,
            VerticalAlignArg::Middle => Self::Middle,
            VerticalAlignArg::Bottom => Self::Bottom,
        }
    }
}

/// Everything `set` can change, with the file-valued flags already read.
///
/// One struct rather than a long argument list because `style` builds one of
/// these too: the two commands then cannot drift apart, whatever either of
/// them grows next.
#[derive(Debug, Default)]
struct LayerChange {
    name: Option<String>,
    x: Option<f64>,
    y: Option<f64>,
    width: Option<f64>,
    height: Option<f64>,
    rotation: Option<f64>,
    opacity: Option<f64>,
    visible: Option<bool>,
    locked: Option<bool>,
    blend: Option<String>,
    /// The effect stack as JSON, from `--effects` or `--effects-file`.
    effects: Option<String>,
    /// The text, from `--text` or `--text-file`.
    text: Option<String>,
    runs: Option<String>,
    font: Option<String>,
    size: Option<f64>,
    color: Option<String>,
    fill: Option<String>,
    stroke: Option<String>,
    stroke_width: Option<f64>,
    corner_radius: Option<f64>,
    path: Option<String>,
    dash: Option<Vec<f64>>,
    cap: Option<String>,
    join: Option<String>,
    marker_start: Option<String>,
    marker_end: Option<String>,
    align: Option<Align>,
    line_height: Option<f64>,
    paragraph_spacing: Option<f64>,
    weight: Option<u16>,
    font_style: Option<FontStyleArg>,
    letter_spacing: Option<f64>,
    vertical_align: Option<VerticalAlignArg>,
    fit: Option<Fit>,
    asset: Option<String>,
    clip_rect: bool,
    clip_radius: Option<f64>,
    clip_ellipse: bool,
    no_clip: bool,
    crop: Option<Vec<f64>>,
    no_crop: bool,
    flip_h: Option<bool>,
    flip_v: Option<bool>,
    allow_locked: bool,
}

impl LayerChange {
    /// The single `update` these flags mean, against the layer as it stands.
    ///
    /// Every field is listed rather than filled in from a default, so a new
    /// property on `UpdateLayer` stops this compiling until the CLI decides
    /// what to do about it.
    fn into_update(
        self,
        document: &Document,
        layer: String,
    ) -> Result<assemblash_core::ops::UpdateLayer, CliError> {
        let id = assemblash_core::LayerId::new(layer);
        let effects = self
            .effects
            .as_deref()
            .map(serde_json::from_str::<Vec<assemblash_core::document::Effect>>)
            .transpose()?;
        let transform = self.transform_for(document, &id);
        let stroke = self.stroke_update(document, &id)?;
        let shape = self.path.clone().map(|d| ShapeKind::Path {
            d,
            extra: Extras::new(),
        });
        let marker_start = self
            .marker_start
            .clone()
            .map(|value| line_marker("--marker-start", value))
            .transpose()?;
        let marker_end = self
            .marker_end
            .clone()
            .map(|value| line_marker("--marker-end", value))
            .transpose()?;
        if let Some(value) = &self.cap {
            if !matches!(value.as_str(), "butt" | "round" | "square") {
                return Err(CliError::BadStrokeCap {
                    value: value.clone(),
                });
            }
        }
        if let Some(value) = &self.join {
            if !matches!(value.as_str(), "miter" | "round" | "bevel") {
                return Err(CliError::BadStrokeJoin {
                    value: value.clone(),
                });
            }
        }
        let fill = self.fill.map(optional_color).transpose()?;
        let clip = if self.no_clip {
            Some(None)
        } else if self.clip_rect {
            Some(Some(Clip::Rect {
                corner_radius: self.clip_radius.unwrap_or(0.0),
                extra: Extras::new(),
            }))
        } else if self.clip_ellipse {
            Some(Some(Clip::Ellipse {
                extra: Extras::new(),
            }))
        } else {
            None
        };
        let crop = match (&self.crop, self.no_crop) {
            (_, true) => Some(None),
            (Some(values), false) => match values.as_slice() {
                [x, y, width, height] => Some(Some(Crop {
                    x: *x,
                    y: *y,
                    width: *width,
                    height: *height,
                    extra: Extras::new(),
                })),
                _ => return Err(CliError::CropNeedsFourNumbers),
            },
            (None, false) => None,
        };
        Ok(assemblash_core::ops::UpdateLayer {
            id,
            // An empty string is how a name is removed: `Some(None)` on the
            // wire, and nothing else on a command line can say it.
            name: self
                .name
                .map(|name| if name.is_empty() { None } else { Some(name) }),
            transform,
            opacity: self.opacity,
            visible: self.visible,
            locked: self.locked,
            blend_mode: self.blend.map(blend_mode),
            effects,
            text: self.text,
            runs: self
                .runs
                .as_deref()
                .map(serde_json::from_str::<Option<Vec<serde_json::Value>>>)
                .transpose()?
                .flatten(),
            font_family: self.font,
            font_size: self.size,
            color: self.color.map(optional_color).transpose()?,
            fill,
            stroke,
            corner_radius: self.corner_radius,
            shape,
            marker_start,
            marker_end,
            align: self.align.map(Into::into),
            line_height: self.line_height,
            paragraph_spacing: self.paragraph_spacing,
            font_weight: self.weight,
            font_style: self.font_style.map(Into::into),
            letter_spacing: self.letter_spacing,
            vertical_align: self.vertical_align.map(Into::into),
            fit: self.fit.map(Into::into),
            asset: self.asset.map(assemblash_core::AssetId::new),
            clip,
            crop,
            flip_horizontal: self.flip_h,
            flip_vertical: self.flip_v,
            allow_locked: self.allow_locked,
        })
    }

    /// Builds the whole nullable stroke update from the flags and the layer's
    /// current stroke. A width has no useful meaning without a colour, so a
    /// shape with no existing stroke must be given `--stroke` as well. The
    /// dash and cap/join flags ride the same stroke: they change the stroke
    /// the layer has, so a layer with no stroke is refused until one is
    /// named.
    fn stroke_update(
        &self,
        document: &Document,
        id: &assemblash_core::LayerId,
    ) -> Result<Option<Option<Stroke>>, CliError> {
        let styling = self.dash.is_some() || self.cap.is_some() || self.join.is_some();
        let current = document.find_layer(id).and_then(|layer| match &layer.kind {
            LayerKind::Shape(shape) => shape.stroke.clone(),
            _ => None,
        });
        match (self.stroke.as_deref(), self.stroke_width) {
            (None, None) if !styling => Ok(None),
            (Some("none"), _) => {
                if styling {
                    return Err(CliError::StrokeStyleNeedsStroke {
                        what: "--dash, --cap, or --join",
                    });
                }
                Ok(Some(None))
            }
            (None, Some(width)) => {
                match current {
                    Some(current) => {
                        Ok(Some(Some(self.finish_stroke(current.color.clone(), width))))
                    }
                    None if styling => Err(CliError::StrokeStyleNeedsStroke { what: "a stroke" }),
                    // Let the operation layer give the typed wrong-kind
                    // refusal for a non-shape rather than making the CLI
                    // invent one; a shape with no stroke is refused by name.
                    None => {
                        if document.find_layer(id).is_some() {
                            Err(CliError::StrokeColorNeeded)
                        } else {
                            Ok(Some(Some(plain_stroke(Color::new("#000000"), width))))
                        }
                    }
                }
            }
            (Some(color), width) => {
                let width = width
                    .or_else(|| current.as_ref().map(|stroke| stroke.width))
                    .unwrap_or(1.0);
                Ok(Some(Some(self.finish_stroke(parse_paint(color)?, width))))
            }
            (None, None) => {
                let Some(current) = current else {
                    return Err(CliError::StrokeStyleNeedsStroke { what: "a stroke" });
                };
                Ok(Some(Some(self.finish_stroke(current.color, current.width))))
            }
        }
    }

    /// Applies the `--dash`, `--cap`, and `--join` flags to a stroke built
    /// from a colour and width. Values outside the engine's limits are not
    /// checked here: the operation layer refuses them in its own words, at
    /// the moment the update is applied.
    fn finish_stroke(&self, color: Color, width: f64) -> Stroke {
        Stroke {
            color,
            width,
            dash_array: self.dash.clone(),
            line_cap: self.cap.as_deref().map(line_cap),
            line_join: self.join.as_deref().map(line_join),
            extra: Extras::new(),
        }
    }

    /// The whole transform, when any part of it was named.
    ///
    /// An `update` replaces the transform outright, so the fields nobody
    /// mentioned are read back off the layer: `--x` has to move a layer
    /// without also resizing it. A layer that is not there yields nothing,
    /// and the operation layer refuses the update by id, as it would anyway.
    fn transform_for(
        &self,
        document: &Document,
        id: &assemblash_core::LayerId,
    ) -> Option<Transform> {
        if self.x.is_none()
            && self.y.is_none()
            && self.width.is_none()
            && self.height.is_none()
            && self.rotation.is_none()
        {
            return None;
        }
        let current = document.find_layer(id)?.transform.clone();
        Some(Transform {
            x: self.x.unwrap_or(current.x),
            y: self.y.unwrap_or(current.y),
            width: self.width.unwrap_or(current.width),
            height: self.height.unwrap_or(current.height),
            rotation: self.rotation.unwrap_or(current.rotation),
            // Flips are update-payload flags, not box flags; a box-only
            // change keeps whatever flips the layer already has.
            flip_horizontal: current.flip_horizontal,
            flip_vertical: current.flip_vertical,
            extra: current.extra,
        })
    }
}

/// A blend mode name, parsed the way the document format parses it.
///
/// Through serde so the CLI accepts exactly what the document format accepts,
/// including the kebab-case spellings, and an unknown name becomes `Other` —
/// which the operation layer then refuses by name.
fn blend_mode(raw: String) -> assemblash_core::BlendMode {
    serde_json::from_value(serde_json::Value::String(raw.clone()))
        .unwrap_or(assemblash_core::BlendMode::Other(raw))
}

/// Parses a solid colour or a JSON paint. Prefix a path with `@` to read JSON
/// from a file. The operation layer receives the typed paint value.
fn parse_paint(raw: &str) -> Result<Color, CliError> {
    if let Some(path) = raw.strip_prefix('@') {
        let text = read_text_file(Path::new(path))?;
        return serde_json::from_str(&text).map_err(|source| CliError::PaintJson { source });
    }
    if raw.starts_with('#') || raw.starts_with("asset_") {
        return Ok(Color::new(raw));
    }
    serde_json::from_str(raw).map_err(|source| CliError::PaintJson { source })
}

/// Parses the CLI's nullable paint spelling. `none` clears an optional paint.
/// Reads `--bleed`/`--margins` and their `--no-` flag into the request shape:
/// absent keeps the value, the `--no-` flag clears it.
fn optional_insets(
    flag: &'static str,
    raw: Option<String>,
    clear: bool,
) -> Result<Option<Option<assemblash_core::Insets>>, CliError> {
    if clear {
        return Ok(Some(None));
    }
    let Some(raw) = raw else { return Ok(None) };
    let bad = || CliError::Insets {
        flag,
        value: raw.clone(),
    };
    let numbers = raw
        .split(',')
        .map(|part| part.trim().parse::<f64>())
        .collect::<Result<Vec<_>, _>>()
        .map_err(|_| bad())?;
    let insets = match numbers.as_slice() {
        [all] => assemblash_core::Insets::uniform(*all),
        [top, right, bottom, left] => assemblash_core::Insets {
            top: *top,
            right: *right,
            bottom: *bottom,
            left: *left,
            ..assemblash_core::Insets::default()
        },
        _ => return Err(bad()),
    };
    Ok(Some(Some(insets)))
}

/// Reads `--guides` and `--no-guides` into the request shape: absent keeps
/// the guides, `--no-guides` and an empty value clear them.
fn optional_guides(
    raw: Option<String>,
    clear: bool,
) -> Result<Option<Vec<assemblash_core::GuideEntry>>, CliError> {
    if clear {
        return Ok(Some(Vec::new()));
    }
    let Some(raw) = raw else { return Ok(None) };
    if raw.trim().is_empty() {
        return Ok(Some(Vec::new()));
    }
    raw.split(',')
        .map(|part| {
            let bad = || CliError::Guides(part.trim().to_owned());
            let (axis, position) = part.split_once(':').ok_or_else(bad)?;
            let axis = match axis.trim() {
                "v" | "vertical" => assemblash_core::GuideAxis::Vertical,
                "h" | "horizontal" => assemblash_core::GuideAxis::Horizontal,
                _ => return Err(bad()),
            };
            let position = position.trim().parse::<f64>().map_err(|_| bad())?;
            // JSON has no text for these, so a running editor cannot get them.
            if !position.is_finite() {
                return Err(bad());
            }
            Ok(assemblash_core::Guide {
                axis,
                position,
                extra: Extras::new(),
            }
            .into())
        })
        .collect::<Result<Vec<_>, _>>()
        .map(Some)
}

fn optional_color(raw: String) -> Result<Option<Color>, CliError> {
    if raw == "none" {
        Ok(None)
    } else {
        parse_paint(&raw).map(Some)
    }
}

/// A stroke with only the paint set: no dash pattern, no cap or join, no
/// captured keys.
fn plain_stroke(color: Color, width: f64) -> Stroke {
    Stroke {
        color,
        width,
        dash_array: None,
        line_cap: None,
        line_join: None,
        extra: assemblash_core::document::Extras::new(),
    }
}

/// A `--cap` value, refusing a word the engine does not draw rather than
/// storing it as a catch-all: a typo should be named at the command line,
/// not ride the document until render time.
fn line_cap(raw: &str) -> LineCap {
    match raw {
        "butt" => LineCap::Butt,
        "round" => LineCap::Round,
        "square" => LineCap::Square,
        other => LineCap::Other(other.into()),
    }
}

/// A `--join` value. See `line_cap`.
fn line_join(raw: &str) -> LineJoin {
    match raw {
        "miter" => LineJoin::Miter,
        "round" => LineJoin::Round,
        "bevel" => LineJoin::Bevel,
        other => LineJoin::Other(other.into()),
    }
}

/// A `--marker-start`/`--marker-end` value. Unlike a cap or join there is no
/// catch-all: `none` is a real word on the command line, so an unknown one is
/// a typo and is named here rather than riding the document.
fn line_marker(flag: &'static str, raw: String) -> Result<LineMarker, CliError> {
    match raw.as_str() {
        "none" => Ok(LineMarker::None),
        "arrow" => Ok(LineMarker::Arrow),
        "circle" => Ok(LineMarker::Circle),
        _ => Err(CliError::BadMarker { flag, value: raw }),
    }
}

/// Whichever of an inline flag and its `--…-file` twin was given.
///
/// They conflict at the parser, so at most one is ever `Some`.
fn inline_or_file(
    inline: Option<String>,
    file: Option<PathBuf>,
) -> Result<Option<String>, CliError> {
    match (inline, file) {
        (Some(text), _) => Ok(Some(text)),
        (None, Some(path)) => read_text_file(&path).map(Some),
        (None, None) => Ok(None),
    }
}

/// Says what was written, and what the export noticed on the way.
///
/// The path and its hash go to standard output, because comparing that hash
/// across transports is how the release proves three surfaces drive one
/// engine. Warnings go to standard error unless they were asked for as JSON,
/// so nothing can mistake one for the other — and neither changes the exit
/// status, because a warning is not a failure (FR-11).
fn report_written(
    path: &Path,
    bytes: &[u8],
    noticed: &[ExportWarning],
    args: &WarningArgs,
) -> Result<(), CliError> {
    println!("{}\t{}", path.display(), storage::hash_bytes(bytes));
    print_warnings(noticed, args)
}

/// Prints what an export noticed: a JSON array on standard output with
/// `--warnings-json`, otherwise one line each on standard error.
fn print_warnings(noticed: &[ExportWarning], args: &WarningArgs) -> Result<(), CliError> {
    if args.warnings_json {
        println!("{}", serde_json::to_string(noticed)?);
    } else {
        for warning in noticed {
            let layer = warning
                .layer_id
                .as_ref()
                .map(assemblash_core::LayerId::as_str)
                .unwrap_or_default();
            match (&warning.project, &warning.page_id) {
                // A page of a page set: the project is a fourth column. A
                // selected page of a project: its id is a fifth one.
                (Some(project), Some(page)) => eprintln!(
                    "{}\t{}\t{}\t{}\t{}",
                    warning.code, layer, warning.message, project, page
                ),
                (Some(project), None) => eprintln!(
                    "{}\t{}\t{}\t{}",
                    warning.code, layer, warning.message, project
                ),
                (None, _) => eprintln!("{}\t{}\t{}", warning.code, layer, warning.message),
            }
        }
    }
    Ok(())
}

/// A refusal of the shared render module, in the CLI's `message (code)`
/// shape.
fn run_page_command(command: PageCommand) -> Result<(), CliError> {
    use assemblash_server::pages::PageChange;

    let (project, change, who) = match command {
        PageCommand::List { project, json } => {
            let list = open_target(&project, true)?.page_list()?;
            if json {
                println!("{}", serde_json::to_string_pretty(&list)?);
            } else {
                for page in &list.pages {
                    let root = if page.page_id == list.root {
                        "\troot"
                    } else {
                        ""
                    };
                    println!("{}\t{}x{}{root}", page.page_id, page.width, page.height);
                }
            }
            return Ok(());
        }
        PageCommand::Add {
            project,
            at,
            width,
            height,
            who,
        } => (project, PageChange::Insert { at, width, height }, who),
        PageCommand::AddImages {
            project,
            files,
            at,
            who,
        } => {
            refuse_expect_version(&who)?;
            let mut target = open_target(&project, true)?;
            let mut assets = Vec::with_capacity(files.len());
            for file in &files {
                assets.push(target.import_for_new_page(file)?.to_string());
            }
            let outcome =
                target.change_pages(PageChange::InsertImages { assets, at }, &who.actor())?;
            for page in outcome.page_ids {
                println!("{page}");
            }
            return Ok(());
        }
        PageCommand::Duplicate {
            project,
            page_id,
            who,
        } => (project, PageChange::Duplicate { page_id }, who),
        PageCommand::Move {
            project,
            page_id,
            to,
            who,
        } => (project, PageChange::Move { page_id, to }, who),
        PageCommand::Remove {
            project,
            page_id,
            who,
        } => (project, PageChange::Remove { page_id }, who),
    };
    refuse_expect_version(&who)?;
    let outcome = open_target(&project, true)?.change_pages(change, &who.actor())?;
    for page in outcome.page_ids {
        println!("{page}");
    }
    Ok(())
}

/// `--expect-version` is the version of one document. A page change has no
/// such version, so the option is refused instead of being ignored.
fn refuse_expect_version(who: &ActorArgs) -> Result<(), CliError> {
    if who.expect_version.is_some() {
        return Err(CliError::Usage(
            "--expect-version is the version of one page and does not guard a page change; \
             run `assemblash page list` first, and leave the option out"
                .to_owned(),
        ));
    }
    Ok(())
}

fn api_error(error: assemblash_server::ApiError) -> CliError {
    CliError::Rendering {
        code: error.code(),
        message: error.message().to_owned(),
    }
}

impl From<assemblash_server::export_files::OutputError> for CliError {
    fn from(error: assemblash_server::export_files::OutputError) -> Self {
        use assemblash_server::export_files::OutputError;
        match error {
            OutputError::Io { path, source, .. } => Self::Write { path, source },
            refused => api_error(refused.into()),
        }
    }
}

impl From<assemblash_server::ApiError> for CliError {
    fn from(error: assemblash_server::ApiError) -> Self {
        api_error(error)
    }
}

/// `export --pages`: the pages of a page set, read from the workspace without
/// a lock, into one file.
///
/// Each page renders with its own project's assets. With no font flag, the
/// fonts come from the workspace's own font store.
fn export_page_set(
    pages: &assemblash_server::render::PageRequest,
    settings: assemblash_server::render::ExportSettings,
    scale: f32,
    out: &Path,
    workspace: Workspace,
    fonts: FontArgs,
    warnings: &WarningArgs,
) -> Result<(), CliError> {
    use assemblash_server::render;
    let resolved = workspace.resolve_page_set(&pages.set)?;
    let selected = pages.select(&resolved).map_err(api_error)?;
    render::check_page_count(settings, selected.len()).map_err(api_error)?;
    let fonts = if fonts.names_nothing() {
        FontArgs {
            font_dirs: Vec::new(),
            font_files: Vec::new(),
            font_store: Some(workspace.fonts_dir()),
        }
    } else {
        fonts
    };
    let mut sources = Vec::with_capacity(selected.len());
    for page in selected {
        let directory = workspace.existing_project_dir(&page.project)?;
        let session = Session::open_read_only(&directory)?;
        let (document, _) = assemblash_server::pages::page_of_set(&session).map_err(api_error)?;
        sources.push(render::PageSource {
            page: None,
            project: page.project.to_string(),
            document,
            directory,
        });
    }
    // The fonts and assets of a page are loaded on the thread that renders
    // it. A raster PDF lets go of them when the page is done. A vector PDF
    // keeps the parsed page, with its fonts and images, until the whole PDF
    // is written.
    let load = |page: &render::PageSource| load_page_assets(&fonts, page);
    let rendered = render::render_page_sources(&sources, load, scale, settings)?;
    let read: Vec<PathBuf> = sources.into_iter().map(|page| page.directory).collect();
    write_file(out, &rendered.rendered.bytes, &read)?;
    report_written(out, &rendered.rendered.bytes, &rendered.warnings, warnings)
}

/// The fonts and assets of one page, for the thread that renders it.
fn load_page_assets(
    fonts: &FontArgs,
    page: &assemblash_server::render::PageSource,
) -> Result<assemblash_server::render::PageAssets, CliError> {
    let hrefs = assemblash_renderer::data_uris(&page.document, &page.directory)?;
    Ok(assemblash_server::render::PageAssets {
        fonts: load_fonts(fonts, &page.document)?,
        hrefs: std::sync::Arc::new(hrefs),
    })
}

/// `export` with `--page-numbers`, `--page-ids`, `--expect-pages` or
/// `--separate-files`. The project is read without the lock.
fn export_selection(
    project: &Path,
    selection: &assemblash_server::page_selection::PageSelection,
    settings: assemblash_server::render::ExportSettings,
    scale: f32,
    out: &Path,
    fonts: &FontArgs,
    warnings: &WarningArgs,
) -> Result<(), CliError> {
    use assemblash_server::render;
    let output = render::ExportOutput::given(out, project)?;
    let root = open_root(project)?;
    let sources = selection
        .read_from(project, &root, &project.display().to_string())
        .map_err(api_error)?;
    let written = render::export_selected_pages(
        &output,
        &sources,
        |page| load_page_assets(fonts, page),
        scale,
        settings,
        selection.separate(),
        || {
            selection
                .check_before_write(project, &root.id)
                .map_err(api_error)
        },
    )?;
    for file in &written.files {
        println!(
            "{}\t{}",
            output.folder().path_of(&file.name).display(),
            file.hash
        );
    }
    print_warnings(&written.warnings, warnings)
}

/// The root page of a project that is exported, read without the lock.
///
/// The root page is `document.json`, and the project is known by it: its page
/// list is good for that page only. So a project with a damaged
/// `document.json` exports no page, also not another one.
fn open_root(project: &Path) -> Result<Document, CliError> {
    match Session::open_read_only(project) {
        Ok(session) => Ok(session.document().clone()),
        Err(SessionError::Storage(
            error @ (StorageError::MalformedDocument { .. } | StorageError::InvalidDocument { .. }),
        )) => Err(CliError::RootPage(error)),
        Err(error) => Err(error.into()),
    }
}

/// The documents of a project that a read-only command uses, read without
/// the lock: the page `--page` names, or the root page (D63). With
/// `every_page`, for a PDF export without `--page`: every page, in order.
fn read_documents(project: &Path, every_page: bool) -> Result<Vec<Document>, CliError> {
    let root = Session::open_read_only(project)?.document().clone();
    let list = assemblash_core::pages::read_page_list(project, &root)?;
    Ok(assemblash_server::pages::select_documents(
        &root,
        &list,
        |page| {
            Ok(assemblash_core::pages::read_page_document(
                project, &root, page,
            )?)
        },
        forward::page().map(|page| page.as_str()),
        every_page,
    )?)
}

/// [`read_documents`] for one page.
fn read_document(project: &Path) -> Result<Document, CliError> {
    let mut documents = read_documents(project, false)?;
    Ok(documents.remove(0))
}

/// `export` of a PDF that holds every page of a project.
fn export_project_pages(
    project: &Path,
    documents: Vec<Document>,
    settings: assemblash_server::render::ExportSettings,
    scale: f32,
    out: &Path,
    fonts: FontArgs,
    warnings: &WarningArgs,
) -> Result<(), CliError> {
    use assemblash_server::render;
    let name = project.display().to_string();
    let sources: Vec<render::PageSource> = documents
        .into_iter()
        .map(|document| render::PageSource {
            page: None,
            project: name.clone(),
            document,
            directory: project.to_path_buf(),
        })
        .collect();
    let load = |page: &render::PageSource| load_page_assets(&fonts, page);
    let rendered = render::render_page_sources(&sources, load, scale, settings)?;
    write_file(out, &rendered.rendered.bytes, &[project.to_path_buf()])?;
    report_written(out, &rendered.rendered.bytes, &rendered.warnings, warnings)
}

/// Reads a file a flag named, saying which path failed and what it was for.
fn read_text_file(path: &Path) -> Result<String, CliError> {
    std::fs::read_to_string(path).map_err(|source| CliError::Read {
        path: path.to_path_buf(),
        source,
    })
}

/// Applies one `update` built from `set`'s flags, and names what changed.
fn run_set(
    project: &Path,
    layer: String,
    change: LayerChange,
    who: &ActorArgs,
) -> Result<(), CliError> {
    let mut target = open_target(project, false)?;
    let update = change.into_update(target.document()?, layer)?;
    let outcome = target.apply(&Operation::Update(update), &who.actor(), who.expect_version)?;
    for id in &outcome.changed {
        println!("{id}");
    }
    Ok(())
}

fn main() -> ExitCode {
    // A previous self-update leaves the replaced binary behind as
    // `<name>.old` (decision D28, U4); this start is the "next start" that
    // deletes it. Best effort by design: a file that will not delete must
    // never stop the program from starting.
    assemblash_renderer::update::remove_old_binary();
    let cli = Cli::parse();
    forward::set_no_forward(cli.no_forward);
    if let Err(error) = forward::set_page(cli.page.clone()) {
        eprintln!("error: {error}");
        return ExitCode::from(2);
    }
    let command = cli.command.unwrap_or(Command::Serve {
        workspace: None,
        port: None,
        // A double-click serves the person at the keyboard, so loopback and
        // the config default is right; anything wider is an explicit choice.
        bind: None,
        ui_dir: None,
        // Double-clicked: there is no console to press Ctrl-C in, so the
        // interface is allowed to stop it, and a browser is opened.
        friendly: true,
        // Implied by friendly, and set here too so the field is not a lie
        // about what was asked for.
        reclaim_stale_locks: true,
    });
    match run(command) {
        Ok(()) => {
            forward::notify_local_write();
            ExitCode::SUCCESS
        }
        Err(error) => {
            eprintln!("error: {error}");
            ExitCode::FAILURE
        }
    }
}

/// Anything the CLI can fail with, flattened to one message for the user.
#[derive(Debug, thiserror::Error)]
enum CliError {
    #[error("an editor runs at {url}, and {reason}. Nothing was started")]
    UnclearEditor { url: String, reason: String },
    #[error(transparent)]
    Storage(#[from] StorageError),
    #[error(transparent)]
    Render(#[from] assemblash_renderer::RenderError),
    #[error("{0}. This file holds the project information, so no page can be exported")]
    RootPage(#[source] StorageError),
    #[error("{source}; font store at {store}")]
    RenderFontStore {
        store: PathBuf,
        #[source]
        source: assemblash_renderer::RenderError,
    },
    #[error("writing {path}: {source}")]
    Write {
        path: PathBuf,
        source: std::io::Error,
    },
    #[error("reading {path}: {source}")]
    Read {
        path: PathBuf,
        source: std::io::Error,
    },
    #[error("no slot named {name:?} in this document")]
    NoSuchSlot { name: String },

    #[error("{path} already contains a project")]
    ProjectExists { path: PathBuf },
    #[error("serialising the document: {0}")]
    Json(#[from] serde_json::Error),
    #[error("parsing paint JSON: {source}")]
    PaintJson { source: serde_json::Error },
    #[error(transparent)]
    Session(#[from] SessionError),
    #[error(transparent)]
    Pages(assemblash_core::pages::PagesError),
    #[error("{locked} (projectLocked); {hint}")]
    NotForwarded { locked: String, hint: String },
    #[error("{message}")]
    Editor { code: String, message: String },
    #[error("the editor at {url} did not answer: {message}")]
    EditorUnreachable { url: String, message: String },
    #[error("{} ({})", .0, .0.code())]
    PageSet(#[from] assemblash_core::page_sets::PageSetError),
    #[error("--{flag} takes one number or four numbers as top,right,bottom,left, got {value:?}")]
    Insets { flag: &'static str, value: String },
    #[error(
        "--guides takes guides as v:POSITION or h:POSITION with a comma between them, got {0:?}"
    )]
    Guides(String),
    #[error(
        "the running editor is older than 1.17.5 and does not know guides. Nothing was changed. \
         Close the editor, start the newer version, and try again"
    )]
    EditorBeforeGuides,
    #[error("{0} (colorSpaceNotSupported)")]
    ColorSpace(#[from] assemblash_core::color_space::ColorSpaceNotSupported),
    #[error(transparent)]
    FontStore(#[from] FontStoreError),
    #[error(transparent)]
    Install(#[from] InstallError),
    #[error("this document uses text, so name its fonts: --font, --font-dir, or --font-store")]
    NoFonts,
    #[error("say which font to install: a family name, or --pack")]
    InstallTarget,
    #[error("say where to write it: a path, or --out")]
    NoOutput,
    #[error("{0}")]
    Usage(String),
    #[error(
        "give a project directory or --pages, not both; with --pages, the one path is the \
         output file"
    )]
    ProjectAndPages,
    #[error(
        "--timestamp records a time in the PNG metadata, and format {format} has no such \
         field; omit --timestamp (timestampNeedsPng)"
    )]
    TimestampNeedsPng { format: &'static str },
    #[error("say which file to import: a path, or --file")]
    NoInput,
    #[error("say which path to draw: the d string, or --d")]
    NoPath,
    #[error("say what the preset sets: --properties, or --properties-file")]
    NoProperties,
    #[error("say where the font store is: --font-store")]
    NoStore,
    #[error("a crop is four numbers: X,Y,W,H in source pixels")]
    CropNeedsFourNumbers,
    #[error(
        "a stroke colour is needed: pass --stroke COLOR when the layer has no existing stroke"
    )]
    StrokeColorNeeded,
    #[error("{what} is needed: pass --stroke COLOR when the layer has no existing stroke")]
    StrokeStyleNeedsStroke { what: &'static str },
    #[error("unknown {flag} value {value:?}: expected none, arrow, or circle")]
    BadMarker { flag: &'static str, value: String },
    #[error("unknown --cap value {value:?}: expected butt, round, or square")]
    BadStrokeCap { value: String },
    #[error("unknown --join value {value:?}: expected miter, round, or bevel")]
    BadStrokeJoin { value: String },
    #[error("{message} ({code})")]
    Rendering { code: &'static str, message: String },
    #[error("font family {family:?} is not in the font store at {store}; available: {available}")]
    FontNotInstalled {
        family: String,
        store: PathBuf,
        available: String,
    },
    #[error(transparent)]
    Workspace(#[from] assemblash_core::WorkspaceError),
    #[error(transparent)]
    Serve(#[from] assemblash_server::ServeError),
    #[error(transparent)]
    Mcp(#[from] assemblash_mcp::McpError),
    #[error("starting the server: {source}")]
    Runtime { source: std::io::Error },
    #[error("could not restart Studio: {0}")]
    Restart(&'static str),
    #[error(transparent)]
    Update(#[from] assemblash_renderer::update::UpdateError),
    #[error(
        "this install was placed by {manager}; upgrade it with that package manager instead \
         (for example `winget upgrade assemblash` or `brew upgrade assemblash`)"
    )]
    ManagedInstall { manager: &'static str },
}

impl From<assemblash_core::pages::PagesError> for CliError {
    /// Keeps session and storage errors as they were, so their messages and
    /// codes do not change for a project without pages.
    fn from(error: assemblash_core::pages::PagesError) -> Self {
        use assemblash_core::pages::PagesError;
        match error {
            PagesError::Session(session) => Self::Session(session),
            PagesError::Storage(storage) => Self::Storage(storage),
            other => Self::Pages(other),
        }
    }
}

/// The release feed endpoint, or the test override of it.
///
/// `ASSEMBLASH_UPDATE_FEED` exists so the exit tests can point this command
/// at a local HTTP server: CI never reaches the network.
fn feed_endpoint() -> String {
    std::env::var("ASSEMBLASH_UPDATE_FEED")
        .unwrap_or_else(|_| assemblash_renderer::update::RELEASES_ATOM.to_owned())
}

/// The release download base, or the test override of it.
fn download_base() -> String {
    std::env::var("ASSEMBLASH_UPDATE_DOWNLOAD")
        .unwrap_or_else(|_| assemblash_renderer::update::RELEASES_DOWNLOAD.to_owned())
}

/// `assemblash upgrade` (decision D28, U3 + U4 + U6).
///
/// `--check` prints the local and the latest version and installs nothing.
/// Without it, a swappable install is replaced in place after the download
/// verifies; a managed install is refused with advice, never swapped.
fn run_upgrade(check: bool, workspace: Option<PathBuf>) -> Result<(), CliError> {
    use assemblash_renderer::update::{self, HttpReleaseFetcher, Installation};
    let _workspace = open_workspace(workspace)?;
    let local = env!("CARGO_PKG_VERSION");
    let release = update::check(&feed_endpoint(), local, &HttpReleaseFetcher)?;
    if check {
        println!("local: {local}");
        println!("latest: {}", release.version);
        return Ok(());
    }
    let install = Installation::current()?;
    if let Some(manager) = install.manager() {
        return Err(CliError::ManagedInstall { manager });
    }
    if !update::is_newer(local, &release.version) {
        println!(
            "already up to date (local {local}, latest {})",
            release.version
        );
        return Ok(());
    }
    let verified = install.prepare(
        &download_base(),
        &update::tag_of(&release.version),
        &HttpReleaseFetcher,
    )?;
    let mut replacement = verified.replace()?;
    if let Err(error) = restart::verify_installation(&replacement, &release.version) {
        replacement.rollback()?;
        return Err(error);
    }
    replacement.confirm();
    println!(
        "updated to {}; restart Assemblash to run the new version",
        release.version
    );
    Ok(())
}

fn run(command: Command) -> Result<(), CliError> {
    match command {
        Command::New {
            project,
            width,
            height,
            background,
            name,
            from,
        } => {
            if project.join(storage::DOCUMENT_FILE).exists() {
                return Err(CliError::ProjectExists { path: project });
            }
            forward::local_writer(&project);
            if let Some(source) = from {
                let document = assemblash_core::copy::duplicate(
                    &source,
                    &project,
                    name,
                    now_millis(),
                    &mut UlidIdSource,
                )?;
                println!("{}", document.id);
                return Ok(());
            }
            let mut document = Document::new(&mut UlidIdSource, width, height);
            document.name = name;
            assemblash_core::ops::apply(
                &mut document,
                &Operation::UpdateCanvas(UpdateCanvas {
                    background: background.map(optional_color).transpose()?,
                    ..UpdateCanvas::default()
                }),
                &mut UlidIdSource,
            )
            .map_err(|error| match error {
                assemblash_core::ops::OpError::Invalid(source) => {
                    SessionError::Storage(StorageError::InvalidDocument {
                        path: project.join(storage::DOCUMENT_FILE),
                        source,
                    })
                }
                error => SessionError::Operation(error),
            })?;
            let session = Session::create(&project, document, now_millis())?;
            println!("{}", session.document().id);
            Ok(())
        }

        Command::AddText {
            project,
            text,
            runs,
            runs_file,
            font,
            size,
            color,
            align,
            line_height,
            paragraph_spacing,
            weight,
            font_style,
            letter_spacing,
            vertical_align,
            stroke,
            stroke_width,
            font_store,
            box_,
            who,
        } => {
            if let Some(directory) = &font_store {
                check_family_installed(directory, &font)?;
            }
            let mut target = open_target(&project, true)?;
            let outcome = add_layer(
                &mut target,
                NewLayerKind::Text {
                    text,
                    font_family: font,
                    font_size: size,
                    color: optional_color(color)?,
                    align: align.into(),
                    line_height,
                    paragraph_spacing,
                    font_weight: weight,
                    font_style: font_style.into(),
                    letter_spacing,
                    stroke: stroke
                        .map(optional_color)
                        .transpose()?
                        .flatten()
                        .map(|color| plain_stroke(color, stroke_width.unwrap_or(1.0))),
                    vertical_align: vertical_align.into(),
                    runs: inline_or_file(runs, runs_file)?
                        .as_deref()
                        .map(serde_json::from_str::<Vec<serde_json::Value>>)
                        .transpose()?
                        .unwrap_or_default(),
                },
                &box_,
                &who,
            )?;
            print_created(&outcome);
            Ok(())
        }

        Command::AddRect {
            project,
            fill,
            stroke,
            stroke_width,
            corner_radius,
            box_,
            who,
        } => {
            let mut target = open_target(&project, true)?;
            let outcome = add_layer(
                &mut target,
                NewLayerKind::Shape {
                    shape: ShapeKind::Rect {
                        corner_radius,
                        extra: Extras::new(),
                    },
                    fill: optional_color(fill)?,
                    stroke: stroke
                        .map(optional_color)
                        .transpose()?
                        .flatten()
                        .map(|color| plain_stroke(color, stroke_width)),
                },
                &box_,
                &who,
            )?;
            print_created(&outcome);
            Ok(())
        }

        Command::AddEllipse {
            project,
            fill,
            stroke,
            stroke_width,
            box_,
            who,
        } => {
            let mut target = open_target(&project, true)?;
            let outcome = add_layer(
                &mut target,
                NewLayerKind::Shape {
                    shape: ShapeKind::Ellipse {
                        extra: Extras::new(),
                    },
                    fill: optional_color(fill)?,
                    stroke: stroke
                        .map(optional_color)
                        .transpose()?
                        .flatten()
                        .map(|color| plain_stroke(color, stroke_width)),
                },
                &box_,
                &who,
            )?;
            print_created(&outcome);
            Ok(())
        }

        Command::AddLine {
            project,
            stroke,
            stroke_width,
            box_,
            who,
        } => {
            let mut target = open_target(&project, true)?;
            let outcome = add_layer(
                &mut target,
                NewLayerKind::Shape {
                    shape: ShapeKind::Line {
                        marker_start: None,
                        marker_end: None,
                        extra: Extras::new(),
                    },
                    fill: None,
                    stroke: optional_color(stroke)?.map(|color| plain_stroke(color, stroke_width)),
                },
                &box_,
                &who,
            )?;
            print_created(&outcome);
            Ok(())
        }

        Command::AddPath {
            project,
            input,
            d,
            fill,
            stroke,
            stroke_width,
            box_,
            who,
        } => {
            let d = input.or(d).ok_or(CliError::NoPath)?;
            let mut target = open_target(&project, true)?;
            let outcome = add_layer(
                &mut target,
                NewLayerKind::Shape {
                    shape: ShapeKind::Path {
                        d,
                        extra: Extras::new(),
                    },
                    fill: optional_color(fill)?,
                    stroke: stroke
                        .map(optional_color)
                        .transpose()?
                        .flatten()
                        .map(|color| plain_stroke(color, stroke_width)),
                },
                &box_,
                &who,
            )?;
            print_created(&outcome);
            Ok(())
        }

        Command::AddImage {
            project,
            input,
            file,
            fit,
            box_,
            who,
        } => {
            let file = input.or(file).ok_or(CliError::NoInput)?;
            let mut target = open_target(&project, true)?;
            let asset_id = target.import(&file)?.0;
            let outcome = add_layer(
                &mut target,
                NewLayerKind::Image {
                    asset: asset_id,
                    fit: fit.into(),
                },
                &box_,
                &who,
            )?;
            print_created(&outcome);
            Ok(())
        }

        Command::AddSvg {
            project,
            input,
            file,
            fit,
            box_,
            who,
        } => {
            let file = input.or(file).ok_or(CliError::NoInput)?;
            let mut target = open_target(&project, true)?;
            let (asset_id, report) = target.import(&file)?;
            let outcome = add_layer(
                &mut target,
                NewLayerKind::Svg {
                    asset: asset_id,
                    fit: fit.into(),
                },
                &box_,
                &who,
            )?;

            // Say what was taken out. Silently altering someone's artwork
            // would be worse than refusing it.
            if let Some(report) = report.filter(|r| !r.is_clean()) {
                for (label, items) in [
                    ("elements", &report.removed_elements),
                    ("attributes", &report.removed_attributes),
                    ("external references", &report.removed_references),
                ] {
                    if !items.is_empty() {
                        eprintln!(
                            "removed unsafe {label}: {}",
                            items.iter().cloned().collect::<Vec<_>>().join(", ")
                        );
                    }
                }
            }

            print_created(&outcome);
            Ok(())
        }

        Command::AddChart {
            project,
            spec,
            csv,
            chart_type,
            title,
            font_family,
            text_color,
            box_,
            fonts,
            who,
        } => {
            let spec = match (spec, csv) {
                (Some(path), _) => read_spec(&path, "chart")?,
                (None, Some(path)) => {
                    let name = chart_type.unwrap_or_default();
                    let parsed = ChartType::parse(&name).ok_or_else(|| {
                        CliError::Usage(format!(
                            "chart type {name:?} is not one of: bar, column, line, area, pie, \
                             donut, scatter"
                        ))
                    })?;
                    let mut chart =
                        ChartSpec::from_csv(parsed, &read_text(&path)?).map_err(generate_error)?;
                    chart.title = title;
                    chart.font_family = font_family;
                    chart.text_color = text_color;
                    GeneratedSpec::Chart(chart)
                }
                (None, None) => return Err(CliError::Usage("give --spec or --csv".to_owned())),
            };
            add_generated(&project, &spec, &box_, &fonts, &who)
        }

        Command::AddTable {
            project,
            spec,
            csv,
            font_family,
            text_color,
            box_,
            fonts,
            who,
        } => {
            let spec = match (spec, csv) {
                (Some(path), _) => read_spec(&path, "table")?,
                (None, Some(path)) => {
                    let mut table =
                        TableSpec::from_csv(&read_text(&path)?).map_err(generate_error)?;
                    if let Some(color) = text_color {
                        table = table.with_text_color(color);
                    }
                    table.font_family = font_family;
                    GeneratedSpec::Table(table)
                }
                (None, None) => return Err(CliError::Usage("give --spec or --csv".to_owned())),
            };
            add_generated(&project, &spec, &box_, &fonts, &who)
        }

        Command::AddQr {
            project,
            spec,
            data,
            box_,
            who,
        } => {
            let spec = match (spec, data) {
                (Some(path), _) => read_spec(&path, "qr")?,
                (None, Some(data)) => GeneratedSpec::Qr(QrSpec::new(data)),
                (None, None) => return Err(CliError::Usage("give --spec or --data".to_owned())),
            };
            let no_fonts = FontArgs {
                font_dirs: Vec::new(),
                font_files: Vec::new(),
                font_store: None,
            };
            add_generated(&project, &spec, &box_, &no_fonts, &who)
        }

        Command::Regenerate {
            project,
            layer,
            spec,
            chart_type,
            fonts,
            who,
        } => {
            let spec = spec.map(|path| read_spec_any(&path)).transpose()?;
            let chart_type = chart_type
                .map(|name| {
                    ChartType::parse(&name).ok_or_else(|| {
                        CliError::Usage(format!(
                            "chart type {name:?} is not one of: bar, column, line, area, pie, \
                             donut, scatter"
                        ))
                    })
                })
                .transpose()?;
            // The editor draws with its own workspace fonts.
            let refuse = (!fonts.names_nothing()).then_some("a font option is set");
            let mut session = match forward::open_target_unless(&project, true, refuse)? {
                Target::Local(local) => local.session,
                Target::Remote(mut remote) => {
                    let (layer, asset_hash) = remote.regenerate(
                        &layer,
                        spec.as_ref(),
                        chart_type,
                        &who.actor(),
                        who.expect_version,
                    )?;
                    println!("{layer}\t{asset_hash}");
                    return Ok(());
                }
            };
            assemblash_server::generated::check_page(&mut session, forward::page(), None)
                .map_err(api_error)?;
            let layer = assemblash_core::LayerId::new(layer);
            let drawn = match &spec {
                Some(spec) => spec.clone(),
                None => assemblash_server::generated::recorded_spec(session.document(), &layer)?,
            };
            let loaded = generator_fonts(&fonts, &drawn)?;
            let outcome = assemblash_server::generated::regenerate(
                &mut session,
                &layer,
                assemblash_server::generated::Regenerate { spec, chart_type },
                loaded.font_set(),
                &who.actor(),
                who.expect_version,
            )?;
            // Generated layers are on the root page. In a project with
            // several pages, this adopts the edit into the project journal.
            let directory = session.project_dir().to_path_buf();
            assemblash_core::pages::ProjectPages::attach(&mut session, &directory, now_millis())?;
            println!("{}\t{}", outcome.layer, outcome.asset_hash);
            Ok(())
        }

        Command::Render {
            project,
            output,
            out,
            warnings,
            fonts,
        } => {
            let out = output.or(out).ok_or(CliError::NoOutput)?;
            let document = read_document(&project)?;
            let hrefs = assemblash_renderer::data_uris(&document, &project)?;
            let loaded = load_fonts(&fonts, &document)?;
            let svg = doc_to_svg(&document, loaded.font_set(), &hrefs)?;
            write_file(&out, svg.as_bytes(), std::slice::from_ref(&project))?;
            // The CLI has its own export path, so it asks the renderer for
            // the warnings itself rather than inheriting the server's.
            let noticed = assemblash_renderer::export_warnings_at(
                &document,
                loaded.font_set(),
                &project,
                1.0,
            );
            report_written(&out, svg.as_bytes(), &noticed, &warnings)
        }

        Command::Export {
            project,
            output,
            out,
            scale,
            color_space,
            format,
            quality,
            pages,
            page_numbers,
            page_ids,
            expect_pages,
            separate_files,
            workspace,
            print,
            pdf_mode,
            page_size,
            timestamp,
            warnings,
            fonts,
        } => {
            use assemblash_server::page_selection::{PageFields, PageSelection};
            use assemblash_server::render::{ExportFormat, ExportSettings, PageRequest};
            // Refused before anything is read or written.
            assemblash_core::color_space::ColorSpace::from_request(color_space.as_deref())?;
            let settings = ExportSettings::from_request_with_pdf(
                format.as_deref(),
                quality,
                Some(print),
                pdf_mode.as_deref(),
                page_size.as_deref(),
            )
            .map_err(api_error)?;
            if timestamp.is_some() && settings.format() != ExportFormat::Png {
                return Err(CliError::TimestampNeedsPng {
                    format: settings.format().as_str(),
                });
            }
            let pages = pages
                .as_deref()
                .map(PageRequest::parse)
                .transpose()
                .map_err(api_error)?;
            let selection = PageSelection::from_request(
                PageFields {
                    page_id: forward::page().map(|page| page.as_str()),
                    page_numbers: page_numbers.as_deref(),
                    page_ids: page_ids.as_deref(),
                    expected_pages: expect_pages.as_deref(),
                    separate_files,
                    page_set: pages.is_some(),
                },
                settings,
            )
            .map_err(api_error)?;
            if selection.is_some() && timestamp.is_some() {
                return Err(CliError::Usage(
                    "--timestamp is for an export without a page selection; omit it, or name \
                     the page with --page only"
                        .to_owned(),
                ));
            }
            if let Some(pages) = pages {
                if forward::page().is_some() {
                    return Err(CliError::Rendering {
                        code: "pageWithPageSet",
                        message: "--pages (a page set) and --page cannot be used together"
                            .to_owned(),
                    });
                }
                let out = match (project, output.or(out)) {
                    (Some(_), Some(_)) => return Err(CliError::ProjectAndPages),
                    (Some(out), None) | (None, Some(out)) => out,
                    (None, None) => return Err(CliError::NoOutput),
                };
                return export_page_set(
                    &pages,
                    settings,
                    scale,
                    &out,
                    open_existing_workspace(workspace)?,
                    fonts,
                    &warnings,
                );
            }

            let project = project.ok_or(CliError::NoOutput)?;
            let out = output.or(out).ok_or(CliError::NoOutput)?;
            if let Some(selection) = selection {
                return export_selection(
                    &project, &selection, settings, scale, &out, &fonts, &warnings,
                );
            }
            let mut documents = read_documents(&project, settings.format() == ExportFormat::Pdf)?;
            if documents.len() > 1 {
                return export_project_pages(
                    &project, documents, settings, scale, &out, fonts, &warnings,
                );
            }
            let document = documents.remove(0);
            let hrefs = assemblash_renderer::data_uris(&document, &project)?;
            let loaded = load_fonts(&fonts, &document)?;
            let (bytes, fallback_warnings) = if settings.format() == ExportFormat::Png {
                // The PNG path as it always was, timestamp included.
                let svg = doc_to_svg(&document, loaded.font_set(), &hrefs)?;
                let pixmap = svg_to_pixmap(&svg, &loaded, scale)?;
                let mut metadata = PngMetadata::for_document(&document);
                metadata.created = timestamp;
                (
                    assemblash_renderer::pixmap_to_png(&pixmap, &metadata)?,
                    Vec::new(),
                )
            } else {
                let (rendered, fallbacks) =
                    assemblash_server::render::encode_document_with_warnings(
                        &document,
                        &loaded,
                        &hrefs,
                        scale,
                        settings,
                        &PngMetadata::for_document(&document),
                    )
                    .map_err(api_error)?;
                (rendered.bytes, fallbacks)
            };
            write_file(&out, &bytes, std::slice::from_ref(&project))?;
            let mut noticed = assemblash_renderer::export_warnings_at(
                &document,
                loaded.font_set(),
                &project,
                settings.warning_scale(scale),
            );
            noticed.extend(fallback_warnings);
            report_written(&out, &bytes, &noticed, &warnings)
        }

        Command::Show { project } => {
            println!(
                "{}",
                serde_json::to_string_pretty(&read_document(&project)?)?
            );
            Ok(())
        }

        Command::Page(command) => run_page_command(command),

        Command::Undo { project, who } => {
            let mut target = open_target(&project, true)?;
            let transaction = target.undo(&who.actor())?;
            println!("{transaction}");
            Ok(())
        }

        Command::Redo { project, who } => {
            let mut target = open_target(&project, true)?;
            let transaction = target.redo(&who.actor())?;
            println!("{transaction}");
            Ok(())
        }

        Command::History { project } => {
            let session = Session::open_read_only(&project)?;
            for entry in session.history().entries() {
                let what = match &entry.kind {
                    EntryKind::Applied { operation, .. } => operation.name().to_owned(),
                    EntryKind::BatchApplied { label, .. } => label.clone(),
                    EntryKind::Undone { target } => format!("undo {target}"),
                    EntryKind::Redone { target } => format!("redo {target}"),
                    // The enum is non-exhaustive so history written by a newer
                    // build still lists, rather than refusing to print.
                    _ => "unknown".to_owned(),
                };
                let who = entry
                    .actor
                    .detail
                    .as_ref()
                    .map(|detail| format!(" ({detail})"))
                    .unwrap_or_default();
                println!(
                    "{}\t{}\t{:?}{}\t{}",
                    entry.position, entry.transaction, entry.actor.kind, who, what
                );
            }
            println!(
                "position {} of {}",
                session.history().position(),
                session.history().head()
            );
            Ok(())
        }

        Command::Align {
            project,
            layers,
            edge,
            who,
        } => {
            let mut target = open_target(&project, true)?;
            run_layout(
                &mut target,
                Operation::Align {
                    ids: layer_ids(&layers),
                    edge: edge.into(),
                },
                &who,
            )
        }

        Command::Center {
            project,
            layers,
            axis,
            who,
        } => {
            let mut target = open_target(&project, true)?;
            run_layout(
                &mut target,
                Operation::CenterOnCanvas {
                    ids: layer_ids(&layers),
                    axis: axis.into(),
                },
                &who,
            )
        }

        Command::Distribute {
            project,
            layers,
            axis,
            who,
        } => {
            let mut target = open_target(&project, true)?;
            run_layout(
                &mut target,
                Operation::Distribute {
                    ids: layer_ids(&layers),
                    axis: axis.into(),
                },
                &who,
            )
        }

        Command::Snap {
            project,
            layer,
            to,
            edge,
            who,
        } => {
            let mut project_target = open_target(&project, true)?;
            let target = match to {
                Some(other) => SnapTarget::Layer {
                    id: assemblash_core::LayerId::new(other),
                    edge: edge.into(),
                },
                None => SnapTarget::Canvas { edge: edge.into() },
            };
            run_layout(
                &mut project_target,
                Operation::SnapTo {
                    id: assemblash_core::LayerId::new(layer),
                    target,
                },
                &who,
            )
        }

        Command::Bounds { project, layers } => {
            let document = read_document(&project)?;
            let ids = chosen_or_all(&document, &layers);
            let bounds = layout::bounding_box(&document, &ids)
                .map_err(assemblash_core::ops::OpError::from)
                .map_err(SessionError::from)?;
            println!(
                "{} {} {} {}",
                bounds.x, bounds.y, bounds.width, bounds.height
            );
            Ok(())
        }

        Command::Overlaps { project, layers } => {
            let document = read_document(&project)?;
            let ids = chosen_or_all(&document, &layers);
            let overlaps = layout::find_overlaps(&document, &ids)
                .map_err(assemblash_core::ops::OpError::from)
                .map_err(SessionError::from)?;
            for (first, second) in overlaps {
                println!("{first}\t{second}");
            }
            Ok(())
        }

        Command::Slots { project } => {
            let session = Session::open_read_only(&project)?;
            let document = session.document();
            if document.slots.is_empty() {
                eprintln!("this document has no slots, so it is not a template");
                return Ok(());
            }
            for slot in &document.slots {
                println!(
                    "{}	{:?}	{}	{}",
                    slot.name,
                    slot.kind,
                    if slot.required {
                        "required"
                    } else {
                        "optional"
                    },
                    slot.description.as_deref().unwrap_or("")
                );
            }
            Ok(())
        }

        Command::Variants {
            project,
            values,
            csv,
            scale,
            format,
            quality,
            name,
            pdf_mode,
            page_size,
            warnings,
            font_store,
        } => {
            use assemblash_server::render;
            // Refused before anything is read or written.
            let settings = render::ExportSettings::from_request_with_pdf(
                format.as_deref(),
                quality,
                None,
                pdf_mode.as_deref(),
                page_size.as_deref(),
            )
            .map_err(api_error)?;
            let name = render::variants_pdf_name(settings, name).map_err(api_error)?;
            // Read before the project, as before: a missing file is the
            // first thing to report.
            let json = values.as_deref().map(read_text_file).transpose()?;
            let csv = csv.as_deref().map(read_text_file).transpose()?;

            let session = Session::open_read_only(&project)?;
            let document = session.document().clone();
            let variants: Vec<render::Variant> = match (json, csv) {
                (Some(text), _) => serde_json::from_str(&text)?,
                (None, Some(text)) => {
                    render::variants_from_csv(&text, &document).map_err(api_error)?
                }
                // clap requires one of the two.
                (None, None) => Vec::new(),
            };
            let store = FontStore::open(&font_store)?;
            let rendered = render::fonts_for(&document, &store)
                .and_then(|fonts| {
                    render::render_variants_as(
                        &document,
                        &project,
                        &fonts,
                        scale,
                        &variants,
                        settings,
                        name.as_deref(),
                    )
                })
                .map_err(api_error)?;

            for variant in &rendered.variants {
                println!("{}	{}	{}", variant.name, variant.path, variant.hash);
            }
            // A vector PDF batch says which parts it holds as an image.
            print_warnings(&rendered.warnings, &warnings)?;
            Ok(())
        }

        Command::Font(command) => run_font(command),

        Command::PageSet(command) => run_page_set(command),

        Command::Token(command) => run_token(command),

        Command::Project(ProjectCommand::Export {
            project,
            to,
            exports,
            history,
        }) => {
            let written = assemblash_core::copy::export_copy(
                &project,
                &to,
                assemblash_core::copy::ExportCopyOptions { exports, history },
            )?;
            for path in written {
                println!("{path}");
            }
            Ok(())
        }

        Command::Serve {
            workspace,
            port,
            bind,
            ui_dir,
            friendly,
            reclaim_stale_locks,
        } => {
            let workspace = open_workspace(workspace)?;
            let root = workspace.root().to_path_buf();

            // Which program this is, and where it is: with two copies on a
            // machine, the console says which one started.
            eprintln!(
                "Assemblash {} ({})",
                env!("CARGO_PKG_VERSION"),
                std::env::current_exe()
                    .map(|path| path.display().to_string())
                    .unwrap_or_else(|_| "unknown path".to_owned())
            );

            let receipt = if friendly { restart::receipt()? } else { None };
            let launched = std::env::var_os(restart::LAUNCHER).is_some();
            #[cfg(windows)]
            if launched
                && (assemblash_desktop::has_console()
                    || std::env::var(restart::LAUNCHER).as_deref() != Ok(env!("CARGO_PKG_VERSION")))
            {
                return Err(CliError::Restart(
                    "the graphical launcher and engine do not match",
                ));
            }
            let open_browser =
                friendly && !launched && receipt.is_none() && workspace.config().open_browser;
            // The supervisor owns this lock through an update. A normal
            // launch holds it until its instance record is visible.
            let launch_lock = if friendly && receipt.is_none() {
                let lock = restart::launch_lock(&root)?;
                let running = assemblash_server::instance::verified_editor(
                    workspace.folder(),
                    workspace.config().token.as_deref(),
                );
                // It can be the editor of this workspace. Never start a second one.
                if let Err((editor, assemblash_server::instance::Unconfirmed::Unclear(reason))) =
                    &running
                {
                    return Err(CliError::UnclearEditor {
                        url: editor.url.clone(),
                        reason: reason.clone(),
                    });
                }
                if let Ok(Some(editor)) = running {
                    println!("{}", editor.url);
                    if let Some(warning) = assemblash_server::instance::version_warning(&root) {
                        eprintln!("{warning}");
                    }
                    eprintln!("Assemblash is already running.");
                    if open_browser {
                        assemblash_server::instance::open_browser(&editor.url);
                    }
                    return Ok(());
                }
                Some(lock)
            } else {
                None
            };

            // The one passive check of the whole program (decision D28, U1 +
            // U2): consented by `updateCheck = "notify"`, at most once every
            // 24 hours, exactly one attempt. A failure is one typed line on
            // standard error and serve continues; there is no retry loop.
            if receipt.is_none() {
                match assemblash_server::update::startup_check(
                    &root,
                    &feed_endpoint(),
                    env!("CARGO_PKG_VERSION"),
                    &assemblash_renderer::update::HttpReleaseFetcher,
                    now_millis().unwrap_or(0),
                ) {
                    Ok(Some(info)) if info.newer => eprintln!(
                        "update available: version {} is out (you have {}). Release notes: {}",
                        info.remote,
                        info.local,
                        info.notes_url
                            .as_deref()
                            .unwrap_or("the release page on GitHub")
                    ),
                    Ok(_) => {}
                    Err(error) => eprintln!("the update check failed: {error}"),
                }
            }

            let port = port.unwrap_or(workspace.config().port);
            let requested = bind.unwrap_or_else(|| workspace.config().bind.clone());
            let address: std::net::IpAddr = requested.parse().map_err(|_| {
                CliError::Serve(assemblash_server::ServeError::Access {
                    source: assemblash_server::AccessError::UnusableAddress {
                        address: requested.clone(),
                        reason: "expected an IP address such as 127.0.0.1 or 0.0.0.0".to_owned(),
                    },
                })
            })?;
            let ui = match ui_dir {
                Some(directory) => assemblash_server::UiSource::Directory(directory),
                None => assemblash_server::UiSource::Embedded,
            };
            let shutdown = if friendly {
                assemblash_server::Shutdown::Allowed
            } else {
                assemblash_server::Shutdown::Refused
            };
            let needs_token = !assemblash_server::auth::is_loopback(address);
            if launched && !address.is_loopback() {
                return Err(CliError::Restart(
                    "the graphical launcher requires a local workspace",
                ));
            }
            // A friendly launch is the crash-recovery case by definition: the
            // person is starting their editor again, most often because the
            // last one went away without releasing what it had open.
            let reclaim_stale_locks = reclaim_stale_locks || friendly;
            // One runtime, built here rather than by an attribute on `main`,
            // so every other command stays a plain synchronous program with no
            // async runtime started for it.
            let runtime = tokio::runtime::Builder::new_multi_thread()
                .enable_all()
                .build()
                .map_err(|source| CliError::Runtime { source })?;
            let restart = runtime.block_on(async move {
                let mut server = assemblash_server::Server::bind_to_reclaiming(
                    workspace,
                    address,
                    port,
                    ui,
                    shutdown,
                    reclaim_stale_locks,
                )
                .await?;
                let url = server.url();
                let bound = server.address();
                if receipt.is_some() && (bound.port() != port || bound.ip() != address) {
                    return Err(CliError::Restart(
                        "the original local address is no longer available",
                    ));
                }
                let updates =
                    server.enable_studio_updates(feed_endpoint(), download_base(), receipt.clone());
                if receipt.is_some() && updates.is_none() {
                    return Err(CliError::Restart(
                        "the replacement is not a local Studio instance",
                    ));
                }
                // MCP from the same process, over the same open projects: an
                // agent connected here never locks the person out of a
                // project, and never needs a second process. Mounted after
                // the bind, because its allowed origins name the real port,
                // and behind the same access check as every route.
                let hosting = assemblash_mcp::Hosting {
                    url: url.clone(),
                    port: server.address().port(),
                    local_only: server.site_guard().is_enabled(),
                    extra_hosts: server.site_guard().extra_hosts().to_vec(),
                    stopping: server.stop_signal(),
                    // A seconds value in ASSEMBLASH_MCP_SESSION_IDLE_SECS
                    // replaces the five-minute default. The relay tests use
                    // it to make a session expire without waiting.
                    session_idle: std::env::var("ASSEMBLASH_MCP_SESSION_IDLE_SECS")
                        .ok()
                        .and_then(|value| value.parse::<u64>().ok())
                        .map(std::time::Duration::from_secs),
                };
                let (mcp, agents) =
                    assemblash_mcp::http_service_with_sessions(server.state(), hosting);
                let server = server
                    .with_service(assemblash_mcp::MCP_PATH, mcp)
                    .map_err(|error| assemblash_server::ServeError::RouteConflict {
                        path: assemblash_mcp::MCP_PATH.to_owned(),
                        reason: error.message().to_owned(),
                    })?
                    .with_agent_access(assemblash_mcp::MCP_PATH)
                    .with_agent_sessions(move || agents.count());

                // Ctrl-C stops the server the way the page's button does:
                // in-flight requests finish, every project is released, and
                // the instance record is cleared below. Without this, the
                // process dies where it stands and leaves both behind.
                let stop = server.stop_handle();
                tokio::spawn(async move {
                    if tokio::signal::ctrl_c().await.is_ok() {
                        eprintln!("Stopping Assemblash.");
                        let _ = stop.send(true);
                    }
                });
                eprintln!("MCP for AI agents: {url}{}", assemblash_mcp::MCP_PATH);
                if needs_token {
                    // Never the token itself: it would land in whatever
                    // captures this output, which is the one place a secret
                    // must not be (PRD §16.1).
                    eprintln!(
                        "Bound {address}. Clients must send the workspace access token as \
                         `Authorization: Bearer <token>`; `assemblash token show` prints it.\n\
                         The token authenticates but does not encrypt — put a reverse proxy \
                         with TLS in front of anything reachable beyond a trusted network."
                    );
                }
                // Recorded for every loopback server, not only a friendly
                // one: `assemblash mcp` on this workspace finds the record and
                // uses this server's MCP endpoint instead of opening the
                // projects a second time. A wider bind is not recorded — it
                // answers the check only with a token.
                let recorded = server.is_loopback();
                if recorded {
                    if let Err(source) = assemblash_server::instance::record(&root, &url) {
                        if friendly {
                            return Err(CliError::Runtime { source });
                        }
                        eprintln!("Could not record this server: {source}");
                    }
                }
                drop(launch_lock);
                println!("{url}");
                let server = match receipt {
                    Some(receipt) => restart::supervise_start(server, receipt.request_id),
                    None => server,
                };
                if friendly {
                    eprintln!("Assemblash is running. Close it from the page, or press Ctrl-C.");
                    if open_browser {
                        assemblash_server::instance::open_browser(&url);
                    }
                }
                let sessions = server.state();
                let result = server.serve().await;
                let plan = updates.and_then(|updates| updates.take_restart());
                if recorded {
                    assemblash_server::instance::clear(&root);
                }
                result?;
                if let Some(plan) = plan {
                    let released = sessions.close_all_and_wait(std::time::Duration::from_secs(10));
                    return Ok(Some(restart::Restart {
                        root,
                        address: bound,
                        plan,
                        released,
                    }));
                }
                Ok(None)
            })?;
            drop(runtime);
            if let Some(restart) = restart {
                restart.run()?;
            }
            Ok(())
        }

        Command::Mcp {
            workspace,
            project,
            reclaim_stale_locks,
        } => {
            // Nothing in this arm may print to stdout: the protocol owns it.
            let backend = match project {
                Some(directory) => {
                    assemblash_mcp::Backend::single_project_with(directory, reclaim_stale_locks)
                }
                // A workspace may be open in the person's editor. The relay
                // uses that editor's endpoint while it runs, so this process
                // never locks the person out, and serves the workspace itself
                // while it does not.
                None => {
                    assemblash_mcp::relay(open_workspace(workspace)?, reclaim_stale_locks)?;
                    return Ok(());
                }
            };
            let runtime = tokio::runtime::Builder::new_multi_thread()
                .enable_all()
                .build()
                .map_err(|source| CliError::Runtime { source })?;
            runtime.block_on(assemblash_mcp::serve(backend))?;
            Ok(())
        }

        Command::Workspace { workspace } => {
            let workspace = open_workspace(workspace)?;
            println!("{}", workspace.root().display());
            Ok(())
        }

        Command::Upgrade { check, workspace } => run_upgrade(check, workspace),

        Command::Slot(command) => run_slot(command),

        Command::Canvas(CanvasCommand::Set {
            project,
            width,
            height,
            background,
            no_background,
            background_image,
            background_image_fit,
            clear_background_image,
            anchor,
            bleed,
            no_bleed,
            margins,
            no_margins,
            guides,
            no_guides,
            who,
        }) => {
            let mut target = open_target(&project, false)?;
            let background = if no_background {
                Some(None)
            } else {
                background.map(optional_color).transpose()?
            };
            let background_image =
                background_image.map(|asset| assemblash_core::document::BackgroundImage {
                    asset: assemblash_core::AssetId::new(asset),
                    fit: background_image_fit.unwrap_or(Fit::Fill).into(),
                    extra: Extras::new(),
                });
            target.apply(
                &Operation::UpdateCanvas(UpdateCanvas {
                    width,
                    height,
                    background,
                    background_image,
                    clear_background_image,
                    anchor: anchor.map(Into::into),
                    bleed: optional_insets("bleed", bleed, no_bleed)?,
                    margins: optional_insets("margins", margins, no_margins)?,
                    guides: optional_guides(guides, no_guides)?,
                }),
                &who.actor(),
                who.expect_version,
            )?;
            Ok(())
        }

        Command::Preset(command) => run_preset(command),

        Command::Styles { json } => {
            if json {
                println!(
                    "{}",
                    serde_json::to_string_pretty(&assemblash_core::capabilities::capabilities())?
                );
                return Ok(());
            }
            println!("blend modes:");
            for mode in assemblash_core::BlendMode::RENDERED {
                println!("  {}", mode.as_str());
            }
            println!("effects:");
            for line in assemblash_core::document::Effect::rendered_examples()
                .iter()
                .filter_map(assemblash_core::document::Effect::styles_line)
            {
                println!("{line}");
            }
            Ok(())
        }

        Command::Set {
            project,
            layer,
            name,
            x,
            y,
            width,
            height,
            rotation,
            opacity,
            visible,
            locked,
            blend,
            effects,
            effects_file,
            text,
            text_file,
            runs,
            runs_file,
            font,
            size,
            color,
            fill,
            stroke,
            stroke_width,
            corner_radius,
            path,
            dash,
            cap,
            join,
            marker_start,
            marker_end,
            align,
            line_height,
            paragraph_spacing,
            weight,
            font_style,
            letter_spacing,
            vertical_align,
            fit,
            asset,
            clip_rect,
            clip_radius,
            clip_ellipse,
            no_clip,
            crop,
            no_crop,
            flip_h,
            flip_v,
            allow_locked,
            who,
        } => {
            let change = LayerChange {
                name,
                x,
                y,
                width,
                height,
                rotation,
                opacity,
                visible,
                locked,
                blend,
                effects: inline_or_file(effects, effects_file)?,
                text: inline_or_file(text, text_file)?,
                runs: inline_or_file(runs, runs_file)?,
                font,
                size,
                color,
                fill,
                stroke,
                stroke_width,
                corner_radius,
                path,
                dash,
                cap,
                join,
                marker_start,
                marker_end,
                align,
                line_height,
                paragraph_spacing,
                weight,
                font_style,
                letter_spacing,
                vertical_align,
                fit,
                asset,
                clip_rect,
                clip_radius,
                clip_ellipse,
                no_clip,
                crop,
                no_crop,
                flip_h,
                flip_v,
                allow_locked,
            };
            run_set(&project, layer, change, &who)
        }

        Command::Style {
            project,
            layer,
            blend,
            effects,
            effects_file,
            allow_locked,
            who,
        } => {
            // The same builder `set` uses, so the two commands write the same
            // update for the properties they share.
            let change = LayerChange {
                blend,
                effects: inline_or_file(effects, effects_file)?,
                allow_locked,
                ..LayerChange::default()
            };
            run_set(&project, layer, change, &who)
        }

        Command::Unlock { project } => {
            if session::force_unlock(&project)? {
                println!("lock removed");
            } else {
                println!("no lock to remove");
            }
            Ok(())
        }
    }
}

/// The slot commands.
fn run_slot(command: SlotCommand) -> Result<(), CliError> {
    match command {
        SlotCommand::Define {
            project,
            name,
            layer,
            kind,
            description,
            required,
            who,
        } => {
            let mut target = open_target(&project, false)?;
            target.apply(
                &Operation::DefineSlot {
                    slot: assemblash_core::Slot {
                        name: name.clone(),
                        layer: assemblash_core::LayerId::new(layer),
                        kind: kind.into(),
                        description,
                        required,
                        extra: Default::default(),
                    },
                },
                &who.actor(),
                who.expect_version,
            )?;
            println!("{name}");
            Ok(())
        }

        SlotCommand::Update {
            project,
            name,
            rename,
            layer,
            kind,
            description,
            required,
            who,
        } => {
            let mut target = open_target(&project, false)?;
            // Read the slot as it is and change only what was asked for: an
            // update that silently cleared the description because it was not
            // repeated would be a trap.
            let current = target
                .document()?
                .slots
                .iter()
                .find(|slot| slot.name == name)
                .cloned()
                .ok_or_else(|| CliError::NoSuchSlot { name: name.clone() })?;
            let slot = assemblash_core::Slot {
                name: rename.unwrap_or_else(|| current.name.clone()),
                layer: layer
                    .map(assemblash_core::LayerId::new)
                    .unwrap_or_else(|| current.layer.clone()),
                kind: kind.map_or(current.kind, Into::into),
                description: description.or(current.description.clone()),
                required: required.unwrap_or(current.required),
                extra: current.extra.clone(),
            };
            let renamed = slot.name.clone();
            target.apply(
                &Operation::UpdateSlot { name, slot },
                &who.actor(),
                who.expect_version,
            )?;
            println!("{renamed}");
            Ok(())
        }

        SlotCommand::Remove { project, name, who } => {
            let mut target = open_target(&project, false)?;
            target.apply(
                &Operation::RemoveSlot { name: name.clone() },
                &who.actor(),
                who.expect_version,
            )?;
            println!("{name}");
            Ok(())
        }
    }
}

/// The preset commands.
fn run_preset(command: PresetCommand) -> Result<(), CliError> {
    match command {
        PresetCommand::Define {
            project,
            name,
            description,
            properties,
            properties_file,
            who,
        } => {
            let properties =
                inline_or_file(properties, properties_file)?.ok_or(CliError::NoProperties)?;
            let properties: assemblash_core::PresetProperties = serde_json::from_str(&properties)?;
            let mut target = open_target(&project, false)?;
            target.apply(
                &Operation::DefinePreset {
                    preset: assemblash_core::Preset {
                        name: name.clone(),
                        description,
                        properties,
                        extra: Default::default(),
                    },
                },
                &who.actor(),
                who.expect_version,
            )?;
            println!("{name}");
            Ok(())
        }

        PresetCommand::List { project } => {
            let session = Session::open_read_only(&project)?;
            for preset in &session.document().presets {
                println!(
                    "{}	{}	{}",
                    preset.name,
                    serde_json::to_string(&preset.properties)?,
                    preset.description.as_deref().unwrap_or("")
                );
            }
            Ok(())
        }

        PresetCommand::Delete { project, name, who } => {
            let mut target = open_target(&project, false)?;
            target.apply(
                &Operation::DeletePreset { name: name.clone() },
                &who.actor(),
                who.expect_version,
            )?;
            println!("{name}");
            Ok(())
        }

        PresetCommand::Apply {
            project,
            preset,
            layer,
            allow_locked,
            who,
        } => {
            let mut target = open_target(&project, false)?;
            let outcome = target.apply(
                &Operation::ApplyPreset {
                    id: assemblash_core::LayerId::new(layer),
                    preset,
                    allow_locked,
                },
                &who.actor(),
                who.expect_version,
            )?;
            for id in &outcome.changed {
                println!("{id}");
            }
            Ok(())
        }
    }
}

/// Applies a layout operation and reports which layers actually moved.
fn run_layout(target: &mut Target, operation: Operation, who: &ActorArgs) -> Result<(), CliError> {
    let outcome = target.apply(&operation, &who.actor(), who.expect_version)?;
    for id in &outcome.changed {
        println!("{id}");
    }
    Ok(())
}

fn layer_ids(raw: &[String]) -> Vec<assemblash_core::LayerId> {
    raw.iter()
        .map(|id| assemblash_core::LayerId::new(id.clone()))
        .collect()
}

/// The layers named, or every layer in the document when none were.
fn chosen_or_all(document: &Document, raw: &[String]) -> Vec<assemblash_core::LayerId> {
    if raw.is_empty() {
        layout::all_layer_ids(document)
    } else {
        layer_ids(raw)
    }
}

/// Adds a layer through the operation layer, journalled and saved.
///
/// The CLI does not touch `document.layers` itself: every transport goes
/// through the same operations (PRD §7.2), so validation, history, and
/// protection cannot be bypassed by one of them.
fn add_layer(
    target: &mut Target,
    kind: NewLayerKind,
    box_: &BoxArgs,
    who: &ActorArgs,
) -> Result<OpOutcome, CliError> {
    let operation = Operation::Create(CreateLayer {
        position: LayerPosition::Root { index: None },
        transform: Transform {
            rotation: box_.rotation,
            ..Transform::new(box_.x, box_.y, box_.width, box_.height)
        },
        name: box_.layer_name.clone(),
        kind,
    });
    let outcome = target.apply(&operation, &who.actor(), who.expect_version)?;

    // Opacity is not part of creating a layer, so it is a second operation on
    // the layer that was just made.
    if box_.opacity != 1.0 {
        if let Some(id) = outcome.created.first() {
            let set_opacity = assemblash_core::ops::UpdateLayer {
                opacity: Some(box_.opacity),
                ..assemblash_core::ops::UpdateLayer::new(id.clone())
            };
            target.apply(&Operation::Update(set_opacity), &who.actor(), None)?;
        }
    }
    Ok(outcome)
}

fn add_generated(
    project: &Path,
    spec: &GeneratedSpec,
    box_: &GeneratedBoxArgs,
    fonts: &FontArgs,
    who: &ActorArgs,
) -> Result<(), CliError> {
    if box_.width.is_some_and(|w| !(w.is_finite() && w > 0.0))
        || box_.height.is_some_and(|h| !(h.is_finite() && h > 0.0))
    {
        return Err(CliError::Usage(
            "--width and --height must be positive numbers".to_owned(),
        ));
    }
    let loaded = generator_fonts(fonts, spec)?;
    // With one side only, the other side follows the generated aspect ratio.
    // The fonts are the workspace fonts that the editor also uses, so the
    // size is the same there.
    let generated = if box_.width.is_some() != box_.height.is_some() {
        Some(assemblash_server::generated::generated_size(
            spec,
            loaded.font_set(),
        )?)
    } else {
        None
    };
    let placement = box_.placement(generated);
    // The editor draws with its own workspace fonts and places a box without
    // a size at the origin, so only those runs give the same result there.
    let refuse = if !fonts.names_nothing() {
        Some("a font option is set")
    } else if box_.width.is_none() && box_.height.is_none() && (box_.x != 0.0 || box_.y != 0.0) {
        Some("--x or --y is set without --width and --height")
    } else {
        None
    };
    let (layer, asset_hash) = match forward::open_target_unless(project, true, refuse)? {
        Target::Local(mut local) => {
            assemblash_server::generated::check_page(&mut local.session, forward::page(), None)
                .map_err(api_error)?;
            let outcome = assemblash_server::generated::add(
                &mut local.session,
                spec,
                loaded.font_set(),
                placement,
                &who.actor(),
                who.expect_version,
            )?;
            local.adopt_root_edit()?;
            (outcome.layer.to_string(), outcome.asset_hash)
        }
        Target::Remote(mut remote) => {
            remote.add_generated(spec, &placement, &who.actor(), who.expect_version)?
        }
    };
    println!("{layer}\t{asset_hash}");
    Ok(())
}

/// The fonts a generated spec needs: explicit files and directories first,
/// then the family from the store. With no font option at all, the default
/// workspace's store, which is where the editor installs fonts.
fn generator_fonts(args: &FontArgs, spec: &GeneratedSpec) -> Result<LoadedFonts, CliError> {
    let Some(family) = spec.font_family() else {
        return Ok(LoadedFonts::from_bytes([]));
    };
    let mut paths = args.font_files.clone();
    for directory in &args.font_dirs {
        paths.extend(font_files_in(directory)?);
    }
    let store = match &args.font_store {
        Some(directory) => Some(directory.clone()),
        None if args.names_nothing() => {
            Some(assemblash_core::workspace::Workspace::open_default()?.fonts_dir())
        }
        None => None,
    };
    if let Some(directory) = store {
        let store = FontStore::open(&directory)?;
        for record in store.records() {
            if record.family == family {
                paths.push(store.file_path(&record.file));
            }
        }
    }
    paths.sort();
    paths.dedup();
    Ok(LoadedFonts::from_files(paths)?)
}

fn read_text(path: &Path) -> Result<String, CliError> {
    std::fs::read_to_string(path).map_err(|source| {
        CliError::Storage(StorageError::Io {
            operation: "reading",
            path: path.to_path_buf(),
            source,
        })
    })
}

/// Reads a spec file. A spec without `kind` gets the command's kind.
fn read_spec(path: &Path, kind: &str) -> Result<GeneratedSpec, CliError> {
    let mut value: serde_json::Value = serde_json::from_str(&read_text(path)?)
        .map_err(|e| CliError::Usage(format!("{}: {e}", path.display())))?;
    if let Some(object) = value.as_object_mut() {
        let found = object
            .entry("kind")
            .or_insert_with(|| serde_json::Value::String(kind.to_owned()));
        if found != kind {
            return Err(CliError::Usage(format!(
                "{}: kind is {found}, but this command adds a {kind}",
                path.display()
            )));
        }
    }
    serde_json::from_value(value).map_err(|e| CliError::Usage(format!("{}: {e}", path.display())))
}

/// Reads a spec file that must name its own kind.
fn read_spec_any(path: &Path) -> Result<GeneratedSpec, CliError> {
    serde_json::from_str(&read_text(path)?)
        .map_err(|e| CliError::Usage(format!("{}: {e}", path.display())))
}

fn generate_error(error: assemblash_export::generate::GenerateError) -> CliError {
    assemblash_server::generated::generate_error(error).into()
}

fn print_created(outcome: &OpOutcome) {
    for id in &outcome.created {
        println!("{id}");
    }
}

/// Resolves the fonts a render may use, from files, directories, and a store.
///
/// The store contributes exactly the families the document names: a render
/// must not change because something unrelated was installed afterwards.
fn load_fonts(args: &FontArgs, document: &Document) -> Result<LoadedFonts, CliError> {
    let families = assemblash_renderer::text_font_families(document)?;
    // A document with text but no fonts named used to render anyway, placing
    // the first baseline one whole font size below the box top instead of one
    // ascent. Rather than have two placements depending on how the command was
    // called, a document that needs a font has to be told where it is.
    if args.names_nothing() && !families.is_empty() {
        return Err(CliError::NoFonts);
    }

    let mut paths = args.font_files.clone();
    for directory in &args.font_dirs {
        paths.extend(font_files_in(directory)?);
    }
    paths.sort();
    paths.dedup();

    if let Some(directory) = &args.font_store {
        let store = FontStore::open(directory)?;
        // Resolve absent exact faces. Load each needed family in full so legacy
        // family-default measurements match the other transports. Explicit files stay first.
        let explicit = LoadedFonts::from_files(paths.clone())?;
        let wanted: std::collections::BTreeSet<_> =
            assemblash_renderer::text_font_requirements(document)?
                .into_iter()
                .filter(|face| {
                    !explicit
                        .font_set()
                        .contains_face(&face.family, face.weight, face.style)
                })
                .map(|face| face.family)
                .collect();
        let mut stored = Vec::new();
        for record in store.records() {
            if wanted.contains(&record.family) {
                stored.push(store.file_path(&record.file));
            }
        }
        stored.sort();
        stored.dedup();
        for path in stored {
            if !paths.contains(&path) {
                paths.push(path);
            }
        }
    }

    // Sorted, so font resolution — and therefore the pixels — does not depend
    // on the order the arguments happened to arrive in.
    let fonts = LoadedFonts::from_files(paths)?;
    assemblash_renderer::check_text_fonts(document, fonts.font_set()).map_err(|source| {
        match (&source, &args.font_store) {
            (assemblash_renderer::RenderError::MissingFont { .. }, Some(store)) => {
                CliError::RenderFontStore {
                    store: store.clone(),
                    source,
                }
            }
            _ => source.into(),
        }
    })?;
    Ok(fonts)
}

/// Opens a workspace, at the given path or at this machine's default.
fn open_workspace(explicit: Option<PathBuf>) -> Result<Workspace, CliError> {
    let root = match explicit {
        Some(path) => path,
        None => Workspace::default_dir()?,
    };
    Ok(Workspace::open_or_create(root)?)
}

/// The workspace a read-only command reads. A missing workspace is an
/// error, and nothing is created.
fn open_existing_workspace(explicit: Option<PathBuf>) -> Result<Workspace, CliError> {
    let root = match explicit {
        Some(path) => path,
        None => Workspace::default_dir()?,
    };
    Ok(Workspace::open_existing(root)?)
}

/// Refuses a font family the store does not have, and says what it does.
///
/// The store is the authority on what a render may use, so naming something
/// else is a mistake — and one that otherwise surfaces at export, several
/// commands later, looking like a rendering problem rather than a typo.
fn check_family_installed(directory: &Path, family: &str) -> Result<(), CliError> {
    let store = FontStore::open(directory)?;
    if store.has_family(family) {
        return Ok(());
    }
    let available = store.families();
    Err(CliError::FontNotInstalled {
        family: family.to_owned(),
        store: directory.to_path_buf(),
        available: if available.is_empty() {
            "none installed yet — try: assemblash font install \"Noto Sans\"".to_owned()
        } else {
            available.join(", ")
        },
    })
}

fn new_token() -> Result<String, CliError> {
    assemblash_server::auth::generate_token()
        .map_err(|source| CliError::Serve(assemblash_server::ServeError::Access { source }))
}

fn run_page_set(command: PageSetCommand) -> Result<(), CliError> {
    use assemblash_core::page_sets::PageSetName;
    match command {
        PageSetCommand::List { workspace, json } => {
            let names = open_existing_workspace(workspace)?.page_sets()?;
            if json {
                println!(
                    "{}",
                    serde_json::to_string_pretty(&serde_json::json!({ "pageSets": names }))?
                );
            } else {
                for name in names {
                    println!("{name}");
                }
            }
            Ok(())
        }
        PageSetCommand::Show {
            name,
            workspace,
            json,
        } => {
            let workspace = open_existing_workspace(workspace)?;
            let resolved = workspace.resolve_page_set(&PageSetName::new(name)?)?;
            if json {
                println!("{}", serde_json::to_string_pretty(&resolved)?);
            } else {
                for page in &resolved.pages {
                    println!("{}	{}", page.index, page.project);
                }
            }
            Ok(())
        }
    }
}

fn run_token(command: TokenCommand) -> Result<(), CliError> {
    match command {
        TokenCommand::Show { workspace } => {
            let mut workspace = open_workspace(workspace)?;
            // Created on demand rather than on first run: a purely local
            // install should never have a secret sitting in a file it never
            // needed.
            if workspace.config().token.is_none() {
                let mut config = workspace.config().clone();
                config.token = Some(new_token()?);
                workspace.set_config(config)?;
                eprintln!("No token existed, so one was created.");
            }
            // The one place a token is printed, because someone asked for it
            // by name. Nothing else ever writes it anywhere.
            println!("{}", workspace.config().token.clone().unwrap_or_default());
            Ok(())
        }
        TokenCommand::Rotate { workspace } => {
            let mut workspace = open_workspace(workspace)?;
            let mut config = workspace.config().clone();
            config.token = Some(new_token()?);
            workspace.set_config(config)?;
            eprintln!("Every client using the old token must be given the new one.");
            println!("{}", workspace.config().token.clone().unwrap_or_default());
            Ok(())
        }
        TokenCommand::Clear { workspace } => {
            let mut workspace = open_workspace(workspace)?;
            let mut config = workspace.config().clone();
            config.token = None;
            workspace.set_config(config)?;
            eprintln!("Token removed. Only a loopback bind will start now.");
            Ok(())
        }
    }
}

fn open_store(args: &StoreArgs) -> Result<FontStore, CliError> {
    Ok(FontStore::open(&args.font_store)?)
}

fn run_font(command: FontCommand) -> Result<(), CliError> {
    match command {
        FontCommand::Add {
            file,
            license,
            store,
        } => {
            let mut store = open_store(&store)?;
            for record in store.import_file(&file, None, license)? {
                println!(
                    "{}\t{}\t{}\t{}",
                    record.family, record.style, record.weight, record.file
                );
            }
            Ok(())
        }

        FontCommand::List { faces, store } => {
            let store = open_store(&store)?;
            if faces {
                for record in store.records() {
                    println!(
                        "{}\t{}\t{}\t{}\t{}",
                        record.family, record.style, record.weight, record.hash, record.file
                    );
                }
            } else {
                for family in store.families() {
                    println!("{family}");
                }
            }
            Ok(())
        }

        FontCommand::Install {
            family,
            pack,
            list,
            font_store,
        } => {
            let manifest = Manifest::bundled()?;
            if list {
                // A family may be registered by several entries — the
                // variable font plus per-weight faces (DEF-25) — and the
                // listing is one line per family, packs merged.
                let mut seen: Vec<(String, String, Vec<String>)> = Vec::new();
                for entry in &manifest.families {
                    if let Some(line) = seen.iter_mut().find(|(name, _, _)| *name == entry.name) {
                        for pack in &entry.packs {
                            if !line.2.contains(pack) {
                                line.2.push(pack.clone());
                            }
                        }
                    } else {
                        seen.push((
                            entry.name.clone(),
                            entry.license.clone(),
                            entry.packs.clone(),
                        ));
                    }
                }
                for (name, license, packs) in seen {
                    println!("{name}\t{license}\t{}", packs.join(","));
                }
                return Ok(());
            }

            let Some(directory) = font_store else {
                return Err(CliError::NoStore);
            };
            let mut store = FontStore::open(directory)?;
            let fetcher = HttpFetcher;
            let installed = match (&family, &pack) {
                (Some(family), None) => {
                    install::install_family(&mut store, &manifest, family, &fetcher)?
                }
                (None, Some(pack)) => install::install_pack(&mut store, &manifest, pack, &fetcher)?,
                _ => return Err(CliError::InstallTarget),
            };
            for record in installed {
                println!("{}\t{}", record.family, record.hash);
            }
            Ok(())
        }

        FontCommand::Verify { store } => {
            open_store(&store)?.verify()?;
            println!("every font matches its recorded hash");
            Ok(())
        }

        FontCommand::Licenses { store } => {
            let store = open_store(&store)?;
            for record in store.records() {
                println!(
                    "{}\t{}\t{}",
                    record.family,
                    record.license.as_deref().unwrap_or("unrecorded"),
                    record.source.as_deref().unwrap_or("unrecorded"),
                );
            }
            Ok(())
        }

        FontCommand::Remove { family, store } => {
            let mut store = open_store(&store)?;
            let removed = store.remove_family(&family)?;
            println!("{removed}");
            Ok(())
        }
    }
}

/// Writes the output of a command that has no page selection. `projects` are
/// the projects that the command reads.
fn write_file(path: &Path, bytes: &[u8], projects: &[PathBuf]) -> Result<(), CliError> {
    assemblash_server::export_files::write_in_place(path, bytes, projects)?;
    Ok(())
}

#[cfg(test)]
mod styled_font_tests {
    #![allow(clippy::unwrap_used)]
    use super::*;
    #[test]
    fn styled_run_flags_conflict_and_update_values_remain_raw() {
        for args in [
            vec![
                "assemblash",
                "add-text",
                "project",
                "--text",
                "A",
                "--font",
                "Noto Sans",
                "--runs",
                "[]",
                "--runs-file",
                "runs.json",
            ],
            vec![
                "assemblash",
                "set",
                "project",
                "--layer",
                "layer_text",
                "--runs",
                "[]",
                "--runs-file",
                "runs.json",
            ],
        ] {
            assert_eq!(
                Cli::try_parse_from(args).unwrap_err().kind(),
                clap::error::ErrorKind::ArgumentConflict
            );
        }
        let document = Document::new(
            &mut assemblash_core::ids::SequentialIdSource::new(),
            300.0,
            100.0,
        );
        let raw =
            serde_json::json!([{"text":"A","color":null,"fontSize":null,"future":{"keep":[1,2]}}]);
        let change = LayerChange {
            runs: Some(raw.to_string()),
            ..Default::default()
        };
        assert_eq!(
            change
                .into_update(&document, "layer_text".into())
                .unwrap()
                .runs,
            Some(raw.as_array().unwrap().clone())
        );
        let change = LayerChange {
            runs: Some("null".into()),
            ..Default::default()
        };
        assert!(change
            .into_update(&document, "layer_text".into())
            .unwrap()
            .runs
            .is_none());
    }
    #[test]
    fn plain_bold_store_only_matches_http_family_defaults_and_png() {
        let fixture =
            Path::new(env!("CARGO_MANIFEST_DIR")).join("../assemblash-renderer/tests/fonts");
        let directory = tempfile::tempdir().unwrap();
        let mut store = FontStore::open(directory.path()).unwrap();
        for name in ["NotoSans-Subset.ttf", "NotoSans-Bold-Subset.ttf"] {
            store.import_file(&fixture.join(name), None, None).unwrap();
        }
        let mut document = Document::new(
            &mut assemblash_core::ids::SequentialIdSource::new(),
            400.0,
            200.0,
        );
        let text=serde_json::from_value(serde_json::json!({"text":"AVATAR highlight office","fontFamily":"Noto Sans","fontSize":40,"fontWeight":700,
            "color":"#000000","align":"left","lineHeight":1.2,"runs":[]})).unwrap();
        document.layers.push(assemblash_core::Layer::new(
            assemblash_core::LayerId::new("layer_text"),
            Transform::new(10.0, 10.0, 180.0, 180.0),
            LayerKind::Text(text),
        ));
        let cli = load_fonts(
            &FontArgs {
                font_files: vec![],
                font_dirs: vec![],
                font_store: Some(directory.path().into()),
            },
            &document,
        )
        .unwrap();
        let http = assemblash_server::render::fonts_for(&document, &store).unwrap();
        let hrefs = assemblash_renderer::AssetHrefs::new();
        assert_eq!(
            doc_to_svg(&document, cli.font_set(), &hrefs).unwrap(),
            doc_to_svg(&document, http.font_set(), &hrefs).unwrap()
        );
        let metadata = PngMetadata::for_document(&document);
        assert_eq!(
            assemblash_renderer::document_to_png(&document, &cli, &hrefs, 1.0, &metadata).unwrap(),
            assemblash_renderer::document_to_png(&document, &http, &hrefs, 1.0, &metadata).unwrap()
        );
    }
    #[test]
    fn missing_exact_faces_keep_the_renderer_error_and_cli_store_context() {
        let fixture =
            Path::new(env!("CARGO_MANIFEST_DIR")).join("../assemblash-renderer/tests/fonts");
        let regular = fixture.join("NotoSans-Subset.ttf");
        let directory = tempfile::tempdir().unwrap();
        let mut store = FontStore::open(directory.path()).unwrap();
        store.import_file(&regular, None, None).unwrap();
        for (family, weight, style) in [
            ("Helvetica Neue", 400, "normal"),
            ("Noto Sans", 700, "normal"),
            ("Noto Sans", 400, "italic"),
        ] {
            let mut document = Document::new(
                &mut assemblash_core::ids::SequentialIdSource::new(),
                400.0,
                100.0,
            );
            let text = serde_json::from_value(serde_json::json!({
                "text":"AB", "fontFamily":"Noto Sans", "fontSize":32,
                "color":"#000000", "align":"left", "lineHeight":1.2,
                "runs":[{"text":"A"}, {"text":"B", "fontFamily":family,
                    "fontWeight":weight, "fontStyle":style}]
            }))
            .unwrap();
            document.layers.push(assemblash_core::Layer::new(
                assemblash_core::LayerId::new("layer_text"),
                Transform::new(0.0, 0.0, 400.0, 100.0),
                LayerKind::Text(text),
            ));
            for font_store in [None, Some(directory.path().to_path_buf())] {
                let error = load_fonts(
                    &FontArgs {
                        font_files: vec![regular.clone()],
                        font_dirs: vec![],
                        font_store: font_store.clone(),
                    },
                    &document,
                )
                .unwrap_err();
                let message = error.to_string();
                let source = match error {
                    CliError::RenderFontStore { store, source } => {
                        assert_eq!(Some(store), font_store);
                        assert!(message.contains("font store at"), "{message}");
                        assert!(
                            message.contains(&directory.path().display().to_string()),
                            "{message}"
                        );
                        Some(source)
                    }
                    CliError::Render(source) => {
                        assert!(font_store.is_none());
                        assert!(!message.contains("font store"), "{message}");
                        Some(source)
                    }
                    _ => None,
                }
                .unwrap();
                assert!(
                    matches!(source, assemblash_renderer::RenderError::MissingFont {
                    layer, family: actual_family, weight: actual_weight, style: actual_style
                } if layer.as_str() == "layer_text" && actual_family == family
                    && actual_weight == weight && actual_style == style)
                );
            }
        }
    }
    #[test]
    fn explicit_regular_and_store_bold_resolve_each_exact_run_face() {
        let fixture =
            Path::new(env!("CARGO_MANIFEST_DIR")).join("../assemblash-renderer/tests/fonts");
        let directory = tempfile::tempdir().unwrap();
        let mut store = FontStore::open(directory.path()).unwrap();
        store
            .import_file(
                &fixture.join("NotoSans-Subset.ttf"),
                None,
                Some("OFL-1.1".into()),
            )
            .unwrap();
        store
            .import_file(
                &fixture.join("NotoSans-Bold-Subset.ttf"),
                None,
                Some("OFL-1.1".into()),
            )
            .unwrap();
        let mut document = Document::new(
            &mut assemblash_core::ids::SequentialIdSource::new(),
            400.0,
            100.0,
        );
        let text=serde_json::from_value(serde_json::json!({"text":"A B","fontFamily":"Noto Sans","fontSize":32,"color":"#000000",
            "align":"left","lineHeight":1.2,"runs":[{"text":"A "},{"text":"B","fontWeight":700}]})).unwrap();
        document.layers.push(assemblash_core::Layer::new(
            assemblash_core::LayerId::new("layer_text"),
            assemblash_core::Transform::new(0.0, 0.0, 400.0, 100.0),
            assemblash_core::LayerKind::Text(text),
        ));
        let explicit = fixture.join("NotoSans-Subset.ttf");
        let fonts = load_fonts(
            &FontArgs {
                font_files: vec![explicit.clone()],
                font_dirs: vec![],
                font_store: Some(directory.path().into()),
            },
            &document,
        )
        .unwrap();
        assert!(fonts.font_set().contains_face(
            "Noto Sans",
            700,
            assemblash_core::FontStyle::Normal
        ));
        assert_eq!(
            fonts
                .font_set()
                .face_data("Noto Sans", 400, assemblash_core::FontStyle::Normal)
                .unwrap()
                .bytes(),
            std::fs::read(explicit).unwrap()
        );
    }
}
