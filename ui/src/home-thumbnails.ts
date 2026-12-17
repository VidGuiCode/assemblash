import * as api from "./api.js";

interface Card {
  id: string;
  source: string;
  image: HTMLImageElement;
  visible: boolean;
  request?: AbortController;
  url?: string;
  failed?: boolean;
}

/** One observer and at most two image requests per gallery or tab strip.
 * Each mounted image belongs to one project and one revision.
 */
export class HomeThumbnails {
  private readonly observer: IntersectionObserver;
  private readonly cards = new Map<Element, Card>();
  private readonly pending = new Map<Card, Promise<void>>();
  private readonly paused = new Set<string>();

  private timer?: number;

  constructor(root: HTMLElement, private readonly ready?: () => boolean) {
    this.observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const card = this.cards.get(entry.target);
        if (!card) continue;
        card.visible = entry.isIntersecting && entry.intersectionRatio > 0;
        if (!card.visible && !(this.ready && card.url)) this.release(card);
      }
      this.schedule();
    }, { root, threshold: [0, 0.00001] });
  }

  watch(image: HTMLImageElement, id: string, source: string): () => void {
    const card: Card = { id, image, source, visible: false };
    this.cards.set(image, card);
    this.observer.observe(image);
    return () => this.unwatch(card);
  }

  private unwatch(card: Card): void {
    if (this.cards.get(card.image) !== card) return;
    this.cards.delete(card.image);
    this.observer.unobserve(card.image);
    this.release(card);
    if (!this.cards.size) {
      this.observer.disconnect();
      if (this.timer !== undefined) window.clearTimeout(this.timer);
      this.timer = undefined;
    }
  }

  private release(card: Card): void {
    card.request?.abort();
    card.request = undefined;
    card.image.removeAttribute("src");
    if (card.url) URL.revokeObjectURL(card.url);
    card.url = undefined;
    card.failed = false;
  }

  /** Tabs keep small completed images while scrolling. Give the canvas
   * priority after an edit and coalesce changes before the first read. */
  private schedule(): void {
    if (!this.ready) return this.pump();
    if (this.timer !== undefined || !this.cards.size) return;
    this.timer = window.setTimeout(() => {
      this.timer = undefined;
      this.pump();
    }, 140);
  }

  private pump(): void {
    if (this.pending.size >= 2) return;
    for (const card of this.cards.values()) {
      if (!card.visible || card.url || card.failed || this.pending.has(card) || this.paused.has(card.id)) continue;
      if (this.ready && !this.ready()) return this.schedule();
      const request = new AbortController();
      card.request = request;
      const work = api.imageObjectUrl(card.source, request.signal).then((url) => {
        if (request.signal.aborted || this.paused.has(card.id)) {
          URL.revokeObjectURL(url);
          return;
        }
        card.url = url;
        card.image.src = url;
      }).catch(() => {
        // A missing font or asset must leave the project controls available.
        if (!request.signal.aborted) card.failed = true;
      }).finally(() => {
        this.pending.delete(card);
        card.request = undefined;
        this.pump();
      });
      this.pending.set(card, work);
      if (this.pending.size >= 2) break;
    }
  }

  /** Let reads in progress finish before a rename or a deletion. */
  async pause(id: string): Promise<void> {
    this.paused.add(id);
    for (const [card, work] of this.pending) {
      if (card.id === id) await work;
    }
  }

  /** Detach the old images before a later listing can reuse the id. */
  forget(id: string): void {
    for (const card of this.cards.values()) {
      if (card.id === id) this.unwatch(card);
    }
    this.paused.delete(id);
  }

  resume(id: string): void {
    this.paused.delete(id);
    this.pump();
  }

  invalidate(): void {
    for (const card of this.cards.values()) this.release(card);
    this.pump();
  }
}
