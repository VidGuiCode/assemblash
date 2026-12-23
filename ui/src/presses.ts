// Which clicks a dialog accepts when its content can change below a press.
//
// The one rule: a press can confirm or choose only what the dialog showed when
// exactly this press began. Each pointer and each key has its own press. A
// click without a press, as from a screen reader, is judged by what shows now.

export interface PressEvent {
  type: string;
  /** Of a pointer event, and of a click in most browsers. -1 when no pointer made the click. */
  pointerId?: number;
  /** Of a click: 0 when no pointer made it. */
  detail?: number;
  /** Of a key event. */
  code?: string;
  key?: string;
  repeat?: boolean;
}

/** What a dialog shows: a key of the drawing, or `null` when it is closed. */
export type Drawing = string | null;

/**
 * Gets each pointer event, key event and click in their order, with the drawing
 * that shows at that moment. The answer says whether a click counts; it is
 * `true` for each other event. `later` runs a function after the event that
 * runs now.
 */
export function judgePresses(later: (run: () => void) => void): (event: PressEvent, shows: Drawing) => boolean {
  const pointers = new Map<number, Drawing>();
  const keys = new Map<string, Drawing>();
  let lastPointer: Drawing | undefined;
  // What the event that runs now belongs to. A key makes its click inside its
  // own event, and a label makes a second click inside the first one.
  let acting: { began: Drawing } | null = null;
  const act = (began: Drawing): void => {
    const mine = acting = { began };
    later(() => { if (acting === mine) acting = null; });
  };
  return (event, shows) => {
    const pointer = event.pointerId;
    const key = event.code || event.key || "";
    switch (event.type) {
      case "pointerdown":
        acting = null;
        pointers.set(pointer ?? -1, shows);
        lastPointer = shows;
        return true;
      case "pointercancel":
        pointers.delete(pointer ?? -1);
        return true;
      case "keydown":
        // A repeat belongs to the press before it, also when nobody saw that one.
        if (!event.repeat) keys.set(key, shows);
        act(keys.get(key) ?? null);
        return true;
      case "keyup":
        act(keys.get(key) ?? null);
        keys.delete(key);
        return true;
      case "click": {
        const byPointer = pointer === undefined ? (event.detail ?? 0) > 0 : pointer >= 0;
        if (byPointer) {
          const began = pointer === undefined ? lastPointer : pointers.get(pointer);
          // A pointer that nobody saw go down has no drawing that it can confirm.
          act(began ?? null);
        }
        return acting ? acting.began !== null && acting.began === shows : true;
      }
      default:
        return true;
    }
  };
}
