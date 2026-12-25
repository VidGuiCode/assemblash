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
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, pause, serve, serveInterface } from "./page_view_server.mjs";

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
  // An older editor answers a route that it does not know without a text.
  const answer = await response.json().catch(() => null);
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

// --- the review ----------------------------------------------------------------

const SHADOW = [{ type: "dropShadow", dx: 2, dy: 2, blur: 3, color: "#00000080" }];
const words = (name, box = {}, more = {}) => ({ op: "create", type: "text", name, position: { at: "root" },
  transform: { x: 100, y: 100, width: 300, height: 60, ...box }, text: name, fontFamily: "Noto Sans", fontSize: 24, ...more });
const margins = (size) => ({ op: "updateCanvas", margins: { top: size, right: size, bottom: size, left: size } });
const effects = (one, name, page) => one.edit({ op: "update", id: one.layers[name], effects: SHADOW }, page);
const reviews = async () => (await sent("POST .*/export-review$")).length;
const CURRENT = `document.querySelector('#export-review[data-current="true"][data-checking="false"]')`;
const reviewed = () => wait(CURRENT, "a current review", 20000);
async function check() {
  await press("#export-review-run");
  await reviewed();
  // The person sees the answer without a search for it.
  await frames();
  assert.ok(await page.evaluate(`(() => { const line = document.querySelector("#export-review-count").getBoundingClientRect(), footer = document.querySelector(".export-footer").getBoundingClientRect(); return line.top >= 0 && line.bottom <= footer.top; })()`), "the answer is in view");
}
/** The entries of the list, in short: code, page and layer. */
const entries = async (one) => {
  const names = Object.fromEntries(Object.entries(one.layers).map(([name, id]) => [id, name]));
  return (await page.evaluate(`[...document.querySelectorAll("[data-review-row]")].map((row) => [row.dataset.code, row.dataset.page, row.dataset.layer])`))
    .map(([code, number, layer]) => [code, number, names[layer] ?? layer].filter(Boolean).join(" "));
};
const entry = (one, code, name) => `[data-review-row][data-code="${code}"]${name ? `[data-layer="${one.layers[name]}"]` : ""} button`;
const countLine = () => text("#export-review-count");
const status = () => text("#status");
/** Checks a project as a vector PDF. */
async function vector() {
  await openExport();
  await choose("format", "pdf");
  await choose("pdf-mode", "vector");
}
async function shut() {
  await key("Escape");
  await wait(DIALOG_GONE, "the dialog closes");
}
/** Three pages: a text outside the margins, a shadow, and margins without room. */
async function printed(id) {
  const one = await make(id, [
    [margins(50), words("Outside", { x: 10 }), rect("Card", { y: 300 })],
    [margins(50), words("Fine")],
    [margins(50), words("Last")],
  ]);
  await effects(one, "Card", one.ids[0]);
  // An operation refuses these margins. A release before 1.14.0 could make
  // them, with a smaller canvas.
  await call(`/api/projects/${id}/close`, {});
  const file = join(workspace, "projects", id, "pages", one.ids[2], "document.json");
  const document = JSON.parse(readFileSync(file, "utf8"));
  document.canvas.margins = { top: 400, right: 400, bottom: 400, left: 400 };
  writeFileSync(file, `${JSON.stringify(document, null, 2)}\n`);
  return one;
}
const PRINTED = ["contentOutsideMargins 1 Outside", "pdfVectorFallback 1 Card", "marginsLeaveNoSafeArea 3"];

add("review: entries in the order of the export", async (id) => {
  const deck = await printed(id);
  await deck.change({ action: "insert", at: 3, width: 800, height: 800 });
  await deck.edit(rect("x"), (await deck.pages())[3]);
  await open(id);
  await vector();
  const before = await deck.version();
  await check();
  assert.deepEqual(await entries(deck), PRINTED);
  assert.equal(await countLine(), "3 entries");
  assert.match(await text("#export-review"), /“Outside” goes over the margins: left\./);
  assert.match(await text("#export-review"), /“Card” becomes an image in the vector PDF because of: Drop shadow\./);
  assert.equal(await deck.version(), before, "a review changes nothing");
  await press("#export-confirm");
  await exportEnds();
  const answer = await page.evaluate(`document.querySelector("#export-warnings")?.textContent ?? null`);
  assert.equal(answer, null, "with the review, the fallbacks do not show two times");
  await shut();
  await openExport();
  assert.equal(await text("#export-review"), null, "a normal opening has no review");
});

add("review: another choice gives another list", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  await choose("pdf-mode", "raster");
  await reviewed();
  assert.deepEqual(await entries(deck), PRINTED.filter((one) => !one.includes("Fallback")));
  await choose("pdf-mode", "vector");
  await reviewed();
  assert.deepEqual(await entries(deck), PRINTED);
  await choose("pages", "selected");
  await type("#export-range", "2");
  await reviewed();
  assert.equal(await countLine(), "No warnings on 1 page.");
  await type("#export-range", "2-3");
  await reviewed();
  assert.deepEqual(await entries(deck), ["marginsLeaveNoSafeArea 3"]);
  const before = await reviews();
  await type("#export-name", "another name");
  await choose("page-size", "a4");
  await calm();
  assert.equal(await reviews(), before, "the name and the page size start no review");
  await type("#export-range", "");
  assert.equal(await page.evaluate(`document.querySelector("#export-review-run").getAttribute("aria-disabled")`), "true");
  assert.equal(await text(CURRENT.slice(24, -2)), null, "without pages, no list is current");
});

add("review: correct a layer and return", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await choose("pages", "selected");
  await type("#export-range", "1,3");
  await type("#export-name", "my file");
  await check();
  await press(entry(deck, "contentOutsideMargins", "Outside"));
  await wait(DIALOG_GONE, "the dialog closes");
  await wait(`document.querySelector('.layer.selected[data-id="${deck.layers.Outside}"]')`, "the layer is selected");
  await wait(`document.activeElement?.id === "canvas"`, "the canvas has the keyboard");
  assert.equal(await status(), "Open Export to return to the check.");
  await key("Delete");
  await calm();
  await openExport();
  await reviewed();
  assert.deepEqual(await entries(deck), PRINTED.slice(1));
  assert.deepEqual(await page.evaluate(`[document.querySelector("#export-range").value, document.querySelector("#export-name").value,
    document.querySelector('#export-dialog [data-format][aria-checked=true]').dataset.format, document.querySelector('#export-dialog [data-pdf-mode][aria-checked=true]').dataset.pdfMode]`),
  ["1,3", "my file", "pdf", "vector"]);
  await shut();
  await openExport();
  assert.equal(await page.evaluate(`document.querySelector('#export-dialog [data-format][aria-checked=true]').dataset.format`), "png", "the way back is there one time");
});

add("review: correct the margins and return", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  await press(entry(deck, "marginsLeaveNoSafeArea"));
  await wait(DIALOG_GONE, "the dialog closes");
  await wait(`document.activeElement?.id === "canvas-margins-top"`, "the field of the top margin");
  await pause(500);
  assert.equal(await focused(), "canvas-margins-top");
  assert.equal((await text("#page-indicator")).trim(), "3 / 3");
  await run(`if (!document.querySelector("#canvas-margins-linked").checked) document.querySelector("#canvas-margins-linked").click();`);
  await type("#canvas-margins-top", "150");
  await press("#canvas-apply");
  await calm();
  await openExport();
  await reviewed();
  assert.deepEqual(await entries(deck), [...PRINTED.slice(0, 2), "contentOutsideMargins 3 Last"], "now the page has a safe area, and its text is outside");
});

add("review: the way to a locked layer changes nothing", async (id) => {
  const deck = await printed(id);
  await deck.edit({ op: "updateCanvas", margins: { top: 50, right: 50, bottom: 50, left: 50 } }, deck.ids[2]);
  await deck.edit({ op: "update", id: deck.layers.Last, transform: { x: 5, y: 100, width: 300, height: 60 } }, deck.ids[2]);
  await open(id);
  await vector();
  await check();
  // The page of the entry was read before the layer moved and got its lock.
  await deck.edit({ op: "update", id: deck.layers.Last, locked: true }, deck.ids[2]);
  await reviewed();
  await press(entry(deck, "contentOutsideMargins", "Last"));
  await wait(`document.querySelector('.layer.selected[data-id="${deck.layers.Last}"]')`, "the layer is selected");
  await calm();
  await pause(500);
  assert.equal(await focused(), "canvas");
  assert.equal((await text("#page-indicator")).trim(), "3 / 3");
  await layerKeys(deck, "the locked layer", ["Backspace", "Delete", "ArrowRight", "ArrowDown"]);
});

add("review: a held Enter opens no text editor", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  const before = await deck.version();
  await run(`${visible(entry(deck, "contentOutsideMargins", "Outside"))}.focus();`);
  await key("Enter", { repeat: 6, up: false });
  await frames();
  assert.ok(await page.evaluate(visible("#export-dialog [role=dialog]") + " !== undefined"), "a key that is down does not jump");
  await key("Enter");
  await wait(`document.querySelector('.layer.selected[data-id="${deck.layers.Outside}"]')`, "the layer is selected");
  await calm();
  await pause(300);
  assert.equal(await focused(), "canvas");
  assert.equal(await page.evaluate(`Boolean(document.querySelector("textarea, [contenteditable=true]")?.getClientRects().length)`), false);
  assert.equal(await deck.version(), before);
});

add("review: the entry with the keyboard goes away", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  await run(`${visible(entry(deck, "contentOutsideMargins", "Outside"))}.focus();`);
  await deck.edit({ op: "delete", id: deck.layers.Outside }, deck.ids[0]);
  await wait(`document.querySelectorAll("[data-review-row]").length === 2`, "one entry less");
  assert.equal(await focused(), "export-review-title");
  // The other entries keep the keyboard over a new review.
  await run(`${visible(entry(deck, "pdfVectorFallback", "Card"))}.focus();`);
  await deck.edit(rect("more", { x: 10 }), deck.ids[0]);
  await wait(`document.querySelectorAll("[data-review-row]").length === 3`, "one entry more");
  assert.equal(await page.evaluate(`document.activeElement.closest("[data-review-row]")?.dataset.code`), "pdfVectorFallback");
  await layerKeys(deck, "in the list", ["Backspace", "Delete"]);
});

add("review: a late answer does not show for another choice", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await run(`gate.late = "POST .*/export-review$";`);
  await press("#export-review-run");
  await wait("gate.held.length === 1", "a slow review");
  assert.equal(await text("#export-review-state"), "Checking…");
  await press("#export-review-run");
  await choose("pdf-mode", "raster");
  await press("#export-confirm");
  await exportEnds();
  assert.equal(await page.evaluate(`Boolean(document.querySelector("#export-error"))`), false, "an export does not wait for a review");
  assert.equal(await reviews(), 1, "one request at a time");
  await release();
  await reviewed();
  assert.equal(await reviews(), 2);
  assert.deepEqual(await entries(deck), PRINTED.filter((one) => !one.includes("Fallback")));
  // An answer after the dialog closed, and in the next opening.
  await run(`gate.late = "POST .*/export-review$";`);
  await press("#export-review-run");
  await wait("gate.held.length === 1", "a slow review");
  await shut();
  await openExport();
  await release();
  await pause(300);
  assert.equal(await text("#export-review"), null, "the answer of the closed dialog");
});

add("review: one request in an open dialog without a change", async (id) => {
  await printed(id);
  await open(id);
  await vector();
  await check();
  await pause(10000);
  assert.equal(await reviews(), 1);
  assert.ok(await page.evaluate(`Boolean(${CURRENT})`));
});

add("review: another client changes a page", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await choose("pages", "selected");
  await type("#export-range", "1-2");
  await check();
  const before = await reviews();
  await deck.edit(rect("elsewhere"), deck.ids[2]);
  await pause(1500);
  assert.equal(await reviews(), before, "a page that is not chosen needs no review");
  await run(`gate.hold = "POST .*/export-review$";`);
  await deck.edit(rect("Edge", { x: 10 }), deck.ids[1]);
  await wait("gate.held.length === 1", "a new review");
  assert.equal((await entries(deck)).length, 2, "the old list stays");
  assert.ok(!await page.evaluate(`Boolean(${CURRENT})`));
  await type("#export-range", "1-");
  await release();
  await pause(300);
  assert.equal(await page.evaluate(`document.querySelector("#export-range").value`), "1-");
  await type("#export-range", "1-2");
  await reviewed();
  assert.equal((await entries(deck)).length, 3);
});

add("review: another client changes the page list", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  const before = await reviews();
  await deck.change({ action: "remove", pageId: deck.ids[1] });
  await wait(`document.querySelector("#export-pages-changed")`, "the message about the pages");
  await pause(800);
  assert.equal(await reviews(), before, "no review before the person sees the pages");
  assert.equal(await text("#export-review-state"), "The pages changed. Not up to date.");
  await press("#export-confirm");
  await wait(`document.querySelector("#export-error")?.dataset.errorCode === "pageListChanged"`, "the export is refused");
  await reviewed();
  assert.deepEqual(await entries(deck), [...PRINTED.slice(0, 2), "marginsLeaveNoSafeArea 2"]);
  assert.equal(await page.evaluate(`Boolean(document.querySelector("#export-pages-changed"))`), false);
});

add("review: steady edits of another client", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  const before = await reviews();
  const end = Date.now() + 30000;
  let edits = 0, exported = false;
  while (Date.now() < end) {
    await deck.edit({ op: "update", id: deck.layers.Fine, transform: { x: 100 + (edits % 50), y: 100, width: 300, height: 60 } }, deck.ids[1]);
    edits += 1;
    if (!exported && Date.now() > end - 15000) {
      exported = true;
      await press("#export-confirm");
      await exportEnds();
      assert.equal(await page.evaluate(`Boolean(document.querySelector("#export-error"))`), false);
    }
    await pause(300);
  }
  await deck.edit({ op: "delete", id: deck.layers.Fine }, deck.ids[1]);
  await reviewed();
  await wait(CURRENT, "current after the last edit");
  const count = await reviews() - before;
  assert.ok(count >= 2 && count <= 13, `${count} reviews for ${edits} edits`);
});

add("review: the layer or the page is gone before the jump", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  // The events of the other client come late.
  await run(`gate.hold = "GET .*/pages";`);
  await deck.edit({ op: "delete", id: deck.layers.Outside }, deck.ids[0]);
  await press(entry(deck, "contentOutsideMargins", "Outside"));
  await release();
  await wait(`document.querySelector("#status").textContent === "This layer is no longer available."`, "the message");
  assert.equal(await page.evaluate(`document.querySelectorAll(".layer.selected").length`), 0);
  await wait(DIALOG_GONE, "the dialog closes");
  await openExport();
  await reviewed();
  await run(`gate.hold = "GET .*/pages";`);
  await deck.change({ action: "remove", pageId: deck.ids[2] });
  await press(entry(deck, "marginsLeaveNoSafeArea"));
  await release();
  await wait(`document.querySelector("#status").dataset.kind === "error"`, "the message for the page");
  assert.equal(await page.evaluate(`document.querySelectorAll(".layer.selected").length`), 0);
});

add("review: the current page stays the page of the choice", async (id) => {
  const deck = await printed(id);
  await open(id);
  await openExport();
  await choose("format", "jpeg");
  await check();
  assert.deepEqual(await entries(deck), ["contentOutsideMargins 1 Outside"]);
  await press(entry(deck, "contentOutsideMargins", "Outside"));
  await wait(DIALOG_GONE, "the dialog closes");
  await calm();
  await press("#page-next");
  await calm();
  await openExport();
  await reviewed();
  assert.deepEqual(await entries(deck), ["contentOutsideMargins 1 Outside"], "page 1 is still the choice");
  await press(entry(deck, "contentOutsideMargins", "Outside"));
  await wait(DIALOG_GONE, "the dialog closes");
  await calm();
  await deck.change({ action: "remove", pageId: deck.ids[0] });
  await wait(`document.querySelector("#page-indicator").textContent.trim().endsWith("/ 2")`, "two pages");
  await calm();
  const before = await reviews();
  await run(`document.querySelector("#export").click();`);
  await wait(`${visible("#export-pages")}?.textContent.includes("removed")`, "the page of the choice is removed");
  await pause(500);
  assert.equal(await page.evaluate(`document.querySelector("#export-confirm").disabled`), true);
  assert.equal(await reviews(), before, "no page, no request");
  assert.match(await text("#export-summary"), /This page was removed/);
  await choose("pages", "all");
  await reviewed();
  assert.deepEqual(await entries(deck), ["marginsLeaveNoSafeArea 2"]);
});

add("review: another client installs the font", async (id) => {
  const deck = await make(id, [[words("Fine")], [words("Strange", {}, { fontFamily: "Inter" })], [rect("a")]]);
  await open(id);
  await vector();
  await check();
  assert.equal((await entries(deck)).join(), "missingFont 2 Strange");
  assert.match(await text("#export-review-list"), /Page 2.*Stops the export.*“Strange”: The font Inter 400 is not installed\./);
  const before = await reviews();
  const file = readFileSync(join(repo, "examples", "fonts", "Inter-Regular.ttf"));
  const added = await fetch(`${server.base}/api/fonts?filename=Inter-Regular.ttf`, { method: "POST", headers: { "content-type": "application/octet-stream" }, body: file });
  assert.ok(added.ok, await added.text());
  await wait(`document.querySelectorAll("[data-review-row]").length === 0 && ${CURRENT}`, "the font corrects the entry");
  assert.equal(await reviews(), before + 1);
  assert.equal(await countLine(), "No warnings on 3 pages.");
});

add("review: an undo and a new edit with the same version", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  const version = async () => JSON.parse(await deck.version())[1][1];
  await deck.edit(rect("one", { x: 200, y: 300 }), deck.ids[1]);
  const first = await version();
  await reviewed();
  assert.equal((await entries(deck)).length, 3);
  await run(`gate.hold = "POST .*/export-review$";`);
  await deck.undo();
  await deck.edit(rect("two", { x: 10, y: 300 }), deck.ids[1]);
  const second = await version();
  await wait("gate.held.length === 1", "a new review");
  await release();
  await wait(`document.querySelectorAll("[data-review-row]").length === 4 && ${CURRENT}`, `the content of the second edit, version ${first} and ${second}`);
});

add("review: without the events of the server", async (id) => {
  const deck = await printed(id);
  const { identifier } = await page.send("Page.addScriptToEvaluateOnNewDocument", { source: `window.EventSource = class { constructor() { throw new Error("off"); } };` });
  try {
    await open(id);
    await vector();
    await check();
    await pause(4500);
    await deck.edit({ op: "delete", id: deck.layers.Card }, deck.ids[0]);
    await wait(`document.querySelectorAll("[data-review-row]").length === 2`, "the change of the page on the screen", 15000);
    await deck.edit(rect("Edge", { x: 10 }), deck.ids[1]);
    await wait(`document.querySelectorAll("[data-review-row]").length === 3`, "the change of another page", 15000);
  } finally {
    await page.send("Page.removeScriptToEvaluateOnNewDocument", { identifier });
  }
});

add("review: the project is gone", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  const gone = await http(`/api/projects/${id}`, {}, "DELETE");
  assert.ok(gone.ok, JSON.stringify(gone.answer));
  await wait(`document.querySelector("#export-review-error")?.textContent === "Project not found."`, "the list says so without a press", 8000);
  assert.equal(await page.evaluate(`Boolean(${CURRENT})`), false);
  assert.deepEqual(await entries(deck), []);
});

add("review: the server is away and comes back", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  // A hint while the server gives no answer.
  await run(`gate.off = window.fetch; window.fetch = () => Promise.reject(new TypeError("Failed to fetch"));`);
  await deck.edit(rect("Edge", { x: 10 }), deck.ids[1]);
  await wait(`document.querySelector("#export-review-error")?.textContent.startsWith("There is no connection")`, "the message");
  assert.equal(await text("#export-review-state"), "Not up to date");
  assert.deepEqual(await entries(deck), PRINTED);
  await run(`window.fetch = gate.off;`);
  await deck.edit({ op: "delete", id: deck.layers.Card }, deck.ids[0]);
  await reviewed();
  assert.equal(await page.evaluate(`Boolean(document.querySelector("#export-review-error"))`), false);
  assert.equal((await entries(deck)).length, 3);
});

add("review: a lost connection keeps the old list", async (id) => {
  const deck = await printed(id);
  await open(id);
  await vector();
  await check();
  const saved = await text("#save-state");
  await run(`gate.hold = "POST .*/export-review$";`);
  await press("#export-review-run");
  await wait("gate.held.length === 1", "the review waits");
  await release("drop");
  await wait(`document.querySelector("#export-review-error")`, "the error");
  assert.equal(await text("#export-review-state"), "Not up to date");
  assert.deepEqual(await entries(deck), PRINTED);
  assert.equal(await text("#save-state"), saved);
  await check();
  assert.equal(await page.evaluate(`Boolean(document.querySelector("#export-review-error"))`), false);
});

add("review: an edit that waits comes first", async (id) => {
  const deck = await printed(id);
  await open(id);
  await select(deck, "Outside");
  await run(`document.querySelector("#canvas").focus(); gate.hold = "POST .*/operation";`);
  await key("Delete");
  await wait("gate.held.length === 1", "the edit waits");
  await run(`document.querySelector("#export").click();`);
  await wait(`!document.querySelector("#export-confirm").disabled`, "the dialog");
  await choose("format", "pdf");
  await press("#export-review-run");
  await pause(300);
  assert.equal(await reviews(), 0, "the review waits for the edit");
  await release();
  await reviewed();
  assert.deepEqual(await entries(deck), ["marginsLeaveNoSafeArea 3"]);
});

add("review: a page set", async (id) => {
  const other = await make(`${id}-b`, [[margins(50), words("Other", { x: 10 })]]);
  const deck = await make(id, [[margins(50), words("Outside", { x: 10 })]]);
  mkdirSync(join(workspace, "page-sets"), { recursive: true });
  writeFileSync(join(workspace, "page-sets", `${id}-set.json`), JSON.stringify({ pages: [{ project: id }, { project: `${id}-b` }] }));
  await open(id);
  await press("#project-add");
  await press(`#project-options [data-page-set="${id}-set"]`);
  await wait(`document.querySelector('[role=tab][data-tab-id="${id}"][aria-selected=true]') && document.querySelectorAll("[data-tab-id]").length === 2`, "the tabs of the set");
  await calm();
  await openExport();
  await choose("format", "pdf");
  await choose("pages", "set");
  await check();
  assert.equal((await entries(deck)).length, 2);
  assert.match(await text("#export-review"), new RegExp(`Page 2 · ${id}-b.*Open project ${id}-b to correct this`));
  assert.match(await text("#export-review-state"), /^Checked at /);
  assert.equal(await page.evaluate(`document.querySelectorAll('[data-review-row][data-project="${id}-b"] button').length`), 0);
  await other.edit({ op: "delete", id: other.layers.Other });
  await wait(`document.querySelectorAll("[data-review-row]").length === 1`, "the change of the other project");
  await deck.edit({ op: "delete", id: deck.layers.Outside });
  await wait(`document.querySelectorAll("[data-review-row]").length === 0`, "the change of this project");
  await reviewed();
  assert.equal(await countLine(), "No warnings on 2 pages.");
});

/** The pages of the PDF that the dialog offers. */
const exportedPages = async (id) => (await sent(`POST .*/${id}/export$`)).at(-1)?.body ?? null;

add("choice: one page is left, and it was not chosen", async (id) => {
  for (const [at, scope] of [[0, "selected"], [1, "this"]]) {
    const name = `${id}-${at}`, deck = await make(name, [[rect("one")], [rect("two")]]);
    await open(name);
    if (scope === "this") await goToPage(2, 2);
    await vector();
    await choose("pages", scope);
    if (scope === "selected") await type("#export-range", "2");
    await check();
    await deck.change({ action: "remove", pageId: deck.ids[1] });
    await wait(`document.querySelector("#export-pages-show")`, "the message about the pages");
    await press("#export-pages-show");
    await wait(`!document.querySelector("#export-pages-changed") && !document.querySelector("#export-summary")?.textContent.includes("Loading")`, "the new pages");
    await pause(500);
    assert.equal(await page.evaluate(`document.querySelector("#export-confirm").disabled`), true, `${scope}: Export without a chosen page`);
    assert.equal(await page.evaluate(`document.querySelector("#export-review-run").getAttribute("aria-disabled")`), "true", `${scope}: a review without a chosen page`);
    assert.equal(await exportedPages(name), null);
    // The person chooses the page that is left.
    await choose("pages", "all");
    await press("#export-confirm");
    await exportEnds();
    assert.deepEqual((await exportedPages(name)).expectedPages, [deck.ids[0]]);
    await shut();
  }
});

add("choice: a failed reading of the new pages chooses no page", async (id) => {
  const deck = await make(id, [[rect("one")], [rect("two")], [rect("three")]]);
  await open(id);
  await goToPage(2, 3);
  await vector();
  await choose("pages", "this");
  await deck.change({ action: "remove", pageId: deck.ids[1] });
  await wait(`document.querySelector("#export-pages-show")`, "the message about the pages");
  await run(`gate.hold = "GET .*/pages$";`);
  await press("#export-pages-show");
  await wait("gate.held.length > 0", "the reading waits");
  await release("drop");
  const retry = `[...document.querySelectorAll("#export-dialog button")].find((one) => one.textContent.trim() === "Try again")`;
  await wait(retry, "the failed reading");
  await run(`${retry}.click();`);
  await wait(`!(${retry})`, "the pages");
  await pause(500);
  assert.equal(await page.evaluate(`document.querySelector("#export-confirm").disabled`), true, "another page is chosen");
  assert.equal(await exportedPages(id), null);
});

add("choice: all pages, and a new page after a refusal", async (id) => {
  const deck = await make(id, [[rect("one")], [rect("two")]]);
  await open(id);
  await vector();
  await run(`gate.hold = "GET .*/pages";`);
  await deck.change({ action: "insert", at: 2, width: 800, height: 800 });
  await press("#export-confirm");
  await wait(`document.querySelector("#export-error")?.dataset.errorCode === "pageListChanged"`, "the refusal");
  await release();
  await wait(`document.querySelector("#export-pages-changed")`, "the question about the new page");
  assert.match(await text("#export-summary") ?? await text(".export-footer"), /2 pages/);
  await press("#export-pages-show");
  await wait(`!document.querySelector("#export-pages-changed") && document.querySelector(".export-footer").textContent.includes("3 pages")`, "the new pages");
  await press("#export-confirm");
  await exportEnds();
  assert.equal((await exportedPages(id)).pageIds.length, 3);
});

add("choice: the page set gets another project", async (id) => {
  const names = ["a", "b", "c"].map((name) => `${id}-${name}`);
  for (const name of names) await make(name, [[rect("one")]]);
  mkdirSync(join(workspace, "page-sets"), { recursive: true });
  const manifest = (list) => writeFileSync(join(workspace, "page-sets", `${id}-set.json`), JSON.stringify({ pages: list.map((project) => ({ project })) }));
  manifest([names[0], names[1]]);
  await open(names[0]);
  await press("#project-add");
  await press(`#project-options [data-page-set="${id}-set"]`);
  await wait(`document.querySelectorAll("[data-tab-id]").length === 2`, "the tabs of the set");
  await calm();
  await openExport();
  await choose("format", "pdf");
  await choose("pages", "set");
  await check();
  manifest([names[0], names[2], names[1]]);
  await press("#export-confirm");
  await wait(`document.querySelector("#export-error") || !document.querySelector("#export-download").hidden`, "the answer", 30000);
  assert.equal(await page.evaluate(`document.querySelector("#export-error")?.dataset.errorCode ?? null`), "pageListChanged");
  await wait(`document.querySelector("#export-pages-show")`, "the message about the pages");
  assert.equal(await page.evaluate(`Boolean(${CURRENT})`), false, "the review of two pages is not current");
  await press("#export-pages-show");
  await reviewed();
  assert.equal(await countLine(), "No warnings on 3 pages.");
  await press("#export-confirm");
  await exportEnds();
  assert.deepEqual((await exportedPages(names[0])).expectedPages, [names[0], names[2], names[1]]);
  assert.equal(await page.evaluate(`Boolean(document.querySelector("#export-error"))`), false);
});

/** Four pages. Page 4 has a text outside the margins, and page 1 too. */
const four = (id) => make(id, [[margins(50), words("First", { x: 10 })], [], [], [margins(50), words("Fourth", { x: 10 })]]);
const goThere = async (deck, name) => {
  await press(entry(deck, "contentOutsideMargins", name));
  await wait(DIALOG_GONE, "the dialog closes");
  await calm();
};

add("return: after all pages, the current page is the page on the screen", async (id) => {
  for (const format of ["png", "svg", "selected"]) {
    const name = `${id}-${format}`, deck = await four(name);
    await open(name);
    await vector();
    await check();
    await goThere(deck, "Fourth");
    await openExport();
    await reviewed();
    if (format === "selected") await choose("pages", "selected");
    else await choose("format", format);
    assert.equal(await page.evaluate(`document.querySelector("#export-pages-note")`), null);
    await press("#export-confirm");
    await exportEnds();
    assert.deepEqual((await exportedPages(name)).pageIds, [deck.ids[3]], format);
    await shut();
  }
});

add("return: the choice Current page stays, and the dialog says so", async (id) => {
  const deck = await four(id);
  await open(id);
  await vector();
  await choose("pages", "this");
  await check();
  await goThere(deck, "First");
  await goToPage(4, 4);
  await openExport();
  await reviewed();
  assert.equal(await text("#export-pages-note"), "Page 1 is still chosen. Page 4 is on the screen.");
  await choose("format", "png");
  await press("#export-confirm");
  await exportEnds();
  assert.deepEqual((await exportedPages(id)).pageIds, [deck.ids[0]]);
  await choose("pages", "all");
  assert.equal(await page.evaluate(`document.querySelector("#export-pages-note")`), null);
});

add("review: a button that cannot check says why", async (id) => {
  const deck = await four(id);
  await open(id);
  await vector();
  const look = () => page.evaluate(`(() => { const of = (button) => { const style = getComputedStyle(button); return [style.color, style.backgroundColor, style.cursor, style.opacity]; };
    const button = document.querySelector("#export-review-run"), copy = button.cloneNode(true);
    for (const name of ["id", "aria-disabled", "data-disabled"]) copy.removeAttribute(name);
    copy.disabled = true; button.after(copy); const both = [of(button), of(copy)]; copy.remove(); return both; })()`);
  await choose("pages", "selected");
  await type("#export-range", "1-4");
  await check();
  const active = await look();
  assert.notDeepEqual(active[0], active[1], "the active button looks active");
  for (const [value, reason] of [["", "Choose at least one page."], ["3-1", "The range 3-1 goes down. Write the lower number first."]]) {
    await type("#export-range", value);
    await frames();
    await pause(300);
    const [found, wanted] = await look();
    assert.deepEqual(found, wanted, `${value}: the look of the inactive button`);
    assert.equal(await text("#export-review-state"), `${reason} Not up to date.`);
    await run(`document.querySelector("#export-review-run").focus();`);
    assert.equal(await focused(), "export-review-run", "the keyboard reaches the button");
  }
  await choose("pages", "all");
  await reviewed();
  await deck.change({ action: "remove", pageId: deck.ids[1] });
  await wait(`document.querySelector("#export-pages-show")`, "the message about the pages");
  await pause(300);
  assert.equal(await text("#export-review-state"), "The pages changed. Not up to date.");
  const [found, wanted] = await look();
  assert.deepEqual(found, wanted, "the look with changed pages");
  await page.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 800, deviceScaleFactor: 1, mobile: false });
  await frames();
  await run(`document.querySelector("#export-review").scrollIntoView({ block: "center" });`);
  assert.ok(await page.evaluate(`(() => { const box = document.querySelector("#export-review"); return box.scrollWidth <= box.clientWidth; })()`), "390 px: the reason is in its place");
  writeFileSync(join(dirname(output), "reason-390.png"), Buffer.from((await page.send("Page.captureScreenshot", { format: "png" })).data, "base64"));
  await page.send("Emulation.clearDeviceMetricsOverride");
  await run(`document.querySelector("#export-review-run").focus();`);
  await key("Enter");
  await frames();
  assert.equal(await focused(), "export-pages-show");
  assert.ok(await page.evaluate(`(() => { const box = document.querySelector("#export-pages-changed").getBoundingClientRect(), footer = document.querySelector(".export-footer").getBoundingClientRect(); return box.top >= 0 && box.bottom <= footer.top; })()`), "the message is in view");
  await key("Enter");
  await reviewed();
  assert.equal(await countLine(), "2 entries");
});

add("review: the file name is not a part of the check", async (id) => {
  await printed(id);
  await open(id);
  await vector();
  await type("#export-name", "con");
  await check();
  assert.equal((await sent("POST .*/export-review$")).at(-1).body.name, undefined);
  assert.equal(await page.evaluate(`document.querySelector("#export-review-error")`), null);
  assert.equal(await page.evaluate(`document.querySelectorAll("[data-review-row]").length`), 3);
});

add("review: the layer is gone, and following is off", async (id) => {
  const deck = await printed(id);
  await open(id);
  const following = async (on) => run(`const box = document.querySelector("#setting-follow"); if (box.checked !== ${on}) box.click();`);
  await following(false);
  try {
    await vector();
    await check();
    await deck.edit({ op: "delete", id: deck.layers.Outside }, deck.ids[0]);
    // The entry is still there for a moment.
    await run(`document.querySelector(${JSON.stringify(entry(deck, "contentOutsideMargins", "Outside"))}).click();`);
    await wait(DIALOG_GONE, "the dialog closes");
    await calm();
    await wait(`document.querySelector("#status").textContent === "This layer is no longer available."`, "the message");
    assert.equal(await page.evaluate(`document.querySelectorAll(".layer.selected").length`), 0);
  } finally { await following(true); }
});

/** The start of the file that the dialog offers. */
const file = () => page.evaluate(`(async () => { const link = document.querySelector("#export-download"); return link.hidden ? null : (await (await fetch(link.href)).text()).slice(0, 300); })()`);

add("choice: an SVG of the page on the screen, without the list of the pages", async (id) => {
  const deck = await make(id, [[], [margins(10), rect("Outside", { x: 1, y: 40, width: 20, height: 20 })], []], { width: 100, height: 110 });
  await deck.edit({ op: "updateCanvas", width: 222, height: 333 }, deck.ids[1]);
  await open(id);
  await goToPage(2, 3);
  // The folder of another page is gone, so the editor cannot answer the list.
  renameSync(join(workspace, "projects", id, "pages", deck.ids[2]), join(workspace, `${id}-away`));
  await openExport();
  await choose("format", "svg");
  await press("#export-confirm");
  await exportEnds();
  assert.match(await file() ?? "", /width="222"[^>]*height="333"/);
  assert.match(await text("#export-other-warnings") ?? "", /^The export has 1 more warning\./);
  await shut();
});

add("choice: the page on the screen is gone at the opening", async (id) => {
  // Studio gets the message after the opening, or while the dialog reads the pages.
  for (const [pages, when, format] of [[2, "after", "svg"], [2, "after", "png"], [3, "after", "svg"], [3, "after", "jpeg"], [2, "during", "svg"], [3, "during", "png"]]) {
    const name = `${id}-${pages}-${when}-${format}`, what = `${pages} pages, ${when}, ${format}`;
    const deck = await make(name, Array.from({ length: pages }, () => []), { width: 100, height: 110 });
    await open(name);
    await goToPage(2, pages);
    const summary = `document.querySelector("#export-summary").textContent`;
    const start = () => run(`document.querySelector("#export").click();`);
    if (when === "after") {
      await run(`gate.hold = "GET .*/pages";`);
      await deck.change({ action: "remove", pageId: deck.ids[1] });
      await wait("gate.held.length > 0", "the hint");
      await run(`gate.hold = null; window.hint = gate.held.splice(0);`);
      await start();
    } else {
      await run(`gate.hold = "GET .*/pages$";`);
      await start();
      await wait("gate.held.length > 0", "the reading of the dialog");
      await run(`gate.hold = null; window.hint = gate.held.splice(0);`);
      await deck.change({ action: "remove", pageId: deck.ids[1] });
      await wait(`document.querySelector("#page-indicator").textContent.trim() === "1 / ${pages - 1}"`, "Studio shows another page");
      await run(`for (const go of hint) go("pass");`);
    }
    await wait(`document.querySelector('#export-dialog[data-state="open"]') && !${summary}.includes("Reading")`, "the pages");
    await choose("format", format);
    assert.equal(await page.evaluate(summary), "This page was removed. Choose other pages.", what);
    assert.equal(await page.evaluate(`document.querySelector("#export-confirm").disabled`), true, `${what}: another page is chosen`);
    assert.equal(await exportedPages(name), null, what);
    // The other pages are one press away.
    if (when === "after") await run(`for (const go of hint) go("pass");`);
    await wait(`document.querySelector("#page-indicator").textContent.trim() === "1 / ${pages - 1}"`, "Studio shows another page");
    await calm();
    await choose("pages", "all");
    await press("#export-confirm");
    await exportEnds();
    assert.equal(await page.evaluate(`document.querySelector("#export-error")?.dataset.errorCode ?? null`), null, what);
    await shut();
  }
});

add("choice: an SVG of the only page, and another client changes the pages", async (id) => {
  const small = { width: 100, height: 100 }, other = { width: 222, height: 333 };
  // The dialog does not know the change before the press on Export.
  const change = async (name, removes) => {
    const deck = await make(name, [[margins(10), rect("Outside", { x: 1, y: 40, width: 20, height: 20 })]], small);
    await open(name);
    await openExport();
    await choose("format", "svg");
    await run(`gate.hold = "GET .*/pages";`);
    await deck.change({ action: "insert", at: 1, ...other });
    if (removes) await deck.change({ action: "remove", pageId: deck.ids[0] });
    await press("#export-confirm");
    return deck;
  };
  // The page of the dialog is not there: nothing is downloaded.
  await change(`${id}-gone`, true);
  await wait(`document.querySelector("#export-error") || !document.querySelector("#export-download").hidden`, "an answer");
  assert.equal(await file(), null, `a download of a page that nobody chose; the dialog says ${await text(".export-footer")}`);
  assert.equal(await page.evaluate(`document.querySelector("#export-error").dataset.errorCode`), "noSuchPage");
  await release();
  await wait(`document.querySelector("#export-dialog").textContent.includes("page")`, "the pages of now");
  await calm();
  assert.equal(await page.evaluate(`document.querySelector("#export-confirm").disabled`), true, "another page is chosen");
  await shut();
  // The page is there, and the project has one more: this page and its warnings.
  await change(`${id}-more`, false);
  await wait(`!document.querySelector("#export-download").hidden`, "the file");
  assert.match(await file(), /width="100"[^>]*height="100"/);
  assert.match(await text("#export-other-warnings") ?? "", /^The export has 1 more warning\./);
  await release();
  await wait(`document.querySelector("#export-pages-changed")`, "the message about the new page");
  assert.match(await file(), /width="100"/);
  await shut();
});

add("after a failed review, an export still tells its warnings", async (id) => {
  await printed(id);
  await open(id);
  await vector();
  await run(`gate.hold = "POST .*/export-review$";`);
  await press("#export-review-run");
  await wait("gate.held.length === 1", "the review waits");
  await release("drop");
  await wait(`document.querySelector("#export-review-error")`, "the review failed");
  await press("#export-confirm");
  await exportEnds();
  assert.match(await text("#export-other-warnings") ?? "", /^The export has 2 more warnings\./);
  assert.match(await text("#export-warnings") ?? "", /Card|1 effect was rasterized/);
});

add("review: 300 entries, narrow windows", async (id) => {
  const deck = await make(id, [[margins(50)], [margins(50)]]);
  for (const [at, count] of [[0, 180], [1, 120]]) {
    await call(`/api/projects/${id}/operation-batches`, { actor, label: "many", pageId: deck.ids[at],
      expectedVersion: (await deck.read(deck.ids[at])).version,
      commands: Array.from({ length: count }, (_, index) => rect(`n${at}-${index}`, { x: 10, y: 100 + index })) });
  }
  await open(id);
  await vector();
  await check();
  const drawn = () => page.evaluate(`document.querySelectorAll("[data-review-row]").length`);
  assert.equal(await drawn(), 200);
  assert.equal(await countLine(), "300 entries");
  await run(`document.querySelector("#export-review-more").focus();`);
  await key("Enter");
  await wait(`document.querySelectorAll("[data-review-row]").length === 300`, "all entries");
  assert.equal(await page.evaluate(`[...document.querySelectorAll("[data-review-row]")].indexOf(document.activeElement.closest("[data-review-row]"))`), 200);
  for (const width of [1400, 720, 390]) {
    await page.send("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 1, mobile: false });
    await frames();
    const wide = await page.evaluate(`(() => { const box = document.querySelector("#export-review"); return [box.scrollWidth - box.clientWidth, document.querySelector("#export-review-list").scrollWidth - document.querySelector("#export-review-list").clientWidth]; })()`);
    assert.ok(wide.every((one) => one <= 0), `${width} px: the list is wider than its place by ${wide}`);
    const footer = await page.evaluate(`(() => { const box = document.querySelector("#export-review-run").getBoundingClientRect(); return box.left >= 0 && box.right <= innerWidth && box.bottom <= innerHeight; })()`);
    assert.ok(footer, `${width} px: the button is in the window`);
    const shot = await page.send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(dirname(output), `review-${width}.png`), Buffer.from(shot.data, "base64"));
  }
  await page.send("Emulation.clearDeviceMetricsOverride");
  await run(`[...document.querySelectorAll("[data-review-row] button")].at(-1).focus();`);
  await key("Enter");
  await wait(`document.querySelectorAll(".layer.selected").length === 1`, "the last layer");
  assert.equal((await text("#page-indicator")).trim(), "2 / 2");
});

add("review: three languages, dark theme", async (id) => {
  const deck = await printed(id);
  await deck.edit(words("Missing", { x: 100, y: 500 }, { fontFamily: "Montserrat" }), deck.ids[1]);
  const seen = {};
  try {
    for (const [locale, theme] of [["en", "light"], ["fr", "dark"], ["de", "dark"]]) {
      await run(`localStorage.setItem("assemblash.language", "${locale}"); localStorage.setItem("mantine-color-scheme-value", "${theme}");`);
      await open(id);
      await vector();
      await check();
      assert.deepEqual((await page.evaluate(`[...document.querySelectorAll("[data-review-row]")].map((row) => row.dataset.code)`)),
        ["contentOutsideMargins", "pdfVectorFallback", "missingFont", "marginsLeaveNoSafeArea"]);
      seen[locale] = await page.evaluate(`[...document.querySelectorAll("#export-review h3, #export-review h4, #export-review-count, [data-review-row] p, [data-review-row] button, #export-review-run")].map((one) => one.textContent.trim())`);
      const shot = await page.send("Page.captureScreenshot", { format: "png" });
      writeFileSync(join(dirname(output), `review-${locale}.png`), Buffer.from(shot.data, "base64"));
    }
  } finally {
    await run(`localStorage.setItem("assemblash.language", "en"); localStorage.setItem("mantine-color-scheme-value", "light");`);
  }
  for (const locale of ["fr", "de"]) {
    assert.equal(seen[locale].length, seen.en.length);
    // "Page 1" is the same in French.
    const same = seen[locale].filter((one, at) => one === seen.en[at] && !/^Page \d$/.test(one));
    assert.deepEqual(same, [], `${locale}: English text`);
  }
});

add("review: an older editor", async (id) => {
  await printed(id);
  await open(id);
  const known = (await http(`/api/projects/${id}/export-review`, { format: "png" })).status === 200;
  if (known) {
    // The answer of an editor without the route.
    await run(`const real = window.fetch; window.fetch = (path, init) => String(path).endsWith("/export-review")
      ? Promise.resolve(new Response("", { status: 405 })) : real(path, init);`);
  }
  await openExport();
  await press("#export-review-run");
  await wait(`document.querySelector("#export-review-error")?.textContent === "This editor cannot check. Reload the page."`, "the message");
  assert.equal(await page.evaluate(`document.querySelector("#export-confirm").disabled`), false);
});

add("after an export, the other warnings have a number", async (id) => {
  await printed(id);
  await open(id);
  await vector();
  await press("#export-confirm");
  await exportEnds();
  assert.match(await text("#export-other-warnings"), /^The export has 2 more warnings\./);
  assert.match(await text("#export-warnings"), /Card|1 effect was rasterized/);
  await check();
  assert.equal(await text("#export-other-warnings"), null);
});

add("after an SVG export of one page, the warnings have a number", async (id) => {
  await make(id, [[margins(50), words("Outside", { x: 10 })]]);
  await open(id);
  for (const format of ["png", "svg"]) {
    await openExport();
    await choose("format", format);
    await press("#export-confirm");
    await exportEnds();
    assert.match(await text("#export-other-warnings") ?? "", /^The export has 1 more warning\./, format);
    await shut();
  }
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
