import test from "node:test";
import assert from "node:assert/strict";

import {
  activeIndex, chooseActivePage, isMultiPage, pageAfterRemoval, pageView, rememberPage, rememberedPage,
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
