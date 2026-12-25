/**
 * The place of the button that the person used last.
 *
 * A panel is drawn again after an edit, so its button often loses the
 * keyboard. The next Backspace was for the panel, but it came to the page and
 * deleted the selected layer. So after the use of a button in one of the
 * `PLACES`, Backspace and Delete remove no layer. This ends when the person
 * goes to the page, to a layer or to another place.
 *
 * There is one state, and the code that deletes asks it. No other key does.
 */

const PLACES = ["#properties-panel", ".page-controls", "#page-stack", "#activity-view", ".project-tabs"];
/** The page, the list of layers and the text editor on the page. */
const LAYERS = "#canvas, #layers, .inline-text-editor";

/** `use` is a new number for each use, so an old command cannot end a later one. */
let last: { place: string; use: number } | null = null;
let uses = 0;
/** More than 0 while Studio itself clicks or gives the keyboard. */
let ownActs = 0;
/** Whether the last key was Tab, with no press after it. */
let tabbed = false;

/** The place around an element. An open list or menu belongs to the place of its button. */
function placeOf(element: Element): string | null {
  // The picture of another page is the page, and no button for it.
  if (element.closest(".page-ghost")) return null;
  for (let at: Element | null = element; at; at = at.parentElement) {
    const place = PLACES.find((one) => at!.matches(one));
    if (place) return place;
    const opener = at.id && document.querySelector(`[aria-controls="${CSS.escape(at.id)}"]`);
    if (opener && !at.contains(opener)) return placeOf(opener);
  }
  return null;
}

/** A dialog is no place of its own: the person comes back from it. */
const dialogShows = (): boolean => [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')]
  .some((dialog) => dialog.getClientRects().length > 0);

function use(target: EventTarget | null): void {
  if (ownActs || !(target instanceof Element) || dialogShows()) return;
  const place = placeOf(target);
  if (place && target.closest("button")) last = { place, use: ++uses };
  else if (place !== last?.place) last = null;
}

// An assistive tool can click without a press, so both count.
for (const type of ["pointerdown", "click"]) window.addEventListener(type, (event) => {
  if (type === "pointerdown") tabbed = false;
  use(event.target);
}, true);
window.addEventListener("keydown", (event) => { tabbed = event.key === "Tab" && !event.ctrlKey && !event.altKey && !event.metaKey; }, true);
window.addEventListener("focusin", (event) => {
  if (ownActs || !(event.target instanceof Element)) return;
  if (event.target.closest(LAYERS)) last = null;
  else if (tabbed) use(event.target);
}, true);

/** Whether Backspace and Delete are for the place of a button, and not for the layers. */
export const buttonHasKeys = (): boolean => last !== null;

/** The use of a button that is there now. A command keeps it, to end only this one. */
export const buttonUse = (): number => last?.use ?? 0;

/** The person went to the page: a command selected a layer or moved it. */
export function leaveButton(use = buttonUse()): void {
  if (last?.use === use) last = null;
}

/** An arrow key moved the selected layer. In the tabs, an arrow is for the tabs. */
export function layerMoved(): void {
  if (last?.place !== ".project-tabs") last = null;
}

/** Studio itself clicks or gives the keyboard from now on. Answers how to end this. */
export function studioActs(): () => void {
  ownActs += 1;
  return () => { ownActs -= 1; };
}

/** Clicks for a command. The person did not use this button. */
export function clickFor(element: HTMLElement): void {
  const end = studioActs();
  try { element.click(); } finally { end(); }
}

/** Gives the keyboard back. The person did not go there. */
export function giveKeyboard(element: HTMLElement, options?: FocusOptions): void {
  const end = studioActs();
  try { element.focus(options); } finally { end(); }
}
