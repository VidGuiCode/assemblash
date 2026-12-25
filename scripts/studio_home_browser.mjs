// Check Studio Home on the release executable, using only a temporary workspace.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, utimesSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, resolve } from "node:path";
import { setTimeout as pause } from "node:timers/promises";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, makeProject, startHomeWorkspace } from "./studio_home_fixture.mjs";

const options = Object.fromEntries(process.argv.slice(2).flatMap((key, index, args) =>
  key.startsWith("--") ? [[key.slice(2), args[index + 1]]] : []));
for (const key of ["binary", "workspace", "output"]) assert.ok(options[key], `Require --${key}`);
const binary = resolve(options.binary);
const workspace = resolve(options.workspace);
const output = resolve(options.output);
mkdirSync(dirname(output), { recursive: true });
const hash = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const directory = (id) => join(workspace, "projects", id);
const source = (id) => join(directory(id), "document.json");
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const result = {
  check: "studioHome", ok: false, binaryVersion: cli(binary, "--version"), binarySha256: hash(binary),
  platform: process.platform, architecture: process.arch, viewport: [1280, 720], projects: 200,
  checks: {},
};

// A DevTools connection can open before Chromium can load a local page.
// Measure browser startup on a separate port with no application resources.
// The first navigation to Assemblash still uses a fresh origin and cache.
async function waitForBrowser(page, base) {
  const server = createServer((_request, reply) => {
    reply.writeHead(200, { "Content-Type": "text/html", "Cache-Control": "no-store", Connection: "close" });
    reply.end('<!doctype html><link rel="icon" href="data:,"><title>Ready</title>');
  });
  try {
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });
    const url = `http://127.0.0.1:${server.address().port}/`;
    assert.notEqual(new URL(url).origin, new URL(base).origin);
    await page.send("Page.navigate", { url });
    await page.waitFor(`location.href === ${JSON.stringify(url)} && document.readyState === "complete" &&
      document.title === "Ready"`, "browser loopback startup", 30000);
  } finally {
    // Chromium can open a second connection without sending a request.
    // Stop accepting connections before closing that speculative socket.
    await new Promise(resolve => {
      server.close(resolve);
      server.closeAllConnections();
    });
  }
}

// Runs before the first application navigation. The time includes the bundle and the
// list. The measurement ends one frame after the controls become usable.
function observeHome() {
  const probe = window.homeProbe = { requests: [], active: 0, maximum: 0, times: [], delayed: false };
  probe.tasks = [];
  probe.writes = [];
  if (PerformanceObserver.supportedEntryTypes.includes("longtask")) {
    new PerformanceObserver((batch) => {
      for (const { startTime, duration } of batch.getEntries()) probe.tasks.push({ startTime, duration });
    }).observe({ type: "longtask" });
  }
  const visible = (element) => {
    const viewport = document.querySelector(".studio-home").getBoundingClientRect();
    const box = element.getBoundingClientRect();
    return box.bottom > viewport.top && box.top < viewport.bottom && box.width > 0 && box.height > 0;
  };
  probe.visible = () => [...document.querySelectorAll("[data-home-project]")]
    .filter((card) => visible(card.querySelector("img"))).map((card) => card.dataset.homeProject);
  const measure = (from) => {
    const frame = () => {
      const field = document.querySelector("#home-search");
      const button = document.querySelector(".home-open");
      if (field && !field.disabled && visible(field) && button && !button.disabled && visible(button)
        && button.querySelector("strong")?.textContent && document.querySelector('.home-gallery[aria-busy="false"]')) {
        if (from === 0) probe.firstFrame = performance.now();
        requestAnimationFrame(() => probe.times.push(performance.now() - from));
      } else {
        requestAnimationFrame(frame);
      }
    };
    requestAnimationFrame(frame);
  };
  measure(0);
  document.addEventListener("click", (event) => {
    if (event.target.closest("#home-logo, #home-button") && probe.times.length === 1) measure(performance.now());
  }, true);
  const fetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    if (init?.method && init.method !== "GET") probe.writes.push(`${init.method} ${url.pathname}`);
    // The list of the gallery is slow. The list of the picker has no query, and it must arrive first.
    if (probe.slowLists && url.pathname === "/api/projects" && (probe.cleared || url.searchParams.has("query"))) {
      await new Promise((go) => probe.slowLists.push(go));
    }
    if (!url.pathname.endsWith("/thumbnail.png") || url.searchParams.get("view") === "tab") return fetch(input, init);
    const id = decodeURIComponent(url.pathname.split("/").at(-2));
    const card = document.querySelector(`[data-home-project="${CSS.escape(id)}"]`);
    probe.requests.push({ id, gallery: url.searchParams.get("view") === "gallery", visible: !!card && visible(card.querySelector("img")) });
    probe.maximum = Math.max(probe.maximum, ++probe.active);
    try {
      if (probe.delayed) {
        // The only way to finish this request is to leave the card or Home.
        await new Promise((_, reject) => {
          const abort = () => reject(new DOMException("cancelled", "AbortError"));
          if (init?.signal?.aborted) abort();
          else init?.signal?.addEventListener("abort", abort, { once: true });
        });
      }
      const response = await fetch(input, init);
      if (probe.hold === id) {
        await new Promise(resolve => {
          probe.release = () => { probe.hold = null; resolve(); };
          init?.signal?.addEventListener("abort", probe.release, { once: true });
        });
      }
      return response;
    } finally {
      probe.active--;
    }
  };
}

async function until(probe, message) {
  const end = Date.now() + 15000;
  while (Date.now() < end) {
    if (await probe()) return;
    await pause(40);
  }
  throw new Error(`Timed out waiting for ${message}`);
}

const { ids, base, startupMs, close } = await startHomeWorkspace(binary, workspace, 200);
let browser;
try {
  result.serverStartupMs = startupMs;
  const tabs = async () => (await fetch(`${base}/api/open-tabs`)).json();
  const locks = () => ids.filter((id) => existsSync(join(directory(id), ".assemblash-lock")));
  const originals = ids.map((id) => hash(source(id)));
  const launch = performance.now();
  browser = await startBrowser(base, 1280, 720, async (page) => {
    await waitForBrowser(page, base);
    result.browserStartupMs = performance.now() - launch;
    await page.send("Page.addScriptToEvaluateOnNewDocument", { source: `(${observeHome.toString()})()` });
  });
  assert.ok(browser, "Home requires Chrome or Chromium");
  const { page } = browser;
  result.browser = (await page.send("Browser.getVersion")).product;
  const screenshot = async (name) => {
    const shot = await page.send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(dirname(output), `${name}.png`), Buffer.from(shot.data, "base64"));
  };
  const card = (id) => `[data-home-project="${id}"]`;
  const input = async (selector, value) => {
    // The modal root can report open before the portal mounts its fields.
    await page.waitFor(`(() => {
      const field = document.querySelector(${JSON.stringify(selector)});
      return field instanceof HTMLInputElement && !field.disabled && field.getClientRects().length > 0;
    })()`, `editable ${selector}`);
    await page.evaluate(`(() => {
      const field = document.querySelector(${JSON.stringify(selector)});
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      set.call(field, ${JSON.stringify(value)});
      field.dispatchEvent(new Event("input", { bubbles: true }));
    })()`);
  };
  const opened = async (id) => {
    await page.waitFor(`document.querySelector('[data-tab-id="${id}"][aria-selected="true"]') &&
      !document.querySelector("#canvas").hidden && document.querySelector("#canvas-empty").hidden`, `open ${id}`, 15000);
  };
  const home = async () => {
    await page.click("#home-logo");
    await page.waitFor(`document.querySelector('.home-gallery[aria-busy="false"]')`, "return to Home", 15000);
  };
  const readyImages = `homeProbe.active === 0 && homeProbe.visible().length > 0 && homeProbe.visible().every(id =>
    document.querySelector('[data-home-project="' + id + '"] img').naturalWidth > 0)`;
  await page.waitFor(`homeProbe.times.length === 1 && (${readyImages})`, "painted gallery and visible previews", 20000);
  result.cold = await page.evaluate(`({
    usableMs: homeProbe.times[0], visible: homeProbe.visible(), requests: homeProbe.requests,
    concurrency: homeProbe.maximum, cards: document.querySelectorAll("[data-home-project]").length,
    pickerRows: document.querySelectorAll("#project-options [role=option]").length,
    timings: {
      documentBytes: performance.getEntriesByType("navigation")[0].transferSize,
      requestStart: performance.getEntriesByType("navigation")[0].requestStart,
      responseStart: performance.getEntriesByType("navigation")[0].responseStart,
      responseEnd: performance.getEntriesByType("navigation")[0].responseEnd,
      preloads: [...document.querySelectorAll('link[rel="modulepreload"]')].map(link => new URL(link.href).pathname),
      resources: performance.getEntriesByType("resource")
        .filter(r => r.name.endsWith(".js") || r.name.endsWith(".css") || new URL(r.name).pathname === "/api/projects")
        .map(r => ({ path: new URL(r.name).pathname, start: r.startTime, end: r.responseEnd,
          initiator: r.initiatorType, transferred: r.transferSize })),
      longTasks: homeProbe.tasks, firstFrame: homeProbe.firstFrame
    }
  })`);
  result.cold.locks = locks();
  result.cold.tabs = await tabs();
  await screenshot("home-200");
  const { documentBytes, resources, preloads } = result.cold.timings;
  assert.ok(documentBytes > 0, "Home must load a fresh document");
  assert.ok(preloads.length > 0, "the editor must preload the startup modules");
  for (const path of preloads) {
    const matches = resources.filter(r => r.path === path);
    assert.equal(matches.length, 1, `load ${path} exactly once`);
    assert.ok(matches[0].transferred > 0, `load ${path} from the server on this navigation`);
  }
  assert.equal(result.cold.cards, 200);
  assert.equal(result.cold.pickerRows, 0);
  assert.deepEqual(result.cold.locks, []);
  assert.deepEqual(result.cold.tabs, { projects: [], active: null });
  assert.deepEqual(ids.map((id) => hash(source(id))), originals);
  assert.ok(result.cold.requests.every((r) => r.visible && r.gallery));
  assert.deepEqual(result.cold.requests.map((r) => r.id).sort(), result.cold.visible.slice().sort());
  assert.ok(result.cold.concurrency <= 2);
  result.checks.readOnly = true;

  const pointer = await page.evaluate(`(() => {
    const box = document.querySelector('${card(ids[0])} .home-preview').getBoundingClientRect();
    return { x: box.left + 20, y: box.top + 20 };
  })()`);
  await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...pointer });
  await page.waitFor(`document.querySelectorAll('${card(ids[0])} [data-home-quick]').length === 4`, "card shortcuts");
  await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
  await page.waitFor(`!document.querySelector("[data-home-quick]")`, "hidden shortcuts");

  // Activate the lazy menu from the keyboard. Escape must return focus
  // to the same card after the trigger becomes a Mantine menu target.
  await page.evaluate(`document.querySelector('${card(ids[0])} .home-menu').focus()`);
  await page.key("ArrowDown");
  await page.waitFor(`document.querySelector('[data-home-action="open"]')?.getClientRects().length > 0 &&
    document.activeElement.closest('[data-menu-dropdown]')`, "keyboard actions");
  await page.key("Escape");
  await page.waitFor(`!document.querySelector('[data-home-action="open"]') &&
    document.activeElement.matches('${card(ids[0])} .home-menu')`, "focus after Escape");
  result.checks.keyboardMenu = true;

  await page.click(`${card(ids[0])} .home-open`);
  await opened(ids[0]);
  await home();
  await page.waitFor(`homeProbe.times.length === 2 && (${readyImages})`, "return timing", 15000);
  result.return = await page.evaluate(`({ usableMs: homeProbe.times[1], requests: homeProbe.requests.length })`);
  result.return.requests -= result.cold.requests.length;
  assert.deepEqual(locks(), [ids[0]]);
  await page.evaluate(`homeProbe.delayed = true; document.querySelector(".studio-home").scrollTop = 1e7`);
  await page.waitFor(`homeProbe.active > 0 && homeProbe.visible().includes("project-199")`, "last visible cards");
  await input("#home-search", "project-199");
  await page.waitFor(`document.querySelectorAll("[data-home-project]").length === 1 &&
    document.querySelector('${card(ids[199])}') && homeProbe.active > 0`, "search during an image request");
  await page.click(`${card(ids[199])} .home-open`);
  await opened(ids[199]);
  await page.waitFor("homeProbe.active === 0", "pending thumbnail cancellation");
  assert.ok(await page.evaluate("homeProbe.maximum <= 2"));
  await page.evaluate("homeProbe.delayed = false");
  result.checks.delayedImages = true;

  // Make a saved tab fall beyond the first page. The next reload must
  // restore it even though the picker does not have a row for it yet.
  const extra = makeProject(workspace, 200);
  const old = source(ids[199]);
  utimesSync(old, 1700000000, 1700000000);
  const expected = { projects: [ids[0], ids[199]], active: ids[199] };
  await until(async () => JSON.stringify(await tabs()) === JSON.stringify(expected), "saved tab order");
  await home();
  assert.deepEqual(await tabs(), expected);
  await page.reload();
  await opened(ids[199]);
  assert.deepEqual(await page.evaluate(`[...document.querySelectorAll("[data-tab-id]")].map(tab => tab.dataset.tabId)`), expected.projects);
  assert.equal(await page.evaluate("homeProbe.requests.length"), 0, "a restored project starts no gallery requests");
  await home();
  await page.waitFor(`document.querySelector('#home-more') && document.querySelector('${card(extra)}')`, "page limit");
  await page.click("#home-more");
  await page.waitFor(`document.querySelectorAll("[data-home-project]").length === 201`, "the last project");
  result.checks.restoreAndExpand = true;

  mkdirSync(directory("unreadable"));
  writeFileSync(source("unreadable"), "{broken");
  await page.click("#home-templates");
  await page.waitFor(`document.querySelectorAll("[data-home-project]").length === 10 &&
    document.querySelector('[data-home-unreadable="unreadable"] small')?.textContent.length > 0`, "template and unreadable cards");
  assert.equal(await page.evaluate(`!!document.querySelector("[data-home-unreadable] :is(button,img)")`), false);
  await page.evaluate(`(() => {
    const sort = document.querySelector("#home-sort");
    sort.value = "name";
    sort.dispatchEvent(new Event("change", { bubbles: true }));
  })()`);
  await page.waitFor(`document.querySelector('.home-gallery[aria-busy="false"]') && document.querySelector("#home-sort").value === "name"`, "name order");
  assert.deepEqual(await page.evaluate(`JSON.parse(localStorage.getItem("assemblash-home-v1"))`), { sort: "name", templatesOnly: true });
  const original = hash(source(ids[2]));
  const name = async (value) => {
    await page.waitFor(`document.querySelector('#name-dialog[data-state="open"]')`, "project name prompt");
    await input("#name-dialog-input", value);
    await page.click("#name-dialog-confirm");
  };
  await page.click(`${card(ids[2])} .home-use-template`);
  await name("new-copy");
  await opened("new-copy");
  const copy = read(source("new-copy"));
  assert.equal(copy.version, 0);
  assert.equal(copy.name, "new-copy", "a copy has the name that the person typed");
  assert.notEqual(copy.id, read(source(ids[2])).id);
  assert.equal(copy.slots[0].layer, copy.layers[0].id);
  assert.notEqual(copy.slots[0].layer, read(source(ids[2])).slots[0].layer);
  assert.equal(original, hash(source(ids[2])));
  result.checks.template = true;
  await home();
  await page.click("#home-templates");
  await input("#home-search", "new-copy");
  await page.waitFor(`document.querySelectorAll("[data-home-project]").length === 1 && document.querySelector('${card("new-copy")}')`, "the template copy");
  const action = async (id, command) => {
    await page.click(`${card(id)} .home-menu`);
    const item = `[data-home-action="${command}"]`;
    await page.waitFor(`document.querySelector('${item}')?.getClientRects().length > 0`, `${command} in menu`);
    await page.click(item);
    await page.waitFor(`!document.querySelector('${item}')`, "menu closed");
  };
  await action("new-copy", "rename");
  await name("new-renamed");
  await until(() => existsSync(source("new-renamed")), "renamed copy on disk");
  await until(async () => (await tabs()).active === "new-renamed", "renamed active id");
  await input("#home-search", "new-renamed");
  await page.waitFor(`document.querySelector('${card("new-renamed")}')`, "renamed card");
  await action("new-renamed", "export");
  await opened("new-renamed");
  await page.waitFor(`document.querySelector('#export-dialog[data-state="open"]')`, "export dialog for the copy");
  await page.key("Escape");
  await page.waitFor(`!document.querySelector('#export-dialog[data-state="open"]')`, "closed export dialog");
  await page.evaluate(`homeProbe.hold = "new-renamed"`);
  await home();
  await page.waitFor(`typeof homeProbe.release === "function"`, "a preview in progress before delete");
  await page.evaluate(`window.confirm = (question) => { window.question = question; return false; }`);
  await action("new-renamed", "delete");
  assert.match(await page.evaluate("window.question"), /new-renamed/);
  assert.ok(existsSync(source("new-renamed")));
  await page.evaluate(`window.confirm = () => true`);
  await action("new-renamed", "delete");
  const deletions = `homeProbe.writes.filter(path => path === "DELETE /api/projects/new-renamed").length`;
  assert.equal(await page.evaluate(deletions), 0, "delete must wait for the pending read");
  const beforeDelete = await page.evaluate(`homeProbe.requests.filter(r => r.id === "new-renamed").length`);
  // The list loads slowly after the delete. The button to clear the search
  // stays during that time: a press on it is never lost.
  await page.evaluate(`(() => {
    homeProbe.slowLists = [];
    const look = () => {
      const button = document.querySelector("#home-clear");
      if (button) homeProbe.clearCame = true;
      else if (homeProbe.clearCame && !homeProbe.cleared) homeProbe.clearWent = true;
      if (document.querySelector(".home-content[data-first-use]")) homeProbe.firstUse = true;
    };
    homeProbe.look = new MutationObserver(look);
    homeProbe.look.observe(document.querySelector(".studio-home"), { subtree: true, childList: true, attributes: true });
  })()`);
  await page.evaluate("homeProbe.release()");
  await until(() => !existsSync(directory("new-renamed")), "delete after confirmation");
  assert.equal(await page.evaluate(deletions), 1);
  await page.waitFor("homeProbe.slowLists.length", "the list that loads after the delete");
  await pause(300);
  assert.equal(await page.evaluate(`Boolean(document.querySelector("#home-clear")) && !homeProbe.clearWent`), true,
    "the button to clear the search went away while the list loads");
  await page.evaluate("homeProbe.cleared = true");
  await page.click("#home-clear");
  await pause(300);
  await page.evaluate(`homeProbe.slowLists.splice(0).forEach((go) => go()); homeProbe.slowLists = null`);
  await page.waitFor(`document.querySelector('${card(ids[2])}')`, "reset filter");
  assert.equal(await page.evaluate(`homeProbe.look.disconnect(), document.querySelector("#home-search").value + String(homeProbe.firstUse)`), "undefined",
    "one press clears the search, and the first-use page never shows");
  assert.equal(hash(source(ids[2])), original);
  assert.equal(await page.evaluate(`homeProbe.requests.filter(r => r.id === "new-renamed").length`), beforeDelete,
    "deleting a card must not restart its preview");
  result.checks.renameExportDelete = true;

  await page.click('[data-preset="square"]');
  await page.waitFor(`document.querySelector('#new-project-dialog[data-state="open"]')`, "cancel a new project");
  await input("#new-project-name", "cancelled");
  await page.click("#new-project-cancel");
  await page.waitFor(`!document.querySelector('#new-project-dialog[data-state="open"]')`, "closed without creation");
  assert.ok(!existsSync(directory("cancelled")));

  for (const [preset, w, h] of [["square", 1080, 1080], ["slide", 1920, 1080], ["a4", 2480, 3508],
    ["poster", 1200, 1800], ["custom", 777, 444]]) {
    await page.click(`[data-preset="${preset}"]`);
    await page.waitFor(`document.querySelector('#new-project-dialog[data-state="open"]')`, `${preset} creation dialog`);
    const id = `created-${preset}`;
    await input("#new-project-name", id);
    if (preset === "custom") {
      await input("#new-project-width", String(w));
      await input("#new-project-height", String(h));
    }
    await page.click("#create-project-confirm");
    await opened(id);
    const reference = join(workspace, `reference-${preset}`);
    cli(binary, "new", reference, "--width", String(w), "--height", String(h), "--background", "#ffffff");
    assert.deepEqual(read(source(id)).canvas, read(join(reference, "document.json")).canvas);
    await home();
  }
  result.checks.presets = true;
  assert.equal(await page.evaluate(`homeProbe.writes.filter(path => path === "POST /api/projects").length`), 5);

  // The maximum is 64 project tabs. Never create a project that the UI
  // already knows it cannot open.
  await until(async () => (await tabs()).active === "created-custom", "the last new project to be saved");
  const full = { projects: ids.slice(0, 64), active: ids[0] };
  const saved = await fetch(`${base}/api/open-tabs`, {
    method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(full),
  });
  assert.ok(saved.ok);
  await page.reload();
  await opened(ids[0]);
  assert.equal(await page.evaluate(`document.querySelectorAll("[data-tab-id]").length`), 64);
  await home();
  await page.click('[data-preset="slide"]');
  await page.waitFor(`document.querySelector('#new-project-dialog[data-state="open"]')`, "full tab strip");
  await input("#new-project-name", "too-many");
  await page.click("#create-project-confirm");
  await page.waitFor(`document.querySelector("#status").textContent.includes("64 projects")`, "tab limit refusal");
  assert.ok(!existsSync(directory("too-many")));
  assert.equal(await page.evaluate(`homeProbe.writes.includes("POST /api/projects")`), false);
  assert.deepEqual(await tabs(), full);
  result.checks.tabLimit = true;
  assert.ok(result.cold.usableMs < 1000 && result.return.usableMs < 1000,
    `Home needs ${result.cold.usableMs} ms on first load and ${result.return.usableMs} ms on return`);
  result.checks.performance = true;
  result.ok = true;
} catch (error) {
  result.error = String(error);
  if (browser) {
    const failure = await browser.page.send("Page.captureScreenshot", { format: "png" }).catch(() => null);
    if (failure) writeFileSync(join(dirname(output), "home-failure.png"), Buffer.from(failure.data, "base64"));
  }
  throw error;
} finally {
  writeFileSync(output, JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result));
  try { await browser?.close(); } finally { await close(); }
}
