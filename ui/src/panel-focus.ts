/**
 * The keyboard in the panels.
 *
 * A panel is drawn again when an edit is saved, and its controls are new
 * elements then. Two rules keep the keys of the person in the right place:
 *
 * - `placeOf`: each control that takes keys gets the keyboard back after
 *   the drawing. It is found by its place in the panel, not by its kind, so a
 *   new control needs no entry in a list.
 * - `KeyboardOwner`: when a control went away and nobody asked for that, the
 *   keys still belong to it. They do not go to the layers.
 * - `LastControl`: the same for each button, and for the fields of a dialog.
 */

/** The controls that use the keys themselves. */
export const KEY_CONTROLS = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";

/**
 * The control of a panel that `element` belongs to: itself, or the button that
 * opened the dropdown around it. A dropdown is not inside its panel.
 */
export function panelHome(element: Element, panels: readonly HTMLElement[]): HTMLElement | null {
  if (panels.some((panel) => panel.contains(element))) return element as HTMLElement;
  for (let at: Element | null = element; at; at = at.parentElement) {
    if (!at.id) continue;
    for (const panel of panels) {
      const opener = panel.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(at.id)}"]`);
      if (opener) return opener;
    }
  }
  return null;
}

/** The dropdown that an opener has open now. */
export function dropdownOf(opener: HTMLElement): HTMLElement | null {
  const id = opener.getAttribute("aria-controls");
  return id ? document.getElementById(id) : null;
}

/** Controls with the same kind and name are told apart by their order. */
function alike(control: Element, panel: Element): Element[] {
  const mark = (one: Element): string => [one.tagName, one.getAttribute("aria-label"), one.getAttribute("type"),
    one.getAttribute("type") === "radio" ? one.getAttribute("value") : ""].join("\n");
  const wanted = mark(control);
  return [...panel.querySelectorAll(control.tagName)].filter((one) => mark(one) === wanted);
}

/** Remembers where a control is. Answers a search for the control that has this place later. */
export function placeOf(control: HTMLElement, panels: readonly HTMLElement[]): (now?: HTMLElement) => HTMLElement | null {
  const panel = panels.find((one) => one.contains(control));
  if (!panel) return () => null;
  const { id } = control;
  const index = alike(control, panel).indexOf(control);
  // A dropdown is a new element after the drawing: `now`.
  return (now = panel) => {
    const same = id ? document.getElementById(id) : null;
    return same && now.contains(same) ? same : (alike(control, now)[index] as HTMLElement | undefined) ?? null;
  };
}

/**
 * A shortcut clicks its button by script, such as undo. That is not a press
 * on this button. A click of an assistive tool counts as a press, also when the
 * browser does not call it trusted: it does not come while a key is handled.
 */
let keyIsHandled = false;
if (typeof window !== "undefined") window.addEventListener("keydown", () => {
  keyIsHandled = true;
  window.setTimeout(() => { keyIsHandled = false; }, 0);
}, true);
const clickOfShortcut = (event: Event): boolean => keyIsHandled && !event.isTrusted;

export class KeyboardOwner {
  private control: HTMLElement | null = null;

  constructor(panels: () => readonly HTMLElement[]) {
    const inPanel = (element: Element): boolean => panelHome(element, panels()) !== null;
    document.addEventListener("focusin", (event) => {
      const { target } = event;
      if (!(target instanceof HTMLElement)) return;
      // A dropdown that is drawn again gives the keyboard to its button. The
      // person did not go there: a press or Tab ends the ownership before this.
      if (this.control && !target.matches(KEY_CONTROLS) && inPanel(target)) return;
      // A dialog closes by itself when it is done, and nothing draws it again.
      this.control = target.matches(KEY_CONTROLS) && (inPanel(target) || !target.closest("[role=dialog]")) ? target : null;
    }, true);
    // With these, the person leaves a control. The next one sets itself above.
    // An assistive tool can click without a press.
    for (const type of ["pointerdown", "click"]) window.addEventListener(type, (event) => {
      if (event.type === "click" && clickOfShortcut(event)) return;
      if (!(event.target instanceof Node && this.control?.contains(event.target))) this.control = null;
    }, true);
    window.addEventListener("keydown", (event) => {
      const { control } = this;
      if (!control || !["Tab", "Enter", "Escape"].includes(event.key)) return;
      // Escape closes the dropdown that has the control.
      const inDropdown = panelHome(control, panels()) !== control;
      if (event.key === "Tab" || !control.isConnected || (event.key === "Escape" && inDropdown) || !inPanel(control)) { this.control = null; return; }
      // Enter and Escape can close a small form in a panel. A redraw comes later.
      window.setTimeout(() => { if (this.control === control && !control.isConnected) this.control = null; }, 0);
    }, true);
  }

  /** Whether the control with the keyboard went away and the person did not leave it. */
  isGone(): boolean {
    const { control } = this;
    if (!control || control === document.activeElement) return false;
    return !control.isConnected || control.matches(":disabled") || control.getClientRects().length === 0;
  }
}

/** The page, the layer list, and the commands for the complete selected layers. */
const LAYER_PLACES = "#canvas, #layers, #group-layers, #delete-layer, #selection-tools-root, #context-menu, #position-popover, #inspector";
/** With these the person closes a panel or a message, or goes to another page. */
const TO_PAGE = "#add-panel-close, #templates-close, #consent-notify, #consent-off, #page-previous, #page-next, #page-add";
const CONTROLS = "button, a[href], [role=button], [role=menuitem], [role=option], [role=tab]";
const FORMS = "form, .slot-row";

/**
 * The last control that had the keyboard, when it is not a field of a panel.
 *
 * Studio disables a button while an edit waits, and draws it again or closes
 * its dialog after the answer. The browser gives the keyboard to the page then,
 * but the person did not. The keys that change a layer do nothing until the
 * next act: a press, Tab, Escape, or the keyboard on another control.
 */
export class LastControl {
  private last: Element | null = null;

  constructor() {
    document.addEventListener("focusin", (event) => this.note(event.target), true);
    // Safari does not give the keyboard to a button that is clicked.
    for (const type of ["pointerdown", "click"]) window.addEventListener(type, (event) => {
      if (type === "click" && clickOfShortcut(event)) return;
      if (!(event.target instanceof Node && this.last?.contains(event.target))) this.last = null;
      const control = event.target instanceof Element ? event.target.closest(CONTROLS) : null;
      if (control && !control.matches(":disabled")) this.note(control);
    }, true);
    window.addEventListener("keydown", (event) => {
      const leaves = event.key === "Tab" || event.key === "Escape";
      if (this.isLost()) { if (leaves) this.last = null; return; }
      this.note(document.activeElement);
      // Enter sends the form of a dialog, and Escape closes it.
      if (this.last?.matches(KEY_CONTROLS) && (event.key === "Enter" || event.key === "Escape")) this.last = null;
    }, true);
  }

  private note(target: EventTarget | null): void {
    if (!(target instanceof Element) || target === document.body) return;
    if (target.closest(LAYER_PLACES)) {
      // A dialog that closes by itself gives the keyboard to the page. A person
      // who types in a field of it did not ask for that.
      if (!this.last?.matches(KEY_CONTROLS)) this.last = null;
      return;
    }
    // The group around undo and redo has the keyboard when its button goes off.
    if (this.last && target !== this.last && target.contains(this.last)) return;
    this.last = target.matches(TO_PAGE) || (target.matches(KEY_CONTROLS) && !target.closest("[role=dialog]")) ? null : target;
  }

  /** Whether the keyboard left the last control without an act of the person. */
  private isLost(): boolean {
    const { last } = this, now = document.activeElement;
    if (!last || now === last) return false;
    if (!now || now === document.body || now.contains(last)) return true;
    return last.matches(KEY_CONTROLS) && now.closest(LAYER_PLACES) !== null;
  }

  /**
   * Whether a key that changes a layer is not for the layers now. With no layer
   * selected, only paste does something: a person who opens another page or
   * project pastes there.
   */
  keepsLayers(target: EventTarget | null, selected: boolean): boolean {
    if (selected && this.isLost()) return true;
    if (target instanceof Element) {
      if (target.closest(LAYER_PLACES)) return false;
      if (target.closest(FORMS)) return true;
    }
    // An open dialog has the keyboard, also when nothing in it has the focus.
    return [...document.querySelectorAll("[aria-modal=true]")].some((dialog) => dialog.getClientRects().length > 0);
  }
}
