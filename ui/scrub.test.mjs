import test from "node:test";
import assert from "node:assert/strict";
import { scrubValue } from "./.test-dist/scrub.js";

test("scrubbing has a dead zone, fine and coarse steps and field limits", () => {
  const normal = { shiftKey: false, altKey: false };
  assert.equal(scrubValue(10, -2, {}, normal), 10);
  assert.equal(scrubValue(10, 6, {}, normal), 12);
  assert.equal(scrubValue(10, 6, {}, { ...normal, shiftKey: true }), 30);
  assert.equal(scrubValue(10, -6, {}, { ...normal, altKey: true }), 9.8);
  assert.equal(scrubValue(8, -90, { min: 1 }, normal), 1);
  assert.equal(scrubValue(0.9, 60, { step: 0.01, max: 1 }, normal), 1);
  assert.equal(scrubValue(0.7, -9, { step: 0.01 }, normal), 0.67);
});
