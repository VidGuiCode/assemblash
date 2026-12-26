// The undo queue in a small world: the real queue, the real ledger and a rule
// for the presses, with a server of a few lines. `queue.test.mjs` uses it. The
// check of all orders runs in some threads, so that it stays short.
//   e edit, saved            u undo                       a another client makes a step
//   x edit, refused          v undo, not made, no answer  y yes to the question
//   n edit, changes nothing  r redo                       z no to the question
//   l edit, saved, no answer f another action, fails
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

import { ActionQueue } from "./.test-dist/queue.js";
import { StepLedger } from "./.test-dist/steps.js";
import { goesOn, newPress } from "./.test-dist/undo-trail.js";

function deferred() {
  let resolve;
  const promise = new Promise((settled) => { resolve = settled; });
  return { promise, resolve };
}

/** The rule of 1.17.11, to compare with. */
export const oldRule = (press, at, asked) => !at.before?.failed && !asked && !(at.opposite && !at.opposite.done);

/**
 * Runs the actions of `order`. `times` says for each one how many actions
 * before it were settled when the person did it. Without it, all of them wait.
 * Answers for each action what became of it, and the steps at the end.
 */
export async function play(rule, order, times = [], { older = 4, redos = 0 } = {}) {
  const server = { undo: Array.from({ length: older }, (_, i) => `b${i}`), redo: Array.from({ length: redos }, (_, i) => `r${i}`), requests: new Map() };
  const info = (id) => id === undefined ? null
    : { transaction: id, actor: { kind: id[0] === "a" ? "agent" : "human" }, ...(server.requests.has(id) ? { request: server.requests.get(id) } : {}) };
  const steps = () => ({ undoStep: info(server.undo.at(-1)), redoStep: info(server.redo.at(-1)) });
  const ledger = new StepLedger(steps(), [...server.undo, ...server.redo]);
  const queue = new ActionQueue();
  const waiting = [], presses = new Set(), log = [];
  let questions = 0, question = null;
  const add = (one, options, body, after = () => {}) => {
    const gate = deferred();
    const end = queue.enqueue({ label: one.letter, coalesceKey: null, ...options, run: async () => { await gate.promise; body(); }, onError: () => { one.failed = true; } });
    waiting.push({ one, gate, end: end.then(after) });
  };
  let settled = 0;
  const next = async () => {
    const { gate, end } = waiting[settled];
    gate.resolve();
    await end;
    settled += 1;
  };
  const ask = (one, direction) => {
    const step = steps()[`${direction}Step`];
    if (!step) { ledger.none(direction); one.empty = true; return; }
    questions += 1;
    question = { direction, id: step.transaction };
    one.asks = step.transaction;
  };
  /** The server takes the step with this name, or says that another one is next. */
  const take = (one, direction, id, lost) => {
    const [from, to] = direction === "undo" ? [server.undo, server.redo] : [server.redo, server.undo];
    if (from.at(-1) !== id) return false;
    const fate = queue.runningFor("p");
    if (lost) { ledger.lost(direction, id); fate.lost = true; throw new Error("no answer"); }
    to.push(from.pop());
    ledger.took(direction, id, steps());
    fate.took = one.took = id;
    return true;
  };
  /** What the person sees, with each waiting action as if it works. */
  const seen = () => {
    const undo = [...server.undo], redo = [...server.redo];
    const move = (id, from, to) => { if (from.includes(id)) to.push(...from.splice(from.indexOf(id), 1)); };
    for (const { one } of waiting.slice(settled)) {
      if (one.edit) { if (one.edit !== "none") { undo.push(one.edit); redo.length = 0; } }
      else if (one.direction === "undo") move(one.meant, undo, redo);
      else if (one.direction === "redo") move(one.meant, redo, undo);
    }
    return { undo, redo };
  };
  const press = (one, direction, lost) => {
    const before = seen()[direction];
    one.direction = direction;
    one.meant = before.at(-1) ?? null;
    one.below = before.slice(0, -1);
    // As `startStep` in `app.ts`.
    const asked = questions, last = [...presses].at(-1);
    const at = { before: queue.lastWrite, opposite: last && last.direction !== direction ? last : null, trail: queue.trail("p") };
    const own = newPress("p", direction);
    presses.add(own);
    add(one, { edits: "p", step: { direction } }, () => {
      if (!rule(own, at, questions !== asked)) { one.nothing = own.asked ? "question" : "refused"; return; }
      for (let round = 0; round < 2; round += 1) {
        const known = ledger.next(direction);
        if (known.take && take(one, direction, known.take, lost)) break;
        if (!ledger.find(steps())) { ask(one, direction); break; }
        if (round === 1) ask(one, direction);
      }
      own.done = questions === asked;
      own.asked = !own.done;
    }, () => presses.delete(own));
  };
  for (const [i, letter] of [...order].entries()) {
    while (settled < Math.min(times[i] ?? 0, waiting.length)) await next();
    const one = { letter }, id = `${letter}${i}`;
    log.push(one);
    if (letter === "a") { server.undo.push(id); server.redo = []; continue; }
    if ("yz".includes(letter) !== Boolean(question)) { one.skipped = true; continue; } // the question has the keyboard
    if (letter === "z") { question = null; continue; }
    if (letter === "y") {
      const { direction, id: named } = question;
      question = null;
      Object.assign(one, { direction, meant: named, below: [] });
      add(one, { edits: "p", step: { direction, named: true } }, () => { if (!take(one, direction, named)) ask(one, direction); });
    } else if ("uvr".includes(letter)) {
      const direction = letter === "r" ? "redo" : "undo";
      const other = [...presses].some((step) => step.direction !== direction);
      // The button of `drawUndoState`: an edit that waits does not switch Undo on.
      if (!server[direction].length && !other) { one.skipped = true; continue; }
      press(one, direction, letter === "v");
    } else if (letter === "f") {
      add(one, {}, () => { throw new Error("the name is not free"); });
    } else {
      one.edit = letter === "n" ? "none" : id;
      add(one, { edits: "p" }, () => {
        if (letter === "x") throw new Error("refused");
        if (letter === "n") return;
        server.undo.push(id);
        server.redo = [];
        if (letter === "l") {
          server.requests.set(id, `q${i}`);
          ledger.lostWrite(`q${i}`);
          queue.runningFor("p").lost = true;
          throw new Error("no answer");
        }
        queue.runningFor("p").made.push(id);
        ledger.wrote(id);
        question = null; // an own edit closes it
      });
    }
  }
  while (settled < waiting.length) await next();
  return { log, undo: server.undo, redo: server.redo };
}

/** What each undo and redo did: the step, "asks", "empty", "-" (nothing, with a message) or "failed". */
export const did = ({ log }) => log.filter(({ letter }) => "uvry".includes(letter))
  .map((one) => one.skipped ? "off" : one.took ?? (one.asks ? "asks" : one.empty ? "empty" : one.nothing ? "-" : "failed")).join(" ");

/** Whether an undo took a step below the one that it was pressed for. */
export const isTooFar = (one) => one.direction === "undo" && Boolean(one.took) && one.below.includes(one.took);

/** Each order that starts with one of the letters of this part, with the new rule and with the one of 1.17.11. */
async function someOrders(part, parts) {
  const orders = function* (n) { if (!n) yield ""; else for (const head of orders(n - 1)) for (const letter of "exnlfuvrayz") yield head + letter; };
  const moments = function* (n, i = 0, low = 0) { if (i === n) yield []; else for (let at = low; at <= i; at += 1) for (const rest of moments(n, i + 1, at)) yield [at, ...rest]; };
  const far = [], lost = [], more = [], silent = [];
  let cases = 0, corrected = 0;
  for (let n = 1; n <= 4; n += 1) for (const order of orders(n)) {
    if ("exnlfuvrayz".indexOf(order[0]) % parts !== part) continue;
    // An action behind the last press changes nothing for it, but another client and an answer can.
    if (!/[uvr]/.test(order) || /[exnlf]$/.test(order)) continue;
    for (const times of moments(n)) for (const older of [0, 1, 4]) for (const redos of [0, 1]) {
      const old = await play(oldRule, order, times, { older, redos }), now = await play(goesOn, order, times, { older, redos });
      const name = `${order} ${times.join()} ${older} ${redos}`;
      cases += 1;
      const before = new Set(old.log.filter((one) => one.took).map((one) => `${one.direction} ${one.took}`));
      for (const one of now.log) if (one.took && !before.has(`${one.direction} ${one.took}`)) more.push(`${name}: ${one.took === one.meant ? "the meant one" : "another one"}`);
      now.log.forEach((one, i) => {
        const was = old.log[i];
        if (isTooFar(one)) far.push(name);
        if (isTooFar(was) && !one.took) corrected += 1;
        if (was.took && was.took === was.meant && one.meant === was.meant && !one.took) lost.push(name);
        if (one.direction && !one.took && !one.asks && !one.empty && !one.nothing && !one.failed) silent.push(name);
      });
    }
  }
  return { cases, corrected, far, lost, more, silent };
}

/** All orders of up to four actions, at all times of the presses, with 0, 1 and 4 older steps, with and without a step to redo. */
export async function allOrders(parts = 4) {
  const results = await Promise.all(Array.from({ length: parts }, (_, part) => new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { undoOrders: { part, parts } } });
    worker.once("message", resolve);
    worker.once("error", reject);
  })));
  const all = (key) => results.flatMap((one) => one[key]);
  const sum = (key) => results.reduce((total, one) => total + one[key], 0);
  return { cases: sum("cases"), corrected: sum("corrected"), far: all("far"), lost: all("lost"), more: all("more"), silent: all("silent") };
}

if (!isMainThread && workerData?.undoOrders) parentPort.postMessage(await someOrders(workerData.undoOrders.part, workerData.undoOrders.parts));
