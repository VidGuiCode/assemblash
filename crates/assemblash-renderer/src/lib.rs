//! Assemblash rendering: document to SVG (pure), SVG to PNG (rasterized).
//!
//! The document-to-SVG step performs no I/O; fonts and assets are resolved by
//! the caller. That purity is what makes deterministic output testable
//! (NFR-1).

pub mod assets;
pub mod error;
pub mod fonts;
pub mod install;
pub mod proofing;
pub mod raster;
pub mod store;
pub mod svg;
pub mod text;
pub mod update;
pub mod warnings;

pub use assets::{base64, data_uris, header_uris};
pub use error::RenderError;
pub use fonts::{FontFaceData, FontMetrics, FontSet};
pub use install::{FontFetcher, HttpFetcher, InstallError, Manifest};
pub use raster::{
    check_canvas_render, document_to_png, document_to_tree, pixmap_to_png, pixmap_to_png_fast,
    pixmap_to_rgba, region_render_size, svg_to_pixmap, svg_to_tree, tree_region_to_pixmap,
    tree_to_pixmap, LoadedFonts, PngMetadata, Region, RenderTree, REGION_RENDER_MAX_SIDE,
};
pub use store::{FontRecord, FontStore, FontStoreError};
pub use svg::{
    doc_to_svg, doc_to_vector_pdf_svg, layout_text, AssetHrefs, TextLayout, VectorPdfSvg,
};
pub use text::vector_pdf::{
    StyledTextGlyphData, StyledTextGradientStop, StyledTextLayerData, StyledTextPaint,
    StyledTextRunData, StyledTextStroke,
};
pub use text::{
    check_text_fonts, layout_text_layer, text_font_families, text_font_requirements,
    TextFailureKind, TextFontRequirement, TextGlyph, TextLayerLayout, TextLayoutError, TextLine,
};
pub use warnings::{export_warnings, export_warnings_at, ExportWarning};

/// Version of the rendering pipeline, recorded in exported image metadata
/// (FR-11) so a rendered file can be traced back to the code that produced it.
pub const RENDERER_VERSION: &str = env!("CARGO_PKG_VERSION");

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn renderer_version_is_not_empty() {
        assert!(!RENDERER_VERSION.is_empty());
    }
}
