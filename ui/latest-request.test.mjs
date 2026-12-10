import assert from "node:assert/strict";
import test from "node:test";

import { LatestRequest } from "./.test-dist/latest-request.js";

/** A run that stays in flight until the test finishes or cancels it. */
function held() {
  const calls = [];
  const run = (signal) => new Promise((resolve, reject) => {
    const call = { signal, resolve, aborted: false };
    calls.push(call);
    signal.addEventListener("abort", () => {
      call.aborted = true;
      reject(Object.assign(new Error("aborted"), { name: "AbortError" }));
    });
  });
  return { calls, run };
}

const turn = () => new Promise((resolve) => setImmediate(resolve));

test("the same request in flight starts nothing new", async () => {
  const slot = new LatestRequest();
  const { calls, run } = held();
  slot.request("a", run);
  slot.request("a", run);
  slot.request("a", run);
  await turn();
  assert.equal(calls.length, 1);
  assert.equal(slot.pendingKey, "a");
  calls[0].resolve();
  await slot.idle();
  assert.equal(slot.pendingKey, null);
});

test("a newer request cancels the one in flight and starts at once", async () => {
  const slot = new LatestRequest();
  const { calls, run } = held();
  slot.request("a", run);
  await turn();
  slot.request("b", run);
  await turn();
  assert.equal(calls.length, 2);
  assert.equal(calls[0].aborted, true, "the replaced request is cancelled");
  assert.equal(calls[1].aborted, false);
  assert.equal(slot.pendingKey, "b");
  calls[1].resolve();
  await slot.idle();
});

test("a burst of replacements does not start one render each", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let now = 0;
  const slot = new LatestRequest({ now: () => now, maxSpacing: 400 });
  const { calls, run } = held();
  // One finished request teaches the slot that a render takes a second.
  slot.request("first", run);
  await turn();
  now = 1000;
  calls[0].resolve();
  await slot.idle();

  slot.request("a", run);
  await turn();
  assert.equal(calls.length, 2, "a request that replaces nothing starts at once");
  for (const key of ["b", "c", "d", "e"]) {
    now += 10;
    slot.request(key, run);
  }
  await turn();
  assert.equal(calls.length, 2, "replacements inside the spacing wait");
  assert.equal(calls[1].aborted, true);
  assert.equal(slot.pendingKey, "e");
  now = 1400;
  t.mock.timers.tick(400);
  await turn();
  assert.equal(calls.length, 3, "only the newest replacement starts");
  assert.equal(calls[2].aborted, false);
  calls[2].resolve();
  await slot.idle();
  assert.equal(slot.pendingKey, null);
});

test("cancel stops the request in flight and the one about to start", async () => {
  const idle = [];
  const slot = new LatestRequest({ onIdle: () => idle.push(true) });
  const { calls, run } = held();
  slot.request("a", run);
  await turn();
  slot.cancel();
  assert.equal(calls[0].aborted, true);
  assert.equal(slot.pendingKey, null);
  assert.equal(idle.length, 1);
  await slot.idle();
  slot.cancel();
  assert.equal(idle.length, 1, "an idle slot reports nothing");
});

test("a run that throws frees the slot", async () => {
  const idle = [];
  const slot = new LatestRequest({ onIdle: () => idle.push(true) });
  slot.request("a", async () => { throw new Error("refused"); });
  await slot.idle();
  assert.equal(slot.pendingKey, null);
  assert.equal(idle.length, 1);
  const { calls, run } = held();
  slot.request("b", run);
  await turn();
  assert.equal(calls.length, 1);
  calls[0].resolve();
  await slot.idle();
  assert.equal(idle.length, 2);
});
