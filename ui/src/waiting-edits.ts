/**
 * Whether an own edit is not saved yet.
 *
 * A field sends only what the person changed. An input that leaves the text
 * the same changes nothing, except while an edit waits: the field can show an
 * older value then, and the person gives this value as the last word. Without
 * a waiting edit, the field shows what the page has.
 */
let waiting: () => boolean = () => false;

export function tellWaitingEdits(answer: () => boolean): void { waiting = answer; }

export function editWaits(): boolean { return waiting(); }
