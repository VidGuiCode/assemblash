import test from "node:test";
import assert from "node:assert/strict";
import { commandIndex, searchCommands } from "./.test-dist/command-search.js";

test("the palette ranks labels before keywords, strips accents and keeps equal matches in order", () => {
  const index = commandIndex([
    { group: "Projects", label: "Other", keywords: "résumé" },
    { group: "Actions", label: "Resume export" },
    { group: "Projects", label: "RÉSUMÉ" },
    { group: "Layers", label: "Résumé" },
    { group: "Layers", label: "Team Résumé" },
  ]);
  const labels = (query, limit) => searchCommands(index, query, limit).map((item) => item.label);
  assert.deepEqual(labels("resume"), ["RÉSUMÉ", "Résumé", "Resume export", "Team Résumé", "Other"]);
  assert.deepEqual(labels("lyrs rsm"), ["Résumé", "Team Résumé"]);
  assert.deepEqual(labels("   ", 1), ["Other"]);
  assert.deepEqual(labels("xyz"), []);
});

test("a matching layer beyond the visible result limit is searchable", () => {
  const index = commandIndex(Array.from({ length: 3000 }, (_, i) => ({ group: "Layers", label: `Heading ${i}` })));
  assert.equal(searchCommands(index, "heading").length, 60);
  assert.equal(searchCommands(index, "hdg 2999")[0].label, "Heading 2999");
});
