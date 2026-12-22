import test from "node:test";
import assert from "node:assert/strict";

import { PreviewQueue, PreviewStore, RETRY_DELAYS, RetryPlan } from "./.test-dist/preview-queue.js";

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
  const third = kept.content("p");
  assert.notEqual(kept.note("p", 5, true), third, "changed content with the same number");
});

test("a doubt keeps the images, and none of them is current", () => {
  const { kept, revoked } = store();
  const first = kept.note("p", 1);
  kept.note("q", 1);
  const other = kept.content("q");
  kept.put("p", first, 1, blob(10));
  kept.doubt((page) => page === "p");
  assert.notEqual(kept.content("p"), first, "the content has a new number with the same version");
  assert.equal(kept.content("q"), other, "another page is not in doubt");
  assert.equal(kept.best("p", 1).content, first, "the old image can show until the answer");
  assert.deepEqual(revoked, []);
  assert.equal(kept.note("p", 1), kept.content("p"), "the page list does not take the doubt away");
  // The answer to a request from before the doubt can be old too.
  assert.notEqual(kept.put("p", first, 0.5, blob(10)), null);
  assert.notEqual(kept.best("p", 0.5).content, kept.content("p"));
  kept.put("p", kept.content("p"), 1, blob(10));
  assert.equal(kept.best("p", 1).content, kept.content("p"));
  assert.equal(kept.put("p", first, 1, blob(10)), null, "a late answer does not replace a newer one");
  kept.forget((page) => page === "p");
  assert.equal(kept.bytes, 0);
  assert.equal(kept.content("p"), null);
});

test("newer content comes before a better scale", () => {
  const { kept } = store();
  const first = kept.note("p", 1);
  kept.put("p", first, 1, blob(10));
  kept.doubt();
  kept.put("p", kept.content("p"), 0.5, blob(10));
  assert.equal(kept.best("p", 1).scale, 0.5);
});

test("a certain change ends the use of each older image", () => {
  const { kept } = store();
  const first = kept.note("p", 1);
  kept.doubt();
  const second = kept.content("p");
  assert.equal(kept.usable("p", first), true);
  kept.note("p", 2);
  assert.equal(kept.usable("p", first), false);
  assert.equal(kept.usable("p", second), false);
  assert.equal(kept.usable("p", kept.content("p")), true);
  assert.equal(kept.usable("unknown", 1), false);
});

test("a failed request waits longer each time and is given up after the last wait", () => {
  const plan = new RetryPlan();
  assert.equal(plan.next("job"), 0);
  let now = 1000;
  for (const wait of RETRY_DELAYS) {
    assert.equal(plan.failed("job", "p", now, false), now + wait);
    now += wait;
  }
  assert.equal(plan.failed("job", "p", now, false), null);
  assert.equal(plan.next("job"), null);
  assert.equal(plan.next("other"), 0);
  assert.ok(RETRY_DELAYS.every((wait, at) => at === 0 || wait > RETRY_DELAYS[at - 1]));
});

test("a page that comes into view starts new, but a refusal stays", () => {
  const plan = new RetryPlan();
  for (let time = 0; time <= RETRY_DELAYS.length; time += 1) plan.failed("lost", "p", 0, false);
  plan.failed("gone", "p", 0, true);
  plan.failed("far", "q", 0, false);
  plan.seen("p");
  assert.equal(plan.next("lost"), 0);
  assert.equal(plan.next("gone"), null);
  assert.equal(plan.next("far"), RETRY_DELAYS[0]);
  plan.clear();
  assert.equal(plan.next("gone"), 0);
});
