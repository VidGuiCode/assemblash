/**
 * The numbers of the rulers, the grid and the print lines of a page.
 *
 * All positions are canvas pixels from the trim origin: the top-left corner
 * of the page. Nothing here reads the page or changes the document.
 */

/** Four distances in canvas pixels, one for each edge of the page. */
export interface Sides { top: number; right: number; bottom: number; left: number }
export const SIDES = ["top", "right", "bottom", "left"] as const satisfies readonly (keyof Sides)[];
export type Side = (typeof SIDES)[number];

/** The canvas pixels between two numbers of a ruler, and between two short lines. */
export interface RulerScale { major: number; minor: number }

/** The least space for a number on the ruler, in CSS pixels. */
const NUMBER_SPACE = 56;
/** The least space between two lines of the ruler, in CSS pixels. */
const LINE_SPACE = 5;

/** The step after `step` in 1, 2, 5, 10, 20, 50 … */
function nextStep(step: number): number {
  const power = 10 ** Math.floor(Math.log10(step) + 1e-9);
  const lead = Math.round(step / power);
  return (lead < 2 ? 2 : lead < 5 ? 5 : 10) * power;
}

/** The steps of a ruler at `scale` CSS pixels for each canvas pixel. Always whole canvas pixels. */
export function rulerScale(scale: number): RulerScale {
  if (!Number.isFinite(scale) || scale <= 0) return { major: 100, minor: 10 };
  let major = 1;
  while (major * scale < NUMBER_SPACE && major < 1e9) major = nextStep(major);
  const parts = [10, 5, 2, 1].find((count) => major % count === 0 && (major / count) * scale >= LINE_SPACE) ?? 1;
  return { major, minor: major / parts };
}

export interface RulerLine {
  /** Canvas pixels from the trim origin. */
  value: number;
  /** CSS pixels from the start of the ruler. */
  at: number;
  /** The line has a number. */
  major: boolean;
}

/**
 * The lines of a ruler of `length` CSS pixels. `origin` is where the trim
 * origin is on it, also when that is before its start or after its end.
 */
export function rulerLines(origin: number, length: number, scale: number): RulerLine[] {
  if (![origin, length, scale].every(Number.isFinite) || scale <= 0 || length <= 0) return [];
  const { major, minor } = rulerScale(scale);
  const parts = Math.round(major / minor);
  const step = minor * scale;
  const lines: RulerLine[] = [];
  // One number before the start: its text can reach into the ruler.
  const first = Math.floor(-origin / (major * scale)) * parts;
  const last = Math.floor((length - origin) / step + 1e-9);
  for (let index = first; index <= last; index += 1) {
    const value = index * minor;
    // `+ 0` turns a negative zero into zero.
    lines.push({ value: value + 0, at: origin + value * scale, major: index % parts === 0 });
  }
  return lines;
}

/** A part of one page side, in canvas pixels. */
export interface Span { from: number; to: number }

/**
 * The part of a page side that the grid covers: what the view shows, and half
 * a view at each end. A layer as large as a page at 400 % stops the browser
 * for a moment. `kept` is the part that has lines now. It stays while it
 * covers the view and is not much larger, so a short pan draws nothing.
 *
 * `origin` and `length` are as for `rulerLines`. A page side out of view has
 * no part.
 */
export function gridSpan(origin: number, length: number, scale: number, size: number, kept: Span | null): Span | null {
  if (![origin, length, scale, size].every(Number.isFinite) || scale <= 0) return null;
  const from = Math.max(0, -origin / scale);
  const to = Math.min(size, (length - origin) / scale);
  if (from >= to) return null;
  if (kept && kept.from <= from && kept.to >= to && kept.to <= size && (kept.to - kept.from) * scale <= 3 * length) return kept;
  const around = length / 2 / scale;
  return { from: Math.max(0, Math.floor(from - around)), to: Math.min(size, Math.ceil(to + around)) };
}

/** The grid lines in a part of a page side of `size` canvas pixels. The two page edges have none. */
export function gridLines({ from, to }: Span, size: number, major: number): number[] {
  const lines: number[] = [];
  if (!Number.isFinite(major) || major <= 0) return lines;
  for (let index = Math.max(1, Math.ceil(from / major)); index * major <= to && index * major < size; index += 1) lines.push(index * major);
  return lines;
}

/** Whether the distances can be drawn: finite, zero or more, and not all zero. */
function drawable(sides: Partial<Sides> | null | undefined): sides is Partial<Sides> {
  const values = SIDES.map((side) => sides?.[side] ?? 0);
  return values.every((value) => Number.isFinite(value) && value >= 0) && values.some((value) => value > 0);
}

function all(sides: Partial<Sides>): Sides {
  return { top: sides.top ?? 0, right: sides.right ?? 0, bottom: sides.bottom ?? 0, left: sides.left ?? 0 };
}

/**
 * The margins to draw, or `null`. A document from an older release can hold
 * margins that leave no safe area. Such margins have no lines.
 */
export function safeMargins(canvas: { width: number; height: number; margins?: Partial<Sides> | null }): Sides | null {
  if (!drawable(canvas.margins)) return null;
  const margins = all(canvas.margins);
  return margins.left + margins.right < canvas.width && margins.top + margins.bottom < canvas.height ? margins : null;
}

/** The bleed to draw, or `null` for a page with no bleed. */
export function shownBleed(canvas: { bleed?: Partial<Sides> | null }): Sides | null {
  return drawable(canvas.bleed) ? all(canvas.bleed) : null;
}

/** Whether the page has a dark solid background, so that its lines need light colours. */
export function darkPaper(background: unknown): boolean {
  const match = typeof background === "string" ? /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})?$/i.exec(background) : null;
  if (!match) return false;
  const [red, green, blue, alpha] = match.slice(1).map((part) => parseInt(part ?? "ff", 16)) as [number, number, number, number];
  return alpha > 127 && 0.299 * red + 0.587 * green + 0.114 * blue < 110;
}

/** What the four fields of an inset form hold, as typed. */
export type SideTexts = Record<Side, string>;

/** The texts that show stored distances. No stored value gives four empty fields. */
export function sideTexts(stored: Partial<Sides> | null | undefined): SideTexts {
  const text = (side: Side): string => stored ? String(stored[side] ?? 0) : "";
  return { top: text("top"), right: text("right"), bottom: text("bottom"), left: text("left") };
}

/**
 * The distances that the four fields ask for. `null` clears the stored value:
 * all four fields are empty. One empty field beside a number is zero, but the
 * form does not send it: see `fieldProblem`.
 */
export function typedSides(texts: SideTexts): Sides | null {
  if (SIDES.every((side) => texts[side].trim() === "")) return null;
  const number = (side: Side): number => Number(texts[side].trim() || "0");
  return { top: number("top"), right: number("right"), bottom: number("bottom"), left: number("left") };
}
