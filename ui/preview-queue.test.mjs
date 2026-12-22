import test from "node:test";
import assert from "node:assert/strict";

import { PreviewQueue, PreviewStore } from "./.test-dist/preview-queue.js";

const settle = () => new Promise((done) => setImmediate(done));

/** Jobs that end when the test says so, with a log of what started and stopped. */
function bench() {
  const log = [];
  const ends = new Map();
  const job = (key, idle = false) => ({
    key,
    idle,
    run: (signal) => new Promise((done, fail) => {
      log.push(`start ${key}`);
      ends.set(key, done);
      signal.addEventListener("abort", () => { log.push(`cancel ${key}`); fail(new Error("cancelled")); });
    }),
  });
  return { log, job, end: async (key) => { ends.get(key)(); await settle(); } };
}

test("requests run in order, two at a time", async () => {
  const { log, job, end } = bench();
  const queue = new PreviewQueue();
  queue.want([job("a"), job("b"), job("c")]);
  assert.deepEqual(log, ["start a", "start b"]);
  await end("a");
  assert.deepEqual(log, ["start a", "start b", "start c"]);
});

test("a new list cancels what it leaves out and never starts what waited", async () => {
  const { log, job, end } = bench();
  const queue = new PreviewQueue();
  queue.want([job("a"), job("b"), job("c")]);
  queue.want([job("b"), job("d")]);
  assert.deepEqual(log, ["start a", "start b", "cancel a", "start d"]);
  await end("b");
  await end("d");
  assert.equal(queue.busy, false);
  assert.ok(!log.includes("start c"));
});

test("while the view moves, a request that runs can finish", async () => {
  const { log, job, end } = bench();
  const queue = new PreviewQueue();
  queue.want([job("a"), job("b")], { keep: true });
  queue.want([job("c")], { keep: true });
  assert.deepEqual(log, ["start a", "start b"]);
  await end("a");
  assert.deepEqual(log, ["start a", "start b", "start c"]);
});

test("a prefetch waits for the other requests and for a quiet studio", async () => {
  const { log, job, end } = bench();
  let quiet = false;
  let idle = 0;
  const queue = new PreviewQueue({ quiet: () => quiet, onIdle: () => { idle += 1; } });
  queue.want([job("a"), job("near", true), job("far", true)]);
  await end("a");
  assert.deepEqual(log, ["start a"]);
  assert.ok(idle > 0, "a prefetch does not count as work");
  quiet = true;
  queue.pump();
  assert.deepEqual(log, ["start a", "start near"]);
  await end("near");
  assert.deepEqual(log.at(-1), "start far");
});

test("a run that throws frees its place", async () => {
  const queue = new PreviewQueue();
  let ran = 0;
  queue.want([
    { key: "a", idle: false, run: () => { throw new Error("no"); } },
    { key: "b", idle: false, run: () => Promise.reject(new Error("no")) },
    { key: "c", idle: false, run: async () => { ran += 1; } },
  ]);
  await queue.idle();
  await settle();
  assert.equal(ran, 1);
});

function store(limit = 100) {
  const revoked = [];
  let made = 0;
  const kept = new PreviewStore({ limit, createUrl: () => `blob:${++made}`, revokeUrl: (url) => revoked.push(url) });
  return { kept, revoked };
}
const blob = (size) => ({ size });

test("the store keeps a byte limit and drops the image used longest ago", () => {
  const { kept, revoked } = store(100);
  const revision = kept.note("p", 1);
  const other = kept.note("q", 1);
  kept.put("p", revision, 0.5, blob(40));
  kept.put("q", other, 0.5, blob(40));
  assert.equal(kept.best("p", 0.5).url, "blob:1");
  kept.put("p", revision, 1, blob(40));
  assert.deepEqual(revoked, ["blob:2"], "q was used longest ago");
  assert.equal(kept.bytes, 80);
  assert.equal(kept.owns("blob:1"), true);
  assert.equal(kept.owns("blob:2"), false);
});

test("the best image is the wanted scale, else the next larger, else the largest", () => {
  const { kept } = store(1000);
  const revision = kept.note("p", 1);
  for (const scale of [0.125, 1, 0.5]) kept.put("p", revision, scale, blob(1));
  assert.equal(kept.best("p", 0.5).scale, 0.5);
  assert.equal(kept.best("p", 0.25).scale, 0.5);
  assert.equal(kept.best("p", 0.6).scale, 1);
  assert.equal(kept.best("p", 4).scale, 1);
  assert.equal(kept.best("other", 1), null);
});

test("an image of older content is dropped and a late one is refused", () => {
  const { kept, revoked } = store();
  const first = kept.note("p", 4);
  assert.equal(kept.note("p", 4), first, "the same version is the same content");
  kept.put("p", first, 1, blob(10));
  const second = kept.note("p", 5);
  assert.deepEqual(revoked, ["blob:1"]);
  assert.equal(kept.put("p", first, 1, blob(10)), null, "a render of version 4 arrives late");
  // Undo, then another edit: the number 5 again, with other content.
  kept.note("p", 4);
  assert.notEqual(kept.note("p", 5), second);
  const third = kept.revision("p");
  assert.notEqual(kept.note("p", 5, true), third, "changed content with the same number");
});

test("a doubt keeps the images and marks them as unchecked", () => {
  const { kept } = store();
  const revision = kept.note("p", 1);
  kept.put("p", revision, 1, blob(10));
  kept.doubt();
  assert.notEqual(kept.best("p", 1).checked, kept.checking);
  kept.put("p", revision, 1, blob(10));
  assert.equal(kept.best("p", 1).checked, kept.checking);
  assert.equal(kept.size, 1);
  kept.forget((page) => page === "p");
  assert.equal(kept.bytes, 0);
  assert.equal(kept.revision("p"), null);
});
