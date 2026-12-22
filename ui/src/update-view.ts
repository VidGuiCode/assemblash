import * as api from "./api.js";
import type { CanvasAnchor } from "./canvas-anchor-mantine.js";
import type { SideTexts } from "./measure.js";
import type { DockView } from "./structure-mantine.js";
import { matchesRestart, type RestartIdentity } from "./studio-update.js";
import type { TabGroup } from "./tabs.js";
import type { RunsDraft } from "./text-runs.js";

const KEY = "assemblash-restart-v1";

export interface CanvasDraft {
  width: string;
  height: string;
  anchor: CanvasAnchor;
  transparent: boolean;
  background: api.Color;
  /** A view that a release before 1.17.4 saved has none. */
  margins?: SideTexts;
  bleed?: SideTexts;
}

export interface SavedView {
  identity: RestartIdentity;
  home: boolean;
  active: string | null;
  runs: RunsDraft[];
  tabs: {
    id: string;
    document: string;
    selection: string[];
    zoom: number | null;
    pan: { x: number; y: number } | null;
    group: TabGroup | null;
    changed: boolean;
    layerQuery: string;
    activeDock: DockView;
    addSection?: string | null;
    templateOpen?: boolean;
    template?: { values: [string, string][]; batch: readonly api.Variant[]; variantName: string };
    /** The unapplied canvas settings of the page `document`. */
    canvas?: CanvasDraft;
    /** The ones of the other pages. A view that 1.17.0 saved has none. */
    pageCanvases?: [string, CanvasDraft][];
  }[];
}

/** Session storage belongs to this tab. The workspace stores project ids only. */
export function saveView(view: SavedView): void {
  const serialized = JSON.stringify(view);
  sessionStorage.setItem(KEY, serialized);
  if (sessionStorage.getItem(KEY) !== serialized) throw new Error("could not save the view");
}

/** Whether this tab can write and read the restart state. Changes nothing. */
export function canSaveView(): boolean {
  const probe = `${KEY}.probe`;
  try {
    sessionStorage.setItem(probe, "1");
    const kept = sessionStorage.getItem(probe) === "1";
    sessionStorage.removeItem(probe);
    return kept;
  } catch {
    return false;
  }
}

export function forgetView(): void {
  try { sessionStorage.removeItem(KEY); } catch { /* Storage is disabled. */ }
}

export async function returnedView(): Promise<{ view: SavedView; rolledBack: boolean } | null> {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const view = JSON.parse(raw) as SavedView;
    if (!view.identity || !Array.isArray(view.tabs) || !Array.isArray(view.runs)) return null;
    const [status, access] = await Promise.all([api.updateStatus(), api.agentAccess()]);
    if (!matchesRestart(view.identity, status, access)) return null;
    for (const tab of view.tabs) {
      if (!Array.isArray(tab.selection) || !tab.selection.every((s) => typeof s === "string")
        || typeof tab.layerQuery !== "string" || !["history", "properties", "activity", "layers"].includes(tab.activeDock)
        || (tab.pageCanvases !== undefined && !(Array.isArray(tab.pageCanvases) && tab.pageCanvases.every(Array.isArray)))
        || (tab.pan && (!Number.isFinite(tab.pan.x) || !Number.isFinite(tab.pan.y)))
        || (tab.zoom !== null && !Number.isFinite(tab.zoom))) return null;
      if (tab.template && (!Array.isArray(tab.template.batch) || !Array.isArray(tab.template.values) ||
        !tab.template.values.every((pair) => Array.isArray(pair) && pair.every((s) => typeof s === "string")))) return null;
    }
    return { view, rolledBack: status.studio?.restart?.rolledBack ?? false };
  } catch {
    // An ordinary launch must still work when the browser blocks storage.
    return null;
  }
}
