// Browser acceptance for the print review of the export dialog (1.17.9), and
// for the keyboard and the page list of the dialog.
//
// Each case makes its own project, so a case does not depend on another one.
// Mouse and keys are real input of the browser, not events of a script.
//
//   node scripts/print_review_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>   use this interface build, not the embedded one
//   --part 1/4      run each fourth case, to run the parts side by side
//   --only <text>   run only the cases with a name that matches
import assert from "node:assert/strict";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, serve, serveInterface } from "./page_view_server.mjs";

const options = Object.fromEntries(process.argv.slice(2).reduce((all, value, index, args) => {
  if (value.startsWith("--")) all.push([value.slice(2), args[index + 1]]);
  return all;
}, []));
for (const key of ["binary", "workspace", "output"]) assert.ok(options[key], `Require --${key}`);
const binary = resolve(options.binary), workspace = resolve(options.workspace), output = resolve(options.output);
assert.ok(!existsSync(join(workspace, "projects")), "Use a fresh workspace");
mkdirSync(dirname(output), { recursive: true });
const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
cli(binary, "font", "add", join(repo, "crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf"), "--license", "OFL-1.1", "--font-store", join(workspace, "fonts"));

const result = { check: "printReview", ok: false, cases: 0, passed: [] };
const failures = [];
const [part, parts] = (options.part ?? "1/1").split("/").map(Number);
assert.ok(part >= 1 && part <= parts, "Use --part as 1/4");
const server = await serve(binary, workspace);
const actor = { kind: "agent", name: "review-check" };
let front, browser, page, count = 0;

async function http(path, body, method = "POST") {
  const response = await fetch(`${server.base}${path}`, body === undefined ? undefined
    : { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  return { ok: response.ok, status: response.status, answer };
}
async function call(path, body, method) {
  const { ok, answer } = await http(path, body, method);
  assert.ok(ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}
const run = (script) => page.evaluate(`(() => { ${script} })()`);
const wait = (test, what, ms = 8000) => page.waitFor(test, what, ms);
const frames = () => page.evaluate(`new Promise((go) => requestAnimationFrame(() => requestAnimationFrame(() => go(true))))`);
const visible = (selector) => `[...document.querySelectorAll(${JSON.stringify(selector)})].find((one) => one.getClientRects().length)`;
const text = (selector) => page.evaluate(`${visible(selector)}?.textContent ?? null`);
const focused = () => page.evaluate(`document.activeElement === document.body ? "BODY" : document.activeElement?.id || document.activeElement?.tagName`);
const calm = async () => {
  for (let good = 0, left = 200; good < 3 && left > 0; left -= 1) {
    good = await page.evaluate(`!document.querySelector("#save-state").textContent.match(/Working|Saving/) && ["settled", undefined].includes(document.querySelector("#canvas").dataset.view)`) ? good + 1 : 0;
    await frames();
  }
};
async function mouse([x, y]) {
  for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) {
    await page.send("Input.dispatchMouseEvent", { type, x, y, button: type === "mouseMoved" ? "none" : "left", clickCount: type === "mouseMoved" ? 0 : 1 });
  }
}
/** Presses a control with the mouse, at its centre. The control must be on top there. */
async function press(selector) {
  await wait(visible(selector), selector);
  await run(`${visible(selector)}.scrollIntoView({ block: "center" });`);
  await frames();
  const point = await page.evaluate(`(() => { const box = ${visible(selector)}.getBoundingClientRect(); return [box.x + box.width / 2, box.y + box.height / 2]; })()`);
  const top = await page.evaluate(`Boolean(document.elementFromPoint(${point[0]}, ${point[1]})?.closest(${JSON.stringify(selector)}))`);
  assert.ok(top, `${selector} is covered`);
  await mouse(point);
}
const CODES = { Backspace: 8, Delete: 46, Enter: 13, Escape: 27, Tab: 9, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Space: 32 };
/** A real key. `^z` is Ctrl+Z. `repeat` holds it. */
async function key(name, { shift = false, repeat = 0, up = true } = {}) {
  const ctrl = name.length === 2 && name[0] === "^", letter = ctrl ? name[1] : null;
  const base = { key: letter ?? (name === "Space" ? " " : name), code: letter ? `Key${letter.toUpperCase()}` : name,
    windowsVirtualKeyCode: letter ? letter.toUpperCase().charCodeAt(0) : CODES[name], modifiers: (ctrl ? 2 : 0) + (shift ? 8 : 0) };
  const typed = name === "Enter" ? { text: "\r" } : name === "Space" ? { text: " " } : {};
  for (let at = 0; at <= repeat; at += 1) await page.send("Input.dispatchKeyEvent", { type: "keyDown", ...base, ...typed, autoRepeat: at > 0 });
  if (up) await page.send("Input.dispatchKeyEvent", { type: "keyUp", ...base });
}
async function type(selector, value) {
  await run(`const input = ${visible(selector)}; input.focus();
    Object.getOwnPropertyDescriptor(input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, "value").set.call(input, ${JSON.stringify(value)});
    input.dispatchEvent(new Event("input", { bubbles: true }));`);
}

const rect = (name, box = {}, more = {}) => ({ op: "create", type: "shape", name, position: { at: "root" }, transform: { x: 100, y: 100, width: 80, height: 80, ...box }, shape: { kind: "rect" }, fill: "#b5482f", ...more });

/** One project of the engine, as another client uses it. */
function client(id) {
  const path = `/api/projects/${id}`;
  return {
    id,
    pages: async () => (await call(`${path}/pages`)).pages.map((one) => one.pageId),
    read: (pageId) => call(`${path}/document${pageId ? `?pageId=${pageId}` : ""}`),
    edit: (operation, pageId) => call(`${path}/operations`, { actor, ...(pageId ? { pageId } : {}), operation }),
    change: (change) => call(`${path}/pages`, { actor, ...change }),
    undo: () => call(`${path}/undo`, { actor }),
    version: async () => JSON.stringify((await call(`${path}/pages`)).pages.map((one) => [one.pageId, one.version, one.revision])),
  };
}
/** Makes a project. `pages` has the operations of each page. Answers the client and the ids of the layers by name. */
async function make(id, pages, size = { width: 800, height: 800 }) {
  await call("/api/projects", { id, ...size, background: "#ffffff", name: id });
  const one = client(id);
  for (let at = 1; at < pages.length; at += 1) await one.change({ action: "insert", at, ...size });
  one.ids = await one.pages();
  one.layers = {};
  for (const [at, operations] of pages.entries()) {
    for (const operation of operations) {
      const answer = await one.edit(operation, one.ids[at]);
      if (operation.name) one.layers[operation.name] = answer.created[0];
    }
  }
  return one;
}
/** Opens projects in Studio, as after a start of the program. */
async function open(active, others = []) {
  await call("/api/open-tabs", { projects: [...others, active], active }, "PUT");
  await page.reload();
  await wait(`document.querySelector('[role=tab][data-tab-id="${active}"][aria-selected=true]') && !document.querySelector("#canvas").hidden && document.querySelector("#canvas-image")?.naturalWidth > 0`, `the project ${active}`, 20000);
  await run(`
    const real = window.fetch;
    window.gate = { hold: null, held: [], sent: [], late: null };
    window.fetch = async (path, init) => {
      const one = { path: String(path), method: init?.method ?? "GET", body: init?.body && typeof init.body === "string" ? JSON.parse(init.body) : null, at: performance.now() };
      gate.sent.push(one);
      if (gate.hold && new RegExp(gate.hold).test(one.method + " " + one.path)) {
        const fate = await new Promise((go) => gate.held.push(go));
        if (fate === "drop") throw new TypeError("Failed to fetch");
      }
      const answer = await real(path, init);
      if (gate.late && new RegExp(gate.late).test(one.method + " " + one.path)) await new Promise((go) => gate.held.push(go));
      return answer;
    };`);
  await calm();
}
const release = (fate = "pass") => run(`gate.hold = null; gate.late = null; for (const go of gate.held.splice(0)) go(${JSON.stringify(fate)});`);
const sent = (pattern) => page.evaluate(`gate.sent.filter((one) => new RegExp(${JSON.stringify(pattern)}).test(one.method + " " + one.path))`);
async function select(one, name) {
  await run(`document.querySelector('.layer[data-id="${one.layers[name]}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));`);
  await wait(`document.querySelector('.layer.selected[data-id="${one.layers[name]}"]')`, `the layer ${name} selected`);
  await calm();
}
async function openExport() {
  await press("#export");
  await wait(`document.querySelector('#export-dialog[data-state="open"]') && ${visible("#export-dialog [role=dialog]")} && !document.querySelector("#export-confirm").disabled`, "the export dialog");
  // The dialog moves while it opens.
  await wait(`!${visible("#export-dialog [role=dialog]")}.getAnimations().length`, "the dialog is still");
}
const DIALOG_GONE = `!${visible("#export-dialog [role=dialog]")} && document.querySelector('#export-dialog[data-state="closed"]')`;
async function choose(attribute, id) {
  await press(`#export-dialog [data-${attribute}="${id}"]`);
  await wait(`document.querySelector('#export-dialog [data-${attribute}="${id}"]').getAttribute("aria-checked") === "true"`, `${id} chosen`);
}
const exportEnds = () => wait(`!document.querySelector("#export-download").hidden || document.querySelector("#export-error")`, "the export ends", 60000);
async function goToPage(number, total) {
  for (let at = 0; at < total && !(await text("#page-indicator")).trim().startsWith(`${number} /`); at += 1) { await press("#page-next"); await calm(); }
  assert.equal((await text("#page-indicator")).trim(), `${number} / ${total}`);
}

const CASES = [];
/** Adds a case. `body` gets a name for its project. */
const add = (name, body) => CASES.push([name, body]);

// --- the keyboard of the dialog ------------------------------------------------

/** Presses keys that change a layer when the page has the keyboard. Nothing may change. */
async function layerKeys(deck, what, keys = ["Backspace", "Delete", "ArrowRight", "ArrowDown", "^x", "^d", "^z", "^y"]) {
  for (const name of keys) {
    const before = await deck.version();
    await key(name);
    await calm();
    assert.equal(await deck.version(), before, `${what}: ${name} changed the project, the focus is on ${await focused()}`);
  }
}

add("keyboard after an export", async (id) => {
  const deck = await make(id, [[rect("a")]]);
  await open(id);
  await select(deck, "a");
  await openExport();
  await press("#export-confirm");
  await exportEnds();
  await layerKeys(deck, "after the export");
  await key("Escape");
  await wait(DIALOG_GONE, "Escape closes the dialog");
});

add("keyboard during an export", async (id) => {
  const deck = await make(id, [[rect("a")]]);
  await open(id);
  await select(deck, "a");
  await openExport();
  await run(`gate.hold = "POST .*/export$";`);
  await press("#export-confirm");
  await wait("gate.held.length === 1", "the export waits");
  await layerKeys(deck, "during the export", ["Backspace", "ArrowRight"]);
  assert.equal(await focused(), "export-confirm", "the button keeps the keyboard");
  await key("Enter");
  await key("Space");
  await frames();
  assert.equal((await sent("POST .*/export$")).length, 1, "a second press starts no second export");
  await release();
  await exportEnds();
  assert.equal(await focused(), "export-confirm");
});

add("keyboard after a refused export", async (id) => {
  const deck = await make(id, [[rect("a")], [], []]);
  await open(id);
  await select(deck, "a");
  await openExport();
  await choose("format", "pdf");
  // The dialog must not know the move before the export: hold what tells it.
  await run(`gate.hold = "GET .*/pages";`);
  await deck.change({ action: "move", pageId: deck.ids[2], to: 1 });
  await press("#export-confirm");
  await wait(`document.querySelector("#export-error")?.dataset.errorCode === "pageListChanged"`, "the refusal");
  await layerKeys(deck, "while the pages load", ["Backspace", "ArrowRight"]);
  await release();
  await wait(`!document.querySelector("#export-confirm").disabled`, "the new pages");
  await layerKeys(deck, "after the refusal");
});

add("keyboard on the page behind a dialog", async (id) => {
  const deck = await make(id, [[rect("a")]]);
  await open(id);
  for (const [button, dialog] of [["#export", "#export-dialog"], ["#settings", "#settings-dialog"]]) {
    await select(deck, "a");
    await run(`document.querySelector(${JSON.stringify(button)}).click();`);
    const box = `${dialog} [role=dialog]`;
    await wait(visible(box), `${button} opens`);
    await calm();
    await run(`document.activeElement.blur();`);
    assert.equal(await focused(), "BODY");
    await layerKeys(deck, `${button} with the keyboard on the page`);
    await key("Escape");
    await wait(`!(${visible(box)})`, `Escape closes ${button}`);
    await select(deck, "a");
    const before = await deck.version();
    await run(`document.querySelector("#canvas").focus();`);
    await key("ArrowRight");
    await calm();
    assert.notEqual(await deck.version(), before, `after ${button}, the arrow key moves the layer`);
  }
});

add("keyboard on the border of the project picker", async (id) => {
  const deck = await make(id, [[rect("a")]]);
  await open(id);
  await select(deck, "a");
  await press("#project-add");
  await wait(visible("#project-options [data-project-id]"), "the picker");
  await mouse(await page.evaluate(`(() => { const box = document.querySelector("#project-menu").getBoundingClientRect(); return [box.x + 4, box.y + 4]; })()`));
  await calm();
  assert.equal(await focused(), "BODY");
  await layerKeys(deck, "the picker is open");
  await run(`document.querySelector("#project-menu").parentElement.hasAttribute("data-open") && document.querySelector("#project-add").click();`);
  await wait(`!(${visible("#project-menu")})`, "the picker closes");
  await run(`document.querySelector("#canvas").focus();`);
  const before = await deck.version();
  await key("Delete");
  await calm();
  assert.notEqual(await deck.version(), before, "with a closed picker, Delete removes the layer");
});

// --- the project and the page list of the dialog ---------------------------------

add("project change closes the dialog", async (id) => {
  await make(id, [[rect("a")], []]);
  await make(`${id}-b`, [[rect("b")]]);
  await open(id, [`${id}-b`]);
  // The press on the other tab waits for its turn behind a slow read.
  await run(`gate.hold = "GET .*/${id}/";`);
  await press("#page-next");
  await wait("gate.held.length > 0", "a slow read");
  await press(`[role=tab][data-tab-id="${id}-b"]`);
  await press("#export");
  await wait(`document.querySelector('#export-dialog[data-state="open"]')`, "the dialog of the first project");
  await release();
  await wait(`document.querySelector('[role=tab][data-tab-id="${id}-b"][aria-selected=true]')`, "the other project");
  await calm();
  assert.equal(await page.evaluate(`document.querySelector("#export-dialog").dataset.state`), "closed",
    `the dialog of ${await page.evaluate(`document.querySelector("#export-name").value`)} is open over ${id}-b`);
});

add("page list follows another client", async (id) => {
  const deck = await make(id, [[rect("a")], [], []]);
  await open(id);
  await openExport();
  await choose("format", "pdf");
  await choose("pages", "selected");
  await type("#export-range", "2-3");
  await deck.edit({ op: "updateCanvas", width: 1200, height: 600 }, deck.ids[1]);
  await wait(`document.querySelector("#export-page-size-mm").textContent.includes("1,200")`, "the new size of page 2 in the open dialog");
  assert.equal(await page.evaluate(`document.querySelector("#export-range").value`), "2-3");
  assert.equal(await page.evaluate(`document.querySelector("#export-confirm").disabled`), false);
});

add("page of the choice is removed", async (id) => {
  const deck = await make(id, [[rect("a")], [], []]);
  await open(id);
  await goToPage(2, 3);
  await openExport();
  await choose("format", "jpeg");
  assert.equal(await page.evaluate(`document.querySelector('#export-pages [aria-checked=true]').dataset.pages`), "this");
  await deck.change({ action: "remove", pageId: deck.ids[1] });
  await press("#export-confirm");
  await wait(`document.querySelector("#export-error") || document.querySelector("#export-pages-changed")`, "the dialog knows the change");
  await calm();
  if (await text("#export-pages-show")) await press("#export-pages-show");
  await calm();
  assert.equal(await page.evaluate(`document.querySelector("#export-confirm").disabled`), true,
    `no other page is chosen: ${await text("#export-pages")}`);
});

try {
  front = await serveInterface(options.ui ? resolve(options.ui) : null, server.base);
  browser = await startBrowser(front.base, 1400, 900);
  assert.ok(browser, "Chrome or Chromium is required");
  page = browser.page;
  // The fields report the focus as in a window that the person uses.
  await page.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  for (const [index, [name, body]] of CASES.entries()) {
    if (options.only && !new RegExp(options.only).test(name)) continue;
    if (count++ % parts !== part - 1) continue;
    result.cases += 1;
    try {
      await body(`case${index}`);
      result.passed.push(name);
    } catch (error) {
      failures.push(`${name}: ${error.message.slice(0, 700)}`);
      const shot = await page.send("Page.captureScreenshot", { format: "png" }).catch(() => null);
      if (shot) writeFileSync(join(dirname(output), `failure-${index}.png`), Buffer.from(shot.data, "base64"));
      await release().catch(() => {});
    }
  }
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
console.log(JSON.stringify({ check: result.check, ok: result.ok, cases: result.cases }));
