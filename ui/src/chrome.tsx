import { ActionIcon, Button, Text, UnstyledButton } from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import "@mantine/dropzone/styles.css";
import { t } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { ProjectAssets } from "./project-assets.js";
import { shortcutHint } from "./shortcuts.js";

let uploadFile: ((file: File, chosenFor?: unknown) => void) | null = null;
let uploadTarget: (() => unknown) | null = null;
/** The page from the moment when the file dialog opened. */
let chosenFor: unknown;

/**
 * Connect the upload control to the editor's existing asset command. `target`
 * names the page on the screen: a file from the dialog goes to the page that
 * the person saw when the dialog opened, and a dropped file to the page of the
 * drop.
 */
export function setAssetUploadHandler(handler: (file: File, chosenFor?: unknown) => void, target: () => unknown): void {
  uploadFile = handler;
  uploadTarget = target;
}

const icon = (name: string) => <i className={`ph ${name}`} aria-hidden="true" />;

const toolButtonStyles = {
  root: {
    width: "100%",
    height: "auto",
    minHeight: "3.25rem",
    paddingInline: 4,
    paddingBlock: 2,
    overflow: "visible",
  },
  inner: { width: "100%", height: "100%", minHeight: 0, overflow: "visible" },
  label: {
    display: "flex",
    width: "100%",
    maxWidth: "100%",
    height: "auto",
    minHeight: 0,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    overflow: "visible",
    overflowWrap: "anywhere",
    textAlign: "center",
    whiteSpace: "normal",
    lineHeight: 1,
  },
} as const;

const headerButtonStyles = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" },
} as const;

const leadingButtonStyles = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" },
} as const;

const uploadButtonStyles = {
  root: { width: "100%", minHeight: "7rem" },
  inner: {
    display: "grid",
    width: "100%",
    justifyItems: "center",
    alignContent: "center",
    gap: "0.5rem",
    whiteSpace: "normal",
    textAlign: "center",
  },
} as const;

function Brand() {
  return <>
    <UnstyledButton type="button" className="brand" id="home-logo"
      aria-label="Home" title="Home" data-i18n-attr="title:home.button;aria-label:home.button">
      <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
        <path d="M32 6 57 19 32 32 7 19 32 6Z" fill="#ef3325" opacity=".28" />
        <path d="M32 19 57 32 32 45 7 32l25-13Z" fill="#ef3325" opacity=".58" />
        <path d="M32 32 57 45 32 58 7 45l25-13Z" fill="#ef3325" />
        <path d="m32 17 10 5.2-10 5.2-10-5.2L32 17Z" fill="white" opacity=".94" />
      </svg>
      <span className="brand-name">Assemblash</span>
    </UnstyledButton>
    <ActionIcon id="home-button" className="icon-button" type="button" size={36} variant="subtle" color="gray" title="Home" data-i18n-attr="title:home.button;aria-label:home.button" aria-label="Home">
      {icon("ph-house")}
    </ActionIcon>
  </>;
}

function CommandButton() {
  useLocaleRevision();
  return <ActionIcon id="command-palette" type="button" size={36} variant="subtle" color="gray" className="icon-button"
    aria-label={t("commands.title")} title={`${t("commands.title")} (${shortcutHint("commands")})`}
    aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k">{icon("ph-magnifying-glass")}</ActionIcon>;
}

function Header() {
  return <>
    <div className="project-control">
      <ActionIcon id="project-add" className="icon-button" type="button" size={36} variant="subtle" color="gray" title="New or open project" aria-haspopup="dialog" aria-expanded="false" aria-controls="project-menu" data-i18n-attr="title:projects.openMenu;aria-label:projects.openMenu" aria-label="New or open project">
        {icon("ph-plus")}
      </ActionIcon>
      <div id="project-menu" className="project-menu float-surface" role="dialog" aria-label="New or open project" data-i18n-attr="aria-label:projects.openMenu">
        <Button id="new-project" className="project-menu-new" type="button" variant="default" styles={leadingButtonStyles} aria-label="New project" data-i18n-attr="aria-label:projects.newButton">
          {icon("ph-plus")}<span data-i18n="projects.newButton">New project</span>
        </Button>
        <div className="project-combobox" />
      </div>
    </div>
    <span className="topbar-spacer" />
    <CommandButton />
    <div className="topbar-history" role="group" aria-label="Document history" data-i18n-attr="aria-label:history.documentLabel">
      <span id="save-state" className="save-state" />
      <Button id="history-shortcut" className="version-pill" type="button" variant="subtle" color="gray" styles={headerButtonStyles} title="Show history" data-i18n-attr="title:history.show">
        {icon("ph-clock-counter-clockwise")}<span><span className="sr-only" data-i18n="history.version">Version</span> <span id="version">–</span></span>
      </Button>
      <ActionIcon id="undo" className="icon-button" type="button" size={36} variant="subtle" color="gray" disabled title="Undo" data-i18n-attr="title:history.undo;aria-label:history.undo" aria-label="Undo">{icon("ph-arrow-counter-clockwise")}</ActionIcon>
      <ActionIcon id="redo" className="icon-button" type="button" size={36} variant="subtle" color="gray" disabled title="Redo" data-i18n-attr="title:history.redo;aria-label:history.redo" aria-label="Redo">{icon("ph-arrow-clockwise")}</ActionIcon>
    </div>
    <div className="topbar-actions">
      <span id="agents-indicator-root" />
      <ActionIcon id="settings" className="icon-button" type="button" size={36} variant="subtle" color="gray" title="Settings" data-i18n-attr="title:settings.openButton;aria-label:settings.openButton" aria-label="Settings">{icon("ph-gear-six")}</ActionIcon>
      <Button id="export" className="button button-primary export-button" type="button" styles={headerButtonStyles} aria-label="Export" data-i18n-attr="aria-label:export.openButton">
        {icon("ph-export")}<span className="export-label" data-i18n="export.openButton">Export</span>{icon("ph-caret-down")}
      </Button>
    </div>
  </>;
}

const tools = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: true },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" },
] as const;

function ToolRail() {
  return <>
    {tools.map((tool) => <Button key={tool.id} id={tool.id} type="button" variant="subtle" className={`tool${"active" in tool && tool.active ? " active" : ""}`} styles={toolButtonStyles} aria-label={tool.aria} title={tool.label.split(".")[1]} aria-pressed={tool.pressed} aria-controls={"controls" in tool ? tool.controls : undefined} data-i18n-attr={`aria-label:${tool.aria};title:${tool.label}`}>
      {icon(tool.icon)}<span className="tool-label" data-i18n={tool.label}>{tool.label.split(".")[1]}</span>
    </Button>)}
    <span className="toolrail-spacer" />
    <Button id="dock-toggle" className="tool" type="button" variant="subtle" styles={toolButtonStyles} aria-label="Toggle properties and layers" title="Panels" aria-expanded="true" aria-controls="structure-panel" data-i18n-attr="aria-label:toolbar.togglePanels;title:toolbar.panelsButton">
      {icon("ph-sidebar-simple")}<span className="tool-label" data-i18n="toolbar.panelsButton">Panels</span>
    </Button>
  </>;
}

/** The drawn glyph of one shape card. */
function ShapeGlyph({ kind }: { kind: "rect" | "ellipse" | "line" | "path" }) {
  return <svg className="shape-glyph" viewBox="0 0 48 36" fill="none" aria-hidden="true" focusable="false">
    {kind === "rect" && <rect className="shape-glyph-fill" x="7" y="5" width="34" height="26" rx="1.5" />}
    {kind === "ellipse" && <ellipse className="shape-glyph-fill" cx="24" cy="18" rx="17" ry="13" />}
    {kind === "line" && <>
      <path d="M9 28 39 8" />
      <circle className="shape-glyph-node" cx="9" cy="28" r="2.5" />
      <circle className="shape-glyph-node" cx="39" cy="8" r="2.5" />
    </>}
    {kind === "path" && <>
      <path className="shape-glyph-fill" d="M8 28C10 8 22 6 25 17s11 9 15-8" />
      <rect className="shape-glyph-node" x="5.5" y="25.5" width="5" height="5" rx="1" />
      <rect className="shape-glyph-node" x="37.5" y="6.5" width="5" height="5" rx="1" />
    </>}
  </svg>;
}

const shapes = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" },
] as const;

// Each text card shows its label in the style that the preset creates. The
// number is the font size of the new layer.
const textPresets = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: true },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 },
] as const;

function AddPanel() {
  return <>
    <div className="panel-heading">
      <Text component="h2" id="add-panel-title"><span data-i18n="toolbar.textButton">Text</span></Text>
      <ActionIcon id="add-panel-close" className="icon-button" type="button" variant="subtle" title="Collapse Add panel" data-i18n-attr="title:panels.collapseAdd;aria-label:panels.collapseAdd" aria-label="Collapse Add panel">{icon("ph-x")}</ActionIcon>
    </div>
    <section className="add-section" id="add-text-section" aria-labelledby="add-panel-title">
      <div className="add-group text-preset-list">
        {textPresets.map((entry) => <Button key={entry.preset} className={`add-card text-preset ${entry.preset}`} type="button" variant="default" data-text-preset={entry.preset}>
          <span className="text-preset-sample" data-i18n={entry.label}>{entry.text}</span>
          {"more" in entry && <span className="text-preset-more" data-i18n="text.bodySample">Use it for sentences and longer passages.</span>}
          <span className="text-preset-size" aria-hidden="true">{entry.size}</span>
        </Button>)}
      </div>
    </section>
    <section className="add-section" id="add-shape-section" aria-labelledby="add-panel-title" hidden>
      <div className="add-group">
        <Text component="h3" className="add-group-title" data-i18n="elements.shapes">Shapes</Text>
        <div className="shape-row">
          {shapes.map((shape) => <Button key={shape.kind} className="add-card shape-preset" type="button" variant="default" radius={12} data-shape={shape.kind}>
            <span className="shape-preset-icon"><ShapeGlyph kind={shape.kind} /></span>
            <span className="shape-preset-label" data-i18n={shape.label}>{shape.text}</span>
          </Button>)}
        </div>
      </div>
      <ProjectAssets />
    </section>
    <section className="add-section" id="add-upload-section" aria-labelledby="add-panel-title" hidden>
      <div className="add-group">
        <Dropzone id="upload-dropzone" className="upload-dropzone" styles={uploadButtonStyles}
          multiple={false} dragEventsBubbling={false}
          accept={{ "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] }}
          inputProps={{ id: "image-file" }}
          onFileDialogOpen={() => { chosenFor = uploadTarget?.(); }}
          onFileDialogCancel={() => { chosenFor = undefined; }}
          onDragEnter={() => { chosenFor = undefined; }}
          onDrop={(files) => {
            const target = chosenFor;
            chosenFor = undefined;
            if (files[0]) uploadFile?.(files[0], target);
          }}
          onReject={(files) => {
            chosenFor = undefined;
            const feedback = document.getElementById("upload-feedback");
            if (feedback && files[0]) feedback.textContent = t("uploads.failed", { name: files[0].file.name });
          }}>
          {icon("ph-cloud-arrow-up")}<strong data-i18n="uploads.dropFiles">Drop files here</strong><span data-i18n="uploads.orBrowse">or browse images and SVG</span>
        </Dropzone>
        <div id="upload-feedback" className="upload-feedback" aria-live="polite" />
      </div>
      <div className="add-group">
        <p className="hint" data-i18n="generated.uploadsHint">Make a chart or a table from CSV, or a QR code from text.</p>
        <Button id="open-generated" className="wide-action" type="button" variant="default" styles={leadingButtonStyles}>{icon("ph-chart-bar")}<span data-i18n="generated.insertButton">Chart, table or QR code</span></Button>
      </div>
    </section>
    <section className="add-section" id="add-template-section" aria-labelledby="add-panel-title" hidden>
      <div className="add-group">
        <span className="add-group-mark">{icon("ph-layout")}</span>
        <p className="hint" data-i18n="templates.fillWorkspaceHint">Fill project slots and render variants from this workspace.</p>
        <Button id="open-templates" className="wide-action" type="button" variant="default" styles={leadingButtonStyles}>{icon("ph-arrow-square-out")}<span data-i18n="templates.openTools">Open template tools</span></Button>
      </div>
    </section>
    <section className="add-section" id="add-fonts-section" aria-labelledby="add-panel-title" hidden>
      <div className="add-group">
        <p className="hint" data-i18n="fonts.rendererHint">The families the renderer draws with. Imported files are copied into the workspace font store.</p>
        <div id="fonts-mantine-mount" />
      </div>
    </section>
  </>;
}

/** Mount standard editor chrome through the one Mantine provider. */
export function mountChrome(): void {
  const brand = document.getElementById("chrome-brand-root");
  const header = document.getElementById("chrome-header-root");
  const rail = document.getElementById("chrome-toolrail-root");
  const add = document.getElementById("chrome-add-root");
  if (!(brand instanceof HTMLElement) || !(header instanceof HTMLElement) || !(rail instanceof HTMLElement) || !(add instanceof HTMLElement)) {
    throw new Error("Missing editor chrome mounts");
  }
  mountMantinePortal("chrome-brand", brand, <Brand />);
  mountMantinePortal("chrome-header", header, <Header />);
  mountMantinePortal("chrome-tools", rail, <ToolRail />);
  mountMantinePortal("chrome-add", add, <AddPanel />);
}
