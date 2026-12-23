import test from "node:test";
import assert from "node:assert/strict";

import { readings, StepLedger } from "./.test-dist/steps.js";

const step = (transaction, kind = "human", request) => ({ transaction, actor: { kind }, ...(request ? { request } : {}) });
const state = (undo, redo = null) => ({ undoStep: undo, redoStep: redo });
const take = (transaction) => ({ take: transaction });
const look = { look: true };

/** A server with one stack, as the engine keeps it. */
class Server {
  done = [];
  undone = [];
  constructor(...steps) { this.done = steps; }
  /** Each step that undo and redo can reach. */
  all() { return [...this.done, ...this.undone].map((one) => one.transaction); }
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
  const server = new Server(step("s1"), step("s2"), step("s3"));
  let ledger = new StepLedger(server.state(), server.all());
  server.write(step("s5"));
  ledger.wrote("s5");
  assert.equal(run(ledger, server, "undo"), 4);
  // A reload with every step undone.
  ledger = new StepLedger(server.state(), server.all());
  assert.equal(run(ledger, server, "redo"), 4);
  assert.equal(run(ledger, server, "undo"), 4);
  assert.equal(run(ledger, server, "redo"), 4);
});

test("a reload in the middle keeps both directions free of questions", () => {
  const server = new Server(step("a"), step("b"), step("c"));
  server.move("undo");
  const ledger = new StepLedger(server.state(), server.all());
  assert.equal(run(ledger, server, "redo"), 1);
  assert.equal(run(ledger, server, "undo"), 3);
});

test("the step of an agent is asked, on top and below the person's own", () => {
  const server = new Server(step("a"), step("x", "agent"));
  const ledger = new StepLedger(server.state(), server.all());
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
  const ledger = new StepLedger(server.state(), server.all());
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
  const ledger = new StepLedger(server.state(), server.all());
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
  const ledger = new StepLedger(server.state(), server.all());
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
  const ledger = new StepLedger(server.state(), server.all());
  ledger.lostWrite("r1");
  server.write(step("b", "human", "r1"));
  server.write(step("c"));
  ledger.wrote("c");
  assert.equal(run(ledger, server, "undo"), 3);
});

test("an undo without an answer counts one time", () => {
  for (const arrived of [true, false]) {
    const server = new Server(step("a"), step("b"), step("c"));
    const ledger = new StepLedger(server.state(), server.all());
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
  const ledger = new StepLedger(server.state(), server.all());
  ledger.took("undo", "a", server.move("undo"));
  assert.deepEqual(ledger.next("redo"), take("a"));
  ledger.wrote("b");
  assert.deepEqual(ledger.next("redo"), look);
  ledger.none("undo");
  assert.deepEqual(ledger.next("undo"), look);
});

test("a step that another client made after the opening is asked, also when the clock went back", () => {
  // The ids sort by time. The new step has the lowest one.
  const server = new Server(step("txn_5"), step("txn_6"));
  const ledger = new StepLedger(server.state(), server.all());
  server.write(step("txn_1"));
  server.write(step("txn_7"));
  ledger.wrote("txn_7");
  assert.equal(run(ledger, server, "undo"), 1);
  assert.deepEqual(ledger.next("undo"), look);
});

test("a step that another client made and took back after the opening is asked before a redo", () => {
  const server = new Server(step("a"), step("b"));
  const ledger = new StepLedger(server.state(), server.all());
  server.write(step("other"));
  server.move("undo");
  // The person takes back the last step and brings it back.
  for (const direction of ["undo", "redo"]) {
    assert.deepEqual(ledger.next(direction), take("b"));
    ledger.took(direction, "b", server.move(direction));
  }
  assert.deepEqual(ledger.next("redo"), look);
});

test("a request id finds a lost write one time", () => {
  for (const found of ["by a read", "by an undo of the step above"]) {
    const server = new Server(step("a"));
    const ledger = new StepLedger(server.state(), server.all());
    ledger.lostWrite("r1");
    server.write(step("w", "human", "r1"));
    if (found === "by a read") assert.equal(ledger.find(server.state()), true);
    else {
      server.write(step("b"));
      ledger.wrote("b");
      ledger.took("undo", "b", server.move("undo"));
    }
    ledger.took("undo", "w", server.move("undo"));
    // Another client brings it back. The person did not see that.
    server.move("redo");
    assert.equal(ledger.find(server.state()), false);
    assert.deepEqual(ledger.next("undo"), take("a"));
  }
});

test("an agent that copies a request id is not the person", () => {
  const server = new Server(step("a"));
  const ledger = new StepLedger(server.state(), server.all());
  ledger.lostWrite("r1");
  server.write(step("x", "agent", "r1"));
  assert.equal(ledger.find(server.state()), false);
  ledger.lostWrite("r2");
  server.write(step("w", "human", "r2"));
  assert.equal(ledger.find(server.state()), true);
  server.write(step("y", "human", "r2"));
  assert.equal(ledger.find(server.state()), false);
});

test("a lost undo above a lost edit that was saved: the redo is not asked", () => {
  const server = new Server();
  const ledger = new StepLedger(server.state(), server.all());
  ledger.lostWrite("r1");
  server.write(step("w", "human", "r1"));
  server.write(step("b"));
  ledger.wrote("b");
  ledger.lost("undo", "b");
  server.move("undo");
  assert.deepEqual(ledger.next("redo"), look);
  assert.equal(ledger.find(server.state()), true);
  assert.deepEqual(ledger.next("redo"), take("b"));
  ledger.took("redo", "b", server.move("redo"));
  assert.equal(run(ledger, server, "undo"), 2);
});

/**
 * A model of one window, the server and the other clients. Each project is a
 * random row of actions from a fixed seed, so a failure comes again.
 *
 * The rules:
 * - Without a question, the window takes only a step that it made, that was
 *   there when it opened, or that the person confirmed.
 * - A person alone never gets a question.
 *
 * The other clients, people and agents, send again each request id that the
 * server shows them. `shown` is a server that shows the ids to everybody.
 * One reading looks for LIMIT ids only, as the real one looks for 100.
 */
const LIMIT = 2;
function play(seed, { alone, shown = false, limited = false, count = 40 }) {
  // mulberry32
  let at = seed;
  const random = () => {
    at = at + 0x6d2b79f5 | 0;
    let mix = Math.imul(at ^ at >>> 15, 1 | at);
    mix = mix + Math.imul(mix ^ mix >>> 7, 61 | mix) ^ mix;
    return ((mix ^ mix >>> 14) >>> 0) / 4294967296;
  };
  const pick = (...all) => all[Math.floor(random() * all.length)];
  const server = new Server();
  const log = [];
  let made = 0, requests = 0, ledger, allowed, ids = [];
  const seen = (find = []) => {
    const named = (one) => {
      const id = one && ids.find(([transaction]) => transaction === one.transaction)?.[1];
      return one && step(one.transaction, one.actor.kind, id && (shown || find.includes(id)) ? id : undefined);
    };
    const { undoStep, redoStep } = server.state();
    return state(named(undoStep) ?? null, named(redoStep) ?? null);
  };
  // An answer to an undo looks one time. Before a question, each id is looked for.
  const own = () => seen(readings(ledger.looksFor(), LIMIT)[0]);
  const ownForQuestion = () => {
    let list;
    for (const ids of readings(ledger.looksFor(), LIMIT)) {
      list = seen(ids);
      if (list.undoStep?.request !== undefined) break;
    }
    return list;
  };
  const make = (kind, request) => {
    const one = step(`t${++made}`, kind);
    server.write(one);
    if (request) ids.push([one.transaction, request]);
    // The server keeps some ids only. A person alone does not reach the limit.
    if (!alone) ids = ids.slice(-4);
    return one.transaction;
  };
  const open = () => {
    allowed = new Set([...server.done, ...server.undone].filter((one) => one.actor.kind === "human").map((one) => one.transaction));
    ledger = new StepLedger(seen(), server.all());
  };
  const fail = (what) => assert.fail(`${what}, seed ${seed}: ${log.join(", ")}`);
  const take = (direction, transaction, fate) => {
    if (fate === "not sent") return ledger.lost(direction, transaction);
    server.move(direction);
    if (fate === "no answer") ledger.lost(direction, transaction); else ledger.took(direction, transaction, own());
  };
  const ask = (direction) => {
    const next = server.state()[`${direction}Step`];
    if (!next) return ledger.none(direction);
    if (alone) fail(`a question for a person alone about ${direction}`);
    if (random() < 0.4) return;
    const fate = pick("answer", "no answer", "not sent");
    log.push(`yes ${fate}`);
    allowed.add(next.transaction);
    take(direction, next.transaction, fate);
  };
  // The same rounds as in the Studio page.
  const press = (direction, fate) => {
    for (let round = 0; round < 2; round++) {
      const next = ledger.next(direction);
      if (next.take) {
        if (fate === "not sent") return ledger.lost(direction, next.take);
        if (server.state()[`${direction}Step`]?.transaction === next.take) {
          if (!allowed.has(next.take)) fail(`${direction} takes the step of another client`);
          return take(direction, next.take, fate);
        }
      }
      if (!ledger.find(limited ? own() : ownForQuestion())) break;
    }
    ask(direction);
  };
  for (let first = Math.floor(random() * 5); first > 0; first--) make(alone ? "human" : pick("human", "agent"));
  for (let back = Math.floor(random() * 4); back > 0 && server.done.length; back--) server.move("undo");
  open();
  for (let done = 0; done < count; done++) {
    const who = alone || random() < 0.6 ? "own" : pick("human", "agent");
    const what = pick("write", "write", "undo", "undo", "redo", "redo", "open");
    if (who !== "own") {
      log.push(`${who} ${what}`);
      const { undoStep, redoStep } = seen();
      const copies = [undoStep, redoStep].map((one) => one?.request).filter(Boolean);
      // The editor starts again: it does not know the ids any more.
      if (what === "open") ids = [];
      else if (what === "write") make(who, copies.length ? pick(...copies) : undefined);
      else if (server.state()[`${what}Step`]) server.move(what);
      continue;
    }
    const fate = pick("answer", "answer", "no answer", "not sent");
    if (what === "open") { if (random() < 0.4) { log.push("open"); open(); } continue; }
    log.push(`${what} ${fate}`);
    if (what !== "write") { press(what, fate); continue; }
    const request = `r${++requests}`;
    if (fate === "not sent") { ledger.lostWrite(request); continue; }
    const transaction = make("human", request);
    allowed.add(transaction);
    if (fate === "answer") ledger.wrote(transaction); else ledger.lostWrite(request);
  }
}
const SEEDS = Number(process.env.STEP_SEEDS ?? 1500);

test("random work of several clients: no step of another client without a question", () => {
  for (let seed = 1; seed <= SEEDS; seed++) play(seed, { alone: false });
});

test("random work of a person alone, with lost answers and reloads: no question", () => {
  for (let seed = 1; seed <= SEEDS; seed++) play(seed, { alone: true });
});

test("the model finds the fault when only the newest ids are looked for", () => {
  assert.throws(() => { for (let seed = 1; seed <= 1500; seed++) play(seed, { alone: true, limited: true }); }, /a question for a person alone/);
});

test("each id is looked for, the newest first", () => {
  assert.deepEqual(readings([]), [[]]);
  assert.deepEqual(readings(["a", "b", "c", "d", "e"], 2), [["d", "e"], ["b", "c"], ["a"]]);
  assert.deepEqual(readings(Array.from({ length: 250 }, (_, at) => at)).map((one) => one.length), [100, 100, 50]);
});

test("a lost write that an undo showed without its id is found later, and the redo stays", () => {
  const server = new Server();
  const ledger = new StepLedger(server.state(), server.all());
  ledger.lostWrite("r1");
  server.write(step("w", "human", "r1"));
  server.write(step("b"));
  ledger.wrote("b");
  server.move("undo");
  ledger.took("undo", "b", state(step("w"), step("b")));
  assert.deepEqual(ledger.next("undo"), look);
  assert.equal(ledger.find(server.state()), true);
  assert.deepEqual([ledger.next("undo"), ledger.next("redo")], [take("w"), take("b")]);
});

test("the model finds the fault when the server shows a request id to everybody", () => {
  assert.throws(() => { for (let seed = 1; seed <= 1500; seed++) play(seed, { alone: false, shown: true }); }, /takes the step of another client/);
});
