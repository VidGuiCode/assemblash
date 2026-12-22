// Browser acceptance for the rulers, the grid, the margins and the bleed lines.
//
// The check compares each line on the screen with the box of the page and the
// stored numbers: at Fit, 100 % and 800 %, during a zoom, after a pan past the
// edge, with other panels, and after a change of page or project. It sets
// margins in Studio and reads them back over HTTP, the CLI and MCP. It exports
// each format from Studio with all overlays off and on, and compares the bytes.
//
//   node scripts/page_overlays_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>    use this interface build, not the embedded one
//   --density 1.25   the display scale
//   --shots <folder> write a screenshot of each theme, language and width
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { startBrowser } from "../ui/browser-harness.mjs";
import { Mcp } from "./browser_mcp.mjs";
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

const A4 = { width: 1240, height: 1754 };
const CARD = { width: 900, height: 600 };
const MARGINS = [{ top: 40, right: 60, bottom: 80.5, left: 100 }, { top: 200, right: 30, bottom: 10, left: 300 }];
const NONE = { top: 0, right: 0, bottom: 0, left: 0 };
cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
for (const [id, size] of [["deck", A4], ["card", CARD]]) {
  cli(binary, "new", join(workspace, "projects", id), "--width", size.width, "--height", size.height, "--background", "#ffffff", "--name", id);
}

const result = { check: "pageOverlays", ok: false, density, checks: {} };
const failures = [];
/** Records one check. The run continues, so one failure does not hide the others. */
function check(name, passed, detail) {
  result.checks[name] = detail === undefined ? passed : { passed, detail };
  if (!passed) failures.push(`${name}: ${JSON.stringify(detail)}`);
}

const server = await serve(binary, workspace);
let front;
let browser;
let mcp;
const actor = { kind: "agent", name: "page-overlays-check" };
async function call(project, path, body) {
  const response = await fetch(`${server.base}/api/projects/${project}${path}`, body === undefined ? undefined
    : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}
const canvasOf = async (page) => (await call("deck", `/document?pageId=${page}`)).canvas;
const sides = (value) => value && { top: value.top, right: value.right, bottom: value.bottom, left: value.left };
/** Each file of a project except its exports, by content. */
function projectFiles(project) {
  const root = join(workspace, "projects", project);
  const files = {};
  const walk = (folder) => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) { if (entry.name !== "exports") walk(path); }
      else files[relative(root, path)] = createHash("sha256").update(readFileSync(path)).digest("hex");
    }
  };
  walk(root);
  return JSON.stringify(files);
}

try {
  await call("deck", "/pages", { action: "insert", actor });
  const ids = (await call("deck", "/pages")).pages.map((page) => page.pageId);
  assert.equal(ids.length, 2);
  const box = (x, y, width, height) => ({ op: "create", type: "shape", position: { at: "root" }, transform: { x, y, width, height }, shape: { kind: "rect" } });
  for (const [index, pageId] of ids.entries()) {
    await call("deck", "/operations", { actor, pageId, operation: { op: "updateCanvas", width: A4.width, height: A4.height } });
    await call("deck", "/operations", { actor, pageId, operation: { ...box(-20, 90, 700, 500), fill: index ? "#2f7d4f" : "#b5482f" } });
  }
  await call("deck", "/operations", { actor, pageId: ids[1], operation: { op: "updateCanvas", margins: MARGINS[1] } });
  await call("card", "/operations", { actor, operation: { op: "updateCanvas", margins: { top: 50, right: 50, bottom: 50, left: 50 }, bleed: { top: 9, right: 12, bottom: 15, left: 18 } } });

  if (options.ui) front = await serveInterface(resolve(options.ui), server.base);
  browser = await startBrowser(front?.base ?? server.base, 1400, 900, undefined, density);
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

  const mouse = (type, x, y, extra = {}) => page.send("Input.dispatchMouseEvent", { type, x, y, ...extra });
  const key = async (name, code, modifiers = 0) => {
    const keyCode = { Enter: 13, Space: 32, Escape: 27, ArrowDown: 40, KeyR: 82 }[code];
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: name, code, modifiers, windowsVirtualKeyCode: keyCode, text: code === "Enter" ? "\r" : code === "Space" ? " " : undefined });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: name, code, modifiers, windowsVirtualKeyCode: keyCode });
  };
  async function still(name) {
    await pause(170);
    await page.waitFor(`document.querySelector("#canvas").dataset.view === "settled" && document.querySelector("#canvas-image")?.naturalWidth > 0 && !document.querySelector("#save-state").textContent.includes("Working")`, name, 20000);
  }
  const open = async (project) => {
    await page.click("#project-add");
    await page.waitFor(`document.querySelector('#project-options [data-project-id="${project}"]')`, `${project} in the picker`);
    await page.click(`#project-options [data-project-id="${project}"]`);
  };
  const indicator = (text) => page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "${text}"`, `page ${text}`);
  const names = ["rulers", "grid", "margins", "bleed"];
  /** Sets the switches with the view menu. */
  async function switches(wanted) {
    await page.click("#view-menu");
    await page.waitFor(`document.querySelectorAll("[data-overlay]").length === 4`, "the view menu");
    for (const name of names) {
      const on = await page.evaluate(`document.querySelector('[data-overlay="${name}"]').getAttribute("aria-checked") === "true"`);
      if (name in wanted && on !== wanted[name]) await page.click(`[data-overlay="${name}"]`);
    }
    await page.click("#view-menu");
    await page.waitFor(`!document.querySelector("[data-overlay]")`, "the view menu closed");
  }
  const every = (on) => switches(Object.fromEntries(names.map((name) => [name, on])));

  /**
   * Compares what is on the screen with the page box and the stored numbers.
   * Answers the largest error in CSS pixels, and what was seen.
   */
  const measure = (canvas) => page.evaluate(`(() => {
    const canvas = ${JSON.stringify(canvas)};
    const view = document.querySelector("#stage-viewport").getBoundingClientRect();
    const own = document.querySelector("#canvas").getBoundingClientRect();
    const scale = own.width / canvas.width;
    const errors = [];
    const seen = { scale, x: own.left - view.left, y: own.top - view.top };
    for (const [name, start, from, size, length] of [["top", own.left, view.left, canvas.width, view.width], ["left", own.top, view.top, canvas.height, view.height]]) {
      const ruler = document.querySelector(".ruler-" + name);
      if (!ruler.getClientRects().length) { errors.push([name, "hidden", Infinity]); continue; }
      const numbers = [...ruler.querySelectorAll("text")].map((node) => {
        const [x, y] = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(node.getAttribute("transform")).slice(1).map(Number);
        return { value: Number(node.dataset.value), at: (name === "top" ? x : y) - 3.5 };
      });
      if (numbers.length < 3) errors.push([name, "numbers", Infinity]);
      for (const { value, at } of numbers) errors.push([name, value, Math.abs(at - (start - from + value * scale))]);
      // Zero has its number when the page origin is in the view.
      if (start >= from + 20 && start < from + length - 20 && !numbers.some((one) => one.value === 0)) errors.push([name, "no zero", Infinity]);
      const band = ruler.querySelector(".ruler-page").getBoundingClientRect();
      const box = ruler.getBoundingClientRect();
      const end = name === "top" ? [box.left, box.right] : [box.top, box.bottom];
      const cut = (value) => Math.min(end[1], Math.max(end[0], value));
      const shown = name === "top" ? [band.left, band.right] : [band.top, band.bottom];
      errors.push([name, "page start", Math.abs(shown[0] - cut(start))], [name, "page end", Math.abs(shown[1] - cut(start + size * scale))]);
      seen[name] = numbers.slice(0, 3).map((one) => one.value);
    }
    const line = (selector, wanted, way) => {
      const node = document.querySelector(selector);
      const visible = node.getClientRects().length > 0;
      if (visible !== Boolean(wanted)) { errors.push([selector, visible ? "shown" : "hidden", Infinity]); return; }
      if (!wanted) return;
      const box = node.getBoundingClientRect();
      errors.push([selector, "left", Math.abs(box.left - own.left - way * wanted.left * scale)],
        [selector, "top", Math.abs(box.top - own.top - way * wanted.top * scale)],
        [selector, "right", Math.abs(own.right - box.right - way * wanted.right * scale)],
        [selector, "bottom", Math.abs(own.bottom - box.bottom - way * wanted.bottom * scale)]);
    };
    line(".page-margins", canvas.margins, 1);
    line(".page-bleed", canvas.bleed, -1);
    line(".page-trim", canvas.bleed && ${JSON.stringify(NONE)}, 1);
    // With the page out of the view, the grid has nothing to draw.
    const pageInView = own.left < view.right && own.right > view.left && own.top < view.bottom && own.bottom > view.top;
    const drawn = document.querySelector(".page-grid").getClientRects().length > 0;
    if (drawn !== pageInView) errors.push(["grid", drawn ? "shown" : "hidden", Infinity]);
    if (drawn) {
      const grid = document.querySelector(".page-grid").getBoundingClientRect();
      const part = document.querySelector(".page-grid").viewBox.baseVal;
      errors.push(["grid", "left", Math.abs(grid.left - own.left - part.x * scale)], ["grid", "top", Math.abs(grid.top - own.top - part.y * scale)],
        ["grid", "right", Math.abs(grid.right - own.left - (part.x + part.width) * scale)], ["grid", "bottom", Math.abs(grid.bottom - own.top - (part.y + part.height) * scale)]);
      // The lines cover all of the page that is in the view.
      if (grid.left > Math.max(own.left, view.left) + 0.1 || grid.top > Math.max(own.top, view.top) + 0.1
        || grid.right < Math.min(own.right, view.right) - 0.1 || grid.bottom < Math.min(own.bottom, view.bottom) - 0.1) errors.push(["grid", "does not cover the view", Infinity]);
      const numbers = [...document.querySelectorAll(".ruler-top text")].map((node) => Number(node.dataset.value));
      if (Number(document.querySelector(".page-grid").dataset.step) !== numbers[1] - numbers[0]) errors.push(["grid", "step", Infinity]);
    }
    const worst = errors.sort((a, b) => b[2] - a[2])[0];
    return { ...seen, worst };
  })()`);
  const right = (seen) => Number.isFinite(seen.worst[2]) && seen.worst[2] < 0.75;

  // 0. A new browser: no ruler and no grid. The saved margins of a page show.
  await open("deck");
  await indicator("1 / 2");
  await still("the deck");
  const first = await page.evaluate(`({ rulers: document.querySelector("#rulers").hidden, grid: document.querySelector(".page-grid").hasAttribute("hidden"), margins: document.querySelector(".page-margins").hidden })`);
  check("startsWithoutRulersAndGrid", first.rulers && first.grid && first.margins, first);
  await every(true);
  await still("all overlays on");

  // 1. Asymmetric margins in Studio: one step, equal over HTTP, CLI and MCP.
  const type = (field, values) => page.evaluate(`(() => {
    const linked = document.querySelector("#canvas-${field}-linked");
    const values = ${JSON.stringify(values)};
    if (linked.checked !== (typeof values !== "object")) linked.click();
    return new Promise((done) => requestAnimationFrame(() => {
      for (const [side, value] of Object.entries(typeof values === "object" ? values : { top: values })) {
        const input = document.querySelector("#canvas-${field}-" + side);
        input.value = String(value);
        input.dispatchEvent(new Event("input", { bubbles: true })); input.dispatchEvent(new Event("change", { bubbles: true }));
      }
      done(true);
    }));
  })()`);
  const typed = (field) => page.evaluate(`Object.fromEntries(["top", "right", "bottom", "left"].map((side) => [side, document.querySelector("#canvas-${field}-" + side).value]))`);
  const texts = (value) => Object.fromEntries(Object.entries(value).map(([side, number]) => [side, String(number)]));
  const history = async () => (await call("deck", "/history")).entries.length;
  await page.click("#edit-canvas");
  await page.waitFor(`document.querySelector("#canvas-margins-left")`, "the margin fields");
  const steps = await history();
  await type("margins", MARGINS[0]);
  await page.click("#canvas-apply");
  await page.waitFor(`document.querySelector("#canvas-margins-left").value === "100" && document.querySelector("#canvas-apply").disabled && !document.querySelector(".page-margins").hidden`, "the margins applied");
  await still("the margins");
  mcp = new Mcp(binary, workspace, { ...process.env });
  await mcp.start("page-overlays-check");
  const reads = {
    http: sides((await canvasOf(ids[0])).margins),
    cli: sides(JSON.parse(cli(binary, "show", join(workspace, "projects", "deck"), "--page", ids[0])).canvas.margins),
    mcp: sides((await mcp.tool("get_document_state", { project: "deck", pageId: ids[0] })).document.canvas.margins),
  };
  check("marginsAreEqualOverHttpCliAndMcp", Object.values(reads).every((one) => JSON.stringify(one) === JSON.stringify(MARGINS[0])), reads);
  check("marginsAreOneStep", (await history()) === steps + 1, { before: steps, after: await history() });
  await page.send("Page.reload");
  await page.waitFor(`document.readyState === "complete" && document.querySelector("#canvas") && !document.querySelector("#canvas").hidden`, "the project after a reload", 20000);
  await still("after a reload");
  await page.waitFor(`document.querySelector("#canvas-margins-left")`, "the margin fields");
  const reloaded = { fields: await typed("margins"), seen: await measure(await canvasOf(ids[0])),
    clear: await page.evaluate(`document.querySelector(".toolrail").getBoundingClientRect().top >= document.querySelector(".ruler-top").getBoundingClientRect().bottom`) };
  check("marginsAndSwitchesStayAfterAReload", reloaded.clear && JSON.stringify(reloaded.fields) === JSON.stringify(texts(MARGINS[0])) && right(reloaded.seen), reloaded);

  // 2. Margins without a safe area: refused by the engine, nothing changes.
  const before = { canvas: JSON.stringify(await canvasOf(ids[0])), files: projectFiles("deck"), steps: await history() };
  const wrong = { top: 5, right: 700, bottom: 5, left: 540 };
  await type("margins", wrong);
  await page.click("#canvas-apply");
  await page.waitFor(`!document.querySelector("#canvas-error").hidden`, "the refusal beside the fields");
  // Studio says it first. The engine has the same rule for each other client.
  const engine = await fetch(`${server.base}/api/projects/deck/operations`, { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor, pageId: ids[0], operation: { op: "updateCanvas", margins: wrong } }) });
  const refused = {
    engine: (await engine.json()).error,
    message: await page.evaluate(`document.querySelector("#canvas-error").textContent`),
    fields: await typed("margins"),
    seen: await measure(await canvasOf(ids[0])),
    same: { canvas: before.canvas === JSON.stringify(await canvasOf(ids[0])), files: before.files === projectFiles("deck"), steps: before.steps === await history() },
  };
  check("marginsWithoutASafeAreaAreRefused", refused.message.includes("Left and right are 1,240 px together, and the page is 1,240 px wide.") && engine.status === 422 &&
    JSON.stringify(refused.fields) === JSON.stringify(texts(wrong)) && right(refused.seen) && Object.values(refused.same).every(Boolean), refused);
  const sent = writes.length;
  await type("margins", { ...wrong, right: -4 });
  await page.click("#canvas-apply");
  await pause(150);
  check("aNegativeSideIsNotSent", writes.length === sent && !(await page.evaluate(`document.querySelector("#canvas-margins-right").validity.valid`)), writes.slice(sent));

  // The typed numbers would stay as unapplied changes. The stored ones are no change.
  await type("margins", MARGINS[0]);

  // 3. Undo one time, then redo. Linked fields, and an empty form clears the value.
  await page.click("#undo");
  await page.waitFor(`document.querySelector(".page-margins").hidden && document.querySelector("#canvas-margins-left").value === ""`, "the margins undone");
  check("oneUndoTakesTheMarginsBack", !(await canvasOf(ids[0])).margins && (await history()) >= steps, await canvasOf(ids[0]));
  await still("after the undo");
  await page.click("#redo");
  await page.waitFor(`document.querySelector("#canvas-margins-left").value === "100"`, "the margins again");
  await still("after the redo");
  await type("bleed", 9);
  check("linkedSidesChangeTogether", Object.values(await typed("bleed")).every((value) => value === "9"), await typed("bleed"));
  await page.click("#canvas-apply");
  await page.waitFor(`!document.querySelector(".page-bleed").hidden`, "the bleed line");
  await still("the bleed");
  await page.click("#canvas-bleed-clear");
  await page.click("#canvas-apply");
  await page.waitFor(`document.querySelector(".page-bleed").hidden`, "the bleed cleared");
  await still("the bleed cleared");
  const cleared = await canvasOf(ids[0]);
  check("clearRemovesTheBleedAndKeepsTheMargins", !cleared.bleed && JSON.stringify(sides(cleared.margins)) === JSON.stringify(MARGINS[0]), cleared);

  // An unapplied change stays with its page, and the edit names only that
  // change. The engine keeps a bleed that the operation does not name, and
  // clears one that is null.
  await type("margins", { top: 21 });
  await page.click("#page-next");
  await indicator("2 / 2");
  await still("page 2 with a draft on page 1");
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", bleed: { top: 7, right: 7, bottom: 7, left: 7 }, background: "#eef2ff" } });
  await page.click("#page-previous");
  await indicator("1 / 2");
  await still("page 1 with its draft");
  const draftFields = { margins: await typed("margins"), bleed: await typed("bleed") };
  await page.click("#canvas-apply");
  await page.waitFor(`document.querySelector("#canvas-apply").disabled`, "the draft applied");
  await still("the draft applied");
  const kept = await canvasOf(ids[0]);
  check("anUnappliedChangeKeepsTheEditsOfOthers", draftFields.margins.top === "21" && draftFields.bleed.top === "7" &&
    JSON.stringify(sides(kept.margins)) === JSON.stringify({ ...MARGINS[0], top: 21 }) && kept.bleed?.top === 7 && kept.background === "#eef2ff", { draftFields, kept });
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", margins: MARGINS[0], bleed: null, background: "#ffffff" } });
  await page.waitFor(`document.querySelector("#canvas-margins-top").value === "40" && document.querySelector("#canvas-bleed-top").value === ""`, "the values of the API", 10000);
  const nulled = await canvasOf(ids[0]);
  check("nullClearsAnInset", !nulled.bleed && nulled.margins.top === 40, nulled);
  await still("the values of the API");

  // 4. The lines stay on the page through zoom, pan and panel changes.
  const own = { ...A4, margins: MARGINS[0] };
  const places = {};
  const place = async (name, canvas = own) => {
    places[name] = await measure(canvas);
    if (!right(places[name])) failures.push(`place ${name}: ${JSON.stringify(places[name])}`);
  };
  const centre = await page.evaluate(`(() => { const b = document.querySelector("#stage-viewport").getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })()`);
  await page.click("#zoom-fit");
  await still("Fit");
  await place("fit");
  await page.click("#zoom-100");
  await still("100 %");
  await place("100");
  // The pixel at the page edge has the zero line of the ruler.
  const shot = await page.send("Page.captureScreenshot", { format: "png" });
  const zero = await page.evaluate(`(async () => {
    const view = document.querySelector("#stage-viewport").getBoundingClientRect(), own = document.querySelector("#canvas").getBoundingClientRect();
    const image = await createImageBitmap(await (await fetch("data:image/png;base64,${shot.data}")).blob());
    const context = new OffscreenCanvas(image.width, image.height).getContext("2d");
    context.drawImage(image, 0, 0);
    const y = Math.round((view.top + 17) * ${density}), x = Math.round(own.left * ${density});
    const row = [...context.getImageData(x - 4, y, 9, 1).data].filter((_, at) => at % 4 === 0);
    return { row, darkest: row.indexOf(Math.min(...row)) - 4, inView: own.left > view.left + 24 };
  })()`);
  check("zeroLineIsOnThePixelOfThePageEdge", !zero.inView || Math.abs(zero.darkest) <= 1, zero);
  const drag = async (dx, dy) => {
    await mouse("mousePressed", centre.x, centre.y, { button: "middle", buttons: 4, clickCount: 1 });
    for (let part = 1; part <= 5; part += 1) await mouse("mouseMoved", centre.x + (dx * part) / 5, centre.y + (dy * part) / 5, { button: "middle", buttons: 4 });
    await mouse("mouseReleased", centre.x + dx, centre.y + dy, { button: "middle", clickCount: 1 });
  };
  await drag(-420, -330);
  await still("a negative pan");
  await place("negativePan");
  assert.ok(places.negativePan.x < 0 || places.negativePan.y < 0, "the pan did not pass the edge");
  await drag(-3000, -3000);
  await still("a pan to the limit");
  await place("panLimit");
  await page.click("#zoom-fit");
  await still("Fit again");
  // During the gesture, before it settles.
  let middle = 0;
  await mouse("mouseMoved", centre.x, centre.y);
  for (let step = 0; step < 40; step += 1) {
    await mouse("mouseWheel", centre.x, centre.y, { deltaX: 0, deltaY: -120, modifiers: 2 });
    const moving = await page.evaluate(`document.querySelector("#canvas").dataset.view === "moving"`);
    await page.evaluate(`new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))`);
    const now = await measure(own);
    if (moving) middle += 1;
    if (!right(now)) { check("linesFollowDuringAZoom", false, now); break; }
  }
  check("zoomWasMeasuredWhileItMoved", middle > 20, middle);
  await still("800 %");
  await place("800");
  assert.ok(Math.abs(places["800"].scale - 8) < 0.01, "not at 800 %");
  await mouse("mouseWheel", centre.x, centre.y, { deltaX: 130, deltaY: 240 });
  await still("a scroll at 800 %");
  await place("800scrolled");
  // The wheel on a ruler does what it does on the stage.
  const view = await page.evaluate(`(() => { const b = document.querySelector("#stage-viewport").getBoundingClientRect(); return { left: b.left, top: b.top }; })()`);
  await mouse("mouseWheel", centre.x, view.top + 10, { deltaX: 0, deltaY: 200 });
  await still("a scroll on the ruler");
  await place("scrolledOnTheRuler");
  check("theWheelWorksOnARuler", Math.abs(places.scrolledOnTheRuler.y - places["800scrolled"].y + 200) < 1.5, places.scrolledOnTheRuler.y - places["800scrolled"].y);
  for (const name of ["panelsHidden", "panelsShown"]) {
    await page.click("#panels-toggle");
    await still(name);
    await place(name);
  }
  check("panelsDoNotMoveThePage", Math.abs(places.panelsShown.x - places.scrolledOnTheRuler.x) < 1, places.panelsShown);

  // 5. Another page at this zoom: its own margins at its own origin.
  await page.click("#page-next");
  await indicator("2 / 2");
  await still("page 2");
  await place("page2at800", { ...A4, margins: MARGINS[1] });
  await page.click("#page-previous");
  await indicator("1 / 2");
  await still("page 1");
  await place("page1at800");
  // Another project, and back to the remembered view.
  await open("card");
  await page.waitFor(`document.querySelector("#canvas-width")?.value === "900"`, "the card");
  await still("the card");
  const card = { ...CARD, margins: { top: 50, right: 50, bottom: 50, left: 50 }, bleed: { top: 9, right: 12, bottom: 15, left: 18 } };
  await place("otherProject", card);
  await page.click('[data-tab-id="deck"]');
  await page.waitFor(`document.querySelector("#canvas-width")?.value === "1240"`, "the deck");
  await still("the deck again");
  await place("projectBack");
  result.checks.linesAreInPlace = places;

  // 6. The lines take no press: the layer below a margin line can be selected.
  await page.click("#zoom-fit");
  await still("Fit for the selection");
  const under = await page.evaluate(`(() => {
    const line = document.querySelector(".page-margins").getBoundingClientRect(), own = document.querySelector("#canvas").getBoundingClientRect();
    const spot = { x: line.left, y: own.top + own.height * 0.2 };
    return { ...spot, hit: document.elementFromPoint(spot.x, spot.y)?.className };
  })()`);
  await mouse("mousePressed", under.x, under.y, { button: "left", buttons: 1, clickCount: 1 });
  await mouse("mouseReleased", under.x, under.y, { button: "left", clickCount: 1 });
  await page.waitFor(`document.querySelector(".handle-box")`, "the selected layer").catch(() => undefined);
  check("aLayerUnderALineCanBeSelected", under.hit === "layer-hitbox" && await page.evaluate(`Boolean(document.querySelector(".handle-box"))`), under);
  await key("Escape", "Escape");

  // 7. Keyboard: the shortcut, the menu, and no shortcut in a field.
  await page.evaluate(`document.querySelector("#canvas").focus()`);
  const rulers = () => page.evaluate(`!document.querySelector("#rulers").hidden`);
  const keys = [];
  await key("R", "KeyR", 8);
  keys.push(await rulers());
  await key("R", "KeyR", 8);
  keys.push(await rulers());
  await page.click("#edit-canvas");
  await page.waitFor(`document.querySelector("#canvas-width")?.getClientRects().length > 0`, "the canvas fields");
  await page.evaluate(`document.querySelector("#canvas-width").focus()`);
  await key("R", "KeyR", 8);
  keys.push(await rulers());
  await page.evaluate(`document.querySelector("#view-menu").focus()`);
  await key("Enter", "Enter");
  await page.waitFor(`document.activeElement?.closest('[role="menu"]')`, "the focus in the view menu");
  await key("ArrowDown", "ArrowDown");
  await pause(60);
  const focused = await page.evaluate(`document.activeElement?.dataset.overlay ?? null`);
  await key(" ", "Space");
  await pause(60);
  const toggled = focused && await page.evaluate(`document.querySelector('[data-overlay="${focused}"]').getAttribute("aria-checked")`);
  await key(" ", "Space");
  await pause(60);
  await key("Escape", "Escape");
  await page.waitFor(`!document.querySelector("[data-overlay]")`, "the view menu closed");
  const returned = await page.evaluate(`document.activeElement?.id`);
  check("theKeyboardReachesTheSwitches", keys.join() === "false,true,true" && toggled === "false" && returned === "view-menu", { keys, focused, toggled, returned });

  // 8. No switch reaches the document, its history or an export.
  await open("card");
  await page.waitFor(`document.querySelector("#canvas-width")?.value === "900"`, "the card");
  await still("the card for the exports");
  const FORMATS = [["png"], ["jpeg"], ["webp"], ["svg"], ["pdf", "raster"], ["pdf", "vector"], ["pdf", "raster", "print"], ["pdf", "vector", "print"]];
  async function exportAll(label) {
    const files = {};
    await page.evaluate(`window.dispatchEvent(new Event("assemblash:export-open"))`);
    await page.waitFor(`document.querySelector("#export-dialog").dataset.state === "open" && document.querySelector("#export-formats")`, "the export dialog");
    for (const [format, mode, print] of FORMATS) {
      const name = [label, format, mode, print].filter(Boolean).join("-");
      const pick = async (group, attribute, value) => {
        const node = `document.querySelector('${group} [${attribute}="${value}"]')`;
        await page.waitFor(node, `${name}: ${value}`);
        await page.evaluate(`${node}.click()`);
        await page.waitFor(`${node}.getAttribute("aria-checked") === "true"`, `${name}: ${value} selected`);
      };
      await pick("#export-formats", "data-format", format);
      if (mode) await pick("#export-pdf-mode", "data-pdf-mode", mode);
      if (format !== "svg" && mode !== "vector") await pick("#export-options", "data-resolution", "original");
      if (format === "pdf") {
        await page.waitFor(`document.querySelector("#export-print")`, "the print switch");
        if (await page.evaluate(`document.querySelector("#export-print").checked !== ${Boolean(print)}`)) await page.click("#export-print");
      }
      await page.evaluate(`(() => {
        const input = document.querySelector("#export-name");
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, ${JSON.stringify(name)});
        input.dispatchEvent(new Event("input", { bubbles: true })); input.dispatchEvent(new Event("change", { bubbles: true }));
      })()`);
      await page.waitFor(`document.querySelector("#export-name").value === ${JSON.stringify(name)}`, "the file name");
      await page.click("#export-confirm");
      await page.waitFor(`document.querySelector("#export-error") || (!document.querySelector("#export-download").hidden && document.querySelector("#export-download").download.startsWith(${JSON.stringify(`${name}.`)}))`, `${name}: the download`, 60000);
      const data = await page.evaluate(`(async () => {
        const error = document.querySelector("#export-error");
        if (error) return "!" + error.textContent;
        const bytes = new Uint8Array(await (await fetch(document.querySelector("#export-download").href)).arrayBuffer());
        return bytes.length + ":" + [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((one) => one.toString(16).padStart(2, "0")).join("");
      })()`);
      files[[format, mode, print].filter(Boolean).join("-")] = data;
    }
    await page.click("#export-cancel");
    await page.waitFor(`document.querySelector("#export-dialog").dataset.state === "closed"`, "the export dialog closed");
    return files;
  }
  const same = (a, b, without = []) => Object.keys(a).filter((name) => !without.includes(name) && (a[name] !== b[name] || a[name].startsWith("!")));
  await every(true);
  const state = projectFiles("card");
  const quiet = writes.length;
  await every(false);
  await every(true);
  await every(false);
  await pause(300);
  check("theSwitchesWriteNothing", writes.length === quiet && projectFiles("card") === state, writes.slice(quiet));
  const off = await exportAll("off");
  await every(true);
  const on = await exportAll("on");
  check("exportsAreEqualWithAndWithoutOverlays", same(off, on).length === 0 && projectFiles("card") === state, { different: same(off, on), files: on });
  // A change of the bleed changes print geometry only. The margins change no byte.
  const prints = ["pdf-raster-print", "pdf-vector-print"];
  await call("card", "/operations", { actor, operation: { op: "updateCanvas", margins: { ...NONE, left: 200 } } });
  await page.waitFor(`document.querySelector("#canvas-margins-left")?.value === "200"`, "the new margins");
  await still("the new margins");
  const moved = await exportAll("moved");
  check("marginsChangeNoExport", same(on, moved).length === 0, same(on, moved));
  await call("card", "/operations", { actor, operation: { op: "updateCanvas", bleed: { top: 30, right: 30, bottom: 30, left: 30 } } });
  await page.waitFor(`document.querySelector("#canvas-bleed-left")?.value === "30"`, "the new bleed");
  await still("the new bleed");
  const wide = await exportAll("wide");
  check("bleedChangesPrintPdfOnly", same(on, wide, prints).length === 0 && prints.every((name) => wide[name] !== on[name]), same(on, wide));

  // 9. Themes, languages and narrow windows: the menu and the fields stay reachable.
  const looks = [];
  for (const [theme, language, width] of [["light", "en", 1400], ["dark", "fr", 1100], ["light", "de", 720], ["dark", "de", 390]]) {
    await page.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: density === 1 ? 1 : 0, mobile: false });
    await page.evaluate(`(() => {
      const select = document.querySelector("#setting-language");
      select.value = "${language}";
      select.dispatchEvent(new Event("change", { bubbles: true }));
      document.documentElement.dataset.mantineColorScheme = "${theme}";
    })()`);
    await pause(200);
    await page.evaluate(`document.querySelector("#view-menu").scrollIntoView({ block: "nearest", inline: "nearest" })`);
    await page.click("#view-menu");
    await page.waitFor(`document.querySelectorAll("[data-overlay]").length === 4 && document.querySelector("[data-overlay]").getBoundingClientRect().height > 0`, "the view menu");
    await pause(200);
    const look = await page.evaluate(`(() => {
      const inside = (node) => { const b = node.getBoundingClientRect(); return b.width > 0 && b.left >= -0.5 && b.top >= -0.5 && b.right <= innerWidth + 0.5 && b.bottom <= innerHeight + 0.5; };
      const items = [...document.querySelectorAll("[data-overlay]")];
      const rail = document.querySelector(".toolrail").getBoundingClientRect(), left = document.querySelector(".ruler-left").getBoundingClientRect(), top = document.querySelector(".ruler-top").getBoundingClientRect();
      const colour = (node, name) => getComputedStyle(node)[name];
      return { labels: items.map((node) => node.textContent), items: items.every(inside), button: inside(document.querySelector("#view-menu")),
        clear: rail.left >= left.right && rail.top >= top.bottom, ink: colour(document.querySelector(".ruler text"), "fill"), paper: colour(document.querySelector(".ruler"), "backgroundColor") };
    })()`);
    if (options.shots) {
      mkdirSync(resolve(options.shots), { recursive: true });
      const picture = await page.send("Page.captureScreenshot", { format: "png" });
      writeFileSync(join(resolve(options.shots), `overlays-${theme}-${language}-${width}.png`), Buffer.from(picture.data, "base64"));
    }
    await page.click("#view-menu");
    await page.waitFor(`!document.querySelector("[data-overlay]")`, "the view menu closed");
    looks.push({ theme, language, width, ...look });
  }
  check("themesLanguagesAndNarrowWindows", looks.every((one) => one.items && one.button && one.clear) && looks[0].paper !== looks[1].paper &&
    new Set(looks.map((one) => one.labels[1])).size === 3, looks);
  result.errors = page.events;
  check("noErrorInTheBrowser", page.events.length === 0, page.events);
  result.ok = failures.length === 0;
} catch (error) {
  failures.push(String(error.stack ?? error));
  if (browser) {
    const shot = await browser.page.send("Page.captureScreenshot", { format: "png" }).catch(() => null);
    if (shot) writeFileSync(join(dirname(output), "page-overlays-failure.png"), Buffer.from(shot.data, "base64"));
  }
} finally {
  result.failures = failures;
  writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
  mcp?.close();
  try { await browser?.close(); } finally { front?.stop(); await server.stop(); }
}
console.log(JSON.stringify(result, null, 2));
if (failures.length > 0) process.exitCode = 1;
