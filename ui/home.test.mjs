import test from "node:test";
import assert from "node:assert/strict";
import { setImmediate as tick } from "node:timers/promises";
import { HomeModel, projectListKey, readHomePreferences } from "./.test-dist/home.js";
import { HomeThumbnails } from "./.test-dist/home-thumbnails.js";

function listing(count) {
  return {
    projects: Array.from({ length: count }, (_, n) => ({
      id: `project-${n}`, documentId: `doc_${n}`, width: 640, height: 480,
      modifiedMs: 100 + n, isTemplate: false, layers: 2, version: 1,
    })),
    unreadable: [{ id: "broken", reason: "invalid" }],
  };
}

test("Home stores only validated sort and filter choices and tolerates blocked storage", (t) => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, "localStorage", descriptor);
    else delete globalThis.localStorage;
  });
  let value = "not json";
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: () => value,
    setItem(key, text) { assert.equal(key, "assemblash-home-v1"); value = text; },
  } });
  const defaults = { sort: "modified", templatesOnly: false };
  assert.deepEqual(readHomePreferences(), defaults);
  value = '{"sort":"wrong","templatesOnly":"yes"}';
  assert.deepEqual(readHomePreferences(), defaults);
  const model = new HomeModel();
  model.setQuery({ sort: "name", query: "private", templatesOnly: true });
  assert.deepEqual(JSON.parse(value), { sort: "name", templatesOnly: true });
  assert.equal(new HomeModel().snapshot().query, "");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, get() { throw new Error("blocked"); } });
  assert.deepEqual(readHomePreferences(), defaults);
  model.setQuery({ templatesOnly: false });
  assert.equal(model.snapshot().templatesOnly, false);
});

test("Home shares the first page, expands past 200, and keeps unreadable projects", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (path) => {
    calls.push(path);
    return Response.json(listing(201));
  });
  const model = new HomeModel();
  model.show(listing(201));
  assert.equal(model.snapshot().list.projects.length, 200);
  assert.equal(model.snapshot().more, true);
  assert.equal(calls.length, 0);
  model.showMore();
  await tick();
  assert.equal(model.snapshot().list.projects.length, 201);
  assert.equal(model.snapshot().list.unreadable[0].reason, "invalid");
  assert.equal(model.snapshot().more, false);
  assert.deepEqual(calls, ["/api/projects?limit=401&sort=modified"]);
  model.hide();
  await model.refresh();
  assert.equal(calls.length, 1);
});

test("late results cannot replace a search or reopen Home and a failure retains the last list", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", (path, { signal }) => new Promise((resolve) => {
    requests.push({ path, signal, resolve });
  }));
  const model = new HomeModel();
  model.show(listing(1));
  model.setQuery({ query: "a" });
  model.setQuery({ query: "ab" });
  await model.refresh(listing(2), true);
  assert.equal(requests.length, 2);
  assert.equal(requests[0].signal.aborted, true);
  requests[1].resolve(Response.json(listing(3)));
  await tick();
  requests[0].resolve(Response.json(listing(4)));
  await tick();
  assert.equal(model.snapshot().list.projects.length, 3);
  const refresh = model.refresh();
  requests[2].resolve(Response.json({ error: { code: "busy", message: "retry" } }, { status: 503 }));
  await refresh;
  assert.equal(model.snapshot().error, "retry");
  assert.equal(model.snapshot().list.projects.length, 3);
  model.setQuery({ query: "" });
  model.hide();
  requests[3].resolve(Response.json(listing(5)));
  await tick();
  assert.equal(model.snapshot().visible, false);
  assert.equal(model.snapshot().list.projects.length, 3);
});

test("a successful file change retires the old card even if an earlier list arrives late", async (t) => {
  let complete;
  t.mock.method(globalThis, "fetch", () => new Promise(resolve => { complete = resolve; }));
  const model = new HomeModel();
  model.show(listing(2));
  const pending = model.refresh();
  model.forget("project-0");
  complete(Response.json(listing(2)));
  await pending;
  assert.deepEqual(model.snapshot().list.projects.map(project => project.id), ["project-1"]);
  const replacement = listing(2);
  replacement.projects[0].documentId = "new-document";
  await model.refresh(replacement, true);
  assert.equal(model.snapshot().list.projects[0].documentId, "new-document");
});

test("polling detects a new revision, replacement or a changed refusal", () => {
  const before = projectListKey(listing(1));
  for (const change of [{ version: 2 }, { documentId: "replacement" }, { modifiedMs: 101 }, { width: 641 }, { isTemplate: true }]) {
    const next = listing(1);
    Object.assign(next.projects[0], change);
    assert.notEqual(projectListKey(next), before);
  }
  const next = listing(1);
  next.unreadable[0].reason = "changed";
  assert.notEqual(projectListKey(next), before);
});

test("only visible thumbnails run, two at a time, and all blob URLs are released", async (t) => {
  const previous = globalThis.IntersectionObserver;
  t.after(() => {
    if (previous) globalThis.IntersectionObserver = previous;
    else delete globalThis.IntersectionObserver;
  });
  let notify;
  let disconnected = false;
  globalThis.IntersectionObserver = class {
    constructor(callback) { notify = callback; }
    observe() {}
    unobserve() {}
    disconnect() { disconnected = true; }
  };
  const requests = [];
  const live = new Set();
  t.mock.method(URL, "createObjectURL", () => {
    const url = `blob:${requests.length}-${live.size}`;
    live.add(url);
    return url;
  });
  t.mock.method(URL, "revokeObjectURL", (url) => assert.ok(live.delete(url)));
  t.mock.method(globalThis, "fetch", (path, { signal }) => new Promise((resolve) => {
    requests.push({ path, signal, finish: () => resolve(new Response("png")) });
  }));
  const queue = new HomeThumbnails({});
  const images = Array.from({ length: 4 }, () => ({ removeAttribute() { delete this.src; } }));
  const cleanups = images.map((image, index) => queue.watch(image, String(index), `/${index}`));
  const show = (index, visible) => notify([{ target: images[index], isIntersecting: visible, intersectionRatio: Number(visible) }]);
  assert.equal(requests.length, 0);
  for (const index of [0, 1, 2]) show(index, true);
  assert.equal(requests.length, 2);
  show(0, false);
  assert.ok(requests[0].signal.aborted);
  requests[0].finish();
  requests[1].finish();
  await tick();
  assert.equal(requests[2].path, "/2");
  assert.equal(images[0].src, undefined);
  assert.ok(images[1].src);
  const paused = queue.pause("2");
  requests[2].finish();
  await paused;
  assert.equal(images[2].src, undefined);
  queue.resume("2");
  requests[3].finish();
  await tick();
  assert.equal(live.size, 2);
  await queue.pause("2");
  queue.forget("2");
  show(2, true);
  assert.equal(requests.length, 4, "no new requests for a removed card");
  assert.equal(live.size, 1);
  const replacement = queue.watch(images[2], "2", "/replacement");
  cleanups[2]();
  show(2, true);
  assert.equal(requests[4].path, "/replacement");
  requests[4].finish();
  await tick();
  assert.ok(images[2].src);
  replacement();
  for (const cleanup of cleanups) cleanup();
  assert.equal(live.size, 0);
  assert.ok(disconnected);

  // The tab strip coalesces revisions until the canvas has settled.
  const priorWindow = globalThis.window;
  t.after(() => {
    if (priorWindow) globalThis.window = priorWindow;
    else delete globalThis.window;
  });
  let scheduled;
  globalThis.window = { setTimeout(fn) { scheduled = fn; return 1; }, clearTimeout() { scheduled = null; } };
  let ready = false;
  const strip = new HomeThumbnails({}, () => ready);
  const stale = strip.watch(images[0], "a", "/a/1");
  show(0, true);
  scheduled();
  assert.equal(requests.length, 5);
  ready = true;
  scheduled();
  assert.equal(requests[5].path, "/a/1");
  stale();
  assert.ok(requests[5].signal.aborted);
  const close = strip.watch(images[0], "b", "/b/1");
  show(0, true);
  scheduled();
  requests[6].finish();
  await tick();
  const displayed = images[0].src;
  requests[5].finish();
  await tick();
  assert.ok(displayed && displayed === images[0].src, "a late response cannot paint over a reused tab");
  show(0, false);
  show(0, true);
  scheduled();
  assert.equal(requests.length, 7, "the same preview survives scrolling");
  close();
  assert.equal(live.size, 0);
});
