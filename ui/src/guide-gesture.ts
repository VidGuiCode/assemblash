/**
 * The drag that makes, moves or removes one saved guide.
 *
 * The drag shows a line in this page only. The release makes one edit, and
 * with it one undo step. Escape, a lost pointer, another page and a window
 * that loses the focus end the drag and change nothing.
 */

import { draggedPosition, type Guide, type GuideAxis, type GuideEdit } from "./guides.js";

export interface GuideDrag<Target> {
  readonly target: Target;
  readonly axis: GuideAxis;
  /** The guide that moves. A new guide has none. */
  readonly guide: Guide | null;
  /** `null` while a release makes no guide, or removes the one that moves. */
  position: number | null;
  /** The pointer moved, so this is not a click. */
  moved: boolean;
  pointer: { x: number; y: number };
}

export interface GuideStage<Target> {
  /** The page that an edit that starts now belongs to. */
  target(): Target | null;
  isShown(target: Target): boolean;
  /** Where the page is in the window, and its size in canvas pixels. */
  page(axis: GuideAxis): { from: number; scale: number; size: number } | null;
  /** Whether the pointer is over the ruler that a guide of this axis comes from. */
  overRuler(axis: GuideAxis, x: number, y: number): boolean;
  /** Takes the pointer, so the drag goes on outside the page. */
  capture(pointerId: number, on: boolean): void;
  draw(drag: GuideDrag<Target> | null): void;
  commit(edit: GuideEdit, target: Target): void;
  /** A press on a guide without a move is for what is below it. */
  click(event: PointerEvent): void;
}

/** The distance that makes a press a drag, in CSS pixels. */
const DRAG_START = 3;

export class GuideGesture<Target> {
  private drag: GuideDrag<Target> | null = null;
  private pointerId = -1;
  /** The person saw that a release removes the guide. */
  private saidRemoval = false;
  private start = { x: 0, y: 0 };
  private listeners: AbortController | null = null;

  constructor(private readonly stage: GuideStage<Target>) {}

  get active(): boolean {
    return this.drag !== null;
  }

  begin(event: PointerEvent, axis: GuideAxis, guide: Guide | null): void {
    // A second button or finger during a drag starts nothing.
    if (this.drag || event.button !== 0 || !event.isPrimary) return;
    const target = this.stage.target();
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    this.pointerId = event.pointerId;
    this.start = { x: event.clientX, y: event.clientY };
    this.saidRemoval = false;
    this.drag = { target, axis, guide, position: guide?.position ?? null, moved: false, pointer: { ...this.start } };
    this.listeners = new AbortController();
    const options = { signal: this.listeners.signal };
    const mine = (run: (one: PointerEvent) => void) => (one: PointerEvent) => { if (one.pointerId === this.pointerId) run(one); };
    window.addEventListener("pointermove", mine((one) => this.place(one.clientX, one.clientY, true)), options);
    window.addEventListener("pointerup", mine((one) => this.release(one)), options);
    window.addEventListener("pointercancel", mine(() => this.cancel()), options);
    window.addEventListener("lostpointercapture", mine(() => this.cancel()), { ...options, capture: true });
    window.addEventListener("blur", () => this.cancel(), options);
    this.stage.capture(event.pointerId, true);
  }

  /** Ends the drag and changes nothing. */
  cancel(): void {
    if (this.end()) this.stage.draw(null);
  }

  /** A document came to the page, or the page went. */
  pageChanged(): void {
    if (this.drag && !this.stage.isShown(this.drag.target)) this.cancel();
  }

  /** The page moved below the pointer, or got another size. */
  viewChanged(): void {
    if (this.drag?.moved) this.place(this.drag.pointer.x, this.drag.pointer.y, true);
  }

  private end(): GuideDrag<Target> | null {
    const drag = this.drag;
    this.drag = null;
    this.listeners?.abort();
    this.listeners = null;
    if (drag) this.stage.capture(this.pointerId, false);
    return drag;
  }

  private place(x: number, y: number, show: boolean): void {
    const drag = this.drag;
    if (!drag) return;
    if (!this.stage.isShown(drag.target)) return this.cancel();
    if (!drag.moved && Math.hypot(x - this.start.x, y - this.start.y) <= DRAG_START) return;
    const page = this.stage.page(drag.axis);
    // With no page to measure on, a release must not look like a removal.
    if (!page) return this.cancel();
    drag.moved = true;
    drag.pointer = { x, y };
    drag.position = this.stage.overRuler(drag.axis, x, y) ? null
      : draggedPosition(drag.axis === "vertical" ? x : y, page.from, page.scale, page.size);
    if (!show) return;
    this.saidRemoval = drag.position === null;
    this.stage.draw(drag);
  }

  private release(event: PointerEvent): void {
    this.place(event.clientX, event.clientY, false);
    const drag = this.end();
    if (!drag) return;
    if (!drag.moved) {
      this.stage.draw(null);
      if (drag.guide) this.stage.click(event);
      return;
    }
    const { guide, position } = drag;
    const edit: GuideEdit | null = !guide
      ? position === null ? null : { kind: "add", axis: drag.axis, position }
      : position === null ? this.saidRemoval ? { kind: "remove", guide } : null
        : position === guide.position ? null : { kind: "move", guide, position };
    // The edit draws its own result first, so the line does not jump back.
    if (edit) this.stage.commit(edit, drag.target);
    this.stage.draw(null);
  }
}
