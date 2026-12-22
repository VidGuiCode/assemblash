import test from "node:test";
import assert from "node:assert/strict";

import {
  ADD_PAGE_SPACE, PAGE_GAP, activeIndex, chooseActivePage, isMultiPage, pageAfterRemoval, pageAfterStep, pageParameter, pageView, rememberPage, rememberedPage,
  PageListReads, stackLayout,
  runPageAction, setPageActions, setPageView, subscribePageView,
} from "./.test-dist/pages.js";

const page = (pageId) => ({ pageId, width: 100, height: 50, version: 0, layers: 0 });
const list = (root, ...ids) => ({ root, pages: ids.map(page), canUndo: false, canRedo: false });

test("a project with only its root page sends no page id", () => {
  assert.equal(isMultiPage(null), false);
  assert.equal(isMultiPage(list("doc_A", "doc_A")), false);
  assert.equal(chooseActivePage(list("doc_A", "doc_A"), "doc_A"), null);
  // One page that is not the root page still needs its id.
  assert.equal(isMultiPage(list("doc_A", "doc_B")), true);
  assert.equal(chooseActivePage(list("doc_A", "doc_B"), null), "doc_B");
});

test("a request names the page it is for, except the only page of a project", () => {
  assert.equal(pageParameter(list("doc_A", "doc_A"), "doc_A"), null);
  assert.equal(pageParameter(list("doc_A", "doc_A", "doc_B"), "doc_A"), "doc_A");
  assert.equal(pageParameter(list("doc_A", "doc_A", "doc_B"), "doc_B"), "doc_B");
  assert.equal(pageParameter(list("doc_A", "doc_B"), "doc_B"), "doc_B");
  // A page that left the list is named, so the server refuses the request.
  assert.equal(pageParameter(list("doc_A", "doc_A"), "doc_B"), "doc_B");
});

test("the remembered page wins, then the root page, then the first page", () => {
  const pages = list("doc_A", "doc_B", "doc_A", "doc_C");
  assert.equal(chooseActivePage(pages, "doc_C"), "doc_C");
  assert.equal(chooseActivePage(pages, "doc_GONE"), "doc_A");
  assert.equal(chooseActivePage(list("doc_A", "doc_B", "doc_C"), null), "doc_B");
});

test("the index counts from the root page when no page is active", () => {
  const pages = list("doc_A", "doc_B", "doc_A");
  assert.equal(activeIndex(pages, null), 1);
  assert.equal(activeIndex(pages, "doc_B"), 0);
  assert.equal(activeIndex(null, null), 0);
});

test("after a removal the next page shows, else the previous one", () => {
  const pages = list("doc_A", "doc_A", "doc_B", "doc_C");
  assert.equal(pageAfterRemoval(pages, "doc_B"), "doc_C");
  assert.equal(pageAfterRemoval(pages, "doc_C"), "doc_B");
  assert.equal(pageAfterRemoval(pages, "doc_X"), null);
});

test("a step shows the page it edited, the page it added back, or the neighbour", () => {
  const step = (before, after, shown, changed) => pageAfterStep("A", before.split(""), after.split(""), shown, changed);
  // An edit: the server names its page. The list stays the same.
  assert.deepEqual(step("ABC", "ABC", "A", "C"), { page: "C", list: false });
  assert.deepEqual(step("ABC", "ABC", "C", "A"), { page: "A", list: false });
  // An edit of another page counts as an edit, also when someone else changed the list.
  assert.deepEqual(step("AB", "ABC", "A", "B"), { page: "B", list: false });
  // The page list: the server names the root page.
  assert.deepEqual(step("AC", "ABC", "A", "A"), { page: "B", list: true });
  assert.deepEqual(step("A", "ABC", "A", "A"), { page: "B", list: true }, "the first of several new pages");
  assert.deepEqual(step("ABC", "AC", "B", "A"), { page: "C", list: true }, "the next page");
  assert.deepEqual(step("ABC", "AB", "C", "A"), { page: "B", list: true }, "the previous page");
  assert.deepEqual(step("ABCD", "AD", "B", "A"), { page: "D", list: true });
  assert.deepEqual(step("ABC", "AB", "A", "A"), { page: "A", list: true }, "the shown page stays");
  assert.deepEqual(step("ABC", "BAC", "B", "A"), { page: "B", list: true }, "a new order keeps the page");
  // The root page itself can come back.
  assert.deepEqual(step("BC", "ABC", "C", "A"), { page: "A", list: true });
});

test("the shown page of each project is remembered", () => {
  rememberPage("deck", "doc_B");
  rememberPage("other", "doc_Z");
  assert.equal(rememberedPage("deck"), "doc_B");
  rememberPage("deck", null);
  assert.equal(rememberedPage("deck"), null);
  assert.equal(rememberedPage("other"), "doc_Z");
});

test("the page view notifies only on a change, and actions run once set", () => {
  let calls = 0;
  const stop = subscribePageView(() => { calls += 1; });
  setPageView({ index: 1, count: 3, busy: false, open: true });
  setPageView({ index: 1, count: 3, busy: false, open: true });
  assert.equal(calls, 1);
  assert.deepEqual(pageView(), { index: 1, count: 3, busy: false, open: true });
  stop();
  const ran = [];
  setPageActions(Object.fromEntries(
    ["previous", "next", "add", "duplicate", "addImages", "moveUp", "moveDown", "remove"]
      .map((name) => [name, () => ran.push(name)]),
  ));
  runPageAction("add");
  assert.deepEqual(ran, ["add"]);
});

test("the stack puts pages in order around the active page", () => {
  const pages = [
    { pageId: "doc_A", width: 100, height: 50 },
    { pageId: "doc_B", width: 200, height: 100 },
    { pageId: "doc_C", width: 100, height: 50 },
  ];
  const stack = stackLayout(pages, "doc_B", { width: 400, height: 200 }, 2);
  assert.deepEqual(stack.slots.map((slot) => [slot.pageId, slot.x, slot.y, slot.width, slot.height]), [
    ["doc_A", 100, -PAGE_GAP - 100, 200, 100],
    ["doc_B", 0, 0, 400, 200],
    ["doc_C", 100, 200 + PAGE_GAP, 200, 100],
  ]);
  assert.deepEqual(stack.extents, { top: PAGE_GAP + 100, bottom: PAGE_GAP + 100 + ADD_PAGE_SPACE, side: 0 });
  assert.equal(stack.addY, 300 + PAGE_GAP + 20);
  // A wider page needs space to the side.
  assert.equal(stackLayout(pages, "doc_A", { width: 200, height: 100 }, 2).extents.side, 100);
});

test("one page needs no extra space, and Add page is below it", () => {
  const stack = stackLayout([{ pageId: "doc_A", width: 100, height: 50 }], "doc_A", { width: 100, height: 50 }, 1);
  assert.deepEqual(stack.extents, { top: 0, bottom: 0, side: 0 });
  assert.equal(stack.addY, 70);
});

test("with a pixel ratio every page starts on a whole device pixel", () => {
  const pages = ["doc_A", "doc_B", "doc_C"].map((pageId, index) => ({ pageId, width: 101 + index, height: 77 }));
  for (const density of [1, 1.25, 2]) {
    const { slots } = stackLayout(pages, "doc_B", { width: 102 * 0.37, height: 77 * 0.37 }, 0.37, density);
    for (const slot of slots) {
      for (const value of [slot.x, slot.y]) assert.ok(Math.abs(value * density - Math.round(value * density)) < 1e-9);
    }
    assert.ok(slots[0].y + slots[0].height + PAGE_GAP - slots[1].y < 1 / density);
  }
});

test("a late page list never replaces a newer one, and none comes back after a release", () => {
  const reads = new PageListReads();
  const first = reads.start("a"), second = reads.start("a");
  assert.equal(second(true), true);
  assert.equal(first(true), false, "the older read ends last");
  const late = reads.start("a");
  reads.release("a");
  assert.equal(reads.size, 0, "a closed project leaves nothing");
  assert.equal(late(true), false);
  assert.equal(reads.size, 0, "a late answer does not bring it back");
  // Closed and opened again while the old read is on its way.
  const old = reads.start("a");
  reads.release("a");
  const fresh = reads.start("a");
  assert.equal(old(true), false);
  assert.equal(fresh(true), true);
  // A project that never opened.
  const one = reads.start("b"), two = reads.start("b");
  one(false);
  assert.equal(reads.size, 2);
  two(false);
  assert.equal(reads.size, 1);
});
