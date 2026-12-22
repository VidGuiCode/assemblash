// The preview requests of the page stack, and the encoded images they bring.
//
// The stack says what it wants now, the most useful preview first. The list
// replaces the one before it: a request that waits and is not wanted any more
// never starts, and one that runs is cancelled. Encoded images stay in a
// store with a byte limit, so a page that comes back needs no request. The
// store holds PNG files, not decoded images: the browser decodes an image
// only while an element shows it.

export interface QueueJob {
  key: string;
  /** Prefetched: starts alone, when nothing else runs and nothing else waits. */
  idle: boolean;
  run: (signal: AbortSignal) => Promise<void>;
}

export interface PreviewQueueOptions {
  /** Whether a prefetch can start now. */
  quiet?: () => boolean;
  /** Called when nothing runs and nothing that can start waits. */
  onIdle?: () => void;
}

/** The engine renders two previews at the same time. */
const MOST_RUNNING = 2;

interface Running { key: string; idle: boolean; controller: AbortController; done: Promise<void> }

export class PreviewQueue {
  private waiting: QueueJob[] = [];
  private readonly running = new Map<string, Running>();
  private readonly quiet: () => boolean;
  private readonly onIdle: (() => void) | undefined;

  constructor(options: PreviewQueueOptions = {}) {
    this.quiet = options.quiet ?? (() => true);
    this.onIdle = options.onIdle;
  }

  /** Whether a request that is not a prefetch runs or waits. */
  get busy(): boolean {
    return this.waiting.some((job) => !job.idle) || [...this.running.values()].some((job) => !job.idle);
  }

  /**
   * Replaces the wanted requests. At most two run at the same time, as many
   * as the engine renders. With `keep`, a request that already runs can finish although it is not in the
   * list: the engine finishes a render that it has started, so its image can
   * as well go into the store.
   */
  want(jobs: readonly QueueJob[], { keep = false } = {}): void {
    this.waiting = jobs.filter((job) => !this.running.has(job.key));
    if (!keep) {
      const wanted = new Set(jobs.map((job) => job.key));
      for (const job of this.running.values()) if (!wanted.has(job.key)) this.cancel(job);
    }
    this.pump();
  }

  /** Starts what can start. Call it when `quiet` can have changed. */
  pump(): void {
    while (this.waiting.length > 0) {
      const next = this.waiting[0]!;
      if (next.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= MOST_RUNNING) break;
      this.waiting.shift();
      this.start(next);
    }
    if (!this.busy) this.onIdle?.();
  }

  /** Resolves when nothing runs. Never rejects. */
  async idle(): Promise<void> {
    while (this.running.size > 0) await Promise.all([...this.running.values()].map((job) => job.done));
  }

  private cancel(job: Running): void {
    this.running.delete(job.key);
    job.controller.abort();
  }

  private start(job: QueueJob): void {
    const controller = new AbortController();
    const running: Running = { key: job.key, idle: job.idle, controller, done: Promise.resolve() };
    this.running.set(job.key, running);
    let work: Promise<void>;
    try {
      work = job.run(controller.signal);
    } catch (error) {
      work = Promise.reject(error);
    }
    // `run` reports its own errors. A run that throws only frees its place.
    running.done = work.catch(() => undefined).then(() => {
      if (this.running.get(job.key) !== running) return;
      this.running.delete(job.key);
      this.pump();
    });
  }
}

/** One encoded preview of a whole page. */
export interface StoredPreview {
  page: string;
  /** Counts the contents of the page; see `PreviewStore.note`. */
  revision: number;
  scale: number;
  url: string;
  bytes: number;
  /** The check the image comes from; see `PreviewStore.doubt`. */
  checked: number;
  /**
   * The element that loaded this image, for a page that shows again. A new
   * element has no pixels until the browser has loaded the URL again, so a
   * fast scroll over stored pages would show them empty.
   */
  image: HTMLImageElement | null;
}

export interface PreviewStoreOptions {
  /** The most bytes of encoded images. */
  limit?: number;
  createUrl?: (blob: Blob) => string;
  revokeUrl?: (url: string) => void;
}

interface PageState { version: number; revision: number }

/** The most bytes of encoded page previews the studio keeps. */
export const STORE_LIMIT = 64 * 1024 * 1024;

/**
 * Encoded page previews, the least recently used one dropped first.
 *
 * A version number does not name the content of a page: an undo gives a
 * number back, and the next edit uses it again. So the store counts a
 * revision for each page, and drops the images of the older ones.
 */
export class PreviewStore {
  private readonly entries = new Map<string, StoredPreview>();
  private readonly pages = new Map<string, PageState>();
  private readonly limit: number;
  private readonly createUrl: (blob: Blob) => string;
  private readonly revokeUrl: (url: string) => void;
  private total = 0;
  private revisions = 0;
  private check = 0;

  constructor(options: PreviewStoreOptions = {}) {
    this.limit = options.limit ?? STORE_LIMIT;
    this.createUrl = options.createUrl ?? ((blob) => URL.createObjectURL(blob));
    this.revokeUrl = options.revokeUrl ?? ((url) => URL.revokeObjectURL(url));
  }

  get bytes(): number {
    return this.total;
  }

  get size(): number {
    return this.entries.size;
  }

  /** The number of the check that runs now. An image from an older one can be old. */
  get checking(): number {
    return this.check;
  }

  /**
   * States the version that a page has now, and returns its revision. With
   * `changed` the content is new although the number can be the same.
   */
  note(page: string, version: number, changed = false): number {
    const state = this.pages.get(page);
    if (state && state.version === version && !changed) return state.revision;
    const revision = ++this.revisions;
    this.pages.set(page, { version, revision });
    this.drop((entry) => entry.page === page);
    return revision;
  }

  /** The revision of a page, or null for a page that was never noted. */
  revision(page: string): number | null {
    return this.pages.get(page)?.revision ?? null;
  }

  /**
   * Another client changed something: each stored image can be old, also when
   * the version number of its page is the same. The images stay, for the time
   * until the engine has answered again.
   */
  doubt(): void {
    this.check += 1;
  }

  /** Keeps an image, unless its page has other content now. Returns its URL, or null. */
  put(page: string, revision: number, scale: number, blob: Blob, checked = this.check): string | null {
    if (this.pages.get(page)?.revision !== revision) return null;
    const key = `${page}\n${scale}`;
    const before = this.entries.get(key);
    if (before) this.remove(key, before);
    const entry: StoredPreview = { page, revision, scale, url: this.createUrl(blob), bytes: blob.size, checked, image: null };
    this.entries.set(key, entry);
    this.total += entry.bytes;
    for (const [oldest, old] of this.entries) {
      if (this.total <= this.limit || old === entry) break;
      this.remove(oldest, old);
    }
    return entry.url;
  }

  /**
   * The best stored image of a page for `scale`: that scale, else the next
   * larger one, else the largest one.
   */
  best(page: string, scale: number): StoredPreview | null {
    let best: StoredPreview | null = null;
    for (const entry of this.entries.values()) {
      if (entry.page !== page) continue;
      if (!best) best = entry;
      else if (best.scale < scale ? entry.scale > best.scale : entry.scale >= scale && entry.scale < best.scale) best = entry;
    }
    if (best) {
      // Used now, so it goes last.
      const key = `${best.page}\n${best.scale}`;
      this.entries.delete(key);
      this.entries.set(key, best);
    }
    return best;
  }

  /** Whether this store made `url` and still holds it. */
  owns(url: string): boolean {
    for (const entry of this.entries.values()) if (entry.url === url) return true;
    return false;
  }

  /** Forgets each page that `matches`, with its images. */
  forget(matches: (page: string) => boolean): void {
    this.drop((entry) => matches(entry.page));
    for (const page of [...this.pages.keys()]) if (matches(page)) this.pages.delete(page);
  }

  private drop(matches: (entry: StoredPreview) => boolean): void {
    for (const [key, entry] of [...this.entries]) if (matches(entry)) this.remove(key, entry);
  }

  private remove(key: string, entry: StoredPreview): void {
    this.entries.delete(key);
    this.total -= entry.bytes;
    this.revokeUrl(entry.url);
  }
}
