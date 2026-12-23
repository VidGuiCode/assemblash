/**
 * Where a layer stops while a person moves or resizes it.
 *
 * The lines of a page are collected one time for a drag. Each pointer move
 * then only searches sorted lists, so its cost does not grow with the page.
 * The answer is exact: the edge is on the line, with no rounding afterwards.
 */

import type { Layer } from "./api.js";
import { rotatedRectBounds, type Rect } from "./geometry.js";
import { guidesOf, onPage } from "./guides.js";
import { safeMargins, type Sides } from "./measure.js";

/** The distance at which a line attracts an edge, in CSS pixels at each zoom. */
export const SNAP_DISTANCE = 6;
/** The distance that makes a press a drag, in CSS pixels. A click moves nothing. */
export const DRAG_START = 3;
/** Two positions nearer than this are the same place. Far below a visible part of a pixel. */
const SAME = 1e-6;

/** What a line is. The first one wins at the same distance. */
const RANK = { guide: 0, margin: 1, page: 2, layer: 3 } as const;

interface Line { at: number; rank: number }
interface AxisLines {
  /**
   * The lines for an edge and for a centre, sorted, with one line for each
   * place. An edge of a layer attracts only edges, and its centre only centres:
   * with all pairs, a page with 30 layers has a line almost everywhere.
   */
  edges: Line[];
  centres: Line[];
  /** The near and the far edges of the other layers, sorted. For equal gaps. */
  starts: number[];
  ends: number[];
}
export interface SnapLines { x: AxisLines; y: AxisLines }
export interface SnapMark { axis: "vertical" | "horizontal"; at: number }

export interface SnapPage {
  canvas: { width: number; height: number; guides?: unknown; margins?: Partial<Sides> | null };
  layers: readonly Layer[];
  /** The layers that move. They and their children attract nothing. */
  moving: ReadonlySet<string>;
  guides: boolean;
  margins: boolean;
  /** The part of the canvas in the window. A layer outside it attracts nothing. Without it, each layer counts. */
  view?: Rect;
}

/** The canvas boxes of the layers that show, except the moving ones. One walk of the tree. */
function layerBoxes(layers: readonly Layer[], moving: ReadonlySet<string>, x: number, y: number, out: Rect[]): Rect[] {
  for (const layer of layers) {
    if (layer.visible === false || moving.has(layer.id)) continue;
    const { transform } = layer;
    const rotation = transform.rotation ?? 0;
    out.push(rotatedRectBounds({ x: transform.x + x, y: transform.y + y, width: transform.width, height: transform.height, rotation }));
    // The canvas gives no box to the children of a rotated or a mirrored group.
    if (layer.type === "group" && rotation === 0 && !transform.flipHorizontal && !transform.flipVertical) {
      layerBoxes(layer.children ?? [], moving, x + transform.x, y + transform.y, out);
    }
  }
  return out;
}

function sortedLines(found: readonly Line[]): Line[] {
  const lines: Line[] = [];
  for (const line of found.filter(({ at }) => Number.isFinite(at)).sort((left, right) => left.at - right.at || left.rank - right.rank)) {
    const last = lines[lines.length - 1];
    if (!last || line.at - last.at > SAME) lines.push(line);
    else if (line.rank < last.rank) lines[lines.length - 1] = line;
  }
  return lines;
}

/** `lines` are for edges and centres. Each layer has a start and a size on the axis. */
function axisLines(lines: readonly Line[], layers: readonly { start: number; size: number }[]): AxisLines {
  const starts = layers.map(({ start }) => start), ends = layers.map(({ start, size }) => start + size);
  const line = (at: number): Line => ({ at, rank: RANK.layer });
  const ascending = (values: number[]): number[] => values.filter(Number.isFinite).sort((left, right) => left - right);
  return {
    edges: sortedLines([...lines, ...starts.map(line), ...ends.map(line)]),
    centres: sortedLines([...lines, ...layers.map(({ start, size }) => line(start + size / 2))]),
    starts: ascending(starts), ends: ascending(ends),
  };
}

/** Collects the lines that attract. Only what shows on the page is a line. */
export function snapLines({ canvas, layers, moving, guides, margins, view }: SnapPage): SnapLines {
  const { width, height } = canvas;
  const page = (size: number) => [0, size / 2, size].map((at) => ({ at, rank: RANK.page as number }));
  const x = page(width);
  const y = page(height);
  if (guides) {
    for (const guide of guidesOf(canvas)) {
      if (onPage(canvas, guide)) (guide.axis === "vertical" ? x : y).push({ at: guide.position, rank: RANK.guide });
    }
  }
  const safe = margins ? safeMargins(canvas) : null;
  if (safe) {
    for (const at of [safe.left, width - safe.right]) x.push({ at, rank: RANK.margin });
    for (const at of [safe.top, height - safe.bottom]) y.push({ at, rank: RANK.margin });
  }
  const left = Math.max(0, view?.x ?? 0), right = Math.min(width, view ? view.x + view.width : width);
  const top = Math.max(0, view?.y ?? 0), bottom = Math.min(height, view ? view.y + view.height : height);
  const boxes = layerBoxes(layers, moving, 0, 0, []).filter((box) => !view ||
    (box.x < right && box.x + box.width > left && box.y < bottom && box.y + box.height > top));
  return {
    x: axisLines(x, boxes.map((box) => ({ start: box.x, size: box.width }))),
    y: axisLines(y, boxes.map((box) => ({ start: box.y, size: box.height }))),
  };
}

/** How many entries are below `value`. */
function below<T>(list: readonly T[], value: number, read: (entry: T) => number): number {
  let from = 0;
  let to = list.length;
  while (from < to) {
    const middle = (from + to) >> 1;
    if (read(list[middle]!) < value) from = middle + 1;
    else to = middle;
  }
  return from;
}
const own = (value: number): number => value;

/** The line that is nearest to one of the places, within reach. */
function nearest(places: readonly { value: number; lines: readonly Line[] }[], reach: number): { edge: number; at: number; distance: number } | null {
  let best: { edge: number; at: number; distance: number; rank: number } | null = null;
  for (const [edge, { value, lines }] of places.entries()) {
    const next = below(lines, value, (line) => line.at);
    for (const line of [lines[next - 1], lines[next]]) {
      if (!line) continue;
      const distance = Math.abs(line.at - value);
      if (distance > reach) continue;
      if (!best || distance < best.distance - SAME || (distance <= best.distance + SAME && line.rank < best.rank)) {
        best = { edge, at: line.at, distance, rank: line.rank };
      }
    }
  }
  return best;
}

function lineAt(lines: readonly Line[], at: number): number | undefined {
  const line = lines[below(lines, at - SAME, (one) => one.at)];
  return line && line.at <= at + SAME ? line.at : undefined;
}

/** Whether a line is at this place. */
export function hasLine(lines: SnapLines, { axis, at }: SnapMark): boolean {
  const { edges, centres } = axis === "vertical" ? lines.x : lines.y;
  return lineAt(edges, at) !== undefined || lineAt(centres, at) !== undefined;
}

function moveAxis(start: number, size: number, delta: number, lines: AxisLines, reach: number): { delta: number; at: number[] } {
  const offsets = [0, size / 2, size];
  const lists = [lines.edges, lines.centres, lines.edges];
  const best = nearest(offsets.map((offset, index) => ({ value: start + offset + delta, lines: lists[index]! })), reach);
  if (best) {
    const snapped = best.at - (start + offsets[best.edge]!);
    // Each other edge that is on a line now shows its line too.
    const at = offsets.flatMap((offset, index) => lineAt(lists[index]!, start + offset + snapped) ?? []);
    return { delta: snapped, at: [...new Set(at)] };
  }
  // Between two layers: the place with the same gap on both sides.
  const from = start + delta;
  const before = lines.ends[below(lines.ends, from + reach + SAME, own) - 1];
  const after = lines.starts[below(lines.starts, from + size - reach - SAME, own)];
  if (before !== undefined && after !== undefined && after - before >= size) {
    const middle = before + (after - before - size) / 2;
    if (Math.abs(middle - from) <= reach) return { delta: middle - start, at: [before, after] };
  }
  return { delta: Math.round(delta) + 0, at: [] };
}

const marks = (x: readonly number[], y: readonly number[]): SnapMark[] => [
  ...x.map((at) => ({ axis: "vertical" as const, at })), ...y.map((at) => ({ axis: "horizontal" as const, at }))];

/**
 * Where a move puts a box. A free axis goes in whole pixels. `lines` is `null`
 * with snapping off, and `reach` is the snap distance in canvas pixels.
 */
export function snapMove(box: Rect, dx: number, dy: number, lines: SnapLines | null, reach: number): { dx: number; dy: number; marks: SnapMark[] } {
  if (!lines) return { dx: Math.round(dx) + 0, dy: Math.round(dy) + 0, marks: [] };
  const x = moveAxis(box.x, box.width, dx, lines.x, reach);
  const y = moveAxis(box.y, box.height, dy, lines.y, reach);
  return { dx: x.delta, dy: y.delta, marks: marks(x.at, y.at) };
}

/**
 * Changes the pointer movement of a resize so that the edge that moves stops
 * on a line. For a box without rotation only. The caller makes the new box
 * from the answer, and shows only the marks that `resizeMarks` leaves.
 */
export function snapResize(
  box: Rect, handle: string, dx: number, dy: number,
  { ratio, centre }: { ratio: boolean; centre: boolean }, lines: SnapLines, reach: number,
): { dx: number; dy: number; marks: SnapMark[] } {
  const side = (start: number, size: number, way: number, delta: number, axis: AxisLines) => {
    if (way === 0 || size <= 0) return null;
    const edge = way > 0 ? start + size : start;
    const opposite = way > 0 ? start : start + size;
    // From its centre, a resize moves the opposite edge too.
    const best = nearest((centre ? [edge + delta, opposite - delta] : [edge + delta]).map((value) => ({ value, lines: axis.edges })), reach);
    if (!best) return null;
    const moved = best.edge === 0 ? best.at - edge : opposite - best.at;
    const factor = 1 + (way * moved * (centre ? 2 : 1)) / size;
    // A line that leaves no room for the layer does not attract.
    return factor * size < Math.min(1, size) ? null : { delta: moved, at: best.at, distance: best.distance, factor };
  };
  const ways = { x: handle.includes("e") ? 1 : handle.includes("w") ? -1 : 0, y: handle.includes("s") ? 1 : handle.includes("n") ? -1 : 0 };
  if (ratio && ways.x && ways.y && box.width > 0 && box.height > 0) {
    // Both sides have one factor, so only one of them can go to a line.
    const twice = centre ? 2 : 1;
    const factorX = 1 + (ways.x * dx * twice) / box.width;
    const factorY = 1 + (ways.y * dy * twice) / box.height;
    const factor = Math.abs(factorX - 1) >= Math.abs(factorY - 1) ? factorX : factorY;
    const along = (way: number, size: number, scale: number): number => (way * (scale - 1) * size) / twice;
    const x = side(box.x, box.width, ways.x, along(ways.x, box.width, factor), lines.x);
    const y = side(box.y, box.height, ways.y, along(ways.y, box.height, factor), lines.y);
    const best = x && (!y || x.distance <= y.distance + SAME) ? x : y;
    if (!best) return { dx, dy, marks: [] };
    return {
      dx: along(ways.x, box.width, best.factor), dy: along(ways.y, box.height, best.factor),
      marks: marks(best === x ? [best.at] : [], best === x ? [] : [best.at]),
    };
  }
  const x = side(box.x, box.width, ways.x, dx, lines.x);
  const y = side(box.y, box.height, ways.y, dy, lines.y);
  return { dx: x?.delta ?? dx, dy: y?.delta ?? dy, marks: marks(x ? [x.at] : [], y ? [y.at] : []) };
}

/** The marks that an edge of the new box is on. The smallest size of a layer can stop it before the line. */
export function resizeMarks(box: Rect, found: readonly SnapMark[]): SnapMark[] {
  return found.filter(({ axis, at }) => {
    const [start, size] = axis === "vertical" ? [box.x, box.width] : [box.y, box.height];
    return Math.abs(start - at) <= SAME || Math.abs(start + size - at) <= SAME;
  });
}
