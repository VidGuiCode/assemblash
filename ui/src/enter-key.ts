/**
 * Enter on a button.
 *
 * Enter also opens the text of the selected layer. After Tab the person is on
 * the button and wants to press it. After a press with a pointer the button
 * only kept the keyboard, and Enter is for the layer.
 */

/** Whether the person came here with Tab, and not with a pointer. A new page has no press. */
let withTab = true;

window.addEventListener("keydown", (event) => {
  if (event.key === "Tab" && !event.ctrlKey && !event.altKey && !event.metaKey) withTab = true;
}, true);
window.addEventListener("pointerdown", () => { withTab = false; }, true);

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
  if (event.key !== "Enter" || event.isComposing) return;
  if (!event.repeat) { pressedOn = event.target; return; }
  const button = event.target instanceof Element && event.target.closest("button, a[href]");
  // A dialog has its own rule for this.
  if (event.target === pressedOn && !(button && !button.closest('[role="dialog"][aria-modal="true"]'))) return;
  event.preventDefault();
  event.stopPropagation();
}, true);
window.addEventListener("keyup", (event) => { if (event.key === "Enter") pressedOn = null; }, true);
