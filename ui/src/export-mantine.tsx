// Mantine controls for the editor's export modal.

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button, Checkbox, Group, Modal, NumberInput, Paper, SimpleGrid, Stack, Text, TextInput } from "@mantine/core";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";

import * as api from "./api.js";
import {
  DEFAULT_JPEG_QUALITY,
  DEFAULT_PAGE_SIZE,
  DEFAULT_PDF_MODE,
  dimensionsFor,
  downloadTargetFor,
  exportOptionsFor,
  FORMATS,
  hasBleed,
  PDF_MODES,
  PDF_PAGE_SIZES,
  pdfFallbackWarningsFrom,
  pdfPageLayoutFor,
  RESOLUTIONS,
  roundMm,
} from "./export.js";
import type { ExportFormat, PdfFallbackWarning, PdfPageLayout } from "./export.js";
import { formatCount, formatNumber, t } from "./i18n.js";
import { refusalMessage } from "./refusals.js";
import type { Document } from "./api.js";

/** Opacity of a choice that the chosen format cannot use. */
const DISABLED_CHOICE_OPACITY = 0.5;

// These are Paper buttons. A fixed light red background makes the dark
// theme's light labels unreadable. Use the same tokens for all three groups.
function choiceStyle(selected: boolean, disabled = false) {
  return {
    textAlign: "left",
    cursor: disabled ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: disabled ? DISABLED_CHOICE_OPACITY : 1,
    ...(selected ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)",
    } : {}),
  } as const;
}

/** The page set of the visible tab, as the export dialog needs it. */
export interface ExportPageSet {
  set: string;
  count: number;
}

interface ExportHost {
  project(): string | null;
  document(): Document | null;
  /** The page set the visible tab belongs to, or `null`. */
  pageSet(): ExportPageSet | null;
  say(message: string, kind?: "info" | "error"): void;
  guard(what: string, run: () => Promise<void>): Promise<void>;
}

function byId<T extends HTMLElement>(id: string): T {
  const node = window.document.getElementById(id);
  if (!node) throw new Error(`missing element #${id}`);
  return node as T;
}

function safeName(value: string): string {
  const cleaned = value.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 60);
  return cleaned || "assemblash-export";
}

function humanBytes(bytes: number): string {
  if (bytes < 1024) return t("export.bytes", { count: formatNumber(bytes) });
  if (bytes < 1024 * 1024) return `${formatNumber(Math.round(bytes / 102.4) / 10)} KB`;
  return `${formatNumber(Math.round(bytes / (1024 * 1024) * 10) / 10)} MB`;
}

function labelOf(format: ExportFormat): string {
  return FORMATS.find((one) => one.id === format)?.label ?? format.toUpperCase();
}

/** The readable text of a refusal: the known ones translated, the others as the engine wrote them. */
function refusalText(error: unknown): string {
  if (error instanceof api.ApiError) return refusalMessage(error) ?? `${error.message} (${error.code})`;
  return t("errors.unexpected", { message: String(error) });
}

function formatMm(value: number): string {
  return formatNumber(roundMm(value));
}

function formatFallbackWarning(warning: PdfFallbackWarning): string {
  if (warning.page !== null && warning.reason !== null) {
    const page = formatNumber(warning.page);
    if (warning.project && warning.layerId) {
      return t("export.vectorFallbackPageProjectLayer", {
        page,
        project: warning.project,
        layer: warning.layerId,
        reason: warning.reason,
      });
    }
    if (warning.layerId) {
      return t("export.vectorFallbackPageLayer", { page, layer: warning.layerId, reason: warning.reason });
    }
    if (warning.project) {
      return t("export.vectorFallbackPageProject", { page, project: warning.project, reason: warning.reason });
    }
    return t("export.vectorFallbackPage", { page, reason: warning.reason });
  }
  return warning.project ? `${warning.project}: ${warning.message}` : warning.message;
}

/** Arrow-key navigation within a custom button radiogroup. */
function handleRadioGroupKeyDown(event: KeyboardEvent<HTMLElement>) {
  const step = event.key === "ArrowRight" || event.key === "ArrowDown"
    ? 1
    : event.key === "ArrowLeft" || event.key === "ArrowUp"
      ? -1
      : 0;
  if (step === 0) return;
  const radios = Array.from(
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)'),
  );
  if (radios.length < 2) return;
  const current = radios.indexOf(event.target as HTMLButtonElement);
  if (current < 0) return;
  event.preventDefault();
  const next = radios[(current + step + radios.length) % radios.length]!;
  next.focus();
  next.click();
}

function PdfPagePreview({ layout, document }: { layout: PdfPageLayout; document: Document }) {
  const boxW = 52;
  const boxH = 44;
  const innerW = 44;
  const innerH = 36;
  const scale = layout.pageWidthMm > 0 && layout.pageHeightMm > 0
    ? Math.min(innerW / layout.pageWidthMm, innerH / layout.pageHeightMm)
    : 1;
  const sheetW = Math.max(4, layout.pageWidthMm * scale);
  const sheetH = Math.max(4, layout.pageHeightMm * scale);
  const sheetX = (boxW - sheetW) / 2;
  const sheetY = (boxH - sheetH) / 2;
  const artW = Math.max(2, layout.artworkWidthMm * scale);
  const artH = Math.max(2, layout.artworkHeightMm * scale);
  const artX = (boxW - artW) / 2;
  const artY = (boxH - artH) / 2;

  const sizeLine = layout.pageSize === "canvas"
    ? t("export.pagePreviewCanvasSize", {
      width: formatMm(layout.pageWidthMm),
      height: formatMm(layout.pageHeightMm),
      ptWidth: formatNumber(document.canvas.width),
      ptHeight: formatNumber(document.canvas.height),
    })
    : t("export.pagePreviewSize", {
      width: formatMm(layout.pageWidthMm),
      height: formatMm(layout.pageHeightMm),
    });

  const fitLine = layout.hasPadding
    ? layout.padYMm > 0
      ? t("export.pagePreviewPadVertical", {
        width: formatMm(layout.artworkWidthMm),
        height: formatMm(layout.artworkHeightMm),
        pad: formatMm(layout.padYMm),
      })
      : t("export.pagePreviewPadHorizontal", {
        width: formatMm(layout.artworkWidthMm),
        height: formatMm(layout.artworkHeightMm),
        pad: formatMm(layout.padXMm),
      })
    : t("export.pagePreviewExact");

  return <Paper id="export-page-preview" data-has-padding={layout.hasPadding ? "true" : "false"} withBorder p="xs" style={{
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)",
  }}>
    <Group gap="sm" align="center" wrap="nowrap">
      <svg width={boxW} height={boxH} viewBox={`0 0 ${boxW} ${boxH}`} role="img" aria-label={t("export.pagePreviewAlt")} style={{ flexShrink: 0 }}>
        <rect x={sheetX} y={sheetY} width={sheetW} height={sheetH} fill="#ffffff" stroke="var(--color-line-strong)" strokeWidth={1} rx={1} />
        <rect x={artX} y={artY} width={artW} height={artH} fill="var(--color-accent-soft)" stroke="var(--color-accent)" strokeWidth={1} />
      </svg>
      <Stack gap={2} style={{ minWidth: 0 }}>
        <Text id="export-page-size-mm" size="sm" fw={600}>{sizeLine}</Text>
        <Text id="export-page-padding" size="xs">{fitLine}</Text>
      </Stack>
    </Group>
  </Paper>;
}

function ExportView({ host, controller }: { host: ExportHost; controller: { current: (() => void) | null } }) {
  const [format, setFormat] = useState<ExportFormat>("png");
  const [resolution, setResolution] = useState("8k");
  const [quality, setQuality] = useState(DEFAULT_JPEG_QUALITY);
  const [print, setPrint] = useState(false);
  const [wholeSet, setWholeSet] = useState(false);
  const [pdfMode, setPdfMode] = useState<api.PdfMode>(DEFAULT_PDF_MODE);
  const [pageSize, setPageSize] = useState<api.PdfPageSize>(DEFAULT_PAGE_SIZE);
  const [name, setName] = useState("assemblash-export");
  const [error, setError] = useState<{ code: string; text: string } | null>(null);
  const [warnings, setWarnings] = useState<PdfFallbackWarning[]>([]);
  const [done, setDone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState(false);
  const [download, setDownload] = useState<{ url: string; filename: string } | null>(null);
  const localeTick = useLocaleRevision();
  const heldUrl = useRef<string | null>(null);

  const currentDocument = host.document();
  const pageSet = host.pageSet();
  const vector = format === "svg" || (format === "pdf" && pdfMode === "vector");
  const bleed = currentDocument ? hasBleed(currentDocument) : false;
  const setExport = format === "pdf" && wholeSet && pageSet !== null;
  const selectedResolution = RESOLUTIONS.find((one) => one.id === resolution) ?? RESOLUTIONS[0]!;
  const pdfLayout = format === "pdf" && currentDocument ? pdfPageLayoutFor(currentDocument, pageSize) : null;

  function releaseDownload() {
    if (heldUrl.current) URL.revokeObjectURL(heldUrl.current);
    heldUrl.current = null;
    setDownload(null);
    setDone(null);
    setError(null);
    setWarnings([]);
  }

  /** What the dialog will make, before the export runs. */
  function plannedSummary(): string {
    const document = host.document();
    if (!document) return t("export.noProject");
    if (setExport && pageSet) {
      return pdfMode === "vector"
        ? t("export.pageSetVectorSummary", { count: formatNumber(pageSet.count), set: pageSet.set })
        : t("export.pageSetSummary", { count: formatNumber(pageSet.count), set: pageSet.set });
    }
    const output = vector
      ? { width: document.canvas.width, height: document.canvas.height }
      : dimensionsFor(document, selectedResolution);
    const size = `${formatNumber(output.width)} × ${formatNumber(output.height)}`;
    if (format === "svg") return `${size} ${t("export.svgSummary")}`;
    if (format === "png") return `${size} ${t("export.pngSummary")}`;
    if (format === "pdf") {
      const layout = pdfPageLayoutFor(document, pageSize);
      const width = formatMm(layout.pageWidthMm);
      const height = formatMm(layout.pageHeightMm);
      return pdfMode === "vector"
        ? t("export.vectorPdfSummary", { width, height })
        : t("export.rasterPdfSummary", { pixels: size, width, height });
    }
    return `${size} ${t("export.rasterSummary", { format: labelOf(format) })}`;
  }

  useEffect(() => {
    const requestOpen = () => {
      const document = host.document();
      const project = host.project();
      if (!document || !project) {
        host.say(t("export.projectRequired"), "error");
        return;
      }
      releaseDownload();
      setName(safeName(document.name ?? project));
      setFormat("png");
      setResolution("8k");
      setQuality(DEFAULT_JPEG_QUALITY);
      setPrint(false);
      setWholeSet(false);
      setPdfMode(DEFAULT_PDF_MODE);
      setPageSize(DEFAULT_PAGE_SIZE);
      setOpened(true);
    };
    controller.current = requestOpen;
    window.addEventListener("assemblash:export-open", requestOpen);
    return () => {
      window.removeEventListener("assemblash:export-open", requestOpen);
      controller.current = null;
      if (heldUrl.current) URL.revokeObjectURL(heldUrl.current);
    };
  }, [controller, host]);
  void localeTick;

  function chooseFormat(next: ExportFormat) {
    if (next === format) return;
    releaseDownload();
    setFormat(next);
    // A PDF page holds the image at the chosen resolution. Ten pages at 8K
    // are a very large file, so a PDF starts at the document size.
    if (next === "pdf") setResolution("original");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const project = host.project();
    const document = host.document();
    if (!project || !document) return;
    const chosen = format;
    const isVector = chosen === "svg" || (chosen === "pdf" && pdfMode === "vector");
    const output = isVector
      ? { width: document.canvas.width, height: document.canvas.height, scale: 1 }
      : dimensionsFor(document, selectedResolution);
    const cleanName = safeName(name);
    setName(cleanName);
    const target = downloadTargetFor(chosen, project, document, cleanName);
    const options = exportOptionsFor({
      format: chosen,
      quality,
      print,
      pageSet: setExport && pageSet ? pageSet.set : null,
      pdfMode,
      pageSize,
    }, document);
    const label = labelOf(chosen);

    await host.guard(t("export.openButton"), async () => {
      releaseDownload();
      setBusy(true);
      try {
        const result = chosen === "svg"
          ? { width: output.width, height: output.height, bytes: 0, pages: undefined, warnings: undefined }
          : await api.exportDocument(project, cleanName, output.scale, options);
        const blob = await api.fetchBlob(target.url);
        heldUrl.current = URL.createObjectURL(blob);
        setDownload({ url: heldUrl.current, filename: target.filename });
        setWarnings(pdfFallbackWarningsFrom(result.warnings));
        const bytes = chosen === "svg" ? blob.size : result.bytes;
        if (result.pages !== undefined) {
          setDone(t("export.readyPages", { format: label, pages: formatNumber(result.pages), size: humanBytes(bytes) }));
          host.say(t("export.exportedPages", { pages: formatNumber(result.pages), format: label }));
        } else {
          setDone(`${formatNumber(result.width)} × ${formatNumber(result.height)} ${t("export.ready", { format: label, size: humanBytes(bytes) })}`);
          host.say(t("export.exported", { width: formatNumber(result.width), height: formatNumber(result.height), format: label }));
        }
      } catch (failure) {
        // The refusal shows in the dialog, where the person chose what was
        // refused, and in the status bar like every other refusal.
        setError({ code: failure instanceof api.ApiError ? failure.code : "unexpected", text: refusalText(failure) });
        throw failure;
      } finally {
        setBusy(false);
      }
    });
  }

  const summary = busy
    ? setExport && pageSet
      ? pdfMode === "vector"
        ? t("export.pageSetVectorSummary", { count: formatNumber(pageSet.count), set: pageSet.set })
        : t("export.pageSetSummary", { count: formatNumber(pageSet.count), set: pageSet.set })
      : t("export.renderingSize", {
        width: formatNumber(vector || !currentDocument ? currentDocument?.canvas.width ?? 0 : dimensionsFor(currentDocument, selectedResolution).width),
        height: formatNumber(vector || !currentDocument ? currentDocument?.canvas.height ?? 0 : dimensionsFor(currentDocument, selectedResolution).height),
      })
    : done ?? (error ? "" : plannedSummary());

  const close = () => { setOpened(false); releaseDownload(); };

  return <Modal id="export-dialog" data-state={opened ? "open" : "closed"} opened={opened} onClose={close} title={null} withCloseButton={false} centered size="lg" withinPortal={false} keepMounted>
    <div className="export-mantine-root">
    <form id="export-form" onSubmit={(event) => void submit(event)}>
      <Stack gap="md">
        <Group justify="space-between" align="flex-start">
          <div><Text size="xs" c="dimmed">{t("export.eyebrow")}</Text><Text component="h2" fw={700} size="lg">{t("export.title")}</Text></div>
          <Button type="button" variant="subtle" aria-label={t("common.close")} onClick={close}>×</Button>
        </Group>
        <Stack gap="xs">
          <Group gap="xs" role="group" aria-label={t("export.presets")} id="export-presets">
            <Text size="xs" c="dimmed">{t("export.presets")}</Text>
            {([["png", "original", t("export.original")], ["jpeg", "2k", "2K"], ["png", "4k", "4K"],
              ["pdf", "original", t("export.original")]] as const).map(([type, size, label]) =>
              <Button key={type + size} data-preset={type + "-" + size} type="button" size="compact-xs"
                disabled={busy} variant="light" onClick={() => {
                  chooseFormat(type);
                  setResolution(size);
                  setQuality(DEFAULT_JPEG_QUALITY);
                  setPrint(false);
                  setWholeSet(false);
                  setPdfMode(DEFAULT_PDF_MODE);
                  setPageSize(DEFAULT_PAGE_SIZE);
                  releaseDownload();
                }}>{labelOf(type)} · {label}</Button>)}
          </Group>
          <Text fw={600}>{t("export.format")}</Text>
          <SimpleGrid id="export-formats" role="radiogroup" aria-label={t("export.format")} cols={{ base: 2, xs: 3 }} spacing="xs" onKeyDown={handleRadioGroupKeyDown}>
            {FORMATS.map((one) => <Paper component="button" type="button" key={one.id} data-format={one.id} role="radio" aria-checked={format === one.id} withBorder p="sm" style={choiceStyle(format === one.id)} onClick={() => chooseFormat(one.id)}>
              <Stack gap={4}><Group gap="xs"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{one.label}</b></Group><Text size="sm">{t(one.detail)}</Text></Stack>
            </Paper>)}
          </SimpleGrid>
        </Stack>
        {format === "pdf"
          ? <Stack gap="xs">
              <Text fw={600}>{t("export.pdfMode")}</Text>
              <SimpleGrid id="export-pdf-mode" role="radiogroup" aria-label={t("export.pdfMode")} cols={2} spacing="xs" onKeyDown={handleRadioGroupKeyDown}>
                {PDF_MODES.map((one) => <Paper component="button" type="button" key={one.id} data-pdf-mode={one.id} role="radio" aria-checked={pdfMode === one.id} withBorder p="sm" style={choiceStyle(pdfMode === one.id)} onClick={() => { releaseDownload(); setPdfMode(one.id); }}>
                  <Stack gap={4}><Group gap="xs"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{t(one.label)}</b></Group><Text size="sm">{t(one.detail)}</Text></Stack>
                </Paper>)}
              </SimpleGrid>
            </Stack>
          : null}
        {format === "pdf"
          ? <Stack gap="xs">
              <Text fw={600}>{t("export.pageSize")}</Text>
              <SimpleGrid id="export-page-size" role="radiogroup" aria-label={t("export.pageSize")} cols={{ base: 2, xs: 4 }} spacing="xs" onKeyDown={handleRadioGroupKeyDown}>
                {PDF_PAGE_SIZES.map((one) => {
                  const optionLayout = currentDocument ? pdfPageLayoutFor(currentDocument, one.id) : null;
                  return <Paper component="button" type="button" key={one.id} data-page-size={one.id} role="radio" aria-checked={pageSize === one.id} withBorder p="sm" style={choiceStyle(pageSize === one.id)} onClick={() => { releaseDownload(); setPageSize(one.id); }}>
                    <Stack gap={4}>
                      <Group gap="xs" wrap="nowrap"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{t(one.label)}</b></Group>
                      <Text size="xs">{optionLayout ? t("export.pageSizeMm", { width: formatMm(optionLayout.pageWidthMm), height: formatMm(optionLayout.pageHeightMm) }) : ""}</Text>
                    </Stack>
                  </Paper>;
                })}
              </SimpleGrid>
              {pdfLayout && currentDocument ? <PdfPagePreview layout={pdfLayout} document={currentDocument} /> : null}
            </Stack>
          : null}
        {format === "pdf" && pageSet
          ? <Stack gap="xs">
              <Text fw={600}>{t("export.pages")}</Text>
              <Group id="export-pages" role="radiogroup" aria-label={t("export.pages")} grow onKeyDown={handleRadioGroupKeyDown}>
                {([["this", t("export.pagesThis")], ["set", t("export.pagesSet", { count: formatNumber(pageSet.count), set: pageSet.set })]] as const).map(([id, text]) => {
                  const checked = (id === "set") === wholeSet;
                  return <Paper component="button" type="button" key={id} data-pages={id} role="radio" aria-checked={checked} withBorder p="sm" style={choiceStyle(checked)} onClick={() => { releaseDownload(); setWholeSet(id === "set"); }}>
                    <Group gap="xs"><i className={`ph ${id === "set" ? "ph-files" : "ph-file"}`} aria-hidden="true" /><b>{text}</b></Group>
                  </Paper>;
                })}
              </Group>
            </Stack>
          : null}
        <Stack id="export-resolution-row" aria-disabled={vector} gap="xs">
          <Text fw={600}>{t("export.resolution")}</Text>
          <Group id="export-options" role="radiogroup" aria-label={t("export.resolution")} aria-disabled={vector} grow onKeyDown={handleRadioGroupKeyDown}>
            {RESOLUTIONS.map((one) => {
              const output = currentDocument ? dimensionsFor(currentDocument, one) : null;
              return <Paper component="button" type="button" key={one.id} data-resolution={one.id} disabled={vector} role="radio" aria-checked={resolution === one.id && !vector} withBorder p="sm" style={choiceStyle(resolution === one.id && !vector, vector)} onClick={() => { setResolution(one.id); releaseDownload(); }}>
                <Stack gap={4}><Group gap="xs"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{one.id === "original" ? t("export.original") : one.id === "8k" ? t("export.resolution8k") : one.label}</b></Group>
                <Text size="sm">{output ? `${formatNumber(output.width)} × ${formatNumber(output.height)}` : t(one.id === "original" ? "export.documentSize" : `export.longEdge${one.id}` as "export.longEdge2k" | "export.longEdge4k" | "export.longEdge8k")}</Text></Stack>
              </Paper>;
            })}
          </Group>
        </Stack>
        {format === "jpeg"
          ? <NumberInput id="export-quality" label={t("export.quality")} description={t("export.qualityHint")} value={quality} min={1} max={100} step={1} clampBehavior="strict" allowDecimal={false} required onChange={(value) => { releaseDownload(); setQuality(typeof value === "number" ? value : Number(value) || DEFAULT_JPEG_QUALITY); }} />
          : null}
        {format === "pdf" && bleed
          ? <Checkbox id="export-print" label={t("export.print")} description={t("export.printHint")} checked={print} onChange={(event) => { releaseDownload(); setPrint(event.currentTarget.checked); }} />
          : null}
        <TextInput id="export-name" label={t("export.fileName")} value={name} onChange={(event) => setName(event.currentTarget.value)} pattern="[A-Za-z0-9_-]+" maxLength={60} required />
        <Text id="export-summary" aria-live="polite" fw={500}>{summary}</Text>
        {warnings.length > 0
          ? <Paper id="export-warnings" role="status" aria-label={t("export.warningsLabel")} withBorder p="sm" style={{
              backgroundColor: "var(--color-surface-subtle)",
              color: "var(--color-ink)",
              borderColor: "var(--color-line)",
              borderLeft: "3px solid var(--color-accent)",
            }}>
              <Stack gap={6}>
                <Group gap="xs" wrap="nowrap">
                  <i className="ph ph-warning" aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                  <Text size="sm" fw={600}>{formatCount("export.vectorFallbackHeading", warnings.length)}</Text>
                </Group>
                <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }}>
                  {warnings.map((warning, index) => <li
                    key={`${warning.page ?? ""}-${warning.project ?? ""}-${warning.layerId ?? ""}-${index}`}
                    data-warning-code="pdfVectorFallback"
                    data-warning-page={warning.page ?? ""}
                    data-warning-layer={warning.layerId ?? ""}
                    data-warning-project={warning.project ?? ""}
                  >{formatFallbackWarning(warning)}</li>)}
                </ul>
              </Stack>
            </Paper>
          : null}
        {error
          ? <Text id="export-error" role="alert" c="red" fw={500} data-error-code={error.code}>{error.text}</Text>
          : null}
        <Group justify="flex-end">
          <Button id="export-download" component="a" href={download?.url ?? "#"} download={download?.filename} hidden={!download} variant="default"><i className="ph ph-download-simple" aria-hidden="true" /> {t("common.download")}</Button>
          <Button id="export-cancel" type="button" variant="default" onClick={close}>{t("common.cancel")}</Button>
          <Button id="export-confirm" type="submit" loading={busy} value="default"><i className={`ph ${busy ? "ph-circle-notch" : "ph-export"}`} aria-hidden="true" /> {busy ? t("export.rendering") : t("export.confirm", { format: labelOf(format) })}</Button>
        </Group>
      </Stack>
    </form>
    </div></Modal>;
}

/** Mount the Mantine export modal. */
export function mountExport(host: ExportHost): { open: () => void } {
  const container = byId<HTMLElement>("export-dialog-mount");
  const controller: { current: (() => void) | null } = { current: null };
  mountMantinePortal("export", container, <ExportView host={host} controller={controller} />);
  return { open: () => {
    if (controller.current) controller.current();
    else queueMicrotask(() => controller.current?.());
  } };
}
