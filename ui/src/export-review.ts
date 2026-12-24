/**
 * The review of an export (1.17.9): what the export would warn about or
 * refuse, before a person exports.
 *
 * This module has the rules. It makes no request and knows no control. The
 * engine answers in the order of the export, and the list keeps this order.
 */

import type { ExportOptions, ExportReview, PageReview, ReviewRefusal } from "./api.js";
import type { ExportPages } from "./export-pages.js";
import { formatNumber, t, type MessageKey } from "./i18n.js";
import { pageRefusal, refusalMessage } from "./refusals.js";

/**
 * Names the choice that a review is for. The file name, the JPEG quality and
 * the page size change no entry, so they are not a part of it.
 */
export function reviewKey(project: string, scale: number, options: ExportOptions): string {
  const { quality: _quality, pageSize: _pageSize, ...rest } = options;
  return JSON.stringify([project, scale, rest]);
}

/**
 * Whether a review and the page list name the same content. Only the list of
 * the project in the dialog is known, also when the review is of a page set.
 */
export function sameContent(review: ExportReview, project: string, list: ExportPages | null): boolean {
  return review.pages.every((page) => {
    if (page.project !== project) return true;
    const now = list?.pages.find((one) => one.id === page.pageId);
    return !now || now.revision === null || now.revision === page.revision;
  });
}

/** One entry of the list. */
export interface ReviewRow {
  /** The same entry of a later review has the same key. */
  key: string;
  code: string;
  /** Whether the export stops here. */
  refused: boolean;
  /** `null` for a refusal of all pages together. */
  page: PageReview | null;
  layerId: string | null;
  text: string;
  /** The text of the engine, for a sentence that does not say all. */
  engine: string | null;
}

/** What the button of an entry does. */
export type RowAction = "layer" | "canvas" | "page" | "other" | null;

export function rowAction(row: ReviewRow, project: string): RowAction {
  if (!row.page) return null;
  if (row.page.project !== project) return "other";
  if (row.layerId) return "layer";
  return row.code === "marginsLeaveNoSafeArea" ? "canvas" : "page";
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

/** A number of the engine comes as the text that its message has. */
function numberText(value: unknown): string {
  const number = typeof value === "string" && value !== "" ? Number(value) : typeof value === "number" ? value : NaN;
  return Number.isFinite(number) ? formatNumber(number) : "?";
}

/** A height that is sufficient, without the fraction of the engine. */
function heightText(value: unknown): string {
  const number = Number(value);
  return numberText(Number.isFinite(number) ? Math.ceil(Number(number.toFixed(3))) : value);
}

function named(name: unknown): string {
  return typeof name === "string" && name !== "" ? t("review.layer", { name }) : t("review.layerWithoutName");
}

const SIDES: Readonly<Record<string, MessageKey>> = {
  top: "review.top", right: "review.right", bottom: "review.bottom", left: "review.left",
};

const EFFECTS: Readonly<Record<string, MessageKey>> = {
  brightness: "effects.brightness", contrast: "effects.contrast", saturation: "effects.saturation",
  hueRotate: "effects.hueRotate", invert: "effects.invert", blur: "effects.blur", grain: "effects.grain",
  dropShadow: "effects.dropShadow", svgFilter: "review.svgFilter",
};

function wordsOf(value: unknown, words: Readonly<Record<string, MessageKey>>): string {
  const list = Array.isArray(value) ? value : [];
  return list.map((one) => { const key = words[String(one)]; return key ? t(key) : String(one); }).join(", ") || "?";
}

/** The sentence of a warning, or the text of the engine for a code that is not known. */
function warningText(code: string, layerName: unknown, message: string, values: unknown): { text: string; engine: string | null } {
  const details = record(values);
  const layer = named(layerName);
  const say = (text: string) => ({ text, engine: null });
  switch (code) {
    case "contentOutsideMargins":
      return say(t("review.contentOutsideMargins", { layer, sides: wordsOf(details["sides"], SIDES) }));
    case "contentInsideBleed":
      return say(t("review.contentInsideBleed", { layer, sides: wordsOf(details["sides"], SIDES) }));
    case "marginsLeaveNoSafeArea": {
      const axis = (value: unknown, key: MessageKey) => value === undefined ? [] : [t(key, {
        margins: numberText(record(value)["margins"]), canvas: numberText(record(value)["canvas"]),
      })];
      return say([t("review.marginsLeaveNoSafeArea"), ...axis(details["across"], "review.marginsAcross"),
        ...axis(details["down"], "review.marginsDown")].join(" "));
    }
    case "textMissingGlyph":
      return say(t("review.textMissingGlyph", {
        layer, family: String(details["family"] ?? "?"), character: String(details["character"] ?? "?"),
        code: String(details["codePoint"] ?? "?"),
      }));
    case "wordBrokenMidWord":
      return say(t("review.wordBrokenMidWord", { layer, width: numberText(details["width"]) }));
    case "textOverflowsBox":
      return say(t("review.textOverflowsBox", {
        layer, needed: heightText(details["needed"]), height: numberText(details["height"]),
      }));
    case "textCoveredByLayer":
      return say(t("review.textCoveredByLayer", {
        layer, above: named(details["coveredByName"]), percent: numberText(details["percent"]),
      }));
    case "assetBelowTargetResolution":
      return say(t("review.assetBelowTargetResolution", {
        layer,
        source: `${numberText(details["sourceWidth"])} × ${numberText(details["sourceHeight"])}`,
        output: `${numberText(details["outputWidth"])} × ${numberText(details["outputHeight"])}`,
      }));
    case "pdfVectorFallback":
      return say(t("review.pdfVectorFallback", { layer, effects: wordsOf(details["effects"], EFFECTS) }));
    case "cannotMeasureText":
      return { text: t("review.cannotMeasureText", { layer }), engine: message };
    default:
      return say(message);
  }
}

/** The entries of a review, in the order of the export. */
export function reviewRows(review: ExportReview): ReviewRow[] {
  const rows: ReviewRow[] = [];
  const seen = new Map<string, number>();
  const add = (row: Omit<ReviewRow, "key">) => {
    const same = JSON.stringify([row.page?.project, row.page?.pageId, row.code, row.layerId]);
    const before = seen.get(same) ?? 0;
    seen.set(same, before + 1);
    rows.push({ key: `${same}${before}`, ...row });
  };
  const refuse = (refusal: ReviewRefusal, page: PageReview | null, text: string, engine: string | null) => add({
    code: refusal.code, refused: true, page, layerId: refusal.layerId ?? null, engine,
    text: refusal.layerId ? t("review.refusedLayer", { layer: named(refusal.layerName), text }) : text,
  });
  if (review.refusal) {
    const known = refusalMessage(review.refusal);
    refuse(review.refusal, null, known ?? review.refusal.message, null);
  }
  for (const page of review.pages) {
    if (page.refusal) {
      const { text, engine } = pageRefusal(page.refusal);
      refuse(page.refusal, page, text, engine);
    }
    for (const warning of page.warnings) {
      add({
        code: warning.code, refused: false, page, layerId: warning.layerId ?? null,
        ...warningText(warning.code, warning.layerName, warning.message, warning.details),
      });
    }
  }
  return rows;
}

/** How long a hint waits for the next one, in milliseconds. */
export const QUIET = 500;
/** The longest wait of the first hint. */
export const LONGEST_WAIT = 3000;

interface Clock {
  now(): number;
  start(run: () => void, wait: number): unknown;
  stop(timer: unknown): void;
}

const browserClock: Clock = {
  now: () => performance.now(),
  start: (run, wait) => setTimeout(run, wait),
  stop: (timer) => clearTimeout(timer as ReturnType<typeof setTimeout>),
};

/**
 * Runs a job again when there is a reason, one at a time.
 *
 * An act of the person starts it at once, or directly after the job that runs.
 * A hint about a change of another client waits for quiet, so an agent that
 * edits without a stop does not keep the server busy: after a job, a hint
 * waits at least as long as the job took.
 */
export class Repeater {
  private running = false;
  private due: number | null = null;
  private firstHint: number | null = null;
  private notBefore = 0;
  private timer: unknown = null;

  constructor(private readonly job: () => Promise<void>, private readonly clock: Clock = browserClock) {}

  get active(): boolean {
    return this.running;
  }

  /** The person asked. */
  now(): void {
    this.due = this.clock.now();
    this.firstHint = null;
    this.plan();
  }

  /** Something can have changed. */
  hint(quiet = QUIET): void {
    const now = this.clock.now();
    if (this.due !== null && this.firstHint === null) return;
    this.firstHint ??= now;
    this.due = Math.max(this.notBefore, Math.min(now + quiet, this.firstHint + LONGEST_WAIT));
    this.plan();
  }

  /** Forgets each reason. A job that runs goes to its end. */
  cancel(): void {
    this.due = null;
    this.firstHint = null;
    this.plan();
  }

  private plan(): void {
    if (this.timer !== null) this.clock.stop(this.timer);
    this.timer = null;
    if (this.due === null || this.running) return;
    const wait = this.due - this.clock.now();
    if (wait > 0) this.timer = this.clock.start(() => { this.timer = null; void this.run(); }, wait);
    else void this.run();
  }

  private async run(): Promise<void> {
    this.running = true;
    this.due = null;
    this.firstHint = null;
    const started = this.clock.now();
    try {
      await this.job();
    } catch {
      // The job tells the person about its errors.
    }
    const ended = this.clock.now();
    this.notBefore = ended + (ended - started);
    this.running = false;
    // A hint that came during the job did not know this pause.
    if (this.due !== null && this.firstHint !== null) this.due = Math.max(this.due, this.notBefore);
    this.plan();
  }
}
