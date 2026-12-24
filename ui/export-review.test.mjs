import assert from "node:assert/strict";
import test from "node:test";
import { exportPagesFrom, samePages } from "./.test-dist/export-pages.js";
import { LONGEST_WAIT, QUIET, Repeater, reviewKey, reviewRows, rowAction, sameContent } from "./.test-dist/export-review.js";
import { setLocale } from "./.test-dist/i18n.js";
import { en } from "./.test-dist/locale-en.js";

// The language is also an attribute of the page.
globalThis.Element ??= class {};
globalThis.window ??= new EventTarget();
globalThis.document ??= { documentElement: {}, querySelectorAll: () => [] };

const page = (number, warnings = [], more = {}) => ({
  number, project: "deck", pageId: `doc_${number}`, version: 1, revision: `r${number}`, warnings, ...more,
});
const review = (pages, more = {}) => ({ pages, ...more });
const list = (...revisions) => exportPagesFrom({
  root: "doc_1", canUndo: false, canRedo: false,
  pages: revisions.map((revision, at) => ({ pageId: `doc_${at + 1}`, width: 10, height: 10, version: 1, layers: 0, ...(revision ? { revision } : {}) })),
});

test("the key has what changes an entry, and nothing else", () => {
  const key = (scale, options) => reviewKey("deck", scale, options);
  const base = key(1, { format: "pdf", pdfMode: "vector", quality: 85, pageSize: "canvas", pageIds: ["doc_1"] });
  assert.equal(base, key(1, { format: "pdf", pdfMode: "vector", quality: 10, pageSize: "a4", pageIds: ["doc_1"] }));
  assert.notEqual(base, key(2, { format: "pdf", pdfMode: "vector", pageIds: ["doc_1"] }));
  assert.notEqual(base, key(1, { format: "pdf", pdfMode: "raster", pageIds: ["doc_1"] }));
  assert.notEqual(base, key(1, { format: "pdf", pdfMode: "vector", pageIds: ["doc_2"] }));
  assert.notEqual(base, reviewKey("other", 1, { format: "pdf", pdfMode: "vector", pageIds: ["doc_1"] }));
});

test("a review is current for the revisions of the list", () => {
  const answer = review([page(1), page(2)]);
  assert.equal(sameContent(answer, "deck", list("r1", "r2")), true);
  assert.equal(sameContent(answer, "deck", list("r1", "r9")), false);
  assert.equal(sameContent(answer, "deck", list("r1", null)), true, "an older list without a revision says nothing");
  assert.equal(sameContent(review([page(1, [], { project: "other", revision: "x" })]), "deck", list("r1")), true);
});

test("a list is the same with the same pages in the same order", () => {
  const ids = (pages) => list(...pages).pages;
  assert.equal(samePages(ids(["a", "b"]), ids(["c", "d"])), true, "a new revision is no other page");
  assert.equal(samePages(ids(["a", "b"]), ids(["a", "b"]).reverse()), false);
  assert.equal(samePages(ids(["a", "b"]), ids(["a"])), false);
});

const outside = (layerId, more = {}) => ({ code: "contentOutsideMargins", layerId, layerName: layerId.toUpperCase(), message: "engine", details: { sides: ["top", "left"] }, ...more });

test("the entries keep the order of the export and their keys", () => {
  const before = reviewRows(review([page(1, [outside("a"), outside("b")]), page(2, [outside("a")])]));
  assert.deepEqual(before.map((row) => [row.page.number, row.layerId]), [[1, "a"], [1, "b"], [2, "a"]]);
  assert.equal(new Set(before.map((row) => row.key)).size, 3);
  const after = reviewRows(review([page(1, [outside("b")]), page(2, [outside("a")])]));
  assert.deepEqual(after.map((row) => row.key), before.slice(1).map((row) => row.key));
  const twice = reviewRows(review([page(1, [outside("a"), outside("a")])]));
  assert.notEqual(twice[0].key, twice[1].key);
});

test("the button of an entry", () => {
  const [layer, margins, other, refused] = reviewRows(review([
    page(1, [outside("a"), { code: "marginsLeaveNoSafeArea", message: "engine", details: {} }]),
    page(2, [outside("a")], { project: "other" }),
    page(3, [], { refusal: { code: "invalidDocument", message: "engine" } }),
  ]));
  assert.equal(rowAction(layer, "deck"), "layer");
  assert.equal(rowAction(margins, "deck"), "canvas");
  assert.equal(rowAction(other, "deck"), "other");
  assert.equal(rowAction(refused, "deck"), "page");
  assert.equal(refused.refused, true);
  const [all] = reviewRows(review([], { refusal: { code: "imageTooLarge", message: "engine" } }));
  assert.equal(rowAction(all, "deck"), null);
});

const KNOWN = [
  ["contentOutsideMargins", { sides: ["top"] }],
  ["contentInsideBleed", { sides: ["right", "bottom"] }],
  ["marginsLeaveNoSafeArea", { across: { margins: "900", canvas: "800" }, down: { margins: "800", canvas: "800" } }],
  ["textMissingGlyph", { family: "Noto Sans", character: "☃", codePoint: "U+2603" }],
  ["wordBrokenMidWord", { width: "80" }],
  ["textOverflowsBox", { needed: "120", height: "80" }],
  ["textCoveredByLayer", { coveredBy: "b", coveredByName: "Photo", percent: "60" }],
  ["assetBelowTargetResolution", { sourceWidth: "100", sourceHeight: "50", outputWidth: "200", outputHeight: "100" }],
  ["pdfVectorFallback", { effects: ["dropShadow", "svgFilter"] }],
];

test("each known warning has a full sentence in each language", () => {
  const rows = (locale) => {
    setLocale(locale);
    return reviewRows(review([page(1, KNOWN.map(([code, details]) => ({ code, layerId: "a", layerName: "Title", message: "ENGINE TEXT", details })))]));
  };
  try {
    const english = rows("en");
    for (const locale of ["en", "fr", "de"]) {
      for (const [at, row] of rows(locale).entries()) {
        assert.doesNotMatch(row.text, /ENGINE TEXT|[{}?]|undefined|null/, `${locale} ${row.code}: ${row.text}`);
        assert.equal(row.engine, null);
        if (locale !== "en") assert.notEqual(row.text, english[at].text, `${locale} ${row.code}`);
      }
    }
  } finally { setLocale("en"); }
});

test("a height is a whole number that is sufficient, and French has its space before the colon", () => {
  const height = (needed) => reviewRows(review([page(1, [{ code: "textOverflowsBox", layerId: "a", layerName: "T", message: "", details: { needed, height: "80" } }])]))[0].text;
  assert.match(height("147.888"), / 148 px/);
  assert.match(height("147.0000001"), / 147 px/);
  setLocale("fr");
  try {
    const [row] = reviewRows(review([page(1, [], { refusal: { code: "missingFont", layerId: "a", layerName: "T", message: "", details: { family: "Lora" } } })]));
    assert.match(row.text, /^« T » : La police Lora/);
  } finally { setLocale("en"); }
});

test("an unknown warning shows the text of the engine, and missing values do not break", () => {
  const [unknown, empty] = reviewRows(review([page(1, [
    { code: "fromTheFuture", message: "The engine says so." },
    { code: "textCoveredByLayer", layerId: "a", message: "engine", details: null },
  ])]));
  assert.equal(unknown.text, "The engine says so.");
  assert.match(empty.text, /A layer without a name/);
});

test("page refusals say what to do, with the engine text where it helps", () => {
  const row = (refusal) => reviewRows(review([page(1, [], { refusal: { message: "ENGINE", ...refusal } })]))[0];
  assert.match(row({ code: "missingFont", layerId: "a", layerName: "Title", details: { family: "Lora", weight: 700, style: "italic" } }).text, /“Title”: The font Lora 700 Italic/);
  assert.equal(row({ code: "missingTextGlyph" }).engine, "ENGINE");
  assert.equal(row({ code: "somethingNew" }).engine, "ENGINE");
  assert.equal(row({ code: "somethingNew" }).text, en["review.pageFails"]);
});

/** A clock that moves only by hand. */
function handClock() {
  let time = 0, next = 1;
  const timers = new Map();
  return {
    now: () => time,
    start: (run, wait) => { timers.set(next, { at: time + wait, run }); return next++; },
    stop: (timer) => timers.delete(timer),
    async go(ms) {
      const end = time + ms;
      for (;;) {
        const due = [...timers].filter(([, one]) => one.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!due) break;
        timers.delete(due[0]);
        time = Math.max(time, due[1].at);
        due[1].run();
        for (let at = 0; at < 10; at += 1) await null;
      }
      time = end;
      for (let at = 0; at < 10; at += 1) await null;
    },
  };
}
/** A job that takes `length` milliseconds. `starts` has the moments. */
function job(clock, length) {
  const starts = [];
  let running = 0, most = 0;
  return {
    starts, most: () => most,
    run: async () => {
      starts.push(clock.now());
      most = Math.max(most, ++running);
      if (length) await new Promise((go) => clock.start(go, length));
      running -= 1;
    },
  };
}

test("the person does not wait, a hint waits for quiet", async () => {
  const clock = handClock(), work = job(clock, 0), one = new Repeater(work.run, clock);
  one.now();
  await clock.go(0);
  assert.deepEqual(work.starts, [0]);
  one.hint();
  await clock.go(300);
  one.hint();
  await clock.go(QUIET - 1);
  assert.equal(work.starts.length, 1);
  await clock.go(1);
  assert.deepEqual(work.starts, [0, 300 + QUIET]);
});

test("hints without an end start a job after the longest wait", async () => {
  const clock = handClock(), work = job(clock, 0), one = new Repeater(work.run, clock);
  for (let at = 0; at < 30000; at += 300) { one.hint(); await clock.go(300); }
  await clock.go(QUIET);
  assert.equal(work.starts[0], LONGEST_WAIT);
  assert.ok(work.starts.length >= 8 && work.starts.length <= 11, String(work.starts));
});

test("one job at a time, and a pause as long as the job", async () => {
  const clock = handClock(), work = job(clock, 4000), one = new Repeater(work.run, clock);
  one.now();
  await clock.go(100);
  one.hint();
  one.hint();
  await clock.go(20000);
  assert.deepEqual(work.starts, [0, 8000], "a hint in the job: 4 s of work, then 4 s of pause");
  one.now();
  await clock.go(100);
  one.now();
  one.now();
  await clock.go(4000);
  assert.equal(work.starts.length, 4, "presses in the job give one job, directly after it");
  assert.equal(work.starts[3], work.starts[2] + 4000);
  assert.equal(work.most(), 1);
});

test("a hint does not delay the person, and cancel forgets", async () => {
  const clock = handClock(), work = job(clock, 100), one = new Repeater(work.run, clock);
  one.hint();
  one.now();
  await clock.go(0);
  assert.deepEqual(work.starts, [0]);
  one.now();
  one.hint();
  await clock.go(100);
  assert.deepEqual(work.starts, [0, 100], "the hint did not move the press");
  await clock.go(1000);
  one.hint();
  one.cancel();
  await clock.go(10000);
  assert.equal(work.starts.length, 2);
});

test("a job that fails does not stop the next one", async () => {
  const clock = handClock();
  let runs = 0;
  const one = new Repeater(async () => { runs += 1; throw new Error("no"); }, clock);
  one.now();
  await clock.go(0);
  one.now();
  await clock.go(0);
  assert.equal(runs, 2);
});
