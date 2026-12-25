// Mantine settings modal for page preferences and project actions.

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Accordion, Button, Checkbox, Group, Input, Loader, Modal, NativeSelect, SegmentedControl, Stack, Text, useMantineColorScheme } from "@mantine/core";

import { t } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { updates, checkForUpdates, installUpdate } from "./studio-update.js";

export type SettingsGroup = "settings-agents" | "settings-document" | "settings-fonts" | "settings-application" | "settings-updates";
export type SettingsLanguage = "en" | "fr" | "de";
/** What the dialog itself gives. */
type SettingsView = Omit<SettingsController, "ownedKey">;

export interface SettingsController {
  open(group?: SettingsGroup, values?: { follow: boolean; language: SettingsLanguage }): void;
  close(): void;
  isOpen(): boolean;
  /** Whether the settings were open when the key of this moment went down. */
  ownedKey(): boolean;
}

function byId<T extends HTMLElement>(id: string): T {
  const node = window.document.getElementById(id);
  if (!node) throw new Error(`missing element #${id}`);
  return node as T;
}

// A key belongs to the settings when they are open as it goes down, and its
// repeats too, until this key goes up. The dialog can close by this same key
// before the page asks. So these listeners start with the module: the dialog
// adds its own later. Each key has its own entry: another key can go down and
// up while this one is held. Its release can go to another window, and it can
// still be down when the person comes back: only a new press ends it then.
const view: { current: SettingsView | null } = { current: null };
const held = new Set<string>();
let owned = false;
if (typeof window !== "undefined") {
  const code = (event: KeyboardEvent): string => event.code || event.key;
  window.addEventListener("keydown", (event) => {
    if (!event.repeat) held.delete(code(event));
    const open = view.current?.isOpen() ?? false;
    if (open) held.add(code(event));
    owned = held.has(code(event));
    // After the settings, the repeat of this key is for nothing on the page:
    // not for the browser, that presses a button, and not for a control with
    // its own keys.
    if (owned && !open && event.repeat) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);
  window.addEventListener("keyup", (event) => {
    // The browser presses a button with Space at the release.
    if (held.delete(code(event)) && !view.current?.isOpen()) event.preventDefault();
  }, true);
}

function SettingsModal({ controller }: { controller: { current: SettingsView | null } }) {
  const { status, phase, error, note } = useSyncExternalStore(updates.subscribe, updates.snapshot);
  const studio = status?.studio;
  const busy = phase !== "idle";
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const [opened, setOpened] = useState(false);
  const [section, setSection] = useState<SettingsGroup | null>("settings-agents");
  const localeTick = useLocaleRevision();
  const followInput = useRef<HTMLInputElement>(null);
  const languageInput = useRef<HTMLSelectElement>(null);
  const dialogElement = useRef<HTMLDivElement>(null);

  function open(group: SettingsGroup = "settings-agents", values?: { follow: boolean; language: SettingsLanguage }) {
    setSection(group);
    if (values) {
      if (followInput.current) followInput.current.checked = values.follow;
      if (languageInput.current) languageInput.current.value = values.language;
    }
    setOpened(true);
  }

  function close() {
    if (updates.busy()) return;
    setOpened(false);
  }

  useLayoutEffect(() => {
    controller.current = { open, close, isOpen: () => opened };
  });

  useLayoutEffect(() => {
    const element = dialogElement.current;
    if (!element) return;
    Object.defineProperty(element, "open", {
      configurable: true,
      get: () => opened,
    });
    Object.defineProperty(element, "close", {
      configurable: true,
      value: (_returnValue?: string) => close(),
    });
    return () => {
      delete (element as HTMLDivElement & { open?: boolean }).open;
      delete (element as HTMLDivElement & { close?: (returnValue?: string) => void }).close;
    };
  }, [opened]);

  useEffect(() => {
    return () => { controller.current = null; };
  }, [controller]);
  void localeTick;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (submitter?.value === "cancel") close();
  }

  return <Modal ref={dialogElement} id="settings-dialog" data-state={opened ? "open" : "closed"} opened={opened} onClose={close} title={null} withCloseButton={false} centered size="xl" withinPortal={false} keepMounted keepMountedMode="display-none">
      <form id="settings-form" onSubmit={submit}>
        <Stack gap="md">
          <Group justify="space-between" align="flex-start">
            <div><Text size="xs" c="dimmed">{t("settings.preferences")}</Text><Text component="h2" fw={700}>{t("settings.openButton")}</Text></div>
            <Button id="settings-close" type="submit" value="cancel" variant="subtle" disabled={busy} title={t("common.close")} aria-label={t("common.close")}>×</Button>
          </Group>
          <Accordion value={section} onChange={(value) => { if (!busy) setSection(value as SettingsGroup | null); }} variant="separated" keepMounted keepMountedMode="display-none">
            <Accordion.Item id="settings-agents" className="settings-section" value="settings-agents">
              <Accordion.Control><Group gap="sm"><i className="ph ph-robot" aria-hidden="true" /><Stack gap={0}><Text size="xs" c="dimmed">{t("settings.collaboration")}</Text><Text id="settings-agents-heading" fw={600}>{t("settings.aiAgents")}</Text></Stack></Group></Accordion.Control>
              <Accordion.Panel>
                <Stack gap="sm">
                  <Button id="agents" type="button" leftSection={<i className="ph ph-plugs-connected" aria-hidden="true" />}>{t("agents.dialogTitle")}</Button>
                  <Checkbox id="setting-follow" ref={followInput} defaultChecked label={t("agents.followChanges")} />
                  <Text size="sm" c="dimmed">{t("agents.followHint")}</Text>
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item id="settings-document" className="settings-section" value="settings-document">
              <Accordion.Control><Group gap="sm"><i className="ph ph-file" aria-hidden="true" /><Stack gap={0}><Text size="xs" c="dimmed">{t("settings.project")}</Text><Text id="settings-document-heading" fw={600}>{t("settings.projectActions")}</Text></Stack></Group></Accordion.Control>
              <Accordion.Panel>
                <Stack gap="sm">
                  <Button id="rename-project" type="button" variant="default" disabled leftSection={<i className="ph ph-pencil-simple" aria-hidden="true" />}>{t("projects.renameButton")}</Button>
                  <Button id="duplicate-project" type="button" variant="default" disabled leftSection={<i className="ph ph-copy" aria-hidden="true" />}>{t("projects.duplicateButton")}</Button>
                  <Button id="reload" type="button" variant="default" disabled leftSection={<i className="ph ph-arrows-clockwise" aria-hidden="true" />}>{t("projects.reloadButton")}</Button>
                  <Button id="delete-project" type="button" color="red" variant="light" disabled leftSection={<i className="ph ph-trash" aria-hidden="true" />}>{t("projects.deleteButton")}</Button>
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item id="settings-fonts" className="settings-section" value="settings-fonts">
              <Accordion.Control><Group gap="sm"><i className="ph ph-text-aa" aria-hidden="true" /><Stack gap={0}><Text size="xs" c="dimmed">{t("settings.workspace")}</Text><Text id="settings-fonts-heading" fw={600}>{t("toolbar.fontsButton")}</Text></Stack></Group></Accordion.Control>
              <Accordion.Panel>
                <Stack gap="sm">
                  <Text className="hint" size="sm" c="dimmed">{t("fonts.settingsHint")}</Text>
                  <Button id="settings-fonts-open" type="button" variant="default" leftSection={<i className="ph ph-arrow-square-out" aria-hidden="true" />}>{t("fonts.openTools")}</Button>
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item id="settings-application" className="settings-section" value="settings-application">
              <Accordion.Control><Group gap="sm"><i className="ph ph-gear-six" aria-hidden="true" /><Stack gap={0}><Text size="xs" c="dimmed">{t("settings.application")}</Text><Text id="settings-application-heading" fw={600}>{t("settings.updatesControl")}</Text></Stack></Group></Accordion.Control>
              <Accordion.Panel>
                <Stack gap="sm">
                  <NativeSelect id="setting-language" ref={languageInput} label={<span data-i18n="settings.languageLabel">{t("settings.languageLabel")}</span>} defaultValue="en" data={[
                    { value: "en", label: t("settings.languageEnglish") },
                    { value: "fr", label: t("settings.languageFrench") },
                    { value: "de", label: t("settings.languageGerman") },
                  ]} />
                  <Input.Wrapper id="setting-appearance-wrapper" label={t("settings.appearance")}
                    labelElement="div" labelProps={{ id: "setting-appearance-label" }}>
                    <SegmentedControl
                      id="setting-appearance"
                      name="setting-appearance"
                      aria-labelledby="setting-appearance-label"
                      fullWidth
                      value={colorScheme === "auto" ? "system" : colorScheme}
                      onChange={(value) => {
                        if (value === "system") setColorScheme("auto");
                        else if (value === "light" || value === "dark") setColorScheme(value);
                      }}
                      data={[
                        { value: "system", label: t("settings.appearanceSystem") },
                        { value: "light", label: t("settings.appearanceLight") },
                        { value: "dark", label: t("settings.appearanceDark") },
                      ]}
                    />
                  </Input.Wrapper>
                  <Stack id="setting-program" gap={2}>
                    <Text size="sm"><span data-i18n="settings.version">{t("settings.version")}</span> <code id="setting-version" /></Text>
                    <Text size="sm"><span data-i18n="settings.executable">{t("settings.executable")}</span> <code id="setting-executable" style={{ wordBreak: "break-all" }} /></Text>
                  </Stack>
                  <Button id="shutdown" type="button" color="red" variant="light" hidden leftSection={<i className="ph ph-power" aria-hidden="true" />}>{t("app.stop")}</Button>
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item id="settings-updates" className="settings-section" value="settings-updates">
              <Accordion.Control>
                <Group gap="sm"><i className="ph ph-download-simple" aria-hidden="true" />
                  <Text fw={600}>{t("updates.title")}</Text>
                </Group>
              </Accordion.Control>
              <Accordion.Panel>
                <Stack gap="sm" aria-busy={busy}>
                  <Group gap="lg">
                    <Stack gap={0}><Text size="xs" c="dimmed">{t("updates.installed")}</Text>
                      <Text fw={600} id="update-installed">{status?.current ?? "—"}</Text></Stack>
                    <Stack gap={0}><Text size="xs" c="dimmed">{t("updates.available")}</Text>
                      <Text fw={600} id="update-available">{status?.latest ?? t("updates.unknown")}</Text></Stack>
                    <Stack gap={0}><Text size="xs" c="dimmed">{t("updates.installation")}</Text>
                      <Text fw={600} id="update-owner">{studio ? t(`updates.owner.${studio.owner}`) : t("updates.owner.hosted")}</Text></Stack>
                  </Group>
                  {studio?.owner === "managed" && <Text size="sm">{t("updates.managed", { manager: studio.manager ?? "" })}</Text>}
                  {studio?.owner === "repair" && <Text size="sm">{t("updates.repair")}</Text>}
                  {!studio && <Text size="sm">{t("updates.unavailable")}</Text>}
                  {studio?.canInstall && status?.newer && <Text size="sm">{t("updates.explain")}</Text>}
                  <Group gap="xs">
                    <Button id="update-check-now" type="button" variant="default" disabled={!studio || busy}
                      onClick={() => void checkForUpdates()}>{t("updates.checkNow")}</Button>
                    {studio?.canInstall && status?.newer && <Button id="update-restart" type="button" disabled={busy}
                      onClick={() => void installUpdate()}>{t("updates.install")}</Button>}
                    {phase === "downloading" && <Button type="button" variant="subtle" id="update-cancel"
                      onClick={updates.cancel}>{t("common.cancel")}</Button>}
                  </Group>
                  <Group gap="xs" aria-live="polite" hidden={!busy && !error && !note}>
                    {busy && <Loader size="xs" />}
                    <Text id="update-note" size="sm" role={error ? "alert" : "status"} c={error ? "red" : undefined}>
                      {busy ? t(`updates.phase.${phase}`) : error ? t(error) : note ? t(note) : ""}
                    </Text>
                  </Group>
                  <Checkbox id="setting-update-check" disabled={busy} label={t("updates.dailyCheckSetting")}
                    description={t("updates.schedule")} />
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Stack>
      </form>
    </Modal>;
}

/** Mount the settings modal and return its open and close controls. */
export function mountSettings(): SettingsController {
  const container = byId<HTMLElement>("settings-dialog-mount");
  mountMantinePortal("settings", container, <SettingsModal controller={view} />);
  return {
    open: (group, values) => view.current?.open(group, values),
    close: () => view.current?.close(),
    isOpen: () => view.current?.isOpen() ?? false,
    ownedKey: () => owned,
  };
}
