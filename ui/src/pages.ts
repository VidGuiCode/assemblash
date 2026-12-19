/**
 * The pages of the visible project (1.17.1).
 *
 * The studio edits one page at a time: the active page. This module holds
 * the rules that choose it and the small store the page controls read. The
 * requests themselves go through `api.ts`, which sends each one to the
 * active page of its project.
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
