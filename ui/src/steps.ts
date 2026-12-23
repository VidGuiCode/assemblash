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
 *   The step of an agent does: it is the step of somebody else. The server names
 *   each of them one time. No clock is in this: the clock of a computer can go back.
 *
 * A request id finds a write without an answer. Only this window knows the id:
 * the server shows it to a reader that names it, and to nobody else.
 */
import type { StepInfo, StepState } from "./api.js";

export type Direction = "undo" | "redo";
/** What the next undo or redo does: takes this step, or looks at the server first. */
export type NextStep = { take: string } | { look: true };

/** How many request ids one reading can look for. The server ignores the rest. */
export const FIND_LIMIT = 100;

/** The ids to look for in one reading after the other: the newest first, and one reading at least. */
export function readings(ids: string[], size = FIND_LIMIT): string[][] {
  const all: string[][] = [];
  for (let end = ids.length; end > 0; end -= size) all.push(ids.slice(Math.max(0, end - size), end));
  return all.length ? all : [[]];
}

export class StepLedger {
  private undo: StepInfo | null;
  private redo: StepInfo | null;
  private readonly known = new Set<string>();
  private readonly opening: ReadonlySet<string>;
  /** Request ids of writes without an answer. The server can have made them. */
  private readonly lostWrites = new Set<string>();
  /** The steps of an undo and a redo without an answer. Both can be open: a second one can go out before the first is found. */
  private lostSteps: Partial<Record<Direction, string>> = {};

  /**
   * `state` is what the server had before the page showed the project, and
   * `steps` has the transaction of each step that undo and redo reached then.
   */
  constructor(state: StepState, steps: Iterable<string>) {
    this.undo = state.undoStep ?? null;
    this.redo = state.redoStep ?? null;
    this.opening = new Set(steps);
  }

  private trusts(step: StepInfo): boolean {
    return this.known.has(step.transaction) ||
      this.isLostWrite(step) ||
      (step.actor.kind === "human" && this.opening.has(step.transaction));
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
    if (!top || !this.isLostWrite(top)) return false;
    if (this.undo?.transaction === top.transaction) {
      if (this.trusts(this.undo)) return false;
      // An undo showed this step without its id. The steps to redo stay.
      this.knows(top.transaction, top);
      return true;
    }
    this.knows(top.transaction, top);
    this.wrote(top.transaction);
    return true;
  }

  /** The server has no such step. */
  none(direction: Direction): void {
    this[direction] = null;
  }
}
