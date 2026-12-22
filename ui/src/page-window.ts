// Which pages of the stack exist on the page, and which previews they need.
//
// Nothing here reads the page or asks for anything. The page stack hands in
// the slots of the pages and the part of the stack that the viewport shows,
// all in CSS pixels from the top-left corner of the active page.

import { basePreviewScale, needsSharpRegion, previewRegion, type PreviewRegion, type Rect, type Size } from "./viewport.js";
import type { StackSlot } from "./pages.js";

/** A run of slots, by index. Both ends are in the run. */
export interface SlotRange { first: number; last: number }

/** The slots that `top` to `bottom` touches, or null when it is between or outside the pages. */
export function slotsBetween(slots: readonly StackSlot[], top: number, bottom: number): SlotRange | null {
  let first = -1;
  let last = -1;
  for (const slot of slots) {
    if (slot.y >= bottom) break;
    if (slot.y + slot.height <= top) continue;
    if (first < 0) first = slot.index;
    last = slot.index;
  }
  return first < 0 ? null : { first, last };
}

/** The pages of the stack for one position of the view. */
export interface PageWindow {
  /** The pages that show at least in part. */
  visible: SlotRange | null;
  /** The visible pages and one page on each side. */
  near: SlotRange;
  /** The pages that have elements: the near pages, and one view height more on each side. */
  mounted: SlotRange;
}

export function pageWindow(slots: readonly StackSlot[], view: Rect): PageWindow | null {
  if (!slots.length) return null;
  const top = view.y;
  const bottom = view.y + view.height;
  // A page that is only beside the view does not show.
  const across = slotsBetween(slots, top, bottom);
  const beside = (index: number): boolean => {
    const slot = slots[index]!;
    return slot.x >= view.x + view.width || slot.x + slot.width <= view.x;
  };
  let visible = across;
  if (across) {
    let { first, last } = across;
    while (first <= last && beside(first)) first += 1;
    while (last > first && beside(last)) last -= 1;
    visible = first <= last ? { first, last } : null;
  }
  // Between two pages, the neighbors are those two pages.
  const end = slots.length - 1;
  const after = slots.findIndex((slot) => slot.y >= bottom);
  const near = across
    ? { first: Math.max(0, across.first - 1), last: Math.min(end, across.last + 1) }
    : after < 0 ? { first: end, last: end } : { first: Math.max(0, after - 1), last: after };
  const wide = slotsBetween(slots, top - view.height, bottom + view.height) ?? near;
  return {
    visible,
    near,
    mounted: { first: Math.min(near.first, wide.first), last: Math.max(near.last, wide.last) },
  };
}

/** What a page shows now. */
export interface ShownPixels {
  /** The scale of the whole-page image, or null for none. */
  scale: number | null;
  /** Whether that image shows the page as it is now. */
  current: boolean;
  /** Whether a sharp region on the page covers the view at the wanted scale. */
  sharp: (region: PreviewRegion, visible: Rect) => boolean;
}

export interface PlanPage extends Size {
  pageId: string;
  slot: StackSlot;
  shown: ShownPixels;
}

/** One preview that a page needs. */
export interface PagePreview {
  pageId: string;
  scale: number;
  region: PreviewRegion | null;
  /** Prefetched: it starts only when nothing else is on its way. */
  idle: boolean;
}

export interface PlanInput {
  /** The mounted pages without the active page, in any order. */
  pages: readonly PlanPage[];
  window: PageWindow;
  view: Rect;
  /** CSS pixels for each document unit now. During a zoom: of the zoom it has reached. */
  zoom: number;
  density: number;
  /** A gesture or a scroll is under way. */
  moving: boolean;
  /** Whether the engine renders one region of a page. */
  regions: boolean;
  /** How far a region reaches past the view, in CSS pixels. */
  margin: number;
}

/** The part of a page that the view shows, in document units. */
export function visiblePart(page: Size, slot: Rect, view: Rect): Rect | null {
  const left = Math.max(slot.x, view.x);
  const top = Math.max(slot.y, view.y);
  const right = Math.min(slot.x + slot.width, view.x + view.width);
  const bottom = Math.min(slot.y + slot.height, view.y + view.height);
  if (right <= left || bottom <= top) return null;
  const unitsX = page.width / slot.width;
  const unitsY = page.height / slot.height;
  return {
    x: (left - slot.x) * unitsX,
    y: (top - slot.y) * unitsY,
    width: (right - left) * unitsX,
    height: (bottom - top) * unitsY,
  };
}

/**
 * The previews to ask for, the most useful one first.
 *
 * While the view moves, only a page without pixels gets one, the visible
 * pages before the one on each side: the scale and the region of every other
 * page can change again. In a still view
 * the order is: visible pages without pixels or with old pixels, then the
 * sharp pixels of visible pages, then better images for them, then one page
 * on each side. Inside each step the page nearest to the middle is first.
 */
export function planPreviews(input: PlanInput): PagePreview[] {
  const { view, window: range, density } = input;
  const needed = input.zoom * density;
  const middle = view.y + view.height / 2;
  const distance = ({ slot }: PlanPage): number => Math.max(0, slot.y - middle, middle - slot.y - slot.height);
  const inRange = (slot: StackSlot, part: SlotRange | null): boolean =>
    part !== null && slot.index >= part.first && slot.index <= part.last;
  const sorted = [...input.pages].sort((a, b) => distance(a) - distance(b) || a.slot.index - b.slot.index);
  const steps: PagePreview[][] = [[], [], [], []];
  for (const page of sorted) {
    const { slot, shown } = page;
    const visible = inRange(slot, range.visible);
    if (!visible && !inRange(slot, range.near)) continue;
    const scale = basePreviewScale(page, needed);
    const base: PagePreview = { pageId: page.pageId, scale, region: null, idle: !visible && !input.moving };
    const good = shown.current && shown.scale !== null;
    if (input.moving) {
      if (shown.scale === null) steps[visible ? 0 : 3]!.push(base);
      continue;
    }
    if (!visible) {
      if (!good || shown.scale !== scale) steps[3]!.push(base);
      continue;
    }
    if (!good) steps[0]!.push(base);
    if (input.regions && needsSharpRegion(scale, needed)) {
      const part = visiblePart(page, slot, view);
      const region = part && previewRegion(page, part, needed, Math.round(input.margin * density));
      if (part && region && !shown.sharp(region, part)) {
        steps[1]!.push({ pageId: page.pageId, scale: region.scale, region, idle: false });
      }
    }
    // Pixels that are too soft are worth more than pixels that are too large.
    if (good && shown.scale !== scale) steps[shown.scale! < scale ? 1 : 2]!.push(base);
  }
  return steps.flat();
}
