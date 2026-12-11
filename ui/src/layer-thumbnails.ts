import * as api from "./api.js";

/** The long edge of a layer thumbnail, in image pixels. */
const LONG_EDGE = 56;
/** A document with more layers shows type icons only. */
export const THUMBNAIL_LAYER_LIMIT = 60;
/** The requests that can run at the same time. */
const CONCURRENT = 2;
/** The wait after the last document change before a request starts. */
const SETTLE_MS = 350;
/** The wait before the next try while a gesture runs. */
const GATE_RETRY_MS = 250;
const CACHE_LIMIT = 240;

/** What a thumbnail request needs from the open project. */
export interface ThumbnailSource {
  project: string;
  version: number;
  canvas: { width: number; height: number };
}

interface Job {
  key: string;
  url(): string | null;
  listeners: Set<(image: string | null) => void>;
  controller: AbortController | null;
}

const cache = new Map<string, string>();
const failed = new Set<string>();
const jobs = new Map<string, Job>();
const waiting: Job[] = [];
let active = 0;
let timer: ReturnType<typeof setTimeout> | null = null;
let notBefore = 0;
let gate: () => boolean = () => true;

/** Where the parents of a layer put it on the canvas. Null when that is not a plain shift. */
export type ThumbnailOffset = { x: number; y: number } | null;

/**
 * Text layers and groups keep their type icon: a small render tells less.
 * A hidden layer renders nothing, so it keeps its icon too.
 */
export function hasThumbnail(layer: api.Layer): boolean {
  return layer.visible !== false && (layer.type === "image" || layer.type === "svg" || layer.type === "shape");
}

/** Set the check that stops new requests, for example while a drag runs. */
export function setThumbnailGate(allowed: () => boolean): void {
  gate = allowed;
}

/**
 * The identity of one thumbnail. It changes only when the layer or the canvas
 * changes, so an edit to another layer starts no request for this one.
 */
export function thumbnailKey(layer: api.Layer, source: ThumbnailSource, offset: ThumbnailOffset): string {
  const shift = offset ? `${offset.x},${offset.y}` : "-";
  return `${source.project}\n${source.canvas.width}x${source.canvas.height}\n${shift}\n${JSON.stringify(layer)}`;
}

/**
 * The preview address of one layer.
 *
 * A layer without rotation gets the region of its box. A layer with rotation,
 * or in a group with rotation, gets the whole canvas.
 */
export function thumbnailUrl(layer: api.Layer, source: ThumbnailSource, offset: ThumbnailOffset): string {
  const { width: canvasWidth, height: canvasHeight } = source.canvas;
  const options = { only: [layer.id], encode: "fast" as const };
  const box = layer.transform;
  if (offset && box && !box.rotation && box.width >= 0 && box.height >= 0 && box.width + box.height > 0) {
    // A thin box grows to a sixth of its long side, so a line stays visible.
    const long = Math.max(box.width, box.height);
    const width = Math.max(box.width, long / 6, 1);
    const height = Math.max(box.height, long / 6, 1);
    const left = Math.max(0, offset.x + box.x - (width - box.width) / 2);
    const top = Math.max(0, offset.y + box.y - (height - box.height) / 2);
    const right = Math.min(canvasWidth, left + width);
    const bottom = Math.min(canvasHeight, top + height);
    if (right - left >= 1 && bottom - top >= 1) {
      const round = (value: number) => Math.round(value * 100) / 100;
      const region = { x: round(left), y: round(top), w: round(right - left), h: round(bottom - top) };
      const scale = Math.min(4, LONG_EDGE / Math.max(region.w, region.h));
      return api.pngUrl(source.project, source.version, Number(scale.toFixed(4)), { ...options, region });
    }
  }
  const scale = Math.min(1, LONG_EDGE / Math.max(canvasWidth, canvasHeight, 1));
  return api.pngUrl(source.project, source.version, Number(scale.toFixed(4)), options);
}

/** The loaded thumbnail of a key, when there is one. */
export function cachedThumbnail(key: string): string | null {
  return cache.get(key) ?? null;
}

/** Tell the loader that the document changed. Requests wait until edits stop. */
export function thumbnailsSettle(): void {
  notBefore = Date.now() + SETTLE_MS;
}

/** Drop every thumbnail and every request, for example when a project closes. */
export function clearThumbnails(): void {
  cache.clear();
  failed.clear();
  waiting.length = 0;
  for (const job of jobs.values()) job.controller?.abort();
  jobs.clear();
}

/**
 * Ask for one thumbnail. `done` gets a data URL, or null when the render
 * failed. The return value cancels the interest of this caller.
 */
export function requestThumbnail(key: string, url: () => string | null, done: (image: string | null) => void): () => void {
  if (failed.has(key)) {
    done(null);
    return () => {};
  }
  let job = jobs.get(key);
  if (!job) {
    job = { key, url, listeners: new Set(), controller: null };
    jobs.set(key, job);
    waiting.push(job);
  }
  job.url = url;
  job.listeners.add(done);
  const owner = job;
  schedule();
  return () => {
    owner.listeners.delete(done);
    if (owner.listeners.size > 0 || jobs.get(key) !== owner) return;
    // No row needs it: a request that did not start is dropped, and a request
    // that runs is cancelled.
    jobs.delete(key);
    const index = waiting.indexOf(owner);
    if (index >= 0) waiting.splice(index, 1);
    owner.controller?.abort();
  };
}

function schedule(delay = 0): void {
  if (timer !== null) return;
  timer = setTimeout(() => {
    timer = null;
    pump();
  }, Math.max(delay, notBefore - Date.now(), 0));
}

function pump(): void {
  if (waiting.length === 0) return;
  if (Date.now() < notBefore) { schedule(); return; }
  if (!gate()) { schedule(GATE_RETRY_MS); return; }
  while (active < CONCURRENT && waiting.length > 0) {
    const job = waiting.shift()!;
    void run(job);
  }
}

async function run(job: Job): Promise<void> {
  const url = job.url();
  if (url === null) { finish(job, null, false); return; }
  active += 1;
  job.controller = new AbortController();
  let image: string | null = null;
  let aborted = false;
  try {
    image = await dataUrl(await api.fetchBlob(url, job.controller.signal));
  } catch (error) {
    aborted = job.controller.signal.aborted || api.isAbort(error);
  }
  active -= 1;
  finish(job, image, aborted);
  schedule();
}

function finish(job: Job, image: string | null, aborted: boolean): void {
  if (jobs.get(job.key) !== job) return;
  jobs.delete(job.key);
  if (aborted) return;
  if (image === null) {
    failed.add(job.key);
  } else {
    cache.set(job.key, image);
    // The oldest entries go first: a Map keeps the order of insertion.
    for (const old of cache.keys()) {
      if (cache.size <= CACHE_LIMIT) break;
      cache.delete(old);
    }
  }
  if (failed.size > CACHE_LIMIT) failed.clear();
  for (const done of job.listeners) done(image);
}

/** A data URL needs no release, so a thumbnail leaves no blob behind. */
function dataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("the thumbnail was not read"));
    reader.readAsDataURL(blob);
  });
}
