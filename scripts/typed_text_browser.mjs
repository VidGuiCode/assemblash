// Browser acceptance for text that the person typed and that was not saved: no
// later message removes it, the lines of the status leave the handles and the zoom
// controls free at Fit, and after a press on them Delete, Backspace and Enter do
// nothing to the selected layer.
//
// Each case has a new project. The check holds requests of Studio in the
// browser, so the order of the actions does not depend on the computer.
//
//   node scripts/typed_text_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>   use this interface build, not the embedded one
//   --part 1/3      run each third case, to run the parts side by side
//   --only <text>   run only the cases with a name that matches
import assert from "node:assert/strict";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, pause, serve, serveInterface } from "./page_view_server.mjs";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const options = Object.fromEntries(process.argv.slice(2).reduce((all, value, index, args) => {
  if (value.startsWith("--")) all.push([value.slice(2), args[index + 1]]);
  return all;
}, []));
for (const key of ["binary", "workspace", "output"]) assert.ok(options[key], `Require --${key}`);
const binary = resolve(options.binary), workspace = resolve(options.workspace), output = resolve(options.output);
assert.ok(!existsSync(join(workspace, "projects")), "Use a fresh workspace");
mkdirSync(dirname(output), { recursive: true });
cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");

cli(binary, "font", "add", join(repo, "crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf"), "--license", "OFL-1.1", "--font-store", join(workspace, "fonts"));

const result = { check: "typedText", ok: false, cases: 0 };
const failures = [];
const [part, parts] = (options.part ?? "1/1").split("/").map(Number);
let count = 0, browser, front;
const server = await serve(binary, workspace);
const agent = { kind: "agent", name: "typed-text-check" };

try {
  // The list of projects is read when Studio opens.
  const create = async (name) => {
    const response = await fetch(`${server.base}/api/projects`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: name, name, width: 800, height: 800, background: "#ffffff" }) });
    assert.ok(response.ok, await response.text());
  };
  for (let number = 1; number <= 64; number += 1) await create(`p${number}`);
  await create("other");
  front = await serveInterface(options.ui ? resolve(options.ui) : null, server.base);
  browser = await startBrowser(front.base, 1500, 1000);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page } = browser;
  const run = (script) => page.evaluate(`(() => { ${script} })()`);
  const read = (expression) => page.evaluate(expression);
  const wait = (test, what) => page.waitFor(test, what, 8000);
  await page.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  // `gate.hold` names the requests that wait, as "METHOD path". `gate.pass()` lets
  // the first one go: "pass", or "refuse" (the server says no).
  const installGate = () => run(`
    const real = window.fetch;
    window.gate = { held: [], hold: null, said: [] };
    window.fetch = async (path, init) => {
      const name = (init?.method ?? "GET") + " " + String(path);
      const fate = gate.hold?.test(name) ? await new Promise((go) => gate.held.push({ name, go })) : "pass";
      if (fate === "refuse") return new Response(JSON.stringify({ error: { code: "testRefusal", message: "The test says no." } }), { status: 422, headers: { "content-type": "application/json" } });
      return real(path, init);
    };
    gate.pass = (fate = "pass") => gate.held.shift().go(fate);
    const status = document.querySelector("#status");
    new MutationObserver(() => gate.said.push(status.textContent)).observe(status, { childList: true, characterData: true, subtree: true });
    window.type = (input, text) => {
      input.focus();
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, text);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
  `);

  await installGate();
  let id = "";
  const call = async (path, body, project = id) => {
    const response = await fetch(`${server.base}/api/projects/${project}${path}`, body === undefined ? undefined
      : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const answer = await response.json();
    assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
    return answer;
  };
  const layers = async (project = id) => (await call("/document", undefined, project)).layers;
  const theirs = (name, project = id) => call("/operations", { actor: agent, operation: { op: "create", type: "shape", name, position: { at: "root" }, transform: { x: 10, y: 10, width: 50, height: 50 }, shape: { kind: "rect" }, fill: "#336699" } }, project);

  const quiet = async () => {
    for (let calm = 0, left = 240; calm < 4 && left > 0; left -= 1) {
      calm = await read(`!gate.held.length && !document.querySelector("#save-state").textContent.match(/Working|Saving/) && ["settled", undefined].includes(document.querySelector("#canvas").dataset.view)`) ? calm + 1 : 0;
      await pause(25);
    }
  };
  const hold = (pattern) => run(`gate.hold = ${pattern};`);
  const held = (what = "a request that waits") => wait("gate.held.length", what);
  /** Lets the first held request go. Without `more`, no later one waits. */
  const pass = async (fate = "pass", more = false) => { await held(); await run(`${more ? "" : "gate.hold = null;"} gate.pass(${JSON.stringify(fate)});`); };
  const can = (which) => read(`!document.querySelector("#${which}").disabled`);
  const keyOf = { Enter: ["Enter", 13, "\r"], Tab: ["Tab", 9], Backspace: ["Backspace", 8], z: ["KeyZ", 90], v: ["KeyV", 86], k: ["KeyK", 75], ArrowRight: ["ArrowRight", 39], Delete: ["Delete", 46], Escape: ["Escape", 27], Home: ["Home", 36], End: ["End", 35], c: ["KeyC", 67], R: ["KeyR", 82], " ": ["Space", 32, " "] };
  const key = async (name, more = {}, up = true) => {
    const [code, number, text] = keyOf[name];
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: name, code, windowsVirtualKeyCode: number, ...(text ? { text } : {}), ...more });
    if (up) await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: name, code, windowsVirtualKeyCode: number });
  };
  const ctrlZ = () => key("z", { modifiers: 2 });
  /** An own edit: a new rectangle. */
  const addShape = async () => {
    await page.click("#add-shape");
    await wait(`document.querySelector('[data-shape="rect"]')?.getClientRects().length`, "the shapes");
    await page.click('[data-shape="rect"]');
  };
  const open = async (name) => {
    await page.click("#project-add");
    await wait(`document.querySelector('#project-options [data-project-id="${name}"]')`, `${name} in the picker`);
    await page.click(`#project-options [data-project-id="${name}"]`);
    await wait(`document.querySelector('[role=tab][data-tab-id="${name}"][aria-selected=true]') && !document.querySelector("#canvas").hidden`, `the project ${name}`);
    await quiet();
  };
  const asks = () => read(`Boolean(document.querySelector("#step-question [data-step]")?.getClientRects().length)`);
  const answer = (which) => run(`document.querySelector("#step-question [data-step-${which}]").click();`);
  /** Opens the form for a copy and writes its name. */
  const copyForm = async (name) => {
    await run(`document.querySelector("#duplicate-project").click();`);
    await wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name of the copy");
    await run(`type(document.querySelector("#name-dialog-input"), "${name}");`);
    await wait(`!document.querySelector("#name-dialog-confirm").disabled`, "Copy");
  };
  const confirmCopy = () => run(`document.querySelector("#name-dialog-confirm").click();`);

  const testCase = async (name, body) => {
    if (options.only && !new RegExp(options.only).test(name)) return;
    if (count++ % parts !== part - 1) return;
    result.cases += 1;
    const problems = [], check = (holds, text) => { if (!holds) problems.push(text); };
    try {
      id = `p${count}`;
      await open(id);
      // Each case starts with the same view, whatever the case before it did.
      await page.send("Emulation.setDeviceMetricsOverride", { width: 1500, height: 1000, deviceScaleFactor: 1, mobile: false });
      await run(`if (document.querySelector(".structure").classList.contains("dock-closed")) document.querySelector("#dock-toggle").click();
        document.querySelector("#properties-tab").click(); document.querySelector("#zoom-fit").click();`);
      await quiet();
      await run("gate.said.length = 0;");
      await body(check);
    } catch (error) {
      problems.push(error.message.slice(0, 400));
    }
    if (problems.length) failures.push(`${name}: ${problems.join("; ")} | said: ${JSON.stringify(await read("gate.said"))}`);
    // The next case starts without a dialog and without a request that waits.
    await run(`gate.hold = null; while (gate.held.length) gate.pass();`);
    if (await asks()) await answer("cancel");
    await run(`for (const one of document.querySelectorAll("[role=dialog] .mantine-Modal-close")) if (one.getClientRects().length) one.click();
      if (document.querySelector("#settings-dialog")?.dataset.state === "open") document.querySelector("#settings-close").click(); document.querySelector("#canvas").focus();`);
    await quiet();
  };

  const POST = `/^POST .*(operations|operation-batches)/`;
  // --- helpers for the messages ----------------------------------------------
  /** Both lines of the status, and the indicator. */
  const says = () => read(`({ first: document.querySelector("#status").textContent, kind: document.querySelector("#status").dataset.kind, second: document.querySelector("#status-second")?.textContent ?? "", save: document.querySelector("#save-state").textContent.trim() })`);
  const is = async (check, first, kind, second, save) => {
    const now = await says();
    check(first.test(now.first) && now.kind === kind && (second instanceof RegExp ? second.test(now.second) : now.second === second) && now.save === save, `Studio says ${JSON.stringify(now)}`);
  };
  const REASON = /The test says no/, ATTENTION = "Changes need attention", SAVED = "All changes saved";
  const ctrlShiftZ = () => key("z", { modifiers: 10 });
  /** Some own edits, from the first request that waits to the last answer. */
  const answers = async (...fates) => { for (const [index, fate] of fates.entries()) await pass(fate, index < fates.length - 1); await quiet(); };

  // --- text that the person typed and that was not saved ----------------------
  const SENTENCE = "Recover this sentence";
  /** A text layer of another client. */
  const words = async (text = "Start", pageId) => (await call("/operations", { actor: agent, ...(pageId ? { pageId } : {}), operation: { op: "create", type: "text", name: "t", position: { at: "root" }, transform: { x: 100, y: 500, width: 300, height: 80 }, text, fontFamily: "Noto Sans", fontSize: 32, color: "#101820" } })).created[0];
  const writeText = async (layer, text = SENTENCE) => {
    await wait(`document.querySelector('.layer-hitbox[data-id="${layer}"]')`, "the text layer");
    await run(`document.querySelector('.layer-hitbox[data-id="${layer}"]').dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true }));`);
    await wait(`document.querySelector(".inline-text-editor")`, "the text editor");
    await run(`const area = document.querySelector(".inline-text-editor");
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set.call(area, ${JSON.stringify(text)});
      area.dispatchEvent(new Event("input", { bubbles: true }));`);
  };
  /** Saves the open text. The request waits. */
  const saveText = async () => { await hold(POST); await key("Enter", { modifiers: 2, text: undefined }); await held(); };
  const remove = (layer) => call("/operations", { actor: agent, operation: { op: "delete", id: layer } });
  const visible = async (text = SENTENCE) => read(`[...document.querySelectorAll("#status, #status-second")].some((one) => one.getClientRects().length && one.textContent.includes(${JSON.stringify(text)})) || document.querySelector(".inline-text-editor")?.value === ${JSON.stringify(text)}`);
  const kept = async (check, more = "") => check(await visible() && (await says()).save === ATTENTION, `the text is not on the screen${more}: ${JSON.stringify(await says())}`);
  await testCase("text: the search with Undo is open when Undo goes off", async (check) => {
    const layer = await words();
    await writeText(layer);
    await saveText();
    await key("k", { modifiers: 2 });
    await wait(`document.querySelector("#command-search")`, "the search");
    await run(`type(document.querySelector("#command-search"), "undo");`);
    await pause(300);
    await call("/undo", { actor: agent });
    await pass();
    await wait(`document.querySelector("#undo").disabled && document.querySelector("#status").textContent.includes(${JSON.stringify(SENTENCE)})`, "the message with the text");
    await key("Enter");
    await quiet();
    await kept(check);
  });
  await testCase("text: a copy of the project waits behind the refused text", async (check) => {
    const layer = await words();
    await writeText(layer);
    await saveText();
    await remove(layer);
    await ctrlZ();
    await copyForm(`${id}-copy`);
    await confirmCopy();
    await pass();
    await quiet();
    await kept(check);
  });
  /** A rectangle of the person, selected. The arrow key moves it, also when another client changes something else. */
  const mover = async () => {
    await addShape();
    await quiet();
    const one = (await layers()).find((layer) => layer.type === "shape").id;
    return async () => {
      await run(`document.querySelector('.layer[data-id="${one}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); document.querySelector("#canvas").focus();`);
      await wait(`document.querySelector('.layer.selected[data-id="${one}"]')`, "the selection");
      await key("ArrowRight");
    };
  };
  await testCase("refusal: another client removes the page before save", async (check) => {
    await call("/pages", { action: "insert", at: 1, actor: agent });
    const first = (await call("/pages")).pages[0].pageId;
    const layer = await words();
    await writeText(layer);
    await saveText();
    await call("/pages", { action: "remove", pageId: first, actor: agent });
    await answers("pass");
    await kept(check);
    const remaining = (await call("/pages")).pages;
    check(remaining.length === 1 && remaining[0].pageId !== first, "the first page was not removed");
    check((await call(`/document?pageId=${remaining[0].pageId}`)).layers.length === 0, "the text went to another page");
  });
  await testCase("refusal: another client locks the text before save", async (check) => {
    const layer = await words();
    await writeText(layer);
    await saveText();
    await call("/operations", { actor: agent, operation: { op: "setLocked", id: layer, locked: true } });
    await answers("pass");
    await kept(check);
    const stored = (await layers()).find((one) => one.id === layer);
    check(stored.locked && stored.text === "Start", "the locked text changed");
  });
  for (const fate of ["refuse", "pass"]) await testCase(`refusal: cancel page removal between a move and Undo (${fate})`, async (check) => {
    await page.click("#page-add");
    await wait('document.querySelector("#page-previous:not(:disabled)")', "the second page");
    await page.click("#page-previous");
    await wait('document.querySelector("#page-indicator").textContent.trim() === "1 / 2"', "the first page");
    await quiet();
    const move = await mover();
    const before = await layers();
    await hold(POST);
    await move();
    await held();
    await run("gate.confirm = window.confirm; window.cancelled = false; window.confirm = () => { window.cancelled = true; return false; };");
    await page.click('[aria-label="More page options"]');
    const item = `[...document.querySelectorAll('[role="menuitem"]')].find((node) => node.textContent.trim() === "Remove page")`;
    await wait(`${item}?.getClientRects().length`, "Remove page");
    await run(`${item}.click(); document.querySelector("#undo").click();`);
    await answers(fate);
    check(await read("window.cancelled"), "no page removal question");
    await run("window.confirm = gate.confirm;");
    check(JSON.stringify(await layers()) === JSON.stringify(before), "Undo did not leave the original rectangle");
  });
  await testCase("text: a later edit in the same series is saved: the text stays, and the indicator ends", async (check) => {
    const move = await mover(), layer = await words();
    await writeText(layer);
    await saveText();
    await move();
    await remove(layer);
    await pass("pass", true);
    await held("the first move");
    // This edit starts after the refusal, so it has a message of its own.
    await move();
    await answers("pass", "pass");
    await is(check, /You typed: Recover this sentence$/, "error", /^Edit complete/, ATTENTION);
    // The next action ends it, as each old refusal.
    await move();
    await quiet();
    await is(check, /^Edit complete|^Added/, "info", "", SAVED);
  });
  await testCase("text: two texts are refused: both are on the first line, the newest in front", async (check) => {
    const first = await words(), second = await words("Other");
    await writeText(first);
    await saveText();
    await writeText(second, "And this one");
    await key("Enter", { modifiers: 2, text: undefined });
    await remove(first);
    await remove(second);
    await pass();
    await quiet();
    await is(check, /You typed: And this one Your text .*You typed: Recover this sentence$/, "error", "", ATTENTION);
  });
  await testCase("text: a notice without an action, and then a refusal: both go to the second line", async (check) => {
    const move = await mover(), layer = await words();
    await writeText(layer);
    await saveText();
    await move();
    await remove(layer);
    await pass("pass", true);
    await held("the second edit");
    await run(`document.querySelector("#canvas").focus();`);
    await key("v", { modifiers: 2 });
    check(/copy|paste|clipboard/i.test((await says()).second), `no notice: ${JSON.stringify(await says())}`);
    await answers("refuse");
    await is(check, /You typed: Recover this sentence$/, "error", REASON, ATTENTION);
    check(await read(`document.querySelector("#status-second")?.dataset.kind`) === "error", "the refusal has the colour of a notice");
  });
  await testCase("text: an own edit joins a read in the background: the text stays", async (check) => {
    const move = await mover(), layer = await words();
    await writeText(layer);
    await saveText();
    await remove(layer);
    await pass();
    await quiet();
    await is(check, /You typed: Recover this sentence$/, "error", "", ATTENTION);
    await hold(`/^GET .*\\/document/`);
    await theirs("theirs");
    await held("the read");
    await move();
    await run("gate.hold = null; while (gate.held.length) gate.pass();");
    await quiet();
    await is(check, /You typed: Recover this sentence$/, "error", /^Edit complete|^Added/, ATTENTION);
  });
  await testCase("text: Undo of an agent step that cannot go: the reason is its own", async (check) => {
    const layer = await words();
    await call("/pages", { action: "insert", at: 1, actor: agent });
    await wait(`/1 \\/ 2/.test(document.querySelector("#page-indicator").textContent)`, "two pages");
    await quiet();
    await page.click("#agents-connected").catch(() => {});
    await run(`document.querySelector("#activity-tab").click();`);
    await writeText(layer);
    await saveText();
    await page.click("#page-next");
    const row = `[...document.querySelectorAll("#activity-view .activity-undo")].find((one) => !one.disabled)`;
    await wait(row, "the step of the agent");
    await run(`${row}.click();`);
    await remove(layer);
    await pass();
    await quiet();
    const now = await says();
    check(/You typed: Recover this sentence$/.test(now.first) && !/You typed/.test(now.second) && now.second !== "", `Studio says ${JSON.stringify(now)}`);
  });
  await testCase("x, Ctrl+Z, Ctrl+Z, Ctrl+Shift+Z in a copy with an old step to redo: the layer stays", async (check) => {
    await addShape();
    await quiet();
    await copyForm(`${id}-copy`);
    await confirmCopy();
    id = `${id}-copy`;
    await wait(`document.querySelector('[role=tab][data-tab-id="${id}"][aria-selected=true]')`, "the copy");
    await quiet();
    const [layer] = await layers();
    const pick = async () => { await run(`document.querySelector('.layer[data-id="${layer.id}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); document.querySelector("#canvas").focus();`); await wait(`document.querySelector(".layer.selected")`, "the selection"); };
    await pick();
    await key("Backspace");
    await quiet();
    await ctrlZ();
    await quiet();
    check((await layers()).length === 1 && !await can("undo") && await can("redo"), "the start of the case");
    await pick();
    await hold(POST);
    await key("ArrowRight");
    await held();
    await ctrlZ();
    await ctrlZ();
    await ctrlShiftZ();
    await answers("refuse");
    check((await layers()).length === 1, "the redo deleted the layer again");
  });
  await testCase("text: Undo goes off while Tab goes to the buttons, then Enter and Backspace", async (check) => {
    await words();
    await copyForm(`${id}-copy`);
    await confirmCopy();
    id = `${id}-copy`;
    await wait(`document.querySelector('[role=tab][data-tab-id="${id}"][aria-selected=true]')`, "the copy");
    await quiet();
    const [layer] = await layers();
    await run(`document.querySelector('.layer[data-id="${layer.id}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); document.querySelector("#canvas").focus();`);
    await wait(`document.querySelector(".layer.selected")`, "the selection");
    await hold(POST);
    await key("ArrowRight");
    await held();
    await page.click("#history-shortcut");
    await run(`document.querySelector("#history-shortcut").focus();`);
    await key("Tab");
    await answers("refuse");
    await key("Enter");
    await key("Backspace");
    await key("Tab");
    await quiet();
    check((await layers())[0].text === "Start", `the text is ${JSON.stringify((await layers())[0].text)}`);
  });

  // --- the two lines take no press from the page ------------------------------
  const size = async (width, height) => { await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false }); await pause(150); await quiet(); };
  const mouse = (type, { x, y }) => page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: type === "mouseMoved" ? 0 : 1 });
  const drag = async (from, dx, dy) => {
    await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...from });
    await mouse("mousePressed", from);
    for (const part of [0.5, 1]) await mouse("mouseMoved", { x: from.x + dx * part, y: from.y + dy * part });
    await mouse("mouseReleased", { x: from.x + dx, y: from.y + dy });
    await quiet();
  };
  const box = (selector) => read(`(() => { const { left, top, right, bottom } = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { left, top, right, bottom, x: (left + right) / 2, y: (top + bottom) / 2 }; })()`);
  const under = ({ x, y }) => read(`(({ id, className, dataset }) => dataset.handle ?? (id || className))(document.elementFromPoint(${x}, ${y}))`);
  const zoom = async (which) => { await run(`document.querySelector("#zoom-${which}").click();`); await pause(150); await quiet(); };
  const shape = async (x, y, width, height) => (await call("/operations", { actor: agent, operation: { op: "create", type: "shape", name: "s", position: { at: "root" }, transform: { x, y, width, height }, shape: { kind: "rect" }, fill: "#336699" } })).created[0];
  const pick = async (layer) => {
    await run(`document.querySelector('.layer[data-id="${layer}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); document.querySelector("#canvas").focus();`);
    await wait(`document.querySelectorAll(".resize-handle").length === 8`, "the handles");
  };
  /** Typed text on the first line, and a refused copy on the second one. */
  const twoLines = async (text = SENTENCE) => {
    const layer = await words();
    await writeText(layer, text);
    await saveText();
    await remove(layer);
    await copyForm(`${id}-copy`);
    await confirmCopy();
    await pass();
    await quiet();
    const now = await says();
    assert.ok(now.first.includes("You typed: ") && /^No copy was made/.test(now.second), `the two lines: ${JSON.stringify(now)}`);
    await wait(`![...document.querySelectorAll(".mantine-Modal-overlay")].some((one) => one.getClientRects().length)`, "the end of the dialog");
  };
  const SIZES = [[800, 700], [1280, 800], [1440, 900], [1500, 950], [1501, 950], [1600, 1000], [1920, 1080]];
  const LONG = "A long text of a person. ".repeat(18);
  /** Shows or hides the rulers and the panels, with the keys of the person. */
  const show = async (width, height, rulers = false, panels = true) => {
    await size(width, height);
    const now = await read(`(({ classList }) => [classList.contains("show-rulers"), !classList.contains("panels-hidden")])(document.querySelector(".workspace"))`);
    for (const [index, name, more] of [[0, "R", { modifiers: 8 }], [1, "Tab", {}]]) if (now[index] !== [rulers, panels][index]) { await run(`document.querySelector("#canvas").focus();`); await key(name, more); }
    await zoom("fit");
  };
  /** The controls of the zoom pill that something covers, also in part. */
  const covered = () => read(`[...document.querySelectorAll(".zoom-controls button")].filter((one) => one.getClientRects().length).filter((one) => {
    const { left, top, width, height } = one.getBoundingClientRect();
    return [0.1, 0.5, 0.9].some((x) => [0.1, 0.5, 0.9].some((y) => !one.contains(document.elementFromPoint(left + width * x, top + height * y))));
  }).map((one) => one.id)`);
  for (const panels of [true, false]) await testCase(`lines: the box of two lines has the height of one, and all eight handles and the zoom controls are free at Fit, panels ${panels ? "open" : "hidden"}`, async (check) => {
    const low = await shape(300, 700, 200, 100);
    const places = SIZES.flatMap((one) => [false, true].map((rulers) => [...one, rulers, panels]));
    try {
      const one = [];
      for (const place of places) { await show(...place); one.push(await box(".status-line")); }
      await show(1280, 800);
      await twoLines(LONG);
      for (const [index, place] of places.entries()) {
        await show(...place);
        await pick(low);
        const two = await box(".status-line"), name = place.join(" ");
        check(await read(`(({ classList }) => classList.contains("show-rulers") === ${place[2]} && classList.contains("panels-hidden") !== ${panels})(document.querySelector(".workspace"))`), `${name}: the rulers or the panels`);
        check(two.top > one[index].top - 0.5 && Math.abs(two.bottom - one[index].bottom) < 0.5, `${name}: one line ${one[index].top} to ${one[index].bottom}, two lines ${two.top} to ${two.bottom}`);
        for (const handle of ["nw", "n", "ne", "e", "se", "s", "sw", "w"]) {
          const hit = await under(await box(`.resize-handle[data-handle="${handle}"]`));
          check(hit === handle, `${name}: ${hit} is over the handle ${handle}`);
        }
        // The line has the complete width of the free area, as the pill below it.
        check(Math.abs(two.right - (await box(".zoom-controls")).right) < 1, `${name}: the line ends at ${two.right}`);
        const hidden = await covered();
        check(hidden.length === 0, `${name}: something is over ${hidden.join(", ")}`);
        // The pointer reaches both lines, so each one shows its complete text.
        for (const which of ["status", "status-second"]) {
          check(await under(await box(`#${which}`)) === which, `${name}: the pointer does not reach ${which}`);
          check(await read(`(({ title, textContent, scrollWidth, clientWidth }) => title === textContent && (scrollWidth > clientWidth || ${which === "status-second"}))(document.querySelector("#${which}"))`), `${name}: the title of ${which}`);
        }
      }
    } finally { await show(1280, 800); }
  });
  for (const [width, height] of [[1280, 800], [1440, 900]]) await testCase(`lines: a drag of the bottom handle at Fit, ${width} × ${height}`, async (check) => {
    const low = await shape(300, 700, 200, 100);
    await size(width, height);
    await twoLines();
    await pick(low);
    await zoom("fit");
    await drag(await box('.resize-handle[data-handle="s"]'), 0, -35);
    const now = (await layers()).find((one) => one.id === low).transform.height;
    check(now < 90, `the height is ${now}`);
  });
  await testCase("lines: at 100 %, a drag and a scroll that start on the page just above one line", async (check) => {
    const all = await shape(0, 0, 800, 800);
    await size(1280, 800);
    await zoom("100");
    const one = await box(".status-line");
    await twoLines();
    const canvas = await box("#canvas"), from = { x: one.left + 100, y: one.top - 6 };
    check(canvas.bottom > one.bottom && canvas.left < from.x && canvas.right > from.x, "the page is not under the lines");
    await page.send("Input.dispatchMouseEvent", { type: "mouseWheel", ...from, deltaX: 0, deltaY: 40 });
    await pause(300);
    check((await box("#canvas")).top < canvas.top, "the page did not scroll");
    check((await says()).second !== "", "the second line is gone");
    await pick(all);
    await drag(from, 40, -30);
    const now = (await layers()).find((layer) => layer.id === all).transform;
    check(now.x !== 0 && now.y !== 0, `the layer is at ${now.x}, ${now.y}`);
  });

  // --- after a press on the status line, Delete, Backspace and Enter do nothing to the layer
  const click = async (at) => { await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...at }); await mouse("mousePressed", at); await mouse("mouseReleased", at); await pause(30); };
  const onLine = async () => { const { left, y } = await box(".status-line"); const at = { x: left + 60, y }; assert.ok(await read(`Boolean(document.elementFromPoint(${at.x}, ${at.y})?.closest(".status-line"))`), "no status line there"); return at; };
  const beside = async () => { const { right, bottom } = await box("#canvas"); const at = { x: right + 40, y: bottom - 60 }; assert.equal(await read(`document.elementFromPoint(${at.x}, ${at.y})?.id`), "stage", "the place beside the page"); return at; };
  /** The layers that are selected, and whether a text is open. */
  const chosen = () => read(`[document.querySelectorAll(".layer.selected").length, Boolean(document.querySelector(".inline-text-editor"))].join()`);
  /** All that a key could change: the document, its history and the pages. */
  const whole = async () => JSON.stringify([await call("/document"), await call("/history"), await call("/pages")]);
  const typedMessage = async (text = LONG) => {
    const layer = await words();
    await writeText(layer, text);
    await saveText();
    await remove(layer);
    await pass();
    await quiet();
    assert.ok((await says()).first.includes("You typed: "), "no message with the text");
  };
  const KEYS = ["Delete", "Backspace", "Enter", "Tab"];
  for (const [width, height, copy] of [[1600, 1000, true], [1600, 1000, false], [1920, 1080, true], [1920, 1080, false]]) await testCase(`press: the canvas size and Zoom out near a long text, then Delete, ${width} × ${height}${copy ? ", after a copy" : ""}`, async (check) => {
    const one = await shape(300, 300, 200, 100);
    await show(width, height);
    await typedMessage();
    await pick(one);
    // The answer to the copy is on the second line. In 1.17.11 it replaced the text.
    if (copy) await key("c", { modifiers: 2 });
    const percent = await read(`document.querySelector("#zoom-value").textContent`);
    await click(await box("#zoom-out"));
    await quiet();
    check(await read(`document.querySelector("#zoom-value").textContent`) !== percent, "Zoom out did nothing");
    check(await chosen() === "1,false", `after Zoom out, ${await chosen()}`);
    await click(await box("#edit-canvas"));
    // This button ends the selection and shows the properties of the canvas.
    check(await chosen() === "0,false", "the canvas size did not open");
    await key("Delete");
    await quiet();
    check((await layers()).some((layer) => layer.id === one), "the layer is gone");
  });
  /** The text of a layer that was refused, on the screen or when the person opens the layer again. */
  const keptText = async (layer) => {
    if (!await read(`Boolean(document.querySelector(".inline-text-editor"))`)) {
      await run(`document.querySelector('.layer-hitbox[data-id="${layer}"]').dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true }));`);
      await wait(`document.querySelector(".inline-text-editor")`, "the text editor");
    }
    return read(`document.querySelector(".inline-text-editor").value`);
  };
  for (const state of ["saved", "waiting", "refused"]) await testCase(`press: the line, then each key, with an edit that is ${state}`, async (check) => {
    const one = await shape(50, 50, 200, 100), text = await words();
    await typedMessage();
    for (const what of ["shape", "text", "open text"]) for (const name of KEYS) {
      const typed = `Typed ${name}`, title = `${what}, ${name}`;
      await pick(what === "shape" ? one : text);
      if (state !== "saved") { await hold(POST); await key("ArrowRight"); await held(); }
      if (what === "open text") await writeText(text, typed);
      const before = await whole();
      await click(await onLine());
      check(await chosen() === "1,false", `${title}: after the press, ${await chosen()}`);
      if (what === "open text" && state === "saved") await quiet();
      await key(name);
      if (state !== "saved") await run(`gate.hold = null; while (gate.held.length) gate.pass(${JSON.stringify(state === "refused" ? "refuse" : "pass")});`);
      await quiet();
      const now = await layers();
      check(now.length === 2, `${title}: ${now.length} layers`);
      if (what !== "open text") {
        check(await chosen() === "1,false", `${title}: ${await chosen()}`);
        if (state !== "waiting") check(await whole() === before, `${title}: the project changed`);
      } else if (state === "refused") {
        const left = await keptText(text);
        check(left === typed, `${title}: the text is ${left}`);
        await key("Escape");
        await quiet();
      } else check(now.find((layer) => layer.id === text)?.text === typed, `${title}: the text is not saved`);
    }
  });
  // This was so before the rule for the keys, and it must stay.
  await testCase("text: an open text that is saved with a press on the line and refused opens again", async (check) => {
    const text = await words();
    await typedMessage();
    await writeText(text, "My new words");
    await hold(POST);
    await click(await onLine());
    await key("Delete");
    await pass("refuse");
    await quiet();
    check(await read(`document.querySelector(".inline-text-editor")?.value`) === "My new words", `the text is not open: ${JSON.stringify(await says())}`);
    // The editor has the keyboard: the keys are for the text again.
    await key("Backspace");
    const left = await read(`document.querySelector(".inline-text-editor")?.value`);
    check(left !== "My new words" && left !== undefined, `Backspace in the text: ${left}`);
    check((await layers()).find((layer) => layer.id === text)?.text === "Start", "the layer changed");
  });
  await testCase("press: the line keeps what the person typed in the panel", async (check) => {
    const one = await shape(50, 50, 200, 100), text = await words();
    await typedMessage();
    await pick(one);
    const put = (selector, value) => run(`const field = document.querySelector(${JSON.stringify(selector)}); field.focus();
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), "value").set.call(field, ${JSON.stringify(value)}); field.dispatchEvent(new Event("input", { bubbles: true }));`);
    await run(`document.querySelector('[data-paint-editor] input[value="json"]').click();`);
    await wait(`document.querySelector("[data-paint-json]")`, "the gradient as text");
    const paint = '{"kind":"linear","stops":[]}';
    await put("[data-paint-json]", paint);
    await page.click(`[id$="-apply-json"]`);
    await quiet();
    await click(await onLine());
    for (const name of ["Delete", "Backspace", "Enter"]) await key(name);
    check(await read(`document.querySelector("[data-paint-json]")?.value`) === paint, "the text of the gradient is gone");
    await call("/operations", { actor: agent, operation: { op: "defineSlot", slot: { name: "title", layer: text, kind: "text" } } });
    await quiet();
    await pick(text);
    await wait(`document.querySelector(".slot-edit")`, "the slot");
    await run(`document.querySelector(".slot-edit").click();`);
    await wait(`document.querySelector("input.slot-edit-name, .slot-edit-name input")`, "the form of the slot");
    await put("input.slot-edit-name, .slot-edit-name input", "headline");
    await click(await onLine());
    for (const name of ["Delete", "Backspace", "Enter"]) await key(name);
    check(await read(`document.querySelector("input.slot-edit-name, .slot-edit-name input")?.value`) === "headline", "the name of the slot is gone");
    check((await layers()).length === 2, "a layer is gone");
  });
  for (const way of ["the same layer", "another layer", "a row of the layers", "the stage", "an arrow key", "Tab"]) await testCase(`press: the line, then ${way}: Delete works again`, async (check) => {
    const one = await shape(50, 50, 200, 100), other = await shape(400, 50, 200, 100);
    await typedMessage();
    await pick(one);
    await click(await onLine());
    await key("Delete");
    await quiet();
    check((await layers()).length === 2, "Delete removed the layer after the press on the line");
    if (way === "the same layer") await click(await box(".handle-box"));
    else if (way === "another layer") await click(await box(`.layer-hitbox[data-id="${other}"]`));
    else if (way === "a row of the layers") {
      await run(`document.querySelector("#layers-tab").click();`);
      const row = await box(`.layer[data-id="${other}"]`);
      check(await read(`Boolean(document.elementFromPoint(${row.x}, ${row.y})?.closest(".layer"))`), "the row does not show");
      await click(row);
    } else if (way === "the stage") {
      await click(await beside());
      check(await chosen() === "0,false", "the selection stays");
      // A drag on the page selects the other layer.
      const { left, right, bottom } = await box(`.layer-hitbox[data-id="${other}"]`);
      await drag({ x: right + 15, y: bottom + 25 }, left - right - 40, -40);
    } else await key(way === "Tab" ? "Tab" : "ArrowRight");
    check(await chosen() === "1,false", `before Delete, ${await chosen()}`);
    await key("Delete");
    await quiet();
    const left = (await layers()).map((layer) => layer.id).join();
    check(left === (["the same layer", "an arrow key", "Tab"].includes(way) ? other : one), `these layers stay: ${left}`);
  });
  await testCase("press: the line, then a dialog, a field and an open text: Enter, Delete and Backspace work there", async (check) => {
    const text = await words();
    await typedMessage();
    await pick(text);
    await click(await onLine());
    await copyForm("Copyy");
    await key("End");
    await key("Backspace");
    check(await read(`document.querySelector("#name-dialog-input").value`) === "Copy", "Backspace in the dialog");
    await key("Home");
    await key("Delete");
    check(await read(`document.querySelector("#name-dialog-input").value`) === "opy", "Delete in the dialog");
    await run(`type(document.querySelector("#name-dialog-input"), "${id}-copy");`);
    await key("Enter");
    await wait(`document.querySelector('[role=tab][data-tab-id="${id}-copy"][aria-selected=true]')`, "the copy after Enter");
    await quiet();
    await open(id);
    await pick(text);
    await click(await onLine());
    await writeText(text, "Two");
    await key("Enter");
    await key("Backspace");
    await key("Backspace");
    check(await read(`document.querySelector(".inline-text-editor")?.value`) === "Tw", `the open text is ${await read(`JSON.stringify(document.querySelector(".inline-text-editor")?.value)`)}`);
    await key("Enter", { modifiers: 2, text: undefined });
    await quiet();
    check((await layers()).map((layer) => layer.text).join() === "Tw", "the text is not saved");
    await click(await onLine());
    await run(`const field = document.querySelector("#transform-x"); field.focus(); field.select();`);
    const was = await read(`document.querySelector("#transform-x").value`);
    await key("Backspace");
    const now = await read(`JSON.stringify([document.activeElement.id, document.activeElement.value])`);
    check(was === "100" && now === '["transform-x",""]', `Backspace in a field of the panel: ${was}, then ${now}`);
    await key("Escape");
    check((await layers()).length === 1, "the layer is gone");
  });
  await testCase("press: a resize still waits for its measurement: Delete removes no layer", async (check) => {
    const text = await words("Some words of a text");
    await typedMessage();
    await pick(text);
    await hold(`/text-layout/`);
    const from = await box('.resize-handle[data-handle="e"]');
    for (const [type, x] of [["mousePressed", from.x], ["mouseMoved", from.x - 20], ["mouseMoved", from.x - 40], ["mouseReleased", from.x - 40]]) await mouse(type, { x, y: from.y });
    await held("the measurement");
    await click(await onLine());
    await key("Delete");
    await run("gate.hold = null; while (gate.held.length) gate.pass();");
    await quiet();
    check((await layers()).length === 1, "the layer is gone");
  });
  await testCase("press: with a finger", async (check) => {
    const one = await words();
    await typedMessage();
    try {
      await page.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
      await pick(one);
      const at = await onLine();
      await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [at] });
      await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await pause(400);
      for (const name of ["Delete", "Backspace", "Enter"]) await key(name);
      await quiet();
      check((await layers()).length === 1 && await chosen() === "1,false", `after a tap, ${await chosen()}`);
    } finally { await page.send("Emulation.setTouchEmulationEnabled", { enabled: false }); }
  });
  // A swipe on the line, and a click without a press, leave the keyboard on the button that was used before.
  for (const button of ["delete-layer", "undo", "redo"]) for (const what of ["text", "shape", "nothing"]) {
    // Delete does not show when no layer is selected, so the keyboard cannot be on it.
    if (button !== "delete-layer" || what !== "nothing") await testCase(`press: the line, with the keyboard on ${button} and ${what} selected`, async (check) => {
    try {
      for (const way of ["a swipe", "a click without a press"]) for (const name of ["Enter", "Delete", "Backspace", " "]) {
        const title = `${way}, ${name === " " ? "Space" : name}`;
        for (const { id: old } of await layers()) await remove(old);
        const one = what === "text" ? await words() : await shape(50, 50, 200, 100);
        await quiet();
        await pick(one);
        // One step back and one forward stay possible.
        for (const press of ["ArrowRight", "ArrowRight", ...(button === "redo" ? ["undo", "undo", "redo"] : ["undo"])]) {
          if (press === "ArrowRight") await key(press); else await click(await box(`#${press}`));
          await quiet();
        }
        if (button === "delete-layer") {
          // The release is beside the button, so the layer stays.
          await run(`document.querySelector("#layers-tab").click();`);
          await wait(`document.querySelector("#delete-layer").getClientRects().length`, "the button Delete");
          await mouse("mousePressed", await box("#delete-layer"));
          await mouse("mouseReleased", await box("#layers-tab"));
          await quiet();
        }
        // The first Escape can go from a panel to the page.
        if (what === "nothing") for (let n = 0; n < 3 && await chosen() !== "0,false"; n += 1) { await key("Escape"); await quiet(); }
        if (way === "a swipe") {
          await page.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
          const { x, y } = await onLine();
          await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
          for (const by of [20, 40, 60]) await page.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + by, y }] });
          await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
          await page.send("Emulation.setTouchEmulationEnabled", { enabled: false });
        } else await run(`document.querySelector("#status").click();`);
        await quiet();
        const state = async () => { const all = await layers(); return { count: all.length, x: all[0]?.transform.x, chosen: await chosen(), focus: await read("document.activeElement.id"), all: await whole() }; };
        const before = await state();
        await key(name);
        await quiet();
        const now = await state();
        const effect = now.count < before.count ? "the layer is gone" : now.chosen.endsWith("true") ? "the text is open" : now.x < before.x ? "undo" : now.x > before.x ? "redo" : JSON.stringify(now) === JSON.stringify(before) ? "nothing" : "another change";
        check(before.chosen === (what === "nothing" ? "0,false" : "1,false") && before.focus === button, `${title}: before the key, ${before.chosen} and the keyboard on ${before.focus}`);
        // As in 1.17.11 the browser presses the button. Where 1.17.11 opened the text or removed the layer, nothing occurs.
        const pressed = name === " " || (name === "Enter" && what !== "text");
        const expected = !pressed ? "nothing" : button === "delete-layer" ? "the layer is gone" : button;
        check(effect === expected, `${title}: ${effect}, and not ${expected}`);
        await key("Escape");
      }
    } finally { await page.send("Emulation.setTouchEmulationEnabled", { enabled: false }); }
  });
  }
  await testCase("press: the line, then Escape closes the Text drawer: Enter does not open it again", async (check) => {
    const one = await words();
    const open = () => read(`!document.querySelector("#add-panel").classList.contains("collapsed")`);
    await quiet();
    await pick(one);
    await click(await box("#add-text"));
    await quiet();
    check(await open(), "the drawer is not open");
    await click(await onLine());
    await run(`document.querySelector("#add-panel button").focus();`);
    await key("Escape");
    await quiet();
    check(!await open() && await read("document.activeElement.id") === "add-text" && await chosen() === "1,false", "after Escape, the keyboard is not on the button of the closed drawer");
    await key("Enter");
    await quiet();
    check(!await open(), "Enter opened the drawer");
    check(await chosen() === "1,false", "Enter opened the text");
  });
  for (const count of [2, 1]) await testCase(`press: the covered part of ${count === 2 ? "the round +" : "Add page"} at Fit, then each key`, async (check) => {
    const one = await shape(50, 50, 200, 100);
    if (count === 2) { await call("/pages", { action: "insert", at: 1, actor: agent }); await wait(`/1 \\/ 2/.test(document.querySelector("#page-indicator").textContent)`, "two pages"); }
    await quiet();
    const button = count === 2 ? ".page-insert" : ".page-add-below";
    await typedMessage();
    for (const [width, height] of [[1440, 900], [1501, 950], [1600, 1000], [1920, 1080]]) {
      await show(width, height);
      const { x, top, bottom } = await box(button), line = await box(".status-line"), at = { x, y: (Math.max(top, line.top) + Math.min(bottom, line.bottom)) / 2 };
      check(await read(`Boolean(document.elementFromPoint(${at.x}, ${at.y})?.closest(".status-line"))`), `${width}: the line is not over the button`);
      for (const name of KEYS) {
        await pick(one);
        const before = await whole();
        await click(at);
        check(await chosen() === "1,false", `${width}: after the press, ${await chosen()}`);
        await key(name);
        await quiet();
        check(await whole() === before, `${width}, ${name}: the project changed`);
      }
      // The part that is free works: the pointer reaches the button there.
      check(await read(`Boolean(document.elementFromPoint(${x}, ${line.top - top > bottom - line.bottom ? (top + line.top) / 2 : (line.bottom + bottom) / 2})?.closest("${button}"))`), `${width}: no part of the button is free`);
    }
  });
  await testCase("press: with the context menu or the Position panel open, a press on the line closes only that, and Delete removes no layer", async (check) => {
    const seen = {};
    // The window and the zoom are those of the case, not of the case before it.
    await show(1600, 1000);
    for (const what of ["menu", "position"]) for (const place of ["line", "beside"]) {
      const one = await shape(50, 50, 200, 100);
      await wait(`document.querySelector('.layer[data-id="${one}"]')`, "the layer");
      await quiet();
      await pick(one);
      await key("c", { modifiers: 2 });
      if (what === "menu") {
        const at = await box(`.layer-hitbox[data-id="${one}"]`);
        await run(`document.querySelector(".selection-box, .layer-hitbox[data-id='${one}']").dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: ${at.x}, clientY: ${at.y} }));`);
        await wait(`document.querySelector("#context-menu").getClientRects().length`, "the menu");
      } else {
        await page.click(".position-button");
        await wait(`document.querySelector("#position-popover").getClientRects().length`, "the Position panel");
      }
      await click(place === "line" ? await onLine() : await beside());
      const open = `[...document.querySelectorAll("#context-menu, #position-popover")].filter((panel) => panel.getClientRects().length).length`;
      await wait(`!${open}`, `the end of the ${what}`);
      const first = [await read(open), await chosen()].join();
      await key("Delete");
      await quiet();
      const left = (await layers()).some((layer) => layer.id === one);
      (seen[what] ??= []).push(`${first}, the layer ${left ? "stays" : "is gone"}`);
      if (left) await remove(one);
      await quiet();
    }
    for (const [what, [line, stage]] of Object.entries(seen)) check(line === "0,1,false, the layer stays" && stage === "0,1,false, the layer is gone", `${what}: on the line "${line}", beside the page "${stage}"`);
  });
  await testCase("press: the text of the line can be marked, and then Delete removes no layer", async (check) => {
    const one = await shape(50, 50, 200, 100);
    await typedMessage();
    await pick(one);
    const from = await onLine();
    await drag(from, 150, 0);
    check(await read(`getSelection().toString().length`) > 5, "no text is marked");
    await key("Delete");
    await quiet();
    check((await layers()).some((layer) => layer.id === one), "the layer is gone");
  });
  await testCase("lines: on Home, a message is below the projects and in the window", async (check) => {
    for (const [width, height] of SIZES) {
      await size(width, height);
      await page.click("#home-logo");
      await wait(`document.querySelector(".studio-home")?.getClientRects().length`, "Home");
      // The place of the line is measured, also when Home has no message.
      const over = await read(`(() => { const line = document.querySelector(".status-line"), was = line.hidden, text = document.querySelector("#status"), old = text.textContent;
        line.hidden = false; text.textContent = ${JSON.stringify(LONG)};
        const box = line.getBoundingClientRect(), home = document.querySelector(".studio-home").getBoundingClientRect(), out = [box.top >= home.bottom - 0.5, box.bottom <= innerHeight, box.width > innerWidth * 0.5];
        window.homeLine = () => { line.hidden = was; text.textContent = old; };
        return out.join(); })()`);
      check(over === "true,true,true", `${width}: the line on Home, ${over}`);
      await run("homeLine();");
      await page.click(`[role=tab][data-tab-id="${id}"]`);
      await wait(`document.querySelector('[role=tab][data-tab-id="${id}"][aria-selected=true]') && !document.querySelector("#canvas").hidden`, "the project again");
      await quiet();
    }
  });

  const reopenText = async (layer) => {
    await wait(`document.querySelector('.layer-hitbox[data-id="${layer}"]')`, "the original text layer");
    await run(`document.querySelector('.layer-hitbox[data-id="${layer}"]').dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));`);
    await wait('document.querySelector(".inline-text-editor")', "the editor");
    return read('document.querySelector(".inline-text-editor").value');
  };
  await testCase("recovery: two refusals of the same layer", async (check) => {
    const layer = await words();
    await writeText(layer, "First draft");
    await saveText();
    await writeText(layer, "Second draft");
    await key("Enter", { modifiers: 2, text: undefined });
    await answers("refuse", "refuse");
    check(await visible("Second draft"), "second draft missing");
    await key("Escape");
    check(await reopenText(layer) === "First draft", "first draft missing");
    await key("Escape");
    check((await layers())[0].text === "Start", "a refused draft was saved");
  });
  await testCase("recovery: an earlier refusal while the next editor is open", async (check) => {
    const layer = await words();
    await writeText(layer);
    await saveText();
    await writeText(layer, "Later");
    await answers("refuse");
    await key("Escape");
    check(await reopenText(layer) === SENTENCE, "Escape removed an earlier draft");
    await key("Escape");
  });
  await testCase("recovery: rename after refusal", async (check) => {
    const layer = await words();
    await writeText(layer);
    await saveText();
    await answers("refuse");
    await hold(POST);
    await run('document.querySelector(".inline-text-editor").blur();');
    await held();
    await page.click("#rename-project");
    await wait('document.querySelector("#name-dialog-input")?.getClientRects().length', "rename");
    await run(`type(document.querySelector("#name-dialog-input"), "${id}-renamed");`);
    await wait('!document.querySelector("#name-dialog-confirm").disabled', "confirm rename");
    await confirmCopy();
    await answers("refuse");
    id += "-renamed";
    await wait(`document.querySelector('[role=tab][data-tab-id="${id}"]')`, "renamed project");
    check(await reopenText(layer) === SENTENCE, "rename dropped the draft");
    await key("Escape");
  });
  for (const order of ["uu", "uurr", "uuurr"]) await testCase(`recovery: refused move then ${order}`, async (check) => {
    const move = await mover();
    const before = await layers();
    await hold(POST);
    await move();
    await held();
    for (const press of order) await (press === "u" ? ctrlZ() : ctrlShiftZ());
    await answers("refuse");
    check(JSON.stringify(await layers()) === JSON.stringify(before) && !await can("redo"), "history moved before the refused edit");
    await ctrlZ();
    await quiet();
    check((await layers()).length === 0, "fresh Undo did not work");
  });
  for (const redo of [false, true]) await testCase(`recovery: refused move, saved rectangle, two undos, redo ${redo}`, async (check) => {
    const move = await mover();
    const before = await layers();
    await hold(POST);
    await move();
    await held();
    await addShape();
    await ctrlZ();
    await ctrlZ();
    if (redo) { await ctrlShiftZ(); await ctrlShiftZ(); }
    await answers("refuse", "pass");
    const now = await layers();
    check(now.length === (redo ? 2 : 1) && now.some(one => one.id === before[0].id), "wrong history position");
  });
  await testCase("recovery: second Undo arrives after refusal during a later save", async (check) => {
    const move = await mover();
    const before = await layers();
    await hold(POST);
    await move();
    await held();
    await addShape();
    await ctrlZ();
    await pass("refuse", true);
    await held("the rectangle save");
    await ctrlZ();
    await answers("pass");
    check(JSON.stringify(await layers()) === JSON.stringify(before), "late Undo reached older work");
  });
  await testCase("recovery: repeated presses cannot redo old deletions", async (check) => {
    for (let i = 0; i < 3; i++) { await addShape(); await quiet(); }
    const before = await layers();
    const select = async (layer) => {
      await run(`document.querySelector('.layer[data-id="${layer.id}"]').click(); document.querySelector("#canvas").focus();`);
      await wait(`document.querySelector('.layer.selected[data-id="${layer.id}"]')`, "selected layer");
    };
    for (const layer of before.slice(0, 2)) { await select(layer); await key("Delete"); await quiet(); }
    await ctrlZ(); await quiet(); await ctrlZ(); await quiet();
    check(await can("redo") && (await layers()).length === 3, "missing older redo steps");
    await hold(POST);
    for (const layer of before) { await select(layer); await key("ArrowRight"); }
    await held();
    for (const command of "uuuurrr") await (command === "u" ? ctrlZ() : ctrlShiftZ());
    await answers("refuse", "refuse", "refuse");
    check(JSON.stringify(await layers()) === JSON.stringify(before), "a queued command changed earlier work");
    await ctrlShiftZ(); await quiet();
    check((await layers()).length === 2, "fresh Redo did not take exactly one step");
  });
  await testCase("recovery: the last Redo loses focus before Enter and Backspace", async (check) => {
    const layer = await words();
    await wait(`document.querySelector('.layer[data-id="${layer}"]')`, "text");
    await run(`document.querySelector('.layer[data-id="${layer}"]').click(); document.querySelector("#canvas").focus();`);
    await key("ArrowRight"); await quiet();
    await ctrlZ(); await quiet();
    await run('document.querySelector("#undo").focus();');
    await key("Tab");
    await wait('document.activeElement === document.querySelector("#redo")', "Tab reaches Redo");
    await key("Enter"); await quiet();
    await wait('document.querySelector("#redo").disabled && document.activeElement === document.querySelector("#redo").parentElement', "focus on the history group after Redo");
    await key("Enter"); await key("Backspace"); await key("Tab"); await quiet();
    check((await layers())[0]?.text === "Start", "a history key edited the text");
  });
  await testCase("recovery: reload before leaving a text editor", async (check) => {
    const layer = await words();
    await writeText(layer);
    await page.reload();
    await installGate();
    await wait(`document.querySelector('[role=tab][data-tab-id="${id}"][aria-selected=true]')`, "restored project");
    check(await reopenText(layer) === SENTENCE, "reload lost the draft");
    await run('document.querySelector(".inline-text-editor").blur();');
    await quiet();
    check((await layers())[0].text === "Start", "reload saved the draft on blur");
  });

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
console.log(JSON.stringify({ check: result.check, ok: result.ok, cases: result.cases }));
