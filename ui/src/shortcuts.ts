/**
 * The shortcut table of the editor.
 *
 * Each new shortcut has one row here. The key handler reads the rows, and a
 * shortcut list reads the same rows, so the two always agree.
 *
 * A binding is a list of key names with `+` between them. `Mod` is the
 * Control key, or the Command key on macOS. The last name is the value of
 * `KeyboardEvent.key`.
 */

import type { MessageKey } from "./i18n.js";

/** Where a shortcut applies. */
export type ShortcutScope =
  /** Everywhere, also while a field has the keyboard. */
  | "global"
  /** Only while the canvas has the keyboard and no text is edited. */
  | "canvas"
  /** Everywhere except in a field. */
  | "editor";

export interface Shortcut {
  id: string;
  /** The message that names the action. */
  label: MessageKey;
  bindings: ReadonlyArray<{ keys: string; scope: ShortcutScope }>;
}

export const SHORTCUTS = [
  {
    id: "panels.toggle",
    label: "shortcuts.panelsToggle",
    bindings: [
      { keys: "Mod+.", scope: "global" },
      { keys: "Tab", scope: "canvas" },
    ],
  },
  {
    id: "drawer.close",
    label: "shortcuts.drawerClose",
    bindings: [{ keys: "Escape", scope: "editor" }],
  },
] as const satisfies readonly Shortcut[];

export type ShortcutId = (typeof SHORTCUTS)[number]["id"];

/** The parts of a keyboard event that a binding is compared with. */
export interface KeyPress {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  shiftKey: boolean;
}

const MODIFIERS = new Set(["Mod", "Alt", "Shift"]);

/**
 * Whether a key press is exactly this binding: no modifier more, none less.
 *
 * Shift is not compared for a punctuation key when the binding names no
 * Shift. Some keyboards need Shift to type the character: on a French or
 * Belgian AZERTY keyboard, `.` is Shift and `;`.
 */
export function matchesKeys(keys: string, press: KeyPress): boolean {
  const names = keys.split("+");
  const key = names[names.length - 1] ?? "";
  const wanted = new Set(names.slice(0, -1).filter((name) => MODIFIERS.has(name)));
  const punctuation = key.length === 1 && !/[\p{L}\p{N}\s]/u.test(key);
  return press.key.toLowerCase() === key.toLowerCase()
    && (press.ctrlKey || press.metaKey) === wanted.has("Mod")
    && press.altKey === wanted.has("Alt")
    && (press.shiftKey === wanted.has("Shift") || (punctuation && !wanted.has("Shift")));
}

/** The scopes in which a key press starts this shortcut. An empty list means none. */
export function shortcutScopes(id: ShortcutId, press: KeyPress): ShortcutScope[] {
  const shortcut = SHORTCUTS.find((one) => one.id === id);
  if (!shortcut) return [];
  return shortcut.bindings.filter((binding) => matchesKeys(binding.keys, press)).map((binding) => binding.scope);
}

function applePlatform(): boolean {
  return typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
}

/** The first binding of a shortcut as text for a tooltip, for example `Ctrl+.`. */
export function shortcutHint(id: ShortcutId): string {
  const shortcut = SHORTCUTS.find((one) => one.id === id);
  const keys = shortcut?.bindings[0]?.keys ?? "";
  return keys.replace("Mod", applePlatform() ? "⌘" : "Ctrl");
}
