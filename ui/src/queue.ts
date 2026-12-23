/**
 * A serial queue for interface actions that talk to the engine.
 *
 * It exists because the interface used to drop an action that arrived while
 * another was still in flight: a fast human lost edits with no message. The
 * queue never drops. Every action either runs, or is replaced by a newer
 * action that says the same thing more recently (latest-wins coalescing,
 * which only the caller can permit, and only for absolute intents).
 *
 * The queue owns no engine knowledge. It orders `run` callbacks, keeps one
 * running at a time, and reports outcomes. Version safety comes from the
 * callbacks themselves: each reads the document version when it is
 * dispatched, and since dispatches are serial and each refreshes the local
 * document before the next runs, the version a request carries is always the
 * one the server last reported. A fast human therefore cannot produce a
 * version conflict against their own session.
 */

/** One interface action, queued until every earlier action has settled. */
/**
 * How an edit ended: `saved` made a step of the history, and `nothing` made
 * none. An edit that was refused throws.
 */
export type Outcome = "saved" | "nothing";

/** The rule for an action that edits a project: it says how it ended. */
type Work =
  /** `edits` is the project that it edits. */
  | { edits: string | null; run: () => Promise<Outcome> }
  /** A read, or work that does not edit the project on the page, as a preview or a copy. */
  | { edits: null; run: () => Promise<unknown> };

export type QueuedAction = ActionRules & Work;

interface ActionRules {
  /** What this action is called in status and error messages. */
  label: string;
  /** A read that must not clear a refusal or claim a save is in progress. */
  background?: boolean;
  /** Changes nothing on the server. The other actions count as `writing`. */
  reads?: boolean;
  /**
   * Latest-wins coalescing key. Two actions that are queued but not yet
   * dispatched and share a key do not both run: the newer replaces the
   * older, and the older's promise resolves as superseded.
   *
   * Only the caller can decide this is safe, and it is only safe for
   * *absolute* intents — "set this property to this value". A delta intent
   * (a drag's `move dx dy`, a delete) must pass `null`: dropping an earlier
   * delta would silently lose the distance it carried.
   */
  coalesceKey: string | null;
  /** Called when the action failed, with the error `run` rejected with. */
  onError?: (error: unknown) => void;
  /**
   * Called when a newer same-key action replaced this one before it was
   * dispatched. Lets the caller undo an optimistic echo it may have painted.
   */
  onSuperseded?: () => void;
}

/** What the queue tells the caller about after an action settles. */
export interface QueueSettlement {
  /** The action's label. */
  label: string;
  /** Whether `run` completed without throwing. */
  ok: boolean;
  /** Whether the action never ran because a newer same-key one replaced it. */
  superseded: boolean;
  /** Milliseconds the action waited in the queue before dispatch. */
  waitedMs: number;
  /** Milliseconds `run` took, when it ran. */
  ranMs: number | null;
}

/** Explicit outcomes for controls that retain a draft after a refused write. */
export type ActionOutcome<T> = { status: "applied"; value: T } | { status: "refused"; error: unknown };

/** One edit, for an action that builds on it. `null` until it is settled. */
export interface EditFate { outcome: Outcome | "refused" | null }

/**
 * Whether the edit that an undo is for was refused. An edit that made no step
 * says nothing about it, so the one before it does.
 */
export function refusedLast(edits: readonly EditFate[]): boolean {
  return edits.filter(({ outcome }) => outcome !== "nothing").at(-1)?.outcome === "refused";
}

/** The refused edits that are kept for each project. */
const REFUSALS = 20;

/** An action waiting in the queue, with its settlement and its timestamp. */
interface PendingEntry {
  action: QueuedAction;
  /** Edits have numbers in their order. */
  number: number;
  fate: EditFate;
  settled: { resolve: () => void };
  queuedAt: number;
}

/**
 * Serialises interface actions. One instance per page; the reference
 * interface creates it once beside its document state.
 */
export class ActionQueue {
  private readonly pending: PendingEntry[] = [];
  private running: PendingEntry | null = null;
  private next = 1;
  private readonly refusals = new Map<string, { number: number; error: unknown }[]>();

  /**
   * Observers for page chrome: busy indicators, instrumentation. Called on
   * every state change and every settlement; must not throw.
   */
  onActiveChange: ((active: boolean, background: boolean) => void) | null = null;
  onSettled: ((settlement: QueueSettlement) => void) | null = null;

  /** Whether an action is running or waiting, i.e. work is outstanding. */
  get active(): boolean {
    return this.running !== null || this.pending.length > 0;
  }

  /** Whether an action that can change something is running or waiting. */
  get writing(): boolean {
    return Boolean(this.running && !this.running.action.reads) || this.pending.some(({ action }) => !action.reads);
  }

  private unsettled(project: string): PendingEntry[] {
    return [...(this.running ? [this.running] : []), ...this.pending].filter(({ action }) => action.edits === project);
  }

  /** The edits of a project that are not settled, in their order: see `refusedLast`. */
  editsBefore(project: string): EditFate[] {
    return this.unsettled(project).map(({ fate }) => fate);
  }

  /** The number of the first edit of a project that is not settled, or of the next one. */
  mark(project: string): number {
    return this.unsettled(project)[0]?.number ?? this.next;
  }

  /** The first edit of a project that was refused since a `mark`. */
  refusedSince(project: string, mark: number): { error: unknown } | null {
    return this.refusals.get(project)?.find(({ number }) => number >= mark) ?? null;
  }

  /** How many actions are waiting. Exposed for diagnostics, not decisions. */
  get size(): number {
    return this.pending.length;
  }

  /** Use the same queue without coalescing or treating refusal as success. */
  async outcome<T>(label: string, run: () => Promise<T>, options: { background?: boolean; reads?: boolean; edits: string | null }): Promise<ActionOutcome<T>> {
    let outcome: ActionOutcome<T> | undefined;
    await this.enqueue({
      label, coalesceKey: null, background: options.background ?? false, reads: options.reads ?? options.background ?? false, edits: options.edits,
      run: async () => { outcome = { status: "applied", value: await run() }; return "saved" as const; },
      onError: (error) => { outcome = { status: "refused", error }; },
    });
    return outcome!;
  }

  /**
   * Queues an action. The returned promise settles when the action has run
   * (or failed), or when a newer same-key action superseded it. It never
   * rejects: failures are the caller's `onError` business, so that callers
   * chaining `.finally(...)` — tearing down a drag preview, say — are never
   * handed an unhandled rejection.
   */
  enqueue(action: QueuedAction): Promise<void> {
    return new Promise<void>((resolve) => {
      const settled = { resolve };
      const entry: PendingEntry = { action, number: this.next++, fate: { outcome: null }, settled, queuedAt: performance.now() };
      if (action.coalesceKey !== null) {
        // Latest-wins, but only against the last waiting action. An older
        // same-key action further back sits before other actions — an undo,
        // a delete — and removing it would move its intent past them: the
        // undo would then revert a different change.
        const last = this.pending.length - 1;
        const earlier = this.pending[last];
        if (earlier && earlier.action.coalesceKey === action.coalesceKey) {
          this.pending.splice(last, 1);
          // What waits for the older one gets the end of this one.
          entry.number = earlier.number;
          entry.fate = earlier.fate;
          try {
            earlier.action.onSuperseded?.();
          } catch {
            // A listener that throws cannot be allowed to break the queue.
          }
          earlier.settled.resolve();
          this.emitSettled(earlier.action.label, false, true, earlier.queuedAt, null);
        }
      }
      this.pending.push(entry);
      if (!this.running) void this.pump();
      else this.emitActive();
    });
  }

  private async pump(): Promise<void> {
    this.running = this.pending[0] ?? null;
    this.emitActive();
    try {
      for (;;) {
        const next = this.pending.shift();
        if (!next) break;
        this.running = next;
        const startedAt = performance.now();
        try {
          const outcome = await next.action.run();
          next.fate.outcome = outcome === "nothing" ? "nothing" : "saved";
          next.settled.resolve();
          this.emitSettled(next.action.label, true, false, next.queuedAt, startedAt);
        } catch (error) {
          next.fate.outcome = "refused";
          this.refuse(next, error);
          // One refusal must not discard the actions behind it: they are
          // separate intents, each still owed a dispatch. Report and go on.
          try {
            next.action.onError?.(error);
          } catch {
            // As above: a throwing listener is the listener's problem.
          }
          next.settled.resolve();
          this.emitSettled(next.action.label, false, false, next.queuedAt, startedAt);
        }
      }
    } finally {
      this.running = null;
      this.emitActive();
    }
  }

  private refuse({ action, number }: PendingEntry, error: unknown): void {
    if (action.edits === null || action.edits === undefined) return;
    const list = [...(this.refusals.get(action.edits) ?? []), { number, error }];
    this.refusals.set(action.edits, list.slice(-REFUSALS));
  }

  private emitActive(): void {
    try {
      // The newest entry starts the pump or joins the active queue. A
      // user action arriving during a background read still shows as busy.
      this.onActiveChange?.(this.active, this.pending.at(-1)?.action.background ?? false);
    } catch {
      // Observers must not be able to break dispatch.
    }
  }

  private emitSettled(
    label: string,
    ok: boolean,
    superseded: boolean,
    queuedAt: number,
    startedAt: number | null,
  ): void {
    try {
      this.onSettled?.({
        label,
        ok,
        superseded,
        waitedMs: Math.round(performance.now() - queuedAt),
        ranMs: startedAt === null ? null : Math.round(performance.now() - startedAt),
      });
    } catch {
      // Observers must not be able to break dispatch.
    }
  }
}
