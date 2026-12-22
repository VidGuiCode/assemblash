import test from "node:test";
import assert from "node:assert/strict";

import {
  gridLines, gridSpan, rulerLines, rulerScale, safeMargins, sameSides, shownBleed, sidesChanged, sideTexts, typedSides,
} from "./.test-dist/measure.js";

test("the ruler steps are whole canvas pixels with room for the numbers", () => {
  assert.deepEqual(rulerScale(1), { major: 100, minor: 10 });
  assert.deepEqual(rulerScale(8), { major: 10, minor: 1 });
  assert.deepEqual(rulerScale(0.1), { major: 1000, minor: 100 });
  for (let zoom = 0.1; zoom <= 8; zoom *= 1.07) {
    const { major, minor } = rulerScale(zoom);
    assert.ok(Number.isInteger(major) && Number.isInteger(minor) && major % minor === 0, `${zoom}: ${major} ${minor}`);
    assert.ok(major * zoom >= 56 && major * zoom < 56 * 2.6, `${zoom}: ${major * zoom} px between two numbers`);
    assert.ok(minor * zoom >= 5, `${zoom}: ${minor * zoom} px between two lines`);
    assert.match(String(major), /^[125]0*$/);
  }
  for (const bad of [0, -1, Number.NaN, Infinity]) assert.deepEqual(rulerScale(bad), { major: 100, minor: 10 });
});

test("zero stays at the trim origin through zoom and pan", () => {
  for (const scale of [0.1, 0.4567, 1, 1.25, 8]) {
    for (const origin of [300, 0, 12.8]) {
      const zero = rulerLines(origin, 900, scale).find((line) => line.value === 0);
      assert.equal(zero.at, origin);
      assert.equal(zero.major, true);
    }
  }
});

test("the lines cover the ruler when the page starts before it or after it", () => {
  // The page went 5000 px to the left: the ruler starts at canvas pixel 625.
  const lines = rulerLines(-5000, 800, 8);
  assert.ok(lines.filter((line) => line.at >= 0).every((line) => line.value >= 625 && line.value <= 725));
  assert.equal(lines.find((line) => line.value === 630).at, 40);
  assert.ok(lines.length < 200);
  // The page starts after the end: only negative positions.
  const before = rulerLines(1000, 800, 1);
  assert.ok(before.every((line) => line.value < 0) && before.length > 50);
  assert.equal(Object.is(rulerLines(0, 100, 1)[0].value, -0), false);
  assert.deepEqual(rulerLines(0, 0, 1), []);
  assert.deepEqual(rulerLines(Number.NaN, 100, 1), []);
});

test("the grid has the ruler steps inside the page", () => {
  assert.deepEqual(gridLines({ from: 0, to: 350 }, 350, 100), [100, 200, 300]);
  assert.deepEqual(gridLines({ from: 0, to: 300 }, 300, 100), [100, 200]);
  assert.deepEqual(gridLines({ from: 150, to: 400 }, 900, 100), [200, 300, 400]);
  assert.deepEqual(gridLines({ from: 0, to: 80 }, 80, 100), []);
  assert.deepEqual(gridLines({ from: 0, to: 80 }, 80, 0), []);
});

test("the grid covers the view and never a layer much larger than the view", () => {
  // The whole page is in the view.
  assert.deepEqual(gridSpan(100, 1000, 0.5, 1200, null), { from: 0, to: 1200 });
  // 800 %: the view shows 100 canvas pixels from 500, and gets 50 at each end.
  const near = gridSpan(-4000, 800, 8, 5000, null);
  assert.deepEqual(near, { from: 450, to: 650 });
  // A short pan keeps the part. A long pan and a page out of view do not.
  assert.equal(gridSpan(-4300, 800, 8, 5000, near), near);
  assert.deepEqual(gridSpan(-4500, 800, 8, 5000, near), { from: 512, to: 713 });
  assert.equal(gridSpan(900, 800, 8, 5000, near), null);
  for (let zoom = 0.1, kept = null; zoom <= 8; zoom *= 1.1) {
    kept = gridSpan(-1000 * zoom, 800, zoom, 1e6, kept);
    assert.ok(kept.from <= 1000 && kept.to >= 1000 + 800 / zoom, `${zoom}: covers the view`);
    assert.ok((kept.to - kept.from) * zoom <= 3 * 800, `${zoom}: ${(kept.to - kept.from) * zoom} px`);
  }
  assert.equal(gridSpan(0, 800, 0, 100, null), null);
});

test("only margins that leave a safe area have lines", () => {
  const page = { width: 100, height: 200 };
  assert.deepEqual(safeMargins({ ...page, margins: { top: 1, right: 2, bottom: 3, left: 4 } }), { top: 1, right: 2, bottom: 3, left: 4 });
  assert.deepEqual(safeMargins({ ...page, margins: { left: 4 } }), { top: 0, right: 0, bottom: 0, left: 4 });
  for (const margins of [null, undefined, { top: 0, right: 0, bottom: 0, left: 0 }, { left: 50, right: 50 }, { top: 150, bottom: 60 }, { left: -1, top: 5 }]) {
    assert.equal(safeMargins({ ...page, margins }), null, JSON.stringify(margins));
  }
  assert.deepEqual(shownBleed({ bleed: { top: 9 } }), { top: 9, right: 0, bottom: 0, left: 0 });
  assert.equal(shownBleed({ bleed: { top: 0, right: 0, bottom: 0, left: 0 } }), null);
  assert.equal(shownBleed({}), null);
});

test("four fields give distances, or clear them", () => {
  const stored = { top: 1.5, right: 0, bottom: 3, left: 4 };
  assert.deepEqual(typedSides(sideTexts(stored)), stored);
  assert.equal(sidesChanged(stored, typedSides(sideTexts(stored))), false);
  const empty = { top: "", right: "", bottom: " ", left: "" };
  assert.deepEqual(sideTexts(null), { top: "", right: "", bottom: "", left: "" });
  assert.equal(typedSides(empty), null);
  assert.equal(sidesChanged(null, null), false);
  assert.equal(sidesChanged(stored, null), true);
  assert.equal(sidesChanged(null, { top: 0, right: 0, bottom: 0, left: 0 }), true);
  assert.deepEqual(typedSides({ ...empty, left: "12.25" }), { top: 0, right: 0, bottom: 0, left: 12.25 });
  assert.equal(sidesChanged({ left: 12.25 }, typedSides({ ...empty, left: "12.25" })), false);
  assert.equal(sameSides(empty), true);
  assert.equal(sameSides(sideTexts(stored)), false);
});
