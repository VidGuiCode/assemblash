// The dialog that puts the guides of a layout on the page: columns or a grid.
//
// It shows the page of the store of `showGuides`, so it always draws the size,
// margins and guides that Studio has now. What the person confirms is exactly
// what is drawn: `layoutKey` goes with the edit, and `editedGuides` refuses the
// edit when the canvas has another key.
//
// While it is open, no key reaches the page behind it: see `keepKeyboard`.

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Button, Flex, Modal, Radio, Stack, Text } from "@mantine/core";
import { guideProblemMessage, useGuideView, type GuideView } from "./guides-mantine.js";
import { guidesOf, layoutKey, layoutLines, LAYOUTS, MAX_GUIDES, onPage, sameLayout, unreadableGuides, editedGuides, GuideProblem,
  type GuideEdit, type LayoutArea, type LayoutName } from "./guides.js";
import { formatCount, formatNumber, t, type MessageKey } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { safeMargins } from "./measure.js";
import { judgePresses, type PressEvent } from "./presses.js";

export const LAYOUT_BUTTON = "guides-layout";

export interface LayoutHost<Target> {
  /** The page on the screen, for a dialog that opens now, and its name in the store. */
  target(): { target: Target; page: string } | null;
  /** Makes the edit. A problem says that nothing was sent. */
  apply(edit: GuideEdit, target: Target): GuideProblem | null;
  /** Whether the canvas form has a size or margins that the person did not apply. */
  waits(target: Target): boolean;
  /** Gets the keyboard when the button of the dialog is not on the page. */
  canvas: HTMLElement;
}

const NAMES: Record<LayoutName, MessageKey> = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" };
const DIALOGS = 'dialog, [role="dialog"], [role="alertdialog"]';

/** Something with the keyboard that is not the page: this dialog, or one that opened above it. */
const inDialog = (element: Element | null): boolean =>
  element !== null && element.isConnected && element.closest(DIALOGS) !== null && !element.matches(":disabled");

/**
 * Keeps the keyboard in the dialog until it closes. A control that goes away or
 * goes off gives the focus to the page, where Delete removes a layer. So each
 * key passes here first: one that is not for a dialog does nothing.
 *
 * The key that closed the dialog can still be down. Its repeats are not for the
 * button or the page that has the focus then.
 */
function keepKeyboard(focus: () => void, close: () => void): () => void {
  const back = (): void => { if (!inDialog(document.activeElement)) focus(); };
  const later = (): void => { window.setTimeout(() => { if (open) back(); }, 0); };
  let open = true;
  let closedAt = 0;
  const stop = (event: Event): void => { event.preventDefault(); event.stopImmediatePropagation(); };
  const key = (event: KeyboardEvent): void => {
    if (!open) {
      // The dialog can close before this listener gets the same press.
      if (event.timeStamp <= closedAt) return;
      if (event.type === "keydown" && event.repeat) return stop(event);
      window.removeEventListener("keydown", key, true);
      window.removeEventListener("keyup", key, true);
      return;
    }
    if (event.type !== "keydown") return;
    if (event.target instanceof Element && inDialog(event.target)) return;
    stop(event);
    if (event.key === "Escape") close();
    else back();
  };
  window.addEventListener("keydown", key, true);
  window.addEventListener("keyup", key, true);
  document.addEventListener("focusin", later, true);
  document.addEventListener("focusout", later, true);
  return () => {
    open = false;
    closedAt = performance.now();
    document.removeEventListener("focusin", later, true);
    document.removeEventListener("focusout", later, true);
  };
}

/** The canvas that the dialog draws, or `null` when it is closed. */
const drawing = (): string | null => document.querySelector<HTMLElement>("#layout-guides [data-layout-key]")?.dataset["layoutKey"] ?? null;

/**
 * The page can change below a press, and a browser gives the click of a finger
 * to what is there at its end. So no control of the dialog gets a click whose
 * press began on another drawing. `presses.ts` has the rule.
 */
function guardPresses(): void {
  const counts = judgePresses((run) => { window.setTimeout(run, 0); });
  for (const type of ["pointerdown", "pointercancel", "keydown", "keyup", "click"]) {
    window.addEventListener(type, (event) => {
      if (counts(event as PressEvent, drawing()) || !(event.target instanceof Element) || !event.target.closest("[data-layout-key]")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  }
}

function Preview({ canvas, lines }: { canvas: GuideView["canvas"]; lines: readonly { axis: string; position: number }[] }) {
  const { width, height } = canvas;
  const safe = safeMargins(canvas);
  const line = ({ axis, position }: { axis: string; position: number }, key: number, className: string) => axis === "vertical"
    ? <line key={key} className={className} x1={position} x2={position} y1={0} y2={height} />
    : <line key={key} className={className} x1={0} x2={width} y1={position} y2={position} />;
  return <svg className="layout-preview" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
    <rect className="layout-page" width={width} height={height} />
    {safe && <rect className="layout-safe" x={safe.left} y={safe.top} width={width - safe.left - safe.right} height={height - safe.top - safe.bottom} />}
    {guidesOf(canvas).filter((guide) => onPage(canvas, guide)).map((guide, at) => line(guide, at, "layout-old"))}
    {lines.map((one, at) => line(one, at, "layout-new"))}
  </svg>;
}

function Content({ view, waits, apply, close, focus }: {
  view: GuideView; waits: boolean; apply(edit: GuideEdit): GuideProblem | null; close(): void; focus: { current: () => void };
}) {
  const { canvas } = view;
  const key = layoutKey(canvas);
  const [name, setName] = useState<LayoutName>("columns3");
  const [area, setArea] = useState<LayoutArea>("page");
  /** The canvas that the person chose for. Another one gives a message until the next choice. */
  const [chosenFor, setChosenFor] = useState(key);
  const [refused, setRefused] = useState<GuideProblem | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const alert = useRef<HTMLParagraphElement>(null);

  const unreadable = unreadableGuides(canvas);
  const safe = safeMargins(canvas);
  const guides = guidesOf(canvas);
  const outside = guides.filter((guide) => !onPage(canvas, guide)).length;
  const layout = unreadable || (area === "safe" && !safe) ? null : layoutLines(canvas, name, area);
  const edit: GuideEdit | null = layout && { kind: "layout", seen: key, lines: layout.lines };
  let problem: string | null = null;
  if (unreadable) problem = t("guides.unreadable");
  else if (area === "safe" && !safe) problem = t("layouts.marginsGone");
  else if (!edit) problem = t("layouts.tooSmall");
  else if (sameLayout(canvas, layout!.lines)) problem = t("layouts.same");
  else {
    // The rules of the edit itself, so that the button is off for each refusal.
    try { editedGuides(edit, canvas); } catch (error) {
      if (!(error instanceof GuideProblem)) throw error;
      problem = guideProblemMessage(error);
    }
  }
  const changed = chosenFor !== key;
  const choose = <Choice,>(set: (value: Choice) => void) => (value: string): void => {
    set(value as Choice);
    setChosenFor(key);
    setRefused(null);
  };

  focus.current = () => {
    const to = alert.current ?? root.current?.querySelector<HTMLElement>("input[type=radio]:checked:not(:disabled)")
      ?? root.current?.closest<HTMLElement>("[role=dialog]");
    to?.focus({ preventScroll: true });
  };
  // A control that had the focus can be gone or off after each drawing.
  useLayoutEffect(() => { if (!inDialog(document.activeElement)) focus.current(); });

  const fact = (id: string, label: ReactNode, value: ReactNode) => <><dt>{label}</dt><dd data-fact={id}>{value}</dd></>;
  return <Stack ref={root} gap="md" data-layout-key={key} onKeyDownCapture={(event) => {
    // A key that is still down is not an answer.
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  }}>
    <Radio.Group name="layout-name" value={name} onChange={choose(setName)} label={t("layouts.layout")}>
      <Flex gap="md" wrap="wrap" mt="xs">
        {(Object.keys(LAYOUTS) as LayoutName[]).map((one) =>
          <Radio key={one} value={one} label={t(NAMES[one])} data-autofocus={one === name ? "" : undefined} />)}
      </Flex>
    </Radio.Group>
    <Radio.Group name="layout-area" value={area} onChange={choose(setArea)} label={t("layouts.area")}>
      <Flex gap="md" wrap="wrap" mt="xs">
        <Radio value="page" label={t("layouts.page")} />
        <Radio value="safe" label={t("layouts.safe")} disabled={!safe} description={safe ? undefined : t("layouts.noMargins")} />
      </Flex>
    </Radio.Group>
    {!unreadable && <Preview canvas={canvas} lines={layout?.lines ?? []} />}
    <dl className="step-facts">
      {fact("size", t("layouts.pageSize"), t("layouts.size", { width: formatNumber(canvas.width), height: formatNumber(canvas.height) }))}
      {layout && fact("lines", t("layouts.newLines"), formatNumber(layout.lines.length))}
      {layout && (LAYOUTS[name].y > 1
        ? fact("cell", t("layouts.cell"), t("layouts.size", { width: formatNumber(layout.cell.width), height: formatNumber(layout.cell.height) }))
        : fact("cell", t("layouts.column"), t("guides.readout", { position: formatNumber(layout.cell.width) })))}
    </dl>
    {guides.length > 0 && <Text size="sm" data-fact="replaces">
      {[formatCount("layouts.replaces", guides.length), outside ? formatCount("layouts.outside", outside) : "", t("layouts.undo")].filter(Boolean).join(" ")}
    </Text>}
    {waits && <Text size="sm" role="status" data-fact="waits">{t("layouts.waits")}</Text>}
    {(changed || refused) && <Text key={`alert ${key}`} ref={alert} size="sm" fw={600} role="alert" tabIndex={-1} data-fact="changed">
      {refused ? guideProblemMessage(refused) : t("layouts.changed")}
    </Text>}
    {problem && <Text size="sm" role="status" data-fact="problem">{problem}</Text>}
    {/* Another canvas gets new buttons, so the focus goes to the message and Enter does not confirm. */}
    <Flex key={`buttons ${key}`} justify="flex-end" gap="sm" wrap="wrap">
      <Button type="button" variant="default" data-layout-cancel onClick={close}>{t("common.cancel")}</Button>
      <Button type="button" data-layout-apply data-once disabled={problem !== null} onClick={() => {
        const reason = edit && apply(edit);
        if (reason) setRefused(reason);
        else close();
      }}>{t(guides.length ? "layouts.replace" : "layouts.add")}</Button>
    </Flex>
  </Stack>;
}

interface Opened<Target> { target: Target; page: string; count: number }

function LayoutGuides<Target>({ host, controller }: { host: LayoutHost<Target>; controller: Partial<LayoutDialog> }) {
  useLocaleRevision();
  const now = useGuideView();
  const [asked, setAsked] = useState<Opened<Target> | null>(null);
  const focus = useRef<() => void>(() => {});
  controller.open = () => {
    const shown = host.target();
    if (shown) setAsked((before) => ({ ...shown, count: (before?.count ?? 0) + 1 }));
  };
  const close = (): void => setAsked(null);
  // At once: what opens next gets the keyboard, and gives it back to the canvas.
  // The panel with the button can be drawn again before that.
  const other = useRef(false);
  controller.close = () => {
    other.current = true;
    flushSync(close);
    other.current = false;
  };
  // Another page, project or no page closes the dialog, and it stays closed.
  const view = asked && now?.page === asked.page ? now : null;
  const opened = asked !== null && view !== null;
  useEffect(() => { if (asked && !view) setAsked(null); });
  useLayoutEffect(() => {
    if (!opened) return;
    const release = keepKeyboard(() => focus.current(), close);
    return () => {
      release();
      if (inDialog(document.activeElement) && !document.activeElement!.closest("#layout-guides")) return;
      // Hidden panels keep the button, and it does not take the focus.
      const button = document.getElementById(LAYOUT_BUTTON);
      if (!other.current) button?.focus({ preventScroll: true });
      if (!button || document.activeElement !== button) host.canvas.focus({ preventScroll: true });
    };
  }, [opened]);
  return <Modal id="layout-guides" data-state={opened ? "open" : "closed"} opened={opened} onClose={close} title={t("layouts.title")}
    centered size="min(34rem, calc(100vw - 2rem))" padding="lg" closeOnClickOutside={false} returnFocus={false}
    transitionProps={{ duration: 0 }} closeButtonProps={{ "aria-label": t("common.close") }}>
    {asked && view && <Content key={asked.count} view={view} waits={host.waits(asked.target)} apply={(edit) => host.apply(edit, asked.target)} close={close} focus={focus} />}
  </Modal>;
}

export interface LayoutDialog {
  /** Opens the dialog for the page on the screen. */
  open(): void;
  /** For another dialog that opens now. */
  close(): void;
}

/** Mounts the dialog one time. */
export function mountLayoutGuides<Target>(host: LayoutHost<Target>): LayoutDialog {
  const root = window.document.createElement("div");
  root.dataset["island"] = "layout-guides";
  window.document.body.append(root);
  const controller: Partial<LayoutDialog> = {};
  guardPresses();
  mountMantinePortal("layout-guides", root, <LayoutGuides host={host} controller={controller} />);
  return { open: () => controller.open?.(), close: () => controller.close?.() };
}
