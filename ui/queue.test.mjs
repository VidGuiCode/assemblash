import test from "node:test";
import assert from "node:assert/strict";

import { ActionQueue } from "./.test-dist/queue.js";

/** A promise the test resolves when it chooses to. */
function deferred() {
  let resolve;
  const promise = new Promise((settled) => { resolve = settled; });
  return { promise, resolve };
}

const settle = () => new Promise((done) => setTimeout(done, 0));

test("a rapid burst of actions runs every one of them, in order", async () => {
  const queue = new ActionQueue();
  const ran = [];
  const finished = [];
  for (let i = 0; i < 20; i++) {
    finished.push(queue.enqueue({
      label: `action ${i}`,
      coalesceKey: null,
      run: async () => { ran.push(i); },
    }));
  }
  await Promise.all(finished);
  assert.deepEqual(ran, Array.from({ length: 20 }, (_, i) => i));
});

test("an action queued while another runs waits for it, then runs", async () => {
  const queue = new ActionQueue();
  const first = deferred();
  const order = [];
  const firstDone = queue.enqueue({
    label: "slow",
    coalesceKey: null,
    run: () => first.promise.then(() => { order.push("slow"); }),
  });
  const secondDone = queue.enqueue({
    label: "quick",
    coalesceKey: null,
    run: async () => { order.push("quick"); },
  });
  await settle();
  assert.deepEqual(order, []);
  first.resolve();
  await Promise.all([firstDone, secondDone]);
  assert.deepEqual(order, ["slow", "quick"]);
});

test("a newer same-key action replaces an undelivered older one", async () => {
  const queue = new ActionQueue();
  const gate = deferred();
  const ran = [];
  const superseded = [];

  const blocker = queue.enqueue({
    label: "blocker",
    coalesceKey: null,
    run: () => gate.promise,
  });

  const older = queue.enqueue({
    label: "older",
    coalesceKey: "update:layer_1:fontSize",
    run: async () => { ran.push("older"); },
    onSuperseded: () => { superseded.push("older"); },
  });
  const newer = queue.enqueue({
    label: "newer",
    coalesceKey: "update:layer_1:fontSize",
    run: async () => { ran.push("newer"); },
    onSuperseded: () => { superseded.push("newer"); },
  });

  gate.resolve();
  await Promise.all([blocker, older, newer]);
  assert.deepEqual(ran, ["newer"]);
  assert.deepEqual(superseded, ["older"]);
});

test("coalescing never moves an edit past an action queued after it", async () => {
  // [opacity .5, undo, opacity .7]: replacing the first edit would run the
  // undo before any opacity change, and the undo would revert a different,
  // earlier transaction. Only the last waiting action may be replaced.
  const queue = new ActionQueue();
  const gate = deferred();
  const ran = [];
  const blocker = queue.enqueue({ label: "blocker", coalesceKey: null, run: () => gate.promise });
  const first = queue.enqueue({
    label: "opacity .5",
    coalesceKey: "update:layer_1:opacity",
    run: async () => { ran.push("opacity .5"); },
  });
  const undo = queue.enqueue({ label: "undo", coalesceKey: null, run: async () => { ran.push("undo"); } });
  const second = queue.enqueue({
    label: "opacity .7",
    coalesceKey: "update:layer_1:opacity",
    run: async () => { ran.push("opacity .7"); },
  });
  gate.resolve();
  await Promise.all([blocker, first, undo, second]);
  assert.deepEqual(ran, ["opacity .5", "undo", "opacity .7"]);
});

test("actions with different coalesce keys never replace each other", async () => {
  const queue = new ActionQueue();
  const gate = deferred();
  const ran = [];
  const blocker = queue.enqueue({ label: "blocker", coalesceKey: null, run: () => gate.promise });
  const a = queue.enqueue({
    label: "set size",
    coalesceKey: "update:layer_1:fontSize",
    run: async () => { ran.push("size"); },
  });
  const b = queue.enqueue({
    label: "set colour",
    coalesceKey: "update:layer_1:color",
    run: async () => { ran.push("colour"); },
  });
  gate.resolve();
  await Promise.all([blocker, a, b]);
  assert.deepEqual(ran.sort(), ["colour", "size"]);
});

test("a refusal reports through onError and never discards the actions behind it", async () => {
  const queue = new ActionQueue();
  const ran = [];
  const errors = [];
  const finished = [
    queue.enqueue({
      label: "refused",
      coalesceKey: null,
      run: async () => { throw new Error("protected layer"); },
      onError: (error) => { errors.push(String(error)); },
    }),
    queue.enqueue({
      label: "after",
      coalesceKey: null,
      run: async () => { ran.push("after"); },
    }),
  ];
  await Promise.all(finished);
  assert.deepEqual(ran, ["after"]);
  assert.equal(errors.length, 1);
  assert.match(errors[0] ?? "", /protected layer/);
});

test("the queue never rejects: a failed action's promise still resolves", async () => {
  const queue = new ActionQueue();
  const done = queue.enqueue({
    label: "refused",
    coalesceKey: null,
    run: async () => { throw new Error("no"); },
  });
  await assert.doesNotReject(done);
});

test("active reports work outstanding until the queue drains", async () => {
  const queue = new ActionQueue();
  const seen = [];
  queue.onActiveChange = (active) => { seen.push(active); };
  const gate = deferred();
  const done = queue.enqueue({ label: "slow", coalesceKey: null, run: () => gate.promise });
  await settle();
  gate.resolve();
  await done;
  assert.deepEqual(seen, [true, false]);
});

test("every settlement is reported with its label and outcome", async () => {
  const queue = new ActionQueue();
  const settlements = [];
  queue.onSettled = (settlement) => { settlements.push(settlement); };
  await queue.enqueue({ label: "fine", coalesceKey: null, run: async () => {} });
  await queue.enqueue({
    label: "bad",
    coalesceKey: null,
    run: async () => { throw new Error("x"); },
  });
  const labels = settlements.map((one) => `${one.label}:${one.ok}`);
  assert.deepEqual(labels, ["fine:true", "bad:false"]);
  assert.equal(typeof settlements[0]?.waitedMs, "number");
  assert.equal(typeof settlements[0]?.ranMs, "number");
});

test("a throwing observer cannot break dispatch", async () => {
  const queue = new ActionQueue();
  queue.onActiveChange = () => { throw new Error("observer bug"); };
  queue.onSettled = () => { throw new Error("observer bug"); };
  const ran = [];
  await queue.enqueue({ label: "still runs", coalesceKey: null, run: async () => { ran.push(1); } });
  assert.deepEqual(ran, [1]);
});

test("a background refresh preserves the refusal indicator until a user action starts", async () => {
  const queue = new ActionQueue();
  const states = [];
  queue.onActiveChange = (active, background) => states.push({ active, background });
  const read = queue.outcome("follow", async () => {}, { background: true });
  const action = queue.outcome("edit", async () => {});
  await Promise.all([read, action]);
  assert.deepEqual(states, [
    { active: true, background: true },
    { active: true, background: false },
    { active: false, background: false },
  ]);
});

// --- a copy, which must have each edit that the page showed ----------------------

const failing = (edits, message = "refused") => ({ label: "edit", coalesceKey: null, edits, run: async () => { throw new Error(message); } });
const passing = (edits) => ({ label: "edit", coalesceKey: null, edits, run: async () => {} });

test("a watch has the first refusal of an edit of its project, from its start on", async () => {
  const queue = new ActionQueue();
  await queue.enqueue(failing("p", "before"));
  const gate = deferred();
  queue.enqueue({ label: "runs", coalesceKey: null, edits: "p", run: async () => { await gate.promise; throw new Error("first"); } });
  queue.enqueue(failing("q"));
  const watch = queue.watchEdits("p"), other = queue.watchEdits("r");
  assert.equal(watch.refused, null, "the person saw the refusals from before");
  gate.resolve();
  await queue.enqueue(failing("p", "second"));
  assert.equal(watch.refused.error.message, "first", "the first reason explains the ones behind it");
  assert.equal(other.refused, null);
  other.stop();
  await queue.enqueue(failing("r"));
  assert.equal(other.refused, null);
});

test("what is not an edit of the project does not stop a copy", async () => {
  const queue = new ActionQueue();
  const watch = queue.watchEdits("p");
  queue.enqueue(passing("p"));
  queue.enqueue(failing(undefined));
  await queue.outcome("follow", async () => { throw new Error("read"); }, { background: true });
  assert.equal(watch.refused, null);
  await queue.outcome("runs", async () => { throw new Error("runs"); }, { edits: "p" });
  assert.equal(watch.refused.error.message, "runs");
});

test("an edit that a newer one replaced counts with the end of the newer one", async () => {
  const queue = new ActionQueue();
  const gate = deferred();
  queue.enqueue({ label: "gate", coalesceKey: null, reads: true, run: () => gate.promise });
  const watch = queue.watchEdits("p");
  queue.enqueue({ ...passing("p"), coalesceKey: "same" });
  const last = queue.enqueue({ ...failing("p"), coalesceKey: "same" });
  gate.resolve();
  await last;
  assert.equal(watch.refused.error.message, "refused");
});

test("an undo behind a copy that fails is for nothing, as behind each failed action", async () => {
  // As `startStep` does it. Finding 1 of the review: the undo took the saved step before.
  const queue = new ActionQueue();
  const gate = deferred();
  queue.enqueue({ label: "copy", coalesceKey: null, run: async () => { await gate.promise; throw new Error("projectExists"); } });
  const before = queue.lastWrite;
  let taken = 0;
  const undo = queue.enqueue({ label: "undo", coalesceKey: null, edits: "p", run: async () => { if (!before?.failed) taken++; } });
  gate.resolve();
  await undo;
  assert.equal(taken, 0);
});

// --- Undo for the very first edit --------------------------------------------

test("an edit of the project waits from its start to its end", async () => {
  const queue = new ActionQueue();
  const first = deferred(), second = deferred(), ends = [];
  queue.onSettled = ({ label }) => ends.push([label, queue.editWaits("p")]);
  assert.equal(queue.editWaits("p"), false);
  queue.enqueue({ label: "one", coalesceKey: null, edits: "p", run: () => first.promise });
  assert.equal(queue.editWaits("p"), true, "it runs");
  assert.equal(queue.editWaits("q"), false, "another project");
  const last = queue.enqueue({ label: "two", coalesceKey: null, edits: "p", run: async () => { await second.promise; throw new Error("refused"); } });
  first.resolve();
  await settle();
  assert.equal(queue.editWaits("p"), true);
  second.resolve();
  await last;
  assert.deepEqual(ends, [["one", true], ["two", false]], "at its own end an edit does not wait any more");
  assert.equal(queue.editWaits("p"), false);
});

test("an undo, a redo and a read are no edit that waits", async () => {
  const queue = new ActionQueue();
  const gate = deferred();
  queue.enqueue({ label: "undo", coalesceKey: null, edits: "p", step: true, run: () => gate.promise });
  queue.enqueue({ label: "copy", coalesceKey: null, run: async () => {} });
  const last = queue.enqueue({ label: "follow", coalesceKey: null, background: true, reads: true, run: async () => {} });
  assert.equal(queue.editWaits("p"), false);
  gate.resolve();
  await last;
});

test("an edit that a newer one replaced does not wait, and the newer one does", async () => {
  const queue = new ActionQueue();
  const gate = deferred();
  queue.enqueue({ label: "gate", coalesceKey: null, reads: true, run: () => gate.promise });
  queue.enqueue({ ...passing("p"), coalesceKey: "same" });
  const last = queue.enqueue({ ...passing("p"), coalesceKey: "same" });
  assert.equal(queue.editWaits("p"), true);
  gate.resolve();
  await last;
  assert.equal(queue.editWaits("p"), false);
});
