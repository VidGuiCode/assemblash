import test from "node:test";
import assert from "node:assert/strict";

import {
  canvasOperation, canvasWithSent, changeBackground, changeField, draftIsEmpty, emptyDraft, fieldProblem, fieldText, mergeDrafts, namesItsChanges, noSafeArea,
  overtakenFields, pruneDraft, readDraft, sidesLinked,
} from "./.test-dist/canvas-draft.js";

const all = (value) => ({ top: value, right: value, bottom: value, left: value });
const CANVAS = { width: 1000, height: 800, background: "#ffffff" };
const typed = (canvas, texts) => {
  const draft = emptyDraft();
  for (const [field, text] of Object.entries(texts)) changeField(draft, canvas, field, text, false);
  return draft;
};
const four = (name, text) => Object.fromEntries(["top", "right", "bottom", "left"].map((side) => [`${name}.${side}`, text]));

test("an edit has the changed fields only, on top of the present document", () => {
  const draft = typed(CANVAS, four("margins", "21"));
  // Another client sets the bleed, the size and the background after that.
  const now = { width: 900, height: 700, background: "#112233", bleed: all(9) };
  assert.deepEqual(canvasOperation(draft, now), { op: "updateCanvas", margins: all(21) });
  assert.equal(fieldText(draft, now, "width"), "900");
  assert.equal(fieldText(draft, now, "bleed.top"), "9");
  assert.deepEqual(canvasOperation(typed(CANVAS, { width: "500" }), now), { op: "updateCanvas", width: 500, anchor: "top-left" });
  const paint = emptyDraft();
  changeBackground(paint, CANVAS, "#000000", false);
  assert.deepEqual(canvasOperation(paint, now), { op: "updateCanvas", background: "#000000" });
  changeBackground(paint, CANVAS, "#000000", true);
  assert.deepEqual(canvasOperation(paint, now), { op: "updateCanvas", background: null });
  changeBackground(paint, CANVAS, "#ffffff", false);
  assert.ok(draftIsEmpty(paint));
});

test("a side that did not change comes from the document, with later fields", () => {
  const stored = { ...CANVAS, margins: { ...all(5), gutter: 3 } };
  const draft = typed(stored, { "margins.left": "8" });
  assert.deepEqual(canvasOperation(draft, stored).margins, { ...all(5), left: 8, gutter: 3 });
  assert.deepEqual(canvasOperation(draft, { ...CANVAS, margins: all(6) }).margins, { ...all(6), left: 8 });
  assert.deepEqual(canvasOperation(draft, CANVAS).margins, { ...all(0), left: 8 });
});

test("omitted keeps, null clears: only four empty fields send null", () => {
  const stored = { ...CANVAS, margins: all(5), bleed: all(9) };
  assert.equal("bleed" in canvasOperation(typed(stored, { "margins.top": "6" }), stored), false);
  assert.deepEqual(canvasOperation(typed(stored, four("bleed", "")), stored), { op: "updateCanvas", bleed: null });
  const zeros = { ...CANVAS, bleed: { ...all(0), left: 5 } };
  assert.equal(canvasOperation(typed(zeros, four("bleed", "")), zeros).bleed, null);
});

test("text that is no number stays a problem of its own field", () => {
  const stored = { ...CANVAS, margins: all(21) };
  const draft = emptyDraft();
  changeField(draft, stored, "margins.top", "", true);
  const back = readDraft(JSON.parse(JSON.stringify(draft)), stored);
  assert.equal(fieldProblem(back, stored, "margins.top"), "inset");
  assert.equal(fieldProblem(back, stored, "margins.left"), null);
  assert.equal(sidesLinked(back, stored, "margins"), true);
  changeField(back, stored, "margins.top", "21.0", false);
  assert.ok(draftIsEmpty(back));
  for (const [field, text, problem] of [["width", "", "dimension"], ["height", "0", "dimension"], ["bleed.left", "-1", "inset"], ["margins.left", "0", null], ["margins.left", "", "side"]]) {
    assert.equal(fieldProblem(typed(stored, { [field]: text }), stored, field), problem, `${field} ${text}`);
  }
  // A stored value that is wrong already does not block another edit.
  const old = { ...CANVAS, margins: { ...all(0), left: -4 } };
  assert.equal(fieldProblem(typed(old, { width: "50" }), old, "margins.left"), null);
});

test("an empty side beside a filled one blocks, four empty sides do not", () => {
  const sides = ["top", "right", "bottom", "left"];
  const problems = (draft, canvas) => sides.map((side) => fieldProblem(draft, canvas, `margins.${side}`));
  assert.deepEqual(problems(typed(CANVAS, { "margins.left": "8" }), CANVAS), ["side", "side", "side", null]);
  assert.deepEqual(problems(emptyDraft(), CANVAS), [null, null, null, null]);
  const stored = { ...CANVAS, margins: all(5) };
  assert.deepEqual(problems(typed(stored, { "margins.top": "" }), stored), ["side", null, null, null]);
  assert.deepEqual(problems(typed(stored, four("margins", "")), stored), [null, null, null, null]);
  const bad = typed(stored, four("margins", ""));
  changeField(bad, stored, "margins.top", "", true);
  assert.deepEqual(problems(bad, stored), ["inset", "side", "side", "side"]);
});

test("margins that leave no safe area are found before a request", () => {
  const stored = { ...CANVAS, margins: { ...all(0), left: 300, right: 300 } };
  assert.equal(noSafeArea(emptyDraft(), stored), null);
  assert.deepEqual(noSafeArea(typed(stored, { "margins.left": "700" }), stored), { axis: "width", total: 1000, size: 1000 });
  assert.equal(noSafeArea(typed(stored, { "margins.left": "699.9" }), stored), null);
  assert.deepEqual(noSafeArea(typed(stored, { width: "600" }), stored), { axis: "width", total: 600, size: 600 });
  assert.equal(noSafeArea(typed(stored, { width: "500", ...four("margins", "") }), stored), null);
  assert.deepEqual(noSafeArea(typed(stored, { "margins.top": "800" }), stored), { axis: "height", total: 800, size: 800 });
  // The engine checks neither a new background nor a new bleed against stored margins.
  assert.equal(noSafeArea(typed({ ...stored, width: 10 }, { "bleed.top": "1" }), { ...stored, width: 10 }), null);
});

test("a changed field that another client changed too is named", () => {
  const draft = typed(CANVAS, { width: "500", "margins.top": "4" });
  changeBackground(draft, CANVAS, "#000000", false);
  assert.deepEqual(overtakenFields(draft, { ...CANVAS, height: 1 }), []);
  const now = { ...CANVAS, width: 700, background: "#00ff00" };
  assert.deepEqual(overtakenFields(draft, now), ["width", "background"]);
  changeField(draft, now, "width", "501", false);
  assert.deepEqual(overtakenFields(draft, now), ["width", "background"], "more typing keeps the note");
  // The other client chose the same value: nothing is left to apply.
  pruneDraft(draft, { ...CANVAS, width: 501, background: "#000000", margins: { ...all(0), top: 4 } });
  assert.ok(draftIsEmpty(draft));
});

test("a refused draft joins later changes, and a draft with all values is not used", () => {
  const merged = mergeDrafts(typed(CANVAS, { width: "1", height: "2" }), typed(CANVAS, { height: "3" }));
  assert.deepEqual([merged.texts.width.text, merged.texts.height.text], ["1", "3"]);
  assert.equal(namesItsChanges({ width: "317", height: "800", anchor: "center", transparent: false, background: "#ffffff" }), false);
  assert.equal(namesItsChanges(merged), true);
  for (const wrong of [null, undefined, "x", { texts: null }]) assert.equal(namesItsChanges(wrong), false);
  assert.equal(draftIsEmpty({ texts: {}, badColor: "#12" }), false, "text that is no colour must block Apply");
});

test("the form compares with the values that Studio already sent", () => {
  const sent = typed(CANVAS, { width: "500", ...four("margins", "10") });
  changeBackground(sent, CANVAS, "#000000", false);
  const now = canvasWithSent(CANVAS, [sent, typed(CANVAS, { "margins.top": "20" })]);
  assert.deepEqual([now.width, now.height, now.background], [500, 800, "#000000"]);
  assert.equal(fieldText(emptyDraft(), now, "margins.top"), "20");
  assert.equal(fieldText(emptyDraft(), now, "margins.left"), "10");
  // The stored width again is a change now. The sent width is none.
  assert.equal(draftIsEmpty(typed(now, { width: "1000" })), false);
  const same = typed(now, { width: "500" });
  pruneDraft(same, now);
  assert.ok(draftIsEmpty(same));
  assert.equal(canvasWithSent(CANVAS, []), CANVAS);
});
