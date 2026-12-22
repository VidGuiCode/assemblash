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
  | "editor"
  | "tabs"
  | "tree"
  | "text";

export interface Shortcut {
  id: string;
  /** The message that names the action. */
  label: MessageKey;
  bindings: ReadonlyArray<{ keys: string; scope: ShortcutScope }>;
}

export const SHORTCUTS = [
  { id: "commands", label: "commands.title", bindings: [{ keys: "Mod+K", scope: "global" }] },
  { id: "shortcuts", label: "shortcuts.title", bindings: [{ keys: "?", scope: "editor" }] },
  {
    id: "panels.toggle",
    label: "shortcuts.panelsToggle",
    bindings: [
      { keys: "Mod+.", scope: "global" },
      { keys: "Tab", scope: "canvas" },
    ],
  },
  { id: "rulers", label: "view.rulers", bindings: [{ keys: "Shift+R", scope: "editor" }] },
  {
    id: "drawer.close",
    label: "shortcuts.escape",
    bindings: [{ keys: "Escape", scope: "editor" }],
  },
  { id: "undo", label: "history.undo", bindings: [{ keys: "Mod+Z", scope: "editor" }] },
  { id: "redo", label: "history.redo", bindings: [{ keys: "Mod+Shift+Z", scope: "editor" }] },
  { id: "cut", label: "context.cut", bindings: [{ keys: "Mod+X", scope: "editor" }] },
  { id: "copy", label: "context.copy", bindings: [{ keys: "Mod+C", scope: "editor" }] },
  { id: "paste", label: "context.paste", bindings: [{ keys: "Mod+V", scope: "editor" }] },
  { id: "duplicate", label: "context.duplicate", bindings: [{ keys: "Mod+D", scope: "editor" }] },
  { id: "group", label: "context.group", bindings: [{ keys: "Mod+G", scope: "editor" }] },
  { id: "ungroup", label: "context.ungroup", bindings: [{ keys: "Mod+Shift+G", scope: "editor" }] },
  { id: "delete", label: "context.delete", bindings: [{ keys: "Delete", scope: "editor" }, { keys: "Backspace", scope: "editor" }] },
  { id: "context", label: "shortcuts.context", bindings: [{ keys: "Shift+F10", scope: "editor" }] },
  { id: "edit", label: "context.editText", bindings: [{ keys: "Enter", scope: "editor" }, { keys: "F2", scope: "editor" }] },
  { id: "pan", label: "shortcuts.pan", bindings: [{ keys: "Space", scope: "canvas" }] },
  { id: "nudge", label: "shortcuts.nudge", bindings: ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].map((keys) => ({ keys, scope: "editor" as const })) },
  { id: "nudgeLarge", label: "shortcuts.nudgeLarge", bindings: ["Left", "Right", "Up", "Down"].map((side) => ({ keys: `Shift+Arrow${side}`, scope: "editor" as const })) },
  { id: "snapOff", label: "shortcuts.snapOff", bindings: [{ keys: "Mod", scope: "canvas" }] },
  { id: "apply", label: "shortcuts.apply", bindings: [{ keys: "Mod+Enter", scope: "text" }] },
  { id: "rename", label: "context.rename", bindings: [{ keys: "F2", scope: "tree" }] },
  { id: "select", label: "shortcuts.select", bindings: [{ keys: "Space", scope: "tree" }, { keys: "Enter", scope: "tree" }] },
  { id: "select.add", label: "shortcuts.add", bindings: ["Mod+Enter", "Shift+Enter", "Mod+Space", "Shift+Space"].map((keys) => ({ keys, scope: "tree" as const })) },
  { id: "tabs.focus", label: "shortcuts.tabsFocus", bindings: ["ArrowLeft", "ArrowRight", "Home", "End"].map((keys) => ({ keys, scope: "tabs" as const })) },
  { id: "tabs.move", label: "shortcuts.tabsMove", bindings: [{ keys: "Alt+Shift+ArrowLeft", scope: "tabs" }, { keys: "Alt+Shift+ArrowRight", scope: "tabs" }] },
  { id: "tabs.close", label: "shortcuts.tabsClose", bindings: [{ keys: "Delete", scope: "tabs" }] },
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
  return press.key.toLowerCase() === (key === "Space" ? " " : key.toLowerCase())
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
  return bindingHint(shortcut?.bindings[0]?.keys ?? "");
}

export function bindingHint(keys: string): string {
  return keys.replace("Mod", applePlatform() ? "⌘" : "Ctrl")
    .replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}
