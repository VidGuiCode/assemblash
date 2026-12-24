/**
 * Which pages of the project one export holds (1.17.3).
 *
 * This module holds the rules of the page choice in the export dialog. It
 * makes no request and knows no control. The rules for page numbers are the
 * rules of the engine (`page_selection.rs`): numbers and ranges from 1, and
 * the output is in document order with each page one time.
 *
 * The dialog sends page ids, not numbers. A number is a position, and the
 * page list can change while the dialog is open.
 */

import type { ExportOptions, PageList } from "./api.js";
import { isMultiPage } from "./pages.js";

/** One page as the dialog shows it. */
export interface ExportPage {
  id: string;
  /** The position in the project, from 1. */
  number: number;
  width: number;
  height: number;
  version: number;
  /** Names the content of the page. `null` from an older server. */
  revision: string | null;
  bleed: boolean;
}

/** The page list that the dialog shows and that its request names. */
export interface ExportPages {
  pages: readonly ExportPage[];
  /** Whether a request must name its pages. See `isMultiPage`. */
  named: boolean;
}

/**
 * What the person chose. `auto` is the choice before the person makes one:
 * all pages for a PDF, the current page for an image. `set` is the page set
 * of the tab, which only a PDF can hold.
 */
export type PageScope = "auto" | "this" | "selected" | "all" | "set";

/** Why a page range cannot be used. */
export interface RangeProblem {
  kind: "empty" | "notANumber" | "reversed" | "outOfRange";
  /** The part of the text that is wrong. */
  value: string;
}

export type RangeResult =
  | { ok: true; numbers: number[] }
  | { ok: false; problem: RangeProblem };

/** The limit of the file name stem in the engine. */
const MAX_STEM = 60;

export function exportPagesFrom(list: PageList | null): ExportPages | null {
  if (!list || list.pages.length === 0) return null;
  return {
    named: isMultiPage(list),
    pages: list.pages.map((page, index) => ({
      id: page.pageId,
      number: index + 1,
      width: page.width,
      height: page.height,
      version: page.version,
      revision: page.revision ?? null,
      bleed: page.bleed === true,
    })),
  };
}

/** Whether two lists have the same pages in the same order. */
export function samePages(a: readonly ExportPage[], b: readonly ExportPage[]): boolean {
  return a.length === b.length && a.every((page, index) => page.id === b[index]!.id);
}

/** Reads page numbers and ranges, such as `1,3-5`, for a list of `count` pages. */
export function parseRange(text: string, count: number): RangeResult {
  const refuse = (kind: RangeProblem["kind"], value: string): RangeResult => ({ ok: false, problem: { kind, value } });
  if (text.trim() === "") return refuse("empty", "");
  const ranges: [number, number][] = [];
  for (const item of text.split(",")) {
    const dash = item.indexOf("-");
    const ends = dash < 0 ? [item, item] : [item.slice(0, dash), item.slice(dash + 1)];
    const [first, last] = ends.map((end) => /^[0-9]+$/.test(end.trim()) ? Number(end.trim()) : 0) as [number, number];
    if (first < 1 || last < 1) return refuse("notANumber", item.trim());
    if (first > last) return refuse("reversed", item.trim());
    ranges.push([first, last]);
  }
  const beyond = ranges.find(([, last]) => last > count);
  if (beyond) return refuse("outOfRange", String(beyond[1]));
  const numbers = new Set<number>();
  for (const [first, last] of ranges) {
    for (let number = first; number <= last; number += 1) numbers.add(number);
  }
  return { ok: true, numbers: [...numbers].sort((a, b) => a - b) };
}

/** The shortest text for page numbers: `1-3,5`. */
export function formatRange(numbers: Iterable<number>): string {
  const sorted = [...new Set(numbers)].sort((a, b) => a - b);
  const parts: string[] = [];
  for (let index = 0; index < sorted.length; index += 1) {
    const first = sorted[index]!;
    while (sorted[index + 1] === sorted[index]! + 1) index += 1;
    const last = sorted[index]!;
    parts.push(first === last ? `${first}` : `${first}-${last}`);
  }
  return parts.join(",");
}

/** The numbers of the pages in `ids`. */
export function numbersOf(pages: readonly ExportPage[], ids: ReadonlySet<string>): number[] {
  return pages.filter((page) => ids.has(page.id)).map((page) => page.number);
}

/** The choice that applies to a format: only a PDF can hold a page set. */
export function effectiveScope(scope: PageScope, pdf: boolean, hasSet: boolean): Exclude<PageScope, "auto"> {
  if (scope === "auto") return pdf ? "all" : "this";
  if (scope === "set") return pdf && hasSet ? "set" : pdf ? "all" : "this";
  return scope;
}

/** The pages of a choice, in document order. */
export function chosenPages(
  pages: readonly ExportPage[],
  scope: "this" | "selected" | "all",
  current: string | null,
  selected: ReadonlySet<string>,
): ExportPage[] {
  if (scope === "all") return [...pages];
  if (scope === "selected") return pages.filter((page) => selected.has(page.id));
  return pages.filter((page) => page.id === current);
}

/** The selection after the page list changed: the pages that are still there. */
export function keepSelection(pages: readonly ExportPage[], selected: ReadonlySet<string>): Set<string> {
  return new Set(pages.filter((page) => selected.has(page.id)).map((page) => page.id));
}

/** The page of "Current page", and the pages of "Selected pages". */
export interface ChosenPages {
  current: string | null;
  selected: ReadonlySet<string>;
}

/**
 * Why the dialog reads the page list. `person`: the person asked for the new
 * pages, or tried a failed reading again. `quiet`: a hint about a change.
 */
export type PageRead = "opening" | "person" | "refusal" | "quiet";

/**
 * The choice after a reading of the page list, or `ask`: the dialog keeps its
 * list, and the person decides about the new one.
 *
 * Only the opening of the dialog and an act of the person choose pages. Any
 * other reading can take pages away from the choice, but it never adds one or
 * puts another one in its place. An empty choice stays empty.
 */
export function choiceAfterRead(
  reason: PageRead,
  scope: Exclude<PageScope, "auto">,
  /** The list that the dialog showed last. */
  shown: readonly ExportPage[] | null,
  choice: ChosenPages,
  next: readonly ExportPage[],
  /** The page on the canvas. */
  onCanvas: string | null = null,
): ChosenPages | "ask" {
  const has = (id: string | null): boolean => next.some((page) => page.id === id);
  if (shown && reason === "quiet" && !samePages(shown, next)) return "ask";
  if (shown && reason === "refusal" && scope === "all" && next.some((page) => !shown.some((old) => old.id === page.id))) return "ask";
  const selected = keepSelection(next, choice.selected);
  if (has(choice.current)) return { current: choice.current, selected };
  if (reason !== "opening") return { current: null, selected };
  return { current: has(onCanvas) ? onCanvas : next[0]?.id ?? null, selected };
}

/**
 * The pages that the dialog starts with, and why. After the way to an entry of
 * a review, `back` has the choice of that time. Its page stays only when the
 * choice was "Current page". Any other choice names its pages itself, so the
 * current page is the page on the canvas, as at each opening.
 */
export function choiceAtOpening(
  onCanvas: string,
  back: ChosenPages & { where: Exclude<PageScope, "auto"> } | null,
): { choice: ChosenPages; reason: PageRead } {
  if (back?.where === "this") return { choice: { current: back.current, selected: back.selected }, reason: "person" };
  return { choice: { current: onCanvas, selected: back?.selected ?? new Set() }, reason: "opening" };
}

/** Whether two lists of the projects of a page set are the same. */
export function sameProjects(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((project, index) => project === b[index]);
}

/** The scale of a named resolution. The largest page gets the long edge. */
export function scaleFor(pages: readonly { width: number; height: number }[], longEdge: number | null): number {
  if (longEdge === null || pages.length === 0) return 1;
  return longEdge / Math.max(...pages.map((page) => Math.max(page.width, page.height)));
}

/** The size of one page in pixels at `scale`. */
export function sizeAt(page: { width: number; height: number }, scale: number): { width: number; height: number } {
  return {
    width: Math.max(1, Math.round(page.width * scale)),
    height: Math.max(1, Math.round(page.height * scale)),
  };
}

/** Whether the pages have more than one size. */
export function mixedSizes(pages: readonly { width: number; height: number }[]): boolean {
  return pages.some((page) => page.width !== pages[0]!.width || page.height !== pages[0]!.height);
}

/**
 * A file name that has room for the page numbers. The engine adds `-` and a
 * number, and it refuses a longer name than its limit.
 */
export function batchName(name: string, pages: readonly ExportPage[]): string {
  const digits = String(pages.at(-1)?.number ?? 0).length;
  return name.slice(0, MAX_STEM - 1 - digits);
}

/** The names of the numbered image files, as the engine writes them. */
export function plannedFiles(name: string, pages: readonly ExportPage[], extension: string): string[] {
  const digits = String(pages.at(-1)?.number ?? 0).length;
  const stem = batchName(name, pages);
  return pages.map((page) => `${stem}-${String(page.number).padStart(digits, "0")}.${extension}`);
}

/** The page fields of the export request. */
export function pageFieldsFor(
  list: ExportPages,
  chosen: readonly ExportPage[],
  pdf: boolean,
): Pick<ExportOptions, "pageIds" | "expectedPages" | "separateFiles"> {
  const expectedPages = list.pages.map((page) => page.id);
  if (!list.named) return { expectedPages };
  return {
    pageIds: chosen.map((page) => page.id),
    expectedPages,
    ...(!pdf && chosen.length > 1 ? { separateFiles: true } : {}),
  };
}
