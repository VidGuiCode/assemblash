// The maths of the canvas camera and of the preview requests.
//
// Nothing here reads the page. The controller measures the page once and
// hands the numbers in, so every rule below — how far the zoom goes, which
// scale a preview is asked at, which rectangle of the canvas a sharp region
// covers — is one a unit test can state without a browser.

export interface Size { width: number; height: number }
export interface Rect { x: number; y: number; width: number; height: number }
/** A rectangle on the screen, in CSS pixels of the client area. */
export interface ScreenRect { left: number; top: number; width: number; height: number }

export const MIN_ZOOM = 0.1;
/** 800 %. Past 100 % only the visible region is rendered, so this stays cheap. */
export const MAX_ZOOM = 8;

/**
 * The scales the whole-canvas preview is asked at: powers of √2, to four
 * decimals. A wheel gesture passes through hundreds of zoom values; asking
 * for each would make every one a new render. On a ladder, neighbouring zoom
 * values ask for the same render, and the engine can answer from its cache.
 */
export const BASE_SCALE_STEPS: readonly number[] = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1];

/**
 * The longest side, in pixels, the whole-canvas preview may have.
 *
 * A larger image costs more to render, to send and to decode than the
 * person can see: the screen shows only a part of a large canvas at a time,
 * and the sharp region covers that part. Measured on a 3000 by 3000 document
 * with twelve photographs, the whole canvas at scale 1 held the picture back
 * for more than a second; the region alone arrived in a tenth of that.
 */
export const BASE_MAX_SIDE = 2048;
/** The engine's limits for a region request. */
export const REGION_MAX_SIDE = 4096;
export const REGION_MAX_SCALE = 32;

export function clampZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) return 1;
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
}

/**
 * The scale the whole-canvas preview is asked at.
 *
 * `needed` is what the screen can show: zoom times the device pixel ratio.
 * The answer is the first ladder step that is not below it, so the image is
 * never softer than the screen — except past the two ceilings. It never
 * exceeds 1 (the export size), and its longest side never exceeds `maxSide`.
 * Past either ceiling the sharp region takes over; see `previewRegion`.
 */
export function basePreviewScale(canvas: Size, needed: number, maxSide = BASE_MAX_SIDE): number {
  const longest = Math.max(canvas.width, canvas.height);
  const steps = BASE_SCALE_STEPS;
  const wanted = Number.isFinite(needed) && needed > 0 ? Math.min(1, needed) : 1;
  let scale = steps.find((step) => step >= wanted - 1e-9) ?? 1;
  if (Number.isFinite(longest) && longest > 0 && longest * scale > maxSide) {
    const fitting = steps.filter((step) => longest * step <= maxSide);
    // A canvas too long for even the smallest step gets the exact ceiling.
    scale = fitting.length > 0
      ? fitting[fitting.length - 1]!
      : Math.max(0.0001, Math.floor((maxSide / longest) * 10000) / 10000);
  }
  return scale;
}

/** Whether the whole-canvas preview at `baseScale` is softer than the screen. */
export function needsSharpRegion(baseScale: number, needed: number): boolean {
  return Number.isFinite(needed) && needed > baseScale * 1.001;
}

/** The part of the canvas the viewport shows, in document units. */
export function visibleCanvasRect(canvas: Size, canvasOnScreen: ScreenRect, view: ScreenRect): Rect | null {
  if (canvasOnScreen.width <= 0 || canvasOnScreen.height <= 0) return null;
  const left = Math.max(canvasOnScreen.left, view.left);
  const top = Math.max(canvasOnScreen.top, view.top);
  const right = Math.min(canvasOnScreen.left + canvasOnScreen.width, view.left + view.width);
  const bottom = Math.min(canvasOnScreen.top + canvasOnScreen.height, view.top + view.height);
  if (right <= left || bottom <= top) return null;
  const unitsX = canvas.width / canvasOnScreen.width;
  const unitsY = canvas.height / canvasOnScreen.height;
  return {
    x: (left - canvasOnScreen.left) * unitsX,
    y: (top - canvasOnScreen.top) * unitsY,
    width: (right - left) * unitsX,
    height: (bottom - top) * unitsY,
  };
}

export interface PreviewRegion {
  /** The region in document units: the `x`, `y`, `w`, `h` of the request. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Device pixels for each document unit: the `scale` of the request. */
  scale: number;
  /** The same region on the device-pixel grid of the canvas at `scale`. */
  pixels: { x: number; y: number; width: number; height: number };
}

/**
 * The region request that makes `visible` sharp.
 *
 * The region is chosen on the device-pixel grid of the canvas: its edges are
 * whole pixels at `scale`, so `x × scale` and `y × scale` are whole numbers
 * and the engine returns exactly the pixels the full render has there. It
 * covers the visible rectangle plus `margin` pixels on each side, cut to the
 * canvas, and it never asks for more than `maxSide` pixels on a side: the
 * margin goes first, and a viewport larger than the limit lowers the scale.
 * The scale of the answer is a 32-bit number, which is what the engine reads.
 */
export function previewRegion(
  canvas: Size,
  visible: Rect,
  scale: number,
  margin = 0,
  maxSide = REGION_MAX_SIDE,
): PreviewRegion | null {
  if (![canvas.width, canvas.height, visible.x, visible.y, visible.width, visible.height, scale].every(Number.isFinite)) return null;
  if (canvas.width <= 0 || canvas.height <= 0 || visible.width <= 0 || visible.height <= 0 || scale <= 0) return null;
  // The engine reads the scale as a 32-bit number. The region is computed
  // from that same number, so its edges are whole pixels for the engine too.
  let s = Math.fround(Math.min(scale, REGION_MAX_SCALE));
  const shownWidth = Math.min(canvas.width, visible.x + visible.width) - Math.max(0, visible.x);
  const shownHeight = Math.min(canvas.height, visible.y + visible.height) - Math.max(0, visible.y);
  if (shownWidth <= 0 || shownHeight <= 0) return null;
  // A viewport with more pixels than the engine renders in one request.
  const longest = Math.max(shownWidth, shownHeight) * s;
  if (longest > maxSide - 2) s = Math.fround(s * ((maxSide - 2) / longest));
  if (!(s > 0)) return null;

  const axis = (start: number, length: number, total: number): { from: number; to: number } | null => {
    // The last whole pixel of the canvas. A canvas whose size at this scale
    // is not whole keeps its last part-pixel for the base image.
    const limit = Math.floor(total * s + 1e-9);
    if (limit < 1) return null;
    const visibleFrom = Math.min(limit, Math.max(0, Math.floor(start * s + 1e-9)));
    const visibleTo = Math.min(limit, Math.max(0, Math.ceil((start + length) * s - 1e-9)));
    if (visibleTo <= visibleFrom) return null;
    const room = Math.max(0, Math.floor((maxSide - (visibleTo - visibleFrom)) / 2));
    const extra = Math.max(0, Math.min(Math.round(margin), room));
    return { from: Math.max(0, visibleFrom - extra), to: Math.min(limit, visibleTo + extra) };
  };
  const horizontal = axis(visible.x, visible.width, canvas.width);
  const vertical = axis(visible.y, visible.height, canvas.height);
  if (!horizontal || !vertical) return null;

  const inside = (from: number, to: number, total: number): { start: number; length: number } => {
    const start = from / s;
    let length = (to - from) / s;
    // The engine refuses a region that leaves the canvas, and it adds the
    // same two numbers this does. One rounding step must not cause a refusal.
    for (let guard = 0; guard < 8 && start + length > total; guard += 1) length *= 1 - 2 ** -52;
    if (start + length > total) length = Math.max(0, total - start) * (1 - 2 ** -40);
    return { start, length };
  };
  const columns = inside(horizontal.from, horizontal.to, canvas.width);
  const rows = inside(vertical.from, vertical.to, canvas.height);
  if (columns.length <= 0 || rows.length <= 0) return null;
  return {
    x: columns.start,
    y: rows.start,
    w: columns.length,
    h: rows.length,
    scale: s,
    pixels: {
      x: horizontal.from,
      y: vertical.from,
      width: horizontal.to - horizontal.from,
      height: vertical.to - vertical.from,
    },
  };
}

/** Whether `region` still covers `visible` (both in document units). */
export function regionCovers(region: Pick<PreviewRegion, "x" | "y" | "w" | "h">, visible: Rect, canvas: Size, tolerance = 0): boolean {
  const left = Math.max(0, visible.x);
  const top = Math.max(0, visible.y);
  const right = Math.min(canvas.width, visible.x + visible.width);
  const bottom = Math.min(canvas.height, visible.y + visible.height);
  return region.x <= left + tolerance && region.y <= top + tolerance &&
    region.x + region.w >= right - tolerance && region.y + region.h >= bottom - tolerance;
}

/**
 * The canvas size on the page for one zoom.
 *
 * The longer side is a whole number of CSS pixels and the other side follows
 * the aspect ratio exactly, so one number — `scale` — maps document units to
 * CSS pixels on both axes. The region request uses that same number; a
 * separately rounded height would stretch the sharp region by a part-pixel.
 */
export function canvasLayout(canvas: Size, zoom: number): { width: number; height: number; scale: number } {
  const wide = canvas.width >= canvas.height;
  const long = wide ? canvas.width : canvas.height;
  const pixels = Math.max(1, Math.round(long * zoom));
  const scale = pixels / long;
  return {
    width: wide ? pixels : canvas.width * scale,
    height: wide ? canvas.height * scale : pixels,
    scale,
  };
}

export interface Insets { left: number; right: number; top: number; bottom: number }

/**
 * The free area: the part of the viewport that the floating panels do not
 * cover. `insets` is the stage padding, which holds the space of the panels.
 * The area is never smaller than nothing.
 */
export function freeArea(view: ScreenRect, insets: Insets): ScreenRect {
  return {
    left: view.left + insets.left,
    top: view.top + insets.top,
    width: Math.max(0, view.width - insets.left - insets.right),
    height: Math.max(0, view.height - insets.top - insets.bottom),
  };
}

/**
 * Keeps part of the canvas in the free area.
 *
 * The pasteboard lets the canvas go almost anywhere, but not out of sight: at
 * least `keep` pixels of it (or all of it, when it is smaller) stay inside
 * `view` on each axis. `view` is the free area between the open panels (see
 * `freeArea`), so the kept part is never under a panel. Returns the position
 * of the canvas' top-left corner.
 *
 * This states the rule. The page applies it with `pasteboardMargins` and
 * `canvasLimits`, which add the rounding of the settled layout.
 */
export function clampCanvasPosition(
  position: { left: number; top: number },
  size: Size,
  view: ScreenRect,
  keep: number,
): { left: number; top: number } {
  const clamp = (value: number, extent: number, start: number, length: number): number => {
    const stay = Math.max(0, Math.min(keep, length / 2));
    const low = start + stay - extent;
    const high = start + length - stay;
    return low > high ? (low + high) / 2 : Math.min(high, Math.max(low, value));
  };
  return {
    left: clamp(position.left, size.width, view.left, view.width),
    top: clamp(position.top, size.height, view.top, view.height),
  };
}

/**
 * The pasteboard: the margin on each side of the canvas, in CSS pixels.
 *
 * The canvas can go to a side until only `keep` pixels of it stay in the free
 * area (half the free area, when that is smaller than two times `keep`).
 * `view` is the content area of the stage viewport on the screen, and
 * `insets` is the stage padding: the space that the open panels cover. The
 * free area is the view without the insets, so the kept part of the canvas
 * is never under a panel. The margin before the canvas is rounded down so
 * that the canvas origin is on a whole device pixel of the screen; the scroll
 * position moves in whole device pixels, so the canvas then stays on that
 * grid. The margin after the canvas is a whole number of device pixels.
 */
export function pasteboardMargins(view: ScreenRect, insets: Insets, keep: number, density: number): Insets {
  const ratio = Number.isFinite(density) && density > 0 ? density : 1;
  const floor = (value: number): number => Math.floor(value * ratio + 1e-6) / ratio;
  const axis = (start: number, length: number, before: number, after: number): { before: number; after: number } => {
    const free = Math.max(0, length - before - after);
    // How far the canvas goes past each end of the free area.
    const room = Math.max(0, free - Math.max(0, Math.min(keep, free / 2)));
    const origin = start + before;
    return { before: Math.max(0, floor(origin + room) - origin), after: floor(room) };
  };
  const horizontal = axis(view.left, view.width, insets.left, insets.right);
  const vertical = axis(view.top, view.height, insets.top, insets.bottom);
  return { left: horizontal.before, right: horizontal.after, top: vertical.before, bottom: vertical.after };
}

/**
 * Where the top-left corner of the canvas can be on the screen.
 *
 * These are the two ends of the scroll range of the settled layout: a canvas
 * of `size` with `margins` and `insets` around it, in a viewport `view`. A
 * gesture that stays inside them settles without a move.
 */
export function canvasLimits(
  view: ScreenRect,
  size: Size,
  insets: Insets,
  margins: Insets,
): { left: { min: number; max: number }; top: { min: number; max: number } } {
  const axis = (start: number, length: number, extent: number, before: number, after: number): { min: number; max: number } => {
    const max = start + before;
    // A stage smaller than the viewport does not scroll: one position only.
    return { min: Math.min(max, start + length - after - extent), max };
  };
  return {
    left: axis(view.left, view.width, size.width, insets.left + margins.left, insets.right + margins.right),
    top: axis(view.top, view.height, size.height, insets.top + margins.top, insets.bottom + margins.bottom),
  };
}

/**
 * Whether an engine of this version renders one region of the canvas.
 *
 * The region parameters of the preview route came with 1.16.1. An older
 * engine ignores them and renders the whole canvas at the scale of the
 * request, which above 100 % is a very large image. A version this cannot
 * read is treated as an older engine.
 */
export function engineRendersRegions(version: unknown): boolean {
  if (typeof version !== "string") return false;
  const match = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(version.trim());
  if (!match) return false;
  const [major, minor, patch] = [Number(match[1]), Number(match[2]), Number(match[3])];
  if (major !== 1) return major > 1;
  if (minor !== 16) return minor > 16;
  return patch >= 1;
}

/**
 * The pixel size a PNG file states in its header, or null if `bytes` is not
 * the start of a PNG file. The first 24 bytes are enough.
 */
export function pngSize(bytes: Uint8Array): Size | null {
  const start = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52];
  if (bytes.length < 24 || start.some((byte, index) => bytes[index] !== byte)) return null;
  const number = (at: number): number =>
    ((bytes[at]! << 24) | (bytes[at + 1]! << 16) | (bytes[at + 2]! << 8) | bytes[at + 3]!) >>> 0;
  return { width: number(16), height: number(20) };
}

/** Whether an image of `size` is the answer to a region request for `pixels`. */
export function isRegionAnswer(size: Size, pixels: Size): boolean {
  return Math.abs(size.width - pixels.width) <= 1 && Math.abs(size.height - pixels.height) <= 1;
}
