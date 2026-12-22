import { useState, useSyncExternalStore } from "react";
import { ActionIcon, Button, Kbd, Menu, Text } from "@mantine/core";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { t, type MessageKey } from "./i18n.js";
import { DocumentDimensions } from "./status-chrome.js";
import { bindingHint, shortcutHint } from "./shortcuts.js";
import { pageView, runPageAction, subscribePageView } from "./pages.js";
import { overlaySwitches, subscribeOverlays, toggleOverlay, type OverlayName } from "./page-overlays.js";

const icon = (name: string) => <i className={`ph ${name}`} aria-hidden="true" />;

/**
 * The canvas boundary owns only its stable DOM and standard zoom controls.
 * The controller still owns the PNG image, pointer overlay, and drag preview.
 */
function CanvasSurface() {
  useLocaleRevision();
  return <>
    <div id="canvas" hidden tabIndex={0} aria-label={t("canvas.label")}>
      <img id="canvas-image" alt="" />
      {/* The grid and the print lines. `page-overlays.ts` fills it. */}
      <div id="page-marks" aria-hidden="true" />
      <div id="overlay" />
      {/* The other pages of the project, their labels and the page actions. The controller fills it. */}
      <div id="page-stack" />
    </div>
  </>;
}

let panelsHidden = false;
const panelsListeners = new Set<() => void>();

/** Tell the zoom pill whether the floating panels are hidden. */
export function setPanelsHidden(hidden: boolean): void {
  panelsHidden = hidden;
  for (const listener of panelsListeners) listener();
}

function subscribePanels(listener: () => void): () => void {
  panelsListeners.add(listener);
  return () => { panelsListeners.delete(listener); };
}

/**
 * The page controls: the shown page and the total, the previous and next
 * page, one-click **Add page**, and a menu with the other page actions.
 */
function PageControls() {
  useLocaleRevision();
  const page = useSyncExternalStore(subscribePageView, pageView);
  const last = page.index >= page.count - 1;
  const disabled = page.busy || !page.open;
  // The menu is for the page that showed when it opened.
  const [opened, setOpened] = useState(page);
  return <div className="page-controls" role="group" aria-label={t("pages.label")}>
    <ActionIcon id="page-previous" type="button" size={36} variant="subtle" color="gray"
      disabled={disabled || page.index === 0} onClick={() => runPageAction("previous")}
      title={t("pages.previous")} aria-label={t("pages.previous")}>{icon("ph-caret-up")}</ActionIcon>
    <span id="page-indicator" className="page-indicator" aria-live="polite"
      title={t("pages.shown", { index: page.index + 1, count: page.count })}>
      {t("pages.position", { index: page.index + 1, count: page.count })}
    </span>
    <ActionIcon id="page-next" type="button" size={36} variant="subtle" color="gray"
      disabled={disabled || last} onClick={() => runPageAction("next")}
      title={t("pages.next")} aria-label={t("pages.next")}>{icon("ph-caret-down")}</ActionIcon>
    <Button id="page-add" type="button" variant="subtle" color="gray" disabled={disabled}
      onClick={() => runPageAction("add")} title={t("pages.addTitle")}
      leftSection={icon("ph-plus")}>{t("pages.add")}</Button>
    <Menu position="top-end" shadow="md" withinPortal onOpen={() => { setOpened(page); runPageAction("menuOpens"); }}>
      <Menu.Target>
        <ActionIcon id="page-menu" type="button" size={36} variant="subtle" color="gray" disabled={disabled}
          title={t("pages.more")} aria-label={t("pages.more")}>{icon("ph-dots-three")}</ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item leftSection={icon("ph-copy")} onClick={() => runPageAction("duplicate")}>{t("pages.duplicate")}</Menu.Item>
        <Menu.Item leftSection={icon("ph-images")} onClick={() => runPageAction("addImages")}>{t("pages.addImages")}</Menu.Item>
        <Menu.Divider />
        <Menu.Item leftSection={icon("ph-arrow-up")} disabled={opened.index === 0}
          onClick={() => runPageAction("moveUp")}>{t("pages.moveUp")}</Menu.Item>
        <Menu.Item leftSection={icon("ph-arrow-down")} disabled={opened.index >= opened.count - 1}
          onClick={() => runPageAction("moveDown")}>{t("pages.moveDown")}</Menu.Item>
        <Menu.Divider />
        <Menu.Item leftSection={icon("ph-trash")} color="red" disabled={opened.count <= 1}
          onClick={() => runPageAction("remove")}>{t("pages.remove")}</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  </div>;
}

/** The lines that Studio can draw over a page, then snapping, in the order of the menu. */
export const OVERLAYS = [
  { name: "rulers", label: "view.rulers", icon: "ph-ruler" },
  { name: "grid", label: "view.grid", icon: "ph-grid-four" },
  { name: "margins", label: "view.margins", icon: "ph-selection" },
  { name: "bleed", label: "view.bleed", icon: "ph-crop" },
  { name: "guides", label: "view.guides", icon: "ph-line-segments" },
  { name: "snap", label: "view.snap", icon: "ph-magnet" },
] as const satisfies readonly { name: OverlayName; label: MessageKey; icon: string }[];

/** One switch for each overlay. The menu stays open, so more than one can change. */
function ViewMenu() {
  useLocaleRevision();
  const shown = useSyncExternalStore(subscribeOverlays, overlaySwitches);
  return <Menu id="view-menu" position="top-end" shadow="md" withinPortal closeOnItemClick={false}>
    <Menu.Target>
      <ActionIcon type="button" size={36} variant="subtle" color="gray"
        title={t("view.menu")} aria-label={t("view.menu")}>{icon("ph-ruler")}</ActionIcon>
    </Menu.Target>
    <Menu.Dropdown>
      {OVERLAYS.map(({ name, label }) => <Menu.Item key={name} role="menuitemcheckbox" aria-checked={shown[name]}
        data-overlay={name} leftSection={<i className="ph ph-check" aria-hidden="true" style={{ opacity: shown[name] ? 1 : 0 }} />}
        rightSection={name === "rulers" ? <Kbd size="xs">{shortcutHint("rulers")}</Kbd> : undefined}
        aria-label={t(label)} aria-describedby={name === "snap" ? "snap-hint" : undefined}
        onClick={() => toggleOverlay(name)}>{t(label)}
        {name === "snap" && <Text id="snap-hint" size="xs" c="dimmed" maw={250}>{t("view.snapHint", { key: bindingHint("Mod") })}</Text>}
      </Menu.Item>)}
    </Menu.Dropdown>
  </Menu>;
}

/** The zoom pill: document size, zoom controls, Fit, the view switches, and the hide-panels button. */
function CanvasControls() {
  useLocaleRevision();
  const hidden = useSyncExternalStore(subscribePanels, () => panelsHidden);
  const panelsLabel = `${t(hidden ? "panels.showAll" : "panels.hideAll")} (${shortcutHint("panels.toggle")})`;
  return <>
    <div className="zoom-controls float-surface" role="group" aria-label={t("canvas.zoomLabel")}>
      <Button id="edit-canvas" className="zoom-document" type="button" variant="subtle" color="gray"
        title={t("editor.canvasSizeBackground")} aria-label={t("editor.canvasSizeBackground")}>
        {icon("ph-frame-corners")}<DocumentDimensions />
      </Button>
      <ActionIcon id="zoom-out" type="button" size={36} variant="subtle" color="gray" title={t("canvas.zoomOut")} aria-label={t("canvas.zoomOut")}>{icon("ph-minus")}</ActionIcon>
      <Button id="zoom-value" type="button" title={t("canvas.zoomCurrent")} variant="subtle" color="gray">{t("canvas.zoomFit")}</Button>
      <ActionIcon id="zoom-in" type="button" size={36} variant="subtle" color="gray" title={t("canvas.zoomIn")} aria-label={t("canvas.zoomIn")}>{icon("ph-plus")}</ActionIcon>
      <Button id="zoom-100" type="button" title={t("canvas.zoomSet100")} variant="subtle" color="gray">100%</Button>
      <ActionIcon id="zoom-fit" type="button" size={36} variant="subtle" color="gray" title={t("canvas.zoomFitButton")} aria-label={t("canvas.zoomFitButton")}>{icon("ph-corners-out")}</ActionIcon>
      <ViewMenu />
      <ActionIcon id="panels-toggle" type="button" size={36} variant="subtle" color="gray" aria-pressed={hidden}
        title={panelsLabel} aria-label={panelsLabel}>{icon(hidden ? "ph-eye-slash" : "ph-eye")}</ActionIcon>
      <PageControls />
    </div>
    <p id="canvas-hints" className="canvas-hints" hidden>{icon("ph-hand-grabbing")}<span>{t("canvas.panHint")}</span></p>
  </>;
}

/** Mount the stable preview surface through the editor's shared root. */
export function mountCanvasSurface(target: HTMLElement): void {
  mountMantinePortal("canvas-surface", target, <CanvasSurface />);
}

export function mountCanvasControls(target: HTMLElement): void {
  mountMantinePortal("canvas-controls", target, <CanvasControls />);
}
