// The dialogs that can open, change or close by themselves below a finger: the
// layout dialog and the question about a step. `presses.ts` has the rule.

import { useLayoutEffect } from "react";
import { t } from "./i18n.js";
import { judgePresses, type PressEvent } from "./presses.js";

/** A hidden page has no next frame, and its presses must count again too. */
const NO_FRAME = 250;

const presses = judgePresses({
  now: () => performance.now(),
  later: (run) => { window.setTimeout(run, 0); },
  shown(run) {
    let done = false;
    const once = (): void => { if (!done) { done = true; run(); } };
    window.requestAnimationFrame(() => { window.setTimeout(once, 0); });
    window.setTimeout(once, NO_FRAME);
  },
});

let guarded = false;

/** Listens for the presses of the page, one time. A press can begin before the dialog that it lands on. */
export function guardPresses(): void {
  if (guarded) return;
  guarded = true;
  for (const type of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"]) {
    window.addEventListener(type, (event) => {
      // Each element has a `blur` too.
      if (type === "blur" && event.target !== window) return;
      if (presses.counts(event as PressEvent)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  }
}

/**
 * `offer` names all that the person can confirm now and that somebody else can
 * change. `null`: nothing is open. `choice` is what only the person changes in it.
 * `closing` is `true` when the person closes it, and not a page that goes away.
 */
export function useOffer(offer: string | null, closing: { readonly current: boolean }, choice = ""): void {
  useLayoutEffect(() => {
    if (offer === null) return;
    presses.changed();
    return () => presses.changed(closing.current);
  }, [offer]);
  useLayoutEffect(() => { if (offer !== null) presses.changed(true); }, [choice]);
}

/** For the cross of a dialog. A second click of a double click is not for what is behind it. */
export const closeOnce = () => ({ "aria-label": t("common.close"), "data-once": "" });
