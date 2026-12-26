/**
 * What an undo was pressed for, when actions wait before it.
 *
 * A quick person presses Undo while edits still wait. When the server refuses
 * one of them, there is nothing to take back for that press, and the step
 * before it must stay. The trail says so. It has the edits, the undos and the
 * redos of the project that were not settled at the press, and what the server
 * said about each one.
 *
 * The trail can only stop a press. It never says which step to take: that is
 * the work of `steps.ts` and of the server. When something in the trail did
 * not go as expected, the trail says nothing.
 */
import type { Direction } from "./steps.js";

/** How one writing action ended. It changes until the action is settled. */
export interface WriteFate {
  failed: boolean;
  readonly kind: "edit" | Direction;
  /** For one step with a name, and not for the newest one: the yes to a question, and "Undo agent step". */
  readonly named: boolean;
  /** The steps that the server says it saved for an edit. */
  made: string[];
  /** A request got no answer that says whether it was saved. */
  lost: boolean;
  /** The step that an undo or a redo took. */
  took: string | null;
}

export function newFate(kind: WriteFate["kind"] = "edit", named = false): WriteFate {
  return { failed: false, kind, named, made: [], lost: false, took: null };
}

/** A press on Undo or Redo, from the press until it is settled. */
export interface Press {
  readonly project: string;
  readonly direction: Direction;
  /** It took its step, or it is clear that there is none for it. */
  done: boolean;
  /** Its edit was refused, and the trail stopped it. A redo of it has nothing to bring back. */
  stopped: boolean;
  /** It did not take a step because of a question. */
  asked: boolean;
}

export function newPress(project: string, direction: Direction): Press {
  return { project, direction, done: false, stopped: false, asked: false };
}

/** What there was at the press. */
export interface AtPress {
  /** The newest writing action that waited. */
  before: WriteFate | null;
  /** The press on the other button that waited just before this one. */
  opposite: Press | null;
  trail: readonly WriteFate[];
}

/**
 * Whether the newest press is for an edit that was refused. It says so only
 * when all before it went as expected: each edit was saved, refused or changed
 * nothing, and each undo took the step that it was pressed for, or stopped at a
 * refused edit.
 */
export function endsAtRefusal(trail: readonly WriteFate[]): boolean {
  // The step of each saved edit, and null for a refused one.
  const steps: (string | null)[] = [];
  for (const one of trail) {
    if (one.kind === "redo") return false;
    if (one.kind === "edit") {
      // Saved and then failed, or nobody knows.
      if (one.failed && (one.made.length || one.lost)) return false;
      if (one.failed) steps.push(null);
      else steps.push(...one.made);
    } else if (one.named) {
      const at = one.took === null ? -1 : steps.indexOf(one.took);
      if (at >= 0) steps.splice(at, 1);
    } else {
      const step = steps.pop();
      // From before the trail it takes a step that the trail does not know.
      if (step === undefined ? one.took === null : one.took !== step) return false;
    }
  }
  return steps.at(-1) === null;
}

/** Whether a press goes on at its turn. When it does not, `press` says why. */
export function goesOn(press: Press, at: AtPress, asked: boolean): boolean {
  // An edit that is not saved is not there to undo: the step before it stays.
  if (at.before?.failed) return false;
  // A press from before a question is not an answer to it.
  if (asked || at.opposite && !at.opposite.done) {
    press.asked = asked || at.opposite!.asked;
    return false;
  }
  // The same for an edit that is not the newest action. The press is settled:
  // the next one does not depend on it.
  press.stopped = press.direction === "undo" && endsAtRefusal(at.trail);
  press.done = press.stopped || Boolean(at.opposite?.stopped);
  return !press.done;
}
