// One request at a time, and always the newest one.
//
// A preview is display, not commitment: only the newest one matters. A slot
// holds at most one request in flight. A request with the same key as the one
// in flight is the same request and starts nothing. A request with another
// key cancels the one in flight and takes its place.
//
// Cancelling stops the page waiting; it does not stop the engine, which
// finishes a render it has started. So a slot also keeps a burst of
// replacements from starting one render each: after it cancels a request, the
// next one starts no sooner than half the time the last finished request
// took, counted from when the cancelled one started. A request that replaces
// nothing — the ordinary case — starts at once.

export type RequestRun = (signal: AbortSignal) => Promise<void>;

export interface LatestRequestOptions {
  /** The longest wait a replacement can have, in milliseconds. */
  maxSpacing?: number;
  now?: () => number;
  /** Called each time the slot has nothing in flight and nothing about to start. */
  onIdle?: () => void;
}

interface Job {
  key: string;
  controller: AbortController;
  startedAt: number;
  done: Promise<void>;
}

export class LatestRequest {
  private job: Job | null = null;
  private waiting: { key: string; run: RequestRun; timer: ReturnType<typeof setTimeout> } | null = null;
  private lastDuration = 0;
  private notBefore = 0;
  private readonly maxSpacing: number;
  private readonly now: () => number;
  private readonly onIdle: (() => void) | undefined;

  constructor(options: LatestRequestOptions = {}) {
    this.maxSpacing = options.maxSpacing ?? 400;
    this.now = options.now ?? (() => Date.now());
    this.onIdle = options.onIdle;
  }

  /** The key of the request in flight or about to start, if any. */
  get pendingKey(): string | null {
    return this.waiting?.key ?? this.job?.key ?? null;
  }

  /**
   * Asks for `run`, unless the request with this key is already on its way.
   *
   * `run` receives the signal that cancels it. It owns its own errors: the
   * slot reports nothing, and a run that throws only frees the slot.
   */
  request(key: string, run: RequestRun): void {
    if (this.waiting) {
      if (this.waiting.key === key) {
        this.waiting.run = run;
        return;
      }
      clearTimeout(this.waiting.timer);
      this.waiting = null;
    }
    if (this.job) {
      if (this.job.key === key) return;
      const spacing = Math.min(this.maxSpacing, this.lastDuration / 2);
      this.notBefore = Math.max(this.notBefore, this.job.startedAt + spacing);
      this.job.controller.abort();
      this.job = null;
    }
    const wait = this.notBefore - this.now();
    if (wait > 4) {
      const timer = setTimeout(() => {
        const next = this.waiting;
        this.waiting = null;
        if (next) this.start(next.key, next.run);
      }, wait);
      this.waiting = { key, run, timer };
      return;
    }
    this.start(key, run);
  }

  /** Cancels the request in flight and the one about to start. */
  cancel(): void {
    const busy = this.job !== null || this.waiting !== null;
    if (this.waiting) clearTimeout(this.waiting.timer);
    this.waiting = null;
    this.job?.controller.abort();
    this.job = null;
    if (busy) this.onIdle?.();
  }

  /** Drops a request that has not started. The one in flight continues. */
  clearWaiting(): void {
    if (!this.waiting) return;
    clearTimeout(this.waiting.timer);
    this.waiting = null;
    if (!this.job) this.onIdle?.();
  }

  /** Resolves when the request in flight, if any, has finished. Never rejects. */
  idle(): Promise<void> {
    return this.job?.done ?? Promise.resolve();
  }

  private start(key: string, run: RequestRun): void {
    const controller = new AbortController();
    const job: Job = { key, controller, startedAt: this.now(), done: Promise.resolve() };
    this.job = job;
    // Started in this task: the request goes out before anything that follows.
    let running: Promise<void>;
    try {
      running = run(controller.signal);
    } catch (error) {
      running = Promise.reject(error);
    }
    job.done = running
      .then(
        () => {
          if (!controller.signal.aborted) {
            this.lastDuration = Math.max(0, this.now() - job.startedAt);
            this.notBefore = 0;
          }
        },
        () => { /* `run` reports its own errors. */ },
      )
      .finally(() => {
        if (this.job !== job) return;
        this.job = null;
        if (!this.waiting) this.onIdle?.();
      });
  }
}
