import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Group, Kbd, Modal, Stack, Text, TextInput, UnstyledButton } from "@mantine/core";
import { t } from "./i18n.js";
import { commandIndex, searchCommands, type SearchItem } from "./command-search.js";
import { bindingHint, SHORTCUTS, type ShortcutScope } from "./shortcuts.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";

export interface StudioCommand extends SearchItem {
  id: string;
  icon: string;
  hint?: string;
  /** Runs in the task of the choice, so the next key is for what it opens. */
  now?: boolean;
  run(): void;
}

function scopeHint(scope: ShortcutScope) {
  if (scope === "canvas") return t("shortcuts.canvasOnly");
  if (scope === "tabs") return t("shortcuts.inTabs");
  if (scope === "tree") return t("shortcuts.inTree");
  if (scope === "text") return t("shortcuts.inText");
  return "";
}

function Shortcuts() {
  return <Stack gap="sm" id="shortcut-list">
    {SHORTCUTS.map(({ id, label, bindings }) =>
      <Group key={id} gap="xs" justify="space-between" className="shortcut-row">
        <Text size="sm">{t(label)}</Text>
        <Group gap={4}>
          {bindings.map(({ keys, scope }) => <span key={keys} className="shortcut-binding">
            {scopeHint(scope)} <Kbd size="sm">{bindingHint(keys)}</Kbd>
          </span>)}
        </Group>
      </Group>)}
    <Text size="sm">{t("canvas.resizeHelp")}</Text>
    <Text size="sm">{t("properties.scrub")}</Text>
    <Group justify="space-between"><Text size="sm">{t("canvas.zoomLabel")}</Text>
      <Kbd size="sm">{bindingHint("Mod")} + {t("shortcuts.wheel")}</Kbd></Group>
  </Stack>;
}

function Search({ commands, choose }: { commands: StudioCommand[]; choose(command: StudioCommand): void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const index = useMemo(() => commandIndex(commands), [commands]);
  const results = useMemo(() => searchCommands(index, query), [index, query]);
  useLayoutEffect(() => {
    list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, results]);
  return <Stack gap="sm">
    <TextInput id="command-search" data-autofocus value={query} autoComplete="off" role="combobox"
      aria-controls="command-results" aria-expanded="true" aria-autocomplete="list"
      aria-activedescendant={results[active] ? `command-option-${active}` : undefined}
      aria-label={t("commands.title")} placeholder={t("commands.placeholder")}
      leftSection={<i className="ph ph-magnifying-glass" aria-hidden="true" />}
      onChange={(event) => { setQuery(event.currentTarget.value); setActive(0); }}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing || !results.length) return;
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault();
          setActive((active + (event.key === "ArrowUp" ? -1 : 1) + results.length) % results.length);
        } else if (event.key === "Enter" && results[active]) {
          event.preventDefault();
          choose(results[active]);
        }
      }} />
    <div id="command-results" ref={list} role="listbox" aria-label={t("commands.title")}>
      {results.map((item, i) => <UnstyledButton type="button" className="command-option" key={item.id}
        role="option" aria-selected={active === i} id={`command-option-${i}`} tabIndex={-1}
        data-command-id={item.id} onMouseMove={() => setActive(i)} onClick={() => choose(item)}>
        <i className={`ph ${item.icon}`} aria-hidden="true" />
        <Text component="span" size="sm" truncate title={item.label}>{item.label}</Text>
        <Text component="span" size="xs" c="dimmed" truncate>{item.group}</Text>
        {item.hint && <Kbd size="xs">{item.hint}</Kbd>}
      </UnstyledButton>)}
    </div>
    {!results.length && <Text role="status" size="sm" c="dimmed">{t("commands.empty")}</Text>}
    <Group gap="xs" justify="flex-end">
      <Kbd>↵</Kbd><Text size="xs" c="dimmed">{t("commands.choose")}</Text>
      <Kbd>Esc</Kbd><Text size="xs" c="dimmed">{t("common.close")}</Text>
    </Group>
  </Stack>;
}

type View = StudioCommand[] | "shortcuts" | null;
export function mountCommandPalette(target: HTMLElement) {
  let open = false;
  let show: (view: View) => void = () => {};
  function Palette() {
    useLocaleRevision();
    const [view, setView] = useState<View>(null);
    useLayoutEffect(() => {
      show = (next) => { open = next !== null; setView(next); };
    }, []);
    const close = () => show(null);
    return <Modal opened={view !== null} onClose={close} size="lg" id="command-dialog" transitionProps={{ duration: 0 }}
      title={t(view === "shortcuts" ? "shortcuts.title" : "commands.title")} closeButtonProps={{ "aria-label": t("common.close") }}>
      {view === "shortcuts" ? <Shortcuts /> : view && <Search commands={view} choose={(item) => {
        // The search must be closed first, or it takes the keyboard back from what opens.
        if (item.now) { flushSync(close); item.run(); return; }
        close();
        requestAnimationFrame(() => item.run());
      }} />}
    </Modal>;
  }
  mountMantinePortal("command-palette", target, <Palette />);
  return {
    isOpen: () => open,
    open: (commands: StudioCommand[]) => show(commands),
    shortcuts: () => show("shortcuts"),
  };
}
