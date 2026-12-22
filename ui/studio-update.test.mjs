import test from "node:test";
import assert from "node:assert/strict";
import { updateAction } from "./.test-dist/api.js";
import { updates, installUpdate, matchesRestart } from "./.test-dist/studio-update.js";
import { canSaveView, forgetView, returnedView, saveView } from "./.test-dist/update-view.js";

const identity = {
  current: "1.0.0", target: "1.0.1", requestId: "a".repeat(32),
  workspace: "/local/example", executable: "/bin/assemblash",
};
const access = { workspace: identity.workspace, executable: identity.executable, tokenRequired: false };
const receipt = { requestId: identity.requestId, rolledBack: false };
const status = { current: identity.target, studio: { restart: receipt } };

test("a reconnect requires the same attempt, local workspace, executable and expected result", () => {
  assert.ok(matchesRestart(identity, status, access));
  for (const change of [{ workspace: "/other" }, { executable: "/other" }, { tokenRequired: true }]) {
    assert.equal(matchesRestart(identity, status, { ...access, ...change }), false);
  }
  assert.equal(matchesRestart(identity, { ...status, current: identity.current }, access), false);
  assert.equal(matchesRestart(identity, { current: identity.target }, access), false);
  assert.equal(matchesRestart({ ...identity, requestId: "b".repeat(32) }, status, access), false);
  const restored = { current: identity.current, studio: { restart: { ...receipt, rolledBack: true } } };
  assert.ok(matchesRestart(identity, restored, access));
});

test("only the version and opaque request id cross the update boundary", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (path, init) => {
    const action = path.slice("/api/update-".length);
    assert.equal(init.redirect, "error");
    assert.equal(init.method, "POST");
    assert.equal(init.headers["X-Assemblash-Update"], action);
    calls.push([action, JSON.parse(init.body)]);
    return Response.json({});
  });
  const ticket = { requestId: identity.requestId };
  await updateAction("check");
  await updateAction("install", identity.requestId, identity.target, new AbortController().signal);
  await updateAction("cancel", identity.requestId);
  await updateAction("restart", identity.requestId);
  assert.deepEqual(calls, [["check", {}], ["install", { ...ticket, version: identity.target }],
    ["cancel", ticket], ["restart", ticket]]);
});

test("a failed save cancels the prepared update without sending restart or changing consent", async (t) => {
  const calls = [];
  let discarded = false;
  updates.configure({
    failedWrites: () => 4,
    async save(_identity, before) {
      assert.equal(before, 4);
      throw new Error("storage full");
    },
    discard() { discarded = true; },
  });
  t.mock.method(globalThis, "fetch", async (path) => {
    calls.push(path);
    return Response.json(path === "/api/agent-access" ? access : { phase: "ready" });
  });
  const available = { current: identity.current, latest: identity.target, consent: "off", newer: true };
  for (const studio of [undefined, { owner: "managed", canInstall: false }, { owner: "repair", canInstall: false }]) {
    updates.status({ ...available, studio });
    await installUpdate();
  }
  assert.deepEqual(calls, []);
  updates.status({ ...available, studio: { owner: "portable", canInstall: true } });
  await Promise.all([installUpdate(), installUpdate()]);
  assert.deepEqual(calls, ["/api/agent-access", "/api/update-install", "/api/update-cancel"]);
  assert.equal(updates.snapshot().error, "updates.saveFailed");
  assert.equal(updates.snapshot().status.consent, "off");
  assert.equal(updates.busy(), false);
  assert.ok(discarded);
});

test("blocked storage refuses the update before the download", async (t) => {
  const calls = [];
  updates.configure({
    failedWrites: () => 0,
    canSave: () => false,
    async save() { throw new Error("not reached"); },
    discard() {},
  });
  t.mock.method(globalThis, "fetch", async (path) => {
    calls.push(path);
    return Response.json({});
  });
  updates.status({ current: identity.current, latest: identity.target, newer: true,
    studio: { owner: "portable", canInstall: true } });
  await installUpdate();
  assert.deepEqual(calls, []);
  assert.equal(updates.snapshot().error, "updates.saveFailed");
  assert.equal(updates.busy(), false);
});

test("the storage probe reports blocked and working storage and leaves no key", () => {
  const old = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  try {
    Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
      setItem() { throw new Error("blocked"); }, getItem: () => null, removeItem() {},
    } });
    assert.equal(canSaveView(), false);
    const memory = new Map();
    Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
      setItem: (key, value) => memory.set(key, value), getItem: (key) => memory.get(key) ?? null,
      removeItem: (key) => memory.delete(key),
    } });
    assert.equal(canSaveView(), true);
    assert.equal(memory.size, 0);
  } finally {
    if (old) Object.defineProperty(globalThis, "sessionStorage", old);
    else delete globalThis.sessionStorage;
  }
});

test("restart state is private to the tab, checked before use and retained on the wrong server", async (t) => {
  const old = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  const memory = new Map();
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value),
    removeItem: (key) => memory.delete(key),
  } });
  t.after(() => {
    if (old) Object.defineProperty(globalThis, "sessionStorage", old);
    else delete globalThis.sessionStorage;
  });
  let current = { ...access, workspace: "/other" };
  t.mock.method(globalThis, "fetch", async (path) => Response.json(path === "/api/agent-access" ? current : status));
  const view = { identity, home: true, active: null, tabs: [], runs: [] };
  saveView(view);
  assert.equal(await returnedView(), null);
  assert.equal(memory.size, 1);
  current = access;
  assert.deepEqual(await returnedView(), { view, rolledBack: false, canvasDropped: false });
  // A release before 1.17.4 saved all canvas values, so nothing says what the person changed.
  const earlier = { width: "1300", height: "800", anchor: "top-left", transparent: false, background: "#ffffff" };
  const draft = { texts: { width: { text: "1300", base: "1000" } } };
  const tab = { id: "deck", document: "doc_a", selection: [], zoom: null, pan: null, group: null, changed: false, layerQuery: "", activeDock: "properties" };
  saveView({ ...view, tabs: [{ ...tab, canvas: earlier, pageCanvases: [["doc_b", earlier], ["doc_c", draft]] }, { ...tab, canvas: draft }] });
  const back = await returnedView();
  assert.equal(back.canvasDropped, true);
  assert.deepEqual(back.view.tabs, [{ ...tab, pageCanvases: [["doc_c", draft]] }, { ...tab, canvas: draft }]);
  saveView({ ...view, tabs: [{ selection: 42 }] });
  assert.equal(await returnedView(), null);
  forgetView();
  assert.equal(memory.size, 0);
});
