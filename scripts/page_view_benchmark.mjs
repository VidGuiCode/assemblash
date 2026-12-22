// Measure zoom, pan and scroll in projects with many pages, in a real browser.
//
// The script makes one project for each page count (A4 pages with a photo,
// text, a path and a shadow) and the single-page `heavy` project. It opens
// each one in the embedded studio and sends real wheel and mouse input. For
// each gesture it records the frame gaps, the time until each visible page is
// sharp, the preview requests, the decoded image bytes and the memory.
//
//   node scripts/page_view_benchmark.mjs --binary <assemblash> \
//     --fixture <folder> --output <result.json>
//
// The fixture folder is made on the first run and used again after that. Give
// the same fixture folder, host and browser to each build that you compare.
//
//   --pages 1,10,50,100   the page counts; add `heavy` for the heavy project
//   --long                more zoom steps, and three scrolls end to end
//   --density 1.25        the device pixel ratio
//   --throttle 6          slow the main thread of the page down by this factor
//   --ui <folder>         use this interface build, not the embedded one
//   --trace <folder>      write one browser trace for each project
//
// A headless browser without a graphics processor draws in software. Its
// frame gaps compare two builds on one host. They are not the frame rate of a
// person's screen.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer, request as httpRequest } from "node:http";
import { createServer as createTcpServer } from "node:net";
import { cpus, loadavg, platform, tmpdir, totalmem } from "node:os";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { deflateSync, crc32 } from "node:zlib";
import { startBrowser } from "../ui/browser-harness.mjs";

const options = {};
for (let at = 2; at < process.argv.length; at += 1) {
  const name = process.argv[at];
  assert.ok(name.startsWith("--"), `Unknown argument ${name}`);
  const value = process.argv[at + 1];
  if (value === undefined || value.startsWith("--")) options[name.slice(2)] = true;
  else { options[name.slice(2)] = value; at += 1; }
}
for (const key of ["binary", "fixture", "output"]) assert.ok(typeof options[key] === "string", `Require --${key}`);
const binary = resolve(options.binary);
const fixture = resolve(options.fixture);
const output = resolve(options.output);
const long = options.long === true;
const density = Number(options.density ?? 1);
const throttle = Number(options.throttle ?? 1);
const names = String(options.pages ?? "1,10,50,100").split(",");
const fixtureNames = ["1", "10", "50", "100", "heavy"];
for (const name of names) assert.ok(fixtureNames.includes(name), `--pages takes ${fixtureNames.join(", ")}`);
const projectId = (name) => name === "heavy" ? "heavy" : `a4-${name.padStart(3, "0")}`;
const repo = resolve(import.meta.dirname, "..");
const env = { ...process.env };
for (const key of ["ASSEMBLASH_WORKSPACE", "ASSEMBLASH_FONT_STORE", "ASSEMBLASH_BIND", "ASSEMBLASH_TOKEN"]) delete env[key];
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
mkdirSync(dirname(output), { recursive: true });

function cli(...args) {
  const run = spawnSync(binary, args.map(String), { env, encoding: "utf8", windowsHide: true, timeout: 60000 });
  assert.equal(run.status, 0, `${args[0]}: ${run.stderr}`);
  return run.stdout.trim();
}

async function freePort() {
  const probe = createTcpServer();
  await new Promise((done) => probe.listen(0, "127.0.0.1", done));
  const { port } = probe.address();
  await new Promise((done) => probe.close(done));
  return port;
}

async function serve(workspace) {
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(binary, ["serve", "--workspace", workspace, "--port", String(port), "--reclaim-stale-locks"],
    { env, stdio: "ignore", windowsHide: true });
  for (let tries = 0; ; tries += 1) {
    try { if ((await fetch(`${base}/api/version`)).ok) break; } catch { /* not yet */ }
    assert.ok(child.exitCode === null && tries < 300, "the server did not start");
    await pause(50);
  }
  return {
    base,
    child,
    async stop() {
      try {
        await fetch(`${base}/api/shutdown`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
      } catch { /* already gone */ }
      for (let tries = 0; child.exitCode === null && tries < 60; tries += 1) await pause(50);
      if (child.exitCode === null) child.kill();
    },
  };
}

// --- the fixture --------------------------------------------------------------

/** A picture with photo-like colour and grain, always the same for one seed. */
function photo(width, height, seed) {
  let state = (seed * 2654435761) >>> 0 || 1;
  const random = () => {
    state ^= state << 13; state >>>= 0;
    state ^= state >>> 17;
    state ^= state << 5; state >>>= 0;
    return state;
  };
  const wave = [0, 1, 2].map(() => [2 + (random() % 5), 2 + (random() % 5), (random() % 628) / 100]);
  const rows = Buffer.alloc((width * 3 + 1) * height);
  let at = 0;
  for (let y = 0; y < height; y += 1) {
    rows[at++] = 0;
    for (let x = 0; x < width; x += 1) {
      const grain = random();
      for (let channel = 0; channel < 3; channel += 1) {
        const [across, down, phase] = wave[channel];
        const tone = 128 + 90 * Math.sin((across * x) / width * 3.1 + (down * y) / height * 3.1 + phase);
        rows[at++] = Math.max(0, Math.min(255, Math.round(tone) + ((grain >>> (channel * 4)) & 7)));
      }
    }
  }
  const chunk = (type, body) => {
    const head = Buffer.alloc(8);
    head.writeUInt32BE(body.length, 0);
    head.write(type, 4, "latin1");
    const end = Buffer.alloc(4);
    end.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), body])) >>> 0, 0);
    return Buffer.concat([head, body, end]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header), chunk("IDAT", deflateSync(rows, { level: 6 })), chunk("IEND", Buffer.alloc(0)),
  ]);
}

const PHOTOS = 6;
/** The layer of `pageLayers` that gets the shadow. A create takes no effects. */
const CARD = 3;
const SHADOW = [{ type: "dropShadow", dx: 0, dy: 12, blur: 18, color: "#00000055" }];

/** One operation that makes a layer. */
const make = (type, x, y, width, height, more) =>
  ({ op: "create", position: { at: "root" }, transform: { x, y, width, height }, type, ...more });

function pageLayers(number, assets) {
  const words = "Every page holds a photograph, a heading, body text, a path and a card with a shadow. ";
  return [
    make("image", 90, 90, 1060, 707, { asset: assets[number % assets.length], fit: "cover" }),
    make("text", 90, 840, 1060, 110, { text: `Page ${number + 1}`, fontFamily: "Montserrat", fontWeight: 800, fontSize: 84, color: "#1d2433" }),
    make("text", 90, 970, 620, 420, { text: words.repeat(4), fontFamily: "Inter", fontSize: 24, color: "#333a48", lineHeight: 1.4 }),
    make("shape", 780, 980, 370, 300, {
      shape: { kind: "rect", cornerRadius: 24 }, fill: "#ffffff",
    }),
    make("shape", 830, 1030, 270, 200, {
      shape: { kind: "path", d: "M 0 100 C 45 0 90 0 135 100 C 180 200 225 200 270 100 L 270 200 L 0 200 Z" },
      fill: ["#d9553b", "#3b7dd9", "#3bb58a", "#b58a3b"][number % 4],
    }),
    make("text", 90, 1620, 1060, 50, { text: `Footer of page ${number + 1}`, fontFamily: "Inter", fontSize: 20, color: "#8088a0" }),
  ];
}

async function buildFixture() {
  // Made in the temporary folder: each write waits for the disk, and that
  // folder is often on the faster one.
  const making = mkdtempSync(join(tmpdir(), "assemblash-page-view-fixture-"));
  cli("workspace", "--workspace", making);
  writeFileSync(join(making, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
  for (const font of ["Inter-Regular.ttf", "Montserrat-ExtraBold.ttf"]) {
    cli("font", "add", join(repo, "examples", "fonts", font), "--license", "OFL-1.1", "--font-store", join(making, "fonts"));
  }
  const photos = Array.from({ length: PHOTOS }, (_, index) => photo(1800, 1200, index + 1));
  for (const name of fixtureNames) {
    const heavy = name === "heavy";
    cli("new", join(making, "projects", projectId(name)), "--width", heavy ? 3000 : 1240, "--height", heavy ? 3000 : 1754,
      "--background", heavy ? "#1e2228" : "#ffffff", "--name", heavy ? "Heavy" : `A4 ${name}`);
  }
  const server = await serve(making);
  const call = async (path, body, type = "application/json") => {
    const response = await fetch(server.base + path, {
      method: "POST", headers: { "content-type": type }, body: type === "application/json" ? JSON.stringify(body) : body,
    });
    const answer = await response.json();
    assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
    return answer;
  };
  const batch = async (root, page, commands) => {
    const query = page ? `?pageId=${page}` : "";
    const { version } = await (await fetch(`${server.base}${root}/document${query}`)).json();
    return call(`${root}/operation-batches`, {
      label: "fixture", expectedVersion: version, commands, actor: { kind: "script" }, ...(page ? { pageId: page } : {}),
    });
  };
  try {
    for (const name of fixtureNames) {
      const root = `/api/projects/${projectId(name)}`;
      const upload = async (page) => {
        const assets = [];
        for (const [index, bytes] of photos.entries()) {
          const query = `filename=photo-${index}.png${page ? `&pageId=${page}` : ""}`;
          assets.push((await call(`${root}/assets?${query}`, bytes, "image/png")).asset.id);
        }
        return assets;
      };
      if (name === "heavy") {
        const assets = await upload(null);
        const operations = [];
        for (let index = 0; index < 12; index += 1) {
          operations.push(make("image", 60 + (index % 4) * 730, 60 + Math.floor(index / 4) * 980, 700, 700,
            { asset: assets[index % PHOTOS], fit: "cover" }));
        }
        for (let index = 0; index < 40; index += 1) {
          operations.push(make("text", 60 + (index % 4) * 730, 790 + Math.floor(index / 4) * 220, 700, 60,
            { text: `Label ${index} with body text`, fontFamily: index % 2 ? "Inter" : "Montserrat", fontWeight: index % 2 ? 400 : 800, fontSize: 34, color: "#f2f2f2" }));
        }
        await batch(root, null, operations);
        continue;
      }
      const count = Number(name);
      for (let index = 1; index < count; index += 1) {
        await call(`${root}/pages`, { action: "insert", actor: { kind: "script" } });
      }
      const { pages } = await (await fetch(`${server.base}${root}/pages`)).json();
      assert.equal(pages.length, count);
      for (const [index, page] of pages.entries()) {
        // Each page lists the one photo that it uses. The file is shared.
        const query = `filename=photo.png&pageId=${page.pageId}`;
        const asset = (await call(`${root}/assets?${query}`, photos[index % PHOTOS], "image/png")).asset.id;
        const { created } = await batch(root, page.pageId, pageLayers(index, [asset]));
        await batch(root, page.pageId, [{ op: "update", id: created[CARD], effects: SHADOW }]);
      }
    }
  } finally {
    await server.stop();
  }
  const partial = `${fixture}.part`;
  rmSync(partial, { recursive: true, force: true });
  cpSync(making, partial, { recursive: true });
  renameSync(partial, fixture);
  rmSync(making, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
}

// --- another interface build --------------------------------------------------

/** Serves `folder` in front of the engine: same API, another interface. */
async function serveInterface(folder, engine) {
  const target = new URL(engine);
  const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
  const server = createServer((incoming, outgoing) => {
    const { pathname } = new URL(incoming.url, "http://localhost");
    const file = join(folder, normalize(pathname === "/" ? "/index.html" : pathname));
    if (!pathname.startsWith("/api/") && file.startsWith(folder) && existsSync(file) && statSync(file).isFile()) {
      outgoing.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream", "cache-control": "no-cache" });
      outgoing.end(readFileSync(file));
      return;
    }
    const headers = { ...incoming.headers, host: target.host };
    if (headers.origin) headers.origin = target.origin;
    const upstream = httpRequest({ host: target.hostname, port: target.port, path: incoming.url, method: incoming.method, headers }, (answer) => {
      outgoing.writeHead(answer.statusCode, answer.headers);
      answer.pipe(outgoing);
    });
    upstream.on("error", () => outgoing.destroy());
    // The page cancelled the request: the engine must see that too.
    outgoing.on("close", () => upstream.destroy());
    incoming.pipe(upstream);
  });
  const port = await freePort();
  await new Promise((done) => server.listen(port, "127.0.0.1", done));
  return { base: `http://127.0.0.1:${port}`, stop: () => { server.closeAllConnections(); server.close(); } };
}

// --- what the page records ----------------------------------------------------

const RECORDER = `(() => {
  const r = window.__bench = { frames: [], blank: [], long: 0, on: false, ended: 0, activeSharp: null, allSharp: null, lastLoad: 0 };
  const screenBox = () => {
    const v = document.querySelector("#stage-viewport"), b = v.getBoundingClientRect();
    return { left: b.left + v.clientLeft, top: b.top + v.clientTop, right: b.left + v.clientLeft + v.clientWidth, bottom: b.top + v.clientTop + v.clientHeight };
  };
  // The visible pages: whether each one shows pixels, and whether it is sharp.
  r.pages = () => {
    const view = screenBox();
    const found = [];
    for (const page of document.querySelectorAll("#canvas, #page-stack .page-ghost")) {
      const box = page.getBoundingClientRect();
      const left = Math.max(view.left, box.left), top = Math.max(view.top, box.top);
      const right = Math.min(view.right, box.right), bottom = Math.min(view.bottom, box.bottom);
      if (right - left < 2 || bottom - top < 2) continue;
      const images = page.id === "canvas"
        ? [...page.querySelectorAll(":scope > #canvas-image, :scope > #canvas-region")]
        : [...page.querySelectorAll("img")];
      let any = false, sharp = false;
      for (const image of images) {
        if (image.hidden || !image.naturalWidth) continue;
        const b = image.getBoundingClientRect();
        if (!b.width) continue;
        any = true;
        const covers = b.left <= left + 1.5 && b.top <= top + 1.5 && b.right >= right - 1.5 && b.bottom >= bottom - 1.5;
        if (covers && image.naturalWidth / b.width >= devicePixelRatio * 0.99) sharp = true;
      }
      found.push({ active: page.id === "canvas", any, sharp });
    }
    return found;
  };
  const tick = (time) => {
    if (r.on) {
      r.frames.push(time);
      if (r.ended) {
        const pages = r.pages();
        const now = performance.now();
        if (r.activeSharp === null && pages.every((p) => !p.active || p.sharp)) r.activeSharp = now - r.ended;
        if (pages.every((p) => p.sharp)) { if (r.allSharp === null) r.allSharp = now - r.ended; } else r.allSharp = null;
      } else if (r.frames.length % 6 === 0) {
        const pages = r.pages();
        r.blank.push(pages.length ? pages.filter((p) => !p.any).length / pages.length : 0);
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  new PerformanceObserver((list) => { for (const e of list.getEntries()) if (r.on) r.long += e.duration; }).observe({ type: "longtask" });
  r.begin = () => { Object.assign(r, { frames: [], blank: [], long: 0, ended: 0, activeSharp: null, allSharp: null, on: true }); };
  r.finish = () => { r.on = false; return { frames: r.frames, blank: r.blank, long: r.long, activeSharp: r.activeSharp, allSharp: r.allSharp, endedAt: r.ended }; };
  r.images = () => {
    let count = 0, bytes = 0;
    for (const image of document.querySelectorAll("#stage img")) {
      if (!image.naturalWidth) continue;
      count += 1; bytes += image.naturalWidth * image.naturalHeight * 4;
    }
    return { count, bytes, nodes: document.querySelectorAll("#page-stack *").length, ghosts: document.querySelectorAll("#page-stack .page-ghost").length };
  };
  return true;
})()`;

/** How long nothing may arrive before a step ends. The studio waits 110 ms for a still view. */
const QUIET_MS = 500;

const round = (value, digits = 0) => value === null || value === undefined ? null : Number(value.toFixed(digits));
const mebibytes = (bytes) => round(bytes / 1048576, 1);

/** Private memory of the browser and its helpers, on Linux. */
function browserMemory(root) {
  if (platform() !== "linux") return null;
  const parents = new Map();
  for (const entry of readdirSync("/proc")) {
    if (!/^\d+$/.test(entry)) continue;
    try {
      const text = readFileSync(`/proc/${entry}/stat`, "latin1");
      parents.set(Number(entry), Number(text.slice(text.lastIndexOf(")") + 2).split(" ")[1]));
    } catch { /* the process ended */ }
  }
  const family = new Set([root]);
  for (let before = -1; before !== family.size;) {
    before = family.size;
    for (const [pid, parent] of parents) if (family.has(parent)) family.add(pid);
  }
  let total = 0;
  for (const pid of family) {
    try {
      const text = readFileSync(`/proc/${pid}/status`, "latin1");
      for (const name of ["RssAnon", "RssShmem"]) total += Number(new RegExp(`${name}:\\s+(\\d+)`).exec(text)?.[1] ?? 0) * 1024;
    } catch { /* the process ended */ }
  }
  return total;
}

async function measure(name, engine, base) {
  const opened = Date.now();
  const browser = await startBrowser(base);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page, child } = browser;
  const result = { project: projectId(name), steps: {} };
  const network = { sent: 0, bytes: 0, pages: new Map(), open: new Set(), cancelled: 0, last: Date.now() };
  let traceDone;
  const trace = [];
  page.socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method === "Network.requestWillBeSent") {
      const url = new URL(message.params.request.url);
      if (!url.pathname.endsWith("/preview.png")) return;
      network.sent += 1;
      network.last = Date.now();
      network.open.add(message.params.requestId);
      const key = url.searchParams.get("pageId") ?? "root";
      network.pages.set(key, (network.pages.get(key) ?? 0) + 1);
    } else if (message.method === "Network.loadingFinished" || message.method === "Network.loadingFailed") {
      if (!network.open.delete(message.params.requestId)) return;
      network.last = Date.now();
      if (message.params.canceled) network.cancelled += 1;
      network.bytes += message.params.encodedDataLength ?? 0;
    } else if (message.method === "Tracing.dataCollected") trace.push(...message.params.value);
    else if (message.method === "Tracing.tracingComplete") traceDone?.();
  });
  let peak = 0;
  const sampler = setInterval(() => { peak = Math.max(peak, browserMemory(child.pid) ?? 0); }, 250);
  const metrics = async () => Object.fromEntries((await page.send("Performance.getMetrics")).metrics.map((one) => [one.name, one.value]));
  const mouse = (type, x, y, extra = {}) => page.send("Input.dispatchMouseEvent", { type, x, y, ...extra });

  /** Runs one gesture and records it until each visible page is sharp or nothing more arrives. */
  async function step(title, run) {
    const before = { ...network, pages: new Map(network.pages) };
    const start = await metrics();
    await page.evaluate(`window.__bench.begin()`);
    const from = Date.now();
    await run();
    await page.evaluate(`(window.__bench.ended = performance.now(), true)`);
    const ended = Date.now();
    for (;;) {
      await pause(50);
      const now = Date.now();
      const sharp = await page.evaluate(`window.__bench.allSharp !== null`);
      const quiet = network.open.size === 0 && now - Math.max(network.last, ended) > QUIET_MS;
      if ((quiet && now - ended > QUIET_MS) || now - ended > 20000) break;
      if (sharp && now - ended > QUIET_MS && network.open.size === 0) break;
    }
    const record = await page.evaluate(`window.__bench.finish()`);
    const end = await metrics();
    const images = await page.evaluate(`window.__bench.images()`);
    const gaps = record.frames.slice(1).map((time, index) => time - record.frames[index]);
    const during = gaps.filter((_, index) => record.frames[index] <= record.endedAt).sort((a, b) => a - b);
    const after = gaps.filter((_, index) => record.frames[index] > record.endedAt);
    const at = (list, part) => list.length ? list[Math.min(list.length - 1, Math.floor(list.length * part))] : 0;
    result.steps[title] = {
      zoom: await page.evaluate(`document.querySelector("#zoom-value")?.textContent.trim()`),
      gestureMs: ended - from,
      frames: during.length,
      frameMedianMs: round(at(during, 0.5), 1),
      frameP95Ms: round(at(during, 0.95), 1),
      frameMaxMs: round(during.at(-1) ?? 0, 1),
      missedFrames: during.reduce((sum, gap) => sum + Math.max(0, Math.round(gap / (1000 / 60)) - 1), 0),
      settleMaxMs: round(Math.max(0, ...after), 1),
      longTaskMs: round(record.long),
      activeSharpMs: round(record.activeSharp),
      allSharpMs: round(record.allSharp),
      blankShare: round(record.blank.length ? record.blank.reduce((a, b) => a + b, 0) / record.blank.length : 0, 2),
      requests: network.sent - before.sent,
      cancelled: network.cancelled - before.cancelled,
      requestedPages: [...network.pages].filter(([key, count]) => count !== (before.pages.get(key) ?? 0)).length,
      receivedMiB: mebibytes(network.bytes - before.bytes),
      layoutMs: round((end.LayoutDuration - start.LayoutDuration) * 1000),
      styleMs: round((end.RecalcStyleDuration - start.RecalcStyleDuration) * 1000),
      scriptMs: round((end.ScriptDuration - start.ScriptDuration) * 1000),
      loadedImages: images.count,
      decodedMiB: mebibytes(images.bytes),
      stackNodes: images.nodes,
    };
    // Sharpness for each page, for a view that never became sharp.
    if (record.allSharp === null) result.steps[title].notSharp = await page.evaluate(`window.__bench.pages().filter((p) => !p.sharp).length`);
  }

  try {
    await page.send("Network.enable", { maxTotalBufferSize: 1000000, maxResourceBufferSize: 500000 });
    await page.send("Performance.enable");
    if (density !== 1) await page.send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 900, deviceScaleFactor: density, mobile: false });
    if (throttle !== 1) await page.send("Emulation.setCPUThrottlingRate", { rate: throttle });
    await page.evaluate(RECORDER);
    if (typeof options.trace === "string") {
      await page.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "cc", "blink.image_decoding"] } });
    }
    await page.click("#project-add");
    await page.waitFor(`document.querySelector('#project-options [data-project-id="${result.project}"]')`, "the project in the picker");
    await step("open", async () => {
      await page.click(`#project-options [data-project-id="${result.project}"]`);
      await page.waitFor(`document.querySelector("#canvas-image")?.naturalWidth > 0`, "the first preview", 60000);
    });
    const centre = await page.evaluate(`(() => { const b = document.querySelector("#stage-viewport").getBoundingClientRect(); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }; })()`);
    // Near the bottom edge of the first page: a zoom there and a pan up bring
    // the next page into view, so the gestures cross a page edge.
    centre.y = await page.evaluate(`Math.round(document.querySelector("#canvas").getBoundingClientRect().bottom - 24)`);
    await mouse("mouseMoved", centre.x, centre.y);
    const scale = () => page.evaluate(`document.querySelector("#canvas").getBoundingClientRect().width / ${name === "heavy" ? 3000 : 1240}`);
    // Sent at a fixed pace. A page that is busy does not slow the input down.
    const wheel = async (count, delta, every, modifiers = 0) => {
      const sent = [];
      for (let index = 0; index < count; index += 1) {
        sent.push(mouse("mouseWheel", centre.x, centre.y, { deltaX: 0, deltaY: delta, modifiers }));
        await pause(every);
      }
      await Promise.all(sent);
    };
    const zoomTo = async (wanted) => {
      const ticks = Math.log(wanted / await scale()) / Math.log(1.1);
      const count = Math.max(1, Math.ceil(Math.abs(ticks)));
      await wheel(count, (-100 * ticks) / count, 25, 2);
    };
    const pan = async (dx, dy) => {
      const moves = 45;
      await mouse("mousePressed", centre.x, centre.y, { button: "middle", buttons: 4, clickCount: 1 });
      const sent = [];
      for (let index = 1; index <= moves; index += 1) {
        sent.push(mouse("mouseMoved", centre.x + Math.round((dx * index) / moves), centre.y + Math.round((dy * index) / moves), { button: "middle", buttons: 4 }));
        await pause(16);
      }
      await Promise.all(sent);
      await mouse("mouseReleased", centre.x + dx, centre.y + dy, { button: "middle", buttons: 0, clickCount: 1 });
      await mouse("mouseMoved", centre.x, centre.y);
    };
    await step("zoomTo100", () => zoomTo(1));
    // Up, so the next page comes into view.
    await step("pan100", () => pan(-40, -420));
    await step("zoomTo400", () => zoomTo(4));
    await step("pan400", () => pan(-200, -400));
    if (long) {
      await step("zoomTo800", () => zoomTo(8));
      await step("pan800", () => pan(200, -400));
    }
    await step("zoomTo10", () => zoomTo(0.1));
    await step("fit", () => page.click("#zoom-fit"));
    await step("zoomTo50", () => zoomTo(0.5));
    // From the first page: the wheel covers the project, or 90 000 pixels.
    const range = async () => page.evaluate(`(() => { const v = document.querySelector("#stage-viewport"); return { top: v.scrollTop, room: v.scrollHeight - v.clientHeight }; })()`);
    const scrollTo = async (target) => {
      const { top, room } = await range();
      const distance = (target === "end" ? room : 0) - top;
      const count = long ? 80 : 40;
      await wheel(count, distance / count, 25);
      // A smooth wheel scroll continues after the last tick.
      for (let last = NaN, now = (await range()).top; now !== last;) { last = now; await pause(60); now = (await range()).top; }
    };
    for (let turn = 1; turn <= (long ? 3 : 1); turn += 1) {
      await step(`scrollDown${turn}`, () => scrollTo("end"));
      await step(`scrollUp${turn}`, () => scrollTo("start"));
      await page.send("HeapProfiler.collectGarbage");
      result.steps[`scrollUp${turn}`].memoryMiB = mebibytes(browserMemory(child.pid) ?? 0);
    }
    await pause(500);
    const last = await metrics();
    result.memory = { peakMiB: mebibytes(peak), endMiB: mebibytes(browserMemory(child.pid) ?? 0), heapMiB: mebibytes(last.JSHeapUsedSize), domNodes: last.Nodes };
    if (platform() === "linux") {
      const status = readFileSync(`/proc/${engine.pid}/status`, "latin1");
      result.memory.enginePeakMiB = round(Number(/VmHWM:\s+(\d+)/.exec(status)?.[1] ?? 0) / 1024, 1);
    }
    result.requests = network.sent;
    result.errors = page.events.filter((entry) => /error|exception|failed/i.test(entry));
    if (typeof options.trace === "string") {
      const complete = new Promise((done) => { traceDone = done; });
      await page.send("Tracing.end");
      await complete;
      mkdirSync(resolve(options.trace), { recursive: true });
      writeFileSync(join(resolve(options.trace), `${result.project}.json`), JSON.stringify({ traceEvents: trace }));
    }
  } finally {
    clearInterval(sampler);
    await browser.close();
  }
  result.totalSeconds = round((Date.now() - opened) / 1000, 1);
  return result;
}

const report = { check: "pageView", startedAt: new Date().toISOString(), long, density, throttle, conditions: {}, projects: {} };
if (!existsSync(join(fixture, "projects"))) {
  const from = Date.now();
  await buildFixture();
  report.fixtureSeconds = round((Date.now() - from) / 1000, 1);
}
// The run changes the workspace state, so it works on a copy in the
// temporary folder of the system.
const workspace = mkdtempSync(join(tmpdir(), "assemblash-page-view-"));
let server;
let front;
try {
  for (const entry of ["config.toml", "fonts"]) cpSync(join(fixture, entry), join(workspace, entry), { recursive: true });
  for (const name of names) cpSync(join(fixture, "projects", projectId(name)), join(workspace, "projects", projectId(name)), { recursive: true });
  server = await serve(workspace);
  if (typeof options.ui === "string") front = await serveInterface(resolve(options.ui), server.base);
  const version = await (await fetch(`${server.base}/api/version`)).json();
  report.conditions = {
    version: version.version, binary, interface: front ? resolve(options.ui) : "embedded",
    platform: platform(), processor: cpus()[0]?.model, threads: cpus().length, memoryGiB: round(totalmem() / 2 ** 30, 1),
    browser: process.env.ASSEMBLASH_TEST_BROWSER ?? "installed", acceleration: "off (headless, --disable-gpu)",
    viewport: "1400x900", density, loadBefore: loadavg().map((one) => round(one, 2)),
  };
  for (const name of names) {
    report.projects[name] = await measure(name, server.child, front?.base ?? server.base);
    writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
  }
  report.conditions.loadAfter = loadavg().map((one) => round(one, 2));
  report.ok = true;
} finally {
  writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
  front?.stop();
  await server?.stop();
  rmSync(workspace, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
}

for (const [name, project] of Object.entries(report.projects)) {
  console.log(`\n${name} page(s): peak ${project.memory.peakMiB} MiB, end ${project.memory.endMiB} MiB, ${project.requests} requests, ${project.totalSeconds} s`);
  console.table(Object.fromEntries(Object.entries(project.steps).map(([title, one]) => [title, {
    p95: one.frameP95Ms, max: one.frameMaxMs, missed: one.missedFrames, settle: one.settleMaxMs, active: one.activeSharpMs, all: one.allSharpMs,
    blank: one.blankShare, requests: one.requests, layout: one.layoutMs, style: one.styleMs, script: one.scriptMs, decoded: one.decodedMiB, nodes: one.stackNodes,
  }])));
}
