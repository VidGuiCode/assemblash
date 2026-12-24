// Mantine controls for the editor's export modal.

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button, Checkbox, Group, Modal, NumberInput, Paper, SimpleGrid, Stack, Text, TextInput } from "@mantine/core";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";

import * as api from "./api.js";
import {
  DEFAULT_JPEG_QUALITY,
  DEFAULT_PAGE_SIZE,
  DEFAULT_PDF_MODE,
  DEFAULT_RESOLUTION,
  downloadTargetFor,
  exportOptionsFor,
  extensionFor,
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
import {
  batchName,
  chosenPages,
  effectiveScope,
  exportPagesFrom,
  formatRange,
  keepSelection,
  mixedSizes,
  numbersOf,
  pageFieldsFor,
  parseRange,
  plannedFiles,
  scaleFor,
  sizeAt,
  type ExportPage,
  type ExportPages,
  type PageScope,
  type RangeProblem,
} from "./export-pages.js";
import { PageChoice, PageListFailure, type PageOption } from "./export-page-choice.js";
import { formatCount, formatNumber, t } from "./i18n.js";
import { refusalMessage } from "./refusals.js";
import { zipOf } from "./zip.js";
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

/** The page list of the project, as the dialog knows it. */
type PageListState =
  /** `again`: the dialog shows a list and reads it once more. */
  | { status: "loading"; again?: boolean }
  | { status: "failed"; text: string }
  /** `list` is `null` for a server without page lists. */
  | { status: "ready"; list: ExportPages | null };

/** The names of at most this many files show in the dialog. */
const NAMES_SHOWN = 3;

function PdfPagePreview({ layout, page, note }: {
  layout: PdfPageLayout;
  page: { width: number; height: number };
  note: string | null;
}) {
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
      ptWidth: formatNumber(page.width),
      ptHeight: formatNumber(page.height),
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
        {note ? <Text id="export-page-mixed" size="xs">{note}</Text> : null}
      </Stack>
    </Group>
  </Paper>;
}

interface ExportController {
  open?(): void;
  /** Closes the dialog of a project, or of any project. */
  close?(project?: string): void;
}

function ExportView({ host, controller }: { host: ExportHost; controller: ExportController }) {
  const [format, setFormat] = useState<ExportFormat>("png");
  const [resolution, setResolution] = useState(DEFAULT_RESOLUTION);
  const [quality, setQuality] = useState(DEFAULT_JPEG_QUALITY);
  const [print, setPrint] = useState(false);
  const [scope, setScope] = useState<PageScope>("auto");
  const [pageList, setPageList] = useState<PageListState>({ status: "loading" });
  const [current, setCurrent] = useState<string | null>(null);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [range, setRange] = useState("");
  const [rangeProblem, setRangeProblem] = useState<RangeProblem | null>(null);
  const [pdfMode, setPdfMode] = useState<api.PdfMode>(DEFAULT_PDF_MODE);
  const [pageSize, setPageSize] = useState<api.PdfPageSize>(DEFAULT_PAGE_SIZE);
  const [name, setName] = useState("assemblash-export");
  const [error, setError] = useState<{ code: string; text: string } | null>(null);
  const [warnings, setWarnings] = useState<PdfFallbackWarning[]>([]);
  const [done, setDone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState(false);
  /** The project of the choice. The page list belongs to it. */
  const [project, setProject] = useState<string | null>(null);
  /** The page set of the tab when the dialog opened. */
  const [pageSet, setPageSet] = useState<ExportPageSet | null>(null);
  const [download, setDownload] = useState<{ url: string; filename: string } | null>(null);
  const localeTick = useLocaleRevision();
  const heldUrl = useRef<string | null>(null);
  /** Counts the choices. A result of an earlier choice does not show. */
  const run = useRef(0);
  /** The project of the open dialog. It is correct before the next drawing. */
  const openFor = useRef<string | null>(null);
  /** Counts the readings of the page list. */
  const reading = useRef(0);

  const currentDocument = host.document();
  const pdf = format === "pdf";
  const vector = format === "svg" || (pdf && pdfMode === "vector");
  const selectedResolution = RESOLUTIONS.find((one) => one.id === resolution) ?? RESOLUTIONS[0]!;
  const list = pageList.status === "ready" ? pageList.list : null;
  const several = list !== null && list.pages.length > 1;
  const where = effectiveScope(scope, pdf, pageSet !== null);
  const setExport = where === "set" && pageSet !== null;
  // The pages of the choice. `null` when the list does not name them: the
  // project of an older server, or a page set.
  const chosen: ExportPage[] | null = setExport || !list
    ? null
    : several
      ? chosenPages(list.pages, where === "set" ? "all" : where, current, selected)
      : [...list.pages];
  // The page whose size the dialog shows: the first one of the choice.
  const sample = chosen?.[0] ?? (currentDocument
    ? { width: currentDocument.canvas.width, height: currentDocument.canvas.height }
    : null);
  const sampleCanvas = sample ? { canvas: { width: sample.width, height: sample.height } } : null;
  const mixed = chosen !== null && mixedSizes(chosen);
  const bleed = chosen ? chosen.some((page) => page.bleed) || (!several && currentDocument !== null && hasBleed(currentDocument))
    : currentDocument !== null && hasBleed(currentDocument);
  const batch = !pdf && chosen !== null && chosen.length > 1;
  const pdfLayout = pdf && sampleCanvas ? pdfPageLayoutFor(sampleCanvas, pageSize) : null;
  const problem = several && where === "selected" ? rangeProblem ?? (selected.size === 0 ? { kind: "empty", value: "" } as const : null) : null;
  const blocked = pageList.status !== "ready" || problem !== null || (chosen !== null && chosen.length === 0);

  function outputScale(longEdge: number | null): number {
    const pages = chosen?.length ? chosen : sample ? [sample] : [];
    return vector ? 1 : scaleFor(pages, longEdge);
  }

  function releaseDownload() {
    if (heldUrl.current) URL.revokeObjectURL(heldUrl.current);
    heldUrl.current = null;
    setDownload(null);
    setDone(null);
    setError(null);
    setWarnings([]);
  }

  /** The choice changed: what the dialog shows of an earlier export is not for it. */
  function choiceChanged() {
    run.current += 1;
    setBusy(false);
    releaseDownload();
  }

  /**
   * Reads the page list. The choice keeps the pages that are still there.
   * `shown` is the page on the screen when the dialog opened.
   */
  async function readPages(from: string, shown: string | null, keep: ReadonlySet<string>, again = false) {
    reading.current += 1;
    const token = reading.current;
    setPageList({ status: "loading", again });
    try {
      const next = exportPagesFrom(await api.listPages(from));
      if (token !== reading.current) return;
      const pages = next?.pages ?? [];
      const onScreen = host.document()?.id;
      const here = pages.find((page) => page.id === shown) ?? pages.find((page) => page.id === onScreen) ?? pages[0] ?? null;
      const kept = keepSelection(pages, keep);
      setCurrent(here?.id ?? null);
      setSelected(kept);
      setRange(formatRange(numbersOf(pages, kept)));
      setRangeProblem(null);
      setPageList({ status: "ready", list: next });
    } catch (failure) {
      if (token === reading.current) setPageList({ status: "failed", text: refusalText(failure) });
    }
  }

  function chooseScope(next: Exclude<PageScope, "auto">) {
    if (next === where) return;
    choiceChanged();
    setScope(next);
    if (next === "selected" && list && selected.size === 0 && current) select(new Set([current]));
  }

  function select(ids: ReadonlySet<string>) {
    setSelected(ids);
    setRange(list ? formatRange(numbersOf(list.pages, ids)) : "");
    setRangeProblem(null);
  }

  function togglePage(id: string, checked: boolean) {
    choiceChanged();
    const next = new Set(selected);
    if (checked) next.add(id);
    else next.delete(id);
    select(next);
  }

  function typeRange(text: string) {
    choiceChanged();
    setRange(text);
    if (!list) return;
    const result = parseRange(text, list.pages.length);
    setRangeProblem(result.ok ? null : result.problem);
    if (result.ok) {
      setSelected(new Set(result.numbers.map((number) => list.pages[number - 1]!.id)));
    } else if (result.problem.kind === "empty") {
      setSelected(new Set());
    }
  }

  /** What the dialog will make, before the export runs. */
  function plannedSummary(): string {
    if (!sample || !sampleCanvas) return t("export.noProject");
    if (pageList.status === "loading") return t("export.pagesLoading");
    if (pageList.status === "failed") return "";
    if (setExport && pageSet) {
      return pdfMode === "vector"
        ? t("export.pageSetVectorSummary", { count: formatNumber(pageSet.count), set: pageSet.set })
        : t("export.pageSetSummary", { count: formatNumber(pageSet.count), set: pageSet.set });
    }
    if (problem || (chosen && chosen.length === 0)) return t("export.noPages");
    if (batch && chosen) {
      const files = plannedFiles(safeName(name), chosen, extensionFor(format));
      const names = files.length > NAMES_SHOWN
        ? `${files.slice(0, NAMES_SHOWN - 1).join(", ")} … ${files.at(-1)!}`
        : files.join(", ");
      return `${formatCount("export.batchSummary", files.length, { format: labelOf(format), pages: formatRange(chosen.map((page) => page.number)) })} ${names}`;
    }
    const output = sizeAt(sample, outputScale(selectedResolution.longEdge));
    const size = `${formatNumber(output.width)} × ${formatNumber(output.height)}`;
    if (format === "svg") return `${size} · ${t("export.svgSummary")}`;
    if (!pdf) return `${size} · ${t("export.imageSummary", { format: labelOf(format) })}`;
    const layout = pdfPageLayoutFor(sampleCanvas, pageSize);
    const width = formatMm(layout.pageWidthMm);
    const height = formatMm(layout.pageHeightMm);
    const kind = pdfMode === "vector"
      ? t("export.vectorPdfSummary", { width, height })
      : t("export.rasterPdfSummary", { pixels: size, width, height });
    const pages = chosen ?? null;
    if (!pages) return kind;
    const count = several
      ? formatCount("export.pdfPagesNumbered", pages.length, { pages: formatRange(pages.map((page) => page.number)) })
      : formatCount("export.pdfPages", pages.length);
    return `${count} · ${kind}`;
  }

  useEffect(() => {
    const requestOpen = () => {
      const document = host.document();
      const project = host.project();
      if (!document || !project) {
        host.say(t("export.projectRequired"), "error");
        return;
      }
      choiceChanged();
      setName(safeName(document.name ?? project));
      setFormat("png");
      setResolution(DEFAULT_RESOLUTION);
      setQuality(DEFAULT_JPEG_QUALITY);
      setPrint(false);
      setScope("auto");
      setPdfMode(DEFAULT_PDF_MODE);
      setPageSize(DEFAULT_PAGE_SIZE);
      setProject(project);
      setPageSet(host.pageSet());
      openFor.current = project;
      setOpened(true);
      void readPages(project, document.id, new Set());
    };
    controller.open = requestOpen;
    window.addEventListener("assemblash:export-open", requestOpen);
    return () => {
      window.removeEventListener("assemblash:export-open", requestOpen);
      delete controller.open;
      if (heldUrl.current) URL.revokeObjectURL(heldUrl.current);
    };
  }, [controller, host]);
  void localeTick;

  function chooseFormat(next: ExportFormat) {
    if (next === format) return;
    choiceChanged();
    setFormat(next);
    // A PDF page holds the image at the chosen resolution. Ten pages at 8K
    // are a very large file, so a PDF starts at the document size.
    if (next === "pdf") setResolution("original");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || blocked || !event.currentTarget.reportValidity()) return;
    const document = host.document();
    if (!project || !document || !sample) return;
    if (host.project() !== project) {
      close();
      return;
    }
    const scale = outputScale(selectedResolution.longEdge);
    const size = sizeAt(sample, scale);
    const label = labelOf(format);
    const typedName = safeName(name);
    setName(typedName);
    const cleanName = batch && chosen ? batchName(typedName, chosen) : typedName;
    const options: api.ExportOptions = {
      ...exportOptionsFor({
        format,
        quality,
        print: false,
        pageSet: setExport && pageSet ? pageSet.set : null,
        pdfMode,
        pageSize,
      }, document),
      ...(pdf && print && bleed ? { print: true } : {}),
      ...(list && chosen ? pageFieldsFor(list, chosen, pdf) : {}),
    };
    // The only page of a project is an SVG without a file in the project. A
    // named page goes through the engine's export, which checks the list.
    const direct = format === "svg" && !list?.named;
    if (format === "svg") options.format = "svg";
    const target = downloadTargetFor(format, project, document, cleanName, !direct);

    choiceChanged();
    const token = run.current;
    const stale = () => token !== run.current;
    setBusy(true);
    await host.guard(t("export.openButton"), async () => {
      // The person changed the choice or closed the dialog while the export
      // waited for its turn: nothing is written.
      if (stale()) return;
      try {
        const result: api.ExportResult = direct
          ? { path: "", ...size, bytes: 0 }
          : await api.exportDocument(project, cleanName, scale, options);
        const files = result.files && result.files.length > 1 ? result.files : null;
        const count = files ? files.length : pdf && result.pages !== undefined ? result.pages : null;
        // The files are in the project now, also when the dialog is closed.
        if (count !== null) {
          host.say(formatCount("export.exportedCount", count, { format: label }));
        } else if (!direct) {
          host.say(t("export.exported", { width: formatNumber(result.width), height: formatNumber(result.height), format: label }));
        }
        if (stale()) return;
        let blob: Blob;
        let filename = target.filename;
        if (files) {
          const entries = [];
          for (const file of files) {
            const base = file.path.slice(file.path.lastIndexOf("/") + 1);
            const dot = base.lastIndexOf(".");
            entries.push({ name: base, data: await api.fetchExport(api.exportUrl(project, base.slice(0, dot), base.slice(dot + 1)), file) });
            if (stale()) return;
          }
          blob = await zipOf(entries);
          filename = `${cleanName}.zip`;
        } else {
          blob = direct ? await api.fetchBlob(target.url) : await api.fetchExport(target.url, result);
        }
        if (stale()) return;
        heldUrl.current = URL.createObjectURL(blob);
        setDownload({ url: heldUrl.current, filename });
        setWarnings(pdfFallbackWarningsFrom(result.warnings).map((warning) =>
          // Only a page set has pages of more than one project.
          setExport || warning.project !== project ? warning : { ...warning, project: null }));
        const bytes = humanBytes(direct || files ? blob.size : result.bytes);
        if (files) {
          setDone(formatCount("export.readyFiles", files.length, { format: label, size: bytes }));
        } else if (count !== null) {
          setDone(formatCount("export.readyCount", count, { format: label, size: bytes }));
        } else {
          setDone(`${formatNumber(result.width)} × ${formatNumber(result.height)} ${t("export.ready", { format: label, size: bytes })}`);
        }
        if (direct) {
          host.say(t("export.exported", { width: formatNumber(result.width), height: formatNumber(result.height), format: label }));
        }
      } catch (failure) {
        // The refusal shows in the dialog, where the person chose what was
        // refused, and in the status bar like every other refusal.
        if (!stale()) {
          setError({ code: failure instanceof api.ApiError ? failure.code : "unexpected", text: refusalText(failure) });
          // The pages are not the pages that the dialog shows. Show the pages
          // as they are now, and let the person look before the next export.
          if (failure instanceof api.ApiError && (failure.code === "pageListChanged" || failure.code === "noSuchPage")) {
            await readPages(project, current, selected, true);
          }
        }
        throw failure;
      }
    });
    if (!stale()) setBusy(false);
  }

  const pageCount = setExport && pageSet ? pageSet.count : chosen?.length ?? 1;
  const summary = busy
    ? pageCount > 1
      ? t("export.renderingPages", { count: formatNumber(pageCount) })
      : t("export.renderingSize", (() => {
        const size = sample ? sizeAt(sample, outputScale(selectedResolution.longEdge)) : { width: 0, height: 0 };
        return { width: formatNumber(size.width), height: formatNumber(size.height) };
      })())
    : done ?? plannedSummary();

  const pageOptions: PageOption[] = several && list
    ? [
      { id: "this", icon: "ph-file", label: t("export.pagesCurrent", { page: formatNumber(list.pages.find((page) => page.id === current)?.number ?? 1) }) },
      { id: "selected", icon: "ph-check-square", label: t("export.pagesSelected") },
      { id: "all", icon: "ph-files", label: formatCount("export.pagesAll", list.pages.length) },
    ]
    : [{ id: "this", icon: "ph-file", label: t("export.pagesThis") }];
  if (pdf && pageSet) {
    pageOptions.push({ id: "set", icon: "ph-stack", label: t("export.pagesSet", { count: formatNumber(pageSet.count), set: pageSet.set }) });
  }

  const close = () => {
    reading.current += 1;
    openFor.current = null;
    setOpened(false);
    choiceChanged();
  };
  controller.close = (of) => { if (openFor.current !== null && (of === undefined || of === openFor.current)) close(); };

  return <Modal id="export-dialog" data-state={opened ? "open" : "closed"} opened={opened} onClose={close} title={null} withCloseButton={false} centered size="xl" withinPortal={false} keepMounted>
    <div className="export-mantine-root">
    <form id="export-form" onSubmit={(event) => void submit(event)}>
      <Stack gap="sm">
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
                  // A page choice stays. A page set is for a PDF only.
                  if (scope === "set") setScope("auto");
                  setPdfMode(DEFAULT_PDF_MODE);
                  setPageSize(DEFAULT_PAGE_SIZE);
                  choiceChanged();
                }}>{labelOf(type)} · {label}</Button>)}
          </Group>
          <Text fw={600}>{t("export.format")}</Text>
          <SimpleGrid id="export-formats" role="radiogroup" aria-label={t("export.format")} cols={{ base: 2, xs: 3, md: 5 }} spacing="xs" onKeyDown={handleRadioGroupKeyDown}>
            {FORMATS.map((one) => <Paper component="button" type="button" key={one.id} data-format={one.id} role="radio" aria-checked={format === one.id} withBorder p="xs" style={choiceStyle(format === one.id)} onClick={() => chooseFormat(one.id)}>
              <Stack gap={4}><Group gap="xs"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{one.label}</b></Group><Text size="xs">{t(one.detail)}</Text></Stack>
            </Paper>)}
          </SimpleGrid>
        </Stack>
        {opened && pageList.status === "failed" && project
          ? <PageListFailure text={pageList.text} retry={() => { choiceChanged(); void readPages(project, current ?? currentDocument?.id ?? null, selected); }} />
          : null}
        {opened && project && pageOptions.length > 1
          ? <PageChoice project={project} pages={list?.pages ?? []} options={pageOptions}
              scope={several || where === "set" ? where : "this"} selected={selected} range={range}
              problem={problem} choiceStyle={choiceStyle} onKeyDown={handleRadioGroupKeyDown}
              onScope={chooseScope} onToggle={togglePage} onRange={typeRange} />
          : null}
        {format === "pdf"
          ? <Stack gap="xs">
              <Text fw={600}>{t("export.pdfMode")}</Text>
              <SimpleGrid id="export-pdf-mode" role="radiogroup" aria-label={t("export.pdfMode")} cols={2} spacing="xs" onKeyDown={handleRadioGroupKeyDown}>
                {PDF_MODES.map((one) => <Paper component="button" type="button" key={one.id} data-pdf-mode={one.id} role="radio" aria-checked={pdfMode === one.id} withBorder p="xs" style={choiceStyle(pdfMode === one.id)} onClick={() => { choiceChanged(); setPdfMode(one.id); }}>
                  <Stack gap={4}><Group gap="xs"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{t(one.label)}</b></Group><Text size="xs">{t(one.detail)}</Text></Stack>
                </Paper>)}
              </SimpleGrid>
            </Stack>
          : null}
        {format === "pdf"
          ? <Stack gap="xs">
              <Text fw={600}>{t("export.pageSize")}</Text>
              <SimpleGrid id="export-page-size" role="radiogroup" aria-label={t("export.pageSize")} cols={{ base: 2, xs: 4 }} spacing="xs" onKeyDown={handleRadioGroupKeyDown}>
                {PDF_PAGE_SIZES.map((one) => {
                  const optionLayout = sampleCanvas ? pdfPageLayoutFor(sampleCanvas, one.id) : null;
                  return <Paper component="button" type="button" key={one.id} data-page-size={one.id} role="radio" aria-checked={pageSize === one.id} withBorder p="xs" style={choiceStyle(pageSize === one.id)} onClick={() => { choiceChanged(); setPageSize(one.id); }}>
                    <Stack gap={4}>
                      <Group gap="xs" wrap="nowrap"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{t(one.label)}</b></Group>
                      <Text size="xs">{optionLayout ? t("export.pageSizeMm", { width: formatMm(optionLayout.pageWidthMm), height: formatMm(optionLayout.pageHeightMm) }) : ""}</Text>
                    </Stack>
                  </Paper>;
                })}
              </SimpleGrid>
              {pdfLayout && sample ? <PdfPagePreview layout={pdfLayout} page={sample}
                note={mixed && chosen ? t("export.pagesMixed", { page: formatNumber(chosen[0]!.number) }) : null} /> : null}
            </Stack>
          : null}
        <Stack id="export-resolution-row" aria-disabled={vector} gap="xs">
          <Text fw={600}>{t("export.resolution")}</Text>
          <Group id="export-options" role="radiogroup" aria-label={t("export.resolution")} aria-disabled={vector} grow onKeyDown={handleRadioGroupKeyDown}>
            {RESOLUTIONS.map((one) => {
              const output = sample ? sizeAt(sample, scaleFor(chosen?.length ? chosen : [sample], one.longEdge)) : null;
              return <Paper component="button" type="button" key={one.id} data-resolution={one.id} disabled={vector} role="radio" aria-checked={resolution === one.id && !vector} withBorder p="xs" style={choiceStyle(resolution === one.id && !vector, vector)} onClick={() => { setResolution(one.id); choiceChanged(); }}>
                <Stack gap={4}><Group gap="xs"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{one.id === "original" ? t("export.original") : one.id === "8k" ? t("export.resolution8k") : one.label}</b></Group>
                <Text size="sm">{output ? `${formatNumber(output.width)} × ${formatNumber(output.height)}` : t(one.id === "original" ? "export.documentSize" : `export.longEdge${one.id}` as "export.longEdge2k" | "export.longEdge4k" | "export.longEdge8k")}</Text></Stack>
              </Paper>;
            })}
          </Group>
        </Stack>
        {format === "jpeg"
          ? <NumberInput id="export-quality" label={t("export.quality")} description={t("export.qualityHint")} value={quality} min={1} max={100} step={1} clampBehavior="strict" allowDecimal={false} required onChange={(value) => { choiceChanged(); setQuality(typeof value === "number" ? value : Number(value) || DEFAULT_JPEG_QUALITY); }} />
          : null}
        {format === "pdf" && bleed
          ? <Checkbox id="export-print" label={t("export.print")} description={t("export.printHint")} checked={print} onChange={(event) => { choiceChanged(); setPrint(event.currentTarget.checked); }} />
          : null}
        <TextInput id="export-name" label={t("export.fileName")} value={name} onChange={(event) => { choiceChanged(); setName(event.currentTarget.value); }} pattern="[A-Za-z0-9_-]+" maxLength={60} required />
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
        <div className="export-footer">
        <Text id="export-summary" aria-live="polite" size="sm" fw={500}>{summary}</Text>
        <Group justify="flex-end" gap="xs">
          <Button id="export-download" component="a" href={download?.url ?? "#"} download={download?.filename} hidden={!download} variant="default"><i className="ph ph-download-simple" aria-hidden="true" /> {t("common.download")}</Button>
          <Button id="export-cancel" type="button" variant="default" onClick={close}>{t("common.cancel")}</Button>
          {/* A button that goes off loses the keyboard. This one stays on while it works: `submit` ignores a second press. */}
          <Button id="export-confirm" type="submit" aria-busy={busy} aria-disabled={busy || blocked}
            disabled={blocked && !(pageList.status === "loading" && pageList.again)} value="default"><i className={`ph ${busy ? "ph-circle-notch" : "ph-export"}`} aria-hidden="true" /> {busy ? t("export.rendering") : t("export.confirm", { format: labelOf(format) })}</Button>
        </Group>
        </div>
      </Stack>
    </form>
    </div></Modal>;
}

/** Mount the Mantine export modal. */
export function mountExport(host: ExportHost): { open: () => void; close: (project?: string) => void } {
  const container = byId<HTMLElement>("export-dialog-mount");
  const controller: ExportController = {};
  mountMantinePortal("export", container, <ExportView host={host} controller={controller} />);
  return {
    open: () => {
      if (controller.open) controller.open();
      else queueMicrotask(() => controller.open?.());
    },
    close: (project) => controller.close?.(project),
  };
}
