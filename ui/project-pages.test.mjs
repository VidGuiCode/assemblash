// Browser journeys for the pages of one project, against a small page server
// that can hold back or refuse the document of one page.
//
// The rule they check: the page on the screen, the page the controls name and
// the page an edit goes to are always the same page.
import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startBrowser } from "./browser-harness.mjs";

const dist = join(dirname(fileURLToPath(import.meta.url)), "dist");
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M/wHwAF/gL+Xj4aAAAAAElFTkSuQmCC",
  "base64",
);
const ONE = "doc_ONE";
const TWO = "doc_TWO";
const JOURNEY_MS = 120000;

function textLayer(id, text) {
  return {
    id, name: text, type: "text", text, fontFamily: "Noto Sans", fontSize: 40, lineHeight: 1.2, color: "#101820",
    align: "left", transform: { x: 100, y: 100, width: 300, height: 100, rotation: 0 }, opacity: 1, visible: true,
    locked: false, protected: false, readOnly: false, effects: [],
  };
}

function pageDocument(id, width, layers = []) {
  return {
    schemaVersion: 1, id, version: 1, name: id === ONE ? "Deck" : undefined,
    canvas: { width, height: 700, background: "#ffffff" }, assets: [], layers, presets: [], slots: [],
  };
}

/** A project with pages, as the engine answers it, and one project without. */
async function startPageServer() {
  let pages;
  let done;
  let undone;
  let rootHistory;
  const writes = [];
  const held = new Map();
  const failing = new Set();
  const asked = [];
  const plain = pageDocument("doc_PLAIN", 640);
  const reset = () => {
    pages = [pageDocument(ONE, 1000, [textLayer("layer_one", "One")]), pageDocument(TWO, 800, [textLayer("layer_two", "Two")])];
    done = [];
    undone = [];
    rootHistory = { position: 0, head: 0 };
    writes.length = 0;
    asked.length = 0;
    failing.clear();
    for (const release of held.values()) release.open();
    held.clear();
  };
  reset();

  const revisionOf = (page) => `r-${createHash("sha256").update(JSON.stringify(page)).digest("hex").slice(0, 12)}`;
  // Each step has a name, and keeps it over undo and redo.
  let named = 0;
  const did = (entry) => { done.push({ ...entry, name: `tx_${++named}` }); return `tx_${named}`; };
  const nameOf = (entry) => entry ? { transaction: entry.name, ...(entry.id ? { pageId: entry.id } : {}), actor: { kind: "human", detail: "reference UI" } } : null;
  const steps = () => ({ undoStep: nameOf(done.at(-1)), redoStep: nameOf(undone.at(-1)) });

  const layerPage = (id) => pages.find((page) => page.layers.some((layer) => layer.id === id));
  /** The page rule of the engine: the page named, else the page of the layers, else the root page. */
  function targetOf(pageId, commands) {
    const named = commands.flatMap((command) => command.ids ?? (command.id ? [command.id] : []));
    const page = pageId ? pages.find((one) => one.id === pageId) : named.map(layerPage).find(Boolean) ?? pages[0];
    if (!page) return { refusal: [404, "noSuchPage", `no page ${pageId}`] };
    if (named.some((id) => layerPage(id) && layerPage(id) !== page)) {
      return { refusal: [422, "layerOnOtherPage", "the layer is on another page"] };
    }
    return { page };
  }
  function apply(page, command, created) {
    const layer = page.layers.find((one) => one.id === command.id);
    if (command.op === "updateCanvas") {
      for (const key of ["width", "height", "background", "backgroundImage", "margins", "bleed"]) {
        if (Object.hasOwn(command, key)) page.canvas[key] = command[key];
      }
    } else if (command.op === "create") {
      const { op, position, ...rest } = command;
      const id = `layer_made_${writes.length}_${created.length}`;
      page.layers.push({ ...textLayer(id, id), ...rest });
      created.push(id);
    } else if (command.op === "move" && layer) {
      layer.transform.x += command.dx;
      layer.transform.y += command.dy;
    } else if (command.op === "update" && layer) {
      const { op, id, ...rest } = command;
      Object.assign(layer, rest);
    }
  }
  /** The answer to a step of the page list names the root page and its version, as the engine does. */
  function step(from, to, side) {
    const entry = from.pop();
    if (entry.pages) {
      to.push({ pages: structuredClone(pages), name: entry.name });
      pages = entry.pages;
      return { version: pages[0].version, dryRun: false, pageId: ONE };
    }
    const index = pages.findIndex((page) => page.id === entry.id);
    to.push({ id: entry.id, document: structuredClone(pages[index]), name: entry.name });
    pages[index] = entry.document;
    if (entry.id === ONE) rootHistory.position += side;
    return { version: entry.document.version, dryRun: false, pageId: entry.id };
  }

  function changeList(change) {
    const transaction = did({ pages: structuredClone(pages) });
    undone.length = 0;
    const index = pages.findIndex((page) => page.id === change.pageId);
    const made = [];
    if (change.action === "insert") {
      made.push(`doc_NEW_${pages.length}`);
      pages.splice(change.at, 0, pageDocument(made[0], 600));
    } else if (change.action === "removeUnchanged") pages.splice(index, 1);
    else if (change.action === "move") pages.splice(change.to, 0, ...pages.splice(index, 1));
    return { dryRun: false, transaction, pageIds: made, pages: pages.map((page) => page.id) };
  }

  /** The answers after an update of Studio, with the deck as the open project. */
  let restarted = null;
  const server = createServer((request, response) => {
    const url = new URL(request.url, "http://localhost");
    const send = (status, body) => {
      if (response.destroyed) return;
      response.writeHead(status, { "content-type": "application/json" });
      response.end(JSON.stringify(body));
    };
    const refuse = ([status, code, message]) => send(status, { error: { code, message } });
    const [root, collection, project, route] = url.pathname.split("/").filter(Boolean);
    const body = (run) => {
      const parts = [];
      request.on("data", (part) => parts.push(part));
      request.on("end", () => run(Buffer.concat(parts)));
    };
    const get = request.method === "GET";
    if (root === "api") {
      if (collection === "version") return send(200, { name: "assemblash", version: "1.17.7", schemaVersion: 1, canShutdown: false });
      if (collection === "fonts" && project === "catalogue") return send(200, { packs: { default: [], display: [], mono: [], text: [] }, families: [] });
      if (collection === "fonts") {
        return send(200, { families: ["Noto Sans"], faces: [{ family: "Noto Sans", style: "normal", weight: 400, file: "a.ttf", hash: "sha256:a", faceIndex: 0 }] });
      }
      if (collection === "open-tabs" && !get) return body((raw) => send(200, JSON.parse(raw)));
      if (collection === "open-tabs") return send(200, restarted ? { projects: ["deck"], active: "deck" } : { projects: [], active: null });
      if (collection === "agent-access" && restarted) return send(200, restarted.access);
      if (collection === "update-status" && restarted) return send(200, restarted.status);
      if (collection === "agent-sessions") return send(200, { count: 0 });
      if (collection === "update-status") return send(200, { current: "ui-test", newer: false, consent: "off" });
      if (collection !== "projects") return send(404, { error: { code: "notFound", message: url.pathname } });
      const summaries = [["deck", pages[0]], ["plain", plain]].map(([id, doc]) => ({
        id, name: id, documentId: doc.id, version: doc.version, layers: doc.layers.length,
        width: doc.canvas.width, height: doc.canvas.height, modifiedMs: 1, isTemplate: false,
      }));
      if (!project) return send(200, { projects: summaries, unreadable: [] });
      if (!route) return send(200, summaries.find((one) => one.id === project));
      if (route === "preview.png" || route === "thumbnail.png") {
        response.writeHead(200, { "content-type": "image/png" });
        return response.end(png);
      }
      if (route === "presets") return send(200, { presets: [] });
      if (route === "slots") return send(200, { isTemplate: false, slots: [] });
      if (route === "text-layout") return send(200, { lineCount: 1, height: 60 });
      if (route === "close") return send(200, { closed: true });
      if (project === "plain") {
        if (route === "document") return send(200, plain);
        if (route === "history") return send(200, { position: 0, head: 0, entries: [] });
        if (route === "pages") {
          return send(200, { root: plain.id, pages: [{ pageId: plain.id, width: 640, height: 700, version: 1, layers: 0, revision: revisionOf(plain) }], canUndo: false, canRedo: false, undoStep: null, redoStep: null, allSteps: [] });
        }
      }
      if (route === "history") return send(200, { ...rootHistory, entries: [] });
      if (route === "pages" && !get) return body((raw) => send(200, changeList(JSON.parse(raw))));
      if (route === "pages") {
        return send(200, {
          root: ONE,
          pages: pages.map((page) => ({ pageId: page.id, width: page.canvas.width, height: page.canvas.height, version: page.version, revision: revisionOf(page), layers: page.layers.length })),
          canUndo: done.length > 0, canRedo: undone.length > 0, ...steps(),
          ...(url.searchParams.has("allSteps") ? { allSteps: [...done, ...undone].map((step) => step.name) } : {}),
        });
      }
      if (route === "document") {
        const id = url.searchParams.get("pageId") ?? ONE;
        asked.push(id);
        if (failing.has(id)) return send(500, { error: { code: "io", message: "the page file cannot be read" } });
        const answer = () => {
          const page = pages.find((page) => page.id === id);
          if (page) response.setHeader("x-assemblash-revision", revisionOf(page));
          send(200, page);
        };
        const gate = held.get(id);
        if (gate) return void gate.promise.then(answer);
        return answer();
      }
      if (route === "undo" || route === "redo") {
        return body((raw) => {
          const from = route === "undo" ? done : undone;
          if (JSON.parse(raw).expectedTransaction !== from.at(-1)?.name) return refuse([409, "historyStepChanged", "another step is next"]);
          if (!from.length) return refuse([409, "nothingToUndo", "no step"]);
          const answer = step(from, route === "undo" ? undone : done, route === "undo" ? -1 : 1);
          return send(200, { ...answer, ...steps(), revision: revisionOf(pages.find((page) => page.id === answer.pageId)) });
        });
      }
      if (route === "assets") {
        return body(() => {
          const target = targetOf(url.searchParams.get("pageId"), []);
          if (target.refusal) return refuse(target.refusal);
          const asset = { id: "asset_one", path: "asset_one.png", hash: "sha256:one", mediaType: "image/png", width: 80, height: 40 };
          const previousRevision = revisionOf(target.page);
          // An import changes the revision of the page, and not its version.
          target.page.assets.push(asset);
          writes.push({ route, page: target.page.id });
          return send(201, { asset, version: target.page.version, previousRevision, revision: revisionOf(target.page) });
        });
      }
      if (route === "operations" || route === "operation-batches") {
        return body((raw) => {
          const message = JSON.parse(raw);
          const commands = message.commands ?? [message.operation];
          const target = targetOf(message.pageId, commands);
          if (target.refusal) return refuse(target.refusal);
          const { page } = target;
          if (message.expectedVersion !== page.version) return refuse([409, "versionConflict", "the page changed"]);
          const transaction = did({ id: page.id, document: structuredClone(page) });
          undone.length = 0;
          const created = [];
          for (const command of commands) apply(page, command, created);
          page.version += 1;
          if (page.id === ONE) rootHistory = { position: rootHistory.position + 1, head: rootHistory.position + 1 };
          writes.push({ route, page: page.id, commands });
          return send(200, { version: page.version, dryRun: false, revision: revisionOf(page), transaction, transactionId: transaction, created, pageId: page.id, document: page });
        });
      }
      return send(404, { error: { code: "notFound", message: url.pathname } });
    }
    const file = resolve(dist, url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname.slice(1)));
    const inside = relative(dist, file);
    if (inside.startsWith("..") || isAbsolute(inside) || !existsSync(file) || !statSync(file).isFile()) return send(404, {});
    const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
    response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    response.end(readFileSync(file));
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    writes,
    reset,
    page: (id) => structuredClone(pages.find((page) => page.id === id)),
    /** Another client changes the canvas of a page. Studio learns it from its next poll. */
    change(id, canvas) {
      const page = pages.find((one) => one.id === id);
      Object.assign(page.canvas, canvas);
      page.version += 1;
    },
    restarted(answers) { restarted = answers; },
    /** Keeps the document of a page back until the returned function runs. */
    hold(id) {
      let open;
      const promise = new Promise((ready) => { open = ready; });
      held.set(id, { promise, open });
      return () => { held.delete(id); open(); };
    },
    fail(id, enabled) {
      if (enabled) failing.add(id);
      else failing.delete(id);
    },
    /** How often the document of a page was asked for. */
    asked: (id) => asked.filter((one) => one === id).length,
    close: async () => {
      server.closeAllConnections?.();
      await new Promise((ready) => server.close(ready));
    },
  };
}

test("the page on the screen, the page controls and the target of an edit agree", { timeout: JOURNEY_MS }, async (t) => {
  const fixture = await startPageServer();
  let browser;
  try {
    browser = await startBrowser(fixture.url);
  } catch (error) {
    await fixture.close();
    throw error;
  }
  if (!browser) {
    await fixture.close();
    if (process.env.CI || process.env.ASSEMBLASH_TEST_BROWSER_REQUIRED === "1") {
      throw new Error("Chrome or Chromium is required for the page journeys; set ASSEMBLASH_TEST_BROWSER");
    }
    t.skip("set ASSEMBLASH_TEST_BROWSER to a Chrome or Chromium executable to run browser journeys");
    return;
  }
  t.after(async () => {
    try { await browser.close(); } finally { await fixture.close(); }
  });
  const { page } = browser;

  const until = async (probe, what) => {
    const end = Date.now() + 5000;
    while (!probe()) {
      if (Date.now() > end) throw new Error(`timed out waiting for ${what}`);
      await new Promise((ready) => setTimeout(ready, 20));
    }
  };
  const shows = (indicator, width) => page.waitFor(
    `document.querySelector("#page-indicator")?.textContent.trim() === ${JSON.stringify(indicator)} &&
     document.querySelector("#canvas-width")?.value === ${JSON.stringify(String(width))}`, `${indicator} at ${width} px`);
  // Quiet for a moment, so an action that starts late is not left for the next journey.
  const settled = async () => {
    for (let quiet = 0; quiet < 4; quiet += 1) {
      await page.waitFor(`!document.querySelector("#save-state").textContent.includes("Working")`, "the queue to finish");
      await new Promise((ready) => setTimeout(ready, 40));
    }
  };
  const indicator = () => page.evaluate(`document.querySelector("#page-indicator").textContent.trim()`);
  const statusText = () => page.evaluate(`document.querySelector("#status").textContent`);
  const typeWidth = (value) => page.evaluate(`(() => {
    const input = document.querySelector("#canvas-width");
    input.value = ${JSON.stringify(String(value))};
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const applyWidth = async (value) => {
    await typeWidth(value);
    await page.click("#canvas-apply");
  };
  const enabled = (id) => `document.querySelector("#${id}").disabled === false`;
  const choose = async (project) => {
    await page.click("#project-picker-toggle");
    await page.waitFor(`document.querySelector('#project-options [data-project-id="${project}"]')`, `${project} in the picker`);
    await page.click(`#project-options [data-project-id="${project}"]`);
  };
  const runPageMenu = async (item) => {
    await settled();
    await page.click('[aria-label="More page options"]');
    const find = `[...document.querySelectorAll('[role="menuitem"]')].find((node) => node.textContent.trim() === ${JSON.stringify(item)})`;
    await page.waitFor(`(() => { const node = ${find}; return node && node.getBoundingClientRect().height > 0 && !node.disabled; })()`, `${item} in the page menu`);
    await page.evaluate(`${find}.click()`);
  };
  /** A new editor with page 1 of the deck on the screen and no layer selected. */
  const openDeck = async () => {
    fixture.reset();
    await page.evaluate(`(() => { localStorage.clear(); sessionStorage.clear(); })()`);
    const url = new URL(`?run=${Math.random()}`, fixture.url).href;
    await page.send("Page.navigate", { url });
    await page.waitFor(`location.href === ${JSON.stringify(url)} && document.readyState === "complete" &&
      document.querySelector("#status")?.textContent.includes("Ready")`, "a new editor");
    await choose("deck");
    await page.waitFor(`!document.querySelector("#canvas").hidden && document.querySelector("#canvas-width")`, "the deck");
    await shows("1 / 2", 1000);
    await settled();
  };
  /** Starts the change to page 2 and leaves its document on the way. */
  const startPageTwo = async () => {
    const release = fixture.hold(TWO);
    const before = fixture.asked(TWO);
    await page.click("#page-next");
    await until(() => fixture.asked(TWO) > before, "the request for page 2");
    return release;
  };
  const untouched = (message) => {
    assert.deepEqual(fixture.writes.filter((write) => write.page === TWO), [], message);
    assert.equal(fixture.page(TWO).version, 1, message);
  };

  const editsWhilePageTwoLoads = {
    "a canvas setting": () => applyWidth(1234),
    "a new shape": () => page.click(`.shape-preset[data-shape="rect"]`),
    "a new text": () => page.click(`[data-text-preset="heading"]`),
    "a dropped image": () => page.evaluate(`(() => {
      const transfer = new DataTransfer();
      transfer.items.add(new File([new Uint8Array([137, 80, 78, 71])], "photo.png", { type: "image/png" }));
      document.querySelector("#stage-viewport").dispatchEvent(new DragEvent("drop", { dataTransfer: transfer, bubbles: true, cancelable: true }));
    })()`),
    "a canvas background upload": () => page.evaluate(`(() => {
      const transfer = new DataTransfer();
      transfer.items.add(new File([new Uint8Array([137, 80, 78, 71])], "photo.png", { type: "image/png" }));
      const input = document.querySelector("#canvas-background-upload-input");
      input.files = transfer.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    })()`),
    "a paste": () => page.evaluate(`(() => {
      sessionStorage.setItem("assemblash-layer-clipboard-v1", JSON.stringify({ project: "deck", layers: [{ id: "layer_copy", type: "text" }] }));
      document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "v", code: "KeyV", ctrlKey: true, bubbles: true }));
    })()`),
  };
  for (const [name, edit] of Object.entries(editsWhilePageTwoLoads)) {
    await t.test(`${name} made on page 1 never reaches page 2 while page 2 loads`, async () => {
      await openDeck();
      const release = await startPageTwo();
      const named = await indicator();
      await edit();
      release();
      await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
      await settled();
      untouched(`${name} made on page 1 changed page 2`);
      assert.deepEqual(fixture.writes, [], `${name} was refused, not sent to another page`);
      assert.match(await statusText(), /not sent/i, `${name}: the person reads that the edit was not sent`);
      assert.equal(named, "1 / 2", `${name}: the controls named the page on the screen`);
    });
  }

  await t.test("an edit waiting in front of the page change goes to its own page", async () => {
    await openDeck();
    await applyWidth(1100);
    await page.click("#page-next");
    await shows("2 / 2", 800);
    await settled();
    assert.deepEqual(fixture.writes.map((write) => write.page), [ONE]);
    assert.equal(fixture.page(ONE).canvas.width, 1100);
  });

  await t.test("a drag that starts on page 1 ends without an edit when page 2 arrives", async () => {
    await openDeck();
    const release = await startPageTwo();
    const mouse = (type, x, y, buttons) => page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", buttons, clickCount: type === "mouseMoved" ? 0 : 1 });
    const at = await page.evaluate(`(() => {
      const box = document.querySelector('.layer-hitbox[data-id="layer_one"]').getBoundingClientRect();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    })()`);
    await mouse("mousePressed", at.x, at.y, 1);
    await mouse("mouseMoved", at.x + 40, at.y + 10, 1);
    release();
    await shows("2 / 2", 800);
    await mouse("mouseMoved", at.x + 60, at.y + 20, 1);
    await mouse("mouseReleased", at.x + 60, at.y + 20, 0);
    await settled();
    assert.deepEqual(fixture.writes, []);
    assert.deepEqual(fixture.page(ONE).layers[0].transform, textLayer("layer_one", "One").transform);
    untouched("a drag on page 1 changed page 2");
  });

  await t.test("text typed on page 1 is not lost without a message when page 2 arrives", async () => {
    await openDeck();
    const release = await startPageTwo();
    await page.evaluate(`document.querySelector('.layer-hitbox[data-id="layer_one"]').dispatchEvent(new MouseEvent("dblclick", { bubbles: true }))`);
    await page.waitFor(`document.querySelector(".inline-text-editor")`, "the inline editor");
    await page.evaluate(`{ const editor = document.querySelector(".inline-text-editor"); editor.value = "Typed on page 1"; editor.dispatchEvent(new Event("input", { bubbles: true })); }`);
    release();
    await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
    await settled();
    assert.equal(await page.evaluate(`document.querySelector(".inline-text-editor")`), null);
    assert.equal(fixture.page(ONE).layers[0].text, "One");
    untouched("text typed on page 1 changed page 2");
    assert.match(await statusText(), /unsaved text.*Typed on page 1/i);
    await page.click("#page-previous");
    await shows("1 / 2", 1000);
    await page.evaluate(`document.querySelector('.layer-hitbox[data-id="layer_one"]').dispatchEvent(new MouseEvent("dblclick", { bubbles: true }))`);
    await page.waitFor(`document.querySelector(".inline-text-editor")?.value === "Typed on page 1"`, "the original draft");
    await page.evaluate(`document.querySelector(".inline-text-editor").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`);
    assert.equal(fixture.page(ONE).layers[0].text, "One");
  });

  await t.test("a page that does not load leaves page 1 on the screen, in the controls and as the target", async () => {
    await openDeck();
    fixture.fail(TWO, true);
    await page.click("#page-next");
    await page.waitFor(`document.querySelector("#status").dataset.kind === "error"`, "the failed page is reported");
    await settled();
    const named = await indicator();
    assert.equal(await page.evaluate(`document.querySelector("#canvas-width").value`), "1000");
    await applyWidth(1200);
    await until(() => fixture.writes.length === 1, "the canvas edit");
    await settled();
    await page.click(`.shape-preset[data-shape="rect"]`);
    await until(() => fixture.writes.length === 2, "the new shape");
    await settled();
    assert.deepEqual(fixture.writes.map((write) => write.page), [ONE, ONE]);
    untouched("an edit after a failed page change went to page 2");
    assert.equal(named, "1 / 2", "the controls name the page on the screen");

    // The same control works again when the page can be read.
    fixture.fail(TWO, false);
    await page.click("#page-next");
    await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2 at the second try");
  });

  await t.test("Undo and Redo follow the steps of the whole project", async () => {
    await openDeck();
    assert.equal(await page.evaluate(`document.querySelector("#undo").disabled && document.querySelector("#redo").disabled`), true);
    await page.click("#page-next");
    await shows("2 / 2", 800);
    await applyWidth(900);
    await shows("2 / 2", 900);
    await page.waitFor(enabled("undo"), "Undo after an edit on page 2, with an unedited page 1");
    assert.equal(await page.evaluate(`document.querySelector("#redo").disabled`), true);

    // A page change keeps the step available.
    await page.click("#page-previous");
    await shows("1 / 2", 1000);
    await settled();
    await page.waitFor(enabled("undo"), "Undo on page 1");

    // The shortcut takes the step back and shows its page.
    await page.evaluate(`document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "z", code: "KeyZ", ctrlKey: true, bubbles: true }))`);
    await shows("2 / 2", 800);
    await page.waitFor(`${enabled("redo")} && document.querySelector("#undo").disabled`, "Redo, and no more Undo");
    await page.click("#redo");
    await shows("2 / 2", 900);
    await page.waitFor(`${enabled("undo")} && document.querySelector("#redo").disabled`, "Undo again, and no more Redo");
  });

  await t.test("Undo and Redo of a page list change show the page that came back, or the neighbour", async () => {
    await openDeck();
    await page.evaluate(`window.confirm = () => true`);
    const stepMessage = async (pattern) => {
      await settled();
      const text = await statusText();
      assert.match(text, pattern);
      assert.doesNotMatch(text, /version/i, "a page list change has no version of its own");
    };
    await page.click("#page-next");
    await shows("2 / 2", 800);
    await page.click("#page-add");
    await shows("3 / 3", 600);
    await settled();

    // Undo takes the shown page away: its neighbour shows, not the root page.
    await page.click("#undo");
    await shows("2 / 2", 800);
    await stepMessage(/page change undone/i);
    await page.click("#redo");
    await shows("3 / 3", 600);
    await stepMessage(/page change redone/i);

    // Undo of Remove page shows the page again, wherever the person is.
    await page.click("#page-previous");
    await shows("2 / 3", 800);
    await runPageMenu("Remove page");
    await shows("2 / 2", 600);
    await page.click("#page-previous");
    await shows("1 / 2", 1000);
    await settled();
    await page.click("#undo");
    await shows("2 / 3", 800);
    await stepMessage(/page change undone/i);
    await applyWidth(850);
    await shows("2 / 3", 850);
    await settled();
    assert.deepEqual(fixture.writes.map((write) => write.page), [TWO], "the next edit goes to the page that came back");

    // A new order keeps the page on the screen.
    await runPageMenu("Move page up");
    await shows("1 / 3", 850);
    await settled();
    await page.click("#undo");
    await shows("2 / 3", 850);
    await stepMessage(/page change undone/i);
  });

  await t.test("a page that comes back but does not load leaves the shown page as the target", async () => {
    await openDeck();
    await page.evaluate(`window.confirm = () => true`);
    await page.click("#page-next");
    await shows("2 / 2", 800);
    await runPageMenu("Remove page");
    await shows("1 / 1", 1000);
    await settled();
    fixture.fail(TWO, true);
    await page.click("#undo");
    await page.waitFor(`document.querySelector("#status").dataset.kind === "error"`, "the failed page is reported");
    await settled();
    await shows("1 / 2", 1000);
    await applyWidth(1200);
    await shows("1 / 2", 1200);
    await settled();
    assert.deepEqual(fixture.writes.map((write) => write.page), [ONE]);
    untouched("an edit went to the page that did not load");
  });

  const uniform = (value) => ({ top: value, right: value, bottom: value, left: value });
  /** Types with the keyboard, so the browser sees text that is no number too. The focus stays. */
  const typeKeys = async (id, text) => {
    if (!(await page.evaluate(`document.getElementById(${JSON.stringify(id)}).getClientRects().length > 0`))) await page.click("#edit-canvas");
    await page.evaluate(`(() => { const input = document.getElementById(${JSON.stringify(id)}); input.focus(); input.select(); })()`);
    assert.equal(await page.evaluate(`document.activeElement.id`), id);
    await page.send("Input.insertText", { text });
  };
  const values = (...ids) => page.evaluate(`${JSON.stringify(ids)}.map((id) => document.getElementById(id).value)`);
  const sent = () => fixture.writes.map((write) => write.commands);
  const goTo = async (id, text, width) => { await page.click(id); await shows(text, width); await settled(); };

  await t.test("an unapplied margin does not take back what another client changed on its page", async () => {
    await openDeck();
    await typeKeys("canvas-margins-top", "21");
    await goTo("#page-next", "2 / 2", 800);
    fixture.change(ONE, { bleed: uniform(9), height: 1234, background: "#123456" });
    await goTo("#page-previous", "1 / 2", 1000);
    assert.deepEqual(await values("canvas-margins-left", "canvas-bleed-left", "canvas-height"), ["21", "9", "1234"]);
    await page.click("#canvas-apply");
    await until(() => fixture.writes.length === 1, "the margins");
    await settled();
    assert.deepEqual(sent(), [[{ op: "updateCanvas", margins: uniform(21) }]]);
    const { canvas } = fixture.page(ONE);
    assert.deepEqual([canvas.bleed, canvas.height, canvas.background], [uniform(9), 1234, "#123456"]);
    assert.equal(await page.evaluate(`document.querySelector("#canvas-apply").disabled`), true);
  });

  await t.test("a field with an incomplete number stays invalid after a page change and blocks Apply", async () => {
    await openDeck();
    fixture.change(ONE, { margins: uniform(21) });
    await page.waitFor(`document.querySelector("#canvas-margins-top").value === "21"`, "the margins of another client", 15000);
    await typeKeys("canvas-margins-top", "-");
    const state = () => page.evaluate(`(() => { const input = document.querySelector("#canvas-margins-top");
      return [input.validity.valid, input.validationMessage, document.querySelector("#canvas-apply").disabled]; })()`);
    const blocked = [false, "Enter a number of zero or more.", false];
    assert.deepEqual(await state(), blocked);
    assert.deepEqual(await values("canvas-margins-right", "canvas-margins-left"), ["21", "21"], "the linked sides wait for a number");
    await goTo("#page-next", "2 / 2", 800);
    await goTo("#page-previous", "1 / 2", 1000);
    assert.deepEqual(await state(), blocked);
    await page.click("#canvas-apply");
    await settled();
    assert.deepEqual(fixture.writes, []);
    assert.deepEqual(fixture.page(ONE).canvas.margins, uniform(21));
    await typeKeys("canvas-margins-top", "8");
    await page.click("#canvas-apply");
    await until(() => fixture.writes.length === 1, "the corrected margins");
    await settled();
    assert.deepEqual(sent(), [[{ op: "updateCanvas", margins: uniform(8) }]]);
  });

  await t.test("text in a canvas field stays, with the focus, when another client changes the page", async () => {
    await openDeck();
    await page.click("#edit-canvas");
    await page.click("#canvas-margins-linked");
    fixture.change(ONE, { height: 1300 });
    await page.waitFor(`document.querySelector("#canvas-height").value === "1300"`, "the height of another client", 15000);
    assert.equal(await page.evaluate(`document.querySelector("#canvas-margins-linked").checked`), false, "an unrelated change links the sides again");
    await typeKeys("canvas-margins-top", "6");
    fixture.change(ONE, { bleed: uniform(9) });
    await page.waitFor(`document.querySelector("#canvas-bleed-top").value === "9"`, "the bleed of another client", 15000);
    assert.deepEqual(await values("canvas-margins-top", "canvas-margins-left"), ["6", ""]);
    assert.equal(await page.evaluate(`document.activeElement.id`), "canvas-margins-top");
    assert.equal(await page.evaluate(`document.querySelector("#canvas-overtaken").hidden`), true);

    // The same field: the text stays, and the form says what is stored now.
    fixture.change(ONE, { margins: { ...uniform(3), top: 15 } });
    await page.waitFor(`!document.querySelector("#canvas-overtaken").hidden`, "the note about the stored value", 15000);
    assert.match(await page.evaluate(`document.querySelector("#canvas-overtaken").textContent`), /Margins \(px\) Top: 15\./);
    assert.deepEqual(await values("canvas-margins-top", "canvas-margins-left"), ["6", "3"]);

    // A selection and the way back keep it too.
    const at = await page.evaluate(`(() => { const box = document.querySelector('.layer-hitbox[data-id="layer_one"]').getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
    for (const type of ["mousePressed", "mouseReleased"]) await page.send("Input.dispatchMouseEvent", { type, ...at, button: "left", buttons: type === "mousePressed" ? 1 : 0, clickCount: 1 });
    await page.waitFor(`!document.querySelector("#canvas-width")`, "the layer properties");
    await page.click("#edit-canvas");
    await page.waitFor(`document.querySelector("#canvas-margins-top")?.value === "6"`, "the text again");
    await page.click("#canvas-apply");
    await until(() => fixture.writes.length === 1, "the margins");
    await settled();
    assert.deepEqual(sent(), [[{ op: "updateCanvas", margins: { ...uniform(3), top: 6 } }]]);
    assert.deepEqual(fixture.page(ONE).canvas.bleed, uniform(9));
    assert.equal(await page.evaluate(`document.querySelector("#canvas-overtaken").hidden`), true);
  });

  await t.test("text that is no colour blocks Apply, stays with its page, and Reset takes it away", async () => {
    await openDeck();
    fixture.change(ONE, { background: "#ffffff" });
    await page.waitFor(`document.querySelector("#canvas-background-solid").value === "#ffffff" && !document.querySelector("#canvas-transparent").checked`, "the background of another client", 15000);
    const colour = async (text) => { await typeKeys("canvas-background-solid", text); await page.evaluate(`document.activeElement.blur()`); };
    const field = () => page.evaluate(`(() => { const input = document.querySelector("#canvas-background-solid"); return [input.value, input.validationMessage, document.querySelector("#canvas-apply").disabled]; })()`);
    await colour("#112233");
    assert.deepEqual(await field(), ["#112233", "", false]);
    await colour("#12");
    const blocked = ["#12", "Enter a colour such as #1a2b3c.", false];
    assert.deepEqual(await field(), blocked);
    await page.click("#canvas-apply");
    await settled();
    assert.deepEqual(fixture.writes, []);
    await goTo("#page-next", "2 / 2", 800);
    await goTo("#page-previous", "1 / 2", 1000);
    assert.deepEqual(await field(), blocked);

    // Another client changes the background: the form names the stored one.
    for (const [background, name] of [["#00ff00", "#00ff00"], [null, "Transparent background"], [{ kind: "linear", angle: 0, stops: [] }, "Gradient"]]) {
      fixture.change(ONE, { background });
      await page.waitFor(`document.querySelector("#canvas-overtaken").textContent.includes(${JSON.stringify(`Background: ${name}.`)})`, `the stored background ${name}`, 15000);
    }
    fixture.change(ONE, { background: "#00ff00" });
    await page.waitFor(`document.querySelector("#canvas-overtaken").textContent.includes("#00ff00")`, "the stored colour", 15000);
    assert.equal((await field())[0], "#12");
    await page.click("#canvas-reset");
    await page.waitFor(`document.querySelector("#canvas-background-solid").value === "#00ff00"`, "the stored colour in the field");
    assert.deepEqual(await field(), ["#00ff00", "", true]);
    await colour("#445566");
    await page.click("#canvas-apply");
    await until(() => fixture.writes.length === 1, "the background");
    await settled();
    assert.deepEqual(sent(), [[{ op: "updateCanvas", background: "#445566" }]]);
    assert.deepEqual(await field(), ["#445566", "", true]);
  });

  await t.test("after an update, canvas values that an older release saved are dropped with a message", async () => {
    await openDeck();
    const identity = { current: "1.17.2", target: "1.17.4", requestId: "a".repeat(32), workspace: "/w", executable: "/x" };
    const tab = { id: "deck", document: ONE, selection: [], zoom: null, pan: null, group: null, changed: false, layerQuery: "", activeDock: "properties" };
    const all = { width: "1300", height: "800", anchor: "top-left", transparent: false, background: "#ffffff" };
    const status = () => page.evaluate(`document.querySelector("#status").textContent`);
    fixture.restarted({
      status: { current: "1.17.4", newer: false, consent: "off", studio: { restart: { requestId: identity.requestId, rolledBack: false } } },
      access: { mcpUrl: "", workspace: "/w", executable: "/x", tokenRequired: false },
    });
    try {
      for (const [canvas, width, off, dropped] of [[all, "1000", true, true], [{ texts: { width: { text: "1300", base: "1000" } } }, "1300", false, false]]) {
        const view = { identity, home: false, active: "deck", runs: [], tabs: [{ ...tab, canvas }] };
        await page.evaluate(`sessionStorage.setItem("assemblash-restart-v1", ${JSON.stringify(JSON.stringify(view))})`);
        await page.send("Page.navigate", { url: new URL(`?run=${Math.random()}`, fixture.url).href });
        await page.waitFor(`document.querySelector("#status")?.textContent.includes("Studio updated to version") && document.querySelector("#canvas-width")`, "the view after the update");
        assert.equal((await status()).includes("were not kept"), dropped);
        assert.deepEqual(await values("canvas-width"), [width]);
        assert.equal(await page.evaluate(`document.querySelector("#canvas-apply").disabled`), off);
      }
    } finally {
      fixture.restarted(null);
    }
    assert.deepEqual(fixture.writes, []);
  });

  await t.test("linking the sides gives all four the value of the last edited side", async () => {
    await openDeck();
    await page.click("#edit-canvas");
    fixture.change(ONE, { margins: { top: 22, right: 24, bottom: 23, left: 22 }, bleed: { top: 5, right: 6, bottom: 7, left: 8 } });
    await page.waitFor(`document.querySelector("#canvas-margins-right").value === "24"`, "the margins of another client", 15000);
    const four = (name) => values(...["top", "right", "bottom", "left"].map((side) => `canvas-${name}-${side}`));
    await typeKeys("canvas-margins-right", "30");
    await page.click("#canvas-margins-linked");
    assert.deepEqual(await four("margins"), ["30", "30", "30", "30"]);
    // Nobody edited a bleed side: the top side counts.
    await page.click("#canvas-bleed-linked");
    assert.deepEqual(await four("bleed"), ["5", "5", "5", "5"]);
    await page.click("#canvas-apply");
    await until(() => fixture.writes.length === 1, "the linked sides");
    await settled();
    assert.deepEqual(sent(), [[{ op: "updateCanvas", margins: uniform(30), bleed: uniform(5) }]]);
  });

  await t.test("an unapplied canvas draft stays with its page", async () => {
    await openDeck();
    await typeWidth(555);
    await choose("plain");
    await page.waitFor(`document.querySelector("#canvas-width")?.value === "640"`, "the other project");
    await page.click('[data-tab-id="deck"]');
    await page.waitFor(`document.querySelector("#canvas-width")?.value === "555"`, "the draft of page 1 after the tab change");
    await settled();
    await page.click("#page-next");
    await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
    await settled();
    assert.equal(await page.evaluate(`document.querySelector("#canvas-width").value`), "800", "page 2 shows its own width");
    assert.equal(await page.evaluate(`document.querySelector("#canvas-apply").disabled`), true, "page 2 has nothing to apply");

    // Each page keeps its own draft through page and tab changes.
    await typeWidth(777);
    await page.click("#page-previous");
    await shows("1 / 2", 555);
    await settled();
    await choose("plain");
    await page.waitFor(`document.querySelector("#canvas-width")?.value === "640"`, "the other project again");
    await page.click('[data-tab-id="deck"]');
    await shows("1 / 2", 555);
    await settled();
    await page.click("#page-next");
    await shows("2 / 2", 777);
    assert.deepEqual(fixture.writes, [], "a draft is not an edit");
  });

  await t.test("the label and the buttons of a page never cover each other", async () => {
    await openDeck();
    const labels = () => page.evaluate(`(() => {
      const box = (node) => node.getBoundingClientRect();
      const actions = [...document.querySelectorAll("#page-stack .page-actions")];
      const free = (label) => actions.every((one) => {
        const a = box(label), b = box(one);
        return a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
      });
      const inView = (node) => { const a = box(node); return a.top > 80 && a.bottom < innerHeight - 120; };
      const buttons = actions.flatMap((one) => [...one.children]).filter(inView);
      return {
        zoom: document.querySelector("#zoom-value").textContent.trim(),
        width: Math.round(box(document.querySelector("#canvas")).width),
        labels: [...document.querySelectorAll("#page-stack .page-name")].map((label) => free(label)),
        buttons: actions.length,
        clickable: buttons.every((node) => {
          const a = box(node);
          return document.elementFromPoint(a.x + a.width / 2, a.y + a.height / 2)?.closest("button") === node;
        }),
      };
    })()`);
    const wide = await labels();
    assert.equal(wide.buttons, 2, "pages with space keep their buttons");
    const seen = [wide];
    for (let step = 0; step < 20; step += 1) {
      const last = seen.at(-1);
      await page.click("#zoom-out");
      await settled();
      const next = await labels();
      if (next.zoom === last.zoom) break;
      seen.push(next);
    }
    assert.ok(seen.at(-1).width <= 110, `the lowest zoom shows a narrow page: ${JSON.stringify(seen.at(-1))}`);
    for (const one of seen) {
      assert.deepEqual(one.labels, [true, true], `a label is under the page buttons: ${JSON.stringify(one)}`);
      assert.ok(one.clickable, `a page button is covered: ${JSON.stringify(one)}`);
    }
  });

  for (const [width, height] of [[1400, 900], [900, 800]]) {
    await t.test(`+ Add page scrolls clear of the bars at Fit, ${width}x${height}`, async () => {
      await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
      try {
        await openDeck();
        // The points of the button that a click reaches, from its first to its last pixel.
        const covered = () => page.evaluate(`(() => {
          const button = document.querySelector("#page-stack .page-add-below");
          const box = button.getBoundingClientRect();
          const over = [];
          for (const y of [1, box.height / 2, box.height - 2]) for (const x of [1, box.width / 4, box.width / 2, box.width * 3 / 4, box.width - 2]) {
            const node = document.elementFromPoint(box.x + x, box.y + y);
            if (node?.closest(".page-add-below") !== button) over.push(node?.closest("[id]")?.id ?? "outside");
          }
          return [...new Set(over)];
        })()`);
        const wheelDown = async () => {
          const at = await page.evaluate(`(() => {
            const box = document.querySelector("#canvas").getBoundingClientRect();
            return { x: box.x + box.width / 2, y: box.y + Math.min(box.height / 2, 200) };
          })()`);
          for (let step = 0; step < 12; step += 1) {
            await page.send("Input.dispatchMouseEvent", { type: "mouseWheel", x: at.x, y: at.y, deltaX: 0, deltaY: 120 });
          }
          await settled();
          await new Promise((ready) => setTimeout(ready, 300));
        };
        const atFit = () => page.evaluate(`document.querySelector("#stage-viewport").classList.contains("at-fit")`);

        await page.click("#page-next");
        await shows("2 / 2", 800);
        await settled();
        await wheelDown();
        assert.equal(await atFit(), true);
        assert.deepEqual(await covered(), [], "below the last of two pages");

        await choose("plain");
        await page.waitFor(`document.querySelector("#canvas-width")?.value === "640"`, "the project with one page");
        await settled();
        await wheelDown();
        assert.equal(await atFit(), true);
        assert.deepEqual(await covered(), [], "below a single page");
      } finally {
        await page.send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 900, deviceScaleFactor: 1, mobile: false });
      }
    });
  }
});
