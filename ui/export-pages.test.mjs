import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  batchName,
  choiceAfterRead, choiceAtOpening,
  chosenPages,
  effectiveScope,
  exportPagesFrom,
  formatRange,
  keepSelection,
  mixedSizes,
  numbersOf,
  pageFieldsFor,
  parseRange,
  plannedFiles,
  scaleFor,
  sizeAt,
} from "./.test-dist/export-pages.js";
import { crc32, zipOf, zipSize } from "./.test-dist/zip.js";
import { en } from "./.test-dist/locale-en.js";
import { fr } from "./.test-dist/locale-fr.js";
import { de } from "./.test-dist/locale-de.js";
import { refusalMessage } from "./.test-dist/refusals.js";

const summary = (pageId, extra = {}) => ({ pageId, width: 595, height: 842, version: 1, layers: 1, ...extra });
const three = exportPagesFrom({
  root: "doc_a", canUndo: false, canRedo: false,
  pages: [summary("doc_a"), summary("doc_b", { bleed: true }), summary("doc_c", { width: 842, height: 595 })],
});
const numbers = (text, count = 5) => {
  const result = parseRange(text, count);
  return result.ok ? result.numbers : `${result.problem.kind}:${result.problem.value}`;
};

test("a page range has the rules of the engine", () => {
  assert.deepEqual(numbers("1"), [1]);
  assert.deepEqual(numbers("2-4"), [2, 3, 4]);
  assert.deepEqual(numbers("5,1,1-2"), [1, 2, 5], "document order, each page one time");
  assert.deepEqual(numbers(" 1 - 2 , 4 "), [1, 2, 4]);
  assert.equal(numbers(""), "empty:");
  assert.equal(numbers("  "), "empty:");
  assert.equal(numbers("0"), "notANumber:0");
  assert.equal(numbers("1,"), "notANumber:");
  assert.equal(numbers("a"), "notANumber:a");
  assert.equal(numbers("-1"), "notANumber:-1");
  assert.equal(numbers("1.5"), "notANumber:1.5");
  assert.equal(numbers("1-2-3"), "notANumber:1-2-3");
  assert.equal(numbers("3-1"), "reversed:3-1");
  assert.equal(numbers("6"), "outOfRange:6");
  // A very large number is refused before a list of its size is made.
  assert.equal(numbers("1-999999999999"), "outOfRange:999999999999");
});

test("a selection and its text say the same", () => {
  assert.equal(formatRange([5, 1, 2, 3]), "1-3,5");
  assert.equal(formatRange([2, 1]), "1-2");
  assert.equal(formatRange([]), "");
  for (const text of ["1", "1-3", "1,3,5", "2-3,5"]) assert.equal(formatRange(numbers(text)), text);
});

test("a PDF starts with all pages and an image with the current page", () => {
  assert.equal(effectiveScope("auto", true, false), "all");
  assert.equal(effectiveScope("auto", false, false), "this");
  assert.equal(effectiveScope("selected", true, false), "selected");
  assert.equal(effectiveScope("selected", false, false), "selected", "a choice stays when the format changes");
  assert.equal(effectiveScope("set", true, true), "set");
  assert.equal(effectiveScope("set", false, true), "this", "an image cannot hold a page set");
  assert.equal(effectiveScope("set", true, false), "all");
});

test("the pages of a choice are in document order", () => {
  const ids = (scope, current, selected = []) => chosenPages(three.pages, scope, current, new Set(selected)).map((page) => page.id);
  assert.deepEqual(ids("this", "doc_b"), ["doc_b"]);
  assert.deepEqual(ids("this", "doc_gone"), []);
  assert.deepEqual(ids("selected", "doc_b", ["doc_c", "doc_a"]), ["doc_a", "doc_c"]);
  assert.deepEqual(ids("all", "doc_b"), ["doc_a", "doc_b", "doc_c"]);
});

test("a changed page list keeps the pages, not their numbers", () => {
  const next = exportPagesFrom({ root: "doc_a", canUndo: true, canRedo: false, pages: [summary("doc_c"), summary("doc_a")] });
  const kept = keepSelection(next.pages, new Set(["doc_a", "doc_b"]));
  assert.deepEqual([...kept], ["doc_a"]);
  assert.deepEqual(numbersOf(next.pages, kept), [2]);
});

test("a request names its pages and the list of the choice", () => {
  const expectedPages = ["doc_a", "doc_b", "doc_c"];
  const two = chosenPages(three.pages, "selected", null, new Set(["doc_a", "doc_c"]));
  assert.deepEqual(pageFieldsFor(three, two, true), { pageIds: ["doc_a", "doc_c"], expectedPages });
  assert.deepEqual(pageFieldsFor(three, two, false), { pageIds: ["doc_a", "doc_c"], expectedPages, separateFiles: true });
  assert.deepEqual(pageFieldsFor(three, two.slice(0, 1), false), { pageIds: ["doc_a"], expectedPages });
  const one = exportPagesFrom({ root: "doc_a", canUndo: false, canRedo: false, pages: [summary("doc_a")] });
  assert.equal(one.named, false);
  assert.deepEqual(pageFieldsFor(one, one.pages, true), { expectedPages: ["doc_a"] });
  // The only page is not the page in `document.json`: it must be named.
  const moved = exportPagesFrom({ root: "doc_a", canUndo: false, canRedo: false, pages: [summary("doc_b")] });
  assert.deepEqual(pageFieldsFor(moved, moved.pages, false), { pageIds: ["doc_b"], expectedPages: ["doc_b"] });
  assert.equal(exportPagesFrom(null), null);
});

test("sizes use the largest page of the choice", () => {
  assert.equal(scaleFor(three.pages, null), 1);
  assert.equal(scaleFor([{ width: 100, height: 50 }, { width: 200, height: 400 }], 800), 2);
  assert.deepEqual(sizeAt({ width: 595, height: 842 }, 2), { width: 1190, height: 1684 });
  assert.equal(mixedSizes(three.pages), true);
  assert.equal(mixedSizes(three.pages.slice(0, 2)), false);
  assert.equal(mixedSizes([]), false);
  assert.deepEqual(three.pages.map((page) => page.bleed), [false, true, false]);
});

test("numbered files have the numbers of the project and room in the name", () => {
  assert.deepEqual(plannedFiles("card", [three.pages[0], three.pages[2]], "png"), ["card-1.png", "card-3.png"]);
  const page = (number) => ({ ...three.pages[0], number });
  assert.deepEqual(plannedFiles("card", [page(2), page(10)], "jpg"), ["card-02.jpg", "card-10.jpg"]);
  const long = "n".repeat(60);
  assert.equal(batchName(long, [page(2), page(100)]).length, 56);
  assert.equal(plannedFiles(long, [page(100)], "png")[0].length, 60 + ".png".length);
});

test("the ZIP holds the files as they are, and the same files give the same ZIP", async () => {
  assert.equal(crc32(new TextEncoder().encode("123456789")), 0xcbf43926);
  const entries = [
    { name: "card-1.png", data: new Blob([Uint8Array.from({ length: 70000 }, (_, index) => index % 251)]) },
    { name: "card-3.png", data: new Blob(["third"]) },
    { name: "empty.png", data: new Blob([]) },
  ];
  const zip = Buffer.from(await (await zipOf(entries)).arrayBuffer());
  assert.equal(zip.length, zipSize(entries));
  assert.deepEqual(Buffer.from(await (await zipOf(entries)).arrayBuffer()), zip);
  // Another program reads it: this checks each header and each checksum.
  const directory = mkdtempSync(join(tmpdir(), "assemblash-zip-"));
  try {
    const file = join(directory, "pages.zip");
    writeFileSync(file, zip);
    const read = JSON.parse(execFileSync("python3", ["-I", "-c", [
      "import json,sys,zipfile",
      "z=zipfile.ZipFile(sys.argv[1])",
      "print(json.dumps([z.testzip(),[[i.filename,i.file_size] for i in z.infolist()],z.read('card-3.png').decode()]))",
    ].join("\n"), file], { encoding: "utf8" }));
    assert.deepEqual(read, [null, [["card-1.png", 70000], ["card-3.png", 5], ["empty.png", 0]], "third"]);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
  await assert.rejects(zipOf([{ name: "a.png", data: { size: 0xffffffff } }]), RangeError);
});

test("each refusal of an export selection has a text, and no text has a hole", () => {
  for (const code of ["separateFilesNeedImage", "pageListChanged", "noSuchPage", "pagesNeedPdf", "invalidPageSelection",
    "exportPixelLimitExceeded", "pdfPixelLimitExceeded", "exportReplaced", "exportOutsideProject",
    "exportOverProjectFile", "exportOverSpecialFile", "pageDocumentMismatch"]) {
    assert.ok(refusalMessage({ code, details: null }), code);
  }
  assert.match(refusalMessage({ code: "exportPageLimitExceeded", details: { pages: 201, limit: 200 } }), /201 .*200/);
  for (const reason of ["unfinishedCopy", "claimed", "leftovers"]) {
    assert.match(refusalMessage({ code: "projectNameNotFree", details: { id: "poster", reason } }), /poster/);
  }
  const holes = (text) => [...text.matchAll(/\{([a-zA-Z]+)\}/g)].map((match) => match[1]).sort();
  for (const key of Object.keys(en).filter((key) => /^(export|refusals)\./.test(key))) {
    for (const [language, texts] of [["fr", fr], ["de", de]]) {
      assert.ok(texts[key], `${language} ${key}`);
      assert.deepEqual(holes(texts[key]), holes(en[key]), `${language} ${key}`);
    }
  }
});

test("no reading of the page list chooses a page", () => {
  const list = (ids) => [...ids].map((id, index) => ({ id, number: index + 1, width: 1, height: 1, version: 0, revision: null, bleed: false }));
  const shown = list("abc");
  const old = { current: "b", selected: new Set(["b", "c"]) };
  const held = { this: ["b"], selected: ["b", "c"], all: ["a", "b", "c"] };
  const lists = ["abc", "cba", "acb", "ab", "bc", "ac", "b", "c", "a", "", "abcd", "acd", "d", "dbc"];
  let rows = 0;
  for (const scope of ["this", "selected", "all"]) for (const reason of ["quiet", "refusal", "person", "opening"]) for (const ids of lists) {
    rows += 1;
    const next = list(ids), what = `${scope}, ${reason}, now ${ids || "no page"}`;
    const found = choiceAfterRead(reason, scope, shown, old, next);
    if (reason === "quiet") {
      assert.equal(found === "ask", ids !== "abc", what);
      if (ids !== "abc") continue;
    }
    if (reason === "refusal" && scope === "all") {
      assert.equal(found === "ask", ids.includes("d"), what);
      if (ids.includes("d")) continue;
    }
    assert.notEqual(found, "ask", what);
    const pages = chosenPages(next, scope, found.current, found.selected).map((page) => page.id);
    const kept = [...ids].filter((id) => held[scope].includes(id));
    // The person who asks for the new pages gets all of them for "All pages".
    if (scope === "all" && (reason === "person" || reason === "opening")) assert.deepEqual(pages, [...ids], what);
    else assert.deepEqual(pages, kept, what);
  }
  assert.equal(rows, 168);
  // Without a list before, there is nothing to compare with.
  assert.deepEqual(choiceAfterRead("person", "this", null, { current: "x", selected: new Set() }, list("ab")), { current: null, selected: new Set() });
});

test("the page on the screen is gone at the opening: no other page is chosen", () => {
  const list = (ids) => [...ids].map((id, index) => ({ id, number: index + 1, width: 1, height: 1, version: 0, revision: null, bleed: false }));
  for (const [ids, format, pages] of [
    ["ab", "this", "b"], ["ba", "this", "b"], ["b", "this", "b"],
    ["a", "this", ""], ["ac", "this", ""], ["", "this", ""], ["ac", "selected", ""], ["ac", "all", "ac"],
  ]) {
    const { choice, reason } = choiceAtOpening("b", null);
    assert.equal(reason, "opening");
    const found = choiceAfterRead(reason, "this", null, choice, list(ids));
    assert.equal(chosenPages(list(ids), format, found.current, found.selected).map((page) => page.id).join(""), pages, `now ${ids || "no page"}, ${format}`);
  }
});

test("the return from an entry is an opening, except for the choice Current page", () => {
  const list = [..."abcd"].map((id, index) => ({ id, number: index + 1, width: 1, height: 1, version: 0, revision: null, bleed: false }));
  const back = (where) => ({ where, current: "a", selected: new Set(["b", "c"]) });
  for (const [before, removed, format, pages] of [
    // [the choice before, a removed page, the choice after, its pages], with "d" on the canvas
    [null, "", "this", "d"], [null, "", "selected", ""], [null, "", "all", "abcd"],
    [back("this"), "", "this", "a"], [back("this"), "", "all", "abcd"], [back("this"), "a", "this", ""],
    [back("selected"), "", "this", "d"], [back("selected"), "", "selected", "bc"], [back("selected"), "b", "selected", "c"],
    [back("all"), "", "this", "d"], [back("all"), "", "all", "abcd"], [back("all"), "a", "this", "d"],
    [back("set"), "", "this", "d"], [back("set"), "", "all", "abcd"],
  ]) {
    const what = `${before?.where ?? "no return"}, without ${removed || "nothing"}, then ${format}`;
    const { choice, reason } = choiceAtOpening("d", before);
    const next = list.filter((page) => page.id !== removed);
    const found = choiceAfterRead(reason, before?.where ?? "this", null, choice, next);
    assert.notEqual(found, "ask", what);
    assert.equal(chosenPages(next, format, found.current, found.selected).map((page) => page.id).join(""), pages, what);
  }
});
