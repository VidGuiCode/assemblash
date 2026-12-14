import { useSyncExternalStore } from "react";
import { ActionIcon, Button } from "@mantine/core";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { t } from "./i18n.js";
import { DocumentDimensions } from "./status-chrome.js";
import { shortcutHint } from "./shortcuts.js";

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
      <div id="overlay" />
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

/** The zoom pill: document size, zoom controls, Fit, and the hide-panels button. */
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
      <ActionIcon id="panels-toggle" type="button" size={36} variant="subtle" color="gray" aria-pressed={hidden}
        title={panelsLabel} aria-label={panelsLabel}>{icon(hidden ? "ph-eye-slash" : "ph-eye")}</ActionIcon>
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
