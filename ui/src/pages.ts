/**
 * The pages of the visible project (1.17.1).
 *
 * The studio edits one page at a time: the active page. This module holds
 * the rules that choose it and the small store the page controls read. The
 * requests themselves go through `api.ts`. Each write names its page.
 */

import type { PageList } from "./api.js";
import { pagePreference, savePagePreference } from "./preferences.js";

/**
 * Whether a project shows page controls for several pages. A project that
 * holds only its root page works as before 1.17.1: no `pageId` is sent.
 */
export function isMultiPage(list: PageList | null): boolean {
  if (!list) return false;
  return list.pages.length > 1 || (list.pages.length === 1 && list.pages[0]!.pageId !== list.root);
}

/**
 * The page to show: the remembered page when it is still in the list, else
 * the root page, else the first page. `null` for a project with one page.
 */
export function chooseActivePage(list: PageList | null, remembered: string | null): string | null {
  if (!list || !isMultiPage(list)) return null;
  const ids = list.pages.map((page) => page.pageId);
  if (remembered && ids.includes(remembered)) return remembered;
  if (ids.includes(list.root)) return list.root;
  return ids[0] ?? null;
}

/**
 * How a request names the page `document`: its id, or `null` when it is the
 * only page of the project, so that the request is the one before 1.17.1. A
 * page that left the list is still named, so the server refuses the request
 * instead of using the root page.
 */
export function pageParameter(list: PageList, document: string): string | null {
  return isMultiPage(list) || list.root !== document ? document : null;
}

/** The 0-based position of the shown page. The root page for `null`. */
export function activeIndex(list: PageList | null, active: string | null): number {
  if (!list) return 0;
  const index = list.pages.findIndex((page) => page.pageId === (active ?? list.root));
  return index < 0 ? 0 : index;
}

/** The page to show after `removed` leaves the list: the next one, else the previous one. */
export function pageAfterRemoval(list: PageList, removed: string): string | null {
  const ids = list.pages.map((page) => page.pageId);
  const index = ids.indexOf(removed);
  if (index < 0) return null;
  return ids[index + 1] ?? ids[index - 1] ?? null;
}

/**
 * What an undo or a redo changed. The server names the changed page. For a
 * step of the page list it names the root page, so the lists before and after
 * the step tell the two apart.
 */
export interface PageStep {
  /** The page to show. */
  page: string;
  /** The step changed the page list, not the content of a page. */
  list: boolean;
}

/**
 * The page to show after an undo or a redo: the page the step edited, or the
 * page it added back. When the step removed the shown page, its neighbour: the
 * next page that is still there, else the previous one.
 */
export function pageAfterStep(
  root: string,
  before: readonly string[],
  after: readonly string[],
  shown: string,
  changed: string | null,
): PageStep {
  const list = (changed === null || changed === root) && before.join("\n") !== after.join("\n");
  if (!list && changed !== null && after.includes(changed)) return { page: changed, list };
  const added = list ? after.find((page) => !before.includes(page)) : undefined;
  if (added !== undefined) return { page: added, list };
  if (after.includes(shown)) return { page: shown, list };
  const at = before.indexOf(shown);
  const page = before.slice(at + 1).find((one) => after.includes(one)) ??
    before.slice(0, Math.max(0, at)).reverse().find((one) => after.includes(one)) ?? root;
  return { page, list };
}

/**
 * The reads of the page lists. A late answer never replaces a newer one, and
 * the answer to a read from before its project was released is not used.
 */
export class PageListReads {
  private sequence = 0;
  private readonly projects = new Map<string, { running: number; last: number }>();

  /** A read starts. Call the result one time, when it ended: with an answer, whether to use it. */
  start(project: string): (answered: boolean) => boolean {
    const sequence = ++this.sequence;
    const reads = this.projects.get(project) ?? { running: 0, last: 0 };
    this.projects.set(project, reads);
    reads.running += 1;
    return (answered) => {
      reads.running -= 1;
      if (this.projects.get(project) !== reads) return false;
      if (answered && sequence > reads.last) {
        reads.last = sequence;
        return true;
      }
      // A project that never gave a list.
      if (reads.last === 0 && reads.running === 0) this.projects.delete(project);
      return false;
    };
  }

  /** The project is closed or gone. */
  release(project: string): void {
    this.projects.delete(project);
  }

  get size(): number {
    return this.projects.size;
  }
}

const ACTIVE_PAGE_KEY = "assemblash-active-page-v1";

function rememberedPages(): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(pagePreference(ACTIVE_PAGE_KEY) ?? "{}");
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return Object.fromEntries(
        Object.entries(parsed).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
      );
    }
  } catch {
    // A damaged value reads as nothing remembered.
  }
  return {};
}

/** The page last shown for a project, kept across reloads. */
export function rememberedPage(project: string): string | null {
  return rememberedPages()[project] ?? null;
}

/** Keeps the shown page of a project for the next visit. */
export function rememberPage(project: string, page: string | null): void {
  const pages = rememberedPages();
  if (page === null) delete pages[project];
  else pages[project] = page;
  savePagePreference(ACTIVE_PAGE_KEY, JSON.stringify(pages));
}

/** What the page controls show. */
export interface PageView {
  /** 0-based position of the shown page. */
  index: number;
  /** Number of pages. 1 for a project with one page. */
  count: number;
  /** A page change is under way. */
  busy: boolean;
  /** Whether a project is open. */
  open: boolean;
}

/** What the page controls ask for. The editor sets these. */
export interface PageActions {
  previous(): void;
  next(): void;
  add(): void;
  /** The page menu opens. The next actions are for the page that shows now. */
  menuOpens(): void;
  duplicate(): void;
  addImages(): void;
  moveUp(): void;
  moveDown(): void;
  remove(): void;
}

let view: PageView = { index: 0, count: 1, busy: false, open: false };
const listeners = new Set<() => void>();
let actions: PageActions | null = null;

export function pageView(): PageView {
  return view;
}

export function setPageView(next: PageView): void {
  if (next.index === view.index && next.count === view.count && next.busy === view.busy && next.open === view.open) {
    return;
  }
  view = next;
  for (const listener of listeners) listener();
}

export function subscribePageView(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function setPageActions(next: PageActions): void {
  actions = next;
}

/** Runs one page control. Nothing happens before the editor sets the actions. */
export function runPageAction(name: keyof PageActions): void {
  actions?.[name]();
}

/** The space between two pages in the stack, in CSS pixels: the label and the page actions. */
export const PAGE_GAP = 72;
/** The space below the last page for **+ Add page**, in CSS pixels. */
export const ADD_PAGE_SPACE = 76;

/** One page in the stack, in CSS pixels from the top-left corner of the active page. */
export interface StackSlot {
  pageId: string;
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The stack of pages around the active page. */
export interface PageStack {
  slots: StackSlot[];
  /** The space the stack needs past the active page, in CSS pixels. */
  extents: { top: number; bottom: number; side: number };
  /** The top of **+ Add page**, below the last page. */
  addY: number;
}

/**
 * Stacks the pages vertically in their order, centred on the active page.
 *
 * All pages use the same `scale` (CSS pixels for each document unit), so a
 * larger page shows larger. The active page has the size the canvas has
 * (`active`); the canvas rounds its size to whole pixels. The extents are the
 * space above, below and to the side of the active page that the other pages
 * and **+ Add page** need. A project with one page needs none. With a
 * `density`, each page starts on a whole device pixel, like the active page.
 */
export function stackLayout(
  pages: readonly { pageId: string; width: number; height: number }[],
  activePage: string,
  active: { width: number; height: number },
  scale: number,
  density = 0,
): PageStack {
  const snap = (value: number): number => density > 0 ? Math.round(value * density) / density : value;
  const at = Math.max(0, pages.findIndex((page) => page.pageId === activePage));
  const size = (index: number): { width: number; height: number } =>
    index === at ? active : { width: pages[index]!.width * scale, height: pages[index]!.height * scale };
  const slots: StackSlot[] = pages.map((page, index) => ({ pageId: page.pageId, index, x: 0, y: 0, ...size(index) }));
  for (let index = at + 1; index < slots.length; index += 1) {
    const before = slots[index - 1]!;
    slots[index]!.y = snap(before.y + before.height + PAGE_GAP);
  }
  for (let index = at - 1; index >= 0; index -= 1) {
    slots[index]!.y = snap(slots[index + 1]!.y - PAGE_GAP - slots[index]!.height);
  }
  for (const slot of slots) slot.x = snap((active.width - slot.width) / 2);
  const last = slots[slots.length - 1];
  const addY = (last ? last.y + last.height : active.height) + 20;
  if (slots.length <= 1) return { slots, extents: { top: 0, bottom: 0, side: 0 }, addY };
  return {
    slots,
    addY,
    extents: {
      top: Math.max(0, -slots[0]!.y),
      bottom: Math.max(0, last!.y + last!.height - active.height) + ADD_PAGE_SPACE,
      side: Math.max(0, ...slots.map((slot) => -slot.x)),
    },
  };
}
