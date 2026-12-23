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
  /** Replaces the guides that Studio knows. `seen` is the `layoutKey` of the canvas that the person saw. */
  | { kind: "layout"; seen: string; lines: readonly GuideLine[] };

export type GuideFault = "duplicate" | "outside" | "tooMany" | "gone" | "unreadable" | "changed" | "noRoom" | "number";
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

/** All that a layout depends on and replaces. Two canvases with the same key get the same result. */
export function layoutKey(canvas: Canvas): string {
  return JSON.stringify([canvas.width, canvas.height, canvas.margins ?? null, unreadableGuides(canvas), guidesOf(canvas)]);
}

/** Whether the guides of the page are these lines already, in any order. */
export function sameLayout(canvas: Canvas, lines: readonly GuideLine[]): boolean {
  const places = (list: readonly GuideLine[]): string => list.map(({ axis, position }) => `${axis}:${position}`).sort().join();
  return places(guidesOf(canvas)) === places(lines);
}

function layoutList(canvas: Canvas, seen: string, lines: readonly GuideLine[]): unknown[] {
  if (layoutKey(canvas) !== seen) throw new GuideProblem("changed");
  const present: unknown[] = Array.isArray(canvas.guides) ? canvas.guides : [];
  const known = guidesOf(canvas);
  const others = present.filter((entry) => !isGuide(entry));
  // A guide that stays in its place keeps the keys that Studio does not know.
  const list = [...others, ...lines.map(({ axis, position }) => {
    const at = known.findIndex((guide) => guide.axis === axis && guide.position === position);
    return at < 0 ? { axis, position } : known.splice(at, 1)[0]!;
  })];
  if (list.length > Math.max(MAX_GUIDES, present.length)) throw new GuideProblem("noRoom", null, 0, others.length);
  return list;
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
  if (edit.kind === "layout") return layoutList(canvas, edit.seen, edit.lines);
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
