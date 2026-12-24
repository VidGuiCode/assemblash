//! Deterministic export encoders (raster PDF, JPEG and lossless WebP) and
//! the generators for charts, tables and QR codes ([`generate`]).
//!
//! Every encoder in this crate takes plain pixel buffers: straight-alpha RGBA,
//! eight bits for each channel, row by row from the top. The renderer makes
//! these pixels. This crate does not know about documents.
//!
//! Equal input gives equal bytes on every release target. For that reason:
//!
//! * the PDF writer writes no date, no time and no version number;
//! * the JPEG encoder gets its pixels flattened onto white with integer
//!   arithmetic only;
//! * WebP is lossless only. Lossy WebP bytes are not the same on all
//!   targets, so a request for lossy WebP is refused.

mod format;
mod raster;

pub mod generate;
pub mod pdf;
pub mod vector_pdf;

pub use format::{
    resolve_quality, EncodeSettings, ExportFormat, ExportFormatNotSupported, PageSize,
    PageSizeNotSupported, PdfMode, PdfModeNotSupported, QualityError, DEFAULT_JPEG_QUALITY,
    POINTS_PER_MM,
};
pub use raster::{
    check_encoder_size, encode_jpeg, encode_webp_lossless, flatten_onto_white, EncodeError,
};
