// Which clicks count when Studio changes what it offers below a press.
//
// The one rule: a click counts only when its press began after the last change
// of an offer, such as a dialog that opens, closes or shows something else. A
// click without a press, as from a screen reader, counts. The sign is the time
// of the press, and not what a dialog shows: two offers can look the same.
// `offers.ts` connects this to the page.

export interface PressEvent {
  type: string;
  /** When the person acted, on the clock of `now`. Not when the page gets the event. */
  timeStamp: number;
  isTrusted?: boolean;
  /** Of a pointer event, and of a click in most browsers. */
  pointerId?: number;
  pointerType?: string;
  isPrimary?: boolean;
  /** Of a click: 0 when no pointer made it. */
  detail?: number;
  /** Of a key event. */
  code?: string;
  key?: string;
  repeat?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
}

export interface PressClock {
  now(): number;
  /** Runs a function after the event that runs now. */
  later(run: () => void): void;
  /** Runs a function when the page shows its present state. It must always run. */
  shown(run: () => void): void;
}

/** How long a press that ended waits for its click, in milliseconds. */
const CLICK_WAIT = 1000;

interface Press { began: number; pointerType: string | undefined; ended: number | null }

export interface PressJudge {
  /** Gets each event in its order. `false`: this click or this repeated key does nothing. */
  counts(event: PressEvent): boolean;
  /** An offer opened, changed or closed. `own`: the person made a choice in it or closed it, and nothing else changed. */
  changed(own?: boolean): void;
  /** How many presses are kept. */
  readonly size: number;
}

export function judgePresses(clock: PressClock): PressJudge {
  const pointers = new Map<number, Press>();
  const keys = new Map<string, number>();
  let changedAt = -Infinity;
  /** The page does not show the last change yet, so no press can be for it. */
  let changing = false;
  let changes = 0;
  // The press that the event which runs now belongs to. A key makes its click
  // inside its own event, and a label makes a second click inside the first one.
  let acting: { began: number } | null = null;

  const act = (began: number, stays = false): void => {
    const mine = acting = { began };
    if (!stays) clock.later(() => { if (acting === mine) acting = null; });
  };
  const old = (began: number): boolean => changedAt !== -Infinity && (changing || began <= changedAt);
  const timeOf = ({ timeStamp }: PressEvent): number => {
    const now = clock.now();
    // Only a time that cannot be of this clock is replaced. An old one stays: a
    // page that stopped for a long time gets its presses late.
    return timeStamp > 0 && timeStamp <= now ? timeStamp : now;
  };
  /** The press of a click that has no number of its pointer. */
  const lastEnded = (at: number): Press | undefined => {
    let last: Press | undefined;
    for (const press of pointers.values()) {
      if (press.ended !== null && at - press.ended <= CLICK_WAIT && (!last || press.ended >= last.ended!)) last = press;
    }
    return last;
  };

  return {
    get size() { return pointers.size + keys.size; },
    changed(own = false) {
      const mine = ++changes;
      changedAt = clock.now();
      // The person knows an own choice before the page shows it. It does not end
      // the wait for a change that came from somewhere else.
      if (own && !changing) return;
      changing = true;
      clock.shown(() => {
        if (mine !== changes) return;
        changing = false;
        changedAt = clock.now();
      });
    },
    counts(event) {
      if (event.isTrusted === false) return true;
      const at = timeOf(event);
      const pointer = event.pointerId ?? -1;
      const key = event.code || event.key || "";
      switch (event.type) {
        case "pointerdown":
          acting = null;
          for (const [id, press] of pointers) {
            // A primary pointer goes down only when no other one of its type is down.
            const lost = press.ended === null && event.isPrimary === true && press.pointerType === event.pointerType;
            if (lost || (press.ended !== null && at - press.ended > CLICK_WAIT)) pointers.delete(id);
          }
          pointers.set(pointer, { began: at, pointerType: event.pointerType, ended: null });
          return true;
        case "pointerup": {
          const press = pointers.get(pointer);
          if (press) press.ended = at;
          return true;
        }
        case "pointercancel":
          pointers.delete(pointer);
          return true;
        case "blur":
          // The window gets no `keyup` of a key that is down now.
          keys.clear();
          acting = null;
          return true;
        case "keydown": {
          if (!event.repeat) keys.set(key, at);
          // A repeat of a press that nobody saw is older than each change.
          const began = keys.get(key) ?? -Infinity;
          // A browser can make the click of Enter in an event of its own.
          act(began, (event.key ?? event.code) === "Enter" && !event.ctrlKey && !event.metaKey);
          return !(event.repeat && old(began));
        }
        case "keyup":
          act(keys.get(key) ?? -Infinity);
          keys.delete(key);
          return true;
        case "click": {
          if ((event.detail ?? 0) > 0) {
            const press = event.pointerId === undefined ? lastEnded(at) : pointers.get(event.pointerId);
            // Without a press, no key that is still down has a part in it.
            if (press) act(press.began);
            else acting = null;
          }
          const mine = acting;
          // One key makes one click. A native dialog that the click opens can
          // take the `keyup`, so this does not wait for it.
          clock.later(() => { if (acting === mine) acting = null; });
          return mine === null || !old(mine.began);
        }
        default:
          return true;
      }
    },
  };
}
