import { memo, useCallback, useId, useMemo, useState } from "react";
import { Button, Modal } from "@mantine/core";
import { activityCommands, useActivity, type ActivityEntry } from "./activity.js";
import type { Operation, StepInfo } from "./api.js";
import { formatCount, getLocale, t, type MessageKey } from "./i18n.js";
import { useLocaleRevision } from "./mantine-root.js";

const icon = (name: string) => <i className={`ph ph-${name}`} aria-hidden="true" />;

const operations = {
  updateCanvas: "activity.canvas",
  create: "activity.created",
  update: "activity.updated",
  delete: "activity.deleted",
  duplicate: "activity.duplicated",
  move: "activity.moved",
  resize: "activity.resized",
  rotate: "activity.rotated",
  reorder: "activity.reordered",
  group: "activity.grouped",
  ungroup: "activity.ungrouped",
  setVisible: "activity.visibility",
  setLocked: "activity.lock",
  rename: "activity.renamed",
  align: "activity.aligned",
  centerOnCanvas: "activity.centered",
  distribute: "activity.distributed",
  snapTo: "activity.snapped",
  definePreset: "activity.definePreset",
  deletePreset: "activity.deletePreset",
  defineSlot: "activity.defineSlot",
  updateSlot: "activity.updateSlot",
  removeSlot: "activity.removeSlot",
  applyPreset: "activity.applyPreset",
  setLayerMeta: "activity.metadata",
  insertPage: "activity.pageInserted",
  insertPages: "activity.pagesInserted",
  movePage: "activity.pageMoved",
  removePage: "activity.pageRemoved",
  batch: "activity.batch",
} satisfies Record<Operation["op"] | "insertPage" | "insertPages" | "movePage" | "removePage" | "batch", MessageKey>;

export function operationLabel({ kind, operation }: Pick<ActivityEntry, "kind" | "operation">): string {
  if (kind === "undone") return t("activity.undone");
  if (kind === "redone") return t("activity.redone");
  if (kind === "batchApplied") return t("activity.batch");
  return operation && Object.hasOwn(operations, operation)
    ? t(operations[operation as keyof typeof operations])
    : t("activity.changed");
}

/** The kind of change of an undo step. A batch has a name of its own from its client. */
export function stepLabel(step: StepInfo): string {
  const kind = operationLabel({ kind: "applied", operation: step.operation ?? null });
  return step.operation === "batch" && step.label && step.actor.detail !== STUDIO ? `${kind}: ${step.label}` : kind;
}

/** Who made an undo step. Two windows of Studio have the same name. */
export function stepActor({ actor }: StepInfo): string {
  if (actor.kind === "human" && actor.detail === STUDIO) return t("steps.studio");
  const kind = actor.kind === "human" ? t("steps.person") : actorLabel(actor.kind);
  return actor.detail ? `${kind} (${actor.detail})` : kind;
}

/** The name that this interface gives with its changes. */
const STUDIO = "reference UI";

export function actorLabel(actor: string): string {
  switch (actor) {
    case "agent": return t("activity.agent");
    case "human": return t("activity.you");
    case "cli": return t("activity.cli");
    case "script": return t("activity.script");
    case "adapter": return t("activity.adapter");
    default: return t("activity.otherClient");
  }
}

/** Every connected agent stays identifiable even on a narrow screen. */
function Presence() {
  useLocaleRevision();
  const agents = useActivity("agents");
  if (agents.length === 0) return null;
  return <section className="activity-presence">
    <strong>{formatCount("agents.connected", agents.length)}</strong>
    <ul>
      {agents.map(({ name, tool }, index) =>
        <li key={index}>
          {icon(tool ? "pulse" : "robot")}
          <bdi title={name}>{name || t("activity.agent")}</bdi>
          {tool && <bdi className="activity-tool" title={tool}>{tool}</bdi>}
        </li>)}
    </ul>
  </section>;
}

export function dateFormats(locale: string) {
  const language = locale === "pseudo" ? "en" : locale;
  return {
    short: new Intl.DateTimeFormat(language, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle: "medium" }),
  };
}

const ActivityRow = memo(function ActivityRow({ entry, workspace, dates, onAction }: {
  entry: ActivityEntry;
  workspace: boolean;
  dates: ReturnType<typeof dateFormats>;
  onAction?(): void;
}) {
  useLocaleRevision();
  const reasonId = useId();
  // The CLI can attribute a change to an agent. The journal actor, not
  // the transport, determines whether this is an agent edit.
  const actor = entry.source === "cli" ? "cli" : entry.actor.kind;
  const badge = actorLabel(actor);
  const detail = actor === "human" && entry.actor.detail === "reference UI" ? null : entry.actor.detail;
  const time = entry.recordedAt ? new Date(entry.recordedAt) : null;
  const layer = entry.layerName || entry.layerId;
  const agentEdit = entry.actor.kind === "agent" && (entry.kind === "applied" || entry.kind === "batchApplied");
  const focusLabel = layer && t("activity.focus", { layer });
  return <li className="activity-row" data-actor={actor} data-project={entry.project}
    data-transaction={entry.transaction}>
    <div className="activity-byline">
      <span className="activity-badge">{badge}</span>
      {actor === "cli" && entry.actor.kind === "agent" && <span className="activity-badge">{t("activity.agent")}</span>}
      {detail && detail !== badge && <bdi className="activity-name" title={detail}>{detail}</bdi>}
      {time && Number.isFinite(time.valueOf()) &&
        <time dateTime={time.toISOString()} title={dates.full.format(time)}>{dates.short.format(time)}</time>}
    </div>
    {workspace && <bdi className="activity-project" title={entry.project}>{entry.projectName || entry.project}</bdi>}
    <strong className="activity-operation">{operationLabel(entry)}</strong>
    {entry.layerId && focusLabel &&
      <Button className="activity-focus" type="button" size="compact-xs" color="gray" variant="subtle"
        title={entry.canFocus ? focusLabel : t("activity.layerMissing")} aria-label={focusLabel}
        disabled={!entry.canFocus} leftSection={icon("crosshair")}
        onClick={() => { onAction?.(); activityCommands().focus(entry); }}><bdi>{layer}</bdi></Button>}
    {agentEdit && <div className="activity-revert">
      <Button className="activity-undo" type="button" size="compact-xs" variant="default" disabled={!entry.canUndo}
        aria-describedby={entry.canUndo ? undefined : reasonId} leftSection={icon("arrow-counter-clockwise")}
        onClick={() => { onAction?.(); activityCommands().undo(entry); }}>{t("activity.undo")}</Button>
      {!entry.canUndo && <small id={reasonId}>
        {t(entry.canUndo === undefined ? "activity.unsupported" : "activity.laterChanges")}
      </small>}
    </div>}
  </li>;
});

/** Both views use the same operation labels and the same guarded commands. */
export function ActivityView({ scope, onAction }: { scope: "workspace" | "project"; onAction?(): void }) {
  useLocaleRevision();
  const entries = useActivity(scope);
  const locale = getLocale();
  const dates = useMemo(() => dateFormats(locale), [locale]);
  return <div className="activity-view">
    <Presence />
    {entries.length === 0
      ? <p className="activity-empty">{icon("pulse")}{t(scope === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")}</p>
      : <ol className="activity-feed" aria-label={t(scope === "workspace" ? "activity.workspace" : "activity.tab")}>
        {entries.map((entry) => <ActivityRow
          key={`${entry.project}/${entry.transaction}`} entry={entry} workspace={scope === "workspace"}
          dates={dates} onAction={onAction} />)}
      </ol>}
  </div>;
}

/** On Home the feed covers all projects. Do not mount its rows until asked. */
export function HomeActivity() {
  useLocaleRevision();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return <>
    <Button id="home-activity-toggle" type="button" variant="default" leftSection={icon("pulse")}
      aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>{t("activity.tab")}</Button>
    <Modal opened={open} onClose={close} title={t("activity.workspace")}
      closeButtonProps={{ "aria-label": t("common.close") }} size="sm" centered>
      {open && <div id="home-activity"><ActivityView scope="workspace" onAction={close} /></div>}
    </Modal>
  </>;
}
