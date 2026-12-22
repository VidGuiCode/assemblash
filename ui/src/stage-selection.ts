/** A click must begin and end on empty space. A drag on the page
 * selects a rectangle, even when it finishes outside the page. */
export function trackStageSelection(
  stage: HTMLElement,
  overlay: HTMLElement,
  ready: () => boolean,
  select: (ids: string[], additive: boolean) => void,
): () => void {
  let cancel: (() => void) | null = null;
  // The name of a page is over the end of a guide, and it does nothing itself.
  const empty = (target: EventTarget | null) => target === stage || target === overlay ||
    (target instanceof Element && target.matches(".page-name"));
  stage.addEventListener("pointerdown", (down) => {
    if (cancel) {
      cancel();
      return;
    }
    if (!empty(down.target) || down.button !== 0 || !down.isPrimary || !ready()) return;
    down.preventDefault();
    const page = down.target === overlay;
    const box = overlay.getBoundingClientRect();
    const start = { x: down.clientX, y: down.clientY };
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    let marquee: HTMLDivElement | undefined;
    const stop = () => {
      listeners.abort();
      marquee?.remove();
      cancel = null;
    };
    cancel = stop;
    const moved = (e: PointerEvent) => Math.hypot(e.clientX - start.x, e.clientY - start.y) > 3;
    const bounds = (e: PointerEvent) => {
      const x = Math.min(box.right, Math.max(box.left, e.clientX));
      const y = Math.min(box.bottom, Math.max(box.top, e.clientY));
      return {
        left: Math.min(start.x, x), top: Math.min(start.y, y),
        right: Math.max(start.x, x), bottom: Math.max(start.y, y),
      };
    };
    window.addEventListener("pointermove", (event) => {
      if (event.pointerId !== down.pointerId || (!marquee && !moved(event))) return;
      if (!page || !ready()) return stop();
      if (!marquee) {
        marquee = document.createElement("div");
        marquee.className = "selection-marquee";
        overlay.append(marquee);
      }
      const rect = bounds(event);
      marquee.style.left = `${100 * (rect.left - box.left) / box.width}%`;
      marquee.style.top = `${100 * (rect.top - box.top) / box.height}%`;
      marquee.style.width = `${100 * (rect.right - rect.left) / box.width}%`;
      marquee.style.height = `${100 * (rect.bottom - rect.top) / box.height}%`;
    }, options);
    window.addEventListener("pointerup", (event) => {
      if (event.pointerId !== down.pointerId) return;
      stop();
      if (event.button !== 0 || !ready()) return;
      if (!marquee && !moved(event)) {
        // A touch pointer can still have implicit capture on its origin.
        if (empty(document.elementFromPoint(event.clientX, event.clientY))) select([], false);
        return;
      }
      if (!page) return;
      const rect = bounds(event);
      const hits = [...overlay.querySelectorAll<HTMLElement>(".layer-hitbox")].filter((hit) => {
        const layer = hit.getBoundingClientRect();
        return layer.right >= rect.left && layer.left <= rect.right && layer.bottom >= rect.top && layer.top <= rect.bottom;
      }).map((hit) => hit.dataset["id"]).filter((id): id is string => Boolean(id));
      select(hits, down.shiftKey);
    }, options);
    window.addEventListener("pointercancel", stop, options);
    window.addEventListener("blur", stop, options);
    window.addEventListener("wheel", stop, { ...options, capture: true, passive: true });
    window.addEventListener("pointerdown", stop, { ...options, capture: true });
  });
  return () => cancel?.();
}
