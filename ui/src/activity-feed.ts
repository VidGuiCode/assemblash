import type { Activity } from "../../schema/event.js";
import type { ActivityEntry } from "./activity.js";
import type { HistoryEntry } from "./api.js";

type Journal = { sequence?: number; entries: readonly HistoryEntry[] };

function kindOf(operation: string): string {
  switch (operation) {
    case "batch": return "batchApplied";
    case "undo": return "undone";
    case "redo": return "redone";
    default: return "applied";
  }
}

/** The first surviving layer wins, including for a batch that creates and
 * then deletes a layer. Leave a deleted ID visible but never focus it. */
function target(
  outcome: HistoryEntry["outcome"],
  layers: ReadonlyMap<string, string> | undefined,
): Pick<ActivityEntry, "layerId" | "layerName" | "canFocus"> {
  const { created = [], changed = [], removed = [] } = outcome ?? {};
  const kept = (id: string) => layers ? layers.has(id) : !removed.includes(id);
  const id = created.find(kept) ?? changed.find(kept);
  const layerId = id ?? removed[0] ?? created[0] ?? changed[0];
  return { layerId, layerName: layerId && layers?.get(layerId), canFocus: !!id };
}

function row(
  activity: Activity,
  newest: boolean,
  layers?: ReadonlyMap<string, string>,
): ActivityEntry {
  const { project, documentId, transaction, version, actor, source, recordedAt, operation } = activity;
  const kind = kindOf(operation);
  return {
    project, documentId, transaction, version, actor, source, recordedAt, operation, kind,
    ...target(activity, layers),
    canUndo: newest && actor.kind === "agent" && (kind === "applied" || kind === "batchApplied"),
  };
}

/** The server snapshot is chronological. Store the newest 50 edits first,
 * matching the display order. Replay can repeat the last transaction. */
export function prependActivity(recent: readonly Activity[], edit: Activity): Activity[] {
  return [edit, ...recent.filter((one) =>
    one.transaction !== edit.transaction || one.documentId !== edit.documentId || one.project !== edit.project,
  ).slice(0, 49)];
}

/** A workspace read can race with the next edit. Keep only the events that
 * arrived during this read, then the server's authoritative, renamed rows.
 * The stream and the HTTP result can contain the same transaction. */
export function mergeActivity(
  snapshot: readonly Activity[],
  before: readonly Activity[],
  current: readonly Activity[],
): Activity[] {
  const recent = snapshot.slice().reverse();
  if (before === current) return recent;
  const arrived: Activity[] = [];
  for (const edit of current) {
    if (before.includes(edit) || recent.some((item) => item.project === edit.project &&
        item.documentId === edit.documentId && item.transaction === edit.transaction)) break;
    arrived.push(edit);
  }
  return arrived.concat(recent).slice(0, 50);
}

export function workspaceActivity(
  recent: readonly Activity[],
  names: ReadonlyMap<string, string>,
  openLayers?: (edit: Activity) => ReadonlyMap<string, string> | undefined,
): ActivityEntry[] {
  const seen = new Set<string>();
  const removed = new Map<string, Set<string>>();
  const reversed = new Set<string>();
  return recent.map((edit) => {
    const item = row(edit, !seen.has(edit.project), openLayers?.(edit));
    item.projectName = names.get(edit.project);
    seen.add(edit.project);
    // Home never opens a project or takes a writer lock to label a row.
    const missing = removed.get(edit.project) ?? new Set<string>();
    if (item.layerId && missing.has(item.layerId)) item.canFocus = false;
    // An undo can restore a removed layer. Without opening the document we
    // only know about removals after the latest undo or redo.
    if (edit.operation === "undo" || edit.operation === "redo") reversed.add(edit.project);
    if (!reversed.has(edit.project)) for (const id of edit.removed) missing.add(id);
    removed.set(edit.project, missing);
    return item;
  });
}

/** Read the persisted journal for the project, even after a server restart.
 * A notification can beat an in-flight history read. Use the append count,
 * never the document version, to order those edits across undo and redo. */
export function projectActivity(
  recent: readonly Activity[],
  project: string,
  documentId: string,
  history: Journal | null,
  layers: ReadonlyMap<string, string>,
): ActivityEntry[] {
  const events = recent.filter((edit) => edit.project === project && edit.documentId === documentId);
  const byId = new Map(events.map((edit) => [edit.transaction, edit]));
  const sequence = history?.sequence ?? 0;
  const result = events.filter((edit) => edit.sequence > sequence)
    .map((edit, index) => row(edit, index === 0, layers));
  if (history) {
    for (let i = history.entries.length - 1; i >= 0 && result.length < 50; i--) {
      const entry = history.entries[i]!;
      const { transaction, position, actor, kind, recordedAt, operation, outcome } = entry;
      const event = byId.get(transaction);
      // A server without sequence predates guarded undo. Never send a
      // request to one that could ignore the guard and undo another edit.
      const newest = result.length === 0;
      result.push({
        project, documentId, transaction, version: position, actor, kind, recordedAt,
        operation: event?.operation ?? operation?.op,
        source: event?.source,
        ...target(outcome ?? event, layers),
        canUndo: newest && history.sequence === undefined ? undefined
          : newest && actor.kind === "agent" && (kind === "applied" || kind === "batchApplied"),
      });
    }
  }
  return result;
}
