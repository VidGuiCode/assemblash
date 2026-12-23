/**
 * What the person knows about the undo steps of one project.
 *
 * Undo takes back the newest step of the project, and another client can add
 * one at each moment. So Studio names the step that it means, and the server
 * takes that step or none. Studio takes a step without a question only when it
 * is the step that the person expects there, and it is not the step of
 * somebody else:
 *
 * - `undo` and `redo` are the steps that the person expects. Only what the
 *   person does moves them. Another client never does.
 * - `known` has the steps that the person made, or confirmed one time.
 * - `opening` has the steps that were there when the project opened. The person
 *   sees their result from the start, so the steps of a person need no question.
 *   The step of an agent does: it is the step of somebody else. The step below
 *   one of them was there too, and so was each step with an earlier time.
 *
 * A request id finds a write without an answer. Only this window knows the id:
 * the server shows it to a reader that names it, and to nobody else.
 */
import type { StepInfo, StepState } from "./api.js";

export type Direction = "undo" | "redo";
/** What the next undo or redo does: takes this step, or looks at the server first. */
export type NextStep = { take: string } | { look: true };

/** When a step was made, in ms, from its id: the first part of an ULID is the time. */
export function madeAt(transaction: string): number | null {
  const time = /^txn_([0-9A-HJKMNP-TV-Z]{10})[0-9A-HJKMNP-TV-Z]{16}$/.exec(transaction)?.[1];
  if (!time) return null;
  return [...time].reduce((sum, digit) => sum * 32 + "0123456789ABCDEFGHJKMNPQRSTVWXYZ".indexOf(digit), 0);
}

export class StepLedger {
  private undo: StepInfo | null;
  private redo: StepInfo | null;
  private readonly known = new Set<string>();
  private readonly opening = new Set<string>();
  /** Request ids of writes without an answer. The server can have made them. */
  private readonly lostWrites = new Set<string>();
  /** The steps of an undo and a redo without an answer. Both can be open: a second one can go out before the first is found. */
  private lostSteps: Partial<Record<Direction, string>> = {};

  /**
   * `state` is what the server had before the page showed the project, and
   * `openedAt` is the time of the server then. Without it, only `state` counts.
   */
  constructor(state: StepState, private readonly openedAt: number | null = null) {
    this.undo = state.undoStep ?? null;
    this.redo = state.redoStep ?? null;
    for (const step of [this.undo, this.redo]) if (step) this.opening.add(step.transaction);
  }

  private trusts(step: StepInfo): boolean {
    return this.known.has(step.transaction) ||
      this.isLostWrite(step) ||
      (step.actor.kind === "human" && (this.opening.has(step.transaction) || this.isOlder(step)));
  }

  /** Whether this is the person's own write that got no answer. An agent can copy an id. */
  private isLostWrite(step: StepInfo): boolean {
    return step.request !== undefined && this.lostWrites.has(step.request) && step.actor.kind === "human";
  }

  /** The person knows this step now. Its request id is used up. */
  private knows(transaction: string, ...steps: (StepInfo | null | undefined)[]): void {
    this.known.add(transaction);
    for (const step of steps) if (step?.transaction === transaction && step.request !== undefined) this.lostWrites.delete(step.request);
  }

  /** Whether the step was made before the project opened. */
  private isOlder(step: StepInfo): boolean {
    const made = madeAt(step.transaction);
    return made !== null && this.openedAt !== null && made < this.openedAt;
  }

  /** Whether the person made this step in this window, or confirmed it. */
  isOwn(transaction: string): boolean {
    return this.known.has(transaction);
  }

  /** The step that the person expects, when it needs no question. */
  next(direction: Direction): NextStep {
    const step = this[direction];
    return step && this.trusts(step) ? { take: step.transaction } : { look: true };
  }

  /** The person's own change was saved. It ends the steps to redo. */
  wrote(transaction: string): void {
    this.known.add(transaction);
    this.undo = { transaction, actor: { kind: "human" } };
    this.redo = null;
    this.lostSteps = {};
  }

  /** The person took a step. `state` is from the same answer. */
  took(direction: Direction, transaction: string, state: StepState): void {
    // The person decided on it, so the way back needs no question.
    this.knows(transaction, this[direction], state.undoStep, state.redoStep);
    this.undo = state.undoStep ?? null;
    this.redo = state.redoStep ?? null;
    this.lostSteps = {};
    // Below a step from the opening is the next step from the opening. Above it,
    // another client can have made a step since then, and taken it back.
    if (direction === "undo" && this.undo && this.opening.has(transaction)) this.opening.add(this.undo.transaction);
  }

  /** A change went out and no answer came. */
  lostWrite(request: string): void {
    this.lostWrites.add(request);
  }

  /** The writes without an answer that are not found yet, by request id. */
  looksFor(): string[] {
    return [...this.lostWrites];
  }

  /** An undo or a redo went out and no answer came. The person knew the step, or confirmed it. */
  lost(direction: Direction, transaction: string): void {
    this.lostSteps[direction] = transaction;
  }

  /**
   * Looks for the person's own work that got no answer in what the server has
   * now. Answers whether it found some: then the person's next step is known
   * again. The work of another client is never taken for it.
   */
  find(state: StepState): boolean {
    // First the undo or the redo: a write that got lost earlier can be the step
    // below it, and the search for that write would forget the steps to redo.
    // A lost undo was made when its step is the next one to redo now.
    for (const direction of ["undo", "redo"] as const) {
      const lost = this.lostSteps[direction];
      const back = direction === "undo" ? state.redoStep : state.undoStep;
      if (!lost || back?.transaction !== lost) continue;
      this.took(direction, lost, state);
      return true;
    }
    const top = state.undoStep;
    if (top && this.isLostWrite(top) && this.undo?.transaction !== top.transaction) {
      this.knows(top.transaction, top);
      this.wrote(top.transaction);
      return true;
    }
    return false;
  }

  /** The server has no such step. */
  none(direction: Direction): void {
    this[direction] = null;
  }
}
