/**
 * One press on a control of a panel that the page draws again.
 *
 * A browser makes a click only when the press and the release are on the same
 * element. So the panel keeps its controls while a press on one of them goes
 * on, and is drawn after it. The click then runs the command of the control as
 * the person saw it, with `value`: the state of the page at the press.
 */
interface Press<T> { by: number | "Space"; control: Element; value: T }

export function pressHold<T>(
  controlOf: (target: EventTarget | null) => Element | null,
  /** The state at the press. `null`: this press is not kept. */
  begin: () => T | null,
  /** The controls can be drawn again. */
  onFree: () => void,
) {
  let press: Press<T> | null = null;
  let clicking: T | null = null;
  const end = (old: Press<T> | null = press) => {
    if (!old || press !== old) return;
    press = null;
    onFree();
  };
  const start = (by: Press<T>["by"], control: Element | null) => {
    end();
    const value = control && begin();
    if (control && value) press = { by, control, value };
  };
  const released = (by: Press<T>["by"], late: boolean) => {
    const old = press;
    if (old?.by !== by) return;
    // The click of a mouse or a key comes before the next frame. The click of
    // a finger can come later.
    if (late) window.setTimeout(() => end(old), 400);
    else requestAnimationFrame(() => end(old));
  };

  window.addEventListener("pointerdown", (event) => {
    if (event.button === 0) start(event.pointerId, controlOf(event.target));
    else end();
  }, true);
  window.addEventListener("pointerup", (event) => released(event.pointerId, event.pointerType !== "mouse"), true);
  window.addEventListener("pointercancel", (event) => { if (press?.by === event.pointerId) end(); }, true);
  // The release was outside the page.
  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse" && event.buttons === 0 && press?.by === event.pointerId) end();
  }, true);
  window.addEventListener("keydown", (event) => {
    if (event.code === "Space" && !event.repeat) start("Space", controlOf(event.target));
  }, true);
  window.addEventListener("keyup", (event) => { if (event.code === "Space") released("Space", false); }, true);
  window.addEventListener("blur", () => end());
  window.addEventListener("click", (event) => {
    const old = press;
    if (!event.isTrusted || !old || controlOf(event.target) !== old.control) return;
    clicking = old.value;
    // After the handlers of this click, and before any other work.
    window.setTimeout(() => {
      clicking = null;
      end(old);
    }, 0);
  }, true);

  return {
    /** The state at the press that goes on. */
    held: (): T | null => press?.value ?? null,
    /** The state at the press of the click that runs now. */
    clicking: (): T | null => clicking,
    /** What the press belongs to is gone. */
    drop: (): void => { press = null; },
  };
}
