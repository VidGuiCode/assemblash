// Native acceptance for the pages of one project (1.17.1) against the
// embedded Rust server.
//
// The page controls add a page in one click, the indicator changes from
// 1 / 1 to 2 / 2, a studio edit goes to the shown page only, the other pages
// show in a stack around the canvas, undo shows the page it changed, a reload
// shows the same page again, and + Add page and the plus between pages insert
// pages at their place. A middle-button pan goes across the page edges, and an
// empty click between two pages clears the selection only.
//
// The page on the screen is the page an edit goes to: an edit made while
// another page loads is not sent, a page that does not load changes nothing,
// Undo and Redo follow the steps of all pages, and a canvas draft stays with
// its page. Run it once:
//
//   node scripts/project_pages_browser.mjs --binary target/debug/assemblash \
//     --workspace <fresh folder> --output <result.json>
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join, resolve } from "node:path";
import { startBrowser } from "../ui/browser-harness.mjs";

const options = Object.fromEntries(process.argv.slice(2).reduce((all, value, index, args) => {
  if (value.startsWith("--")) all.push([value.slice(2), args[index + 1]]);
  return all;
}, []));
for (const key of ["binary", "workspace", "output"]) assert.ok(options[key], `Require --${key}`);
const binary = resolve(options.binary);
const workspace = resolve(options.workspace);
const output = resolve(options.output);
assert.ok(!existsSync(join(workspace, "projects")), "Use a fresh workspace");
mkdirSync(dirname(output), { recursive: true });
const env = { ...process.env };
for (const key of ["ASSEMBLASH_WORKSPACE", "ASSEMBLASH_FONT_STORE", "ASSEMBLASH_BIND", "ASSEMBLASH_TOKEN"]) delete env[key];
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

function cliOk(...args) {
  const run = spawnSync(binary, args, { env, encoding: "utf8", windowsHide: true, timeout: 30000 });
  assert.equal(run.status, 0, `${args[0]}: ${run.stderr}`);
  return (run.stdout ?? "").trim();
}
async function until(probe, name, ms = 15000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await probe()) return;
    await pause(50);
  }
  throw new Error(`Timeout: ${name}`);
}
async function freePort() {
  const probe = createServer();
  await new Promise((done) => probe.listen(0, "127.0.0.1", done));
  const port = probe.address().port;
  await new Promise((done) => probe.close(done));
  return port;
}

cliOk("workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
const project = join(workspace, "projects", "deck");
cliOk("new", project, "--width", "400", "--height", "300", "--background", "#ffffff", "--name", "Deck");
cliOk("add-rect", project, "--fill", "#cc3333", "--x", "20", "--y", "20", "--width", "200", "--height", "150");
// A project whose first page is never edited, for the edit target checks.
cliOk("new", join(workspace, "projects", "talk"), "--width", "400", "--height", "300", "--background", "#ffffff", "--name", "Talk");

const result = { check: "projectPages", ok: false, checks: {} };
let server;
let base;
let browser;

async function startServer() {
  const port = await freePort();
  base = `http://127.0.0.1:${port}`;
  server = spawn(binary, ["serve", "--workspace", workspace, "--port", String(port), "--reclaim-stale-locks"], { env, stdio: "ignore", windowsHide: true });
  await until(async () => {
    if (server.exitCode !== null) throw new Error(`server exited ${server.exitCode}`);
    try { return (await fetch(`${base}/api/version`)).ok; } catch { return false; }
  }, "server startup");
}
async function stopServer() {
  try {
    await fetch(`${base}/api/shutdown`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
  } catch { /* already gone */ }
  await until(() => server.exitCode !== null, "server exit").catch(() => server.kill());
}
async function api(path) {
  const response = await fetch(base + path);
  const body = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(body)}`);
  return body;
}
const pages = async (id = "deck") => (await api(`/api/projects/${id}/pages`)).pages.map((page) => page.pageId);
const layersOn = async (page) => (await api(`/api/projects/deck/document?pageId=${page}`)).layers.length;

let page;
const indicator = () => page.evaluate(`document.querySelector("#page-indicator")?.textContent.trim() ?? null`);
const layerCount = () => page.evaluate(`document.querySelectorAll("#layers .layer[data-id]").length`);
async function openProject(id) {
  await page.click("#project-add");
  await page.waitFor(`document.querySelector('#project-options [data-project-id="${id}"]')`, `${id} in the picker`);
  await page.click(`#project-options [data-project-id="${id}"]`);
  await page.waitFor(`document.querySelector("#canvas-image")?.naturalWidth > 0`, `${id} preview`, 15000);
}

try {
  await startServer();
  browser = await startBrowser(base);
  assert.ok(browser, "Chrome or Chromium is required");
  page = browser.page;

  await openProject("deck");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "1 / 1"`, "1 / 1 for one page");
  assert.equal(await layerCount(), 1);
  result.checks.onePage = true;

  // One click adds a blank page after the shown page and shows it.
  await page.click("#page-add");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "2 / 2"`, "2 / 2 after Add page");
  const [first, second] = await pages();
  assert.ok(second, "the server lists two pages");
  await page.waitFor(`document.querySelectorAll("#layers .layer[data-id]").length === 0`, "the new page is blank");
  result.checks.addPage = true;

  // A studio edit goes to the shown page only.
  await page.click(`.shape-preset[data-shape="rect"]`);
  await until(async () => (await layersOn(second)) === 1, "the rectangle on page 2");
  assert.equal(await layersOn(first), 1, "page 1 is unchanged");
  await page.waitFor(`document.querySelectorAll("#layers .layer[data-id]").length === 1`, "the layer list of page 2");
  result.checks.editGoesToShownPage = true;

  // The stack shows page 1 above the canvas, with a label above each page.
  await page.waitFor(`document.querySelectorAll("#page-stack .page-name").length === 2`, "two page labels");
  await page.waitFor(`document.querySelector('#page-stack .page-ghost[data-page-id="${first}"]')`, "page 1 in the stack");
  const ghost = await page.evaluate(`(() => {
    const ghost = document.querySelector('#page-stack .page-ghost[data-page-id="${first}"]').getBoundingClientRect();
    const canvas = document.querySelector("#canvas").getBoundingClientRect();
    return { above: ghost.bottom < canvas.top, width: Math.round(ghost.width), canvasWidth: Math.round(canvas.width) };
  })()`);
  assert.ok(ghost.above, "page 1 is above page 2");
  assert.equal(ghost.width, ghost.canvasWidth, "pages of one size show at one size");
  result.checks.stackShowsOtherPages = true;

  // A click on page 1 in the stack shows page 1.
  await page.click(`#page-stack .page-ghost[data-page-id="${first}"]`);
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "1 / 2"`, "1 / 2");
  await page.waitFor(`document.querySelector('#page-stack .page-ghost[data-page-id="${second}"] img')?.naturalWidth > 0`, "the page 2 preview loads");
  result.checks.stackClickShowsPage = true;

  // The previous and next controls go through the pages too.
  await page.click("#page-next");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "2 / 2"`, "2 / 2 after next");
  await page.click("#page-previous");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "1 / 2"`, "1 / 2 after previous");
  result.checks.previousPage = true;

  // Undo shows the page it changed.
  await page.waitFor(`!document.querySelector("#undo").disabled`, "undo available");
  await page.click("#undo");
  await until(async () => (await layersOn(second)) === 0, "undo removes the rectangle on page 2");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "2 / 2"`, "undo shows page 2");
  assert.equal(await layersOn(first), 1, "undo leaves page 1 alone");
  result.checks.undoShowsItsPage = true;

  // A reload shows the same page again.
  await page.evaluate(`location.reload()`);
  await page.waitFor(`document.querySelector("#canvas-image")?.naturalWidth > 0`, "preview after reload", 15000);
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "2 / 2"`, "the same page after reload");
  result.checks.reloadKeepsPage = true;

  // + Add page below the last page adds page 3 at the end.
  await page.waitFor(`document.querySelector("#page-stack .page-add-below")`, "+ Add page below the last page");
  await page.click("#page-stack .page-add-below");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "3 / 3"`, "3 / 3 after + Add page");
  const third = (await pages())[2];
  // The plus between page 1 and page 2 inserts a page at position 2.
  await page.waitFor(`document.querySelectorAll("#page-stack .page-insert").length === 2`, "a plus between each two pages");
  await page.click("#page-stack .page-insert");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "2 / 4"`, "2 / 4 after the plus");
  const order = await pages();
  assert.equal(order.length, 4);
  assert.equal(order[0], first);
  assert.equal(order[2], second);
  assert.equal(order[3], third);
  assert.equal(await layersOn(first), 1, "page 1 is unchanged");
  result.checks.stackInsertsPages = true;
  // Real pointer input across the page edges. Page 1 has a rectangle to select.
  await page.click("#page-previous");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "1 / 4"`, "1 / 4 before the pointer checks");
  await page.waitFor(`document.querySelectorAll("#layers .layer[data-id]").length === 1`, "the layer list of page 1");
  await page.click("#layers .layer[data-id]");
  await page.waitFor(`document.querySelector(".handle-box")`, "a selected layer on page 1");
  const mouse = (type, x, y, button, buttons) =>
    page.send("Input.dispatchMouseEvent", { type, x, y, button, buttons, clickCount: type === "mouseMoved" ? 0 : 1 });
  const settle = () => page.evaluate(`new Promise((done) => setTimeout(() => requestAnimationFrame(() => done(true)), 400))`);
  const view = () => page.evaluate(`(() => {
    const canvas = document.querySelector("#canvas").getBoundingClientRect();
    const ghost = document.querySelector('#page-stack .page-ghost[data-page-id="${order[1]}"]').getBoundingClientRect();
    const box = (r) => ({ x: r.x, y: r.y, width: r.width, height: r.height, bottom: r.bottom });
    return { canvas: box(canvas), ghost: box(ghost), selected: Boolean(document.querySelector(".handle-box")) };
  })()`);
  const near = (actual, expected, name) =>
    assert.ok(Math.abs(actual - expected) <= 2, `${name}: ${actual}, expected ${expected}`);
  async function middleDrag(from, to, name) {
    const before = await view();
    await mouse("mousePressed", from.x, from.y, "middle", 4);
    for (let step = 1; step <= 5; step += 1) {
      await mouse("mouseMoved", from.x + (to.x - from.x) * step / 5, from.y + (to.y - from.y) * step / 5, "middle", 4);
    }
    await mouse("mouseReleased", to.x, to.y, "middle", 0);
    await settle();
    const after = await view();
    near(after.canvas.y - before.canvas.y, to.y - from.y, `${name}: the shown page follows the pointer`);
    near(after.ghost.y - before.ghost.y, to.y - from.y, `${name}: the next page follows the pointer`);
    assert.equal(await indicator(), "1 / 4", `${name}: the shown page stays the same`);
    assert.ok(after.selected, `${name}: the selection stays`);
  }
  await settle();
  const at = await view();
  const middleX = Math.round(at.canvas.x + at.canvas.width / 2);
  const onCanvas = { x: middleX, y: Math.round(at.canvas.bottom - 20) };
  const onNextPage = { x: middleX, y: Math.round(at.ghost.y + 20) };
  await middleDrag(onNextPage, onCanvas, "from page 2 to page 1");
  const moved = await view();
  const back = { x: middleX, y: Math.round(moved.canvas.bottom - 20) };
  await middleDrag(back, { x: middleX, y: back.y + onNextPage.y - onCanvas.y }, "from page 1 to page 2");
  assert.deepEqual(await pages(), order, "a pan leaves the page order alone");
  result.checks.middlePanCrossesPages = true;

  // An empty click between two pages clears the selection only.
  const gap = await page.evaluate(`(() => {
    const canvas = document.querySelector("#canvas").getBoundingClientRect();
    const ghost = document.querySelector('#page-stack .page-ghost[data-page-id="${order[1]}"]').getBoundingClientRect();
    const viewport = document.querySelector(".stage-viewport");
    for (let y = canvas.bottom + 6; y < ghost.top - 6; y += 2) {
      for (let x = canvas.left + 10; x < canvas.right - 10; x += 10) {
        const node = document.elementFromPoint(x, y);
        if (node && viewport.contains(node) && !node.closest("button, .handle-box, .handle, .page-name")) return { x, y };
      }
    }
    return null;
  })()`);
  assert.ok(gap, "an empty point between page 1 and page 2");
  const beforeClick = await view();
  assert.ok(beforeClick.selected, "a layer is selected before the empty click");
  await mouse("mousePressed", gap.x, gap.y, "left", 1);
  await mouse("mouseReleased", gap.x, gap.y, "left", 0);
  await page.waitFor(`!document.querySelector(".handle-box")`, "the empty click clears the selection");
  await settle();
  const afterClick = await view();
  assert.equal(await indicator(), "1 / 4", "the empty click keeps the shown page");
  near(afterClick.canvas.y, beforeClick.canvas.y, "the empty click keeps the view");
  assert.deepEqual(await pages(), order, "the empty click adds no page");
  assert.equal(await layersOn(first), 1, "the empty click changes no layer");
  result.checks.emptyClickBetweenPages = true;
  // A picture of the stack, for a person to look at.
  const picture = await page.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(dirname(output), "stack.png"), Buffer.from(picture.data, "base64"));
  result.indicator = await indicator();

  // The edit target. The browser holds back or refuses the document of page 2.
  await openProject("talk");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "1 / 1"`, "1 / 1 for the second project");
  await page.click("#page-add");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "2 / 2"`, "2 / 2 in the second project");
  const [talkOne, talkTwo] = await pages("talk");
  const talk = (id) => api(`/api/projects/talk/document?pageId=${id}`);
  const shows = (indicator, width) => page.waitFor(
    `document.querySelector("#page-indicator")?.textContent.trim() === "${indicator}" &&
     document.querySelector("#canvas-width")?.value === "${width}"`, `${indicator} at ${width} px`);
  // Quiet for a moment, so that a request that starts late is seen.
  const quiet = async () => {
    for (let count = 0; count < 5; count += 1) {
      await page.waitFor(`!document.querySelector("#save-state").textContent.includes("Working")`, "the queue to finish");
      await pause(60);
    }
  };
  const typeWidth = (value) => page.evaluate(`(() => {
    const input = document.querySelector("#canvas-width");
    input.value = "${value}";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const applyWidth = async (value) => { await typeWidth(value); await page.click("#canvas-apply"); };
  await page.click("#page-previous");
  await shows("1 / 2", 400);
  await quiet();
  await page.evaluate(`(() => {
    const original = window.fetch;
    const gate = window.pageGate = { mode: "open", asked: 0, release: () => {} };
    window.fetch = async (input, init) => {
      const url = String(input?.url ?? input);
      if (gate.mode !== "open" && url.includes("/document") && url.includes("${talkTwo}")) {
        gate.asked += 1;
        if (gate.mode === "fail") throw new TypeError("Failed to fetch");
        await new Promise((done) => { gate.release = () => { gate.mode = "open"; done(); }; });
      }
      return original(input, init);
    };
  })()`);

  // An edit made on page 1 while page 2 loads reaches no page.
  await page.evaluate(`pageGate.mode = "hold"`);
  await page.click("#page-next");
  await page.waitFor(`pageGate.asked === 1`, "the request for page 2");
  assert.equal(await indicator(), "1 / 2", "the controls name the page on the screen while page 2 loads");
  await applyWidth(444);
  await page.evaluate(`pageGate.release()`);
  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2 after the wait");
  await quiet();
  assert.equal((await talk(talkOne)).canvas.width, 400, "page 1 is unchanged");
  assert.equal((await talk(talkTwo)).canvas.width, 400, "page 2 did not get the edit of page 1");
  assert.match(await page.evaluate(`document.querySelector("#status").textContent`), /not sent/i);
  result.checks.editWaitsForNoOtherPage = true;

  // A page that does not load leaves page 1 on the screen and as the target.
  await page.click("#page-previous");
  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "1 / 2"`, "page 1 again");
  await quiet();
  await page.evaluate(`pageGate.mode = "fail"`);
  await page.click("#page-next");
  await page.waitFor(`document.querySelector("#status").dataset.kind === "error"`, "the failed page is reported");
  await quiet();
  assert.equal(await indicator(), "1 / 2", "the controls name the page on the screen after a failed page change");
  await page.click(`.shape-preset[data-shape="rect"]`);
  await until(async () => (await talk(talkOne)).layers.length === 1, "the rectangle on page 1");
  await quiet();
  assert.equal((await talk(talkTwo)).layers.length, 0, "page 2 is unchanged after the failed page change");
  await page.evaluate(`pageGate.mode = "open"`);
  await page.click("#undo");
  await until(async () => (await talk(talkOne)).layers.length === 0, "undo of the rectangle on page 1");
  await quiet();
  result.checks.failedPageKeepsTarget = true;

  // Undo and Redo follow the steps of all pages, also after a reload on page 1.
  await page.click("#page-next");
  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2 for the undo check");
  await quiet();
  await applyWidth(420);
  await shows("2 / 2", 420);
  await until(async () => (await talk(talkTwo)).canvas.width === 420, "the width of page 2");
  await page.click("#page-previous");
  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "1 / 2"`, "page 1 for the undo check");
  await page.evaluate(`location.reload()`);
  await page.waitFor(`!window.pageGate && document.querySelector("#page-indicator")?.textContent.trim() === "1 / 2"`, "page 1 after the reload", 15000);
  await quiet();
  await page.waitFor(`!document.querySelector("#undo").disabled && document.querySelector("#redo").disabled`, "Undo only");
  await page.click("#undo");
  await shows("2 / 2", 400);
  await page.waitFor(`!document.querySelector("#redo").disabled`, "Redo after the undo");
  await page.click("#redo");
  await shows("2 / 2", 420);
  await page.waitFor(`document.querySelector("#redo").disabled && !document.querySelector("#undo").disabled`, "no more Redo");
  result.checks.undoStateOfAllPages = true;

  // An unapplied canvas draft of page 2 stays with page 2.
  await quiet();
  await typeWidth(777);
  await page.click(`[data-tab-id="deck"]`);
  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "1 / 4"`, "the first project");
  await quiet();
  await page.click(`[data-tab-id="talk"]`);
  await shows("2 / 2", 777);
  await quiet();
  await page.click("#page-previous");
  await shows("1 / 2", 400);
  await quiet();
  await page.click("#page-next");
  await shows("2 / 2", 777);
  assert.equal((await talk(talkTwo)).canvas.width, 420, "a draft is not an edit");
  result.checks.draftStaysWithPage = true;

  // Undo and Redo of a page list change show the page that came back, or the neighbour.
  const shown = (text) => page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "${text}"`, text);
  const stepSays = async (pattern) => {
    await quiet();
    const text = await page.evaluate(`document.querySelector("#status").textContent`);
    assert.match(text, pattern);
    assert.doesNotMatch(text, /version/i, "a page list change shows no version");
  };
  await page.click("#page-add");
  await shown("3 / 3");
  await quiet();
  await page.click("#undo");
  await shown("2 / 2");
  await stepSays(/page change undone/i);
  await page.click("#redo");
  await shown("3 / 3");
  await stepSays(/page change redone/i);
  await page.click("#page-previous");
  await shows("2 / 3", 777);
  await quiet();
  await page.evaluate(`window.confirm = () => true`);
  await page.click('[aria-label="More page options"]');
  const removeItem = `[...document.querySelectorAll('[role="menuitem"]')].find((node) => node.textContent.trim() === "Remove page")`;
  await page.waitFor(`${removeItem}?.getBoundingClientRect().height > 0`, "Remove page in the menu");
  await page.evaluate(`${removeItem}.click()`);
  await shown("2 / 2");
  await quiet();
  await page.click("#page-previous");
  await shown("1 / 2");
  await quiet();
  await page.click("#undo");
  await shown("2 / 3");
  await stepSays(/page change undone/i);
  assert.equal((await pages("talk"))[1], talkTwo, "the same page came back at its place");
  await page.click(`.shape-preset[data-shape="rect"]`);
  await until(async () => (await talk(talkTwo)).layers.length === 1, "the next edit goes to the page that came back");
  assert.equal((await talk(talkOne)).layers.length, 0, "page 1 is unchanged after the undo of Remove page");
  result.checks.pageStepShowsItsPage = true;

  // The folder of page 2 gets the document of page 3. Studio shows the error,
  // and never page 3 in the place of page 2. No edit reaches the two pages.
  const talkThree = (await pages("talk"))[2];
  const fileOf = (id) => join(workspace, "projects", "talk", "pages", id, "document.json");
  await quiet();
  await page.click("#page-previous");
  await shown("1 / 3");
  await quiet();
  copyFileSync(fileOf(talkThree), fileOf(talkTwo));
  const damaged = readFileSync(fileOf(talkTwo), "utf8");
  const refused = `document.querySelector("#status").dataset.kind === "error" &&
    document.querySelector("#status").textContent.includes("The folder of a page contains the document of another page")`;
  await page.click(`#page-stack .page-ghost[data-page-id="${talkTwo}"]`);
  await page.waitFor(refused, "the refusal of page 2");
  await quiet();
  assert.equal(await indicator(), "1 / 3", "page 1 stays on the screen");
  await applyWidth(420);
  await until(async () => (await talk(talkOne)).canvas.width === 420, "the edit of page 1");
  await quiet();
  for (const id of [talkTwo, talkThree]) assert.equal(readFileSync(fileOf(id), "utf8"), damaged, "the edit reaches page 1 only");
  // The project does not open again before its files are repaired.
  await page.evaluate(`location.reload()`);
  await page.waitFor(`document.readyState === "complete" && document.querySelector("#project-add") && document.querySelector("#status")?.textContent`, "the reload", 15000);
  await quiet();
  await page.click("#project-add");
  await page.waitFor(`document.querySelector('#project-options [data-project-id="talk"]')`, "talk in the picker");
  await page.click(`#project-options [data-project-id="talk"]`);
  await page.waitFor(refused, "the refusal of the project");
  await quiet();
  for (const id of [talkTwo, talkThree]) assert.equal(readFileSync(fileOf(id), "utf8"), damaged, "a refusal changes no page");
  result.checks.otherDocumentIsRefused = true;
  result.ok = true;
} catch (error) {
  result.error = String(error.stack ?? error);
  if (browser) {
    const shot = await browser.page.send("Page.captureScreenshot", { format: "png" }).catch(() => null);
    if (shot) writeFileSync(join(dirname(output), "failure.png"), Buffer.from(shot.data, "base64"));
  }
  throw error;
} finally {
  writeFileSync(output, JSON.stringify(result, null, 2) + "\n");
  try { await browser?.close(); } finally { if (server) await stopServer(); }
}
console.log(JSON.stringify(result));
