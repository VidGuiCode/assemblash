// Capture the review screenshot set of the reference interface.
// Capture the editor, keyboard controls and Home. Use three sizes and two themes.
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
import { startHomeWorkspace } from "./studio_home_fixture.mjs";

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

  async function shot(name, surface = page) {
    // Let transitions and the settled preview finish.
    await pause(450);
    const image = await surface.send("Page.captureScreenshot", { format: "png", fromSurface: true });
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
      await page.evaluate(`(() => {
        localStorage.setItem("mantine-color-scheme-value", ${JSON.stringify(theme)});
        for (const key of Object.keys(localStorage)) if (key.startsWith("assemblash-layout-")) localStorage.removeItem(key);
        window.beforeReload = true;
      })()`);
      await page.send("Page.navigate", { url: base });
      await page.waitFor(`!window.beforeReload && ${ready}`, "editor startup", 30000);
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
      await page.waitFor(`document.querySelector('[data-tab-thumbnail="${PROJECT}"]')?.naturalWidth > 0`, "tab image", 15000);
      await shot(`${tag}-text-selected`);
      await page.key("k", { ctrlKey: true });
      await page.waitFor(`document.activeElement?.id === "command-search"`, "command search");
      await shot(`${tag}-commands`);
      await page.key("Escape");
      await page.waitFor(`!document.querySelector("#command-search")`, "close command search");
      await page.evaluate(`document.querySelector("#canvas").focus()`);
      await page.key("?", { shiftKey: true });
      await page.waitFor(`document.querySelector("#shortcut-list")`, "keyboard shortcuts");
      await shot(`${tag}-shortcuts`);
      await page.key("Escape");
      await page.waitFor(`!document.querySelector("#shortcut-list")`, "close keyboard shortcuts");
      if (width > 900) {
        await page.click("#properties-tab");
        await page.evaluate(`(() => {
          const section = document.querySelector('[data-picker="blend"]').closest(".dock-section-host");
          const control = section.querySelector(".dock-section-control");
          if (control.getAttribute("aria-expanded") !== "true") control.click();
        })()`);
        await page.waitFor(`document.querySelector('[data-picker="blend"]').getClientRects().length`, "expanded Appearance");
        await pause(250);
        await page.evaluate(`document.querySelector('[data-picker="blend"]').scrollIntoView({block:"center"})`);
        await page.click('[data-picker="blend"]');
        await page.waitFor(`document.querySelector('[data-choice="multiply"]')?.getBoundingClientRect().top > 0`, "blend mode samples");
        await shot(`${tag}-appearance`);
        await page.key("Escape");
        await page.waitFor(`!document.querySelector('[data-choice="multiply"]')`, "close appearance samples");
        await page.click("#history-tab");
        await shot(`${tag}-history`);
        await page.click("#layers-tab");
      }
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
  assert.equal(written.length, 50);
  await browser.close();
  browser = null;

  // Home uses separate workspaces so that saved tabs, the installed fonts
  // and a previous search cannot change the first-use state.
  for (const [state, count] of [["empty", 0], ["populated", 9]]) {
    const home = await startHomeWorkspace(binary, join(workspace, `home-${state}`), count, uiDir);
    let session;
    try {
      session = await startBrowser(home.base);
      assert.ok(session, "Chrome or Chromium is required");
      const surface = session.page;
      for (const locale of ["en", "fr", "de"]) {
        for (const theme of THEMES) {
          await surface.evaluate(`(() => {
            localStorage.setItem("assemblash.language", "${locale}");
            localStorage.setItem("mantine-color-scheme-value", "${theme}");
            window.beforeReload = true;
          })()`);
          await surface.send("Page.reload");
          await surface.waitFor(`!window.beforeReload && document.readyState === "complete" &&
            document.documentElement.lang === "${locale}" &&
            document.documentElement.dataset.mantineColorScheme === "${theme}" &&
            document.querySelector('.home-gallery[aria-busy="false"]') &&
            document.querySelectorAll("[data-home-project]").length === ${count} &&
            !!document.querySelector("[data-first-use]") === ${count === 0} &&
            document.querySelector("#home-fonts")?.textContent === "0" &&
            document.querySelector("#home-agents")?.textContent === "0" &&
            document.querySelector("#home-install-default") &&
            document.querySelector(".home-font-actions small")?.textContent &&
            document.querySelector("#agents-dialog")?.dataset.state !== "open"`,
          `${locale} ${theme} ${state} Home`, 30000);
          for (const [width, height] of SIZES) {
            const tag = `${theme}-${width}x${height}-home-${state}-${locale}`;
            await surface.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
            await surface.evaluate(`(async () => {
              document.querySelector(".studio-home").scrollTop = 0;
              await document.fonts.ready;
              await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            })()`);
            await surface.waitFor(`(() => {
              const view = document.querySelector(".studio-home").getBoundingClientRect();
              return [...document.querySelectorAll(".home-preview img")].every(image => {
                const box = image.getBoundingClientRect();
                return box.bottom <= view.top || box.top >= view.bottom || image.naturalWidth > 0;
              });
            })()`, `visible images for ${tag}`, 15000);
            const clipped = await surface.evaluate(`[...document.querySelectorAll(
              ".studio-home, .home-preset, .home-workspace .mantine-Button-label, .home-toolbar button, .home-meta"
            )].filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.id || node.className)`);
            assert.deepEqual(clipped, [], `controls overflow in ${tag}`);
            await shot(tag, surface);
          }
        }
      }
    } finally {
      try { await session?.close(); } finally { await home.close(); }
    }
  }
  assert.equal(written.length, 86);
  console.log(JSON.stringify({ check: "uiScreenshots", ok: true, count: written.length, output }));
} finally {
  await browser?.close();
  server.kill();
}
