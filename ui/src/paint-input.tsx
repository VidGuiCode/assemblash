import { useEffect, useRef, useState } from "react";
import { ActionIcon, Button, ColorInput, ColorSwatch, Group, Popover, ScrollArea, SegmentedControl, Stack, Text, Textarea } from "@mantine/core";
import type { Color, Document } from "./api.js";
import { documentSwatches, recentSwatches } from "./swatches.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { t } from "./i18n.js";
import { editWaits } from "./waiting-edits.js";

// Recents belong to this editor session. Do not copy document colours into browser storage.
let recent: string[] = [];
let current: Document | null = null;
let cached: string[] | null = null;
export function setPaintDocument(doc: Document | null): void {
  if (current !== doc) { current = doc; cached = null; }
}

function Swatches({ choose }: { choose(value: string): void }) {
  const palette = cached ??= current ? documentSwatches(current) : [];
  return <ScrollArea.Autosize mah={144}>
    {([["recent", recent], ["document", palette]] as const).map(([name, colors]) => colors.length > 0 &&
      <Stack gap={4} mb={4} key={name} data-swatches={name}>
        <Text size="xs" c="dimmed">{t(name === "recent" ? "paint.recent" : "paint.document")}</Text>
        <Group gap={4} role="group" aria-label={t(name === "recent" ? "paint.recent" : "paint.document")}>
          {colors.map((color) => <ColorSwatch component="button" type="button" key={color} color={color} size={24}
            title={color} aria-label={color} style={{ cursor: "pointer" }} onClick={() => choose(color)} />)}
        </Group>
      </Stack>)}
  </ScrollArea.Autosize>;
}

/** The field that gets the keyboard back after a save. Its picker does not open again by itself. */
let closedPicker: string | null = null;
export function keepPickerClosed(id: string | null): void { closedPicker = id; }
/** The control whose dropdown stays open when the panel is drawn again. */
let openPopover: string | null = null;
export function keepPopoverOpen(id: string | null): void { openPopover = id; }

/**
 * The text of a gradient that the person did not apply yet, by control. The
 * control is made again after each save, and the text must stay. `from` is the
 * paint that the text started from. `sent` is set by the button that applies it.
 */
interface PaintDraft { json: string; from: string; sent: boolean }
const paintDrafts = new Map<string, PaintDraft>();
/** The controls that show the text of a gradient, also for a paint that is one colour. */
const shownAsText = new Set<string>();
export function dropPaintDrafts(): void { paintDrafts.clear(); shownAsText.clear(); }

function isPaint(json: string, value: Color): boolean {
  try { return equalPaints(JSON.parse(json), value); } catch { return false; }
}

/** The draft that is still open. A draft that was sent is done when the paint changed. */
function openDraft(id: string, value: Color): PaintDraft | null {
  const draft = paintDrafts.get(id);
  if (draft?.sent && (paintText(value) !== draft.from || isPaint(draft.json, value))) paintDrafts.delete(id);
  return paintDrafts.get(id) ?? null;
}

export interface PaintInputProps {
  id: string;
  label: string;
  value: Color;
  className?: string;
  compact?: boolean;
  disabled?: boolean;
  onCommit(value: Color): void;
  /** Text to start with that is no colour. */
  badText?: string;
  /** Tells the text of the colour field while it is no colour, else `undefined`. */
  onBadText?(text: string | undefined): void;
  clear?: { label: string; className?: string; title?: string; disabled?: boolean; onClear(): void };
}

const SOLID = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;

function paintText(value: Color): string {
  return typeof value === "string" ? value : JSON.stringify(value, null, 2);
}

function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort().map((key) =>
      `${JSON.stringify(key)}:${canonicalJson((value as Record<string, unknown>)[key])}`,
    ).join(",")}}`;
  }
  return JSON.stringify(value);
}

/** Whether two paints are the same, also with another spelling of a colour. */
export function equalPaints(left: unknown, right: unknown): boolean {
  if (typeof left === "string" && typeof right === "string") {
    const rgba = (value: string) => {
      const match = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(value);
      return match ? `${match[1]!.toLowerCase()}${(match[2] ?? "ff").toLowerCase()}` : value;
    };
    return rgba(left) === rgba(right);
  }
  return canonicalJson(left) === canonicalJson(right);
}

export function PaintInput({ id, label, value, className, compact = false, disabled = false, onCommit, badText, onBadText, clear }: PaintInputProps) {
  const localeRevision = useLocaleRevision();
  const initialSolid = typeof value === "string" ? value : "#000000";
  // The form of the page keeps its own drafts.
  const [draft] = useState(() => (onBadText ? null : openDraft(id, value)));
  const [mode, setMode] = useState<"solid" | "json">(!draft && !(shownAsText.has(id) && !onBadText) && (typeof value === "string" || badText !== undefined) ? "solid" : "json");
  const [solid, setSolid] = useState(badText ?? initialSolid);
  const [json, setJson] = useState(draft?.json ?? paintText(value));
  const [unapplied, setUnapplied] = useState(badText !== undefined || draft !== null);
  const [error, setError] = useState(draft && !draft.sent && draft.from !== paintText(value) ? t("paint.jsonOlder") : "");
  const [opened, setOpened] = useState(compact && openPopover === id);
  const [swatches, setSwatches] = useState(false);
  const [picker, setPicker] = useState(closedPicker !== `${id}-solid`);
  // The person changed the colour, and it did not go out yet. The control keeps
  // no colour to compare with: the edit compares with the page when it is written.
  const changed = useRef(false);
  // Typed text is a colour now and then before it is complete. It is sent with
  // Enter or at the end. A colour of the picker is sent at once.
  const typing = useRef(false);
  useEffect(() => {
    const stop = () => { typing.current = false; };
    window.addEventListener("pointerdown", stop, true);
    return () => window.removeEventListener("pointerdown", stop, true);
  }, []);
  void localeRevision;
  useEffect(() => { onBadText?.(mode === "solid" && !SOLID.test(solid.trim()) ? solid : undefined); }, [mode, solid]);

  function commitSolid(raw: string): void {
    let next = raw.trim();
    if (!SOLID.test(next)) {
      setUnapplied(true);
      return;
    }
    setUnapplied(false);
    // Mantine's `hexa` input adds `ff` when a person enters six digits. Keep
    // the established six-digit document spelling when the current colour
    // also uses that spelling; save eight digits when alpha is meaningful.
    if (typeof value === "string"
      && /^#[\da-f]{6}$/i.test(value)
      && /^#([\da-f]{6})ff$/i.test(next)) {
      next = next.slice(0, 7);
    }
    setError("");
    if (!changed.current) return;
    changed.current = false;
    recent = recentSwatches(recent, next);
    onCommit(next);
  }

  function commitJson(): void {
    let parsed: unknown;
    try {
      parsed = JSON.parse(json);
    } catch {
      setError(t("paint.jsonSyntaxError"));
      return;
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || !("kind" in parsed)) {
      setError(t("paint.jsonObjectError"));
      return;
    }
    setError("");
    const next = parsed as Color;
    setUnapplied(false);
    const open = paintDrafts.get(id);
    if (open) Object.assign(open, { sent: true, from: paintText(value) });
    onCommit(next);
  }

  const editor = <Stack gap="xs" className="paint-input" data-paint-editor={id} data-unapplied-paint={unapplied || undefined}>
    <SegmentedControl
      aria-label={label}
      value={mode}
      onChange={(next) => {
        if (next === "solid") paintDrafts.delete(id);
        if (next === "json") shownAsText.add(id); else shownAsText.delete(id);
        setMode(next as "solid" | "json");
      }}
      data={[
        { value: "solid", label: t("paint.solid") },
        { value: "json", label: t("paint.json") },
      ]}
      disabled={disabled}
      size="xs"
    />
    {mode === "solid" ? <><Group align="end" wrap="nowrap" gap="xs">
      <ColorInput
        id={`${id}-solid`}
        classNames={className ? { input: className } : undefined}
        label={label}
        value={solid}
        format="hexa"
        fixOnBlur={false}
        withPicker={picker}
        onPointerDown={() => setPicker(true)}
        disabled={disabled}
        // An input that leaves the text the same gives no `onChange`.
        onInput={() => { if (editWaits()) changed.current = true; }}
        onChange={(next) => { changed.current = true; setSolid(next); }}
        onChangeEnd={(next) => { if (!typing.current) commitSolid(next); }}
        onKeyDown={(event) => {
          typing.current = event.key !== "Enter";
          if (event.key === "Enter" && !event.nativeEvent.isComposing) commitSolid(event.currentTarget.value);
        }}
        onPaste={() => { typing.current = true; }}
        onBlur={(event) => commitSolid(event.currentTarget.value)}
        aria-label={label}
        data-paint-solid={id}
        rightSection={<ActionIcon variant="subtle" size="sm" type="button" disabled={disabled}
          aria-expanded={swatches} data-swatches-trigger={id} aria-label={t("paint.swatches")}
          title={t("paint.swatches")} onClick={() => setSwatches(!swatches)}>
          <i className="ph ph-swatches" aria-hidden="true" />
        </ActionIcon>}
        style={{ flex: 1 }}
      />
      {clear ? <Button type="button" size="sm" variant="light" className={clear.className}
        title={clear.title} disabled={disabled || clear.disabled} onClick={clear.onClear}>{clear.label}</Button> : null}
    </Group>
    {swatches && !disabled && <Swatches choose={(color) => { changed.current = true; setSolid(color); commitSolid(color); setSwatches(false); }} />}
    </> : <>
      <Textarea
        id={`${id}-json`}
        classNames={{ input: className ? `${className} paint-json` : "paint-json" }}
        label={label}
        value={json}
        onChange={(event) => {
          setJson(event.currentTarget.value);
          const text = event.currentTarget.value;
          const open = text !== paintText(value);
          setUnapplied(open);
          if (open && !onBadText) paintDrafts.set(id, { json: text, from: paintDrafts.get(id)?.from ?? paintText(value), sent: false });
          else paintDrafts.delete(id);
        }}
        minRows={4}
        autosize
        disabled={disabled}
        error={error || undefined}
        aria-label={label}
        data-paint-json={id}
      />
      <Group justify="space-between" align="center">
        <Text size="xs" c="dimmed">{t("paint.jsonHint")}</Text>
        <Group gap="xs"><Button id={`${id}-apply-json`} type="button" size="xs" variant="light" disabled={disabled} onClick={commitJson}>{t("paint.applyJson")}</Button>
          {clear ? <Button type="button" size="xs" variant="light" className={clear.className}
            title={clear.title} disabled={disabled || clear.disabled} onClick={clear.onClear}>{clear.label}</Button> : null}</Group>
      </Group>
    </>}
    {error ? <Text size="xs" c="red" role="alert">{error}</Text> : null}
  </Stack>;

  if (!compact) return editor;

  const swatchStyle = typeof value === "string"
    ? { backgroundColor: value }
    : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return <Popover id={id} opened={opened} onChange={setOpened} position="bottom-start" offset={6}
    width="min(20rem, calc(100vw - 1rem))" withinPortal trapFocus returnFocus zIndex={400} shadow="md">
    <Popover.Target>
      <ActionIcon className="paint-swatch-trigger" type="button" variant="default"
        aria-label={label} title={label} aria-haspopup="dialog" aria-expanded={opened}
        data-paint-trigger={id} disabled={disabled}
        data-unapplied-paint={unapplied || undefined}
        onClick={() => setOpened((current) => !current)}>
        <span className="paint-swatch" aria-hidden="true" style={swatchStyle} />
      </ActionIcon>
    </Popover.Target>
    <Popover.Dropdown className="paint-popover" data-paint-popover={id}>
      {editor}
    </Popover.Dropdown>
  </Popover>;
}

let nextPaintId = 0;

/** Mount one shared solid/gradient editor into the current inspector field. */
export function mountPaintInput(target: HTMLElement, props: PaintInputProps): () => void {
  return mountMantinePortal(`paint-${++nextPaintId}`, target, <PaintInput {...props} />);
}
