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

export type GuideAxis = "horizontal" | "vertical";
/** A guide, with any key that a later release adds. */
export interface Guide { axis: GuideAxis; position: number; [key: string]: unknown }
type Canvas = Pick<Document["canvas"], "width" | "height"> & { guides?: unknown };

/** The most guides that the engine accepts on one page. */
export const MAX_GUIDES = 200;

export type GuideEdit =
  | { kind: "add"; axis: GuideAxis; position: number }
  | { kind: "move"; guide: Guide; position: number }
  | { kind: "remove"; guide: Guide }
  /** Removes the guides that the person saw. */
  | { kind: "clear"; guides: readonly Guide[] };

export type GuideFault = "duplicate" | "outside" | "tooMany" | "gone" | "unreadable";
/** Why an edit cannot be made. Nothing was sent. */
export class GuideProblem extends Error {
  constructor(readonly fault: GuideFault, readonly axis: GuideAxis | null = null, readonly size = 0) {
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

/** The complete new list for one edit, on top of `canvas`. */
export function editedGuides(edit: GuideEdit, canvas: Canvas): unknown[] {
  if (edit.kind === "clear" && unreadableGuides(canvas)) return [];
  if (unreadableGuides(canvas)) throw new GuideProblem("unreadable");
  const list: unknown[] = Array.isArray(canvas.guides) ? [...canvas.guides] : [];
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

/** The number in a position field, or `null` for text that is no number. */
export function typedPosition(text: string): number | null {
  const plain = text.trim().replace(",", ".");
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(plain)) return null;
  return Number(plain) + 0;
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
