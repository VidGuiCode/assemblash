/**
 * Buttons that act on the selection, and the layers that each press is for.
 *
 * A press stores its command for its own button and its own initiator: one
 * pointer, Space or Enter. A click runs the command of its own press, one time.
 * So a click never acts on the layers of a different press. There is no state
 * for "a press goes on" that a command can see: `held` is only for the drawing.
 *
 * A click has the pointer id of its press. A click from the keyboard and one
 * from an assistive tool both have the id -1, so the key event that makes the
 * click names the key. A click from a script has no press.
 */
type Initiator = number | "Space" | "Enter";
interface Entry<T> {
  button: Element;
  command: T | null;
  /** The buttons stay in their place for this press. */
  held: boolean;
  /** Released on its button: the click comes now, or never. */
  up: boolean;
}

export function buttonPresses<T extends { run(): void }>(
  buttonOf: (target: EventTarget | null) => HTMLElement | null,
  /** The command of a button for the selection of this moment. */
  commandOf: (button: HTMLElement) => T | null,
  /** The buttons can move again. */
  onFree: () => void,
) {
  const entries = new Map<Initiator, Entry<T>>();
  /** The key that makes the next click without a pointer, until the next frame. */
  let clickOf: "Space" | "Enter" | null = null;
  const clickComesFrom = (key: "Space" | "Enter") => {
    clickOf = key;
    // The click comes before the next frame, or the activation was cancelled.
    requestAnimationFrame(() => { clickOf = null; });
  };
  const held = () => [...entries.values()].some((entry) => entry.held);
  const change = (run: () => void) => {
    const before = held();
    run();
    if (before && !held()) onFree();
  };
  const end = (initiator: Initiator) => change(() => entries.delete(initiator));
  /** A release without a click has no click any more when the next press starts. */
  const endOld = () => change(() => { for (const [initiator, entry] of entries) if (entry.up) entries.delete(initiator); });
  /**
   * A release on its button. The mouse and the keyboard make their click before
   * the next frame, so a press without one is over then. A finger can make it
   * later: its press waits for the click or for the next press.
   */
  const released = (initiator: Initiator, entry: Entry<T>, touch: boolean) => {
    entry.up = true;
    if (!touch) requestAnimationFrame(() => { if (entries.get(initiator) === entry) end(initiator); });
  };
  const keyOf = (event: KeyboardEvent) => event.key === " " || event.code === "Space" ? "Space" : event.key === "Enter" ? "Enter" : null;
  const start = (initiator: Initiator, button: HTMLElement) => { entries.set(initiator, { button, command: commandOf(button), held: true, up: false }); };

  window.addEventListener("pointerdown", (event) => { clickOf = null; endOld(); end(event.pointerId); }, true);
  window.addEventListener("pointerup", (event) => {
    const entry = entries.get(event.pointerId);
    if (!entry) return;
    // The target of a finger is where it started, so the place decides.
    if (entry.button.contains(document.elementFromPoint(event.clientX, event.clientY))) released(event.pointerId, entry, event.pointerType !== "mouse");
    else end(event.pointerId);
  }, true);
  window.addEventListener("pointercancel", (event) => end(event.pointerId), true);
  // The release was outside the page: no click comes.
  window.addEventListener("pointermove", (event) => { if (event.pointerType === "mouse" && event.buttons === 0) end(event.pointerId); }, true);
  window.addEventListener("keydown", (event) => {
    const key = keyOf(event);
    clickOf = null;
    if (event.repeat) return;
    endOld();
    if (key) end(key);
  }, true);
  window.addEventListener("keyup", (event) => {
    const key = keyOf(event);
    if (key === "Enter") end(key);
    if (key !== "Space") return;
    const button = buttonOf(event.target), entry = entries.get(key);
    if (button) clickComesFrom(key);
    else clickOf = null;
    if (entry && entry.button === button) released(key, entry, false);
    else end(key);
  }, true);
  // The buttons can move while a different window is in front. The press stays:
  // it has an effect only on its own click.
  window.addEventListener("blur", () => change(() => { for (const entry of entries.values()) entry.held = false; }));

  return {
    /** For `pointerdown` and `keydown` on the buttons. */
    down(event: PointerEvent | KeyboardEvent): void {
      const button = buttonOf(event.target);
      if (!button) return;
      if (event instanceof PointerEvent) {
        if (event.button === 0) start(event.pointerId, button);
        return;
      }
      const key = keyOf(event);
      if (key === "Enter") clickComesFrom(key);
      if (key && !event.repeat) start(key, button);
    },
    click(event: MouseEvent): void {
      const button = buttonOf(event.target);
      if (!button) return;
      // From a script: there was no press, and the entries stay for their own clicks.
      if (!event.isTrusted) { commandOf(button)?.run(); return; }
      const pointer = event instanceof PointerEvent && event.pointerId >= 0 ? event.pointerId : null;
      // A browser without the id in its click: the newest pointer on this button.
      const guess = pointer === null && event.detail > 0
        ? [...entries].filter(([one, entry]) => typeof one === "number" && entry.button === button).at(-1)?.[0] : undefined;
      const initiator = pointer ?? guess ?? clickOf;
      clickOf = null;
      // An assistive tool: there was no press.
      if (initiator === null) { commandOf(button)?.run(); return; }
      const entry = entries.get(initiator);
      if (!entry) return;
      try { if (entry.button === button) entry.command?.run(); } finally { end(initiator); }
    },
    held,
    commands: () => [...entries.values()].flatMap(({ command }) => command ? [command] : []),
  };
}
