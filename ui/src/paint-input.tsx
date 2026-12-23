import { useEffect, useRef, useState } from "react";
import { ActionIcon, Button, ColorInput, ColorSwatch, Group, Popover, ScrollArea, SegmentedControl, Stack, Text, Textarea } from "@mantine/core";
import type { Color, Document } from "./api.js";
import { documentSwatches, recentSwatches } from "./swatches.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { t } from "./i18n.js";
import { sentValues } from "./inspector-controls-mantine.js";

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

function samePaint(left: Color, right: Color): boolean {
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
  const [mode, setMode] = useState<"solid" | "json">(typeof value === "string" || badText !== undefined ? "solid" : "json");
  const [solid, setSolid] = useState(badText ?? initialSolid);
  const [json, setJson] = useState(paintText(value));
  const [unapplied, setUnapplied] = useState(badText !== undefined);
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);
  const [swatches, setSwatches] = useState(false);
  const [picker, setPicker] = useState(closedPicker !== `${id}-solid`);
  const lastCommitted = useRef<Color>(value);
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
    if (typeof lastCommitted.current === "string"
      && /^#[\da-f]{6}$/i.test(lastCommitted.current)
      && /^#([\da-f]{6})ff$/i.test(next)) {
      next = next.slice(0, 7);
    }
    setError("");
    if (samePaint((sentValues.get(id) as Color | undefined) ?? lastCommitted.current, next)) return;
    sentValues.set(id, next);
    recent = recentSwatches(recent, next);
    lastCommitted.current = next;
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
    if (samePaint((sentValues.get(id) as Color | undefined) ?? lastCommitted.current, next)) return;
    sentValues.set(id, next);
    lastCommitted.current = next;
    onCommit(next);
  }

  const editor = <Stack gap="xs" className="paint-input" data-paint-editor={id} data-unapplied-paint={unapplied || undefined}>
    <SegmentedControl
      aria-label={label}
      value={mode}
      onChange={(next) => setMode(next as "solid" | "json")}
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
        onChange={(next) => setSolid(next)}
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
    {swatches && !disabled && <Swatches choose={(color) => { setSolid(color); commitSolid(color); setSwatches(false); }} />}
    </> : <>
      <Textarea
        id={`${id}-json`}
        classNames={{ input: className ? `${className} paint-json` : "paint-json" }}
        label={label}
        value={json}
        onChange={(event) => {
          setJson(event.currentTarget.value);
          setUnapplied(event.currentTarget.value !== paintText(lastCommitted.current));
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
