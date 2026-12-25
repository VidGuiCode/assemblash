import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ActionIcon, Button, Menu, NativeSelect, TextInput, UnstyledButton } from "@mantine/core";
import { galleryThumbnailUrl, type ProjectSummary, type UpdateStatus } from "./api.js";
import { HomeActivity } from "./activity-view.js";
import { formatCount, formatNumber, getLocale, t } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { homePresets, type CanvasPreset } from "./project-create-mantine.js";
import { useWorkspaceStatus } from "./status-chrome.js";
import type { HomeModel } from "./home.js";
import type { HomeThumbnails } from "./home-thumbnails.js";

interface HomeHost {
  create(preset: CanvasPreset | null): void;
  open(id: string): void;
  duplicate(id: string, name: string | null): void;
  rename(id: string, name: string | null): void;
  remove(id: string, name: string | null): void;
  export(id: string): void;
  fonts(): void;
  agents(): void;
  copyConfig(): void;
}
interface ViewProps {
  model: HomeModel;
  host: HomeHost;
  thumbnails: HomeThumbnails;
  root: HTMLElement;
}

const icon = (name: string) => <i className={`ph ph-${name}`} aria-hidden="true" />;

function updateLabel(status: UpdateStatus | null): string {
  if (!status) return t("home.unavailable");
  if (status.consent === null) return t("home.ask");
  if (status.consent === "off") return t("home.off");
  if (!status.latest) return t("home.unchecked");
  return status.newer ? t("home.newer", { version: status.latest }) : t("home.current");
}

/** These values come from the same reads as Settings and the top bar. */
function Workspace({ host, first }: { host: HomeHost; first: boolean }) {
  useLocaleRevision();
  const { agents, update, fontCount, defaultPack } = useWorkspaceStatus();
  const count = (value: number | null) => value === null ? t("home.unavailable") : formatNumber(value);
  return <aside className="home-workspace" aria-labelledby="home-workspace-title">
    <h2 id="home-workspace-title">{t("home.workspace")}</h2>
    <dl>
      <div><dt>{icon("robot")}{t("home.agents")}</dt><dd id="home-agents">{count(agents)}</dd></div>
      <div><dt>{icon("text-aa")}{t("home.families")}</dt><dd id="home-fonts">{count(fontCount)}</dd></div>
      <div><dt>{icon("arrows-clockwise")}{t("home.updates")}</dt><dd id="home-updates">{updateLabel(update)}</dd></div>
    </dl>
    <div className="home-connect">
      {first && <p>{t("home.mcpHelp")}</p>}
      <Button id="home-copy" type="button" variant="default" leftSection={icon("copy")} onClick={host.copyConfig}>
        {t("home.copy")}
      </Button>
      <Button id="home-connect" type="button" variant="subtle" color="gray" onClick={host.agents}>
        {t("home.connect")}
      </Button>
    </div>
    <div className="home-font-actions">
      {fontCount === 0 && defaultPack && <>
        <p>{t("fonts.noneInstalled")}</p>
        <Button id="home-install-default" type="button" variant="default" disabled={defaultPack.disabled}
          leftSection={icon("download-simple")} onClick={() => void defaultPack.install()}>
          {defaultPack.installing ? t("fonts.installingDefault") : t("fonts.installDefaultPack")}
        </Button>
        <small className={defaultPack.error ? "home-error" : ""}>{defaultPack.description}</small>
      </>}
      <Button id="home-manage-fonts" type="button" color="gray" variant="subtle" onClick={host.fonts}>
        {t("home.manageFonts")}
      </Button>
    </div>
  </aside>;
}

function QuickStart({ host }: { host: HomeHost }) {
  return <section className="home-start" aria-labelledby="home-start-title">
    <h2 id="home-start-title">{t("home.quickStart")}</h2>
    <div className="home-presets">
      {homePresets.map(({ id, preset, label }) => (
        <UnstyledButton type="button" className="home-preset" data-preset={id} key={id}
          onClick={() => host.create(preset)}>
          <span className="home-format" aria-hidden="true">
            {preset
              ? <span style={{ aspectRatio: `${preset.width} / ${preset.height}` }} />
              : icon("sliders-horizontal")}
          </span>
          <span><strong>{t(label)}</strong>
            <small>{preset ? `${preset.width} × ${preset.height} px` : t("home.dimensions")}</small>
          </span>
        </UnstyledButton>
      ))}
    </div>
  </section>;
}

interface CardProps {
  host: HomeHost;
  thumbnails: HomeThumbnails;
  project: ProjectSummary;
  disambiguate: boolean;
  date: Intl.DateTimeFormat;
}

const ProjectCard = memo(function ProjectCard({ project, host, thumbnails, date, disambiguate }: CardProps) {
  useLocaleRevision();
  const { id, width, height, layers, modifiedMs, version, documentId } = project;
  const name = project.name || id;
  const modified = modifiedMs == null ? null : new Date(modifiedMs);
  const label = disambiguate && name !== id ? `${name} (${id})` : name;
  const image = useRef<HTMLImageElement>(null);
  // Mount a menu only on first use. Open it after its trigger takes focus
  // so Mantine records the element to focus when the menu closes.
  const [hasMenu, setHasMenu] = useState(false);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (hasMenu) setOpened(true);
  }, [hasMenu]);
  const [hovered, setHovered] = useState(false);
  const actionLabel = t("home.actions", { name: label });
  const source = galleryThumbnailUrl(project);
  useLayoutEffect(() => {
    if (image.current && source) return thumbnails.watch(image.current, id, source);
  }, [thumbnails, source, id, documentId, version, modifiedMs, width, height]);
  const duplicate = () => host.duplicate(id, project.name ?? null);
  const exportProject = () => host.export(id);
  const open = () => host.open(id);
  const remove = () => host.remove(id, project.name ?? null);
  const trigger = <ActionIcon type="button" className="home-menu" variant="default" size={30}
    title={actionLabel} aria-label={actionLabel} aria-haspopup="menu" autoFocus={hasMenu}
    aria-expanded={hasMenu ? undefined : false}
    onClick={hasMenu ? undefined : () => setHasMenu(true)}
    onKeyDown={(event) => {
      if (event.key === "ArrowDown" && !opened) {
        event.preventDefault();
        event.currentTarget.click();
      }
    }}>{icon("dots-three")}</ActionIcon>;
  return <article className="home-card" data-home-project={id}
    onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
    onPointerLeave={() => setHovered(false)}>
    <UnstyledButton type="button" className="home-open" title={label} aria-label={t("home.open", { name: label })} onClick={open}>
      <span className="home-preview">{icon("image-square")}<img ref={image} alt="" decoding="async" /></span>
      <span className="home-caption">
        <strong>{label}</strong>
        <span className="home-meta">
          {width !== undefined && height !== undefined && <span>{formatNumber(width)} × {formatNumber(height)} px</span>}
          <span>{formatCount("projects.layerCount", layers)}</span>
        </span>
        {modified && Number.isFinite(modified.valueOf()) &&
          <time dateTime={modified.toISOString()}>{date.format(modified)}</time>}
      </span>
    </UnstyledButton>
    {hovered && <div className="home-quick">
      <ActionIcon.Group aria-label={actionLabel}>
        {([
          ["open", "folder-open", t("projects.openLabel"), open],
          ["duplicate", "copy", t("home.duplicate"), duplicate],
          ["export", "export", t("export.openButton"), exportProject],
          ["delete", "trash", t("common.delete"), remove],
        ] as const).map(([action, symbol, title, run]) =>
          <ActionIcon key={action} data-home-quick={action} type="button" tabIndex={-1}
            title={title} aria-label={title} variant="default" size={32} onClick={run}>{icon(symbol)}</ActionIcon>)}
      </ActionIcon.Group>
    </div>}
    {project.isTemplate && <Button className="home-use-template" type="button" size="compact-xs" variant="default"
      onClick={duplicate} leftSection={icon("copy")}>{t("home.useTemplate")}</Button>}
    <div className="home-actions">
      {!hasMenu ? trigger : <Menu position="bottom-end" shadow="md" opened={opened} onChange={setOpened} withinPortal returnFocus>
        <Menu.Target>{trigger}</Menu.Target>
        <Menu.Dropdown>
          <Menu.Item data-home-action="open" leftSection={icon("folder-open")} onClick={open}>{t("projects.openLabel")}</Menu.Item>
          <Menu.Item data-home-action="duplicate" leftSection={icon("copy")} onClick={duplicate}>{t("home.duplicate")}</Menu.Item>
          <Menu.Item data-home-action="rename" leftSection={icon("pencil-simple")} onClick={() => host.rename(id, project.name ?? null)}>{t("projects.rename")}</Menu.Item>
          <Menu.Item data-home-action="export" leftSection={icon("export")} onClick={exportProject}>{t("export.openButton")}</Menu.Item>
          <Menu.Divider />
          <Menu.Item data-home-action="delete" leftSection={icon("trash")} color="red" onClick={remove}>{t("common.delete")}</Menu.Item>
        </Menu.Dropdown>
      </Menu>}
    </div>
  </article>;
});

function StudioHome({ model, host, thumbnails, root }: ViewProps) {
  useLocaleRevision();
  const state = useSyncExternalStore(model.subscribe, model.snapshot);
  const { visible, query, sort, templatesOnly, list, more, loading, error, legacy } = state;
  const firstVisit = useRef(true);
  const locale = getLocale();
  const date = useMemo(() => new Intl.DateTimeFormat(locale === "pseudo" ? "en" : locale,
    { dateStyle: "medium", timeStyle: "short" }), [locale]);
  const repeated = useMemo(() => {
    const seen = new Set<string>();
    const result = new Set<string>();
    for (const project of list?.projects ?? []) {
      const name = project.name || project.id;
      if (seen.has(name)) result.add(name);
      seen.add(name);
    }
    return result;
  }, [list]);
  useLayoutEffect(() => {
    if (!visible) return;
    // The empty mount starts at zero. Assigning scrollTop on the first
    // render forces layout of the new gallery before the browser paints.
    if (!firstVisit.current) root.scrollTop = model.scrollTop;
    firstVisit.current = false;
    const remember = () => { model.scrollTop = root.scrollTop; };
    root.addEventListener("scroll", remember);
    return () => root.removeEventListener("scroll", remember);
  }, [visible, model, root, query, sort, templatesOnly]);
  if (!visible) return null;
  const filtered = !!query.trim() || templatesOnly;
  // The button to clear the search stays while the list loads again: a person
  // can be on the way to it. The first-use page waits for the list.
  const empty = list !== null && !list.projects.length && !list.unreadable.length && !error && (filtered || !loading);
  const first = empty && !filtered;
  return <div className="home-content" data-first-use={first || undefined}>
    <header className="home-heading">
      <div>
        <h1>{first ? t("home.welcome") : t("home.title")}</h1>
        {first && <p>{t("home.welcomeHelp")}</p>}
      </div>
      <div className="home-heading-actions">
        <HomeActivity />
        <Button id="empty-create" type="button" className="button button-primary" variant="filled" leftSection={icon("plus")}
          onClick={() => host.create(null)}>{t("editor.createProject")}</Button>
      </div>
    </header>
    <QuickStart host={host} />
    <div className="home-columns">
      <section className="home-gallery" aria-labelledby="home-projects-title" aria-busy={loading}>
        <div className="home-toolbar">
          <h2 id="home-projects-title">{t("home.projects")}</h2>
          <TextInput id="home-search" type="search" autoComplete="off" leftSection={icon("magnifying-glass")}
            placeholder={t("home.search")} aria-label={t("home.search")} value={query}
            onChange={(event) => model.setQuery({ query: event.currentTarget.value })} />
          {!legacy && <>
            <Button id="home-templates" type="button" variant={templatesOnly ? "light" : "default"}
              aria-pressed={templatesOnly} leftSection={icon(templatesOnly ? "check" : "squares-four")}
              onClick={() => model.setQuery({ templatesOnly: !templatesOnly })}>{t("home.filter")}</Button>
            <NativeSelect id="home-sort" aria-label={t("home.sort")} value={sort}
              data={[{ value: "modified", label: t("home.modified") }, { value: "name", label: t("home.name") }]}
              onChange={(event) => model.setQuery({ sort: event.currentTarget.value === "name" ? "name" : "modified" })} />
          </>}
        </div>
        {loading && !empty && <p className="home-loading" role="status">{t("home.loading")}</p>}
        {error && <div role="alert" className="home-message home-error">
          <p>{t("home.failed", { reason: error })}</p>
          <Button type="button" variant="default" onClick={() => void model.refresh()}>{t("home.retry")}</Button>
        </div>}
        {empty && <div className="home-message">
          {icon(filtered ? "magnifying-glass" : "folder-open")}
          <p>{filtered ? t("home.noResults") : t("home.empty")}</p>
          {filtered && <Button id="home-clear" type="button" variant="default"
            onClick={() => model.setQuery({ query: "", templatesOnly: false })}>{t("home.clear")}</Button>}
        </div>}
        <div className="home-grid">
          {list?.unreadable.map(({ id, reason }) =>
            <article key={id} className="home-card home-unreadable" data-home-unreadable={id} aria-disabled="true">
              {icon("warning-circle")}<strong>{id}</strong><span>{t("projects.unreadable")}</span><small>{reason}</small>
            </article>)}
          {list?.projects.map((project) => <ProjectCard key={project.id} project={project}
            disambiguate={repeated.has(project.name || project.id)} host={host} thumbnails={thumbnails} date={date} />)}
        </div>
        {more && <Button type="button" id="home-more" variant="default" disabled={loading}
          onClick={() => model.showMore()}>{t("home.more")}</Button>}
      </section>
      <Workspace host={host} first={first} />
    </div>
  </div>;
}

export function mountStudioHome(props: ViewProps): void {
  mountMantinePortal("studio-home", props.root, <StudioHome {...props} />);
}
