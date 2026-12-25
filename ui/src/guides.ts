/**
 * The saved guide lines of a page: what they are, and how one edit of a
 * person becomes an operation.
 *
 * `updateCanvas` replaces the whole list. So an edit names only the guide that
 * the person changed. The list is made when the edit is sent, from the
 * document of that moment, and goes out with its version. A guide that another
 * client added, moved or removed keeps that change.
 */

import type { Document } from "./api.js";
import { safeMargins, type Sides } from "./measure.js";

export type GuideAxis = "horizontal" | "vertical";
/** A guide, with any key that a later release adds. */
export interface Guide { axis: GuideAxis; position: number; [key: string]: unknown }
type Canvas = Pick<Document["canvas"], "width" | "height"> & { guides?: unknown; margins?: Partial<Sides> | null };

/** The most guides that the engine accepts on one page. */
export const MAX_GUIDES = 200;

export type GuideEdit =
  | { kind: "add"; axis: GuideAxis; position: number }
  | { kind: "move"; guide: Guide; position: number }
  | { kind: "remove"; guide: Guide }
  /** Removes the guides that the person saw. */
  | { kind: "clear"; guides: readonly Guide[] }
  /** Replaces the guides that Studio knows. `seen` is the key of the offers that the person saw. */
  | { kind: "layout"; name: LayoutName; area: LayoutArea; seen: string };

export type GuideFault = "duplicate" | "outside" | "tooMany" | "gone" | "unreadable" | "changed" | "noRoom" | "number" | "noArea" | "tooSmall" | "same";
/** Why an edit cannot be made. Nothing was sent. */
export class GuideProblem extends Error {
  constructor(readonly fault: GuideFault, readonly axis: GuideAxis | null = null, readonly size = 0, readonly count = 0) {
    super(fault);
    this.name = "GuideProblem";
  }
}

const same = (left: unknown, right: unknown): boolean => JSON.stringify(left) === JSON.stringify(right);

function isGuide(entry: unknown): entry is Guide {
  if (!entry || typeof entry !== "object") return false;
  const { axis, position } = entry as Partial<Guide>;
  return (axis === "horizontal" || axis === "vertical") && typeof position === "number" && Number.isFinite(position);
}

/** The guides that Studio knows. An entry of another program is not one of them, but it stays in the document. */
export function guidesOf(canvas: Canvas): Guide[] {
  return Array.isArray(canvas.guides) ? canvas.guides.filter(isGuide) : [];
}

/** Whether another program stored something here that is not a list. */
export function unreadableGuides(canvas: Canvas): boolean {
  return canvas.guides !== undefined && canvas.guides !== null && !Array.isArray(canvas.guides);
}

export function guideSpace(canvas: Canvas, axis: GuideAxis): number {
  return axis === "vertical" ? canvas.width : canvas.height;
}

/** A resize to a smaller page leaves a guide outside. It stays in the document and has no line. */
export function onPage(canvas: Canvas, guide: Guide): boolean {
  return guide.position >= 0 && guide.position <= guideSpace(canvas, guide.axis);
}

export interface GuideLine { axis: GuideAxis; position: number }
export const LAYOUTS = { columns3: { x: 3, y: 1 }, columns12: { x: 12, y: 1 }, grid3: { x: 3, y: 3 } } as const;
export type LayoutName = keyof typeof LAYOUTS;
export type LayoutArea = "page" | "safe";
export interface Layout {
  /** Vertical lines, then horizontal lines, each from the page start. */
  lines: GuideLine[];
  /** The size of one cell, not rounded. */
  cell: { width: number; height: number };
}

const round3 = (value: number): number => Math.round(value * 1000) / 1000;

/** The lines of one axis with `cells` equal cells between two margins. `null` when a cell is smaller than one pixel. */
function axisLayout(size: number, start: number, end: number, cells: number): number[] | null {
  if (cells === 1) return [];
  const to = size - end, space = to - start;
  if (!(space >= cells - 1e-6)) return null;
  const lines = Array.from({ length: cells - 1 }, (_, at) => round3(start + ((at + 1) * space) / cells));
  if (start > 0) lines.unshift(start);
  if (end > 0) lines.push(to);
  // A margin can be too small to move the number of the page edge, which needs no line.
  return lines.filter((line) => line > 0 && line < size);
}

/** The guides of a layout, or `null` when it does not fit, or when the page has no safe area. */
export function layoutLines(canvas: Canvas, name: LayoutName, area: LayoutArea): Layout | null {
  const margins = area === "safe" ? safeMargins(canvas) : { top: 0, right: 0, bottom: 0, left: 0 };
  if (!margins) return null;
  const { x, y } = LAYOUTS[name];
  const vertical = axisLayout(canvas.width, margins.left, margins.right, x);
  const horizontal = axisLayout(canvas.height, margins.top, margins.bottom, y);
  if (!vertical || !horizontal) return null;
  return {
    lines: [
      ...vertical.map((position): GuideLine => ({ axis: "vertical", position })),
      ...horizontal.map((position): GuideLine => ({ axis: "horizontal", position })),
    ],
    cell: { width: (canvas.width - margins.left - margins.right) / x, height: (canvas.height - margins.top - margins.bottom) / y },
  };
}

/** What one layout would do to a canvas: the finished operation, or why there is none. */
export interface LayoutOffer {
  layout: Layout | null;
  result: { op: "updateCanvas"; guides: unknown[] } | GuideProblem;
}
/** The offers for a canvas. The button of the dialog takes its operation from here. */
export interface LayoutOffers {
  of(name: LayoutName, area: LayoutArea): LayoutOffer;
  /**
   * The text of the complete canvas, which the dialog draws, and of each
   * operation or refusal. So it changes when the drawing or an offer changes,
   * for any reason. It has all offers, and not only the selected one: a choice
   * of the person does not change it.
   */
  key: string;
}

export function layoutOffers(canvas: Canvas): LayoutOffers {
  const all = new Map<string, LayoutOffer>();
  for (const name of Object.keys(LAYOUTS) as LayoutName[]) for (const area of ["page", "safe"] as const) all.set(`${name} ${area}`, layoutOffer(canvas, name, area));
  const texts = [...all].map(([choice, { result }]) => [choice, result instanceof GuideProblem ? [result.fault, result.count] : result]);
  // The server writes no empty list, and the page shows an own removal as one.
  const { guides, ...rest } = canvas;
  return { of: (name, area) => all.get(`${name} ${area}`)!, key: JSON.stringify([rest, guides ?? [], texts]) };
}

function layoutOffer(canvas: Canvas, name: LayoutName, area: LayoutArea): LayoutOffer {
  if (unreadableGuides(canvas)) return { layout: null, result: new GuideProblem("unreadable") };
  // Also in a guide that would go away: another client can change such a number,
  // and this page reads the same one. So the person removes this guide first.
  if (isRounded(canvas.guides)) return { layout: null, result: new GuideProblem("number") };
  if (area === "safe" && !safeMargins(canvas)) return { layout: null, result: new GuideProblem("noArea") };
  const layout = layoutLines(canvas, name, area);
  if (!layout) return { layout, result: new GuideProblem("tooSmall") };
  if (sameLayout(canvas, layout.lines)) return { layout, result: new GuideProblem("same") };
  const others = guideList(canvas).filter((entry) => !isGuide(entry));
  const guides = layoutList(canvas, others, layout.lines);
  if (guides.length > Math.max(MAX_GUIDES, guideList(canvas).length)) return { layout, result: new GuideProblem("noRoom", null, 0, others.length) };
  if (isRounded(guides)) return { layout, result: new GuideProblem("number") };
  return { layout, result: { op: "updateCanvas", guides } };
}

const guideList = (canvas: Canvas): unknown[] => Array.isArray(canvas.guides) ? canvas.guides : [];

/** Whether the guides of the page are these lines already, in any order. */
export function sameLayout(canvas: Canvas, lines: readonly GuideLine[]): boolean {
  const places = (list: readonly GuideLine[]): string => list.map(({ axis, position }) => `${axis}:${position}`).sort().join();
  return places(guidesOf(canvas)) === places(lines);
}

function layoutList(canvas: Canvas, others: readonly unknown[], lines: readonly GuideLine[]): unknown[] {
  const known = guidesOf(canvas);
  // A guide that stays in its place keeps the keys that Studio does not know.
  return [...others, ...lines.map(({ axis, position }) => {
    const at = known.findIndex((guide) => guide.axis === axis && guide.position === position);
    return at < 0 ? { axis, position } : known.splice(at, 1)[0]!;
  })];
}

/**
 * Whether a value has a whole number that this page cannot have exactly. A
 * larger one was rounded when the document was read, and it is still too large
 * after that. A number with decimals does not change.
 */
function isRounded(value: unknown): boolean {
  if (typeof value === "number") return Number.isInteger(value) && !Number.isSafeInteger(value);
  return typeof value === "object" && value !== null && Object.values(value).some(isRounded);
}

/**
 * The complete new list for one edit, on top of `canvas`. An entry that stays
 * goes back to the server as this page read it, so an entry with a number that
 * the page changed stops the edit.
 */
export function editedGuides(edit: GuideEdit, canvas: Canvas): unknown[] {
  const list = newList(edit, canvas);
  if (isRounded(list)) throw new GuideProblem("number");
  return list;
}

function newList(edit: GuideEdit, canvas: Canvas): unknown[] {
  if (edit.kind === "clear" && unreadableGuides(canvas)) return [];
  if (unreadableGuides(canvas)) throw new GuideProblem("unreadable");
  const list: unknown[] = Array.isArray(canvas.guides) ? [...canvas.guides] : [];
  if (edit.kind === "layout") {
    const offers = layoutOffers(canvas);
    if (offers.key !== edit.seen) throw new GuideProblem("changed");
    const { result } = offers.of(edit.name, edit.area);
    if (result instanceof GuideProblem) throw result;
    return result.guides;
  }
  const take = (guide: Guide): number => list.findIndex((entry) => same(entry, guide));
  if (edit.kind === "clear") {
    for (const guide of edit.guides) {
      const at = take(guide);
      if (at >= 0) list.splice(at, 1);
    }
    return list;
  }
  if (edit.kind === "remove") {
    const at = take(edit.guide);
    // Another client removed or moved it first.
    if (at < 0) throw new GuideProblem("gone", edit.guide.axis);
    list.splice(at, 1);
    return list;
  }
  const axis = edit.kind === "add" ? edit.axis : edit.guide.axis;
  const at = edit.kind === "add" ? list.length : take(edit.guide);
  if (at < 0) throw new GuideProblem("gone", axis);
  const position = edit.position + 0;
  const size = guideSpace(canvas, axis);
  if (!(position >= 0 && position <= size)) throw new GuideProblem("outside", axis, size);
  if (list.some((entry, index) => index !== at && isGuide(entry) && entry.axis === axis && entry.position === position)) {
    throw new GuideProblem("duplicate", axis);
  }
  if (edit.kind === "add" && list.length >= MAX_GUIDES) throw new GuideProblem("tooMany");
  list[at] = edit.kind === "add" ? { axis, position } : { ...edit.guide, position };
  return list;
}

export function guidesOperation(edit: GuideEdit, canvas: Canvas) {
  return { op: "updateCanvas" as const, guides: editedGuides(edit, canvas) };
}

/** How far outside the page a drag still means the page edge, in CSS pixels. */
export const EDGE_REACH = 8;

/**
 * Where a drag puts a guide: whole canvas pixels, or a page edge. `null` means
 * off the page. `from` is where the page starts on that axis and `at` where
 * the pointer is, both in CSS pixels.
 */
export function draggedPosition(at: number, from: number, scale: number, size: number): number | null {
  if (![at, from, scale, size].every(Number.isFinite) || scale <= 0) return null;
  const position = (at - from) / scale;
  if (position < -EDGE_REACH / scale || position > size + EDGE_REACH / scale) return null;
  return Math.min(size, Math.max(0, Math.round(position))) + 0;
}
