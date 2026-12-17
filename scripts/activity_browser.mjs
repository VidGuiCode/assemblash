// Check Studio's event stream against the embedded editor and a real MCP relay.
// Run with --binary PATH --workspace EMPTY_DIRECTORY --output PATH.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { once } from "node:events";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join, resolve } from "node:path";
import { setTimeout as pause } from "node:timers/promises";
import { parseArgs } from "node:util";
import { startBrowser } from "../ui/browser-harness.mjs";
import { Mcp } from "./browser_mcp.mjs";

const { values } = parseArgs({ options: {
  binary: { type: "string" }, workspace: { type: "string" }, output: { type: "string" },
  "check-local-latency": { type: "boolean" }, "ui-dir": { type: "string" },
} });
const binary = resolve(values.binary);
const workspace = resolve(values.workspace);
const output = resolve(values.output);
const project = join(workspace, "projects", "card");
assert.ok(!existsSync(join(workspace, "projects")) && !existsSync(join(workspace, "config.toml")), "Use a fresh workspace");
mkdirSync(dirname(output), { recursive: true });
const env = { ...process.env };
for (const key of Object.keys(env)) if (key.startsWith("ASSEMBLASH_")) delete env[key];

function cli(...args) {
  const result = spawnSync(binary, args, { env, windowsHide: true, encoding: "utf8", timeout: 30000 });
  assert.equal(result.status, 0, `${args[0]}: ${result.stderr}`);
  return result.stdout.trim();
}
const report = {
  ok: false, check: "activity", binaryVersion: cli("--version"),
  binarySha256: createHash("sha256").update(readFileSync(binary)).digest("hex"),
  checks: {}, samples: [],
};
const token = randomBytes(32).toString("hex");
cli("workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), `open-browser = false\nbind = "127.0.0.1"\ntoken = "${token}"\n`);
cli("new", project, "--width", "400", "--height", "300", "--background", "#ffffff", "--name", "Card");
cli("add-rect", project, "--x", "40", "--y", "40", "--width", "120", "--height", "80", "--fill", "#336699");

const probe = createServer();
await new Promise((done) => probe.listen(0, "127.0.0.1", done));
const { port } = probe.address();
await new Promise((done) => probe.close(done));
const base = `http://127.0.0.1:${port}`;
const headers = { authorization: `Bearer ${token}` };
let server, browser, page, mcp;

async function startServer() {
  const args = ["serve", "--workspace", workspace, "--port", String(port), "--friendly"];
  if (values["ui-dir"]) args.push("--ui-dir", resolve(values["ui-dir"]));
  server = spawn(binary, args, {
    env, stdio: "ignore", windowsHide: true,
  });
  const until = Date.now() + 30000;
  while (Date.now() < until) {
    if (server.exitCode !== null) throw new Error(`server exited ${server.exitCode}`);
    try {
      const response = await fetch(base + "/api/version", { headers });
      if (response.ok) {
        await response.json();
        return;
      }
    } catch { /* The process is still starting. */ }
    await pause(40);
  }
  throw new Error("server did not start");
}

async function stopServer() {
  mcp?.close();
  mcp = undefined;
  if (!server || server.exitCode !== null) return;
  await fetch(base + "/api/shutdown", {
    method: "POST", headers: { ...headers, "content-type": "application/json" }, body: "{}",
  }).catch(() => undefined);
  const until = Date.now() + 10000;
  while (server.exitCode === null && Date.now() < until) await pause(30);
  if (server.exitCode === null) {
    server.kill();
    throw new Error("server shutdown blocked by an open stream");
  }
  assert.equal(server.exitCode, 0, "clean server shutdown");
}

async function api(path, body) {
  const response = await fetch(base + path, body ? {
    method: "POST", headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify(body),
  } : { headers });
  const value = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(value)}`);
  return value;
}

// Date.now() and the server's committedAt use the same local system clock.
// Capture both the first updated canvas overlay and the decoded PNG. The test
// does not infer a latency from a sleep, a CDP round trip or an MCP response.
function observeActivity() {
  const probe = window.activityProbe = {
    messages: [], opened: 0, lists: 0, listsRead: 0, marks: [], loads: [], reads: [], tabsSaved: 0,
  };
  const Original = window.EventSource;
  window.EventSource = class extends Original {
    constructor(url, options) {
      super(url, options);
      this.addEventListener("open", () => probe.opened++);
      this.addEventListener("message", (e) => {
        const payload = JSON.parse(e.data);
        probe.messages.push({ type: payload.type, cursor: e.lastEventId, at: Date.now(),
          tx: payload.activity?.transaction, committed: payload.activity?.committedAt,
          tools: payload.agents?.map((agent) => agent.tool) });
      });
    }
  };
  const request = window.fetch.bind(window);
  window.fetch = async (...args) => {
    const url = new URL(args[0] instanceof Request ? args[0].url : args[0], location.href);
    if (url.pathname === "/api/projects") probe.lists++;
    const start = Date.now();
    if (url.pathname.endsWith("/document") && probe.failNext) {
      probe.failNext = false;
      throw new TypeError("temporary read failure");
    }
    const response = await request(...args);
    if (url.pathname === "/api/projects" && response.ok) probe.listsRead++;
    if (url.pathname.endsWith("/document")) probe.reads.push({ start, end: Date.now() });
    if (url.pathname === "/api/open-tabs" && args[1]?.method === "PUT" && response.ok) probe.tabsSaved++;
    return response;
  };
  const version = () => document.querySelector("#version")?.textContent;
  new MutationObserver((items) => {
    for (const item of items) {
      for (const node of item.addedNodes) {
        if (node.classList?.contains("agent-edit")) {
          probe.marks.push({ at: Date.now(), version: version(), id: node.parentElement?.dataset.id });
        }
      }
    }
  }).observe(document, { childList: true, subtree: true });
  document.addEventListener("load", (event) => {
    if (event.target.id === "canvas-image") probe.loads.push({ at: Date.now(), version: version() });
  }, true);
}

const wait = (expression, label, timeout = 15000) => page.waitFor(expression, label, timeout);
const version = (number) => wait(`document.querySelector("#version").textContent === "${number}"`, `version ${number}`);
const shot = async (label) => {
  const picture = await page.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(dirname(output), `${label}.png`), Buffer.from(picture.data, "base64"));
};
const addCLI = () => cli("add-rect", project, "--x", "200", "--y", "110", "--width", "20", "--height", "20");

try {
  await startServer();
  const refused = await fetch(base + "/api/events");
  assert.equal(refused.status, 401, "anonymous stream");
  await refused.body.cancel();
  const login = await fetch(base + "/api/browser-session", { method: "POST", headers });
  assert.ok(login.ok);
  const cookie = login.headers.get("set-cookie");
  assert.match(cookie, /HttpOnly; SameSite=Strict/);
  const [name, value] = cookie.split(";")[0].split("=");
  browser = await startBrowser(base, 1440, 900, async (tab) => {
    await tab.send("Network.enable");
    const result = await tab.send("Network.setCookie", {
      url: base, name, value, httpOnly: true, sameSite: "Strict",
    });
    assert.ok(result.success);
    await tab.send("Page.addScriptToEvaluateOnNewDocument", { source: `(${observeActivity.toString()})()` });
  });
  assert.ok(browser, "an installed Chromium browser is required");
  page = browser.page;
  await wait('activityProbe.messages.some((m) => m.type === "snapshot" && m.cursor)', "authenticated snapshot");
  report.checks.authenticated = true;
  // Studio reads the list at startup and reconciles it with the first
  // snapshot. Wait for both responses before opening the tab. Otherwise
  // opening it can defer the second read into the no-polling measurement.
  await wait("activityProbe.listsRead >= 2", "startup list and initial snapshot reconciliation");
  await wait(`document.querySelector('[data-home-project="card"] .home-open')`, "card on Home");
  await page.click('[data-home-project="card"] .home-open');
  await version(1);
  await wait('document.querySelector("#canvas-image").naturalWidth > 0', "initial preview");
  const layer = (await api("/api/projects/card/document")).layers[0].id;
  mcp = new Mcp(binary, workspace, env);
  await mcp.start("Canvas helper");
  await wait('document.querySelector("#agents-connected .agent-name")?.textContent === "Canvas helper"', "named MCP session");
  await page.click("#agents-connected");
  await wait('document.querySelector("#activity-view .activity-feed")', "project activity");
  await page.evaluate("window.sameDocument = true");
  const lists = await page.evaluate("activityProbe.lists");
  await pause(3250);
  assert.equal(await page.evaluate("activityProbe.lists"), lists, "no 1.5 s list poll while connected");
  report.startupLists = lists;
  report.checks.noPolling = true;

  let current = 1;
  for (const dx of [3, 5, 7, 9, 11]) {
    const next = current + 1;
    const result = await mcp.tool("apply_operations", {
      project: "card", label: "Move rectangle", expectedVersion: current,
      operations: [{ op: "move", id: layer, dx, dy: 1 }],
    });
    assert.equal(result.version, next);
    await wait(`activityProbe.loads.some((l) => l.version === "${next}") &&
      activityProbe.marks.some((m) => m.version === "${next}")`, "agent highlight and updated pixels");
    const sample = await page.evaluate(`(() => {
      const event = activityProbe.messages.filter((m) => m.type === "project").at(-1);
      const mark = activityProbe.marks.find((m) => m.version === "${next}");
      const image = activityProbe.loads.find((l) => l.version === "${next}");
      const read = activityProbe.reads.at(-1);
      const response = performance.getEntriesByType("resource").filter((r) => r.name.endsWith("/document")).at(-1);
      return { id: mark.id, tx: event.tx, eventMs: event.at - event.committed,
        requestMs: read.start - event.committed, documentMs: read.end - event.committed,
        responseMs: response && Math.round(performance.timeOrigin + response.responseStart - event.committed),
        overlayMs: mark.at - event.committed, imageMs: image.at - event.committed };
    })()`);
    assert.equal(sample.id, layer);
    assert.ok([sample.eventMs, sample.overlayMs, sample.imageMs].every((ms) => Number.isFinite(ms) && ms >= -1));
    report.samples.push(sample);
    current = next;
  }
  report.medianMs = Object.fromEntries(["eventMs", "overlayMs", "imageMs"].map((key) =>
    [key, report.samples.map((sample) => sample[key]).sort((a, b) => a - b)[2]]));
  assert.ok(await page.evaluate('activityProbe.messages.some((m) => m.tools?.includes("apply_operations"))'));
  assert.ok(await page.evaluate('document.querySelector(".agent-edit-label")?.textContent === "Canvas helper"'));
  await wait(`document.querySelector('#activity-view li[data-transaction="${report.samples.at(-1).tx}"] .activity-undo:enabled')`, "agent undo ready");
  await shot("agent-edit");
  report.checks.namedToolAndFeedback = true;
  await page.click('#activity-view li[data-actor="agent"] .activity-focus');
  await wait(`document.querySelector('#overlay .handle-box[data-ids="${layer}"]')`, "focused rectangle");
  // A change elsewhere in the workspace can resynchronise this project.
  // A matching document must keep the actual focused toolbar button.
  const before = await page.evaluate(`(() => {
    const button = document.querySelector('#inspector button:enabled');
    activityProbe.focused = button;
    button.focus();
    return { focused: document.activeElement === button,
      documents: activityProbe.reads.length, lists: activityProbe.listsRead };
  })()`);
  assert.ok(before.focused, "the inspector button receives keyboard focus");
  const notice = await fetch(base + "/api/workspace-changed", {
    method: "POST", headers: { ...headers, "content-type": "application/json" }, body: "{}",
  });
  assert.equal(notice.status, 204);
  await wait(`activityProbe.reads.length > ${before.documents} && activityProbe.listsRead > ${before.lists}`,
    "workspace change and open document reconciliation");
  assert.ok(await page.evaluate("document.activeElement === activityProbe.focused"),
    "an unchanged document keeps keyboard focus during a workspace refresh");
  report.checks.unchangedFocus = true;
  await page.click("#activity-tab");
  await wait('document.querySelector("#activity-view .activity-undo:enabled")', "undo enabled after focus");
  await page.click("#activity-view .activity-undo:enabled");
  await version(--current);
  const undone = await api("/api/projects/card/document");
  assert.equal(undone.layers[0].transform.x, 40 + 3 + 5 + 7 + 9);
  await wait('document.querySelector("#activity-view .activity-undo:disabled[aria-describedby]") && !document.querySelector("#activity-view .activity-undo:enabled")', "later change reason");
  report.checks.focusAndSafeUndo = true;

  addCLI();
  await version(++current);
  await wait(`document.querySelector('#activity-view li[data-actor="cli"]')`, "CLI attribution");
  await api("/api/projects/card/operations", {
    actor: { kind: "human" }, expectedVersion: current, operation: { op: "move", id: layer, dx: 4, dy: 0 },
  });
  await version(++current);
  await wait(`document.querySelector('#activity-view li:first-child[data-actor="human"]')`, "human attribution");
  assert.equal(await page.evaluate('document.querySelectorAll("#activity-view .activity-undo:enabled").length'), 0);
  report.checks.actors = true;
  await page.click("#home-button");
  await wait('document.querySelector("#home-activity-toggle")', "Home activity button");
  await page.click("#home-activity-toggle");
  await wait(`document.querySelector('#home-activity li[data-actor="cli"]') && document.querySelector('#home-activity li[data-actor="agent"]')`, "workspace feed");
  await wait(`document.querySelector('#home-activity li[data-actor="agent"] .activity-focus')?.textContent.includes("Rectangle")`, "open layer name on Home");
  await page.evaluate('Promise.all(document.querySelector("#home-activity").closest("[role=dialog]").getAnimations().map((a) => a.finished))');
  await shot("workspace-activity");
  const saves = await page.evaluate("activityProbe.tabsSaved");
  await page.click('#home-activity li[data-actor="agent"] .activity-focus');
  await version(current);
  await wait(`activityProbe.tabsSaved > ${saves} && document.querySelector('#overlay .handle-box[data-ids="${layer}"]')`,
    "Home focus and tab persistence before restart");
  await wait('document.querySelector("#canvas-image").naturalWidth > 0', "focus from Home");
  report.checks.workspaceFeed = true;

  // An HTTP read can fail even though the stream stays connected. This is
  // the last edit before restart. No later event can trigger its recovery.
  await page.evaluate("activityProbe.failNext = true");
  addCLI();
  await version(++current);
  assert.equal(await page.evaluate("activityProbe.failNext"), false);
  report.checks.transientRead = true;

  // A new server has a new cursor prefix. The page must re-read the document
  // even when a write took place with the server completely stopped.
  const connections = await page.evaluate("activityProbe.opened");
  const snapshots = await page.evaluate('activityProbe.messages.filter((m) => m.type === "snapshot").length');
  await stopServer();
  addCLI();
  await startServer();
  await version(++current);
  // The HTTP fallback can see the write before EventSource reconnects.
  // Require a new stream and snapshot even if an earlier retry also opened.
  await wait(`activityProbe.opened > ${connections} &&
    activityProbe.messages.filter((m) => m.type === "snapshot").length > ${snapshots}`,
    "new event stream and snapshot after restart", 25000);
  assert.ok(await page.evaluate("window.sameDocument"));
  report.checks.restart = true;

  // Kill this test server without a graceful shutdown. Block only stream
  // reconnects and allow ordinary HTTP requests to the replacement.
  await wait(`activityProbe.loads.some((l) => l.version === "${current}")`, "preview after restart");
  await page.send("Network.setBlockedURLs", { urls: [base + "/api/events"] });
  const exited = once(server, "exit");
  assert.ok(server.kill("SIGKILL"));
  await exited;
  await startServer();
  await wait('document.querySelector("#activity-polling")?.getBoundingClientRect().width > 0', "visible fallback", 25000);
  // The friendly server can reclaim the test project's interrupted writer.
  await api("/api/projects/card/document");
  addCLI();
  await version(++current);
  await shot("polling");
  report.checks.fallback = true;
  // Polling the version alone misses an undo followed by a new edit.
  const oldLayer = (await api("/api/projects/card/document")).layers.at(-1).id;
  await api("/api/projects/card/undo", { actor: { kind: "human" } });
  addCLI();
  const replaced = (await api("/api/projects/card/document")).layers.at(-1).id;
  assert.notEqual(replaced, oldLayer);
  await wait(`document.querySelector('#overlay .layer-hitbox[data-id="${replaced}"]') &&
    !document.querySelector('#overlay .layer-hitbox[data-id="${oldLayer}"]')`, "same-version replacement while polling");
  await version(current);
  report.checks.reusedVersion = true;
  await page.send("Network.setBlockedURLs", { urls: [] });
  await wait('!document.querySelector("#activity-polling") && activityProbe.opened >= 3', "stream recovery", 25000);
  assert.ok(await page.evaluate("window.sameDocument"));
  report.checks.recovery = true;
  assert.equal(page.events.length, 0, page.events.join("\n"));
  if (values["check-local-latency"]) {
    assert.ok(report.medianMs.imageMs < 50, `local commit to image: ${JSON.stringify(report.medianMs)}`);
  }
  report.ok = true;
} finally {
  try {
    await browser?.close();
    await stopServer();
  } finally {
    writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
  }
}
console.log(JSON.stringify(report, null, 2));
