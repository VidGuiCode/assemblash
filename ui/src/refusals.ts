/**
 * Readable messages for the typed refusals of page sets and exports.
 *
 * The engine refuses with a stable code and, for some codes, structured
 * details. This module turns the codes it knows into a translated sentence
 * that names what is wrong. It knows nothing about the page: the editor and
 * the export dialog both ask it, and an unknown code gives `null`, so the
 * caller keeps its own fallback.
 */

import { formatNumber, t, type MessageKey } from "./i18n.js";

/** What a refusal carries: the fields of `ApiError` that this module reads. */
export interface Refusal {
  code: string;
  details: unknown;
}

/** Codes whose message needs nothing from the details. */
const PLAIN: Readonly<Record<string, MessageKey>> = {
  exportFormatNotSupported: "refusals.exportFormatNotSupported",
  exportQualityOutOfRange: "refusals.exportQualityOutOfRange",
  lossyWebpNotSupported: "refusals.lossyWebpNotSupported",
  exportQualityNotApplicable: "refusals.exportQualityNotApplicable",
  printNeedsPdf: "refusals.printNeedsPdf",
  pagesNeedPdf: "refusals.pagesNeedPdf",
  pdfModeNotSupported: "refusals.pdfModeNotSupported",
  pdfModeNeedsPdf: "refusals.pdfModeNeedsPdf",
  pageSizeNotSupported: "refusals.pageSizeNotSupported",
  pageSizeNeedsPdf: "refusals.pageSizeNeedsPdf",
  invalidPageSelection: "refusals.invalidPageSelection",
  colorSpaceNotSupported: "refusals.colorSpaceNotSupported",
  exportEncodingFailed: "refusals.exportEncodingFailed",
  pageDocumentMismatch: "refusals.pageDocumentMismatch",
  separateFilesNeedImage: "refusals.separateFilesNeedImage",
  pageListChanged: "refusals.pageListChanged",
  noSuchPage: "refusals.noSuchPage",
  noSuchProject: "errors.noSuchProject",
  exportReplaced: "refusals.exportReplaced",
  exportOutsideProject: "refusals.exportOutsideProject",
  exportOverProjectFile: "refusals.exportOverProjectFile",
  exportOverSpecialFile: "refusals.exportOverSpecialFile",
  invalidPageSetName: "refusals.invalidPageSetName",
  pageSetUnreadable: "refusals.pageSetUnreadable",
};

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function text(value: unknown, fallback = "?"): string {
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

function count(value: unknown): string {
  return typeof value === "number" ? formatNumber(value) : "?";
}

/** Codes of a text layer that the engine cannot draw. */
const TEXT_FAILURES: ReadonlySet<string> = new Set([
  "unsupportedTextRuns", "textFontDataUnavailable", "invalidTextFontData", "incompatibleTextCluster",
  "invalidTextSpacing", "invalidTextGeometry", "textLayoutFailed", "textFilterBounds",
]);

/**
 * Why an export refuses one page. `engine` is the text of the engine, for a
 * sentence that does not say all.
 */
export function pageRefusal(refusal: Refusal & { message: string }): { text: string; engine: string | null } {
  const details = record(refusal.details);
  if (refusal.code === "missingFont") {
    const weight = typeof details["weight"] === "number" ? ` ${details["weight"]}` : "";
    const italic = details["style"] === "italic" ? ` ${t("runs.italic")}` : "";
    return { text: t("review.missingFont", { font: `${text(details["family"])}${weight}${italic}` }), engine: null };
  }
  if (refusal.code === "missingTextGlyph") return { text: t("review.missingGlyph"), engine: refusal.message };
  if (TEXT_FAILURES.has(refusal.code)) return { text: t("review.textFails"), engine: refusal.message };
  if (refusal.code === "assetChanged") return { text: t("review.pictureFails"), engine: refusal.message };
  const known = refusalMessage(refusal);
  return known ? { text: known, engine: null } : { text: t("review.pageFails"), engine: refusal.message };
}

/** A translated message for a refusal this module knows, else `null`. */
export function refusalMessage(refusal: Refusal): string | null {
  const plain = PLAIN[refusal.code];
  if (plain) return t(plain);
  const details = record(refusal.details);
  switch (refusal.code) {
    case "pageSetNotFound":
      return t("refusals.pageSetNotFound", { set: text(details["name"]) });
    case "pageSetMalformed":
      return t("refusals.pageSetMalformed", { set: text(details["set"]) });
    case "pageSetMemberMissing": {
      const missing = Array.isArray(details["missing"]) ? details["missing"] : [];
      const names = missing.map((one) => text(record(one)["name"])).join(", ");
      return t("refusals.pageSetMemberMissing", { set: text(details["set"]), names: names || "?" });
    }
    case "pageSetLoop": {
      const chain = Array.isArray(details["chain"]) ? details["chain"].map((one) => text(one)) : [];
      return t("refusals.pageSetLoop", { set: chain[0] ?? "?", chain: chain.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const page = (value: unknown): string => typeof value === "number" ? String(value + 1) : "?";
      return t("refusals.pageSetDuplicatePage", {
        set: text(details["set"]),
        project: text(details["project"]),
        first: page(details["first"]),
        second: page(details["second"]),
      });
    }
    case "projectNameNotFree":
      return t(details["reason"] === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy"
        : details["reason"] === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
      { project: text(details["id"]) });
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return t("refusals.exportPageLimit", { count: count(details["pages"]), limit: count(details["limit"]) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return t("refusals.exportPixelLimit");
    default:
      return null;
  }
}
