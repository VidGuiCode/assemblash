import test from "node:test";
import assert from "node:assert/strict";

import { judgePresses } from "./.test-dist/presses.js";

// One line is [event, what shows]. "turn" ends the event that runs, as the
// browser does. The answer of a click is `true` when it counts.
const down = (pointerId) => ({ type: "pointerdown", pointerId });
const cancel = (pointerId) => ({ type: "pointercancel", pointerId });
const click = (pointerId) => ({ type: "click", pointerId, detail: 1 });
const tool = { type: "click", pointerId: -1, detail: 0 };
const press = (code, repeat = false) => ({ type: "keydown", code, repeat });
const release = (code) => ({ type: "keyup", code });
const turn = "turn";
const [A, B, closed] = ["a", "b", null];

const TABLE = [
  ["a pointer, nothing changes", [[down(1), A], turn, [click(1), A, true]]],
  ["a pointer, a change during the press", [[down(1), A], turn, [click(1), B, false]]],
  ["a pointer, a new press after the change", [[down(1), A], turn, [click(1), B, false], turn, [down(1), B], turn, [click(1), B, true]]],
  ["a pointer, a change and the same drawing again", [[down(1), A], turn, [click(1), A, true]]],
  ["a finger, a change, then Tab, then the finger goes up", [[down(7), A], turn, [press("Tab"), B], turn, [release("Tab"), B], turn, [click(7), B, false]]],
  ["the same, and no turn ends between the events", [[down(7), A], [press("Tab"), B], [release("Tab"), B], [click(7), B, false]]],
  ["a finger, a change, then a second finger", [[down(7), A], turn, [down(8), B], turn, [click(7), B, false], turn, [click(8), B, true]]],
  ["a second finger does not lend its press", [[down(7), A], turn, [down(8), B], turn, [click(8), B, true], turn, [click(7), B, false]]],
  ["a finger that is lost", [[down(7), A], turn, [cancel(7), A], turn, [click(7), A, false]]],
  ["a press from before the dialog opened", [[down(1), closed], turn, [click(1), A, false]]],
  ["a pointer that nobody saw go down", [[click(3), A, false]]],
  ["Enter", [[press("Enter"), A], [tool, A, true]]],
  ["Enter that opened the dialog, and its repeat", [[press("Enter"), closed], turn, [press("Enter", true), A], [tool, A, false]]],
  ["a repeat of a press that nobody saw", [[press("Enter", true), A], [tool, A, false]]],
  ["Space, nothing changes", [[press("Space"), A], turn, [release("Space"), A], [tool, A, true]]],
  ["Space, a change during the press", [[press("Space"), A], turn, [release("Space"), B], [tool, B, false]]],
  ["Space, a change, then a pointer goes down and up", [[press("Space"), A], turn, [down(1), B], turn, [click(1), B, true], turn, [release("Space"), B], [tool, B, false]]],
  ["Space, a change, then Tab, then Space goes up", [[press("Space"), A], turn, [press("Tab"), B], turn, [release("Space"), B], [tool, B, false]]],
  ["a held arrow key, a change between two repeats", [[press("ArrowRight"), A], [tool, A, true], turn, [press("ArrowRight", true), B], [tool, B, false]]],
  ["a label makes a second click", [[down(1), A], turn, [click(1), A, true], [tool, A, true]]],
  ["a label makes a second click, after a change", [[down(1), A], turn, [click(1), B, false], [tool, B, false]]],
  ["a tool, no press", [[tool, A, true]]],
  ["a tool, after an earlier press and a change", [[down(1), A], turn, [click(1), A, true], turn, [tool, B, true]]],
  ["a tool, after a press that ended beside a control", [[down(1), A], turn, [tool, B, true]]],
  ["a tool, after a key and a change", [[press("Tab"), A], turn, [release("Tab"), A], turn, [tool, B, true]]],
  ["a tool, while a finger is down since before the change", [[down(7), A], turn, [tool, B, true], turn, [click(7), B, false]]],
  ["a click without a pointer number", [[{ type: "pointerdown" }, A], turn, [{ type: "click", detail: 1 }, B, false]]],
];

for (const [name, events] of TABLE) {
  test(`a press: ${name}`, () => {
    let waiting = [];
    const judge = judgePresses((run) => waiting.push(run));
    for (const one of events) {
      if (one === turn) { for (const run of waiting.splice(0)) run(); continue; }
      const [event, shows, counts] = one;
      assert.equal(judge(event, shows), counts ?? true, `${JSON.stringify(event)} on ${shows}`);
    }
  });
}
