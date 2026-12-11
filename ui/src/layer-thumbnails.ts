import * as api from "./api.js";

/** The long edge of a layer thumbnail, in image pixels. */
const LONG_EDGE = 56;
/** A document with more layers shows type icons only. */
export const THUMBNAIL_LAYER_LIMIT = 60;
/** The requests that can run at the same time. */
const CONCURRENT = 2;
/** The wait after the last document change before a request starts. */
const SETTLE_MS = 350;
/** The wait before the next try while a gesture or an operation runs. */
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
  project: string;
  url(): string | null;
  listeners: Set<(image: string | null) => void>;
  /** True after the one new try that a failed request gets. */
  retried: boolean;
}

const cache = new Map<string, { project: string; image: string }>();
/** The keys that the engine refused, with their project. */
const failed = new Map<string, string>();
const jobs = new Map<string, Job>();
const waiting: Job[] = [];
/** The requests that the engine has not answered, with their project. */
const running = new Set<{ project: string; done: Promise<void> }>();
/** The projects that get no request, because they close or are closed. */
const released = new Set<string>();
let active = 0;
let timer: ReturnType<typeof setTimeout> | null = null;
let notBefore = 0;
/** A number for each document state. A change during a request makes its result unsafe. */
let generation = 0;
let gate: () => boolean = () => true;
let busy: () => boolean = () => false;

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
 * Set the check that tells if an operation is on its way to the engine.
 * No request starts during that time, and a result that arrives during that
 * time is not kept.
 */
export function setThumbnailBusy(check: () => boolean): void {
  busy = check;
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
  return cache.get(key)?.image ?? null;
}

/** Tell the loader that the document changed. Requests wait until edits stop. */
export function thumbnailsSettle(): void {
  notBefore = Date.now() + SETTLE_MS;
  generation += 1;
}

/**
 * Drop the thumbnails and the waiting requests of every project but `keep`.
 * A request that runs continues, and its result is dropped.
 */
export function clearThumbnails(keep: string | null = null): void {
  for (const [key, entry] of cache) if (entry.project !== keep) cache.delete(key);
  for (const [key, project] of failed) if (project !== keep) failed.delete(key);
  for (const [key, job] of jobs) if (job.project !== keep) jobs.delete(key);
  for (let index = waiting.length - 1; index >= 0; index -= 1) {
    if (waiting[index]!.project !== keep) waiting.splice(index, 1);
  }
}

/**
 * Stop the thumbnails of one project before the project closes.
 *
 * The preview route opens the project on the server and takes its lock. Thus
 * no request for the project starts after this call. The promise resolves when
 * the engine has answered each request that was on its way. A request that
 * started is not cancelled: the engine completes a render that it started.
 */
export async function releaseThumbnails(project: string): Promise<void> {
  released.add(project);
  for (const [key, entry] of cache) if (entry.project === project) cache.delete(key);
  for (const [key, owner] of failed) if (owner === project) failed.delete(key);
  for (let index = waiting.length - 1; index >= 0; index -= 1) {
    if (waiting[index]!.project === project) waiting.splice(index, 1);
  }
  for (const [key, job] of jobs) {
    if (job.project !== project) continue;
    jobs.delete(key);
    for (const done of job.listeners) done(null);
  }
  await Promise.all([...running].filter((one) => one.project === project).map((one) => one.done));
}

/** Let the thumbnails of a project load again, when the project opens. */
export function allowThumbnails(project: string): void {
  released.delete(project);
}

/**
 * Ask for one thumbnail. `done` gets a data URL, or null when there is no
 * render. The return value cancels the interest of this caller.
 */
export function requestThumbnail(
  project: string,
  key: string,
  url: () => string | null,
  done: (image: string | null) => void,
): () => void {
  if (released.has(project) || failed.has(key)) {
    done(null);
    return () => {};
  }
  let job = jobs.get(key);
  if (!job) {
    job = { key, project, url, listeners: new Set(), retried: false };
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
    // No caller needs it: a request that did not start is dropped, and the
    // result of a request that runs is dropped.
    jobs.delete(key);
    const index = waiting.indexOf(owner);
    if (index >= 0) waiting.splice(index, 1);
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
  if (!gate() || busy()) { schedule(GATE_RETRY_MS); return; }
  while (active < CONCURRENT && waiting.length > 0) {
    const job = waiting.shift()!;
    void run(job);
  }
}

/** Put a request back in the line for a new try. */
function again(job: Job): void {
  waiting.push(job);
  schedule(GATE_RETRY_MS);
}

function deliver(job: Job, image: string | null): void {
  jobs.delete(job.key);
  for (const done of job.listeners) done(image);
}

async function run(job: Job): Promise<void> {
  const url = released.has(job.project) ? null : job.url();
  if (url === null) {
    if (jobs.get(job.key) === job) deliver(job, null);
    return;
  }
  active += 1;
  const started = generation;
  let image: string | null = null;
  let refused = false;
  const done = (async () => {
    try {
      image = await dataUrl(await api.fetchBlob(url));
    } catch (error) {
      // A refusal of the engine has a 4xx status and does not change on a new
      // try. A network failure or a 5xx status can go away.
      const status = error instanceof api.ApiError ? error.status : null;
      refused = status !== null && status >= 400 && status < 500;
    }
  })();
  const entry = { project: job.project, done };
  running.add(entry);
  await done;
  running.delete(entry);
  active -= 1;
  schedule();
  if (jobs.get(job.key) !== job) return;
  if (image !== null) {
    // The engine renders the document that it has at that time. The key is
    // the layer as the page knew it at the start. If the document changed, or
    // an operation is on its way, the two can differ: the result is not kept.
    if (generation !== started || busy()) { again(job); return; }
    cache.set(job.key, { project: job.project, image });
    // The oldest entries go first: a Map keeps the order of insertion.
    for (const old of cache.keys()) {
      if (cache.size <= CACHE_LIMIT) break;
      cache.delete(old);
    }
    deliver(job, image);
  } else if (refused) {
    failed.set(job.key, job.project);
    if (failed.size > CACHE_LIMIT) failed.clear();
    deliver(job, null);
  } else if (!job.retried) {
    job.retried = true;
    again(job);
  } else {
    // The key is not recorded: a later request for it tries again.
    deliver(job, null);
  }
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
