// Native acceptance for the export of selected pages (1.17.3) against the
// embedded Rust server.
//
// The export dialog of a project with three pages offers the current page,
// selected pages and all pages. The checkboxes and the page range say the
// same. The files that the dialog makes are the files that the same request
// makes without the interface. A page list that changes while the dialog is
// open stops the export, and the choice keeps its pages. The dialog fits in a
// window that is 900 pixels high. Run it once:
//
//   node scripts/page_selection_browser.mjs --binary target/debug/assemblash \
//     --workspace <fresh folder> --output <result.json>
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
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
const projects = join(workspace, "projects");
cliOk("new", join(projects, "deck"), "--width", "595", "--height", "842", "--background", "#cc3333", "--name", "Deck");
cliOk("new", join(projects, "single"), "--width", "400", "--height", "300", "--background", "#ffffff", "--name", "Single");

const result = { check: "pageSelection", ok: false, checks: {}, heights: {} };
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
async function api(path, send) {
  const response = await fetch(base + path, send && {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(send),
  });
  const body = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(body)}`);
  return body;
}
const pageIds = async () => (await api("/api/projects/deck/pages")).pages.map((page) => page.pageId);
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const exportsOf = (id) => existsSync(join(projects, id, "exports")) ? readdirSync(join(projects, id, "exports")).sort() : [];
const written = (file, id = "deck") => readFileSync(join(projects, id, "exports", file));
/** The files of the project without its exports, as one value. */
function projectState(id) {
  const state = {};
  const walk = (folder, name) => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const path = name ? `${name}/${entry.name}` : entry.name;
      if (path === "exports" || entry.name === ".assemblash-lock") continue;
      if (entry.isDirectory()) walk(join(folder, entry.name), path);
      else state[path] = hash(readFileSync(join(folder, entry.name)));
    }
  };
  walk(join(projects, id), "");
  return state;
}

let page;
const value = (selector, field) => page.evaluate(`document.querySelector(${JSON.stringify(selector)})?.${field}`);
const summary = () => value("#export-summary", "textContent");
const range = () => value("#export-range", "value");
const checkedPages = () => page.evaluate(`[...document.querySelectorAll(".export-page input")].flatMap((box, index) => box.checked ? [index + 1] : [])`);
async function type(selector, text) {
  await page.evaluate(`(() => {
    const input = document.querySelector(${JSON.stringify(selector)});
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, ${JSON.stringify(text)});
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
}
async function choose(attribute, id) {
  await page.evaluate(`document.querySelector('#export-dialog [data-${attribute}="${id}"]').scrollIntoView({ block: "center" })`);
  await page.click(`#export-dialog [data-${attribute}="${id}"]`);
  await page.waitFor(`document.querySelector('#export-dialog [data-${attribute}="${id}"]').getAttribute("aria-checked") === "true"`, `${id} chosen`);
}
async function openExport() {
  await page.click("#export");
  await page.waitFor(`document.querySelector('#export-dialog[data-state="open"]') !== null && !document.querySelector("#export-confirm").disabled`, "the export dialog");
}
async function closeExport() {
  await page.click("#export-cancel");
  await page.waitFor(`document.querySelector('#export-dialog[data-state="closed"]') !== null`, "the dialog closes");
  await page.waitFor(`!document.querySelector("#export-dialog [role='dialog']")?.getClientRects().length`, "the dialog is gone");
}
async function runExport() {
  await page.click("#export-confirm");
  await page.waitFor(`!document.querySelector("#export-download").hidden || document.querySelector("#export-error")`, "the export ends", 120000);
  assert.equal(await value("#export-error", "textContent"), undefined, "the export is refused");
  const file = await page.evaluate(`(async () => {
    const link = document.querySelector("#export-download");
    const bytes = new Uint8Array(await (await fetch(link.href)).arrayBuffer());
    let text = "";
    for (let at = 0; at < bytes.length; at += 32768) text += String.fromCharCode(...bytes.subarray(at, at + 32768));
    return { name: link.download, data: btoa(text) };
  })()`);
  return { name: file.name, bytes: Buffer.from(file.data, "base64") };
}
/** The dialog is in the window, and a person can press its button. */
async function fits(name) {
  const box = await page.evaluate(`(() => {
    const dialog = document.querySelector("#export-dialog [role='dialog']").getBoundingClientRect();
    const button = document.querySelector("#export-confirm").getBoundingClientRect();
    const hit = document.elementFromPoint(button.x + button.width / 2, button.y + button.height / 2);
    const line = document.querySelector("#export-summary").getBoundingClientRect();
    return { top: Math.round(dialog.top), bottom: Math.round(dialog.bottom), window: window.innerHeight,
      summary: Math.round(line.bottom), button: Math.round(button.bottom), pressed: Boolean(hit?.closest("#export-confirm")),
      wide: document.querySelector(".export-mantine-root").scrollWidth - document.querySelector(".export-mantine-root").clientWidth };
  })()`);
  result.heights[name] = box;
  const text = `${name}: ${JSON.stringify(box)}`;
  assert.ok(box.top >= 0 && box.bottom <= box.window && box.button <= box.bottom && box.summary <= box.bottom, text);
  assert.ok(box.pressed, `the button is covered, ${text}`);
  assert.ok(box.wide <= 1, `the content is wider than the dialog, ${text}`);
}
async function picture(name) {
  const shot = await page.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(dirname(output), `${name}.png`), Buffer.from(shot.data, "base64"));
}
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

  await page.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  // Three pages. The third one is wide.
  await api("/api/projects/deck/pages", { action: "insert", width: 595, height: 842 });
  await api("/api/projects/deck/pages", { action: "insert", width: 842, height: 595 });
  const [first, second, third] = await pageIds();
  const colours = { [second]: "#33aa55", [third]: "#3355cc" };
  for (const [pageId, fill] of Object.entries(colours)) {
    await api("/api/projects/deck/operations", { pageId, operation: {
      op: "create", position: { at: "root" }, transform: { x: 40, y: 40, width: 300, height: 300 },
      type: "shape", shape: { kind: "rect" }, fill,
    } });
  }
  await openProject("deck");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "1 / 3"`, "three pages");
  await page.click("#page-next");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "2 / 3"`, "page 2 on the screen");
  const before = projectState("deck");
  const listBefore = await pageIds();

  // The dialog starts with the document size and the page on the screen, and
  // it says nothing about a render that did not start.
  await openExport();
  assert.equal(await value('#export-options [aria-checked="true"]', "dataset.resolution"), "original");
  assert.equal(await value('#export-pages [aria-checked="true"]', "dataset.pages"), "this");
  assert.match(await value('#export-pages [data-pages="this"]', "textContent"), /\(2\)/);
  assert.equal(await summary(), "595 × 842 · PNG image");
  await fits("png");
  await picture("dialog-png");
  const one = await runExport();
  assert.equal(one.name, "deck.png");
  const direct = async (body) => {
    const answer = await api("/api/projects/deck/export", { name: "direct", ...body });
    return readFileSync(join(projects, "deck", answer.path));
  };
  assert.equal(hash(one.bytes), hash(await direct({ pageId: second })), "the current page");
  result.checks.currentPage = true;

  // A PDF starts with all pages, and the dialog says how many.
  await choose("format", "pdf");
  assert.equal(await value('#export-pages [aria-checked="true"]', "dataset.pages"), "all");
  assert.match(await summary(), /^1 PDF, 3 pages \(1-3\) · /);
  assert.ok(await value("#export-page-mixed", "textContent"), "the dialog says that the pages have different sizes");
  await fits("pdf-all");
  await picture("dialog-pdf");
  result.checks.pdfSaysItsPages = true;

  // The checkboxes and the range say the same.
  await choose("pages", "selected");
  assert.equal(await range(), "2", "the choice starts with the current page");
  await page.waitFor(`[...document.querySelectorAll(".export-page img")].length === 3 && [...document.querySelectorAll(".export-page img")].every((image) => image.naturalWidth > 0)`, "three thumbnails");
  assert.deepEqual(await page.evaluate(`[...document.querySelectorAll(".export-page")].filter((tile) =>
    tile.querySelector("img").getBoundingClientRect().bottom > tile.querySelector("input").getBoundingClientRect().top).length`), 0, "a thumbnail covers its checkbox");
  await page.click(`.export-page[data-page-id="${third}"]`);
  await page.click(`.export-page[data-page-id="${first}"]`);
  assert.equal(await range(), "1-3");
  await page.click(`.export-page[data-page-id="${second}"]`);
  assert.equal(await range(), "1,3");
  assert.equal(await value("#export-selected-count", "dataset.count"), "2");
  await type("#export-range", "2-3");
  assert.deepEqual(await checkedPages(), [2, 3]);
  for (const [text, message] of [["3-1", /goes down/], ["4", /does not exist/], ["x", /not a page number/], ["", /at least one/]]) {
    await type("#export-range", text);
    assert.match(await value("#export-page-list", "parentElement.textContent"), message, text);
    assert.equal(await value("#export-confirm", "disabled"), true, `${text} cannot be exported`);
  }
  await type("#export-range", "1,3");
  assert.deepEqual(await checkedPages(), [1, 3]);
  assert.match(await summary(), /^1 PDF, 2 pages \(1,3\) · /);
  await fits("pdf-selected");
  await picture("dialog-selected");
  result.checks.rangeAndCheckboxes = true;

  const pdf = await runExport();
  assert.equal(pdf.name, "deck.pdf");
  assert.match(pdf.bytes.toString("latin1"), /\/Count 2/);
  assert.equal(hash(pdf.bytes), hash(await direct({ format: "pdf", pageNumbers: "1,3" })), "the selected pages");
  assert.match(await summary(), /^Export is ready: PDF, 2 pages, /);
  await choose("pdf-mode", "vector");
  const vector = await runExport();
  assert.equal(hash(vector.bytes), hash(await direct({ format: "pdf", pdfMode: "vector", pageIds: [third, first] })));
  result.checks.selectedPdf = true;

  // Images: one numbered file for each page, in one ZIP.
  await choose("format", "jpeg");
  assert.equal(await value('#export-pages [aria-checked="true"]', "dataset.pages"), "selected", "the choice stays");
  assert.match(await summary(), /2 JPEG files, pages 1,3, in one ZIP: deck-1\.jpg, deck-3\.jpg/);
  await fits("jpeg-selected");
  const zip = await runExport();
  assert.equal(zip.name, "deck.zip");
  for (const file of ["deck-1.jpg", "deck-3.jpg"]) {
    assert.ok(zip.bytes.includes(file) && zip.bytes.includes(written(file)), `${file} is in the ZIP`);
  }
  assert.ok(!exportsOf("deck").includes("deck-2.jpg"));
  assert.equal(hash(written("deck-3.jpg")), hash(await direct({ format: "jpeg", quality: 90, pageId: third })));
  const reader = spawnSync("python3", ["-I", "-c", "import io,sys,zipfile; z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); assert z.testzip() is None; print(','.join(z.namelist()))"], { input: zip.bytes });
  assert.equal(reader.stdout.toString().trim(), "deck-1.jpg,deck-3.jpg", reader.stderr.toString());
  result.checks.separateImages = true;

  // Another client exports to the same file names after the answer and before
  // the download. Studio shows an error, and gives no file.
  await page.evaluate(`(() => {
    const send = window.fetch;
    window.fetch = async (path, init) => {
      const answer = await send(path, init);
      if (init?.method !== "POST" || !String(path).endsWith("/export")) return answer;
      window.fetch = send;
      const other = await send(path, { ...init, body: JSON.stringify({ ...JSON.parse(init.body), quality: 20 }) });
      window.otherExport = other.status;
      return answer;
    };
  })()`);
  await page.click("#export-confirm");
  await page.waitFor(`document.querySelector("#export-error")?.dataset.errorCode === "exportReplaced"`, "the replaced file is found", 30000);
  assert.equal(await page.evaluate("window.otherExport"), 200);
  assert.equal(await value("#export-download", "hidden"), true, "a replaced file is not offered");
  assert.match(await value("#export-error", "textContent"), /another export replaced this file/i);
  assert.equal(hash((await runExport()).bytes), hash(zip.bytes), "the next export is correct");
  result.checks.replacedFileIsNoDownload = true;

  // Each format, for the page on the screen. The bytes are the engine's.
  const engine = async (body) => hash(await direct(body));
  const formats = {
    png: [{ format: "png", pageId: second }, "deck.png"],
    svg: [{ format: "svg", pageId: second }, "deck.svg"],
    jpeg: [{ format: "jpeg", quality: 90, pageId: second }, "deck.jpg"],
    webp: [{ format: "webp", pageId: second }, "deck.webp"],
  };
  result.formats = {};
  for (const [format, [body, name]] of Object.entries(formats)) {
    await choose("format", format);
    await choose("pages", "this");
    const file = await runExport();
    assert.equal(file.name, name);
    assert.equal(hash(file.bytes), await engine(body), format);
    result.formats[format] = file.bytes.length;
  }
  await choose("format", "pdf");
  for (const pdfMode of ["raster", "vector"]) {
    await choose("pdf-mode", pdfMode);
    for (const [pages, body] of Object.entries({ this: { pageIds: [second] }, all: { pageIds: [first, second, third] } })) {
      await choose("pages", pages);
      const file = await runExport();
      assert.equal(file.name, "deck.pdf");
      assert.equal(hash(file.bytes), await engine({ format: "pdf", pdfMode, ...body }), `${pdfMode} PDF, ${pages}`);
      result.formats[`pdf-${pdfMode}-${pages}`] = file.bytes.length;
    }
  }
  result.checks.eachFormat = true;
  await choose("pages", "selected");
  await type("#export-range", "1,3");
  await runExport();

  // Another client moves page 3 to the front while the dialog is open.
  await choose("format", "pdf");
  const old = hash(written("deck.pdf"));
  await api("/api/projects/deck/pages", { action: "move", pageId: third, to: 0 });
  await page.click("#export-confirm");
  await page.waitFor(`document.querySelector("#export-error")?.dataset.errorCode === "pageListChanged"`, "the refusal", 30000);
  await page.waitFor(`!document.querySelector("#export-confirm").disabled && document.querySelector("#export-range")?.value === "1-2"`, "the new numbers of the same pages");
  assert.match(await value("#export-error", "textContent"), /page list changed/i);
  assert.equal(hash(written("deck.pdf")), old, "the earlier file stays");
  await picture("dialog-changed");
  const again = await runExport();
  assert.equal(hash(again.bytes), hash(await direct({ format: "pdf", pdfMode: "vector", pageIds: [first, third] })));
  await api("/api/projects/deck/undo", {});
  await closeExport();
  assert.deepEqual(await pageIds(), listBefore);
  result.checks.changedListStopsTheExport = true;

  // A dialog that closes during the export shows nothing of it later.
  await openExport();
  await choose("pages", "all");
  await choose("resolution", "4k");
  await page.click("#export-confirm");
  await closeExport();
  await openExport();
  await until(async () => !(await page.evaluate(`document.querySelector("#export-confirm").textContent.includes("Rendering")`)), "the new dialog is not busy");
  await pause(3000);
  assert.equal(await value("#export-download", "hidden"), true, "a late result shows in a new dialog");
  await closeExport();
  result.checks.closedDialogDropsItsResult = true;

  // The export changed nothing in the project, and the same page shows.
  const after = projectState("deck");
  for (const key of Object.keys(before).filter((key) => key.endsWith("document.json"))) {
    assert.equal(after[key], before[key], `${key} changed`);
  }
  result.checks.projectIsUnchanged = true;

  // A window of 720 pixels, and the other languages.
  await page.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
  await openExport();
  await choose("format", "pdf");
  await choose("pages", "selected");
  await fits("pdf-selected-720");
  await page.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const language of ["fr", "de"]) {
    await page.evaluate(`localStorage.setItem("assemblash.language", ${JSON.stringify(language)}); location.reload()`);
    await page.waitFor(`document.querySelector("#canvas-image")?.naturalWidth > 0`, "the page again", 20000);
    await openExport();
    await choose("format", "pdf");
    await choose("pages", "selected");
    await fits(`pdf-selected-${language}`);
    await picture(`dialog-${language}`);
    await closeExport();
  }
  await page.evaluate(`localStorage.setItem("assemblash.language", "en"); location.reload()`);
  await page.waitFor(`document.querySelector("#canvas-image")?.naturalWidth > 0`, "the page again", 20000);
  result.checks.dialogFits = true;

  // A project with one page has no page choice, and a PDF says its page.
  await openProject("single");
  await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "1 / 1"`, "one page");
  await openExport();
  await choose("format", "pdf");
  assert.equal(await value("#export-pages", "id"), undefined);
  assert.match(await summary(), /^1 PDF, 1 page · /);
  await fits("pdf-single");
  const single = await runExport();
  assert.equal(single.name, "single.pdf");
  await choose("format", "svg");
  const svg = await runExport();
  assert.ok(svg.bytes.includes("<svg"));
  assert.deepEqual(exportsOf("single"), ["single.pdf"], "an SVG of the only page writes no file");
  result.checks.onePageProject = true;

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
