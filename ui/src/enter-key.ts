/**
 * Enter on a button.
 *
 * Enter also opens the text of the selected layer. After Tab the person is on
 * the button and wants to press it. After a press with a pointer the button
 * only kept the keyboard, and Enter is for the layer.
 */

import { keyMoves } from "./used-button.js";

/** Whether the person came here with Tab, and not with a pointer. A new page has no press. */
let withTab = true;
/** The number of presses. A press ends each way with Tab before it. */
let presses = 0;
/** How the person came to a control before: the number of presses then, or -1 without Tab. */
const came = new WeakMap<Element, number>();
/** These have an own rule for Enter, so a Tab in them says nothing about the control that opened them. */
const POPUPS = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';

window.addEventListener("pointerdown", () => { withTab = false; presses += 1; }, true);
window.addEventListener("focusin", ({ target }) => {
  if (!(target instanceof Element) || target.closest(POPUPS)) return;
  const key = keyMoves();
  if (key === "tab") withTab = true;
  // Something closed, and the control has the keyboard again.
  else if (!key && came.has(target)) withTab = came.get(target) === presses;
  came.set(target, withTab ? presses : -1);
}, true);

/** Whether Enter presses the control that has the keyboard. The handles on the page belong to the layer. */
export function enterPresses(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  // The menu of a layer gives its first item the keyboard, and has no other use of Enter.
  if (target.closest("#context-menu button")) return true;
  return withTab && target.closest("button, a[href]") !== null && !target.closest("[data-resize-handle], .rotation-handle");
}

/** Where the Enter key that is down now went down. */
let pressedOn: EventTarget | null = null;

// A key that is still down is no second press. The first press can open a field
// or a list, and the next one of the same key was then for the new control.
window.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  if (!event.repeat) pressedOn = event.target;
  if (!event.repeat || event.isComposing) return;
  const button = event.target instanceof Element && event.target.closest("button, a[href]");
  // A dialog has its own rule for this.
  if (event.target === pressedOn && !(button && !button.closest('[role="dialog"][aria-modal="true"]'))) return;
  event.preventDefault();
  event.stopPropagation();
}, true);
window.addEventListener("keyup", (event) => { if (event.key === "Enter") pressedOn = null; }, true);
