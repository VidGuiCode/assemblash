/**
 * The lines that Studio draws over a page: rulers, grid, margins, trim, bleed
 * and guides.
 *
 * The lines exist in this page only. No switch here reaches the document, its
 * history, a preview or an export. The switches are a preference of this
 * browser, like the open panels.
 *
 * The rulers lie at the edges of the stage and follow the camera. The other
 * lines are in the canvas element, in parts of its size, so each zoom, pan
 * and page change moves them with the page.
 */

import { formatNumber } from "./i18n.js";
import { guideSpace, onPage, type Guide, type GuideAxis } from "./guides.js";
import { darkPaper, gridLines, gridSpan, rulerLines, rulerScale, safeMargins, shownBleed, type Sides, type Span } from "./measure.js";
import { pagePreference, savePagePreference } from "./preferences.js";

export interface OverlaySwitches {
  rulers: boolean;
  grid: boolean;
  margins: boolean;
  /** The trim line and the bleed line of a page with bleed. */
  bleed: boolean;
  /** The saved guides of the page. */
  guides: boolean;
  /** Not a line: whether a layer snaps to the lines and to other layers. */
  snap: boolean;
}
export type OverlayName = keyof OverlaySwitches;

const KEY = "assemblash-overlays-v1";
/** The page looks as before 1.17.4 until it has margins or bleed. */
const DEFAULTS: OverlaySwitches = { rulers: false, grid: false, margins: true, bleed: true, guides: true, snap: true };

function stored(): OverlaySwitches {
  try {
    const value: unknown = JSON.parse(pagePreference(KEY) ?? "{}");
    const kept = value && typeof value === "object" ? value as Record<string, unknown> : {};
    const read = (name: OverlayName): boolean => typeof kept[name] === "boolean" ? kept[name] : DEFAULTS[name];
    return { rulers: read("rulers"), grid: read("grid"), margins: read("margins"), bleed: read("bleed"), guides: read("guides"), snap: read("snap") };
  } catch {
    return DEFAULTS;
  }
}

let switches: OverlaySwitches | null = null;
const listeners = new Set<() => void>();

export function overlaySwitches(): OverlaySwitches {
  switches ??= stored();
  return switches;
}

export function toggleOverlay(name: OverlayName): void {
  const now = overlaySwitches();
  switches = { ...now, [name]: !now[name] };
  savePagePreference(KEY, JSON.stringify(switches));
  for (const listener of listeners) listener();
}

export function subscribeOverlays(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** The width of a ruler. `--ruler-size` in the style sheet is the same number. */
export const RULER_SIZE = 20;
/** The most that one digit of a ruler number takes, in CSS pixels. */
const DIGIT_WIDTH = 6;
const SVG = "http://www.w3.org/2000/svg";

/** Where the camera has the page, in CSS pixels from the corner of the stage viewport. */
export interface PageCamera {
  x: number;
  y: number;
  /** CSS pixels for each canvas pixel. */
  scale: number;
  /** The size of the stage viewport. */
  width: number;
  height: number;
}

/** One ruler: the page as a band, the lines as one path, and the numbers. */
class Ruler {
  private readonly svg = document.createElementNS(SVG, "svg");
  private readonly page = document.createElementNS(SVG, "rect");
  private readonly lines = document.createElementNS(SVG, "path");
  private readonly numbers: SVGTextElement[] = [];

  constructor(host: HTMLElement, private readonly vertical: boolean) {
    this.svg.setAttribute("class", `ruler ruler-${vertical ? "left" : "top"}`);
    this.page.setAttribute("class", "ruler-page");
    this.lines.setAttribute("class", "ruler-lines");
    this.svg.append(this.page, this.lines);
    host.append(this.svg);
  }

  draw(origin: number, scale: number, length: number, size: number): void {
    this.svg.style[this.vertical ? "height" : "width"] = `${length}px`;
    const from = Math.min(length, Math.max(0, origin));
    const to = Math.min(length, Math.max(0, origin + size * scale));
    this.page.setAttribute(this.vertical ? "y" : "x", String(from));
    this.page.setAttribute(this.vertical ? "height" : "width", String(to - from));
    this.page.setAttribute(this.vertical ? "width" : "height", String(RULER_SIZE));
    let path = "";
    let count = 0;
    for (const { value, at, major } of rulerLines(origin, length, scale)) {
      // The line is the pixel that starts at the position, like the page edge.
      const place = Math.round(at * 100) / 100 + 0.5;
      const start = major ? 0 : RULER_SIZE - 6;
      path += this.vertical ? `M${start} ${place}H${RULER_SIZE}` : `M${place} ${start}V${RULER_SIZE}`;
      if (!major) continue;
      const text = formatNumber(value);
      // A number that the corner or the end of the ruler cuts has only its line.
      if (place + 3 < RULER_SIZE || place + 3 + text.length * DIGIT_WIDTH > length) continue;
      const number = this.numbers[count] ?? this.addNumber();
      count += 1;
      if (number.textContent !== text) number.textContent = text;
      number.dataset["value"] = String(value);
      number.setAttribute("transform", this.vertical
        ? `translate(9 ${place + 3}) rotate(-90)`
        : `translate(${place + 3} 9)`);
    }
    this.lines.setAttribute("d", path);
    for (const unused of this.numbers.splice(count)) unused.remove();
  }

  private addNumber(): SVGTextElement {
    const number = document.createElementNS(SVG, "text");
    // The number is after its line: at the right of it, or below it.
    if (this.vertical) number.setAttribute("text-anchor", "end");
    this.svg.append(number);
    this.numbers.push(number);
    return number;
  }
}

/** Where a guide is, as a part of the page side. */
export function guidePlace(canvas: { width: number; height: number }, guide: { axis: GuideAxis; position: number }): string {
  return `${(guide.position / guideSpace(canvas, guide.axis)) * 100}%`;
}

interface PageCanvas { width: number; height: number; background?: unknown; margins?: Partial<Sides> | null; bleed?: Partial<Sides> | null }

/** Draws the overlays. The controller says where the page is, for each frame. */
export class PageOverlays {
  private readonly top: Ruler;
  private readonly left: Ruler;
  private readonly margins = document.createElement("div");
  private readonly trim = document.createElement("div");
  private readonly bleed = document.createElement("div");
  private readonly guides = document.createElement("div");
  private readonly grid = document.createElementNS(SVG, "svg");
  private readonly gridPath = document.createElementNS(SVG, "path");
  private shown: { canvas: PageCanvas; switches: OverlaySwitches } | null = null;
  private gridShown: { canvas: PageCanvas; major: number; x: Span; y: Span } | null = null;

  /** `rulers` lies over the stage viewport. `marks` is a child of the canvas element. */
  constructor(private readonly rulers: HTMLElement, private readonly marks: HTMLElement) {
    this.top = new Ruler(rulers, false);
    this.left = new Ruler(rulers, true);
    this.grid.setAttribute("class", "page-grid");
    this.grid.setAttribute("preserveAspectRatio", "none");
    this.gridPath.setAttribute("vector-effect", "non-scaling-stroke");
    this.grid.append(this.gridPath);
    this.margins.className = "page-line page-margins";
    this.trim.className = "page-line page-trim";
    this.bleed.className = "page-line page-bleed";
    this.guides.className = "page-guides";
    marks.append(this.grid, this.bleed, this.trim, this.margins, this.guides);
  }

  /** Draws the guides. `moving` is the line of a drag, in place of its guide. */
  drawGuides(canvas: PageCanvas, guides: readonly Guide[], moving: { axis: GuideAxis; position: number } | null): void {
    const line = (guide: { axis: GuideAxis; position: number }, active: boolean): HTMLElement => {
      const element = document.createElement("div");
      element.className = `page-guide page-guide-${guide.axis}${active ? " page-guide-moving" : ""}`;
      element.dataset["position"] = String(guide.position);
      element.style[guide.axis === "vertical" ? "left" : "top"] = guidePlace(canvas, guide);
      return element;
    };
    this.guides.hidden = !overlaySwitches().guides && !moving;
    this.guides.replaceChildren(
      ...(overlaySwitches().guides ? guides.filter((guide) => onPage(canvas, guide)).map((guide) => line(guide, false)) : []),
      ...(moving ? [line(moving, true)] : []));
  }

  draw(canvas: PageCanvas, camera: PageCamera): void {
    const now = overlaySwitches();
    this.rulers.hidden = !now.rulers;
    if (now.rulers) {
      this.top.draw(camera.x, camera.scale, camera.width, canvas.width);
      this.left.draw(camera.y, camera.scale, camera.height, canvas.height);
    }
    this.drawGrid(canvas, camera, now.grid);
    // These lines change with the page or a switch. The camera moves them with
    // the canvas element.
    if (this.shown?.canvas === canvas && this.shown.switches === now) return;
    this.shown = { canvas, switches: now };
    this.marks.dataset["paper"] = darkPaper(canvas.background) ? "dark" : "light";
    const margins = now.margins ? safeMargins(canvas) : null;
    const bleed = now.bleed ? shownBleed(canvas) : null;
    this.place(this.margins, canvas, margins, 1);
    this.place(this.trim, canvas, bleed && { top: 0, right: 0, bottom: 0, left: 0 }, 1);
    this.place(this.bleed, canvas, bleed, -1);
  }

  /** Draws the grid again when the step changes or the view leaves the part that has lines. */
  private drawGrid(canvas: PageCanvas, camera: PageCamera, on: boolean): void {
    const before = this.gridShown?.canvas === canvas ? this.gridShown : null;
    const x = on ? gridSpan(camera.x, camera.width, camera.scale, canvas.width, before?.x ?? null) : null;
    const y = on ? gridSpan(camera.y, camera.height, camera.scale, canvas.height, before?.y ?? null) : null;
    this.grid.toggleAttribute("hidden", !x || !y);
    if (!x || !y) return;
    const { major } = rulerScale(camera.scale);
    if (before?.x === x && before.y === y && before.major === major) return;
    this.gridShown = { canvas, major, x, y };
    const width = x.to - x.from;
    const height = y.to - y.from;
    this.grid.setAttribute("viewBox", `${x.from} ${y.from} ${width} ${height}`);
    this.grid.style.left = `${(x.from / canvas.width) * 100}%`;
    this.grid.style.top = `${(y.from / canvas.height) * 100}%`;
    this.grid.style.width = `${(width / canvas.width) * 100}%`;
    this.grid.style.height = `${(height / canvas.height) * 100}%`;
    this.grid.dataset["step"] = String(major);
    this.gridPath.setAttribute("d",
      gridLines(x, canvas.width, major).map((at) => `M${at} ${y.from}V${y.to}`).join("") +
      gridLines(y, canvas.height, major).map((at) => `M${x.from} ${at}H${x.to}`).join(""));
  }

  /** Places a box `sides` from the page edges: inwards with `way` 1, outwards with -1. */
  private place(box: HTMLElement, canvas: PageCanvas, sides: Sides | null, way: 1 | -1): void {
    box.hidden = !sides;
    if (!sides) return;
    const part = (value: number, size: number): string => `${(way * value / size) * 100}%`;
    box.style.inset = [part(sides.top, canvas.height), part(sides.right, canvas.width),
      part(sides.bottom, canvas.height), part(sides.left, canvas.width)].join(" ");
  }
}
