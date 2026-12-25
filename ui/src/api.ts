// The one way this interface talks to the engine.
//
// Every mutation goes through `POST /api/projects/{id}/operations` with an
// Operation — the same value the CLI builds and the MCP server sends. The UI
// has no second idea of what a document is, and no code path that edits one
// locally and syncs later (PRD §7.2).

import type { Asset, BackgroundImage, Color, Document, ImageFit, Slot } from "../../schema/document.js";
import type { Operation } from "../../schema/operation.js";
import type { ServerEvent } from "../../schema/event.js";
import { readings } from "./steps.js";
import { goToLogin } from "./token.js";

export type { Asset, BackgroundImage, Color, Document, ImageFit, Operation, Slot };

/** A layer, as the document model defines it.
 *
 * `layers` has a default in the schema, so the generated type makes it
 * optional. Unwrapping it here means the rest of the interface can say
 * `Layer` and mean it. */
export type Layer = NonNullable<Document["layers"]>[number];

/** The layers of a document, with the schema's default applied. */
export function layersOf(document: Document): readonly Layer[] {
  return document.layers ?? [];
}

/** A document's version, with the schema's default applied. */
export function versionOf(document: Document): number {
  return document.version ?? 0;
}

/** One project in the workspace listing. */
export interface ProjectSummary {
  id: string;
  name?: string | null;
  documentId: string;
  version: number;
  layers: number;
  /** Gallery fields are absent on older servers and single-project summaries. */
  width?: number;
  height?: number;
  modifiedMs?: number | null;
  isTemplate?: boolean;
  /**
   * Present only on the first summary fetched after the server automatically
   * cleared a stale lock on this project — the process that held it was
   * gone, so nobody had to recover it by hand. The server drains this on
   * read, so a second fetch never sees it again for the same reclaim.
   */
  reclaimedLock?: { pid: number; host: string; at: number };
}

/** What an operation did. */
export interface OperationResult {
  version: number;
  dryRun: boolean;
  /** The page the write or the undo step changed, in a project with several pages. */
  pageId?: string;
  transaction?: string;
  created?: string[];
  changed?: string[];
  removed?: string[];
  /**
   * The document as the write left it, when the request asked with
   * `includeDocument`. The same value `getDocument` serves; absent
   * otherwise, so a client that never asks sees no change in shape.
   */
  document?: Document;
  /** The revision of `document`. */
  revision?: string;
}

/** The revision that each document had when the server gave it. */
const revisions = new WeakMap<Document, string>();

/**
 * The revision of a document from the server. A version number comes back
 * after an undo and a new edit, with other content. A revision does not.
 */
export function revisionOf(document: Document): string | null {
  return revisions.get(document) ?? null;
}

/** Says which revision a document has: one from the server, or a copy of one. */
export function noteRevision(document: Document | undefined, revision: string | null | undefined): void {
  if (document && revision) revisions.set(document, revision);
}

export type OperationBatchCommand = Operation | {
  op: "insertLayerTree";
  sourceProject: string;
  layers: Layer[];
  position?: { at: "root"; index?: number } | { at: "in"; parent: string; index?: number };
  offsetX?: number;
  offsetY?: number;
};

export interface OperationBatchResult extends Omit<OperationResult, "dryRun" | "transaction"> {
  transactionId: string;
}

/** One entry of a project's journal. */
export interface HistoryEntry {
  transaction: string;
  position: number;
  actor: { kind: string; detail?: string | null };
  recordedAt?: number | null;
  kind: string;
  operation?: { op: string };
  outcome?: { created?: string[]; changed?: string[]; removed?: string[] };
}

export interface HistoryResponse {
  position: number;
  head: number;
  /** Total entry count before the tail limit. Absent on older servers. */
  sequence?: number;
  entries: HistoryEntry[];
}

/** The engine's answer when something is refused. */
export class ApiError extends Error {
  readonly code: string;
  readonly details: unknown;
  /** The HTTP status of the answer, when the caller recorded it. */
  readonly status: number | null;

  constructor(code: string, message: string, details: unknown, status: number | null = null) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.details = details;
    this.status = status;
  }
}

/** The connection was cut before the answer. The server can have made the change. */
export class ConnectionError extends Error {
  /** The page was read after that, so it shows what the server has. */
  pageRead = false;
}

/** `fetch`, with a cut connection as an error of its own. */
async function reach(path: string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(path, init);
  } catch (error) {
    if (isAbort(error)) throw error;
    throw new ConnectionError(error instanceof Error ? error.message : String(error));
  }
}

/** A step that undo takes back next, or that redo brings back next. */
export interface StepInfo {
  /** Undo and redo take this name, so they take this step or none. */
  transaction: string;
  /** The operation, `batch`, or a change of the page list. */
  operation?: string;
  /** The label of a batch. */
  label?: string;
  /** Absent for a change of the page list. */
  pageId?: string;
  actor: { kind: string; detail?: string };
  /** The id that the client gave the request of the change. */
  request?: string;
}

/** The steps that an answer names. `null`: there is none. Absent before 1.17.7. */
export interface StepState {
  undoStep?: StepInfo | null;
  redoStep?: StepInfo | null;
}

/** Hears what became of each own change of a project, before anything else happens. */
export interface WriteWatch {
  wrote(project: string, transaction: string): void;
  took(project: string, direction: "undo" | "redo", transaction: string, state: StepState): void;
  /** No answer came, or none that says whether the change was saved. */
  lostWrite(project: string, request: string): void;
  /** The ids of the writes without an answer that are not found yet. */
  looksFor(project: string): string[];
  lostStep(project: string, direction: "undo" | "redo", transaction: string): void;
}
let watch: WriteWatch | null = null;
export function watchWrites(next: WriteWatch): void {
  watch = next;
}

/** Whether a failed write can be on the server all the same. */
function writeIsLost(error: unknown): boolean {
  return !isRefusal(error) || isUncertain(error);
}

/** A refusal that says: the change may be on the server. */
export function isUncertain(error: unknown): boolean {
  return error instanceof ApiError && ["saveUncertain", "requestRepeated"].includes(error.code);
}

/**
 * Names the lost writes, and the server says which step one of them made. It
 * shows an id to no other client, so no other client can send it again.
 */
function findLost(project: string, ids = readings(watch?.looksFor(project) ?? [])[0] ?? []): Record<string, string> {
  return ids.length ? { "x-assemblash-find": ids.join(",") } : {};
}

let requestCount = 0;
/** An id of this page for a request. No other page of Studio makes the same. */
const pageRequestId = Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) => byte.toString(16).padStart(2, "0")).join("");

/**
 * A new id for a write. When a connection breaks, the browser can send a write
 * again by itself: the server knows the id and gives the first answer again.
 */
function newRequestId(): string {
  return `${pageRequestId}-${++requestCount}`;
}

/**
 * One change of a project that becomes an undo step. The id of the request
 * finds the step again when the answer does not arrive.
 */
async function write<T extends object>(project: string, path: string, method: "POST" | "PUT", body: unknown): Promise<T> {
  const id = newRequestId();
  let result: T;
  try {
    result = await request<T>(`/api/projects/${encodeURIComponent(project)}/${path}`, {
      method,
      headers: { "content-type": "application/json", "x-assemblash-request": id },
      body: JSON.stringify(body),
    });
  } catch (error) {
    if (writeIsLost(error)) watch?.lostWrite(project, id);
    throw error;
  }
  const { transaction, transactionId } = result as { transaction?: string; transactionId?: string };
  const saved = transaction ?? transactionId;
  if (saved) watch?.wrote(project, saved);
  return result;
}

async function request<T>(path: string, init?: RequestInit, answered?: (response: Response) => void): Promise<T> {
  const response = await reach(path, init);
  if (response.status === 401) {
    // The session cookie is missing or the server token changed. Asking again is the only thing that helps, and continuing would
    // leave every control broken with no explanation.
    goToLogin();
    throw new ApiError("unauthorized", "this server needs an access token", null);
  }
  if (!response.ok) {
    // Every failure comes back in one envelope with a stable code, so this is
    // the only place that has to know what a refusal looks like.
    let code = `http${response.status}`;
    let message = response.statusText;
    let details: unknown = null;
    try {
      const body = await response.json();
      if (body?.error) {
        code = body.error.code ?? code;
        message = body.error.message ?? message;
        details = body.error.details ?? null;
      }
    } catch {
      // A response that is not the envelope is still a failure; keep the
      // status as the code rather than inventing one.
    }
    throw new ApiError(code, message, details, response.status);
  }
  answered?.(response);
  if (response.status === 204) {
    return undefined as T;
  }
  try {
    return (await response.json()) as T;
  } catch (error) {
    if (isAbort(error)) throw error;
    // The answer started and was cut.
    throw new ConnectionError(error instanceof Error ? error.message : String(error));
  }
}

/**
 * The workspace's projects, optionally filtered.
 *
 * The filtering happens in the engine, against its cache, because a workspace
 * of two hundred projects should not have to be sent to the page in full for
 * the page to look through it.
 */
export async function listProjects(query = "", limit = 200): Promise<ProjectSummary[]> {
  return (await listProjectsWithUnreadable(query, limit)).projects;
}

/** A project this build cannot read, with the reason. */
export interface UnreadableProject {
  id: string;
  reason: string;
}

/**
 * The workspace's projects, and the projects this build cannot read.
 *
 * An older server sends no `unreadable` field; the list is then empty.
 */
export async function listProjectsWithUnreadable(
  query = "",
  limit = 200,
  options: { sort?: "modified" | "name"; templatesOnly?: boolean; signal?: AbortSignal } = {},
): Promise<{ projects: ProjectSummary[]; unreadable: UnreadableProject[] }> {
  const parameters = new URLSearchParams({ limit: String(limit) });
  if (query) parameters.set("query", query);
  if (options.sort) parameters.set("sort", options.sort);
  if (options.templatesOnly) parameters.set("templatesOnly", "true");
  const body = await request<{ projects: ProjectSummary[]; unreadable?: UnreadableProject[] }>(
    `/api/projects?${parameters.toString()}`,
    options.signal ? { signal: options.signal } : undefined,
  );
  return { projects: body.projects, unreadable: body.unreadable ?? [] };
}

/** The most recently modified projects, newest first. */
export async function recentProjects(limit = 8): Promise<ProjectSummary[]> {
  const body = await request<{ projects: ProjectSummary[] }>(
    `/api/projects/recent?limit=${limit}`,
  );
  return body.projects;
}

/** One project's summary, fetched fresh by id. */
export async function projectSummary(project: string): Promise<ProjectSummary> {
  return request<ProjectSummary>(`/api/projects/${encodeURIComponent(project)}`);
}

/** Where a project's small preview lives. Cached by the engine, not the page. */
export function thumbnailUrl(project: string): string {
  return `/api/projects/${encodeURIComponent(project)}/thumbnail.png`;
}

/** Older servers silently ignore the view parameter and acquire a writer lock. */
export function galleryThumbnailUrl(project: ProjectSummary): string | null {
  if (project.isTemplate === undefined || project.width === undefined || project.height === undefined) return null;
  return `${thumbnailUrl(project.id)}?view=gallery`;
}

export async function createProject(
  id: string,
  width: number,
  height: number,
  background: string | null,
  name: string | null,
): Promise<ProjectSummary> {
  return request<ProjectSummary>("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id, width, height, background, name }),
  });
}

/**
 * Renames a project.
 *
 * The project id is the directory name, so this renames the directory: the
 * project comes back under a new id, and anything that held it open addresses
 * it by the new id from now on.
 */
export async function renameProject(project: string, name: string): Promise<{ project: string }> {
  return request<{ project: string }>(
    `/api/projects/${encodeURIComponent(project)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name }),
    },
  );
}

/**
 * Makes a new project `id` as a copy of `project`: the same layers, slots,
 * assets and canvas, with fresh ids and an empty history. Answers the new
 * project's summary. A taken id is refused with `projectExists`. The document
 * of the copy gets the name `id` too, as in a new project.
 */
export async function duplicateProject(project: string, id: string): Promise<ProjectSummary> {
  return request<ProjectSummary>(
    `/api/projects/${encodeURIComponent(project)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, name: id }),
    },
  );
}

/**
 * Deletes a project, with its directory, document, history, and assets.
 *
 * The server closes a project this process holds open on the way in, and
 * refuses one another process still holds with `projectLocked`.
 */
export async function deleteProject(project: string): Promise<{ project: string }> {
  return request<{ project: string }>(`/api/projects/${encodeURIComponent(project)}`, {
    method: "DELETE",
  });
}

// --- pages (1.17.1) ---------------------------------------------------------
//
// A project can hold several pages. The studio shows one page at a time: the
// active page. The previews, the measurements and the exports of a project go
// to its active page.
//
// A write never uses the active page. A write names its page itself, because
// it waits in a queue and another page can be active when it leaves. `null`
// is the page of a project with one page: the request then has no `pageId`,
// exactly as a 1.17.0 server expects it.

/** One page of a project, as `GET /api/projects/{id}/pages` lists it. */
export interface PageSummary {
  pageId: string;
  width: number;
  height: number;
  version: number;
  /**
   * An opaque text that names the content of the page: it is never the same
   * for two contents. Absent from a server before 1.17.2.
   */
  revision?: string;
  layers: number;
  name?: string;
  /** Whether the page has bleed. Absent when it has none. */
  bleed?: boolean;
}

/** The pages of a project, in order. */
export interface PageList extends StepState {
  /** The root page: the page in `document.json`, which older builds open. */
  root: string;
  pages: PageSummary[];
  canUndo: boolean;
  canRedo: boolean;
  missing?: string[];
  /** The transaction of each step that undo and redo can reach, when asked for (1.17.7). */
  allSteps?: string[];
}

/** One change to the page list. Each one is one undo step. */
export type PageChange =
  | { action: "insert"; at?: number; width?: number; height?: number }
  | { action: "insertImages"; assets: string[]; at?: number }
  | { action: "duplicate"; pageId: string }
  | { action: "move"; pageId: string; to: number }
  /** Only while the page has this revision. A server before 1.17.7 refuses it. */
  | { action: "removeUnchanged"; pageId: string; expectedRevision: string };

/** What a page list change did. */
export interface PageChangeResult {
  dryRun: boolean;
  transaction?: string;
  pageIds: string[];
  pages: string[];
}

const activePages = new Map<string, string>();

/**
 * Records the page of `project` that is on the screen. `null` is the only
 * page of a project with one page. Only the code that puts a document on the
 * screen calls this.
 */
export function setActivePage(project: string, page: string | null): void {
  if (page === null) activePages.delete(project);
  else activePages.set(project, page);
}

/** The page of `project` that is on the screen, or `null` for its only page. */
export function activePage(project: string): string | null {
  return activePages.get(project) ?? null;
}

/** `path` with a page, as a query parameter. */
function onPage(page: string | null | undefined, path: string): string {
  if (!page) return path;
  return `${path}${path.includes("?") ? "&" : "?"}pageId=${encodeURIComponent(page)}`;
}

/** `body` with a page, as `pageId`. */
function withPage<T extends Record<string, unknown>>(page: string | null, body: T): T {
  return page ? { ...body, pageId: page } : body;
}

/** The pages of a project. An older server, which has no pages, reads as `null`. */
export async function listPages(project: string, allSteps = false): Promise<PageList | null> {
  return optionalRoute<PageList | null>(`/api/projects/${encodeURIComponent(project)}/pages${allSteps ? "?allSteps=true" : ""}`, { headers: findLost(project) }, null);
}

/**
 * The page list, to decide about a step. A reading looks for some ids only, so
 * it reads until one of them is the id of the next undo step, or none is left.
 */
export async function listSteps(project: string): Promise<PageList | null> {
  let list: PageList | null = null;
  for (const ids of readings(watch?.looksFor(project) ?? [])) {
    list = await optionalRoute<PageList | null>(`/api/projects/${encodeURIComponent(project)}/pages`, { headers: findLost(project, ids) }, null);
    if (list?.undoStep?.request !== undefined || list?.undoStep?.actor.kind !== "human") break;
  }
  return list;
}

/** Applies one change to the page list of a project. */
export async function changePages(
  project: string,
  change: PageChange,
  expectedPages?: readonly string[],
): Promise<PageChangeResult> {
  return write<PageChangeResult>(project, "pages", "POST", {
    ...change,
    ...(expectedPages ? { expectedPages } : {}),
    actor: { kind: "human", name: "reference UI" },
  });
}

/** A page that is not the root page cannot hold generated layers in 1.17.1. */
function refuseGeneratedOffRoot(project: string, page: string | null): void {
  const root = pageRoots.get(project);
  if (page && root && page !== root) {
    throw new ApiError("pageNotSupported", "chart, table and QR code layers go to the first page only", null);
  }
}

const pageRoots = new Map<string, string>();

/** Records the root page of a project, for the checks above. */
export function setPageRoot(project: string, root: string | null): void {
  if (root === null) pageRoots.delete(project);
  else pageRoots.set(project, root);
}

/**
 * The document of one page. An answer with the document of another page is
 * refused: the id of a document says which page an edit goes to.
 */
export async function getDocument(project: string, page: string | null): Promise<Document> {
  let revision: string | null = null;
  const document = await request<Document>(onPage(page, `/api/projects/${encodeURIComponent(project)}/document`), undefined,
    (response) => { revision = response.headers.get("x-assemblash-revision"); });
  noteRevision(document, revision);
  if (page !== null && document.id !== page) {
    throw new ApiError("pageDocumentMismatch", `the document of page ${page} is the document of page ${document.id}`,
      { pageId: page, foundPageId: document.id }, 422);
  }
  return document;
}

/**
 * The document to open a project with. A remembered page that is gone
 * (removed, or undone) falls back to the root page rather than leaving the
 * project unopenable. The id of the document says which page it is.
 */
export async function openDocument(project: string, page: string | null): Promise<Document> {
  try {
    return await getDocument(project, page);
  } catch (error) {
    if (page !== null && error instanceof ApiError && error.code === "noSuchPage") return getDocument(project, null);
    throw error;
  }
}

/** Remove only the stale lock claim that the server just reported. */
export async function recoverProjectLock(project: string, expectedPid: number): Promise<boolean> {
  const result = await request<{ unlocked: boolean }>(
    `/api/projects/${encodeURIComponent(project)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid }),
    },
  );
  return result.unlocked;
}

/** The project tabs the workspace remembers, in strip order. */
export interface OpenTabsList {
  projects: string[];
  active: string | null;
}

/**
 * Runs a request to a route an older server does not have. Such a server
 * answers 404 or 405, and `missing` stands in for the answer.
 */
async function optionalRoute<T>(path: string, init: RequestInit | undefined, missing: T): Promise<T> {
  const response = await fetch(path, { ...init, method: init?.method ?? "GET" });
  if (response.status === 404 || response.status === 405) return missing;
  if (response.status === 401) {
    goToLogin();
    throw new ApiError("unauthorized", "this server needs an access token", null);
  }
  if (!response.ok) {
    let code = `http${response.status}`;
    let message = response.statusText;
    let details: unknown = null;
    try {
      const body = await response.json();
      code = body?.error?.code ?? code;
      message = body?.error?.message ?? message;
      details = body?.error?.details ?? null;
    } catch {
      // Not the error envelope; the status is the code.
    }
    throw new ApiError(code, message, details, response.status);
  }
  return (await response.json()) as T;
}

/**
 * Reads the open-tab list from the workspace. An older server, which keeps
 * no list, reads as no tabs.
 */
export async function openTabs(): Promise<unknown> {
  return optionalRoute<unknown>("/api/open-tabs", undefined, { projects: [], active: null });
}

/** Writes the open-tab list to the workspace. An older server ignores it. */
export async function saveOpenTabs(list: OpenTabsList): Promise<void> {
  await optionalRoute<unknown>("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(list),
  }, null);
}

/**
 * Asks the server to close one project, which gives back its lock. A project
 * the server does not hold answers `false`. An older server without the
 * route also answers `false`, and the lock then stays until it stops.
 */
export async function closeProject(project: string): Promise<boolean> {
  const result = await optionalRoute<{ closed: boolean }>(
    `/api/projects/${encodeURIComponent(project)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: false },
  );
  return result.closed;
}

/**
 * The journal, newest tail included.
 *
 * `tail` bounds the read: the panel shows recent work, and a read that
 * grows with the journal would make every edit slower over a long session.
 * `position` and `head` always describe the whole journal, so a caller can
 * tell whether it has seen everything.
 */
export async function getHistory(
  project: string,
  tail = 100,
): Promise<HistoryResponse> {
  const query = new URLSearchParams({ tail: String(tail) });
  return request(`/api/projects/${encodeURIComponent(project)}/history?${query.toString()}`);
}

export async function validate(
  project: string,
): Promise<{ valid: boolean; errors: string[] }> {
  return request(`/api/projects/${encodeURIComponent(project)}/validate`);
}

/**
 * Applies one operation to `page`.
 *
 * `expectedVersion` is the version the UI last read. Passing it is how two
 * people — or a person and an agent — editing the same project get a
 * structured refusal instead of one silently overwriting the other. An edit
 * that replaces a whole list passes `expectedRevision` too.
 */
export async function applyOperation(
  project: string,
  page: string | null,
  operation: Operation,
  expectedVersion: number | null,
  dryRun = false,
  expectedRevision: string | null = null,
): Promise<OperationResult> {
  const result = await write<OperationResult>(project, "operations?includeDocument=true", "POST", withPage(page, {
    operation,
    expectedVersion,
    ...(expectedRevision === null ? {} : { expectedRevision }),
    dryRun,
    actor: { kind: "human", name: "reference UI" },
  }));
  noteRevision(result.document, result.revision);
  return result;
}

/** Applies existing operations to `page` as one atomic, one-undo UI command. */
export async function applyOperationBatch(
  project: string,
  page: string | null,
  label: string,
  commands: OperationBatchCommand[],
  expectedVersion: number,
  expectedRevision: string | null = null,
): Promise<OperationBatchResult> {
  const result = await write<OperationBatchResult>(project, "operation-batches?includeDocument=true", "POST", withPage(page, {
    expectedVersion,
    ...(expectedRevision === null ? {} : { expectedRevision }),
    label,
    commands,
    actor: { kind: "human", name: "reference UI" },
  }));
  noteRevision(result.document, result.revision);
  return result;
}

/** The chart types the chart generator draws. */
export const CHART_TYPES = ["bar", "column", "line", "area", "pie", "donut", "scatter"] as const;
export type ChartType = (typeof CHART_TYPES)[number];

/** The kinds of generated layer: a chart, a table or a QR code. */
export const GENERATED_KINDS = ["chart", "table", "qr"] as const;
export type GeneratedKind = (typeof GENERATED_KINDS)[number];

/** The reserved layer metadata key each generated kind records its spec under. */
export const GENERATED_META_KEYS: Record<GeneratedKind, string> = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr",
};

/** What the server returns after it adds or makes again a generated layer. */
export interface GeneratedResult {
  layer: string;
  asset: string;
  assetHash: string;
  width: number;
  height: number;
  transaction: string;
  version: number;
  /** The revision of the page after the write. Absent before 1.17.7. */
  revision?: string;
}

/** The source of a new generated layer: a whole spec, or CSV text with default settings. */
export type GeneratedSource =
  | { spec: Record<string, unknown> }
  | { csv: { kind: "chart" | "table"; chartType?: ChartType; text: string; title?: string } };

/** Adds a chart, table or QR code layer. The server generates the SVG and records the spec. */
export async function addGeneratedLayer(
  project: string,
  page: string | null,
  source: GeneratedSource,
  expectedVersion: number | null,
  expectedRevision: string | null = null,
): Promise<GeneratedResult> {
  refuseGeneratedOffRoot(project, page);
  return write<GeneratedResult>(project, "generated-layers", "POST", {
    ...source,
    centered: true,
    expectedVersion,
    ...(expectedRevision === null ? {} : { expectedRevision }),
    actor: { kind: "human", name: "reference UI" },
  });
}

/** Makes a generated layer again, from a new spec or with another chart type. */
export async function regenerateLayer(
  project: string,
  page: string | null,
  layer: string,
  change: { spec?: Record<string, unknown>; chartType?: ChartType },
  expectedVersion: number | null,
  expectedRevision: string | null = null,
): Promise<GeneratedResult> {
  refuseGeneratedOffRoot(project, page);
  return write<GeneratedResult>(project, `generated-layers/${encodeURIComponent(layer)}`, "PUT", {
    ...change,
    expectedVersion,
    ...(expectedRevision === null ? {} : { expectedRevision }),
    actor: { kind: "human", name: "reference UI" },
  });
}

/**
 * The generated-layer record on a layer, or `null` when the layer is not generated.
 *
 * The record is `{ spec, generator, font }` under one reserved key. It is read
 * defensively because layer extras are free JSON.
 */
export function generatedRecordOf(
  layer: Layer,
): { kind: GeneratedKind; spec: Record<string, unknown> } | null {
  if (layer.type !== "svg") return null;
  const extras = layer as unknown as Record<string, unknown>;
  for (const kind of GENERATED_KINDS) {
    const record = extras[GENERATED_META_KEYS[kind]];
    if (record && typeof record === "object" && !Array.isArray(record)) {
      const spec = (record as Record<string, unknown>)["spec"];
      if (spec && typeof spec === "object" && !Array.isArray(spec)) {
        return { kind, spec: spec as Record<string, unknown> };
      }
    }
  }
  return null;
}

/** What an undo or a redo did, and which steps are next. */
export interface StepResult extends OperationResult, StepState {}

/**
 * Takes back or brings back one step: the one with this name, or none. When
 * another step is next, the server answers `historyStepChanged`.
 */
export async function takeStep(project: string, direction: "undo" | "redo", transaction: string): Promise<StepResult> {
  return step(project, direction, transaction, { expectedTransaction: transaction });
}

/** Takes back the newest step when it is this edit of an agent. */
export async function undoAgentStep(project: string, transaction: string, expectedVersion: number): Promise<StepResult> {
  return step(project, "undo", transaction, { agentTransaction: transaction, expectedVersion });
}

async function step(project: string, direction: "undo" | "redo", transaction: string, check: object): Promise<StepResult> {
  let result: StepResult;
  try {
    result = await request<StepResult>(`/api/projects/${encodeURIComponent(project)}/${direction}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-assemblash-request": newRequestId(), ...findLost(project) },
      body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...check }),
    });
  } catch (error) {
    if (writeIsLost(error)) watch?.lostStep(project, direction, transaction);
    // A server before 1.17.7 does not know the check. It changes nothing.
    if (error instanceof ApiError && error.code === "badRequest") throw new ApiError("editorTooOld", error.message, null, error.status);
    throw error;
  }
  watch?.took(project, direction, transaction, result);
  return result;
}

/** How a PDF export writes its pages. */
export type PdfMode = "raster" | "vector";

/** Physical PDF page size. */
export type PdfPageSize = "canvas" | "a4" | "a3" | "letter";

/** The format fields of an export request. Each one is optional. */
export interface ExportOptions {
  /** `png` when absent. */
  format?: "png" | "svg" | "pdf" | "jpeg" | "webp";
  /** JPEG quality, 1 to 100. JPEG only. */
  quality?: number;
  /** The pages of a page set: `<set>` or `<set>:<selection>`. */
  pages?: string;
  /** Trim and bleed boxes and crop marks. PDF only. */
  print?: boolean;
  /** PDF mode: `raster` (default) or `vector`. PDF only. */
  pdfMode?: PdfMode;
  /** Physical PDF page size: `canvas` (default), `a4`, `a3`, or `letter`. PDF only. */
  pageSize?: PdfPageSize;
  /** The pages of the project to export, by id. The output is in document order. */
  pageIds?: readonly string[];
  /** The page list that the choice was made from. Another list is refused. */
  expectedPages?: readonly string[];
  /** One numbered image file for each page. Image formats only. */
  separateFiles?: boolean;
}

/** One structured warning reported by an export without refusing it. */
export interface ExportWarning {
  code: string;
  message: string;
  layerId?: string;
  project?: string;
  /** The page of the project, for an export that names its pages. */
  pageId?: string;
}

/** One file of an export that names its pages. */
export interface ExportedFile {
  /** The number of the page in the project, from 1. */
  page: number;
  pageId: string;
  path: string;
  bytes: number;
  width: number;
  height: number;
  /** `sha256:<hex>` of the file. */
  hash?: string;
}

/** What the engine wrote for an export. */
export interface ExportResult {
  path: string;
  bytes: number;
  /** `sha256:<hex>` of the file at `path`. */
  hash?: string;
  width: number;
  height: number;
  /** Structured warnings returned by the engine. */
  warnings?: ExportWarning[];
  /** The number of pages, for an export of several pages or of named pages. */
  pages?: number;
  /** The ids of the pages, for an export that names its pages. */
  pageIds?: string[];
  /** The files, for an export with one file for each page. */
  files?: ExportedFile[];
}

/**
 * Asks the engine to write an export into the project.
 *
 * Without options the body is `{ name, scale }`, the same request as before
 * the export formats: a PNG.
 */
export async function exportDocument(
  project: string,
  name: string,
  scale: number,
  options: ExportOptions = {},
): Promise<ExportResult> {
  return request(`/api/projects/${encodeURIComponent(project)}/export`, exportRequest(project, name, scale, options));
}

/** The request of an export. The review of an export sends the same one. */
function exportRequest(project: string, name: string | null, scale: number, options: ExportOptions): RequestInit {
  const body: Record<string, unknown> = { ...(name === null ? {} : { name }), scale };
  for (const key of [
    "format", "quality", "pages", "print", "pdfMode", "pageSize", "pageIds", "expectedPages", "separateFiles",
  ] as const) {
    if (options[key] !== undefined) body[key] = options[key];
  }
  // A PDF holds every page of the project; any other format holds the
  // active page. A page set and `pageIds` name their own pages.
  const page = activePages.get(project);
  if (page && options.format !== "pdf" && options.pages === undefined && options.pageIds === undefined) body.pageId = page;
  return { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
}

/** A refusal of an export, as a review finds it. */
export interface ReviewRefusal {
  code: string;
  message: string;
  layerId?: string;
  layerName?: string;
  details: unknown;
}

/** A warning of an export, with the values of its text. */
export interface ReviewWarning extends ExportWarning {
  /** The name of the layer, or the start of its text. */
  layerName?: string;
  details?: unknown;
}

/** What an export says about one page (1.17.9). */
export interface PageReview {
  project: string;
  pageId: string;
  /** The number of the page in the project or in the page set, from 1. */
  number: number;
  /** The content that was checked. */
  revision: string;
  warnings: ReviewWarning[];
  refusal?: ReviewRefusal;
}

export interface ExportReview {
  pages: PageReview[];
  /** Why the export refuses all pages together. */
  refusal?: ReviewRefusal;
}

/**
 * Finds the warnings and refusals of an export. It writes no file. `null` is
 * the answer of an older editor, which does not have the route: 405, or a 404
 * that is not a refusal of the engine.
 */
export async function reviewExport(
  project: string,
  scale: number,
  options: ExportOptions,
): Promise<ExportReview | null> {
  try {
    return await request<ExportReview>(`/api/projects/${encodeURIComponent(project)}/export-review`,
      exportRequest(project, null, scale, options));
  } catch (error) {
    if (error instanceof ApiError && (error.code === "http405" || error.code === "http404")) return null;
    throw error;
  }
}

/** One page of a resolved page set. */
export interface PageSetPage {
  index: number;
  project: string;
  via: string[];
}

/** A page set with its flat page list, in manifest order. */
export interface ResolvedPageSet {
  name: string;
  pages: PageSetPage[];
}

/**
 * The names of the workspace's page sets. An older server, which has no page
 * sets, reads as none.
 */
export async function listPageSets(): Promise<string[]> {
  const body = await optionalRoute<{ pageSets?: unknown }>("/api/page-sets", undefined, { pageSets: [] });
  return Array.isArray(body.pageSets)
    ? body.pageSets.filter((name): name is string => typeof name === "string")
    : [];
}

/**
 * One page set, resolved by the engine: nested sets are expanded in place. A
 * loop or a missing member comes back as a typed refusal.
 */
export async function getPageSet(name: string): Promise<ResolvedPageSet> {
  return request<ResolvedPageSet>(`/api/page-sets/${encodeURIComponent(name)}`);
}

/**
 * Asks the server to stop.
 *
 * Refused unless this server was started for a person — a service manager or a
 * container owns its own lifetime. The button is only offered once this has
 * been shown to work, so nobody is presented with a control that cannot do
 * anything.
 */
export async function shutdown(): Promise<void> {
  await request<{ stopping: boolean }>("/api/shutdown", { method: "POST" });
}

/** What the server is, and what it will let the page do. */
export interface ServerInfo {
  name: string;
  version: string;
  schemaVersion: number;
  /** Whether this server may be stopped from here. */
  canShutdown: boolean;
  /**
   * Path of the running program. Sent from 1.16.0; absent from an older
   * server, and `null` when the server cannot tell.
   */
  executable?: string | null;
}

export async function serverInfo(): Promise<ServerInfo> {
  return request<ServerInfo>("/api/version");
}

/**
 * Refuses when the editor that runs now is older than `since`. A page can stay
 * open while the editor is replaced, so the answer is never kept.
 */
export async function requireEditor(since: readonly [number, number, number]): Promise<void> {
  const { version } = await serverInfo();
  const parts = version.split(/[.+-]/).map(Number);
  for (const [index, least] of since.entries()) {
    const part = parts[index] ?? 0;
    if (part > least) return;
    if (!(part >= least)) throw new ApiError("editorTooOld", `the editor is Assemblash ${version}`, null);
  }
}

/** What an AI agent needs to connect to this editor. Never the token. */
export interface AgentAccess {
  /** The MCP endpoint this process serves. */
  mcpUrl: string;
  /** The full path of the running executable, for a stdio configuration. */
  executable: string;
  /** The workspace this editor serves. */
  workspace: string;
  /** Whether a client must send the workspace access token. */
  tokenRequired: boolean;
}

export async function agentAccess(): Promise<AgentAccess> {
  return request<AgentAccess>("/api/agent-access");
}

/** How many AI agents are connected to this editor's MCP endpoint. */
export async function agentSessions(): Promise<{ count: number }> {
  return request<{ count: number }>("/api/agent-sessions");
}

/** Same bounded state as a new event subscription, for polling fallback. */
export async function activity(): Promise<Extract<ServerEvent, { type: "snapshot" }>> {
  return request("/api/activity", { cache: "no-store" });
}

/** The recorded update-check consent. `null` means the question is unanswered. */
export type UpdateConsent = "off" | "notify";

/** What `GET /api/update-status` answers. The server fetches nothing for it. */
export interface UpdateStatus {
  /** The version of the running program. */
  current: string;
  /** The version the last check named, when a check has run. */
  latest?: string | null;
  /** Whether `latest` is newer than `current`. */
  newer: boolean;
  /** The release-notes page of `latest`, when known. */
  notesUrl?: string | null;
  /** The consent recorded in the workspace config. */
  consent: UpdateConsent | null;
  studio?: StudioStatus;
}

export interface StudioStatus {
  owner: "standalone" | "portable" | "setup" | "managed" | "repair";
  manager?: string | null;
  canInstall: boolean;
  phase: "idle" | "checking" | "downloading" | "ready" | "restarting";
  restart?: { requestId: string; rolledBack: boolean } | null;
}

/** No URL, executable, command or project path is accepted by these routes. */
export function updateAction(action: "check"): Promise<UpdateStatus>;
export function updateAction(action: "install", requestId: string, version: string, signal: AbortSignal): Promise<StudioStatus>;
export function updateAction(action: "cancel" | "restart", requestId: string): Promise<StudioStatus>;
export function updateAction(action: "check" | "install" | "cancel" | "restart",
  requestId?: string, version?: string, signal?: AbortSignal): Promise<UpdateStatus | StudioStatus> {
  return request(`/api/update-${action}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Assemblash-Update": action },
    body: JSON.stringify({ requestId, version }),
    signal,
    redirect: "error",
  });
}

/** Reads the update status. Read-only: the server makes no request for this. */
export async function updateStatus(): Promise<UpdateStatus> {
  return request<UpdateStatus>("/api/update-status");
}

/** Records the one-time update-check answer in the workspace config. */
export async function setUpdateConsent(consent: UpdateConsent): Promise<UpdateStatus> {
  return request<UpdateStatus>("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: consent }),
  });
}

/** What an import did. It changes the revision of the page, not its version. */
export interface UploadResult {
  asset: Asset;
  version: number;
  /** The revision directly before the import. Absent before 1.17.7. */
  previousRevision?: string;
  /** The revision directly after it. */
  revision?: string;
}

/**
 * Uploads a file into a project's assets, and lists the asset on `page`.
 *
 * The client's filename contributes only its extension; the stored name is
 * the content hash, so nothing a person types becomes a path.
 */
export async function uploadAsset(
  project: string,
  page: string | null,
  file: File,
): Promise<UploadResult> {
  const response = await reach(
    onPage(page, `/api/projects/${encodeURIComponent(project)}/assets?filename=${encodeURIComponent(file.name)}`),
    {
      method: "POST",
      headers: { "content-type": file.type || "application/octet-stream", "x-assemblash-request": newRequestId() },
      body: file,
    },
  );
  if (response.status === 401) {
    goToLogin();
    throw new ApiError("unauthorized", "this server needs an access token", null);
  }
  if (!response.ok) {
    let code = `http${response.status}`;
    let message = response.statusText;
    try {
      const body = await response.json();
      code = body?.error?.code ?? code;
      message = body?.error?.message ?? message;
    } catch {
      // Not the envelope; the status still says enough.
    }
    throw new ApiError(code, message, null);
  }
  return (await response.json()) as UploadResult;
}

/** The fit modes the engine draws an image or SVG asset with. */
export const IMAGE_FITS = ["fill", "contain", "cover"] as const;

/** The shape kinds this build draws, and what each is called in the panel. */
export const SHAPE_KINDS = ["rect", "ellipse", "line", "path"] as const;

/** The most entries a stroke's dash pattern may hold. The engine refuses more. */
export const MAX_DASH_ENTRIES = 8;

/**
 * The `kind` of a shape layer's geometry, or `null` if there is not one.
 *
 * The generated `ShapeKind` widens to `unknown` in TypeScript, because its
 * catch-all arm carries any JSON a newer build might write. So the kind is
 * read once, defensively, here — rather than asserted at each of the three
 * places that want it — and a shape whose kind this build does not know is
 * simply reported as itself.
 */
export function shapeKindOf(layer: Layer): string | null {
  if (layer.type !== "shape") return null;
  const shape: unknown = layer.shape;
  if (shape && typeof shape === "object" && !Array.isArray(shape)) {
    const kind = (shape as Record<string, unknown>)["kind"];
    if (typeof kind === "string") return kind;
  }
  return null;
}

/** A rect shape's corner radius, with the schema's default applied. */
export function cornerRadiusOf(layer: Layer): number {
  if (layer.type !== "shape") return 0;
  const shape: unknown = layer.shape;
  if (shape && typeof shape === "object") {
    const radius = (shape as Record<string, unknown>)["cornerRadius"];
    if (typeof radius === "number") return radius;
  }
  return 0;
}

/** One effect in a layer's stack, as the document stores it. */
export type Effect = NonNullable<Layer["effects"]>[number] & {
  type: string;
  [key: string]: unknown;
};

/**
 * The blend modes this build renders.
 *
 * Listed here so the inspector cannot offer one the engine would refuse.
 * `color-dodge` and `color-burn` are missing on purpose: they rasterize, but
 * not to the same bytes on every target, and this engine only draws what it
 * can reproduce. A document may still carry either of those, or a mode from a
 * newer build; it is shown as itself rather than replaced.
 */
export const BLEND_MODES = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
  "hue",
  "saturation",
  "color",
  "luminosity",
] as const;

/** The effect types this build renders. */
export const EFFECT_TYPES = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert",
] as const;

/** One editable field of an effect: what it is called, and what it holds. */
export interface EffectField {
  name: string;
  value: number | string;
  /** `number` gets a number input; `color` gets `#rrggbb` or `#rrggbbaa`. */
  kind: "number" | "color";
}

/**
 * The fields worth editing for an effect, in the order they are shown.
 *
 * Most effects have exactly one number; `dropShadow` has four values and no
 * single one of them is "the" parameter, so this returns a list rather than
 * the one number the earlier shape assumed.
 */
export function effectFields(effect: Effect): EffectField[] {
  const number = (name: string): EffectField[] => {
    const value = effect[name];
    return typeof value === "number" ? [{ name, value, kind: "number" }] : [];
  };
  switch (effect.type) {
    case "hueRotate":
      return number("degrees");
    case "brightness":
    case "invert":
    case "contrast":
    case "saturation":
    case "grain":
      return number("amount");
    case "blur":
      return number("radius");
    case "dropShadow": {
      const colour = effect["color"];
      return [
        ...number("dx"),
        ...number("dy"),
        ...number("blur"),
        // A colour input cannot hold the alpha this effect's default carries
        // (`#00000080`), and silently dropping it would change the picture
        // on the first edit, so the colour is typed as text.
        ...(typeof colour === "string"
          ? [{ name: "color", value: colour, kind: "color" } as EffectField]
          : []),
      ];
    }
    default:
      // An effect this build does not know is shown but not edited: changing
      // a number in something we cannot draw would be guessing.
      return [];
  }
}

/**
 * A new effect of the given type, at its neutral value.
 *
 * Neutral rather than "a nice default": adding an effect should change
 * nothing until a number is typed, so the picture never moves under someone
 * who was only exploring the menu. `dropShadow` is the exception, and says
 * why below. Grain's seed is fixed rather than random
 * for the same reason the engine takes one at all — the same document must
 * produce the same noise.
 */
export function newEffect(type: string): Effect {
  switch (type) {
    case "invert":
      return { type: "invert", amount: 0 } as Effect;
    case "hueRotate":
      return { type: "hueRotate", degrees: 0 } as Effect;
    case "blur":
      return { type: "blur", radius: 0 } as Effect;
    case "grain":
      return { type: "grain", amount: 0, seed: 1, scale: 1 } as Effect;
    case "dropShadow":
      // The one effect that cannot be neutral: a shadow at dx 0, dy 0, blur 0
      // and full black is an invisible copy of the layer under itself, which
      // looks like the control did nothing. These are the numbers the design
      // contract names, and every one of them is editable in the row.
      return { type: "dropShadow", dx: 4, dy: 4, blur: 6, color: "#00000080" } as Effect;
    default:
      return { type, amount: 1 } as Effect;
  }
}

/** A named opening a caller may fill, as the document stores it. */
export interface SlotSummary {
  name: string;
  layer: string;
  kind?: string;
  description?: string | null;
  required?: boolean;
}

/** A named style bundle, as the document stores it. */
export interface Preset {
  name: string;
  description?: string | null;
  properties: Record<string, unknown>;
}

export async function getPresets(project: string): Promise<Preset[]> {
  const body = await request<{ presets: Preset[] }>(
    `/api/projects/${encodeURIComponent(project)}/presets`,
  );
  return body.presets;
}

/**
 * The style properties of a layer, as a preset would carry them.
 *
 * Used by "save as preset": what is stored is exactly what an update would
 * set, which is why applying it later reproduces this layer's look and not an
 * approximation of it. Position is deliberately absent — a style is not a
 * place.
 */
export function styleOf(layer: Layer): Record<string, unknown> {
  const properties: Record<string, unknown> = {
    opacity: layer.opacity ?? 1,
    blendMode: layer.blendMode ?? "normal",
    effects: layer.effects ?? [],
  };
  if (layer.type === "text") {
    properties["fontFamily"] = layer.fontFamily;
    properties["fontSize"] = layer.fontSize;
    properties["color"] = layer.color ?? "#000000";
    properties["align"] = layer.align ?? "left";
    properties["lineHeight"] = layer.lineHeight ?? 1.2;
    properties["paragraphSpacing"] = layer.paragraphSpacing ?? 0;
  }
  if (layer.type === "shape") {
    // A preset cannot clear a paint, so a shape with no fill contributes no
    // `fill` rather than a null that would mean something the format cannot
    // express. The geometry is not style: a preset saved from a rect applies
    // to an ellipse.
    if (layer.fill) properties["fill"] = layer.fill;
    if (layer.stroke) properties["stroke"] = layer.stroke;
  }
  return properties;
}

/** What a template offers to be filled. */
export interface SlotList {
  isTemplate: boolean;
  slots: Slot[];
}

/** One variant asked for: a file-name stem and the values that make it. */
export interface Variant {
  name: string;
  values: Record<string, string>;
}

/**
 * Reads a variants CSV against the project's template, with the engine's
 * rules: a `name` column, one column for each slot, and a refusal that names
 * a column that is not a slot. Renders nothing.
 */
export async function readVariantsCsv(project: string, csv: string): Promise<Variant[]> {
  const body = await request<{ variants: Variant[] }>(
    `/api/projects/${encodeURIComponent(project)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv }),
    },
  );
  return body.variants;
}

/** One variant produced. */
export interface RenderedVariant {
  name: string;
  path: string;
  bytes: number;
  width: number;
  height: number;
  /** `sha256:<hex>` of the PNG — the same hash the CLI prints. */
  hash: string;
}

/** A batch, and the template it came from. */
export interface RenderedVariants {
  template: string;
  templateVersion: number;
  variants: RenderedVariant[];
  /**
   * One small PNG of each variant as a `data:` URL, in the order of
   * `variants`. Only when the request asked for `preview` (1.16.0).
   */
  previews?: string[];
}

export async function getSlots(project: string): Promise<SlotList> {
  return request<SlotList>(`/api/projects/${encodeURIComponent(project)}/slots`);
}

/**
 * Renders a template once per set of values.
 *
 * The same endpoint the CLI's `assemblash variants` reaches through the same
 * function, so a batch made here and a batch made there produce the same
 * bytes — and therefore the same hashes — for the same values. The template
 * is not modified: each variant is filled on a copy.
 */
export async function renderVariants(
  project: string,
  variants: Variant[],
  scale = 1,
  preview?: number,
): Promise<RenderedVariants> {
  return request<RenderedVariants>(
    `/api/projects/${encodeURIComponent(project)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(preview === undefined ? { variants, scale } : { variants, scale, preview }),
    },
  );
}

/**
 * Where a PNG the engine exported can be read back.
 *
 * A file name, never a path: the server validates the stem with the same rule
 * that produced it, so this cannot address anything the engine did not write.
 */
export function exportUrl(project: string, name: string, extension = "png"): string {
  return `/api/projects/${encodeURIComponent(project)}/exports/${encodeURIComponent(name)}.${extension}`;
}

/** One face the font store holds, as the engine records it. */
export interface FontRecord {
  family: string;
  style: string;
  weight: number;
  file: string;
  hash: string;
  faceIndex: number;
  source?: string;
  license?: string;
}

/** A text that is another one when a font came, went or changed. */
export async function fontsKey(): Promise<string> {
  return JSON.stringify(await request<unknown>("/api/fonts"));
}

/** Everything `GET /api/fonts` reports: the families, and the faces behind them. */
export interface FontStoreListing {
  families: string[];
  faces: FontRecord[];
}

/** One family the compiled-in manifest is able to fetch. */
export interface CatalogueFamily {
  family: string;
  license: string;
  bytes: number;
  packs: string[];
}

/** What an install could fetch, and how much of it. Reads no network. */
export interface FontCatalogue {
  packs: Record<string, string[]>;
  families: CatalogueFamily[];
}

/**
 * The family names in the font store.
 *
 * Kept beside `fontFaces` because most of the interface only ever wants the
 * names — the suggestion list, the text presets — and asking for faces to
 * throw them away would put the same map in three places.
 */
export async function fonts(): Promise<string[]> {
  const body = await request<{ families: string[] }>("/api/fonts");
  return body.families;
}

/** The exact stored face that a specimen must use. */
export function fontSpecimenUrl(face: FontRecord, sample = "Aa Bb 0123"): string {
  const query = new URLSearchParams({
    family: face.family,
    weight: String(face.weight),
    style: face.style,
    hash: face.hash,
    sample,
  });
  return `/api/fonts/specimen.png?${query.toString()}`;
}

/** A bundled specimen for a catalogue family that is not installed yet. */
export interface CatalogueSpecimen {
  src: string;
  sourceSha256: string;
  assetSha256: string;
  face: { weight: number; style: string };
  sample: string;
  license: string;
}

/** These assets are generated from the pinned manifest, with no page download. */
export async function catalogueSpecimens(): Promise<Record<string, CatalogueSpecimen>> {
  const manifest = await request<{ version: number; families: Record<string, CatalogueSpecimen> }>(
    "/catalogue-specimens/manifest.json",
  );
  return manifest.families;
}

/** The store as the font manager shows it: families, and the faces of each. */
export async function fontFaces(): Promise<FontStoreListing> {
  const body = await request<{ families?: string[]; faces?: FontRecord[] }>("/api/fonts");
  return { families: body.families ?? [], faces: body.faces ?? [] };
}

/**
 * Imports one font file into the workspace's font store.
 *
 * Raw bytes with the client's name in the query, exactly like an asset
 * upload: only the extension of that name is used, and the stored file is
 * named by the hash of its own bytes, so nothing a person types becomes a
 * path. Re-importing bytes the store already has answers `200` rather than
 * refusing, and this returns the same shape either way.
 */
export async function importFont(file: File): Promise<{ imported: FontRecord[]; families: string[] }> {
  return request<{ imported: FontRecord[]; families: string[] }>(
    `/api/fonts?filename=${encodeURIComponent(file.name)}`,
    {
      method: "POST",
      headers: { "content-type": file.type || "application/octet-stream" },
      body: file,
    },
  );
}

/**
 * Removes every face of a family, and the files left unreferenced.
 *
 * A family the store does not have is a refusal, not a silent success: a
 * page that has just shown a Remove button needs to know whether the thing it
 * was pointing at was still there.
 */
export async function removeFontFamily(
  family: string,
): Promise<{ removed: number; families: string[] }> {
  return request<{ removed: number; families: string[] }>(
    `/api/fonts/${encodeURIComponent(family)}`,
    { method: "DELETE" },
  );
}

/** What the install route could fetch, from the server's pinned manifest. */
export async function fontCatalogue(): Promise<FontCatalogue> {
  return request<FontCatalogue>("/api/fonts/catalogue");
}

/**
 * Installs a pack from the pinned manifest.
 *
 * The only call in this interface that makes the server reach the network,
 * and it does so only when it is made. A download whose hash does not match
 * the manifest is refused before the store sees it, so a failed install
 * leaves the store exactly as it was.
 */
export async function installFontPack(
  pack: string,
): Promise<{ installed: FontRecord[]; families: string[] }> {
  return request<{ installed: FontRecord[]; families: string[] }>("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack }),
  });
}

/**
 * The engine's vector render, for downloading.
 *
 * Not what the canvas shows: a browser would re-render this with its own
 * fonts rather than the pinned files in the font store, and the preview would
 * then differ from the export precisely where determinism matters. The canvas
 * shows the rasterized render; this is here because an SVG is a useful thing
 * to be able to take away.
 *
 * `page` is the page that the person chose. The server refuses it when the
 * project does not have it now. `null` is for a server without page lists.
 */
export function svgUrl(project: string, version: number, page: string | null): string {
  return onPage(page, `/api/projects/${encodeURIComponent(project)}/preview.svg?v=${version}`);
}

/**
 * Fetches an image as a blob URL with the browser session cookie.
 *
 * The bytes are fetched and handed to the element as a blob.
 */
export async function imageObjectUrl(url: string, signal?: AbortSignal): Promise<string> {
  return URL.createObjectURL(await fetchBlob(url, signal));
}

/**
 * Whether a failed request is one this page cancelled itself.
 *
 * A cancelled preview is not a failure: a newer request replaced it. The
 * caller drops it and says nothing to the person.
 */
export function isAbort(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { name?: unknown }).name === "AbortError";
}

/**
 * Whether the same request would get the same refusal: a page that is gone, a
 * render that the engine cannot make. No answer, a full or restarting server
 * and a server error can pass, so such a request can be sent again.
 */
export function isRefusal(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false;
  if (error.status === null) return true;
  return error.status < 500 && ![408, 425, 429].includes(error.status);
}

/**
 * The bytes behind a rendered file.
 *
 * Separate from `imageObjectUrl` because a download wants to say how big the
 * file is, and a blob URL has thrown that away by the time it is handed to an
 * anchor.
 */
export async function fetchBlob(url: string, signal?: AbortSignal): Promise<Blob> {
  return await (await fetchFile(url, signal)).blob();
}

/**
 * The file that an export wrote, checked against the answer of that export.
 *
 * The files have fixed names in the project, so a second export can replace
 * one before this request. The server sends the hash of the bytes that it
 * serves. The browser does not calculate it, because its hash functions are
 * not available over plain HTTP on a local network.
 */
export async function fetchExport(url: string, written: { hash?: string; bytes: number }): Promise<Blob> {
  const response = await fetchFile(url);
  const blob = await response.blob();
  const other = written.hash !== undefined && response.headers.get("x-assemblash-hash") !== written.hash;
  if (other || blob.size !== written.bytes) {
    throw new ApiError("exportReplaced", "another export replaced this file before the download", null);
  }
  return blob;
}

/** A rendered preview, and the `revision` of the page that it shows, when the server says it. */
export async function fetchPicture(url: string, signal?: AbortSignal): Promise<{ blob: Blob; revision: string | null }> {
  const response = await fetchFile(url, signal);
  return { blob: await response.blob(), revision: response.headers.get("x-assemblash-revision") };
}

async function fetchFile(url: string, signal?: AbortSignal): Promise<Response> {
  // Never from the HTTP cache: one URL can name two renders. The version in
  // a preview URL comes back after an undo, with other content behind it.
  const response = await fetch(url, signal ? { signal, cache: "no-store" } : { cache: "no-store" });
  if (response.status === 401) {
    goToLogin();
    throw new ApiError("unauthorized", "this server needs an access token", null);
  }
  if (!response.ok) {
    // A refused render (a missing font, say) comes in the API envelope, and
    // its code is the useful part: read it like every other refusal.
    let code = `http${response.status}`;
    let message = response.statusText;
    let details: unknown = null;
    try {
      const body = await response.json();
      if (body?.error) {
        code = body.error.code ?? code;
        message = body.error.message ?? message;
        details = body.error.details ?? null;
      }
    } catch {
      // Not the envelope: keep the status as the code.
    }
    throw new ApiError(code, message, details, response.status);
  }
  return response;
}

/** What a preview request may add to the scale and the version. */
export interface PreviewOptions {
  only?: readonly string[];
  exclude?: readonly string[];
  /**
   * A rectangle of the canvas, in document units. The answer is the PNG of
   * that rectangle only, `round(w × scale)` by `round(h × scale)` pixels.
   */
  region?: { x: number; y: number; w: number; h: number };
  /**
   * `fast` asks for quick PNG compression: the same pixels in a larger file.
   * Every preview the editor shows while a person works asks for it. A
   * request without it keeps the bytes of the export (PRD §16.3, R3).
   */
  encode?: "fast";
  /** The page to render. The active page of the project when absent. */
  pageId?: string | null;
}

/**
 * Where the rendered PNG lives.
 *
 * This is what the canvas shows, and it is byte-for-byte what `export` writes
 * at the same scale — the preview and the export cannot disagree because they
 * are the same render (PRD §16.3, R3).
 */
export function pngUrl(
  project: string,
  version: number,
  scale = 1,
  options?: PreviewOptions,
): string {
  const query = new URLSearchParams({ scale: String(scale), v: String(version) });
  if (options?.only?.length) query.set("only", options.only.join(","));
  if (options?.exclude?.length) query.set("exclude", options.exclude.join(","));
  if (options?.region) {
    query.set("x", String(options.region.x));
    query.set("y", String(options.region.y));
    query.set("w", String(options.region.w));
    query.set("h", String(options.region.h));
  }
  if (options?.encode) query.set("encode", options.encode);
  const page = options?.pageId === undefined ? activePages.get(project) : options.pageId;
  if (page) query.set("pageId", page);
  return `/api/projects/${encodeURIComponent(project)}/preview.png?${query.toString()}`;
}

/** Exact wrapped text height from the pinned-font renderer. */
export async function textLayout(
  project: string,
  id: string,
  width: number,
): Promise<{ lineCount: number; height: number }> {
  const query = new URLSearchParams({ id, width: String(width) });
  return request<{ lineCount: number; height: number }>(
    onPage(activePages.get(project), `/api/projects/${encodeURIComponent(project)}/text-layout?${query.toString()}`),
  );
}

/** Every layer, flattened, with the group each one sits in. */
export function flatten(
  layers: readonly Layer[],
  parent: string | null = null,
  depth = 0,
  out: Array<{ layer: Layer; parent: string | null; depth: number }> = [],
): Array<{ layer: Layer; parent: string | null; depth: number }> {
  for (const layer of layers) {
    out.push({ layer, parent, depth });
    if (layer.type === "group") {
      flatten(layer.children ?? [], layer.id, depth + 1, out);
    }
  }
  return out;
}

/** Whether the engine will refuse to change this layer. */
export function isEditable(layer: Layer): boolean {
  return !layer.protected && !layer.readOnly && !layer.locked;
}

/** Why it is not editable, for saying so rather than just greying it out. */
export function whyNotEditable(layer: Layer): string | null {
  if (layer.protected) return "protected — no tool can change this layer";
  if (layer.readOnly) return "read-only — inspectable but never mutable";
  if (layer.locked) return "locked — unlock it to make changes";
  return null;
}
