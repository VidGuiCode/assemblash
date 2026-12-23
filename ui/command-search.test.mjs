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

test("common words find their command first, in each language", async () => {
  // [label, search words, group] as the palette has them.
  const commands = (words, keys) => keys.map(([key, extra = ""]) => ({ key, label: words[key], group: words["view.menu"], keywords: extra }));
  for (const [language, wanted] of Object.entries({
    en: { export: "export.openButton", undo: "history.undo", redo: "history.redo", layer: "layers.tab", grid: "view.grid", home: "home.button" },
    fr: { exporter: "export.openButton", annuler: "history.undo", "rétablir": "history.redo", calque: "layers.tab", grille: "view.grid", accueil: "home.button" },
    de: { exportieren: "export.openButton", "rückgängig": "history.undo", wiederholen: "history.redo", ebene: "layers.tab", raster: "view.grid", spalten: "layouts.open", start: "home.button" },
  })) {
    const words = Object.values(await import(`./.test-dist/locale-${language}.js`)).find((one) => one["layouts.open"]);
    const guides = `guide ${words["guides.section"]}`;
    const index = commandIndex(commands(words, [["home.button"], ["export.openButton"], ["projects.reloadButton"], ["history.undo"], ["history.redo"], ["shortcuts.panelsToggle"],
      ["editor.canvasSizeBackground", guides], ["guides.add", guides], ["layouts.open", `${guides} grid columns layout ${words["layouts.words"]}`],
      ["view.grid"], ["view.rulers"], ["view.guides", guides], ["view.snap"], ["properties.tab"], ["layers.tab"], ["history.tab"], ["activity.tab"], ["settings.openButton"], ["fonts.openTools"]]));
    for (const [word, key] of Object.entries(wanted)) assert.equal(searchCommands(index, word)[0]?.key, key, `${language}: ${word}`);
    for (const word of ["grid", ...{ en: ["columns"], fr: ["grille", "colonnes"], de: ["raster", "spalten"] }[language]]) {
      assert.ok(searchCommands(index, word, 2).some(({ key }) => key === "layouts.open"), `${language}: ${word} and the layout guides`);
    }
  }
});
