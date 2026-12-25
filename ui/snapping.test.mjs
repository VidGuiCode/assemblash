import assert from "node:assert/strict";
import { test } from "node:test";
import { modifierResizedBounds, rotatedRectBounds } from "./.test-dist/geometry.js";
import { layoutLines } from "./.test-dist/guides.js";
import { hasLine, resizeMarks, snapLines, snapMove, snapResize } from "./.test-dist/snapping.js";

const layer = (id, x, y, width, height, more = {}) => ({ id, type: "shape", visible: true, transform: { x, y, width, height, rotation: 0 }, ...more });
const page = (more = {}) => ({
  canvas: { width: 1000, height: 800, ...more.canvas }, layers: more.layers ?? [], moving: new Set(more.moving ?? ["m"]),
  guides: more.guides ?? true, margins: more.margins ?? true,
});
const v = (position) => ({ axis: "vertical", position });
const h = (position) => ({ axis: "horizontal", position });
const at = (mark) => `${mark.axis[0]}${mark.at}`;

test("each edge and the centre of a box snap to a guide, with no rounding", () => {
  const lines = snapLines(page({ canvas: { guides: [v(120.25), h(337.5)] } }));
  const box = { x: 300, y: 50, width: 101, height: 60 };
  for (const [offset, name] of [[0, "start"], [50.5, "centre"], [101, "end"]]) {
    const wanted = 120.25 - offset - box.x;
    for (const off of [-5.9, -1, 0, 2.3, 6]) {
      const moved = snapMove(box, wanted + off, 200, lines, 6);
      assert.equal(box.x + offset + moved.dx, 120.25, `${name} ${off}`);
      assert.deepEqual(moved.marks.map(at), ["v120.25"]);
      assert.equal(moved.dy, 200);
    }
    assert.deepEqual(snapMove(box, wanted + 6.6, 200, lines, 6).marks, []);
  }
  const both = snapMove(box, 120.25 - 300 + 3, 337.5 - 50 - 2, lines, 6);
  assert.deepEqual([box.x + both.dx, box.y + both.dy], [120.25, 337.5]);
  assert.deepEqual(both.marks.map(at), ["v120.25", "h337.5"]);
});

test("without snapping, a move goes in whole pixels and can stop one pixel beside a guide", () => {
  const box = { x: 100, y: 100, width: 50, height: 50 };
  assert.deepEqual(snapMove(box, 21.4, -0.3, null, 6), { dx: 21, dy: 0, marks: [] });
  const lines = snapLines(page({ canvas: { guides: [v(120)] } }));
  // At 800 % the reach is 0.75 of a pixel, so the next pixel is free.
  assert.deepEqual(snapMove(box, 21, 0, lines, 6 / 8), { dx: 21, dy: 0, marks: [] });
  assert.equal(snapMove(box, 20.7, 0, lines, 6 / 8).dx, 20);
});

test("the nearest line wins, then guide, margin, page and layer", () => {
  const more = { canvas: { guides: [v(100)], margins: { top: 0, right: 0, bottom: 0, left: 110 } }, layers: [layer("a", 105, 300, 400, 10)] };
  const lines = snapLines(page(more));
  const box = { x: 0, y: 600, width: 3000, height: 1 };
  assert.equal(snapMove(box, 104, 0, lines, 6).dx, 105);
  assert.equal(snapMove(box, 102.5, 0, lines, 6).dx, 100, "a guide before a layer");
  assert.equal(snapMove(box, 107.5, 0, lines, 6).dx, 110, "a margin before a layer");
  assert.equal(snapMove(box, 105, 0, snapLines(page({ canvas: more.canvas })), 6).dx, 100, "a guide before a margin");
});

test("only what shows attracts", () => {
  const canvas = { guides: [v(120), v(2000), { axis: "diagonal" }, null, v(-4)], margins: { top: 20, right: 20, bottom: 20, left: 33 } };
  const has = (more, position) => hasLine(snapLines(page({ canvas, ...more })), { axis: "vertical", at: position });
  assert.deepEqual([has({}, 120), has({}, 33), has({}, 980), has({}, 2000), has({}, -4)], [true, true, true, false, false]);
  assert.deepEqual([has({ guides: false }, 120), has({ margins: false }, 33), has({ guides: false, margins: false }, 500)], [false, false, true]);
  const child = layer("child", 5, 5, 20, 20);
  const group = (more = {}, transform = {}) => {
    const one = layer("g", 200, 200, 100, 100, { type: "group", children: [child], ...more });
    return { ...one, transform: { ...one.transform, ...transform } };
  };
  assert.equal(has({ layers: [group()] }, 205), true, "a child, in canvas pixels");
  assert.equal(has({ layers: [group({ visible: false })] }, 205), false);
  assert.equal(has({ layers: [group({ locked: true })] }, 200), true, "a locked layer shows");
  assert.equal(has({ layers: [group({}, { rotation: 10 })] }, 205), false);
  assert.equal(has({ layers: [group({}, { flipHorizontal: true })] }, 205), false);
  assert.equal(has({ layers: [group()], moving: ["g"] }, 205), false, "a group does not snap to its own child");
  assert.equal(has({ layers: [group()], moving: ["child"] }, 205), false);
  assert.equal(has({ canvas: { guides: "grid", margins: { left: 900, right: 900 } } }, 500), true, "strange values of another program");
});

test("only layers in the window attract", () => {
  const layers = [layer("seen", 100, 300, 60, 60), layer("below", 200, 700, 60, 60), layer("part", 300, 380, 60, 60), layer("beside", 1200, 300, 60, 60)];
  const lines = snapLines({ ...page({ layers }), view: { x: 0, y: 0, width: 1500, height: 400 } });
  assert.deepEqual([100, 200, 300, 1200].map((position) => hasLine(lines, { axis: "vertical", at: position })), [true, false, true, false]);
  assert.equal(hasLine(lines, { axis: "horizontal", at: 800 }), true, "the page attracts outside the window too");
});

test("the edges of a layer attract edges, and its centre attracts centres", () => {
  const lines = snapLines(page({ layers: [layer("a", 100, 0, 200, 40)] }));
  const move = (x, width) => snapMove({ x: 0, y: 600, width, height: 30 }, x, 0, lines, 6);
  assert.deepEqual([move(103, 40).dx, move(103, 40).marks.map(at)], [100, ["v100"]]);
  assert.deepEqual([move(183, 40).dx, move(183, 40).marks.map(at)], [180, ["v200"]], "the centre");
  assert.deepEqual([move(203, 40).dx, move(203, 40).marks], [203, []], "an edge near the centre stays free");
  const guided = snapLines(page({ canvas: { guides: [v(200)] } }));
  assert.equal(snapMove({ x: 0, y: 600, width: 40, height: 30 }, 203, 0, guided, 6).dx, 200, "a guide attracts edges and centres");
  assert.equal(snapMove({ x: 0, y: 600, width: 40, height: 30 }, 183, 0, guided, 6).dx, 180);
});

test("a rotated layer snaps with the box that shows", () => {
  const lines = snapLines(page({ canvas: { guides: [v(120)] } }));
  const rect = { x: 300, y: 300, width: 100, height: 40, rotation: 30 };
  const box = rotatedRectBounds(rect);
  const moved = snapMove(box, 118 - box.x, 0, lines, 6);
  const after = rotatedRectBounds({ ...rect, x: rect.x + moved.dx });
  assert.ok(Math.abs(after.x - 120) < 1e-9);
});

test("equal gaps apply only to an axis without a line", () => {
  const layers = [layer("a", 0, 0, 100, 40), layer("b", 317, 0, 100, 40)];
  const box = { x: 500, y: 600, width: 50, height: 30 };
  const free = snapMove(box, 186 - 500, 0, snapLines(page({ layers })), 6);
  assert.equal(box.x + free.dx, 183.5);
  assert.deepEqual(free.marks.map(at), ["v100", "v317"]);
  const guided = snapMove(box, 186 - 500, 0, snapLines(page({ layers, canvas: { guides: [v(188)] } })), 6);
  assert.deepEqual([box.x + guided.dx, guided.marks.map(at)], [188, ["v188"]]);
});

test("a resize puts the edge that moves on the line, for each handle and key", () => {
  const box = { x: 300, y: 300, width: 101, height: 67 };
  const lines = snapLines(page({ canvas: { height: 1100, guides: [v(250.5), v(452.25), h(270), h(391)] } }));
  const pointer = { n: [0, -28], s: [0, 26], w: [-47, 0], e: [53, 0], nw: [-47, -28], ne: [53, -28], sw: [-47, 26], se: [53, 26] };
  const expected = { n: ["h270"], s: ["h391"], w: ["v250.5"], e: ["v452.25"], nw: ["v250.5", "h270"], ne: ["v452.25", "h270"], sw: ["v250.5", "h391"], se: ["v452.25", "h391"] };
  for (const [handle, [dx, dy]] of Object.entries(pointer)) {
    const free = { ratio: false, centre: false };
    const snapped = snapResize(box, handle, dx, dy, free, lines, 6);
    const next = modifierResizedBounds(box, 0, handle, snapped.dx, snapped.dy, free);
    assert.deepEqual(resizeMarks(next, snapped.marks).map(at), expected[handle], handle);
    for (const ratio of [true, false]) for (const centre of [true, false]) {
      const keys = { ratio, centre };
      const one = snapResize(box, handle, dx, dy, keys, lines, 9);
      const result = modifierResizedBounds(box, 0, handle, one.dx, one.dy, keys);
      assert.equal(resizeMarks(result, one.marks).length, one.marks.length, `${handle} ${ratio} ${centre}`);
      if (!ratio || handle.length === 1) assert.ok(one.marks.length > 0, `${handle} ${ratio} ${centre}`);
      if (ratio) assert.ok(Math.abs(result.width / result.height - box.width / box.height) < 1e-9);
    }
  }
  const ratio = { ratio: true, centre: false };
  const corner = snapResize(box, "se", 50, 0, ratio, lines, 6);
  const next = modifierResizedBounds(box, 0, "se", corner.dx, corner.dy, ratio);
  assert.ok(Math.abs(next.x + next.width - 452.25) < 1e-9);
});

test("a line that leaves no room for the layer does not attract", () => {
  const box = { x: 300, y: 300, width: 100, height: 100 };
  const lines = snapLines(page({ canvas: { guides: [v(300)] } }));
  assert.deepEqual(snapResize(box, "e", -97, 0, { ratio: false, centre: false }, lines, 6), { dx: -97, dy: 0, marks: [] });
});

test("a drag costs the same work on a full page", () => {
  const layers = Array.from({ length: 500 }, (_, index) => layer(`l${index}`, (index * 37) % 900, (index * 53) % 700, 40, 30));
  let reads = 0;
  const lines = snapLines(page({ layers, canvas: { guides: Array.from({ length: 200 }, (_, index) => v(index + 0.5)) } }));
  for (const axis of ["x", "y"]) for (const name of ["edges", "centres", "starts", "ends"]) {
    lines[axis][name] = new Proxy(lines[axis][name], { get(target, key) { if (typeof key === "string" && /^\d+$/.test(key)) reads += 1; return target[key]; } });
  }
  snapMove({ x: 0, y: 0, width: 50, height: 50 }, 333, 222, lines, 6);
  assert.ok(reads < 200, `${reads} reads`);
});

test("the edge guides of a layout and the margin lines are one line", () => {
  const a4 = { width: 793.7007874, height: 1122.519685, margins: { top: 37.7952756, right: 37.7952756, bottom: 37.7952756, left: 37.7952756 } };
  const { lines } = layoutLines(a4, "grid3", "safe");
  const both = snapLines(page({ canvas: { ...a4, guides: lines } }));
  const margins = snapLines(page({ canvas: a4 }));
  // Two more lines on each axis, for the cells. The edges add none.
  for (const axis of ["x", "y"]) assert.equal(both[axis].edges.length, margins[axis].edges.length + 2);
});
