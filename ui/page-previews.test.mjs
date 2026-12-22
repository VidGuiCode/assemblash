// Browser journeys for the pictures of the pages beside the canvas, against a
// small server that can refuse a preview, change the content of a page and
// keep its version, and stop its events.
//
// The rule they check: a page shows its content as it is now, whatever the
// studio missed, and a picture that failed one time is asked for again.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { crc32, deflateSync } from "node:zlib";
import { startBrowser } from "./browser-harness.mjs";

const dist = join(dirname(fileURLToPath(import.meta.url)), "dist");
const ONE = "doc_ONE";
const TWO = "doc_TWO";
const THREE = "doc_THREE";
const RED = [200, 30, 30];
const GREEN = [30, 160, 60];
const BLUE = [40, 60, 200];
const pause = (ms) => new Promise((ready) => setTimeout(ready, ms));

/** A picture in one colour. */
function picture(colour, width = 1, height = 1) {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const size = Buffer.alloc(4), check = Buffer.alloc(4);
    size.writeUInt32BE(data.length);
    check.writeUInt32BE(crc32(body));
    return Buffer.concat([size, body, check]);
  };
  const head = Buffer.from([0, 0, 0, 0, 0, 0, 0, 0, 8, 2, 0, 0, 0]);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  const row = Buffer.concat([Buffer.alloc(1), Buffer.alloc(width * 3, Buffer.from(colour))]);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", head), chunk("IDAT", deflateSync(Buffer.concat(Array(height).fill(row)))), chunk("IEND", Buffer.alloc(0)),
  ]);
}

function pageDocument(id, width) {
  return { schemaVersion: 1, id, version: 1, name: id, canvas: { width, height: 700, background: "#ffffff" }, assets: [], layers: [], presets: [], slots: [] };
}

async function startPictureServer() {
  const streams = new Set();
  let pages, paints, swapped, faults, previews, projects, holdRegions, holdPage, eventsOn;
  // A server from 1.17.2 names the content of each page. An older one does not.
  let named = true;
  const changes = new Map();
  const change = (page) => changes.set(page, (changes.get(page) ?? 0) + 1);
  const revision = (page) => `${changes.get(page) ?? 0}-${page}`;
  let serial = 0;
  const reset = () => {
    pages = [pageDocument(ONE, 1000), pageDocument(TWO, 800)];
    paints = new Map([[ONE, BLUE], [TWO, RED]]);
    swapped = new Map();
    faults = new Map();
    previews = [];
    projects = new Map([["deck", "deck"], ["plain", "plain"]]);
    holdRegions = null;
    holdPage = null;
    eventsOn = true;
    for (const stream of streams) stream.destroy();
    streams.clear();
  };
  reset();
  const plain = pageDocument("doc_PLAIN", 640);
  const write = (stream, event) => stream.write(`id: test.${++serial}\ndata: ${JSON.stringify(event)}\n\n`);

  const server = createServer((request, response) => {
    const url = new URL(request.url, "http://localhost");
    const send = (status, body) => {
      if (response.destroyed) return;
      response.writeHead(status, { "content-type": "application/json" });
      response.end(JSON.stringify(body));
    };
    const refuse = (status, code) => send(status, { error: { code, message: code } });
    const [root, collection, project, route] = url.pathname.split("/").filter(Boolean);
    const body = (run) => {
      const parts = [];
      request.on("data", (part) => parts.push(part));
      request.on("end", () => run(Buffer.concat(parts)));
    };
    if (root === "api") {
      if (collection === "events") {
        if (!eventsOn) return refuse(503, "stopped");
        response.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store" });
        streams.add(response);
        request.on("close", () => streams.delete(response));
        // Without a cursor of this server the stream starts with a snapshot.
        response.write("retry: 200\n\n");
        return write(response, { type: "snapshot", agents: [], activity: [] });
      }
      if (collection === "version") return send(200, { name: "assemblash", version: "1.17.1", schemaVersion: 1, canShutdown: false });
      if (collection === "fonts" && project === "catalogue") return send(200, { packs: { default: [], display: [], mono: [], text: [] }, families: [] });
      if (collection === "fonts") return send(200, { families: [], faces: [] });
      if (collection === "activity") return send(200, { type: "snapshot", agents: [], activity: [] });
      if (collection === "open-tabs" && request.method !== "GET") return body((raw) => send(200, JSON.parse(raw)));
      if (collection === "open-tabs") return send(200, { projects: [], active: null });
      if (collection === "agent-sessions") return send(200, { count: 0 });
      if (collection === "update-status") return send(200, { current: "ui-test", newer: false, consent: "off" });
      if (collection !== "projects") return refuse(404, "notFound");
      const summaries = [...projects].map(([id, kind]) => {
        const doc = kind === "deck" ? pages[0] : plain;
        return { id, name: id, documentId: doc.id, version: doc.version, layers: 0, width: doc.canvas.width, height: doc.canvas.height, modifiedMs: 1, isTemplate: false };
      });
      if (!project) return send(200, { projects: summaries, unreadable: [] });
      if (!projects.has(project)) return refuse(404, "noSuchProject");
      if (!route && request.method === "DELETE") {
        projects.delete(project);
        return send(200, { project });
      }
      if (route === "rename") {
        return body((raw) => {
          const { name } = JSON.parse(raw);
          projects.set(name, projects.get(project));
          projects.delete(project);
          send(200, { project: name });
        });
      }
      if (!route) return send(200, summaries.find((one) => one.id === project));
      const own = projects.get(project) === "deck" ? pages : [plain];
      const id = url.searchParams.get("pageId") ?? own[0].id;
      const page = own.find((one) => one.id === id);
      if (route === "thumbnail.png") {
        response.writeHead(200, { "content-type": "image/png" });
        return response.end(picture(BLUE));
      }
      if (route === "preview.png") {
        const region = url.searchParams.has("x");
        const faulty = faults.get(region ? `${id} region` : id);
        const fault = faulty?.shift();
        previews.push({ page: id, region, fault: fault ?? null });
        if (fault === "cut") return request.socket.destroy();
        if (fault) return refuse(fault, fault === 404 ? "noSuchPage" : "busy");
        const [w, h, scale] = ["w", "h", "scale"].map((name) => Number(url.searchParams.get(name)));
        const bytes = picture(paints.get(id) ?? BLUE, ...(region ? [Math.round(w * scale), Math.round(h * scale)] : []));
        const headers = { "content-type": "image/png", ...(named ? { "x-assemblash-revision": revision(id) } : {}) };
        const answer = () => {
          if (response.destroyed) return;
          response.writeHead(200, headers);
          response.end(bytes);
        };
        if (holdPage?.page === id) return void holdPage.promise.then(answer);
        if (region && holdRegions) return void holdRegions.promise.then(answer);
        return answer();
      }
      if (route === "presets") return send(200, { presets: [] });
      if (route === "slots") return send(200, { isTemplate: false, slots: [] });
      if (route === "close") return send(200, { closed: true });
      if (route === "history") return send(200, { position: 0, head: 0, entries: [] });
      if (route === "pages") {
        const fault = faults.get("list")?.shift();
        if (fault) return refuse(fault, fault === 422 ? "pageDocumentMismatch" : "busy");
        return send(200, {
          root: own[0].id,
          pages: own.map((one) => ({ pageId: one.id, width: one.canvas.width, height: one.canvas.height, version: one.version, layers: 0, ...(named ? { revision: revision(one.id) } : {}) })),
          canUndo: false, canRedo: false,
        });
      }
      if (route === "document") return page ? send(200, swapped.get(id) ?? page) : refuse(404, "noSuchPage");
      return refuse(404, "notFound");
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
    reset,
    /** Other content for a page. An undo and a new edit keep its version number. */
    paint: (page, colour) => { paints.set(page, colour); change(page); },
    edit: (page) => { pages.find((one) => one.id === page).version += 1; change(page); },
    /** Another page is after the others. */
    add(id, colour) { pages.push(pageDocument(id, 800)); paints.set(id, colour); },
    remove(id) { pages = pages.filter((one) => one.id !== id); },
    /** The document of `other` comes as the document of `page`, as from a server before 1.17.2. */
    swap: (page, other) => swapped.set(page, pages.find((one) => one.id === other)),
    /** Whether the server sends the revision of each page. */
    names: (on) => { named = on; },
    /** The answers to the next previews of a page (of its regions: `<page> region`; of the page list: `list`): a status, or `cut` for no answer. */
    fault: (page, list) => faults.set(page, list),
    previews: (page) => previews.filter((one) => one.page === page),
    event(event) {
      assert.ok(streams.size > 0, "the studio follows the events");
      for (const stream of streams) write(stream, event);
    },
    /** Ends the event connection. Until `on`, a new one is refused. */
    events(on) {
      eventsOn = on;
      if (!on) for (const stream of streams) stream.destroy();
    },
    following: () => streams.size > 0,
    /** Renders the next previews of a page now, and sends them on release. */
    holdPage(page) {
      let open;
      const promise = new Promise((ready) => { open = ready; });
      holdPage = { page, promise };
      return () => { holdPage = null; open(); };
    },
    holdRegions() {
      let open;
      const promise = new Promise((ready) => { open = ready; });
      holdRegions = { promise };
      return () => { holdRegions = null; open(); };
    },
    close: async () => {
      server.closeAllConnections?.();
      await new Promise((ready) => server.close(ready));
    },
  };
}

test("a page beside the canvas shows its content as it is now", { timeout: 120000 }, async (t) => {
  const fixture = await startPictureServer();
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
  const mouse = (type, x, y, extra = {}) => page.send("Input.dispatchMouseEvent", { type, x, y, ...extra });

  const until = async (probe, what) => {
    const end = Date.now() + 5000;
    while (!probe()) {
      if (Date.now() > end) throw new Error(`timed out waiting for ${what}`);
      await pause(20);
    }
  };
  const choose = async (project) => {
    await page.click("#project-picker-toggle");
    await page.waitFor(`document.querySelector('#project-options [data-project-id="${project}"]')`, `${project} in the picker`);
    await page.click(`#project-options [data-project-id="${project}"]`);
  };
  /** A new editor with the deck. `before` runs before the deck opens. */
  const openDeck = async (before = () => {}) => {
    fixture.reset();
    await page.evaluate(`(() => { localStorage.clear(); sessionStorage.clear(); })()`);
    const url = new URL(`?run=${Math.random()}`, fixture.url).href;
    await page.send("Page.navigate", { url });
    await page.waitFor(`location.href === ${JSON.stringify(url)} && document.readyState === "complete" &&
      document.querySelector("#status")?.textContent.includes("Ready")`, "a new editor");
    await page.evaluate(`(() => {
      window.confirm = () => true;
      // The pictures that the page keeps.
      const kept = window.__kept = new Set();
      const { createObjectURL, revokeObjectURL } = URL;
      URL.createObjectURL = (blob) => { const url = createObjectURL.call(URL, blob); kept.add(url); return url; };
      URL.revokeObjectURL = (url) => { kept.delete(url); revokeObjectURL.call(URL, url); };
      // The colours that page 2 shows: its picture, and the sharp region over it.
      const canvas = new OffscreenCanvas(1, 1), context = canvas.getContext("2d", { willReadFrequently: true });
      const colour = (image) => {
        if (!image || image.hidden || !image.complete || !image.naturalWidth) return null;
        context.drawImage(image, 0, 0, 1, 1);
        return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)].join();
      };
      window.__two = () => {
        const ghost = document.querySelector('#page-stack .page-ghost[data-page-id="${TWO}"]');
        return { base: colour(ghost?.querySelector("img:not(.page-region)")), region: colour(ghost?.querySelector("img.page-region")) };
      };
      return true;
    })()`);
    await until(fixture.following, "the event connection");
    before();
    await choose("deck");
    await page.waitFor(`document.querySelector("#page-indicator")?.textContent.trim() === "1 / 2" && !document.querySelector("#canvas").hidden`, "the deck");
  };
  const showsTwo = (colour, what, ms = 5000) => page.waitFor(`window.__two().base === "${colour.join()}"`, what, ms);
  /** The deck with page 2 in red on the screen. */
  const openRed = async () => {
    await openDeck();
    await showsTwo(RED, "page 2 in red");
    await page.waitFor(`document.querySelector("#page-stack").dataset.view === "settled"`, "a still view");
  };
  const middleOfTwo = () => page.evaluate(`(() => {
    const box = document.querySelector('#page-stack .page-ghost[data-page-id="${TWO}"]').getBoundingClientRect();
    const view = document.querySelector("#stage-viewport").getBoundingClientRect();
    const top = Math.max(view.top, box.top), bottom = Math.min(view.bottom - 90, box.bottom);
    return { x: Math.round(box.x + box.width / 2), y: Math.round((top + bottom) / 2), height: bottom - top };
  })()`);

  for (const [name, fault] of [["is busy (503)", 503], ["does not answer", "cut"]]) {
    await t.test(`a page gets its picture when the server ${name} one time`, async () => {
      await openDeck(() => fixture.fault(TWO, [fault]));
      await showsTwo(RED, "page 2 after a failed preview");
      const sent = fixture.previews(TWO);
      assert.equal(sent[0].fault, fault, "the first preview failed");
      assert.ok(sent.length <= 3, `${sent.length} requests`);
    });
  }

  await t.test("a refused picture is not asked for again", async () => {
    await openDeck(() => fixture.fault(TWO, Array(50).fill(404)));
    await until(() => fixture.previews(TWO).length > 0, "the first request");
    await pause(2000);
    assert.equal(fixture.previews(TWO).length, 1);
  });

  await t.test("the canvas gets its picture when the server is busy one time", async () => {
    await openDeck(() => fixture.fault(ONE, [503]));
    await page.waitFor(`document.querySelector("#canvas-image").naturalWidth > 0`, "the canvas after a failed preview", 5000);
  });

  await t.test("a sharp region comes when the server is busy one time", async () => {
    await openRed();
    fixture.fault(`${ONE} region`, [503]);
    fixture.fault(`${TWO} region`, [503]);
    const at = await middleOfTwo();
    await mouse("mouseMoved", at.x, at.y - at.height / 2 - 20);
    for (let step = 0; step < 14; step += 1) await mouse("mouseWheel", at.x, at.y - at.height / 2 - 20, { deltaX: 0, deltaY: -120, modifiers: 2 });
    await page.waitFor(`window.__two().region === "${RED.join()}"`, "a sharp region on page 2");
    await page.waitFor(`document.querySelector("#canvas-region")?.naturalWidth > 0`, "a sharp region on the canvas");
    for (const one of [ONE, TWO]) assert.equal(fixture.previews(one).find((sent) => sent.region).fault, 503, `the first region of ${one} failed`);
  });

  // Page 2 is undone and edited: other content with the same version.
  const missed = {
    "while Home shows": async () => {
      await page.click("#home-button");
      await page.waitFor(`document.querySelector("#canvas").hidden`, "Home");
      fixture.paint(TWO, GREEN);
      fixture.event({ type: "workspace" });
      fixture.event({ type: "workspace" });
      await pause(300);
      await page.click('[data-tab-id="deck"]');
    },
    "while another tab shows": async () => {
      await choose("plain");
      await page.waitFor(`document.querySelector("#canvas-width")?.value === "640"`, "the other project");
      fixture.paint(TWO, GREEN);
      fixture.event({ type: "workspace" });
      fixture.event({ type: "workspace" });
      await pause(300);
      await page.click('[data-tab-id="deck"]');
    },
    "while the event connection is lost": async () => {
      fixture.events(false);
      fixture.paint(TWO, GREEN);
      await pause(300);
      fixture.events(true);
    },
    "while the computer sleeps": async () => {
      const visibility = (state) => page.evaluate(`(() => {
        Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "${state}" });
        document.dispatchEvent(new Event("visibilitychange"));
      })()`);
      await visibility("hidden");
      fixture.paint(TWO, GREEN);
      await visibility("visible");
    },
    "together with an edit of page 1": async () => {
      fixture.paint(TWO, GREEN);
      fixture.edit(ONE);
      for (let edits = 0; edits < 3; edits += 1) fixture.event({ type: "workspace" });
    },
  };
  for (const named of [true, false]) {
    const server = named ? "" : ", from a server without revisions";
    for (const [name, change] of Object.entries(missed)) {
      await t.test(`content that changed ${name} shows, with the same version${server}`, async () => {
        fixture.names(named);
        try {
          await openRed();
          await change();
          await showsTwo(GREEN, `the new content of page 2, changed ${name}`, 9000);
        } finally {
          fixture.names(true);
        }
      });
    }
  }

  await t.test("content that changed while the studio polls shows, with the same version", async () => {
    await openRed();
    fixture.events(false);
    // The studio polls now: an edit comes without an event.
    fixture.paint(TWO, BLUE);
    fixture.edit(TWO);
    await showsTwo(BLUE, "an edit of page 2 while polling", 9000);
    // An undo and another edit between two polls: the version is the same.
    fixture.paint(TWO, GREEN);
    await showsTwo(GREEN, "other content of page 2 with the same version", 9000);
  });

  await t.test("a page list that failed one time after an event is read again", async () => {
    await openRed();
    fixture.fault("list", [503, 503]);
    fixture.paint(TWO, GREEN);
    fixture.event({ type: "workspace" });
    await showsTwo(GREEN, "the new content of page 2");
  });

  await t.test("a late picture of older content is not current", async () => {
    let release;
    await openDeck(() => { release = fixture.holdPage(TWO); });
    try {
      await until(() => fixture.previews(TWO).length > 0, "the request for page 2 in red");
      const late = release;
      fixture.paint(TWO, GREEN);
      release = fixture.holdPage(TWO);
      fixture.event({ type: "workspace" });
      await until(() => fixture.previews(TWO).length > 1, "the request for page 2 in green");
      late();
    } finally {
      release();
    }
    await showsTwo(GREEN, "the new content of page 2");
    await pause(300);
    assert.equal((await page.evaluate("window.__two()")).base, GREEN.join());
  });

  await t.test("a picture that is newer than the page list shows and brings the new list", async () => {
    await openDeck(() => fixture.fault(TWO, [503]));
    await until(() => fixture.previews(TWO).length === 1, "the first request");
    // No event: only the picture says that the page changed.
    fixture.paint(TWO, GREEN);
    await showsTwo(GREEN, "the new content of page 2");
    await pause(500);
    const sent = fixture.previews(TWO).length;
    fixture.event({ type: "workspace" });
    await pause(500);
    assert.equal(fixture.previews(TWO).length, sent, "the studio knows the content, so it asks for nothing");
  });

  await t.test("a sharp region never stays over a newer picture", async () => {
    await openRed();
    const at = await middleOfTwo();
    assert.ok(at.height > 10, "page 2 is in view");
    await mouse("mouseMoved", at.x, at.y);
    for (let step = 0; step < 14; step += 1) await mouse("mouseWheel", at.x, at.y, { deltaX: 0, deltaY: -120, modifiers: 2 });
    await page.waitFor(`window.__two().region === "${RED.join()}"`, "a sharp region on page 2");
    const release = fixture.holdRegions();
    try {
      fixture.paint(TWO, GREEN);
      fixture.event({ type: "workspace" });
      fixture.event({ type: "workspace" });
      await showsTwo(GREEN, "the new picture of page 2");
      assert.notEqual((await page.evaluate("window.__two()")).region, RED.join(), "old sharp pixels cover the new picture");
    } finally {
      release();
    }
    await page.waitFor(`window.__two().region === "${GREEN.join()}"`, "the new sharp region");
  });

  await t.test("Space and drag on another page moves the view and does not open that page", async () => {
    await openRed();
    const at = await middleOfTwo();
    const indicator = () => page.evaluate(`document.querySelector("#page-indicator").textContent.trim()`);
    const drag = async (dy) => {
      await mouse("mouseMoved", at.x, at.y);
      await mouse("mousePressed", at.x, at.y, { button: "left", clickCount: 1 });
      if (dy) await mouse("mouseMoved", at.x, at.y + dy, { button: "left", buttons: 1 });
      await mouse("mouseReleased", at.x, at.y + dy, { button: "left", clickCount: 1 });
      await pause(400);
    };
    await page.evaluate(`document.body.focus()`);
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: " ", code: "Space", windowsVirtualKeyCode: 32 });
    await drag(-60);
    assert.equal(await indicator(), "1 / 2", "the pan opened page 2");
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32 });
    await drag(0);
    await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "a normal click still opens page 2");
  });

  await t.test("a deleted page gives its pictures back, and the other pages keep theirs", async () => {
    await openRed();
    const others = await page.evaluate("[...window.__kept]");
    fixture.add(THREE, GREEN);
    fixture.event({ type: "workspace" });
    const third = `document.querySelector('#page-stack .page-ghost[data-page-id="${THREE}"]')`;
    await page.waitFor(third, "page 3");
    // Page 2 becomes the canvas, so page 3 comes into view.
    await page.click(`#page-stack .page-ghost[data-page-id="${TWO}"]`);
    await page.waitFor(`${third}?.querySelector("img")?.naturalWidth > 0`, "the picture of page 3");
    const src = await page.evaluate(`${third}.querySelector("img").src`);
    assert.ok((await page.evaluate("[...window.__kept]")).includes(src), "Studio holds the picture of page 3");
    fixture.remove(THREE);
    fixture.event({ type: "workspace" });
    await page.waitFor(`!${third}`, "page 3 gone");
    await page.waitFor(`!window.__kept.has(${JSON.stringify(src)})`, "the picture of page 3 given back", 2000);
    const after = await page.evaluate("[...window.__kept]");
    assert.ok(others.some((url) => after.includes(url)), "the pictures of the other pages stay");
  });

  for (const [name, damage] of [
    ["the page list is refused", () => fixture.fault("list", Array(20).fill(422))],
    ["the server sends the document of another page", () => fixture.swap(TWO, THREE)],
  ]) {
    await t.test(`a click never opens another page: ${name}`, async () => {
      await openRed();
      fixture.add(THREE, GREEN);
      fixture.event({ type: "workspace" });
      await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "1 / 3"`, "three pages");
      damage();
      await page.click(`#page-stack .page-ghost[data-page-id="${TWO}"]`);
      await page.waitFor(`document.querySelector("#status").dataset.kind === "error"`, "the error");
      assert.match(await page.evaluate(`document.querySelector("#status").textContent`), /The folder of a page contains the document of another page/);
      await pause(300);
      assert.equal(await page.evaluate(`document.querySelector("#page-indicator").textContent.trim()`), "1 / 3");
      assert.equal(await page.evaluate(`document.querySelector("#canvas-image").naturalWidth > 0`), true, "page 1 stays on the screen");
    });
  }

  await t.test("a deleted project gives its pictures back", async () => {
    await openRed();
    const old = await page.evaluate("[...window.__kept]");
    assert.ok(old.length >= 2, "both pages have a picture");
    await page.evaluate(`document.querySelector("#delete-project").click()`);
    await page.waitFor(`document.querySelector("#canvas").hidden`, "Home");
    await pause(300);
    // Home makes pictures of its own.
    const kept = await page.evaluate("[...window.__kept]");
    assert.deepEqual(old.filter((url) => kept.includes(url)), []);
  });

  await t.test("a renamed project keeps no pictures under its old name", async () => {
    await openRed();
    const old = await page.evaluate("[...window.__kept]");
    await page.evaluate(`document.querySelector("#rename-project").click()`);
    await page.waitFor(`document.querySelector("#name-dialog-input")?.offsetParent`, "the name dialog");
    await page.evaluate(`(() => {
      const input = document.querySelector("#name-dialog-input");
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, "renamed");
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.form.requestSubmit();
    })()`);
    await page.waitFor(`document.querySelector('[data-tab-id="renamed"]')`, "the new name");
    await showsTwo(RED, "page 2 under the new name");
    await pause(300);
    const kept = await page.evaluate("[...window.__kept]");
    assert.deepEqual(old.filter((url) => kept.includes(url)), []);
  });
});
