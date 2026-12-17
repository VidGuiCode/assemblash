import * as api from "./api.js";
import type { MessageKey } from "./i18n.js";

type Phase = "idle" | "checking" | "downloading" | "saving" | "restarting" | "reconnecting";
interface UpdateView {
  status?: api.UpdateStatus;
  phase: Phase;
  error?: MessageKey;
  note?: MessageKey;
}

export interface RestartIdentity {
  requestId: string;
  current: string;
  target: string;
  workspace: string;
  executable: string;
}

interface Host {
  status(value: api.UpdateStatus): void;
  failedWrites(): number;
  save(identity: RestartIdentity, failedWrites: number): Promise<void>;
  /** Whether the tab can keep the view. Checked before the download. */
  canSave?(): boolean;
  discard(): void;
}

let host: Host;
let view: UpdateView = { phase: "idle" };
const listeners = new Set<() => void>();
let cancellation: AbortController | null = null;

export const updates = {
  configure(next: Host) { host = next; },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  },
  snapshot: () => view,
  busy: () => view.phase !== "idle",
  status(status: api.UpdateStatus) { publish({ status }); },
  cancel() { cancellation?.abort(); },
};

function publish(change: Partial<UpdateView>): void {
  view = { ...view, ...change };
  for (const listener of listeners) listener();
}

function problem(error: unknown): MessageKey {
  switch (error instanceof api.ApiError ? error.code : "") {
    case "updateBusy": return "updates.busy";
    case "updateInvalid": return "updates.invalid";
    case "updateChanged": return "updates.changed";
    case "updateWrite": return "updates.writeFailed";
    case "updateUnavailable": return "updates.unavailable";
    default: return "updates.offline";
  }
}

export async function checkForUpdates(): Promise<void> {
  if (updates.busy()) return;
  publish({ phase: "checking", error: undefined, note: undefined });
  try {
    const status = await api.updateAction("check");
    host.status(status);
    publish({ phase: "idle", note: status.newer ? undefined : "updates.current" });
  } catch (error) {
    publish({ phase: "idle", error: problem(error) });
  }
}

/** A response from another editor at the old port is not a successful restart. */
export function matchesRestart(identity: RestartIdentity, status: api.UpdateStatus, access: api.AgentAccess): boolean {
  const receipt = status.studio?.restart;
  return !!receipt && identity.requestId === receipt.requestId &&
    status.current === (receipt.rolledBack ? identity.current : identity.target) &&
    identity.workspace === access.workspace && identity.executable === access.executable && !access.tokenRequired;
}

async function reconnect(identity: RestartIdentity): Promise<boolean> {
  const limit = Date.now() + 75000;
  while (Date.now() < limit) {
    await new Promise((resolve) => window.setTimeout(resolve, 400));
    try {
      const read = async <T>(path: string): Promise<T> => {
        const response = await fetch(path, { redirect: "error", cache: "no-store", signal: AbortSignal.timeout(2500) });
        if (!response.ok) throw new Error();
        return response.json();
      };
      const status = await read<api.UpdateStatus>("/api/update-status");
      if (status.studio?.restart?.requestId !== identity.requestId) continue;
      const access = await read<api.AgentAccess>("/api/agent-access");
      if (matchesRestart(identity, status, access)) return true;
    } catch { /* The same port closes briefly during the restart. */ }
  }
  return false;
}

export async function installUpdate(): Promise<void> {
  const status = view.status;
  if (updates.busy() || !status?.studio?.canInstall || !status.newer || !status.latest) return;
  // Without storage, the full save fails after the download. Refuse first.
  if (host.canSave && !host.canSave()) {
    publish({ phase: "idle", error: "updates.saveFailed", note: undefined });
    return;
  }
  const requestId = [...crypto.getRandomValues(new Uint8Array(16))].map((n) => n.toString(16).padStart(2, "0")).join("");
  const controller = new AbortController();
  const failedWrites = host.failedWrites();
  cancellation = controller;
  publish({ phase: "downloading", error: undefined, note: undefined });
  try {
    const access = await api.agentAccess();
    const identity = { requestId, current: status.current, target: status.latest, workspace: access.workspace, executable: access.executable };
    const prepared = await api.updateAction("install", requestId, status.latest, controller.signal);
    if (prepared.phase !== "ready") throw new Error();
    controller.signal.throwIfAborted();
    cancellation = null;
    publish({ phase: "saving" });
    await host.save(identity, failedWrites);
    publish({ phase: "restarting" });
    try {
      await api.updateAction("restart", requestId);
    } catch (error) {
      // A refused request leaves the original server running. A dropped
      // connection can also mean the listener already closed.
      if (error instanceof api.ApiError) throw error;
    }
    publish({ phase: "reconnecting" });
    if (await reconnect(identity)) {
      window.location.reload();
      return;
    }
    // Preserve the saved state if startup outlasts the reconnect deadline.
    publish({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (error) {
    await api.updateAction("cancel", requestId).catch(() => undefined);
    host.discard();
    const cancelled = controller.signal.aborted;
    publish({ phase: "idle", error: cancelled ? undefined : view.phase === "saving" ? "updates.saveFailed" : problem(error),
      note: cancelled ? "updates.cancelled" : undefined });
  } finally {
    cancellation = null;
  }
}
