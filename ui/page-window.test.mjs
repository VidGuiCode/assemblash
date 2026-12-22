import test from "node:test";
import assert from "node:assert/strict";

import { pageWindow, planPreviews, slotsBetween, visiblePart } from "./.test-dist/page-window.js";
import { stackLayout } from "./.test-dist/pages.js";

const A4 = { width: 1240, height: 1754 };
/** `count` A4 pages at `scale`, with page `active` as the canvas. */
function deck(count, scale, active = 0) {
  const pages = Array.from({ length: count }, (_, index) => ({ pageId: `doc_${index}`, ...A4 }));
  const size = { width: A4.width * scale, height: A4.height * scale };
  return stackLayout(pages, `doc_${active}`, size, scale, 1).slots;
}
const view = (y, height = 800, x = -200, width = 1400) => ({ x, y, width, height });
const none = { scale: null, current: false, sharp: () => false };
const plan = (slots, rect, more = {}, shown = () => none) => {
  const range = pageWindow(slots, rect);
  const pages = slots
    .filter((slot) => slot.index !== more.active && slot.index >= range.mounted.first && slot.index <= range.mounted.last)
    .map((slot) => ({ pageId: slot.pageId, ...A4, slot, shown: shown(slot.index) }));
  return planPreviews({
    pages, window: range, view: rect, zoom: slots[0].width / A4.width, density: 1, moving: false, regions: true, margin: 96, ...more,
  });
};

test("the mounted pages do not grow with the number of pages", () => {
  for (const count of [10, 100, 1000]) {
    const slots = deck(count, 0.5);
    const middle = slots[Math.floor(count / 2)];
    const range = pageWindow(slots, view(middle.y));
    assert.deepEqual(range.visible, { first: middle.index, last: middle.index });
    assert.deepEqual(range.near, { first: middle.index - 1, last: middle.index + 1 });
    assert.ok(range.mounted.last - range.mounted.first <= 4, `${count} pages`);
  }
});

test("the window stops at the first and the last page", () => {
  const slots = deck(5, 0.5);
  assert.deepEqual(pageWindow(slots, view(0)).near, { first: 0, last: 1 });
  const last = slots[4];
  assert.deepEqual(pageWindow(slots, view(last.y)).near, { first: 3, last: 4 });
  // Past the end: nothing shows, and the last page stays near.
  const past = pageWindow(slots, view(last.y + 50000));
  assert.equal(past.visible, null);
  assert.deepEqual(past.near, { first: 4, last: 4 });
  assert.equal(pageWindow([], view(0)), null);
});

test("between two pages nothing is visible and both pages are near", () => {
  const slots = deck(3, 8);
  const gap = view(slots[0].height + 10, 40);
  assert.equal(slotsBetween(slots, gap.y, gap.y + gap.height), null);
  const range = pageWindow(slots, gap);
  assert.equal(range.visible, null);
  assert.deepEqual(range.near, { first: 0, last: 1 });
});

test("a page beside the view does not show", () => {
  const slots = deck(3, 4);
  assert.equal(pageWindow(slots, view(100, 800, slots[0].width + 5)).visible, null);
});

test("a still view asks for the visible pages first, then for one page on each side", () => {
  const slots = deck(20, 0.25);
  const rect = view(slots[10].y - 100);
  const range = pageWindow(slots, rect);
  const list = plan(slots, rect);
  const visible = range.visible.last - range.visible.first + 1;
  assert.ok(visible >= 2);
  assert.ok(list.slice(0, visible).every((one) => !one.idle && one.scale === 0.25 && one.region === null));
  assert.deepEqual(list.slice(visible).map((one) => [one.pageId, one.idle]).sort(),
    [[`doc_${range.near.first}`, true], [`doc_${range.near.last}`, true]].sort());
  // The page at the middle of the view comes first.
  const middle = rect.y + rect.height / 2;
  const first = slots.find((slot) => slot.pageId === list[0].pageId);
  assert.ok(first.y <= middle && first.y + first.height >= middle);
});

test("a moving view asks only for pages without pixels, the visible ones first", () => {
  const slots = deck(20, 0.25);
  const rect = view(slots[10].y);
  const soft = { scale: 0.125, current: true, sharp: () => false };
  const list = plan(slots, rect, { moving: true }, (index) => index === 10 ? none : soft);
  assert.deepEqual(list.map((one) => one.pageId), ["doc_10"]);
  assert.deepEqual(plan(slots, rect, { moving: true }, () => soft), []);
  const { visible, near } = pageWindow(slots, rect);
  const all = plan(slots, rect, { moving: true });
  assert.equal(all.length, near.last - near.first + 1);
  assert.ok(all.every((one) => !one.idle));
  const outside = all.slice(visible.last - visible.first + 1).map((one) => one.pageId).sort();
  assert.deepEqual(outside, [`doc_${near.first}`, `doc_${near.last}`].sort());
});

test("pixels from before a change are asked for again, and good pixels are not", () => {
  const slots = deck(6, 0.5);
  const rect = view(slots[3].y);
  const good = { scale: 0.5, current: true, sharp: () => false };
  assert.deepEqual(plan(slots, rect, {}, () => good), []);
  const old = { ...good, current: false };
  assert.equal(plan(slots, rect, {}, (index) => index === 3 ? old : good)[0].pageId, "doc_3");
});

test("above the scale of the base image each visible page gets its own region", () => {
  const slots = deck(4, 4, 1);
  // The end of page 2 and the start of page 3.
  const rect = view(slots[2].y + slots[2].height - 400, 800, 100, 1400);
  const base = { scale: 1, current: true, sharp: () => false };
  const list = plan(slots, rect, { active: 1 }, () => base);
  const regions = list.filter((one) => one.region);
  assert.deepEqual(regions.map((one) => one.pageId).sort(), ["doc_2", "doc_3"]);
  for (const { region, scale } of regions) {
    assert.equal(scale, 4);
    // Whole pixels, inside the page, and not much more than the view.
    assert.equal(region.pixels.x, Math.round(region.x * 4));
    assert.ok(region.y >= 0 && region.y + region.h <= A4.height);
    assert.ok(region.pixels.width <= rect.width + 192 && region.pixels.height <= rect.height + 192);
  }
  // An engine without regions gets no region request.
  assert.deepEqual(plan(slots, rect, { active: 1, regions: false }, () => base), []);
  const sharp = { ...base, sharp: () => true };
  assert.deepEqual(plan(slots, rect, { active: 1 }, () => sharp), []);
});

test("the visible part of a page is in document units", () => {
  const slot = { x: 0, y: 100, width: 620, height: 877 };
  assert.deepEqual(visiblePart(A4, slot, view(0, 300, 0, 310)), { x: 0, y: 0, width: 620, height: 400 });
  assert.equal(visiblePart(A4, slot, view(0, 100)), null);
});
