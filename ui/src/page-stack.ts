// The pages around the active page, as elements on the pasteboard.
//
// The active page is the canvas itself. Every other page is a preview in the
// same stack: a label above it, the page actions at its right, a small plus
// after it, and its pixels. Only the pages in or near the view have elements,
// whatever the number of pages. An element that stays is moved, not made
// again, and the size of a page comes from the page list, so its place is
// there before its pixels arrive.

import { planPreviews, pageWindow, visiblePart, type PlanPage } from "./page-window.js";
import type { PageStack, StackSlot } from "./pages.js";
import { PreviewQueue, PreviewStore, RetryPlan, type PageVersion, type QueueJob } from "./preview-queue.js";
import { regionCovers, type PreviewRegion, type Rect } from "./viewport.js";

export interface StackPageInfo extends PageVersion { pageId: string; width: number; height: number }

/** The settled layout of the stack, in CSS pixels from the corner of the active page. */
export interface StackLayout {
  /** How far the label of the active page moves up, in CSS pixels: its bleed line has the usual place. */
  labelRise: number;
  project: string;
  pages: readonly StackPageInfo[];
  /** `pages` is the page list of the project, not the open document alone. */
  listed: boolean;
  active: string;
  stack: PageStack;
  /** The size of the active page. */
  width: number;
}

/** The part of the stack that the viewport shows, in the pixels of the settled layout. */
export interface StackView {
  rect: Rect;
  /** CSS pixels on the screen for each document unit. */
  zoom: number;
  density: number;
  /** A gesture or a scroll is under way. */
  moving: boolean;
}

/** The answer to a preview request. */
export interface Picture { blob: Blob; revision: string | null }

export type StackLabel = "name" | "duplicate" | "addAfter" | "insert" | "show" | "addTitle" | "add";

export interface PageStackHost {
  /** The pixels of one page, or of one region of it, and the revision they show, when the server says it. */
  fetch(project: string, page: StackPageInfo, scale: number, region: PreviewRegion | null, signal: AbortSignal): Promise<Picture>;
  /** An answer shows newer content than the page list has. */
  outdated(project: string): void;
  /** Whether a failed request would fail again: the server refused it. */
  refused(error: unknown): boolean;
  text(label: StackLabel, index: number): string;
  show(page: string): void;
  duplicate(page: string): void;
  addAt(position: number): void;
  /** Whether the engine renders one region of a page. */
  regions(): boolean;
  /** Whether the previews of the active page are on their way. A prefetch waits for them. */
  loading(): boolean;
}

/** The width of a page, in CSS pixels, that has space for "Page 100" (about 62) and the two page buttons (58). */
const PAGE_ACTIONS_MIN_WIDTH = 132;

/** How far a sharp region reaches past the view, in CSS pixels. */
const REGION_MARGIN = 96;

/** An image on a page. `content` says which content it shows; see `PreviewStore`. */
interface ShownImage { image: HTMLImageElement; content: string; scale: number }
interface ShownRegion extends ShownImage { region: PreviewRegion; url: string }

interface MountedPage {
  pageId: string;
  name: HTMLElement | null;
  actions: HTMLElement;
  duplicate: HTMLButtonElement;
  addAfter: HTMLButtonElement;
  insert: HTMLButtonElement | null;
  ghost: HTMLButtonElement | null;
  base: ShownImage | null;
  region: ShownRegion | null;
  /** The URL the next base image loads from, while the browser decodes it. */
  loading: string | null;
  slot: StackSlot;
  /** Whether the page was in view at the last look. */
  inView: boolean;
}

export function stackButton(className: string, iconName: string, run: () => void, text?: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `page-stack-button ${className}`;
  const glyph = document.createElement("i");
  glyph.className = `ph ${iconName}`;
  glyph.setAttribute("aria-hidden", "true");
  button.append(glyph);
  if (text) button.append(text);
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    run();
  });
  return button;
}

function relabel(button: HTMLButtonElement, label: string): void {
  if (button.title === label) return;
  button.title = label;
  button.setAttribute("aria-label", label);
}

function place(node: HTMLElement, left: number, top: number, width?: number, height?: number): void {
  node.style.left = `${left}px`;
  node.style.top = `${top}px`;
  if (width !== undefined) node.style.width = `${width}px`;
  if (height !== undefined) node.style.height = `${height}px`;
}

export class PageStackView {
  readonly store = new PreviewStore();
  private readonly queue: PreviewQueue;
  private readonly mounted = new Map<string, MountedPage>();
  private readonly add: HTMLButtonElement;
  private layoutNow: StackLayout | null = null;
  private viewNow: StackView | null = null;
  private readonly retries = new RetryPlan();
  /** Looks again when a failed request can be sent again. */
  private retryTimer: { id: number; at: number } | null = null;

  constructor(private readonly root: HTMLElement, private readonly host: PageStackHost) {
    this.queue = new PreviewQueue({
      quiet: () => !host.loading() && this.viewNow?.moving === false,
      onIdle: () => this.drawState(),
    });
    this.add = stackButton("page-add-below", "ph-plus", () => host.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }

  /** The name of a page in the store. */
  static key(project: string, page: string): string {
    return `${project}\n${page}`;
  }

  /** Puts a new layout on the page. `look` must follow: it says which pages show. */
  layout(next: StackLayout | null): void {
    const before = this.layoutNow;
    this.layoutNow = next;
    if (!next || before?.project !== next.project) {
      for (const page of [...this.mounted.values()]) this.unmount(page);
      this.clearRetries();
      // A project that comes to the screen, from Home or from another tab:
      // nobody followed its pages in the meantime. Without revisions, the
      // page list cannot say whether one of them changed.
      if (next) this.store.doubt((page) => page.startsWith(`${next.project}\n`));
    }
    if (!next) {
      this.viewNow = null;
      // A request that runs finishes: see `idle`.
      this.queue.want([], { keep: true });
      this.root.replaceChildren();
      return;
    }
    this.note(next.project, next.pages, next.active, next.listed);
    const slots = new Map(next.stack.slots.map((slot) => [slot.pageId, slot]));
    for (const page of [...this.mounted.values()]) {
      const slot = slots.get(page.pageId);
      // The active page has no preview, and a single page has no label.
      if (!slot || (page.ghost === null) !== (page.pageId === next.active) ||
          (page.name === null) !== (next.stack.slots.length === 1) ||
          (page.insert === null) !== (slot.index === next.stack.slots.length - 1)) this.unmount(page);
      else this.position(page, slot);
    }
    relabel(this.add, this.host.text("addTitle", 0));
    const text = this.host.text("add", 0);
    if (this.add.lastChild!.textContent !== text) this.add.lastChild!.textContent = text;
    const last = next.stack.slots[next.stack.slots.length - 1];
    const width = Math.max(140, last?.width ?? next.width);
    place(this.add, (next.width - width) / 2, next.stack.addY, width);
  }

  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(project: string, pages: readonly StackPageInfo[], active: string, listed: boolean): void {
    const keys = new Set<string>();
    for (const page of pages) {
      const key = PageStackView.key(project, page.pageId);
      keys.add(key);
      // Without a revision, the document of the active page is newer than the list.
      if (page.pageId === active && page.revision === undefined) continue;
      const before = this.store.content(key);
      if (this.store.note(key, page) !== before) this.retries.forget((one) => one === key);
    }
    if (!listed) return;
    const gone = (one: string): boolean => one.startsWith(`${project}\n`) && !keys.has(one);
    this.store.forget(gone);
    this.retries.forget(gone);
  }

  /** Shows the pages for one position of the view, and asks for the pixels they need. */
  look(view: StackView): void {
    const layout = this.layoutNow;
    if (!layout) return;
    this.viewNow = view;
    const { slots } = layout.stack;
    // One page is the canvas alone: its label and actions stay in every view.
    if (slots.length === 1 && this.mounted.has(slots[0]!.pageId) && this.add.parentElement === this.root) {
      this.drawState();
      return;
    }
    const range = pageWindow(slots, view.rect);
    if (!range) return;
    const focused = document.activeElement;
    const wanted = new Set<string>();
    for (const slot of slots) {
      const page = this.mounted.get(slot.pageId);
      const inRange = slot.index >= range.mounted.first && slot.index <= range.mounted.last;
      // A page keeps its elements while one of them has the keyboard.
      if (inRange || (page && focused !== null && this.nodes(page).some((node) => node.contains(focused)))) wanted.add(slot.pageId);
    }
    let changed = this.add.parentElement !== this.root;
    for (const page of [...this.mounted.values()]) {
      if (wanted.has(page.pageId)) continue;
      this.unmount(page);
    }
    for (const slot of slots) {
      if (!wanted.has(slot.pageId) || this.mounted.has(slot.pageId)) continue;
      this.mount(slot, layout);
      changed = true;
    }
    // The buttons of a page come back when it is wide enough again.
    // A page that comes into view gets its failed requests again.
    for (const page of this.mounted.values()) {
      const inView = range.visible !== null && page.slot.index >= range.visible.first && page.slot.index <= range.visible.last;
      if (inView && !page.inView) this.retries.seen(PageStackView.key(layout.project, page.pageId));
      page.inView = inView;
    }
    if (changed || [...this.mounted.values()].some((page) => this.hasActions(page) && !page.actions.parentElement)) this.order();
    this.request(layout, view, range);
  }

  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(project: string, page: string, scale: number): { url: string; scale: number } | null {
    const key = PageStackView.key(project, page);
    const entry = this.store.best(key, scale);
    const now = this.store.content(key);
    return entry && now !== null && this.store.rank(key, entry.content) >= this.store.rank(key, now) ? { url: entry.url, scale: entry.scale } : null;
  }

  /**
   * The content of any page can have changed. A request that failed starts
   * new. Without revisions, the visible pages are asked for again now, the
   * others when they show.
   */
  doubt(): void {
    this.store.doubt();
    this.clearRetries();
    if (this.viewNow) this.look(this.viewNow);
  }

  /** The previews of the active page can have ended: a prefetch can start. */
  pump(): void {
    this.queue.pump();
  }

  /** Resolves when no request of the stack is on its way. */
  idle(): Promise<void> {
    return this.queue.idle();
  }

  /** Drops what the stack keeps about the pages of a project. */
  forget(project: string): void {
    const own = (page: string): boolean => page.startsWith(`${project}\n`);
    this.store.forget(own);
    this.retries.forget(own);
  }

  // --- elements ---------------------------------------------------------------

  private nodes(page: MountedPage): HTMLElement[] {
    return [page.name, this.hasActions(page) ? page.actions : null, page.insert, page.ghost]
      .filter((node): node is HTMLElement => node !== null);
  }

  /** A page too narrow for its label and its buttons shows the label only. */
  private hasActions(page: MountedPage): boolean {
    return page.name === null || page.slot.width >= PAGE_ACTIONS_MIN_WIDTH;
  }

  private mount(slot: StackSlot, layout: StackLayout): void {
    const { pageId } = slot;
    const at = (): number => this.mounted.get(pageId)?.slot.index ?? slot.index;
    const count = layout.stack.slots.length;
    const active = pageId === layout.active;
    let name: HTMLElement | null = null;
    if (count > 1) {
      name = document.createElement("div");
      name.className = active ? "page-name active" : "page-name";
    }
    const actions = document.createElement("div");
    actions.className = "page-actions";
    const duplicate = stackButton("page-duplicate", "ph-copy", () => this.host.duplicate(pageId));
    const addAfter = stackButton("page-add-after", "ph-plus", () => this.host.addAt(at() + 1));
    actions.append(duplicate, addAfter);
    const insert = slot.index < count - 1 ? stackButton("page-insert", "ph-plus", () => this.host.addAt(at() + 1)) : null;
    let ghost: HTMLButtonElement | null = null;
    if (!active) {
      ghost = document.createElement("button");
      ghost.type = "button";
      ghost.className = "page-ghost";
      ghost.dataset["pageId"] = pageId;
      ghost.addEventListener("click", (event) => {
        event.stopPropagation();
        this.host.show(pageId);
      });
    }
    const page: MountedPage = { pageId, name, actions, duplicate, addAfter, insert, ghost, base: null, region: null, loading: null, slot, inView: false };
    this.mounted.set(pageId, page);
    this.position(page, slot);
  }

  private position(page: MountedPage, slot: StackSlot): void {
    const layout = this.layoutNow!;
    const labelY = slot.y - 34 - (slot.pageId === layout.active ? layout.labelRise : 0);
    page.slot = slot;
    const index = slot.index + 1;
    if (page.name) {
      const text = this.host.text("name", index);
      if (page.name.textContent !== text) page.name.textContent = text;
      place(page.name, slot.x, labelY);
    }
    if (!this.hasActions(page)) page.actions.remove();
    relabel(page.duplicate, this.host.text("duplicate", index));
    relabel(page.addAfter, this.host.text("addAfter", index));
    page.actions.style.top = `${labelY}px`;
    page.actions.style.right = `${layout.width - slot.x - slot.width}px`;
    if (page.insert) {
      relabel(page.insert, this.host.text("insert", index));
      place(page.insert, layout.width / 2 - 12, slot.y + slot.height + 8);
    }
    if (page.ghost) {
      relabel(page.ghost, this.host.text("show", index));
      place(page.ghost, slot.x, slot.y, slot.width, slot.height);
    }
  }

  private unmount(page: MountedPage): void {
    this.dropRegion(page);
    page.base = null;
    page.loading = null;
    for (const node of this.nodes(page)) node.remove();
    this.mounted.delete(page.pageId);
  }

  /** Puts the elements in page order. An element in its place does not move, so it keeps the focus. */
  private order(): void {
    const pages = [...this.mounted.values()].sort((a, b) => a.slot.index - b.slot.index);
    let cursor = this.root.firstChild;
    for (const node of [...pages.flatMap((page) => this.nodes(page)), this.add]) {
      if (node === cursor) cursor = cursor.nextSibling;
      else this.root.insertBefore(node, cursor);
    }
  }

  // --- pixels -----------------------------------------------------------------

  private request(layout: StackLayout, view: StackView, range: NonNullable<ReturnType<typeof pageWindow>>): void {
    const { project } = layout;
    const plan: PlanPage[] = [];
    const infos = new Map(layout.pages.map((page) => [page.pageId, page]));
    for (const page of this.mounted.values()) {
      const info = infos.get(page.pageId);
      if (!page.ghost || !info) continue;
      const key = PageStackView.key(project, page.pageId);
      this.showStored(page, key, view);
      const content = this.store.content(key);
      const current = (shown: ShownImage | null): boolean => shown !== null && shown.content === content;
      plan.push({
        pageId: page.pageId,
        width: info.width,
        height: info.height,
        slot: page.slot,
        shown: {
          scale: page.base?.scale ?? null,
          current: current(page.base),
          sharp: (region, part) => current(page.region) &&
            Math.abs(page.region!.scale - region.scale) <= region.scale * 1e-9 &&
            regionCovers(page.region!.region, part, info, 0.5 / region.scale),
        },
      });
      // A region that is out of sight gives its pixels back.
      if (page.region && !view.moving && !visiblePart(info, page.slot, view.rect)) this.dropRegion(page);
    }
    const previews = planPreviews({
      pages: plan, window: range, view: view.rect, zoom: view.zoom, density: view.density,
      moving: view.moving, regions: this.host.regions(), margin: REGION_MARGIN,
    });
    const jobs: QueueJob[] = [];
    const now = Date.now();
    for (const preview of previews) {
      const info = infos.get(preview.pageId)!;
      const key = PageStackView.key(project, preview.pageId);
      const content = this.store.content(key);
      if (content === null) continue;
      const { region, scale } = preview;
      const job = [key, content, scale, ...(region ? [region.x, region.y, region.w, region.h] : [])].join("\n");
      const next = this.retries.next(job);
      if (next === null) continue;
      if (next > now) {
        this.lookAgain(next);
        continue;
      }
      jobs.push({
        key: job,
        idle: preview.idle,
        run: async (signal) => {
          let picture: Picture;
          try {
            picture = await this.host.fetch(project, info, scale, region, signal);
          } catch (error) {
            // The page keeps what it shows until a later try brings its pixels.
            if (signal.aborted) return;
            const again = this.retries.failed(job, key, Date.now(), this.host.refused(error));
            if (again !== null) this.lookAgain(again);
            return;
          }
          if (signal.aborted) return;
          const shows = this.store.answered(key, content, picture.revision);
          if (picture.revision !== null && shows !== null && shows !== this.store.content(key)) this.host.outdated(project);
          if (shows === null) return;
          if (region) await this.showRegion(preview.pageId, key, shows, region, picture.blob, signal);
          else if (this.store.put(key, shows, scale, picture.blob) !== null) this.arrived(preview.pageId, key);
        },
      });
    }
    this.queue.want(jobs, { keep: view.moving });
    this.drawState();
  }

  /** Looks at the same view again at a time, for the requests that failed. */
  private lookAgain(at: number): void {
    if (this.retryTimer && this.retryTimer.at <= at) return;
    if (this.retryTimer) window.clearTimeout(this.retryTimer.id);
    const id = window.setTimeout(() => {
      this.retryTimer = null;
      if (this.viewNow) this.look(this.viewNow);
    }, Math.max(0, at - Date.now()) + 5);
    this.retryTimer = { id, at };
  }

  private clearRetries(): void {
    this.retries.clear();
    if (this.retryTimer) window.clearTimeout(this.retryTimer.id);
    this.retryTimer = null;
  }

  private arrived(pageId: string, key: string): void {
    const page = this.mounted.get(pageId);
    if (page?.ghost && this.viewNow && this.layoutNow && key === PageStackView.key(this.layoutNow.project, pageId)) {
      this.showStored(page, key, this.viewNow);
    }
  }

  /** Shows the best stored image of a page, when it is better than the one that shows. */
  private showStored(page: MountedPage, key: string, view: StackView): void {
    const info = this.layoutNow!.pages.find((one) => one.pageId === page.pageId);
    if (!info || !page.ghost) return;
    const wanted = view.zoom * view.density;
    const entry = this.store.best(key, Math.min(1, wanted));
    if (!entry) return;
    const shown = page.base;
    if (shown && (shown.content === entry.content ? shown.scale === entry.scale
      : this.store.rank(key, shown.content) > this.store.rank(key, entry.content))) return;
    // During a gesture an image that shows stays: a swap brings nothing then.
    if (shown && shown.content === entry.content && view.moving && shown.scale > entry.scale) return;
    if (page.loading === entry.url) return;
    page.loading = entry.url;
    const image = entry.image ?? document.createElement("img");
    if (!entry.image) {
      image.alt = "";
      image.draggable = false;
      image.decoding = "async";
      image.src = entry.url;
      entry.image = image;
    }
    const next: ShownImage = { image, content: entry.content, scale: entry.scale };
    const show = (): void => {
      page.loading = null;
      page.base?.image.remove();
      page.base = next;
      page.ghost!.prepend(image);
      this.matchRegion(page);
    };
    // Nothing shows yet, or the browser still has this image: no need to wait.
    if (!shown || image.complete) {
      show();
      return;
    }
    // Decoded before it replaces the old image: the swap is one frame.
    void image.decode().then(() => true, () => false).then((decoded) => {
      if (page.loading !== entry.url || this.mounted.get(page.pageId) !== page) return;
      if (decoded) show();
      else page.loading = null;
    });
  }

  private async showRegion(
    pageId: string, key: string, content: string, region: PreviewRegion, blob: Blob, signal: AbortSignal,
  ): Promise<void> {
    const url = URL.createObjectURL(blob);
    const image = document.createElement("img");
    image.className = "page-region";
    image.alt = "";
    image.draggable = false;
    image.src = url;
    const decoded = await image.decode().then(() => true, () => false);
    const page = this.mounted.get(pageId);
    const info = this.layoutNow?.pages.find((one) => one.pageId === pageId);
    if (!decoded || signal.aborted || !page?.ghost || !info || !this.store.usable(key, content)) {
      URL.revokeObjectURL(url);
      return;
    }
    // In percentages of the page, so the region stays on its rectangle
    // through every zoom.
    image.style.left = `${(region.x / info.width) * 100}%`;
    image.style.top = `${(region.y / info.height) * 100}%`;
    image.style.width = `${(region.w / info.width) * 100}%`;
    image.style.height = `${(region.h / info.height) * 100}%`;
    image.dataset["scale"] = String(region.scale);
    this.dropRegion(page);
    page.region = { image, content, scale: region.scale, region, url };
    page.ghost.append(image);
    this.matchRegion(page);
  }

  /** A region shows only over an image of the same content. */
  private matchRegion(page: MountedPage): void {
    if (page.region) page.region.image.hidden = page.base?.content !== page.region.content;
  }

  private dropRegion(page: MountedPage): void {
    const region = page.region;
    page.region = null;
    if (!region) return;
    region.image.remove();
    URL.revokeObjectURL(region.url);
  }

  /** Lets the page say when the previews of the visible pages have arrived. */
  private drawState(): void {
    const state = this.viewNow?.moving ? "moving" : this.queue.busy ? "loading" : "settled";
    if (this.root.dataset["view"] !== state) this.root.dataset["view"] = state;
  }
}
