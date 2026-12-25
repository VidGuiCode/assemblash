// Resolution-aware export for the reference interface.
//
// Exporting happens in the Rust renderer, not in a browser canvas. That keeps
// preview and export on the same deterministic path and makes 8K independent
// of browser texture-size limits. The UI only chooses an output size and
// reports what the engine produced.

import * as api from "./api.js";
import { t, type MessageKey } from "./i18n.js";
import type { Document } from "./api.js";

interface Resolution {
  id: "original" | "2k" | "4k" | "8k";
  label: string;
  detail: string;
  longEdge: number | null;
  icon: string;
}

export interface ExportDimensions {
  width: number;
  height: number;
  scale: number;
}

/** Which of the engine's renders is being taken away. */
export type ExportFormat = "png" | "svg" | "pdf" | "jpeg" | "webp";

interface Format {
  id: ExportFormat;
  label: string;
  /** The message key of the one-line description under the label. */
  detail: MessageKey;
  icon: string;
}

/**
 * The formats the engine can hand over.
 *
 * PNG goes through `export`, which writes a file into the project and is what
 * every other surface produces. SVG is the same render one stage earlier, read
 * straight from `preview.svg`: there is no rasterizing left to choose a size
 * for, which is why picking it puts the resolution row out of use rather than
 * quietly ignoring it. PDF, JPEG and WebP go through `export` with a format:
 * each one is the PNG render, encoded again. WebP is lossless only, because
 * the engine refuses lossy WebP.
 */
export const FORMATS: readonly Format[] = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" },
] as const;

/** The file name extension the engine writes for a format. A JPEG is `.jpg`. */
export function extensionFor(format: ExportFormat): string {
  return format === "jpeg" ? "jpg" : format;
}

/**
 * The size the dialog starts with: the document at its own size, as the CLI
 * and the MCP tool export it. A larger size is a choice of the person.
 */
export const DEFAULT_RESOLUTION = "original";

/** The JPEG quality the dialog starts with: the engine's own default. */
export const DEFAULT_JPEG_QUALITY = 90;

/** Default PDF mode: Raster, matching 1.16.6 output. */
export const DEFAULT_PDF_MODE: api.PdfMode = "raster";

/** Default PDF page size: Canvas points (1 canvas pixel = 1 PDF point). */
export const DEFAULT_PAGE_SIZE: api.PdfPageSize = "canvas";

/** Millimeters per PDF point (25.4 mm = 1 in = 72 pt, W3C CSS Values 4). */
export const MM_PER_POINT = 25.4 / 72;

/** Threshold (mm per side) below which aspect-ratio padding is treated as exact. */
const PADDING_EPSILON_MM = 0.1;

export interface PdfModeOption {
  id: api.PdfMode;
  label: MessageKey;
  detail: MessageKey;
  icon: string;
}

export const PDF_MODES: readonly PdfModeOption[] = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" },
] as const;

export interface PdfPageSizeOption {
  id: api.PdfPageSize;
  label: MessageKey;
  icon: string;
}

export const PDF_PAGE_SIZES: readonly PdfPageSizeOption[] = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" },
] as const;

const PORTRAIT_PAPER_MM: Readonly<Record<Exclude<api.PdfPageSize, "canvas">, readonly [number, number]>> = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4],
};

/** What a size needs from a page. A document and a page of the list both have it. */
export interface Sized {
  canvas: { width: number; height: number };
}

/** Physical page dimensions and centered artwork fit in millimeters. */
export interface PdfPageLayout {
  pageSize: api.PdfPageSize;
  pageWidthMm: number;
  pageHeightMm: number;
  artworkWidthMm: number;
  artworkHeightMm: number;
  /** White padding on each horizontal side (left and right), in mm. */
  padXMm: number;
  /** White padding on each vertical side (top and bottom), in mm. */
  padYMm: number;
  /** True when the aspect ratio differs enough to leave visible white padding. */
  hasPadding: boolean;
  /** True when the canvas is wider than tall (physical sizes swap to landscape). */
  landscape: boolean;
}

/**
 * Computes the physical PDF trim box and centered artwork fit in millimeters,
 * matching `PageSize::trim_size_pt` and `PageSize::artwork_scale` in Rust.
 */
export function pdfPageLayoutFor(document: Sized, pageSize: api.PdfPageSize): PdfPageLayout {
  const canvasW = document.canvas.width;
  const canvasH = document.canvas.height;
  const landscape = canvasW > canvasH;
  if (pageSize === "canvas") {
    const pageWidthMm = canvasW * MM_PER_POINT;
    const pageHeightMm = canvasH * MM_PER_POINT;
    return {
      pageSize,
      pageWidthMm,
      pageHeightMm,
      artworkWidthMm: pageWidthMm,
      artworkHeightMm: pageHeightMm,
      padXMm: 0,
      padYMm: 0,
      hasPadding: false,
      landscape,
    };
  }
  const [shortMm, longMm] = PORTRAIT_PAPER_MM[pageSize];
  const pageWidthMm = landscape ? longMm : shortMm;
  const pageHeightMm = landscape ? shortMm : longMm;
  if (canvasW <= 0 || canvasH <= 0) {
    return {
      pageSize,
      pageWidthMm,
      pageHeightMm,
      artworkWidthMm: pageWidthMm,
      artworkHeightMm: pageHeightMm,
      padXMm: 0,
      padYMm: 0,
      hasPadding: false,
      landscape,
    };
  }
  const scale = Math.min(pageWidthMm / canvasW, pageHeightMm / canvasH);
  const artworkWidthMm = canvasW * scale;
  const artworkHeightMm = canvasH * scale;
  const padXMm = Math.max(0, (pageWidthMm - artworkWidthMm) / 2);
  const padYMm = Math.max(0, (pageHeightMm - artworkHeightMm) / 2);
  const hasPadding = padXMm >= PADDING_EPSILON_MM || padYMm >= PADDING_EPSILON_MM;
  return {
    pageSize,
    pageWidthMm,
    pageHeightMm,
    artworkWidthMm,
    artworkHeightMm,
    padXMm: hasPadding && padXMm >= PADDING_EPSILON_MM ? padXMm : 0,
    padYMm: hasPadding && padYMm >= PADDING_EPSILON_MM ? padYMm : 0,
    hasPadding,
    landscape,
  };
}

/** Rounds a millimeter value to at most one decimal place for display. */
export function roundMm(value: number): number {
  return Math.round(value * 10) / 10;
}

/** One parsed `pdfVectorFallback` warning with page and layer attribution. */
export interface PdfFallbackWarning {
  page: number | null;
  layerId: string | null;
  project: string | null;
  reason: string | null;
  message: string;
}

const FALLBACK_MESSAGE = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;

/** Extracts and parses `pdfVectorFallback` warnings from an export result. */
export function pdfFallbackWarningsFrom(
  warnings: readonly api.ExportWarning[] | undefined,
): PdfFallbackWarning[] {
  if (!warnings || warnings.length === 0) return [];
  const result: PdfFallbackWarning[] = [];
  for (const warning of warnings) {
    if (warning.code !== "pdfVectorFallback") continue;
    const match = FALLBACK_MESSAGE.exec(warning.message.trim());
    const page = match ? Number(match[1]) : null;
    const layerFromMessage = match?.[2]?.trim() || null;
    const layerId = warning.layerId ?? layerFromMessage;
    const reason = match?.[3]?.trim() || null;
    const project = warning.project ?? null;
    result.push({ page, layerId, project, reason, message: warning.message });
  }
  return result;
}

/** Whether a document has a bleed of more than zero on one side or more. */
export function hasBleed(document: Document): boolean {
  const bleed = document.canvas.bleed;
  if (!bleed) return false;
  return [bleed.top, bleed.right, bleed.bottom, bleed.left]
    .some((value) => typeof value === "number" && value > 0);
}

/** What the person chose in the dialog, beside the format and the size. */
export interface ExportChoice {
  format: ExportFormat;
  /** JPEG quality. Used for JPEG only. */
  quality: number;
  /** Print geometry. Used for PDF only, and only when the document has bleed. */
  print: boolean;
  /** A page set to export as one PDF, or `null` for the visible page only. */
  pageSet: string | null;
  /** PDF mode. Used for PDF only; defaults to Raster. */
  pdfMode?: api.PdfMode;
  /** Physical PDF page size. Used for PDF only; defaults to Canvas points. */
  pageSize?: api.PdfPageSize;
}

/**
 * The format fields of the export request for a choice.
 *
 * PNG sends no format fields, so its request is the same as before the
 * other formats. Each field goes only with the format that can use it: the
 * engine refuses a quality, a page set, print, pdfMode or pageSize with any
 * other format.
 */
export function exportOptionsFor(choice: ExportChoice, document: Document): api.ExportOptions {
  switch (choice.format) {
    case "png":
    case "svg":
      return {};
    case "jpeg":
      return { format: "jpeg", quality: Math.round(choice.quality) };
    case "webp":
      return { format: "webp" };
    case "pdf": {
      const options: api.ExportOptions = {
        format: "pdf",
        pdfMode: choice.pdfMode ?? DEFAULT_PDF_MODE,
        pageSize: choice.pageSize ?? DEFAULT_PAGE_SIZE,
      };
      if (choice.pageSet) options.pages = choice.pageSet;
      if (choice.print && hasBleed(document)) options.print = true;
      return options;
    }
  }
}

/** Where a chosen format's bytes are read from, and what they are called. */
export function downloadTargetFor(
  format: ExportFormat,
  project: string,
  document: Document,
  name: string,
  /** Whether an SVG was written into the project, as every other format is. */
  written = false,
  /** The page of an SVG that is not written. */
  page: string | null = null,
): { url: string; filename: string } {
  if (format === "svg" && !written) {
    return {
      url: api.svgUrl(project, api.versionOf(document), page),
      filename: `${name}.svg`,
    };
  }
  const extension = extensionFor(format);
  return { url: api.exportUrl(project, name, extension), filename: `${name}.${extension}` };
}

export const RESOLUTIONS: readonly Resolution[] = [
  {
    id: "original",
    label: t("export.original"),
    detail: t("export.documentSize"),
    longEdge: null,
    icon: "ph-frame-corners",
  },
  { id: "2k", label: "2K", detail: t("export.longEdge2k"), longEdge: 2048, icon: "ph-image" },
  { id: "4k", label: "4K", detail: t("export.longEdge4k"), longEdge: 3840, icon: "ph-image-square" },
  { id: "8k", label: t("export.resolution8k"), detail: t("export.longEdge8k"), longEdge: 7680, icon: "ph-sparkle" },
] as const;

/** Exact output dimensions for a document and a selected resolution. */
export function dimensionsFor(
  document: Sized,
  resolution: (typeof RESOLUTIONS)[number],
): ExportDimensions {
  const width = document.canvas.width;
  const height = document.canvas.height;
  const scale =
    resolution.longEdge === null ? 1 : resolution.longEdge / Math.max(width, height);
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
    scale,
  };
}
