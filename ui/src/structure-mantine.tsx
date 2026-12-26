import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { ActionIcon, Box, Button, Group, Stack, Tabs, Text, TextInput, Tree, useTree, type RenderTreeNodePayload, type TreeNodeData } from "@mantine/core";
import * as api from "./api.js";
import { ActivityView, actorLabel, dateFormats, operationLabel } from "./activity-view.js";
import { getLocale, t, type MessageKey } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import type { Presses } from "./selection-tools.js";
import { cachedThumbnail, hasThumbnail, requestThumbnail, thumbnailKey, thumbnailUrl, type ThumbnailOffset, type ThumbnailSource } from "./layer-thumbnails.js";

export type DockView = "properties" | "layers" | "history" | "activity";
export type ReorderPosition = { at: "root"; index?: number } | { at: "in"; parent: string; index?: number };
export interface StructureSnapshot {
  document: api.Document | null;
  selectedIds: readonly string[];
  /** A button for the selection is down, so the buttons stay. */
  pressed?: boolean;
  query: string;
  history: { entries: readonly api.HistoryEntry[]; position: number; head: number } | null;
  dock?: DockView;
  /** The list shows the row of this layer with its name field. A new object for each request. */
  rename?: { id: string } | null;
  /** The project that layer thumbnails come from. Null shows type icons only. */
  thumbnails?: ThumbnailSource | null;
}
export interface StructureCommands {
  setQuery(query: string): void;
  select(id: string, additive: boolean): void;
  toggleVisibility(id: string): void;
  toggleLocked(id: string): void;
  /** The field for a new name opens. */
  renameStarts?(id: string): void;
  rename(id: string, name: string): void;
  /** A drag starts. The drop is for the list that the person sees now. */
  dragStarts?(id: string): void;
  /** The drag is over, also without a drop. */
  dragEnds?(): void;
  reorder(draggedId: string, targetId: string, position: ReorderPosition): void;
  /** Group and Delete, for the selection. */
  presses: Pick<Presses, "down" | "click">;
  undo(): void;
  redo(): void;
  showDock(view: DockView): void;
  contextMenu?(id: string, x: number, y: number): void;
}

const icon = (name: string) => <i className={`ph ${name}`} aria-hidden="true" />;
function layerName(layer: api.Layer): string {
  return layer.name ?? (layer.type === "text" ? layer.text : layer.type) ?? layer.type;
}
function layerIcon(layer: api.Layer): string {
  if (layer.type === "shape") {
    return ({ rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" } as Record<string, string>)[api.shapeKindOf(layer) ?? ""] ?? "ph-shapes";
  }
  return ({ text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" } as Record<string, string>)[layer.type] ?? "ph-square";
}

/**
 * The type icon of a layer, with a small render over it when one is loaded.
 * The render loads only while the row is in view. The icon stays under it,
 * so a failed render shows the icon.
 */
function LayerThumb({ layer, offset, source }: { layer: api.Layer; offset: ThumbnailOffset; source: ThumbnailSource | null }) {
  const box = useRef<HTMLDivElement>(null);
  const latest = useRef(source);
  latest.current = source;
  const key = source && hasThumbnail(layer) ? thumbnailKey(layer, source, offset) : null;
  const [inView, setInView] = useState(false);
  const [image, setImage] = useState<string | null>(() => key ? cachedThumbnail(key) : null);
  useEffect(() => {
    if (!box.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => setInView(entries.some((entry) => entry.isIntersecting)));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!key) { setImage(null); return; }
    const ready = cachedThumbnail(key);
    if (ready) { setImage(ready); return; }
    if (!inView) return;
    // The image of the state before stays until the new one arrives.
    const project = source!.project;
    return requestThumbnail(project, key, () => {
      // A row that changed to another project gets no request under this key.
      const now = latest.current;
      return now && now.project === project ? thumbnailUrl(layer, now, offset) : null;
    }, setImage);
  }, [key, inView]);
  return <Box ref={box} className="layer-icon" data-thumbnail={image ? "" : undefined}>
    {icon(layerIcon(layer))}
    {image ? <img className="layer-thumb" src={image} alt="" draggable={false} /> : null}
  </Box>;
}

/** A state mark that is not a control: the layer cannot change this state. */
function LayerMark({ name, label }: { name: string; label: MessageKey }) {
  return <span className="layer-mark" role="img" title={t(label)} aria-label={t(label)}>{icon(name)}</span>;
}

function RenameField({ layer, finish }: { layer: api.Layer; finish(name: string | null): void }) {
  const input = useRef<HTMLInputElement>(null);
  const finished = useRef(false);
  const typed = useRef(false);
  const complete = (commit: boolean) => {
    if (finished.current) return;
    finished.current = true;
    // Without an input, the field can show an older name, or the kind of a layer without a name.
    finish(commit && typed.current ? input.current?.value.trim() ?? "" : null);
  };
  useLayoutEffect(() => {
    input.current?.focus();
    input.current?.select();
    // A field that cannot have the keyboard would get no key.
    if (document.activeElement !== input.current) complete(false);
  }, []);
  return <TextInput ref={input} size="xs" autoFocus defaultValue={layerName(layer)}
    classNames={{ input: "layer-rename" }} aria-label={t("layers.renameHint")}
    onClick={(event) => event.stopPropagation()} onInput={() => { typed.current = true; }} onBlur={() => complete(true)}
    onKeyDown={(event) => {
      event.stopPropagation();
      if (event.key === "Enter" || event.key === "Escape") {
        event.preventDefault();
        complete(event.key === "Enter");
      }
    }} />;
}

function LayerRow({ layer, depth, parent, offset, inheritedGuard, snapshot, commands, elementProps, renaming, startRename, finishRename, expanded, hasChildren, toggleExpanded }: {
  layer: api.Layer; depth: number; parent: string | null; offset: ThumbnailOffset; inheritedGuard: boolean;
  snapshot: StructureSnapshot; commands: StructureCommands;
  elementProps: RenderTreeNodePayload["elementProps"];
  renaming: boolean; startRename(): void; finishRename(): void;
  expanded: boolean; hasChildren: boolean; toggleExpanded(): void;
}) {
  const [dragging, setDragging] = useState(false);
  const [dropTarget, setDropTarget] = useState(false);
  const touch = useRef<{ timer: ReturnType<typeof setTimeout>; x: number; y: number; fired: boolean } | null>(null);
  useEffect(() => () => { if (touch.current) clearTimeout(touch.current.timer); }, []);
  const selected = snapshot.selectedIds.includes(layer.id);
  const editable = !inheritedGuard && api.isEditable(layer);
  const guarded = inheritedGuard || Boolean(api.whyNotEditable(layer));
  const mutableLock = !inheritedGuard && !layer.protected && !layer.readOnly;
  const openMenu = (x: number, y: number) => {
    if (!selected) commands.select(layer.id, false);
    commands.contextMenu?.(layer.id, x, y);
  };
  const stopTouch = () => { if (touch.current) clearTimeout(touch.current.timer); };
  return <Box {...elementProps} className={`${elementProps.className} layer${selected ? " selected" : ""}${guarded ? " guarded" : ""}${layer.visible === false ? " hidden-layer" : ""}${dragging ? " dragging" : ""}${dropTarget ? " drop-target" : ""}`}
    data-id={layer.id} data-type={layer.type} data-parent={parent ?? ""}
    style={{ ...elementProps.style, "--layer-depth": depth } as CSSProperties}
    draggable={editable}
    onClick={(event) => {
      if (touch.current?.fired) { touch.current = null; return; }
      elementProps.onClick(event);
      commands.select(layer.id, event.shiftKey || event.ctrlKey || event.metaKey);
    }}
    onContextMenu={(event) => { event.preventDefault(); openMenu(event.clientX, event.clientY); }}
    onPointerDown={(event) => {
      if (event.pointerType !== "touch" || !commands.contextMenu) return;
      stopTouch();
      const x = event.clientX, y = event.clientY;
      touch.current = { x, y, fired: false, timer: setTimeout(() => {
        if (touch.current) touch.current.fired = true;
        openMenu(x, y);
      }, 450) };
    }}
    onPointerMove={(event) => {
      if (touch.current && Math.hypot(event.clientX - touch.current.x, event.clientY - touch.current.y) > 8) stopTouch();
    }} onPointerUp={stopTouch} onPointerCancel={stopTouch}
    onDragStart={(event) => { event.dataTransfer.setData("text/plain", layer.id); setDragging(true); commands.dragStarts?.(layer.id); }}
    onDragEnd={() => { setDragging(false); setDropTarget(false); commands.dragEnds?.(); }}
    onDragOver={(event) => { event.preventDefault(); setDropTarget(true); }}
    onDragLeave={() => setDropTarget(false)}
    onDrop={(event) => {
      event.preventDefault(); setDropTarget(false);
      const moved = event.dataTransfer.getData("text/plain");
      if (!moved || moved === layer.id || !snapshot.document) return;
      const flat = api.flatten(api.layersOf(snapshot.document));
      const container = parent ? flat.find((row) => row.layer.id === parent)?.layer : null;
      const siblings = container?.type === "group" ? container.children ?? [] : api.layersOf(snapshot.document);
      // The index counts the list without the moved layer.
      const index = siblings.filter((one) => one.id !== moved).findIndex((one) => one.id === layer.id) + 1;
      commands.reorder(moved, layer.id, layer.type === "group" ? { at: "in", parent: layer.id } : parent ? { at: "in", parent, index } : { at: "root", index });
    }}>
    <Group gap={6} wrap="nowrap">
      {hasChildren ? <ActionIcon className="layer-control layer-caret" size="sm" variant="subtle" color="gray" data-layer-toggle={layer.id}
        title={t(expanded ? "layers.collapseGroup" : "layers.expandGroup")} aria-label={t(expanded ? "layers.collapseGroup" : "layers.expandGroup")}
        aria-expanded={expanded} onClick={(event) => { event.stopPropagation(); toggleExpanded(); }}>
        {icon(expanded ? "ph-caret-down" : "ph-caret-right")}</ActionIcon> : <span className="layer-caret" aria-hidden="true" />}
      <LayerThumb layer={layer} offset={offset} source={snapshot.thumbnails ?? null} />
      <Box style={{ flex: 1, minWidth: 0 }}>
        {renaming ? <RenameField layer={layer} finish={(name) => { finishRename(); if (name !== null) commands.rename(layer.id, name); }} />
          : <Text component="span" className="name" size="sm" truncate title={api.whyNotEditable(layer) ?? t("layers.renameHint")}
            onDoubleClick={(event) => { event.stopPropagation(); if (editable) startRename(); }}>{layerName(layer)}</Text>}
      </Box>
      {/* A control shows only when it can act. A state that cannot change is a mark. */}
      <span className="layer-slot">
        {mutableLock ? <ActionIcon className="layer-control layer-lock" size="sm" variant="subtle" color="gray" data-on={layer.locked ? "" : undefined}
          title={t(layer.locked ? "layers.unlock" : "layers.lock")} aria-label={t(layer.locked ? "layers.unlock" : "layers.lock")}
          aria-pressed={Boolean(layer.locked)}
          onClick={(event) => { event.stopPropagation(); commands.toggleLocked(layer.id); }}>{icon(layer.locked ? "ph-lock" : "ph-lock-open")}</ActionIcon>
          : layer.protected ? <LayerMark name="ph-shield-check" label="layers.protectedMark" />
            : layer.readOnly ? <LayerMark name="ph-shield" label="layers.readOnlyMark" />
              : layer.locked ? <LayerMark name="ph-lock" label="layers.lockedMark" /> : null}
      </span>
      <span className="layer-slot">
        {editable ? <ActionIcon className="layer-control layer-eye" size="sm" variant="subtle" color="gray" data-on={layer.visible === false ? "" : undefined}
          title={t(layer.visible === false ? "layers.show" : "layers.hide")} aria-label={t(layer.visible === false ? "layers.show" : "layers.hide")}
          onClick={(event) => { event.stopPropagation(); commands.toggleVisibility(layer.id); }}>{icon(layer.visible === false ? "ph-eye-slash" : "ph-eye")}</ActionIcon>
          : layer.visible === false ? <LayerMark name="ph-eye-slash" label="layers.hiddenMark" /> : null}
      </span>
    </Group>
  </Box>;
}

export function LayerTree({ snapshot, commands }: { snapshot: StructureSnapshot; commands: StructureCommands }) {
  useLocaleRevision();
  const [renaming, setRenaming] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const layers = snapshot.document ? api.layersOf(snapshot.document) : [];
  type LayerNode = TreeNodeData & { layer: api.Layer; parent: string | null; guarded: boolean; offset: ThumbnailOffset };
  const data = useMemo(() => {
    const query = snapshot.query.trim().toLowerCase();
    const matches = (layer: api.Layer): boolean => layerName(layer).toLowerCase().includes(query)
      || (layer.type === "group" && (layer.children ?? []).some(matches));
    // The offset of a group goes to its children. A group with a rotation or a
    // mirror gives none, because a shift alone does not place its children.
    const inside = (group: api.Layer, offset: ThumbnailOffset): ThumbnailOffset => {
      const box = group.transform;
      return offset && !box.rotation && !box.flipHorizontal && !box.flipVertical ? { x: offset.x + box.x, y: offset.y + box.y } : null;
    };
    const nodes = (children: readonly api.Layer[], parent: string | null, guarded: boolean, offset: ThumbnailOffset): LayerNode[] =>
      [...children].reverse().filter((layer) => !query || matches(layer)).map((layer) => ({
        value: layer.id, label: layerName(layer), layer, parent, guarded, offset,
        ...(layer.type === "group" ? { children: nodes(layer.children ?? [], layer.id, guarded || !api.isEditable(layer), inside(layer, offset)) } : {}),
      }));
    return nodes(snapshot.document ? api.layersOf(snapshot.document) : [], null, false, { x: 0, y: 0 });
  }, [snapshot.document, snapshot.query]);
  const lookup = useMemo(() => {
    const result = new Map<string, LayerNode>();
    const append = (nodes: TreeNodeData[]) => { for (const node of nodes) { result.set(node.value, node as LayerNode); if (node.children) append(node.children); } };
    append(data);
    return result;
  }, [data]);
  // In this drawing, and not after it: the field must have the keyboard before the next key.
  const [asked, setAsked] = useState(snapshot.rename);
  if (snapshot.rename !== asked) {
    setAsked(snapshot.rename);
    const node = lookup.get(snapshot.rename?.id ?? "");
    if (node && !node.guarded && api.isEditable(node.layer)) {
      setRenaming(node.value);
      const groups: Record<string, boolean> = {};
      for (let at = node.parent; at; at = lookup.get(at)?.parent ?? null) groups[at] = true;
      setExpanded((now) => ({ ...now, ...groups }));
    }
  }
  // Without its row, the field is gone. It must not open again with the row,
  // because the person can work on another layer then. A layer that another
  // client locks keeps its row, and its field keeps the keys.
  if (renaming !== null) {
    let at = lookup.get(renaming);
    while (at?.parent && (expanded[at.parent] ?? true)) at = lookup.get(at.parent);
    if (!at || at.parent) setRenaming(null);
  }
  const expandedState = useMemo(() => Object.fromEntries([...lookup.keys()].map((id) => [id, expanded[id] ?? true])), [lookup, expanded]);
  const tree = useTree({
    multiple: true,
    selectedState: [...snapshot.selectedIds],
    expandedState,
    onExpandedStateChange: setExpanded,
    onSelectedStateChange(ids) {
      if (!ids.length) return;
      commands.select(ids[0]!, false);
      for (const id of ids.slice(1)) commands.select(id, true);
    },
  });
  if (!data.length) return <Box component="ul" id="layers" role="tree" aria-label={t("layers.tab")} m={0} p={0} style={{ listStyle: "none" }}>
    <Box component="li" className={`layers-empty${layers.length ? " compact" : ""}`} p="md">
      <Stack gap="xs" align="center"><Box>{icon(layers.length ? "ph-magnifying-glass" : "ph-stack-simple")}</Box>
        <Text fw={600}>{t(layers.length ? "layers.noMatching" : "layers.none")}</Text>
        <Text size="sm" c="dimmed">{t(layers.length ? "layers.trySearch" : "layers.emptyHint")}</Text>
      </Stack>
    </Box>
  </Box>;
  return <Tree id="layers" aria-label={t("layers.tab")} data={data} tree={tree} m={0} p={0}
    expandOnClick={false} expandOnSpace={false} selectOnClick={false} allowRangeSelection={false}
    onKeyDown={(event) => {
      const item = event.target as HTMLElement;
      if (item.getAttribute("role") !== "treeitem" && !item.classList.contains("layer")) return;
      const node = lookup.get(item.dataset["value"] ?? "");
      if (!node) return;
      if (event.key === "F2") {
        event.preventDefault(); event.stopPropagation();
        if (!node.guarded && api.isEditable(node.layer)) { commands.renameStarts?.(node.value); setRenaming(node.value); }
      }
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault(); event.stopPropagation(); commands.select(node.value, event.shiftKey || event.ctrlKey || event.metaKey);
      }
      if (event.key === "F10" && event.shiftKey) {
        event.preventDefault(); event.stopPropagation();
        if (!snapshot.selectedIds.includes(node.value)) commands.select(node.value, false);
        const rect = (item.classList.contains("layer") ? item : item.querySelector(".layer")!).getBoundingClientRect();
        commands.contextMenu?.(node.value, rect.left + 24, rect.top + 24);
      }
    }}
    renderNode={({ node, level, elementProps, expanded: nodeExpanded, hasChildren }) => {
      const { layer, parent, guarded, offset } = node as LayerNode;
      return <LayerRow layer={layer} depth={level - 1} parent={parent} offset={offset} inheritedGuard={guarded}
        snapshot={snapshot} commands={commands} elementProps={elementProps} renaming={renaming === layer.id}
        startRename={() => { commands.renameStarts?.(layer.id); setRenaming(layer.id); }} finishRename={() => setRenaming(null)}
        expanded={nodeExpanded} hasChildren={hasChildren} toggleExpanded={() => tree.toggleExpanded(layer.id)} />;
    }} />;
}

export function HistoryList({ snapshot }: { snapshot: StructureSnapshot }) {
  useLocaleRevision();
  const entries = [...(snapshot.history?.entries ?? [])].reverse();
  const position = snapshot.history?.position ?? 0;
  const currentEntry = entries.find((one) => one.position === position);
  const locale = getLocale();
  const dates = useMemo(() => dateFormats(locale), [locale]);
  const names = new Map(snapshot.document
    ? api.flatten(api.layersOf(snapshot.document)).map(({ layer }) => [layer.id, layerName(layer).slice(0, 100)]) : []);
  return <Box component="ol" id="history" m={0}>
    {entries.length === 0 ? <Box component="li" className="history-empty"><Text size="sm" c="dimmed">{t("history.empty")}</Text></Box> : null}
    {entries.map((entry) => {
      const undone = entry.position > position;
      // An undo adds an entry with the position of an older entry. The newest
      // entry at the position of the document is the current one.
      const current = entry === currentEntry;
      const time = entry.recordedAt ? new Date(entry.recordedAt) : null;
      const op = operationLabel({ kind: entry.kind, operation: entry.operation?.op });
      const outcome = entry.outcome;
      const ids = [...new Set([...(outcome?.created ?? []), ...(outcome?.changed ?? []), ...(outcome?.removed ?? [])])];
      const layer = ids.length === 1 ? names.get(ids[0]!) : null;
      const description = layer ? `${op} · ${layer}` : op;
      const detail = entry.actor.detail === "reference UI" ? null : entry.actor.detail;
      const author = [actorLabel(entry.actor.kind), detail].filter(Boolean).join(" · ");
      return <Box component="li" key={entry.transaction} aria-current={current ? "step" : undefined}
        className={`history-entry${undone ? " undone" : ""}${current ? " current" : ""}`}>
        <span className="history-position">{entry.position}</span>
        <span className="history-text">
          <Text component="span" className="history-kind" size="sm" truncate title={description}>{op}</Text>
          {layer && <Text component="span" size="xs" truncate title={layer}>{layer}</Text>}
          <Text component="span" className="history-actor" size="xs" truncate title={author}>
            {author}{time && Number.isFinite(time.getTime()) ? <> · <time title={dates.full.format(time)}
              dateTime={time.toISOString()}>{dates.short.format(time)}</time></> : null}</Text>
        </span>
        {current ? <span className="history-now">{t("history.current")}</span> : null}
      </Box>;
    })}
  </Box>;
}

export function StructurePanel({ snapshot, commands }: { snapshot: StructureSnapshot; commands: StructureCommands }) {
  useLocaleRevision();
  const [dock, setDock] = useState<DockView>(snapshot.dock ?? "properties");
  const [asked, setAsked] = useState(snapshot.dock);
  if (snapshot.dock !== asked) {
    setAsked(snapshot.dock);
    if (snapshot.dock) setDock(snapshot.dock);
  }
  const flat = snapshot.document ? api.flatten(api.layersOf(snapshot.document)) : [];
  const selected = flat.filter((row) => snapshot.selectedIds.includes(row.layer.id));
  const canEdit = selected.length > 0 && selected.every((row) => {
    if (!api.isEditable(row.layer)) return false;
    let parent = row.parent;
    while (parent) {
      const ancestor = flat.find((entry) => entry.layer.id === parent);
      if (!ancestor || !api.isEditable(ancestor.layer)) return false;
      parent = ancestor.parent;
    }
    return true;
  });
  // During a press the buttons stay, also when another client locks or removes
  // the layer. The click is then refused with a message.
  const buttons = useRef({ editable: false, canGroup: false });
  if (!snapshot.pressed) buttons.current = { editable: canEdit, canGroup: canEdit && selected.length > 1 };
  const { editable, canGroup } = buttons.current;
  const open = (value: string | null) => {
    if (value === "properties" || value === "layers" || value === "history" || value === "activity") {
      setDock(value);
      commands.showDock(value);
    }
  };
  return <Tabs value={dock} onChange={open} keepMounted keepMountedMode="display-none" className="structure-tabs"
    classNames={{ root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" }}>
    <Tabs.List aria-label={t("structure.tabsLabel")}>
      <Tabs.Tab id="properties-tab" value="properties">{t("properties.tab")}</Tabs.Tab>
      <Tabs.Tab id="layers-tab" value="layers">{t("layers.tab")}</Tabs.Tab>
      <Tabs.Tab id="history-tab" value="history">{t("history.tab")}</Tabs.Tab>
      <Tabs.Tab id="activity-tab" value="activity" aria-controls="activity-view">{t("activity.tab")}</Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="properties" id="properties-panel" className="dock-view"><div id="advanced-inspector" /></Tabs.Panel>
    <Tabs.Panel value="layers" id="layers-view" className="dock-view">
      <Stack className="layers-content" gap="xs">
        <TextInput id="layer-search" value={snapshot.query} disabled={layersEmpty(snapshot.document)}
          placeholder={t(layersEmpty(snapshot.document) ? "layers.noSearch" : "layers.searchPlaceholder")}
          aria-label={t("layers.searchPlaceholder")} onChange={(event) => commands.setQuery(event.currentTarget.value)} />
        <LayerTree snapshot={snapshot} commands={commands} />
        {/* The actions show only when they can act. The buttons stay in the
            document, because the controller holds them by id. */}
        <Group className="structure-actions" gap="xs" wrap="nowrap" hidden={!editable}
          onPointerDown={(event) => commands.presses.down(event.nativeEvent)}
          onKeyDown={(event) => commands.presses.down(event.nativeEvent)}>
          <Button id="group-layers" data-once variant="default" size="xs" hidden={!canGroup} disabled={!canGroup}
            leftSection={icon("ph-stack")} data-selection-action="context.group" onClick={(event) => commands.presses.click(event.nativeEvent)}>{t("layers.groupButton")}</Button>
          <Button id="delete-layer" data-once variant="subtle" color="red" size="xs" hidden={!editable} disabled={!editable}
            leftSection={icon("ph-trash")} data-selection-action="context.delete" onClick={(event) => commands.presses.click(event.nativeEvent)}>{t("layers.deleteButton")}</Button>
        </Group>
      </Stack>
    </Tabs.Panel>
    <Tabs.Panel value="history" id="history-view" className="dock-view"><HistoryList snapshot={snapshot} /></Tabs.Panel>
    <Tabs.Panel value="activity" id="activity-view" aria-labelledby="activity-tab" className="dock-view">
      {dock === "activity" && <ActivityView scope="project" />}
    </Tabs.Panel>
  </Tabs>;
}
function layersEmpty(document: api.Document | null): boolean {
  return !document || api.layersOf(document).length === 0;
}

/** Update presentation from the controller. Operations stay in typed command callbacks. */
export function mountStructurePanel(target: HTMLElement, initialSnapshot: StructureSnapshot, commands: StructureCommands) {
  let update = (_snapshot: StructureSnapshot): void => {};
  function Connected() {
    const [snapshot, setSnapshot] = useState(initialSnapshot);
    useEffect(() => { update = (next) => setSnapshot({ ...next }); return () => { update = () => {}; }; }, []);
    return <StructurePanel snapshot={snapshot} commands={commands} />;
  }
  const destroy = mountMantinePortal("structure", target, <Connected />);
  return {
    setSnapshot(snapshot: StructureSnapshot, now = false) {
      if (now) flushSync(() => update(snapshot));
      else update(snapshot);
    },
    destroy,
  };
}
