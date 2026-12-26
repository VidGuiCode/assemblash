// Browser acceptance for Undo while the first edit of a project waits.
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
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, pause, serve, serveInterface } from "./page_view_server.mjs";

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
  // the first one go: "pass", "drop" (it is not sent) or "lose" (no answer).
  await run(`
    const real = window.fetch;
    window.gate = { held: [], hold: null, said: [], undo: [] };
    window.confirm = () => true;
    window.fetch = async (path, init) => {
      const name = (init?.method ?? "GET") + " " + String(path);
      const fate = gate.hold?.test(name) ? await new Promise((go) => gate.held.push({ name, go })) : "pass";
      if (fate === "drop") throw new TypeError("Failed to fetch");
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
  const keyOf = { Enter: ["Enter", 13, "\r"], Tab: ["Tab", 9], Backspace: ["Backspace", 8], z: ["KeyZ", 90] };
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
    await run(`gate.hold = null; while (gate.held.length) gate.pass();`);
    await run(`for (const one of document.querySelectorAll("[role=dialog] .mantine-Modal-close")) if (one.getClientRects().length) one.click();
      if (document.querySelector("#settings-dialog")?.dataset.state === "open") document.querySelector("#settings-close").click(); document.querySelector("#canvas").focus();`);
    await quiet();
  };

  // --- the very first edit -------------------------------------------------
  const POST = `/^POST .*(operations|operation-batches)/`;
  await testCase("first edit waits: Ctrl+Z takes it back, and Redo brings it", async (check) => {
    check(!await can("undo") && !await can("redo"), "a new project has a step");
    await hold(POST);
    await addShape();
    await held();
    check(await can("undo"), "Undo is off while the first edit waits");
    check(!await can("redo"), "Redo is on");
    await ctrlZ();
    check(await can("redo"), "Redo is off behind the undo");
    await pass();
    await quiet();
    check((await layers()).length === 0 && !await asks(), `${(await layers()).length} layers are left`);
    check(!await can("undo") && await can("redo"), "the buttons after the undo");
    await page.click("#redo");
    await quiet();
    check((await layers()).length === 1, "the edit did not come back");
  });
  await testCase("first edit saved: Undo stays on, also with a late list of pages", async (check) => {
    await hold(`/^(POST .*(operations|operation-batches)|GET .*\\/pages)/`);
    await addShape();
    await pass("pass", true);
    await wait(`document.querySelectorAll(".layer-hitbox").length`, "the new layer").catch(() => {});
    check(await can("undo"), "Undo is off after the save");
    await run(`gate.hold = null; while (gate.held.length) gate.pass();`);
    await quiet();
    check(await can("undo"), "Undo is off at the end");
    check((await read("gate.undo")).join() === "true", `Undo went ${JSON.stringify(await read("gate.undo"))}`);
    await ctrlZ();
    await quiet();
    check((await layers()).length === 0, "it was not undone");
  });
  await testCase("first edit and two undos: one step, then nothing to undo", async (check) => {
    await hold(POST);
    await addShape();
    await held();
    await ctrlZ();
    await ctrlZ();
    await pass();
    await quiet();
    check((await layers()).length === 0 && /nothing to undo/.test(await status()), `Studio says ${await status()}`);
    check(!await can("undo"), "Undo is on");
  });
  await testCase("first edit refused: Undo goes off, and the keyboard stays at the buttons", async (check) => {
    await hold(POST);
    await addShape();
    await held();
    if (!await can("undo")) { check(false, "Undo is off while the first edit waits"); return; }
    await run(`document.querySelector("#undo").focus();`);
    await pass("drop");
    await quiet();
    check(!await can("undo"), "Undo is on without a step");
    check(await read(`document.activeElement === document.querySelector("#undo").parentElement`), `the keyboard is on ${await focus()}`);
    check((await layers()).length === 0, "the edit was saved");
  });
  await testCase("first edit refused, then its undo: nothing changes and the reason stays", async (check) => {
    await hold(POST);
    await addShape();
    await held();
    check(await can("undo"), "Undo is off while the first edit waits");
    await ctrlZ();
    await pass("drop");
    await quiet();
    check((await layers()).length === 0 && !await asks(), "something changed");
    check(!await can("undo") && !await can("redo"), "a button is on without a step");
    check(/connection was cut/i.test(await status()), `Studio says ${await status()}`);
  });
  await testCase("Undo of the first edit with the mouse, then Backspace: as after each other undo", async (check) => {
    await theirs("base");
    await call("/undo", { actor: agent });
    await quiet();
    await hold(POST);
    await addShape();
    await held();
    check(await can("undo"), "Undo is off while the first edit waits");
    await page.click("#undo");
    await pass();
    await quiet();
    await key("Backspace");
    await quiet();
    check((await layers()).length === 0, `${(await layers()).length} layers`);
  });
  await testCase("Undo of the first edit with a held Enter: one press", async (check) => {
    await hold(POST);
    await addShape();
    await held();
    await wait(`!document.querySelector("#undo").disabled`, "Undo");
    await run(`document.querySelector("#undo").focus();`);
    await key("Enter", {}, false);
    for (let left = 5; left > 0; left -= 1) { await pause(40); await key("Enter", { autoRepeat: true }, false); }
    await pass();
    await quiet();
    await key("Enter", { autoRepeat: true });
    await quiet();
    check((await layers()).length === 0, "the edit is there");
    check(!/nothing to undo/.test((await read("gate.said")).join()), "a held key was a second press");
    check(!await read(`Boolean(document.querySelector(".inline-text-editor"))`), "Enter opened a text");
  });
  await testCase("first edit in one project: Undo is off in another one", async (check) => {
    const first = id;
    await hold(POST);
    await addShape();
    await held();
    await pass();
    await open("other");
    check(!await can("undo"), "Undo is on in the other project");
    await open(first);
    check(await can("undo"), "Undo is off in the project of the edit");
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
