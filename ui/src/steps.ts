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
 *   The step of an agent does: it is the step of somebody else.
 */
import type { StepInfo, StepState } from "./api.js";

export type Direction = "undo" | "redo";
/** What the next undo or redo does: takes this step, or looks at the server first. */
export type NextStep = { take: string } | { look: true };

export class StepLedger {
  private undo: StepInfo | null;
  private redo: StepInfo | null;
  private readonly known = new Set<string>();
  private readonly opening = new Set<string>();
  /** Request ids of writes without an answer. The server can have made them. */
  private readonly lostWrites = new Set<string>();
  /** An undo or a redo without an answer. */
  private lostStep: { direction: Direction; step: StepInfo } | null = null;

  /** `state` is what the server had before the page showed the project. */
  constructor(state: StepState) {
    this.undo = state.undoStep ?? null;
    this.redo = state.redoStep ?? null;
    for (const step of [this.undo, this.redo]) if (step) this.opening.add(step.transaction);
  }

  private trusts(step: StepInfo): boolean {
    return this.known.has(step.transaction) ||
      (step.request !== undefined && this.lostWrites.has(step.request)) ||
      (this.opening.has(step.transaction) && step.actor.kind === "human");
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
    this.lostStep = null;
  }

  /** The person took a step. `state` is from the same answer. */
  took(direction: Direction, transaction: string, state: StepState): void {
    // The person decided on it, so the way back needs no question.
    this.known.add(transaction);
    this.undo = state.undoStep ?? null;
    this.redo = state.redoStep ?? null;
    this.lostStep = null;
    // Behind a step from the opening is the next step from the opening.
    const behind = direction === "undo" ? this.undo : this.redo;
    if (behind && this.opening.has(transaction)) this.opening.add(behind.transaction);
  }

  /** A change went out and no answer came. */
  lostWrite(request: string): void {
    this.lostWrites.add(request);
  }

  /** An undo or a redo went out and no answer came. */
  lost(direction: Direction, transaction: string): void {
    const step = this[direction];
    if (step?.transaction === transaction) this.lostStep = { direction, step };
  }

  /**
   * Looks for the person's own work that got no answer in what the server has
   * now. Answers whether it found some: then the person's next step is known
   * again. The work of another client is never taken for it.
   */
  find(state: StepState): boolean {
    const top = state.undoStep;
    if (top?.request !== undefined && this.lostWrites.has(top.request) && this.undo?.transaction !== top.transaction) {
      this.wrote(top.transaction);
      return true;
    }
    const lost = this.lostStep;
    if (!lost) return false;
    // A lost undo was made when the step is the next one to redo now.
    const back = lost.direction === "undo" ? state.redoStep : state.undoStep;
    if (back?.transaction !== lost.step.transaction) return false;
    this.took(lost.direction, lost.step.transaction, state);
    return true;
  }

  /** The server has no such step. */
  none(direction: Direction): void {
    this[direction] = null;
  }
}
