import { useEffect, useRef, useState, type ComponentProps } from "react";
import { Button, Group, Select, SimpleGrid, Stack, Table, Text, Textarea, TextInput } from "@mantine/core";
import type { Color, Layer } from "./api.js";
import type { FontSelectorHost } from "./fonts.js";
import { FontFamilyControl } from "./font-selector-mantine.js";
import { PaintInput } from "./paint-input.js";
import { t, type MessageKey } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { editableRun, newRun, patchRun, patchRunPaint, runsChanged, runsKey, startRuns, type RunField, type RunObject, type RunsCapture, type RunsDraft } from "./text-runs.js";

export type RunsSubmit = { status: "applied" } | { status: "refused" | "committed" | "unknown"; error: string };
export interface RunsProps {
  capture: RunsCapture;
  layer: Extract<Layer, { type: "text" }>;
  drafts: Map<string, RunsDraft>;
  disabled: boolean;
  fonts: FontSelectorHost;
  /** The state that the page shows now. An own step can be newer than the drawing of the panel. */
  now(): Pick<RunsCapture, "version" | "revision">;
  submit(draft: RunsDraft): Promise<RunsSubmit>;
  reload(): Promise<string | null>;
}
/** The editors on the screen. The panel can mount a new one while an action of the one before runs. */
const shown = new Set<() => void>();

function RunsEditor(props: RunsProps) {
  useLocaleRevision();
  const [, redraw] = useState(0);
  useEffect(() => {
    const again = () => redraw((value) => value + 1);
    shown.add(again);
    // An action can have ended between the drawing and this moment.
    again();
    return () => { shown.delete(again); };
  }, []);
  const root = useRef<HTMLDivElement>(null);
  const key = runsKey(props.capture);
  const draft = props.drafts.get(key);
  const disabled = props.disabled || !!draft?.reconcile || !!draft?.pending;
  const now = props.now();
  // The version number comes back after an undo. The revision does not.
  const conflict = !!draft && (draft.capture.version !== now.version ||
    (draft.capture.revision ?? now.revision) !== (now.revision ?? draft.capture.revision));
  // From the press on Apply or Reload until the person does something else, the
  // button keeps the keyboard: without it, the next key would be for the page,
  // and Backspace deletes the layer. So it is not really disabled while Studio
  // waits, or when the result is not known. A press does nothing then: see
  // `apply` and `reload`. The mark is for the drawing of the panel: see `panel-focus.ts`.
  const pressed = (button: "apply" | "reload", off: boolean) => {
    const loading = draft?.pending === button;
    return {
      ...(draft?.pending || draft?.error ? { "data-keeps-keyboard": true } : {}),
      ...(loading ? { "aria-busy": true } : {}),
      ...(draft?.pending || off ? { "aria-disabled": true, "data-disabled": true } : {}),
      // Mantine draws the wait, but it also disables the button.
      loading, renderRoot: (root: ComponentProps<"button">) => <button {...root} disabled={button === "apply" && (props.disabled || !!draft && !runsChanged(draft))} />,
    };
  };
  const refresh = () => { for (const again of shown) again(); };
  const focus = (selector: string, answer = false) => requestAnimationFrame(() => {
    const target = root.current ?? [...document.querySelectorAll<HTMLElement>("[data-runs-editor]")].find((element) => element.dataset["runsIdentity"] === key);
    // An answer comes later. The person can type in a different field then.
    // The message has a role that says it, so a button of here keeps the keyboard too.
    const now = document.activeElement;
    if (answer && now && now !== document.body) return;
    target?.querySelector<HTMLElement>(selector)?.focus();
  });
  const save = (next: RunsDraft) => { props.drafts.set(key, next); refresh(); };
  const edit = () => { save(startRuns(props.capture)); focus("#runs-add"); };
  const patch = (index: number, field: RunField, value: unknown) => {
    if (!draft || disabled) return;
    const row = draft.rows[index]!;
    if (!editableRun(row)) return;
    row.raw = patchRun(row.raw, field, value);
    draft.error = "";
    save(draft);
  };
  async function apply() {
    // The draft itself, not the drawing: two presses can come before a drawing.
    if (!draft || props.disabled || draft.pending || draft.reconcile || !runsChanged(draft)) return;
    draft.pending = "apply"; draft.error = ""; save(draft);
    const result = await props.submit(draft);
    draft.pending = false;
    if (result.status === "applied") props.drafts.delete(key);
    else { draft.error = result.error; draft.reconcile = result.status === "committed" || result.status === "unknown"; }
    refresh();
    focus(result.status === "applied" ? "#runs-edit" : "#runs-error", true);
  }
  async function reload() {
    if (!draft || draft.pending) return;
    draft.pending = "reload"; save(draft);
    const error = await props.reload();
    if (error) { draft.pending = false; draft.error = error; save(draft); focus("#runs-error", true); }
    else focus("textarea[data-run-text], #runs-add", true);
  }
  function override(row: RunObject, index: number, field: Exclude<RunField, "text" | "color">, label: MessageKey, inherited: string | number) {
    const value = row[field];
    const active = value != null;
    const id = `run-${draft!.rows[index]!.key}-${field}`;
    const name = `${t("runs.row", { number: index + 1 })}: ${t(label)}`;
    return <Stack gap={4} key={field} style={{ minWidth: 0 }}>
      <Select aria-label={`${name}: ${t("runs.mode")}`} label={t(label)} size="xs" value={active ? "value" : "inherit"}
        data={[{ value: "inherit", label: t("runs.inherit") }, { value: "value", label: t("runs.override") }]} disabled={disabled}
        onChange={(mode) => patch(index, field, mode === "inherit" ? undefined : inherited)} />
      {field === "fontFamily" ? <FontFamilyControl host={props.fonts} label={name} value={String(active ? value : inherited)} disabled={disabled || !active} onCommit={(family) => patch(index, field, family)} />
        : field === "fontStyle" ? <Select id={id} aria-label={name} size="xs" value={String(active ? value : inherited)} disabled={disabled || !active}
          data={[{ value: "normal", label: t("runs.normal") }, { value: "italic", label: t("runs.italic") }]} onChange={(next) => patch(index, field, next)} />
        : <TextInput id={id} aria-label={name} size="xs" type="number" value={String(active ? value : inherited)} disabled={disabled || !active}
          onChange={(event) => { const raw = event.currentTarget.value; patch(index, field, raw === "" ? "" : Number(raw)); }} />}
    </Stack>;
  }
  return <div ref={root} className="runs-editor" data-runs-editor data-runs-identity={key} onKeyDown={(event) => event.stopPropagation()}>
    <Stack gap="xs">
      <Text fw={600}>{t("runs.title")}</Text>
      <Text size="xs" c="dimmed">{t("runs.help")}</Text>
      {!draft ? <Button id="runs-edit" size="xs" variant="light" disabled={props.disabled} onClick={edit}>{t("runs.edit")}</Button> : <>
        {conflict && <Text size="xs" c="orange" role="status">{t("runs.conflict")}</Text>}
        <Table aria-label={t("runs.title")} style={{ tableLayout: "fixed", width: "100%" }}><Table.Tbody>
          {draft.rows.map((row, index) => <Table.Tr key={row.key} data-run-row={row.key}><Table.Td style={{ padding: "8px 0" }}>
            <Stack gap="xs">
              <Group justify="space-between" gap={4}>
                <Text size="sm" fw={600}>{t("runs.row", { number: index + 1 })}</Text>
                <Group gap={4} wrap="wrap">
                  {([[-1, "runs.up"], [1, "runs.down"]] as const).map(([delta, label]) => <Button size="compact-xs" variant="subtle" key={delta}
                    aria-label={`${t(label)}: ${index + 1}`} data-run-move={delta} disabled={disabled || index + delta < 0 || index + delta >= draft.rows.length}
                    onClick={() => { [draft.rows[index], draft.rows[index + delta]] = [draft.rows[index + delta]!, draft.rows[index]!]; save(draft); focus(`[data-run-row="${row.key}"] textarea`); }}>{t(label)}</Button>)}
                  <Button size="compact-xs" variant="subtle" color="red" aria-label={`${t("runs.delete")}: ${index + 1}`} data-run-delete disabled={disabled}
                    onClick={() => { draft.rows.splice(index, 1); save(draft); focus(draft.rows.length ? `[data-run-row="${draft.rows[Math.min(index, draft.rows.length - 1)]!.key}"] textarea` : "#runs-add"); }}>{t("runs.delete")}</Button>
                </Group>
              </Group>
              {!editableRun(row) ? <>
                <Text size="xs" c="orange">{t("runs.unsupported")}</Text>
                <Textarea aria-label={`${t("runs.raw")}: ${index + 1}`} value={JSON.stringify(row.raw, null, 2)} readOnly autosize maxRows={6} />
              </> : <>
                <Textarea data-run-text aria-label={`${t("runs.text")}: ${index + 1}`} label={t("runs.text")} value={row.raw.text} autosize minRows={2} disabled={disabled}
                  onChange={(event) => patch(index, "text", event.currentTarget.value)} />
                <SimpleGrid cols={2} spacing="xs">
                  {override(row.raw, index, "fontFamily", "editor.fontFamily", props.layer.fontFamily)}
                  {override(row.raw, index, "fontSize", "properties.fontSize", props.layer.fontSize)}
                  {override(row.raw, index, "fontWeight", "properties.weight", props.layer.fontWeight ?? 400)}
                  {override(row.raw, index, "fontStyle", "properties.style", props.layer.fontStyle ?? "normal")}
                  {override(row.raw, index, "letterSpacing", "properties.letterSpacing", props.layer.letterSpacing ?? 0)}
                </SimpleGrid>
                <Select size="xs" label={t("properties.colour")} aria-label={`${t("runs.fillMode")}: ${index + 1}`} data-run-fill-mode
                  value={!Object.hasOwn(row.raw, "color") ? "inherit" : row.raw["color"] === null ? "none" : "value"} disabled={disabled}
                  data={[{ value: "inherit", label: t("runs.inherit") }, { value: "none", label: t("runs.noFill") }, { value: "value", label: t("runs.override") }]}
                  onChange={(mode) => patch(index, "color", mode === "inherit" ? undefined : mode === "none" ? null : props.layer.color ?? "#000000")} />
                {Object.hasOwn(row.raw, "color") && row.raw["color"] !== null && <PaintInput key={`${row.key}-${typeof row.raw["color"]}`} id={`run-${row.key}-paint`}
                  label={`${t("properties.colour")}: ${index + 1}`} value={row.raw["color"] as Color} disabled={disabled}
                  onCommit={(paint) => patch(index, "color", patchRunPaint((draft.rows[index]!.raw as RunObject)["color"], paint))} />}
              </>}
            </Stack>
          </Table.Td></Table.Tr>)}
        </Table.Tbody></Table>
        <Group gap="xs">
          <Button id="runs-add" size="xs" variant="light" disabled={disabled} onClick={() => { const row = newRun(draft.rows.length === 0 && draft.capture.runs.length === 0 ? draft.capture.text : ""); draft.rows.push(row); save(draft); focus(`[data-run-row="${row.key}"] textarea`); }}>{t("runs.add")}</Button>
          <Button id="runs-clear" size="xs" variant="light" disabled={disabled || !draft.rows.length} onClick={() => { draft.rows = []; save(draft); focus("#runs-add"); }}>{t("runs.clear")}</Button>
          {draft.rows.some((row) => !editableRun(row)) && <Button id="runs-replace" size="xs" variant="light" disabled={disabled} onClick={() => { const row = newRun(draft.capture.text); draft.rows = [row]; save(draft); focus(`[data-run-row="${row.key}"] textarea`); }}>{t("runs.replace")}</Button>}
        </Group>
        {draft.error && <Text id="runs-error" role="alert" tabIndex={-1} size="xs" c="red">{draft.error}</Text>}
        {(draft.error || conflict) && <Button id="runs-reload" size="xs" variant="light" {...pressed("reload", false)} onClick={() => void reload()}>{t("runs.reload")}</Button>}
        <Group gap="xs">
          <Button id="runs-apply" size="xs" disabled={props.disabled || !runsChanged(draft)} {...pressed("apply", !!draft.reconcile)} onClick={() => void apply()}>{t("runs.apply")}</Button>
          <Button id="runs-cancel" size="xs" variant="default" disabled={!!draft.pending} onClick={() => { props.drafts.delete(key); refresh(); focus("#runs-edit"); }}>{t("runs.cancel")}</Button>
        </Group>
      </>}
    </Stack>
  </div>;
}
let serial = 0;
export function mountRunsEditor(target: HTMLElement, props: RunsProps): () => void {
  return mountMantinePortal(`text-runs-${++serial}`, target, <RunsEditor {...props} />);
}
