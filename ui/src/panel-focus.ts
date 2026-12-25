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
 */

/**
 * A button that sent an edit, from the press until the person does something
 * else. It has the keyboard for this time, also when its panel is drawn again:
 * without it, the next key would be for the layers.
 */
const PRESSED_BUTTON = "button[data-keeps-keyboard]";

/** The controls that use the keys themselves, and a button that has the keyboard for an answer. */
export const KEY_CONTROLS = `input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton], ${PRESSED_BUTTON}`;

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
  // Such a button has no use after its answer. Another button in its place has another use.
  if (control.matches(PRESSED_BUTTON)) return (now = panel) => now.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
  const index = alike(control, panel).indexOf(control);
  // A dropdown is a new element after the drawing: `now`.
  return (now = panel) => {
    const same = id ? document.getElementById(id) : null;
    return same && now.contains(same) ? same : (alike(control, now)[index] as HTMLElement | undefined) ?? null;
  };
}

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
