export interface ScrubRange {
  step?: number;
  min?: number;
  max?: number;
}

export function scrubValue(start: number, pixels: number, range: ScrubRange, modifiers: {
  shiftKey: boolean; altKey: boolean;
}): number {
  const factor = modifiers.altKey ? 0.1 : modifiers.shiftKey ? 10 : 1;
  const value = start + Math.trunc(pixels / 3) * (range.step ?? 1) * factor;
  return Math.max(range.min ?? -Infinity, Math.min(range.max ?? Infinity, Number(value.toFixed(6))));
}

/** Preview a number in its existing field. Only release commits the value.
 * The controller can replace the inspector while a pointer is down. */
export function startScrub(down: PointerEvent, handle: HTMLElement, input: HTMLInputElement,
  range: ScrubRange, commit: (value: string) => void): () => void {
  const initial = input.value;
  const start = input.valueAsNumber;
  if (!Number.isFinite(start) || input.disabled || down.button !== 0 || !down.isPrimary) return () => {};
  down.preventDefault();
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const finish = (accepted: boolean) => {
    if (listeners.signal.aborted) return;
    listeners.abort();
    delete handle.dataset["scrubbing"];
    if (handle.hasPointerCapture(down.pointerId)) handle.releasePointerCapture(down.pointerId);
    if (!accepted || !input.isConnected || input.disabled || input.valueAsNumber === start) input.value = initial;
    else commit(input.value);
  };
  const cancel = () => finish(false);
  const preview = (event: PointerEvent) => {
    if (event.pointerId !== down.pointerId) return;
    const dx = event.clientX - down.clientX;
    input.value = Math.abs(dx) < 3 ? initial : String(scrubValue(start, dx, range, event));
  };
  handle.dataset["scrubbing"] = "";
  handle.setPointerCapture(down.pointerId);
  handle.addEventListener("pointermove", preview, options);
  handle.addEventListener("pointerup", (event) => {
    if (event.pointerId !== down.pointerId) return;
    preview(event);
    finish(true);
  }, options);
  handle.addEventListener("lostpointercapture", cancel, options);
  handle.addEventListener("pointercancel", cancel, options);
  window.addEventListener("blur", cancel, options);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopImmediatePropagation();
      cancel();
    }
  }, { ...options, capture: true });
  return cancel;
}
