// Browser acceptance for snapping: a layer that moves or gets another size
// stops on the guides, the margins, the page and the other layers.
//
// Each drag is compared three ways: the snap line on the screen, the edge of
// the layer on the screen, and the stored number. The check also cancels drags,
// switches pages, scrolls and edits with a second client during a drag, and
// counts the undo steps.
//
//   node scripts/snapping_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>    use this interface build, not the embedded one
//   --density 1.25   the display scale
//   --shots <folder> write a screenshot of a snap line and of the menu
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, pause, serve, serveInterface } from "./page_view_server.mjs";

const options = Object.fromEntries(process.argv.slice(2).reduce((all, value, index, args) => {
  if (value.startsWith("--")) all.push([value.slice(2), args[index + 1]]);
  return all;
}, []));
for (const key of ["binary", "workspace", "output"]) assert.ok(options[key], `Require --${key}`);
const binary = resolve(options.binary);
const workspace = resolve(options.workspace);
const output = resolve(options.output);
const density = Number(options.density ?? 1);
assert.ok(!existsSync(join(workspace, "projects")), "Use a fresh workspace");
mkdirSync(dirname(output), { recursive: true });
if (options.shots) mkdirSync(resolve(options.shots), { recursive: true });

const SIZE = { width: 601, height: 800 };
const folder = join(workspace, "projects", "deck");
cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
cli(binary, "new", folder, "--width", SIZE.width, "--height", SIZE.height, "--background", "#ffffff", "--name", "deck");

const result = { check: "snapping", ok: false, density, checks: {} };
const failures = [];
/** Records one check. The run continues, so one failure does not hide the others. */
function check(name, passed, detail) {
  result.checks[name] = passed ? true : { passed: false, detail };
  if (!passed) failures.push(`${name}: ${JSON.stringify(detail)}`);
}
const near = (left, right, by = 1e-6) => Math.abs(left - right) <= by;

const server = await serve(binary, workspace);
let front;
let browser;
const actor = { kind: "agent", name: "snapping-check" };
async function call(path, body) {
  const response = await fetch(`${server.base}/api/projects/deck${path}`, body === undefined ? undefined
    : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}

try {
  await call("/pages", { action: "insert", actor });
  const ids = (await call("/pages")).pages.map((page) => page.pageId);
  const edit = (operation, pageId = ids[0]) => call("/operations", { actor, pageId, operation });
  const read = (pageId = ids[0]) => call(`/document?pageId=${pageId}`);
  const make = async (name, transform, more = {}) => {
    const { created } = await edit({ op: "create", type: "shape", name, position: { at: "root" }, transform, shape: { kind: "rect" }, fill: "#b5482f", ...more });
    return created[0];
  };
  const HOME = {
    a: { x: 100, y: 100, width: 71, height: 80, rotation: 0 },
    b: { x: 400, y: 520, width: 90, height: 60, rotation: 0 },
    turned: { x: 120, y: 560, width: 120, height: 50, rotation: 30 },
    hidden: { x: 333, y: 20, width: 20, height: 20, rotation: 0 },
    locked: { x: 470, y: 230, width: 60, height: 40, rotation: 0 },
    one: { x: 40, y: 200, width: 40, height: 40, rotation: 0 },
    two: { x: 100, y: 230, width: 40, height: 40, rotation: 0 },
  };
  const id = {};
  for (const [name, transform] of Object.entries(HOME)) id[name] = await make(name, transform, name === "b" ? { fill: "#2f7d4f" } : {});
  await edit({ op: "setVisible", id: id.hidden, visible: false });
  await edit({ op: "setLocked", id: id.locked, locked: true });
  id.group = (await edit({ op: "group", ids: [id.one, id.two], name: "pair" })).created[0];
  const start = await read();
  const GUIDES = [{ axis: "vertical", position: 250.25 }, { axis: "horizontal", position: 337.5 }];

  const flat = (layers, x = 0, y = 0, out = {}) => {
    for (const layer of layers) {
      const { transform } = layer;
      out[layer.id] = { ...transform, rotation: transform.rotation ?? 0, x: transform.x + x, y: transform.y + y };
      if (layer.children) flat(layer.children, transform.x + x, transform.y + y, out);
    }
    return out;
  };
  const home = flat(start.layers);
  const places = async (pageId) => flat((await read(pageId)).layers);
  const steps = async () => (await call("/history")).position;
  const outer = ({ x, y, width, height, rotation }) => {
    const turn = (rotation * Math.PI) / 180, sin = Math.abs(Math.sin(turn)), cos = Math.abs(Math.cos(turn));
    const w = width * cos + height * sin, h = width * sin + height * cos;
    return { left: x + width / 2 - w / 2, right: x + width / 2 + w / 2, top: y + height / 2 - h / 2, bottom: y + height / 2 + h / 2 };
  };

  if (options.ui) front = await serveInterface(resolve(options.ui), server.base);
  browser = await startBrowser(front?.base ?? server.base, 1500, 1000, undefined, density);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page } = browser;
  const writes = [];
  page.socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method !== "Network.requestWillBeSent") return;
    const { method, url } = message.params.request;
    if (method !== "GET") writes.push(`${method} ${new URL(url).pathname}`);
  });
  await page.send("Network.enable");
  await page.click("#project-add");
  await page.waitFor(`document.querySelector('#project-options [data-project-id="deck"]')`, "the project in the picker");
  await page.click(`#project-options [data-project-id="deck"]`);

  const CTRL = 2, SHIFT = 8, ALT = 1;
  const mouse = (type, at, modifiers = 0, extra = {}) => page.send("Input.dispatchMouseEvent", { type, x: at.x, y: at.y, modifiers, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: type === "mouseMoved" ? 0 : 1, ...extra });
  const key = (type, name, code, modifiers = 0) => page.send("Input.dispatchKeyEvent", { type, key: name, code, modifiers, windowsVirtualKeyCode: { Escape: 27, Control: 17, Delete: 46 }[name] });
  const still = async (name) => {
    await pause(60);
    await page.waitFor(`document.querySelector("#canvas").dataset.view === "settled" && document.querySelector("#canvas-image")?.naturalWidth > 0 && !/Working|Saving/.test(document.querySelector("#save-state").textContent)`, name, 20000);
  };
  /**
   * Waits until the page shows the stored state. A save can still be on its way
   * at the first look, so each look reads the stored version again.
   */
  const follow = async (name) => {
    const shown = () => page.evaluate(`Number(document.querySelector("#version")?.textContent.replace(/\\D/g, ""))`);
    for (const end = Date.now() + 10000; ;) {
      const { version } = await read();
      if (await shown() === version) {
        await still(name);
        if (await shown() === version && (await read()).version === version) return;
      }
      if (Date.now() > end) throw new Error(`${name}: the page shows version ${await shown()}, stored is ${version}`);
      await pause(50);
    }
  };
  /** Waits for `count` more saved steps, then a little longer for one too many. The check itself compares the number. */
  const arrive = async (start, count, name) => {
    for (let left = 60; left > 0 && (await steps()) < start + count; left -= 1) await pause(50);
    await pause(200);
    await follow(name);
  };
  /** What is on the screen, in canvas pixels. */
  const look = () => page.evaluate(`(() => {
    const own = document.querySelector("#canvas").getBoundingClientRect(), scale = own.width / ${SIZE.width};
    const at = (node) => { const box = node.getBoundingClientRect(); return { left: (box.left - own.left) / scale, right: (box.right - own.left) / scale, top: (box.top - own.top) / scale, bottom: (box.bottom - own.top) / scale }; };
    const box = document.querySelector(".handle-box");
    return { scale, x: own.left, y: own.top, box: box && at(box), ids: box?.dataset.ids ?? "", message: document.querySelector("#status")?.textContent ?? "",
      marks: [...document.querySelectorAll(".smart-guide")].map((node) => { const vertical = node.classList.contains("vertical"), place = at(node);
        return { axis: vertical ? "v" : "h", at: Number(node.dataset.position), shown: vertical ? place.left : place.top }; }) };
  })()`);
  const point = (seen, x, y) => ({ x: seen.x + x * seen.scale, y: seen.y + y * seen.scale });
  /** Puts each layer and guide back, as another client. */
  const reset = async (guides = GUIDES) => {
    const now = await places();
    for (const [layer, was] of Object.entries(home)) {
      const is = now[layer];
      if (is.x !== was.x || is.y !== was.y) await edit({ op: "move", id: layer, dx: was.x - is.x, dy: was.y - is.y });
      if (is.width !== was.width || is.height !== was.height) await edit({ op: "resize", id: layer, width: was.width, height: was.height });
      if (is.rotation !== was.rotation) await edit({ op: "rotate", id: layer, degrees: was.rotation });
      // A moved group took its children with it.
      Object.assign(now, await places());
    }
    await edit({ op: "updateCanvas", guides, margins: null });
    await follow("the start");
  };
  const select = async (...layers) => {
    await page.click("#layers-tab");
    for (const [index, layer] of layers.entries()) {
      if (!await page.evaluate(`Boolean(document.querySelector('.layer[data-id="${layer}"]'))`)) await page.click(`[data-layer-toggle="${id.group}"]`);
      await page.waitFor(`document.querySelector('.layer[data-id="${layer}"]')`, "the layer row");
      await page.evaluate(`document.querySelector('.layer[data-id="${layer}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: ${index > 0} }))`);
    }
    await page.waitFor(`document.querySelector(".handle-box")?.dataset.ids.split(",").length === ${layers.length}`, "the selection");
  };
  const middle = (seen) => ({ x: seen.x + ((seen.box.left + seen.box.right) / 2) * seen.scale, y: seen.y + ((seen.box.top + seen.box.bottom) / 2) * seen.scale });
  const grip = (handle) => page.evaluate(`(() => { const box = document.querySelector(".handle-${handle}").getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
  /** Presses, moves by a number of canvas pixels and stops there. */
  const pull = async (from, dx, dy, modifiers = 0) => {
    assert.ok(await page.evaluate(`Boolean(document.elementFromPoint(${from.x}, ${from.y})?.closest(".handle-box"))`), `the press is on the selection: ${JSON.stringify(from)}`);
    const { scale } = await look();
    const to = { x: from.x + dx * scale, y: from.y + dy * scale };
    await mouse("mousePressed", from, modifiers);
    for (const part of [0.4, 0.8, 1]) await mouse("mouseMoved", { x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part }, modifiers);
    return to;
  };
  /** Shows these layers only. A hidden layer does not attract, so each check has only the lines it names. */
  const only = async (...layers) => {
    for (const layer of (await read()).layers) {
      const visible = layers.includes(layer.id) || Boolean(layer.children?.some((child) => layers.includes(child.id)));
      if (layer.visible === visible) continue;
      if (layer.locked) await edit({ op: "setLocked", id: layer.id, locked: false });
      await edit({ op: "setVisible", id: layer.id, visible });
      if (layer.locked) await edit({ op: "setLocked", id: layer.id, locked: true });
    }
    await follow("the shown layers");
  };
  const drag = async (layers, dx, dy, { modifiers = 0, handle = null, beside = [] } = {}) => {
    await only(...layers, ...beside);
    await select(...layers);
    const before = await steps();
    const from = handle ? await grip(handle) : middle(await look());
    const to = await pull(from, dx, dy, modifiers);
    const seen = await look();
    await mouse("mouseReleased", to, modifiers);
    await still("the drag");
    const after = await look();
    return { seen, after, stored: await places(), steps: (await steps()) - before };
  };
  const names = (seen) => seen.marks.map((mark) => `${mark.axis}${mark.at}`).sort().join();
  /** The marks are where they say, on the screen. One device pixel of the display is the limit. */
  const drawn = (seen) => seen.marks.every((mark) => near(mark.at, mark.shown, 1.01 / density / seen.scale));

  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "1 / 2"`, "page 1");
  await page.click("#zoom-100");
  await reset();

  // 1. Each edge on a guide, one undo step, and the same place after undo and redo.
  let one = await drag([id.a], 147, 0);
  check("aLeftEdgeSnapsToAGuide", one.stored[id.a].x === 250.25 && one.stored[id.a].y === 100 && one.steps === 1 && names(one.seen).includes("v250.25") && drawn(one.seen) &&
    near(one.seen.box.left, 250.25, 0.02) && one.after.marks.length === 0 && near(one.after.box.left, 250.25, 0.02), one);
  await page.click("#undo");
  await follow("the undo");
  const undone = (await places())[id.a];
  await page.click("#redo");
  await follow("the redo");
  check("aSnapIsOneUndoStep", undone.x === 100 && (await places())[id.a].x === 250.25, { undone });
  await reset();
  one = await drag([id.a], 82, 154);
  check("ARightEdgeAndABottomEdgeSnapTogether", near(one.stored[id.a].x + 71, 250.25) && near(one.stored[id.a].y + 80, 337.5) && names(one.seen) === "h337.5,v250.25", one);
  await reset();
  one = await drag([id.a], 0, 199);
  check("ACentreSnapsToAHorizontalGuide", near(one.stored[id.a].y + 40, 337.5) && one.stored[id.a].x === 100, one);
  await reset();
  one = await drag([id.a], 197, 250);
  // The page has an odd width, so its centre is at half a pixel.
  check("theCentreOfAnOddPageIsExact", near(one.stored[id.a].x, 300.5) && names(one.seen).includes("v300.5"), one);
  await reset();
  one = await drag([id.a], 304, 250, { beside: [id.b] });
  check("aLayerSnapsToALayer", one.stored[id.a].x === 400 && names(one.seen) === "v400", one);

  // 2. A rotated layer, a group and several layers go with the box that shows.
  await reset();
  one = await drag([id.turned], 250.25 - outer(home[id.turned]).left + 3, -30);
  check("aRotatedLayerSnapsWithItsBox", near(outer(one.stored[id.turned]).left, 250.25) && names(one.seen).includes("v250.25") && near(one.seen.box.left, 250.25, 0.05), one);
  await reset();
  one = await drag([id.group], 250.25 - 40 - 4, 0);
  check("aGroupSnapsAndKeepsItsChildren", near(one.stored[id.group].x, 250.25) && near(one.stored[id.one].x, 250.25) && near(one.stored[id.two].x, 310.25) && one.stored[id.group].y === 200, one);
  await reset();
  one = await drag([id.group, id.one], 250.25 - 40 - 4, 0);
  check("aGroupWithItsChildMovesOnce", near(one.stored[id.group].x, 250.25) && near(one.stored[id.one].x, 250.25) && near(one.stored[id.two].x, 310.25) && one.steps === 1, one);
  await reset();
  one = await drag([id.a, id.turned], 250.25 - 100 - 3, 0);
  check("severalLayersSnapAsOne", near(one.stored[id.a].x, 250.25) && near(one.stored[id.turned].x - one.stored[id.a].x, 20) && one.steps === 1, one);
  await reset();
  one = await drag([id.one], 250.25 - 40 + 3, 0);
  check("aLayerInAGroupSnapsOnTheCanvas", near(one.stored[id.one].x, 250.25) && one.stored[id.two].x === 100, one);
  await only(id.locked);
  await select(id.locked);
  let from = middle(await look());
  let before = await steps();
  await mouse("mouseReleased", await pull(from, -50, 0));
  await pause(80);
  check("aLockedLayerDoesNotMove", (await places())[id.locked].x === 470 && (await steps()) === before, await places());

  // 3. A resize puts the moved edge on the line. The other edge stays.
  await reset();
  one = await drag([id.a], 76, 0, { handle: "e" });
  check("aResizeSnapsToAGuide", near(one.stored[id.a].x + one.stored[id.a].width, 250.25) && one.stored[id.a].x === 100 && one.stored[id.a].height === 80 && one.steps === 1 && names(one.seen) === "v250.25" && near(one.seen.box.right, 250.25, 0.05), one);
  await reset();
  one = await drag([id.b], -147, -186, { handle: "nw" });
  check("aCornerSnapsOnBothSides", near(one.stored[id.b].x, 250.25) && near(one.stored[id.b].y, 337.5) && near(one.stored[id.b].x + one.stored[id.b].width, 490) && near(one.stored[id.b].y + one.stored[id.b].height, 580), one);
  await reset();
  one = await drag([id.a], 77, 5, { handle: "se", modifiers: SHIFT });
  check("aResizeWithTheRatioSnapsOneSide", near(one.stored[id.a].x + one.stored[id.a].width, 250.25) && near(one.stored[id.a].width / one.stored[id.a].height, 71 / 80) && names(one.seen) === "v250.25", one);
  await reset();
  one = await drag([id.a], 77, 0, { handle: "e", modifiers: ALT });
  check("aResizeFromTheCentreSnaps", near(one.stored[id.a].x + one.stored[id.a].width, 250.25) && near(one.stored[id.a].x + one.stored[id.a].width / 2, 135.5), one);
  await reset();
  one = await drag([id.a, id.b], -147, 0, { handle: "w" });
  check("severalLayersResizeToALine", one.steps === 1 && one.seen.marks.every((mark) => near(Math.min(one.stored[id.a].x, one.stored[id.b].x), mark.at)), one);
  await reset();
  one = await drag([id.turned], 30, 0, { handle: "e" });
  check("aRotatedLayerResizesFree", one.seen.marks.length === 0 && one.steps === 1, one);

  // 4. The key and the switch. A layer can be one pixel beside a guide.
  await reset();
  one = await drag([id.a], 151, 0, { modifiers: CTRL });
  check("theKeyTurnsSnappingOff", one.stored[id.a].x === 251 && one.seen.marks.length === 0, one);
  await reset();
  await only(id.a);
  await select(id.a);
  from = middle(await look());
  let to = await pull(from, 151, 0);
  const key1 = await look();
  await key("rawKeyDown", "Control", "ControlLeft", CTRL);
  const key2 = await look();
  await key("keyUp", "Control", "ControlLeft");
  const key3 = await look();
  await key("rawKeyDown", "Control", "ControlLeft", CTRL);
  // No other key acts on the page during a drag.
  await key("rawKeyDown", "Delete", "Delete", CTRL);
  await mouse("mouseReleased", to, CTRL);
  await key("keyUp", "Control", "ControlLeft");
  await still("the key");
  one = (await places())[id.a];
  check("theKeyWorksWithoutAMoveOfThePointer", names(key1).includes("v250.25") && key2.marks.length === 0 && near(key2.box.left, 251, 0.02) && near(key3.box.left, 250.25, 0.02) && one?.x === 251, { key1, key2, key3, one });
  const toggle = async (name) => {
    await page.click(`[title="View options"]`);
    await page.waitFor(`document.querySelector('[data-overlay="${name}"]')`, "the view menu");
    await page.click(`[data-overlay="${name}"]`);
    await page.evaluate(`document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`);
    const checked = await page.evaluate(`document.querySelector('[data-overlay="${name}"]')?.getAttribute("aria-checked")`);
    if (options.shots) await shot(`menu-${name}`);
    await page.click(`[title="View options"]`);
    await page.waitFor(`!document.querySelector('[data-overlay="${name}"]')`, "the closed menu");
    return checked;
  };
  const shot = async (name) => {
    const { data } = await page.send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(resolve(options.shots), `${name}.png`), Buffer.from(data, "base64"));
  };
  await reset();
  await toggle("snap");
  one = await drag([id.a], 151, 0);
  const off = one.stored[id.a].x === 251 && one.seen.marks.length === 0;
  await toggle("snap");
  await reset();
  one = await drag([id.a], 151, 0);
  check("theSwitchTurnsSnappingOff", off && one.stored[id.a].x === 250.25, one);

  // 5. Only what shows attracts: guides, margins and layers.
  await reset([{ axis: "vertical", position: 270 }]);
  await toggle("guides");
  one = await drag([id.a], 173, 220);
  const hiddenGuide = one.stored[id.a].x === 273;
  await toggle("guides");
  check("aHiddenGuideDoesNotAttract", hiddenGuide && one.seen.marks.every((mark) => mark.at !== 270), one);
  await reset([]);
  await edit({ op: "updateCanvas", margins: { top: 31, right: 31, bottom: 31, left: 31 } });
  await follow("the margins");
  one = await drag([id.a], -66, -72);
  check("AMarginAttracts", one.stored[id.a].x === 31 && one.stored[id.a].y === 31 && names(one.seen) === "h31,v31", one);
  await reset([]);
  one = await drag([id.a], 235, 250);
  check("aHiddenLayerDoesNotAttract", one.seen.marks.every((mark) => mark.at !== 333), one);

  // 6. A click with an unsteady hand moves nothing.
  await reset();
  await edit({ op: "move", id: id.a, dx: 147, dy: 0 });
  await follow("beside the guide");
  await select(id.a);
  before = await steps();
  from = middle(await look());
  for (const handle of [null, "e"]) {
    const at = handle ? await grip(handle) : from;
    await mouse("mousePressed", at);
    await mouse("mouseMoved", { x: at.x + 1, y: at.y + 1 });
    await mouse("mouseReleased", { x: at.x + 1, y: at.y + 1 });
  }
  await pause(100);
  check("aClickMovesNothing", (await steps()) === before && (await places())[id.a].x === 247 && (await look()).marks.length === 0, await places());

  // 7. Each way to stop a drag writes nothing, for a move, a resize and a rotation.
  await reset();
  await select(id.a);
  const stops = {
    escape: () => key("rawKeyDown", "Escape", "Escape").then(() => key("keyUp", "Escape", "Escape")),
    blur: () => page.evaluate(`window.dispatchEvent(new Event("blur"))`),
    lostPointer: () => page.evaluate(`window.dispatchEvent(new PointerEvent("pointercancel", { pointerId: 1 }))`),
  };
  const calm = readFileSync(join(folder, "document.json"), "utf8");
  const sent = writes.length;
  const ends = {};
  for (const [name, stop] of Object.entries(stops)) for (const mode of ["move", "resize", "rotate"]) {
    from = mode === "move" ? middle(await look()) : mode === "resize" ? await grip("e")
      : await page.evaluate(`(() => { const box = document.querySelector(".rotation-handle").getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
    to = await pull(from, 77, 20);
    const during = await look();
    await stop();
    const after = await look();
    await mouse("mouseMoved", { x: to.x + 30, y: to.y + 30 });
    const later = await look();
    await mouse("mouseReleased", { x: to.x + 30, y: to.y + 30 });
    await pause(60);
    const moved = !near(during.box.right, 171, 1) || !near(during.box.left, 100, 1);
    ends[`${name}-${mode}`] = moved && [after, later].every((seen) => seen.box && seen.ids === id.a && near(seen.box.left, 100, 0.05) && near(seen.box.right, 171, 0.05) && seen.marks.length === 0);
  }
  check("aStoppedDragWritesNothing", Object.values(ends).every(Boolean) && writes.length === sent && readFileSync(join(folder, "document.json"), "utf8") === calm, { ends, writes: writes.slice(sent) });

  // 8. Another page during the drag: neither page changes.
  const second = JSON.stringify(await read(ids[1]));
  from = middle(await look());
  to = await pull(from, 147, 0);
  await page.click("#page-next");
  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
  await still("page 2");
  const other = await look();
  await mouse("mouseReleased", to);
  await pause(100);
  check("anotherPageStopsTheDrag", other.marks.length === 0 && other.box === null && writes.length === sent && JSON.stringify(await read(ids[1])) === second && readFileSync(join(folder, "document.json"), "utf8") === calm, other);
  await page.click("#page-previous");
  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "1 / 2"`, "page 1");
  await still("page 1");

  // 9. The canvas moves below the pointer: a scroll and a panel. The layer
  // stays at the pointer, and what shows is what is saved.
  for (const [name, act] of [
    ["aScroll", () => page.send("Input.dispatchMouseEvent", { type: "mouseWheel", x: to.x, y: to.y, deltaX: 0, deltaY: 120 })],
    ["aZoomWheel", () => page.send("Input.dispatchMouseEvent", { type: "mouseWheel", x: to.x, y: to.y, deltaX: 0, deltaY: 120, modifiers: CTRL })],
    ["aPanel", () => page.click("#panels-toggle")],
  ]) for (const fit of [false, true]) {
    await reset([]);
    await page.click("#zoom-fit");
    if (!fit) await page.click("#zoom-100");
    await still("the zoom");
    await select(id.a);
    const at = await look();
    from = middle(at);
    to = await pull(from, 60, 260, CTRL);
    await act();
    await pause(400);
    const seen = await look();
    // The layer had the pointer at its centre.
    const held = near((seen.box.left + seen.box.right) / 2, (to.x - seen.x) / seen.scale, 0.6 + 1 / seen.scale) && near((seen.box.top + seen.box.bottom) / 2, (to.y - seen.y) / seen.scale, 0.6 + 1 / seen.scale);
    await key("rawKeyDown", "Control", "ControlLeft", CTRL);
    await mouse("mouseReleased", to, CTRL);
    await key("keyUp", "Control", "ControlLeft");
    await still(name);
    const stored = (await places())[id.a];
    check(`${name}DuringADrag${fit ? "AtFit" : ""}`, held && near(stored.x, seen.box.left, 0.03) && near(stored.y, seen.box.top, 0.03) && (name !== "aScroll" || fit || at.y !== seen.y), { at, seen, to, stored });
    if (name === "aPanel") await page.click("#panels-toggle");
  }

  // 10. The distance is the same on the screen at each zoom.
  const reach = {};
  for (const zoom of [1, 0.1, 8]) {
    await reset([{ axis: "vertical", position: 250 }]);
    await edit({ op: "move", id: id.a, dx: 100, dy: 100 });
    // Large enough for a press between the handles at 10 %.
    await edit({ op: "resize", id: id.a, width: 340, height: 300 });
    await follow("the zoom");
    await select(id.a);
    await page.click("#zoom-fit");
    await page.click("#zoom-100");
    if (zoom !== 1) {
      // The wheel keeps the point below the pointer, so the layer stays in view.
      for (let tries = 0; tries < 40 && !near((await look()).scale, zoom, 1e-3); tries += 1) {
        const seen = await look();
        await page.send("Input.dispatchMouseEvent", { type: "mouseWheel", ...point(seen, 250, 240), deltaX: 0, deltaY: zoom < 1 ? 300 : -300, modifiers: CTRL });
        await pause(30);
      }
    }
    await still("the zoom");
    const seen = await look();
    reach[zoom] = { scale: seen.scale };
    for (const [name, pixels] of [["inside", zoom < 1 ? -3 : 5], ["outside", 8]]) {
      from = point(seen, zoom < 1 ? 370 : 260, zoom < 1 ? 350 : 240);
      // The press is in the layer. Its left edge goes from 200 to beside 250.
      to = { x: from.x + 50 * seen.scale + pixels, y: from.y + (zoom < 1 ? 30 : 4) };
      await mouse("mousePressed", from);
      await mouse("mouseMoved", { x: from.x + (to.x - from.x) / 2, y: to.y });
      await mouse("mouseMoved", to);
      const on = await look();
      reach[zoom][name] = { snapped: on.marks.some((mark) => mark.at === 250 && mark.axis === "v"), left: on.box.left, drawn: drawn(on) };
      await key("rawKeyDown", "Escape", "Escape");
      await mouse("mouseReleased", to);
    }
  }
  check("theDistanceIsTheSameAtEachZoom", [0.1, 1, 8].every((zoom) => near(reach[zoom].scale, zoom, 1e-3) && reach[zoom].inside.snapped && reach[zoom].inside.drawn && near(reach[zoom].inside.left, 250, 0.3 / zoom)) &&
    [1, 8].every((zoom) => !reach[zoom].outside.snapped) && near(reach[8].outside.left, 251, 0.02), reach);
  await page.click("#zoom-fit");
  await page.click("#zoom-100");
  await still("the zoom");

  // 11. A second client changes the page during the drag. The page shows that
  // change after the drag. The edit then needs its line and its layer.
  const met = {};
  for (const [name, operation, wanted] of [
    ["otherLayer", { op: "move", id: id.b, dx: 3, dy: 0 }, 250.25],
    ["sameLayer", { op: "move", id: id.a, dx: 7, dy: 0 }, 107],
    ["guideGone", { op: "updateCanvas", guides: [{ axis: "vertical", position: 220 }] }, 100],
  ]) for (const free of [false, true]) {
    await reset();
    await only(id.a, id.b);
    await select(id.a);
    from = middle(await look());
    to = await pull(from, 147, 0, free ? CTRL : 0);
    await edit(operation);
    await pause(150);
    const during = await look();
    await mouse("mouseReleased", to, free ? CTRL : 0);
    await pause(150);
    await follow(`during a drag: ${name}`);
    const landed = free && wanted !== 107 ? 247 : wanted;
    met[`${name}${free ? "Free" : ""}`] = { stored: (await places())[id.a].x, landed, shown: (await look()).box?.left, during: during.box.left, message: during.message };
  }
  check("anotherClientDuringADrag", Object.values(met).every(({ stored, landed, shown, during }) => near(stored, landed) && near(shown, landed, 0.05) && during > 246), met);

  // The other client changes the page after the release and before the edit.
  // The first answer is a conflict. A guide that is gone must not leave a
  // layer beside it, and a different change must not stop the edit.
  const between = (operations) => page.evaluate(`(() => {
    const real = window.fetch;
    window.fetch = async (path, init) => {
      if (init?.method !== "POST" || !String(path).includes("/operation-batches")) return real(path, init);
      window.fetch = real;
      const send = (to, body) => real("/api/projects/deck/" + to, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      await send("undo", {});
      for (const operation of ${JSON.stringify(operations)}) await send("operations", { pageId: "${ids[0]}", operation });
      return real(path, init);
    };
  })()`);
  const races = {};
  for (const [name, theirs, wanted] of [
    ["otherLayer", [{ op: "move", id: id.b, dx: 3, dy: 0 }], 250.25],
    ["sameLayer", [{ op: "move", id: id.a, dx: 3, dy: 0 }], 103],
    ["guideGone", [{ op: "updateCanvas", guides: [] }], 100],
  ]) {
    await reset();
    // This step is the one that the other client takes back. The version is the same again.
    await edit({ op: "setVisible", id: id.b, visible: true });
    await edit({ op: "rename", id: id.b, name: `b ${name}` });
    await follow("the race");
    await only(id.a, id.b);
    await edit({ op: "rename", id: id.b, name: `b ${name} again` });
    await follow("the race");
    await select(id.a);
    await between(theirs);
    from = middle(await look());
    to = await pull(from, 147, 0);
    await mouse("mouseReleased", to);
    await pause(150);
    await follow(`the race ${name}`);
    races[name] = { stored: (await places())[id.a].x, wanted, shown: (await look()).box?.left };
  }
  check("anEditNeverLandsBesideItsLine", Object.values(races).every(({ stored, wanted, shown }) => near(stored, wanted) && near(shown, wanted, 0.05)), races);

  // 12. Two quick drags in sequence, before the first answer.
  await reset();
  await only(id.a);
  await select(id.a);
  before = await steps();
  from = middle(await look());
  to = await pull(from, 147, 0);
  await mouse("mouseReleased", to);
  to = await pull({ x: from.x + 150, y: from.y }, 3, 200);
  await mouse("mouseReleased", to);
  await arrive(before, 2, "two drags");
  one = (await places())[id.a];
  check("twoQuickDragsAreTwoSteps", (await steps()) === before + 2 && near(one.x, 250.25) && one.y === 297.5, { one, steps: (await steps()) - before });

  // Edits that wait for a slow server, then a drag. Each answer comes without
  // the later edits. The layer stays where the person sees it.
  await reset();
  await only(id.a);
  await select(id.a);
  before = await steps();
  from = middle(await look());
  await page.evaluate(`(() => { const real = window.fetch; window.slow = () => { window.fetch = real; };
    window.fetch = async (path, init) => { if (String(path).includes("/operation-batches")) await new Promise((done) => setTimeout(done, 250)); return real(path, init); };
    document.querySelector("#canvas").focus(); })()`);
  for (let count = 0; count < 4; count += 1) {
    await page.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  }
  to = await pull(from, 143, 60);
  const lefts = [];
  for (let count = 0; count < 12; count += 1) { lefts.push((await look()).box.left); await pause(60); }
  await mouse("mouseReleased", to);
  await arrive(before, 5, "the waiting edits");
  one = (await places())[id.a];
  check("aDragStaysInPlaceWhileEditsWait", (await steps()) === before + 5 && near(one.x, 250.25) && one.y === 160 && lefts.every((left) => near(left, 250.25, 0.05)), { one, steps: (await steps()) - before, lefts });

  // Three drags to a line, one after the other. The last two wait together.
  await reset();
  await only(id.a);
  await select(id.a);
  before = await steps();
  from = middle(await look());
  for (const [dx, dy] of [[147, 0], [3, 200], [-2, -90]]) {
    to = await pull(from, dx, dy);
    await mouse("mouseReleased", to);
    from = middle(await look());
  }
  const queued = (await look()).box;
  await arrive(before, 3, "three drags");
  await page.evaluate("window.slow()");
  one = (await places())[id.a];
  let seenThen = await look();
  check("threeWaitingDragsAreThreeSteps", (await steps()) === before + 3 && near(one.x, queued.left, 0.05) && near(one.y, queued.top, 0.05) && near(seenThen.box.left, one.x, 0.05), { one, queued, steps: (await steps()) - before, message: seenThen.message });

  // The server refuses the first of two waiting edits. The second one builds
  // on it, so nothing is saved and the layer goes back.
  await reset();
  await only(id.a);
  await select(id.a);
  before = await steps();
  await page.evaluate(`(() => { const real = window.fetch; let first = true;
    window.slow = () => { window.fetch = real; };
    window.fetch = async (path, init) => { if (first && String(path).includes("/operation-batches")) { first = false; await new Promise((done) => setTimeout(done, 250)); return new Response(JSON.stringify({ error: { code: "invalidOperation", message: "refused by the check" } }), { status: 422, headers: { "content-type": "application/json" } }); } return real(path, init); };
    document.querySelector("#canvas").focus(); })()`);
  for (const [name, code] of [["ArrowRight", 39], ["ArrowDown", 40]]) {
    await page.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: name, code: name, windowsVirtualKeyCode: code });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: name, code: name, windowsVirtualKeyCode: code });
  }
  const both = (await look()).box;
  await pause(400);
  await arrive(before, 0, "a refused edit");
  one = (await places())[id.a];
  seenThen = await look();
  check("aRefusedEditTakesTheNextWithIt", (await steps()) === before && both.left === 101 && both.top === 101 && one.x === 100 && one.y === 100 && near(seenThen.box.left, 100, 0.05) && near(seenThen.box.top, 100, 0.05), { one, both, shown: seenThen.box, steps: (await steps()) - before });

  // A layer below the window attracts nothing until it shows.
  const reached = {};
  for (const [name, height] of [["hidden", 560], ["shown", 1000]]) {
    await page.send("Emulation.setDeviceMetricsOverride", { width: 1500, height, deviceScaleFactor: density, mobile: false });
    await pause(300);
    await page.click("#zoom-fit");
    await page.click("#zoom-100");
    await reset([]);
    await only(id.a, id.b);
    await page.evaluate(`document.querySelector("#stage-viewport").scrollTop = document.querySelector("#stage-viewport").scrollTop + document.querySelector("#canvas").getBoundingClientRect().top - document.querySelector("#stage-viewport").getBoundingClientRect().top - 60`);
    await pause(300);
    await select(id.a);
    from = middle(await look());
    to = await pull(from, 303, 0);
    reached[name] = names(await look());
    await key("rawKeyDown", "Escape", "Escape");
    await mouse("mouseReleased", to);
  }
  check("onlyLayersInTheWindowAttract", reached.hidden === "" && reached.shown.includes("v400"), reached);

  // The snap line has a colour of its own, on white and on dark paper.
  const colours = {};
  for (const background of ["#ffffff", "#101418"]) {
    await reset();
    await edit({ op: "updateCanvas", background, margins: { top: 20, right: 20, bottom: 20, left: 20 }, bleed: { top: 9, right: 9, bottom: 9, left: 9 } });
    await follow("the paper");
    await only(id.a);
    await select(id.a);
    to = await pull(middle(await look()), 147, 0);
    colours[background] = await page.evaluate(`(() => { const line = getComputedStyle(document.querySelector(".smart-guide"), "::before"), marks = getComputedStyle(document.querySelector("#page-marks"));
      return { snap: line.backgroundColor, width: line.width, others: ["margins", "trim", "bleed", "guide", "guide-moving"].map((name) => { const probe = document.createElement("i"); probe.style.color = marks.getPropertyValue("--mark-" + name); document.body.append(probe); const { color } = getComputedStyle(probe); probe.remove(); return color; }) }; })()`);
    if (options.shots) await shot(`snap-${background.slice(1)}`);
    await key("rawKeyDown", "Escape", "Escape");
    await mouse("mouseReleased", to);
  }
  await edit({ op: "updateCanvas", background: "#ffffff", bleed: null });
  const parts = (colour) => colour.match(/[\d.]+/g).slice(0, 3).map(Number);
  const apart = (left, right) => Math.hypot(...parts(left).map((value, index) => value - parts(right)[index]));
  check("theSnapLineHasItsOwnColour", Object.values(colours).every(({ snap, width, others }) => width === "2px" && others.every((one) => apart(snap, one) > 70)), colours);

  // The hint is at the switch. A refusal goes with the next edit that is saved.
  await reset();
  await page.click("#view-menu");
  await page.waitFor(`document.querySelector("#snap-hint")?.getBoundingClientRect().height > 0`, "the hint");
  const hint = await page.evaluate(`document.querySelector("#snap-hint").textContent`);
  await page.click("#view-menu");
  await page.waitFor(`!document.querySelector("[data-overlay]")`, "the closed view menu");
  await only(id.a);
  await select(id.a);
  await between([{ op: "rotate", id: id.a, degrees: 20 }]);
  await edit({ op: "rename", id: id.b, name: "again" });
  await follow("the refusal");
  to = await pull(middle(await look()), 30, 0);
  await mouse("mouseReleased", to);
  await page.waitFor(`document.querySelector("#status").textContent.includes("not saved")`, "the refusal");
  const sign = () => page.evaluate(`({ text: document.querySelector("#status").textContent, state: document.querySelector("#save-state").textContent })`);
  const refusal = await sign();
  await still("the refusal");
  to = await pull(middle(await look()), 30, 0);
  await mouse("mouseReleased", to);
  await pause(300);
  await still("the next edit");
  const next = await sign();
  check("theMessageGoesWithTheNextEdit", /Ctrl/.test(hint) && /current state/.test(refusal.text) && !/not saved/.test(next.text) && /saved/i.test(next.state) && refusal.state !== next.state, { hint, refusal, next });

  if (options.shots) {
    await reset();
    await only(id.a, id.b);
    await select(id.a);
    to = await pull(middle(await look()), 147, 197);
    await shot("snap");
    await key("rawKeyDown", "Escape", "Escape");
    await mouse("mouseReleased", to);
  }
  result.pageErrors = page.events.filter((event) => /error|exception/i.test(event));
  check("noPageError", result.pageErrors.length === 0, result.pageErrors);
  result.ok = failures.length === 0;
} catch (error) {
  failures.push(String(error.stack ?? error));
} finally {
  result.failures = failures;
  writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
  await browser?.close();
  front?.stop();
  await server.stop();
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(JSON.stringify({ check: result.check, ok: result.ok, density, checks: Object.keys(result.checks).length }));
