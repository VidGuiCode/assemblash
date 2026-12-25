import test from "node:test";
import assert from "node:assert/strict";

import { judgePresses } from "./.test-dist/presses.js";

// A line is [time, what, answer]. "change" is an offer that opens, changes or
// closes, "choice" is a choice of the person in it, or its end, and "shown" is one frame of
// the page: each change waits for its own. Without a word the
// answer is `true`. Between two times, each event has ended.
const down = (pointerId, more) => ({ type: "pointerdown", pointerId, pointerType: "touch", ...more });
const up = (pointerId) => ({ type: "pointerup", pointerId });
const cancel = (pointerId) => ({ type: "pointercancel", pointerId });
const click = (pointerId) => ({ type: "click", pointerId, detail: 1 });
/** The click of a key, and of an assistive tool. */
const bare = { type: "click", pointerId: -1, detail: 0 };
const key = (code, more) => ({ type: "keydown", code, key: code === "Space" ? " " : code, ...more });
const release = (code) => ({ type: "keyup", code });
const [change, choice, shown, blur] = ["change", "choice", "shown", { type: "blur" }];
const repeat = { repeat: true };

const TABLE = {
  "nothing was offered yet": [[10, down(1)], [20, up(1)], [20, click(1), true], [30, key("ArrowLeft", repeat), true]],
  "a pointer, no change": [[1, change], [2, shown], [10, down(1)], [20, up(1)], [20, click(1), true]],
  "a press from before the dialog opened": [[10, down(1)], [20, change], [25, shown], [30, up(1)], [30, click(1), false]],
  "a press during a change, then a new press": [[10, down(1)], [20, change], [25, shown], [30, click(1), false], [40, down(1)], [50, click(1), true]],
  "an offer that looks the same again": [[10, down(1)], [20, change], [21, shown], [30, change], [31, shown], [40, click(1), false]],
  "a dialog that closes below a finger, and what is under it": [[1, change], [2, shown], [10, down(7)], [20, change], [25, shown], [30, up(7)], [30, click(7), false]],
  "a finger, then an arrow key that changes the choice": [[1, change], [2, shown], [10, down(7)], [20, key("ArrowRight")], [20, bare, true], [20, choice], [25, shown], [30, release("ArrowRight")], [40, up(7)], [40, click(7), false]],
  "a press before the page shows the change": [[20, change], [22, down(1)], [30, shown], [40, up(1)], [40, click(1), false]],
  "a click before the page shows the change": [[20, change], [22, down(1)], [24, click(1), false]],
  "a key before the page shows the change": [[20, change], [22, key("Enter")], [22, bare, false]],
  "a choice, and a press for it before the page shows it": [[1, change], [2, shown], [10, down(1)], [20, up(1)], [20, click(1), true], [20, choice], [22, down(1)], [24, up(1)], [24, click(1), true]],
  "the choice of a key, and Enter at once": [[1, change], [2, shown], [10, key("ArrowRight")], [10, bare, true], [10, choice], [11, release("ArrowRight")], [12, key("Enter")], [12, bare, true]],
  "a choice, then a change of another client before the page shows it": [[1, change], [2, shown], [10, down(1)], [20, up(1)], [20, click(1), true], [20, choice], [21, change], [22, down(1)], [24, click(1), false]],
  "a choice and a change of another client in one drawing": [[1, change], [2, shown], [10, down(1)], [20, up(1)], [20, click(1), true], [20, change], [20, choice], [22, down(1)], [24, click(1), false], [30, shown], [30, shown], [40, down(1)], [41, click(1), true]],
  "a choice and a change of another client in the event of the choice": [[1, change], [2, shown], [20, down(1)], [20, click(1), true], [20, choice], [20, change], [22, down(1)], [24, click(1), false]],
  "a change of another client, then a choice, in one frame": [[1, change], [2, shown], [20, change], [21, choice], [22, down(1)], [24, click(1), false], [30, shown], [30, shown], [40, down(1)], [41, click(1), true]],
  "a held Enter, and a change of another client": [[1, change], [2, shown], [10, key("Enter")], [10, bare, true], [15, change], [16, down(1)], [17, click(1), false]],
  "a click that does not count, and a change in it": [[10, down(1)], [20, change], [21, shown], [30, click(1), false], [30, change], [32, down(1)], [33, click(1), false]],
  "a tool chooses while a change of another client does not show yet": [[20, change], [21, bare, true], [21, choice], [22, down(1)], [23, click(1), false], [30, shown], [30, shown], [40, down(1)], [41, click(1), true]],
  "a second change before the page shows the first": [[20, change], [25, change], [26, shown], [27, shown], [30, down(1)], [35, click(1), true]],
  "a press between two changes": [[20, change], [21, shown], [22, down(1)], [25, change], [26, shown], [35, click(1), false]],
  "a busy page gets the press after the change": [[30, change], [31, shown], [40, down(1), true, 10], [41, click(1), false]],
  "the same page, a press after the change": [[30, change], [31, shown], [90, down(1), true, 50], [91, click(1), true]],
  "a clock with another base, zero": [[30, change], [31, shown], [40, down(1), true, 0], [50, click(1), true]],
  "a clock with another base, negative": [[30, change], [31, shown], [40, down(1), true, -9000], [50, click(1), true]],
  "a clock with another base, later than now": [[30, change], [31, shown], [40, down(1), true, 1.8e12], [50, click(1), true]],
  "a page that stopped for eleven seconds": [[1, change], [2, shown], [15600, choice], [15610, down(1), true, 5067], [15700, up(1)], [15700, click(1), false], [15800, down(1)], [15810, click(1), true]],
  "a dialog that the person closes, and the next button at once": [[1, change], [2, shown], [10, down(1)], [20, up(1)], [20, click(1), true], [20, choice], [21, down(1)], [22, up(1)], [22, click(1), true]],
  "a finger is down, and Escape closes the dialog": [[1, change], [2, shown], [10, down(7)], [20, key("Escape")], [20, choice], [40, up(7)], [40, click(7), false]],
  "the person closes a dialog, and another one opens in the same drawing": [[1, change], [2, shown], [20, choice], [20, change], [21, down(1)], [22, click(1), false], [30, shown], [40, down(1)], [41, click(1), true]],
  "a native dialog takes the end of Enter, then a tool": [[1, change], [2, shown], [10, key("Enter")], [10, bare, true], [900, change], [901, shown], [950, bare, true]],
  "a native dialog takes the end of Enter, and Enter is still down": [[1, change], [2, shown], [10, key("Enter")], [10, bare, true], [900, change], [901, shown], [950, key("Enter", repeat), false], [950, bare, false]],
  "a finger that stays down for a long time": [[1, change], [2, shown], [10, down(7)], [60000, up(7)], [60000, click(7), true]],
  "a finger, a change, then a second finger": [[10, down(7)], [20, change], [21, shown], [30, down(8, { isPrimary: false })], [40, click(7), false], [50, click(8), true]],
  "the second finger goes up first": [[10, down(7)], [20, change], [21, shown], [30, down(8, { isPrimary: false })], [40, up(8)], [40, click(8), true], [50, up(7)], [50, click(7), false]],
  "a finger, a change, then a mouse": [[10, down(7)], [20, change], [21, shown], [30, down(1, { pointerType: "mouse", isPrimary: true })], [40, click(1), true], [50, up(7)], [50, click(7), false]],
  "a cancelled finger has no press": [[10, down(7)], [15, cancel(7)], [20, change], [21, shown], [30, click(7), true]],
  "a label makes a second click": [[1, change], [2, shown], [10, down(1)], [20, click(1), true], [20, bare, true]],
  "a label makes a second click, after a change": [[10, down(1)], [15, change], [16, shown], [20, click(1), false], [20, bare, false]],
  "a browser without the number of the pointer, before and after a change": [[10, down(3)], [20, change], [21, shown], [30, up(3)], [30, { type: "click", detail: 1 }, false], [40, down(4)], [50, up(4)], [50, { type: "click", detail: 1 }, true]],
  "the same browser, a tool one second later": [[10, down(3)], [15, up(3)], [15, { type: "click", detail: 1 }, true], [20, change], [21, shown], [1016, { type: "click", detail: 1 }, true]],
  "the same browser, a click just before that": [[10, down(3)], [15, up(3)], [20, change], [21, shown], [1015, { type: "click", detail: 1 }, false]],
  "Enter": [[1, change], [2, shown], [10, key("Enter")], [10, bare, true]],
  "Enter opens the dialog and stays down": [[10, key("Enter")], [10, bare, true], [10, change], [15, shown], [500, key("Enter", repeat), false], [500, bare, false]],
  "Enter closes the dialog and stays down": [[1, change], [2, shown], [10, key("Enter")], [10, bare, true], [10, change], [15, shown], [500, key("Enter", repeat), false], [600, release("Enter")], [700, key("Enter"), true], [700, bare, true]],
  "the click of Enter is an event of its own": [[10, key("Enter")], [12, change], [13, shown], [14, bare, false]],
  "Enter with Cmd whose end nobody saw, then a tool": [[10, key("Enter", { metaKey: true })], [20, change], [21, shown], [30, bare, true]],
  "a repeat of a key that nobody saw go down": [[1, change], [2, shown], [10, key("Enter", repeat), false], [10, bare, false]],
  "a held key, the window loses the keyboard, then its repeats": [[1, change], [2, shown], [10, key("Enter")], [20, blur], [30, key("Enter", repeat), false], [30, bare, false]],
  "Space, no change": [[1, change], [2, shown], [10, key("Space")], [20, release("Space")], [20, bare, true]],
  "Space, a change": [[10, key("Space")], [15, change], [16, shown], [20, release("Space")], [20, bare, false]],
  "Space, a change, then a pointer": [[10, key("Space")], [15, change], [16, shown], [20, down(1)], [25, click(1), true], [30, release("Space")], [30, bare, false]],
  "Enter is down, then Space": [[10, key("Enter")], [15, change], [16, shown], [20, key("Space")], [30, release("Space")], [30, bare, true]],
  "a held arrow key makes one choice": [[1, change], [2, shown], [10, key("ArrowRight")], [10, bare, true], [10, choice], [15, shown], [500, key("ArrowRight", repeat), false]],
  "a tool, no press": [[1, change], [2, shown], [10, bare, true]],
  "a tool, before the page shows the change": [[1, change], [2, bare, true]],
  "a tool that gives number 0": [[1, change], [2, shown], [10, { type: "click", pointerId: 0, detail: 0 }, true]],
  "a tool, while a finger is down since before the change": [[10, down(7)], [20, change], [21, shown], [30, bare, true], [40, click(7), false]],
  "a tool, after a key and a change": [[10, key("Tab")], [12, release("Tab")], [20, change], [21, shown], [30, bare, true]],
  "a click that a program makes": [[10, down(7)], [20, change], [22, { ...click(7), isTrusted: false }, true]],
  "a press that a program makes is none": [[10, { ...down(0), isTrusted: false }], [20, change], [21, shown], [30, down(3)], [35, up(3)], [35, { type: "click", detail: 1 }, true]],
};

function player() {
  let now = 0, ended = [], frames = [];
  const judge = judgePresses({ now: () => now, later: (run) => ended.push(run), shown: (run) => frames.push(run) });
  return {
    judge,
    waiting: () => frames.length,
    play([at, what, counts = true, stamp = at]) {
      if (at !== now) for (const run of ended.splice(0)) run();
      now = at;
      if (what === change) judge.changed();
      else if (what === choice) judge.changed(true);
      // The frames come in their order, so the oldest one is the first.
      // A choice needs none.
      else if (what === shown) frames.shift()?.();
      else assert.equal(judge.counts({ timeStamp: stamp, ...what }), counts, `${JSON.stringify(what)} at ${at}`);
    },
  };
}

for (const [name, lines] of Object.entries(TABLE)) {
  test(`a press: ${name}`, () => { const page = player(); for (const line of lines) page.play(line); });
}

test("presses that ended go away, and those that are down stay", () => {
  const page = player();
  page.play([1, down(1000, { pointerType: "pen" })]);
  for (let i = 0; i < 500; i++) {
    page.play([10 + i * 100, down(i, { isPrimary: true })]);
    page.play([30 + i * 100, up(i)]);
    page.play([30 + i * 100, click(i)]);
    page.play([40 + i * 100, key("Tab")]);
    page.play([50 + i * 100, release("Tab")]);
    assert.ok(page.judge.size <= 13, `${page.judge.size} presses are kept`);
  }
  page.play([60000, change]);
  page.play([60001, shown]);
  page.play([60010, click(1000), false]);
});

test("a finger whose end nobody saw goes away with the next one", () => {
  const page = player();
  for (let i = 0; i < 50; i++) page.play([10 + i, down(i, { isPrimary: true })]);
  assert.equal(page.judge.size, 1);
});
