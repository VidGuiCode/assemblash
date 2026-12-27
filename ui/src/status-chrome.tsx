import { useEffect, useState, useSyncExternalStore } from "react";
import { ActionIcon, Anchor, Button, Group, Text, UnstyledButton } from "@mantine/core";
import { activityCommands, useActivity } from "./activity.js";
import { formatCount, t } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import type { UpdateConsent, UpdateStatus } from "./api.js";

type SaveKey = "save.working" | "save.allChangesSaved" | "save.needsAttention";
interface Banner {
  version: string;
  text: string;
  notesUrl: string | null;
}
interface DefaultPack {
  description: string;
  error: boolean;
  installing: boolean;
  disabled: boolean;
  install(): Promise<void>;
}
interface Snapshot {
  update: UpdateStatus | null;
  fontCount: number | null;
  defaultPack: DefaultPack | null;
  message: string;
  kind: "info" | "error";
  /** The line below it: a later message, while the first line stays. */
  second: { message: string; kind: "info" | "error" };
  dimensions: string | null;
  agents: number | null;
  consentVisible: boolean;
  banner: Banner | null;
}

const NOTHING: Snapshot["second"] = { message: "", kind: "info" };
let snapshot: Snapshot = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: t("status.starting"),
  kind: "info",
  second: NOTHING,
  dimensions: null,
  agents: null,
  consentVisible: false,
  banner: null,
};
let saveIcon = "ph-check-circle";
let saveKey: SaveKey = "save.allChangesSaved";
const listeners = new Set<() => void>();

function updateSnapshot(update: Partial<Snapshot>): void {
  snapshot = { ...snapshot, ...update };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** The status snapshot, for each island that shows a part of it. */
export function useWorkspaceStatus(): Snapshot {
  return useSyncExternalStore(subscribe, () => snapshot);
}

function SaveIndicator() {
  useLocaleRevision();
  const [value, setValue] = useState({ icon: saveIcon, key: saveKey });
  useEffect(() => {
    saveUpdater = setValue;
    setValue({ icon: saveIcon, key: saveKey });
    return () => { saveUpdater = null; };
  }, []);
  return <><i className={`ph ${value.icon}`} title={t(value.key)} aria-hidden="true" /><span className="save-text">{t(value.key)}</span></>;
}
let saveUpdater: ((value: { icon: string; key: SaveKey }) => void) | null = null;

/** The floating notices and the status line of the workspace. */
function StatusChrome({ onConsent, onDismiss }: {
  onConsent(consent: UpdateConsent): void;
  onDismiss(version: string): void;
}) {
  useLocaleRevision();
  const state = useWorkspaceStatus();
  const banner = state.banner;
  const polling = useActivity("polling");
  return <>
    <div className="notice-stack">
      <section id="consent-bar" className="notice-bar float-surface" hidden={!state.consentVisible}
        aria-label={t("updates.consentLabel")}>
        <Text className="notice-text">{t("updates.consentQuestion")}</Text>
        <Group className="notice-actions" gap="sm" justify="flex-end" wrap="wrap">
          <Button id="consent-notify" className="button button-primary" type="button" variant="filled"
            onClick={() => onConsent("notify")}>{t("updates.checkButton")}</Button>
          <Button id="consent-off" className="button button-quiet" type="button" variant="subtle"
            onClick={() => onConsent("off")}>{t("updates.dontCheckButton")}</Button>
        </Group>
      </section>
      <section id="update-banner" className="notice-bar update float-surface" hidden={!banner}
        aria-label={t("updates.newVersionLabel")}>
        <i className="ph ph-arrow-circle-up" aria-hidden="true" />
        <Text id="update-banner-text" className="notice-text" data-version={banner?.version ?? ""}>
          {banner?.text ?? ""}
        </Text>
        {banner?.notesUrl
          ? <Anchor id="update-banner-link" href={banner.notesUrl} target="_blank" rel="noopener noreferrer">{t("updates.releaseNotes")}</Anchor>
          : <Anchor id="update-banner-link" hidden target="_blank" rel="noopener noreferrer">{t("updates.releaseNotes")}</Anchor>}
        <ActionIcon id="update-banner-dismiss" className="icon-button" type="button" variant="subtle"
          title={t("updates.dismiss")} aria-label={t("updates.dismissShort")}
          onClick={() => banner && onDismiss(banner.version)}>
          <i className="ph ph-x" aria-hidden="true" />
        </ActionIcon>
      </section>
    </div>
    <div className="status-line" hidden={!state.message && !polling}>
      {polling && <span id="activity-polling" role="status" title={t("activity.fallback")}>
        <i className="ph ph-arrows-clockwise" aria-hidden="true" />{t("activity.polling")}
      </span>}
      <div className="status-texts">
        <div id="status" data-kind={state.kind} aria-live="polite" title={state.message}>{state.message}</div>
        <div id="status-second" data-kind={state.second.kind} aria-live="polite" title={state.second.message}>{state.second.message}</div>
      </div>
    </div>
  </>;
}

/** Keep the count for servers without named sessions. Prefer an active tool. */
function AgentIndicator() {
  useLocaleRevision();
  const count = useWorkspaceStatus().agents;
  const agents = useActivity("agents");
  const lead = agents.find((agent) => agent.tool) ?? agents[0];
  const label = count ? formatCount("agents.connected", count) : "";
  const title = [t("activity.tab"), label, ...agents.map(({ name, tool }) => tool ? `${name} · ${tool}` : name)]
    .filter(Boolean).join(" · ");
  return <UnstyledButton type="button" id="agents-connected" className="agents-connected" hidden={!count}
    title={title} aria-label={title} onClick={() => activityCommands().open()}>
    {count ? <>
      <i className={`ph ${lead?.tool ? "ph-pulse" : "ph-robot"}`} aria-hidden="true" />
      <span className="agents-count" aria-hidden="true">{count}</span>
      {lead && <bdi className="agent-name">{lead.name}</bdi>}
      {lead?.tool && <bdi className="agent-tool">{lead.tool}</bdi>}
      <span className="sr-only">{label}</span>
    </> : null}
  </UnstyledButton>;
}

/** The size of the open document, for the zoom pill. */
export function DocumentDimensions() {
  useLocaleRevision();
  const dimensions = useWorkspaceStatus().dimensions;
  return <span id="document-dimensions">{dimensions ?? t("projects.noneOpen")}</span>;
}

export function mountStatusChrome(
  target: HTMLElement,
  onConsent: (consent: UpdateConsent) => void,
  onDismiss: (version: string) => void,
): void {
  mountMantinePortal("status-chrome", target,
    <StatusChrome onConsent={onConsent} onDismiss={onDismiss} />);
}

export function mountAgentIndicator(target: HTMLElement): void {
  mountMantinePortal("agent-indicator", target, <AgentIndicator />);
}

export function setStatusMessage(message: string, kind: "info" | "error" = "info"): void {
  updateSnapshot({ message, kind, second: NOTHING });
}

/** The second line. Each new message on the first line clears it. */
export function setStatusSecond(message: string, kind: "info" | "error" = "info"): void {
  updateSnapshot({ second: { message, kind } });
}

export function currentStatusSecond(): Snapshot["second"] {
  return snapshot.second;
}

export function setStatusKind(kind: "info" | "error"): void {
  updateSnapshot({ kind });
}

export function currentStatusMessage(): string {
  return snapshot.message;
}

export function currentStatusKind(): "info" | "error" {
  return snapshot.kind;
}

export function setDocumentDimensions(value: string | null): void {
  updateSnapshot({ dimensions: value });
}

export function setDefaultPack(defaultPack: DefaultPack): void {
  updateSnapshot({ defaultPack });
}

export function setFontCount(fontCount: number): void {
  updateSnapshot({ fontCount });
}

export function setUpdateStatus(update: UpdateStatus): void {
  updateSnapshot({ update });
}

export function setAgentCount(count: number | null): void {
  if (snapshot.agents === count) return;
  updateSnapshot({ agents: count });
}

export function setConsentVisible(visible: boolean): void {
  updateSnapshot({ consentVisible: visible });
}

export function setUpdateBanner(banner: Banner | null): void {
  updateSnapshot({ banner });
}

export function setSaveIndicator(icon: string, key: SaveKey): void {
  saveIcon = icon;
  saveKey = key;
  saveUpdater?.({ icon, key });
}

export function mountSaveIndicator(target: HTMLElement): void {
  mountMantinePortal("save-indicator", target, <SaveIndicator />);
}
