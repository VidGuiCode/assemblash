// Browser acceptance for text that the person typed and that was not saved: no
// later message removes it, and the lines of the status take no press from the page.
//
// Each case has a new project. The check holds requests of Studio in the
// browser, so the order of the actions does not depend on the computer.
//
//   node scripts/undo_queue_browser.mjs --binary <assemblash> \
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

const result = { check: "undoQueue", ok: false, cases: 0 };
const failures = [];
const [part, parts] = (options.part ?? "1/1").split("/").map(Number);
let count = 0, browser, front;
const server = await serve(binary, workspace);
const agent = { kind: "agent", name: "undo-check" };

try {
  // The list of projects is read when Studio opens.
  const create = async (name) => {
    const response = await fetch(`${server.base}/api/projects`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: name, name, width: 800, height: 800, background: "#ffffff" }) });
    assert.ok(response.ok, await response.text());
  };
  for (let number = 1; number <= 30; number += 1) await create(`p${number}`);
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
  // the first one go: "pass", "drop" (it is not sent), "lose" (no answer) or
  // "refuse" (the server says no).
  await run(`
    const real = window.fetch;
    window.gate = { held: [], hold: null, said: [], undo: [], yes: true };
    window.confirm = () => gate.yes;
    window.fetch = async (path, init) => {
      const name = (init?.method ?? "GET") + " " + String(path);
      const fate = gate.hold?.test(name) ? await new Promise((go) => gate.held.push({ name, go })) : "pass";
      if (fate === "drop") throw new TypeError("Failed to fetch");
      if (fate === "refuse") return new Response(JSON.stringify({ error: { code: "testRefusal", message: "The test says no." } }), { status: 422, headers: { "content-type": "application/json" } });
      const answer = await real(path, init);
      if (fate === "lose") throw new TypeError("Failed to fetch");
      return answer;
    };
    gate.pass = (fate = "pass") => gate.held.shift().go(fate);
    const status = document.querySelector("#status"), undo = document.querySelector("#undo");
    new MutationObserver(() => gate.said.push(status.textContent)).observe(status, { childList: true, characterData: true, subtree: true });
    new MutationObserver(() => gate.undo.push(!undo.disabled)).observe(undo, { attributeFilter: ["disabled"] });
    window.type = (input, text) => {
      input.focus();
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, text);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
  `);

  let id = "";
  const call = async (path, body, project = id) => {
    const response = await fetch(`${server.base}/api/projects/${project}${path}`, body === undefined ? undefined
      : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const answer = await response.json();
    assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
    return answer;
  };
  const layers = async (project = id) => (await call("/document", undefined, project)).layers;
  const projects = async () => (await (await fetch(`${server.base}/api/projects`)).json()).projects.map((one) => one.id);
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
  const status = () => read(`document.querySelector("#status").textContent`);
  const focus = () => read(`document.activeElement.id || document.activeElement.className || document.activeElement.tagName`);
  const keyOf = { Enter: ["Enter", 13, "\r"], Tab: ["Tab", 9], Backspace: ["Backspace", 8], z: ["KeyZ", 90], v: ["KeyV", 86], k: ["KeyK", 75], ArrowRight: ["ArrowRight", 39], R: ["KeyR", 82] };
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
  const question = () => wait(`document.querySelector("#step-question [data-step-confirm]")?.getClientRects().length`, "the question");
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
      await run("gate.said.length = 0; gate.undo.length = 0;");
      await body(check);
    } catch (error) {
      problems.push(error.message.slice(0, 400));
    }
    if (problems.length) failures.push(`${name}: ${problems.join("; ")} | said: ${JSON.stringify(await read("gate.said"))}`);
    // The next case starts without a dialog and without a request that waits.
    await run(`gate.yes = true; gate.hold = null; while (gate.held.length) gate.pass();`);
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
  const SIZES = [[1280, 800], [1440, 900], [1600, 1000], [800, 700]];
  await testCase("lines: the box of two lines has the height of one, and all eight handles are free at Fit", async (check) => {
    const low = await shape(300, 700, 200, 100);
    const places = SIZES.flatMap((one) => [false, true].map((rulers) => [...one, rulers]));
    const show = async ([width, height, rulers]) => {
      await size(width, height);
      if (await read(`document.querySelector(".workspace").classList.contains("show-rulers")`) !== rulers) { await run(`document.querySelector("#canvas").focus();`); await key("R", { modifiers: 8 }); }
      await zoom("fit");
    };
    try {
      const one = [];
      for (const place of places) { await show(place); one.push(await box(".status-line")); }
      await twoLines("A long text of a person. ".repeat(12));
      await pick(low);
      for (const [index, place] of places.entries()) {
        await show(place);
        const two = await box(".status-line"), name = place.join(" ");
        check(await read(`document.querySelector(".workspace").classList.contains("show-rulers")`) === place[2], `${name}: the rulers`);
        check(two.top > one[index].top - 0.5 && Math.abs(two.bottom - one[index].bottom) < 0.5, `${name}: one line ${one[index].top} to ${one[index].bottom}, two lines ${two.top} to ${two.bottom}`);
        for (const handle of ["nw", "n", "ne", "e", "se", "s", "sw", "w"]) {
          const hit = await under(await box(`.resize-handle[data-handle="${handle}"]`));
          check(hit === handle, `${name}: ${hit} is over the handle ${handle}`);
        }
        // The pointer reaches both lines, so each one shows its complete text.
        for (const which of ["status", "status-second"]) {
          check(await under(await box(`#${which}`)) === which, `${name}: the pointer does not reach ${which}`);
          check(await read(`(({ title, textContent, scrollWidth, clientWidth }) => title === textContent && (scrollWidth > clientWidth || ${which === "status-second"}))(document.querySelector("#${which}"))`), `${name}: the title of ${which}`);
        }
      }
    } finally { await show([1280, 800, false]); await page.send("Emulation.clearDeviceMetricsOverride"); }
  });
  for (const [width, height] of [[1280, 800], [1440, 900]]) await testCase(`lines: a drag of the bottom handle at Fit, ${width} × ${height}`, async (check) => {
    const low = await shape(300, 700, 200, 100);
    try {
      await size(width, height);
      await twoLines();
      await pick(low);
      await zoom("fit");
      await drag(await box('.resize-handle[data-handle="s"]'), 0, -35);
      const now = (await layers()).find((one) => one.id === low).transform.height;
      check(now < 90, `the height is ${now}`);
    } finally { await page.send("Emulation.clearDeviceMetricsOverride"); }
  });
  await testCase("lines: at 100 %, a drag and a scroll that start on the page just above one line", async (check) => {
    const all = await shape(0, 0, 800, 800);
    try {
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
    } finally { await page.send("Emulation.clearDeviceMetricsOverride"); }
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
