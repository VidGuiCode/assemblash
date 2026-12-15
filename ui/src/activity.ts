import { useSyncExternalStore } from "react";
import { flatten, layersOf, type Document } from "./api.js";
import { t } from "./i18n.js";

/** A journal row with the project and layer the controller can navigate to. */
export interface ActivityEntry {
  project: string;
  documentId?: string;
  projectName?: string | null;
  transaction: string;
  version: number;
  actor: { kind: string; detail?: string | null };
  source?: "http" | "cli" | "mcp";
  recordedAt?: number | null;
  kind: string;
  operation?: string | null;
  layerId?: string | null;
  layerName?: string | null;
  canFocus?: boolean;
  canUndo?: boolean;
}

export interface ActivitySnapshot {
  agents: readonly { name: string; tool?: string | null }[];
  polling: boolean;
  project: readonly ActivityEntry[];
  workspace: readonly ActivityEntry[];
}

export interface ActivityCommands {
  open(): void;
  focus(entry: ActivityEntry): void;
  undo(entry: ActivityEntry): void;
}

let snapshot: ActivitySnapshot = { agents: [], polling: false, project: [], workspace: [] };
const listeners = new Set<() => void>();
let commands: ActivityCommands;

/** The controller owns navigation and all document operations. */
export function configureActivity(next: ActivityCommands): void {
  commands = next;
}

export function activityCommands(): ActivityCommands {
  return commands;
}

export function setActivity(next: ActivitySnapshot): void {
  snapshot = next;
  for (const listener of listeners) listener();
}

/** A tool can start and finish without changing any journal entry. */
export function setActivityAgents(agents: ActivitySnapshot["agents"]): void {
  setActivity({ ...snapshot, agents });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** The indicator and the fallback notice need no updates for journal changes. */
export function useActivity<K extends keyof ActivitySnapshot>(key: K): ActivitySnapshot[K] {
  const read = () => snapshot[key];
  return useSyncExternalStore(subscribe, read, read);
}

export function showHomeActivity(): void {
  document.getElementById("home-activity-toggle")?.click();
}

let clearMark: number | undefined;

/** Locate a layer even inside rotated or reflected groups. Only the centre
 * and angle are needed for display. This never enables a drag or resize. */
export function activityBox(doc: Document, id: string) {
  const flat = flatten(layersOf(doc));
  const item = flat.find(({ layer }) => layer.id === id);
  if (!item) return null;
  const t = item.layer.transform;
  let x = t.x + t.width / 2;
  let y = t.y + t.height / 2;
  let angle = t.rotation ?? 0;
  let parent = item.parent;
  while (parent) {
    const group = flat.find(({ layer }) => layer.id === parent);
    if (!group) return null;
    const g = group.layer.transform;
    const rotation = g.rotation ?? 0;
    const radians = rotation * Math.PI / 180;
    const dx = (x - g.width / 2) * (g.flipHorizontal ? -1 : 1);
    const dy = (y - g.height / 2) * (g.flipVertical ? -1 : 1);
    x = g.x + g.width / 2 + dx * Math.cos(radians) - dy * Math.sin(radians);
    y = g.y + g.height / 2 + dx * Math.sin(radians) + dy * Math.cos(radians);
    // The box is symmetric under a half turn. Keep the label readable.
    angle = rotation + (!!g.flipHorizontal !== !!g.flipVertical ? -angle : angle);
    parent = group.parent;
  }
  return { x: x - t.width / 2, y: y - t.height / 2, width: t.width, height: t.height, angle };
}

/**
 * Draw on the new hit boxes, not the selection. The boxes already follow the
 * camera, layer rotation and group offsets. A redraw removes all marks.
 */
export function markAgentEdit(layerIds: readonly string[], name: string | null, doc: Document): void {
  const overlay = document.getElementById("overlay");
  if (!overlay) return;
  window.clearTimeout(clearMark);
  const clear = () => overlay.querySelectorAll(".agent-edit, .agent-edit-box").forEach((mark) => mark.remove());
  clear();
  if (!layerIds.length) return;
  const affected = new Set(layerIds);
  let tagged = false;
  function highlight(hit: HTMLElement) {
    const mark = document.createElement("span");
    mark.className = "agent-edit";
    mark.setAttribute("aria-hidden", "true");
    // One label for the whole edit, even if it moved many layers.
    if (!tagged) {
      const label = document.createElement("bdi");
      label.className = "agent-edit-label";
      label.textContent = name || t("activity.agent");
      mark.append(label);
      tagged = true;
    }
    hit.append(mark);
  }
  for (const hit of overlay.querySelectorAll<HTMLElement>(".layer-hitbox")) {
    if (affected.delete(hit.dataset["id"] ?? "")) highlight(hit);
  }
  // The editor deliberately omits interactive child hit boxes when a
  // parent is rotated or mirrored. Add a non-interactive outline only.
  for (const id of affected) {
    const box = activityBox(doc, id);
    if (!box) continue;
    const frame = document.createElement("div");
    frame.className = "agent-edit-box";
    frame.dataset["id"] = id;
    frame.style.left = `${box.x * 100 / doc.canvas.width}%`;
    frame.style.top = `${box.y * 100 / doc.canvas.height}%`;
    frame.style.width = `${box.width * 100 / doc.canvas.width}%`;
    frame.style.height = `${box.height * 100 / doc.canvas.height}%`;
    frame.style.transform = `rotate(${box.angle}deg)`;
    overlay.append(frame);
    highlight(frame);
  }
  if (tagged) clearMark = window.setTimeout(clear, 3000);
}
