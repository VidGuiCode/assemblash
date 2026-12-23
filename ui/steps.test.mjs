import test from "node:test";
import assert from "node:assert/strict";

import { StepLedger } from "./.test-dist/steps.js";

const step = (transaction, kind = "human", request) => ({ transaction, actor: { kind }, ...(request ? { request } : {}) });
const state = (undo, redo = null) => ({ undoStep: undo, redoStep: redo });
const take = (transaction) => ({ take: transaction });
const look = { look: true };

/** A server with one stack, as the engine keeps it. */
class Server {
  done = [];
  undone = [];
  constructor(...steps) { this.done = steps; }
  state() { return state(this.done.at(-1) ?? null, this.undone.at(-1) ?? null); }
  write(one) { this.done.push(one); this.undone = []; }
  move(direction) {
    const [from, to] = direction === "undo" ? [this.done, this.undone] : [this.undone, this.done];
    to.push(from.pop());
    return this.state();
  }
}

/** Presses until the ledger asks. Answers how many steps it took. */
function run(ledger, server, direction) {
  for (let count = 0; ; count++) {
    const next = ledger.next(direction);
    if (next.look) return count;
    const actual = server.state()[`${direction}Step`];
    assert.equal(actual?.transaction, next.take, "the server has the step that the ledger names");
    ledger.took(direction, next.take, server.move(direction));
  }
}

test("a person alone goes back and forward through everything, also after a reload", () => {
  const server = new Server(step("a"), step("b"), step("c"));
  let ledger = new StepLedger(server.state());
  server.write(step("d"));
  ledger.wrote("d");
  assert.equal(run(ledger, server, "undo"), 4);
  // A reload with every step undone.
  ledger = new StepLedger(server.state());
  assert.equal(run(ledger, server, "redo"), 4);
  assert.equal(run(ledger, server, "undo"), 4);
  assert.equal(run(ledger, server, "redo"), 4);
});

test("a reload in the middle keeps both directions free of questions", () => {
  const server = new Server(step("a"), step("b"), step("c"));
  server.move("undo");
  const ledger = new StepLedger(server.state());
  assert.equal(run(ledger, server, "redo"), 1);
  assert.equal(run(ledger, server, "undo"), 3);
});

test("the step of an agent is asked, on top and below the person's own", () => {
  const server = new Server(step("a"), step("x", "agent"));
  const ledger = new StepLedger(server.state());
  assert.deepEqual(ledger.next("undo"), look);
  server.write(step("b"));
  ledger.wrote("b");
  assert.equal(run(ledger, server, "undo"), 1);
  assert.deepEqual(ledger.next("undo"), look);
  // The person confirms it. The step below it is from the opening.
  ledger.took("undo", "x", server.move("undo"));
  assert.equal(run(ledger, server, "undo"), 1);
  // A confirmed step can come back without a question.
  assert.equal(run(ledger, server, "redo"), 3);
});

test("a later step of another client is never expected", () => {
  const server = new Server(step("a"));
  const ledger = new StepLedger(server.state());
  server.write(step("other"));
  // The ledger names the step that the person saw, and the server refuses it.
  assert.deepEqual(ledger.next("undo"), take("a"));
  assert.equal(ledger.find(server.state()), false);
  // Below the person's own next step, it is asked, also when it is from a person.
  server.write(step("b"));
  ledger.wrote("b");
  ledger.took("undo", "b", server.move("undo"));
  assert.deepEqual(ledger.next("undo"), look);
});

test("when another client took back the person's step, the older one is not taken", () => {
  const server = new Server(step("a"));
  const ledger = new StepLedger(server.state());
  server.write(step("b"));
  ledger.wrote("b");
  server.move("undo");
  assert.deepEqual(ledger.next("undo"), take("b"));
  assert.equal(ledger.find(server.state()), false);
  // The step to redo is one that the person did not undo.
  assert.deepEqual(ledger.next("redo"), look);
});

test("a write without an answer is found by its request id only", () => {
  const server = new Server(step("a"));
  const ledger = new StepLedger(server.state());
  ledger.lostWrite("r1");
  assert.equal(ledger.find(server.state()), false);
  // Another Studio window makes the same kind of change.
  const other = new Server(step("a"), step("w", "human", "r9"));
  assert.equal(ledger.find(other.state()), false);
  server.write(step("b", "human", "r1"));
  assert.equal(ledger.find(server.state()), true);
  assert.equal(run(ledger, server, "undo"), 2);
});

test("a lost write below a saved one is still the person's own", () => {
  const server = new Server(step("a"));
  const ledger = new StepLedger(server.state());
  ledger.lostWrite("r1");
  server.write(step("b", "human", "r1"));
  server.write(step("c"));
  ledger.wrote("c");
  assert.equal(run(ledger, server, "undo"), 3);
});

test("an undo without an answer counts one time", () => {
  for (const arrived of [true, false]) {
    const server = new Server(step("a"), step("b"), step("c"));
    const ledger = new StepLedger(server.state());
    ledger.lost("undo", "c");
    if (arrived) server.move("undo");
    assert.equal(ledger.find(server.state()), arrived);
    assert.deepEqual(ledger.next("undo"), take(arrived ? "b" : "c"));
    assert.equal(run(ledger, server, "undo"), arrived ? 2 : 3);
    ledger.lost("redo", "a");
    assert.deepEqual(ledger.next("redo"), take("a"));
    server.move("redo");
    assert.equal(ledger.find(server.state()), true);
    assert.equal(run(ledger, server, "redo"), 2);
  }
});

test("an own change ends the redo steps, and no step is no question about one", () => {
  const server = new Server(step("a"));
  const ledger = new StepLedger(server.state());
  ledger.took("undo", "a", server.move("undo"));
  assert.deepEqual(ledger.next("redo"), take("a"));
  ledger.wrote("b");
  assert.deepEqual(ledger.next("redo"), look);
  ledger.none("undo");
  assert.deepEqual(ledger.next("undo"), look);
});
