// Browser acceptance for a copy of a project behind an undo that asks, for text
// that the person typed and that was not saved, and for an undo behind an edit
// that the server refuses.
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
  const keyOf = { Enter: ["Enter", 13, "\r"], Tab: ["Tab", 9], Backspace: ["Backspace", 8], z: ["KeyZ", 90], v: ["KeyV", 86], k: ["KeyK", 75], ArrowRight: ["ArrowRight", 39] };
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
  const noCopy = /No copy was made, because an Undo or a Redo/;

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
  // --- a copy behind an undo that asks ---------------------------------------
  /** An own step, and the step of an agent above it. Undo asks about it. */
  const twoSteps = async () => {
    await addShape();
    await quiet();
    await theirs("theirs");
    await wait(`document.querySelectorAll(".layer-hitbox").length === 2`, "the layer of the agent");
    await quiet();
  };
  const made = async (name) => (await projects()).includes(name);
  // The undo reads the steps before it asks. That request holds it.
  const STEPS = `/^GET .*\\/pages/`;
  /** Undo, then the copy: both wait. */
  const undoThenCopy = async (name) => {
    await hold(STEPS);
    await page.click("#undo");
    await held();
    await copyForm(name);
    await confirmCopy();
  };
  await testCase("undo that asks, then a copy: no copy, and Studio says why", async (check) => {
    await twoSteps();
    await undoThenCopy(`${id}-copy`);
    await pass();
    await question();
    await quiet();
    check(!await made(`${id}-copy`), "the copy was made without the undo");
    check(noCopy.test(await status()), `Studio says ${await status()}`);
    check(await asks(), "the question closed");
    check((await layers()).length === 2, "the project changed");
  });
  for (const [which, end] of [["cancel", "the copy is made"], ["confirm", "no copy, and the step is undone"]]) await testCase(`undo that asks, a reload, a copy, and the answer ${which} before the copy: ${end}`, async (check) => {
    await twoSteps();
    await hold(STEPS);
    await page.click("#undo");
    await held();
    // The reload is between them, so the person can answer before the copy.
    await run(`document.querySelector("#reload").click();`);
    await copyForm(`${id}-copy`);
    await confirmCopy();
    await run(`gate.hold = /^GET .*\\/document/; gate.pass();`);
    await question();
    await held("the reload");
    await answer(which);
    await run(`gate.hold = null; while (gate.held.length) gate.pass();`);
    await quiet();
    const yes = which === "confirm";
    check(await made(`${id}-copy`) !== yes, yes ? "the copy was made without the undo" : "no copy");
    check((await read("gate.said")).some((text) => noCopy.test(text)) === yes, "the message about the copy");
    check((await layers()).length === (yes ? 1 : 2), `${(await layers()).length} layers`);
  });
  await testCase("undo that asks, a copy that is refused, then yes: the step, and still no copy", async (check) => {
    await twoSteps();
    await undoThenCopy(`${id}-copy`);
    await pass();
    await question();
    await quiet();
    await answer("confirm");
    await quiet();
    check((await layers()).length === 1, "the step was not undone");
    check(!await made(`${id}-copy`), "the copy was made without the undo");
    await copyForm(`${id}-again`);
    await confirmCopy();
    await wait(`document.querySelector('[role=tab][data-tab-id="${id}-again"][aria-selected=true]')`, "the new copy");
    await quiet();
    check((await layers(`${id}-again`)).length === 1, "the new copy is not the page that shows");
  });
  await testCase("undo that asks, an own edit that closes the question, then the copy: no copy", async (check) => {
    await twoSteps();
    await hold(STEPS);
    await page.click("#undo");
    await held();
    await addShape();
    await copyForm(`${id}-copy`);
    await confirmCopy();
    await pass();
    await quiet();
    check(!await asks(), "the question is open");
    check(!await made(`${id}-copy`), "the copy was made without the undo");
    check(noCopy.test(await status()), `Studio says ${await status()}`);
    check((await layers()).length === 3, "the own edit is not saved");
  });
  await testCase("undo that asks, yes, then a copy: the copy has the undo", async (check) => {
    await twoSteps();
    await page.click("#undo");
    await question();
    await answer("confirm");
    await quiet();
    await copyForm(`${id}-copy`);
    await confirmCopy();
    await wait(`document.querySelector('[role=tab][data-tab-id="${id}-copy"][aria-selected=true]')`, "the copy");
    check((await layers(`${id}-copy`)).length === 1, "the copy has the step");
  });
  await testCase("undo that asks, no with Escape, then a copy: the copy is made", async (check) => {
    await twoSteps();
    await page.click("#undo");
    await question();
    await run(`document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));`);
    await quiet();
    check(!await asks(), "the question is open");
    await copyForm(`${id}-copy`);
    await confirmCopy();
    await wait(`document.querySelector('[role=tab][data-tab-id="${id}-copy"][aria-selected=true]')`, "the copy");
    check((await layers(`${id}-copy`)).length === 2, "the copy is not the page that shows");
  });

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

  // --- an undo behind an edit that the server refuses ------------------------
  const NOT_UNDONE = "The last Undo changed nothing, because an action before it was not completed.";
  const NOT_REDONE = "The last Redo changed nothing, because an action before it was not completed.";
  const pageCount = async () => (await call("/pages")).pages.length;
  await testCase("an edit is refused, a page removal is cancelled, undo: no page goes away", async (check) => {
    await addShape();
    await quiet();
    await page.click("#page-add");
    await wait(`/2 \\/ 2/.test(document.querySelector("#page-indicator").textContent)`, "page 2");
    await quiet();
    await hold(POST);
    await addShape();
    await held();
    await run("gate.yes = false;");
    await page.click('[aria-label="More page options"]');
    const remove = `[...document.querySelectorAll('[role="menuitem"]')].find((node) => node.textContent.trim() === "Remove page")`;
    await wait(`${remove}?.getBoundingClientRect().height > 0`, "Remove page");
    await run(`${remove}.click();`);
    // The menu can still have the keyboard, so this is no Ctrl+Z.
    await run(`document.querySelector("#undo").click();`);
    await answers("refuse");
    check(await pageCount() === 2, "the undo took the page away");
    await is(check, REASON, "error", NOT_UNDONE, ATTENTION);
    // The next undo is for the step that the person sees.
    await ctrlZ();
    await quiet();
    check(await pageCount() === 1, "the next undo did nothing");
    await is(check, /page change undone|Page 1 of 1/i, "info", "", SAVED);
  });
  await testCase("refused, saved, undo, undo: the older layer stays", async (check) => {
    await addShape();
    await quiet();
    await hold(POST);
    await addShape();
    await held();
    await addShape();
    await ctrlZ();
    await ctrlZ();
    await answers("refuse", "pass");
    check((await layers()).length === 1, `${(await layers()).length} layers`);
    // The message of the saved layer replaced the reason, so the result stands alone.
    check((await says()).first === NOT_UNDONE, "nothing says that the second undo did nothing");
    await is(check, /./, "error", "", ATTENTION);
  });
  await testCase("saved, refused, undo, undo: the reason stays, and the result is below it", async (check) => {
    await addShape();
    await quiet();
    await hold(POST);
    await addShape();
    await held();
    await addShape();
    await ctrlZ();
    await ctrlZ();
    await answers("pass", "refuse");
    check((await layers()).length === 1, `${(await layers()).length} layers`);
    await is(check, REASON, "error", /^Undone/, ATTENTION);
  });
  await testCase("refused, undo, redo: both do nothing", async (check) => {
    await addShape();
    await quiet();
    await hold(POST);
    await addShape();
    await held();
    await ctrlZ();
    await ctrlShiftZ();
    await answers("refuse");
    check((await layers()).length === 1, `${(await layers()).length} layers`);
    await is(check, REASON, "error", NOT_REDONE, ATTENTION);
  });
  await testCase("a refusal that the person can read, then an undo: its result replaces the reason", async (check) => {
    await addShape();
    await quiet();
    await hold(POST);
    await addShape();
    await answers("refuse");
    await is(check, REASON, "error", "", ATTENTION);
    await ctrlZ();
    await quiet();
    check((await layers()).length === 0, `${(await layers()).length} layers`);
    await is(check, /^Undone/, "info", "", SAVED);
  });
  await testCase("an undo that asks, and one behind it: no error", async (check) => {
    await twoSteps();
    await hold(STEPS);
    await page.click("#undo");
    await held();
    await ctrlZ();
    await pass();
    await question();
    await quiet();
    check((await layers()).length === 2, `${(await layers()).length} layers`);
    check((await says()).first === NOT_UNDONE, "nothing says that the second undo did nothing");
    await is(check, /./, "info", "", SAVED);
  });
  await testCase("an old refusal, then an undo that asks and one behind it: the old reason goes at the end", async (check) => {
    await twoSteps();
    await hold(POST);
    await addShape();
    await answers("refuse");
    await is(check, REASON, "error", "", ATTENTION);
    await hold(STEPS);
    await ctrlZ();
    await held();
    await ctrlZ();
    await pass();
    await question();
    await quiet();
    check((await says()).first === NOT_UNDONE, "nothing says that the second undo did nothing");
    await is(check, /./, "info", "", SAVED);
  });
  await testCase("a refusal, and one more action before the end: the indicator does not stay at Saving", async (check) => {
    await addShape();
    await quiet();
    await hold(POST);
    await addShape();
    await held();
    await addShape();
    await pass("refuse", true);
    await wait(`document.querySelector("#status").dataset.kind === "error"`, "the reason");
    await held();
    await ctrlZ();
    await answers("refuse");
    check((await layers()).length === 1, `${(await layers()).length} layers`);
    await is(check, REASON, "error", NOT_UNDONE, ATTENTION);
  });
  await testCase("the next message clears both lines", async (check) => {
    await addShape();
    await quiet();
    await hold(POST);
    await addShape();
    await held();
    await ctrlZ();
    await answers("refuse");
    await is(check, REASON, "error", NOT_UNDONE, ATTENTION);
    await addShape();
    await quiet();
    const now = await says();
    check(!REASON.test(now.first) && now.kind === "info" && now.second === "" && now.save === SAVED, `Studio says ${JSON.stringify(now)}`);
  });

  // --- messages of others during an undo -------------------------------------
  for (const [name, which, done] of [["undo", "undo", /^Undone/], ["redo", "redo", /^Redone/]]) await testCase(`${name} on its way, nothing to paste: the notice is no refusal, and the indicator ends`, async (check) => {
    await addShape();
    await quiet();
    if (which === "redo") { await ctrlZ(); await quiet(); }
    await hold(`/^POST .*(undo|redo)/`);
    await (which === "undo" ? ctrlZ() : ctrlShiftZ());
    await held();
    await run(`document.querySelector("#canvas").focus();`);
    await key("v", { modifiers: 2 });
    check(/copy|paste|clipboard/i.test((await says()).first), `no notice: ${JSON.stringify(await says())}`);
    await pass();
    await quiet();
    await is(check, done, "info", "", SAVED);
  });
  await testCase("an undo behind a refused edit opens another page: the reason stays", async (check) => {
    await addShape();
    await quiet();
    const first = `document.querySelector("#page-indicator").textContent`;
    await page.click("#page-add");
    await wait(`/2 \\/ 2/.test(${first})`, "page 2");
    await quiet();
    await addShape();
    await quiet();
    await page.click("#page-previous");
    await wait(`/1 \\/ 2/.test(${first})`, "page 1");
    await quiet();
    await hold(POST);
    await addShape();
    await held();
    await ctrlZ();
    await ctrlZ();
    await answers("refuse");
    check(/2 \/ 2/.test(await read(first)), "page 2 does not show");
    check(await read(`document.querySelectorAll(".layer").length`) === 0, "the edit of page 2 is there");
    await is(check, REASON, "error", /^Page 2 of 2/, ATTENTION);
  });
  await testCase("an undo opens another page, without a refusal: the message names the page", async (check) => {
    await addShape();
    await quiet();
    await page.click("#page-add");
    await wait(`/2 \\/ 2/.test(document.querySelector("#page-indicator").textContent)`, "page 2");
    await quiet();
    await addShape();
    await quiet();
    await page.click("#page-previous");
    await wait(`/1 \\/ 2/.test(document.querySelector("#page-indicator").textContent)`, "page 1");
    await quiet();
    await ctrlZ();
    await quiet();
    await is(check, /^Page 2 of 2/, "info", "", SAVED);
  });
  await testCase("text, a refused edit, and an undo that does nothing: the text and the reason stay", async (check) => {
    const move = await mover(), layer = await words();
    await writeText(layer);
    await saveText();
    await move();
    await ctrlZ();
    await remove(layer);
    await answers("pass", "refuse");
    await is(check, /You typed: Recover this sentence$/, "error", REASON, ATTENTION);
    // A new edit of the same kind: the text goes with it, and the undo has its line again.
    await hold(POST);
    await move();
    await ctrlZ();
    await answers("refuse");
    await is(check, REASON, "error", NOT_UNDONE, ATTENTION);
  });
  await testCase("a picture of the page fails while an undo is on its way: this is no refusal, and the undo has the first line", async (check) => {
    const move = await mover();
    await hold(`/^POST .*(operations|operation-batches|undo)/`);
    await move();
    await held("the move");
    await ctrlZ();
    await run(`window.before = window.fetch; window.failed = 0;
      window.fetch = (path, init) => /preview/.test(String(path)) && !failed++ ? Promise.reject(new TypeError("Failed to fetch")) : before(path, init);`);
    await pass("pass", true);
    await wait(`failed && document.querySelector("#status").dataset.kind === "error"`, "the message about the picture");
    await pass();
    await quiet();
    await run("window.fetch = before;");
    await is(check, /^Undone/, "info", "", SAVED);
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
