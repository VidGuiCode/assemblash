/**
 * The place of the button that the person used last.
 *
 * A panel is drawn again after an edit, so its button often loses the
 * keyboard. The next Backspace was for the panel, but it came to the page and
 * deleted the selected layer. So after the use of a button in one of the
 * `PLACES`, Backspace and Delete remove no layer. This ends when the person
 * goes to the page, to a layer or to another place.
 *
 * The status line lies over the page. A press on it can be meant for something
 * below it, so it counts as such a use too. Then Enter also opens no text.
 *
 * There is one state, and the code that deletes asks it. No other key does,
 * except Enter after a press on the status line.
 *
 * Only the person ends it: with a press, with Tab, or with a command that says
 * so with `leaveButton`. A panel that Studio shows again does not, and also not
 * a page that has the keyboard again after a dialog or in another window.
 */

const PLACES = ["#properties-panel", ".page-controls", "#page-stack", "#activity-view", "#home-activity", ".project-tabs", ".status-line"];

/** `use` is a new number for each use, so an old command cannot end a later one. */
let last: { place: string; use: number } | null = null;
let uses = 0;
/** More than 0 while Studio itself clicks. */
let ownActs = 0;
/** The key that goes down now. The browser moves the keyboard for Tab before the next task. */
let keyNow: string | null = null;

/** The place of each list and menu. One that closes still shows for a moment, and no button names it then. */
const popups = new WeakMap<Element, string | null>();

/** The place around an element. An open list or menu belongs to the place of its button. */
function placeOf(element: Element): string | null {
  // The picture of another page is the page, and no button for it.
  if (element.closest(".page-ghost")) return null;
  for (let at: Element | null = element; at; at = at.parentElement) {
    const place = PLACES.find((one) => at!.matches(one));
    if (place) return place;
    const opener = at.id && document.querySelector(`[aria-controls="${CSS.escape(at.id)}"]`);
    if (opener && !at.contains(opener)) popups.set(at, placeOf(opener));
    if (popups.has(at)) return popups.get(at) ?? null;
  }
  return null;
}

/** A dialog is no place of its own: the person comes back from it. */
const dialogShows = (): boolean => [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')]
  .some((dialog) => dialog.getClientRects().length > 0);

function use(target: EventTarget | null): void {
  if (ownActs || !(target instanceof Element)) return;
  // The activity on Home is a dialog, and its Undo shows the project again.
  if (dialogShows() && !target.closest("#home-activity button")) return;
  const place = placeOf(target);
  if (place && target.closest("button, .status-line")) last = { place, use: ++uses };
  else if (place !== last?.place) last = null;
}

/** A press came, and its click did not come yet. */
let pressed = false;
window.addEventListener("pointerdown", (event) => { pressed = true; use(event.target); }, true);
// An assistive tool and a key can click without a press. The click of a press
// says nothing new: after a release beside the button, its target is the page.
window.addEventListener("click", (event) => {
  const again = pressed && event.detail > 0;
  pressed = false;
  if (!again) use(event.target);
}, true);
window.addEventListener("keydown", (event) => {
  // In Safari, Option+Tab goes to a button.
  keyNow = event.ctrlKey || event.metaKey || (event.altKey && event.key !== "Tab") ? null : event.key;
  window.setTimeout(() => { keyNow = null; }, 0);
}, true);
window.addEventListener("focusin", ({ target }) => {
  if (keyMoves() === "tab") use(target);
  // A menu that opens has the keyboard, and its place is known from now on.
  else if (target instanceof Element) placeOf(target);
}, true);

/** Whether the person moves the keyboard now, with Tab or inside a list of buttons. Else Studio or the browser does. */
export function keyMoves(): "tab" | "arrow" | null {
  if (keyNow === "Tab") return "tab";
  return keyNow && /^(Arrow|Home$|End$)/.test(keyNow) ? "arrow" : null;
}

/** Whether Backspace and Delete are for the place of a button, and not for the layers. */
export const buttonHasKeys = (): boolean => last !== null;

/** Whether the last press was on the status line. */
export const messagePressed = (): boolean => last?.place === ".status-line";

/** The use of a button that is there now. A command keeps it, to end only this one. */
export const buttonUse = (): number => last?.use ?? 0;

/**
 * This counts as a press on a tab, so an arrow key does not end it. The person
 * opened a project in the project menu, or chose a command for a field and no
 * field opened: the next keys are not for the layer.
 */
export function tabUsed(): void {
  last = { place: ".project-tabs", use: ++uses };
}

/** The person went to the page or to a layer with a command. */
export function leaveButton(use = buttonUse()): void {
  if (last?.use === use) last = null;
}

/** An arrow key moved the selected layer. In the tabs, an arrow is for the tabs. */
export function layerMoved(): void {
  if (last?.place !== ".project-tabs") last = null;
}

/** Studio itself clicks from now on. Answers how to end this. */
export function studioActs(): () => void {
  ownActs += 1;
  return () => { ownActs -= 1; };
}

/** Clicks for a command. The person did not use this button. */
export function clickFor(element: HTMLElement): void {
  const end = studioActs();
  try { element.click(); } finally { end(); }
}
