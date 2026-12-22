// Browser acceptance for the page stack: what each page shows, and when.
//
// Every page of the project has its own colour, so one pixel says which page
// an image is from. The check reads that pixel in each frame while it scrolls,
// zooms and changes the page. It also compares a settled page on the screen
// with a direct render at 100 to 800 %, and sends edits from the studio and from outside.
//
//   node scripts/page_view_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>    use this interface build, not the embedded one
//   --density 1.25   the display scale
import assert from "node:assert/strict";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, pause, serve, serveInterface } from "./page_view_server.mjs";

const options = Object.fromEntries(process.argv.slice(2).reduce((all, value, index, args) => {
  if (value.startsWith("--")) all.push([value.slice(2), args[index + 1]]);
  return all;
}, []));
for (const key of ["binary", "workspace", "output"]) assert.ok(options[key], `Require --${key}`);
const binary = resolve(options.binary);
const workspace = resolve(options.workspace);
const output = resolve(options.output);
const density = Number(options.density ?? 1);
assert.ok(!existsSync(join(workspace, "projects")), "Use a fresh workspace");
mkdirSync(dirname(output), { recursive: true });

const COUNT = 14;
const SIZE = { width: 620, height: 877 };
/** A colour of its own for each number. */
const colour = (number) => {
  const part = (value) => (40 + ((value * 53) % 11) * 19).toString(16).padStart(2, "0");
  return `#${part(number + 1)}${part(number * 3 + 2)}${part(number * 7 + 5)}`;
};

cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
cli(binary, "new", join(workspace, "projects", "deck"), "--width", SIZE.width, "--height", SIZE.height, "--background", "#ffffff", "--name", "Deck");

const result = { check: "pageView", ok: false, checks: {} };
const failures = [];
/** Records one check. The run continues, so one failure does not hide the others. */
function check(name, passed, detail) {
  result.checks[name] = detail === undefined ? passed : { passed, detail };
  if (!passed) failures.push(`${name}: ${JSON.stringify(detail)}`);
}

const server = await serve(binary, workspace);
let front;
let browser;
const root = `${server.base}/api/projects/deck`;
async function call(path, body) {
  const response = await fetch(root + path, body === undefined ? undefined
    : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}
const documentOf = (page) => call(`/document?pageId=${page}`);
const actor = { kind: "agent", name: "page-view-check" };
/** An edit from outside. Without `page` it goes to the root page, as an older client sends it. */
const outside = async (operation, page) => call("/operations", { operation, actor, ...(page ? { pageId: page } : {}) });

try {
  for (let index = 1; index < COUNT; index += 1) await call("/pages", { action: "insert", actor });
  const ids = (await call("/pages")).pages.map((page) => page.pageId);
  assert.equal(ids.length, COUNT);
  const fills = [];
  const box = (x, y, width, height) => ({ position: { at: "root" }, transform: { x, y, width, height } });
  for (const [index, page] of ids.entries()) {
    const answer = await call("/operation-batches", {
      label: "fixture", actor, pageId: page, expectedVersion: (await documentOf(page)).version,
      commands: [
        { op: "create", type: "shape", ...box(0, 0, SIZE.width, SIZE.height), shape: { kind: "rect" }, fill: colour(index) },
        ...Array.from({ length: 40 }, (_, line) => ({
          op: "create", type: "shape", ...box(20 + line * 3.3, 20 + line * 21.7, 180 - line * 2.1, 9.4),
          shape: { kind: "rect", cornerRadius: 4 }, fill: line % 2 ? "#ffffff" : "#101010",
        })),
      ],
    });
    fills.push(answer.created[0]);
  }
  if (options.ui) front = await serveInterface(resolve(options.ui), server.base);
  browser = await startBrowser(front?.base ?? server.base, 1400, 900, undefined, density);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page } = browser;
  const requests = [];
  let listReads = 0;
  page.socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method !== "Network.requestWillBeSent") return;
    const url = new URL(message.params.request.url);
    if (url.pathname.endsWith("/preview.png")) requests.push(url.searchParams.get("pageId"));
    if (url.pathname.endsWith("/deck/pages")) listReads += 1;
  });
  await page.send("Network.enable");

  // The colour near the right edge of an image names its page.
  const probe = `(() => {
    const w = window.__pages = { colours: ${JSON.stringify(ids.map((_, index) => colour(index)))}, ids: ${JSON.stringify(ids)}, wrong: [], empty: 0, frames: 0, on: false };
    const canvas = new OffscreenCanvas(1, 1), context = canvas.getContext("2d", { willReadFrequently: true });
    w.colour = (image) => {
      context.clearRect(0, 0, 1, 1);
      context.drawImage(image, image.naturalWidth * 0.93, image.naturalHeight * 0.5, 1, 1, 0, 0, 1, 1);
      const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
      return a === 0 ? null : "#" + [r, g, b].map((part) => part.toString(16).padStart(2, "0")).join("");
    };
    // What each visible page shows: the page it is, the colour of its image, its box.
    w.read = () => {
      const view = document.querySelector("#stage-viewport").getBoundingClientRect();
      const shown = [];
      const active = Number(/\\d+/.exec(document.querySelector("#page-stack .page-name.active")?.textContent ?? "")?.[0] ?? 0) - 1;
      const indicator = Number(/^\\d+/.exec(document.querySelector("#page-indicator").textContent.trim())?.[0]) - 1;
      for (const node of document.querySelectorAll("#canvas, #page-stack .page-ghost")) {
        const box = node.getBoundingClientRect();
        if (box.bottom <= view.top || box.top >= view.bottom) continue;
        const own = node.id === "canvas";
        const index = own ? (active >= 0 ? active : indicator) : w.ids.indexOf(node.dataset.pageId);
        const image = own ? document.querySelector("#canvas-image") : node.querySelector("img:not(.page-region)");
        const colour = image && image.complete && image.naturalWidth ? w.colour(image) : null;
        shown.push({ index, own, colour, box: [box.left, box.top, box.width, box.height] });
      }
      return shown;
    };
    const tick = () => {
      if (w.on) {
        w.frames += 1;
        for (const one of w.read()) {
          if (one.colour === null && !one.own) w.empty += 1;
          if (one.colour !== null && one.colour !== w.colours[one.index]) w.wrong.push({ index: one.index, own: one.own, shows: w.colours.indexOf(one.colour), frame: w.frames });
        }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return true;
  })()`;
  await page.evaluate(probe);
  const read = () => page.evaluate(`window.__pages.read()`);
  const watch = async (run) => {
    await page.evaluate(`(() => { Object.assign(window.__pages, { wrong: [], empty: 0, frames: 0, on: true }); return true; })()`);
    await run();
    return page.evaluate(`(() => { const w = window.__pages; w.on = false; return { frames: w.frames, wrong: w.wrong.length, empty: w.empty, first: w.wrong.slice(0, 3) }; })()`);
  };
  const right = (shown) => shown.length > 0 && shown.every((one) => one.colour === colour(one.index));
  /** Waits until every visible page shows its own pixels and the studio is still. */
  async function still(name, ms = 10000) {
    const end = Date.now() + ms;
    let shown;
    while (Date.now() < end) {
      shown = await read();
      const state = await page.evaluate(`document.querySelector("#canvas").dataset.view + "/" + (document.querySelector("#page-stack").dataset.view ?? "settled")`);
      if (right(shown) && state === "settled/settled") return shown;
      await pause(40);
    }
    throw new Error(`Timeout: ${name}: ${JSON.stringify(shown)}`);
  }
  const mouse = (type, x, y, extra = {}) => page.send("Input.dispatchMouseEvent", { type, x, y, ...extra });

  await page.click("#project-add");
  await page.waitFor(`document.querySelector('#project-options [data-project-id="deck"]')`, "deck in the picker");
  await page.click(`#project-options [data-project-id="deck"]`);
  await page.waitFor(`document.querySelector("#canvas-image")?.naturalWidth > 0`, "deck preview", 15000);
  await still("the first view");
  const centre = await page.evaluate(`(() => { const b = document.querySelector("#stage-viewport").getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })()`);
  await mouse("mouseMoved", centre.x, centre.y);
  const wheel = async (count, delta, modifiers = 0, every = 20) => {
    const sent = [];
    for (let index = 0; index < count; index += 1) {
      sent.push(mouse("mouseWheel", centre.x, centre.y, { deltaX: 0, deltaY: delta, modifiers }));
      await pause(every);
    }
    await Promise.all(sent);
  };

  // 1. Rapid scrolls: no frame shows one page in the place of another, and
  // no page moves while its pixels arrive.
  let jump = 0;
  const scrolls = await watch(async () => {
    for (const [count, delta] of [[20, 600], [6, -900], [12, 500], [25, -700], [15, 900]]) {
      await wheel(count, delta);
      await pause(150);
      const before = await read();
      const after = await still("after a scroll");
      for (const one of before) {
        const same = after.find((other) => other.index === one.index);
        if (same) jump = Math.max(jump, ...one.box.map((value, at) => Math.abs(value - same.box[at])));
      }
    }
  });
  check("scrollShowsRightPages", scrolls.wrong === 0 && scrolls.frames > 30, scrolls);
  check("noPositionJump", jump < 0.6, jump);
  const held = await page.evaluate(`({ ghosts: document.querySelectorAll("#page-stack .page-ghost").length, images: document.querySelectorAll("#stage img").length })`);
  check("fewPagesHaveElements", held.ghosts <= 6 && held.images <= 8, held);

  // A page that was in view before has its pixels in each frame of a rapid scroll.
  await wheel(20, -900);
  for (let step = 0; step < 28; step += 1) {
    await wheel(1, 400);
    await pause(130);
    await still("a slow scroll");
  }
  const again = await watch(async () => {
    await wheel(20, -900);
    await wheel(20, 900);
  });
  check("storedPagesShowAtOnce", again.empty === 0 && again.wrong === 0 && again.frames > 10, again);
  await still("after the second scroll");

  // 2. Zoom out and in across several pages.
  const zooms = await watch(async () => {
    await wheel(12, 120, 2);
    await still("zoomed out");
    await wheel(16, -120, 2);
    await still("zoomed in");
  });
  check("zoomShowsRightPages", zooms.wrong === 0, zooms);

  // 3. A click on another page at a chosen zoom: that page stays where it
  // is, and the canvas never shows the pixels of the page before it.
  await page.click("#zoom-fit");
  await pause(300);
  await wheel(4, 120, 2);
  await still("before the page change");
  let moved = 0;
  const changes = await watch(async () => {
    for (let turn = 0; turn < 4; turn += 1) {
      const shown = await still("before a page change");
      const target = shown.filter((one) => !one.own).sort((a, b) => b.box[3] - a.box[3])[turn % 2] ?? shown.find((one) => !one.own);
      await page.click(`#page-stack .page-ghost[data-page-id="${ids[target.index]}"]`);
      await page.waitFor(`document.querySelector("#page-indicator").textContent.trim().startsWith("${target.index + 1} ")`, "the new page");
      const now = (await still("after a page change")).find((one) => one.own);
      moved = Math.max(moved, ...now.box.map((value, at) => Math.abs(value - target.box[at])));
    }
  });
  check("pageChangeNeverShowsTheOtherPage", changes.wrong === 0, changes);
  check("pageChangeKeepsThePlace", moved <= 1.01, moved);

  // 4. A settled page has the pixels of a direct render at the same scale.
  const view = await page.evaluate(`(() => { const b = document.querySelector("#stage-viewport").getBoundingClientRect(); return { top: b.top, bottom: b.bottom }; })()`);
  const span = ({ box }) => [Math.max(view.top, box[1]), Math.min(view.bottom, box[1] + box[3])];
  const height = (one) => span(one)[1] - span(one)[0];
  // The other page with the most height in the view, and a point on its bars.
  // It goes to the middle first, away from the panels at the edges of the view.
  const first = (await still("before the sharp view")).filter((one) => !one.own).sort((a, b) => height(b) - height(a))[0];
  await mouse("mouseWheel", centre.x, centre.y, { deltaX: 0, deltaY: Math.round(first.box[1] + first.box[3] / 2 - centre.y) });
  await pause(200);
  const target = (await still("the page in the middle")).find((one) => one.index === first.index);
  const spot = { x: Math.round(target.box[0] + target.box[2] * 0.25), y: centre.y };
  await mouse("mouseMoved", spot.x, spot.y);
  const sharp = [];
  for (const zoom of [1, 2, 4, 8]) {
    const from = (await read()).find((one) => one.index === target.index).box[2] / SIZE.width;
    const ticks = Math.ceil(Math.abs(Math.log(zoom / from)) / Math.log(1.1));
    for (let index = 0; index < ticks; index += 1) {
      await mouse("mouseWheel", spot.x, spot.y, { deltaX: 0, deltaY: (-100 * Math.log(zoom / from) / Math.log(1.1)) / ticks, modifiers: 2 });
    }
    await pause(200);
    await still(`the sharp view at ${zoom * 100} %`);
    if (zoom * density > 1) {
      await page.waitFor(`document.querySelector('#page-stack .page-ghost[data-page-id="${ids[target.index]}"] .page-region:not([hidden])')`, "a sharp region on another page", 10000).catch(() => undefined);
    }
    const shot = await page.send("Page.captureScreenshot", { format: "png" });
    sharp.push({ zoom, ...await page.evaluate(`(async () => {
      const id = ${JSON.stringify(ids[target.index])}, density = ${density};
      const box = document.querySelector('#page-stack .page-ghost[data-page-id="' + id + '"]').getBoundingClientRect();
      const region = document.querySelector('#page-stack .page-ghost[data-page-id="' + id + '"] .page-region:not([hidden])');
      const scale = Number(region?.dataset.scale ?? 1);
      const load = async (response) => {
        if (!response.ok) throw new Error(await response.text());
        return createImageBitmap(await response.blob(), { colorSpaceConversion: "none" });
      };
      const screen = await load(await fetch("data:image/png;base64,${shot.data}"));
      const direct = await load(await fetch("/api/projects/deck/preview.png?scale=" + scale + "&pageId=" + id));
      const size = { width: 200, height: 160 }, x = Math.round(${spot.x} * density) - 100, y = Math.round(${spot.y} * density) - 80;
      const pixels = (image, left, top) => {
        const canvas = new OffscreenCanvas(size.width, size.height), context = canvas.getContext("2d");
        context.drawImage(image, left, top, size.width, size.height, 0, 0, size.width, size.height);
        return context.getImageData(0, 0, size.width, size.height).data;
      };
      const a = pixels(screen, x, y), b = pixels(direct, x - Math.round(box.left * density), y - Math.round(box.top * density));
      let different = 0, most = 0;
      for (let at = 0; at < a.length; at += 1) { const gap = Math.abs(a[at] - b[at]); if (gap > 2) different += 1; most = Math.max(most, gap); }
      return { region: Boolean(region), scale, different, most, colours: new Set(new Uint32Array(a.buffer)).size };
    })()`) });
  }
  check("settledPageMatchesDirectRender", sharp.every((one) => one.region === one.scale > 1 && one.different === 0 && one.colours > 1), sharp);

  // 5. Edits from outside reach the previews of the other pages.
  await page.click("#zoom-fit");
  await pause(300);
  while (!(await page.evaluate(`document.querySelector("#page-indicator").textContent.trim().startsWith("2 ")`))) {
    const now = Number((await page.evaluate(`document.querySelector("#page-indicator").textContent.trim()`)).split(" ")[0]);
    await page.click(now > 2 ? "#page-previous" : "#page-next");
    await page.waitFor(`!document.querySelector("#page-indicator").textContent.trim().startsWith("${now} ")`, "another page");
  }
  await wheel(8, 120, 2);
  await still("pages 1 to 3 in view");
  const shows = async (index, wanted, ms = 4000) => {
    const end = Date.now() + ms;
    let seen = null;
    while (Date.now() < end) {
      seen = (await read()).find((one) => one.index === index)?.colour ?? null;
      if (seen === wanted) return { passed: true };
      await pause(50);
    }
    return { passed: false, seen, wanted };
  };
  const paint = (index, fill) => ({ op: "update", id: fills[index], fill });
  await outside(paint(0, "#00ff00"));
  const rootEdit = await shows(0, "#00ff00");
  check("outsideEditOfTheRootPageShows", rootEdit.passed, rootEdit);
  await outside(paint(2, "#0000ff"), ids[2]);
  const pageEdit = await shows(2, "#0000ff");
  check("outsideEditOfAnotherPageShows", pageEdit.passed, pageEdit);
  // Undo and a new edit give the same version number to other content.
  await call("/undo", { actor });
  await outside(paint(2, "#ff00ff"), ids[2]);
  const reused = await shows(2, "#ff00ff");
  check("reusedVersionNumberShowsTheNewContent", reused.passed, reused);

  // 6. A studio edit goes to the shown page and renders no other page.
  await pause(600);
  const layers = async (index) => (await documentOf(ids[index])).layers.length;
  const counts = await Promise.all([0, 1, 2].map(layers));
  requests.length = 0;
  await page.click(`.shape-preset[data-shape="rect"]`);
  for (let tries = 0; await layers(1) === counts[1] && tries < 100; tries += 1) await pause(50);
  await pause(800);
  check("studioEditReachesTheShownPage", JSON.stringify(await Promise.all([0, 1, 2].map(layers))) === JSON.stringify([counts[0], counts[1] + 1, counts[2]]));
  check("studioEditRendersNoOtherPage", requests.length > 0 && requests.every((id) => id === ids[1]), requests.map((id) => ids.indexOf(id)));

  const picture = await page.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(dirname(output), "page-view.png"), Buffer.from(picture.data, "base64"));
  const errors = page.events.filter((entry) => /error|exception|failed/i.test(entry));
  check("noConsoleErrors", errors.length === 0, errors);

  // 7. Without the event connection the studio polls. The same version number
  // with other content shows then too, on another page and on the canvas.
  await page.send("Network.setBlockedURLs", { urls: ["*/api/events*"] });
  await page.send("Page.reload");
  await pause(300);
  await page.waitFor(`document.querySelector("#canvas-image")?.naturalWidth > 0 && document.querySelector("#page-indicator").textContent.trim().startsWith("2 ")`, "page 2 after the reload", 15000);
  await page.evaluate(probe);
  await page.click("#zoom-fit");
  await mouse("mouseMoved", centre.x, centre.y);
  await wheel(8, 120, 2);
  const nextPoll = async () => {
    const before = listReads;
    for (const end = Date.now() + 15000; listReads === before && Date.now() < end;) await pause(20);
    await pause(150);
  };
  const polled = {};
  for (const index of [2, 1]) {
    await outside(paint(index, "#0000ff"), ids[index]);
    const edit = await shows(index, "#0000ff", 12000);
    const { version } = (await call("/pages")).pages[index];
    await nextPoll();
    await call("/undo", { actor });
    await outside(paint(index, "#ff00ff"), ids[index]);
    const sameVersion = (await call("/pages")).pages[index].version === version;
    polled[`page ${index + 1}`] = { edit, sameVersion, reused: await shows(index, "#ff00ff", 12000) };
  }
  check("reusedVersionNumberShowsWhilePolling",
    Object.values(polled).every((one) => one.edit.passed && one.sameVersion && one.reused.passed), polled);
  result.ok = failures.length === 0;
} catch (error) {
  failures.push(String(error.stack ?? error));
  if (browser) {
    const shot = await browser.page.send("Page.captureScreenshot", { format: "png" }).catch(() => null);
    if (shot) writeFileSync(join(dirname(output), "page-view-failure.png"), Buffer.from(shot.data, "base64"));
  }
} finally {
  result.failures = failures;
  writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
  try { await browser?.close(); } finally { front?.stop(); await server.stop(); }
}
console.log(JSON.stringify(result, null, 2));
if (failures.length > 0) process.exitCode = 1;
