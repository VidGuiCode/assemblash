//! Turning a project's asset files into hrefs a render can use.
//!
//! Assets are embedded as `data:` URIs rather than referenced by path. The
//! rendered SVG is then self-contained wherever it is written, and
//! rasterization needs no filesystem access of its own — `doc_to_svg` stays a
//! function of its inputs.
//!
//! This is the one place that reads a project's asset files for a render. It
//! lives here rather than in a transport so the command line, the HTTP API,
//! and later the MCP server cannot each grow a slightly different version of
//! it.

use std::io::Read;
use std::path::Path;

use crate::svg::AssetHrefs;
use assemblash_core::storage::{self, StorageError};
use assemblash_core::Document;

/// Reads every asset of a document and returns one `data:` URI per asset.
pub fn data_uris(document: &Document, project_dir: &Path) -> Result<AssetHrefs, StorageError> {
    let mut hrefs = AssetHrefs::new();
    for asset in &document.assets {
        let path = storage::asset_path(project_dir, asset);
        let bytes = std::fs::read(&path).map_err(|source| StorageError::Io {
            operation: "reading",
            path: path.clone(),
            source,
        })?;
        hrefs.insert(
            asset.id.clone(),
            format!("data:{};base64,{}", asset.media_type, base64(&bytes)),
        );
    }
    Ok(hrefs)
}

/// The longest start of a file that [`header_uris`] reads at first.
const HEADER_BYTES: u64 = 256 * 1024;

/// [`data_uris`] with only the header of each PNG, GIF, WebP and JPEG file.
///
/// For a check that draws nothing: the size of an image is in its header, and
/// the image data of 100 pages would go through the SVG text of each page. A
/// file with another content, and a JPEG without a complete header, comes as a
/// whole.
pub fn header_uris(document: &Document, project_dir: &Path) -> Result<AssetHrefs, StorageError> {
    let mut hrefs = AssetHrefs::new();
    for asset in &document.assets {
        let path = storage::asset_path(project_dir, asset);
        let bytes = read_header(&path).map_err(|source| StorageError::Io {
            operation: "reading",
            path: path.clone(),
            source,
        })?;
        hrefs.insert(
            asset.id.clone(),
            format!("data:{};base64,{}", asset.media_type, base64(&bytes)),
        );
    }
    Ok(hrefs)
}

fn read_header(path: &Path) -> std::io::Result<Vec<u8>> {
    let mut file = std::fs::File::open(path)?;
    let mut bytes = Vec::new();
    file.by_ref().take(HEADER_BYTES).read_to_end(&mut bytes)?;
    if let Some(end) = header_end(&bytes) {
        bytes.truncate(end);
        return Ok(bytes);
    }
    file.read_to_end(&mut bytes)?;
    if let Some(end) = header_end(&bytes) {
        bytes.truncate(end);
    }
    Ok(bytes)
}

/// Where the header of a raster image ends, or `None` for another content.
fn header_end(bytes: &[u8]) -> Option<usize> {
    // The size is in the first 30 bytes of these three.
    const FIXED: usize = 64;
    match bytes {
        [0x89, b'P', b'N', b'G', 0x0d, 0x0a, 0x1a, 0x0a, ..] | [b'G', b'I', b'F', b'8', ..] => {
            Some(bytes.len().min(FIXED))
        }
        [b'R', b'I', b'F', b'F', ..] if bytes.get(8..12) == Some(b"WEBP") => {
            Some(bytes.len().min(FIXED))
        }
        [0xff, 0xd8, ..] => jpeg_header_end(bytes),
        _ => None,
    }
}

/// The end of the segment that starts the image data (`SOS`). All segments
/// before it stay, because the size and the colors are in them.
fn jpeg_header_end(bytes: &[u8]) -> Option<usize> {
    const START_OF_SCAN: u8 = 0xda;
    let mut at = 2;
    loop {
        // Each segment is `ff`, its kind, and its length with these two bytes.
        let &[0xff, kind, high, low] = bytes.get(at..at + 4)? else {
            return None;
        };
        // These have no length, and `ff` is a fill byte. They are not usual
        // in a header, so the file goes as a whole.
        if matches!(kind, 0x00 | 0x01 | 0xd0..=0xd9 | 0xff) {
            return None;
        }
        at += 2 + usize::from(u16::from_be_bytes([high, low])).max(2);
        if at > bytes.len() {
            return None;
        }
        if kind == START_OF_SCAN {
            return Some(at);
        }
    }
}

const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/// Standard base64 with padding.
///
/// Hand-rolled because this is the only place the binary needs it, and a
/// dependency is a dependency: every crate added to a single-binary product
/// has to be licence-audited and shipped (R8).
pub fn base64(bytes: &[u8]) -> String {
    let mut out = String::with_capacity(bytes.len().div_ceil(3) * 4);
    for chunk in bytes.chunks(3) {
        let b0 = u32::from(chunk[0]);
        let b1 = chunk.get(1).copied().map_or(0, u32::from);
        let b2 = chunk.get(2).copied().map_or(0, u32::from);
        let triple = (b0 << 16) | (b1 << 8) | b2;

        out.push(ALPHABET[(triple >> 18) as usize & 0x3F] as char);
        out.push(ALPHABET[(triple >> 12) as usize & 0x3F] as char);
        out.push(if chunk.len() > 1 {
            ALPHABET[(triple >> 6) as usize & 0x3F] as char
        } else {
            '='
        });
        out.push(if chunk.len() > 2 {
            ALPHABET[triple as usize & 0x3F] as char
        } else {
            '='
        });
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_header_of_an_image_ends_before_its_data() {
        let mut png = b"\x89PNG\r\n\x1a\n".to_vec();
        png.resize(5000, 7);
        assert_eq!(header_end(&png), Some(64));
        assert_eq!(header_end(&png[..40]), Some(40));
        assert_eq!(
            header_end(b"<svg xmlns='http://www.w3.org/2000/svg'/>"),
            None
        );
        assert_eq!(header_end(b""), None);

        let mut jpeg = vec![0xff, 0xd8];
        jpeg.extend([0xff, 0xe0, 0, 5, 1, 2, 3]);
        jpeg.extend([0xff, 0xda, 0, 4, 9, 9]);
        let end = jpeg.len();
        jpeg.extend([0x55; 900]);
        assert_eq!(header_end(&jpeg), Some(end));
        // Cut in a segment, and a marker that is not usual here.
        assert_eq!(header_end(&jpeg[..12]), None);
        jpeg[3] = 0xd9;
        assert_eq!(header_end(&jpeg), None);
    }

    #[test]
    fn base64_matches_the_standard_vectors() {
        // RFC 4648 section 10.
        assert_eq!(base64(b""), "");
        assert_eq!(base64(b"f"), "Zg==");
        assert_eq!(base64(b"fo"), "Zm8=");
        assert_eq!(base64(b"foo"), "Zm9v");
        assert_eq!(base64(b"foob"), "Zm9vYg==");
        assert_eq!(base64(b"fooba"), "Zm9vYmE=");
        assert_eq!(base64(b"foobar"), "Zm9vYmFy");
    }

    #[test]
    fn all_byte_values_encode() {
        let bytes: Vec<u8> = (0..=255).collect();
        let encoded = base64(&bytes);
        assert_eq!(encoded.len(), 344);
        assert!(encoded.starts_with("AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8g"));
    }
}
