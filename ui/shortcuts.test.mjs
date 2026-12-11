import test from "node:test";
import assert from "node:assert/strict";

import { SHORTCUTS, matchesKeys, shortcutHint, shortcutScopes } from "./.test-dist/shortcuts.js";

const press = (key, modifiers = {}) => ({ key, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...modifiers });

test("a binding matches only its exact modifiers", () => {
  assert.equal(matchesKeys("Mod+.", press(".", { ctrlKey: true })), true);
  assert.equal(matchesKeys("Mod+.", press(".", { metaKey: true })), true);
  assert.equal(matchesKeys("Mod+.", press(".")), false);
  assert.equal(matchesKeys("Mod+.", press(".", { ctrlKey: true, shiftKey: true })), false);
  assert.equal(matchesKeys("Tab", press("Tab")), true);
  assert.equal(matchesKeys("Tab", press("Tab", { shiftKey: true })), false);
  assert.equal(matchesKeys("Tab", press("Tab", { ctrlKey: true })), false);
});

test("the panel shortcut applies everywhere with the modifier and on the canvas with Tab", () => {
  assert.deepEqual(shortcutScopes("panels.toggle", press(".", { ctrlKey: true })), ["global"]);
  assert.deepEqual(shortcutScopes("panels.toggle", press("Tab")), ["canvas"]);
  assert.deepEqual(shortcutScopes("panels.toggle", press("Tab", { shiftKey: true })), []);
  assert.deepEqual(shortcutScopes("drawer.close", press("Escape")), ["editor"]);
  assert.match(shortcutHint("panels.toggle"), /^(Ctrl|⌘)\+\.$/);
});

test("each binding is in the table one time", () => {
  const seen = new Set();
  for (const shortcut of SHORTCUTS) {
    for (const binding of shortcut.bindings) {
      const key = `${binding.scope}:${binding.keys}`;
      assert.equal(seen.has(key), false, `${key} has two shortcuts`);
      seen.add(key);
    }
  }
  assert.equal(new Set(SHORTCUTS.map((shortcut) => shortcut.id)).size, SHORTCUTS.length);
});
