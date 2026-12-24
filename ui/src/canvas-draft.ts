/**
 * What a person changed in the canvas form and did not apply yet.
 *
 * A draft holds the changed fields only, with the text as typed. Each other
 * field shows the document, also after another client changed it, and is not
 * part of the edit. This file has the rules; the form is in `app.ts`.
 */

import type { Color, Document } from "./api.js";
import type { CanvasAnchor } from "./canvas-anchor-mantine.js";
import { SIDES, sideTexts, typedSides, type Side, type SideTexts } from "./measure.js";

export type InsetName = "margins" | "bleed";
export const INSET_NAMES = ["margins", "bleed"] as const satisfies readonly InsetName[];
export type CanvasField = "width" | "height" | `${InsetName}.${Side}`;
export const CANVAS_FIELDS: readonly CanvasField[] = [
  "width", "height", ...INSET_NAMES.flatMap((name) => SIDES.map((side) => `${name}.${side}` as const)),
];

type Canvas = Document["canvas"];

export interface FieldDraft {
  text: string;
  /**
   * The browser could not read a number, for example from `-`. It gives no
   * text for such a field, so `text` is empty.
   */
  bad?: boolean;
  /** What the document had when the person changed the field. */
  base: string;
}

export interface CanvasDraft {
  texts: Partial<Record<CanvasField, FieldDraft>>;
  background?: { color: Color; transparent: boolean; base: Color | null };
  /** The text of the colour field when it is no colour. */
  badColor?: string;
  /** Used with a new size only. */
  anchor?: CanvasAnchor;
}

export const emptyDraft = (): CanvasDraft => ({ texts: {} });
const same = (left: unknown, right: unknown): boolean => JSON.stringify(left) === JSON.stringify(right);

/** The text that a field shows for the stored value. */
export function storedText(canvas: Canvas, field: CanvasField): string {
  if (field === "width" || field === "height") return String(canvas[field]);
  const [name, side] = field.split(".") as [InsetName, Side];
  return sideTexts(canvas[name])[side];
}

export function fieldText(draft: CanvasDraft, canvas: Canvas, field: CanvasField): string {
  return draft.texts[field]?.text ?? storedText(canvas, field);
}

function isStored(draft: FieldDraft, stored: string): boolean {
  if (draft.bad) return false;
  const text = draft.text.trim();
  return text === stored || (text !== "" && stored !== "" && Number(text) === Number(stored));
}

/** Notes what a field holds after the person changed it. The stored value again is no change. */
export function changeField(draft: CanvasDraft, canvas: Canvas, field: CanvasField, text: string, bad: boolean): void {
  const stored = storedText(canvas, field);
  const next: FieldDraft = { text, base: draft.texts[field]?.base ?? stored, ...(bad ? { bad } : {}) };
  if (isStored(next, stored)) delete draft.texts[field];
  else draft.texts[field] = next;
}

export function changeBackground(draft: CanvasDraft, canvas: Canvas, color: Color, transparent: boolean): void {
  const stored = canvas.background ?? null;
  if (same(transparent ? null : color, stored)) delete draft.background;
  else draft.background = { color, transparent, base: draft.background ? draft.background.base : stored };
}

/** Drops the changes that the document has now. */
export function pruneDraft(draft: CanvasDraft, canvas: Canvas): void {
  for (const field of CANVAS_FIELDS) {
    const text = draft.texts[field];
    if (text && isStored(text, storedText(canvas, field))) delete draft.texts[field];
  }
  if (draft.background) changeBackground(draft, canvas, draft.background.color, draft.background.transparent);
}

/** Whether there is nothing to apply. An anchor alone changes nothing. */
export function draftIsEmpty(draft: CanvasDraft): boolean {
  return !draft.background && draft.badColor === undefined && Object.keys(draft.texts).length === 0;
}

export function draftResizes(draft: CanvasDraft): boolean {
  return Boolean(draft.texts.width || draft.texts.height);
}

/** The texts of the four sides, with a field that the browser cannot read as text. */
function sideFields(draft: CanvasDraft, canvas: Canvas, name: InsetName): { changed: boolean; allEmpty: boolean } {
  const fields = SIDES.map((side) => `${name}.${side}` as const);
  return {
    changed: fields.some((field) => draft.texts[field]),
    allEmpty: fields.every((field) => !draft.texts[field]?.bad && fieldText(draft, canvas, field).trim() === ""),
  };
}

/**
 * Why a field cannot be applied. Margins and bleed that the person did not
 * change never block. An empty side beside a filled one is `side`: four empty
 * sides mean no value, but one of them is not zero.
 */
export function fieldProblem(draft: CanvasDraft, canvas: Canvas, field: CanvasField): "dimension" | "inset" | "side" | null {
  const changed = draft.texts[field];
  if (field !== "width" && field !== "height" && !changed?.bad && fieldText(draft, canvas, field).trim() === "") {
    const sides = sideFields(draft, canvas, field.split(".")[0] as InsetName);
    return sides.changed && !sides.allEmpty ? "side" : null;
  }
  if (!changed) return null;
  const text = changed.text.trim();
  const value = Number(text);
  if (field === "width" || field === "height") {
    return changed.bad || text === "" || !Number.isFinite(value) || value <= 0 ? "dimension" : null;
  }
  return changed.bad || !Number.isFinite(value) || value < 0 ? "inset" : null;
}

/**
 * The canvas with own edits that were sent and are not saved yet. The form
 * shows it and compares with it: a value that such an edit will replace is a
 * change again when the person gives it.
 */
export function canvasWithSent(canvas: Canvas, sent: readonly CanvasDraft[]): Canvas {
  return sent.reduce((now, draft) => {
    const { op: _op, anchor: _anchor, ...values } = canvasOperation(draft, now);
    return { ...now, ...values } as Canvas;
  }, canvas);
}

/** The changed fields whose stored value is not the one that the person started from. */
export function overtakenFields(draft: CanvasDraft, canvas: Canvas): (CanvasField | "background")[] {
  const fields: (CanvasField | "background")[] = CANVAS_FIELDS.filter((field) => {
    const changed = draft.texts[field];
    return changed && changed.base !== storedText(canvas, field);
  });
  if (draft.background && !same(draft.background.base, canvas.background ?? null)) fields.push("background");
  return fields;
}

/** The texts of the four sides, and whether one number can stand for all of them. */
export function sidesLinked(draft: CanvasDraft, canvas: Canvas, name: InsetName): boolean {
  const known = SIDES.filter((side) => !draft.texts[`${name}.${side}`]?.bad)
    .map((side) => fieldText(draft, canvas, `${name}.${side}`).trim());
  return known.every((text) => text === known[0]);
}

/**
 * The edit for the changed fields, on top of `canvas`. The engine keeps a
 * property that the operation does not name, and `null` clears one. It
 * replaces margins or bleed as a whole, so the sides that the person did not
 * change come from `canvas`, with any field that a later release adds.
 */
export function canvasOperation(draft: CanvasDraft, canvas: Canvas) {
  const inset = (name: InsetName) => {
    if (!SIDES.some((side) => draft.texts[`${name}.${side}`])) return {};
    const texts = Object.fromEntries(SIDES.map((side) => [side, fieldText(draft, canvas, `${name}.${side}`)])) as SideTexts;
    const next = typedSides(texts);
    return { [name]: next && { ...canvas[name], ...next } };
  };
  const { width, height } = draft.texts;
  return {
    op: "updateCanvas" as const,
    ...(width ? { width: Number(width.text) } : {}),
    ...(height ? { height: Number(height.text) } : {}),
    ...(draftResizes(draft) ? { anchor: draft.anchor ?? "top-left" as const } : {}),
    ...(draft.background ? { background: draft.background.transparent ? null : draft.background.color } : {}),
    ...inset("margins"),
    ...inset("bleed"),
  };
}

/**
 * The axis on which the edit leaves no safe area, or `null`. The rule of the
 * engine, which checks it for new margins and for a new size. Here it gives
 * the person a clear text before a request.
 */
export function noSafeArea(draft: CanvasDraft, canvas: Canvas): { axis: "width" | "height"; total: number; size: number } | null {
  const next = canvasOperation(draft, canvas);
  if (!("margins" in next) && !draftResizes(draft)) return null;
  const margins = "margins" in next ? next.margins as Partial<Record<Side, number>> | null : canvas.margins;
  if (!margins) return null;
  const width = next.width ?? canvas.width;
  const height = next.height ?? canvas.height;
  const across = (margins.left ?? 0) + (margins.right ?? 0);
  const down = (margins.top ?? 0) + (margins.bottom ?? 0);
  if (across >= width) return { axis: "width", total: across, size: width };
  return down >= height ? { axis: "height", total: down, size: height } : null;
}

/** A refused draft with what the person changed after it was sent. */
export function mergeDrafts(refused: CanvasDraft, later: CanvasDraft | undefined): CanvasDraft {
  return structuredClone({ ...refused, ...later, texts: { ...refused.texts, ...later?.texts } });
}

/** A kept draft, without what the document has now. */
export function readDraft(kept: CanvasDraft | undefined, canvas: Canvas): CanvasDraft {
  const draft = kept ? structuredClone(kept) : emptyDraft();
  pruneDraft(draft, canvas);
  return draft;
}

/**
 * Whether a saved draft names what the person changed. A release before
 * 1.17.4 saved the values of all fields, without the version of the document.
 * Nothing says which of them the person changed, so such a draft is not used.
 */
export function namesItsChanges(saved: unknown): saved is CanvasDraft {
  const texts = saved && typeof saved === "object" ? (saved as { texts?: unknown }).texts : null;
  return typeof texts === "object" && texts !== null;
}
