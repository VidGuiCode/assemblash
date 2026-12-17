import test from "node:test";
import assert from "node:assert/strict";
import { documentSwatches, recentSwatches } from "./.test-dist/swatches.js";

test("document swatches include paints in groups, presets, runs, shadows and gradients only", () => {
  const colors = documentSwatches({
    canvas: { background: "#ABCDEF" },
    layers: [{ type: "group", children: [
      { type: "text", text: "#556677", color: "#abcdefff", runs: [null, { color: "#abcd1200" }] },
      { type: "shape", fill: { kind: "linear", stops: [{ color: "#123456" }, { color: "#abcdef" }] },
        stroke: { color: "#aaaaaa" }, effects: [{ type: "dropShadow", color: "#12345612" }] },
    ] }],
    presets: [{ properties: { fill: "#101010" } }],
  });
  assert.deepEqual(colors, ["#abcdef", "#abcd1200", "#123456", "#aaaaaa", "#12345612", "#101010"]);
});

test("recent paints move to the front, reject invalid values and stay bounded", () => {
  let colors = [];
  for (let i = 0; i < 10; i++) colors = recentSwatches(colors, `#00000${i}`);
  colors = recentSwatches(colors, "#000004FF");
  assert.equal(colors.length, 8);
  assert.deepEqual(colors.slice(0, 2), ["#000004", "#000009"]);
  assert.deepEqual(recentSwatches(colors, "pink"), colors);
});
