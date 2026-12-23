import test from "node:test";
import assert from "node:assert/strict";

import { ActionQueue, refusedLast } from "./.test-dist/queue.js";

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
  const read = queue.outcome("follow", async () => {}, { background: true, edits: null });
  const action = queue.outcome("edit", async () => {}, { edits: "p" });
  await Promise.all([read, action]);
  assert.deepEqual(states, [
    { active: true, background: true },
    { active: true, background: false },
    { active: false, background: false },
  ]);
});

// --- the end of an edit, for an undo, a redo or a copy behind it ----------------

/**
 * Plays actions that all wait, as `startStep` and `duplicateProjectFlow` use
 * the queue. The answer lists what an undo or a redo took: `A`, `B` ... are
 * edits of this run, and `older` is a step from before it.
 */
async function orders(list) {
  const queue = new ActionQueue();
  const gate = deferred();
  queue.enqueue({ label: "gate", coalesceKey: null, reads: true, edits: null, run: () => gate.promise });
  const done = ["older"], undone = ["undone before"], took = [], steps = [];
  let copies = 0, questions = 0;
  const no = () => { throw new Error("refused"); };
  const add = (edits, run, key = null) => queue.enqueue({ label: "one", coalesceKey: key, edits, run });
  const step = (direction, fate) => {
    const before = queue.editsBefore("p"), asked = questions;
    const last = steps.filter((one) => !one.settled).at(-1);
    const opposite = last && last.direction !== direction ? last : null;
    const own = { direction, done: false, settled: false };
    steps.push(own);
    add("p", async () => {
      if (refusedLast(before) || questions !== asked || opposite && !opposite.done) return "nothing";
      if (fate === "refused") no();
      if (fate === "asks") { questions++; return "nothing"; }
      const [from, to] = direction === "undo" ? [done, undone] : [undone, done];
      own.done = true;
      const taken = from.pop();
      if (!taken) return "nothing";
      to.push(taken);
      took.push(taken);
      return "saved";
    }).then(() => { own.settled = true; });
  };
  for (const [what, name] of list.map((one) => one.split(" "))) {
    if (what === "edit") add("p", async () => { done.push(name); undone.length = 0; return "saved"; });
    if (what === "refused") add("p", async () => no());
    if (what === "same") add("p", async () => "nothing");
    if (what === "replaced") { add("p", async () => { done.push("replaced"); return "saved"; }, "key"); add("p", async () => no(), "key"); }
    if (what === "elsewhere") add("q", async () => no());
    if (what === "font") add(null, async () => no());
    if (what === "undo" || what === "redo") step(what, name);
    if (what === "copy") {
      const since = queue.mark("p");
      add(null, async () => { if (name === "fails") no(); if (!queue.refusedSince("p", since)) copies++; });
    }
  }
  gate.resolve();
  await queue.enqueue({ label: "end", coalesceKey: null, edits: null, run: async () => {} });
  return { took: took.join(), copies };
}

for (const [list, took, copies = 0] of [
  ["edit A, undo", "A"],
  ["refused, undo", ""],
  // Finding 4 of the review: the older layer went.
  ["refused, copy, undo", "", 0],
  ["refused, copy, redo", "", 0],
  ["edit A, copy, undo", "A", 1],
  ["edit A, copy fails, undo", "A"],
  ["edit A, font, undo", "A"],
  ["refused, font, undo", ""],
  ["refused, same, undo", ""],
  ["edit A, same, undo", "A"],
  ["same, undo", "older"],
  ["edit A, refused, undo", ""],
  ["refused, edit A, undo", "A"],
  ["replaced, undo", ""],
  ["replaced, copy", "", 0],
  ["elsewhere, undo", "older"],
  ["elsewhere, copy", "", 1],
  ["refused, undo, undo", ""],
  ["refused, refused, undo, undo", ""],
  ["refused, undo, undo, redo", ""],
  ["edit A, undo, redo", "A,A"],
  ["edit A, undo, undo", "A,older"],
  ["refused, redo", ""],
  ["edit A, undo refused, redo", ""],
  ["edit A, undo refused, undo", ""],
  ["undo refused, edit A, undo", "A"],
  ["edit A, undo asks, undo", ""],
  ["refused, copy, copy, undo", "", 0],
  ["refused, edit A, copy", "", 0],
  ["copy, refused", "", 1],
  // As in 1.17.7. The second undo is for the refused edit.
  ["refused, edit B, undo, undo", "B,older"],
]) {
  test(`all wait: ${list}`, async () => {
    assert.deepEqual(await orders(list.split(", ")), { took, copies });
  });
}

test("an edit that is refused while the name of a copy is typed stops the copy", async () => {
  const queue = new ActionQueue();
  const since = queue.mark("p");
  await queue.enqueue({ label: "one", coalesceKey: null, edits: "p", run: async () => { throw new Error("first"); } });
  await queue.enqueue({ label: "two", coalesceKey: null, edits: "p", run: async () => { throw new Error("second"); } });
  await queue.enqueue({ label: "three", coalesceKey: null, edits: "p", run: async () => "saved" });
  assert.equal(queue.refusedSince("p", since).error.message, "first", "the first reason explains the ones behind it");
  assert.equal(queue.refusedSince("p", queue.mark("p")), null, "the person saw these");
  assert.equal(queue.refusedSince("q", 0), null);
});

test("a copy still holds the page open", async () => {
  const queue = new ActionQueue();
  const gate = deferred();
  const copy = queue.enqueue({ label: "copy", coalesceKey: null, edits: null, run: () => gate.promise });
  assert.equal(queue.writing, true);
  assert.deepEqual(queue.editsBefore("p"), []);
  gate.resolve();
  await copy;
});
