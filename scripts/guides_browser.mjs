// Browser acceptance for the saved guides of a page.
//
// The check drags guides from both rulers, moves and removes them, types
// positions with the keyboard, and compares each line on the screen with the
// stored number. It counts the journal entries and the snapshots of each
// gesture. It cancels drags in four ways, edits with a second client, and
// exports each format from Studio with zero and with twelve guides.
//
//   node scripts/guides_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>    use this interface build, not the embedded one
//   --density 1.25   the display scale
//   --shots <folder> write a screenshot of each theme, language and width
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, pause, serve, serveInterface } from "./page_view_server.mjs";
import { exportEveryFormat } from "./studio_exports.mjs";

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

const SIZE = { width: 600, height: 800 };
const folder = (id) => join(workspace, "projects", id);
cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
for (const id of ["deck", "card", "damaged"]) {
  cli(binary, "new", folder(id), "--width", SIZE.width, "--height", SIZE.height, "--background", "#ffffff", "--name", id);
}
// Another program can write any value. The project must open, and keep it.
const damaged = join(folder("damaged"), "document.json");
const strange = [{ axis: "vertical", position: 60, label: "column" }, { axis: "diagonal", angle: 45 }, null, { axis: "horizontal", position: "ten" }, { axis: "horizontal", position: 5000 }];
const file = JSON.parse(readFileSync(damaged, "utf8"));
file.canvas.guides = strange;
writeFileSync(damaged, `${JSON.stringify(file, null, 2)}\n`);

const result = { check: "guides", ok: false, density, checks: {} };
const failures = [];
/** Records one check. The run continues, so one failure does not hide the others. */
function check(name, passed, detail) {
  result.checks[name] = detail === undefined ? passed : { passed, detail };
  if (!passed) failures.push(`${name}: ${JSON.stringify(detail)}`);
}

const server = await serve(binary, workspace);
let front;
let browser;
const actor = { kind: "agent", name: "guides-check" };
async function call(project, path, body) {
  const response = await fetch(`${server.base}/api/projects/${project}${path}`, body === undefined ? undefined
    : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}
const guidesIn = async (project, page) => (await call(project, `/document${page ? `?pageId=${page}` : ""}`)).canvas.guides ?? [];
const v = (position) => ({ axis: "vertical", position });
const h = (position) => ({ axis: "horizontal", position });
const equal = (left, right) => JSON.stringify(left) === JSON.stringify(right);
/** Each file of a project except its exports, by content. */
function projectFiles(project) {
  const files = {};
  const walk = (at) => {
    for (const entry of readdirSync(at, { withFileTypes: true })) {
      // The editor writes a file beside the old one, then renames it: it can be gone now.
      if (entry.name.endsWith(".tmp")) continue;
      const path = join(at, entry.name);
      if (entry.isDirectory()) { if (entry.name !== "exports") walk(path); }
      else files[relative(folder(project), path).replaceAll("\\", "/")] = createHash("sha256").update(readFileSync(path)).digest("hex");
    }
  };
  walk(folder(project));
  return files;
}
/** The journal entries and the snapshots of all pages of a project. */
function historySize(project) {
  const names = Object.keys(projectFiles(project));
  return {
    entries: names.filter((name) => name.endsWith("history/journal.jsonl"))
      .reduce((sum, name) => sum + readFileSync(join(folder(project), name), "utf8").split("\n").filter(Boolean).length, 0),
    snapshots: names.filter((name) => /history\/snapshots\/\d+\.json$/.test(name)).length,
  };
}

try {
  await call("deck", "/pages", { action: "insert", actor });
  const ids = (await call("deck", "/pages")).pages.map((page) => page.pageId);
  for (const [index, pageId] of ids.entries()) {
    await call("deck", "/operations", { actor, pageId, operation: { op: "updateCanvas", width: SIZE.width, height: SIZE.height } });
    await call("deck", "/operations", { actor, pageId, operation: { op: "create", type: "shape", position: { at: "root" },
      transform: { x: 100, y: 100, width: 300, height: 300 }, shape: { kind: "rect" }, fill: index ? "#2f7d4f" : "#b5482f" } });
  }
  await call("card", "/operations", { actor, operation: { op: "create", type: "shape", position: { at: "root" },
    transform: { x: 50, y: 50, width: 400, height: 500 }, shape: { kind: "ellipse" }, fill: "#345c9c" } });
  await call("card", "/operations", { actor, operation: { op: "updateCanvas", bleed: { top: 9, right: 12, bottom: 15, left: 18 } } });

  if (options.ui) front = await serveInterface(resolve(options.ui), server.base);
  const base = front?.base ?? server.base;
  // The switches as 1.17.4 stored them: no word about guides.
  browser = await startBrowser(base, 1400, 900, async (page) => {
    await page.send("Page.addScriptToEvaluateOnNewDocument", { source: `if (!sessionStorage.seeded) { sessionStorage.seeded = "1"; localStorage.setItem("assemblash-overlays-v1", '{"rulers":true,"grid":false,"margins":false,"bleed":true}'); }` });
  }, density);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page } = browser;
  const writes = [];
  page.socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method !== "Network.requestWillBeSent") return;
    const { method, url } = message.params.request;
    if (method !== "GET") writes.push(`${method} ${new URL(url).pathname}`);
  });
  await page.send("Network.enable");

  const mouse = (type, x, y, extra = {}) => page.send("Input.dispatchMouseEvent", { type, x, y, ...extra });
  const key = async (name, code, modifiers = 0) => {
    const keyCode = { Enter: 13, Escape: 27, Tab: 9, Space: 32 }[code];
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: name, code, modifiers, windowsVirtualKeyCode: keyCode, text: code === "Enter" ? "\r" : code === "Space" ? " " : undefined });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: name, code, modifiers, windowsVirtualKeyCode: keyCode });
  };
  const type = (text) => page.send("Input.insertText", { text });
  async function still(name) {
    await pause(120);
    await page.waitFor(`document.querySelector("#canvas").dataset.view === "settled" && document.querySelector("#canvas-image")?.naturalWidth > 0 && !/Working|Saving/.test(document.querySelector("#save-state").textContent)`, name, 20000);
  }
  const open = async (project) => {
    await page.click("#project-add");
    await page.waitFor(`document.querySelector('#project-options [data-project-id="${project}"]')`, `${project} in the picker`);
    await page.click(`#project-options [data-project-id="${project}"]`);
    await page.waitFor(`document.querySelector('[data-tab-id="${project}"][aria-selected="true"], [data-tab-id="${project}"][data-active="true"], [data-tab-id="${project}"]')`, `the tab of ${project}`);
  };
  const indicator = (text) => page.waitFor(`document.querySelector("#page-indicator").textContent.trim() === "${text}"`, `page ${text}`);
  /** What is on the screen, against the page box. */
  const look = () => page.evaluate(`(() => {
    const own = document.querySelector("#canvas").getBoundingClientRect(), view = document.querySelector("#stage-viewport").getBoundingClientRect();
    const top = document.querySelector(".ruler-top").getBoundingClientRect(), left = document.querySelector(".ruler-left").getBoundingClientRect();
    const scale = own.width / ${SIZE.width};
    const at = (node, vertical) => { const box = node.getBoundingClientRect(); return vertical ? (box.left - own.left) / scale : (box.top - own.top) / scale; };
    const lines = [...document.querySelectorAll(".page-guide")].filter((node) => node.getClientRects().length).map((node) => {
      const vertical = node.classList.contains("page-guide-vertical");
      return { axis: vertical ? "vertical" : "horizontal", position: Number(node.dataset.position), error: Math.abs(at(node, vertical) - Number(node.dataset.position)) * scale, moving: node.classList.contains("page-guide-moving") };
    });
    return { scale, x: own.left, y: own.top, rulerX: left.left + left.width / 2, rulerY: top.top + top.height / 2, middle: { x: view.left + view.width / 2, y: view.top + view.height / 2 },
      lines, rows: [...document.querySelectorAll(".guide-row")].map((row) => row.dataset.guide), readout: document.querySelector("#guide-readout").hidden ? null : document.querySelector("#guide-readout").textContent,
      grips: document.querySelectorAll(".guide-grip").length, message: document.querySelector("#status")?.textContent ?? "" };
  })()`);
  const move = async (from, to) => {
    for (let part = 1; part <= 4; part += 1) await mouse("mouseMoved", from.x + ((to.x - from.x) * part) / 4, from.y + ((to.y - from.y) * part) / 4, { button: "left", buttons: 1 });
  };
  const press = (at) => mouse("mousePressed", at.x, at.y, { button: "left", buttons: 1, clickCount: 1 });
  const release = (at) => mouse("mouseReleased", at.x, at.y, { button: "left", clickCount: 1 });
  /** The window point of a position on the page. */
  const point = (seen, x, y) => ({ x: seen.x + x * seen.scale, y: seen.y + y * seen.scale });
  const shown = (list, name) => page.waitFor(`(() => { const lines = [...document.querySelectorAll(".page-guide")].map((node) => (node.classList.contains("page-guide-vertical") ? "v" : "h") + node.dataset.position).sort().join(); return lines === ${JSON.stringify(list.map((one) => `${one.axis[0]}${one.position}`).sort().join())}; })()`, name);

  // 1. Drag from both rulers. One drag is one journal entry and one snapshot.
  await open("deck");
  await indicator("1 / 2");
  await still("the deck");
  let seen = await look();
  const old = await page.evaluate(`localStorage.getItem("assemblash-overlays-v1")`);
  const start = historySize("deck");
  let from = { x: seen.rulerX, y: seen.middle.y };
  let to = point(seen, 250, 420);
  await press(from);
  await move(from, to);
  const during = await look();
  const whileDragging = { ...historySize("deck"), sent: writes.filter((one) => one.includes("operations")).length };
  await release(to);
  await shown([v(250)], "the vertical guide");
  await still("the vertical guide");
  const one = historySize("deck");
  check("aDragFromTheLeftRulerMakesAVerticalGuide", equal(await guidesIn("deck", ids[0]), [v(250)]) && during.lines[0]?.moving && during.lines[0].position === 250 && during.readout === "250 px", { during, stored: await guidesIn("deck", ids[0]) });
  check("aDragIsOneEditAndOneSnapshot", one.entries === start.entries + 1 && one.snapshots === start.snapshots + 1 && whileDragging.entries === start.entries && whileDragging.sent === 0, { start, whileDragging, one });
  from = { x: seen.middle.x, y: seen.rulerY };
  to = point(seen, 300, 500);
  await press(from);
  await move(from, to);
  await release(to);
  await shown([v(250), h(500)], "the horizontal guide");
  await still("the horizontal guide");
  seen = await look();
  check("aDragFromTheTopRulerMakesAHorizontalGuide", equal(await guidesIn("deck", ids[0]), [v(250), h(500)]), await guidesIn("deck", ids[0]));
  check("theLinesAreInPlace", seen.lines.length === 2 && seen.lines.every((line) => line.error <= 0.75) && equal(seen.rows, ["vertical:250:0", "horizontal:500:0"]), seen);
  check("theOldSwitchesOfABrowserKeepAndShowGuides", old === '{"rulers":true,"grid":false,"margins":false,"bleed":true}' && seen.lines.length === 2, old);

  // 2. Move a guide, undo it in one step, and drop one on its ruler.
  from = point(seen, 250, 600);
  to = point(seen, 310, 640);
  await press(from);
  await move(from, to);
  await release(to);
  await shown([v(310), h(500)], "the moved guide");
  await still("the moved guide");
  const moved = await guidesIn("deck", ids[0]);
  await page.click("#undo");
  await shown([v(250), h(500)], "the move undone");
  await still("the move undone");
  const undone = await guidesIn("deck", ids[0]);
  await page.click("#redo");
  await shown([v(310), h(500)], "the move again");
  await still("the move again");
  check("aMoveIsOneUndoStep", equal(moved, [v(310), h(500)]) && equal(undone, [v(250), h(500)]) && equal(await guidesIn("deck", ids[0]), moved), { moved, undone });
  from = point(seen, 60, 500);
  to = { x: from.x, y: seen.rulerY };
  await press(from);
  await move(from, to);
  const removing = await look();
  await release(to);
  await shown([v(310)], "the removed guide");
  await still("the removed guide");
  check("aReleaseOnTheRulerRemovesTheGuide", equal(await guidesIn("deck", ids[0]), [v(310)]) && removing.lines.length === 1 && removing.readout === "Release to remove the guide", removing);

  // 3. Each way to stop a drag writes nothing.
  const calm = JSON.stringify(projectFiles("deck"));
  const sent = writes.length;
  const stops = {
    escape: () => key("Escape", "Escape"),
    blur: () => page.evaluate(`window.dispatchEvent(new Event("blur"))`),
    lostPointer: () => page.evaluate(`window.dispatchEvent(new PointerEvent("pointercancel", { pointerId: 1 }))`),
  };
  const ends = {};
  for (const [name, stop] of Object.entries(stops)) {
    from = point(seen, 310, 600);
    to = point(seen, 420, 600);
    await press(from);
    await move(from, to);
    const middle = await look();
    await stop();
    const after = await look();
    await move(to, point(seen, 450, 600));
    await release(point(seen, 450, 600));
    await pause(80);
    ends[name] = { middle: middle.lines.map((line) => line.position), after: after.lines.map((line) => line.position), readout: after.readout };
  }
  check("aStoppedDragWritesNothing", Object.values(ends).every((end) => equal(end.middle, [420]) && equal(end.after, [310]) && end.readout === null) && JSON.stringify(projectFiles("deck")) === calm && writes.length === sent, { ends, writes: writes.slice(sent) });
  // Another page during the drag: neither page gets a guide.
  await press(point(seen, 310, 600));
  await move(point(seen, 310, 600), point(seen, 200, 600));
  await page.click("#page-next");
  await indicator("2 / 2");
  await release(point(seen, 200, 600));
  await still("page 2");
  const second = await look();
  check("anotherPageStopsTheDrag", second.lines.length === 0 && second.readout === null && equal(await guidesIn("deck", ids[0]), [v(310)]) && equal(await guidesIn("deck", ids[1]), []) && JSON.stringify(projectFiles("deck")) === calm, second);
  // A guide on page 2 stays on page 2.
  from = { x: seen.rulerX, y: seen.middle.y };
  await press(from);
  await move(from, point(second, 77, 300));
  await release(point(second, 77, 300));
  await shown([v(77)], "the guide of page 2");
  await still("the guide of page 2");
  await page.click("#page-previous");
  await indicator("1 / 2");
  await still("page 1");
  await shown([v(310)], "the guide of page 1");
  check("aGuideBelongsToTheShownPage", equal(await guidesIn("deck", ids[0]), [v(310)]) && equal(await guidesIn("deck", ids[1]), [v(77)]), [await guidesIn("deck", ids[0]), await guidesIn("deck", ids[1])]);

  // 4. A second client during a drag: both edits stay. A guide that the other
  // client removed does not come back.
  seen = await look();
  await press(point(seen, 310, 600));
  await move(point(seen, 310, 600), point(seen, 330, 600));
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", guides: [h(40), v(310), v(20)] } });
  await page.waitFor(`document.querySelectorAll(".page-guide").length === 3`, "the guides of the other client during the drag");
  await move(point(seen, 330, 600), point(seen, 350, 600));
  await release(point(seen, 350, 600));
  await shown([h(40), v(350), v(20)], "both edits");
  await still("both edits");
  check("aDragKeepsTheGuidesOfAnotherClient", equal(await guidesIn("deck", ids[0]), [h(40), v(350), v(20)]), await guidesIn("deck", ids[0]));
  await press(point(seen, 350, 600));
  await move(point(seen, 350, 600), point(seen, 380, 600));
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", guides: [h(40)] } });
  await page.waitFor(`document.querySelectorAll(".page-guide").length === 2`, "the removal of the other client during the drag");
  await release(point(seen, 380, 600));
  await shown([h(40)], "the guide that is gone");
  await pause(100);
  const gone = await page.evaluate(`document.body.innerText.includes("This guide was moved or removed by another change")`);
  check("aGuideThatAnotherClientRemovedStaysRemoved", gone && equal(await guidesIn("deck", ids[0]), [h(40)]), { gone, stored: await guidesIn("deck", ids[0]) });

  // The other client undoes and adds a guide just before the edit arrives. The
  // version number is the same again, and the content is not. An edit of the
  // guides goes out one time: the guides of the other client stay, with a message.
  const between = (guides) => page.evaluate(`(() => {
    const real = window.fetch;
    window.fetch = async (path, init) => {
      if (init?.method !== "POST" || !String(path).includes("/operations")) return real(path, init);
      window.fetch = real;
      const send = (to, body) => real("/api/projects/deck/" + to, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      window.raced = JSON.parse(init.body);
      await send("undo", {});
      await send("operations", { pageId: "${ids[0]}", operation: { op: "updateCanvas", guides: ${JSON.stringify(guides)} } });
      return real(path, init);
    };
  })()`);
  const races = {};
  for (const [name, wanted] of [["kept", [h(40), h(700)]], ["gone", [h(700)]]]) {
    await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", guides: [h(40)] } });
    await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", guides: [h(40), v(500)] } });
    await shown([h(40), v(500)], "the guides before the race");
    await still("the guides before the race");
    const { version } = await call("deck", `/document?pageId=${ids[0]}`);
    await between(wanted);
    // Moves the guide at 40, which the other client keeps or removes.
    await press(point(seen, 60, 40));
    await move(point(seen, 60, 40), point(seen, 60, 90));
    await release(point(seen, 60, 90));
    await shown(wanted, `the race: ${name}`);
    await still(`the race: ${name}`);
    races[name] = { stored: await guidesIn("deck", ids[0]), wanted, sameVersion: await page.evaluate("window.raced.expectedVersion") === version,
      message: await page.evaluate(`document.querySelector("#status").textContent.includes("was not saved, because the project changed first")`) };
  }
  check("anEditForAnUndoneStateIsRefused", Object.values(races).every((race) => equal(race.stored, race.wanted) && race.sameVersion && race.message), races);
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", guides: [h(40)] } });
  await shown([h(40)], "the guide after the races");
  await still("the guide after the races");

  // 5. The keyboard: add with a fraction, change with Enter, refuse, remove, clear.
  await page.click("#edit-canvas");
  await page.waitFor(`document.querySelector("#guide-new-position")?.getClientRects().length`, "the list of guides");
  await still("the list");
  await page.evaluate(`document.querySelector("#guide-new-position").focus()`);
  await type("33.25");
  await key("Enter", "Enter");
  await shown([h(40), v(33.25)], "the typed guide");
  await still("the typed guide");
  const added = await page.evaluate(`({ value: document.querySelector("#guide-new-position").value, focus: document.activeElement?.id })`);
  const entries = historySize("deck");
  await type("601");
  await key("Enter", "Enter");
  await pause(100);
  const refusal = await page.evaluate(`document.querySelector(".guide-add").innerText`);
  const same = equal(historySize("deck"), entries);
  await page.evaluate(`(() => { const input = document.querySelector('.guide-row[data-guide="vertical:33.25:0"] input'); input.focus(); input.select(); })()`);
  await type("44.5");
  await key("Enter", "Enter");
  await shown([h(40), v(44.5)], "the changed position");
  await still("the changed position");
  const focus = await page.evaluate(`document.activeElement?.closest(".guide-row")?.dataset.guide`);
  await page.evaluate(`(() => { const input = document.querySelector('.guide-row[data-guide="vertical:44.5:0"] input'); input.focus(); input.select(); })()`);
  await type("99");
  await key("Escape", "Escape");
  await pause(60);
  const back = await page.evaluate(`document.activeElement.value`);
  const typed = historySize("deck");
  check("theKeyboardSetsAPosition", added.value === "" && added.focus === "guide-new-position" && refusal.includes("600") && same && focus === "vertical:44.5:0" && back === "44.5" && typed.entries === entries.entries + 1,
    { added, refusal, same, focus, back, entries, typed });
  await page.evaluate(`document.querySelector('.guide-row[data-guide="horizontal:40:0"] .guide-remove').focus()`);
  await key(" ", "Space");
  await shown([v(44.5)], "the removed row");
  await still("the removed row");
  const nextFocus = await page.evaluate(`document.activeElement?.className ?? ""`);
  await page.click("#guides-clear");
  await shown([], "no guide");
  await still("no guide");
  const cleared = await call("deck", `/document?pageId=${ids[0]}`);
  check("theListRemovesAndClears", nextFocus.includes("guide-remove") && !("guides" in cleared.canvas), { nextFocus, canvas: cleared.canvas });
  await page.click("#undo");
  await shown([v(44.5)], "the clear undone");
  await still("the clear undone");

  // A text with groups is the number that the rulers show, or it is refused.
  const enter = async (text) => {
    await page.evaluate(`(() => { const input = document.querySelector("#guide-new-position"); input.focus(); input.select(); })()`);
    await type(text);
    await key("Enter", "Enter");
    await pause(120);
    return page.evaluate(`document.querySelector(".guide-add").innerText`);
  };
  const speak = (language) => page.evaluate(`(() => { const select = document.querySelector("#setting-language"); select.value = "${language}"; select.dispatchEvent(new Event("change", { bubbles: true })); })()`);
  const texts = historySize("deck").entries;
  const numbers = { grouped: await enter("1,500"), odd: await enter("1,50") };
  await speak("de");
  await pause(120);
  numbers.germanRow = await page.evaluate(`document.querySelector(".guide-row input").value`);
  numbers.germanGrouped = await enter("1.500");
  numbers.germanOdd = await enter("44.5");
  await speak("en");
  await pause(120);
  // Text that is no position does not stay in a row without the focus.
  await page.evaluate(`(() => { const input = document.querySelector(".guide-row input"); input.focus(); input.select(); })()`);
  await type("abc");
  await page.evaluate(`document.querySelector("#guide-new-position").focus()`);
  await pause(80);
  const left = await page.evaluate(`(() => { const row = document.querySelector(".guide-row"), input = row.querySelector("input");
    return { value: input.value, text: row.innerText, invalid: input.getAttribute("aria-invalid"), message: document.querySelector("#status").textContent }; })()`);
  check("aTypedNumberFollowsTheLanguage", numbers.grouped.includes("600") && numbers.odd.includes("Enter a number") && numbers.germanRow === "44,5" && numbers.germanGrouped.includes("600") &&
    numbers.germanOdd.includes("Geben Sie eine Zahl ein") && historySize("deck").entries === texts, numbers);
  check("aRowShowsItsPositionAfterBadText", left.value === "44.5" && !left.text.includes("Enter a number") && left.invalid !== "true" && left.message.includes("Enter a number"), left);
  // Undo and redo from a guide field without a text of its own. With one, the
  // keys are for the text.
  const fieldSteps = {};
  await enter("55");
  await shown([v(44.5), v(55)], "a guide to undo");
  await still("a guide to undo");
  await key("z", "KeyZ", 2);
  await shown([v(44.5)], "undo from the field");
  await still("undo from the field");
  fieldSteps.focus = await page.evaluate(`document.activeElement?.id`);
  await key("Z", "KeyZ", 10);
  await shown([v(44.5), v(55)], "redo from the field");
  await still("redo from the field");
  await type("7");
  await key("z", "KeyZ", 2);
  await pause(200);
  fieldSteps.typing = await guidesIn("deck", ids[0]);
  await page.evaluate(`(() => { const input = document.querySelector('.guide-row[data-guide="vertical:55:0"] input'); input.focus(); input.select(); })()`);
  await type("56");
  await key("Enter", "Enter");
  await shown([v(44.5), v(56)], "a changed guide to undo");
  await still("a changed guide to undo");
  for (const list of [[v(44.5), v(55)], [v(44.5)]]) {
    await key("z", "KeyZ", 2);
    await shown(list, "undo from the row");
    await still("undo from the row");
  }
  await page.evaluate(`(() => { const input = document.querySelector("#guide-new-position"); input.focus(); input.select(); document.execCommand("delete"); })()`);
  check("undoWorksFromAGuideField", fieldSteps.focus === "guide-new-position" && equal(fieldSteps.typing, [v(44.5), v(55)]), fieldSteps);

  // The reason of a refused canvas form goes with the next one that works.
  const width = async (value) => {
    await page.evaluate(`(() => { const input = document.querySelector("#canvas-margins-top"); input.scrollIntoView({ block: "center" }); input.focus(); input.select(); })()`);
    await type(value);
    await page.click("#canvas-apply");
    await still("the canvas form");
    return page.evaluate(`(() => { const error = document.querySelector("#canvas-error"); return { hidden: error.hidden, text: error.textContent, status: document.querySelector("#status").textContent }; })()`);
  };
  const form = { wrong: await width("5000") };
  form.right = await width("10");
  // Another client changes the margins just before the form arrives. The same
  // form goes out again without a change of its text.
  await page.evaluate(`(() => {
    const real = window.fetch;
    window.fetch = async (path, init) => {
      if (init?.method !== "POST" || !String(path).includes("/operations")) return real(path, init);
      window.fetch = real;
      await real("/api/projects/deck/operations", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ pageId: "${ids[0]}", operation: { op: "updateCanvas", margins: { top: 11, right: 11, bottom: 11, left: 11 } } }) });
      return real(path, init);
    };
  })()`);
  form.conflict = await width("12");
  await page.click("#canvas-apply");
  await still("the form again");
  form.again = await page.evaluate(`document.querySelector("#canvas-error").hidden`);
  form.stored = (await call("deck", `/document?pageId=${ids[0]}`)).canvas.margins;
  check("aRefusedCanvasFormDoesNotKeepItsReason", !form.wrong.hidden && form.right.hidden && form.right.text === "" && !form.conflict.hidden && form.again && form.stored?.top === 12, form);
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", margins: null } });
  await page.waitFor(`document.querySelector("#canvas-margins-top").value === ""`, "no margins");
  await still("no margins");

  // The margin and bleed fields: the same text is never a small number.
  const inset = await page.evaluate(`(() => { const input = document.querySelector("#canvas-bleed-top"); input.scrollIntoView({ block: "center" }); input.focus(); input.select(); return input.type; })()`);
  for (const character of "1,500") await page.send("Input.dispatchKeyEvent", { type: "char", text: character });
  await pause(80);
  const bleed = await page.evaluate(`(() => { const input = document.querySelector("#canvas-bleed-top"); return { value: input.value, bad: input.validity.badInput }; })()`);
  check("aBleedFieldDoesNotGuessANumber", inset === "number" && (bleed.value === "1500" || bleed.value === ""), bleed);
  await page.evaluate(`document.querySelector("#canvas-reset").click()`);

  // With the rulers off, the list has a button for them. The command search
  // finds the field for a new guide.
  const rulers = () => page.evaluate(`Boolean(document.querySelector(".ruler-top")?.getClientRects().length)`);
  const offered = await page.evaluate(`Boolean(document.querySelector("#guides-show-rulers"))`);
  await page.evaluate(`document.querySelector("#canvas").focus()`);
  await key("R", "KeyR", 8);
  await page.waitFor(`document.querySelector("#guides-show-rulers")`, "the button for the rulers");
  const without = await rulers();
  await page.click("#guides-show-rulers");
  await pause(80);
  check("theListCanShowTheRulers", !offered && !without && await rulers(), { offered, without });
  await page.evaluate(`document.querySelector("#canvas").focus()`);
  await key("k", "KeyK", 2);
  await page.waitFor(`document.querySelector("#command-search")`, "the command search");
  await type("Add guide");
  await pause(120);
  await key("Enter", "Enter");
  await page.waitFor(`document.activeElement?.id === "guide-new-position"`, "the field from the command search");
  // The English word and the own word find the guides in each language.
  const found = {};
  for (const [language, words] of Object.entries({ en: ["guide"], de: ["guide", "hilfslinie"], fr: ["guide", "repere"] })) {
    await speak(language);
    await pause(120);
    for (const word of words) {
      await page.evaluate(`document.querySelector("#canvas").focus()`);
      await key("k", "KeyK", 2);
      await page.waitFor(`document.querySelector("#command-search")`, "the command search");
      await type(word);
      await pause(120);
      found[`${language} ${word}`] = await page.evaluate(`[...document.querySelectorAll('[role="option"]')].filter((one) => one.getClientRects().length).slice(0, 3).map((one) => one.textContent)`);
      await key("Escape", "Escape");
      await page.waitFor(`!document.querySelector("#command-search")`, "no command search");
    }
  }
  await speak("en");
  await pause(120);
  check("theCommandSearchFindsTheGuides", Object.values(found).every((list) => list.length === 3), found);

  // A locked layer over the full page, selected: the line has a grip beside
  // the page. A click on the page still selects.
  const cover = (await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "create", type: "shape", position: { at: "root" },
    transform: { x: 0, y: 0, ...SIZE }, shape: { kind: "rect" }, fill: "#dfe7ee" } })).created[0];
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "setLocked", id: cover, locked: true } });
  await page.waitFor(`document.querySelector('.layer-hitbox[data-id="${cover}"]')`, "the layer over the page");
  await still("the layer over the page");
  seen = await look();
  const covered = {};
  const deselect = async () => {
    // The first Escape can close the open side panel.
    for (let tries = 0; tries < 3 && await page.evaluate(`Boolean(document.querySelector(".handle-box"))`); tries += 1) {
      await page.evaluate(`document.querySelector("#canvas").focus()`);
      await key("Escape", "Escape");
      await pause(60);
    }
    await page.waitFor(`!document.querySelector(".handle-box")`, "no selection");
    // A panel that closes moves the page.
    await still("the page without a selection");
    seen = await look();
  };
  await press(point(seen, 300, 700));
  await release(point(seen, 300, 700));
  await page.waitFor(`document.querySelector(".handle-box")`, "the selected full layer");
  for (const [name, y] of [["below", SIZE.height + 14 / seen.scale], ["above", -14 / seen.scale]]) {
    // Above, away from the name of the page, which wins over the guide.
    const [at, to] = name === "below" ? [44.5, 260] : [260, 100];
    await press(point(seen, at, y));
    await move(point(seen, at, y), point(seen, to, y));
    await release(point(seen, to, y));
    await still(`the guide from ${name}`);
    covered[name] = await guidesIn("deck", ids[0]);
    covered.selected = await page.evaluate(`Boolean(document.querySelector(".handle-box"))`);
  }
  await deselect();
  await press(point(seen, 100, 600));
  await release(point(seen, 100, 600));
  await page.waitFor(`document.querySelector(".handle-box")`, "a click on the line selects the layer");
  await deselect();
  // Without a selection, the line itself moves, also over the layer.
  await press(point(seen, 100, 600));
  await move(point(seen, 100, 600), point(seen, 120, 600));
  await release(point(seen, 120, 600));
  await still("the line over the layer");
  covered.over = await guidesIn("deck", ids[0]);
  check("aFullPageLayerLeavesAGrip", equal(covered.below, [v(260)]) && equal(covered.above, [v(100)]) && equal(covered.over, [v(120)]) && covered.selected, covered);

  // The buttons and the name of a page win where a guide goes below them. The
  // guide has a free end on the other side.
  await deselect();
  const onButtons = {};
  for (const [number, names] of [[1, [".page-name.active", ".page-duplicate", ".page-add-after", ".page-insert"]], [2, [".page-add-below"]]]) {
    if (number === 2) {
      await page.click("#page-next");
      await indicator("2 / 2");
      await still("page 2 and its button");
    }
    for (const name of names) {
      seen = await look();
      // The element of the shown page: the nearest one to it.
      const place = () => page.evaluate(`(() => {
        const own = document.querySelector("#canvas").getBoundingClientRect();
        const box = [...document.querySelectorAll("#page-stack ${name}")].map((node) => node.getBoundingClientRect())
          .sort((a, b) => Math.min(Math.abs(a.bottom - own.top), Math.abs(a.top - own.bottom)) - Math.min(Math.abs(b.bottom - own.top), Math.abs(b.top - own.bottom)))[0];
        return { x: box.left + box.width / 2, top: box.top, bottom: box.bottom, above: box.bottom <= own.top, ownTop: own.top, ownBottom: own.bottom };
      })()`);
      const box = await place();
      const at = Math.round((box.x - seen.x) / seen.scale);
      await call("deck", "/operations", { actor, pageId: ids[number - 1], operation: { op: "updateCanvas", guides: [v(at)] } });
      await shown([v(at)], `the guide below ${name}`);
      await still(`the guide below ${name}`);
      const entries = historySize("deck").entries;
      const x = seen.x + at * seen.scale;
      // The part of the button that the end of the guide reaches.
      const y = box.above ? Math.max(box.top, box.ownTop - 28) + 4 : box.top + 4;
      const hit = await page.evaluate(`document.elementFromPoint(${x}, ${y})?.closest("#page-stack ${name}") !== null && document.elementsFromPoint(${x}, ${y}).some((node) => node.matches(".guide-grip"))`);
      const free = await page.evaluate(`document.elementFromPoint(${x}, ${box.above ? box.ownBottom + 3 : box.ownTop - 20})?.matches(".guide-grip") ?? false`);
      // Off the button before the release, so it is no click.
      const away = { x: x + 60, y: box.above ? y : y - 40 };
      await press({ x, y });
      await move({ x, y }, away);
      await release(away);
      await still(`a press on ${name}`);
      onButtons[name] = { hit, free, at, still: historySize("deck").entries === entries };
    }
  }
  await page.click("#page-previous");
  await indicator("1 / 2");
  await still("page 1 after the buttons");
  await call("deck", "/operations", { actor, pageId: ids[1], operation: { op: "updateCanvas", guides: [v(77)] } });
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", guides: [v(120)] } });
  await shown([v(120)], "the guide after the buttons");
  check("thePageButtonsWinOverAGuide", Object.values(onButtons).every((one) => one.hit && one.free && one.still), onButtons);

  // The wheel moves the page below the pointer: the line and the number follow.
  await page.click("#zoom-100");
  await still("the page at 100 %");
  seen = await look();
  const wheel = {};
  await press(point(seen, 120, 400));
  await move(point(seen, 120, 400), point(seen, 200, 400));
  wheel.before = (await look()).readout;
  await mouse("mouseWheel", point(seen, 200, 400).x, point(seen, 200, 400).y, { deltaX: 90, deltaY: 0 });
  await page.waitFor(`document.querySelector("#guide-readout").textContent !== "200 px"`, "the number after the wheel");
  await still("the page after the wheel").catch(() => undefined);
  wheel.after = await look();
  await release(point(seen, 200, 400));
  await still("the guide after the wheel");
  wheel.stored = await guidesIn("deck", ids[0]);
  check("theWheelUpdatesADrag", wheel.before === "200 px" && wheel.stored.length === 1 && `${wheel.stored[0].position} px` === wheel.after.readout && wheel.stored[0].position > 200, wheel);
  await page.click("#zoom-fit");
  await still("the page at Fit");
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "setLocked", id: cover, locked: false } });
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "delete", id: cover } });
  await page.waitFor(`!document.querySelector('.layer-hitbox[data-id="${cover}"]')`, "no layer over the page");
  await still("no layer over the page");

  // 6. A guide over a layer: a click selects the layer, with and without rulers.
  await call("deck", "/operations", { actor, pageId: ids[0], operation: { op: "updateCanvas", guides: [v(200), h(200)] } });
  await shown([v(200), h(200)], "the guides over the layer");
  await still("the guides over the layer");
  seen = await look();
  const clicks = {};
  const steps = historySize("deck").entries;
  for (const rulers of [true, false]) {
    if (!rulers) { await page.evaluate(`document.querySelector("#canvas").focus()`); await key("R", "KeyR", 8); await still("no rulers"); seen = await look(); }
    const at = point(seen, 200, 300);
    await press(at);
    await release(at);
    await page.waitFor(`document.querySelector(".handle-box")`, "the selected layer").catch(() => undefined);
    clicks[rulers] = await page.evaluate(`({ selected: Boolean(document.querySelector(".handle-box")), grips: document.querySelectorAll(".guide-grip").length, lines: document.querySelectorAll(".page-guide").length })`);
    // The first Escape can close the open side panel.
    for (let tries = 0; tries < 2 && await page.evaluate(`Boolean(document.querySelector(".handle-box"))`); tries += 1) {
      await key("Escape", "Escape");
      await pause(60);
    }
    await page.waitFor(`!document.querySelector(".handle-box")`, "no selection");
  }
  check("aLayerUnderAGuideCanBeSelected", clicks.true.selected && clicks.true.grips === 2 && clicks.false.selected && clicks.false.grips === 0 && clicks.false.lines === 2 && historySize("deck").entries === steps, clicks);
  await key("R", "KeyR", 8);

  // 7. The guides stay on the page through zoom, and the switch hides them.
  const places = {};
  for (const button of ["#zoom-100", "#zoom-in", "#zoom-fit"]) {
    await page.click(button);
    await still(button);
    places[button] = (await look()).lines;
  }
  check("theLinesFollowTheZoom", Object.values(places).every((lines) => lines.length === 2 && lines.every((line) => line.error <= 0.75)), places);
  const overlay = async (name) => {
    await page.click("#view-menu");
    await page.waitFor(`document.querySelector('[data-overlay="${name}"]')`, "the view menu");
    await page.click(`[data-overlay="${name}"]`);
    await page.click("#view-menu");
    await page.waitFor(`!document.querySelector("[data-overlay]")`, "the view menu closed");
  };
  const quiet = writes.length;
  await overlay("guides");
  const hidden = await look();
  check("theSwitchHidesTheGuidesAndWritesNothing", hidden.lines.length === 0 && hidden.grips === 0 && writes.length === quiet, hidden);
  await page.evaluate(`document.querySelector("#guide-new-position").focus()`);
  await type("5");
  await key("Enter", "Enter");
  await shown([v(200), h(200), v(5)], "a new guide shows the guides");
  await still("a new guide shows the guides");

  // 8. Strange values: Studio shows what it knows, and an edit keeps the rest.
  await open("damaged");
  await shown([v(60)], "the known guide");
  await still("the damaged project");
  seen = await look();
  await press(point(seen, 60, 700));
  await move(point(seen, 60, 700), point(seen, 90, 700));
  await release(point(seen, 90, 700));
  await shown([v(90)], "the moved known guide");
  await still("the moved known guide");
  const kept = await guidesIn("damaged");
  check("anEditKeepsTheEntriesOfOtherPrograms", equal(kept.map((entry) => entry && Object.fromEntries(Object.entries(entry).sort())), [{ axis: "vertical", label: "column", position: 90 }, ...strange.slice(1).map((entry) => entry && Object.fromEntries(Object.entries(entry).sort()))]) &&
    equal(seen.rows, ["vertical:60:0", "horizontal:5000:0"]), { kept, rows: seen.rows });

  // 9. Zero and twelve guides: the same bytes in each format and preview.
  await open("card");
  await shown([], "the card without guides");
  await still("the card");
  const pictures = async () => {
    const answers = {};
    for (const name of ["preview.png?scale=1", "preview.svg", "thumbnail.png"]) {
      const response = await fetch(`${server.base}/api/projects/card/${name}`);
      assert.ok(response.ok, name);
      answers[name] = createHash("sha256").update(Buffer.from(await response.arrayBuffer())).digest("hex");
    }
    return answers;
  };
  const zero = { files: await exportEveryFormat(page, "zero"), pictures: await pictures() };
  const twelve = [0, 75, 150, 225.5, 300, 600].flatMap((at) => [v(at), h(at)]);
  await call("card", "/operations", { actor, operation: { op: "updateCanvas", guides: twelve } });
  await shown(twelve, "twelve guides");
  await still("twelve guides");
  const full = { files: await exportEveryFormat(page, "twelve"), pictures: await pictures() };
  const names = Object.keys(zero.files);
  check("noExportHasAGuide", names.length === 8 && names.every((name) => zero.files[name] === full.files[name] && !zero.files[name].startsWith("!")), { zero: zero.files, twelve: full.files });
  check("noPreviewOrThumbnailHasAGuide", equal(zero.pictures, full.pictures), { zero: zero.pictures, twelve: full.pictures });

  // 10. A reload keeps the guides. Themes, languages and narrow windows.
  await page.reload();
  await page.waitFor(`document.querySelectorAll(".page-guide").length === 12`, "the guides after a reload", 20000);
  await still("after a reload");
  const looks = [];
  for (const [theme, language, width] of [["light", "en", 1400], ["dark", "fr", 1100], ["light", "de", 720], ["dark", "de", 390]]) {
    await page.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: density === 1 ? 1 : 0, mobile: false });
    await page.evaluate(`(() => {
      const select = document.querySelector("#setting-language");
      select.value = "${language}";
      select.dispatchEvent(new Event("change", { bubbles: true }));
      document.documentElement.dataset.mantineColorScheme = "${theme}";
    })()`);
    await pause(200);
    if (await page.evaluate(`!document.querySelector("#guide-add")?.getClientRects().length`)) {
      await page.click("#edit-canvas");
      await page.waitFor(`document.querySelector("#guide-add")?.getClientRects().length`, "the panel in a narrow window").catch(() => undefined);
    }
    await page.evaluate(`document.querySelector("#guide-add")?.scrollIntoView({ block: "center" })`);
    await pause(150);
    const at = await page.evaluate(`(() => {
      const panel = document.querySelector("#guides-panel").getBoundingClientRect();
      const inside = (node) => { const b = node.getBoundingClientRect(); return b.width > 0 && b.left >= panel.left - 1 && b.right <= Math.min(panel.right, innerWidth) + 1; };
      const fits = (node) => node.scrollWidth <= node.clientWidth + 1;
      return { text: document.querySelector("#guide-add").textContent, controls: [...document.querySelectorAll("#guides-panel button, #guides-panel input")].filter((node) => node.type !== "radio").every(inside),
        labels: [...document.querySelectorAll("#guides-panel .guide-axis, #guide-axis label, #guide-add .mantine-Button-label, #guides-clear .mantine-Button-label")].filter((node) => !fits(node)).map((node) => node.textContent),
        lines: [...document.querySelectorAll(".page-guide")].filter((node) => node.getClientRects().length).length };
    })()`);
    if (options.shots) {
      mkdirSync(resolve(options.shots), { recursive: true });
      const picture = await page.send("Page.captureScreenshot", { format: "png" });
      writeFileSync(join(resolve(options.shots), `guides-${theme}-${language}-${width}.png`), Buffer.from(picture.data, "base64"));
    }
    looks.push({ theme, language, width, ...at });
  }
  check("themesLanguagesAndNarrowWindows", looks.every((entry) => entry.controls && entry.labels.length === 0 && entry.lines === 12) && new Set(looks.map((entry) => entry.text)).size === 3, looks);
  result.errors = page.events;
  check("noErrorInTheBrowser", page.events.length === 0, page.events);
  result.ok = failures.length === 0;
} catch (error) {
  failures.push(String(error.stack ?? error));
  if (browser) {
    const shot = await browser.page.send("Page.captureScreenshot", { format: "png" }).catch(() => null);
    if (shot) writeFileSync(join(dirname(output), "guides-failure.png"), Buffer.from(shot.data, "base64"));
  }
} finally {
  result.failures = failures;
  writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
  try { await browser?.close(); } finally { front?.stop(); await server.stop(); }
}
console.log(JSON.stringify(result, null, 2));
if (failures.length > 0) process.exitCode = 1;
