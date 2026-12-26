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

import { newFate, type WriteFate } from "./undo-trail.js";
import type { Direction } from "./steps.js";

/** What an undo or a redo is for: the newest step, or one step with a name. */
export interface StepKind { direction: Direction; named?: boolean }

/** One interface action, queued until every earlier action has settled. */
export interface QueuedAction {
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
  /** The project whose steps or pages this action changes: see `watchEdits`. */
  edits?: string | undefined;
  /** An undo or a redo. It changes the project, and it is no new edit. */
  step?: StepKind | undefined;
  /** Performs the action. Never called for an action that was superseded. */
  run: () => Promise<void>;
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

/** Whether an edit of a project was refused since a moment. */
export interface EditWatch {
  /** The first refusal since then. */
  readonly refused: { error: unknown } | null;
  stop(): void;
}

/** An action waiting in the queue, with its settlement and its timestamp. */
interface PendingEntry {
  action: QueuedAction;
  fate: WriteFate;
  settled: { resolve: () => void };
  queuedAt: number;
}

/**
 * Serialises interface actions. One instance per page; the reference
 * interface creates it once beside its document state.
 */
export class ActionQueue {
  private readonly pending: PendingEntry[] = [];
  private running: QueuedAction | null = null;
  private runningFate: WriteFate = newFate();
  /** The running action has its result. The queue only tells it now. */
  private runningEnded = false;
  private readonly watches = new Set<{ project: string; refused: { error: unknown } | null }>();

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
    return Boolean(this.running && !this.running.reads) || this.pending.some(({ action }) => !action.reads);
  }

  /**
   * The newest writing action that is not settled, or `null`. An undo right
   * behind an edit is for that edit: when it fails, there is nothing to undo.
   */
  get lastWrite(): WriteFate | null {
    const waiting = this.pending.filter(({ action }) => !action.reads).at(-1);
    return waiting?.fate ?? (this.running && !this.running.reads ? this.runningFate : null);
  }

  /**
   * Watches the edits of a project from now on, also those that run or wait
   * now. A copy uses it: without a refused edit, it is not what the page showed.
   */
  watchEdits(project: string): EditWatch {
    const watch: { project: string; refused: { error: unknown } | null } = { project, refused: null };
    this.watches.add(watch);
    return { get refused() { return watch.refused; }, stop: () => { this.watches.delete(watch); } };
  }

  /** The edits, undos and redos of a project that are not settled, in their order. Each one says later how it ended. */
  trail(project: string): WriteFate[] {
    const running = this.runningFor(project);
    return [...running ? [running] : [], ...this.pending.filter(({ action }) => action.edits === project).map(({ fate }) => fate)];
  }

  /** The action of a project that runs, to note what the server says about it. */
  runningFor(project: string): WriteFate | null {
    return this.running?.edits === project && !this.runningEnded ? this.runningFate : null;
  }

  /** Whether an own edit of a project runs or waits: then there is a step to undo soon. */
  editWaits(project: string): boolean {
    const running = this.running && !this.runningEnded ? [this.running] : [];
    return [...running, ...this.pending.map(({ action }) => action)].some((action) => action.edits === project && !action.step);
  }

  /** How many actions are waiting. Exposed for diagnostics, not decisions. */
  get size(): number {
    return this.pending.length;
  }

  /** Use the same queue without coalescing or treating refusal as success. */
  async outcome<T>(label: string, run: () => Promise<T>, options: { background?: boolean; reads?: boolean; edits?: string; onError?: (error: unknown) => void } = {}): Promise<ActionOutcome<T>> {
    let outcome: ActionOutcome<T> | undefined;
    await this.enqueue({
      label, coalesceKey: null, background: options.background ?? false, reads: options.reads ?? options.background ?? false, edits: options.edits,
      run: async () => { outcome = { status: "applied", value: await run() }; },
      // Before the next action starts, so its message stands before that of an undo behind it.
      onError: (error) => { outcome = { status: "refused", error }; options.onError?.(error); },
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
      if (action.coalesceKey !== null) {
        // Latest-wins, but only against the last waiting action. An older
        // same-key action further back sits before other actions — an undo,
        // a delete — and removing it would move its intent past them: the
        // undo would then revert a different change.
        const last = this.pending.length - 1;
        const earlier = this.pending[last];
        if (earlier && earlier.action.coalesceKey === action.coalesceKey) {
          this.pending.splice(last, 1);
          try {
            earlier.action.onSuperseded?.();
          } catch {
            // A listener that throws cannot be allowed to break the queue.
          }
          earlier.settled.resolve();
          this.emitSettled(earlier.action.label, false, true, earlier.queuedAt, null);
        }
      }
      this.pending.push({
        action,
        fate: newFate(action.step?.direction, action.step?.named),
        settled,
        queuedAt: performance.now(),
      });
      if (!this.running) void this.pump();
      else this.emitActive();
    });
  }

  private async pump(): Promise<void> {
    this.running = this.pending[0]?.action ?? null;
    this.runningFate = this.pending[0]?.fate ?? this.runningFate;
    this.runningEnded = false;
    this.emitActive();
    try {
      for (;;) {
        const next = this.pending.shift();
        if (!next) break;
        this.running = next.action;
        this.runningFate = next.fate;
        this.runningEnded = false;
        const startedAt = performance.now();
        try {
          await next.action.run();
          this.runningEnded = true;
          next.settled.resolve();
          this.emitSettled(next.action.label, true, false, next.queuedAt, startedAt);
        } catch (error) {
          this.runningEnded = true;
          next.fate.failed = true;
          for (const watch of this.watches) if (watch.project === next.action.edits) watch.refused ??= { error };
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
