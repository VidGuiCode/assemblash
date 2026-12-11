// Capture the review screenshot set of the reference interface.
// Five views, two themes, three sizes: thirty PNG files.
// The server is a plain `serve`. It does not open a browser. The browser is headless.
//
// node scripts/ui_screenshots.mjs --binary <assemblash> --workspace <fresh dir> --output <dir>
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startBrowser } from "../ui/browser-harness.mjs";

const options = Object.fromEntries(process.argv.slice(2).reduce((all, value, index, args) => {
  if (value.startsWith("--")) all.push([value.slice(2), args[index + 1]]);
  return all;
}, []));
for (const key of ["binary", "workspace", "output"]) assert.ok(options[key], `Require --${key}`);
const binary = resolve(options.binary);
const workspace = resolve(options.workspace);
const output = resolve(options.output);
const uiDir = options["ui-dir"] ? resolve(options["ui-dir"]) : null;
const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
assert.ok(!existsSync(join(workspace, "projects")), "Use a fresh workspace");
mkdirSync(output, { recursive: true });

// The selectors that the capture uses. Change them here when the interface changes.
const SELECT = {
  // The button in the top bar that opens the project menu.
  projectMenu: "#project-add",
  pickerOption: (id) => `#project-options [data-project-id="${id}"]`,
  layerRow: (id) => `#layers .layer[data-id="${id}"]`,
  exportOpen: "#export",
  exportDialog: `#export-dialog[data-state="open"]`,
  settingsOpen: "#settings",
  settingsDialog: `#settings-dialog[data-state="open"]`,
  settingsFonts: "#settings-fonts-open",
  fontManager: "#add-fonts-section:not([hidden])",
};
const SIZES = [[1280, 720], [1600, 960], [390, 844]];
const THEMES = ["dark", "light"];
const PROJECT = "poster";

const env = { ...process.env };
for (const key of ["ASSEMBLASH_WORKSPACE", "ASSEMBLASH_FONT_STORE", "ASSEMBLASH_BIND", "ASSEMBLASH_TOKEN"]) delete env[key];
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
function cli(...args) {
  const run = spawnSync(binary, args, { env, encoding: "utf8", windowsHide: true, timeout: 30000 });
  assert.equal(run.status, 0, `${args[0]}: ${run.stderr}`);
  return (run.stdout ?? "").trim();
}

cli("workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\nupdateCheck = 'off'\n");
const fonts = join(repo, "crates/assemblash-renderer/tests/fonts");
for (const name of ["NotoSans-Subset.ttf", "NotoSans-Bold-Subset.ttf"]) {
  cli("font", "add", join(fonts, name), "--license", "OFL-1.1", "--font-store", join(workspace, "fonts"));
}
const project = join(workspace, "projects", PROJECT);
cli("new", project, "--width", "1080", "--height", "1080", "--background", "#f4ede4", "--name", "Poster");
cli("add-rect", project, "--fill", "#dc2f23", "--x", "80", "--y", "720", "--width", "920", "--height", "24");
cli("add-image", project, join(repo, "crates/assemblash-renderer/examples/fixtures/gradient-background.png"),
  "--x", "560", "--y", "200", "--width", "440", "--height", "440");
cli("add-text", project, "--text", "Assemblash", "--font", "Noto Sans", "--size", "96",
  "--x", "80", "--y", "80", "--width", "920", "--height", "140", "--font-store", join(workspace, "fonts"));
const document = JSON.parse(cli("show", project));
const layerOf = (type) => document.layers.find((layer) => layer.type === type)?.id;
const textId = layerOf("text");
const imageId = layerOf("image");
assert.ok(textId && imageId, "the fixture needs a text layer and an image layer");

const probe = createServer();
await new Promise((done) => probe.listen(0, "127.0.0.1", done));
const port = probe.address().port;
await new Promise((done) => probe.close(done));
const base = `http://127.0.0.1:${port}`;
const serverArgs = ["serve", "--workspace", workspace, "--port", String(port)];
if (uiDir) serverArgs.push("--ui-dir", uiDir);
const server = spawn(binary, serverArgs, { env, stdio: "ignore", windowsHide: true });
let browser;
const written = [];
try {
  for (let waited = 0; ; waited += 100) {
    assert.ok(server.exitCode === null, `server exited ${server.exitCode}`);
    assert.ok(waited < 30000, "server startup timed out");
    try { if ((await fetch(`${base}/api/version`)).ok) break; } catch { /* not yet */ }
    await pause(100);
  }
  browser = await startBrowser(base);
  assert.ok(browser, "Chrome or Chromium is required");
  const page = browser.page;
  const ready = `document.readyState === "complete" && document.querySelector("#status")?.textContent?.toLowerCase().includes("ready")`;
  const previewReady = `document.querySelector("#canvas-image")?.naturalWidth > 0`;

  async function shot(name) {
    // Let transitions and the settled preview finish.
    await pause(450);
    const image = await page.send("Page.captureScreenshot", { format: "png", fromSurface: true });
    const file = join(output, `${name}.png`);
    writeFileSync(file, Buffer.from(image.data, "base64"));
    written.push(file);
  }
  async function closeDialogs() {
    for (const dialog of ["#export-dialog", "#settings-dialog"]) {
      if (await page.evaluate(`document.querySelector(${JSON.stringify(dialog)})?.dataset.state === "open"`)) {
        await page.key("Escape");
        await page.waitFor(`document.querySelector(${JSON.stringify(dialog)})?.dataset.state !== "open"`, `${dialog} closed`);
      }
    }
  }
  async function selectLayer(id) {
    // On a narrow window the layer list can be closed. The selection is the same either way.
    await page.waitFor(`document.querySelector(${JSON.stringify(SELECT.layerRow(id))})`, `layer ${id}`, 15000);
    await page.click(SELECT.layerRow(id));
  }

  for (const theme of THEMES) {
    for (const [width, height] of SIZES) {
      await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
      await page.evaluate(`window.localStorage.setItem("mantine-color-scheme-value", ${JSON.stringify(theme)})`);
      await page.send("Page.navigate", { url: base });
      await page.waitFor(ready, "editor startup", 30000);
      assert.equal(await page.evaluate(`document.documentElement.dataset.mantineColorScheme`), theme, "theme applied");
      // The open-tab record restores the project after the first open.
      if (!await page.evaluate(`Boolean(document.querySelector('[role="tab"][data-tab-id="${PROJECT}"]'))`)) {
        await page.click(SELECT.projectMenu);
        await page.waitFor(`document.querySelector(${JSON.stringify(SELECT.projectMenu)}).getAttribute("aria-expanded") === "true"`
          + ` && document.querySelector(${JSON.stringify(SELECT.pickerOption(PROJECT))})?.getClientRects().length > 0`,
        "project in the open project menu");
        await page.click(SELECT.pickerOption(PROJECT));
      }
      await page.waitFor(previewReady, "preview", 30000);
      const tag = `${theme}-${width}x${height}`;

      await selectLayer(textId);
      await shot(`${tag}-text-selected`);
      await selectLayer(imageId);
      await shot(`${tag}-image-selected`);

      await page.click(SELECT.exportOpen);
      await page.waitFor(`document.querySelector(${JSON.stringify(SELECT.exportDialog)})`, "export dialog");
      await shot(`${tag}-export-dialog`);
      await closeDialogs();

      await page.click(SELECT.settingsOpen);
      await page.waitFor(`document.querySelector(${JSON.stringify(SELECT.settingsDialog)})`, "settings dialog");
      await shot(`${tag}-settings`);

      await page.click(SELECT.settingsFonts);
      await page.waitFor(`document.querySelector(${JSON.stringify(SELECT.fontManager)})`, "font manager", 15000);
      await closeDialogs();
      await shot(`${tag}-font-manager`);
    }
  }
  assert.equal(written.length, THEMES.length * SIZES.length * 5);
  console.log(JSON.stringify({ check: "uiScreenshots", ok: true, count: written.length, output }));
} finally {
  await browser?.close();
  server.kill();
}
