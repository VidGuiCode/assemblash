// Browser acceptance for edits that wait in the queue of Studio.
//
// A gesture is saved only when its layers are, at the moment of the write, as
// the person saw them at its start, or as the person's own earlier edits made
// them. Else nothing of it is saved, Studio says so, and the screen shows what
// the server has.
//
// The check holds the writes of Studio in the browser. It lets them go, drops
// them, loses their answer or refuses them, and another client can change the
// page before that. Then it compares the screen, the server and the number of
// undo steps.
//
//   node scripts/queued_edits_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>   use this interface build, not the embedded one
//   --snap on       the gestures stop on guides (the default is off)
//   --part 1/3      run each third case, to run the parts side by side
//   --only <text>   run only the cases with this text in their name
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
const binary = resolve(options.binary), workspace = resolve(options.workspace), output = resolve(options.output);
const snap = options.snap === "on";
assert.ok(!existsSync(join(workspace, "projects")), "Use a fresh workspace");
mkdirSync(dirname(output), { recursive: true });

const SIZE = { width: 800, height: 800 };
cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
cli(binary, "new", join(workspace, "projects", "deck"), "--width", SIZE.width, "--height", SIZE.height, "--background", "#ffffff", "--name", "deck");
const result = { check: "queuedEdits", ok: false, snap, cases: 0 };
const failures = [];
const [part, parts] = (options.part ?? "1/1").split("/").map(Number);
assert.ok(part >= 1 && part <= parts, "Use --part as 1/3");
let count = 0;
const near = (left, right, by = 0.02) => Math.abs(left - right) <= by;
const server = await serve(binary, workspace);
const actor = { kind: "agent", name: "queue-check" };
let front, browser;

async function call(path, body) {
  const response = await fetch(`${server.base}/api/projects/deck${path}`, body === undefined ? undefined
    : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}

try {
  await call("/pages", { action: "insert", actor });
  const pages = (await call("/pages")).pages.map((one) => one.pageId);
  const edit = (operation) => call("/operations", { actor, pageId: pages[0], operation });
  const read = (page = pages[0]) => call(`/document?pageId=${page}`);
  const steps = async () => (await call("/history")).position;
  const places = async () => {
    const out = {};
    const walk = (layers, x, y) => { for (const { id, transform: at, children } of layers) {
      out[id] = { x: at.x + x, y: at.y + y, width: at.width, height: at.height, rotation: at.rotation ?? 0 };
      if (children) walk(children, at.x + x, at.y + y);
    } };
    walk((await read()).layers, 0, 0);
    return out;
  };
  const same = (left, right) => Object.keys(left).length === Object.keys(right).length &&
    Object.entries(left).every(([id, one]) => right[id] && Object.keys(one).every((name) => near(one[name], right[id][name])));

  if (options.ui) front = await serveInterface(resolve(options.ui), server.base);
  browser = await startBrowser(front?.base ?? server.base, 1500, 1000);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page } = browser;
  await page.click("#project-add");
  await page.waitFor(`document.querySelector('#project-options [data-project-id="deck"]')`, "the project in the picker");
  await page.click(`#project-options [data-project-id="deck"]`);
  await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "1 / 2"`, "page 1");
  await page.click("#zoom-100");
  await page.click("#layers-tab");
  if (!snap) {
    await page.click("#view-menu");
    await page.waitFor(`document.querySelector('[data-overlay="snap"]')`, "the view menu");
    await page.click('[data-overlay="snap"]');
    await page.click("#view-menu");
    await page.waitFor(`!document.querySelector("[data-overlay]")`, "the closed view menu");
  }
  // Each write waits in `held` until the check says what happens to it.
  await page.evaluate(`(() => {
    const real = window.fetch;
    window.gate = { held: [], hold: false, said: [], sent: 0 };
    window.fetch = async (path, init) => {
      if (init?.method !== "POST" || !/\\/(operations|operation-batches|undo|redo)(\\?|$)/.test(String(path))) return real(path, init);
      gate.sent += 1;
      const fate = gate.hold ? await new Promise((go) => gate.held.push(go)) : "pass";
      if (fate === "drop") throw new TypeError("Failed to fetch");
      if (fate === "refuse") return new Response(JSON.stringify({ error: { code: "invalidOperation", message: "refused by the check" } }), { status: 422, headers: { "content-type": "application/json" } });
      const answer = await real(path, init);
      if (fate === "lose") throw new TypeError("Failed to fetch");
      return answer;
    };
    const status = document.querySelector("#status");
    new MutationObserver(() => gate.said.push(status.textContent)).observe(status, { childList: true, characterData: true, subtree: true });
  })()`);

  const shown = () => page.evaluate(`Object.fromEntries([...document.querySelectorAll(".layer-hitbox")].map((node) => { const at = (name) => parseFloat(node.style[name]) * 8; return [node.dataset.id, { x: at("left"), y: at("top"), width: at("width"), height: at("height"), rotation: parseFloat(/rotate\\((.*)deg/.exec(node.style.transform)[1]) }]; }))`);
  const mouse = (type, at) => page.send("Input.dispatchMouseEvent", { type, x: at.x, y: at.y, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: type === "mouseMoved" ? 0 : 1 });
  const centre = (selector) => page.evaluate(`(() => { const box = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
  const select = async (layer) => {
    await page.evaluate(`(() => { const row = document.querySelector('.layer[data-id="${layer}"]'); row.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); document.querySelector("#canvas").focus(); })()`);
    await page.waitFor(`document.querySelector(".handle-box")?.dataset.ids === "${layer}"`, "the selection");
  };
  const press = { move: ".handle-box", resize: ".handle-e", rotate: ".rotation-handle" };
  /** Starts a gesture. The answer ends it. */
  const begin = async (kind, layer) => {
    await select(layer);
    if (kind === "key") {
      for (const type of ["rawKeyDown", "keyUp"]) await page.send("Input.dispatchKeyEvent", { type, key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
      return async () => {};
    }
    const from = await centre(press[kind]);
    const to = { x: from.x + 30, y: from.y + (kind === "rotate" ? 12 : 0) };
    await mouse("mousePressed", from);
    await mouse("mouseMoved", { x: from.x + 12, y: from.y });
    await mouse("mouseMoved", to);
    return async (more = 0) => { if (more) await mouse("mouseMoved", { x: to.x + more, y: to.y }); await mouse("mouseReleased", { x: to.x + more, y: to.y }); };
  };
  const gesture = async (kind, layer) => (await begin(kind, layer))();
  const hold = (on) => page.evaluate(`gate.hold = ${on}`);
  /** Decides the write that waits. Later writes go at once unless \`hold\` stays on. */
  const release = async (fate = "pass", more = false) => {
    await page.waitFor("gate.held.length > 0", "a write that waits");
    await page.evaluate(`(() => { gate.hold = ${more}; gate.held.shift()(${JSON.stringify(fate)}); })()`);
  };
  const quiet = async () => {
    for (let calm = 0, left = 200; calm < 4 && left > 0; left -= 1) {
      calm = await page.evaluate(`!gate.held.length && document.querySelector("#canvas").dataset.view === "settled" && !document.querySelector("#save-state").textContent.includes("Working")`) ? calm + 1 : 0;
      await pause(30);
    }
  };
  let id = {};
  const fresh = async () => {
    await hold(false);
    for (const one of (await read()).layers) if (one.locked) await edit({ op: "setLocked", id: one.id, locked: false });
    const { layers } = await read();
    const make = (name, transform) => ({ op: "create", type: "shape", name, position: { at: "root" }, transform, shape: { kind: "rect" }, fill: "#b5482f" });
    const { created } = await call("/operation-batches", { actor, pageId: pages[0], label: "the start", expectedVersion: (await read()).version, commands: [
      ...layers.map((one) => ({ op: "delete", id: one.id })),
      make("a", { x: 100, y: 200, width: 71, height: 80 }), make("b", { x: 400, y: 230, width: 90, height: 60 }),
      make("c", { x: 620, y: 500, width: 60, height: 60 }),
      // One edge of each gesture comes to 1 px from a guide.
      { op: "updateCanvas", guides: snap ? [131, 202, 431, 521].map((position) => ({ axis: "vertical", position })) : [] },
    ] });
    id = { a: created[0], b: created[1], c: created[2] };
    await page.waitFor(`document.querySelector('.layer[data-id="${created[2]}"]')`, "the layers", 15000);
    // A saved edit, so that the status line does not show the message of the case before.
    await gesture("key", id.c);
    await quiet();
    // The step that another client can take back, to use its version number again.
    await edit({ op: "rename", id: id.c, name: "renamed" });
    await page.waitFor(`document.querySelectorAll(".layer-hitbox").length === 3 && document.querySelector('.layer[data-id="${id.c}"]')?.textContent.includes("renamed")`, "the start", 15000);
    await quiet();
    await page.evaluate("gate.said.length = 0; gate.sent = 0");
  };
  const refused = /another change|Failed to fetch|refused by the check|not sent/i;

  /**
   * One case. \`saved\` is the number of gestures that the server has at the
   * end. \`all\` compares the server with the screen before the first answer.
   */
  const run = async (name, { act, other, fate = "pass", after, saved, want, messages }) => {
    if (options.only && !name.includes(options.only)) return;
    if (count++ % parts !== part - 1) return;
    result.cases += 1;
    try {
      await fresh();
      const before = await steps();
      await hold(true);
      await act();
      const promised = await shown();
      let theirs = 0;
      if (other) { const now = await steps(); await other(); theirs = (await steps()) - now; }
      await release(fate, Boolean(after));
      await after?.();
      await quiet();
      const stored = await places(), screen = await shown(), own = (await steps()) - before - theirs;
      const said = (await page.evaluate("gate.said")).filter((text) => refused.test(text));
      const problems = [];
      if (own !== saved) problems.push(`${own} steps, not ${saved}`);
      if (!same(stored, screen)) problems.push(`the screen is not the server`);
      if (saved !== null && messages === 0 && !same(stored, promised)) problems.push("the server is not what the person saw");
      if (want && !want(stored)) problems.push("the wrong geometry");
      if (messages && !refused.test(await page.evaluate(`document.querySelector("#status").textContent`))) problems.push("the message does not stay");
      if (messages !== undefined && said.length !== messages) problems.push(`${said.length} messages, not ${messages}`);
      if (problems.length) failures.push(`${name}: ${problems.join("; ")} ${JSON.stringify({ stored, screen, promised, said: await page.evaluate("gate.said"), id })}`);
    } catch (error) {
      failures.push(`${name}: ${error.message.slice(0, 300)}`);
      await page.evaluate(`(() => { gate.hold = false; for (const go of gate.held.splice(0)) go("pass"); })()`);
      await mouse("mouseReleased", { x: 5, y: 5 });
      await quiet();
    }
  };
  const KINDS = ["move", "resize", "rotate", "key"];
  const doAll = (list) => async () => { for (const [kind, layer] of list) await gesture(kind, id[layer]); };

  // 1. A slow server and nobody else: each gesture is saved one time.
  for (const first of KINDS) for (const second of KINDS) for (const layer of ["a", "b"]) {
    await run(`slow ${first} a, ${second} ${layer}`, { act: doAll([[first, "a"], [second, layer]]), saved: 2, messages: 0 });
  }
  for (const list of [["move", "resize", "rotate"], ["resize", "key", "move"], ["key", "key", "resize"], ["rotate", "move", "key"]]) {
    await run(`slow ${list.join(", ")} a`, { act: doAll(list.map((kind) => [kind, "a"])), saved: 3, messages: 0 });
    await run(`slow ${list.join(", ")} a b a`, { act: doAll(list.map((kind, index) => [kind, index === 1 ? "b" : "a"])), saved: 3, messages: 0 });
  }

  // 2. Another client is faster. Its change of a layer stays.
  const CHANGES = {
    turns: () => edit({ op: "rotate", id: id.a, degrees: 80 }),
    // The version number is the one from before.
    sameVersion: async () => { await call("/undo", { actor }); await edit({ op: "resize", id: id.a, width: 160, height: 80 }); },
    locks: () => edit({ op: "setLocked", id: id.a, locked: true }),
    deletes: () => edit({ op: "delete", id: id.a }),
  };
  for (const kind of KINDS) for (const [change, other] of Object.entries(CHANGES)) {
    let left;
    const watched = async () => { await other(); left = (await places())[id.a]; };
    const kept = (stored) => left === undefined ? stored[id.a] === undefined : stored[id.a] && same({ a: left }, { a: stored[id.a] });
    await run(`other ${change} a: move b, ${kind} a`, { act: doAll([["move", "b"], [kind, "a"]]), other: watched, saved: 1, messages: 1, want: (stored) => kept(stored) && stored[id.b].x !== 400 });
    await run(`other ${change} a: ${kind} a, move a, key a`, { act: doAll([[kind, "a"], ["move", "a"], ["key", "a"]]), other: watched, saved: 0, messages: 1, want: kept });
  }
  for (const kind of KINDS) {
    await run(`other moves c: ${kind} a, move a`, { act: doAll([[kind, "a"], ["move", "a"]]), other: () => edit({ op: "move", id: id.c, dx: 9, dy: 9 }), saved: 2, want: (stored) => stored[id.c].x === 630 });
    await run(`other takes back the name of c: ${kind} a, key b`, { act: doAll([[kind, "a"], ["key", "b"]]), other: () => call("/undo", { actor }), saved: 2 });
  }

  // 3. The write fails. What builds on it goes with it, the rest stays.
  for (const fate of ["drop", "refuse", "lose"]) for (const kind of KINDS) {
    const first = fate === "lose" ? 1 : 0;
    await run(`${fate}: move a, ${kind} a`, { act: doAll([["move", "a"], [kind, "a"]]), fate, saved: first, messages: 1 });
    await run(`${fate}: move a, ${kind} b, key a`, { act: doAll([["move", "a"], [kind, "b"], ["key", "a"]]), fate, saved: first + 1, messages: 1 });
  }
  await run("both writes drop: move a, move a", { act: doAll([["move", "a"], ["move", "a"]]), fate: "drop", saved: 0, messages: 1,
    want: (stored) => stored[id.a].x === 100 });
  await run("both writes drop: move a, move b", { act: doAll([["move", "a"], ["move", "b"]]), fate: "drop", after: () => release("drop"), saved: 0, messages: 1,
    want: (stored) => stored[id.a].x === 100 && stored[id.b].x === 400 });

  // 4. The answer, or the change of another client, arrives during the next gesture.
  for (const kind of ["move", "resize", "rotate"]) {
    let end, seen;
    await run(`during: move a, then ${kind} a`, { act: async () => { await gesture("move", id.a); end = await begin(kind, id.a); },
      after: async () => { await pause(250); await end(6); seen = await shown(); await release(); }, saved: 2, want: (stored) => same(stored, seen) });
    await run(`during: other turns a, then ${kind} a`, { act: async () => { await gesture("move", id.b); end = await begin(kind, id.a); }, other: CHANGES.turns,
      after: async () => { await pause(150); await release(); await pause(150); await end(6); }, saved: 1, messages: 1, want: (stored) => stored[id.a].rotation === 80 && stored[id.a].x === 100 && stored[id.a].width === 71 });
    await run(`during: the write drops, then ${kind} a`, { act: async () => { await gesture("move", id.a); end = await begin(kind, id.a); }, fate: "drop",
      after: async () => { await hold(false); await pause(250); await end(6); }, saved: 0, messages: 1 });
  }

  // 5. Undo, redo and another page while edits wait.
  const click = (selector) => page.click(selector);
  await run("undo waits: move a, undo", { act: async () => { await gesture("move", id.a); await click("#undo"); }, saved: 0, want: (stored) => stored[id.a].x === 100 });
  await run("undo waits: key, key, undo, key", { act: async () => { await gesture("key", id.a); await gesture("key", id.a); await click("#undo"); await gesture("key", id.a); }, saved: 2, want: (stored) => stored[id.a].x === 102 });
  await run("undo waits: move a, undo, resize a", { act: async () => { await gesture("move", id.a); await click("#undo"); await gesture("resize", id.a); }, saved: 1, want: (stored) => stored[id.a].x === 100 && stored[id.a].width > 100 });
  await run("undo of an edit that drops: move a, undo", { act: async () => { await gesture("move", id.a); await click("#undo"); }, fate: "drop", saved: 0, messages: 1 });
  let second;
  await run("another page: move a, key a, next page", { act: async () => { second = JSON.stringify(await read(pages[1])); await gesture("move", id.a); await gesture("key", id.a); await click("#page-next"); },
    after: async () => { await hold(false); await page.evaluate(`gate.held.splice(0).forEach((go) => go("pass"))`);
      await page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
      assert.equal(JSON.stringify(await read(pages[1])), second, "page 2 changed");
      await click("#page-previous"); await page.waitFor(`document.querySelectorAll(".layer-hitbox").length === 3`, "page 1 again"); },
    saved: 2, want: (stored) => stored[id.a].x > 130 });

  // 6. Ten moves without a pause. Each press comes before the next picture, at
  // a place where a tool of the selection was. None is lost.
  for (let turn = 1; turn <= 8; turn += 1) {
    await run(`ten quick moves, ${turn}`, { act: async () => {
      await select(id.a);
      await pause(100 + turn * 7);
      let { x, y } = await centre(".handle-box");
      const sent = [];
      for (let count = 0; count < 10; count += 1) {
        const dx = 7, dy = count % 2 ? -104 : 104;
        sent.push(mouse("mousePressed", { x, y }), mouse("mouseMoved", { x: x + dx / 2, y: y + dy / 2 }), mouse("mouseMoved", { x: x + dx, y: y + dy }), mouse("mouseReleased", { x: x + dx, y: y + dy }));
        x += dx; y += dy;
        if (turn % 2) await Promise.all(sent);
      }
      await Promise.all(sent);
    }, saved: 10, messages: 0 });
  }

  result.pageErrors = page.events.filter((event) => /exception/i.test(event));
  if (result.pageErrors.length) failures.push(`page errors: ${JSON.stringify(result.pageErrors)}`);
  result.ok = failures.length === 0;
} catch (error) {
  failures.push(String(error.stack ?? error));
} finally {
  result.failures = failures;
  writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
  await browser?.close();
  front?.stop();
  await server.stop();
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(JSON.stringify({ check: result.check, ok: result.ok, snap, cases: result.cases }));
