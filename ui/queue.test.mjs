import test from "node:test";
import assert from "node:assert/strict";

import { ActionQueue } from "./.test-dist/queue.js";
import { goesOn } from "./.test-dist/undo-trail.js";
import { allOrders, did, isTooFar, oldRule, play } from "./undo-orders.mjs";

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

// --- An undo behind a refused edit ---------------------------------------------
//
// The real queue, the real ledger and the real rule, with a small server. The
// expected results come from the rules, and not from the code: an undo that was
// pressed for a refused edit does nothing, and each other press does what
// 1.17.11 did.
// Letters: see `undo-orders.mjs`.

/** The table of the plan. `b3` is the step before the waiting work, and `b2` the one before it. */
for (const [name, order, expected, options] of [
  ["saved", "eu", "e0"], ["saved, two undos", "euu", "e0 b3"], ["saved, undo and redo", "eur", "e0 e0"],
  ["changes nothing", "nu", "b3"], ["changes nothing, two undos", "nuu", "b3 b2"], ["changes nothing, undo and redo", "nur", "b3 b3"],
  ["refused", "xu", "-"], ["refused, two undos", "xuu", "- b3"], ["refused, undo and redo", "xur", "- -"],
  ["two refused, two undos: both do nothing", "xxuu", "- -"], ["two refused, three undos", "xxuuu", "- - b3"],
  ["refused, then saved", "xeu", "e1"], ["refused, then saved, two undos: the second one does nothing", "xeuu", "e1 -"],
  ["refused, then saved, three undos", "xeuuu", "e1 - b3"], ["refused, then saved, undo and redo", "xeur", "e1 e1"],
  ["saved, then refused, two undos", "exuu", "- e0"], ["saved, then refused, undo and redo", "exur", "- -"],
  ["saved, refused, saved, three undos", "exeuuu", "e2 - e0"],
  ["refused, then nothing to change: the undo does nothing", "xnu", "-"], ["refused, then nothing to change, two undos", "xnuu", "- b3"],
  ["refused, then nothing to change, undo and redo", "xnur", "- -"],
  ["saved without an answer", "lu", "-"], ["saved without an answer, two undos", "luu", "- l0"],
  ["saved without an answer, then saved, two undos", "leuu", "e1 l0"],
  ["first edit, saved, two undos", "euu", "off off", { older: 0 }], ["first edit, refused, two undos", "xuu", "off off", { older: 0 }],
  ["another action fails, two undos", "fuu", "- b3"],
  ["another client made a step, two undos", "auu", "asks -"], ["another client made a step, undo and redo", "aur", "asks -"],
  ["the undo got no answer, then undo and redo", "vur", "failed - -"],
  ["refused, redo", "xr", "-", { redos: 1 }], ["refused, nothing to change, redo", "xnr", "r0", { redos: 1 }],
  ["refused, undo, redo, redo", "xurr", "- - r0", { redos: 1 }],
]) {
  test(`undo in a quick order: ${name}`, async () => {
    assert.equal(did(await play(goesOn, order, [], options)), expected);
  });
}

test("the first edit is refused while an old step to redo is there: no key does anything", async () => {
  // Undo is off, because an edit that waits is no step yet. So Redo has nothing to answer and keeps the old step.
  for (const rule of [oldRule, goesOn]) {
    const end = await play(rule, "xuur", [], { older: 0, redos: 1 });
    assert.equal(did(end), "off off -");
    assert.deepEqual([end.undo, end.redo], [[], ["r0"]]);
  }
});

test("a refusal that the person saw before the press does not count", async () => {
  assert.equal(did(await play(goesOn, "xnu", [0, 0, 2])), "b3");
  assert.equal(did(await play(goesOn, "xeuu", [0, 0, 2, 2])), "e1 b3");
});

test("a yes to a question takes its own step only, and never stands for a refused edit", async () => {
  // The undo asks. Then the yes, an edit that is refused, and an undo wait.
  assert.equal(did(await play(goesOn, "auyxnu", [0, 0, 1, 1, 1, 1])), "asks a0 -");
});

// These undos are still for a step that is too old, as in 1.17.11. Before each
// one an answer got lost, or a redo waits, so the trail says nothing.
// For each order: the older steps and the steps to redo at the start.
const tooFar = [["vuuu", [0, 0, 0, 2], [[4, 0], [4, 1]]], ["vvuu", [0, 0, 0, 2], [[4, 0], [4, 1]]],
  ["lxnu", [0, 0, 0, 0], [[1, 0], [1, 1], [4, 0], [4, 1]]], ["rxnu", [0, 0, 0, 0], [[0, 1], [1, 1], [4, 1]]]]
  .flatMap(([order, times, starts]) => starts.map(([older, redos]) => ({ order, times, older, redos })));

for (const { order, times, older, redos } of tooFar) {
  test(`known limit: ${[...order].join(" ")} at ${times.join()} with ${older} older steps and ${redos} to redo is one step too far, as in 1.17.11`, async () => {
    const now = await play(goesOn, order, times, { older, redos }), old = await play(oldRule, order, times, { older, redos });
    assert.ok(now.log.some(isTooFar));
    assert.equal(did(now), did(old));
  });
}

test("known limit a: a redo after the end of an undo that did nothing takes the older step to redo", async () => {
  assert.equal(did(await play(oldRule, "xnur", [0, 0, 0, 3], { redos: 1 })), "b3 b3");
  const now = await play(goesOn, "xnur", [0, 0, 0, 3], { redos: 1 });
  assert.equal(did(now), "- r0");
  assert.equal(now.undo.at(-1), "r0", "Undo brings it back");
});

// The same cause with more actions: the undo that stopped leaves one redo without a step, and a later redo takes the older one.
for (const [order, older, before, after] of [["xnuurr", 4, "b3 b2 b2 b3", "- b3 b3 r0"], ["xnuxrr", 1, "b0 - b0", "- - r0"], ["xnufrr", 1, "b0 - b0", "- - r0"]]) {
  test(`known limit a: ${[...order].join(" ")}, all waiting: the last redo takes the older step to redo`, async () => {
    const old = await play(oldRule, order, [], { older, redos: 1 }), end = await play(goesOn, order, [], { older, redos: 1 });
    assert.deepEqual([did(old), did(end)], [before, after]);
    assert.deepEqual([old.redo, end.redo], [["r0"], []]);
    assert.equal(end.undo.at(-1), "r0", "Undo takes it away again");
  });
}

// These two are not limit a. In 1.17.11 the first undo goes out for the older step too, and only the cut connection keeps that step.
test("known limit: a redo between two undos of a refused edit, and a cut connection", async () => {
  assert.deepEqual((await play(oldRule, "xnuru", [], { older: 1 })).undo, [], "with a good connection 1.17.11 ends the same");
  assert.deepEqual((await play(goesOn, "xnuru", [], { older: 1 })).undo, []);
  assert.deepEqual((await play(oldRule, "xnvru", [], { older: 1 })).undo, ["b0"]);
  const now = await play(goesOn, "xnvru", [], { older: 1 });
  assert.deepEqual([now.undo, now.redo], [[], ["b0"]], "Redo brings it back");
});
test("known limit: after an edit without an answer, a later undo takes it", async () => {
  const times = [0, 0, 0, 0, 0, 3];
  assert.equal(did(await play(oldRule, "xnuluu", times, { older: 1 })), "b0 - off");
  assert.equal(did(await play(oldRule, "xnuluu", times)), "b3 - l3", "with more older steps 1.17.11 does it too");
  const now = await play(goesOn, "xnuluu", times, { older: 1 });
  assert.equal(did(now), "- - l3");
  assert.deepEqual([now.undo, now.redo], [["b0"], ["l3"]], "Redo brings it back");
});

test("known limit b: an action that fails between two undos of a refused edit: both do nothing, and the next one works", async () => {
  assert.equal(did(await play(oldRule, "xnufu")), "b3 -");
  assert.equal(did(await play(goesOn, "xnufu")), "- -");
  assert.equal(did(await play(goesOn, "xnufuu", [0, 0, 0, 0, 0, 5])), "- - b3");
});

test("known limit c: behind an edit without an answer and a refused one the undo does nothing, and the next one works", async () => {
  assert.equal(did(await play(oldRule, "luxnu", [0, 0, 0, 0, 2])), "- l0");
  assert.equal(did(await play(goesOn, "luxnu", [0, 0, 0, 0, 2])), "- -");
  assert.equal(did(await play(goesOn, "luxnuu", [0, 0, 0, 0, 2, 5])), "- - l0");
});

test("known limit: an undo behind an undo that did nothing, whose refused edit is settled, takes an older step", async () => {
  // The trail of the second undo starts after the first refused edit. In 1.17.11 both undos take an older step.
  const times = [0, 0, 0, 1, 1, 1];
  assert.equal(did(await play(oldRule, "xnuxnu", times)), "b3 b2");
  assert.equal(did(await play(goesOn, "xnuxnu", times)), "- b3");
  assert.equal(did(await play(goesOn, "xnuxnu")), "- -");
});

test("all orders of up to four actions, at all times of the presses", async () => {
  const { cases, corrected, far, lost, more, silent } = await allOrders();
  assert.ok(cases > 150_000, `${cases} cases`);
  assert.deepEqual([...new Set(far)].sort(), tooFar.map(({ order, times, older, redos }) => `${order} ${times.join()} ${older} ${redos}`).sort(), "a step that is too old");
  assert.deepEqual(lost, [], "1.17.11 took the correct step, and now nothing happens");
  // Limit a. And in 1.17.11 the first undo of `xnvu` goes out for a step that is too old, and gets no answer.
  // Now it does not go out, so the second one takes the step that it was pressed for.
  assert.deepEqual(more.sort(), [1, 4].flatMap((older) => [`xnur 0,0,0,3 ${older} 1: the meant one`,
    ...["0,0,0,0", "0,0,0,1", "0,0,0,2"].flatMap((times) => [0, 1].map((redos) => `xnvu ${times} ${older} ${redos}: the meant one`))]).sort(), "a step that no press of 1.17.11 took");
  assert.deepEqual(silent, [], "nothing, and no reason");
  assert.ok(corrected > 0);
});
