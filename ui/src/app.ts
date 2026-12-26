// The reference interface.
//
// There is no canvas library and no second renderer (PRD §16.3). The canvas is
// the engine's own render, shown as an image, with plain DOM elements
// positioned on top of it for selection and handles.
//
// It shows the *rasterized* render rather than the SVG, and that is the whole
// point of the decision rather than a departure from it. A browser handed the
// SVG would re-render it — with its own fonts, not the pinned files in the
// font store — so the preview would differ from the export exactly where this
// project cares most. The PNG is byte-for-byte what `export` writes, so "what
// you see is what you get" is true by construction. Showing an image also
// means no document content is ever parsed as markup by the page.
//
// Selection lives here and only here (amended FR-7). Every edit is an
// Operation sent to the one endpoint, carrying the version the UI last read.

import * as api from "./api.js";
import type { Document, Layer, Operation } from "./api.js";
import type { Activity, Agent, ServerEvent } from "../../schema/event.js";
import { activityBox, configureActivity, markAgentEdit, setActivity, setActivityAgents, showHomeActivity, type ActivityEntry } from "./activity.js";
import { mergeActivity, prependActivity, projectActivity, workspaceActivity } from "./activity-feed.js";
import { listenToEvents } from "./live-events.js";
import { mountAgents } from "./agents.js";
import { mountExport, type ReviewTarget } from "./export-mantine.js";
import {
  placedAssetSize,
  modifierResizedBounds,
  resizeItemInSelection,
  resizedBounds,
  resizedRotatedBounds,
  rotatedRectBounds,
  selectionBounds,
} from "./geometry.js";
import { resizePreviewLayers, resizePreviewMatrix } from "./resize-preview.js";
import { LatestRequest } from "./latest-request.js";
import { trackStageSelection } from "./stage-selection.js";
import { selectionTools } from "./selection-tools.js";
import { buttonPresses } from "./button-presses.js";
import {
  basePreviewScale,
  canvasLayout,
  canvasLimits,
  clampZoom,
  engineRendersRegions,
  isRegionAnswer,
  needsSharpRegion,
  pasteboardMargins,
  pngSize,
  previewRegion,
  regionCovers,
  visibleCanvasRect,
  type Insets,
  type PreviewRegion,
  type ScreenRect,
} from "./viewport.js";
import { appendInstalledFontSpecimen, facesOf, releaseFontSpecimens } from "./fonts.js";
import type { FontSelector } from "./fonts.js";
import { mountFontSelectorMantine as mountFontSelector } from "./font-selector-mantine.js";
import { mountFontsMantine } from "./fonts-mantine.js";
import { formatCount, formatNumber, getLocale, setLocale, t as translate, type MessageKey } from "./i18n.js";
import { ActionQueue } from "./queue.js";
import type { EditWatch, QueueSettlement, StepKind } from "./queue.js";
import { mountProjectCreate } from "./project-create-mantine.js";
import { stepActor, stepLabel } from "./activity-view.js";
import { mountNamePrompt } from "./name-prompt-mantine.js";
import { mountLayoutGuides } from "./layout-guides-mantine.js";
import { mountStepQuestion } from "./step-question-mantine.js";
import { StepLedger, type Direction } from "./steps.js";
import { goesOn, newPress, type Press } from "./undo-trail.js";
import { dropdownOf, KEY_CONTROLS, KeyboardOwner, panelHome, placeOf } from "./panel-focus.js";
import { buttonHasKeys, buttonUse, clickFor, layerMoved, leaveButton, studioActs, tabUsed } from "./used-button.js";
import { enterPresses } from "./enter-key.js";
import { pressHold } from "./press-hold.js";
import { CHART_TYPE_LABELS, mountGeneratedDialog } from "./generated-mantine.js";
import { mountSettings, type SettingsGroup } from "./settings-mantine.js";
import { updates } from "./studio-update.js";
import { saveView, returnedView, forgetView, canSaveView, type SavedView } from "./update-view.js";
import {
  CANVAS_FIELDS, INSET_NAMES, canvasOperation, canvasWithSent, changeBackground, changeField, draftIsEmpty, draftResizes, emptyDraft,
  fieldProblem, fieldText, mergeDrafts, noSafeArea, overtakenFields, pruneDraft, readDraft, sidesLinked, storedText,
  type CanvasDraft, type CanvasField, type InsetName,
} from "./canvas-draft.js";
import { mountProjectPicker } from "./project-picker-mantine.js";
import { mountTemplates, type TemplateDraft } from "./templates-mantine.js";
import { MAX_TABS, TabList, parseOpenTabs, type TabEntry } from "./tabs.js";
import { planPageSetOpen } from "./page-sets.js";
import { refusalMessage } from "./refusals.js";
import { tellWaitingEdits } from "./waiting-edits.js";
import { mountProjectTabs } from "./project-tabs-mantine.js";
import { SHORTCUTS, shortcutHint, shortcutScopes, type ShortcutId } from "./shortcuts.js";
import { pagePreference, savePagePreference, panelPreference, savePanelPreference } from "./preferences.js";
import { shownBleed, SIDES, type Side } from "./measure.js";
import { GuideGesture, type GuideDrag } from "./guide-gesture.js";
import { guideProblemMessage, mountGuidePanel, showGuides } from "./guides-mantine.js";
import { editedGuides, GuideProblem, guidesOf, guidesOperation, onPage, type GuideEdit } from "./guides.js";
import { DRAG_START, hasLine, resizeMarks, SNAP_DISTANCE, snapLines, snapMove, snapResize, type SnapLines, type SnapMark } from "./snapping.js";
import { darkPaper } from "./measure.js";
import { guidePlace, overlaySwitches, PageOverlays, RULER_SIZE, subscribeOverlays, toggleOverlay } from "./page-overlays.js";
import { mountCommandPalette, type StudioCommand } from "./command-palette.js";
import { mountStructurePanel, type DockView, type ReorderPosition, type StructureSnapshot } from "./structure-mantine.js";
import { dropPaintDrafts, keepPickerClosed, keepPopoverOpen, mountPaintInput, equalPaints, setPaintDocument } from "./paint-input.js";
import { mountRunsEditor, type RunsSubmit } from "./text-runs-mantine.js";
import { newRun, runsKey, runsOperation, startRuns, type RunsCapture, type RunsDraft } from "./text-runs.js";
import { mountCanvasImageInput } from "./canvas-image-input.js";
import { mountCanvasAnchorPicker, type CanvasAnchor } from "./canvas-anchor-mantine.js";
import { batchMantinePortals, registerLocaleRefresh } from "./mantine-root.js";
import { mountInspectorField, mountInspectorButton, mountInspectorCheckbox } from "./inspector-controls-mantine.js";
import { mountAppearancePicker } from "./appearance-picker.js";
import { mountContextMenu, type ContextMenuItem } from "./context-menu-mantine.js";
import { HOME_PAGE_SIZE, HomeModel, projectListKey, type ProjectList } from "./home.js";
import { HomeThumbnails } from "./home-thumbnails.js";
import { mountStudioHome } from "./studio-home.js";
import { OVERLAYS, setPanelsHidden as setCanvasPanelsHidden } from "./canvas-surface.js";
import {
  activeIndex, chooseActivePage, PageListReads, pageAfterRemoval, pageAfterStep, pageParameter, rememberPage, rememberedPage,
  setPageActions, setPageView, stackLayout,
} from "./pages.js";
import { PageStackView, type Picture, type StackPageInfo } from "./page-stack.js";
import { RETRY_DELAYS } from "./preview-queue.js";
import {
  mountAgentIndicator,
  mountStatusChrome,
  currentStatusKind,
  setAgentCount,
  setFontCount,
  setUpdateStatus,
  setConsentVisible,
  setDocumentDimensions,
  setSaveIndicator,
  setStatusKind,
  currentStatusMessage,
  currentStatusSecond,
  setStatusMessage,
  setStatusSecond,
  setUpdateBanner,
} from "./status-chrome.js";
import { positionPopoverIsOpen, setPositionPopoverOpen } from "./position-popover-mantine.js";
import { mountDockSection } from "./dock-section-mantine.js";
import { allowThumbnails, clearThumbnails, releaseThumbnails, setThumbnailBusy, setThumbnailGate, thumbnailsSettle, THUMBNAIL_LAYER_LIMIT } from "./layer-thumbnails.js";
import { setAssetUploadHandler } from "./chrome.js";
import { assetLabel, setAssetInsertHandler, setProjectAssets } from "./project-assets.js";

// Start these independent reads while the editor mounts. All three are
// shared by startup, the tab restore and Home.
const firstList = workspaceProjects().catch((error: unknown) => ({ error }));
const firstTabs = api.openTabs().catch(() => null);
const firstServerInfo = api.serverInfo();

interface State {
  project: string | null;
  document: Document | null;
  /** The presets this document offers, as last read. */
  presets: api.Preset[];
  /** The slots this document offers, as last read. */
  slots: api.Slot[];
  /** Ids the user has selected. The engine never hears about this. */
  selection: string[];
  /** Layer being dragged, and where the drag started. */
  drag: {
    ids: string[];
    mode: "move" | "resize" | "rotate";
    handle?: string;
    startX: number;
    startY: number;
    pointerId: number;
    capture: Element;
    project: string;
    /** The page the drag started on. */
    document: string;
    version: number;
    /** The state of the layers that the person saw at the start. */
    basis: Basis | null;
    generation: number;
    shift: boolean;
    alt: boolean;
    epoch: number;
    invalid?: boolean;
    cancelled?: boolean;
    next?: { x: number; y: number; width: number; height: number };
    measurement?: { width: number; epoch: number; pending: Promise<void>; height?: number };
    bounds: { x: number; y: number; width: number; height: number };
    origins: Array<{
      id: string;
      x: number;
      y: number;
      absoluteX: number;
      absoluteY: number;
      width: number;
      height: number;
      rotation: number;
      layer: Layer;
    }>;
    /** Text boxes resize their layout area; their rendered glyphs never scale. */
    preserveSelectionScale?: boolean;
    lastDelta?: { x: number; y: number };
    /** The pointer went far enough. Until then this is a click, and it changes nothing. */
    moved: boolean;
    /** Where the pointer is now, in CSS pixels. */
    pointer: { x: number; y: number };
    /** Where the canvas was in the window at the start, in CSS pixels, and its canvas pixels for each CSS pixel. */
    start: { left: number; top: number; scale: number };
    /** The person holds the key that turns snapping off. */
    free: boolean;
    /** The canvas box of the layers with their rotation. This box snaps. */
    box: { x: number; y: number; width: number; height: number };
    /** The lines that attract, for one state of the page and the switches. */
    snap?: { key: string; lines: SnapLines | null };
    /** The lines that show. The release saves exactly these places. */
    marks: SnapMark[];
    /** The rotation of the drag, in degrees. */
    turn: number;
    previewActive?: boolean;
    /**
     * Where the adopted painted preview already sits, in document units.
     * Set when a new drag begins on pixels an earlier commit painted; the
     * preview then moves by `adoptedDelta + (dx, dy)`, so the layer never
     * jumps back to where the canvas image — still the older render —
     * shows it.
     */
    adoptedDelta?: { x: number; y: number };
  } | null;
  zoom: number | null;
  /**
   * Where the top-left corner of the canvas is, in CSS pixels from the
   * top-left corner of the stage viewport. `null` centres the canvas: a
   * project that was never moved, and Fit.
   */
  pan: { x: number; y: number } | null;
  editingText: { id: string; original: string } | null;
}

function blankState(project: string | null): State {
  return {
    project,
    document: null,
    presets: [],
    slots: [],
    selection: [],
    drag: null,
    zoom: null,
    pan: null,
    editingText: null,
  };
}

/**
 * The editor state of the visible tab.
 *
 * Each open project tab owns one `State` in its `TabRecord`. This variable
 * points at the record of the visible tab, so every function that reads
 * `state` reads the visible tab. A tab switch points it at another record; it
 * never copies one tab's state into another. With no tab open it points at a
 * blank state that belongs to no project.
 */
let state: State = blankState(null);

/** Everything one project tab keeps while another tab is visible. */
interface TabRecord {
  state: State;
  layerQuery: string;
  historySnapshot: api.HistoryResponse | null;
  activeDock: DockView;
  /**
   * The open Add panel section, or `null` when the Add panel is closed.
   * Absent until the tab is first hidden: a new tab keeps the panel as it is.
   */
  addSection?: string | null;
  templateOpen?: boolean;
  templateDraft: TemplateDraft | null;
  /** Canvas settings that are not applied yet, by page. */
  canvasDrafts: Map<string, CanvasDraft>;
  /** Versions can repeat after undo. Count actual changes instead. */
  thumbnailRevision: number;
}

function newTabRecord(project: string): TabRecord {
  return {
    state: blankState(project),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: new Map(),
    thumbnailRevision: 0,
  };
}

const tabs = new TabList<TabRecord>();

// --- the action queue and the interaction measurements ------------------------
//
// Every interface action that talks to the engine goes through one serial
// queue. Before it existed, an action that arrived while another was in
// flight was dropped with no message, so a fast human lost edits — the
// "rapid actions rejected" report. The queue never drops: each action runs
// after the ones before it, and only a newer action that sets the same
// property of the same layer may replace one that has not run yet.

const queue = new ActionQueue();
tellWaitingEdits(() => queue.writing);
// Drafts survive inspector remounts and remain tied to their original document.
const runsDrafts = new Map<string, RunsDraft>();

/** One measured interaction, for the `?perf` overlay and the exit test. */
interface PerfRecord {
  label: string;
  ok: boolean;
  superseded: boolean;
  at: number;
  waitedMs: number;
  ranMs: number | null;
  /** When the authoritative preview for the outcome was shown, if yet. */
  previewSettledAt: number | null;
}

const perf: PerfRecord[] = [];
let failures = 0;

queue.onSettled = (settlement: QueueSettlement): void => {
  if (!settlement.ok && !settlement.superseded) failures++;
  perf.push({
    label: settlement.label,
    ok: settlement.ok,
    superseded: settlement.superseded,
    at: performance.now() - settlement.waitedMs,
    waitedMs: settlement.waitedMs,
    ranMs: settlement.ranMs,
    previewSettledAt: null,
  });
  if (perf.length > 50) perf.shift();
  drawPerfOverlay();
};

function setSaveState(iconName: string, key: "save.working" | "save.allChangesSaved" | "save.needsAttention"): void {
  setSaveIndicator(iconName, key);
}

/**
 * Whether the queue is running an action. Kept outside the tab records: the
 * queue belongs to the page, and a tab switch is itself a queued action.
 */
let queueBusy = false;
/** An edit of the running series was refused. A later success does not cover that message. */
let refusalStands = false;
/** Counts the edits. An edit that started after the refusal has its own message. */
let editsStarted = 0;
let refusedAt = 0;
function noteRefusal(): void {
  refusalStands = true;
  refusedAt = editsStarted;
}
/** The refusal of the series before this one. It goes when this series succeeds. */
let oldRefusal: string | null = null;
/**
 * The first line, while it has text that the person typed and that is in no
 * other place. Each later message then goes to the second line. The next own
 * action that starts in an empty queue ends this.
 */
let typedText: string | null = null;
/** Counts the series: from the first action until the queue is empty. */
let series = 0;
/** The reason of a refusal that the status shows: its series, and whether it is on the second line. */
let reason: { series: number; second: boolean } | null = null;
/** The last undo or redo that changed nothing while a reason stood. */
let nothingDone: { series: number; message: string; refused: boolean } | null = null;

queue.onActiveChange = (active: boolean, background: boolean): void => {
  if (active && !queueBusy) {
    series += 1;
    refusalStands = false;
    if (!background) {
      oldRefusal = currentStatusKind() === "error" ? currentStatusMessage() : null;
      typedText = null;
    }
  }
  queueBusy = active;
  if (background) return;
  if (active) {
    if (!refusalStands && typedText === null) setStatusKind("info");
    setSaveState("ph-circle-notch", "save.working");
  } else {
    if (currentStatusKind() !== "error") {
      if (oldRefusal !== null && currentStatusMessage() === oldRefusal) {
        const press = nothingDone;
        say("");
        if (press?.series === series) showNothingDone(press.message, press.refused);
      }
      oldRefusal = null;
    }
    if (currentStatusKind() !== "error") setSaveState("ph-check-circle", "save.allChangesSaved");
    else if (refusalStands || typedText !== null) setSaveState("ph-warning-circle", "save.needsAttention");
  }
};

/** Stamps the preview arrival on the newest interaction still missing one. */
function markPreviewSettled(): void {
  for (let i = perf.length - 1; i >= 0; i--) {
    const record = perf[i];
    if (record && record.previewSettledAt === null) {
      record.previewSettledAt = performance.now();
      break;
    }
  }
  drawPerfOverlay();
}

const perfOverlayEnabled = new URLSearchParams(window.location.search).has("perf");
(window as unknown as { __assemblashPerf?: PerfRecord[] }).__assemblashPerf = perf;

/** A one-line diagnostic of the last interaction, shown only with `?perf`. */
function drawPerfOverlay(): void {
  if (!perfOverlayEnabled) return;
  let overlay = document.getElementById("assemblash-perf");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "assemblash-perf";
    overlay.setAttribute(
      "style",
      "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace"
        + ";background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px"
        + ";pointer-events:none;white-space:pre",
    );
    document.body.append(overlay);
  }
  const last = perf[perf.length - 1];
  const total = last && last.previewSettledAt !== null
    ? `${Math.round(last.previewSettledAt - last.at)}ms`
    : "…";
  overlay.textContent = last
    ? `${last.label}: waited ${last.waitedMs}ms, ran ${last.ranMs ?? "–"}ms, settled ${total}`
      + `\nqueue ${queue.size}, records ${perf.length}`
    : "no interactions yet";
}

/**
 * What a new shape is painted with, and what the inspector offers a shape
 * that has no paint at all.
 *
 * The operation layer applies no default of its own — a create that names
 * neither produces an invisible shape — so the defaults a person gets are
 * decided here, once, and the same numbers stand behind the Add panel and
 * the inspector.
 */
const SHAPE_FILL_COLOUR = "#3366cc";

/** UI colour pickers edit solid colours only. Keep gradients intact and make
 * controls that cannot represent them read-only instead of flattening them. */
function solidColour(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function colourDescription(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "kind" in value) return translate("paint.gradient");
  return "";
}
const SHAPE_STROKE_COLOUR = "#111111";
const SHAPE_STROKE_WIDTH = 2;

/** The clip shapes this build draws. A clip of any other shape is shown as
 * itself, never replaced with one of these. */
const CLIP_SHAPES = ["rect", "ellipse"] as const;

/**
 * The `shape` of a layer's clip, or `null` when the layer has no clip.
 *
 * The generated `Clip` widens to `unknown`, because its catch-all arm carries
 * any JSON a newer build might write. So the shape is read once, defensively,
 * here — the same rule `api.shapeKindOf` follows for a shape kind. A clip
 * this build does not know is reported as itself.
 */
function clipShapeOf(layer: Layer): string | null {
  const clip: unknown = layer.clip;
  if (clip && typeof clip === "object" && !Array.isArray(clip)) {
    const shape = (clip as Record<string, unknown>)["shape"];
    if (typeof shape === "string") return shape;
  }
  return null;
}

/** A clip rect's corner radius, with the engine's default of 0 applied. */
function clipRadiusOf(layer: Layer): number {
  const clip: unknown = layer.clip;
  if (clip && typeof clip === "object" && !Array.isArray(clip)) {
    const radius = (clip as Record<string, unknown>)["cornerRadius"];
    if (typeof radius === "number") return radius;
  }
  return 0;
}

/** A layer's crop, or `null` when it draws the whole image. */
function cropOf(layer: Layer): { x: number; y: number; width: number; height: number } | null {
  if (layer.type !== "image") return null;
  const crop: unknown = layer.crop;
  if (crop && typeof crop === "object" && !Array.isArray(crop)) {
    const held = crop as Record<string, unknown>;
    const x = held["x"];
    const y = held["y"];
    const width = held["width"];
    const height = held["height"];
    if (
      typeof x === "number" && typeof y === "number" &&
      typeof width === "number" && typeof height === "number"
    ) {
      return { x, y, width, height };
    }
  }
  return null;
}

/** The asset a layer draws, or `null` when the layer draws none. */
function assetOf(layer: Layer): { width?: number | null; height?: number | null } | null {
  if (layer.type !== "image" && layer.type !== "svg") return null;
  return (state.document?.assets ?? []).find((one) => one.id === layer.asset) ?? null;
}

interface DragPreviewCache {
  key: string;
  baseUrl?: string;
  selectionUrl?: string;
  pending: Promise<void>;
  items?: Array<{ id: string; url: string }>;
  itemsPending?: Promise<void>;
}

let dragPreviewCache: DragPreviewCache | null = null;
let dragGeneration = 0;
let pendingResize: NonNullable<State["drag"]> | null = null;

/**
 * The blob URLs a painted drag preview is showing. They live until the
 * preview is unmounted, not until the cache is replaced: between a commit
 * and the authoritative render's arrival, these pixels are the only honest
 * picture of the document the page has.
 */
let paintedPreviewUrls: string[] = [];
/**
 * The document version a painted preview's pixels depict, when one is
 * painted outside a drag. A commit paints its prediction and names the
 * version it asked the engine for; the preview of that version then takes
 * over, and anything else — another actor, an undo — takes the preview down.
 */
let paintedPreviewVersion: number | null = null;
/** Where the painted selection image sits, in document units. */
let paintedPreviewOrigin: { x: number; y: number } | null = null;

function el<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`missing element #${id}`);
  return found as T;
}

function localizedSpan(key: MessageKey): HTMLSpanElement {
  const span = document.createElement("span");
  span.dataset["i18n"] = key;
  span.textContent = translate(key);
  return span;
}

const settings = mountSettings();
const palette = mountCommandPalette(el("command-palette-root"));
let layerQuery = "";
/** The layer whose name field the list opens. A new object for each request. */
let layerRename: { id: string } | null = null;
let historySnapshot: api.HistoryResponse | null = null;
let activeDock: DockView = "layers";
/** The layers and their order from the start of a drag in the Layers panel. */
let layerDrag: Basis | null = null;
const structurePanel = mountStructurePanel(el<HTMLElement>("structure-panel"), {
  document: null,
  selectedIds: [],
  query: layerQuery,
  history: historySnapshot,
  dock: activeDock,
}, {
  setQuery(query) {
    layerQuery = query;
    drawLayers();
  },
  select(id, additive) {
    state.selection = additive
      ? state.selection.includes(id) ? state.selection.filter((one) => one !== id) : [...state.selection, id]
      : [id];
    drawLayers();
    drawOverlay();
    drawInspector();
    if (window.matchMedia("(max-width: 720px)").matches && selectedLayer()?.type !== "text") {
      setStructureOpen(false);
    }
  },
  toggleVisibility(id) {
    const layer = state.document && api.flatten(api.layersOf(state.document)).find((row) => row.layer.id === id)?.layer;
    if (layer) void send(layer.visible === false ? "show layer" : "hide layer", { op: "setVisible", id, visible: layer.visible === false } as Operation);
  },
  toggleLocked(id) {
    const layer = state.document && api.flatten(api.layersOf(state.document)).find((row) => row.layer.id === id)?.layer;
    if (layer) void send(layer.locked ? "unlock layer" : "lock layer", { op: "setLocked", id, locked: !layer.locked } as Operation);
  },
  renameStarts(id) { openFor("rename", [id]); },
  rename(id, name) {
    actOn(openedFor.get("rename") ?? null, () => void send("rename layer", { op: "rename", id, name: name || undefined } as Operation));
  },
  dragStarts() {
    // The target is not known yet, so this has every layer with its place in its list.
    const doc = state.document;
    layerDrag = doc && openFor("drag", api.flatten(api.layersOf(doc)).map(({ layer }) => layer.id));
  },
  dragEnds() {
    if (layerDrag) heldBases.delete(layerDrag);
    layerDrag = null;
  },
  reorder(draggedId, targetId, position: ReorderPosition) {
    const drag = layerDrag;
    layerDrag = null;
    if (!drag) return;
    heldBases.delete(drag);
    // The layer and the list that it goes to must be as they were at the start.
    const opened: Basis = { ...drag, ids: [draggedId, targetId], seen: new Map([draggedId, targetId].map((id) => [id, drag.seen.get(id) ?? ""])), checked: null };
    // The place is above the target, or on top in a group, in the page that the
    // edit goes to: an own edit before it can change the list.
    const into = position.at === "in" && position.parent === targetId;
    const asDropped = { op: "reorder", id: draggedId, to: position } as Operation;
    const placeIn = (doc: Document) => {
      const flat = api.flatten(api.layersOf(doc));
      return (id: string | null | undefined) => flat.find(({ layer }) => layer.id === id);
    };
    /** A layer went away, or the target is in the layer that is dropped on it. */
    const isGone = (doc: Document): boolean => {
      const place = placeIn(doc);
      let at = place(targetId);
      if (!at || !place(draggedId)) return true;
      while (at && at.layer.id !== draggedId) at = place(at.parent);
      return Boolean(at);
    };
    let refused = false;
    const step = (doc: Document): Operation | null => {
      if (isGone(doc)) {
        // The server refuses a drop of a group on a layer in it, with its reason.
        if (refused) return asDropped;
        // The place that the person saw is gone. Another place would be a guess.
        throw new api.ApiError("versionConflict", "edit not made", null);
      }
      const place = placeIn(doc);
      const parent = into ? targetId : place(targetId)?.parent ?? null;
      const group = parent === null ? null : place(parent)?.layer;
      const list = group ? (group.type === "group" ? group.children ?? [] : []) : api.layersOf(doc);
      const others = list.filter(({ id }) => id !== draggedId);
      const index = into ? others.length : others.findIndex(({ id }) => id === targetId) + 1;
      if (list[index]?.id === draggedId) return null;
      // Without a number, the server puts it on top, also above a layer that
      // another client adds before this edit.
      if (into) return asDropped;
      return { op: "reorder", id: draggedId, to: parent === null ? { at: "root", index } : { at: "in", parent, index } } as Operation;
    };
    actOn(opened, () => {
      // A drop at the same place is no step.
      refused = state.document !== null && isGone(state.document);
      if (!pendingEdits.size && state.document && !step(state.document)) return;
      void send("reorder layer", step);
    });
  },
  presses: {
    down: (event) => selectionPresses.down(event),
    click: (event) => selectionPresses.click(event),
  },
  undo() { dom.undo.click(); },
  redo() { dom.redo.click(); },
  showDock(view) { showDock(view); },
  contextMenu(_id, x, y) {
    drawOverlay();
    drawInspector();
    openContextMenu(x, y);
  },
});
// No thumbnail request starts while a gesture or a text edit runs.
function readyForImages(): boolean {
  return dom.canvas.dataset["view"] !== "moving" && dom.canvas.dataset["view"] !== "loading" &&
    !state.drag && !pendingResize && !state.editingText && !dom.overlay.querySelector(".selection-marquee");
}
setThumbnailGate(readyForImages);
// The engine renders its own document. While an action is on its way, that
// document can be newer than the layer that a thumbnail is stored for.
setThumbnailBusy(() => queue.active);
const contextMenuController = mountContextMenu(el<HTMLElement>("context-menu-root"));
const dom = {
  newProject: el<HTMLButtonElement>("new-project"),
  home: el<HTMLButtonElement>("home-button"),
  projectAdd: el<HTMLButtonElement>("project-add"),
  projectMenu: el<HTMLElement>("project-menu"),
  workspace: el<HTMLElement>("workspace"),
  renameProject: el<HTMLButtonElement>("rename-project"),
  duplicateProject: el<HTMLButtonElement>("duplicate-project"),
  deleteProject: el<HTMLButtonElement>("delete-project"),
  reload: el<HTMLButtonElement>("reload"),
  get search(): HTMLInputElement { return el<HTMLInputElement>("project-search"); },
  canvasEmpty: el<HTMLDivElement>("canvas-empty"),
  canvas: el<HTMLDivElement>("canvas"),
  canvasImage: el<HTMLImageElement>("canvas-image"),
  overlay: el<HTMLDivElement>("overlay"),
  pageStack: el<HTMLDivElement>("page-stack"),
  structure: el<HTMLElement>("structure-panel"),
  layerSearch: el<HTMLInputElement>("layer-search"),
  inspector: el<HTMLDivElement>("inspector"),
  advancedInspector: el<HTMLDivElement>("advanced-inspector"),
  propertiesPanel: el<HTMLElement>("properties-panel"),
  propertiesTab: el<HTMLButtonElement>("properties-tab"),
  history: el<HTMLOListElement>("history"),
  layersTab: el<HTMLButtonElement>("layers-tab"),
  historyTab: el<HTMLButtonElement>("history-tab"),
  layersView: el<HTMLElement>("layers-view"),
  historyView: el<HTMLElement>("history-view"),
  historyShortcut: el<HTMLButtonElement>("history-shortcut"),
  statusChromeRoot: el<HTMLDivElement>("status-chrome-root"),
  version: el<HTMLSpanElement>("version"),
  selectTool: el<HTMLButtonElement>("select-tool"),
  addPanel: el<HTMLElement>("add-panel"),

  addPanelTitle: el<HTMLHeadingElement>("add-panel-title"),
  addPanelClose: el<HTMLButtonElement>("add-panel-close"),
  dockToggle: el<HTMLButtonElement>("dock-toggle"),
  addText: el<HTMLButtonElement>("add-text"),
  addShape: el<HTMLButtonElement>("add-shape"),
  addImage: el<HTMLButtonElement>("add-image"),
  addFonts: el<HTMLButtonElement>("add-fonts"),
  uploadFeedback: el<HTMLDivElement>("upload-feedback"),
  openTemplates: el<HTMLButtonElement>("open-templates"),
  deleteLayer: el<HTMLButtonElement>("delete-layer"),
  groupLayers: el<HTMLButtonElement>("group-layers"),
  undo: el<HTMLButtonElement>("undo"),
  redo: el<HTMLButtonElement>("redo"),
  exportButton: el<HTMLButtonElement>("export"),
  shutdown: el<HTMLButtonElement>("shutdown"),
  agents: el<HTMLButtonElement>("agents"),
  positionPopover: el<HTMLDivElement>("position-popover"),
  positionClose: el<HTMLButtonElement>("position-close"),
  positionFields: el<HTMLDivElement>("position-fields"),
  contextMenu: el<HTMLDivElement>("context-menu"),
  stageViewport: el<HTMLDivElement>("stage-viewport"),
  canvasControlsRoot: el<HTMLDivElement>("canvas-controls-root"),
  stage: el<HTMLDivElement>("stage"),
  zoomOut: el<HTMLButtonElement>("zoom-out"),
  zoomValue: el<HTMLButtonElement>("zoom-value"),
  zoomIn: el<HTMLButtonElement>("zoom-in"),
  zoom100: el<HTMLButtonElement>("zoom-100"),
  zoomFit: el<HTMLButtonElement>("zoom-fit"),
  editCanvas: el<HTMLButtonElement>("edit-canvas"),
  panelsToggle: el<HTMLButtonElement>("panels-toggle"),
  get templatesPanel(): HTMLElement { return el<HTMLElement>("templates"); },
  templatesToggle: el<HTMLButtonElement>("templates-toggle"),
  get templatesClose(): HTMLButtonElement { return el<HTMLButtonElement>("templates-close"); },
  settings: el<HTMLButtonElement>("settings"),
  settingsForm: el<HTMLFormElement>("settings-form"),

  settingFollow: el<HTMLInputElement>("setting-follow"),
  settingLanguage: el<HTMLSelectElement>("setting-language"),
  settingsFontsOpen: el<HTMLButtonElement>("settings-fonts-open"),
  settingUpdateCheck: el<HTMLInputElement>("setting-update-check"),
  updateNote: el<HTMLParagraphElement>("update-note"),
  canvasHints: el<HTMLParagraphElement>("canvas-hints"),
};

const selectionPresses = buttonPresses(
  (target) => target instanceof Element ? target.closest<HTMLElement>("[data-selection-action]") : null,
  selectionPress,
  () => { drawSelectionTools(); drawLayers(); },
);
const floatingTools = selectionTools(el<HTMLElement>("selection-tools-root"), dom.stageViewport, stageInsets, selectionPresses);
mountStatusChrome(
  dom.statusChromeRoot,
  (consent) => { void recordConsent(consent); },
  (version) => {
    savePagePreference(BANNER_DISMISSED_KEY, version);
    setUpdateBanner(null);
  },
);
mountAgentIndicator(el<HTMLElement>("agents-indicator-root"));

const projectPicker = mountProjectPicker({
  openProject: (projectId) => { tabUsed(); openFromQueue(projectId); },
  search: () => { void guard("search", async () => { await loadProjects(undefined, true); }, "read"); },
  openPageSet: (name) => {
    cancelDrag();
    void guard("open page set", () => openPageSet(name), "read");
  },
  openChanged: (open) => {
    // The list is in the menu of the add button. The menu shows with the list.
    const control = dom.projectMenu.parentElement!;
    const hadFocus = dom.projectMenu.contains(document.activeElement);
    control.toggleAttribute("data-open", open);
    dom.projectAdd.setAttribute("aria-expanded", String(open));
    if (!open && hadFocus) dom.projectAdd.focus();
  },
}, document.querySelector<HTMLElement>(".project-combobox")!);
dom.projectAdd.addEventListener("click", () => projectPicker.setOpen());
// The project menu is a dialog. Escape closes it from each control in it and
// gives the focus back to the button that opened it. The event stops here:
// the window handler would close the drawer or clear the selection.
dom.projectMenu.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !dom.projectMenu.parentElement!.hasAttribute("data-open")) return;
  event.preventDefault();
  event.stopPropagation();
  projectPicker.setOpen(false);
  dom.projectAdd.focus();
});
// The menu closes when the focus goes to a control that is not in it. A
// focus that goes to no control keeps the menu: a press on the menu itself
// and a change of window do that.
dom.projectMenu.addEventListener("focusout", (event) => {
  if (!dom.projectMenu.parentElement!.hasAttribute("data-open")) return;
  const next = event.relatedTarget;
  if (!(next instanceof Node) || dom.projectMenu.contains(next) || dom.projectAdd.contains(next)) return;
  projectPicker.setOpen(false);
});

const namePrompt = mountNamePrompt();
const stepQuestion = mountStepQuestion();
const generatedDialog = mountGeneratedDialog();
const layoutGuides = mountLayoutGuides<EditTarget>({
  target() {
    // One of the two is open: the question has the keyboard.
    if (stepQuestion.isOpen()) return null;
    const target = shownTarget();
    return target && { target, page: guidePage(target) };
  },
  apply: editGuides,
  waits(target) {
    if (canvasForm?.form.isConnected) canvasForm.keep();
    const texts = tabs.active?.record.canvasDrafts.get(target.document)?.texts ?? {};
    return Object.keys(texts).some((field) => !field.startsWith("bleed."));
  },
  canvas: dom.canvas,
});

function requestName(
  titleKey: MessageKey,
  labelKey: MessageKey,
  confirmKey: MessageKey,
  submit: (name: string) => void,
): void {
  namePrompt.request(titleKey, labelKey, confirmKey, submit);
}

function say(message: string, kind: "info" | "error" = "info"): void {
  if (typedText === null) setStatusMessage(message, kind);
  else setStatusSecond(message, kind);
  reason = null;
}

/**
 * Says why a change of the person was refused. Only this reason stays beside
 * the result of an undo. A notice with the colour of an error does not:
 * nothing was refused.
 */
function sayRefusal(message: string): void {
  say(message, "error");
  reason = { series, second: typedText !== null };
}

/**
 * Says text that the person typed, when this message is the only place for it.
 * The newest text is in front: the line can be too narrow for two.
 */
function sayTyped(message: string): void {
  typedText = typedText === null ? message : `${message} ${typedText}`;
  setStatusMessage(typedText, "error");
  reason = null;
}

/**
 * Says what an undo or a redo did. The reason of a refusal before it in the
 * same series stays, and the result gets the second line, when that is free.
 */
function sayResult(message: string): void {
  if (reason?.series !== series || !refusalStands) say(message);
  else if (!reason.second) setStatusSecond(message);
}

/**
 * Says that an undo or a redo did nothing. This never replaces the reason of a
 * refusal, also when that one is old. `refused` is false after a question.
 */
function sayNothingDone(direction: Direction, refused: boolean): void {
  const message = translate(direction === "undo" ? "steps.notUndone" : "steps.notRedone");
  if (!reason) return showNothingDone(message, refused);
  if (!reason.second) setStatusSecond(message);
  nothingDone = { series, message, refused };
}
function showNothingDone(message: string, refused: boolean): void {
  // This is no reason of a refusal: the next result can replace it.
  say(message, refused ? "error" : "info");
  oldRefusal = null;
  if (!refused) return;
  refusalStands = true;
  setSaveState("ph-warning-circle", "save.needsAttention");
}

/**
 * The font store, as the Fonts panel last read it.
 *
 * This is the data behind the font selector (register DEF-27): families are
 * the only values a selector may commit, and the faces are what the weight
 * control offers. It is refilled by the Fonts panel's own reload, so an
 * import, removal, or install updates every open selector.
 */
const fontStore: api.FontStoreListing = { families: [], faces: [] };
let fontRevision: string | null = null;

/**
 * Refusals a Properties control shows beside itself, keyed by control.
 *
 * Filled when the engine refuses what a control sent; cleared when that
 * control sends again and when the selection changes, so a message never
 * outlives the edit it was about.
 */
const shapeControlErrors = new Map<string, string>();
let shapeControlErrorsSelection = "";

/**
 * Runs something that talks to the engine, reporting whatever it refuses.
 *
 * The action is queued, not dropped: `guard` returns a promise that settles
 * when the action has run (or failed) — including after waiting behind
 * earlier ones. Busy chrome and error text are the queue's and `report`'s
 * business now, so nothing here decides whether "now" is a good moment.
 */
/** `edits` is the project whose steps or pages it changes: see `watchEdits`. */
async function guard(what: string, run: () => Promise<void>, kind: "write" | "read" | "background" = "write", edits?: string, step?: StepKind): Promise<void> {
  await queue.enqueue({
    label: what,
    coalesceKey: null,
    background: kind === "background",
    reads: kind !== "write",
    edits,
    step,
    run: async () => {
      const target = shownTarget();
      try {
        await run();
      } catch (error) {
        // The message says that the page shows the current state.
        const cut = error instanceof api.ConnectionError;
        if (target && targetIsShown(target) && (cut || (error instanceof api.ApiError && error.code === "versionConflict"))) {
          await refresh().then(() => { if (cut) error.pageRead = true; }, () => {});
        }
        throw error;
      }
    },
    onError: (error) => report(what, error, kind !== "background"),
  });
}

// --- the page an edit belongs to ----------------------------------------------
//
// The id of a page is the id of its document. So the document on the screen
// says which page the person edits, and nothing else does. An edit takes its
// target when the person makes it, and the request names that page. When the
// edit leaves the queue and another page or project is on the screen, it is
// refused with a message. It never goes to the page that is there instead.

/** The project and the page that an edit belongs to. */
interface EditTarget {
  readonly project: string;
  /** The document id, which is the page id. */
  readonly document: string;
}

/** The page on the screen, as the target of an edit that starts now. */
function shownTarget(): EditTarget | null {
  return state.project && state.document ? { project: state.project, document: state.document.id } : null;
}

function targetIsShown(target: EditTarget): boolean {
  return state.project === target.project && state.document?.id === target.document;
}

/** How a request names a page: see `pageParameter` in `pages.ts`. */
function pageOf(target: EditTarget): string | null {
  const list = pageLists.get(target.project);
  if (list) return pageParameter(list, target.document);
  return api.activePage(target.project) === target.document ? target.document : null;
}

/** Refuses an action that belongs to a project that is not on the screen any more. */
function requireProject(project: string): void {
  if (state.project !== project) throw new api.ApiError("editNotSent", "edit not sent", null);
}

/** The document an edit applies to, or the refusal when it is not on the screen. */
function requireShown(target: EditTarget): Document {
  requireProject(target.project);
  if (state.document && targetIsShown(target)) return state.document;
  throw new api.ApiError("editNotSentPage", "edit not sent", null);
}

/**
 * Queues an edit that needs more than one operation, such as an upload and a
 * layer. It goes out one time, from the page as the person saw it at this
 * moment: see `writeEdit`. `write` gets that page.
 */
function guardEdit(what: string, write: EditAttempt, target = shownTarget(), done?: (result: WriteResult) => void): Promise<boolean> {
  return target ? queueEdit(what, startEdit(target, []), write, { done }) : Promise.resolve(false);
}

const knownApiErrors = {
  editNotSent: "status.editNotSent",
  editNotSentPage: "status.editNotSentPage",
  editDropped: "status.layersChanged",
  agentStepChanged: "activity.agentStepChanged",
  unauthorized: "errors.unauthorized",
  noSuchProject: "errors.noSuchProject",
  projectExists: "errors.projectExists",
  versionConflict: "errors.versionConflict",
  layersChanged: "status.layersChanged",
  saveUncertain: "errors.saveUncertain",
  requestRepeated: "errors.requestRepeated",
  projectFilesChanged: "errors.projectFilesChanged",
  folderReplaced: "errors.folderReplaced",
  projectReplaced: "errors.projectReplaced",
  projectLocked: "errors.projectLocked",
  invalidProjectId: "errors.invalidProjectId",
  malformedRequest: "errors.malformedRequest",
  payloadTooLarge: "errors.payloadTooLarge",
  invalidFilename: "errors.invalidFilename",
  unsupportedFontFormat: "errors.unsupportedFontFormat",
  unknownFontFamily: "errors.unknownFontFamily",
  layerNotFound: "errors.layerNotFound",
  invalidExportName: "errors.invalidExportName",
  pageNotSupported: "pages.generatedRootOnly",
  editorTooOld: "errors.editorTooOld",
} as const;

function apiErrorMessage(error: api.ApiError): string {
  // Page-set and export refusals name what is wrong from their details.
  const refusal = refusalMessage(error);
  if (refusal) return refusal;
  const key = knownApiErrors[error.code as keyof typeof knownApiErrors];
  return key ? translate(key) : `${error.message} (${error.code})`;
}

function connectionMessage(error: api.ConnectionError): string {
  return translate(error.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}

/** Shows a translated known refusal or the unchanged diagnostic for an unknown code. */
function report(_what: string, error: unknown, refused = true): void {
  noteRefusal();
  setSaveState("ph-warning-circle", "save.needsAttention");
  // A read that failed refused no change, so the result of an undo can replace it.
  if (refused) sayRefusal(errorMessage(error));
  else say(errorMessage(error), "error");
}

/** A refusal of Studio itself, with its text for the person. */
class Refusal extends Error {}

function errorMessage(error: unknown): string {
  if (error instanceof Refusal) return error.message;
  if (error instanceof api.ApiError) return apiErrorMessage(error);
  if (error instanceof NoFonts) return translate("fonts.noneInstalled");
  if (error instanceof GuideProblem) return guideProblemMessage(error);
  if (error instanceof api.ConnectionError) return connectionMessage(error);
  return translate("errors.unexpected", { message: String(error) });
}

/**
 * The template panel, which is a client of this page exactly as this page is
 * a client of the engine: it is handed what it needs and owns nothing else.
 */
el<HTMLElement>("add-template-section").append(el<HTMLElement>("templates-mantine-mount"));
const templates = mountTemplates({
  project: () => state.project,
  document: () => state.document,
  say,
  guard: guardProject,
  refresh: () => refresh(),
});

// Template work belongs to the same creation panel as Text, Uploads, and
// Vector. Moving the existing renderer-backed controls here avoids a second
// floating workspace covering the canvas.

const home = new HomeModel();
const homeImages = new HomeThumbnails(dom.canvasEmpty);

/**
 * The font manager, which owns the store the renderer draws from.
 *
 * Given the same handful of things the template panel gets, plus the one
 * thing only it can report: which families exist, so the shared suggestion
 * list follows an import or a removal without a page reload.
 */
const fontsPanel = mountFontsMantine({
  project: () => state.project,
  document: () => state.document,
  say,
  guard,
  refresh: () => refresh(),
  fontsChanged: (listing) => {
    setFontCount(listing.families.length);
    // The initial read and a drawer reopen need no second preview. A
    // replacement font can change every card even at the same family count.
    const revision = JSON.stringify(listing);
    if (fontRevision !== null && fontRevision !== revision) {
      homeImages.invalidate();
      tabImages.invalidate();
    }
    fontRevision = revision;
    fontStore.families = [...listing.families];
    fontStore.faces = [...listing.faces];
    drawInspector();
  },
}, el<HTMLElement>("fonts-mantine-mount"));
// Start one font read in parallel with the project list. A missing store
// does not prevent the workspace from opening.
const initialFonts = fontsPanel.reload().catch(() => { fontRevision = ""; });

const exporter = mountExport({
  project: () => state.project,
  document: () => state.document,
  pageSet: () => {
    const group = tabs.active?.group;
    return group ? { set: group.set, count: group.count } : null;
  },
  say,
  // An export writes a file and does not change the project.
  guard: (what, run) => guard(what, run, "read"),
  async settled() {
    await queue.outcome("review", async () => undefined, { background: true, reads: true });
  },
  show: showReviewed,
});

const projectCreator = mountProjectCreate({
  create: async (id, width, height, background) => {
    let created = false;
    await guard("create", async () => {
      if (!roomForProject()) return;
      await api.createProject(id, width, height, background, id);
      created = true;
      if (await openCreatedProject(id)) say(translate("projects.created", { id }));
    });
    return created;
  },
});

const agents = mountAgents({ say });
mountStudioHome({
  root: dom.canvasEmpty, model: home, thumbnails: homeImages,
  host: {
    create: (preset) => projectCreator.open(preset),
    open: openFromQueue,
    duplicate: duplicateProjectFlow,
    rename: renameProjectFlow,
    remove: deleteProjectFlow,
    export: (id) => {
      void guard("export project", async () => {
        await openTab(id);
        if (tabs.active?.id === id && state.project === id && state.document) exporter.open();
      }, "read");
    },
    fonts: () => { void guard("fonts", () => openFontManager(), "read"); },
    agents: () => { void agents.open(); },
    copyConfig: () => { void agents.copyConfig(); },
  },
});

// Settings hands control to the agent dialog. Only one modal stays open.
dom.agents.addEventListener("click", () => {
  if (settings.isOpen()) settings.close();
}, { capture: true });

// --- settings -----------------------------------------------------------------
//
// One modal collects the preferences that are about this page, not about the
// document. UI-only preferences persist in localStorage under named keys:
//
// - `assemblash-follow-v1` — "on" or "off"; whether the page follows other
//   clients' edits. Absent means "on", the behaviour the page always had.
//
// Canvas settings are document data, not preferences: they are edited through
// the form below and committed as one `updateCanvas` operation, and nothing
// about them is stored here. The update-check toggle is the one preference
// that is not page-local: it is recorded in the workspace config through
// `POST /api/update-consent` (decision D28), like the consent question below.

/** The localStorage key of the follow preference. */
const FOLLOW_STORAGE_KEY = "assemblash-follow-v1";

/** Whether the page follows other clients' edits. Default: yes. */
function followEnabled(): boolean {
  return pagePreference(FOLLOW_STORAGE_KEY) !== "off";
}

/** Opens Settings at the requested configuration group. */
function openSettings(group: SettingsGroup = "settings-agents"): void {
  dom.settingFollow.checked = followEnabled();
  const locale = getLocale();
  const language = locale === "pseudo" ? "en" : locale;
  dom.settingLanguage.value = language;
  settings.open(group, { follow: followEnabled(), language });
}

dom.settings.addEventListener("click", () => openSettings());

dom.settingLanguage.value = getLocale();
dom.settingLanguage.addEventListener("change", () => {
  setLocale(dom.settingLanguage.value);
});

// Update parameterized labels in place so an active input keeps its value and focus.
registerLocaleRefresh(() => {
  drawActivity();
  for (const element of document.querySelectorAll<HTMLElement>("[data-effect-action]")) {
    const key = element.dataset["effectAction"] as "effects.moveUp" | "effects.moveDown";
    const value = translate(key, { effect: element.dataset["effectType"] ?? "" });
    element.title = value;
    const name = element.querySelector<HTMLElement>(".sr-only");
    if (name) name.textContent = value;
  }
  for (const element of document.querySelectorAll<HTMLElement>("[data-paint-label-key]")) {
    const label = translate(element.dataset["paintLabelKey"] as MessageKey).toLowerCase();
    element.title = element instanceof HTMLInputElement
      ? translate("canvas.noColor", { label })
      : translate("canvas.removeColor", { label });
  }
  for (const element of document.querySelectorAll<HTMLElement>("[data-resize-handle]")) {
    element.setAttribute("aria-label", translate("canvas.resizeHandle", { handle: element.dataset["resizeHandle"] ?? "" }));
  }
  for (const element of document.querySelectorAll<HTMLElement>("[data-slot-name]")) {
    element.title = translate("slots.editHint", { name: element.dataset["slotName"] ?? "" });
  }
  const previewName = dom.canvasImage.dataset["previewName"];
  if (previewName) dom.canvasImage.alt = translate("canvas.previewAlt", { name: previewName });
  if (state.document) {
    dom.version.textContent = formatNumber(api.versionOf(state.document));
    setDocumentDimensions(
      `${formatNumber(Math.round(state.document.canvas.width))} × ${formatNumber(Math.round(state.document.canvas.height))}`,
    );
    applyZoom();
  }
});

dom.settingFollow.addEventListener("change", () => {
  savePagePreference(FOLLOW_STORAGE_KEY, dom.settingFollow.checked ? "on" : "off");
  if (dom.settingFollow.checked) requestFollow(true);
});

dom.settingsFontsOpen.addEventListener("click", () => {
  settings.close();
  void guard("fonts", () => openFontManager(true), "read");
});

// --- update notices (decision D28) ---------------------------------------------
//
// Scheduled checks require consent. Manual actions in Settings use
// separate routes and never change that preference.
//
// - `GET /api/update-status` — read-only; the server makes no request for it.
// - `POST /api/update-consent` — the one-time answer, asked once.
//
// One localStorage key: `assemblash-update-banner-v1`, the version this
// browser dismissed. A still-newer version shows the banner again.

const BANNER_DISMISSED_KEY = "assemblash-update-banner-v1";

/** Draws the consent bar, the Settings toggle, and the banner from the status. */
async function loadUpdateStatus(): Promise<void> {
  let status: api.UpdateStatus;
  try {
    status = await api.updateStatus();
  } catch {
    // A status this page cannot read must never block work: the notices
    // stay hidden and nothing else changes.
    return;
  }
  showUpdateStatus(status);
}

function showUpdateStatus(status: api.UpdateStatus): void {
  updates.status(status);
  setUpdateStatus(status);
  dom.settingUpdateCheck.checked = status.consent === "notify";
  // The consent question shows while no answer is recorded. It is answered
  // once; after that the config holds the answer and the bar stays hidden.
  setConsentVisible(status.consent === null);
  const dismissed = pagePreference(BANNER_DISMISSED_KEY);
  const showBanner = status.newer && Boolean(status.latest) && dismissed !== status.latest;
  setUpdateBanner(showBanner && status.latest
    ? {
        version: status.latest,
        text: translate("updates.versionAvailable", { latest: status.latest, current: status.current }),
        notesUrl: status.notesUrl ?? null,
      }
    : null);
}

/** Records the consent, then reflects the answer everywhere it is shown. */
async function recordConsent(consent: api.UpdateConsent): Promise<void> {
  try {
    const status = await api.setUpdateConsent(consent);
    showUpdateStatus(status);
    say(status.consent === "notify"
      ? translate("updates.checkOn")
      : translate("updates.checkOff"));
  } catch (error) {
    // A refused write changes nothing; the toggle goes back with the note.
    report(translate("updates.saveChoiceFailed"), error);
    void loadUpdateStatus();
  }
}

dom.settingUpdateCheck.addEventListener("change", () => {
  void recordConsent(dom.settingUpdateCheck.checked ? "notify" : "off");
});

// The form's own Escape path closes it through the browser; this covers the
// keydown that arrives while the keyboard focus sits elsewhere on the page.
// Closing commits nothing: the canvas form applies only through its button,
// and the follow toggle commits only through its own change event.
dom.settingsForm.addEventListener("submit", (event) => {
  const submitter = (event as SubmitEvent).submitter as HTMLButtonElement | null;
  if (submitter?.value === "cancel") {
    settings.close();
  }
});

/** The layers that a command is for: those that its menu opened for, or the selection. */
function chosenIds(): readonly string[] {
  return actingFor?.ids ?? state.selection;
}

function selectedLayer(): Layer | null {
  if (!state.document || chosenIds().length !== 1) return null;
  const wanted = chosenIds()[0];
  return (
    api.flatten(api.layersOf(state.document)).find(({ layer }) => layer.id === wanted)?.layer ?? null
  );
}

function selectedLayers(): Layer[] {
  if (!state.document) return [];
  const selected = new Set(chosenIds());
  return api
    .flatten(api.layersOf(state.document))
    .map(({ layer }) => layer)
    .filter((layer) => selected.has(layer.id));
}

/** A layer inherits each parent group's editing guard. */
function layerGuardReason(layer: Layer, allowLocked = false): string | null {
  const own = api.whyNotEditable(layer);
  if (own && (!allowLocked || layer.protected || layer.readOnly)) return own;
  if (!state.document) return null;
  const flat = api.flatten(api.layersOf(state.document));
  let parent = flat.find((entry) => entry.layer.id === layer.id)?.parent;
  while (parent) {
    const ancestor = flat.find((entry) => entry.layer.id === parent);
    if (!ancestor) break;
    const reason = api.whyNotEditable(ancestor.layer);
    if (reason) return reason;
    parent = ancestor.parent;
  }
  return null;
}

function editableLayer(layer: Layer): boolean {
  return layerGuardReason(layer) === null;
}

/** Canvas resizing requires one independent, positive box for every selected ID. */
function canvasResizeAvailable(): boolean {
  if (!state.document || state.selection.length === 0) return false;
  const flat = api.flatten(api.layersOf(state.document));
  const ids = new Set(state.selection);
  return state.selection.every((id) => {
    const entry = flat.find((one) => one.layer.id === id);
    if (!entry || !editableLayer(entry.layer) || !canvasAncestorOffset(flat, entry.parent) ||
        entry.layer.transform.width <= 0 || entry.layer.transform.height <= 0) return false;
    let parent = entry.parent;
    while (parent) {
      if (ids.has(parent)) return false;
      parent = flat.find((one) => one.layer.id === parent)?.parent ?? null;
    }
    return true;
  });
}

function wireLongPressMenu(
  target: HTMLElement,
  beforeOpen?: () => void,
): void {
  let timer = 0;
  let start = { x: 0, y: 0 };
  let pointer = -1;
  // A tap selects the layer, and the page draws it again: the release then goes
  // to another element. So the window hears it.
  const moved = (event: PointerEvent): void => {
    if (event.pointerId === pointer && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) cancel();
  };
  const released = (event: PointerEvent): void => { if (event.pointerId === pointer) cancel(); };
  const cancel = (): void => {
    window.clearTimeout(timer);
    timer = 0;
    window.removeEventListener("pointermove", moved, true);
    window.removeEventListener("pointerup", released, true);
    window.removeEventListener("pointercancel", released, true);
  };
  target.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" && event.pointerType !== "pen") return;
    cancel();
    pointer = event.pointerId;
    start = { x: event.clientX, y: event.clientY };
    window.addEventListener("pointermove", moved, true);
    window.addEventListener("pointerup", released, true);
    window.addEventListener("pointercancel", released, true);
    timer = window.setTimeout(() => {
      cancel();
      beforeOpen?.();
      openContextMenu(start.x, start.y);
      navigator.vibrate?.(20);
    }, 550);
  });
}

// --- rendering ---------------------------------------------------------------

let hintedProject: string | null = null;
let canvasHintTimer: number | undefined;
/** The sessionStorage key that says the person panned the canvas in this session. */
const PAN_HINT_KEY = "assemblash-pan-hint-v1";

/** Whether the person panned the canvas in this browser session. */
function panHintLearned(): boolean {
  try {
    return window.sessionStorage.getItem(PAN_HINT_KEY) !== null;
  } catch {
    return false;
  }
}

/** The person panned the canvas: the pan hint does not show again in this session. */
function notePanLearned(): void {
  window.clearTimeout(canvasHintTimer);
  dom.canvasHints.hidden = true;
  try {
    window.sessionStorage.setItem(PAN_HINT_KEY, "panned");
  } catch {
    // No storage: the hint shows again for the next project.
  }
}

function showCanvasHint(): void {
  if (!state.project || hintedProject === state.project || panHintLearned()) return;
  hintedProject = state.project;
  dom.canvasHints.hidden = false;
  window.clearTimeout(canvasHintTimer);
  canvasHintTimer = window.setTimeout(() => { dom.canvasHints.hidden = true; }, 5000);
}
/** Refreshes issued later own the page state; a stale response steps aside. */
let refreshSequence = 0;

/**
 * Reads the visible project again. Shows the page `wanted` when it is in the
 * project. With `only`, no other page is shown when `wanted` does not load.
 */
async function refresh(wanted: string | null = null, only = false): Promise<void> {
  const project = state.project;
  if (!project) return;
  const sequence = ++refreshSequence;
  const page = await syncPages(project, wanted);
  if (sequence !== refreshSequence || state.project !== project) return;
  const doc = await (only ? api.getDocument : api.openDocument)(project, page);
  if (sequence !== refreshSequence || state.project !== project) return;
  showDocument(project, doc);
}

// --- pages (1.17.1) ---------------------------------------------------------
//
// The studio shows one page of a project at a time: the active page. A project
// with one page has no active page, so it sends the same requests as 1.17.0.
//
// The active page changes in `showDocument` only, together with the document
// on the screen. While another page loads, and when it does not load, the
// screen, the page controls and the target of an edit stay on the old page.

/** The page list of each open project, as last read. */
const pageLists = new Map<string, api.PageList | null>();
/** The undo steps that the person knows, for each open project. */
const stepLedgers = new Map<string, StepLedger>();
api.watchWrites({
  wrote(project, transaction) {
    queue.runningFor(project)?.made.push(transaction);
    stepLedgers.get(project)?.wrote(transaction);
    // An own edit that waited is the newest step now. The question is old.
    stepQuestion.close(project);
  },
  took(project, direction, transaction, answer) {
    // Here, and not at the end of the action: what comes after it can fail.
    const fate = queue.runningFor(project);
    if (fate) fate.took = transaction;
    stepLedgers.get(project)?.took(direction, transaction, answer);
  },
  lostWrite(project, request) {
    const fate = queue.runningFor(project);
    if (fate) fate.lost = true;
    stepLedgers.get(project)?.lostWrite(request);
  },
  looksFor: (project) => stepLedgers.get(project)?.looksFor() ?? [],
  lostStep: (project, direction, transaction) => stepLedgers.get(project)?.lost(direction, transaction),
});
const pageListReads = new PageListReads();
let pagesBusy = false;

/** What the stack around the canvas shows of a page list. */
function stackKey(list: api.PageList | null | undefined, shown: string | null): string {
  return JSON.stringify(list?.pages.map((page) =>
    page.pageId === shown ? [page.pageId] : [page.pageId, page.width, page.height, page.revision ?? page.version]) ?? null);
}

/**
 * Reads the page list of a project. Answers the page to show: `wanted` when
 * it is in the list, else the page shown now or last. This never changes the
 * page on the screen.
 */
async function syncPages(project: string, wanted: string | null = null): Promise<string | null> {
  const ended = pageListReads.start(project);
  let answer: api.PageList | null;
  try {
    answer = await api.listPages(project, !stepLedgers.has(project));
  } catch (error) {
    ended(false);
    throw error;
  }
  const shown = project === state.project ? state.document?.id ?? null : null;
  const before = stackKey(pageLists.get(project), shown);
  const listed = stackKey(pageLists.get(project), null);
  if (ended(true)) {
    pageLists.set(project, answer);
    // The first list is read before the document, so the page shows these steps.
    if (answer?.allSteps && !stepLedgers.has(project)) stepLedgers.set(project, new StepLedger(answer, answer.allSteps));
    api.setPageRoot(project, answer?.root ?? null);
    if (answer && shown) pageStack.note(project, answer.pages, shown, true);
  }
  const list = pageLists.get(project) ?? null;
  const known = wanted !== null && list?.pages.some((page) => page.pageId === wanted);
  const page = chooseActivePage(list, known ? wanted : api.activePage(project) ?? rememberedPage(project));
  if (project === state.project) {
    // The same page can need its id now, because the project got another page.
    if (shown) api.setActivePage(project, pageOf({ project, document: shown }));
    drawPageControls();
    drawUndoState();
    // Another page can have changed size or content. The canvas shows the
    // active page, so the stack around it can be laid out again now.
    if (shown && !dom.canvas.hidden && !cameraGesture && stackKey(list, shown) !== before) applyZoom();
    // Without events, this read is the only sign of a change.
    if (stackKey(list, null) !== listed) exporter.changed(project);
  }
  return page;
}

/**
 * Reads the page list after a change that did not come with one. Undo and
 * Redo follow it, and so do the pictures: the revision of each page says
 * whether its stored picture is current. When the page on the screen left
 * the list, another page takes its place.
 */
function followPages(project: string, attempt = 0): void {
  void syncPages(project).then((page) => {
    if (project !== state.project || !state.document) return;
    if (page !== api.activePage(project)) void guard("follow pages", () => refresh(), "background");
    else if (polling) followShownPage(project, state.document.id);
  }).catch((error: unknown) => {
    if (attempt === 0) report("pages", error, false);
    // The change that asked for this read has no second event.
    const wait = api.isRefusal(error) ? undefined : RETRY_DELAYS[attempt];
    if (wait === undefined) return;
    window.setTimeout(() => { if (project === state.project) followPages(project, attempt + 1); }, wait);
  });
}

/** The page and the revision whose document was asked for last while polling. */
let polledPage: string | null = null;

/** Without events, only its revision says that the page on the screen changed. */
function followShownPage(project: string, page: string): void {
  const revision = pageLists.get(project)?.pages.find((one) => one.pageId === page)?.revision;
  const now = `${project}\n${page}\n${revision}`;
  if (revision === undefined || polledPage === now) return;
  polledPage = now;
  requestFollow(false, { project, documentId: page });
}

/** Something can have changed the pages of the visible project. The page list says what. */
function recheckPages(): void {
  pageStack.doubt();
  if (state.project && pageLists.get(state.project)) followPages(state.project);
}

/**
 * Releases what the page keeps about the pages of a project that is closed
 * or gone: the pictures, the page list and the page on the screen. A read
 * that is on its way does not bring the list back.
 */
function releasePages(project: string): void {
  exporter.close(project);
  pageStack.forget(project);
  pageLists.delete(project);
  stepLedgers.delete(project);
  stepQuestion.close(project);
  pageListReads.release(project);
  api.setPageRoot(project, null);
  api.setActivePage(project, null);
}

/** Puts the document of a page on the screen and makes it the active page, in one step. */
function showDocument(project: string, doc: Document): void {
  if (state.document && state.document.id !== doc.id) {
    keepStackInPlace(doc.id);
    canvasForm?.keep();
    // A drag, a painted preview and a selection belong to the page that goes.
    if (state.drag) releaseDragCapture(state.drag);
    state.drag = null;
    state.selection = [];
    unmountDragPreview();
  }
  const page = pageOf({ project, document: doc.id });
  api.setActivePage(project, page);
  if (rememberedPage(project) !== page) rememberPage(project, page);
  applyDocument(doc, true);
  drawPageControls();
}

/** The presses on Undo and Redo that are not completed. */
const waitingSteps = new Set<Press>();

/**
 * Undo and Redo work on the full project, so the page list says whether they
 * have a step. The history of the root page answers only for a server
 * without pages.
 */
function drawUndoState(): void {
  if (!state.project) return;
  const list = pageLists.get(state.project);
  const had = document.activeElement;
  // A step that waits for its answer makes the opposite step possible.
  const waits = (direction: Direction) => [...waitingSteps].some((step) => step.project === state.project && step.direction === direction);
  if (list) {
    enableStep(dom.undo, list.canUndo || waits("redo"));
    enableStep(dom.redo, list.canRedo || waits("undo"));
  } else if (historySnapshot) {
    enableStep(dom.undo, historySnapshot.position !== 0);
    enableStep(dom.redo, historySnapshot.position < historySnapshot.head);
  }
  // A button that goes off loses the keyboard. The other one must not get it: a
  // person who presses Enter until the last undo would redo.
  if (had && (had === dom.undo || had === dom.redo) && (had as HTMLButtonElement).disabled) {
    const both = dom.undo.parentElement!;
    both.tabIndex = -1;
    both.addEventListener("blur", () => both.removeAttribute("tabindex"), { once: true });
    both.focus({ preventScroll: true });
  }
}

/** The style of the button follows the attribute from its first drawing. */
function enableStep(button: HTMLButtonElement, on: boolean): void {
  button.disabled = !on;
  button.toggleAttribute("data-disabled", !on);
}

/** Keeps the pages of a project that got a new id. The page ids stay the same. */
function carryPages(from: string, to: string): void {
  const list = pageLists.get(from) ?? null;
  pageLists.set(to, list);
  const steps = stepLedgers.get(from);
  if (steps) stepLedgers.set(to, steps);
  api.setPageRoot(to, list?.root ?? null);
  api.setActivePage(to, api.activePage(from));
  rememberPage(to, rememberedPage(from));
}

/** The page ids of the visible project, in order. One id for one page. */
function visiblePageIds(): string[] {
  const list = state.project ? pageLists.get(state.project) : null;
  if (list) return list.pages.map((page) => page.pageId);
  return state.document ? [state.document.id] : [];
}

/** The page shown now: the active page, or the only page. */
function shownPage(): string | null {
  if (!state.project) return null;
  return api.activePage(state.project) ?? pageLists.get(state.project)?.root ?? state.document?.id ?? null;
}

function drawPageControls(): void {
  const list = state.project ? pageLists.get(state.project) ?? null : null;
  const active = state.project ? api.activePage(state.project) : null;
  setPageView({
    index: activeIndex(list, active),
    count: list ? Math.max(list.pages.length, 1) : 1,
    busy: pagesBusy,
    open: Boolean(state.project && state.document),
  });
}

/**
 * The pages of the visible project for the stack: the page list, or the open
 * document alone. A list without the open document is not its list.
 */
function stackPages(): readonly StackPageInfo[] {
  const list = state.project ? pageLists.get(state.project) : null;
  const doc = state.document;
  if (list?.pages.some((page) => page.pageId === doc?.id)) return list.pages;
  return doc ? [{ pageId: doc.id, width: doc.canvas.width, height: doc.canvas.height, version: api.versionOf(doc) }] : [];
}

/** The space the page stack needs around the canvas, in whole device pixels. */
function stackExtents(size: { width: number; height: number; scale: number }): Insets {
  if (!state.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const density = window.devicePixelRatio || 1;
  const { extents } = stackLayout(stackPages(), state.document.id, size, size.scale, density);
  const up = (value: number): number => Math.ceil(value * density - 1e-6) / density;
  return { left: up(extents.side), right: up(extents.side), top: up(extents.top), bottom: up(extents.bottom) };
}

function addInsets(a: Insets, b: Insets): Insets {
  return { left: a.left + b.left, right: a.right + b.right, top: a.top + b.top, bottom: a.bottom + b.bottom };
}

/**
 * Keeps the stack where it is on the screen when another page becomes the
 * canvas: the canvas moves to where that page was. At Fit the new page fits
 * the view instead.
 */
function keepStackInPlace(page: string): void {
  const current = shownPage();
  if (!state.document || !current || current === page || dom.canvas.hidden) return;
  settleCamera();
  notePan();
  if (state.zoom === null || !state.pan || !canvasSize) {
    state.pan = null;
    return;
  }
  const slot = stackLayout(stackPages(), current, canvasSize, canvasSize.scale, window.devicePixelRatio || 1).slots
    .find((candidate) => candidate.pageId === page);
  if (slot) state.pan = { x: state.pan.x + slot.x, y: state.pan.y + slot.y };
}

/** The other pages of the project, their labels and their actions; see `page-stack.ts`. */
const pageStack = new PageStackView(dom.pageStack, {
  fetch: (project, page, scale, region, signal) => api.fetchPicture(
    api.pngUrl(project, page.version, scale, { pageId: page.pageId, encode: "fast", ...(region ? { region } : {}) }), signal),
  outdated: (project) => followPages(project),
  refused: api.isRefusal,
  text: (label, index) => {
    switch (label) {
      case "name": return translate("pages.pageName", { index });
      case "duplicate": return translate("pages.duplicateNumbered", { index });
      case "addAfter": return translate("pages.addAfter", { index });
      case "insert": return translate("pages.insertHere");
      case "show": return translate("pages.showPage", { index });
      case "addTitle": return translate("pages.addTitle");
      case "add": return translate("pages.add");
    }
  },
  show: (page) => void guardProject("show page", () => showPage(page), false),
  duplicate: (page) => { if (!pagesBusy) duplicatePageOf(page); },
  addAt: (at) => { if (!pagesBusy) addPageAfter(at > 0 ? visiblePageIds()[at - 1] ?? null : null); },
  regions: () => regionRendering,
  loading: () => basePreviews.pendingKey !== null || regionPreviews.pendingKey !== null,
});

/** Lays the stack out around the canvas. `lookAtStack` then shows the pages in view. */
function drawPageStack(size: { width: number; height: number; scale: number }): void {
  const doc = state.document;
  if (!state.project || !doc) {
    pageStack.layout(null);
    return;
  }
  const pages = stackPages();
  const stack = stackLayout(pages, doc.id, size, size.scale, window.devicePixelRatio || 1);
  const listed = pages === pageLists.get(state.project)?.pages;
  // The label of a page and its bleed line do not cross: the label goes out by
  // the bleed. A line farther out than the label has its place above it.
  const bleed = overlaySwitches().bleed ? (shownBleed(doc.canvas)?.top ?? 0) * size.scale : 0;
  const labelRise = bleed >= 4 && bleed <= 36 ? bleed : 0;
  pageStack.layout({ project: state.project, pages, listed, active: doc.id, stack, width: size.width, labelRise });
}

/**
 * Shows the pages of the stack that are in view now, during a gesture too.
 * Measures nothing: the layout and the gesture hold every number.
 */
function lookAtStack(moving = cameraGesture !== null || viewIdleTimer !== 0): void {
  if (!state.document || dom.canvas.hidden || !scrollSet) return;
  const gesture = cameraGesture;
  const ratio = gesture ? gesture.zoom / gesture.from : 1;
  const rect = gesture
    ? {
        x: (gesture.view.left - gesture.left - gesture.x) / ratio,
        y: (gesture.view.top - gesture.top - gesture.y) / ratio,
        width: gesture.view.width / ratio,
        height: gesture.view.height / ratio,
      }
    : { x: scrollSet.left - stageOrigin.x, y: scrollSet.top - stageOrigin.y, width: stageView.width, height: stageView.height };
  pageOverlays.draw(state.document.canvas, {
    x: -rect.x * ratio, y: -rect.y * ratio, scale: layoutScale * ratio, width: rect.width * ratio, height: rect.height * ratio,
  });
  pageStack.look({ rect, zoom: layoutScale * ratio, density: window.devicePixelRatio || 1, moving });
  guideGesture.viewChanged();
  if (state.drag?.moved) followPointer(state.drag);
}

/** The rulers, the grid and the print lines. They are in this page only. */
const pageOverlays = new PageOverlays(el<HTMLDivElement>("rulers"), el<HTMLDivElement>("page-marks"));
/** The rulers take their space from the free area, on the stage only. */
function showRulerSpace(): void {
  dom.workspace.classList.toggle("show-rulers", overlaySwitches().rulers);
}
showRulerSpace();
subscribeOverlays(() => {
  // The panel observer sees the class and lays the canvas out again.
  showRulerSpace();
  if (canvasSize) drawPageStack(canvasSize);
  lookAtStack();
  drawGuides();
});

// --- the saved guides ---------------------------------------------------------

/** The line of the drag in work. */
let guideDrag: GuideDrag<EditTarget> | null = null;
/** What an edit in the queue makes of the guides, until the engine answers. */
let guideEcho: { target: EditTarget; list: unknown[] } | null = null;
const guideReadout = document.createElement("div");
guideReadout.id = "guide-readout";
guideReadout.setAttribute("aria-hidden", "true");
guideReadout.hidden = true;
document.body.append(guideReadout);

/** The canvas with the guides that the page shows now. */
function guideCanvas(doc: Document): Document["canvas"] {
  return guideEcho && targetIsShown(guideEcho.target)
    ? { ...doc.canvas, guides: guideEcho.list as Document["canvas"]["guides"] } : doc.canvas;
}

/** The layer or the page below a guide. */
function belowGuides(x: number, y: number): HTMLElement | null {
  return document.elementsFromPoint(x, y)
    .find((one): one is HTMLElement => one instanceof HTMLElement && one.matches(".layer-hitbox, #overlay")) ?? null;
}

const guideGesture = new GuideGesture<EditTarget>({
  target: shownTarget,
  isShown: (target) => targetIsShown(target) && !dom.canvas.hidden,
  page(axis) {
    const rect = dom.canvas.getBoundingClientRect();
    if (!state.document || rect.width === 0) return null;
    const { width, height } = state.document.canvas;
    return axis === "vertical"
      ? { from: rect.left, scale: rect.width / width, size: width }
      : { from: rect.top, scale: rect.height / height, size: height };
  },
  overRuler(axis, x, y) {
    if (!overlaySwitches().rulers) return false;
    const box = el("rulers").getBoundingClientRect();
    return axis === "vertical" ? x < box.left + RULER_SIZE : y < box.top + RULER_SIZE;
  },
  capture(pointerId, on) {
    try {
      if (on) dom.canvas.setPointerCapture(pointerId);
      else if (dom.canvas.hasPointerCapture(pointerId)) dom.canvas.releasePointerCapture(pointerId);
    } catch { /* The pointer went before the capture. The window listeners end the drag. */ }
  },
  draw(drag) {
    guideDrag = drag;
    drawGuides();
  },
  commit(edit, target) {
    const problem = editGuides(edit, target);
    if (problem) report("edit guides", problem);
  },
  click(event) {
    const below = belowGuides(event.clientX, event.clientY);
    if (below?.matches(".layer-hitbox")) {
      const { clientX, clientY, shiftKey, ctrlKey, metaKey } = event;
      below.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, clientX, clientY, shiftKey, ctrlKey, metaKey }));
    } else if (state.selection.length && !event.shiftKey && !event.ctrlKey && !event.metaKey) {
      state.selection = [];
      drawLayers();
      drawInspector();
      drawOverlay();
    }
  },
});

/**
 * Makes one edit of the guides: one operation and one undo step. The list is
 * made when the edit is sent, so it has the own edits before it.
 */
function editGuides(edit: GuideEdit, target: EditTarget): GuideProblem | null {
  if (state.document && targetIsShown(target)) {
    try {
      const list = editedGuides(edit, guideCanvas(state.document));
      guideEcho = { target, list };
    } catch (error) {
      if (error instanceof GuideProblem) return error;
      throw error;
    }
  }
  const echo = guideEcho;
  // A new guide that does not show would look like a fault.
  if ((edit.kind === "add" || edit.kind === "layout") && !overlaySwitches().guides) toggleOverlay("guides");
  drawGuides();
  void send("edit guides", (doc) => guidesOperation(edit, doc.canvas) as Operation, undefined, target).finally(() => {
    if (guideEcho !== echo) return;
    guideEcho = null;
    drawGuides();
  });
  return null;
}

/** The name of a page in the store of `showGuides`. */
function guidePage({ project, document }: EditTarget): string {
  return `${project}:${document}`;
}

/** Draws the guide lines, the strips that take the pointer, and the list. */
function drawGuides(): void {
  dom.overlay.querySelectorAll(".guide-grip").forEach((grip) => grip.remove());
  const doc = state.document;
  const target = shownTarget();
  guideReadout.hidden = !guideDrag;
  if (!doc || !target) return showGuides(null);
  const canvas = guideCanvas(doc);
  const guides = guidesOf(canvas);
  const drag = guideDrag;
  const kept = drag?.guide ? guides.filter((guide) => JSON.stringify(guide) !== JSON.stringify(drag.guide)) : guides;
  pageOverlays.drawGuides(canvas, kept, drag && drag.position !== null ? { axis: drag.axis, position: drag.position } : null);
  if (drag) {
    guideReadout.textContent = drag.position !== null ? translate("guides.readout", { position: formatNumber(drag.position) })
      : translate(drag.guide ? "guides.releaseRemoves" : "guides.releaseCancels");
    guideReadout.style.left = `${drag.pointer.x + 14}px`;
    guideReadout.style.top = `${drag.pointer.y + 14}px`;
  }
  // With the rulers off, a guide is a line only, and each press goes to the artwork.
  const { rulers, guides: shown } = overlaySwitches();
  if (rulers && shown) {
    const handles = dom.overlay.querySelector(".handle-box");
    for (const guide of kept.filter((one) => onPage(canvas, one))) {
      const grip = document.createElement("div");
      grip.className = `guide-grip guide-grip-${guide.axis}`;
      grip.dataset["position"] = String(guide.position);
      grip.style.setProperty("--at", guidePlace(canvas, guide));
      grip.append(document.createElement("span"));
      grip.addEventListener("pointerdown", (event) => guideGesture.begin(event, guide.axis, guide));
      for (const type of ["dblclick", "contextmenu"]) {
        grip.addEventListener(type, (event) => {
          if (!(event instanceof MouseEvent)) return;
          event.preventDefault();
          event.stopPropagation();
          const { clientX, clientY } = event;
          belowGuides(clientX, clientY)?.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX, clientY }));
        });
      }
      dom.overlay.insertBefore(grip, handles);
    }
  }
  showGuides({ page: guidePage(target), canvas });
}

el("rulers").addEventListener("pointerdown", (event) => {
  const ruler = event.target instanceof Element ? event.target.closest(".ruler") : null;
  if (ruler) guideGesture.begin(event, ruler.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});

/** Queues an action that belongs to the project on the screen now. `edits` names the kind of an undo or a redo. */
async function guardProject(what: string, run: (project: string) => Promise<void>, writes = true, edits: boolean | StepKind = false): Promise<void> {
  const project = state.project;
  if (!project) return;
  await guard(what, async () => {
    requireProject(project);
    await run(project);
  }, writes ? "write" : "read", edits ? project : undefined, typeof edits === "object" ? edits : undefined);
}

/**
 * The page list that the person saw, for a change of the list that waits. An
 * own change before it moves it on. The server refuses the change when the
 * list is another one.
 */
interface PageBasis { project: string; pages: readonly string[] }
const pageBases = new Set<PageBasis>();
function movePageBases(project: string, before: readonly string[], after: readonly string[]): void {
  for (const basis of pageBases) {
    if (basis.project === project && basis.pages.join() === before.join()) basis.pages = after;
  }
}

/** The page list that the person sees now. */
function pageBasis(): PageBasis | null {
  return state.project ? { project: state.project, pages: visiblePageIds() } : null;
}

/**
 * The page, its content and the page list from the moment when the page menu
 * opened. Own edits move the content on, as for everything that is open.
 */
interface OpenedPage { page: string; basis: PageBasis; content: Basis | null }
let openedPages: OpenedPage | null = null;
/** The same, from the moment when the dialog for the image files opened. */
let imagesFor: OpenedPage | null = null;

/**
 * Queues one change of the page list, then shows a page. `plan` gets the list
 * of the person. It answers `null` when there is nothing to change.
 */
function editPages(what: string, plan: (pages: readonly string[], project: string) => {
  change: api.PageChange | Promise<api.PageChange>;
  show: (result: api.PageChangeResult) => string | null;
  message: (result: api.PageChangeResult) => string;
} | null, basis: PageBasis | null = pageBasis()): void {
  if (!basis) return;
  pageBases.add(basis);
  if (basis.project !== state.project) return report(what, new api.ApiError("editNotSent", "edit not sent", null));
  void guardProject(what, async (project) => {
    try {
      const planned = plan(basis.pages, project);
      if (!planned) return;
      pagesBusy = true;
      drawPageControls();
      const before = basis.pages;
      const result = await api.changePages(project, await planned.change, before);
      movePageBases(project, before, result.pages);
      await refresh(planned.show(result));
      say(planned.message(result));
    } finally {
      pageBases.delete(basis);
      pagesBusy = false;
      drawPageControls();
    }
  }, true, true);
}

/** Adds a blank page after another one, or at the start, and shows it. */
function addPageAfter(page: string | null): void {
  editPages("add page", (pages) => ({
    change: { action: "insert", at: page === null ? 0 : pages.indexOf(page) + 1 },
    show: (result) => result.pageIds[0] ?? null,
    message: (result) => translate("pages.added", { index: pageNumber(result, result.pageIds[0]) }),
  }));
}

/** Duplicates a page and shows the copy. */
function duplicatePageOf(page: string, basis?: PageBasis): void {
  editPages("duplicate page", () => ({
    change: { action: "duplicate", pageId: page },
    show: (result) => result.pageIds[0] ?? null,
    message: (result) => translate("pages.duplicated", { index: pageNumber(result, result.pageIds[0]) }),
  }), basis);
}

/** Shows another page of the visible project. The page on the screen stays when it does not load. */
async function showPage(page: string, tell = say): Promise<void> {
  const project = state.project;
  if (!project) return;
  await refresh(page, true);
  const ids = visiblePageIds();
  tell(translate("pages.shown", { index: ids.indexOf(shownPage() ?? "") + 1, count: ids.length }));
}

/** The position of a page id in a page list change result, for messages. */
function pageNumber(result: api.PageChangeResult, page: string | undefined): number {
  return page ? result.pages.indexOf(page) + 1 : 0;
}

const pageImagesInput = document.createElement("input");
pageImagesInput.type = "file";
pageImagesInput.multiple = true;
pageImagesInput.accept = "image/png,image/jpeg,image/webp,image/gif";
pageImagesInput.hidden = true;
document.body.append(pageImagesInput);
pageImagesInput.addEventListener("change", () => {
  const files = [...(pageImagesInput.files ?? [])];
  pageImagesInput.value = "";
  const opened = imagesFor ?? openedPages;
  imagesFor = null;
  if (!files.length || !opened) return;
  const { page, basis } = opened;
  editPages("add images as pages", (pages, project) => ({
    change: (async () => {
      const assets: string[] = [];
      for (const file of files) assets.push((await api.uploadAsset(project, pageOf({ project, document: page }), file)).asset.id);
      return { action: "insertImages" as const, assets, at: pages.indexOf(page) + 1 };
    })(),
    show: (result) => result.pageIds[0] ?? null,
    message: (result) => formatCount("pages.imagesAdded", result.pageIds.length),
  }), basis);
});

setPageActions({
  previous: () => stepPage(-1),
  next: () => stepPage(1),
  // These name the page that the person saw, also when the action waits.
  add: () => addPageAfter(shownPage()),
  menuOpens: () => {
    if (openedPages) {
      if (openedPages !== imagesFor) pageBases.delete(openedPages.basis);
      if (openedPages.content) heldBases.delete(openedPages.content);
    }
    const page = shownPage(), basis = pageBasis(), content = basisOf(shownTarget());
    openedPages = page && basis ? { page, basis, content } : null;
    if (basis) pageBases.add(basis);
    if (content) heldBases.add(content);
  },
  duplicate: () => { if (openedPages) duplicatePageOf(openedPages.page, openedPages.basis); },
  addImages: () => { imagesFor = openedPages; clickFor(pageImagesInput); },
  moveUp: () => movePage(-1),
  moveDown: () => movePage(1),
  remove: () => { if (openedPages) removePage(openedPages); },
});

/** Removes the page only while it has the content that the person saw in the menu. */
function removePage({ page, basis, content: seen }: OpenedPage): void {
  // The menu can open again while this waits.
  const content = seen && { ...seen, seen: new Map(seen.seen) };
  if (content) heldBases.add(content);
  editPages("remove page", (pages, project) => {
    if (content) heldBases.delete(content);
    const index = pages.indexOf(page);
    const list = pageLists.get(project);
    if (!list || index < 0) throw new api.ApiError("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(translate("pages.removeConfirm", { index: index + 1 }))) return null;
    const after = page === shownPage() ? pageAfterRemoval(list, page) : null;
    const expectedRevision = content && !content.broken ? content.seen.get("page") : undefined;
    if (!expectedRevision) throw new api.ApiError("versionConflict", "the page is not known", null);
    const change = async (): Promise<api.PageChange> => {
      await api.requireEditor([1, 17, 7]);
      return { action: "removeUnchanged", pageId: page, expectedRevision };
    };
    return { change: change(), show: () => after, message: () => translate("pages.removed") };
  }, basis);
}

function movePage(step: number): void {
  if (!openedPages) return;
  const { page, basis } = openedPages;
  editPages("move page", (pages) => {
    const from = pages.indexOf(page);
    const to = from + step;
    if (from < 0 || to < 0 || to >= pages.length) return null;
    return { change: { action: "move", pageId: page, to }, show: () => page, message: () => translate("pages.moved", { index: to + 1 }) };
  }, basis);
}

/** Shows the page before or after the shown one. Two quick steps go two pages. */
function stepPage(step: number): void {
  void guardProject("show page", async () => {
    const page = visiblePageIds()[visiblePageIds().indexOf(shownPage() ?? "") + step];
    if (page) await showPage(page);
  }, false);
}

/**
 * Puts one authoritative document on the page.
 *
 * The pixels and the side panels trail the state on purpose. Neither belongs
 * in the serial window an interaction waits on: the preview fetch is the
 * dominant cost of a commit, and blocking further input on it is what used to
 * make rapid actions disappear. Called with a document the server handed back
 * with a write's own response, it is also what removes the second round trip
 * a read-after-write used to need.
 */
function applyDocument(doc: Document, pagesRead = false): void {
  if (state.document && doc.id !== state.document.id) {
    cancelResizeGesture();
    closeTextEditor?.();
  }
  const ownNext = ownStep !== null && api.versionOf(doc) === ownStep.version && (ownStep.revision ?? api.revisionOf(doc)) === api.revisionOf(doc);
  // The controls of a layer are drawn again. After an own step, that waits for
  // a field with text that is not sent: `drawInspector`. After another
  // change, the text was typed for the page as it was, so it is sent for that
  // page, and the field keeps only the keyboard. The canvas panel keeps its fields.
  const typed = document.activeElement;
  // A button has no typed value. During a press on it, it keeps the keyboard:
  // without it, the release of Space makes no click.
  const pressed = panelPress.held() !== null && typed instanceof Element && typed.matches("button, summary, input[type=checkbox], input[type=radio]");
  let kept = keptField(doc);
  if (!(kept && ownNext) && !pressed && state.selection.length && typed instanceof HTMLElement &&
      panelHome(typed, panels())) {
    // A text that was not sent goes out now and is refused. The field shows the
    // value of the page then, selected. Without one, the caret stays.
    const refused = typingIn === typed && sendsItself(typed);
    typed.blur();
    if (kept) kept = { ...kept, waits: false, all: kept.all || refused };
  }
  if (ownNext) takeOver(ownStep!.from, answerOf(doc));
  // Every document the page shows gets a number of its own; see
  // `documentRevision`. This is the one place a document reaches the page.
  if (doc !== revisedDocument) {
    revisedDocument = doc;
    documentRevision += 1;
    // A thumbnail on its way shows a document that is not this one.
    thumbnailsSettle();
  }
  const previous = state.document;
  state.document = doc;
  showEdits(doc);
  guideGesture.pageChanged();
  setPaintDocument(doc);
  const changed = previous !== doc && (!previous || api.versionOf(previous) !== api.versionOf(doc) ||
    JSON.stringify(previous) !== JSON.stringify(doc));
  if (state.project && pageLists.get(state.project)?.pages.find((page) => page.pageId === doc.id)?.revision === undefined) {
    pageStack.store.note(PageStackView.key(state.project, doc.id), { version: api.versionOf(doc) }, changed && previous?.id === doc.id);
  }
  if (tabs.active && changed) {
    tabs.active.record.thumbnailRevision++;
    drawTabs();
  }
  setProjectAssets(state.project, doc);
  // The same list stays when each layer is there: see `lastCreated`.
  const there = new Set(api.flatten(api.layersOf(doc)).map(({ layer }) => layer.id));
  if (!state.selection.every((id) => there.has(id))) state.selection = state.selection.filter((id) => there.has(id));
  dom.version.textContent = formatNumber(api.versionOf(doc));
  dom.canvasEmpty.hidden = true;
  dom.canvas.hidden = false;
  dom.canvasControlsRoot.hidden = false;
  if (restoreHiddenPanels) {
    restoreHiddenPanels = false;
    setPanelsHidden(true, false);
  }
  showCanvasHint();
  setDocumentDimensions(
    `${formatNumber(Math.round(doc.canvas.width))} × ${formatNumber(Math.round(doc.canvas.height))}`,
  );
  // Slots come with the document itself, so there is nothing extra to fetch:
  // a template is a document that names some of its own layers.
  state.slots = (doc.slots ?? []) as api.Slot[];

  // A painted preview depicts one version. When the truth is a different
  // one — another actor's commit, an undo — the painted pixels are wrong
  // from this moment, so they go now rather than misleading until a render
  // happens to replace them.
  const { drag } = state;
  if ((paintedPreviewVersion !== null || (drag && changed)) && api.versionOf(doc) !== paintedPreviewVersion) {
    unmountDragPreview();
    if (drag) { drag.previewActive = false; drag.adoptedDelta = undefined; }
  }

  // The canvas takes its size from the document, not from the image: the
  // handles are in the right place before the first pixels arrive.
  const layoutKey = `${state.project ?? ""}\n${doc.canvas.width}\n${doc.canvas.height}`;
  const firstLayout = layoutKey !== laidOutKey;
  laidOutKey = layoutKey;
  showPagePixels(doc);
  applyZoom();
  requestPreview();
  // An edit refreshes the sharp region with the base image. A canvas that
  // was just laid out waits for the viewport to stop changing first.
  if (firstLayout) touchView();
  else refreshRegion();
  drawLayers();
  drawOverlay();
  gesturesFollowPage();
  // The canvas form follows the document in place, so typed text and the focus stay.
  if (canvasForm?.form.isConnected && !state.selection.length && canvasForm.target.project === state.project &&
      canvasForm.target.document === doc.id) canvasForm.follow(doc);
  else drawInspector(kept);
  refreshDocumentPanels(pagesRead);
}

/** `pagesRead` says that the page list was read together with the document. */
function refreshDocumentPanels(pagesRead = false): void {
  if (!pagesRead && state.project && pageLists.get(state.project)) followPages(state.project);
  void loadPresets().catch((error: unknown) => report("presets", error, false));
  void drawHistory().catch((error: unknown) => report("history", error, false));
}

/** Reads the presets without holding anything open. Later reads win. */
let presetsSequence = 0;
async function loadPresets(): Promise<void> {
  if (!state.project) return;
  const sequence = ++presetsSequence;
  const presets = await api.getPresets(state.project);
  if (sequence === presetsSequence) state.presets = presets;
}

// --- the pixels on the canvas -------------------------------------------------
//
// Two images show the document. The base image is the whole canvas, at the
// first scale on a short ladder that the screen can use, and never above the
// export size. Above that — a zoom past 100 %, a dense screen, a very large
// canvas — a second image covers only what the viewport shows, at the exact
// pixel scale of the screen, and lies over the base. The base stays under
// it, so a pan or a zoom never shows an empty canvas: it shows the base until
// the sharp region for the new view arrives.
//
// Both are display, not commitment. A request a newer one replaces is
// cancelled, and neither ever holds the action queue.

/** How long the view must be still before a gesture settles, in milliseconds. */
const VIEW_IDLE_MS = 110;
/** How much of the canvas always stays in the free area between the panels, in CSS pixels. */
const PASTEBOARD_KEEP = 96;
/** How far the sharp region reaches past the viewport, in CSS pixels. */
const REGION_MARGIN = 96;

/** A zoom or a pan in progress, shown as one transform on the canvas. */
interface CameraGesture {
  /** Where layout has the canvas on the screen, without the transform. */
  left: number;
  top: number;
  width: number;
  height: number;
  /** The content area of the stage viewport on the screen. */
  view: ScreenRect;
  /** The zoom of the layout the gesture started on. */
  from: number;
  /** The zoom the gesture has reached. */
  zoom: number;
  /** The translation the gesture has reached, in CSS pixels. */
  x: number;
  y: number;
  /** The translation the page shows now. */
  painted: { x: number; y: number };
  /** Whether the gesture changed the zoom, or only moved the canvas. */
  zoomed: boolean;
  /** The stage scrolled under the gesture: measure the layout again. */
  stale: boolean;
}

let cameraGesture: CameraGesture | null = null;
let cameraFrame = 0;
let viewIdleTimer = 0;
/** CSS pixels for each document unit in the settled layout. */
let layoutScale = 1;
/** Where layout puts the canvas inside the stage: inset plus pasteboard. */
let stageOrigin = { x: 0, y: 0 };
/** The stage padding and the pasteboard margins of the settled layout. */
let stageFrame: { insets: Insets; margins: Insets; pasteboard: Insets } | null = null;
/** The size of the content area of the stage viewport in the settled layout. */
let stageView = { width: 0, height: 0 };
/** The settled size of the canvas in CSS pixels, and its scale. */
let canvasSize: { width: number; height: number; scale: number } | null = null;
/** The scroll position this code last set, to tell a person's scroll apart. */
let scrollSet: { left: number; top: number } | null = null;
/** The project and canvas size the page is laid out for. */
let laidOutKey: string | null = null;

/** Lets the page say when the view is still and every pixel has arrived. */
function drawViewState(): void {
  dom.canvas.dataset["view"] = cameraGesture !== null || viewIdleTimer !== 0
    ? "moving"
    : basePreviews.pendingKey !== null || regionPreviews.pendingKey !== null
      ? "loading"
      : "settled";
}

/** The page stack can prefetch when the previews of the active page have arrived. */
function previewsSettled(): void {
  drawViewState();
  pageStack.pump();
}

const basePreviews = new LatestRequest({ onIdle: previewsSettled });
const regionPreviews = new LatestRequest({ onIdle: previewsSettled });
let previewSequence = 0;
let lastRequestedPreviewScale: number | null = null;
/**
 * Counts the documents the page has shown, and so names the one it shows now.
 *
 * A version number does not name a document. An undo gives a number back, and
 * the next edit uses that number again for other content. An image is the
 * truth only for the document it was rendered from, so the previews remember
 * this number, not the version.
 */
let documentRevision = 0;
/** The document object `documentRevision` was last increased for. */
let revisedDocument: Document | null = null;
/**
 * Whether the engine renders one region of the canvas. It does from 1.16.1.
 * False until the engine says its version, and false for the rest of the
 * session after one answer that is not the region that was asked for.
 */
let regionRendering = false;
/**
 * The region request the engine refused as too large, if it was the last one.
 * A region next to a very large blur can need more pixels than one render
 * has. The same request is not sent again; the base image shows that view.
 */
let regionRefused: string | null = null;
/** The region request that failed last, and how many times one after the other. */
let regionFailure: { key: string; count: number } | null = null;
/** The document state the base image on the page depicts. */
let baseShown: { project: string; revision: number; scale: number } | null = null;
/** The sharp region on the page, and the document state it depicts. */
let regionShown: {
  project: string;
  revision: number;
  region: PreviewRegion;
  url: string;
  image: HTMLImageElement;
} | null = null;

/** The page the pixels on the canvas are from, by project and page. */
let canvasPage: string | null = null;

/** Resolves when no preview of the visible project is on its way. */
async function previewsIdle(): Promise<void> {
  await Promise.all([basePreviews.idle(), regionPreviews.idle(), pageStack.idle()]);
}

/**
 * Another page becomes the canvas: the pixels of the page before it go now.
 *
 * The stack holds the pixels it showed for this page, so the canvas shows
 * them at once, until its own preview arrives. With none, the canvas is
 * empty for that time. It never shows the other page in the place of this one.
 */
function showPagePixels(doc: Document): void {
  if (!state.project) return;
  const page = PageStackView.key(state.project, doc.id);
  if (canvasPage === page) return;
  const other = canvasPage !== null;
  canvasPage = page;
  if (!other) return;
  dropRegion();
  setCanvasImage(null);
  baseShown = null;
  const held = pageStack.held(state.project, doc.id, interactivePreviewScale());
  if (!held) return;
  setCanvasImage(held.url);
  baseShown = { project: state.project, revision: documentRevision, scale: held.scale };
}

/** Changes the canvas image. A URL of the page store stays with the store. */
function setCanvasImage(url: string | null): void {
  const previous = dom.canvasImage.src;
  if (url === null) dom.canvasImage.removeAttribute("src");
  else dom.canvasImage.src = url;
  if (previous.startsWith("blob:") && previous !== url && !pageStack.store.owns(previous)) URL.revokeObjectURL(previous);
}

/**
 * Asks for the authoritative pixels of the whole canvas.
 *
 * The newest want wins: a request still on its way for an older state is
 * cancelled, so the wanted render never waits behind one nobody will see.
 * The interaction that caused the want is already finished — this is
 * display, and it must never hold the queue.
 */
function requestPreview(attempt = 0): void {
  if (!state.project || !state.document) return;
  const project = state.project;
  const version = api.versionOf(state.document);
  const revision = documentRevision;
  const scale = interactivePreviewScale();
  // In a project with several pages the stack keeps the image: it shows this
  // page when another page becomes the canvas.
  const page = stackPages().length > 1 ? PageStackView.key(project, state.document.id) : null;
  const stored = page === null ? null : pageStack.store.content(page);
  lastRequestedPreviewScale = scale;
  previewSequence += 1;
  const sequence = previewSequence;
  basePreviews.request(`${project}\n${version}\n${scale}\n${previewSequence}`, async (signal) => {
    let picture: Picture;
    try {
      // A render the engine produced, shown as an image. Nothing from the
      // document is ever interpreted as markup by this page. Fetched rather
      // than pointed at, because an <img src> cannot carry the access token
      // and the token must never go in a URL.
      picture = await api.fetchPicture(api.pngUrl(project, version, scale, { encode: "fast" }), signal);
    } catch (error) {
      // A cancelled request is not a failure. Anything else is outside the
      // queue, so nothing else would say it: a render the engine refused (a
      // missing font, say) must reach the person, not the console.
      if (signal.aborted || api.isAbort(error)) return;
      if (attempt === 0) report("preview", error, false);
      const wait = api.isRefusal(error) ? undefined : RETRY_DELAYS[attempt];
      if (wait === undefined) {
        // Given up for now. The next change of the view asks again.
        if (previewSequence === sequence && !api.isRefusal(error)) lastRequestedPreviewScale = null;
        return;
      }
      window.setTimeout(() => {
        if (previewSequence === sequence && state.project === project && documentRevision === revision) requestPreview(attempt + 1);
      }, wait);
      return;
    }
    const current = state.document;
    if (signal.aborted || state.project !== project || !current || documentRevision !== revision) {
      // A newer state owns the canvas; its own request is on its way.
      return;
    }
    const { blob, revision: said } = picture;
    const shows = page !== null && stored !== null ? pageStack.store.answered(page, stored, said) : null;
    setCanvasImage((page !== null && shows !== null ? pageStack.store.put(page, shows, scale, blob) : null) ??
      URL.createObjectURL(blob));
    baseShown = { project, revision, scale };
    // This image is the truth for `version`. A painted preview — the
    // pixels a drag left behind — hands the canvas back here, and the
    // swap is invisible because both show the same state. An image older
    // than the painted prediction arriving while a commit is still in
    // flight stays behind it: the truth for that version has not landed
    // yet, and showing it would move the layer back.
    if (!state.drag && (paintedPreviewVersion === null || version >= paintedPreviewVersion)) {
      unmountDragPreview();
    }
    dom.canvasImage.dataset["previewName"] = current.name ?? project;
    dom.canvasImage.alt = translate("canvas.previewAlt", { name: current.name ?? project });
    // A base that is now sharp enough needs no region over it, and a region
    // that depicts an older state must not cover the newer base.
    if (regionShown && !sharpRegionWanted()) dropRegion();
    syncRegionVisibility();
    markPreviewSettled();
  });
  drawViewState();
}

function requestPreviewIfScaleChanged(): void {
  if (!state.document || interactivePreviewScale() === lastRequestedPreviewScale) return;
  requestPreview();
}

/** The stage padding is the canvas inset and comes from the active layout. */
function stageInsets(): Insets {
  const style = window.getComputedStyle(dom.stage);
  const pixels = (value: string): number => {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
  };
  return {
    left: pixels(style.paddingLeft),
    right: pixels(style.paddingRight),
    top: pixels(style.paddingTop),
    bottom: pixels(style.paddingBottom),
  };
}

/** The zoom that fits the canvas in the current stage content box. */
function fitZoomScale(insets = stageInsets()): number {
  if (!state.document) return 1;
  const availableWidth = Math.max(1, dom.stageViewport.clientWidth - insets.left - insets.right);
  const availableHeight = Math.max(1, dom.stageViewport.clientHeight - insets.top - insets.bottom);
  return Math.min(
    availableWidth / state.document.canvas.width,
    availableHeight / state.document.canvas.height,
    1,
  );
}

function currentZoomScale(): number {
  return state.zoom ?? fitZoomScale();
}

/**
 * Ask the deterministic renderer for the pixels the editor can actually show.
 * Export remains full resolution; rendering hidden pixels on every edit only
 * delays feedback and does not improve the fitted canvas. The scale is a
 * ladder step, so the small zoom changes of one gesture ask for one render.
 */
function interactivePreviewScale(): number {
  if (!state.document) return 1;
  const density = Math.max(1, window.devicePixelRatio || 1);
  return basePreviewScale(state.document.canvas, currentZoomScale() * density);
}

/** Device pixels for each document unit on the settled canvas. */
function screenScale(): number {
  return layoutScale * (window.devicePixelRatio || 1);
}

/** Whether the base image is softer than the screen at the settled zoom. */
function sharpRegionWanted(): boolean {
  if (!regionRendering || !state.document || dom.canvas.hidden) return false;
  // The base that is on its way counts: a region is not asked for pixels
  // the next base image brings anyway.
  return needsSharpRegion(interactivePreviewScale(), screenScale());
}

function dropRegion(): void {
  const shown = regionShown;
  regionShown = null;
  if (!shown) return;
  shown.image.remove();
  URL.revokeObjectURL(shown.url);
}

/**
 * Shows the sharp region only while it tells the truth.
 *
 * A region of the current document is the truth where it lies. A region of an
 * older document may stay while the base under it is of that same document —
 * the whole picture is then one consistent, older state. Once the base moves
 * on, the older region hides until its replacement arrives.
 */
function syncRegionVisibility(): void {
  const shown = regionShown;
  if (!shown) return;
  const current = state.document !== null && shown.project === state.project &&
    shown.revision === documentRevision;
  const consistent = baseShown !== null && baseShown.project === shown.project &&
    baseShown.revision === shown.revision;
  shown.image.hidden = !(current || consistent);
}

/**
 * The engine answered a region request with an image of another size: it
 * does not render regions. A request to it renders the whole canvas at the
 * scale of the region, so no other one is sent in this session. The base
 * image stays, and the person sees no error.
 */
function stopRegionRendering(): void {
  if (!regionRendering) return;
  regionRendering = false;
  console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only");
  dropRegion();
}

/**
 * Asks for the sharp pixels of what the viewport shows, when the base image
 * cannot supply them. Reads the settled layout: call it when no gesture runs.
 */
function refreshRegion(): void {
  if (!state.project || !state.document || dom.canvas.hidden || !sharpRegionWanted()) {
    regionPreviews.cancel();
    // A base still on its way is softer than the region for now.
    const target = state.document ? interactivePreviewScale() : 0;
    if (!regionRendering || !state.document || dom.canvas.hidden || (baseShown !== null && baseShown.scale >= target)) dropRegion();
    drawViewState();
    return;
  }
  const project = state.project;
  const canvas = { width: state.document.canvas.width, height: state.document.canvas.height };
  const version = api.versionOf(state.document);
  const revision = documentRevision;
  const density = window.devicePixelRatio || 1;
  const scale = screenScale();
  const visible = visibleCanvasRect(canvas, screenRect(dom.canvas), viewportBox());
  const region = visible && previewRegion(canvas, visible, scale, Math.round(REGION_MARGIN * density));
  if (!visible || !region) {
    regionPreviews.cancel();
    // The page is out of sight: only its base image stays.
    dropRegion();
    drawViewState();
    return;
  }
  const shown = regionShown;
  if (
    shown && shown.project === project && shown.revision === revision &&
    Math.abs(shown.region.scale - region.scale) <= region.scale * 1e-9 &&
    regionCovers(shown.region, visible, canvas, 0.5 / region.scale)
  ) {
    // A pan inside the margin: the region on the page still covers the view.
    regionPreviews.cancel();
    drawViewState();
    return;
  }
  const key = [project, revision, region.scale, region.x, region.y, region.w, region.h].join("\n");
  if (key === regionRefused) {
    regionPreviews.cancel();
    drawViewState();
    return;
  }
  regionPreviews.request(key, async (signal) => {
    let url: string;
    try {
      const blob = await api.fetchBlob(
        api.pngUrl(project, version, region.scale, { region, encode: "fast" }),
        signal,
      );
      // An engine that does not know the region parameters returns the whole
      // canvas at this scale. The header says so before the image is decoded:
      // a canvas at 800 % is too large to decode only to drop it.
      const answered = pngSize(new Uint8Array(await blob.slice(0, 24).arrayBuffer()));
      if (answered && !isRegionAnswer(answered, region.pixels)) {
        stopRegionRendering();
        return;
      }
      url = URL.createObjectURL(blob);
    } catch (error) {
      if (signal.aborted || api.isAbort(error)) return;
      // Not a failure of the document: this view has no sharp region. The
      // base image stays, and a region of another view can still be shown.
      if (error instanceof api.ApiError && error.code === "previewTooLarge") regionRefused = key;
      else if (api.isRefusal(error)) report("preview", error, false);
      else retryRegion(key, error);
      return;
    }
    const image = document.createElement("img");
    image.id = "canvas-region";
    image.alt = "";
    image.draggable = false;
    image.src = url;
    // Decoded before it is shown: the swap from the old region is one frame.
    const decoded = await image.decode().then(() => true, () => false);
    const stale = signal.aborted || state.project !== project || !state.document || documentRevision !== revision;
    // An answer of another size is not this region. It is not shown.
    const fits = decoded && isRegionAnswer({ width: image.naturalWidth, height: image.naturalHeight }, region.pixels);
    if (decoded && !fits) stopRegionRendering();
    if (stale || !fits) {
      URL.revokeObjectURL(url);
      return;
    }
    // Placed in percentages of the canvas, like the handles: the region
    // stays on its rectangle of the document through every zoom and pan.
    image.style.left = `${(region.x / canvas.width) * 100}%`;
    image.style.top = `${(region.y / canvas.height) * 100}%`;
    image.style.width = `${(region.w / canvas.width) * 100}%`;
    image.style.height = `${(region.h / canvas.height) * 100}%`;
    image.dataset["version"] = String(version);
    image.dataset["scale"] = String(region.scale);
    image.dataset["region"] = [region.x, region.y, region.w, region.h].join(",");
    const previous = regionShown;
    regionShown = { project, revision, region, url, image };
    regionFailure = null;
    syncRegionVisibility();
    dom.canvasImage.after(image);
    if (previous) {
      previous.image.remove();
      URL.revokeObjectURL(previous.url);
    }
  });
  drawViewState();
}

/** Asks for a failed region again after a growing wait. The error is said one time. */
function retryRegion(key: string, error: unknown): void {
  const failure = { key, count: regionFailure?.key === key ? regionFailure.count + 1 : 1 };
  if (failure.count === 1) report("preview", error, false);
  const wait = RETRY_DELAYS[failure.count - 1];
  // Given up for now. The next change of the view asks again.
  regionFailure = wait === undefined ? null : failure;
  if (wait === undefined) return;
  window.setTimeout(() => {
    // During a gesture the end of the gesture asks.
    if (regionFailure === failure && viewIdleTimer === 0) refreshRegion();
  }, wait);
}

/**
 * Base image and sharp region, for the view as it is now. A canvas that is
 * out of sight, beside other pages, asks for nothing: the visible pages come
 * first. It asks when it is in view again.
 */
function refreshPreviews(): void {
  if (state.document && visibleCanvasRect(state.document.canvas, screenRect(dom.canvas), viewportBox())) {
    requestPreviewIfScaleChanged();
  }
  refreshRegion();
}

/** `now`: the panel is drawn before this returns. */
function drawLayers(now = false): void {
  structurePanel.setSnapshot({
    document: state.document,
    selectedIds: state.selection,
    pressed: selectionPresses.held(),
    query: layerQuery,
    rename: layerRename,
    history: historySnapshot,
    dock: activeDock,
    thumbnails: layerThumbnailSource(),
  }, now);
}

let thumbnailProject: string | null = null;
let thumbnailDocument: Document | null = null;

/**
 * The source of the layer thumbnails, or null for type icons only.
 * A document with many layers gets no thumbnails: one preview request for
 * each layer is then too much work for the engine.
 */
function layerThumbnailSource(): StructureSnapshot["thumbnails"] {
  if (state.project !== thumbnailProject) {
    thumbnailProject = state.project;
    clearThumbnails(state.project);
  }
  if (!state.project || !state.document) return null;
  // A changed document moves the start of the requests, so a run of edits
  // sends none of them until the edits stop.
  if (state.document !== thumbnailDocument) {
    thumbnailDocument = state.document;
    thumbnailsSettle();
  }
  if (api.flatten(api.layersOf(state.document)).length > THUMBNAIL_LAYER_LIMIT) return null;
  return {
    project: state.project,
    version: api.versionOf(state.document),
    canvas: { width: state.document.canvas.width, height: state.document.canvas.height },
  };
}

/**
 * Where a layer's parents put it, or null if a rotated group makes it
 * unanswerable with translations alone.
 */
function ancestorOffset(
  flat: Array<{ layer: Layer; parent: string | null; depth: number }>,
  parent: string | null,
): { x: number; y: number } | null {
  let offset = { x: 0, y: 0 };
  let current = parent;
  while (current !== null) {
    const found = flat.find(({ layer }) => layer.id === current);
    if (!found) return null;
    if ((found.layer.transform.rotation ?? 0) !== 0) return null;
    offset = {
      x: offset.x + found.layer.transform.x,
      y: offset.y + found.layer.transform.y,
    };
    current = found.parent;
  }
  return offset;
}

/** The canvas omits children whose ancestor reflection has no supported inverse. */
function canvasAncestorOffset(
  flat: Array<{ layer: Layer; parent: string | null; depth: number }>,
  parent: string | null,
): { x: number; y: number } | null {
  let current = parent;
  while (current) {
    const entry = flat.find((one) => one.layer.id === current);
    if (!entry || entry.layer.transform.flipHorizontal || entry.layer.transform.flipVertical) return null;
    current = entry.parent;
  }
  return ancestorOffset(flat, parent);
}

/**
 * Selection handles, as DOM elements over the SVG.
 *
 * Positioned in percentages of the canvas so they stay put when the preview is
 * scaled to fit the window, without anything having to recompute on resize.
 */
function drawOverlay(): void {
  floatingTools.reposition();
  // The text editor stays open over a new state of its page. A node that
  // leaves the page loses the focus, so it is not taken out and put back.
  for (const node of [...dom.overlay.children]) {
    if (!state.editingText || !node.matches(".inline-text-editor, .inline-text-warning")) node.remove();
  }
  drawGuides();
  if (!state.document) return;

  const { width, height } = state.document.canvas;
  const flat = api.flatten(api.layersOf(state.document));
  const geometries = flat.flatMap(({ layer, parent }) => {
    const offset = canvasAncestorOffset(flat, parent);
    return offset
      ? [{
          layer,
          x: layer.transform.x + offset.x,
          y: layer.transform.y + offset.y,
          width: layer.transform.width,
          height: layer.transform.height,
        }]
      : [];
  });

  for (const geometry of geometries) {
    const hit = document.createElement("div");
    hit.className = "layer-hitbox";
    hit.dataset["id"] = geometry.layer.id;
    hit.style.left = `${(geometry.x / width) * 100}%`;
    hit.style.top = `${(geometry.y / height) * 100}%`;
    hit.style.width = `${(geometry.width / width) * 100}%`;
    hit.style.height = `${(geometry.height / height) * 100}%`;
    hit.style.transformOrigin = "center";
    hit.style.transform = `rotate(${geometry.layer.transform.rotation ?? 0}deg)`;
    hit.addEventListener("pointerdown", (event) => {
      if (event.shiftKey || event.ctrlKey || event.metaKey) {
        state.selection = state.selection.includes(geometry.layer.id)
          ? state.selection.filter((id) => id !== geometry.layer.id)
          : [...state.selection, geometry.layer.id];
      } else if (!state.selection.includes(geometry.layer.id)) {
        state.selection = [geometry.layer.id];
      }
      drawLayers();
      drawInspector();
      drawOverlay();
    });
    hit.addEventListener("dblclick", (event) => {
      event.stopPropagation();
      beginInlineTextEdit(geometry.layer.id);
    });
    hit.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      if (!state.selection.includes(geometry.layer.id)) state.selection = [geometry.layer.id];
      drawLayers();
      drawInspector();
      drawOverlay();
      openContextMenu(event.clientX, event.clientY);
    });
    wireLongPressMenu(hit);
    dom.overlay.append(hit);
  }

  const selected = geometries.filter(({ layer }) => state.selection.includes(layer.id));
  if (selected.length === 0) return;
  void prepareDragPreview(selected.map(({ layer }) => layer.id));
  // A single layer uses its own unrotated box because the DOM box itself is
  // rotated. A multi-selection cannot have one meaningful angle, so its box
  // contains the visual (rotated) extents of every selected layer.
  const bounds = selected.length === 1
    ? {
        x: selected[0]!.x,
        y: selected[0]!.y,
        width: selected[0]!.width,
        height: selected[0]!.height,
      }
    : selectionBounds(selected.map((one) => ({
        x: one.x,
        y: one.y,
        width: one.width,
        height: one.height,
        rotation: one.layer.transform.rotation ?? 0,
      })));
  const box = document.createElement("div");
  box.className = "handle-box";
  box.style.left = `${(bounds.x / width) * 100}%`;
  box.style.top = `${(bounds.y / height) * 100}%`;
  box.style.width = `${(bounds.width / width) * 100}%`;
  box.style.height = `${(bounds.height / height) * 100}%`;
  box.style.transformOrigin = "center";
  if (selected.length === 1) {
    box.style.transform = `rotate(${selected[0]?.layer.transform.rotation ?? 0}deg)`;
  }
  box.dataset["ids"] = state.selection.join(",");
  box.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    event.stopPropagation();
    openContextMenu(event.clientX, event.clientY);
  });
  const editable = selected.every(({ layer }) => editableLayer(layer));
  if (editable) {
    box.addEventListener("pointerdown", (event) => beginDrag(event, selected, "move"));
    box.addEventListener("dblclick", (event) => {
      event.stopPropagation();
      const text = selected.length === 1 && selected[0]?.layer.type === "text"
        ? selected[0].layer
        : null;
      if (text) beginInlineTextEdit(text.id);
    });
    if (!canvasResizeAvailable()) box.title = translate("canvas.resizeUnavailable");
    for (const handle of canvasResizeAvailable() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const grip = document.createElement("button");
      grip.type = "button";
      grip.className = `resize-handle handle-${handle}`;
      grip.dataset["handle"] = handle;
      grip.dataset["resizeHandle"] = handle;
      grip.setAttribute("aria-label", translate("canvas.resizeHandle", { handle }));
      grip.title = translate("canvas.resizeHelp");
      grip.setAttribute("aria-description", grip.title);
      grip.dataset["i18nAttr"] = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp";
      grip.addEventListener("pointerdown", (event) => {
        event.stopPropagation();
        beginDrag(event, selected, "resize", handle);
      });
      box.append(grip);
    }
    const rotate = document.createElement("button");
    rotate.type = "button";
    rotate.className = "rotation-handle";
    rotate.setAttribute("aria-label", translate("canvas.rotateSelection"));
    rotate.dataset["i18nAttr"] = "aria-label:canvas.rotateSelection";
    rotate.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>';
    rotate.addEventListener("pointerdown", (event) => {
      event.stopPropagation();
      beginDrag(event, selected, "rotate");
    });
    box.append(rotate);
  } else {
    box.classList.add("guarded");
    box.title = selected.map(({ layer }) => layerGuardReason(layer)).filter(Boolean).join("; ");
  }
  dom.overlay.append(box);
}

// A press on a layer captures the pointer for the canvas, so the browser gives
// a double click to the canvas. It belongs to what is below the pointer.
dom.canvas.addEventListener("dblclick", (event) => {
  if (event.target !== dom.canvas) return;
  const { clientX, clientY } = event;
  document.elementsFromPoint(clientX, clientY).find((one) => one.matches(".handle-box, .layer-hitbox"))
    ?.dispatchEvent(new MouseEvent("dblclick", { cancelable: true, clientX, clientY }));
});

/** The canvas form on the screen. It exists while no layer is selected. */
let canvasForm: {
  target: EditTarget;
  form: HTMLFormElement;
  /** Shows a new document of the same page. What the person changed stays, with the focus. */
  follow(doc: Document): void;
  /** Stores the unapplied changes with the page. */
  keep(): void;
} | null = null;
/** The canvas edits of the form that are not saved yet, in their order. */
const sentCanvas = new Map<CanvasDraft, string>();
/** The canvas of a page as it is after the own edits that wait. */
function canvasNow(doc: Document): Document["canvas"] {
  return canvasWithSent(doc.canvas, [...sentCanvas].filter(([, page]) => page === doc.id).map(([draft]) => draft));
}
/** Why the engine refused the canvas settings of a page. The next draw of its form shows it. */
let canvasRefusal: { document: string; message: string } | null = null;

const PROBLEMS = {
  dimension: "canvas.invalidDimension", inset: "canvas.invalidInset", side: "canvas.emptySide",
} as const;
const INSETS = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" },
} as const;

/**
 * Canvas edits stay in one operation, so dimensions and placement undo
 * together. `canvas-draft.ts` has the rule for unapplied changes.
 */
function drawCanvasInspector(target: HTMLElement): void {
  // The form shows one page. Its edits go to that page, also when a file
  // dialog answers after the page changed.
  const pageTarget = shownTarget();
  if (!state.document || !pageTarget) return;
  let canvas = canvasNow(state.document);
  let assets = state.document.assets ?? [];
  const drafts = tabs.active?.record.canvasDrafts;
  let draft = readDraft(drafts?.get(pageTarget.document), canvas);
  const form = document.createElement("form");
  form.id = "canvas-settings";
  form.className = "canvas-settings";
  form.setAttribute("aria-label", translate("canvas.settingsLabel"));
  form.innerHTML = [
    '<h2 data-i18n="common.canvas">Canvas</h2>',
    '<div class="property-grid"><div class="field" id="canvas-width-mount"></div><div class="field" id="canvas-height-mount"></div></div>',
    '<div class="canvas-background-field"><span data-i18n="common.background">Background</span><div id="canvas-background-paint"></div></div>',
    '<div id="canvas-background-image-mount"></div>',
    '<div class="canvas-transparent" id="canvas-transparent-mount"></div>',
    '<fieldset class="canvas-anchor-fieldset" aria-describedby="canvas-anchor-hint">',
    '<legend data-i18n="canvas.anchor">Anchor</legend><div class="canvas-size-anchor-grid" id="canvas-size-anchor-grid"></div>',
    '<p id="canvas-anchor-hint" class="hint" data-i18n="canvas.anchorHint">Keep this point fixed when resizing. Layers keep their size.</p></fieldset>',
    ...INSET_NAMES.map((name) => `<fieldset class="canvas-insets" id="canvas-${name}" aria-describedby="canvas-${name}-hint">` +
      `<legend data-i18n="${INSETS[name].label}"></legend><p id="canvas-${name}-hint" class="hint" data-i18n="${INSETS[name].hint}"></p>` +
      `<div id="canvas-${name}-linked-mount"></div>` +
      `<div class="property-grid">${SIDES.map((side) => `<div class="field" id="canvas-${name}-${side}-mount"></div>`).join("")}</div>` +
      `<div id="canvas-${name}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>',
  ].join("");
  for (const element of form.querySelectorAll<HTMLElement>(".canvas-insets [data-i18n]")) {
    element.textContent = translate(element.dataset["i18n"] as MessageKey);
  }
  const part = (id: string): HTMLElement => form.querySelector<HTMLElement>(`#${id}`)!;
  /** A control that can be drawn again with other values, in its own place. */
  const redrawable = (mount: () => () => void): (() => void) => {
    let destroy = mount();
    mountedInspectorWidgets.push(() => destroy());
    return () => batchMantinePortals(() => { destroy(); destroy = mount(); });
  };

  // --- the number fields
  const inputs = new Map<CanvasField, HTMLInputElement>();
  const fieldOf = new Map<EventTarget, CanvasField>();
  let apply: HTMLButtonElement | null = null;
  let reset: HTMLButtonElement | null = null;
  const enable = (button: HTMLButtonElement, on: boolean): void => {
    button.disabled = !on;
    // Mantine draws the button from this attribute.
    if (on) button.removeAttribute("data-disabled");
    else button.setAttribute("data-disabled", "true");
  };
  const fieldLabel = (field: CanvasField): string => {
    if (field === "width") return translate("canvas.widthPx");
    if (field === "height") return translate("canvas.heightPx");
    return translate(`canvas.side.${field.split(".")[1] as Side}`);
  };
  for (const field of CANVAS_FIELDS) {
    const id = `canvas-${field.replace(".", "-")}`;
    mountedInspectorWidgets.push(mountInspectorField(part(`${id}-mount`), {
      id, label: () => fieldLabel(field), value: fieldText(draft, canvas, field), type: "number", step: "any",
      ...(field.includes(".") ? {} : { min: 0 }),
      onMount(element) {
        if (inputs.get(field) === element) return;
        const input = element as HTMLInputElement;
        inputs.set(field, input);
        fieldOf.set(input, field);
        update();
      },
      onCommit: () => {},
    }));
  }

  // --- linked sides
  const linked = { margins: sidesLinked(draft, canvas, "margins"), bleed: sidesLinked(draft, canvas, "bleed") };
  const lastSide: Partial<Record<InsetName, Side>> = {};
  const drawLinked = Object.fromEntries(INSET_NAMES.map((name) => [name, redrawable(() =>
    mountInspectorCheckbox(part(`canvas-${name}-linked-mount`), {
      id: `canvas-${name}-linked`, label: () => translate("canvas.sidesLinked"), checked: linked[name],
      onChange(checked) {
        linked[name] = checked;
        if (!checked || sidesLinked(draft, canvas, name)) return;
        // One value for all: the side that the person edited last, or the top side.
        const readable = SIDES.filter((side) => !draft.texts[`${name}.${side}`]?.bad);
        const from = [lastSide[name], ...readable].find((side) => side && readable.includes(side));
        if (!from) return;
        const text = fieldText(draft, canvas, `${name}.${from}`);
        for (const side of SIDES) setSide(`${name}.${side}`, text);
        edited();
      },
    }))])) as Record<InsetName, () => void>;
  for (const name of INSET_NAMES) {
    mountedInspectorWidgets.push(mountInspectorButton(part(`canvas-${name}-clear-mount`), {
      id: `canvas-${name}-clear`, label: () => translate(INSETS[name].clear), variant: "subtle",
      onClick() {
        for (const side of SIDES) setSide(`${name}.${side}`, "");
        edited();
      },
    }));
  }
  function setSide(field: CanvasField, text: string): void {
    const input = inputs.get(field);
    if (input) input.value = text;
    changeField(draft, canvas, field, text, false);
  }

  // --- the background
  let color: api.Color = "#ffffff";
  let transparent = false;
  const readBackground = (): void => {
    color = draft.background?.color ?? canvas.background ?? "#ffffff";
    transparent = draft.background?.transparent ?? canvas.background == null;
  };
  readBackground();
  const drawPaint = redrawable(() => mountPaintInput(part("canvas-background-paint"), {
    id: "canvas-background", label: translate("common.background"), value: color, disabled: false, badText: draft.badColor,
    onBadText(text) {
      if (text === undefined) delete draft.badColor;
      else draft.badColor = text;
      update();
    },
    onCommit(value) {
      color = value;
      if (transparent) { transparent = false; drawTransparency(); }
      changeBackground(draft, canvas, color, transparent);
      update();
    },
  }));
  const drawTransparency = redrawable(() => mountInspectorCheckbox(part("canvas-transparent-mount"), {
    id: "canvas-transparent", label: () => translate("canvas.transparentBackground"), checked: transparent,
    onChange(checked) {
      transparent = checked;
      // A transparent page needs no colour.
      if (checked && draft.badColor !== undefined) { delete draft.badColor; drawPaint(); }
      changeBackground(draft, canvas, color, transparent);
      update();
    },
  }));
  let backgroundImage: api.BackgroundImage | null = canvas.backgroundImage ?? null;
  const drawImage = redrawable(() => mountCanvasImageInput(part("canvas-background-image-mount"), {
    assets, value: backgroundImage,
    onChange(value) {
      backgroundImage = value;
      const operation: Operation = value
        ? { op: "updateCanvas", backgroundImage: value } as Operation
        : { op: "updateCanvas", clearBackgroundImage: true } as Operation;
      void send(value ? "set canvas background image" : "clear canvas background image", operation, undefined, pageTarget);
    },
    onUpload(file) {
      const fit = backgroundImage?.fit ?? "fill";
      void guardEdit("upload canvas background image", async (on, doc) => {
        const { asset, revision } = await uploadFor(on, doc, file);
        return api.applyOperation(on.project, pageOf(on), { op: "updateCanvas", backgroundImage: { asset: asset.id, fit } } as Operation, api.versionOf(doc), false, revision);
      }, pageTarget);
    },
  }));

  const anchorPicker = mountCanvasAnchorPicker(part("canvas-size-anchor-grid"), draft.anchor ?? "top-left", true, (value) => {
    draft.anchor = value;
    update();
  });
  mountedInspectorWidgets.push(anchorPicker.destroy);
  const anchorFieldset = form.querySelector<HTMLFieldSetElement>(".canvas-anchor-fieldset")!;
  const overtaken = part("canvas-overtaken");
  const refusal = part("canvas-error");
  if (canvasRefusal?.document === pageTarget.document) {
    refusal.textContent = canvasRefusal.message;
    refusal.hidden = false;
  }
  canvasRefusal = null;
  mountedInspectorWidgets.push(mountInspectorButton(part("canvas-reset-mount"), {
    id: "canvas-reset", type: "reset", label: () => translate("canvas.reset"), title: () => translate("canvas.resetHint"), disabled: true,
    onMount: (button) => { reset = button; update(); }, onClick: () => {},
  }));
  mountedInspectorWidgets.push(mountInspectorButton(part("canvas-apply-mount"), {
    id: "canvas-apply", type: "submit", label: () => translate("canvas.applyChanges"),
    className: "primary", disabled: true, onMount: (button) => { apply = button; update(); }, onClick: () => {},
  }));

  function update(): void {
    // The controls mount one after the other.
    if (!apply || !reset || inputs.size < CANVAS_FIELDS.length) return;
    for (const [field, input] of inputs) {
      const problem = fieldProblem(draft, canvas, field);
      input.setCustomValidity(problem ? translate(PROBLEMS[problem]) : "");
    }
    form.querySelector<HTMLInputElement>("input[data-paint-solid]")
      ?.setCustomValidity(draft.badColor === undefined ? "" : translate("canvas.invalidColor"));
    anchorFieldset.disabled = !draftResizes(draft);
    anchorPicker.setState(draft.anchor ?? "top-left", !draftResizes(draft));
    const changed = overtakenFields(draft, canvas).map((field) => {
      if (field === "background") {
        const stored = canvas.background ?? null;
        const value = stored === null ? translate("canvas.transparentBackground")
          : typeof stored === "string" ? stored : translate("paint.gradient");
        return `${translate("common.background")}: ${value}`;
      }
      const name = field.includes(".") ? `${translate(INSETS[field.split(".")[0] as InsetName].label)} ` : "";
      return `${name}${fieldLabel(field)}: ${storedText(canvas, field) || "–"}`;
    });
    const note = changed.length ? translate("canvas.overtaken", { fields: changed.join(", ") }) : "";
    if (overtaken.textContent !== note) overtaken.textContent = note;
    overtaken.hidden = !note;
    enable(apply, !draftIsEmpty(draft));
    enable(reset, !draftIsEmpty(draft));
  }
  function edited(): void {
    refusal.hidden = true;
    refusal.textContent = "";
    update();
  }
  const read = (event: Event): void => {
    const input = event.target;
    const field = input instanceof HTMLInputElement ? fieldOf.get(input) : undefined;
    if (field && input instanceof HTMLInputElement) {
      // A field that came back invalid stays so until the person edits it.
      if (event.type === "input" || !draft.texts[field]?.bad) {
        changeField(draft, canvas, field, input.value, input.validity.badInput);
      }
      const name = INSET_NAMES.find((one) => field.startsWith(`${one}.`));
      if (name && event.type === "input") lastSide[name] = field.split(".")[1] as Side;
      // Text that is no number, such as the start of `-5`, stays in its own field.
      if (name && linked[name] && event.type === "input" && !input.validity.badInput) {
        for (const side of SIDES) if (`${name}.${side}` !== field) setSide(`${name}.${side}`, input.value);
      }
    }
    edited();
  };
  form.addEventListener("input", read);
  form.addEventListener("change", read);
  form.addEventListener("reset", (event) => {
    // The browser would show the values from when the form was drawn.
    event.preventDefault();
    const badColor = draft.badColor !== undefined;
    draft = emptyDraft();
    refusal.hidden = true;
    if (badColor) drawPaint();
    if (state.document?.id === pageTarget.document) follow(state.document);
    // The button is off now, and the focus stays in the form.
    inputs.get("width")?.focus();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    update();
    if (!apply || apply.disabled || !form.reportValidity()) return;
    const crowded = noSafeArea(draft, canvas);
    if (crowded) {
      refusal.textContent = translate(crowded.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: formatNumber(crowded.total), size: formatNumber(crowded.size) });
      refusal.hidden = false;
      return;
    }
    const sent = draft;
    const measures = Object.keys(sent.texts).length > 0;
    draft = emptyDraft();
    sentCanvas.set(sent, pageTarget.document);
    canvas = canvasWithSent(canvas, [sent]);
    edited();
    keep();
    void send("update canvas", (doc) => canvasOperation(sent, doc.canvas) as Operation, (error) => {
      sentCanvas.delete(sent);
      const shown = targetIsShown(pageTarget);
      const live = shown && canvasForm?.target.document === pageTarget.document;
      // What the person typed comes back, together with later changes.
      if (live) canvasForm!.keep();
      drafts?.set(pageTarget.document, mergeDrafts(sent, drafts.get(pageTarget.document)));
      if (!live) return;
      // The engine refused a size, margins or bleed. The document keeps its
      // values. The form shows the typed numbers and the reason beside them.
      if (measures && error instanceof api.ApiError && api.isRefusal(error)) {
        canvasRefusal = { document: pageTarget.document, message: apiErrorMessage(error) };
      }
      canvasForm = null;
      drawInspector();
    }, pageTarget).finally(() => {
      // The page has the edit now, or it was refused. The form follows the page again.
      if (!sentCanvas.delete(sent)) return;
      if (state.document?.id === pageTarget.document && canvasForm?.form.isConnected && canvasForm.target.document === pageTarget.document) canvasForm.follow(state.document);
    });
  });

  function keep(): void {
    if (draftIsEmpty(draft)) drafts?.delete(pageTarget!.document);
    else drafts?.set(pageTarget!.document, structuredClone(draft));
  }
  function follow(doc: Document): void {
    const before = { color, transparent };
    const old = canvas;
    canvas = canvasNow(doc);
    pruneDraft(draft, canvas);
    for (const [field, input] of inputs) {
      const stored = storedText(canvas, field);
      if (!draft.texts[field] && (input.value !== stored || input.validity.badInput)) input.value = stored;
    }
    for (const name of INSET_NAMES) {
      const equal = sidesLinked(draft, canvas, name);
      const changed = SIDES.some((side) => draft.texts[`${name}.${side}`]);
      // One number cannot stand for sides that are different now. Equal sides
      // link again only when their stored value is new: the person can have
      // cleared the box.
      if (equal === linked[name] || (equal && (changed || JSON.stringify(old[name]) === JSON.stringify(canvas[name])))) continue;
      linked[name] = equal;
      drawLinked[name]();
    }
    readBackground();
    // JSON that the person did not finish stays in its editor.
    if (!samePaint(before.color, color) && !form.querySelector("[data-unapplied-paint]")) drawPaint();
    if (before.transparent !== transparent) drawTransparency();
    const image = canvas.backgroundImage ?? null;
    if (!samePaint(image, backgroundImage) || !samePaint(assets, doc.assets ?? [])) {
      backgroundImage = image;
      assets = doc.assets ?? [];
      drawImage();
    }
    update();
  }
  canvasForm = { target: pageTarget, form, follow, keep };
  update();
  target.append(form);
}

/** Opens one collapsible Properties section in `container` and returns its body. */
function dockSection(container: HTMLElement, title: string): HTMLElement {
  const section = mountDockSection(
    container,
    title,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(title),
  );
  mountedInspectorSections.push(section.destroy);
  return section.body;
}

/**
 * Builds one font selector bound to a text layer.
 *
 * Both homes — the contextual toolbar and the Typography section — use it, so
 * a family is committed from either only when the store has it, and always as
 * one ordinary `update` operation through the queue.
 */
const mountedFontSelectors: FontSelector[] = [];
const mountedInspectorWidgets: Array<() => void> = [];
const mountedInspectorSections: Array<() => void> = [];
let nextInspectorControlId = 0;

function mountPaint(
  target: HTMLElement,
  id: string,
  label: string,
  value: api.Color,
  disabled: boolean,
  onCommit: (next: api.Color) => void,
  className?: string,
  clear?: { label: string; className?: string; title?: string; disabled?: boolean; onClear(): void },
  compact = false,
): void {
  mountedInspectorWidgets.push(mountPaintInput(target, { id, label, value, disabled, onCommit, className, clear, compact }));
}

function samePaint(left: unknown, right: unknown): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

function fontSelectorFor(layer: Extract<Layer, { type: "text" }>, disabled: boolean): ReturnType<typeof mountFontSelector> {
  const selector = mountFontSelector({ store: () => fontStore }, (family) => {
    void send("change font", { op: "update", id: layer.id, fontFamily: family } as Operation);
  });
  mountedFontSelectors.push(selector);
  selector.setFamily(layer.fontFamily);
  selector.setDisabled(disabled);
  return selector;
}

let lastPropertiesSelection = "";

function syncSelectedTextProperties(layers: Layer[]): void {
  const key = layers.map((one) => one.id).join(",");
  if (key !== lastPropertiesSelection && layers.length === 1 && layers[0]?.type === "text") {
    showDock("properties");
    // While the person hid the panels, a selection does not show them again.
    if (window.matchMedia("(max-width: 720px)").matches && !panelsHidden()) setStructureOpen(true);
  }
  lastPropertiesSelection = key;
}

/**
 * A press on a button of the toolbar or of the Properties panel. These are
 * drawn again for each new page. During a press they stay, and the click is
 * for the page as it was at the press.
 */
interface PanelPress { basis: Basis; doc: Document }
let inspectorWaits = false;
const panelPress = pressHold<PanelPress>(
  (target) => target instanceof Element && [dom.inspector, dom.advancedInspector].some((panel) => panel.contains(target))
    ? target.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const basis = basisOf(shownTarget());
    return basis && state.document ? { basis, doc: answerOf(state.document) } : null;
  },
  () => {
    if (!inspectorWaits) return;
    inspectorWaits = false;
    drawInspector();
  },
);

/**
 * The basis of an edit that starts now: the one from the press, when a click
 * on a held button makes the edit.
 */
function basisNow(target: EditTarget, operations: readonly api.OperationBatchCommand[]): Basis | null {
  const press = panelPress.clicking();
  if (!press || press.basis.target.project !== target.project || press.basis.target.document !== target.document) return basisOf(target);
  const basis = { ...press.basis, seen: new Map(press.basis.seen) };
  // The button shows a list, such as the effects, from the press. An own edit
  // that was saved since can have changed it, and the click would put the old
  // list back.
  const now = state.document && targetIsShown(target) ? layersById(answerOf(state.document)) : new Map<string, Layer>();
  const then = layersById(press.doc);
  for (const entry of operations) {
    const { id, op: _op, ...values } = entry as { id?: string; op: string } & Record<string, unknown>;
    const [old, current] = [then.get(id ?? ""), now.get(id ?? "")] as unknown as Array<Record<string, unknown> | undefined>;
    if (!old || !current) continue;
    for (const [key, value] of Object.entries(values)) {
      if (value !== null && typeof value === "object" && JSON.stringify(old[key]) !== JSON.stringify(current[key])) basis.broken = true;
    }
  }
  return basis;
}

function layersById(doc: Document): Map<string, Layer> {
  return new Map(api.flatten(api.layersOf(doc)).map(({ layer }) => [layer.id, layer]));
}

/**
 * The field of a panel that has the keyboard while the panel is drawn again.
 * With text that is not sent, or in a dropdown of the panel, the panel `waits`:
 * the field stays as it is until the person sends the text or leaves it.
 * Without that, the control in the same place gets the keyboard.
 */
interface KeptField { field: HTMLElement; home: HTMLElement; waits: boolean; all: boolean; start: number | null; end: number | null; find(): HTMLElement | null }
/** The page and the selection that the panels show. */
let inspectorShows = "";
/** The panels wait for the end of the typing in this field. */
let inspectorWaitsFor: HTMLElement | null = null;
const inspectorKey = (doc = state.document): string => `${state.project}\n${doc?.id}\n${state.selection.join()}`;
const PANEL_FIELDS = "[data-inspector-field], [data-paint-solid]";
/** A field that sends its own text. A field of a form is a draft: the button of the form sends it. */
const sendsItself = (field: EventTarget | null): field is HTMLElement =>
  field instanceof HTMLElement && field.matches(PANEL_FIELDS) && !field.closest("form, .slot-row");

const panels = (): HTMLElement[] => [dom.inspector, dom.advancedInspector, dom.positionFields];
const keyboardOwner = new KeyboardOwner(panels);

function keptField(doc = state.document): KeptField | null {
  const field = document.activeElement;
  if (!(field instanceof HTMLElement) || !state.selection.length || inspectorShows !== inspectorKey(doc)) return null;
  const home = panelHome(field, panels());
  if (!home || (home === field && !field.matches(KEY_CONTROLS))) return null;
  // A dropdown and a small form in the panel go away with the panel.
  const waits = typingIn === field || home !== field || field.closest("[data-draft]") !== null;
  const text = field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement ? field : null;
  // A number field does not say where its caret is. A selected text does.
  const all = Boolean(text?.value) && document.getSelection()?.toString() === text!.value;
  const caret = text && text.type !== "checkbox" && text.type !== "radio" ? text : null;
  const find = placeOf(home, panels());
  const dropdown = home === field ? null : dropdownOf(home);
  const inside = dropdown && placeOf(field, [dropdown]);
  return { field, home, waits, all, start: caret?.selectionStart ?? null, end: caret?.selectionEnd ?? null,
    find: () => {
      const now = find();
      const again = inside && now ? dropdownOf(now) : null;
      return inside ? again && inside(again) : now;
    } };
}

const CARET_TYPES = ["text", "search", "url", "tel", "password", "textarea"];

function giveBack(kept: KeptField, tries = 20): void {
  const { all, start, end, home, find } = kept;
  const field = find();
  if (home !== kept.field && tries > 0) {
    // A dropdown opens some frames later, and takes the keyboard itself then.
    // The person can go somewhere else in the meantime.
    const active = document.activeElement;
    const dropdown = field?.closest("[data-paint-popover]");
    if (!dropdown?.contains(active)) {
      if (!active || active === document.body || active.matches("[data-paint-trigger]")) requestAnimationFrame(() => giveBack(kept, tries - 1));
      return;
    }
  }
  if (!field || field.matches(":disabled")) return;
  field.focus({ preventScroll: true });
  if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
  // A number field takes a caret only while it is a text field.
  const { type } = field;
  const number = field instanceof HTMLInputElement && type === "number";
  if (!number && !CARET_TYPES.includes(type)) return;
  if (all) return field.select();
  if (number) field.type = "text";
  field.setSelectionRange(start ?? field.value.length, end ?? field.value.length);
  if (number) field.type = type;
}

/** `kept` is given when the caller read the field before a change of the page. */
function drawInspector(kept = keptField()): void {
  inspectorWaitsFor = null;
  const field = kept?.field;
  if (field && field === document.activeElement) {
    if (kept.waits) {
      inspectorWaitsFor = field;
      drawSelectionTools();
      if (!dom.positionFields.contains(field)) renderPositionFields(selectedLayers());
      return;
    }
    // The end of the old field is not an action of the person.
    field.addEventListener("focusout", (event) => event.stopPropagation());
    if (field.matches("[data-paint-solid]")) keepPickerClosed(field.id);
  }
  // The browser scrolls a panel to a text that is selected. The panel stays where the person has it.
  const places: [Element, number][] = [];
  for (let at = field?.parentElement; at; at = at.parentElement) if (at.scrollHeight > at.clientHeight) places.push([at, at.scrollTop]);
  if (kept && kept.home !== field) keepPopoverOpen(kept.home.dataset["paintTrigger"] ?? null);
  drawInspectorNow();
  keepPickerClosed(null);
  keepPopoverOpen(null);
  if (!kept || inspectorShows !== inspectorKey()) return;
  giveBack(kept);
  const stay = (): void => { for (const [panel, top] of places) if (panel.scrollTop !== top) panel.scrollTop = top; };
  stay();
  requestAnimationFrame(stay);
}

// The person left the field. The next field has the keyboard after this event.
document.addEventListener("focusout", (event) => {
  if (event.target === inspectorWaitsFor) window.setTimeout(() => { if (inspectorWaitsFor) drawInspector(); }, 0);
});

function drawInspectorNow(): void {
  const press = panelPress.held();
  if (press && targetIsShown(press.basis.target)) {
    inspectorWaits = true;
    drawSelectionTools();
    renderPositionFields(selectedLayers());
    return;
  }
  panelPress.drop();
  inspectorWaits = false;
  batchMantinePortals(drawInspectorContent);
}

function drawInspectorContent(): void {
  // The text of a gradient that was not applied is kept while the same layers show.
  if (inspectorShows !== inspectorKey()) dropPaintDrafts();
  inspectorShows = inspectorKey();
  canvasForm?.keep();
  canvasForm = null;
  for (const selector of mountedFontSelectors.splice(0)) selector.destroy();
  for (const destroy of mountedInspectorWidgets.splice(0)) destroy();
  for (const destroy of mountedInspectorSections.splice(0)) destroy();
  releaseFontSpecimens(dom.inspector);
  releaseFontSpecimens(dom.advancedInspector);
  dom.inspector.replaceChildren();
  dom.advancedInspector.replaceChildren();
  // The Properties panel is a stack of collapsible sections (plan Step 6
  // item 3): `pane` is the body of the section being drawn, and
  // `beginSection` opens the next one. Everything appends to `pane`.
  let pane: HTMLElement = dom.advancedInspector;
  const beginSection = (title: string): HTMLElement => {
    pane = dockSection(dom.advancedInspector, title);
    return pane;
  };
  const layers = selectedLayers();
  const layer = layers.length === 1 ? layers[0] ?? null : null;
  syncSelectedTextProperties(layers);
  // A control-side refusal is about the edit that was refused, so it goes
  // when a different selection is drawn.
  const selectionKey = layers.map((one) => one.id).join(",");
  if (selectionKey !== shapeControlErrorsSelection) {
    shapeControlErrors.clear();
    shapeControlErrorsSelection = selectionKey;
  }
  renderPositionFields(layers);
  // The contextual pill shows only while a layer is selected.
  dom.inspector.hidden = layers.length === 0;
  drawSelectionTools();

  if (layers.length === 0) {
    const note = document.createElement("p");
    note.className = "empty-panel-copy";
    note.dataset["i18n"] = state.document ? "editor.setCanvasHint" : "editor.openProjectHint";
    note.textContent = translate(state.document ? "editor.setCanvasHint" : "editor.openProjectHint");
    pane.append(note);
    if (state.document) {
      const canvasPane = dockSection(dom.advancedInspector, "Canvas");
      drawCanvasInspector(canvasPane);
      const target = shownTarget();
      if (target) {
        mountedInspectorWidgets.push(mountGuidePanel(dockSection(dom.advancedInspector, "Guides"), (edit) => {
          const problem = editGuides(edit, target);
          return problem && guideProblemMessage(problem);
        }, (message) => say(message, "error"), layoutGuides.open));
      }
    }
    return;
  }

  const guarded = layers.some((one) => !editableLayer(one));
  let nextActionId = 0;
  const action = (
    labelKey: MessageKey,
    icon: string,
    run: () => void,
    disabled = guarded,
    className = "toolbar-action",
    decorate?: (button: HTMLButtonElement) => void,
    iconOnly = false,
  ): HTMLSpanElement => {
    const target = document.createElement("span");
    target.className = "inspector-button-host";
    target.style.display = "contents";
    mountedInspectorWidgets.push(mountInspectorButton(target, {
      id: `inspector-action-${++nextActionId}`,
      label: () => translate(labelKey),
      icon,
      className,
      iconOnly,
      tooltip: true,
      disabled,
      onMount(button) {
        decorate?.(button);
      },
      onClick: run,
    }));
    return target;
  };

  if (layer?.type === "text") {

    const font = document.createElement("label");
    font.className = "toolbar-field toolbar-font";
    font.append(localizedSpan("editor.fontFamily"));
    font.firstElementChild?.classList.add("sr-only");
    // One selector for both homes: installed families only, with the store's
    // refusal shown at the control when what is typed matches none of them.
    const selector = fontSelectorFor(layer, guarded);
    font.append(selector.root);
    dom.inspector.append(font);

    const size = document.createElement("span");
    size.className = "toolbar-field toolbar-number";
    mountedInspectorWidgets.push(mountInspectorField(size, {
      id: "toolbar-font-size",
      label: () => translate("editor.fontSize"),
      title: () => translate("editor.fontSize"),
      value: String(layer.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: guarded,
      className: "toolbar-font-size",
      onCommit: (next) => void send("change font size", {
        op: "update", id: layer.id, fontSize: Number(next),
      } as Operation),
    }));
    dom.inspector.append(size);

    const colour = document.createElement("div");
    colour.className = "toolbar-paint";
    mountPaint(colour, "text-color", translate("editor.textColour"), layer.color ?? "#000000", guarded,
      (value) => void send("change colour", { op: "update", id: layer.id, color: value } as Operation), "toolbar-colour", undefined, true);
    dom.inspector.append(colour);

    for (const [value, icon] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"],
    ] as const) {
      const alignKey = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify",
      }[value] as MessageKey;
      const host = action(alignKey, icon, () => {
        void send(`align text ${value}`, { op: "update", id: layer.id, align: value } as Operation);
      }, guarded, "icon-button toolbar-icon", (button) => {
        const selected = (layer.align ?? "left") === value;
        button.dataset["textAlign"] = value;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      }, true);
      dom.inspector.append(host);
    }
    const divider = document.createElement("span");
    divider.className = "toolbar-divider";
    dom.inspector.append(divider);
  } else {
    const selectionLabel = document.createElement("span");
    selectionLabel.className = "selection-label";
    if (layers.length === 1) {
      selectionLabel.textContent = layer?.type ?? translate("editor.layerGeneric");
    } else {
      selectionLabel.dataset["i18nCount"] = "editor.layerCount";
      selectionLabel.dataset["count"] = String(layers.length);
      selectionLabel.textContent = formatCount("editor.layerCount", layers.length);
    }
    dom.inspector.append(selectionLabel);
  }

  const ids = layers.map((one) => one.id);
  dom.inspector.append(
    action("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      void send("centre horizontally", { op: "centerOnCanvas", ids, axis: "horizontal" } as Operation);
    }, guarded, "toolbar-action toolbar-compact"),
    action("editor.centreVertically", "ph-align-center-vertical", () => {
      void send("centre vertically", { op: "centerOnCanvas", ids, axis: "vertical" } as Operation);
    }, guarded, "toolbar-action toolbar-compact"),
    action("position.title", "ph-bounding-box", () => togglePositionPopover(), false, "toolbar-action position-button"),
  );
  // Group needs two layers or more. With one layer the control does not show.
  if (ids.length > 1) {
    const group = action("layers.groupButton", "ph-stack", () => {
      void send("group", { op: "group", ids } as Operation);
    });
    group.toggleAttribute("data-once", true);
    dom.inspector.append(group);
  }
  dom.inspector.append(action("editor.duplicate", "ph-copy", () => {
    void sendBatch("duplicate", ids.map((id) => ({ op: "duplicate", id } as Operation)));
  }));

  if (!layer) {
    const note = document.createElement("p");
    note.className = "empty-panel-copy";
    const textLayers = layers.filter((one) => one.type === "text");
    const mixedFamilies = textLayers.length > 1 && new Set(textLayers.map((one) => one.fontFamily)).size > 1;
    note.dataset["i18n"] = mixedFamilies ? "properties.mixedFonts" : "editor.selectionCountHint";
    note.textContent = mixedFamilies ? translate("properties.mixedFonts") : translate("editor.selectionCountHint", { count: layers.length });
    pane.append(note);
    return;
  }

  const why = layerGuardReason(layer);
  if (why) {
    const note = document.createElement("p");
    note.className = "guarded-note";
    note.textContent = why;
    pane.append(note);
  }

  const field = (
    labelKey: MessageKey,
    value: string,
    /** Answers the edit, or sends it itself. */
    apply: (next: string) => Operation | void,
    type: "number" | "text" | "textarea" = "number",
    list?: string,
    className?: string,
    disabled = false,
  ): void => {
    const wrapper = document.createElement("div");
    wrapper.className = "field";
    mountedInspectorWidgets.push(mountInspectorField(wrapper, {
      id: className ?? `field-${labelKey.replaceAll(".", "-")}`,
      label: () => translate(labelKey),
      value,
      type,
      className,
      disabled: why !== null || disabled,
      list,
      scrub: labelKey === "properties.fontSize" ? { min: 1 }
        : labelKey === "properties.cornerRadius" || labelKey === "properties.clipRadius" ? { min: 0 } : undefined,
      onCommit(next) {
        // Also the first value again: an edit between can wait to be saved.
        const operation = apply(next);
        if (operation) void send(`change ${translate(labelKey)}`, operation);
      },
    }));
    pane.append(wrapper);
  };
  const choiceField = (
    labelKey: MessageKey,
    id: string,
    value: string,
    options: readonly { value: string; label: string | (() => string) }[],
    apply: (next: string) => void,
    disabled = false,
  ): void => {
    const wrapper = document.createElement("div");
    wrapper.className = "field";
    mountedInspectorWidgets.push(mountInspectorField(wrapper, {
      id,
      label: () => translate(labelKey),
      value,
      className: id,
      disabled: why !== null || disabled,
      options,
      onCommit: apply,
    }));
    pane.append(wrapper);
  };
  const paintField = (
    labelKey: MessageKey,
    id: string,
    value: api.Color,
    apply: (next: api.Color) => Operation | void,
    clear?: { className: string; disabled: boolean; onClear(): void },
  ): void => {
    const wrapper = document.createElement("div");
    wrapper.className = "field paint-field";
    mountPaint(wrapper, id, translate(labelKey), value, why !== null,
      (next) => { const operation = apply(next); if (operation) void send(`change ${translate(labelKey)}`, operation); }, id,
      clear ? {
        label: translate("canvas.none"),
        className: clear.className,
        title: translate("canvas.removeColor", { label: translate(labelKey).toLowerCase() }),
        disabled: clear.disabled,
        onClear: clear.onClear,
      } : undefined);
    pane.append(wrapper);
  };


  if (layer.type === "text") {
    pane = beginSection("Typography");
    const editText = document.createElement("span");
    editText.style.display = "contents";
    mountedInspectorWidgets.push(mountInspectorButton(editText, {
      id: "edit-layer-text",
      label: () => translate("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: why !== null,
      onClick: () => beginInlineTextEdit(layer.id),
    }));
    pane.append(editText);
    const familyAvailable = fontStore.families.includes(layer.fontFamily);
    const summary = document.createElement("div");
    summary.className = "current-font-summary";
    const familyName = document.createElement("strong");
    familyName.className = "current-font-family";
    familyName.textContent = layer.fontFamily;
    const faceName = document.createElement("span");
    faceName.className = "current-font-face";
    faceName.textContent = `${layer.fontWeight ?? 400} · ${layer.fontStyle ?? "normal"} · ${layer.fontSize} px`;
    summary.append(familyName, faceName);
    if (!familyAvailable) {
      const status = document.createElement("p");
      status.className = "current-font-status";
      status.dataset["i18n"] = "properties.fontMissing";
      status.textContent = translate("properties.fontMissing");
      const install = document.createElement("span");
      install.style.display = "contents";
      mountedInspectorWidgets.push(mountInspectorButton(install, {
        id: "install-fonts",
        label: () => translate("fonts.installFonts"),
        className: "small",
        onClick: () => void guard("fonts", () => openFontManager(true), "read"),
      }));
      summary.append(status, install);
    } else {
      const specimen = document.createElement("span");
      specimen.className = "current-font-specimen";
      const exactFace = fontStore.faces.find((face) =>
        face.family === layer.fontFamily
        && face.weight === (layer.fontWeight ?? 400)
        && face.style === (layer.fontStyle ?? "normal")
      );
      if (exactFace) {
        appendInstalledFontSpecimen(specimen, exactFace);
      } else {
        const status = document.createElement("span");
        status.className = "font-specimen-status";
        status.textContent = translate("fonts.previewUnavailable");
        specimen.append(status);
      }
      summary.append(specimen);
    }
    pane.append(summary);
    const fontField = document.createElement("label");
    fontField.className = "field";
    fontField.append(localizedSpan("properties.font"));
    const fontSelector = fontSelectorFor(layer, why !== null);
    fontField.append(fontSelector.root);
    pane.append(fontField);
    field("properties.fontSize", String(layer.fontSize), (next) => ({ op: "update", id: layer.id, fontSize: Number(next) }) as Operation);
    field("properties.lineHeight", String(layer.lineHeight ?? 1.2), (next) => ({ op: "update", id: layer.id, lineHeight: Number(next) }) as Operation);
    field("properties.paragraphSpacing", String(layer.paragraphSpacing ?? 0), (next) => ({ op: "update", id: layer.id, paragraphSpacing: Number(next) }) as Operation);
    // Weight is offered as the faces the store actually holds for this family;
    // a weight the files lack is refused at render, so it is not offered here.
    // When the store records no faces for the family, the honest fallback is
    // the number field the document carries.
    const faces = facesOf(layer.fontFamily, fontStore.faces);
    if (faces.length) {
      const currentWeight = layer.fontWeight ?? 400;
      const currentStyle = layer.fontStyle ?? "normal";
      const known = [...new Set([
        ...faces.filter((face) => face.style === currentStyle).map((face) => face.weight),
        currentWeight,
      ])].sort((a, b) => a - b);
      choiceField("properties.weight", "font-weight", String(currentWeight), known.map((weight) => ({ value: String(weight), label: String(weight) })),
        (next) => void send("change Weight", { op: "update", id: layer.id, fontWeight: Number(next) } as Operation));
    } else {
      field("properties.weight", String(layer.fontWeight ?? 400), (next) => ({ op: "update", id: layer.id, fontWeight: Number(next) }) as Operation);
    }
    field("properties.letterSpacing", String(layer.letterSpacing ?? 0), (next) => ({ op: "update", id: layer.id, letterSpacing: Number(next) }) as Operation);
    const currentStyle = layer.fontStyle ?? "normal";
    const currentWeight = layer.fontWeight ?? 400;
    const availableStyles = faces
      .filter((face) => face.weight === currentWeight)
      .map((face) => face.style === "oblique" ? "italic" : face.style);
    const styles = faces.length
      ? [...new Set([...availableStyles, currentStyle])]
      : [currentStyle];
    choiceField("properties.style", "font-style", layer.fontStyle ?? "normal", styles.map((style) => ({ value: style, label: style })),
      (next) => void send("change font style", { op: "update", id: layer.id, fontStyle: next } as Operation));
    choiceField("properties.verticalAlign", "vertical-align", layer.verticalAlign ?? "top", ["top", "middle", "bottom"].map((mode) => ({ value: mode, label: mode })),
      (next) => void send("change vertical align", { op: "update", id: layer.id, verticalAlign: next } as Operation));
    paintField("properties.colour", "text-fill", layer.color ?? "#000000",
      (next) => ({ op: "update", id: layer.id, color: next }) as Operation);
    paintField("properties.strokeColour", "text-stroke", layer.stroke?.color ?? "#000000",
      (next) => sendPart(`change ${translate("properties.strokeColour")}`, layer.id, (now) => ({ stroke: { width: 1, ...strokeOf(now), color: next } })),
      { className: "text-stroke-none", disabled: !layer.stroke, onClear: () => void send("clear text stroke", { op: "update", id: layer.id, stroke: null } as Operation) });
    field("properties.strokeWidth", String(layer.stroke?.width ?? 1), (next) => sendPart(`change ${translate("properties.strokeWidth")}`, layer.id, (now) => ({ stroke: { color: "#000000", ...strokeOf(now), width: Number(next) } })));
    if (state.project && state.document) {
      const capture = runsCapture(state.project, state.document, layer);
      const target = document.createElement("div");
      pane.append(target);
      mountedInspectorWidgets.push(mountRunsEditor(target, {
        capture, layer, drafts: runsDrafts, disabled: why !== null,
        now: () => state.document?.id === capture.document ? runsCapture(capture.project, state.document, layer) : capture,
        fonts: { store: () => fontStore }, submit: submitRuns,
        reload: async () => {
          const outcome = await queue.outcome("reload runs", async () => {
            if (state.project !== capture.project || state.document?.id !== capture.document) throw new Error(translate("runs.notSent"));
            const doc = await api.getDocument(capture.project, pageOf(capture));
            if (state.project !== capture.project || state.document?.id !== capture.document) throw new Error(translate("runs.notSent"));
            const current = api.flatten(api.layersOf(doc)).find((entry) => entry.layer.id === capture.layer)?.layer;
            if (!current || current.type !== "text") throw new Error(translate("runs.notSent"));
            runsDrafts.set(runsKey(capture), startRuns(runsCapture(capture.project, doc, current)));
            applyDocument(doc);
          }, { reads: true });
          return outcome.status === "refused" ? String(outcome.error) : null;
        },
      }));
    }
  }

  beginSection("Transform");
  const grid = document.createElement("div");
  grid.className = "property-grid";
  const appendFieldToGrid = (
    labelKey: MessageKey,
    value: string,
    apply: (next: string) => Operation | null,
  ): void => {
    const className = `transform-${labelKey.split(".").at(-1)}`;
    const wrapper = document.createElement("div");
    wrapper.className = "field";
    mountedInspectorWidgets.push(mountInspectorField(wrapper, {
      id: className,
      label: () => translate(labelKey),
      value,
      type: "number",
      scrub: labelKey === "properties.opacity" ? { min: 0, max: 1, step: 0.01 }
        : labelKey === "properties.width" || labelKey === "properties.height" ? { min: 1 } : {},
      className,
      disabled: why !== null,
      onCommit(next) {
        const operation = apply(next);
        if (operation) void send(`change ${translate(labelKey)}`, operation);
      },
    }));
    grid.append(wrapper);
  };
  const t = layer.transform;
  appendFieldToGrid("properties.x", String(t.x), (next) => moveTo(layer, { x: Number(next) }));
  appendFieldToGrid("properties.y", String(t.y), (next) => moveTo(layer, { y: Number(next) }));
  appendFieldToGrid("properties.width", String(t.width), (next) => resizeTo(layer, { width: Number(next) }));
  appendFieldToGrid("properties.height", String(t.height), (next) => resizeTo(layer, { height: Number(next) }));
  appendFieldToGrid("properties.rotation", String(t.rotation ?? 0), (next) => ({ op: "rotate", id: layer.id, degrees: Number(next) }) as Operation);
  appendFieldToGrid("properties.opacity", String(layer.opacity ?? 1), (next) => ({ op: "update", id: layer.id, opacity: Number(next) }) as Operation);
  pane.append(grid);

  if (layer.type === "image" || layer.type === "svg") {
    // How the asset meets its box. The engine's default is `fill`, which
    // stretches; until now the only way to ask for anything else was to edit
    // the file, and an upload was silently given `contain` with no way back.
    pane = beginSection("Media");
    choiceField("properties.fit", "layer-fit", layer.fit ?? "fill", api.IMAGE_FITS.map((mode) => ({ value: mode, label: mode })),
      (next) => void send("change fit", { op: "update", id: layer.id, fit: next } as Operation));

    if (layer.type === "image") {
      // A crop is a rectangle in the image's own pixels, not a fit mode. It
      // works with Fit: the engine places the crop in the box as if it were
      // the whole image. No crop on a vector layer: a vector has no source
      // pixels of its own.
      const crop = cropOf(layer);
      const asset = assetOf(layer);
      const sourceWidth = asset?.width ?? null;
      const sourceHeight = asset?.height ?? null;
      const sourceKnown =
        typeof sourceWidth === "number" && sourceWidth > 0 &&
        typeof sourceHeight === "number" && sourceHeight > 0;

      const hint = document.createElement("p");
      hint.className = "hint";
      const cropHintKey = sourceKnown ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
      hint.dataset["i18n"] = cropHintKey;
      hint.textContent = translate(cropHintKey);
      pane.append(hint);

      // With no crop, the fields show the whole image, so the first change
      // starts from the truth rather than from four zeros.
      const shown = crop ?? { x: 0, y: 0, width: sourceWidth ?? 0, height: sourceHeight ?? 0 };
      const cropRow = (
        labelKey: MessageKey,
        name: string,
        value: number,
        change: (next: number) => void,
      ): void => {
        field(labelKey, String(value), (next) => change(Number(next)), "number", undefined, name, !sourceKnown);
      };
      // One crop is four numbers, so every field sends the whole rectangle
      // with the one value the person changed. A crop that is not a positive
      // rectangle is a typed refusal from the engine, so it is not sent.
      const setCrop = (part: "x" | "y" | "width" | "height") => (next: number): void => {
        if (!Number.isFinite(next) || ((part === "width" || part === "height") && next <= 0)) return;
        void send(`change ${translate("canvas.cropX")}`, (doc) => {
          const now = layersById(doc).get(layer.id);
          if (now?.type !== "image") return null;
          const crop = { ...shown, ...(cropOf(now) ?? {}), [part]: next };
          return crop.width > 0 && crop.height > 0 ? { op: "update", id: layer.id, crop } as Operation : null;
        });
      };
      cropRow("canvas.cropX", "crop-x", shown.x, setCrop("x"));
      cropRow("canvas.cropY", "crop-y", shown.y, setCrop("y"));
      cropRow("canvas.cropWidth", "crop-width", shown.width, setCrop("width"));
      cropRow("canvas.cropHeight", "crop-height", shown.height, setCrop("height"));

      const clearRow = document.createElement("div");
      clearRow.className = "field";
      const clear = document.createElement("span");
      clear.style.display = "contents";
      mountedInspectorWidgets.push(mountInspectorButton(clear, {
        id: "clear-image-crop",
        label: () => translate("canvas.clearCrop"),
        title: () => translate("canvas.wholeImage"),
        className: "small crop-clear",
        disabled: why !== null || crop === null,
        onClick: () => void send("clear crop", { op: "update", id: layer.id, crop: null } as Operation),
      }));
      clearRow.append(clear);
      pane.append(clearRow);
    }
  }

  const generated = api.generatedRecordOf(layer);
  if (generated) {
    // A generated layer draws an SVG the engine made from a recorded spec.
    // Changing it means making the SVG again, never editing the asset.
    pane = beginSection("Generated");
    const hint = document.createElement("p");
    hint.className = "hint";
    hint.dataset["i18n"] = "generated.inspectorHint";
    hint.textContent = translate("generated.inspectorHint");
    pane.append(hint);
    if (generated.kind === "chart") {
      const current = typeof generated.spec["type"] === "string" ? generated.spec["type"] : "bar";
      choiceField("generated.chartType", "generated-layer-chart-type", current,
        api.CHART_TYPES.map((value) => ({ value, label: translate(CHART_TYPE_LABELS[value]) })),
        (next) => {
          if (next === current) return;
          void guardEdit("change chart type", (on, doc) => api.regenerateLayer(on.project, pageOf(on), layer.id,
            { chartType: next as api.ChartType }, api.versionOf(doc), api.revisionOf(doc)), undefined,
          (result) => say(translate("generated.regeneratedVersion", { version: result.version })));
        });
    }
    const replaceRow = document.createElement("div");
    replaceRow.className = "field";
    const replaceMount = document.createElement("span");
    replaceMount.style.display = "contents";
    mountedInspectorWidgets.push(mountInspectorButton(replaceMount, {
      id: "generated-layer-replace-spec",
      label: () => translate("generated.replaceSpec"),
      title: () => translate("generated.replaceSpecTitle"),
      className: "small",
      disabled: why !== null,
      onClick: () => {
        const target = shownTarget();
        const opened = openFor("dialog", [layer.id]);
        if (!target || !opened) return;
        generatedDialog.replace(generated.kind, generated.spec, (source) =>
          "spec" in source ? editForDialog("replace generated spec", target, opened, (on, doc) => api.regenerateLayer(on.project, pageOf(on), layer.id,
            { spec: source.spec }, api.versionOf(doc), api.revisionOf(doc)),
          (result) => say(translate("generated.regeneratedVersion", { version: result.version }))) : Promise.resolve());
      },
    }));
    replaceRow.append(replaceMount);
    pane.append(replaceRow);
  }

  if (layer.type === "shape") {
    // Fill and stroke are two independent paints, and either may be absent —
    // a shape with neither is valid, and "no fill" is not the same as white.
    // So each paint gets a colour and a control that removes it: `null`
    // clears it, an absent property leaves it alone, and every control here
    // sends exactly one update.
    pane = beginSection("Shape");

    const kind = api.shapeKindOf(layer);
    const strokeColour = layer.stroke?.color ?? SHAPE_STROKE_COLOUR;
    const strokeWidth = layer.stroke?.width ?? SHAPE_STROKE_WIDTH;
    // A colour input holds `#rrggbb` and nothing else, and a document written
    // elsewhere may carry `#rrggbbaa`. Showing the opaque part of it is much
    // closer to the truth than the black an invalid value falls back to. Only
    // the swatch is trimmed: the width row still sends the colour as stored.
    const paint = (
      labelKey: MessageKey,
      name: string,
      colour: api.Color,
      present: boolean,
      set: (next: api.Color) => Operation | void,
      clear: () => Operation,
    ): void => {
      const row = document.createElement("div");
      row.className = "field shape-field";
      const caption = document.createElement("span");
      caption.dataset["i18n"] = labelKey;
      caption.textContent = translate(labelKey);
      const controls = document.createElement("span");
      controls.className = "shape-paint";
      mountPaint(controls, name, translate(labelKey), colour, why !== null,
        (next) => { const operation = set(next); if (operation) void send(`change ${translate(labelKey)}`, operation); }, name, {
          label: translate("canvas.none"),
          className: `small ${name}-none`,
          title: translate("canvas.removeColor", { label: translate(labelKey).toLowerCase() }),
          disabled: !present,
          onClear: () => void send(`clear ${translate(labelKey)}`, clear()),
        });
      if (!present) controls.title = translate("canvas.noColor", { label: translate(labelKey).toLowerCase() });
      row.append(caption, controls);
      pane.append(row);
    };

    paint(
      "properties.fill",
      "shape-fill",
      layer.fill ?? SHAPE_FILL_COLOUR,
      Boolean(layer.fill),
      (next) => ({ op: "update", id: layer.id, fill: next }) as Operation,
      () => ({ op: "update", id: layer.id, fill: null }) as Operation,
    );
    // A stroke is one value, not two: the colour carries the width it is
    // already drawn with, and a shape that had no stroke gets this build's
    // default width rather than a zero-width one that would draw nothing.
    paint(
      "properties.stroke",
      "shape-stroke",
      strokeColour,
      Boolean(layer.stroke),
      (next) => sendPart(`change ${translate("properties.stroke")}`, layer.id, (now) => ({ stroke: { width: strokeWidth, ...strokeOf(now), color: next } })),
      () => ({ op: "update", id: layer.id, stroke: null }) as Operation,
    );
    field(
      "properties.strokeWidth",
      String(strokeWidth),
      (next) => sendPart(`change ${translate("properties.strokeWidth")}`, layer.id, (now) => ({ stroke: { color: strokeColour, ...strokeOf(now), width: Number(next) } })),
      "number",
      undefined,
      "shape-stroke-width",
    );
    if (kind === "rect") {
      // Only a rect has corners. Sending this to an ellipse or a line is a
      // typed refusal from the engine, so the row is simply not offered.
      field(
        "properties.cornerRadius",
        String(api.cornerRadiusOf(layer)),
        (next) => ({ op: "update", id: layer.id, cornerRadius: Number(next) }) as Operation,
        "number",
        undefined,
        "shape-corner-radius",
      );
    }

    // A typed refusal can be shown beside the control that caused it, not
    // only in the status bar. The map is cleared when the selection changes
    // and when the control sends again, so a message never outlives its
    // attempt.
    const drawControlError = (row: HTMLElement, key: string): void => {
      const message = shapeControlErrors.get(key);
      if (!message) return;
      const note = document.createElement("span");
      note.className = `control-error ${key}-note`;
      note.textContent = message;
      row.append(note);
    };
    const refuseAtControl = (key: string) => (error: unknown): void => {
      shapeControlErrors.set(
        key,
        error instanceof api.ApiError ? apiErrorMessage(error) : String(error),
      );
      drawInspector();
    };

    // The path data field. Committing replaces the whole geometry with a path
    // in one update — the same whole-shape replacement a transform edit does
    // for the box. The grammar is the engine's business, so nothing is
    // pre-checked here: the typed InvalidPath refusal (which command, which
    // byte) is shown at this control, and a refused update writes nothing.
    const pathRow = document.createElement("div");
    pathRow.className = "field shape-field shape-path";
    const shapeRecord = layer.shape as Record<string, unknown>;
    const pathValue = kind === "path" && typeof shapeRecord["d"] === "string" ? shapeRecord["d"] : "";
    mountedInspectorWidgets.push(mountInspectorField(pathRow, {
      id: "shape-path-d",
      label: () => translate("canvas.pathData"),
      type: "textarea",
      value: pathValue,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: why !== null,
      onCommit: (raw) => {
      const d = raw.trim();
      if (!d) return;
      shapeControlErrors.delete("path-d");
      void send("set path data", {
        op: "update",
        id: layer.id,
        shape: { kind: "path", d },
      } as Operation, refuseAtControl("path-d"));
    },
    }));
    drawControlError(pathRow, "path-d");
    pane.append(pathRow);

    // The dash pattern, as a comma list. Entry count and positivity are
    // checked here, because a form that sends a refusal it could have caught
    // buys a round trip that says nothing new; anything the engine still
    // refuses arrives back in its own words, at this control.
    const dashRow = document.createElement("div");
    dashRow.className = "field shape-field shape-dash-row";
    const dashValue = (layer.stroke?.dashArray ?? []).join(", ");
    mountedInspectorWidgets.push(mountInspectorField(dashRow, {
      id: "shape-dash",
      label: () => translate("canvas.dashPattern"),
      type: "text",
      value: dashValue,
      className: "shape-dash",
      placeholder: translate("canvas.dashExample"),
      disabled: why !== null,
      onCommit: (raw) => {
      const text = raw.trim();
      shapeControlErrors.delete("dash");
      const numbers = text ? text.split(",").map((part) => Number(part.trim())) : [];
      if (numbers.some((value) => !Number.isFinite(value) || value <= 0)) {
        shapeControlErrors.set("dash", translate("canvas.dashPositiveError"));
        drawInspector();
        return;
      }
      if (numbers.length > api.MAX_DASH_ENTRIES) {
        shapeControlErrors.set("dash", translate("canvas.dashMaxError", { count: api.MAX_DASH_ENTRIES }));
        drawInspector();
        return;
      }
      sendPart("change dash pattern", layer.id, (now) => ({
        stroke: { color: strokeColour, width: strokeWidth, ...strokeOf(now), dashArray: numbers.length ? numbers : null },
      }), refuseAtControl("dash"));
    },
    }));
    drawControlError(dashRow, "dash");
    pane.append(dashRow);

    // Cap and join, from the sets the engine draws. A value written by a
    // newer build is listed as itself, so it can be seen and kept but never
    // silently retyped.
    const strokeChoice = (
      labelKey: MessageKey,
      className: string,
      key: "lineCap" | "lineJoin",
      choices: readonly string[],
    ): void => {
      // A cap or join written by a newer build round-trips verbatim, so its
      // runtime type is only ever checked here, at the control.
      const raw = layer.stroke?.[key];
      const current = typeof raw === "string" ? raw : null;
      const offered = current && !choices.includes(current)
        ? [...choices, current]
        : [...choices];
      choiceField(labelKey, className, current ?? choices[0] ?? "", offered.map((choice) => ({ value: choice, label: choice })), (next) => {
        sendPart(`change ${translate(labelKey).toLowerCase()}`, layer.id, (now) => ({
          stroke: { color: strokeColour, width: strokeWidth, ...strokeOf(now), [key]: next },
        }));
      });
    };
    strokeChoice("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]);
    strokeChoice("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]);

    // Markers live on the Line payload, so the two selects are offered only
    // on a line; the engine refuses them on every other kind in its own
    // words, so the form never invites that refusal.
    if (kind === "line") {
      const markerRow = (
        labelKey: MessageKey,
        className: string,
        key: "markerStart" | "markerEnd",
      ): void => {
        const current = shapeRecord[key];
        const offered = typeof current === "string" && current !== "none" &&
            !["arrow", "circle"].includes(current)
          ? ["none", "arrow", "circle", current]
          : ["none", "arrow", "circle"];
        choiceField(labelKey, className, typeof current === "string" ? current : "none", offered.map((choice) => ({ value: choice, label: choice })), (next) =>
          void send(`change ${translate(labelKey).toLowerCase()}`, {
            op: "update",
            id: layer.id,
            [key]: next,
          } as Operation),
        );
      };
      markerRow("properties.markerStart", "shape-marker-start", "markerStart");
      markerRow("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }

  // Clip and mirror apply to every kind: a clip masks whatever the layer
  // draws, and a flip mirrors it about the box centre.
  pane = beginSection("Clip and mirror");

  const clipShape = clipShapeOf(layer);
  // A clip shape this build does not know is listed as itself, so it can be
  // seen and replaced but never silently becomes something else.
  const clipChoices: string[] = [...CLIP_SHAPES];
  if (clipShape && !clipChoices.includes(clipShape)) clipChoices.push(clipShape);
  choiceField("properties.clip", "clip-shape", clipShape ?? "none", ["none", ...clipChoices].map((choice) => ({ value: choice, label: choice })), (chosen) => {
    if (chosen === (clipShape ?? "none")) return;
    const clip = chosen === "none"
      ? null
      : chosen === "rect"
        ? { shape: "rect", cornerRadius: clipRadiusOf(layer) }
        : { shape: chosen };
    void send("change clip", { op: "update", id: layer.id, clip } as Operation);
  });

  if (clipShape === "rect") {
    // Only a rect clip has corners. The engine refuses this property on any
    // other shape, so the row is simply not offered.
    field(
      "properties.clipRadius",
      String(clipRadiusOf(layer)),
      (next) => ({
        op: "update",
        id: layer.id,
        clip: { shape: "rect", cornerRadius: Number(next) },
      }) as Operation,
      "number",
      undefined,
      "clip-radius",
    );
  }

  const mirror = document.createElement("div");
  mirror.className = "property-flags";
  const flip = (labelKey: MessageKey, name: string, key: string, current: boolean): void => {
    const wrapper = document.createElement("div");
    wrapper.className = "field checkbox";
    mountedInspectorWidgets.push(mountInspectorCheckbox(wrapper, {
      id: name,
      label: () => translate(labelKey),
      checked: current,
      disabled: why !== null,
      className: name,
      onChange: (checked) => void send(translate(labelKey).toLowerCase(), { op: "update", id: layer.id, [key]: checked } as Operation),
    }));
    mirror.append(wrapper);
  };
  flip("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", layer.transform.flipHorizontal ?? false);
  flip("properties.flipVertical", "flip-vertical", "flipVertical", layer.transform.flipVertical ?? false);
  pane.append(mirror);

  pane = beginSection("Appearance");
  const blend = layer.blendMode ?? "normal";
  const changeBlend = (next: string) => void send("change blend mode", { op: "update", id: layer.id, blendMode: next } as Operation);
  choiceField("properties.blendMode", "blend-mode", blend,
    api.BLEND_MODES.map((mode) => ({ value: mode, label: () => translate(`blend.${mode}`) })), changeBlend);
  mountedInspectorWidgets.push(mountAppearancePicker(pane, {
    kind: "blend", current: blend, disabled: why !== null, choose: changeBlend,
  }));

  drawEffects(dom.advancedInspector, layer, why !== null);
  drawPresets(dom.advancedInspector, layer, why !== null);
  drawSlots(dom.advancedInspector, layer);

  const flags = document.createElement("div");
  flags.className = "property-flags";
  const visible = document.createElement("div");
  visible.className = "field checkbox";
  mountedInspectorWidgets.push(mountInspectorCheckbox(visible, {
    id: "layer-visible",
    label: () => translate("properties.visible"),
    checked: layer.visible ?? true,
    disabled: why !== null,
    onChange: (checked) => void send("show/hide", { op: "setVisible", id: layer.id, visible: checked } as Operation),
  }));
  const locked = document.createElement("div");
  locked.className = "field checkbox";
  mountedInspectorWidgets.push(mountInspectorCheckbox(locked, {
    id: "layer-locked",
    label: () => translate("properties.locked"),
    checked: layer.locked ?? false,
    disabled: layerGuardReason(layer, true) !== null,
    onChange: (checked) => void send(checked ? "lock layer" : "unlock layer", { op: "setLocked", id: layer.id, locked: checked } as Operation),
  }));
  flags.append(visible, locked);
  pane.append(flags);
}

function effectLabel(type: string): string {
  const known = api.EFFECT_TYPES.find((value) => value === type);
  if (known) return translate(`effects.${known}`);
  return type.replace(/([A-Z])/g, " $1").replace(/^./, (one) => one.toUpperCase());
}

function strokeOf(layer: Layer): Record<string, unknown> {
  return "stroke" in layer && layer.stroke ? { ...layer.stroke } : {};
}

/**
 * One part of an object of a layer, such as the width of the stroke. The object
 * is made when the edit is written, from the layer as it is then. So an own edit
 * of another part, made just before, stays.
 */
function sendPart(what: string, id: string, make: (now: Layer) => Record<string, unknown>, onRefusal?: (error: unknown) => void): void {
  void send(what, (doc) => {
    const now = layersById(doc).get(id);
    return now ? { op: "update", id, ...make(now) } as Operation : null;
  }, onRefusal);
}

/**
 * The effect stack, as rows with one number each.
 *
 * Effects are never baked: what is edited here is the list of numbers in the
 * document, and the pixels are derived from it every render. So removing an
 * effect is as complete as never having added it, and undo restores the whole
 * stack like any other property.
 */
function drawEffects(target: HTMLElement, layer: Layer, guarded: boolean): void {
  const effects = (layer.effects ?? []) as api.Effect[];

  const body = dockSection(target, "Effects");

  /** Sends the whole stack, because order is part of what it means. */
  const setStack = (change: (now: api.Effect[]) => api.Effect[]): void => {
    sendPart("effects", layer.id, (now) => {
      const stack = (now.effects ?? []) as api.Effect[];
      // The rows that the person saw must be the rows that are there.
      if (stack.map(({ type }) => type).join() !== effects.map(({ type }) => type).join()) throw new api.ApiError("versionConflict", "edit not made", null);
      return { effects: change(stack) };
    });
  };

  for (const [index, effect] of effects.entries()) {
    const row = document.createElement("div");
    row.className = "effect-row";
    row.dataset["effect"] = effect.type;

    const label = document.createElement("span");
    label.className = "effect-name";
    label.textContent = effectLabel(effect.type);
    if (api.EFFECT_TYPES.some((value) => value === effect.type)) label.dataset["i18n"] = `effects.${effect.type}`;
    row.append(label);

    // Most effects have one number worth editing; grain's seed is deliberately
    // not one of them, because changing it would change the picture for no
    // reason a person asked for. A drop shadow has four values and no single
    // one of them is the parameter, so each field is named in the row.
    const fields = api.effectFields(effect);
    if (fields.length > 1) row.classList.add("multi");
    const editField = (field: api.EffectField): HTMLElement => {
      const host = document.createElement("span");
      host.className = "effect-input-host";
      const id = `effect-${layer.id}-${index}-${field.name}`;
      mountedInspectorWidgets.push(mountInspectorField(host, {
        id,
        label: () => `${effectLabel(effect.type)} ${field.name === "degrees" ? translate("effects.degrees")
          : effect.type === "invert" && field.name === "amount" ? translate("effects.amount") : field.name}`,
        value: String(field.value),
        type: field.kind === "color" ? "text" : "number",
        step: field.kind === "number" ? (field.name === "degrees" ? "1" : "0.05") : undefined,
        disabled: guarded,
        onMount: (input) => { input.dataset["field"] = field.name; },
        onCommit: (raw) => {
          const value = field.kind === "color" ? raw.trim() : Number(raw);
          if (typeof value === "number" && !Number.isFinite(value)) return;
          setStack((now) => now.map((one, at) => (at === index ? { ...one, [field.name]: value } : one)));
        },
      }));
      return host;
    };
    if (fields.length === 1 && fields[0]) {
      row.append(editField(fields[0]));
    } else if (fields.length > 1) {
      const group = document.createElement("span");
      group.className = "effect-fields";
      for (const field of fields) {
        const wrapper = document.createElement("label");
        wrapper.className = "effect-field";
        const caption = document.createElement("span");
        caption.textContent = field.name;
        wrapper.append(caption, editField(field));
        group.append(wrapper);
      }
      row.append(group);
    }

    // Order is part of the meaning — a blur before a grain is not the same
    // picture as a grain before a blur — so the stack can be rearranged
    // without deleting and re-adding, which would lose the numbers.
    const swap = (with_: number): void => {
      setStack((now) => {
        const next = [...now];
        const here = next[index];
        const there = next[with_];
        if (!here || !there) return next;
        next[index] = there;
        next[with_] = here;
        return next;
      });
    };

    const actionHost = (className: string, label: string, icon: string, disabled: boolean, onClick: () => void): HTMLElement => {
      const host = document.createElement("span");
      host.style.display = "contents";
      mountedInspectorWidgets.push(mountInspectorButton(host, {
        id: `effect-action-${layer.id}-${index}-${className}`,
        className,
        label,
        title: label,
        icon,
        disabled,
        onClick,
      }));
      return host;
    };
    row.append(
      actionHost("small effect-up", translate("effects.moveUp", { effect: effect.type }), "ph-arrow-up", guarded || index === 0, () => swap(index - 1)),
      actionHost("small effect-down", translate("effects.moveDown", { effect: effect.type }), "ph-arrow-down", guarded || index === effects.length - 1, () => swap(index + 1)),
      actionHost("small effect-remove", translate("effects.remove"), "ph-trash", guarded, () => setStack((now) => now.filter((_, at) => at !== index))),
    );
    body.append(row);
  }

  const add = document.createElement("div");
  add.className = "effect-add-row";
  // A new effect goes to the end, also after an own effect that waits to be saved.
  const addEffect = (type: string) => sendPart("effects", layer.id, (now) => ({ effects: [...(now.effects ?? []) as api.Effect[], api.newEffect(type)] }));
  let chosenEffect = api.EFFECT_TYPES[0] ?? "brightness";
  const chooser = document.createElement("span");
  mountedInspectorWidgets.push(mountInspectorField(chooser, {
    id: `effect-chooser-${layer.id}`,
    label: () => translate("effects.choose"),
    value: chosenEffect,
    className: "effect-chooser",
    disabled: guarded,
    options: api.EFFECT_TYPES.map((type) => ({ value: type, label: () => effectLabel(type) })),
    onCommit: (value) => { chosenEffect = value as typeof chosenEffect; },
  }));
  const addButton = document.createElement("span");
  addButton.style.display = "contents";
  mountedInspectorWidgets.push(mountInspectorButton(addButton, {
    id: `effect-add-${layer.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => translate("effects.add"),
    disabled: guarded,
    onClick: () => {
      const current = dom.advancedInspector.querySelector<HTMLSelectElement>(`.effect-chooser`);
      if (current) chosenEffect = current.value as typeof chosenEffect;
      addEffect(chosenEffect);
    },
  }));
  add.append(chooser, addButton);
  body.append(add);
  mountedInspectorWidgets.push(mountAppearancePicker(body, { kind: "effects", disabled: guarded, choose: addEffect }));
}

/**
 * The document's named styles: apply one, or save this layer's as a new one.
 *
 * Applying is one operation the engine resolves — the page never assembles the
 * properties itself. That is what makes a preset applied here identical to the
 * same preset applied from the command line or by an agent.
 */
function drawPresets(target: HTMLElement, layer: Layer, guarded: boolean): void {
  const body = dockSection(target, "Presets");

  if (state.presets.length === 0) {
    const hint = document.createElement("p");
    hint.className = "hint";
    hint.dataset["i18n"] = "presets.none";
    hint.textContent = translate("presets.none");
    body.append(hint);
  }

  for (const preset of state.presets) {
    const row = document.createElement("div");
    row.className = "preset-row";
    const label = document.createElement("span");
    label.className = "effect-name";
    label.textContent = preset.name;
    if (preset.description) label.title = preset.description;
    row.append(label);

    const apply = document.createElement("span");
    apply.style.display = "contents";
    mountedInspectorWidgets.push(mountInspectorButton(apply, {
      id: `preset-apply-${++nextInspectorControlId}`,
      label: () => translate("common.apply"),
      className: "small",
      disabled: guarded,
      onClick: () => void send(`apply ${preset.name}`, {
        op: "applyPreset",
        id: layer.id,
        preset: preset.name,
      } as Operation),
    }));
    row.append(apply);

    const remove = document.createElement("span");
    remove.style.display = "contents";
    mountedInspectorWidgets.push(mountInspectorButton(remove, {
      id: `preset-remove-${++nextInspectorControlId}`,
      label: () => translate("common.delete"),
      className: "small",
      onClick: () => void send(`delete ${preset.name}`, {
        op: "deletePreset",
        name: preset.name,
      } as Operation),
    }));
    row.append(remove);
    body.append(row);
  }

  const save = document.createElement("div");
  save.className = "inspector-add-row";
  const button = document.createElement("span");
  button.style.display = "contents";
  mountedInspectorWidgets.push(mountInspectorButton(button, {
    id: `preset-save-${++nextInspectorControlId}`,
    label: () => translate("presets.saveStyle"),
    onClick: () => {
    const opened = openFor("dialog", [layer.id]);
    requestName("presets.saveTitle", "presets.name", "presets.saveButton", (name) => {
      actOn(opened, () => void send(`define ${name}`, {
        op: "definePreset",
        preset: { name, properties: api.styleOf(layer) },
      } as Operation));
    });
  },
  }));
  save.append(button);
  body.append(save);
}

/**
 * The document's named openings, and a way to offer the selected layer.
 *
 * Authoring a template is an ordinary operation here as everywhere else, so it
 * is journalled and undoable — and a slot aimed at protected chrome is refused
 * by the engine, in its own words, rather than by this form knowing the rule.
 */
function drawSlots(target: HTMLElement, layer: Layer): void {
  const body = dockSection(target, "Slots");

  for (const slot of state.slots) {
    const row = document.createElement("div");
    row.className = "slot-row";
    const label = document.createElement("span");
    label.className = "effect-name";
    label.textContent = `${slot.name}${slot.required ? " *" : ""}`;
    label.title = slot.description ?? `${slot.kind ?? "text"} → ${slot.layer}`;
    if (slot.layer === layer.id) label.classList.add("slot-on-this-layer");
    row.append(label);

    // A slot an agent can update (MCP `update_slot`) needs a home here too:
    // rename it, retype it, or repoint it, in the same one operation.
    const edit = document.createElement("span");
    edit.style.display = "contents";
    mountedInspectorWidgets.push(mountInspectorButton(edit, {
      id: `slot-edit-${++nextInspectorControlId}`,
      label: () => translate("common.edit"),
      className: "small slot-edit",
      title: () => translate("slots.editHint", { name: slot.name }),
      onMount(button) {
        button.dataset["slot"] = slot.name;
        button.dataset["slotName"] = slot.name;
      },
      onClick: () => beginSlotEdit(row, slot),
    }));
    row.append(edit);

    const remove = document.createElement("span");
    remove.style.display = "contents";
    mountedInspectorWidgets.push(mountInspectorButton(remove, {
      id: `slot-remove-${++nextInspectorControlId}`,
      label: () => translate("common.remove"),
      className: "small",
      onClick: () => void send(`remove slot ${slot.name}`, {
        op: "removeSlot",
        name: slot.name,
      } as Operation),
    }));
    row.append(remove);
    body.append(row);
  }

  const buttons = document.createElement("div");
  buttons.className = "inspector-add-row";
  // A text layer cannot be an image slot and vice versa; the engine refuses
  // either way, but offering the wrong one is a form that invites a refusal.
  let selectedKind = layer.type === "image" ? "image" : "text";
  const kind = document.createElement("span");
  kind.style.display = "contents";
  mountedInspectorWidgets.push(mountInspectorField(kind, {
    id: `slot-kind-${++nextInspectorControlId}`,
    label: () => translate("slots.kind"),
    value: selectedKind,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((value) => ({ value, label: value })),
    onCommit: (next) => { selectedKind = next; },
  }));
  const offer = document.createElement("span");
  offer.style.display = "contents";
  mountedInspectorWidgets.push(mountInspectorButton(offer, {
    id: `slot-offer-${++nextInspectorControlId}`,
    label: () => translate("slots.offer"),
    onClick: () => {
    const opened = openFor("dialog", [layer.id]);
    const kind = selectedKind;
    requestName("slots.createTitle", "slots.name", "slots.createButton", (name) => {
      actOn(opened, () => void send(`offer ${name}`, {
        op: "defineSlot",
        slot: { name, layer: layer.id, kind },
      } as Operation));
    });
  },
  }));
  buttons.append(kind, offer);
  body.append(buttons);
}

/**
 * Edits one slot in place: name, kind, and the layer it fills.
 *
 * The commit is the same single `updateSlot` operation the MCP tool sends, so
 * the journal holds one entry and one undo restores the slot. Escape or
 * Cancel redraws the panel and sends nothing.
 */
function beginSlotEdit(row: HTMLElement, slot: api.Slot): void {
  row.replaceChildren();
  // The panel waits while the keyboard is in this form.
  row.dataset["draft"] = "";
  const nameHost = document.createElement("span");
  const kindHost = document.createElement("span");
  const layerHost = document.createElement("span");
  const saveHost = document.createElement("span");
  const cancelHost = document.createElement("span");
  for (const host of [nameHost, kindHost, layerHost, saveHost, cancelHost]) host.style.display = "contents";
  row.append(nameHost, kindHost, layerHost, saveHost, cancelHost);
  const id = ++nextInspectorControlId;
  mountedInspectorWidgets.push(mountInspectorField(nameHost, {
    id: `slot-edit-name-${id}`,
    label: () => translate("slots.name"),
    value: slot.name,
    className: "slot-edit-name",
    onCommit: () => undefined,
  }));
  mountedInspectorWidgets.push(mountInspectorField(kindHost, {
    id: `slot-edit-kind-${id}`,
    label: () => translate("slots.kind"),
    value: slot.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((value) => ({ value, label: value })),
    onCommit: () => undefined,
  }));
  mountedInspectorWidgets.push(mountInspectorField(layerHost, {
    id: `slot-edit-layer-${id}`,
    label: () => translate("slots.layerId"),
    title: () => translate("slots.layerIdHint"),
    value: slot.layer,
    className: "slot-edit-layer",
    onCommit: () => undefined,
  }));
  const finish = (commit: boolean): void => {
    const nextName = row.querySelector<HTMLInputElement>(".slot-edit-name")?.value.trim() ?? "";
    if (commit && !nextName) return;
    // The form is done, so the panel does not wait for it.
    delete row.dataset["draft"];
    typingIn = null;
    if (!commit) {
      drawInspector();
      return;
    }
    void send(`update slot ${slot.name}`, {
      op: "updateSlot",
      name: slot.name,
      slot: {
        name: nextName,
        layer: row.querySelector<HTMLInputElement>(".slot-edit-layer")?.value.trim() || slot.layer,
        kind: row.querySelector<HTMLSelectElement>(".slot-edit-kind")?.value ?? slot.kind ?? "text",
        description: slot.description,
        required: slot.required ?? false,
      },
    } as Operation);
  };
  mountedInspectorWidgets.push(mountInspectorButton(saveHost, {
    id: `slot-edit-save-${id}`,
    label: () => translate("common.save"),
    className: "small slot-edit-save",
    onClick: () => finish(true),
  }));
  mountedInspectorWidgets.push(mountInspectorButton(cancelHost, {
    id: `slot-edit-cancel-${id}`,
    label: () => translate("common.cancel"),
    className: "small",
    onClick: () => finish(false),
  }));
  row.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      // Cancel does what its label says. The browser presses it.
      if (event.target instanceof Node && cancelHost.contains(event.target)) { event.stopPropagation(); return; }
      event.preventDefault();
      finish(true);
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      finish(false);
    }
  });
  row.querySelector<HTMLInputElement>(".slot-edit-name")?.focus();
}

/** Draws the journal when it is still the newest one requested. */
let historySequence = 0;
async function drawHistory(): Promise<void> {
  if (!state.project) return;
  const sequence = ++historySequence;
  const history = await api.getHistory(state.project);
  if (sequence !== historySequence) return;
  historySnapshot = history;
  drawActivity();
  drawLayers();
  drawUndoState();
}

// --- editing -----------------------------------------------------------------

/** The layer as the page shows it now. A panel that waits was drawn from an older page. */
function layerNow(layer: Layer): Layer {
  return state.document ? layersById(state.document).get(layer.id) ?? layer : layer;
}

function moveTo(layer: Layer, to: { x?: number; y?: number }): Operation | null {
  // The engine moves by a delta; the inspector edits an absolute position.
  const { x, y } = layerNow(layer).transform;
  const dx = (to.x ?? x) - x;
  const dy = (to.y ?? y) - y;
  // Setting a value to the one it already has is not an edit. Sending it
  // anyway would journal an operation that moved nothing — and, because every
  // send refreshes the inspector, would loop.
  if (dx === 0 && dy === 0) return null;
  return { op: "move", id: layer.id, dx, dy } as Operation;
}

function resizeTo(layer: Layer, to: { width?: number; height?: number }): Operation | null {
  const now = layerNow(layer).transform;
  const { width, height } = { width: now.width, height: now.height, ...to };
  if (width === now.width && height === now.height) return null;
  return { op: "resize", id: layer.id, width, height } as Operation;
}

/**
 * Latest-wins coalescing key for one operation. Only an absolute setter may
 * coalesce: a newer "set this property to this value" says everything an
 * older undelivered one said, only more recently. A delta (a drag's move), a
 * create, a delete — anything where dropping an earlier intent would lose
 * information — gets `null` and always runs.
 */
function coalesceKeyOf(operation: api.OperationBatchCommand): string | null {
  if (!("id" in operation) || operation.op !== "update") return null;
  const id = (operation as { id?: unknown }).id;
  if (typeof id !== "string") return null;
  const properties = Object.keys(operation)
    .filter((key) => key !== "op" && key !== "id" && key !== "expectedVersion")
    .sort();
  return properties.length > 0 ? `update:${id}:${properties.join(",")}` : null;
}

/**
 * Edits on their way.
 *
 * An edit waits in the queue, and somebody else can change the page before it
 * is written. So each edit keeps, from the moment of the action, its project,
 * its page and its basis: the state that the person decided on.
 *
 * - The basis of a gesture (a move, a resize, a rotation, an arrow key) is the
 *   state of its layers. A gesture is sent again after a conflict, when its
 *   layers are still in that state.
 * - The basis of every other edit is the revision of the whole page. It is sent
 *   one time, and it is refused when the page is another one.
 * - The server accepts an edit only for the exact revision that was checked.
 * - A saved edit gives its result to the edits that wait: `takeOver`. Nothing
 *   else moves a basis.
 * - An edit that is not saved takes the edits that build on it with it: `dropEdit`.
 *
 * The page never keeps a picture to go back to. It shows the last answer of the
 * server with the edits on their way on top: `showEdits`.
 */
interface Basis {
  target: EditTarget;
  /** The layers of a gesture, or of something that is open. `null` for the whole page. */
  ids: string[] | null;
  /** For something that is open: all that a command can change, not only the place. */
  content: boolean;
  /** The place and the guards of each layer and of the groups around it. Or the revision of the page. */
  seen: Map<string, string>;
  /** An edit that this one builds on was not saved. */
  broken: boolean;
  /** The document that was compared last, with the same state. */
  checked: Document | null;
}
interface PendingEdit { target: EditTarget; operations: api.OperationBatchCommand[]; layers: string[]; basis: Basis | null; dropped: boolean; started: number; selection: readonly string[]; opened: Basis | null; button: number }
/** The edits on their way, in the order of the person. */
const pendingEdits = new Set<PendingEdit>();
/** The bases of what is open: the text editor, a menu, a dialog. */
const heldBases = new Set<Basis>();
/**
 * What the server gave, for a document of the page. The page shows edits in
 * its own document before they are saved, so the answer is a copy.
 */
const answers = new WeakMap<Document, Document>();
function answerOf(doc: Document): Document {
  let answer = answers.get(doc);
  if (!answer) {
    answer = structuredClone(doc);
    api.noteRevision(answer, api.revisionOf(doc));
    answers.set(doc, answer);
    answers.set(answer, answer);
  }
  return answer;
}

// The browser asks before it closes a page with work that is not saved yet.
window.addEventListener("beforeunload", (event) => {
  if (queue.writing) event.preventDefault();
});

function statesOf(doc: Document, { ids, content }: Pick<Basis, "ids" | "content">): Map<string, string> {
  if (!ids) return new Map([["page", api.revisionOf(doc) ?? String(api.versionOf(doc))]]);
  const flat = new Map(api.flatten(api.layersOf(doc)).map((entry) => [entry.layer.id, entry]));
  const orders = new Map<string | null, string>();
  /** The layers beside a layer, in their order. */
  const orderIn = (parent: string | null): string => {
    if (!orders.has(parent)) orders.set(parent, [...flat.values()].filter((one) => (one.parent ?? null) === parent).map((one) => one.layer.id).join());
    return orders.get(parent)!;
  };
  return new Map(ids.map((id) => {
    const chain: unknown[] = [];
    const own = flat.get(id);
    if (content && own) chain.push(own.layer, orderIn(own.parent ?? null), doc.canvas.width, doc.canvas.height);
    // The layer, then the groups around it. A new name or colour does not matter to a gesture.
    for (let entry = own; entry; entry = flat.get(entry.parent ?? "")) {
      const { id: one, transform, visible, locked, protected: guarded, readOnly } = entry.layer;
      chain.push([one, transform, visible, locked, guarded, readOnly]);
      if (entry === own) continue;
      // What a group hides or changes of the layers in it.
      const { clip, opacity, blendMode, effects } = entry.layer;
      chain.push(content ? [clip, opacity, blendMode, effects] : [clip]);
    }
    return [id, chain.length ? JSON.stringify(chain) : ""];
  }));
}

/** The state that the person decides on now: of the layers of a gesture, or of the whole page. */
function basisOf(target: EditTarget | null, ids: string[] | null = null, content = false): Basis | null {
  if (!target || !state.document || !targetIsShown(target)) return null;
  const doc = answerOf(state.document);
  return { target, ids, content, seen: statesOf(doc, { ids, content }), broken: false, checked: doc };
}

function basisHolds(basis: Basis, doc: Document): boolean {
  if (basis.broken) return false;
  if (basis.checked === doc) return true;
  const now = statesOf(doc, basis);
  if (![...basis.seen].every(([id, seen]) => seen && now.get(id) === seen)) return false;
  basis.checked = doc;
  return true;
}

function liveBases(): Basis[] {
  return [...[...pendingEdits].map(({ basis }) => basis), ...heldBases, ...selectionPresses.commands().map(({ basis }) => basis), panelPress.held()?.basis, state.drag?.basis, pendingResize?.basis].filter((one) => one != null);
}

/**
 * The person's own step made `to` from exactly `from`. An edit that started
 * from the state in `from` now starts from the same layers, or the same page,
 * in `to`. What somebody else changed before the step is not in that state,
 * and stays refused.
 */
function takeOver(from: Document, to: Document): void {
  if (from.id !== to.id) return;
  for (const basis of liveBases()) {
    if (basis.broken || basis.target.project !== state.project || basis.target.document !== to.id) continue;
    const before = statesOf(from, basis), after = statesOf(to, basis);
    for (const id of basis.seen.keys()) if (basis.seen.get(id) === before.get(id)) basis.seen.set(id, after.get(id)!);
    basis.checked = null;
  }
  // The same for a draft of styled text, while the step leaves its text as it was.
  for (const { capture } of runsDrafts.values()) {
    if (capture.project !== state.project || capture.document !== to.id ||
        capture.version !== api.versionOf(from) || (capture.revision ?? null) !== api.revisionOf(from)) continue;
    const text = (doc: Document): string | null => {
      const layer = layersById(doc).get(capture.layer);
      return layer?.type === "text" ? JSON.stringify([layer.text, layer.runs ?? []]) : null;
    };
    const now = text(to);
    if (now !== null && now === text(from)) Object.assign(capture, { version: api.versionOf(to), revision: api.revisionOf(to) ?? undefined });
  }
}

/**
 * What the person opened keeps its target.
 *
 * A menu, a popover, a dialog and the tools of a selection get their project,
 * page, layers and basis when they open: `openFor`. Each of their commands runs
 * through `actOn`, for these layers and not for a later selection. Only the
 * person's own saved edits move the basis on. When a different client changed
 * what the command changes, nothing is done and the normal message says so.
 */
type Surface = "menu" | "popover" | "palette" | "tools" | "dialog" | "rename" | "drag";
const openedFor = new Map<Surface, Basis>();
/** What the command that runs now belongs to. */
let actingFor: Basis | null = null;

function openFor(surface: Surface, ids: readonly string[] = state.selection): Basis | null {
  const old = openedFor.get(surface);
  if (old) heldBases.delete(old);
  openedFor.delete(surface);
  const basis = basisOf(shownTarget(), [...ids], true);
  if (basis) {
    openedFor.set(surface, basis);
    heldBases.add(basis);
  }
  return basis;
}

/**
 * Runs a command of something that is open. `needs` says what must still be
 * there: the same content, the layers with any content, or only the page.
 */
function actOn(opened: Basis | null, run: () => void, needs: "content" | "layers" | "page" = "content"): boolean {
  if (!opened) return false;
  const doc = state.document && targetIsShown(opened.target) ? answerOf(state.document) : null;
  const now = doc && statesOf(doc, opened);
  const holds = doc && now && (needs === "page" || (needs === "layers" ? [...now.values()].every(Boolean) : basisHolds(opened, doc)));
  if (!holds) {
    renew(opened);
    report("command", new api.ApiError(doc ? "versionConflict" : state.project === opened.target.project ? "editNotSentPage" : "editNotSent", "not done", null));
    return false;
  }
  const before = actingFor;
  actingFor = opened;
  try { run(); } finally { actingFor = before; }
  return true;
}

/**
 * A message told the person about the new state, and what is open shows it.
 * The next try from the same place starts from it. A dialog and a field for a
 * name still show what they opened with, so they keep their basis.
 */
function renew(opened: Basis): void {
  if (opened === openedFor.get("dialog") || opened === openedFor.get("rename")) return;
  if (!state.document || !targetIsShown(opened.target)) return;
  Object.assign(opened, { seen: statesOf(answerOf(state.document), opened), broken: false, checked: null });
  // The tools show the same layers, and the message was about them.
  const tools = openedFor.get("tools");
  if (tools && tools !== opened && tools.ids?.join() === opened.ids?.join()) renew(tools);
}

/**
 * The tools above a selection. They keep the basis from the moment they show
 * for these layers. A new page draws the buttons again, but does not make a
 * change of another client a state that the person decided on.
 */
function drawSelectionTools(): void {
  const layers = selectedLayers();
  // During a press the buttons stay in their place. This is only the drawing:
  // the basis below always belongs to the selection of this moment.
  const held = selectionPresses.held();
  if (!held) {
    dom.deleteLayer.disabled = layers.length === 0 || layers.some((one) => !editableLayer(one));
    dom.groupLayers.disabled = layers.length < 2 || layers.some((one) => !editableLayer(one));
  }
  const old = openedFor.get("tools");
  if (!layers.length) {
    if (old) heldBases.delete(old);
    openedFor.delete("tools");
    if (!held) floatingTools.set([], false);
    return;
  }
  const same = old && old.ids?.join() === state.selection.join() && targetIsShown(old.target);
  const opened = same ? old : openFor("tools");
  if (!held) floatingTools.set(selectionCommands(layers, opened), layers.some((one) => Boolean(one.protected)));
}

/** A command of a button for the selection, with a basis of its own. */
interface SelectionPress { basis: Basis; run(): void }

/** The command of a button for the layers that are selected now, in the state that the tools show. */
function selectionPress(button: HTMLElement): SelectionPress | null {
  const tools = openedFor.get("tools");
  if (!tools) return null;
  const basis = { ...tools, seen: new Map(tools.seen) };
  const command = selectionCommands(selectedLayers(), basis).find((one) => one.kind === "item" && one.key === button.dataset["selectionAction"]);
  return command?.kind === "item" && !command.disabled ? { basis, run: command.run } : null;
}

/** The own step whose document reaches the page next. Another version is not only that step. */
let ownStep: { from: Document; version: number; revision: string | null } | null = null;
async function refreshAfter(from: Document | null, result: { version: number; revision?: string }, read: () => Promise<void>): Promise<void> {
  ownStep = from && { from, version: result.version, revision: result.revision ?? null };
  try { await read(); } finally { ownStep = null; }
}

/** The page shows this kind of edit at once: the place, the size or the rotation of a layer. */
function hasGeometry(edit: PendingEdit): boolean {
  return edit.operations.some(({ op }) => op === "move" || op === "resize" || op === "rotate");
}

/** An edit is not saved. The edits and the drag that build on its geometry are not saved either. */
function dropEdit(edit: PendingEdit): void {
  pendingEdits.delete(edit);
  edit.dropped = true;
  if (!hasGeometry(edit) || !edit.basis) return;
  const parents = new Map(state.document && targetIsShown(edit.target)
    ? api.flatten(api.layersOf(state.document)).map(({ layer, parent }) => [layer.id, parent]) : []);
  const inside = (id: string, group: string): boolean => {
    for (let at: string | null | undefined = id; at; at = parents.get(at)) if (at === group) return true;
    return false;
  };
  const later = [...pendingEdits];
  for (const basis of liveBases()) {
    if (basis.broken || basis.target.project !== edit.target.project || basis.target.document !== edit.target.document) continue;
    const next = later.find((one) => one.basis === basis);
    if (!(next?.layers ?? basis.ids ?? []).some((id) => edit.layers.some((other) => inside(id, other) || inside(other, id)))) continue;
    basis.broken = true;
    if (next) dropEdit(next);
  }
}

/**
 * Applies the geometry of the edits on their way to a document of the page, so
 * it shows them at once. This is arithmetic on the same numbers the drag
 * preview already carries — not a second renderer; the authoritative pixels
 * still come from the engine. Each call starts from the answer of the server.
 * Controls hold the layer objects, so these stay the same objects.
 */
function showEdits(doc: Document): boolean {
  const edits = [...pendingEdits].filter((edit) => edit.target.project === state.project && edit.target.document === doc.id && hasGeometry(edit));
  if (!edits.length && !answers.has(doc)) return false;
  const layers = new Map(api.flatten(api.layersOf(doc)).map(({ layer }) => [layer.id, layer]));
  for (const { layer } of api.flatten(api.layersOf(answerOf(doc)))) {
    const own = layers.get(layer.id);
    if (own) own.transform = { ...layer.transform };
  }
  for (const entry of edits.flatMap(({ operations }) => operations)) {
    if (entry.op !== "move" && entry.op !== "resize" && entry.op !== "rotate") continue;
    const layer = layers.get(entry.id);
    if (!layer) continue;
    if (entry.op === "move") {
      layer.transform.x += entry.dx;
      layer.transform.y += entry.dy;
    } else if (entry.op === "resize") {
      layer.transform.width = entry.width;
      layer.transform.height = entry.height;
    } else {
      layer.transform.rotation = entry.degrees;
    }
  }
  return edits.length > 0;
}

/** Puts an edit on its way and shows it, when its page is on the screen. */
function startEdit(target: EditTarget, operations: api.OperationBatchCommand[], basis = basisNow(target, operations)): PendingEdit {
  const edit: PendingEdit = { target, operations, layers: layersOfEdit(operations), basis, dropped: false, started: ++editsStarted, selection: state.selection, opened: actingFor, button: buttonUse() };
  pendingEdits.add(edit);
  if (state.document && targetIsShown(target) && hasGeometry(edit) && showEdits(state.document)) {
    // Geometry changes the canvas handles immediately. Rebuild the inspector
    // once, from the authoritative response, so controls do not delay dispatch.
    drawOverlay();
  }
  return edit;
}

/** The layers that an edit changes. */
function layersOfEdit(operations: api.OperationBatchCommand[]): string[] {
  return [...new Set(operations.flatMap((entry) => {
    const { id, ids } = entry as { id?: unknown; ids?: unknown };
    return [id, ...(Array.isArray(ids) ? ids : [])].filter((one): one is string => typeof one === "string");
  }))];
}

/** An edit was not saved: the page goes back to what the server has. */
async function takeBack(edit: PendingEdit, error: unknown): Promise<void> {
  const showed = pendingEdits.has(edit) && hasGeometry(edit);
  dropEdit(edit);
  if (!state.document || !targetIsShown(edit.target)) return;
  if (showed) {
    // The painted pixels say a state the server never accepted, so they go
    // before anything redraws.
    unmountDragPreview();
    showEdits(state.document);
    drawLayers();
    drawOverlay();
    if (state.drag) state.drag.previewActive = false;
    gesturesFollowPage();
  }
  drawInspector();
  // No answer does not say that the server did not save it, and a conflict
  // says that the page is old. Only another answer says what the server has.
  if (api.isRefusal(error) && !api.isUncertain(error) && !(error instanceof api.ApiError && error.code === "versionConflict")) return;
  let now: Document;
  // When this read fails too, the refusal is the message. The page follows the
  // server again with its next answer.
  try { now = await readPage(edit.target); } catch { return; }
  if (!(error instanceof api.ConnectionError)) return;
  // The server can have saved the edit. One message covers what builds on it.
  error.pageRead = true;
  for (const later of [...pendingEdits]) {
    if (later.target.project === edit.target.project && later.target.document === edit.target.document && later.basis && !basisHolds(later.basis, now)) dropEdit(later);
  }
}

async function readPage(target: EditTarget): Promise<Document> {
  const fresh = await api.getDocument(target.project, pageOf(target));
  if (targetIsShown(target)) applyDocument(fresh);
  return answerOf(fresh);
}

/** What a write answers. */
type WriteResult = { version: number; revision?: string; created?: string[]; document?: Document };
/** Writes an edit to `target`, for exactly the page `doc`. */
type EditAttempt = (target: EditTarget, doc: Document) => Promise<WriteResult>;

/** Writes an edit from its basis. Only a gesture is written again after a conflict. */
async function writeEdit(
  edit: PendingEdit,
  attempt: EditAttempt,
  // What else a gesture has to find on the page: the line that a layer snapped to.
  needs: (doc: Document) => boolean = () => true,
): Promise<WriteResult> {
  if (edit.dropped) throw new api.ApiError("editDropped", "an edit before this one was not saved", null);
  const { target, basis } = edit;
  const gesture = Boolean(basis?.ids);
  let result: WriteResult;
  let doc: Document;
  try {
    doc = answerOf(requireShown(target));
    const check = (now: Document): void => {
      // Without a basis, the page was not on the screen at the moment of the action.
      if (!basis) throw new api.ApiError("editNotSentPage", "edit not sent", null);
      if (!basisHolds(basis, now) || !needs(now)) throw new api.ApiError(gesture ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    check(doc);
    for (let left = 2; ; left--) {
      try {
        result = await attempt(target, doc);
        break;
      } catch (error) {
        // Only a conflict says that nothing was written.
        if (!gesture || left === 0 || !(error instanceof api.ApiError && error.code === "versionConflict")) throw error;
        doc = await readPage(target);
        check(doc);
      }
    }
  } catch (error) {
    await takeBack(edit, error);
    throw error;
  }
  pendingEdits.delete(edit);
  if (result.created?.length && targetIsShown(target) && selectionIsFree(edit)) {
    state.selection = lastCreated = result.created;
    leaveButton(edit.button);
  }
  // The response carries the document when the server offers it: the
  // read-after-write round trip disappears, and the version the next
  // queued action sends is the one this write produced.
  if (!result.document) await refreshAfter(doc, result, () => refresh());
  else if (targetIsShown(target)) {
    const { document } = result;
    await refreshAfter(doc, result, async () => applyDocument(document));
  }
  return result;
}

/** The selection that the last own edit made, as long as the person selects nothing else. */
let lastCreated: string[] | null = null;

/** Whether new layers can become the selection. They do not take it away from the person. */
function selectionIsFree(edit: PendingEdit): boolean {
  if (contextMenuController.isOpen() || positionPopoverIsOpen() || palette.isOpen() || state.editingText) return false;
  if (state.selection === lastCreated) return true;
  const there = new Set(api.flatten(state.document ? api.layersOf(state.document) : []).map(({ layer }) => layer.id));
  return state.selection.join() === edit.selection.filter((id) => there.has(id)).join();
}

/** Puts an edit in the queue. Answers whether it was saved. */
async function queueEdit(what: string, edit: PendingEdit, attempt: EditAttempt, { key = null, needs, done, onRefusal, silent = false }: {
  key?: string | null;
  needs?: (doc: Document) => boolean;
  /** Says what was done. The usual message names the version. */
  done?: (result: WriteResult) => void;
  /** Gets the refusal too, so that a control can keep what the person typed. */
  onRefusal?: (error: unknown) => void;
  /** The control has a message of its own. */
  silent?: boolean;
} = {}): Promise<boolean> {
  let saved = false;
  await queue.enqueue({
    label: what,
    coalesceKey: key,
    edits: edit.target.project,
    run: async () => {
      const result = await writeEdit(edit, attempt, needs);
      saved = true;
      if (done || !refusalStands || edit.started > refusedAt) {
        refusalStands = false;
        if (done) done(result);
        else say(translate("status.editDone", { version: result.version }));
      }
    },
    onError: (error) => {
      // The message of the edit before it is still there.
      const covered = edit.dropped && error instanceof api.ApiError && error.code === "editDropped";
      if (!covered && !silent) report(what, error);
      if (edit.opened) renew(edit.opened);
      // The message is about the layers of the tools too, and they show no values.
      const tools = openedFor.get("tools");
      if (tools && edit.layers.some((id) => tools.ids?.includes(id))) renew(tools);
      onRefusal?.(error);
    },
    onSuperseded: () => { pendingEdits.delete(edit); },
  });
  return saved;
}

function runsCapture(project: string, doc: Document, layer: Extract<Layer, { type: "text" }>): RunsCapture {
  return { project, document: doc.id, layer: layer.id, version: api.versionOf(doc), revision: api.revisionOf(answerOf(doc)) ?? undefined, text: layer.text, runs: layer.runs ?? [] };
}

async function submitRuns(draft: RunsDraft): Promise<RunsSubmit> {
  const operation = runsOperation(draft);
  if (!operation) return { status: "applied" };
  let acknowledged = false;
  const outcome = await queue.outcome("apply runs", async () => {
    const capture = draft.capture;
    if (state.project !== capture.project || state.document?.id !== capture.document) throw new Error(translate("runs.notSent"));
    const layer = api.flatten(api.layersOf(state.document)).find((entry) => entry.layer.id === capture.layer)?.layer;
    if (!layer || layerGuardReason(layer)) throw new Error(translate("runs.notSent"));
    const from = answerOf(state.document);
    const result = await api.applyOperation(capture.project, pageOf(capture), operation, capture.version, false, capture.revision ?? null);
    acknowledged = true;
    const doc = result.document ?? await api.getDocument(capture.project, pageOf(capture));
    if (state.project !== capture.project || state.document?.id !== capture.document) throw new Error(translate("runs.notSent"));
    // Clear before rendering the authoritative response, which remounts the inspector.
    runsDrafts.delete(runsKey(capture));
    takeOver(from, doc);
    applyDocument(doc);
    say(translate("status.editDone", { version: result.version }));
  }, { edits: draft.capture.project, onError: (error) => report("apply runs", error) });
  if (outcome.status === "applied") return { status: "applied" };
  return { status: acknowledged ? "committed" : outcome.error instanceof api.ApiError && !api.isUncertain(outcome.error) ? "refused" : "unknown", error: acknowledged ? translate("runs.committed") : outcome.error instanceof api.ApiError ? apiErrorMessage(outcome.error) : `${translate("runs.failed")} ${String(outcome.error)}` };
}

/** Whether the page has each value of an edit already, so that it changes nothing. */
function isThere(doc: Document, operation: Operation): boolean {
  if (operation.op === "rename") return (layersById(doc).get(operation.id)?.name ?? "") === (operation.name ?? "");
  if (operation.op !== "update" && operation.op !== "rotate") return false;
  const layer = layersById(doc).get(operation.id) as Record<string, unknown> | undefined;
  if (!layer) return false;
  if (operation.op === "rotate") return ((layer["transform"] as Layer["transform"]).rotation ?? 0) === operation.degrees;
  return Object.entries(operation).every(([key, value]) =>
    key === "op" ||
    (key === "fill" || key === "color" ? equalPaints(layer[key], value) : JSON.stringify(layer[key]) === JSON.stringify(value)));
}

/**
 * Sends one operation through the queue.
 *
 * `onRefusal` is where a control asks to be told about the engine's own
 * refusal, so a typed error can be shown beside the field that caused it. It
 * never replaces the status-bar report; it adds the control-side message.
 */
async function send(
  what: string,
  // A function makes the operation from the document that it goes to: an own
  // edit before it in the queue can change a list that it replaces. It answers
  // `null` when there is nothing left to change.
  operation: Operation | ((doc: Document) => Operation | null),
  onRefusal?: (error: unknown) => void,
  // A dialog or a form that opened earlier passes the page it opened on.
  target: EditTarget | null = shownTarget(),
  // A draft that started earlier passes the state it started from.
  basis?: Basis | null,
): Promise<void> {
  if (!target) return;
  const made = typeof operation === "function";
  await queueEdit(what, startEdit(target, made ? [] : [operation], basis),
    async (on, doc) => {
      const now = made ? operation(doc) : operation;
      if (!now || isThere(doc, now)) return { version: api.versionOf(doc), revision: api.revisionOf(doc) ?? undefined };
      return api.applyOperation(on.project, pageOf(on), now, api.versionOf(doc), false, api.revisionOf(doc));
    },
    { key: made || basis ? null : coalesceKeyOf(operation), onRefusal });
}

/**
 * Runs the smallest available operation sequence for one interface action.
 * The stable operation API snaps one axis at a time, so canvas corners need
 * two journalled operations. They still pass through the same operation layer
 * and use each returned version as the next optimistic-lock token.
 */
async function sendSequence(what: string, operations: Operation[]): Promise<void> {
  await sendBatch(what, operations);
}

async function sendBatch(
  what: string,
  operations: api.OperationBatchCommand[],
  target: EditTarget | null = shownTarget(),
  // For a gesture: the state of its layers at its start.
  basis?: Basis | null,
  needs?: (doc: Document) => boolean,
): Promise<void> {
  if (!target || operations.length === 0) return;
  // A batch is a delta intent — one drag, one paste — so it never coalesces:
  // every pointerup is one journalled transaction, and the journal must match
  // the edits a fast human actually made. As with `send`, the target is read
  // at intent time so a queued edit is never re-targeted by a later open.
  await queueEdit(what, startEdit(target, operations, basis),
    (on, doc) => api.applyOperationBatch(on.project, pageOf(on), what, operations, api.versionOf(doc), api.revisionOf(doc)), { needs });
}

/** The boxes of the layers of a drag, in canvas pixels. */
function dragLayers(
  placed: Array<{ layer: Layer; x: number; y: number; width: number; height: number }>,
): Pick<NonNullable<State["drag"]>, "bounds" | "box" | "origins"> {
  const box = selectionBounds(placed.map(({ layer, x, y, width, height }) => ({ x, y, width, height, rotation: layer.transform.rotation ?? 0 })));
  const one = placed.length === 1 ? placed[0]! : null;
  return {
    // The handles of one layer turn with it, so they use its own box.
    bounds: one ? { x: one.x, y: one.y, width: one.width, height: one.height } : box,
    box,
    origins: placed.map(({ layer, x, y, width, height }) => ({
      id: layer.id,
      x: layer.transform.x,
      y: layer.transform.y,
      absoluteX: x,
      absoluteY: y,
      width,
      height,
      rotation: layer.transform.rotation ?? 0,
      layer: structuredClone(layer),
    })),
  };
}

function beginDrag(
  event: PointerEvent,
  selected: Array<{ layer: Layer; x: number; y: number; width: number; height: number }>,
  mode: "move" | "resize" | "rotate",
  handle?: string,
): void {
  if (event.button !== 0) return;
  event.preventDefault();
  if (!state.document || dom.canvas.getBoundingClientRect().width === 0) return;
  if (state.drag && state.drag.pointerId !== event.pointerId) return;
  if (mode === "resize" && !canvasResizeAvailable()) return;
  cancelResizeGesture();
  const capture = dom.canvas;
  const place = dom.canvas.getBoundingClientRect();
  state.drag = {
    ids: selected.map(({ layer }) => layer.id),
    mode,
    handle,
    startX: event.clientX,
    startY: event.clientY,
    pointerId: event.pointerId,
    capture,
    project: state.project!,
    document: state.document.id,
    version: api.versionOf(state.document),
    basis: basisOf(shownTarget(), selected.map(({ layer }) => layer.id)),
    generation: ++dragGeneration,
    shift: event.shiftKey,
    alt: event.altKey,
    epoch: 0,
    moved: false,
    pointer: { x: event.clientX, y: event.clientY },
    start: { left: place.left, top: place.top, scale: dragScale() },
    free: event.ctrlKey || event.metaKey,
    marks: [],
    turn: 0,
    ...dragLayers(selected),
    preserveSelectionScale:
      mode === "resize" && selected.length === 1 && selected[0]?.layer.type === "text",
  };
  if (!adoptPaintedPreview(state.drag)) {
    // Pixels an earlier commit painted, depicting a version the document has
    // left, are wrong from this drag's first pixel: take them down rather
    // than drag from a lie.
    if (paintedPreviewVersion !== null) unmountDragPreview();
    mountDragPreview(state.drag);
    const cache = dragPreviewCache;
    if (!state.drag.previewActive && cache) {
      void cache.pending.then(() => {
        if (state.drag && dragPreviewCache === cache) mountDragPreview(state.drag);
      });
    }
  }
  try { capture.setPointerCapture?.(event.pointerId); }
  catch { if (event.isTrusted) cancelDrag(); }
}

/**
 * Continues a drag from pixels an earlier commit painted, when they depict
 * the document as it is now. The painted selection image stays where the
 * commit left it, and the drag moves it from there — the layer never jumps
 * back to where the canvas image, still an older render, shows it.
 *
 * Only a move adopts. A resize or a rotate repaints its pixels through a
 * different transform, which the painted image cannot be re-anchored into.
 */
function adoptPaintedPreview(drag: NonNullable<State["drag"]>): boolean {
  if (
    drag.mode !== "move" ||
    !state.document ||
    paintedPreviewOrigin === null ||
    paintedPreviewVersion !== api.versionOf(state.document)
  ) return false;
  drag.adoptedDelta = paintedPreviewOrigin;
  drag.previewActive = true;
  updateDragPreview(drag, drag.lastDelta?.x ?? 0, drag.lastDelta?.y ?? 0);
  return true;
}

function dragPreviewKey(ids: readonly string[]): string | null {
  if (!state.project || !state.document) return null;
  // The revision, not the version: a version number comes back after an undo.
  return `${state.project}:${documentRevision}:${[...ids].sort().join(",")}`;
}

/**
 * Drops the cached pair. URLs a painted preview is showing stay alive until
 * that preview is unmounted — replacing the cache never takes the pixels
 * the page is looking at out from under it.
 */
function retireDragPreviewCache(): void {
  const cache = dragPreviewCache;
  dragPreviewCache = null;
  if (!cache) return;
  if (cache.baseUrl && !paintedPreviewUrls.includes(cache.baseUrl)) {
    URL.revokeObjectURL(cache.baseUrl);
  }
  if (cache.selectionUrl && !paintedPreviewUrls.includes(cache.selectionUrl)) {
    URL.revokeObjectURL(cache.selectionUrl);
  }
  for (const item of cache.items ?? []) if (!paintedPreviewUrls.includes(item.url)) URL.revokeObjectURL(item.url);
}

async function prepareDragPreview(ids: readonly string[]): Promise<void> {
  const key = dragPreviewKey(ids);
  if (!key || !state.project || !state.document) return;
  if (dragPreviewCache?.key === key) return dragPreviewCache.pending;
  retireDragPreviewCache();

  const project = state.project;
  const version = api.versionOf(state.document);
  const scale = interactivePreviewScale();
  const cache: DragPreviewCache = {
    key,
    pending: Promise.resolve(),
  };
  dragPreviewCache = cache;
  cache.pending = Promise.all([
    api.imageObjectUrl(api.pngUrl(project, version, scale, { exclude: ids, encode: "fast" })),
    api.imageObjectUrl(api.pngUrl(project, version, scale, { only: ids, encode: "fast" })),
  ]).then(([baseUrl, selectionUrl]) => {
    if (dragPreviewCache !== cache) {
      URL.revokeObjectURL(baseUrl);
      URL.revokeObjectURL(selectionUrl);
      return;
    }
    cache.baseUrl = baseUrl;
    cache.selectionUrl = selectionUrl;
  }).catch(() => {
    // Moving the handles still works if an auxiliary preview is refused. The
    // normal committed render remains the source of truth either way.
    if (dragPreviewCache === cache) dragPreviewCache = null;
  });
  return cache.pending;
}

function mountDragPreview(drag: NonNullable<State["drag"]>): void {
  if (drag.mode === "resize") {
    refreshResizePreview(drag);
    return;
  }
  const cache = dragPreviewCache;
  if (
    drag.previewActive ||
    cache?.key !== dragPreviewKey(drag.ids) ||
    !cache.baseUrl ||
    !cache.selectionUrl
  ) return;
  const base = document.createElement("img");
  base.id = "drag-preview-base";
  base.className = "drag-preview-image";
  base.alt = "";
  base.src = cache.baseUrl;
  const selection = document.createElement("img");
  selection.id = "drag-preview-selection";
  selection.className = "drag-preview-image drag-preview-selection";
  selection.alt = "";
  selection.src = cache.selectionUrl;
  dom.overlay.before(base, selection);
  dom.canvasImage.classList.add("drag-preview-hidden");
  // The images hold these URLs from here on; unmounting is what revokes
  // them, whenever that happens — this drag, the next render's hand-off, or
  // a refusal taking the prediction back.
  paintedPreviewUrls = [cache.baseUrl, cache.selectionUrl];
  drag.previewActive = true;
  updateDragPreview(drag, drag.lastDelta?.x ?? 0, drag.lastDelta?.y ?? 0);
}

function unmountDragPreview(): void {
  document.getElementById("drag-preview-base")?.remove();
  document.getElementById("drag-preview-selection")?.remove();
  document.querySelectorAll("[data-resize-preview-item]").forEach((node) => node.remove());
  dom.canvasImage.classList.remove("drag-preview-hidden");
  for (const url of paintedPreviewUrls) URL.revokeObjectURL(url);
  paintedPreviewUrls = [];
  paintedPreviewVersion = null;
  paintedPreviewOrigin = null;
  retireDragPreviewCache();
}

function resizeRatio(drag: NonNullable<State["drag"]>): boolean {
  return drag.handle?.length === 2 && drag.origins.length === 1 && drag.origins[0]?.layer.type === "image"
    ? !drag.shift : drag.shift;
}

function resizeContextValid(drag: NonNullable<State["drag"]>): boolean {
  return !drag.cancelled && drag.generation === dragGeneration && targetIsShown(drag) && state.document !== null &&
    drag.basis !== null && basisHolds(drag.basis, answerOf(state.document));
}

function releaseDragCapture(drag: NonNullable<State["drag"]>): void {
  if (drag.capture.hasPointerCapture?.(drag.pointerId)) drag.capture.releasePointerCapture(drag.pointerId);
}

function cancelResizeGesture(): void {
  const active = state.drag?.mode === "resize" ? state.drag : pendingResize;
  if (!active) return;
  active.cancelled = true;
  dragGeneration += 1;
  if (state.drag === active) state.drag = null;
  pendingResize = null;
  releaseDragCapture(active);
  unmountDragPreview();
  delete dom.canvas.dataset["resizePreview"];
  drawOverlay();
}

/** Ends each drag of layers and changes nothing. */
function cancelDrag(): void {
  const drag = state.drag;
  if (!drag || drag.mode === "resize") return cancelResizeGesture();
  drag.cancelled = true;
  state.drag = null;
  releaseDragCapture(drag);
  // The pixels of the edit before this drag stay, where that edit left them.
  if (drag.adoptedDelta) updateDragPreview(drag, 0, 0);
  else unmountDragPreview();
  drawOverlay();
}

function dragResizedBounds(drag: NonNullable<State["drag"]>, dx: number, dy: number) {
  const result = modifierResizedBounds(drag.bounds, drag.origins.length === 1 ? drag.origins[0]!.rotation : 0,
    drag.handle ?? "se", dx, dy, { ratio: resizeRatio(drag), centre: drag.alt }, drag.origins);
  const measured = drag.measurement;
  if (result && measured?.height !== undefined && measured.width === result.width && measured.epoch === drag.epoch && !resizeRatio(drag)) {
    // x/y describe the unrotated box. Keep its world centre when height changes.
    result.y += (result.height - measured.height) / 2;
    result.height = measured.height;
  }
  return result && Object.values(result).every(Number.isFinite) ? result : null;
}

function resizedDragItems(drag: NonNullable<State["drag"]>, next: NonNullable<State["drag"]>["bounds"]) {
  return drag.origins.map((origin) => ({ origin, next: drag.origins.length === 1 ? next : resizeItemInSelection(
    { x: origin.absoluteX, y: origin.absoluteY, width: origin.width, height: origin.height }, drag.bounds, next, true) }));
}

function requestResizeHeight(drag: NonNullable<State["drag"]>, next: NonNullable<State["drag"]>["bounds"]): void {
  const origin = drag.origins[0];
  if (drag.origins.length !== 1 || origin?.layer.type !== "text" || resizeRatio(drag) ||
      (drag.handle !== "e" && drag.handle !== "w") || next.width === drag.bounds.width) return;
  if (drag.measurement?.width === next.width && drag.measurement.epoch === drag.epoch) return;
  const measurement = { width: next.width, epoch: drag.epoch, pending: Promise.resolve(), height: undefined as number | undefined };
  drag.measurement = measurement;
  measurement.pending = api.textLayout(drag.project, origin.id, next.width).then((layout) => {
    if (!resizeContextValid(drag) || drag.measurement !== measurement || drag.epoch !== measurement.epoch || resizeRatio(drag)) return;
    const height = Math.max(1, Math.ceil(layout.height));
    if (!Number.isFinite(height)) return;
    measurement.height = height;
    if (state.drag === drag) refreshResizeDrag(drag);
  }).catch(() => { /* A refused read keeps valid free geometry at its starting height. */ });
}

function resizeHandlesOnly(drag: NonNullable<State["drag"]>): void {
  if (drag.previewActive || paintedPreviewVersion !== null || document.querySelector(".drag-preview-image")) unmountDragPreview();
  drag.previewActive = false;
  dom.canvas.dataset["resizePreview"] = "handles-only";
}

function refreshResizePreview(drag: NonNullable<State["drag"]>): void {
  if (!state.document || drag.cancelled || !resizeContextValid(drag)) return;
  const next = drag.next;
  const layers = resizePreviewLayers(state.document, drag.ids);
  const mapped = next ? resizedDragItems(drag, next) : [];
  const outside = mapped.some(({ origin, next: item }) => [
    { x: origin.absoluteX, y: origin.absoluteY, width: origin.width, height: origin.height }, item,
  ].some((rect) => {
    const painted = rotatedRectBounds({ ...rect, rotation: origin.rotation });
    return painted.x < 0 || painted.y < 0 || painted.x + painted.width > state.document!.canvas.width || painted.y + painted.height > state.document!.canvas.height;
  }));
  const surface = dom.canvasImage.getBoundingClientRect();
  // A scaled or letterboxed browser image has a different sampling grid.
  const exactPixels = surface.width === state.document.canvas.width && surface.height === state.document.canvas.height;
  // The pixels are from the server. They do not have the edits on their way.
  const ahead = [...pendingEdits].some((edit) => targetIsShown(edit.target) && hasGeometry(edit));
  if (!next || !layers || outside || !exactPixels || ahead) {
    resizeHandlesOnly(drag);
    return;
  }
  const cache = dragPreviewCache;
  if (!cache || cache.key !== dragPreviewKey(drag.ids) || !cache.baseUrl) {
    resizeHandlesOnly(drag);
    void prepareDragPreview(drag.ids).then(() => { if (state.drag === drag) refreshResizePreview(drag); });
    return;
  }
  if (!cache.items) {
    resizeHandlesOnly(drag);
    cache.itemsPending ??= (async () => {
      const items: Array<{ id: string; url: string }> = [];
      try {
        // Serial requests bound renderer concurrency and keep document paint order.
        for (const layer of layers) items.push({ id: layer.id, url: await api.imageObjectUrl(api.pngUrl(drag.project, drag.version, interactivePreviewScale(), { only: [layer.id], encode: "fast" })) });
        if (dragPreviewCache !== cache) { for (const item of items) URL.revokeObjectURL(item.url); return; }
        cache.items = items;
        if (state.drag === drag) refreshResizePreview(drag);
      } catch { for (const item of items) URL.revokeObjectURL(item.url); }
    })();
    return;
  }
  const transforms = cache.items.map((item) => {
    const found = mapped.find(({ origin }) => origin.id === item.id)!;
    return resizePreviewMatrix(found.origin.layer,
      { x: found.origin.absoluteX, y: found.origin.absoluteY, width: found.origin.width, height: found.origin.height }, found.next);
  });
  if (transforms.some((matrix) => !matrix)) { resizeHandlesOnly(drag); return; }
  if (!drag.previewActive) {
    const base = document.createElement("img");
    base.id = "drag-preview-base"; base.className = "drag-preview-image"; base.alt = ""; base.src = cache.baseUrl;
    base.style.objectFit = "contain";
    dom.overlay.before(base);
    for (const item of cache.items) {
      const image = document.createElement("img");
      image.className = "drag-preview-image drag-preview-selection";
      image.dataset["resizePreviewItem"] = item.id; image.alt = ""; image.src = item.url;
      image.style.objectFit = "contain";
      dom.overlay.before(image);
    }
    dom.canvasImage.classList.add("drag-preview-hidden");
    paintedPreviewUrls = [cache.baseUrl, ...cache.items.map((item) => item.url)];
    drag.previewActive = true;
  }
  for (let index = 0; index < cache.items.length; index += 1) {
    const image = document.querySelector<HTMLElement>(`[data-resize-preview-item="${CSS.escape(cache.items[index]!.id)}"]`)!;
    const matrix = transforms[index]!;
    image.style.transformOrigin = "0 0";
    image.style.transform = `matrix(${matrix[0]},${matrix[1]},${matrix[2]},${matrix[3]},${matrix[4]! * surface.width / state.document.canvas.width},${matrix[5]! * surface.height / state.document.canvas.height})`;
  }
  dom.canvas.dataset["resizePreview"] = "items";
}

function refreshResizeDrag(drag: NonNullable<State["drag"]>): void {
  if (!resizeContextValid(drag)) { loseGesture(drag); return; }
  const next = dragResizedBounds(drag, drag.lastDelta?.x ?? 0, drag.lastDelta?.y ?? 0);
  drag.invalid = next === null;
  drag.next = next ?? undefined;
  if (!next) { resizeHandlesOnly(drag); return; }
  requestResizeHeight(drag, next);
  const box = dom.overlay.querySelector<HTMLElement>(".handle-box");
  if (box && state.document) {
    box.style.left = `${next.x / state.document.canvas.width * 100}%`;
    box.style.top = `${next.y / state.document.canvas.height * 100}%`;
    box.style.width = `${next.width / state.document.canvas.width * 100}%`;
    box.style.height = `${next.height / state.document.canvas.height * 100}%`;
  }
  refreshResizePreview(drag);
}

function updateDragPreview(drag: NonNullable<State["drag"]>, dx: number, dy: number): void {
  if (drag.mode === "resize") { refreshResizeDrag(drag); return; }
  if (!state.document || !drag.previewActive) return;
  const selection = document.getElementById("drag-preview-selection") as HTMLImageElement | null;
  if (!selection) return;
  const canvas = state.document.canvas;
  selection.style.transformOrigin = "0 0";
  if (drag.mode === "move") {
    selection.style.transform = `translate(${((drag.adoptedDelta?.x ?? 0) + dx) / canvas.width * 100}%, ${((drag.adoptedDelta?.y ?? 0) + dy) / canvas.height * 100}%)`;
  } else {
    selection.style.transformOrigin = `${(drag.bounds.x + drag.bounds.width / 2) / canvas.width * 100}% ${(drag.bounds.y + drag.bounds.height / 2) / canvas.height * 100}%`;
    selection.style.transform = `rotate(${drag.turn}deg)`;
  }
}

function dragScale(): number {
  const rect = dom.canvas.getBoundingClientRect();
  return state.document && rect.width !== 0 ? state.document.canvas.width / rect.width : 1;
}

/** A key during a drag of layers. Answers whether the key belongs to the drag. */
function dragKeyEvent(event: KeyboardEvent): boolean {
  const drag = state.drag;
  if (!drag) return false;
  const down = event.type === "keydown";
  if (event.key === "Escape") {
    if (down) { event.preventDefault(); cancelDrag(); }
    return true;
  }
  if (event.key === "Control" || event.key === "Meta") {
    const free = down || event.ctrlKey || event.metaKey;
    if (free !== drag.free) { drag.free = free; followPointer(drag); }
    return true;
  }
  if (event.key !== "Shift" && event.key !== "Alt") return false;
  resizeModifiers(drag, event.key === "Shift" ? down : event.shiftKey, event.key === "Alt" ? down : event.altKey);
  followPointer(drag);
  return true;
}

function resizeModifiers(drag: NonNullable<State["drag"]>, shift: boolean, alt: boolean): void {
  if (drag.shift === shift && drag.alt === alt) return;
  drag.shift = shift; drag.alt = alt; drag.epoch += 1; drag.measurement = undefined;
}

/** The part of the canvas that the window shows between the panels, in whole canvas pixels. */
function canvasInWindow(): { x: number; y: number; width: number; height: number } {
  const view = viewportBox(), insets = stageInsets(), own = dom.canvas.getBoundingClientRect(), scale = dragScale();
  const x = Math.floor((view.left + insets.left - own.left) * scale), y = Math.floor((view.top + insets.top - own.top) * scale);
  return {
    x, y,
    width: Math.ceil((view.left + view.width - insets.right - own.left) * scale) - x,
    height: Math.ceil((view.top + view.height - insets.bottom - own.top) * scale) - y,
  };
}

/** The lines that attract the layers of a drag now, or `null` with snapping off. */
function dragLines(drag: NonNullable<State["drag"]>): SnapLines | null {
  const { snap, guides, margins } = overlaySwitches();
  // The side of a rotated box is not parallel to a line, so its resize is free.
  if (!state.document || drag.free || !snap || (drag.mode === "resize" && drag.origins.some(({ rotation }) => rotation % 360 !== 0))) return null;
  const canvas = guideCanvas(state.document);
  const view = canvasInWindow();
  const key = `${documentRevision}:${guides}:${margins}:${Object.values(view).join()}:${canvas === state.document.canvas ? "" : JSON.stringify(canvas.guides)}`;
  if (drag.snap?.key !== key) {
    drag.snap = { key, lines: snapLines({ canvas, layers: api.layersOf(state.document), moving: new Set(drag.ids), guides, margins, view }) };
  }
  return drag.snap.lines;
}

/** Whether the lines that a drag snapped to are still on the page. */
function dragHolds({ marks, ids }: NonNullable<State["drag"]>): (doc: Document) => boolean {
  return (doc) => {
    if (!marks.length) return true;
    const lines = snapLines({ canvas: doc.canvas, layers: api.layersOf(doc), moving: new Set(ids), guides: true, margins: true });
    return marks.every((mark) => hasLine(lines, mark));
  };
}

/** Takes the layers of a drag as the page has them now. False when one of them is gone or cannot change. */
function refreshDragLayers(drag: NonNullable<State["drag"]>): boolean {
  if (!state.document || !targetIsShown(drag)) return false;
  const flat = api.flatten(api.layersOf(state.document));
  const placed = drag.ids.flatMap((id) => {
    const entry = flat.find(({ layer }) => layer.id === id);
    const offset = entry ? canvasAncestorOffset(flat, entry.parent) : null;
    if (!entry || !offset || !editableLayer(entry.layer)) return [];
    const { x, y, width, height } = entry.layer.transform;
    return [{ layer: entry.layer, x: x + offset.x, y: y + offset.y, width, height }];
  });
  if (placed.length !== drag.ids.length) return false;
  Object.assign(drag, dragLayers(placed));
  return true;
}

/** Ends a drag that cannot be saved any more, and says so. */
function loseGesture(drag: NonNullable<State["drag"]>): void {
  // With a broken basis, the edit before it has the message.
  const silent = drag.cancelled || drag.basis?.broken || !targetIsShown(drag);
  if (state.drag) cancelDrag();
  else cancelResizeGesture();
  if (silent) return;
  noteRefusal();
  sayRefusal(translate("status.layersChanged"));
}

/**
 * The page changed below a drag, for example with the answer to the edit
 * before it. The drag goes on over the new page. It ends when its layers are
 * not as the person saw them at its start.
 */
function gesturesFollowPage(): void {
  const drag = state.drag ?? pendingResize;
  if (!drag || !state.document) return;
  if (!drag.basis || !basisHolds(drag.basis, answerOf(state.document)) || !refreshDragLayers(drag)) {
    loseGesture(drag);
    return;
  }
  drag.version = api.versionOf(state.document);
  drag.snap = undefined;
  if (state.drag !== drag) return refreshResizeDrag(drag);
  if (!drag.previewActive && drag.mode !== "resize") void prepareDragPreview(drag.ids).then(() => { if (state.drag === drag) mountDragPreview(drag); });
  if (drag.moved) followPointer(drag);
}

/** The snap lines on the page. */
let markLines: { key: string; nodes: HTMLElement[] } = { key: "", nodes: [] };
function drawMarks(marks: readonly SnapMark[]): void {
  if (!state.document) return;
  const { canvas } = state.document;
  const key = marks.map(({ axis, at }) => `${axis}${at}`).join();
  if (key === markLines.key && markLines.nodes.every((node) => node.isConnected)) return;
  for (const node of markLines.nodes) node.remove();
  markLines = { key, nodes: marks.map(({ axis, at }) => {
    const node = document.createElement("div");
    node.className = `smart-guide ${axis}`;
    node.dataset["position"] = String(at);
    node.dataset["paper"] = darkPaper(canvas.background) ? "dark" : "light";
    node.style[axis === "vertical" ? "left" : "top"] = guidePlace(canvas, { axis, position: at });
    return node;
  }) };
  dom.overlay.append(...markLines.nodes);
}

/**
 * Moves the layers of a drag to the pointer. Runs for each pointer move, and
 * when the canvas moved or got another size below a pointer that rests.
 */
function followPointer(drag: NonNullable<State["drag"]>, event?: PointerEvent): void {
  if (!state.document) return;
  if (event) {
    drag.pointer = { x: event.clientX, y: event.clientY };
    drag.free = event.ctrlKey || event.metaKey;
    if (drag.mode === "resize") resizeModifiers(drag, event.shiftKey, event.altKey);
  }
  if (!drag.moved && Math.hypot(drag.pointer.x - drag.startX, drag.pointer.y - drag.startY) <= DRAG_START) return;
  const rect = dom.canvas.getBoundingClientRect();
  if (rect.width === 0) return;
  drag.moved = true;
  const scale = dragScale();
  const { start } = drag;
  // The way of the pointer on the canvas. The first form has no rounding
  // error for a canvas that has its size from the start.
  const way = (now: number, from: number, side: number, before: number): number =>
    scale === start.scale ? (now - from - (side - before)) * scale : (now - side) * scale - (from - before) * start.scale;
  let dx = way(drag.pointer.x, drag.startX, rect.left, start.left);
  let dy = way(drag.pointer.y, drag.startY, rect.top, start.top);
  drag.marks = [];
  if (drag.mode === "move") {
    ({ dx, dy, marks: drag.marks } = snapMove(drag.box, dx, dy, dragLines(drag), SNAP_DISTANCE * scale));
  } else if (drag.mode === "resize") {
    const lines = dragLines(drag);
    if (lines) ({ dx, dy, marks: drag.marks } = snapResize(drag.box, drag.handle ?? "se", dx, dy, { ratio: resizeRatio(drag), centre: drag.alt }, lines, SNAP_DISTANCE * scale));
  } else {
    const centre = { x: drag.bounds.x + drag.bounds.width / 2, y: drag.bounds.y + drag.bounds.height / 2 };
    const from = { x: (drag.startX - start.left) * start.scale - centre.x, y: (drag.startY - start.top) * start.scale - centre.y };
    drag.turn = (Math.atan2(from.y + dy, from.x + dx) - Math.atan2(from.y, from.x)) * 180 / Math.PI;
  }
  drag.lastDelta = { x: dx, y: dy };
  updateDragPreview(drag, dx, dy);
  if (drag.mode === "resize") {
    if (state.drag !== drag) return;
    drag.marks = drag.next ? resizeMarks(drag.next, drag.marks) : [];
  }
  drawMarks(drag.marks);
  const box = dom.overlay.querySelector<HTMLElement>(".handle-box");
  if (!box) return;
  if (drag.mode === "move") {
    box.style.left = `${(drag.bounds.x + dx) / state.document.canvas.width * 100}%`;
    box.style.top = `${(drag.bounds.y + dy) / state.document.canvas.height * 100}%`;
  } else if (drag.mode === "rotate") {
    box.style.transform = `rotate(${(drag.origins.length === 1 ? drag.origins[0]!.rotation : 0) + drag.turn}deg)`;
  }
}

/** The selected layers without those inside another selected layer: a group moves its children. */
function outermost(ids: readonly string[]): string[] {
  if (!state.document || ids.length < 2) return [...ids];
  const parents = new Map(api.flatten(api.layersOf(state.document)).map(({ layer, parent }) => [layer.id, parent]));
  return ids.filter((id) => {
    for (let parent = parents.get(id); parent; parent = parents.get(parent)) if (ids.includes(parent)) return false;
    return true;
  });
}

window.addEventListener("pointermove", (event) => {
  if (state.drag && event.pointerId === state.drag.pointerId) followPointer(state.drag, event);
});

window.addEventListener("pointerup", async (event) => {
  const drag = state.drag;
  if (!drag || event.pointerId !== drag.pointerId) return;
  followPointer(drag, event);
  if (state.drag !== drag) return;
  drawMarks([]);
  if (drag.mode === "resize") {
    drag.lastDelta ??= { x: 0, y: 0 };
    refreshResizeDrag(drag);
    state.drag = null; pendingResize = drag;
    releaseDragCapture(drag);
    await drag.measurement?.pending;
    if (pendingResize !== drag) return;
    if (!resizeContextValid(drag)) { loseGesture(drag); return; }
    if (drag.invalid) { cancelResizeGesture(); return; }
    const next = dragResizedBounds(drag, drag.lastDelta.x, drag.lastDelta.y);
    if (!next) { cancelResizeGesture(); return; }
    if (next.x === drag.bounds.x && next.y === drag.bounds.y && next.width === drag.bounds.width && next.height === drag.bounds.height) {
      pendingResize = null; unmountDragPreview(); drawOverlay(); return;
    }
    const operations: Operation[] = [];
    for (const { origin, next: item } of resizedDragItems(drag, next)) {
      const dx = item.x - origin.absoluteX, dy = item.y - origin.absoluteY;
      if (dx !== 0 || dy !== 0) operations.push({ op: "move", id: origin.id, dx, dy } as Operation);
      if (item.width !== origin.width || item.height !== origin.height) operations.push({ op: "resize", id: origin.id, width: item.width, height: item.height } as Operation);
    }
    pendingResize = null;
    if (!operations.length) { unmountDragPreview(); drawOverlay(); return; }
    paintedPreviewVersion = drag.previewActive ? drag.version + 1 : null;
    paintedPreviewOrigin = null;
    await sendBatch("resize selection", operations, drag, drag.basis, dragHolds(drag));
    delete dom.canvas.dataset["resizePreview"];
    return;
  }
  state.drag = null;
  releaseDragCapture(drag);
  const { x: dx, y: dy } = drag.lastDelta ?? { x: 0, y: 0 };
  const operations = drag.mode === "move"
    ? dx === 0 && dy === 0 ? [] : outermost(drag.ids).map((id) => ({ op: "move", id, dx, dy } as Operation))
    : !drag.turn ? [] : drag.origins.map((origin) => ({ op: "rotate", id: origin.id, degrees: Math.round((origin.rotation + drag.turn) * 10) / 10 } as Operation));
  if (!operations.length) {
    if (paintedPreviewVersion === null) unmountDragPreview();
    return;
  }
  paintedPreviewVersion = api.versionOf(state.document!) + 1;
  paintedPreviewOrigin = drag.mode === "move" ? { x: (drag.adoptedDelta?.x ?? 0) + dx, y: (drag.adoptedDelta?.y ?? 0) + dy } : null;
  void sendBatch(drag.mode === "move" ? "move selection" : "rotate selection", operations, drag, drag.basis, dragHolds(drag));
});

window.addEventListener("pointercancel", (event) => { if (state.drag?.pointerId === event.pointerId) cancelDrag(); });
window.addEventListener("lostpointercapture", (event) => { if (state.drag?.pointerId === event.pointerId) cancelDrag(); }, true);
window.addEventListener("blur", cancelDrag);

function selectionGeometry(): Array<{
  layer: Layer;
  x: number;
  y: number;
  width: number;
  height: number;
}> {
  if (!state.document) return [];
  const flat = api.flatten(api.layersOf(state.document));
  return flat.flatMap(({ layer, parent }) => {
    if (!chosenIds().includes(layer.id)) return [];
    const offset = ancestorOffset(flat, parent);
    return offset
      ? [{
          layer,
          x: layer.transform.x + offset.x,
          y: layer.transform.y + offset.y,
          width: layer.transform.width,
          height: layer.transform.height,
        }]
      : [];
  });
}

function collectiveBounds(geometry = selectionGeometry()): {
  x: number;
  y: number;
  width: number;
  height: number;
} | null {
  if (geometry.length === 0) return null;
  if (geometry.length === 1) {
    const one = geometry[0]!;
    return { x: one.x, y: one.y, width: one.width, height: one.height };
  }
  return selectionBounds(geometry.map((one) => ({
    x: one.x,
    y: one.y,
    width: one.width,
    height: one.height,
    rotation: one.layer.transform.rotation ?? 0,
  })));
}

/** Visible bounds for canvas alignment, including a single layer's rotation. */
function visualCollectiveBounds(geometry = selectionGeometry()): {
  x: number;
  y: number;
  width: number;
  height: number;
} | null {
  if (geometry.length === 0) return null;
  return selectionBounds(geometry.map((one) => ({
    x: one.x,
    y: one.y,
    width: one.width,
    height: one.height,
    rotation: one.layer.transform.rotation ?? 0,
  })));
}

// --- the camera ---------------------------------------------------------------
//
// At rest the canvas is ordinary layout: it has the size of the document
// times the zoom, it lies on a pasteboard larger than the viewport, and the
// scroll position of the stage viewport is where the person looks. Every
// handle, hit box and measurement of the editor reads that layout.
//
// A wheel zoom or a pan does not touch the layout. While the gesture runs it
// only writes one CSS transform on the canvas, once for each frame, which the
// browser composites without laying anything out. When the view has been
// still for a moment, the transform becomes layout again in one step — size,
// pasteboard, scroll position — and the previews for the new view are asked
// for. `getBoundingClientRect` includes the transform, so the editor measures
// correctly in both states.

function screenRect(element: Element): ScreenRect {
  const rect = element.getBoundingClientRect();
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
}

/** The part of the stage viewport that shows content: inside border and scroll bars. */
function viewportBox(): ScreenRect {
  const rect = dom.stageViewport.getBoundingClientRect();
  return {
    left: rect.left + dom.stageViewport.clientLeft,
    top: rect.top + dom.stageViewport.clientTop,
    width: dom.stageViewport.clientWidth,
    height: dom.stageViewport.clientHeight,
  };
}

function viewportCentre(): { x: number; y: number } {
  const view = viewportBox();
  return { x: view.left + view.width / 2, y: view.top + view.height / 2 };
}

/**
 * Lays the canvas out at the settled zoom, on its pasteboard.
 *
 * The pasteboard is a margin around the canvas, sized from the free area of
 * the viewport: the canvas can go to any side until only `PASTEBOARD_KEEP`
 * pixels of it remain between the open panels. The stage gets its exact size, so the canvas is at one known
 * place in it and the scroll position alone says where the canvas is.
 */
function layoutCanvas(): void {
  if (!state.document) return;
  floatingTools.reposition();
  // At a zoom the person chose, both scroll bars are always there on the
  // pasteboard. At Fit there is nothing to scroll to, so they do not show
  // and Fit has the whole viewport. Asked for before the viewport is
  // measured, so the measure does not change afterwards.
  dom.stageViewport.classList.add("has-canvas");
  dom.stageViewport.classList.toggle("at-fit", state.zoom === null);
  dom.stage.classList.add("has-canvas");
  const insets = stageInsets();
  const size = canvasLayout(state.document.canvas, state.zoom ?? fitZoomScale(insets));
  // The margins put the canvas origin on a whole device pixel of the screen,
  // at every pixel ratio, which keeps the sharp region on the pixel grid.
  // The gesture clamp reads the same margins, so a gesture that ends at the
  // edge of the pasteboard settles without a move.
  const view = viewportBox();
  stageView = { width: view.width, height: view.height };
  const pasteboard = pasteboardMargins(view, insets, PASTEBOARD_KEEP, window.devicePixelRatio || 1);
  // The other pages of the project are on the pasteboard too: it grows by them.
  const margin = addInsets(pasteboard, stackExtents(size));
  stageFrame = { insets, margins: margin, pasteboard };
  layoutScale = size.scale;
  canvasSize = size;
  stageOrigin = { x: insets.left + margin.left, y: insets.top + margin.top };
  dom.canvas.style.width = `${size.width}px`;
  dom.canvas.style.height = `${size.height}px`;
  dom.canvas.style.margin = `${margin.top}px ${margin.right}px ${margin.bottom}px ${margin.left}px`;
  dom.canvas.style.setProperty("--canvas-scale", String(size.scale));
  dom.stage.style.width = `${insets.left + margin.left + size.width + margin.right + insets.right}px`;
  dom.stage.style.height = `${insets.top + margin.top + size.height + margin.bottom + insets.bottom}px`;
  drawPageStack(size);
}

/** Gives the stage back to the page that shows no canvas. */
function clearCanvasLayout(): void {
  dom.stageViewport.classList.remove("has-canvas", "at-fit");
  dom.stage.classList.remove("has-canvas");
  dom.stage.style.width = "";
  dom.stage.style.height = "";
  dom.canvas.style.margin = "";
}

/** The space the two scroll bars of the stage take when they show, in CSS pixels. */
let stageScrollBars: { density: number; x: number; y: number } | null = null;
function scrollBarSpace(): { x: number; y: number } {
  const density = window.devicePixelRatio || 1;
  if (stageScrollBars?.density !== density) {
    const probe = document.createElement("div");
    // The class gives the probe the scroll bars of the stage viewport.
    probe.className = "stage-scroll-probe";
    probe.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict";
    document.body.append(probe);
    stageScrollBars = { density, x: probe.offsetWidth - probe.clientWidth, y: probe.offsetHeight - probe.clientHeight };
    probe.remove();
  }
  return stageScrollBars;
}

/** Where a canvas of the settled size is when it is centred in the viewport. */
function centredPan(): { x: number; y: number } {
  if (!state.document) return { x: 0, y: 0 };
  const insets = stageInsets();
  const size = canvasLayout(state.document.canvas, state.zoom ?? fitZoomScale(insets));
  return {
    x: insets.left + (dom.stageViewport.clientWidth - insets.left - insets.right - size.width) / 2,
    y: insets.top + (dom.stageViewport.clientHeight - insets.top - insets.bottom - size.height) / 2,
  };
}

/**
 * Scrolls the stage so the canvas is at `pan`, on a whole device pixel. The
 * layout has the canvas origin on the device-pixel grid, so a scroll by a
 * whole number of device pixels keeps the canvas on it.
 */
function positionCanvas(pan: { x: number; y: number }): void {
  const density = window.devicePixelRatio || 1;
  const snap = (value: number): number => Math.round(value * density) / density;
  dom.stageViewport.scrollLeft = snap(stageOrigin.x - pan.x);
  dom.stageViewport.scrollTop = snap(stageOrigin.y - pan.y);
  scrollSet = { left: dom.stageViewport.scrollLeft, top: dom.stageViewport.scrollTop };
  // The callers decide when the view is still and the pages get their pixels.
  lookAtStack(true);
}

/**
 * Adopts a scroll this code did not make: the scroll bars, the wheel, a
 * keyboard scroll. Returns whether there was one.
 */
function notePan(): boolean {
  if (!state.document || !scrollSet) return false;
  const left = dom.stageViewport.scrollLeft;
  const top = dom.stageViewport.scrollTop;
  if (Math.abs(left - scrollSet.left) < 0.75 && Math.abs(top - scrollSet.top) < 0.75) return false;
  scrollSet = { left, top };
  state.pan = { x: stageOrigin.x - left, y: stageOrigin.y - top };
  return true;
}

function drawZoomLabel(zoom: number | null): void {
  const text = zoom === null
    ? translate("canvas.zoomFit")
    : `${formatNumber(Math.round(zoom * 100))}%`;
  if (dom.zoomValue.textContent !== text) dom.zoomValue.textContent = text;
}

/** Puts the settled zoom and position on the page. */
function applyZoom(): void {
  if (!state.document) return;
  settleCamera();
  notePan();
  layoutCanvas();
  positionCanvas(state.pan ?? centredPan());
  drawZoomLabel(state.zoom);
  dom.zoomValue.title = state.zoom === null
    ? translate("canvas.zoomFitPercent", { percent: formatNumber(Math.round(fitZoomScale() * 100)) })
    : translate("canvas.zoomResetFit");
  lookAtStack();
}

/** The stage viewport changed size: the pasteboard follows, and Fit fits again. */
function viewportResized(): void {
  if (!state.document || dom.canvas.hidden) return;
  if (state.zoom === null) state.pan = null;
  applyZoom();
  touchView();
}

/** The page no longer shows this canvas: nothing measured for it holds. */
function forgetCanvasLayout(): void {
  if (cameraFrame !== 0) window.cancelAnimationFrame(cameraFrame);
  cameraFrame = 0;
  cameraGesture = null;
  dom.canvas.style.transform = "";
  dom.canvas.classList.remove("camera-moving");
  window.clearTimeout(viewIdleTimer);
  viewIdleTimer = 0;
  basePreviews.clearWaiting();
  regionPreviews.clearWaiting();
  laidOutKey = null;
  scrollSet = null;
  stageFrame = null;
  canvasSize = null;
  pageStack.layout(null);
  drawViewState();
}

/**
 * Restarts the wait for a still view. When it ends, the gesture becomes
 * layout and the previews for the new view are asked for — once, however
 * many wheel ticks or pointer moves the gesture had.
 */
function touchView(): void {
  window.clearTimeout(viewIdleTimer);
  viewIdleTimer = window.setTimeout(() => {
    viewIdleTimer = 0;
    settleCamera();
    refreshPreviews();
    lookAtStack();
    drawViewState();
  }, VIEW_IDLE_MS);
  drawViewState();
}

/** Starts a gesture on the settled layout, or continues the one that runs. */
function beginCameraGesture(): CameraGesture | null {
  if (!state.document || dom.canvas.hidden) return null;
  const gesture = cameraGesture;
  if (gesture) {
    if (gesture.stale) {
      // The stage scrolled under the gesture. The transform on the page is
      // the last painted one, so the layout position is the rest.
      const rect = dom.canvas.getBoundingClientRect();
      gesture.left = rect.left - gesture.painted.x;
      gesture.top = rect.top - gesture.painted.y;
      gesture.view = viewportBox();
      gesture.stale = false;
    }
    return gesture;
  }
  const rect = screenRect(dom.canvas);
  if (rect.width <= 0 || rect.height <= 0) return null;
  const zoom = currentZoomScale();
  cameraGesture = {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    view: viewportBox(),
    from: zoom,
    zoom,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: false,
    stale: false,
  };
  dom.canvas.classList.add("camera-moving");
  return cameraGesture;
}

/**
 * Keeps part of the canvas in view, as the pasteboard does at rest.
 *
 * The limits are the two ends of the scroll range the settled layout has for
 * the zoom the gesture has reached: the same margins, and the same canvas
 * size. So the canvas is where the gesture left it when the gesture settles.
 */
function clampGesture(gesture: CameraGesture): void {
  const frame = stageFrame;
  if (!frame || !state.document) return;
  const size = gesture.zoomed
    ? canvasLayout(state.document.canvas, gesture.zoom)
    : { width: gesture.width, height: gesture.height };
  let view = gesture.view;
  let margins = frame.margins;
  if (gesture.zoomed && state.zoom === null) {
    // The gesture leaves Fit: the scroll bars show when it settles, and the
    // viewport is smaller by them. The limits are those of that viewport.
    const bars = scrollBarSpace();
    view = { ...view, width: Math.max(1, view.width - bars.x), height: Math.max(1, view.height - bars.y) };
    margins = pasteboardMargins(view, frame.insets, PASTEBOARD_KEEP, window.devicePixelRatio || 1);
  } else if (gesture.zoomed) {
    margins = frame.pasteboard;
  }
  // The page stack scales with the zoom the gesture has reached.
  if (gesture.zoomed && "scale" in size) margins = addInsets(margins, stackExtents(size));
  const limits = canvasLimits(view, size, frame.insets, margins);
  const within = (value: number, limit: { min: number; max: number }): number =>
    Math.min(limit.max, Math.max(limit.min, value));
  gesture.x = within(gesture.left + gesture.x, limits.left) - gesture.left;
  gesture.y = within(gesture.top + gesture.y, limits.top) - gesture.top;
}

/** One transform write for each frame, whatever the number of events. */
function requestCameraFrame(): void {
  if (cameraFrame !== 0) return;
  cameraFrame = window.requestAnimationFrame(() => {
    cameraFrame = 0;
    paintCamera();
  });
}

function paintCamera(): void {
  const gesture = cameraGesture;
  if (!gesture) return;
  dom.canvas.style.transform =
    `translate3d(${gesture.x}px, ${gesture.y}px, 0) scale(${gesture.zoom / gesture.from})`;
  gesture.painted = { x: gesture.x, y: gesture.y };
  if (gesture.zoomed) drawZoomLabel(gesture.zoom);
  lookAtStack(true);
}

/** Zooms by `factor`, keeping the document point under the anchor in place. */
function zoomGesture(factor: number, anchorX: number, anchorY: number): void {
  const gesture = beginCameraGesture();
  if (!gesture) return;
  zoomGestureTo(gesture, gesture.zoom * factor, anchorX, anchorY);
  requestCameraFrame();
  touchView();
}

function zoomGestureTo(gesture: CameraGesture, zoom: number, anchorX: number, anchorY: number): void {
  const next = clampZoom(zoom);
  const ratio = next / gesture.zoom;
  if (ratio !== 1) {
    // The canvas point under the anchor is at `anchor - left - x` in the
    // gesture's own frame. It scales by `ratio`; the translation takes up
    // the difference, so the point does not move on the screen.
    gesture.x = anchorX - gesture.left - (anchorX - gesture.left - gesture.x) * ratio;
    gesture.y = anchorY - gesture.top - (anchorY - gesture.top - gesture.y) * ratio;
    gesture.zoom = next;
    gesture.zoomed = true;
  }
  clampGesture(gesture);
}

/** Moves the canvas with the pointer. */
function panBy(dx: number, dy: number): void {
  const gesture = beginCameraGesture();
  if (!gesture) {
    // No canvas on the page: the stage itself scrolls, as it always did.
    dom.stageViewport.scrollLeft -= dx;
    dom.stageViewport.scrollTop -= dy;
    return;
  }
  if (dx !== 0 || dy !== 0) notePanLearned();
  gesture.x += dx;
  gesture.y += dy;
  clampGesture(gesture);
  requestCameraFrame();
  touchView();
}

/**
 * Turns the gesture into layout: one size change, one scroll change.
 *
 * After this the canvas is where the transform showed it, to the nearest
 * device pixel, and nothing on the page is transformed.
 */
function settleCamera(): void {
  const gesture = cameraGesture;
  if (!gesture) return;
  if (gesture.stale) beginCameraGesture();
  cameraGesture = null;
  if (cameraFrame !== 0) window.cancelAnimationFrame(cameraFrame);
  cameraFrame = 0;
  dom.canvas.style.transform = "";
  dom.canvas.classList.remove("camera-moving");
  if (!state.document) return;
  if (gesture.zoomed) state.zoom = gesture.zoom;
  state.pan = {
    x: gesture.left + gesture.x - gesture.view.left,
    y: gesture.top + gesture.y - gesture.view.top,
  };
  layoutCanvas();
  positionCanvas(state.pan);
  drawZoomLabel(state.zoom);
  dom.zoomValue.title = state.zoom === null
    ? translate("canvas.zoomFitPercent", { percent: formatNumber(Math.round(fitZoomScale() * 100)) })
    : translate("canvas.zoomResetFit");
  drawViewState();
}

/**
 * Sets the zoom at once: the buttons, and Fit with `null`.
 *
 * The document point under the anchor stays in place. There is no gesture
 * to wait for, so the layout changes now; the previews wait, like after a
 * gesture, so a quick row of clicks asks once.
 */
function setZoom(next: number | null, anchor = viewportCentre()): void {
  if (!state.document) return;
  settleCamera();
  if (next === null) {
    state.zoom = null;
    state.pan = null;
    applyZoom();
    touchView();
    return;
  }
  const gesture = beginCameraGesture();
  if (gesture) {
    zoomGestureTo(gesture, next, anchor.x, anchor.y);
    // A click on a zoom button always leaves Fit, even at the fit size.
    gesture.zoomed = true;
    gesture.zoom = clampZoom(gesture.zoom);
    settleCamera();
  } else {
    state.zoom = clampZoom(next);
    applyZoom();
  }
  touchView();
}

/**
 * The text layer that the editor on the page can open for, and where its
 * parents put it. Without an answer, no editor opens: the layer is no text, it
 * is locked, or it is in a rotated group. The commands ask this too, because
 * the next key of the person is for the editor.
 */
function inlineTextPlace(id: string) {
  if (!state.document) return null;
  const flat = api.flatten(api.layersOf(state.document));
  const found = flat.find(({ layer }) => layer.id === id);
  if (found?.layer.type !== "text" || !editableLayer(found.layer)) return null;
  const offset = ancestorOffset(flat, found.parent);
  return offset && { layer: found.layer, offset };
}

/** `button` is the use of a button that was there when the person asked for this. */
function beginInlineTextEdit(id: string, button = buttonUse()): void {
  const target = shownTarget();
  // The text and the basis come from the same document, the one on the page now.
  const place = inlineTextPlace(id);
  const basis = basisOf(target);
  if (!state.document || !target || !place || !basis) return;
  const { layer, offset } = place;
  dom.overlay.querySelector(".inline-text-editor")?.remove();
  // Text that was not saved comes back. When it was typed on another text than
  // the layer has now, a warning stays beside it, and only Ctrl+Enter saves it.
  const key = textDraftKey(target, layer.id);
  const draft = textDrafts.get(key);
  const old = draft !== undefined && draft.from !== layer.text;
  const textarea = document.createElement("textarea");
  textarea.className = "inline-text-editor";
  textarea.value = draft?.text ?? layer.text;
  textarea.setAttribute("aria-label", translate("canvas.editText"));
    textarea.dataset["i18nAttr"] = "aria-label:canvas.editText";
  textarea.style.left = `${((layer.transform.x + offset.x) / state.document.canvas.width) * 100}%`;
  textarea.style.top = `${((layer.transform.y + offset.y) / state.document.canvas.height) * 100}%`;
  textarea.style.width = `${(layer.transform.width / state.document.canvas.width) * 100}%`;
  textarea.style.height = `${(layer.transform.height / state.document.canvas.height) * 100}%`;
  textarea.style.transformOrigin = "center";
  textarea.style.transform = `rotate(${layer.transform.rotation ?? 0}deg)`;
  textarea.style.fontFamily = layer.fontFamily;
  // The canvas scale is a custom property, so the text follows a zoom made
  // while the editor is open.
  textarea.style.fontSize = `max(12px, calc(${layer.fontSize}px * var(--canvas-scale, 1)))`;
  textarea.style.lineHeight = String(layer.lineHeight ?? 1.2);
  textarea.style.textAlign = layer.align ?? "left";
  textarea.style.color = solidColour(layer.color) ?? "#000000";
  dom.overlay.append(textarea);
  const warning = document.createElement("p");
  if (old) {
    warning.id = "text-draft-warning";
    warning.className = "inline-text-warning";
    warning.setAttribute("role", "alert");
    warning.dataset["i18n"] = "status.textDraftOld";
    warning.textContent = translate("status.textDraftOld");
    warning.style.left = textarea.style.left;
    warning.style.top = textarea.style.top;
    textarea.setAttribute("aria-describedby", warning.id);
    dom.overlay.append(warning);
  }
  const own = state;
  own.editingText = { id: layer.id, original: layer.text };
  heldBases.add(basis);
  leaveButton(button);
  textarea.focus();
  textarea.select();
  let finished = false;
  // Also an input that leaves the text the same: a waiting edit can hold another
  // text. Without an input, nothing goes out, except text that came back.
  let typed = draft !== undefined;
  textarea.addEventListener("input", () => { typed = true; });
  const finish = (action: "save" | "leave" | "discard"): void => {
    if (finished) return;
    finished = true;
    const next = textarea.value;
    textarea.remove();
    warning.remove();
    own.editingText = null;
    closeTextEditor = null;
    heldBases.delete(basis);
    if (action === "leave" && old && next !== layer.text) {
      textDrafts.set(key, { text: next, from: draft.from });
      say(translate("status.textKept"), "error");
      drawOverlay();
      return;
    }
    textDrafts.delete(key);
    if (action === "discard" || !typed) return drawOverlay();
    const used = buttonUse();
    void send("edit text", { op: "update", id: layer.id, text: next } as Operation, (error) => {
      const shown = state.document && targetIsShown(target) ? state.document : null;
      const now = shown && api.flatten(api.layersOf(shown)).find((one) => one.layer.id === layer.id)?.layer;
      // The answer was lost, but the text was saved.
      if (now?.type === "text" && now.text === next) return;
      if (shown && !now) {
        // The layer is gone: the message is the only place for the text.
        sayTyped(translate("status.textLayerGone", { text: next }));
        return;
      }
      textDrafts.set(key, { text: next, from: layer.text });
      if (now?.type === "text" && !state.drag && !pendingResize && !state.editingText && !queue.size) beginInlineTextEdit(now.id, used);
      if (state.editingText?.id !== layer.id) sayRefusal(translate("status.textKept"));
      else if (error instanceof api.ApiError && error.code === "versionConflict") sayRefusal(translate("status.textKeptOpen"));
    }, target, basis);
  };
  closeTextEditor = () => finish("leave");
  textarea.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      finish("discard");
    } else if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      finish("save");
    }
  });
  textarea.addEventListener("blur", () => finish("leave"));
}

/** Ends the open text editor, as a press beside it does. */
let closeTextEditor: (() => void) | null = null;
/** Text that was typed on the canvas and not saved, by page and layer, with the text that it changes. */
const textDrafts = new Map<string, { text: string; from: string }>();
const textDraftKey = (target: EditTarget, layer: string): string => `${target.project}\n${target.document}\n${layer}`;

function renderPositionFields(layers: Layer[]): void {
  // An open panel keeps its layers.
  let opened = positionPopoverIsOpen() ? openedFor.get("popover") : undefined;
  const doc = state.document;
  if (opened && !(doc && targetIsShown(opened.target) && api.flatten(api.layersOf(doc)).some(({ layer }) => opened!.ids!.includes(layer.id)))) {
    // Its layers are gone, so there is nothing left to place.
    setPositionPopoverOpen(false);
    opened = undefined;
  }
  if (!opened) return batchMantinePortals(() => renderPositionFieldsContent(layers, null));
  const before = actingFor;
  actingFor = opened;
  try { batchMantinePortals(() => renderPositionFieldsContent(selectedLayers(), opened)); } finally { actingFor = before; }
}

function renderPositionFieldsContent(layers: Layer[], opened: Basis | null): void {
  for (const unmount of mountedPositionWidgets) unmount();
  mountedPositionWidgets = [];
  const geometry = selectionGeometry();
  const bounds = collectiveBounds(geometry);
  if (!bounds || layers.length === 0) return;
  const values: Array<[string, number, "x" | "y" | "width" | "height" | "rotation"]> = [
    ["X", bounds.x, "x"],
    ["Y", bounds.y, "y"],
    ["W", bounds.width, "width"],
    ["H", bounds.height, "height"],
    ["°", layers.length === 1 ? (layers[0]?.transform.rotation ?? 0) : 0, "rotation"],
  ];
  for (const [label, value, property] of values) {
    const unmount = mountInspectorField(dom.positionFields, {
      id: `position-${property}`,
      label,
      type: "number",
      scrub: property === "width" || property === "height" ? { min: 1 } : {},
      value: String(Math.round(value * 10) / 10),
      className: "position-field-input",
      disabled: layers.some((layer) => !editableLayer(layer)) || (property === "rotation" && layers.length > 1),
      onCommit: (raw) => {
        const next = Number(raw);
        if (Number.isFinite(next) && !actOn(opened, () => commit(next))) drawInspector();
      },
    });
    const commit = (next: number): void => {
      // The place now, with the own edits that are not saved yet.
      const geometry = selectionGeometry();
      const bounds = collectiveBounds(geometry);
      const layers = selectedLayers();
      if (!bounds) return;
      // The field shows a rounded value. That text is the place or the size that is there.
      const there = property === "rotation" ? layers[0]?.transform.rotation ?? 0 : bounds[property];
      if (Math.round(there * 10) / 10 === next) return;
      if (property === "x" || property === "y") {
        const dx = property === "x" ? next - bounds.x : 0;
        const dy = property === "y" ? next - bounds.y : 0;
        void sendBatch("position selection", layers.map((layer) => ({ op: "move", id: layer.id, dx, dy } as Operation)));
      } else if (property === "rotation" && layers[0]) {
        void send("rotate layer", { op: "rotate", id: layers[0].id, degrees: next } as Operation);
      } else {
        if (
          property === "width" &&
          layers.length === 1 &&
          layers[0]?.type === "text"
        ) {
          // The measure is a part of the edit, so a drag directly after it stays behind it.
          const { id, transform: { height } } = layers[0];
          const width = Math.max(1, next);
          void guardEdit("resize text box", async (on, doc) => {
            const measured = await api.textLayout(on.project, id, next).then((layout) => Math.max(1, Math.ceil(layout.height)), () => height);
            return api.applyOperationBatch(on.project, pageOf(on), "resize text box",
              [{ op: "resize", id, width, height: measured } as Operation], api.versionOf(doc), api.revisionOf(doc));
          });
          return;
        }
        const resizedSelection = {
          ...bounds,
          width: property === "width" ? Math.max(1, next) : bounds.width,
          height: property === "height" ? Math.max(1, next) : bounds.height,
        };
        const operations: Operation[] = [];
        for (const one of geometry) {
          const resized = geometry.length === 1
            ? {
                x: one.x,
                y: one.y,
                width: property === "width" ? resizedSelection.width : one.width,
                height: property === "height" ? resizedSelection.height : one.height,
              }
            : resizeItemInSelection(one, bounds, resizedSelection);
          const dx = resized.x - one.x;
          const dy = resized.y - one.y;
          if (dx || dy) operations.push({ op: "move", id: one.layer.id, dx, dy } as Operation);
          operations.push({
            op: "resize",
            id: one.layer.id,
            width: resized.width,
            height: resized.height,
          } as Operation);
        }
        void sendBatch("resize selection", operations);
      }
    };
    mountedPositionWidgets.push(unmount);
  }
}

let mountedPositionWidgets: Array<() => void> = [];

function togglePositionPopover(force?: boolean): void {
  const open = force ?? !positionPopoverIsOpen();
  setPositionPopoverOpen(open);
  if (!open) return;
  openFor("popover");
  renderPositionFields(selectedLayers());
  // Spacing exception: these are placement numbers, measured from the trigger
  // and the dock edge — not gaps from the spacing scale.
  const trigger = dom.inspector.querySelector<HTMLElement>(".position-button");
  const rect = trigger?.getBoundingClientRect();
  const editorLeft = dom.inspector.getBoundingClientRect().left + 8;
  const dockLeft = dom.structure.getBoundingClientRect().left;
  const desiredLeft = (rect?.right ?? editorLeft + 320) - 320;
  dom.positionPopover.style.left = `${Math.max(editorLeft, Math.min(dockLeft - 332, desiredLeft))}px`;
  dom.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (rect?.bottom ?? 100) + 8)}px`;
  dom.positionPopover.querySelector<HTMLElement>("[data-canvas-anchor]")?.focus();
}

const clipboardKey = "assemblash-layer-clipboard-v1";

function copySelection(): boolean {
  if (!state.project || !state.document || chosenIds().length === 0) return false;
  const flat = api.flatten(api.layersOf(state.document));
  const selected = new Set(chosenIds());
  const roots = flat
    .filter(({ layer, parent }) => selected.has(layer.id) && (!parent || !selected.has(parent)))
    .map(({ layer }) => structuredClone(layer));
  sessionStorage.setItem(clipboardKey, JSON.stringify({ project: state.project, layers: roots }));
  say(formatCount("editor.copiedLayers", roots.length));
  return roots.length > 0;
}

function clipboardLayers(): Layer[] | null {
  if (!state.project) return null;
  try {
    const value = JSON.parse(sessionStorage.getItem(clipboardKey) ?? "null") as {
      project?: string;
      layers?: Layer[];
    } | null;
    return value?.project === state.project && Array.isArray(value.layers) ? value.layers : null;
  } catch {
    return null;
  }
}

function pasteClipboard(): void {
  const layers = clipboardLayers();
  if (!layers || !state.project) {
    say(translate("editor.nothingToPaste"), "error");
    return;
  }
  void sendBatch("paste layers", [{
    op: "insertLayerTree",
    sourceProject: state.project,
    layers,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20,
  }]);
}

function deleteSelection(label = "delete selection"): void {
  const layers = selectedLayers();
  if (layers.length === 0 || layers.some((layer) => !editableLayer(layer))) return;
  void sendBatch(label, layers.map((layer) => ({ op: "delete", id: layer.id } as Operation)));
}

function moveLayerOrder(where: "front" | "forward" | "backward" | "back"): void {
  const id = chosenIds()[0];
  if (!state.document || !id || chosenIds().length !== 1) return;
  // The place comes from the page that the edit goes to, so two quick steps go two places.
  const step = (doc: Document): Operation | null => {
    const flat = api.flatten(api.layersOf(doc));
    const found = flat.find(({ layer }) => layer.id === id);
    if (!found || !editableLayer(found.layer)) return null;
    const parentLayer = found.parent ? flat.find(({ layer }) => layer.id === found.parent)?.layer : null;
    const siblings = parentLayer?.type === "group" ? parentLayer.children ?? [] : api.layersOf(doc);
    const index = siblings.findIndex((layer) => layer.id === id);
    const last = siblings.length - 1;
    const to = { front: last, forward: Math.min(last, index + 1), backward: Math.max(0, index - 1), back: 0 }[where];
    if (to === index) return null;
    return { op: "reorder", id, to: found.parent ? { at: "in", parent: found.parent, index: to } : { at: "root", index: to } } as Operation;
  };
  if (!pendingEdits.size && !step(state.document)) return;
  void send(`send ${where}`, step);
}

function openContextMenu(x: number, y: number): void {
  // The menu is for the layers, so the person is there now.
  leaveButton();
  contextMenuController.open(selectionCommands(selectedLayers(), openFor("menu")), x, y);
}

/**
 * The context menu, selection toolbar and palette share the same guards and
 * actions. `opened` has the layers from the moment when it opened.
 */
function selectionCommands(layers: Layer[], opened: Basis | null): ContextMenuItem[] {
  const editable = layers.length > 0 && layers.every(editableLayer);
  const one = layers.length === 1 ? layers[0] : null;
  const items: ContextMenuItem[] = [];
  const add = (labelKey: MessageKey, icon: string, run: () => void, disabled = false, needs?: "layers" | "page"): void => {
    items.push({ kind: "item", key: labelKey, icon, disabled, run: () => { actOn(opened, run, needs); } });
  };
  /** The next keys are for the field. When none opens, they are not for the layer. */
  const addField = (labelKey: MessageKey, open: () => void, disabled: boolean): void => {
    items.push({ kind: "item", key: labelKey, icon: "ph-pencil-simple", disabled, run: () => {
      actOn(opened, open, "layers");
      if (!document.activeElement?.matches(".layer-rename, .inline-text-editor")) tabUsed();
    } });
  };
  const divider = (): void => { items.push({ kind: "separator" }); };
  if (one?.type === "text") {
    addField("context.editText", () => beginInlineTextEdit(one.id), !inlineTextPlace(one.id));
    divider();
  }
  add("context.cut", "ph-scissors", () => { if (copySelection()) deleteSelection("cut layers"); }, !editable);
  add("context.copy", "ph-copy", () => { copySelection(); }, layers.length === 0, "layers");
  add("context.paste", "ph-clipboard-text", pasteClipboard, !clipboardLayers(), "page");
  add("context.duplicate", "ph-copy-simple", () => void sendBatch("duplicate", layers.map((layer) => ({ op: "duplicate", id: layer.id } as Operation))), !editable);
  add("context.delete", "ph-trash", () => deleteSelection(), !editable);
  divider();
  add("context.bringFront", "ph-arrow-line-up", () => moveLayerOrder("front"), !one || !editable);
  add("context.bringForward", "ph-arrow-up", () => moveLayerOrder("forward"), !one || !editable);
  add("context.sendBackward", "ph-arrow-down", () => moveLayerOrder("backward"), !one || !editable);
  add("context.sendBack", "ph-arrow-line-down", () => moveLayerOrder("back"), !one || !editable);
  divider();
  add("context.group", "ph-stack", () => void send("group", { op: "group", ids: layers.map((layer) => layer.id) } as Operation), layers.length < 2 || !editable);
  add("context.ungroup", "ph-stack-minus", () => { if (one) void send("ungroup", { op: "ungroup", id: one.id } as Operation); }, one?.type !== "group" || !editable);
  const unlock = layers.length > 0 && layers.every((layer) => layer.locked);
  add(unlock ? "context.unlock" : "context.lock", unlock ? "ph-lock-open" : "ph-lock", () => {
    const changes = layers.filter((layer) => Boolean(layer.locked) === unlock)
      .map((layer) => ({ op: "setLocked", id: layer.id, locked: !unlock } as Operation));
    if (one && changes[0]) void send(unlock ? "unlock layer" : "lock layer", changes[0]);
    else if (changes.length) void sendBatch(unlock ? "unlock layers" : "lock layers", changes);
  }, !layers.length || layers.some((layer) => layerGuardReason(layer, true) !== null));
  add(one?.visible === false ? "context.show" : "context.hide", one?.visible === false ? "ph-eye" : "ph-eye-slash", () => {
    if (one) void send(one.visible === false ? "show layer" : "hide layer", { op: "setVisible", id: one.id, visible: one.visible === false } as Operation);
  }, !one || !editable);
  addField("context.rename", () => { if (one) renameLayer(one.id); }, !one || !editable);
  divider();
  add("context.alignLeft", "ph-align-left-simple", () => alignFromContextMenu("left"), !editable);
  add("context.alignHorizontalCenters", "ph-align-center-horizontal", () => alignFromContextMenu("centerHorizontal"), !editable);
  add("context.alignRight", "ph-align-right-simple", () => alignFromContextMenu("right"), !editable);
  add("context.alignTop", "ph-align-top-simple", () => alignFromContextMenu("top"), !editable);
  add("context.alignVerticalMiddles", "ph-align-center-vertical", () => alignFromContextMenu("centerVertical"), !editable);
  add("context.alignBottom", "ph-align-bottom-simple", () => alignFromContextMenu("bottom"), !editable);
  add("context.distributeHorizontally", "ph-columns", () => void send("distribute horizontally", { op: "distribute", ids: layers.map((layer) => layer.id), axis: "horizontal" } as Operation), !editable || layers.length < 3);
  add("context.distributeVertically", "ph-rows", () => void send("distribute vertically", { op: "distribute", ids: layers.map((layer) => layer.id), axis: "vertical" } as Operation), !editable || layers.length < 3);
  return items;
}

function alignFromContextMenu(
  edge: "left" | "centerHorizontal" | "right" | "top" | "centerVertical" | "bottom",
): void {
  if (!state.document) return;
  const layers = selectedLayers();
  const ids = layers.map((layer) => layer.id);
  if (layers.length !== 1) {
    void send("align selection", { op: "align", ids, edge } as Operation);
    return;
  }
  const bounds = visualCollectiveBounds(selectionGeometry());
  if (!bounds) return;
  let dx = 0;
  let dy = 0;
  if (edge === "left") dx = -bounds.x;
  if (edge === "centerHorizontal") dx = state.document.canvas.width / 2 - (bounds.x + bounds.width / 2);
  if (edge === "right") dx = state.document.canvas.width - (bounds.x + bounds.width);
  if (edge === "top") dy = -bounds.y;
  if (edge === "centerVertical") dy = state.document.canvas.height / 2 - (bounds.y + bounds.height / 2);
  if (edge === "bottom") dy = state.document.canvas.height - (bounds.y + bounds.height);
  if (dx !== 0 || dy !== 0) {
    void send("align layer to canvas", { op: "move", id: layers[0]!.id, dx, dy } as Operation);
  }
}

// --- wiring ------------------------------------------------------------------

/**
 * Opens a project as a queued action, not at the moment of the click.
 *
 * Actions already waiting belong to the project that was open when the person
 * asked for them — an undo, an added shape. Changing `state.project` at the
 * click would run them against the new project. In the queue, they run first,
 * on their own project, and the open follows them.
 */
function openFromQueue(project: string | null): void {
  cancelDrag();
  void guard("open", () => openTab(project), "read");
}

// --- project tabs ----------------------------------------------------------------
//
// One tab for each open project, and never two. Every tab action goes through
// the queue like an edit does: actions already waiting belong to the tab that
// was visible when the person asked for them, so they run first, on their own
// project, and the switch follows them.
//
// Every open tab follows other clients' changes (see `followOtherClients`).
// Only the visible tab keeps rendered pixels: a hidden tab keeps its document,
// selection, zoom, scroll, panels, and template draft, but no preview image
// and no drag-preview cache.

/** Project names from the last project list, for tabs whose document is not read yet. */
const listedNames = new Map<string, string>();
let paletteProjects: readonly api.ProjectSummary[] = [];

function tabName(entry: TabEntry<TabRecord>): string {
  return entry.record.state.document?.name ?? listedNames.get(entry.id) ?? entry.id;
}

const tabStrip = el<HTMLElement>("project-tabs-root");
const tabImages = new HomeThumbnails(tabStrip, () => !queue.active && readyForImages());
const projectTabs = mountProjectTabs({
  images: tabImages,
  activate: (id) => {
    if (tabs.active?.id === id) return;
    cancelDrag();
    void guard("switch tab", () => openTab(id), "read");
  },
  close: (id) => {
    cancelDrag();
    void guard("close tab", () => closeTab(id));
  },
  move: (id, to) => {
    if (!tabs.move(id, to)) return;
    drawTabs();
    saveOpenTabs();
  },
}, tabStrip);

function drawTabs(): void {
  projectTabs.setTabs(tabs.all.map((entry) => ({
    id: entry.id,
    name: tabName(entry),
    active: entry === tabs.active,
    changed: entry.changed,
    group: entry.group,
    revision: entry.record.state.document ? entry.record.thumbnailRevision : null,
  })));
  dom.home.setAttribute("aria-pressed", String(tabs.active === null));
}

/**
 * Opens every page of a page set as tabs, in manifest order, as one run in
 * the strip.
 *
 * The engine resolves the set first, so a loop or a missing page is its
 * typed refusal and no tab opens. Each new page is read before any tab is
 * added: a page that does not read opens no tab, and the pages read before
 * it give their locks back. A page that already has a tab keeps it and moves
 * into the run: a project never has two tabs. The first page becomes the
 * visible tab.
 */
async function openPageSet(name: string): Promise<void> {
  const resolved = await api.getPageSet(name);
  const pages = resolved.pages.map((page) => page.project);
  const plan = planPageSetOpen(pages, tabs.all.map((entry) => entry.id));
  if (plan.kind === "empty") {
    say(translate("pageSets.empty", { set: name }), "error");
    return;
  }
  if (plan.kind === "tooMany") {
    say(translate("pageSets.tooMany", { set: name, count: plan.count, max: plan.max }), "error");
    return;
  }
  const read: Array<[string, api.Document]> = [];
  try {
    for (const id of plan.toOpen) read.push([id, await api.openDocument(id, api.activePage(id))]);
  } catch (error) {
    for (const [id] of read) await api.closeProject(id).catch(() => false);
    throw error;
  }
  stashVisibleTab();
  for (const [id, document] of read) {
    const { entry } = tabs.open(id, () => newTabRecord(id));
    entry.record.state.document = document;
    entry.record.thumbnailRevision++;
  }
  tabs.arrange(plan.order);
  tabs.setGroup(name, plan.pages);
  // Opening a set from Home replaces the saved return project with page one.
  await showTab(tabs.find(plan.pages[0]!)!);
  saveOpenTabs();
  say(translate("pageSets.opened", { set: name, count: plan.pages.length }));
}

let lastTabWrite = Promise.resolve();

function captureTab(record: TabRecord): void {
  record.layerQuery = layerQuery;
  record.historySnapshot = historySnapshot;
  record.activeDock = activeDock;
  record.addSection = dom.addPanel.classList.contains("collapsed") ? null : openAddSection;
  record.templateDraft = templates.draft();
  record.templateOpen = record.addSection === "add-template-section" && dom.openTemplates.hidden;
  canvasForm?.keep();
}

updates.configure({
  status: showUpdateStatus,
  discard: forgetView,
  canSave: canSaveView,
  failedWrites: () => failures,
  async save(identity, before) {
    // Exports and edits use this queue. Capture the view only after all of
    // them have settled and the editor has the authoritative document.
    const result = await queue.outcome("save tabs", async () => {
      if (failures !== before || state.drag || pendingResize || state.editingText ||
          document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...runsDrafts.values()].some((draft) => draft.pending)) {
        throw new Error("unfinished edit");
      }
      settleCamera();
      notePan();
      if (tabs.active) captureTab(tabs.active.record);
      const list = openTabList();
      await lastTabWrite;
      await api.saveOpenTabs(list);
      const saved = parseOpenTabs(await api.openTabs());
      if (saved.active !== list.active || JSON.stringify(saved.projects) !== JSON.stringify(list.projects)) {
        throw new Error("the workspace did not confirm the open tabs");
      }
      saveView({
        identity, active: list.active, home: !tabs.active, runs: [...runsDrafts.values()],
        tabs: tabs.all.map(({ id, changed, group, record }) => {
          if (!record.state.document) throw new Error("tab still loading");
          const { selection, zoom, pan } = record.state;
          const draft = record.templateDraft;
          const shown = record.state.document.id;
          return {
            id, document: shown, changed, group, selection, zoom, pan,
            layerQuery: record.layerQuery, activeDock: record.activeDock, addSection: record.addSection,
            templateOpen: record.templateOpen, canvas: record.canvasDrafts.get(shown),
            pageCanvases: [...record.canvasDrafts].filter(([page]) => page !== shown),
            template: draft ? { ...draft, values: [...draft.values] } : undefined,
          };
        }),
      });
    }, { background: true });
    if (result.status !== "applied") throw result.error;
  },
});

function openTabList() {
  const record = tabs.serialize();
  if (record.active === null && homeReturn !== null && tabs.has(homeReturn)) record.active = homeReturn;
  return record;
}

/** Serialize writes so a slow earlier save cannot overwrite a later tab order. */
function saveOpenTabs(): void {
  // While the start screen shows, the record keeps the project that was
  // visible before it.
  const record = openTabList();
  lastTabWrite = lastTabWrite.then(() => api.saveOpenTabs(record)).catch((error: unknown) => {
    console.error("could not save the open tabs", error);
  });
}

/**
 * Takes the visible tab off the page and keeps what it needs to come back.
 *
 * Its rendered pixels go: the canvas image, a painted drag preview, and the
 * drag-preview cache. Reads that are still on their way for it step aside,
 * because from here they would land in another tab's state.
 */
function stashVisibleTab(): void {
  exporter.close();
  cancelStageSelection();
  closeTextEditor?.();
  const entry = tabs.active;
  if (!entry) return;
  const record = entry.record;
  cancelDrag();
  guideGesture.cancel();
  settleCamera();
  notePan();
  forgetCanvasLayout();
  captureTab(record);
  state.drag = null;
  contextMenuController.close();
  togglePositionPopover(false);
  unmountDragPreview();
  releaseCanvasImage();
  refreshSequence++;
  presetsSequence++;
  historySequence++;
  shapeControlErrors.clear();
}

/** Gives back the pixels of the canvas image. */
function releaseCanvasImage(): void {
  setCanvasImage(null);
  canvasPage = null;
  delete dom.canvasImage.dataset["previewName"];
  lastRequestedPreviewScale = null;
  baseShown = null;
  dropRegion();
}

/** Points the page at one tab's record, or at no project when `entry` is null. */
function adoptTab(entry: TabEntry<TabRecord> | null): void {
  // A question about a step belongs to the project on the screen.
  if (entry?.id !== state.project) stepQuestion.close();
  tabs.activate(entry?.id ?? null);
  // A project that closed gets thumbnails again when it opens again.
  if (entry) {
    allowThumbnails(entry.id);
    if (home.snapshot().visible) {
      home.hide();
      // Only the Fonts drawer can open on Home. Preserve the editor's
      // default panel and camera geometry on a first project open.
      if (openAddSection === "add-fonts-section") closeAddPanel();
    }
    dom.canvasEmpty.hidden = true;
  }
  homeReturn = null;
  const record = entry?.record;
  state = record?.state ?? blankState(null);
  // What shows the guides must not show the page before while this one loads.
  showGuides(null);
  setPaintDocument(state.document);
  setProjectAssets(state.project, state.document);
  layerQuery = record?.layerQuery ?? "";
  historySnapshot = record?.historySnapshot ?? null;
  activeDock = record?.activeDock ?? "layers";
  if (record && !restoredPanelLayout) {
    restoredPanelLayout = true;
    const dock = panelPreference("view");
    if (dock === "history" || dock === "activity" || dock === "properties") activeDock = dock;
    // A compact sheet covers the canvas. Start it closed and preserve the
    // desktop choices until the browser has room for both panels.
    if (!compactLayout()) {
      const drawer = panelPreference("drawer");
      if (drawer === "closed") record.addSection = null;
      else if (drawer && addSections.some(([id]) => id === drawer)) record.addSection = drawer;
    }
    dom.structure.classList.toggle("dock-closed", panelPreference("dock") === "closed");
    dom.dockToggle.setAttribute("aria-expanded", String(structureOpen()));
    restoreHiddenPanels = panelPreference("panels") === "hidden";
  }
  drawActivity();
  projectPicker.setCurrentProject(entry?.id ?? null);
  if (record && record.addSection !== undefined) {
    if (record.addSection === null) closeAddPanel();
    else if (record.addSection !== openAddSection || dom.addPanel.classList.contains("collapsed")) {
      const section = addSections.find(([id]) => id === record.addSection);
      if (section) showAddSection(section[0], section[2]);
    }
  }
  drawTabs();
}

/**
 * Shows a project: focuses its tab when one is open, else opens a new tab
 * for it. A project never has two tabs. `null` shows no project.
 */
async function openTab(project: string | null): Promise<void> {
  const previous = tabs.active;
  const previousReturn = homeReturn;
  if (project && !tabs.has(project) && !roomForProject()) return;
  if (previous && previous.id === project) {
    // Opening the visible project again reads it again, as it always did.
    state.selection = [];
    unmountDragPreview();
    await openProject();
    return;
  }
  stashVisibleTab();
  if (project === null) {
    adoptTab(null);
    showNoProject();
    saveOpenTabs();
    return;
  }
  const existing = tabs.find(project);
  if (existing) {
    await showTab(existing);
    saveOpenTabs();
    return;
  }
  const { entry } = tabs.open(project, () => newTabRecord(project));
  try {
    adoptTab(entry);
    await openProject();
  } catch (error) {
    // A project that did not open leaves no tab behind, and the tab that
    // was visible before comes back.
    tabs.close(entry.id);
    adoptTab(null);
    homeReturn = previousReturn;
    if (previous && tabs.has(previous.id)) await showTab(previous).catch(() => showNoProject());
    else showNoProject();
    throw error;
  }
  drawTabs();
  saveOpenTabs();
}

/** Puts a tab that was open before back on the page. */
async function showTab(entry: TabEntry<TabRecord>): Promise<void> {
  adoptTab(entry);
  const record = entry.record;
  if (!state.document) {
    await openProject(record.templateDraft);
    return;
  }
  // The document this tab holds may be older than the project: another
  // client may have changed it while the tab was hidden. The tab shows the
  // project as it is now, without a page reload.
  try {
    await refresh();
  } catch (error) {
    applyDocument(state.document);
    throw error;
  }
  await templates.projectChanged(record.templateDraft);
  // Home closes the template controls. Reopen them only after the tab's
  // slots and draft are available, even if the drawer section did not change.
  if (record.addSection === "add-template-section") setTemplateContent(record.templateOpen);
  syncProjectButtons();
  drawTabs();
  say(translate("projects.opened", { name: tabName(entry) }));
}

/**
 * Closes one tab. The server gives back the project lock, so another
 * program can write the project again.
 */
async function closeTab(id: string): Promise<void> {
  const entry = tabs.find(id);
  if (!entry) return;
  const name = tabName(entry);
  const visible = tabs.active === entry;
  if (visible) stashVisibleTab();
  const { next } = tabs.close(id);
  if (homeReturn === id) homeReturn = tabs.all[0]?.id ?? null;
  tabImages.forget(id);
  drawTabs();
  // A preview of this project still on its way would open the project
  // again on the server, and take the lock back. It finishes first. The
  // thumbnails use the same route: no new one starts for this project, and
  // each one on its way finishes first.
  const thumbnails = releaseThumbnails(id);
  if (visible) await previewsIdle();
  await thumbnails;
  releasePages(id);
  await api.closeProject(id);
  if (visible) {
    if (next) await showTab(next);
    else {
      adoptTab(null);
      showNoProject();
    }
  }
  saveOpenTabs();
  say(translate("tabs.closed", { name }));
}

/** Removes the tab of a project that no longer exists, without asking the server to close it. */
async function forgetTab(id: string): Promise<void> {
  const entry = tabs.find(id);
  if (!entry) return;
  const visible = tabs.active === entry;
  if (visible) stashVisibleTab();
  const { next } = tabs.close(id);
  if (homeReturn === id) homeReturn = tabs.all[0]?.id ?? null;
  tabImages.forget(id);
  // The project is gone: no thumbnail request starts for it.
  void releaseThumbnails(id);
  releasePages(id);
  rememberPage(id, null);
  if (visible) {
    if (next) await showTab(next);
    else {
      adoptTab(null);
      showNoProject();
    }
  }
  drawTabs();
  saveOpenTabs();
}

/**
 * Opens the tabs the workspace remembers, in their order. Each
 * tab reads its document, so each one follows other clients from the start;
 * only the active one renders. A project that is gone, or will not open, is
 * left out and the next save forgets it.
 */
async function restoreOpenTabs(available: ReadonlySet<string> | null, record: unknown, view?: SavedView): Promise<void> {
  const saved = view ? { projects: view.tabs.map((tab) => tab.id), active: view.active } : parseOpenTabs(record);
  for (const project of saved.projects) {
    // A truncated workspace list cannot prove that a saved id is gone.
    if (tabs.has(project) || (available && available.size <= HOME_PAGE_SIZE && !available.has(project))) continue;
    try {
      const document = await api.openDocument(project, await syncPages(project));
      api.setActivePage(project, pageOf({ project, document: document.id }));
      const { entry } = tabs.open(project, () => newTabRecord(project));
      entry.record.state.document = document;
      const tab = view?.tabs.find((item) => item.id === project && item.document === document.id);
      if (tab && view) {
        entry.changed = tab.changed;
        entry.group = tab.group;
        entry.record.state.selection = tab.selection;
        entry.record.state.pan = tab.pan;
        entry.record.state.zoom = tab.zoom === null ? null : clampZoom(tab.zoom);
        entry.record.layerQuery = tab.layerQuery;
        entry.record.activeDock = tab.activeDock;
        entry.record.addSection = tab.addSection;
        entry.record.templateOpen = tab.templateOpen;
        entry.record.canvasDrafts = new Map(tab.pageCanvases ?? []);
        if (tab.canvas) entry.record.canvasDrafts.set(document.id, tab.canvas);
        if (tab.template) entry.record.templateDraft = { ...tab.template, values: new Map(tab.template.values) };
        for (const draft of view.runs) {
          if (draft.capture?.project !== project || draft.capture.document !== document.id || !Array.isArray(draft.rows)) continue;
          draft.rows = draft.rows.map((row) => ({ ...row, key: newRun().key }));
          runsDrafts.set(runsKey(draft.capture), draft);
        }
      }
    } catch (error) {
      console.error(`could not restore the tab of ${project}`, error);
    }
  }
  if (tabs.size === 0) return;
  const active = tabs.find(saved.active) ?? tabs.all[0]!;
  try {
    await showTab(active);
  } catch (error) {
    report("open", error);
  }
  drawTabs();
  saveOpenTabs();
}

function syncProjectButtons(): void {
  dom.renameProject.disabled = !state.project;
  dom.duplicateProject.disabled = !state.project;
  dom.deleteProject.disabled = !state.project;
  dom.reload.disabled = !state.project;
}

/** Reads a newly opened project, and asks the template panel what it offers. */
async function openProject(templateDraft: TemplateDraft | null = null): Promise<void> {
  try {
    await refresh();
  } catch (error) {
    const details = error instanceof api.ApiError
      ? error.details as { pid?: unknown } | null
      : null;
    const pid = details && typeof details.pid === "number" ? details.pid : null;
    if (
      !(error instanceof api.ApiError) ||
      error.code !== "projectLocked" ||
      pid === null ||
      !state.project
    ) {
      throw error;
    }

    // The prompt names the tab it belongs to: with several tabs open, the
    // person must know which project the lock is on.
    const tab = listedNames.get(state.project) ?? state.project;
    const confirmed = window.confirm(translate("projects.recoverLockConfirm", { pid, tab }));
    if (!confirmed) throw error;
    await api.recoverProjectLock(state.project, pid);
    await refresh();
    say(translate("projects.recovered"));
  }
  // After the document, because the panel's image fields are built from the
  // assets the document lists.
  await templates.projectChanged(templateDraft);
  syncProjectButtons();
  drawTabs();
  say(translate("projects.opened", { name: state.document?.name ?? state.project ?? "" }));

  // The server drains a reclaimed lock the first time it is read after
  // clearing it, so one fetch here either finds nothing (the ordinary case)
  // or explains, once, why a lock nobody here took out is already gone. A
  // failure here is not a failure to open the project.
  if (state.project) {
    try {
      const summary = await api.projectSummary(state.project);
      if (summary.reclaimedLock) {
        const { pid, host } = summary.reclaimedLock;
        say(
          translate("projects.reclaimedLock", { pid, host }),
        );
      }
    } catch (error) {
      console.error("could not check for an automatically reclaimed lock", error);
    }
  }
}

dom.reload.addEventListener("click", () => void guard("reload", async () => {
  await refresh();
  say(translate("projects.refreshed"));
}, "read"));

dom.newProject.addEventListener("click", () => {
  projectPicker.setOpen(false);
  projectCreator.open();
});

/**
 * The project that was visible before the start screen showed. Home is not a
 * tab: the open-tab record keeps this project as the active one.
 */
let homeReturn: string | null = null;

/** Shows the start screen. The open tabs stay open, in their order. */
async function showHome(): Promise<void> {
  const active = tabs.active;
  if (!active) return;
  stashVisibleTab();
  adoptTab(null);
  homeReturn = active.id;
  showNoProject();
}

function requestHome(): void {
  if (!tabs.active) {
    dom.canvasEmpty.scrollTop = 0;
    return;
  }
  cancelDrag();
  void guard("home", showHome, "read");
}

dom.home.addEventListener("click", requestHome);
el<HTMLButtonElement>("home-logo").addEventListener("click", requestHome);
dom.agents.addEventListener("click", () => void agents.open());

const addSections = [
  ["add-text-section", "toolbar.textButton", dom.addText],
  ["add-shape-section", "toolbar.elementsButton", dom.addShape],
  ["add-upload-section", "toolbar.uploadsButton", dom.addImage],
  ["add-template-section", "toolbar.templatesButton", dom.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", dom.addFonts],
] as const;

function activateEditorTool(active: HTMLButtonElement): void {
  for (const tool of [dom.selectTool, dom.addText, dom.addShape, dom.addImage, dom.templatesToggle, dom.addFonts]) {
    const selected = tool === active;
    tool.classList.toggle("active", selected);
    tool.setAttribute("aria-pressed", String(selected));
  }
}

/** The Add panel section shown last, kept with a tab when the tab is hidden. */
let openAddSection: string | null = "add-text-section";
let restoredPanelLayout = false;
let restoreHiddenPanels = false;

/** Whether the layout is the narrow one: the inspector is a bottom sheet. */
function compactLayout(): boolean {
  return window.matchMedia("(max-width: 900px)").matches;
}

/** Whether the inspector shows. A wide window and a narrow one keep it apart. */
function structureOpen(): boolean {
  return compactLayout()
    ? dom.structure.classList.contains("mobile-open")
    : !dom.structure.classList.contains("dock-closed");
}

/** Opens or closes the inspector in the active layout. */
function setStructureOpen(open: boolean): void {
  // An inspector that opens must be on the page.
  if (open) setPanelsHidden(false, false);
  if (compactLayout()) dom.structure.classList.toggle("mobile-open", open);
  else {
    dom.structure.classList.toggle("dock-closed", !open);
    if (state.project) savePanelPreference("dock", open ? "open" : "closed");
  }
  dom.dockToggle.setAttribute("aria-expanded", String(structureOpen()));
}

/** Whether the floating panels are hidden to show only the canvas. */
function panelsHidden(): boolean {
  return dom.workspace.classList.contains("panels-hidden");
}

/** The person hides or shows the panels, and goes on with the page or in another place. */
function togglePanels(): void {
  leaveButton();
  setPanelsHidden(!panelsHidden());
}

/** Hides or shows the rail, the drawer, the inspector and the contextual pill. */
function setPanelsHidden(hidden: boolean, announce = true): void {
  if (hidden === panelsHidden()) return;
  // With no project on the page, the button that shows the panels again is
  // not there. The panels stay.
  if (hidden && dom.canvas.hidden) return;
  // A hidden panel cannot keep the keyboard.
  const focused = document.activeElement;
  const templateTools = dom.templatesPanel;
  const inPanel = focused instanceof HTMLElement
    && [dom.addPanel, dom.structure, dom.inspector, document.getElementById("selection-tools-root"), dom.selectTool.closest(".toolrail"), dom.positionPopover, templateTools]
      .some((panel) => panel?.contains(focused));
  dom.workspace.classList.toggle("panels-hidden", hidden);
  if (state.project) savePanelPreference("panels", hidden ? "hidden" : "shown");
  setCanvasPanelsHidden(hidden);
  if (hidden) {
    // These two are not in the workspace, so they would stay on the screen.
    togglePositionPopover(false);
    if (templateTools.classList.contains("open")) {
      templates.setOpen(false);
      dom.openTemplates.hidden = false;
    }
    if (inPanel) {
      const target = !dom.canvas.hidden ? dom.canvas
        : dom.panelsToggle.getClientRects().length > 0 ? dom.panelsToggle : dom.home;
      target.focus();
    }
  }
  if (announce) {
    say(hidden
      ? translate("panels.hiddenStatus", { keys: shortcutHint("panels.toggle") })
      : translate("panels.shownStatus"));
  }
}

/** The control that opened the drawer. `Escape` gives the focus back to it. */
let drawerOpener: HTMLElement | null = null;

function showAddSection(id = "add-text-section", active = dom.addText): void {
  // A drawer that opens must be on the page.
  setPanelsHidden(false, false);
  openAddSection = id;
  if (state.project && !compactLayout()) savePanelPreference("drawer", id);
  fontsPanel.setVisible(id === "add-fonts-section");
  // The opener is the button that has the keyboard. With no such button, it
  // is the rail tool of the section.
  const focused = document.activeElement;
  if (focused instanceof HTMLButtonElement && !dom.addPanel.contains(focused)) drawerOpener = focused;
  else if (dom.addPanel.classList.contains("collapsed") || !drawerOpener) drawerOpener = active;
  dom.addPanel.classList.remove("collapsed");
  if (compactLayout()) setStructureOpen(false);
  const panelKey = addSections.find(([sectionId]) => sectionId === id)?.[1] ?? "toolbar.textButton";
  dom.addPanelTitle.dataset["i18n"] = panelKey;
  dom.addPanelTitle.textContent = translate(panelKey);
  for (const [sectionId] of addSections) {
    const section = document.getElementById(sectionId);
    if (section) section.hidden = sectionId !== id;
  }
  setTemplateContent(id === "add-template-section");
  dom.addPanel.scrollTop = 0;
  activateEditorTool(active);
}

function setTemplateContent(open = true): void {
  const visible = open && templates.isVisible();
  templates.setOpen(visible);
  dom.openTemplates.hidden = visible;
}

function closeAddPanel(): void {
  if (state.project && !compactLayout()) savePanelPreference("drawer", "closed");
  fontsPanel.setVisible(false);
  dom.addPanel.classList.add("collapsed");
  activateEditorTool(dom.selectTool);
}

/** Closes the drawer from the keyboard and gives the focus back to its opener. */
function closeAddPanelFromKeyboard(): void {
  const opener = drawerOpener;
  closeAddPanel();
  drawerOpener = null;
  if (opener && opener.isConnected && opener.getClientRects().length > 0) opener.focus();
  else if (!dom.canvas.hidden) dom.canvas.focus();
}

dom.addPanelClose.addEventListener("click", closeAddPanel);
dom.addText.addEventListener("click", () => showAddSection("add-text-section", dom.addText));
dom.addShape.addEventListener("click", () => showAddSection("add-shape-section", dom.addShape));
dom.addImage.addEventListener("click", () => showAddSection("add-upload-section", dom.addImage));
dom.templatesToggle.addEventListener("click", () => showAddSection("add-template-section", dom.templatesToggle));
dom.addFonts.addEventListener("click", () => void guard("fonts", () => openFontManager(), "read"));

/**
 * Shows the font manager, with the store as it is right now.
 *
 * `focusInstall` is for the one caller that arrives here because something
 * else could not be done: the button it needs is then the thing under the
 * keyboard, rather than a panel it has to go looking through.
 */
async function openFontManager(focusInstall = false): Promise<void> {
  showAddSection("add-fonts-section", dom.addFonts);
  await fontsPanel.reload();
  if (focusInstall) fontsPanel.focusInstall();
}

type TextPreset = "plain" | "heading" | "subheading" | "body" | "caption";

/**
 * The installed family of the mono caption: the first family of the mono
 * pack that is in the font store. With no such family, the caption uses the
 * default family, as each other preset does.
 */
async function monoFamily(families: readonly string[]): Promise<string | undefined> {
  try {
    const mono = (await api.fontCatalogue()).packs["mono"] ?? [];
    return mono.find((name) => families.includes(name));
  } catch {
    return undefined;
  }
}

/** Says that there is no font for a text layer. */
class NoFonts extends Error {}

async function createTextPreset(preset: TextPreset): Promise<void> {
  const target = shownTarget();
  if (!target) return;
  const button = buttonUse();
  await queueEdit(`add ${preset}`, startEdit(target, []), (on, doc) => writeTextPreset(preset, on, doc), {
    done: ({ created }) => {
      const presetKey = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[preset] as MessageKey;
      say(translate("editor.addedText", { preset: translate(presetKey) }));
      // The editor opens only for the new text. The person can have selected
      // another layer while the new text was on its way.
      const [added] = created ?? [];
      if (added && state.selection.join() === added) beginInlineTextEdit(added, button);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (error) => {
      if (error instanceof NoFonts) void openFontManager(true).catch((failure: unknown) => report("fonts", failure));
    },
  });
}

async function writeTextPreset(preset: TextPreset, target: EditTarget, doc: Document): Promise<WriteResult> {
  const families = await api.fonts();
  const family = (preset === "caption" ? await monoFamily(families) : undefined) ?? families[0];
  if (!family) throw new NoFonts();
  const settings = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 },
    caption: { text: "Add a caption", fontSize: 16, width: 360, height: 40 },
  }[preset];
  const transform = {
    x: Math.round((doc.canvas.width - settings.width) / 2),
    y: Math.round((doc.canvas.height - settings.height) / 2),
    width: settings.width,
    height: settings.height,
  };
  return api.applyOperation(
    target.project,
    pageOf(target),
    {
      op: "create",
      position: { at: "root" },
      transform,
      type: "text",
      text: settings.text,
      fontFamily: family,
      fontSize: settings.fontSize,
      lineHeight: 1.15,
      color: "#101820",
    } as Operation,
    api.versionOf(doc), false, api.revisionOf(doc),
  );
}

/**
 * Adds one primitive, in one operation.
 *
 * The box is picked exactly as the text presets pick theirs — a fixed size,
 * centred on the canvas — so a shape arrives where a person is already
 * looking. The line's box is 24 units tall although the segment it draws is
 * 2: the geometry runs across the box's middle and its height is layout only
 * (design §1), so a taller box costs the picture nothing and leaves the
 * selection handles far enough apart to grab.
 */
async function createShape(kind: "rect" | "ellipse" | "line", target: EditTarget, doc: Document): Promise<WriteResult> {
  const settings = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 },
  }[kind];
  const transform = {
    x: Math.round((doc.canvas.width - settings.width) / 2),
    y: Math.round((doc.canvas.height - settings.height) / 2),
    width: settings.width,
    height: settings.height,
  };
  // A line has no interior, so it is given a stroke and no fill; a rect and
  // an ellipse are the other way round. Nothing here is a partial shape: the
  // one create carries the geometry and its paint together.
  const paint = kind === "line"
    ? { stroke: { color: SHAPE_STROKE_COLOUR, width: SHAPE_STROKE_WIDTH } }
    : { fill: SHAPE_FILL_COLOUR };
  const shape = kind === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind };
  return api.applyOperation(
    target.project,
    pageOf(target),
    {
      op: "create",
      position: { at: "root" },
      transform,
      type: "shape",
      shape,
      ...paint,
    } as Operation,
    api.versionOf(doc), false, api.revisionOf(doc),
  );
}

/**
 * Adds one path layer, in one create.
 *
 * The `d` is validated by the engine at operation time, so a refusal here is
 * the grammar's own message — which command, which byte — reported through
 * the queue, and nothing is created when it fires. The box is the same fixed,
 * centred box the primitives use: the path sits in its box, scaled by it.
 */
async function createPath(d: string, target: EditTarget, doc: Document): Promise<WriteResult> {
  const width = 320;
  const height = 240;
  const transform = {
    x: Math.round((doc.canvas.width - width) / 2),
    y: Math.round((doc.canvas.height - height) / 2),
    width,
    height,
  };
  return api.applyOperation(
    target.project,
    pageOf(target),
    {
      op: "create",
      position: { at: "root" },
      transform,
      type: "shape",
      shape: { kind: "path", d },
      fill: SHAPE_FILL_COLOUR,
    } as Operation,
    api.versionOf(doc), false, api.revisionOf(doc),
  );
}

dom.addPanel.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const button = target.closest<HTMLButtonElement>("[data-text-preset]");
  const preset = button?.dataset["textPreset"] as TextPreset | undefined;
  const pageTarget = shownTarget();
  if (preset) void createTextPreset(preset);
  const shape = target.closest<HTMLButtonElement>("[data-shape]")?.dataset["shape"];
  if (shape === "rect" || shape === "ellipse" || shape === "line") {
    const shapeKey = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[shape] as MessageKey;
    void guardEdit(`add ${shape}`, (on, doc) => createShape(shape, on, doc), pageTarget,
      () => say(translate("editor.addedShape", { kind: translate(shapeKey) })));
  }
  // A path needs its `d` from the person, so a small form asks for it; the
  // engine validates it when the create is applied.
  if (shape === "path" && pageTarget) {
    requestName("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (d) => {
      void guardEdit("add path", (on, doc) => createPath(d, on, doc), pageTarget, () => say(translate("editor.addedPath")));
    });
  }
});

dom.undo.addEventListener("click", () => startStep("undo"));
dom.redo.addEventListener("click", () => startStep("redo"));

// The second click of a double click is not a second Group or Delete, and not
// an answer to a question that appeared under the pointer. It is also not a
// click for another button that took the place of the first one.
let clickedOnce = false;
window.addEventListener("click", (event) => {
  const once = event.target instanceof Element && event.target.closest("[data-once]") !== null;
  if (event.detail <= 1) clickedOnce = once;
  else if (once || clickedOnce) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

/**
 * Undo or redo, for the step that the person knows. When another client changed
 * the project, nothing is done at first: Studio shows the step and asks.
 */
function startStep(direction: Direction): void {
  if (stepQuestion.isOpen() || !state.project) return;
  const questions = stepQuestion.count();
  // An undo that waits is what a redo after it takes, and the opposite.
  const last = [...waitingSteps].filter((step) => step.project === state.project).at(-1);
  const at = { before: queue.lastWrite, opposite: last && last.direction !== direction ? last : null, trail: queue.trail(state.project) };
  const own = newPress(state.project, direction);
  waitingSteps.add(own);
  drawUndoState();
  void guardProject(direction, async (project) => {
    if (!goesOn(own, at, stepQuestion.count() !== questions)) {
      sayNothingDone(direction, !own.asked);
      return;
    }
    await takeKnownStep(project, direction);
    own.done = stepQuestion.count() === questions;
    own.asked = !own.done;
  }, true, { direction }).finally(() => {
    waitingSteps.delete(own);
    drawUndoState();
  });
}

async function takeKnownStep(project: string, direction: Direction): Promise<void> {
  const ledger = stepLedgers.get(project);
  // The second round is for own work whose answer got lost.
  for (let round = 0; round < 2; round++) {
    const next = ledger?.next(direction);
    if (next && "take" in next) {
      try {
        return await takeStep(project, direction, next.take);
      } catch (error) {
        if (!stepIsAnother(error)) throw error;
      }
    }
    const list = await readSteps(project);
    if (!ledger?.find(list)) return askStep(project, direction, list);
  }
  askStep(project, direction, await readSteps(project));
}

function stepIsAnother(error: unknown): boolean {
  return error instanceof api.ApiError && error.code === "historyStepChanged";
}

/** What undo and redo would take now. */
async function readSteps(project: string): Promise<api.PageList> {
  // The answer of this read, and not a list that another read brought before.
  const list = await api.listSteps(project);
  if (!list || list.undoStep === undefined) throw new api.ApiError("editorTooOld", "no steps", null);
  return list;
}

/** Shows the step that is next, and takes exactly this one after a yes. */
function askStep(project: string, direction: Direction, list: api.PageList, changed = false): void {
  if (state.project !== project) return;
  const step = direction === "undo" ? list.undoStep : list.redoStep;
  if (!step) {
    stepLedgers.get(project)?.none(direction);
    sayResult(translate(direction === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const index = list.pages.findIndex((page) => page.pageId === step.pageId);
  layoutGuides.close();
  stepQuestion.ask({
    direction, project, changed, transaction: step.transaction,
    text: () => ({
      change: stepLabel(step),
      page: step.pageId === undefined ? translate("steps.pageList")
        : index < 0 ? translate("steps.otherPage") : translate("pages.pageName", { index: index + 1 }),
      by: stepLedgers.get(project)?.isOwn(step.transaction) ? translate("activity.you") : stepActor(step),
    }),
    confirm: () => void guardProject(direction, async (shown) => {
      // The answer is for the project that the person sees.
      if (shown !== project) return;
      try {
        await takeStep(project, direction, step.transaction);
      } catch (error) {
        if (!stepIsAnother(error)) throw error;
        askStep(project, direction, await readSteps(project), true);
      }
    }, true, { direction, named: true }),
  });
  // The page can show what the other client made while the person decides.
  void guard("follow", () => refresh(), "background");
}

/**
 * Undoes or redoes one step of the project and shows the page it changed, so
 * the person sees what changed. A step of the page list has no version of its
 * own: the server answers with the version of the root page.
 */
async function takeStep(
  project: string,
  direction: Direction,
  transaction: string,
): Promise<void> {
  // Read before the request: the event of the step can bring the new list first.
  const before = visiblePageIds();
  const shown = shownPage();
  const from = state.document && answerOf(state.document);
  const result = await api.takeStep(project, direction, transaction);
  await syncPages(project);
  if (state.project !== project) return;
  const root = pageLists.get(project)?.root;
  const step = root && shown ? pageAfterStep(root, before, visiblePageIds(), shown, result.pageId ?? null) : null;
  if (step?.list) {
    movePageBases(project, before, visiblePageIds());
    await refresh(step.page);
    sayResult(translate(direction === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  sayResult(translate(direction === "undo" ? "status.undoDone" : "status.redoDone", { version: result.version }));
  if (step && step.page !== shown) await showPage(step.page, sayResult);
  else {
    // Another version says that the step was not the one after this page.
    const next = from && result.version === api.versionOf(from) + (direction === "undo" ? -1 : 1);
    await refreshAfter(next ? from : null, result, () => refresh());
  }
}

dom.exportButton.addEventListener("click", () => exporter.open());

setAssetUploadHandler((file, chosenFor) => addAssetFile(file,
  file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  undefined, chosenFor ? chosenFor as EditTarget : undefined), shownTarget);
setAssetInsertHandler(insertProjectAsset);

/**
 * Adds a layer that draws an asset the project already holds.
 *
 * It is the second step of an upload, alone: one create, at the size of the
 * picture, in the middle of the canvas. No file is copied.
 */
function insertProjectAsset(asset: api.Asset): void {
  void guardEdit("add asset", (on, doc) => createAssetLayer(on, doc, asset, api.revisionOf(doc)), undefined,
    (result) => say(translate("uploads.addedVersion", { name: assetLabel(asset), version: result.version })));
}

/** Adds the layer that draws an asset. An upload just before it gives the page a new revision. */
function createAssetLayer(target: EditTarget, doc: Document, asset: api.Asset, revision: string | null,
  svg = asset.mediaType === "image/svg+xml", point?: { x: number; y: number }): Promise<WriteResult> {
  // The importer recorded the file's own dimensions, so the layer arrives at
  // the picture's shape rather than at a fixed box that squashed it.
  const { width, height } = placedAssetSize(asset, doc.canvas);
  const transform = {
    x: Math.round(point?.x ?? (doc.canvas.width - width) / 2),
    y: Math.round(point?.y ?? (doc.canvas.height - height) / 2),
    width,
    height,
  };
  return api.applyOperation(target.project, pageOf(target), {
    op: "create", position: { at: "root" }, transform, asset: asset.id, ...(svg ? { type: "svg" } : { type: "image", fit: "contain" }),
  } as Operation, api.versionOf(doc), false, revision);
}

/**
 * Copies a file into the project of an edit. The page must have had the content
 * of the edit until the import. Answers its revision for the next step.
 */
async function uploadFor(target: EditTarget, doc: Document, file: File): Promise<{ asset: api.Asset; revision: string }> {
  const { asset, version, previousRevision, revision } = await api.uploadAsset(target.project, pageOf(target), file);
  if (!previousRevision || !revision) throw new api.ApiError("editorTooOld", "no revision", null);
  if (version !== api.versionOf(doc) || previousRevision !== api.revisionOf(doc)) throw new api.ApiError("versionConflict", "edit not made", null);
  return { asset, revision };
}

/**
 * Queues the edit of a dialog and gives its refusal back to the dialog, so
 * that the person can correct the spec without starting again.
 */
function editForDialog(what: string, target: EditTarget, opened: Basis | null, write: EditAttempt, done: (result: WriteResult) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    // The dialog changes a layer: it must be the one that the dialog showed.
    // It shows what it opened with, so after another change only a new dialog helps.
    const outdated = (): boolean => Boolean(opened && state.document && targetIsShown(target) && !basisHolds(opened, answerOf(state.document)));
    let edit = opened ? null : startEdit(target, []);
    if (opened && !actOn(opened, () => { edit = startEdit(target, []); })) return reject(new Error(translate(outdated() ? "status.dialogOld" : state.project === target.project ? "status.editNotSentPage" : "status.editNotSent")));
    void queueEdit(what, edit!, write, {
      done,
      silent: true,
      onRefusal: (error) => reject(new Error(outdated() ? translate("status.dialogOld") : error instanceof api.ApiError
        // A malformed spec gets the parser's own words: the generic
        // message would not say which field to correct.
        ? (error.code === "malformedRequest" ? error.message : apiErrorMessage(error))
        : error instanceof api.ConnectionError ? connectionMessage(error) : String(error))),
    }).then((saved) => { if (saved) resolve(); });
  });
}

el<HTMLButtonElement>("open-generated").addEventListener("click", () => {
  const target = shownTarget();
  if (!target) {
    say(translate("generated.needsProject"), "error");
    return;
  }
  // At the generated size, in the middle of the canvas, in one transaction.
  generatedDialog.insert((source) => editForDialog("insert generated layer", target, null, async (on, doc) => {
    const result = await api.addGeneratedLayer(on.project, pageOf(on), source, api.versionOf(doc), api.revisionOf(doc));
    return { ...result, created: [result.layer] };
  }, (result) => say(translate("generated.addedVersion", { version: result.version }))));
});

function addAssetFile(
  file: File,
  preferredType: "image" | "svg",
  point?: { x: number; y: number },
  target = shownTarget(),
): void {
  if (!file) return;

  // Two steps, because importing a file and adding a layer are different
  // things: the import copies bytes into the project and is not undoable,
  // and the layer that draws them is an ordinary operation that is.
  void guardEdit(preferredType === "svg" ? "add vector" : "add image", async (on, doc) => {
    dom.uploadFeedback.textContent = translate("uploads.uploading", { name: file.name });
    const { asset, revision } = await uploadFor(on, doc, file);
    return createAssetLayer(on, doc, asset, revision, asset.mediaType === "image/svg+xml" || preferredType === "svg", point);
  }, target, (result) => {
    say(translate("uploads.addedVersion", { name: file.name, version: result.version }));
  }).then((saved) => {
    dom.uploadFeedback.textContent = translate(saved ? "uploads.added" : "uploads.failed", { name: file.name });
  });
}

for (const type of ["dragenter", "dragover"] as const) {
  dom.stageViewport.addEventListener(type, (event) => event.preventDefault());
}
dom.stageViewport.addEventListener("drop", (event) => {
  event.preventDefault();
  const file = event.dataTransfer?.files[0];
  if (!file || !state.document) return;
  const rect = dom.canvas.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
    addAssetFile(file, file.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const point = {
    x: ((event.clientX - rect.left) / rect.width) * state.document.canvas.width - 150,
    y: ((event.clientY - rect.top) / rect.height) * state.document.canvas.height - 100,
  };
  addAssetFile(file, file.type === "image/svg+xml" ? "svg" : "image", point);
});

/**
 * Shows the row of a layer in the list, and opens its name field. Both are
 * drawn now, so no key and no press can come before the field has the keyboard.
 */
function renameLayer(id: string): void {
  const button = buttonUse();
  if (compactLayout()) closeAddPanel();
  setStructureOpen(true);
  // The search of the list can hide the layer.
  if (!document.querySelector(`#layers .layer[data-id="${CSS.escape(id)}"]`)) layerQuery = "";
  openFor("rename", [id]);
  layerRename = { id };
  showDock("layers", true);
  if (document.activeElement?.matches(".layer-rename")) leaveButton(button);
}

function showDock(view: DockView, now = false): void {
  activeDock = view;
  if (state.project) savePanelPreference("view", view);
  drawLayers(now);
}

dom.historyShortcut.addEventListener("click", () => showDock("history"));
dom.dockToggle.addEventListener("click", () => {
  const open = !structureOpen();
  setStructureOpen(open);
  if (open) {
    // On a narrow window the sheet and the drawer use the same place.
    if (compactLayout()) closeAddPanel();
    dom.layersTab.focus();
  }
});
dom.selectTool.addEventListener("click", () => {
  if (!state.document) return;
  closeAddPanel();
  templates.setOpen(false);
  if (compactLayout()) setStructureOpen(false);
  dom.canvas.focus();
});

dom.positionClose.addEventListener("click", () => togglePositionPopover(false));
dom.positionPopover.addEventListener("click", (event) => {
  const opened = openedFor.get("popover");
  if (!opened || !(event.target as HTMLElement).closest("[data-canvas-anchor], [data-layout]")) return;
  if (!actOn(opened, () => placeFromPopover(event))) renderPositionFields(selectedLayers());
});

function placeFromPopover(event: MouseEvent): void {
  const button = (event.target as HTMLElement).closest(
    "[data-canvas-anchor], [data-layout]",
  ) as HTMLButtonElement | null;
  const anchor = button?.dataset["canvasAnchor"];
  if (anchor && !button.disabled && chosenIds().length > 0 && state.document) {
    const geometry = selectionGeometry();
    const bounds = visualCollectiveBounds(geometry);
    if (!bounds) return;
    const anchors: Record<
      string,
      {
        horizontal: "left" | "center" | "right";
        vertical: "top" | "middle" | "bottom";
      }
    > = {
      "top-left": { horizontal: "left", vertical: "top" },
      "top-center": { horizontal: "center", vertical: "top" },
      "top-right": { horizontal: "right", vertical: "top" },
      "middle-left": { horizontal: "left", vertical: "middle" },
      center: { horizontal: "center", vertical: "middle" },
      "middle-right": { horizontal: "right", vertical: "middle" },
      "bottom-left": { horizontal: "left", vertical: "bottom" },
      "bottom-center": { horizontal: "center", vertical: "bottom" },
      "bottom-right": { horizontal: "right", vertical: "bottom" },
    };
    const target = anchors[anchor];
    if (!target) return;
    const operations: Operation[] = [];
    const targetX = target.horizontal === "left"
      ? 0
      : target.horizontal === "right"
        ? state.document.canvas.width - bounds.width
        : (state.document.canvas.width - bounds.width) / 2;
    const targetY = target.vertical === "top"
      ? 0
      : target.vertical === "bottom"
        ? state.document.canvas.height - bounds.height
        : (state.document.canvas.height - bounds.height) / 2;
    for (const layer of selectedLayers()) {
      operations.push({ op: "move", id: layer.id, dx: targetX - bounds.x, dy: targetY - bounds.y } as Operation);
    }
    togglePositionPopover(false);
    void sendSequence(`place layer ${button.title.toLowerCase()}`, operations);
    return;
  }
  const action = button?.dataset["layout"];
  if (!action || button.disabled || chosenIds().length === 0) return;
  const ids = [...chosenIds()];
  let operation: Operation | null = null;
  switch (action) {
    case "center-horizontal":
      operation = { op: "centerOnCanvas", ids, axis: "horizontal" } as Operation;
      break;
    case "center-vertical":
      operation = { op: "centerOnCanvas", ids, axis: "vertical" } as Operation;
      break;
    case "align-left":
      operation = { op: "align", ids, edge: "left" } as Operation;
      break;
    case "align-center-horizontal":
      operation = { op: "align", ids, edge: "centerHorizontal" } as Operation;
      break;
    case "align-right":
      operation = { op: "align", ids, edge: "right" } as Operation;
      break;
    case "align-top":
      operation = { op: "align", ids, edge: "top" } as Operation;
      break;
    case "align-center-vertical":
      operation = { op: "align", ids, edge: "centerVertical" } as Operation;
      break;
    case "align-bottom":
      operation = { op: "align", ids, edge: "bottom" } as Operation;
      break;
    case "distribute-horizontal":
      operation = { op: "distribute", ids, axis: "horizontal" } as Operation;
      break;
    case "distribute-vertical":
      operation = { op: "distribute", ids, axis: "vertical" } as Operation;
      break;
  }
  if (operation) {
    togglePositionPopover(false);
    void send("arrange layers", operation);
  }
}

document.addEventListener("pointerdown", (event) => {
  const target = event.target as Node;
  if (positionPopoverIsOpen() && !dom.positionPopover.contains(target) && !dom.inspector.contains(target)) {
    togglePositionPopover(false);
  }
  if (contextMenuController.isOpen() && !dom.contextMenu.contains(target)) contextMenuController.close();
});

dom.openTemplates.addEventListener("click", () => {
  if (!templates.isVisible()) {
    say(translate("editor.noSlotsHint"));
    closeAddPanel();
    showDock("properties");
    setStructureOpen(true);
    return;
  }
  setTemplateContent(true);
  dom.templatesPanel.scrollIntoView({ block: "nearest" });
});

dom.templatesClose.addEventListener("click", () => setTemplateContent(false));

dom.zoomOut.addEventListener("click", () => setZoom(currentZoomScale() / 1.2));
dom.zoomIn.addEventListener("click", () => setZoom(currentZoomScale() * 1.2));
dom.zoomValue.addEventListener("click", () => setZoom(null));
dom.zoom100.addEventListener("click", () => setZoom(1));
dom.zoomFit.addEventListener("click", () => setZoom(null));
dom.panelsToggle.addEventListener("click", togglePanels);
// The canvas settings are in the Properties view while no layer is selected.
dom.editCanvas.addEventListener("click", () => {
  contextMenuController.close();
  state.selection = [];
  drawLayers();
  drawOverlay();
  drawInspector();
  showDock("properties");
  setPanelsHidden(false, false);
  setStructureOpen(true);
});
function stageWheel(event: WheelEvent): void {
  if (!(event.ctrlKey || event.metaKey)) return;
  event.preventDefault();
  // A layer drag and a marquee measure from where they began.
  if (state.drag || guideGesture.active || dom.overlay.querySelector(".selection-marquee")) return;
  const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE
    ? event.deltaY * 16
    : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
      ? event.deltaY * dom.stageViewport.clientHeight
      : event.deltaY;
  const factor = Math.exp((-delta * Math.log(1.1)) / 100);
  zoomGesture(factor, event.clientX, event.clientY);
}
dom.stageViewport.addEventListener("wheel", stageWheel, { passive: false });
// A ruler covers a part of the stage. The wheel does there what it does beside it.
el("rulers").addEventListener("wheel", (event) => {
  if (event.ctrlKey || event.metaKey) stageWheel(event);
  else {
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? dom.stageViewport.clientHeight : 1;
    const [x, y] = event.shiftKey && event.deltaX === 0 ? [event.deltaY, 0] : [event.deltaX, event.deltaY];
    dom.stageViewport.scrollBy(x * unit, y * unit);
  }
}, { passive: false });
// A scroll this code did not make — the scroll bars, the wheel — moves the
// canvas too: the tab remembers it, and the sharp region follows.
dom.stageViewport.addEventListener("scroll", () => {
  if (!state.document || dom.canvas.hidden || !notePan()) return;
  // A gesture that runs measured the layout before this scroll.
  if (cameraGesture) cameraGesture.stale = true;
  touchView();
  if (!cameraGesture) lookAtStack(true);
}, { passive: true });
function syncResponsivePanels(): void {
  dom.structure.classList.remove("mobile-open");
  if (compactLayout()) {
    fontsPanel.setVisible(false);
    dom.addPanel.classList.add("collapsed");
  }
  dom.dockToggle.setAttribute("aria-expanded", String(structureOpen()));
}

// A panel that opens or closes changes the free area of the stage. At Fit the
// canvas fits again. At a zoom the person chose, the canvas stays in place.
const panelObserver = new MutationObserver(viewportResized);
for (const panel of [dom.workspace, dom.addPanel, dom.structure]) {
  panelObserver.observe(panel, { attributes: true, attributeFilter: ["class"] });
}
// A floating notice takes its height from the top of the free area.
const noticeStack = dom.statusChromeRoot.querySelector<HTMLElement>(".notice-stack");
if (noticeStack) {
  new ResizeObserver(() => {
    const height = noticeStack.offsetHeight;
    dom.workspace.style.setProperty("--notice-height", `${height}px`);
    dom.workspace.toggleAttribute("data-notice", height > 0);
    viewportResized();
  }).observe(noticeStack);
}

window.addEventListener("resize", () => {
  viewportResized();
  syncResponsivePanels();
});
const stageResizeObserver = new ResizeObserver(viewportResized);
stageResizeObserver.observe(dom.stageViewport);
syncResponsivePanels();

let spacePressed = false;
let finishActivePan: (() => void) | null = null;
/** Whether the last input was a key. A pointer press ends it. */
let keyboardInput = false;
/** Whether the element that has the focus got it while keys were in use. */
let focusFromKeyboard = false;
/** Where the mouse pointer is, while it is over the stage viewport. */
let stagePointer: { x: number; y: number } | null = null;
// Registered in the capture phase, so they run before every other handler:
// the focus an action moves is judged by the input that came before it.
window.addEventListener("keydown", (event) => {
  if (!["Shift", "Control", "Alt", "Meta"].includes(event.key)) keyboardInput = true;
}, { capture: true });
window.addEventListener("pointerdown", () => { keyboardInput = false; }, { capture: true });
window.addEventListener("focusin", () => { focusFromKeyboard = keyboardInput; }, { capture: true });
dom.stageViewport.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "touch") stagePointer = { x: event.clientX, y: event.clientY };
}, { passive: true });
dom.stageViewport.addEventListener("pointerleave", () => { stagePointer = null; });
// The canvas shows no focus ring for a focus a pointer gave it.
dom.canvas.addEventListener("blur", () => { delete dom.canvas.dataset["pointerFocus"]; });

/** Whether the mouse pointer is over the stage, with nothing in front of it. */
function pointerOverStage(): boolean {
  if (!stagePointer) return false;
  const under = document.elementFromPoint(stagePointer.x, stagePointer.y);
  return under !== null && dom.stageViewport.contains(under);
}

/**
 * A pointer went down on the stage: the canvas gets the keyboard.
 *
 * The handlers on the canvas cancel `pointerdown`, so the browser moves no
 * focus for a press there. Without this the focus stays on the last clicked
 * button, and Space, Delete and the arrow keys go to that button. Called in
 * the capture phase, before those handlers: a field that loses the focus
 * commits its value while the selection is still the one it belongs to.
 */
function focusCanvasFromPointer(event: PointerEvent): void {
  if (event.pointerType !== "touch") stagePointer = { x: event.clientX, y: event.clientY };
  if (!state.document || dom.canvas.hidden) return;
  // A press inside the text editor on the canvas, or another field, is typing.
  if (typingInAField(event.target)) return;
  dom.canvas.dataset["pointerFocus"] = "";
  if (document.activeElement !== dom.canvas) dom.canvas.focus({ preventScroll: true });
}

window.addEventListener("keyup", (event) => {
  if (dragKeyEvent(event)) return;
  if (event.code === "Space") {
    // The key was the pan key: it must not also activate a button on release.
    if (spacePressed) event.preventDefault();
    spacePressed = false;
    dom.stageViewport.classList.remove("pan-ready");
  }
});
window.addEventListener("blur", () => {
  spacePressed = false;
  dom.stageViewport.classList.remove("pan-ready");
  finishActivePan?.();
});
dom.stageViewport.addEventListener("pointerdown", (event) => {
  focusCanvasFromPointer(event);
  if (event.button !== 1 && !(spacePressed && event.button === 0)) {
    // Every other pointer action starts on the settled layout.
    settleCamera();
    return;
  }
  event.preventDefault();
  event.stopPropagation();
  finishActivePan?.();
  // The press is for the page, also when it starts on a button beside a page.
  leaveButton();
  let last = { x: event.clientX, y: event.clientY };
  dom.stageViewport.classList.add("panning");
  const move = (next: PointerEvent): void => {
    if (next.pointerId !== event.pointerId) return;
    panBy(next.clientX - last.x, next.clientY - last.y);
    last = { x: next.clientX, y: next.clientY };
  };
  const finish = (): void => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", finishPointer);
    window.removeEventListener("pointercancel", finishPointer);
    window.removeEventListener("blur", finish);
    dom.stageViewport.classList.remove("panning");
    if (finishActivePan === finish) finishActivePan = null;
    // The pan becomes the scroll position at once; the sharp region follows
    // when the view has been still for a moment.
    if (cameraGesture) {
      settleCamera();
      touchView();
    }
  };
  const finishPointer = (next: PointerEvent): void => {
    if (next.pointerId !== event.pointerId) return;
    finish();
    // Space and drag uses the main button, so a click follows the release. It
    // belongs to the pan: it must not open the page under the pointer.
    if (event.button !== 0 || next.type !== "pointerup") return;
    const swallow = (click: MouseEvent): void => {
      click.preventDefault();
      click.stopPropagation();
    };
    const end = studioActs();
    window.addEventListener("click", swallow, { capture: true, once: true });
    window.setTimeout(() => { window.removeEventListener("click", swallow, { capture: true }); end(); }, 0);
  };
  finishActivePan = finish;
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", finishPointer);
  window.addEventListener("pointercancel", finishPointer);
  window.addEventListener("blur", finish, { once: true });
}, { capture: true });

const cancelStageSelection = trackStageSelection(dom.stage, dom.overlay,
  () => Boolean(state.document && !state.drag && !pendingResize && !guideGesture.active && !state.editingText &&
    !spacePressed && !finishActivePan && !contextMenuController.isOpen() && !positionPopoverIsOpen()),
  (ids, additive) => {
    if (!ids.length && !state.selection.length) return;
    state.selection = additive ? [...new Set([...state.selection, ...ids])] : ids;
    drawLayers();
    drawInspector();
    drawOverlay();
  });

/** The controls that Space activates when they have the focus. */
const SPACE_CONTROLS = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]';
/**
 * A dialog, a popover, a menu or a list that has the keyboard while it is
 * open. An open one holds the focus, so the focused element says it is open.
 */
const KEYBOARD_OWNERS = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';

/**
 * Whether the page has the keyboard while an open dialog covers it. A key then
 * is not for the layers behind the dialog. This looks only at the present: a
 * control that has the focus keeps all its keys. A closed dialog can stay in
 * the document, so only a dialog that shows counts.
 */
function dialogOverPage(): boolean {
  if (document.activeElement && document.activeElement !== document.body) return false;
  return [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')]
    .some((dialog) => dialog.getClientRects().length > 0);
}

/**
 * Whether Space is the pan key now.
 *
 * It is while a person works on the canvas and does not type. A document is
 * open, and no dialog, menu or text editor has the keyboard. Then one of
 * these is true:
 *
 * - nothing has the focus, or the canvas has it;
 * - the focus came from a pointer, not from the keyboard, and the mouse
 *   pointer is over the stage. A button that was clicked keeps the focus,
 *   but the person has moved on to the canvas.
 *
 * A control the keyboard moved the focus to keeps Space: it activates the
 * control, wherever the mouse pointer rests. A field is never asked — the
 * caller returns before this for an input, a select or editable text.
 */
function canvasOwnsSpace(target: EventTarget | null): boolean {
  // With no canvas there is nothing to pan: Space belongs to the page.
  if (!state.document || dom.canvas.hidden) return false;
  if (state.editingText || settings.isOpen() || contextMenuController.isOpen()) return false;
  const element = target instanceof Element ? target : null;
  if (!element || element === document.body || element === document.documentElement) return true;
  if (typingInAField(element) || element.closest(KEYBOARD_OWNERS)) return false;
  if (element === dom.canvas) return true;
  if (!focusFromKeyboard && pointerOverStage()) return true;
  return dom.stageViewport.contains(element) && !element.closest(SPACE_CONTROLS);
}

/** Whether the keyboard belongs to a field rather than to the canvas. */
function typingInAField(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  if (!element) return false;
  return (
    element.tagName === "INPUT" ||
    element.tagName === "TEXTAREA" ||
    element.tagName === "SELECT" ||
    element.isContentEditable
  );
}

function showCommands(): void {
  if (state.drag || pendingResize || state.editingText || settings.isOpen() || palette.isOpen()) return;
  const commands: StudioCommand[] = [];
  const action = (key: MessageKey, icon: string, run: () => void, group: MessageKey = "commands.actions", keywords?: string, now?: boolean) => {
    const shortcut = SHORTCUTS.find((item) => item.label === key);
    commands.push({ id: key, label: translate(key), group: translate(group), icon, run, keywords, now,
      hint: shortcut ? shortcutHint(shortcut.id) : undefined });
  };
  action("projects.newButton", "ph-plus", () => clickFor(dom.newProject));
  action("settings.openButton", "ph-gear-six", () => clickFor(dom.settings));
  action("shortcuts.title", "ph-keyboard", palette.shortcuts);
  action("agents.dialogTitle", "ph-plugs-connected", () => clickFor(dom.agents));
  action("fonts.openTools", "ph-text-aa", () => { void guard("fonts", () => openFontManager(), "read"); });
  const doc = state.document;
  if (doc) {
    action("home.button", "ph-house", requestHome);
    action("export.openButton", "ph-export", () => clickFor(dom.exportButton));
    action("projects.reloadButton", "ph-arrows-clockwise", () => clickFor(dom.reload));
    if (!dom.undo.disabled) action("history.undo", "ph-arrow-counter-clockwise", () => clickFor(dom.undo));
    if (!dom.redo.disabled) action("history.redo", "ph-arrow-clockwise", () => clickFor(dom.redo));
    action("shortcuts.panelsToggle", "ph-sidebar", () => clickFor(dom.panelsToggle));
    // The English word too: many programs use it in each language.
    const guideWords = `guide ${translate("guides.section")}`;
    action("editor.canvasSizeBackground", "ph-frame-corners", () => clickFor(dom.editCanvas), undefined, guideWords);
    action("guides.add", "ph-line-segments", () => {
      clickFor(dom.editCanvas);
      const field = document.querySelector<HTMLInputElement>("#guide-new-position");
      field?.focus();
      field?.scrollIntoView({ block: "center" });
    }, undefined, guideWords);
    action("layouts.open", "ph-columns", layoutGuides.open, undefined, `${guideWords} grid columns layout ${translate("layouts.words")}`);
    for (const { name, label, icon } of OVERLAYS) {
      action(label, icon, () => toggleOverlay(name), "view.menu", name === "guides" ? guideWords : undefined);
    }
    for (const [view, key] of [["properties", "properties.tab"], ["layers", "layers.tab"],
      ["history", "history.tab"], ["activity", "activity.tab"]] as const) {
      action(key, "ph-sidebar-simple", () => {
        if (compactLayout()) closeAddPanel();
        setStructureOpen(true);
        showDock(view);
      });
    }
    for (const [, key, button] of addSections) {
      if (button !== dom.addFonts) action(key, "ph-plus", () => clickFor(button));
    }
    for (const item of selectionCommands(selectedLayers(), openFor("palette"))) {
      if (item.kind !== "item" || item.disabled) continue;
      // These two open a field, and the next key is for it.
      const now = item.key === "context.rename" || item.key === "context.editText";
      action(item.key, item.icon, item.run, "editor.selectionTools", undefined, now);
    }
    action("canvas.zoomFitButton", "ph-corners-out", () => clickFor(dom.zoomFit), "canvas.zoomLabel");
    for (const percent of [25, 50, 100, 200, 400, 800]) {
      commands.push({ id: `zoom-${percent}`, group: translate("canvas.zoomLabel"), label: `${percent}%`,
        icon: "ph-magnifying-glass", run: () => setZoom(percent / 100) });
    }
  }
  for (const entry of tabs.all) {
    commands.push({ id: `tab-${entry.id}`, group: translate("commands.open"), label: tabName(entry),
      icon: "ph-tabs", keywords: entry.id, run: () => { if (entry !== tabs.active) openFromQueue(entry.id); } });
  }
  for (const project of paletteProjects) {
    const label = project.name || project.id;
    if (!tabs.has(project.id)) commands.push({
      id: `project-${project.id}`, group: translate("projects.recentLabel"), label,
      keywords: project.id, icon: "ph-folder-open", run: () => openFromQueue(project.id),
    });
    if (project.isTemplate) commands.push({ id: `template-${project.id}`, group: translate("home.useTemplate"),
      label, keywords: project.id, icon: "ph-copy", run: () => duplicateProjectFlow(project.id, label) });
  }
  if (doc) {
    for (const [index, { layer }] of api.flatten(api.layersOf(doc)).entries()) {
      commands.push({ id: `layer-${layer.id}`, group: translate("layers.tab"), icon: "ph-stack",
        label: activityLayerName(layer, index), keywords: layer.type === "text" ? layer.text.slice(0, 160) : layer.type,
        run: () => { if (state.document?.id === doc.id) focusLayer(layer.id); } });
    }
  }
  const layer = selectedLayer();
  const apply = layer?.type === "text" && editableLayer(layer);
  const openedFont = openedFor.get("palette") ?? null;
  for (const family of fontStore.families) {
    commands.push({ id: `font-${family}`, group: translate(apply ? "commands.font" : "commands.browseFont"),
      label: family, icon: "ph-text-aa", run: () => {
        if (apply) {
          if (layer.fontFamily !== family) actOn(openedFont, () => void send("change font", { op: "update", id: layer.id, fontFamily: family } as Operation));
        } else {
          void guard("fonts", async () => {
            await openFontManager();
            const row = document.querySelector<HTMLElement>(`#font-list [data-family="${CSS.escape(family)}"]`);
            if (row) { row.tabIndex = -1; row.focus(); }
          }, "read");
        }
      } });
  }
  contextMenuController.close();
  togglePositionPopover(false);
  palette.open(commands);
}

el("command-palette").addEventListener("click", showCommands);
window.addEventListener("keydown", (event) => {
  if (palette.isOpen() || updates.busy() || event.isComposing || event.defaultPrevented) return;
  // Each key belongs to the settings while they are open, also the one that closes them.
  if (settings.ownedKey()) return;
  if (guideGesture.active) {
    // Escape ends the drag. No other key acts on a page with a drag in work.
    event.preventDefault();
    if (event.key === "Escape") guideGesture.cancel();
    return;
  }
  if (state.drag) {
    if (!dragKeyEvent(event)) event.preventDefault();
    return;
  }
  // Escape goes on: it closes the dialog.
  if (event.key !== "Escape" && dialogOverPage()) return;
  const matches = (id: ShortcutId) => shortcutScopes(id, event).length > 0;
  const inDialog = event.target instanceof Element && event.target.closest(KEYBOARD_OWNERS);
  if (!inDialog && !settings.isOpen() && !state.editingText && !state.drag && !pendingResize &&
      (matches("commands") || (matches("shortcuts") && !typingInAField(event.target)))) {
    event.preventDefault();
    if (matches("commands")) showCommands();
    else palette.shortcuts();
    return;
  }
  if (!state.project && event.key !== "Escape") return;
  // Mantine dialogs and menus own navigation, deletion and dismissal.
  if (inDialog && !settings.isOpen() && !contextMenuController.isOpen()) return;
  if (event.key === "Escape" && pendingResize) {
    event.preventDefault();
    cancelResizeGesture();
    return;
  }
  // The panel shortcut that always applies, also in a field.
  const panelScopes = shortcutScopes("panels.toggle", event);
  if (panelScopes.includes("global")) {
    event.preventDefault();
    togglePanels();
    return;
  }
  // Never steal a key from someone editing a value. A guide field or a field of
  // a panel without a text of its own has nothing to undo: there, the keys are
  // for the page.
  // A list, a switch and a choice have no text.
  const noText = event.target instanceof HTMLElement && event.target.matches("select, input[type=checkbox], input[type=radio]") &&
    panelHome(event.target, panels()) !== null && !event.target.closest("form, .slot-row");
  const sent = noText || (sendsItself(event.target) && event.target !== typingIn);
  const steps = (matches("undo") || matches("redo")) && event.target instanceof Element && (sent || event.target.matches("[data-untouched]"));
  if (event.key === "Escape" && sent && dom.structure.contains(event.target) && !dom.canvas.hidden) {
    // The person is done with the field: the arrow keys move the layer again.
    event.preventDefault();
    leaveButton();
    dom.canvas.focus({ preventScroll: true });
    return;
  }
  if (typingInAField(event.target) && !steps) return;
  // The control that had the keyboard is gone, but the person did not leave it.
  // The next key was for it, and must not delete or move a layer.
  if (keyboardOwner.isGone() && event.key !== "Escape" && !matches("undo") && !matches("redo")) return;
  // On the canvas, and with no text edit, Tab hides the panels. In every
  // other place Tab moves the focus: a resize handle or the rotation handle
  // that has the focus is not the canvas. The handles and the template tools
  // come after the canvas in the Tab order. While the template tools are
  // open, Tab on the canvas moves the focus to them.
  if (
    panelScopes.includes("canvas")
    && event.target === dom.canvas && !dom.canvas.hidden && !state.editingText
    && !settings.isOpen() && !contextMenuController.isOpen()
    && !dom.templatesPanel.classList.contains("open")
    && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))
  ) {
    event.preventDefault();
    togglePanels();
    return;
  }
  if (
    event.target instanceof Element &&
    event.target.closest("button[data-text-align]") &&
    (event.key === "Enter" || event.code === "Space")
  ) return;

  if (event.code === "Space") {
    // Space belongs to the focused control unless the canvas has the keyboard.
    if (!canvasOwnsSpace(event.target)) return;
    spacePressed = true;
    dom.stageViewport.classList.add("pan-ready");
    event.preventDefault();
    return;
  }
  if (matches("rulers")) {
    if (dom.canvas.hidden) return;
    event.preventDefault();
    toggleOverlay("rulers");
    return;
  }
  if (matches("undo") || matches("redo")) {
    event.preventDefault();
    clickFor(event.shiftKey ? dom.redo : dom.undo);
    return;
  }

  if (matches("copy")) {
    event.preventDefault();
    copySelection();
    return;
  }
  if (matches("cut")) {
    event.preventDefault();
    if (selectedLayers().every(editableLayer) && copySelection()) deleteSelection("cut layers");
    return;
  }
  if (matches("paste")) {
    event.preventDefault();
    pasteClipboard();
    return;
  }
  if (matches("duplicate")) {
    event.preventDefault();
    const layers = selectedLayers();
    if (layers.length && layers.every(editableLayer)) {
      void sendBatch("duplicate", layers.map((one) => ({ op: "duplicate", id: one.id } as Operation)));
    }
    return;
  }
  if (matches("group") || matches("ungroup")) {
    event.preventDefault();
    const layers = selectedLayers();
    if (event.shiftKey) {
      const group = layers.length === 1 && layers[0]?.type === "group" ? layers[0] : null;
      if (group) void send("ungroup", { op: "ungroup", id: group.id } as Operation);
    } else if (layers.length > 1 && layers.every(editableLayer)) {
      void send("group", { op: "group", ids: layers.map((one) => one.id) } as Operation);
    }
    return;
  }
  if (matches("context")) {
    event.preventDefault();
    const rect = dom.canvas.getBoundingClientRect();
    openContextMenu(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return;
  }
  if (event.key === "Escape") {
    if (contextMenuController.isOpen()) {
      contextMenuController.close();
      dom.canvas.focus();
      return;
    }
    // A open Settings modal closes first and alone: clearing the selection or
    // a popover behind it is not something closing a dialog should do.
    if (settings.isOpen()) {
      settings.close();
      return;
    }
    if (!dom.addPanel.classList.contains("collapsed") && !panelsHidden()) {
      event.preventDefault();
      closeAddPanelFromKeyboard();
      return;
    }
    state.selection = [];
    contextMenuController.close();
    togglePositionPopover(false);
    drawLayers();
    drawOverlay();
    drawInspector();
    return;
  }

  const layer = selectedLayer();
  const layers = selectedLayers();
  if (event.key === "Enter" && enterPresses(event.target)) return;
  if (matches("edit") && layer?.type === "text" && editableLayer(layer)) {
    event.preventDefault();
    beginInlineTextEdit(layer.id);
    return;
  }
  if (layers.length === 0 || layers.some((one) => !editableLayer(one))) return;

  if (matches("delete")) {
    event.preventDefault();
    if (buttonHasKeys()) return;
    deleteSelection();
    return;
  }

  // Arrows nudge; with shift, by ten. Whole pixels, because a layout nudged
  // by a fraction is a layout nobody can reproduce by hand.
  const step = event.shiftKey ? 10 : 1;
  const nudges: Record<string, [number, number]> = {
    ArrowLeft: [-step, 0],
    ArrowRight: [step, 0],
    ArrowUp: [0, -step],
    ArrowDown: [0, step],
  };
  const nudge = nudges[event.key];
  if (nudge && (matches("nudge") || matches("nudgeLarge"))) {
    event.preventDefault();
    const ids = outermost(layers.map((one) => one.id));
    const target = shownTarget();
    layerMoved();
    void sendBatch("nudge selection", ids.map((id) => ({ op: "move", id, dx: nudge[0], dy: nudge[1] } as Operation)), target, basisOf(target, ids));
  }
});

/**
 * Closes the open project without opening another: the empty canvas shows,
 * and the picker keeps listing what the workspace still holds.
 */
function showNoProject(): void {
  cancelDrag();
  // The button that shows the panels again is in the zoom pill, and the
  // zoom pill shows only with a project.
  setPanelsHidden(false, false);
  setDocumentDimensions(null);
  dom.canvas.hidden = true;
  dom.canvasControlsRoot.hidden = true;
  dom.canvasHints.hidden = true;
  forgetCanvasLayout();
  clearCanvasLayout();
  releaseCanvasImage();
  if (openAddSection === "add-fonts-section") closeAddPanel();
  templates.setOpen(false);
  dom.canvasEmpty.hidden = false;
  home.show();
  syncProjectButtons();
  enableStep(dom.undo, false);
  enableStep(dom.redo, false);
  dom.version.textContent = "–";
  drawLayers();
  drawOverlay();
  drawInspector();
}

function roomForProject(): boolean {
  if (tabs.size < MAX_TABS) return true;
  say(translate("home.tabLimit", { max: MAX_TABS }), "error");
  return false;
}

/** Never retry a successful creation because its subsequent open failed. */
async function openCreatedProject(id: string): Promise<boolean> {
  try {
    await loadProjects(id);
    return true;
  } catch (error) {
    const message = error instanceof api.ApiError ? apiErrorMessage(error) : String(error);
    say(translate("home.createdClosed", { id, error: message }), "error");
    void home.refresh();
    return false;
  }
}

async function changeProjectFiles<T>(id: string, change: () => Promise<T>): Promise<T> {
  try {
    await Promise.all([homeImages.pause(id), tabImages.pause(id), releaseThumbnails(id), previewsIdle()]);
    const result = await change();
    homeImages.forget(id);
    tabImages.forget(id);
    home.forget(id);
    listedNames.delete(id);
    return result;
  } catch (error) {
    allowThumbnails(id);
    homeImages.resume(id);
    tabImages.resume(id);
    throw error;
  }
}

/**
 * Offers rename for one project.
 *
 * The name dialog is the small form, and its `required` field is the check.
 * The id is the directory name, so the project comes back under a new id; the
 * picker reload answers it, and a project this page held open is reopened
 * under the new id. A refusal — `projectExists` for a name that is taken,
 * `projectLocked` for one another process holds — is reported in the
 * engine's own words.
 */
function renameProjectFlow(id: string, currentName: string | null): void {
  requestName("projects.renameTitle", "common.name", "projects.rename", (name) => {
    void guard("rename project", async () => {
      const result = await changeProjectFiles(id, () => api.renameProject(id, name));
      say(translate("projects.renamed", { oldName: currentName ?? id, newName: name }));
      // A project open in a tab keeps its tab, under the new id. The server
      // closed the project to rename it; the next read opens it again.
      const entry = tabs.find(id);
      if (entry && tabs.rename(id, result.project)) {
        entry.record.state.project = result.project;
        carryPages(id, result.project);
        releasePages(id);
        rememberPage(id, null);
        if (homeReturn === id) homeReturn = result.project;
        allowThumbnails(result.project);
        saveOpenTabs();
      }
      await loadProjects();
      if (entry && tabs.active === entry) {
        projectPicker.setCurrentProject(result.project);
        await refresh();
      }
      drawTabs();
    });
  });
}

/** Of the form of a copy that is open, or that was cancelled. */
let formEdits: EditWatch | null = null;

/**
 * Offers a copy of one project under a new name, then opens the copy.
 *
 * The engine copies the project with fresh ids and an empty history, so the
 * copy starts its own undo and the source is not changed. A copy without an
 * edit that the page showed is not what the person asked for, so it is not made.
 */
function duplicateProjectFlow(id: string, currentName: string | null): void {
  // The person copies the project as the page shows it, with the edits that
  // wait. One of them can be refused while the person types the name.
  formEdits?.stop();
  const edits = formEdits = queue.watchEdits(id);
  requestName("projects.duplicateTitle", "common.name", "projects.duplicate", (name) => {
    // From here the watch belongs to this copy.
    formEdits = null;
    const questions = stepQuestion.count();
    void guard("copy project", async () => {
      // With the reason: a later action can have replaced the message of the refusal.
      if (edits.refused) throw new Refusal(translate("projects.notDuplicated", { reason: errorMessage(edits.refused.error) }));
      // An undo or a redo before it asked, so the project still has a step that
      // the person took back. Only a no says that this is right.
      if (stepQuestion.withoutNo(id) > questions) throw new Refusal(translate("projects.notDuplicatedStep"));
      if (!roomForProject()) return;
      const copy = await api.duplicateProject(id, name);
      // Said after the copy opens: opening says "Opened …", and that line
      // would replace this one at once.
      if (!await openCreatedProject(copy.id)) return;
      say(translate("projects.duplicated", { name: currentName ?? id, newName: copy.id }));
    }).finally(edits.stop);
  });
}

/**
 * Offers delete for one project.
 *
 * The confirmation names the project and says the files are gone. The server
 * closes a project this process holds open on the way in; the page also
 * closes its view of it, so nothing keeps drawing a document that is no
 * longer on disk.
 */
function deleteProjectFlow(id: string, name: string | null): void {
  const label = name && name !== id ? `${name} (${id})` : id;
  const question = translate("projects.deleteConfirm", { name: label });
  if (!window.confirm(question)) return;
  void guard("delete project", async () => {
    await changeProjectFiles(id, () => api.deleteProject(id));
    await forgetTab(id);
    say(translate("projects.deleted", { name: label }));
    await loadProjects();
  });
}

dom.renameProject.addEventListener("click", () => {
  const current = state.project;
  if (!current) return;
  if (settings.isOpen()) settings.close();
  renameProjectFlow(current, state.document?.name ?? null);
});
dom.duplicateProject.addEventListener("click", () => {
  const current = state.project;
  if (!current) return;
  if (settings.isOpen()) settings.close();
  duplicateProjectFlow(current, state.document?.name ?? null);
});
dom.deleteProject.addEventListener("click", () => {
  const current = state.project;
  if (!current) return;
  if (settings.isOpen()) settings.close();
  deleteProjectFlow(current, state.document?.name ?? null);
});

function workspaceProjects(limit = HOME_PAGE_SIZE + 1): Promise<ProjectList> {
  return api.listProjectsWithUnreadable("", limit, { sort: "modified" });
}

async function loadPageSets(): Promise<void> {
  try {
    projectPicker.setPageSets(await api.listPageSets());
  } catch (error) {
    console.error("could not read the page sets", error);
  }
}

async function loadProjects(select?: string, pickerOnly = false): Promise<void> {
  if (select) dom.search.value = "";
  const query = dom.search.value.trim();
  const list = await (query ? api.listProjectsWithUnreadable(query) : workspaceProjects());
  fillProjectOptions(list.projects, query, list.unreadable);
  if (!pickerOnly) {
    void loadPageSets();
    if (select) await openTab(select);
    else await home.refresh(query ? undefined : list);
  }
}

/** Updates the visible project list from the latest API response. */
function fillProjectOptions(
  projects: readonly api.ProjectSummary[],
  query: string,
  unreadable: readonly api.UnreadableProject[] = [],
): void {
  listedProjects = projectListKey({ projects: [...projects], unreadable: [...unreadable] });
  if (!query) paletteProjects = projects;
  for (const project of projects) if (project.name) listedNames.set(project.id, project.name);
  projectPicker.setProjects(projects, query, state.project, unreadable);
}
// --- agent presence and activity ----------------------------------------------

let connectedAgents: readonly Agent[] = [];
let recentActivity: readonly Activity[] = [];
let polling = false;
let activityRevision = 0;
let hasSnapshot = false;

function activityLayerName(layer: Layer, index: number): string {
  if (layer.name) return layer.name;
  const shape = api.shapeKindOf(layer);
  const key = shape === "rect" ? "shapes.rectangle" : shape === "ellipse" ? "shapes.ellipse"
    : shape === "path" ? "shapes.path" : shape === "line" ? "shapes.line"
    : layer.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${translate(key)} ${formatNumber(index + 1)}`;
}

function activityLayers(doc: Document): Map<string, string> {
  const layers = new Map<string, string>();
  for (const [index, { layer }] of api.flatten(api.layersOf(doc)).entries()) {
    layers.set(layer.id, activityLayerName(layer, index));
  }
  return layers;
}

function drawActivity(): void {
  const doc = state.document;
  const open = new Map<Document, Map<string, string>>();
  function openLayers(edit: Activity) {
    const held = tabs.find(edit.project)?.record.state.document;
    if (!held || held.id !== edit.documentId) return undefined;
    if (!open.has(held)) open.set(held, activityLayers(held));
    return open.get(held);
  }
  setActivity({
    agents: connectedAgents, polling,
    workspace: workspaceActivity(recentActivity, listedNames, doc ? undefined : openLayers),
    project: doc && state.project
      ? projectActivity(recentActivity, state.project, doc.id, historySnapshot, activityLayers(doc)) : [],
  });
}

function updatePresence(agents: readonly Agent[]): void {
  connectedAgents = agents;
  setAgentCount(agents.length);
}

/** A Home action opens the named tab. Never use a different tab or a new
 * document that reused the same project directory. */
async function activityTarget(entry: ActivityEntry): Promise<boolean> {
  if (state.project !== entry.project) await openTab(entry.project);
  if (state.project !== entry.project) return false;
  if (!state.document || state.document.id !== entry.documentId) {
    say(translate("activity.layerMissing"), "error");
    return false;
  }
  return true;
}

/** `button` is the use of a button that was there when the person asked for this. */
function focusLayer(id: string, button = buttonUse()): void {
  const bounds = state.document && activityBox(state.document, id);
  if (!bounds) {
    say(translate("activity.layerMissing"), "error");
    return;
  }
  state.selection = [id];
  leaveButton(button);
  drawOverlay();
  drawInspector();
  drawLayers();
  if (compactLayout()) setStructureOpen(false);
  settleCamera();
  const scale = currentZoomScale();
  const insets = stageInsets();
  state.pan = {
    x: (dom.stageViewport.clientWidth + insets.left - insets.right) / 2 - (bounds.x + bounds.width / 2) * scale,
    y: (dom.stageViewport.clientHeight + insets.top - insets.bottom) / 2 - (bounds.y + bounds.height / 2) * scale,
  };
  positionCanvas(state.pan);
  touchView();
  dom.canvas.focus({ preventScroll: true });
}

/**
 * Shows the layer, the page or the canvas settings of an entry of a review.
 * Another client can have changed the page after the review, and the screen
 * can show the state of the review. So the page is always read again, also
 * while following is off.
 */
function showReviewed(entry: ReviewTarget): void {
  const button = buttonUse();
  void guardProject("show page", async (project) => {
    await showPage(entry.pageId);
    // Another project or page is on the screen when the page is gone.
    if (project !== entry.project || state.project !== entry.project || state.document?.id !== entry.pageId
      || (entry.layerId !== null && !activityBox(state.document, entry.layerId))) {
      say(translate("activity.layerMissing"), "error");
      return;
    }
    leaveButton(button);
    if (entry.layerId !== null) focusLayer(entry.layerId, button);
    else if (entry.canvas) {
      clickFor(dom.editCanvas);
      // The panel shows the new form a moment later. Before that, the field
      // takes no focus.
      const field = () => document.querySelector<HTMLInputElement>("#canvas-margins-top");
      for (let tries = 0; tries < 60 && !field()?.getClientRects().length; tries += 1) {
        await new Promise((done) => requestAnimationFrame(done));
      }
      field()?.focus();
      field()?.scrollIntoView({ block: "center" });
    } else dom.canvas.focus({ preventScroll: true });
    say(translate("export.reviewReturn"));
  }, false);
}

configureActivity({
  open() {
    if (!state.project) {
      showHomeActivity();
      return;
    }
    if (compactLayout()) closeAddPanel();
    setStructureOpen(true);
    showDock("activity");
    document.getElementById("activity-tab")?.focus();
  },
  focus(entry) {
    const button = buttonUse();
    void guard("focus layer", async () => {
      if (!entry.canFocus || !entry.layerId || !await activityTarget(entry)) return;
      focusLayer(entry.layerId, button);
    }, "read");
  },
  undo(entry) {
    void guard("undo agent step", async () => {
      if (!entry.canUndo) return;
      // What waits behind it must know that nothing was undone.
      if (!await activityTarget(entry)) {
        const { message, kind } = typedText === null ? { message: currentStatusMessage(), kind: currentStatusKind() } : currentStatusSecond();
        throw new Refusal(kind === "error" ? message : translate("activity.layerMissing"));
      }
      try {
        const result = await api.undoAgentStep(entry.project, entry.transaction, entry.version);
        sayResult(translate("status.undoDone", { version: result.version }));
      } catch (error) {
        if (error instanceof api.ApiError && (error.code === "agentStepChanged" || error.code === "versionConflict")) {
          await refresh();
          void readActivity();
          throw new api.ApiError("agentStepChanged", "step not undone", null);
        }
        throw error;
      }
      await refresh();
    }, "write", entry.project, { direction: "undo", named: true });
  },
});

/** A late HTTP snapshot must not overwrite more recent streamed events. */
async function readActivity(): Promise<void> {
  const revision = ++activityRevision;
  const before = recentActivity;
  const agents = connectedAgents;
  try {
    const snapshot = await api.activity();
    if (revision !== activityRevision || snapshot.type !== "snapshot") return;
    if (agents === connectedAgents) updatePresence(snapshot.agents);
    const previous = recentActivity;
    recentActivity = mergeActivity(snapshot.activity, before, previous);
    // Polling can miss undo followed by an edit at the same version. The
    // journal still has a new transaction, even if the listing is unchanged.
    for (const { id, record } of tabs.all) {
      const current = recentActivity.find((edit) => edit.project === id && edit.documentId === record.state.document?.id);
      if (current && !previous.some((edit) => edit.transaction === current.transaction && edit.project === id)) {
        requestFollow(false, { project: id, documentId: current.documentId, edit: current });
      }
    }
    drawActivity();
  } catch {
    // Older servers only expose the session count.
    if (revision === activityRevision && polling) void drawAgentsConnected();
  }
}

function receiveEvent(event: ServerEvent): void {
  switch (event.type) {
    case "agents":
      updatePresence(event.agents);
      setActivityAgents(event.agents);
      return;
    case "snapshot":
      activityRevision++;
      updatePresence(event.agents);
      recentActivity = event.activity.slice().reverse();
      // A stale cursor or a new server requires a fresh read, even when
      // undo followed by an edit has left the version number unchanged.
      requestFollow(hasSnapshot);
      if (hasSnapshot) {
        recheckPages();
        exporter.changed(null);
      }
      hasSnapshot = true;
      break;
    case "project": {
      const edit = event.activity;
      recentActivity = prependActivity(recentActivity, edit);
      exporter.changed(edit.project);
      const updatingCanvas = state.project === edit.project && followIsQuiet();
      requestFollow(false, { project: edit.project, documentId: edit.documentId, edit });
      // The event names the root page. When another page is the canvas, the
      // root page is a preview on the stack, and the page list has its version.
      if (edit.project === state.project && state.document && edit.documentId !== state.document.id) {
        recheckPages();
      }
      // The document read also requests its journal. Let that response
      // update the feed once instead of mounting the same rows twice before
      // the browser can display the new pixels.
      if (updatingCanvas) return;
      break;
    }
    case "assets":
      requestFollow(false, event);
      // A picture can be on a page whose revision stays the same.
      exporter.changed(event.project, true);
      break;
    case "workspace":
      // Another client may have added, moved or removed a page.
      recheckPages();
      exporter.changed(null);
      void readActivity();
      // This also covers a project whose IDs exceed the event size limit.
      requestFollow(true);
      return;
  }
  drawActivity();
}

// --- following other clients ----------------------------------------------------
//
// The active document gets its own read as soon as the event arrives.
// Refresh the project list for Home and for fallback, without consuming
// the reclaimed-lock notice that belongs to a person opening a project.

/** The ids of the listed projects, to notice a project that came or went. */
let listedProjects = "";

/** Whether this server answers about connected agents at all. */
let agentsConnectedKnown = true;

/** Shows how many AI agents are working on this workspace. */
async function drawAgentsConnected(): Promise<void> {
  if (!agentsConnectedKnown) return;
  try {
    const { count } = await api.agentSessions();
    if (!hasSnapshot || polling) setAgentCount(count);
  } catch (error) {
    // A server without the endpoint (an older one, or one this page was not
    // served by) is not worth asking again.
    if (error instanceof api.ApiError && error.code.startsWith("http4")) {
      agentsConnectedKnown = false;
      setAgentCount(null);
    }
  }
}

/**
 * The field the person is typing in, from the first keystroke until the value
 * is committed (`change`) or the field loses focus. A refresh redraws the
 * inspector, and a redraw in that window would discard the typed value.
 */
let typingIn: EventTarget | null = null;

function isTextEntry(target: EventTarget | null): boolean {
  return target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLElement && target.isContentEditable);
}

document.addEventListener("input", (event) => {
  // The project search is not part of the document: typing there must not
  // stop the page from following another client.
  if (event.target === dom.search || (event.target instanceof Node && dom.canvasEmpty.contains(event.target))) return;
  if (isTextEntry(event.target)) typingIn = event.target;
}, true);
document.addEventListener("change", (event) => {
  // An arrow key or a spin button in a number field reports a change too, but
  // a field of a panel sends its text only with Enter or when the person leaves.
  if (event.target === typingIn && !(sendsItself(typingIn) && typingIn.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])"))) typingIn = null;
}, true);
document.addEventListener("focusout", (event) => {
  if (event.target === typingIn) typingIn = null;
}, true);
// Enter sends the text of a field of a panel, so the typing ends before the
// handler of the field: it can draw the panel with a message.
window.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.isComposing || event.target !== typingIn || !sendsItself(typingIn)) return;
  if (typingIn instanceof HTMLTextAreaElement && !(event.ctrlKey || event.metaKey)) return;
  typingIn = null;
}, true);

/** Whether the person is still typing. A field that was removed from the page
 * or hidden does not always report focusout. Without the focus it is not in
 * use, and the page must follow the other clients again. */
function stillTyping(): boolean {
  if (typingIn !== document.activeElement) typingIn = null;
  // A small form in a panel has several fields, and a drawing of the panel closes it.
  if (document.activeElement?.closest("[data-draft]")) return true;
  // The number fields of the canvas form keep their text and the focus.
  if (typingIn instanceof HTMLInputElement && typingIn.type === "number" && canvasForm?.form.contains(typingIn)) return false;
  // The list of guides follows in place too.
  if (typingIn instanceof Element && typingIn.closest("#guides-panel")) return false;
  return typingIn !== null;
}

function canFollow(): boolean {
  return document.visibilityState === "visible" &&
    !updates.busy() &&
    !palette.isOpen() &&
    !document.querySelector("[data-scrubbing]") &&
    !state.drag &&
    !pendingResize &&
    !cameraGesture &&
    !state.editingText &&
    !stillTyping() &&
    followEnabled() &&
    !document.body.classList.contains("stopped");
}

function followIsQuiet(): boolean {
  return !queueBusy && canFollow();
}

type Change = { project: string; documentId: string; edit?: Activity };
// Coalesce bursts while a field is being edited. Only open tabs need a
// document read. A closed project must never acquire a lock from this code.
const pendingChanges = new Map<string, Change>();
let needsList = false;
let listRevision = 0;
let followTimer: number | undefined;
let following = false;
let retryDelay = 0;

function requestFollow(resync: boolean, change?: Change): void {
  if (!followEnabled()) return;
  if (resync) {
    for (const { id, record } of tabs.all) {
      const doc = record.state.document;
      if (doc && !pendingChanges.has(id)) pendingChanges.set(id, { project: id, documentId: doc.id });
    }
  }
  if (change && tabs.has(change.project)) pendingChanges.set(change.project, change);
  if (!change || change.project !== state.project) {
    needsList = true;
    listRevision++;
  }
  scheduleFollow();
}

function scheduleFollow(delay = 0): void {
  if (following || document.visibilityState !== "visible" || !followEnabled()) return;
  if (!needsList && !pendingChanges.size) return;
  window.clearTimeout(followTimer);
  if (!delay && followIsQuiet()) void followOtherClients();
  else followTimer = window.setTimeout(() => scheduleFollow(), delay || 100);
}

document.addEventListener("visibilitychange", () => {
  // A standalone client can create a project on disk without going through
  // this server. Refresh Home when the person returns to the browser.
  if (!state.project && document.visibilityState === "visible") requestFollow(false);
  else scheduleFollow();
  // The computer can have slept, or the browser can have stopped this page.
  if (state.project && document.visibilityState === "visible") recheckPages();
});

/** Both the active canvas and a hidden tab consume the same invalidation.
 * A tab may have closed, switched, or changed projects during a request. */
async function followDocument(change: Change): Promise<void> {
  const { project, documentId, edit } = change;
  const entry = tabs.find(project);
  const held = entry?.record.state.document;
  if (!entry || !held || documentId !== held.id) return;
  const active = entry === tabs.active;
  const history = active ? historySnapshot : entry.record.historySnapshot;
  if (edit && edit.transaction === history?.entries.at(-1)?.transaction &&
      edit.version === api.versionOf(held)) return;
  const result = await queue.outcome(active ? "follow" : "follow tab", async () => {
    const doc = await api.getDocument(project, pageOf({ project, document: documentId }));
    if (tabs.find(project) !== entry || doc.id !== documentId) return;
    if (!canFollow() || queue.size) {
      if (pendingChanges.get(project) === change) pendingChanges.set(project, { ...change });
      return;
    }
    // A resync or a delayed list read can name the document already on
    // screen. Replacing the toolbar would take keyboard focus away. Compare
    // the contents too, since undo can reuse a version. The journal can
    // still have a new head even when the document is identical.
    const unchanged = api.versionOf(held) === api.versionOf(doc) && JSON.stringify(held) === JSON.stringify(doc);
    if (unchanged) for (const one of [held, answerOf(held)]) api.noteRevision(one, api.revisionOf(doc));
    if (entry === tabs.active) {
      if (unchanged) refreshDocumentPanels();
      else applyDocument(doc);
      if (edit?.actor.kind === "agent" && edit.version === api.versionOf(doc)) {
        markAgentEdit([...edit.created, ...edit.changed], edit.actor.detail ?? null, unchanged ? held : doc);
      }
    } else {
      if (unchanged) return;
      const record = entry.record;
      record.state.document = doc;
      record.thumbnailRevision++;
      const ids = new Set(api.flatten(api.layersOf(doc)).map(({ layer }) => layer.id));
      record.state.selection = record.state.selection.filter((id) => ids.has(id));
      record.historySnapshot = null;
      tabs.markChanged(project);
      if (!state.project) drawActivity();
      drawTabs();
    }
  }, { background: true });
  if (result.status === "refused") {
    const error = result.error;
    if (error instanceof api.ApiError && error.code === "noSuchProject") {
      needsList = true;
      return;
    }
    if (error instanceof api.ApiError && error.code === "noSuchPage") {
      // Another client removed the page. The visible project shows another
      // one; a hidden tab does the same when it shows again.
      if (entry === tabs.active) followPages(project);
      return;
    }
    throw error;
  }
}

/** Update listings only on a workspace event, a hidden edit or fallback.
 * A later interaction can interrupt the list read, so retain the request
 * until its result reaches the UI. */
async function followWorkspace(): Promise<void> {
  const revision = listRevision;
  const query = dom.search.value.trim();
  const workspace = await workspaceProjects();
  if (!followIsQuiet()) return;
  void home.refresh(workspace, true);
  if (!dom.projectMenu.parentElement!.hasAttribute("data-open")) {
    const picker = query ? await api.listProjectsWithUnreadable(query) : workspace;
    if (!followIsQuiet() || query !== dom.search.value.trim()) return;
    if (projectListKey(picker) !== listedProjects) {
      fillProjectOptions(picker.projects, query, picker.unreadable);
    }
  }
  let projects = workspace.projects;
  let limit = HOME_PAGE_SIZE + 1;
  while (projects.length === limit && tabs.all.some((tab) => !projects.some((row) => row.id === tab.id))) {
    limit *= 2;
    projects = (await workspaceProjects(limit)).projects;
    if (!followIsQuiet()) return;
  }
  for (const { id, record } of tabs.all) {
    const held = record.state.document;
    const listed = projects.find((one) => one.id === id);
    if (held && listed && listed.documentId === held.id && listed.version !== api.versionOf(held)
        && !pendingChanges.has(id)) {
      pendingChanges.set(id, { project: id, documentId: held.id });
    }
  }
  if (revision === listRevision) needsList = false;
}

async function followOtherClients(): Promise<void> {
  following = true;
  try {
    // Remove an item only after a successful read. On a network failure
    // the stream can stay open and never repeat this particular edit.
    const active = state.project && pendingChanges.get(state.project);
    const changes = [...pendingChanges.values()];
    if (active) changes.sort((a, b) => Number(b === active) - Number(a === active));
    for (const change of changes) {
      if (!followIsQuiet()) break;
      if (pendingChanges.get(change.project) !== change) continue;
      await followDocument(change);
      if (pendingChanges.get(change.project) === change && followIsQuiet()) pendingChanges.delete(change.project);
    }
    if (needsList && followIsQuiet()) await followWorkspace();
    retryDelay = 0;
  } catch {
    retryDelay = Math.min(5000, retryDelay ? retryDelay * 2 : 300);
  } finally {
    following = false;
    scheduleFollow(retryDelay);
  }
}

const stopEvents = listenToEvents({
  receive: receiveEvent,
  polling(enabled) {
    polling = enabled;
    drawActivity();
    // Between the two ways to follow, an edit can have no event.
    recheckPages();
    exporter.changed(null);
  },
  poll() {
    if (document.visibilityState !== "visible") return;
    void readActivity();
    requestFollow(false);
    // Without events, only the page list says that another page changed.
    if (state.project && pageLists.get(state.project)) followPages(state.project);
  },
});

dom.shutdown.addEventListener("click", () => {
  if (!window.confirm(translate("projects.stopConfirm"))) return;
  void guard("stop", async () => {
    await api.shutdown();
    stopEvents();
    window.clearTimeout(followTimer);
    // The server finishes this request and then stops, so there is nothing
    // left to talk to. Say so plainly rather than leaving a page that looks
    // alive and answers nothing.
    dom.shutdown.disabled = true;
    document.body.classList.add("stopped");
    say(translate("app.stopped"));
  });
});

void guard("start", async () => {
  // The button is offered only by a server that would accept it: one started
  // for a person, with no console to press Ctrl-C in. A server under a service
  // manager or in a container owns its own lifetime.
  const [info, saved] = await Promise.all([firstServerInfo, firstTabs]);
  // Avoid mounting a transient loading view if the list is already ready.
  const loadingFrame = parseOpenTabs(saved).projects.length === 0
    ? requestAnimationFrame(() => home.showLoading()) : null;
  const listing = await firstList;
  if (loadingFrame !== null) cancelAnimationFrame(loadingFrame);
  dom.shutdown.hidden = !info.canShutdown;
  // An older engine ignores the region parameters and renders the whole
  // canvas at the region scale, so only a known engine is asked for a region.
  regionRendering = engineRendersRegions(info.version);
  // Which program serves this page: with two copies on one machine, the
  // person can see which one runs (DEF-36).
  el<HTMLElement>("setting-version").textContent = info.version;
  el<HTMLElement>("setting-executable").textContent = info.executable ?? "—";
  const sets = loadPageSets();
  void drawAgentsConnected();
  void loadUpdateStatus();
  const list = "error" in listing ? null : listing;
  if (list) fillProjectOptions(list.projects, "", list.unreadable);
  const returned = await returnedView();
  await restoreOpenTabs(list ? new Set(list.projects.map((project) => project.id)) : null, saved, returned?.view);
  if (returned?.view.home && tabs.active) await showHome();
  if (!tabs.active) {
    drawTabs();
    syncProjectButtons();
    if ("error" in listing) home.showError(listing.error);
    else home.show(listing);
  }
  await Promise.all([sets, initialFonts]);
  if (returned) {
    const dropped = returned.canvasDropped ? ` ${translate("updates.canvasDropped")}` : "";
    if (returned.view.tabs.some((item) => tabs.find(item.id)?.record.state.document?.id !== item.document)) {
      say(`${translate("updates.partial")}${dropped}`, "error");
    } else {
      forgetView();
      say(`${translate(returned.rolledBack ? "updates.restored" : "updates.completed", { version: info.version })}${dropped}`,
        returned.rolledBack ? "error" : "info");
    }
  } else say(translate("status.ready", { version: info.version }));
}, "read");
