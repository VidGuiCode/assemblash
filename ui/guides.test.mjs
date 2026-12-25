import assert from "node:assert/strict";
import { test } from "node:test";
import { draggedPosition, editedGuides, guidesOf, layoutOffers, layoutLines, LAYOUTS, sameLayout, guidesOperation, GuideProblem, MAX_GUIDES, onPage } from "./.test-dist/guides.js";
import { formatNumber, numberText, readNumber, setLocale } from "./.test-dist/i18n.js";
import { GuideGesture } from "./.test-dist/guide-gesture.js";

const v = (position, more = {}) => ({ axis: "vertical", position, ...more });
const h = (position) => ({ axis: "horizontal", position });
const canvas = (guides) => ({ width: 600, height: 800, ...(guides === undefined ? {} : { guides }) });
const fault = (edit, on) => {
  try { editedGuides(edit, on); } catch (error) {
    assert.ok(error instanceof GuideProblem);
    return error.fault;
  }
  return null;
};

test("an edit changes one guide and keeps what others changed", () => {
  const seen = v(120, { label: "column" });
  const now = canvas([h(5), { axis: "diagonal", angle: 45 }, seen, v(300)]);
  assert.deepEqual(editedGuides({ kind: "move", guide: seen, position: 130.5 }, now),
    [h(5), { axis: "diagonal", angle: 45 }, v(130.5, { label: "column" }), v(300)]);
  assert.deepEqual(editedGuides({ kind: "add", axis: "horizontal", position: 0 }, now).at(-1), h(0));
  assert.deepEqual(editedGuides({ kind: "remove", guide: h(5) }, now).length, 3);
  // Clear removes the guides that the person saw, and no other.
  assert.deepEqual(editedGuides({ kind: "clear", guides: [h(5), seen] }, now), [{ axis: "diagonal", angle: 45 }, v(300)]);
  assert.equal(now.guides.length, 4, "the document stays");
  assert.deepEqual(guidesOperation({ kind: "add", axis: "vertical", position: 1 }, canvas()), { op: "updateCanvas", guides: [v(1)] });
});

test("an edit of a guide that another client changed is refused", () => {
  assert.equal(fault({ kind: "move", guide: v(120), position: 1 }, canvas([v(121)])), "gone");
  assert.equal(fault({ kind: "remove", guide: v(120) }, canvas()), "gone");
  assert.equal(fault({ kind: "move", guide: v(120), position: 1 }, canvas([v(120, { label: "new" })])), "gone");
});

test("positions, duplicates and limits follow the engine", () => {
  for (const position of [0, 600, 33.25]) assert.equal(fault({ kind: "add", axis: "vertical", position }, canvas()), null);
  for (const position of [-0.1, 600.1, NaN, Infinity]) assert.equal(fault({ kind: "add", axis: "vertical", position }, canvas()), "outside");
  assert.equal(fault({ kind: "add", axis: "horizontal", position: 800 }, canvas()), null);
  assert.equal(fault({ kind: "add", axis: "vertical", position: 5 }, canvas([v(5)])), "duplicate");
  assert.equal(fault({ kind: "add", axis: "horizontal", position: 5 }, canvas([v(5)])), null);
  assert.equal(fault({ kind: "move", guide: v(5), position: 9 }, canvas([v(5), v(9)])), "duplicate");
  const full = Array.from({ length: MAX_GUIDES }, (_, at) => v(at));
  assert.equal(fault({ kind: "add", axis: "vertical", position: 599 }, canvas(full)), "tooMany");
  assert.equal(fault({ kind: "move", guide: v(5), position: 599 }, canvas(full)), null);
  assert.ok(Object.is(editedGuides({ kind: "add", axis: "vertical", position: -0 }, canvas())[0].position, 0));
});

test("a value of another program shows nothing and only a clear removes it", () => {
  for (const guides of ["grid", 7, { columns: 3 }]) {
    assert.deepEqual(guidesOf(canvas(guides)), []);
    assert.equal(fault({ kind: "add", axis: "vertical", position: 1 }, canvas(guides)), "unreadable");
    assert.deepEqual(editedGuides({ kind: "clear", guides: [] }, canvas(guides)), []);
  }
  assert.deepEqual(guidesOf(canvas([null, 3, { axis: "vertical" }, { axis: "vertical", position: "1" }, v(2)])), [v(2)]);
  assert.equal(onPage(canvas(), v(600)), true);
  assert.equal(onPage(canvas(), v(601)), false);
});

/** Runs `check` in one interface language. */
function inLanguage(language, check) {
  const before = { window: globalThis.window, document: globalThis.document, Element: globalThis.Element };
  globalThis.window = Object.assign(new EventTarget(), { localStorage: { setItem() {} } });
  globalThis.document = { documentElement: {}, querySelectorAll: () => [] };
  globalThis.Element = class {};
  try {
    setLocale(language);
    check();
  } finally {
    setLocale("en");
    Object.assign(globalThis, before);
  }
}

test("a typed number follows the interface language", () => {
  const cases = {
    en: { read: { "1,500": 1500, "1,500.25": 1500.25, "1234567.5": 1234567.5, "1,234,567": 1234567, " 33.25 ": 33.25, ".5": 0.5, "12.": 12, "-3": -3, "\u22123": -3, "+4": 4, "0": 0, "-0": 0 },
      not: ["1.500,25", "12,5", "1,50", "1,5000", "15,00", "0,500", "01,500", "1234,567", "1,234567", "1 500", "1.500.000", "1,500,", ",500", "1.5,000"] },
    de: { read: { "1.500": 1500, "1.500,25": 1500.25, "33,25": 33.25, ",5": 0.5, "1500": 1500, "1.234.567,5": 1234567.5 },
      not: ["1,500.25", "12.5", "33.25", "0.500", "1.50", "1.5000", "1 500", "1,500,000", ".5"] },
    fr: { read: { "1\u202f500": 1500, "1\u202f500,25": 1500.25, "1\u00a0500": 1500, "1 500": 1500, "33,25": 33.25, "1500": 1500 },
      not: ["1.500", "33.25", "1 50", "1  500", "0 500", "1,500,25", "15 00"] },
  };
  for (const [language, { read, not }] of Object.entries(cases)) {
    inLanguage(language, () => {
      for (const [text, value] of Object.entries(read)) assert.ok(Object.is(readNumber(text), value), `${language}: ${text} gave ${readNumber(text)}`);
      for (const text of [...not, "", "-", "1e3", "0x10", "12 px", "Infinity", "NaN", "--1"]) assert.equal(readNumber(text), null, `${language}: ${text}`);
      // What a ruler shows and what a field shows reads back as the same number.
      for (const value of [0, 7, 999, 1000, 1500, 12345, 1234567, -2500, 33.25, 1234.5]) assert.equal(readNumber(formatNumber(value)), value, `${language}: ${formatNumber(value)}`);
      for (const value of [0, 0.1, 1 / 3, 1500, 1234.56789, 0.0000001234, -0.5, 5000]) assert.equal(readNumber(numberText(value)), value, `${language}: ${numberText(value)}`);
    });
  }
  assert.equal(numberText(1500.5), "1500.5");
  inLanguage("de", () => assert.equal(numberText(1500.5), "1500,5"));
});

test("a drag gives whole pixels, both edges, and nothing off the page", () => {
  assert.equal(draggedPosition(110.4, 100, 1, 600), 10);
  assert.equal(draggedPosition(100, 100, 2, 600), 0);
  assert.equal(draggedPosition(93, 100, 2, 600), 0);
  assert.equal(draggedPosition(91, 100, 2, 600), null);
  assert.equal(draggedPosition(1306, 100, 2, 600), 600);
  assert.equal(draggedPosition(1309, 100, 2, 600), null);
  assert.equal(draggedPosition(100 + 601, 100, 2, 300.5), 300.5);
  assert.equal(draggedPosition(10, 0, 0, 600), null);
});

// --- the drag ------------------------------------------------------------------

function stage() {
  const events = new EventTarget();
  globalThis.window = events;
  const log = { commits: [], clicks: 0, drawn: [], captured: false };
  const state = { target: "page-1", page: { from: 0, scale: 1, size: 600 } };
  const gesture = new GuideGesture({
    target: () => state.target,
    isShown: (target) => target === state.target,
    page: () => state.page,
    overRuler: (_axis, x) => x < 20 && state.ruler === true,
    capture: (_id, on) => { log.captured = on; },
    draw: (drag) => log.drawn.push(drag && { ...drag }),
    commit: (edit, target) => log.commits.push([edit, target]),
    click: () => { log.clicks += 1; },
  });
  const event = (type, x, more = {}) => Object.assign(new Event(type), { pointerId: 1, clientX: x, clientY: 50, button: 0, isPrimary: true, ...more });
  const send = (type, x, more) => events.dispatchEvent(event(type, x, more));
  return { gesture, log, state, send, begin: (guide, x = 100) => gesture.begin(event("pointerdown", x), "vertical", guide) };
}

test("one drag makes one edit for the page where it began", () => {
  const { gesture, log, send, begin } = stage();
  begin(null);
  for (const x of [120, 140, 160]) send("pointermove", x);
  send("pointerup", 180);
  send("pointerup", 180);
  assert.deepEqual(log.commits, [[{ kind: "add", axis: "vertical", position: 180 }, "page-1"]]);
  assert.equal(gesture.active, false);
  assert.equal(log.captured, false);
  assert.equal(log.drawn.at(-1), null);
});

test("a press without a move is a click below the guide, and no move is no edit", () => {
  const { log, send, begin } = stage();
  begin(v(100));
  send("pointerup", 102);
  assert.equal(log.clicks, 1);
  begin(null);
  send("pointerup", 100);
  begin(v(100));
  send("pointermove", 130);
  send("pointerup", 100);
  assert.equal(log.clicks, 1);
  assert.deepEqual(log.commits, []);
});

test("a release off the page or on the ruler removes a guide and adds none", () => {
  const { log, state, send, begin } = stage();
  begin(v(100));
  send("pointermove", 700);
  send("pointerup", 700);
  begin(null);
  send("pointerup", 700);
  state.ruler = true;
  begin(v(100));
  send("pointermove", 10);
  send("pointerup", 10);
  assert.deepEqual(log.commits.map(([edit]) => edit), [{ kind: "remove", guide: v(100) }, { kind: "remove", guide: v(100) }]);
});

test("a drag follows the page when it moves below the pointer", () => {
  const { gesture, log, state, send, begin } = stage();
  begin(v(100));
  gesture.viewChanged();
  assert.equal(log.drawn.length, 0, "a press is no drag yet");
  send("pointermove", 200);
  state.page = { from: -150, scale: 1, size: 600 };
  gesture.viewChanged();
  assert.equal(log.drawn.at(-1).position, 350);
  send("pointerup", 200);
  assert.deepEqual(log.commits.at(-1)[0], { kind: "move", guide: v(100), position: 350 });
  // The page went away below the pointer, and no text said so yet.
  begin(v(100));
  send("pointermove", 200);
  state.page = { from: 900, scale: 1, size: 600 };
  send("pointerup", 200);
  assert.equal(log.commits.length, 1, "no removal without its text");
  // The same with the text.
  state.page = { from: 0, scale: 1, size: 600 };
  begin(v(100));
  send("pointermove", 200);
  state.page = { from: 900, scale: 1, size: 600 };
  gesture.viewChanged();
  assert.equal(log.drawn.at(-1).position, null);
  send("pointerup", 200);
  assert.deepEqual(log.commits.at(-1)[0], { kind: "remove", guide: v(100) });
});

test("a cancel, a lost pointer, another page or no layout changes nothing", () => {
  const ways = [
    ({ gesture }) => gesture.cancel(),
    ({ send }) => send("pointercancel", 130),
    ({ send }) => send("lostpointercapture", 130),
    () => globalThis.window.dispatchEvent(new Event("blur")),
    ({ gesture, state }) => { state.target = "page-2"; gesture.pageChanged(); },
    ({ state }) => { state.target = "page-2"; },
    ({ state }) => { state.page = null; },
  ];
  for (const [index, way] of ways.entries()) {
    const one = stage();
    one.begin(v(100));
    one.send("pointermove", 130);
    way(one);
    one.send("pointerup", 300);
    assert.deepEqual(one.log.commits, [], `way ${index}`);
    assert.equal(one.gesture.active, false, `way ${index}`);
    assert.equal(one.log.drawn.at(-1), null, `way ${index}`);
  }
});

test("another pointer does not move or end the drag", () => {
  const { gesture, log, send, begin } = stage();
  begin(null);
  send("pointermove", 200, { pointerId: 2 });
  send("pointerup", 200, { pointerId: 2 });
  assert.equal(gesture.active, true);
  gesture.pageChanged();
  assert.equal(gesture.active, true, "a new document of the same page keeps the drag");
  send("pointerup", 210);
  assert.equal(log.commits.length, 1);
});

// --- layouts -------------------------------------------------------------------

const inset = (left, right, top = left, bottom = right) => ({ left, right, top, bottom });
const places = (layout, axis) => layout?.lines.filter((one) => one.axis === axis).map((one) => one.position);

test("a layout puts its lines in equal cells of the page or of the safe area", () => {
  // The width, the margins at the left and at the right, the layout, and the vertical lines.
  for (const [width, margins, name, lines] of [
    [900, null, "columns3", [300, 600]],
    [1000, null, "columns3", [333.333, 666.667]],
    [1150.21, null, "columns3", [383.403, 766.807]],
    [1150.21, null, "columns12", [95.851, 191.702, 287.553, 383.403, 479.254, 575.105, 670.956, 766.807, 862.657, 958.508, 1054.359]],
    [900, [30, 90], "columns3", [30, 290, 550, 810]],
    [1080, [33.5, 60.25], "columns3", [33.5, 362.25, 691, 1019.75]],
    [1440, [72, 72], "columns12", [72, 180, 288, 396, 504, 612, 720, 828, 936, 1044, 1152, 1260, 1368]],
    [1150.21, [38.1, 38.1], "columns3", [38.1, 396.103, 754.107, 1150.21 - 38.1]],
    [793.7007874, [37.7952756, 37.7952756], "columns3", [37.7952756, 277.165, 516.535, 755.9055118]],
    [100.3, [50.2, 47.1], "columns3", [50.2, 51.2, 52.2, 100.3 - 47.1]],
    [10, null, "columns12", undefined],
    // A margin on one side only, and margins of almost nothing.
    [900, [0, 30], "columns3", [290, 580, 870]],
    [900, [0.0004, 0.0004], "columns3", [0.0004, 300, 600, 899.9996]],
    [900, [1e-12, 1e-14], "columns3", [1e-12, 300, 600]],
  ]) {
    const page = { width, height: 700, ...(margins ? { margins: inset(margins[0], margins[1], 5, 7) } : {}) };
    const layout = layoutLines(page, name, margins ? "safe" : "page");
    assert.deepEqual(places(layout, "vertical"), lines, `${width} ${margins} ${name}`);
    // Columns say nothing about the height, so there is also no line at its margins.
    if (layout) assert.deepEqual(places(layout, "horizontal"), []);
  }
  const card = { width: 1050, height: 600, margins: inset(38, 38) };
  const grid = layoutLines(card, "grid3", "safe");
  assert.deepEqual(places(grid, "vertical"), [38, 362.667, 687.333, 1012]);
  assert.deepEqual(places(grid, "horizontal"), [38, 212.667, 387.333, 562]);
  assert.deepEqual(places(layoutLines(card, "grid3", "page"), "horizontal"), [200, 400]);
  assert.deepEqual(layoutLines({ width: 900, height: 600 }, "columns3", "page").cell, { width: 300, height: 600 });
  // Without a safe area there is no layout in it. A low page has no room for rows.
  assert.equal(layoutLines({ width: 900, height: 600 }, "columns3", "safe"), null);
  assert.equal(layoutLines({ width: 900, height: 600, margins: inset(450, 450) }, "columns3", "safe"), null);
  assert.equal(layoutLines({ width: 900, height: 2 }, "grid3", "page"), null);
});

test("each line of a layout is on the page, one time, in order, and the engine takes it", () => {
  let next = 7;
  const random = () => (next = (next * 48271) % 2147483647) / 2147483647;
  const precise = (value) => Number(value.toFixed(Math.floor(random() * 9)));
  let made = 0;
  for (let run = 0; run < 20000; run += 1) {
    const width = precise(1 + random() * 3000), height = random() < 0.3 ? width : precise(1 + random() * 3000);
    const part = () => precise(random() * random() * Math.min(width, height) / 2);
    const page = { width, height, margins: { left: part(), right: part(), top: part(), bottom: part() } };
    for (const name of Object.keys(LAYOUTS)) for (const area of ["page", "safe"]) {
      const layout = layoutLines(page, name, area);
      if (!layout) continue;
      made += 1;
      for (const [axis, size] of [["vertical", width], ["horizontal", height]]) {
        const list = places(layout, axis);
        assert.ok(list.every((line, at) => line > 0 && line < size && (at === 0 || line > list[at - 1])), JSON.stringify([page, name, area, list]));
      }
    }
  }
  assert.ok(made > 50000, String(made));
});

const layoutOf = (on, name = "columns3", area = "page") => ({ kind: "layout", name, area, seen: layoutOffers(on).key });

test("a layout replaces the known guides and keeps every other entry", () => {
  const strange = [{ axis: "diagonal", angle: 45 }, "text", null];
  const now = canvas([strange[0], v(5000), strange[1], v(400, { label: "column" }), v(400), strange[2], h(20)]);
  assert.deepEqual(editedGuides(layoutOf(now), now), [...strange, v(200), v(400, { label: "column" })]);
  assert.equal(now.guides.length, 7, "the document stays");
  assert.deepEqual(guidesOperation(layoutOf(canvas()), canvas()), { op: "updateCanvas", guides: [v(200), v(400)] });
});

test("a layout goes only to the canvas that the person saw", () => {
  const seen = { ...canvas([v(10)]), margins: inset(5, 5) };
  const edit = layoutOf(seen);
  assert.equal(fault(edit, seen), null);
  for (const other of [{ guides: [v(11)] }, { guides: [v(10, { label: "new" })] }, { guides: [] }, { width: 601 }, { height: 801 }, { margins: inset(5, 6) }, { margins: null }]) {
    assert.equal(fault(edit, { ...seen, ...other }), "changed", JSON.stringify(other));
  }
  // The operation has the unknown entries too.
  assert.equal(fault(edit, { ...seen, guides: [v(10), "text"] }), "changed");
  // The dialog compares the complete canvas.
  assert.equal(fault(edit, { ...seen, bleed: inset(9, 9) }), "changed");
  for (const guides of ["grid", 7, {}]) assert.equal(fault(layoutOf(canvas(guides)), canvas(guides)), "unreadable");
});

test("the key of the offers names the canvas, each operation and each refusal", () => {
  const page = { width: 900, height: 600, margins: inset(30, 30) };
  const key = (guides, more) => layoutOffers({ ...page, guides, ...more }).key;
  const others = (count) => Array.from({ length: count }, (_, at) => ({ id: at }));
  const base = key([v(44)]);
  // Finding 2 of the review: the button was off because of these, and then on.
  assert.notEqual(key([v(44), { other: 9007199254740992 }]), base);
  assert.notEqual(key([v(44), ...others(199)]), base);
  // The new lines are the same, but another guide goes away.
  for (const guides of [[v(45)], [v(44, { label: "a" })], [v(44), v(44)], [], "grid"]) assert.notEqual(key(guides), base, JSON.stringify(guides));
  for (const more of [{ width: 901 }, { height: 601 }, { margins: inset(30, 31) }, { margins: null }]) assert.notEqual(key([v(44)], more), base, JSON.stringify(more));
  for (const more of [{ background: "#000" }, { bleed: inset(3, 3) }, { later: 1 }]) assert.notEqual(key([v(44)], more), base, JSON.stringify(more));
  // Finding H2 of the review: no operation changes, but the drawing does.
  for (const [one, two] of [[{ width: 900, height: 2 }, { width: 900, height: 1 }],
    [{ width: 900, height: 600, margins: { left: 30, right: 30, top: 299, bottom: 299 } }, { width: 900, height: 600, margins: { left: 30, right: 30, top: 100, bottom: 498 } }]]) {
    assert.notEqual(layoutOffers(one).key, layoutOffers(two).key);
  }
  // An own removal shows as an empty list, and the server writes none.
  assert.equal(key([]), key(undefined));
  assert.equal(key([]), key(null));
  // The list has another place in the object after an own edit.
  assert.equal(layoutOffers({ guides: [], width: 900, height: 600, margins: inset(30, 30) }).key, layoutOffers({ width: 900, height: 600, margins: inset(30, 30) }).key);
});

test("the operation that the dialog shows is the one that is sent", () => {
  const strange = [{ axis: "diagonal", angle: 45 }, { id: 1.5 }];
  for (const guides of [undefined, [v(10)], [...strange, v(300, { label: "a" })], [v(300), v(600)], Array.from({ length: 195 }, (_, id) => ({ id }))]) {
    const on = { width: 900, height: 600, margins: inset(30, 30), guides }, offers = layoutOffers(on);
    for (const name of Object.keys(LAYOUTS)) for (const area of ["page", "safe"]) {
      const { result } = offers.of(name, area);
      if (result.op) assert.deepEqual(guidesOperation(layoutOf(on, name, area), on), result);
      else assert.equal(fault(layoutOf(on, name, area), on), result.fault);
    }
  }
});

test("the same lines in another order are the same layout", () => {
  const { lines } = layoutLines({ width: 900, height: 600 }, "columns3", "page");
  const on = (guides) => ({ width: 900, height: 600, guides });
  assert.equal(sameLayout(on([v(600), "text", v(300, { label: "one" })]), lines), true);
  for (const guides of [undefined, [v(300)], [v(300), v(600), h(1)], [v(300), v(300), v(600)], [v(300), h(600)]]) {
    assert.equal(sameLayout(on(guides), lines), false, JSON.stringify(guides));
  }
});

test("a layout respects the limit of the engine", () => {
  const others = (count) => Array.from({ length: count }, (_, at) => ({ id: at }));
  const wide = { width: 1440, height: 900, margins: inset(72, 72) };
  assert.equal(fault(layoutOf({ ...wide, guides: others(187) }, "columns12", "safe"), { ...wide, guides: others(187) }), null);
  const full = { ...wide, guides: others(188) };
  assert.throws(() => editedGuides(layoutOf(full, "columns12", "safe"), full), (error) => error.fault === "noRoom" && error.count === 188);
  // A list that is longer than the limit already can keep its length.
  const long = { ...wide, guides: [...others(290), ...Array.from({ length: 13 }, (_, at) => v(at))] };
  assert.equal(fault(layoutOf(long, "columns12", "safe"), long), null);
});

test("no guide edit sends a whole number that this page rounded", () => {
  const read = (text) => canvas(JSON.parse(text));
  const line = (more, at = 300) => `{"axis":"vertical","position":${at}${more}}`;
  const edits = (on) => ({
    add: { kind: "add", axis: "vertical", position: 33 },
    move: { kind: "move", guide: on.guides[1], position: 34 },
    remove: { kind: "remove", guide: on.guides[1] },
    clear: { kind: "clear", guides: [on.guides[1]] },
  });
  for (const number of ["9007199254740993", "-9007199254740993", "9007199254740992", "18446744073709551615", "1e19", "1e300"]) {
    for (const kept of [line(`,"code":${number}`), line(`,"a":{"b":[1,{"c":${number}}]}`), `{"other":${number}}`, number]) {
      const on = read(`[${kept},${line("", 20)}]`);
      for (const [kind, edit] of Object.entries(edits(on))) assert.equal(fault(edit, on), "number", `${kind} beside ${kept}`);
    }
    const on = read(`[${line(`,"code":${number}`)},${line("", 20)}]`);
    assert.equal(fault({ kind: "move", guide: on.guides[0], position: 7 }, on), "number", "the keys of a guide move with it");
    assert.deepEqual(editedGuides({ kind: "remove", guide: on.guides[0] }, on), [v(20)], "a guide that goes away is not sent");
    // 200 and 400 are the lines of the layout. The guide at 300 would go away,
    // but this page cannot see when another client changes its number.
    assert.equal(fault(layoutOf(on), on), "number");
    const stays = read(`[${line(`,"code":${number}`, 200)}]`);
    assert.equal(fault(layoutOf(stays), stays), "number", "a guide that stays in its place keeps its keys");
  }
  for (const number of ["9007199254740991", "-9007199254740991", "45.0", "1e2", "0.1", "1e-300", "-0.0", "123456789.123456789"]) {
    const on = read(`[${line(`,"code":${number}`)},${line("", 20)}]`);
    for (const [kind, edit] of Object.entries(edits(on))) assert.equal(fault(edit, on), null, `${kind} beside ${number}`);
  }
});
