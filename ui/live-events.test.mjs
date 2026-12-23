import assert from "node:assert/strict";
import test from "node:test";
import { listenToEvents } from "./.test-dist/live-events.js";
import { mergeActivity, prependActivity, projectActivity, workspaceActivity } from "./.test-dist/activity-feed.js";
import { activity, takeStep, undoAgentStep, watchWrites } from "./.test-dist/api.js";

function fixture(t) {
  const sources = [], events = [], notices = [], timers = new Map(), intervals = new Map();
  let ticks = 0, id = 0;
  const original = { window: globalThis.window, EventSource: globalThis.EventSource };
  globalThis.window = {
    setTimeout(fn, ms) { timers.set(++id, { fn, ms }); return id; },
    clearTimeout(key) { timers.delete(key); },
    setInterval(fn, ms) { intervals.set(++id, { fn, ms }); return id; },
    clearInterval(key) { intervals.delete(key); },
  };
  globalThis.EventSource = class {
    static CLOSED = 2;
    readyState = 0;
    constructor(path) { this.path = path; sources.push(this); }
    close() { this.readyState = 2; }
  };
  const stop = listenToEvents({
    receive(event) { events.push(event); },
    polling(enabled) { notices.push(enabled); },
    poll() { ticks++; },
  });
  t.after(() => {
    stop();
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  });
  return { sources, events, notices, timers, intervals, ticks: () => ticks, stop };
}

test("the browser maintains the SSE cursor and ignores unknown event types", (t) => {
  const f = fixture(t);
  const stream = f.sources[0];
  assert.equal(stream.path, "/api/events");
  stream.onopen();
  for (const data of ["{", "null", '{"type":"later"}', '{"type":"workspace","added":12}']) {
    stream.onmessage({ data });
  }
  assert.deepEqual(f.events, [{ type: "workspace", added: 12 }]);
  stream.onerror();
  stream.onerror();
  assert.equal(f.timers.size, 0, "native reconnect can send Last-Event-ID");
  assert.equal(f.intervals.size, 0);
  assert.equal(f.sources.length, 1);
  stream.onopen();
  stream.onmessage({ data: '{"type":"workspace"}' });
  stream.onerror();
  assert.deepEqual(f.notices, []);
});

test("three failures start one fallback poll and reconnect cancels it", (t) => {
  const f = fixture(t);
  const stream = f.sources[0];
  for (let n = 0; n < 4; n++) stream.onerror();
  assert.deepEqual(f.notices, [true]);
  assert.equal(f.intervals.size, 1);
  const poll = [...f.intervals.values()][0];
  assert.equal(poll.ms, 1500);
  assert.equal(f.ticks(), 1);
  poll.fn();
  assert.equal(f.ticks(), 2);
  stream.onopen();
  assert.equal(f.intervals.size, 1);
  [...f.timers.values()][0].fn();
  assert.deepEqual(f.notices, [true, false]);
  assert.equal(f.intervals.size, 0);
  f.stop();
  assert.equal(stream.readyState, 2);
  stream.onmessage({ data: '{"type":"workspace"}' });
  assert.equal(f.events.length, 0);
});

test("a proxy that accepts a stream then drops it still activates the fallback", (t) => {
  const f = fixture(t);
  const stream = f.sources[0];
  for (let n = 0; n < 3; n++) {
    stream.onopen();
    stream.onerror();
  }
  assert.deepEqual(f.notices, [true]);
  stream.onopen();
  stream.onmessage({ data: '{"type":"agents","agents":[]}' });
  assert.deepEqual(f.notices, [true, false]);
});

test("permanent HTTP failures retry with a fresh stream and shut down cleanly", (t) => {
  const f = fixture(t);
  for (let n = 0; n < 3; n++) {
    const source = f.sources.at(-1);
    source.close();
    source.onerror();
    const [key, timer] = [...f.timers][0];
    f.timers.delete(key);
    assert.equal(timer.ms, n < 2 ? 1000 : 5000);
    timer.fn();
  }
  assert.equal(f.sources.length, 4);
  assert.deepEqual(f.notices, [true]);
  f.sources[0].onopen();
  assert.equal(f.intervals.size, 1, "late callbacks from an old stream have no effect");
  f.stop();
  assert.equal(f.timers.size + f.intervals.size, 0);
});

function edit(sequence, changes = {}) {
  return {
    project: "one", documentId: "a", sequence, version: sequence, transaction: "tx" + sequence,
    actor: { kind: "agent", detail: "Agent" }, operation: "move", source: "mcp",
    created: [], changed: ["line"], removed: [], ...changes,
  };
}

test("the feed deduplicates replay, bounds the tail and guards each project separately", () => {
  let recent = [];
  for (let n = 1; n <= 80; n++) recent = prependActivity(recent, edit(n));
  recent = prependActivity(recent, edit(80));
  assert.equal(recent.length, 50);
  assert.equal(recent.at(-1).sequence, 31);
  const second = edit(81, { project: "two", documentId: "b" });
  const third = edit(82, { source: "cli", actor: { kind: "human" }, operation: "delete", changed: [], removed: ["line"] });
  const rows = workspaceActivity([third, second, ...recent], new Map([["two", "Project 2"]]));
  assert.deepEqual(rows.slice(0, 3).map((row) => row.canUndo), [false, true, false]);
  assert.deepEqual(rows.slice(0, 3).map((row) => row.canFocus), [false, true, false]);
  assert.equal(rows[1].projectName, "Project 2");
  assert.equal(rows[0].source, "cli");
});

test("a workspace read keeps intervening edits while replacing renamed and deleted rows", () => {
  const before = [edit(2), edit(1, { project: "deleted" })];
  const server = [edit(2, { project: "renamed" }), edit(3)];
  const during = prependActivity(prependActivity(before, edit(3)), edit(4));
  assert.deepEqual(mergeActivity(server, before, during), [edit(4), server[1], server[0]]);
  assert.deepEqual(mergeActivity([], before, during), [edit(4), edit(3)]);
  assert.deepEqual(mergeActivity(server, before, before), [server[1], server[0]]);
});

test("undo can restore a layer removed by a previous entry in Home", () => {
  const deleted = edit(2, { operation: "delete", changed: [], removed: ["line"] });
  const undo = edit(3, { operation: "undo", changed: [] });
  const rows = workspaceActivity([undo, deleted, edit(1)], new Map());
  assert.deepEqual(rows.map((one) => one.canFocus), [false, false, true]);
});

test("a stale history read cannot mask a new edit at a reused version", () => {
  const latest = edit(5, { version: 3, operation: "batch", created: ["gone", "line"], removed: ["gone"] });
  const previous = edit(4, { version: 2, operation: "undo" });
  const older = edit(3, { version: 3 });
  const journal = {
    sequence: 4,
    entries: [
      { transaction: "tx3", position: 3, actor: older.actor, kind: "applied", outcome: older },
      { transaction: "tx4", position: 2, actor: previous.actor, kind: "undone" },
    ],
  };
  const rows = projectActivity([edit(6, { documentId: "another" }), latest, previous, older],
    "one", "a", journal, new Map([["line", "Arrow"]]));
  assert.deepEqual(rows.map((one) => one.transaction), ["tx5", "tx4", "tx3"]);
  assert.deepEqual(rows.map((one) => one.canUndo), [true, false, false]);
  assert.equal(rows[0].kind, "batchApplied");
  assert.equal(rows[0].layerName, "Arrow");
  assert.equal(rows[0].version, 3);
});

test("a cold journal works without a stream and never enables unsafe legacy undo", () => {
  const item = { transaction: "tx1", position: 1, actor: { kind: "agent" }, kind: "applied",
    outcome: { created: ["caption"] }, operation: { op: "create" } };
  const read = (sequence) => projectActivity([], "one", "a", { sequence, entries: [item] }, new Map())[0];
  assert.equal(read(undefined).canUndo, undefined);
  assert.equal(read(1).canUndo, true);
  assert.equal(read(1).operation, "create");
  assert.equal(read(1).canFocus, false);
});

test("each undo and redo names the step that it takes", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (path, init) => {
    calls.push({ path, init });
    return Response.json({ version: 1, undoStep: null, redoStep: null });
  });
  const took = [];
  watchWrites({ looksFor: () => [], took: (...step) => took.push(step.slice(0, 3)) });
  const guard = { agentTransaction: "tx", expectedVersion: 2 };
  await undoAgentStep("a b", "tx", 2);
  await takeStep("a b", "redo", "other");
  await activity();
  assert.equal(calls[0].path, "/api/projects/a%20b/undo");
  const actor = { kind: "human", name: "reference UI" };
  assert.deepEqual(JSON.parse(calls[0].init.body), { actor, ...guard });
  assert.deepEqual(JSON.parse(calls[1].init.body), { actor, expectedTransaction: "other" });
  assert.equal(calls[1].path, "/api/projects/a%20b/redo");
  assert.deepEqual(took, [["a b", "undo", "tx"], ["a b", "redo", "other"]]);
  assert.equal(calls[2].path, "/api/activity");
  assert.equal(calls[2].init.cache, "no-store");
});
