//! Which pages of a project one export holds (1.17.3).
//!
//! The rules for page numbers are the rules of a page set selection such as
//! `deck:1-3,5`, and [`crate::render::PageRequest`] uses the same functions.
//! The HTTP route, the CLI and the MCP tool all read their fields with
//! [`PageSelection::from_request`], so the same words select the same pages.
//!
//! A number is only a position in the page list. It becomes a stable page id
//! one time, from one reading of the list. A caller that gives
//! `expectedPages` gets a refusal when the list is not the list it read.

use std::collections::BTreeSet;
use std::path::Path;

use assemblash_core::pages::{
    read_listed_page, read_listed_page_at_revision, read_page_list, PagesError,
};
use assemblash_core::{Document, DocumentId, Session};
use axum::http::StatusCode;

use crate::render::{
    invalid_selection, ExportFormat, ExportSettings, PageRef, PageSource, MAX_PDF_PAGES,
    PAGES_NEED_PDF,
};
use crate::ApiError;

/// The code for `separateFiles` with a PDF.
pub const SEPARATE_FILES_NEED_IMAGE: &str = "separateFilesNeedImage";
/// The code for more files in one export than [`MAX_PDF_PAGES`].
pub const EXPORT_PAGE_LIMIT_EXCEEDED: &str = "exportPageLimitExceeded";

/// Reads page numbers and ranges, such as `1,3-5`.
///
/// `text` is the full request value, for the error message. `empty` says
/// what is wrong with a selection that names nothing.
pub(crate) fn parse_ranges(
    text: &str,
    selection: &str,
    empty: &str,
) -> Result<Vec<(usize, usize)>, ApiError> {
    if selection.trim().is_empty() {
        return Err(invalid_selection(text, empty));
    }
    let number = |value: &str| -> Result<usize, ApiError> {
        let value = value.trim();
        if value.is_empty() || !value.bytes().all(|byte| byte.is_ascii_digit()) {
            return Err(invalid_selection(
                text,
                format!("{value:?} is not a page number"),
            ));
        }
        match value.parse::<usize>() {
            Ok(0) => Err(invalid_selection(text, "pages are numbered from 1")),
            Ok(number) => Ok(number),
            Err(_) => Err(invalid_selection(
                text,
                format!("{value:?} is not a page number"),
            )),
        }
    };
    let mut ranges = Vec::new();
    for item in selection.split(',') {
        let range = match item.split_once('-') {
            Some((first, last)) => {
                let (first, last) = (number(first)?, number(last)?);
                if first > last {
                    return Err(invalid_selection(
                        text,
                        format!("the range {first}-{last} goes down"),
                    ));
                }
                (first, last)
            }
            None => {
                let page = number(item)?;
                (page, page)
            }
        };
        ranges.push(range);
    }
    Ok(ranges)
}

/// The page numbers of `ranges`, in page order, each one time. A number above
/// `count` is refused.
pub(crate) fn numbers(
    text: &str,
    ranges: &[(usize, usize)],
    count: usize,
) -> Result<BTreeSet<usize>, ApiError> {
    let mut chosen = BTreeSet::new();
    for &(first, last) in ranges {
        if last > count {
            return Err(invalid_selection(
                text,
                format!("page {last} is above the page count, {count}"),
            ));
        }
        chosen.extend(first..=last);
    }
    Ok(chosen)
}

/// The page fields of an export request, as each transport received them.
#[derive(Debug, Clone, Copy, Default)]
pub struct PageFields<'a> {
    /// `pageId`: one page.
    pub page_id: Option<&'a str>,
    /// `pageNumbers`: numbers and ranges, such as `1,3-5`.
    pub page_numbers: Option<&'a str>,
    /// `pageIds`: stable page ids.
    pub page_ids: Option<&'a [String]>,
    /// `expectedPages`: the page list the caller read.
    pub expected_pages: Option<&'a [String]>,
    /// `separateFiles`: one numbered image file for each page.
    pub separate_files: bool,
    /// Whether the request also names a page set (`pages`).
    pub page_set: bool,
}

#[derive(Debug, Clone, PartialEq, Eq)]
enum Which {
    /// No page is named: the pages that the format holds without a selection.
    Default,
    Numbers {
        text: String,
        ranges: Vec<(usize, usize)>,
    },
    Ids(Vec<DocumentId>),
}

/// The pages of the project that one export holds, before the page list is
/// read.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct PageSelection {
    which: Which,
    expected: Option<Vec<DocumentId>>,
    separate: bool,
    settings: ExportSettings,
}

impl PageSelection {
    /// Reads the page fields of a request. `None` when no field of 1.17.3 is
    /// there: the export then goes the way it went before.
    ///
    /// Every refusal that needs no project happens here, before a file is
    /// read or written.
    pub fn from_request(
        fields: PageFields<'_>,
        settings: ExportSettings,
    ) -> Result<Option<Self>, ApiError> {
        if fields.page_numbers.is_none()
            && fields.page_ids.is_none()
            && fields.expected_pages.is_none()
            && !fields.separate_files
        {
            return Ok(None);
        }
        Self::from_fields(fields, settings).map(Some)
    }

    /// [`PageSelection::from_request`] that also takes a request without a
    /// field of 1.17.3. It selects the pages that the export of that request
    /// holds.
    pub fn from_fields(fields: PageFields<'_>, settings: ExportSettings) -> Result<Self, ApiError> {
        if fields.page_set {
            return Err(ApiError::bad_request(
                "pages names a page set; pageNumbers, pageIds and separateFiles are for the pages \
                 of one project, so they cannot be used with it; expectedPages with pages works \
                 over HTTP only",
            ));
        }
        let named = [
            fields.page_id.is_some(),
            fields.page_numbers.is_some(),
            fields.page_ids.is_some(),
        ];
        if named.into_iter().filter(|given| *given).count() > 1 {
            return Err(ApiError::bad_request(
                "use only one of pageId, pageNumbers and pageIds",
            ));
        }
        if fields.separate_files && settings.format() == ExportFormat::Pdf {
            return Err(ApiError::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                SEPARATE_FILES_NEED_IMAGE,
                "separateFiles writes one image file for each page, and a PDF holds all pages; \
                 omit separateFiles, or use an image format",
            ));
        }
        let which = if let Some(text) = fields.page_numbers {
            Which::Numbers {
                text: text.to_owned(),
                ranges: parse_ranges(
                    text,
                    text,
                    "it is empty; name pages by number, for example 1-3,5",
                )?,
            }
        } else if let Some(ids) = fields.page_ids {
            if ids.is_empty() {
                return Err(invalid_selection("", "pageIds names no page"));
            }
            Which::Ids(page_ids(ids))
        } else if let Some(page) = fields.page_id {
            Which::Ids(vec![DocumentId::new(page)])
        } else {
            Which::Default
        };
        Ok(Self {
            which,
            expected: fields.expected_pages.map(page_ids),
            separate: fields.separate_files,
            settings,
        })
    }

    /// Whether each page becomes a file of its own.
    pub fn separate(&self) -> bool {
        self.separate
    }

    /// Refuses a page list that is not the one the caller read.
    pub fn check_list(&self, list: &[DocumentId]) -> Result<(), ApiError> {
        match &self.expected {
            Some(expected) if expected != list => Err(PagesError::PageListChanged {
                expected: expected.clone(),
                actual: list.to_vec(),
            }
            .into()),
            _ => Ok(()),
        }
    }

    /// The selected pages, in document order, each one time.
    pub fn resolve(
        &self,
        list: &[DocumentId],
        root: &DocumentId,
    ) -> Result<Vec<PageRef>, ApiError> {
        self.check_list(list)?;
        let positions: BTreeSet<usize> = match &self.which {
            Which::Numbers { text, ranges } => numbers(text, ranges, list.len())?,
            Which::Ids(ids) => ids
                .iter()
                .map(|id| {
                    list.iter()
                        .position(|page| page == id)
                        .map(|index| index + 1)
                        .ok_or_else(|| unknown_page(id).into())
                })
                .collect::<Result<_, ApiError>>()?,
            Which::Default if self.separate || self.settings.format() == ExportFormat::Pdf => {
                (1..=list.len()).collect()
            }
            Which::Default => {
                let root = list.iter().position(|page| page == root).unwrap_or(0);
                BTreeSet::from([root + 1])
            }
        };
        self.check_count(positions.len())?;
        Ok(positions
            .into_iter()
            .filter_map(|number| {
                list.get(number - 1).map(|id| PageRef {
                    number,
                    id: id.clone(),
                })
            })
            .collect())
    }

    fn check_count(&self, count: usize) -> Result<(), ApiError> {
        let format = self.settings.format();
        if format == ExportFormat::Pdf {
            return crate::render::check_page_count(self.settings, count);
        }
        if self.separate {
            if count > MAX_PDF_PAGES {
                return Err(ApiError::new(
                    StatusCode::UNPROCESSABLE_ENTITY,
                    EXPORT_PAGE_LIMIT_EXCEEDED,
                    format!(
                        "these pages are {count}, and one export writes at most {MAX_PDF_PAGES} \
                         files; select fewer pages"
                    ),
                )
                .with_details(serde_json::json!({ "pages": count, "limit": MAX_PDF_PAGES })));
            }
        } else if count > 1 {
            return Err(ApiError::new(
                StatusCode::UNPROCESSABLE_ENTITY,
                PAGES_NEED_PDF,
                format!(
                    "a {} file holds one page, and these pages are {count}; use format pdf, \
                     select one page, or set separateFiles for one file for each page",
                    format.as_str()
                ),
            )
            .with_details(serde_json::json!({ "format": format.as_str(), "pages": count })));
        }
        Ok(())
    }

    /// Reads the selected pages under the project lock that `session` holds.
    ///
    /// `project` is the name that warnings give. Only selected pages are
    /// read, and nothing is written. All of them come from one state of the
    /// project.
    pub fn read(&self, session: &Session, project: &str) -> Result<Vec<PageSource>, ApiError> {
        self.read_from(session.project_dir(), session.document(), project)
    }

    /// [`PageSelection::read`] for a review: each page with the revision of
    /// the same read.
    pub fn read_for_review(
        &self,
        session: &Session,
        project: &str,
    ) -> Result<Vec<crate::review::ReviewSource>, ApiError> {
        let (directory, root) = (session.project_dir(), session.document());
        let list = read_page_list(directory, root)?;
        self.resolve(&list, &root.id)?
            .into_iter()
            .map(|page| {
                let (document, revision) = if page.id == root.id {
                    (root.clone(), session.revision())
                } else {
                    read_listed_page_at_revision(directory, &page.id)?
                };
                Ok(crate::review::ReviewSource {
                    number: page.number,
                    revision,
                    source: PageSource {
                        project: project.to_owned(),
                        document,
                        directory: directory.to_path_buf(),
                        page: Some(page),
                    },
                })
            })
            .collect()
    }

    /// [`PageSelection::read`] for the CLI, which exports without the lock.
    /// `root` is the document in `document.json`.
    pub fn read_from(
        &self,
        directory: &Path,
        root: &Document,
        project: &str,
    ) -> Result<Vec<PageSource>, ApiError> {
        let list = read_page_list(directory, root)?;
        self.resolve(&list, &root.id)?
            .into_iter()
            .map(|page| {
                Ok(PageSource {
                    project: project.to_owned(),
                    document: read_listed_page(directory, root, &page.id)?,
                    directory: directory.to_path_buf(),
                    page: Some(page),
                })
            })
            .collect()
    }

    /// Checks the page list again, just before the export writes its file.
    ///
    /// This reads the list from disk and takes no lock: the project can be
    /// closed while the pages render. A project that is gone is refused, so
    /// that an export does not make its folder again.
    pub fn check_before_write(&self, directory: &Path, root: &DocumentId) -> Result<(), ApiError> {
        if !directory
            .join(assemblash_core::storage::DOCUMENT_FILE)
            .is_file()
        {
            return Err(assemblash_core::storage::StorageError::NotAProject {
                path: directory.to_path_buf(),
            }
            .into());
        }
        if self.expected.is_none() {
            return Ok(());
        }
        self.check_list(&assemblash_core::pages::read_page_ids(directory, root)?)
    }
}

/// The ids as given. They are only compared with the page list, so an id that
/// an old document has is good, whatever its form.
fn page_ids(ids: &[String]) -> Vec<DocumentId> {
    ids.iter().map(|id| DocumentId::new(id.clone())).collect()
}

fn unknown_page(id: &DocumentId) -> PagesError {
    if assemblash_core::pages::is_valid_page_id(id) {
        PagesError::UnknownPage(id.clone())
    } else {
        PagesError::InvalidPageId(id.as_str().to_owned())
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    fn chosen(text: &str, count: usize) -> Result<Vec<usize>, String> {
        parse_ranges(text, text, "empty")
            .and_then(|ranges| numbers(text, &ranges, count))
            .map(|numbers| numbers.into_iter().collect())
            .map_err(|error| error.code().to_owned())
    }

    /// The interface has the same cases in `ui/export-pages.test.mjs`.
    #[test]
    fn page_numbers_are_in_page_order_and_each_one_time() {
        assert_eq!(chosen("1", 5), Ok(vec![1]));
        assert_eq!(chosen("2-4", 5), Ok(vec![2, 3, 4]));
        assert_eq!(chosen("5,1,1-2", 5), Ok(vec![1, 2, 5]));
        assert_eq!(chosen(" 1 - 2 , 4 ", 5), Ok(vec![1, 2, 4]));
        for text in [
            "",
            "  ",
            "0",
            "1,",
            "a",
            "-1",
            "+1",
            "1.5",
            "1-2-3",
            "3-1",
            "6",
            "1-6",
            "1-",
            "1-99999999999",
            "1-99999999999999999999999",
        ] {
            assert_eq!(
                chosen(text, 5),
                Err("invalidPageSelection".to_owned()),
                "{text:?}"
            );
        }
    }

    fn list(ids: &[&str]) -> Vec<DocumentId> {
        ids.iter().map(|id| DocumentId::new(*id)).collect()
    }

    fn resolved(fields: PageFields<'_>, format: &str) -> Result<Vec<usize>, String> {
        let settings =
            ExportSettings::from_request_with_pdf(Some(format), None, None, None, None).unwrap();
        // The root page is the second one.
        let pages = list(&["doc_b", "doc_a", "doc_c"]);
        PageSelection::from_request(fields, settings)
            .and_then(|selection| selection.unwrap().resolve(&pages, &pages[1]))
            .map(|pages| pages.into_iter().map(|page| page.number).collect())
            .map_err(|error| error.code().to_owned())
    }

    #[test]
    fn a_request_without_a_new_field_has_no_selection() {
        let settings = ExportSettings::from_request_with_pdf(None, None, None, None, None).unwrap();
        for fields in [
            PageFields::default(),
            PageFields {
                page_id: Some("doc_a"),
                ..PageFields::default()
            },
            PageFields {
                page_set: true,
                ..PageFields::default()
            },
        ] {
            assert_eq!(PageSelection::from_request(fields, settings).unwrap(), None);
        }
    }

    #[test]
    fn a_format_without_a_named_page_holds_what_it_held_before() {
        let same: Vec<String> = ["doc_b", "doc_a", "doc_c"].map(str::to_owned).to_vec();
        let expected = PageFields {
            expected_pages: Some(&same),
            ..PageFields::default()
        };
        assert_eq!(resolved(expected, "pdf"), Ok(vec![1, 2, 3]));
        assert_eq!(resolved(expected, "png"), Ok(vec![2]), "the root page");
        let separate = PageFields {
            separate_files: true,
            ..PageFields::default()
        };
        assert_eq!(resolved(separate, "png"), Ok(vec![1, 2, 3]));
        let other: Vec<String> = ["doc_a", "doc_b", "doc_c"].map(str::to_owned).to_vec();
        let stale = PageFields {
            expected_pages: Some(&other),
            page_numbers: Some("1"),
            ..PageFields::default()
        };
        assert_eq!(resolved(stale, "png"), Err("pageListChanged".to_owned()));
    }
}
