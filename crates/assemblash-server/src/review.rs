//! What an export would warn about or refuse, without the export (1.17.9).
//!
//! A review reads the same pages and asks the same functions as the export.
//! It writes no file. It also draws no page: the refusals of a size come from
//! the limits of the encoders, and the raster fallbacks of a vector PDF from
//! the walk of its writer without the bitmaps. So a review does not find
//! damaged image data, or a computer without enough memory.

use assemblash_core::document::LayerKind;
use assemblash_core::{Document, Layer, LayerId};
use assemblash_export::vector_pdf::{check_fallback_pixels, check_vector_page};
use assemblash_export::ExportFormat;
use assemblash_renderer::{AssetHrefs, ExportWarning, LoadedFonts};
use serde::Serialize;
use serde_json::{json, Value};

use crate::render::{self, ExportSettings, PageSource, REVIEW_SLOTS};
use crate::ApiError;

/// One page to review.
#[derive(Debug, Clone)]
pub struct ReviewSource {
    /// The page, as the export has it.
    pub source: PageSource,
    /// Its number in the project, or in the page set.
    pub number: usize,
    /// The revision of the document in `source`, as in the page list.
    pub revision: String,
}

/// Which files the export would write, for the limits of all pages together.
#[derive(Debug, Clone, Copy)]
pub struct Files {
    /// One file for each page.
    pub separate: bool,
    /// Whether this export has a pixel limit for all its pages.
    pub limits: bool,
}

/// The answer of a review.
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ExportReview {
    /// The pages, in the order of the export.
    pub pages: Vec<PageReview>,
    /// Why the export refuses all pages together. A page with a refusal of
    /// its own stops the export too.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub refusal: Option<Refusal>,
}

/// What the export says about one page.
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PageReview {
    /// The project of the page.
    pub project: String,
    /// The page.
    pub page_id: String,
    /// Its number in the project, or in the page set.
    pub number: usize,
    /// The content that was checked.
    pub revision: String,
    /// The warnings of the export, in its order.
    pub warnings: Vec<ReviewWarning>,
    /// Why the export refuses this page.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub refusal: Option<Refusal>,
}

/// A warning of the export, with the values of its message.
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ReviewWarning {
    /// The warning, as the export gives it.
    #[serde(flatten)]
    pub warning: ExportWarning,
    /// What the editor calls its layer: the name, or the start of its text.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub layer_name: Option<String>,
    /// The values in the message, for a sentence in another language.
    #[serde(skip_serializing_if = "Value::is_null")]
    pub details: Value,
}

/// A refusal of the export.
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Refusal {
    /// The code that the export answers.
    pub code: &'static str,
    /// What is wrong.
    pub message: String,
    /// The layer to correct, if there is one.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub layer_id: Option<LayerId>,
    /// What the editor calls it.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub layer_name: Option<String>,
    /// The details that the export answers.
    pub details: Value,
}

/// Reviews the pages of one export.
///
/// `fonts` and `hrefs` load what one page needs. The images need only their
/// headers ([`assemblash_renderer::header_uris`]). `shown` gives the message and the details of a refusal without the paths of this
/// machine. An error is a refusal that has no page, such as too many pages.
pub fn review_pages(
    pages: &[ReviewSource],
    fonts: impl Fn(&Document) -> Result<LoadedFonts, ApiError> + Sync,
    hrefs: impl Fn(&Document, &std::path::Path) -> Result<std::sync::Arc<AssetHrefs>, ApiError> + Sync,
    scale: f32,
    settings: ExportSettings,
    files: Files,
    shown: &(dyn Fn(&ApiError) -> (String, Value) + Sync),
) -> Result<ExportReview, ApiError> {
    let documents = || pages.iter().map(|page| &page.source.document);
    let limits = if files.separate {
        render::check_separate_limits(documents(), scale, settings)
    } else {
        render::check_page_count(settings, pages.len())?;
        if files.limits && settings.format() == ExportFormat::Pdf {
            render::check_pdf_limits_for(documents(), scale, settings)
        } else {
            Ok(())
        }
    };
    let mut refusal = limits.err();

    let positions: Vec<usize> = (0..pages.len()).collect();
    let checked = render::parallel_with(&REVIEW_SLOTS, &positions, |&index| {
        // The refusal of one page is a value: an error would hide the pages
        // after it.
        Ok::<_, ApiError>(check_page(
            &pages[index],
            index,
            &fonts,
            &hrefs,
            scale,
            settings,
        ))
    })?;

    if refusal.is_none() && settings.is_vector_pdf() {
        let pixels = checked.iter().flat_map(|page| page.pixels.iter().copied());
        refusal = check_fallback_pixels(pixels, render::vector_pdf_options())
            .err()
            .map(ApiError::from);
    }
    let shown = |error: ApiError, document: Option<&Document>| {
        let layer = document.and_then(|document| refused_layer(document, &error));
        let (message, details) = shown(&error);
        Refusal {
            code: error.code(),
            message,
            layer_id: layer.map(|layer| layer.id.clone()),
            layer_name: layer.and_then(shown_name),
            details,
        }
    };
    Ok(ExportReview {
        pages: pages
            .iter()
            .zip(checked)
            .map(|(page, found)| {
                let document = &page.source.document;
                PageReview {
                    project: page.source.project.clone(),
                    page_id: document.id.as_str().to_owned(),
                    number: page.number,
                    revision: page.revision.clone(),
                    warnings: found
                        .warnings
                        .into_iter()
                        .map(|warning| with_values(document, warning))
                        .collect(),
                    refusal: found.refusal.map(|error| shown(error, Some(document))),
                }
            })
            .collect(),
        refusal: refusal.map(|error| shown(error, None)),
    })
}

/// What the check of one page found.
struct Found {
    warnings: Vec<ExportWarning>,
    /// The bitmap sizes of its raster fallbacks.
    pixels: Vec<u64>,
    refusal: Option<ApiError>,
}

fn check_page(
    page: &ReviewSource,
    index: usize,
    fonts: &impl Fn(&Document) -> Result<LoadedFonts, ApiError>,
    hrefs: &impl Fn(&Document, &std::path::Path) -> Result<std::sync::Arc<AssetHrefs>, ApiError>,
    scale: f32,
    settings: ExportSettings,
) -> Found {
    let source = &page.source;
    let fonts = match fonts(&source.document) {
        Ok(fonts) => fonts,
        // Without its fonts the page has no text sizes, so no warnings.
        Err(refusal) => {
            return Found {
                warnings: Vec::new(),
                pixels: Vec::new(),
                refusal: Some(refusal),
            }
        }
    };
    let mut warnings = render::page_warnings(source, &fonts, settings.warning_scale(scale));
    let checked = hrefs(&source.document, &source.directory)
        .and_then(|hrefs| check_output(source, index, &fonts, &hrefs, scale, settings));
    let (pixels, refusal) = match checked {
        Ok((fallbacks, pixels)) => {
            warnings.extend(fallbacks);
            (pixels, None)
        }
        Err(refusal) => (Vec::new(), Some(refusal)),
    };
    Found {
        warnings,
        pixels,
        refusal,
    }
}

/// The steps of the export of one page that can refuse it, without a drawn
/// image. Answers the raster fallbacks of a vector PDF and their sizes.
fn check_output(
    source: &PageSource,
    index: usize,
    fonts: &LoadedFonts,
    hrefs: &AssetHrefs,
    scale: f32,
    settings: ExportSettings,
) -> Result<(Vec<ExportWarning>, Vec<u64>), ApiError> {
    let document = &source.document;
    if settings.is_vector_pdf() {
        let page = render::prepare_vector_page(
            document,
            fonts,
            hrefs,
            settings.print,
            settings.page_size,
        )?;
        let found = check_vector_page(&page.page(), index, render::vector_pdf_options())?;
        let warnings = found
            .fallbacks
            .iter()
            .map(|fallback| render::fallback_warning(fallback, Some(source)))
            .collect();
        return Ok((warnings, found.fallback_pixels));
    }
    if settings.format() == ExportFormat::Svg {
        assemblash_renderer::doc_to_svg(document, fonts.font_set(), hrefs)?;
        return Ok((Vec::new(), Vec::new()));
    }
    let tree = assemblash_renderer::document_to_tree(document, fonts, hrefs)?;
    let (width, height) = assemblash_renderer::check_canvas_render(&tree, scale)?;
    assemblash_export::check_encoder_size(settings.format(), width, height)?;
    Ok((Vec::new(), Vec::new()))
}

/// The layer that a refusal is about.
fn refused_layer<'a>(document: &'a Document, error: &ApiError) -> Option<&'a Layer> {
    if let Some(layer) = error.details().get("layer").and_then(Value::as_str) {
        return document.find_layer(&LayerId::new(layer));
    }
    // An effect or a shape that this build does not draw has the code
    // `renderFailed`, and only its message names the layer.
    let named = error.message().strip_prefix("layer ")?;
    let (layer, _) = named.split_once(':')?;
    document.find_layer(&LayerId::new(layer))
}

/// The name of a layer, or the start of the text of a text layer.
fn shown_name(layer: &Layer) -> Option<String> {
    const LONGEST: usize = 40;
    let name = match (&layer.name, &layer.kind) {
        (Some(name), _) => name.clone(),
        (None, LayerKind::Text(text)) => text.text.split_whitespace().collect::<Vec<_>>().join(" "),
        _ => return None,
    };
    if name.is_empty() {
        return None;
    }
    if name.chars().count() <= LONGEST {
        return Some(name);
    }
    Some(name.chars().take(LONGEST - 1).chain(['…']).collect())
}

/// Adds the names of the layers, and the effects of a raster fallback.
fn with_values(document: &Document, warning: ExportWarning) -> ReviewWarning {
    let layer = warning
        .layer_id
        .as_ref()
        .and_then(|layer| document.find_layer(layer));
    let mut details = warning.details.clone();
    if warning.code == assemblash_renderer::warnings::PDF_VECTOR_FALLBACK {
        // The effects that the person sees in the panel. The writer only sees
        // the filter primitives, and one grain has three of them.
        let mut effects: Vec<Value> = Vec::new();
        for effect in layer.map_or(&[][..], |layer| &layer.effects) {
            let kind = serde_json::to_value(effect)
                .ok()
                .and_then(|effect| effect.get("type").cloned());
            if let Some(kind) = kind.filter(|kind| !effects.contains(kind)) {
                effects.push(kind);
            }
        }
        if effects.is_empty() {
            effects.push(json!("svgFilter"));
        }
        details = json!({ "effects": effects });
    }
    let above = details
        .get("coveredBy")
        .and_then(Value::as_str)
        .and_then(|layer| document.find_layer(&LayerId::new(layer)))
        .and_then(shown_name);
    if let (Some(name), Some(fields)) = (above, details.as_object_mut()) {
        fields.insert("coveredByName".to_owned(), json!(name));
    }
    ReviewWarning {
        layer_name: layer.and_then(shown_name),
        details,
        warning,
    }
}
