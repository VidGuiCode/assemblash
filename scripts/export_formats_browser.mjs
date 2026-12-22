// Browser acceptance for the export dialog: each format, from Studio.
//
// The check exports a project with one page and a project with three pages as
// PNG, JPEG, WebP, SVG, raster PDF and vector PDF. It takes the pages that the
// dialog starts with, the page on the screen, all pages, and pages 1 and 3.
// It reads the file that the download button gives to the user, not the file
// in the project folder. Each page has its own colour, so one pixel says which
// page a file shows. Each file is also the file of a direct export.
// `page_selection_browser.mjs` checks the page choice of the dialog itself.
//
//   node scripts/export_formats_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, serve } from "./page_view_server.mjs";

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

const SIZE = { width: 320, height: 200 };
const COLOURS = ["#c02020", "#208020", "#2020c0"];
const PROJECTS = [
  { id: "single", pages: 1, views: [{ page: 0, choices: [null] }] },
  { id: "deck", pages: 3, views: [
    { page: 0, choices: [null, "all"] },
    { page: 2, choices: [null, "this", "selected"] },
  ] },
];
/** The pages of the choice "selected", from 0. Page 2 is not one of them. */
const SELECTED = [0, 2];
const starts = (bytes, text, at = 0) => bytes.toString("latin1", at, at + text.length) === text;
const FORMATS = [
  { name: "png", format: "png", extension: "png", type: "image/png", matches: (bytes) => starts(bytes, "\x89PNG\r\n\x1a\n") },
  { name: "jpeg", format: "jpeg", extension: "jpg", type: "image/jpeg", matches: (bytes) => starts(bytes, "\xff\xd8\xff") },
  { name: "webp", format: "webp", extension: "webp", type: "image/webp", matches: (bytes) => starts(bytes, "RIFF") && starts(bytes, "WEBP", 8) },
  { name: "svg", format: "svg", extension: "svg", type: "image/svg+xml", matches: (bytes) => /^(<\?xml[^>]*>\s*)?<svg\b/.test(bytes.toString("utf8")) },
  { name: "pdf-raster", format: "pdf", mode: "raster", extension: "pdf", type: "application/pdf", matches: (bytes) => starts(bytes, "%PDF-") },
  { name: "pdf-vector", format: "pdf", mode: "vector", extension: "pdf", type: "application/pdf", matches: (bytes) => starts(bytes, "%PDF-") },
];

const actor = { kind: "agent", name: "export-formats-check" };
cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
for (const { id } of PROJECTS) {
  cli(binary, "new", join(workspace, "projects", id), "--width", SIZE.width, "--height", SIZE.height, "--background", "#ffffff", "--name", id);
}

const result = { check: "exportFormats", ok: false, checks: {} };
const failures = [];
const server = await serve(binary, workspace);
let browser;

async function call(project, path, body) {
  const response = await fetch(`${server.base}/api/projects/${project}${path}`, body === undefined ? undefined
    : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}

/** The files in a ZIP, read by another program than the one that made it. */
function unzip(bytes) {
  const run = spawnSync("python3", ["-I", "-c",
    "import base64,io,json,sys,zipfile; z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); assert z.testzip() is None; print(json.dumps([[n,base64.b64encode(z.read(n)).decode()] for n in z.namelist()]))"],
  { input: bytes, maxBuffer: 1 << 28 });
  assert.equal(run.status, 0, String(run.stderr));
  return JSON.parse(run.stdout).map(([file, data]) => ({ file, data, bytes: Buffer.from(data, "base64") }));
}

/** The size of an image, and the colour in its middle. */
const LOOK = `async (url) => {
  const image = new Image();
  image.src = url;
  await image.decode();
  const context = new OffscreenCanvas(1, 1).getContext("2d");
  context.drawImage(image, image.naturalWidth / 2, image.naturalHeight / 2, 1, 1, 0, 0, 1, 1);
  return { width: image.naturalWidth, height: image.naturalHeight, pixel: [...context.getImageData(0, 0, 1, 1).data] };
}`;

/**
 * Exports in one format and returns the files that the user downloads: one,
 * or the files in a ZIP. `choice` is a page choice, or `null` for the choice
 * that the dialog makes.
 */
async function exportFiles(page, kind, name, choice, zipped) {
  await page.click(`#export-formats [data-format="${kind.format}"]`);
  await page.waitFor(`document.querySelector('#export-formats [data-format="${kind.format}"]').getAttribute("aria-checked") === "true"`, `${kind.name} selected`);
  if (kind.mode) {
    await page.click(`#export-pdf-mode [data-pdf-mode="${kind.mode}"]`);
    await page.waitFor(`document.querySelector('#export-pdf-mode [data-pdf-mode="${kind.mode}"]')?.getAttribute("aria-checked") === "true"`, `${kind.name} selected`);
  }
  if (kind.format !== "svg" && kind.mode !== "vector") {
    await page.click(`#export-options [data-resolution="original"]`);
    await page.waitFor(`document.querySelector('#export-options [data-resolution="original"]').getAttribute("aria-checked") === "true"`, "the document size selected");
  }
  const type = (selector, text) => page.evaluate(`(() => {
    const input = document.querySelector(${JSON.stringify(selector)});
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, ${JSON.stringify(text)});
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return true;
  })()`);
  if (choice !== null) {
    await page.click(`#export-pages [data-pages="${choice}"]`);
    await page.waitFor(`document.querySelector('#export-pages [data-pages="${choice}"]').getAttribute("aria-checked") === "true"`, `the pages: ${choice}`);
  }
  if (choice === "selected") {
    const range = SELECTED.map((index) => index + 1).join();
    await type("#export-range", range);
    await page.waitFor(`document.querySelector("#export-range").value === ${JSON.stringify(range)} && !document.querySelector("#export-confirm").disabled`, "the page range");
  }
  await type("#export-name", name);
  await page.waitFor(`document.querySelector("#export-name").value === ${JSON.stringify(name)}`, "the file name");
  await page.click("#export-confirm");
  const file = JSON.stringify(`${name}.${zipped ? "zip" : kind.extension}`);
  await page.waitFor(`document.querySelector("#export-error") || (!document.querySelector("#export-download").hidden && document.querySelector("#export-download").download === ${file})`, `${name}: the download or a refusal`, 60000);
  const answer = await page.evaluate(`(async () => {
    const refusal = document.querySelector("#export-error");
    if (refusal) return { error: refusal.dataset.errorCode + ": " + refusal.textContent };
    const link = document.querySelector("#export-download");
    const blob = await (await fetch(link.href)).blob();
    const text = await new Promise((done) => { const reader = new FileReader(); reader.onload = () => done(reader.result); reader.readAsDataURL(blob); });
    return { file: link.download, type: blob.type, data: text.slice(text.indexOf(",") + 1) };
  })()`);
  if (answer.error) return answer;
  const bytes = Buffer.from(answer.data, "base64");
  const files = zipped ? unzip(bytes).map((one) => ({ ...one, type: kind.type })) : [{ ...answer, bytes }];
  if (kind.format !== "pdf") {
    for (const one of files) {
      const look = await page.evaluate(`(${LOOK})(${JSON.stringify(`data:${kind.type};base64,${one.data}`)})`).catch((error) => ({ look: String(error) }));
      Object.assign(one, look);
    }
  }
  return { files };
}

/** What is wrong with a file, or an empty list. */
function faults(kind, file, name, pages, colour, hash) {
  const found = [];
  if (createHash("sha256").update(file.bytes).digest("hex") !== hash) found.push("not the file of a direct export");
  if (file.file !== `${name}.${kind.extension}`) found.push(`file name ${file.file}`);
  if (file.type.split(";")[0] !== kind.type) found.push(`content type ${file.type}`);
  if (!kind.matches(file.bytes)) found.push(`starts with ${file.bytes.toString("hex", 0, 12)}`);
  if (kind.format === "pdf") {
    const text = file.bytes.toString("latin1");
    const count = Number(/\/Type ?\/Pages\b[^>]*\/Count (\d+)/.exec(text)?.[1]);
    if (count !== pages) found.push(`${count} PDF pages`);
    const images = (text.match(/\/Subtype ?\/Image\b/g) ?? []).length;
    if (kind.mode === "raster" ? images < pages : images > 0) found.push(`${images} images in a ${kind.mode} PDF`);
  } else {
    if (file.width !== SIZE.width || file.height !== SIZE.height) found.push(`${file.width} x ${file.height} pixels`);
    const wanted = [1, 3, 5].map((at) => Number.parseInt(colour.slice(at, at + 2), 16));
    // JPEG changes a colour a little.
    if (wanted.some((part, index) => Math.abs(part - file.pixel[index]) > 6)) found.push(`shows ${file.pixel}, not ${wanted}`);
  }
  return found;
}

try {
  for (const { id, pages } of PROJECTS) {
    for (let index = 1; index < pages; index += 1) await call(id, "/pages", { action: "insert", actor });
    for (const [index, { pageId }] of (await call(id, "/pages")).pages.entries()) {
      await call(id, "/operations", {
        actor, pageId,
        operation: { op: "create", type: "shape", position: { at: "root" }, transform: { x: 0, y: 0, ...SIZE }, shape: { kind: "rect" }, fill: COLOURS[index] },
      });
    }
  }
  browser = await startBrowser(server.base);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page } = browser;
  for (const { id, pages, views } of PROJECTS) {
    await page.click("#project-add");
    await page.waitFor(`document.querySelector('#project-options [data-project-id="${id}"]')`, `${id} in the picker`);
    await page.click(`#project-options [data-project-id="${id}"]`);
    const ids = (await call(id, "/pages")).pages.map((one) => one.pageId);
    for (const { page: view, choices } of views) {
      // The first page is active when a project opens.
      if (view > 0) {
        await page.waitFor(`document.querySelector('#page-stack .page-ghost[data-page-id="${ids[view]}"]')`, `page ${view + 1} in the stack`);
        await page.click(`#page-stack .page-ghost[data-page-id="${ids[view]}"]`);
      }
      const rgb = [1, 3, 5].map((at) => Number.parseInt(COLOURS[view].slice(at, at + 2), 16)).join();
      await page.waitFor(`(() => {
        const image = document.querySelector("#canvas-image");
        if (!image?.complete || !image.naturalWidth) return false;
        const context = new OffscreenCanvas(1, 1).getContext("2d");
        context.drawImage(image, image.naturalWidth / 2, image.naturalHeight / 2, 1, 1, 0, 0, 1, 1);
        return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3).join() === "${rgb}";
      })()`, `${id}: page ${view + 1} on the canvas`, 15000);
      await page.evaluate(`window.dispatchEvent(new Event("assemblash:export-open"))`);
      await page.waitFor(`document.querySelector("#export-dialog").dataset.state === "open" && document.querySelector("#export-formats")`, "the export dialog");
      for (const choice of choices) {
        for (const kind of FORMATS) {
          const pdf = kind.format === "pdf";
          // A PDF starts with all pages, and an image with the page on the screen.
          const which = choice ?? (pdf ? "all" : "this");
          const indexes = { this: [view], all: ids.map((_, index) => index), selected: SELECTED }[which];
          const zipped = !pdf && indexes.length > 1;
          const name = `${id}-${view + 1}-${choice ?? "start"}-${kind.name}`;
          const wrong = [], sizes = [];
          try {
            const answer = await exportFiles(page, kind, name, choice, zipped);
            if (answer.error) throw new Error(answer.error);
            const wanted = pdf ? 1 : indexes.length;
            if (answer.files.length !== wanted) wrong.push(`${answer.files.length} files, not ${wanted}`);
            for (const [position, file] of answer.files.slice(0, wanted).entries()) {
              const pageIds = (pdf ? indexes : [indexes[position]]).map((index) => ids[index]);
              const direct = await call(id, "/export", { name: "direct", format: kind.format, pageIds, ...(kind.mode ? { pdfMode: kind.mode } : {}) });
              const stem = zipped ? `${name}-${indexes[position] + 1}` : name;
              wrong.push(...faults(kind, file, stem, indexes.length, COLOURS[indexes[position]], direct.hash.replace("sha256:", "")));
              sizes.push(file.bytes.length);
            }
          } catch (error) {
            wrong.push(String(error.message ?? error));
          }
          result.checks[name] = { passed: wrong.length === 0, bytes: sizes, faults: wrong };
          if (wrong.length > 0) failures.push(`${name}: ${wrong.join("; ")}`);
        }
      }
      await page.click("#export-cancel");
      await page.waitFor(`document.querySelector("#export-dialog").dataset.state === "closed"`, "the export dialog closed");
    }
  }
  result.ok = failures.length === 0;
} catch (error) {
  failures.push(String(error.stack ?? error));
  if (browser) {
    const shot = await browser.page.send("Page.captureScreenshot", { format: "png" }).catch(() => null);
    if (shot) writeFileSync(join(dirname(output), "export-formats-failure.png"), Buffer.from(shot.data, "base64"));
  }
} finally {
  result.failures = failures;
  writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
  try { await browser?.close(); } finally { await server.stop(); }
}
console.log(JSON.stringify(result, null, 2));
if (failures.length > 0) process.exitCode = 1;
