// Run from studio_update_smoke.py against its disposable workspace and local feed.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, normalize, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { startBrowser } from "../ui/browser-harness.mjs";

const [base, workspace, installed, target, outcome, capture] = process.argv.slice(2);
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
assert.match(basename(dirname(workspace)), /^assemblash-update-/);
assert.equal(resolve(dirname(dirname(workspace))), resolve(tmpdir()));
assert.equal(JSON.parse(readFileSync(join(workspace, "running.json"))).url, base);
const access = await (await fetch(base + "/api/agent-access", { redirect: "error" })).json();
assert.equal(normalize(access.workspace), normalize(workspace));
assert.ok(["restored", "updated"].includes(outcome));
const browser = await startBrowser(base);
const { page } = browser;
const settle = () => page.evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))");
async function active(id) {
  // The tab, image and React layer tree can finish on separate frames.
  // Wait for this project's rows before selecting or checking a layer.
  const { layers } = JSON.parse(readFileSync(join(workspace, "projects", id, "document.json")));
  const ids = layers.map((layer) => layer.id).sort();
  await page.waitFor(`document.querySelector('[data-tab-id="${id}"][aria-selected="true"]') &&
    document.querySelector("#canvas-image")?.naturalWidth > 0 &&
    JSON.stringify([...document.querySelectorAll("#layers .layer[data-id]")].map((row) => row.dataset.id).sort())
      === ${JSON.stringify(JSON.stringify(ids))}`, `active ${id} and layer tree`, 15000);
}
const view = () => page.evaluate(`(() => {
  const box = document.querySelector("#canvas").getBoundingClientRect();
  return {
    active: document.querySelector('[role=tab][aria-selected=true]')?.dataset.tabId,
    tabs: [...document.querySelectorAll("[data-tab-id]")].map(node => node.dataset.tabId),
    zoom: document.querySelector("#zoom-value").textContent,
    x: Math.round(box.x), y: Math.round(box.y),
    selected: document.querySelector(".layer.selected")?.dataset.id,
  };
})()`);

async function open(id) {
  if (!await page.evaluate(`!!document.querySelector('[data-tab-id="${id}"]')`)) {
    await page.click("#project-add");
    await page.waitFor(`document.querySelector('#project-options [data-project-id="${id}"]')`, "project in picker");
    await page.click(`#project-options [data-project-id="${id}"]`);
  } else await page.click(`[data-tab-id="${id}"]`);
  await active(id);
}

async function input(selector, value) {
  await page.waitFor(`document.querySelector(${JSON.stringify(selector)})`, selector);
  await page.evaluate(`(() => {
    const node = document.querySelector(${JSON.stringify(selector)});
    const proto = node.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(node, ${JSON.stringify(value)});
    node.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
}

try {
  await active("example");
  await open("lettering");
  await page.click("#layers .layer[data-id]");
  await page.waitFor(`document.querySelector("#runs-edit:enabled")`, "styled text controls");
  await page.click("#runs-edit");
  await input("textarea[data-run-text]", "Draft");
  await page.click("#templates-toggle");
  await input('input[data-slot="headline"]', "First heading");
  await input("#variant-name", "Draft batch");
  await page.click("#add-variant");
  await input('input[data-slot="headline"]', "Second heading");
  await input("#variant-name", "Next variant");
  await open("other");
  await page.click("#edit-canvas");
  await page.waitFor(`document.querySelector("#canvas-width")?.value === "300"`, "canvas form");
  await page.evaluate(`(() => {
    const input = document.querySelector("#canvas-width");
    input.value = "317";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  await page.waitFor(`!document.querySelector("#canvas-apply").disabled`, "unapplied canvas draft");
  await page.click('[data-tab-id="example"]');
  await active("example");
  await page.click("#layers .layer[data-id]");
  await page.click("#zoom-100");
  await page.waitFor(`document.querySelector(".handle-box") && document.querySelector("#zoom-value").textContent.includes("100")`, "selection at 100%");
  await settle();
  const start = await view();
  const x = start.x + 120, y = start.y + 100;
  await page.send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "middle", buttons: 4, clickCount: 1 });
  await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: x + 65, y: y + 30, button: "middle", buttons: 4 });
  await page.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: x + 65, y: y + 30, button: "middle", buttons: 0, clickCount: 1 });
  await settle();
  const before = await view();
  assert.ok(before.selected);
  assert.notEqual(before.x, start.x);
  await page.click("#settings");
  await page.waitFor(`document.querySelector("#settings-dialog").open`, "Settings");
  await page.click("#settings-updates .mantine-Accordion-control");
  await page.waitFor(`document.querySelector("#update-check-now:enabled")`, "manual update check");
  await page.click("#update-check-now");
  await page.waitFor(`document.querySelector("#update-restart:enabled")`, "available update", 10000);
  assert.equal(await page.evaluate(`document.querySelector("#update-installed").textContent`), installed);
  assert.equal(await page.evaluate(`document.querySelector("#update-available").textContent`), target);
  assert.equal(await page.evaluate(`document.querySelector("#setting-update-check").checked`), false);
  if (capture) {
    await page.evaluate("new Promise(r => setTimeout(() => r(true), 500))");
    await page.evaluate(`document.querySelector("#update-restart").scrollIntoView({block:"center"})`);
    await settle();
    const shot = await page.send("Page.captureScreenshot", { format: "png" });
    writeFileSync(capture, Buffer.from(shot.data, "base64"));
  }

  // A full or disabled storage area must stop the update before shutdown.
  // Studio checks the storage before the download, so the refusal is fast.
  await page.evaluate(`(() => {
    window.beforeRestart = true;
    window.write = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key.startsWith("assemblash-restart-v1")) throw new Error("storage blocked");
      return window.write.call(this, key, value);
    };
  })()`);
  await page.click("#update-restart");
  await page.waitFor(`document.querySelector('#update-note[role="alert"]')?.textContent.includes("preserve")`,
    "refusal when browser storage is blocked", 10000);
  assert.equal(await page.evaluate("window.beforeRestart"), true);
  await page.evaluate("Storage.prototype.setItem = window.write");
  await page.click("#update-restart");
  const message = outcome === "restored" ? `Studio restored version ${installed}` : `Studio updated to version ${target}`;
  await page.waitFor(`(!window.beforeRestart && document.querySelector("#status")?.textContent.includes(${JSON.stringify(message)}))
    || document.querySelector('#update-note[role="alert"]')`, "browser reconnect", 85000);
  const error = await page.evaluate(`document.querySelector('#update-note[role="alert"]')?.textContent ?? ""`);
  assert.equal(error, "");
  await active("example");
  await settle();
  assert.deepEqual(await view(), before);
  assert.equal(await page.evaluate(`sessionStorage.getItem("assemblash-restart-v1")`), null);
  await page.click('[data-tab-id="other"]');
  await active("other");
  await page.click("#edit-canvas");
  // A release before 1.17.4 saved all canvas values. This one does not use them.
  const [major, minor, patch] = installed.split(".").map(Number);
  const older = major < 1 || (major === 1 && (minor < 17 || (minor === 17 && patch < 4)));
  const kept = outcome === "restored" || !older;
  await page.waitFor(`document.querySelector("#canvas-width")?.value === "${kept ? 317 : 300}" && document.querySelector("#canvas-apply").disabled === ${!kept}`,
    kept ? "hidden draft restored" : "hidden draft of an older release dropped");
  await open("lettering");
  await page.waitFor(`document.querySelector("textarea[data-run-text]")?.value === "Draft"`, "unapplied styled text");
  await page.waitFor(`document.querySelector('input[data-slot="headline"]')?.value === "Second heading"
    && document.querySelector("#variant-name")?.value === "Next variant"
    && document.querySelector("#variant-rows")?.textContent.includes("First heading")`, "template drafts and batch");
  await page.click('[data-tab-id="example"]');
  await active("example");
  // Selecting a tab updates the view before the queued workspace write.
  // The next run opens a fresh browser profile against this same workspace.
  const deadline = AbortSignal.timeout(15000);
  for (;;) {
    const saved = await (await fetch(base + "/api/open-tabs", { redirect: "error", signal: deadline })).json();
    if (saved.active === "example" && saved.projects.length === 3) break;
    await delay(25, undefined, { signal: deadline });
  }
} finally {
  await browser.close();
}
