// Browser acceptance for one edit of every type that Studio puts in its queue.
//
// Only a gesture is sent again after a conflict: see queued_edits_browser.mjs.
// Every other edit belongs to the project, the page and the state that the
// person saw. It is sent one time, and it is refused when another client
// changed the page before it.
//
// The check holds the writes of Studio in the browser. For each edit:
//   slow      it waits behind an own move, and both are saved
//   behind    it waits behind an own move, and another client is faster
//   held      it is on its way itself, and another client is faster
//   lost      its answer is lost, and a later edit waits
//   project   the person chose another project before the action
//
//   node scripts/queued_actions_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>   use this interface build, not the embedded one
//   --part 1/4      run each fourth case, to run the parts side by side
//   --only <text>   run only the cases with a name that matches
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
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
const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");

cli(binary, "workspace", "--workspace", workspace);
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
cli(binary, "font", "add", join(repo, "crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf"), "--license", "OFL-1.1", "--font-store", join(workspace, "fonts"));
for (const name of ["deck", "other"]) {
  cli(binary, "new", join(workspace, "projects", name), "--width", 800, "--height", 800, "--background", "#ffffff", "--name", name);
}
const result = { check: "queuedActions", ok: false, cases: 0 };
const failures = [];
const [part, parts] = (options.part ?? "1/1").split("/").map(Number);
assert.ok(part >= 1 && part <= parts, "Use --part as 1/4");
let count = 0;
const server = await serve(binary, workspace);
const actor = { kind: "agent", name: "queue-check" };
let front, browser;

async function call(path, body, project = "deck", method = "POST") {
  const response = await fetch(`${server.base}/api/projects/${project}${path}`, body === undefined ? undefined
    : { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}

try {
  const root = (await call("/document")).id;
  const pagesOf = async () => { const { pages } = await call("/pages"); return pages.map((one) => one.pageId); };
  const edit = (operation) => call("/operations", { actor, pageId: root, operation });
  const read = async (page = root) => call(`/document?pageId=${page}`);
  // Something to undo and to redo in the other project.
  for (const name of ["one", "two", "three"]) await call("/operations", { actor, operation: { op: "create", type: "shape", name, position: { at: "root" }, transform: { x: 10, y: 10, width: 50, height: 50 }, shape: { kind: "rect" }, fill: "#336699" } }, "other");
  await call("/undo", { actor }, "other");
  await call("/pages", { action: "insert", actor }, "other");
  const elsewhere = async () => {
    const { pages } = await call("/pages", undefined, "other");
    return JSON.stringify([pages, await call("/document", undefined, "other"), (await call("/history", undefined, "other")).position]);
  };

  front = await serveInterface(options.ui ? resolve(options.ui) : null, server.base);
  browser = await startBrowser(front.base, 1500, 1000);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page } = browser;
  const run = (script) => page.evaluate(`(() => { ${script} })()`);
  // The fields report the focus as in a window that the person uses.
  await page.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  for (const name of ["other", "deck"]) {
    await page.click("#project-add");
    await page.waitFor(`document.querySelector('#project-options [data-project-id="${name}"]')`, "the project in the picker");
    await page.click(`#project-options [data-project-id="${name}"]`);
    await page.waitFor(`document.querySelector('[role=tab][data-tab-id="${name}"][aria-selected=true]') && !document.querySelector("#canvas").hidden`, `the project ${name}`);
  }
  await page.click("#zoom-100");
  await page.click("#layers-tab");
  await page.click("#view-menu");
  await page.waitFor(`document.querySelector("[data-overlay]")`, "the view menu");
  // Releases before 1.17.6 do not have this switch.
  await run(`document.querySelector('[data-overlay="snap"][aria-checked=true]')?.click();`);
  await page.click("#view-menu");
  // Each write waits in `held` until the check says what happens to it.
  const PREPARE = `
    const real = window.fetch;
    window.gate = { held: [], hold: false, said: [] };
    window.confirm = () => true;
    window.fetch = async (path, init) => {
      if (!["POST", "PUT"].includes(init?.method) || !/\\/(operations|operation-batches|generated-layers|pages|undo|redo)([/?]|$)/.test(String(path))) return real(path, init);
      if (gate.offline) throw new TypeError("Failed to fetch");
      const fate = gate.hold ? await new Promise((go) => gate.held.push(go)) : "pass";
      if (gate.slow) await new Promise((go) => setTimeout(go, gate.slow));
      if (fate === "drop") throw new TypeError("Failed to fetch");
      const answer = await real(path, init);
      if (fate === "lose") throw new TypeError("Failed to fetch");
      // The browser sent it two times, and the server has no answer to give again.
      if (fate === "repeated") return new Response(JSON.stringify({ error: { code: "requestRepeated", message: "again", details: {} } }), { status: 409, headers: { "content-type": "application/json" } });
      return answer;
    };
    const status = document.querySelector("#status");
    new MutationObserver(() => gate.said.push(status.textContent)).observe(status, { childList: true, characterData: true, subtree: true });
    window.type = (input, text) => {
      input.focus();
      Object.getOwnPropertyDescriptor(input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, "value").set.call(input, text);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
    window.enter = (input) => input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", ctrlKey: input instanceof HTMLTextAreaElement, bubbles: true, cancelable: true }));
    window.leaves = () => { const event = new Event("beforeunload", { cancelable: true }); window.dispatchEvent(event); return !event.defaultPrevented; };
    window.UPLOAD_INPUT = () => document.querySelector("[class*=Dropzone-root] input[type=file]");
  `;
  await run(PREPARE);

  let id = {};
  const status = () => page.evaluate(`document.querySelector("#status").textContent`);
  const wait = (test, what) => page.waitFor(test, what, 8000);
  const quiet = async () => {
    for (let calm = 0, left = 200; calm < 3 && left > 0; left -= 1) {
      calm = await page.evaluate(`!gate.held.length && !document.querySelector("#save-state").textContent.match(/Working|Saving/) && ["settled", undefined].includes(document.querySelector("#canvas").dataset.view)`) ? calm + 1 : 0;
      await pause(25);
    }
  };
  const release = async (fate, more) => {
    await wait("gate.held.length", "a write that waits");
    await run(`gate.hold = ${more}; gate.held.shift()(${JSON.stringify(fate)});`);
  };
  const select = async (...names) => {
    await run(names.map((name, index) => `document.querySelector('.layer[data-id="${id[name]}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: ${index > 0} }));`).join("") + `document.querySelector("#canvas").focus();`);
    await wait(`document.querySelectorAll(".layer.selected").length === ${names.length} && document.querySelector('.layer.selected[data-id="${id[names[0]]}"]')`, "the selection");
  };
  const press = (key, extra = "") => run(`document.querySelector("#canvas").dispatchEvent(new KeyboardEvent("keydown", { key: "${key}", bubbles: true, cancelable: true${extra} }));`);
  const openMenu = async () => {
    await run(`document.querySelector(".layer.selected").dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 300, clientY: 300 }));`);
    await wait(`document.querySelector("#context-menu [role=menuitem]")`, "the context menu");
  };
  const choose = (label) => run(`[...document.querySelectorAll("#context-menu [role=menuitem]")].find((one) => one.textContent.trim() === ${JSON.stringify(label)}).click();`);
  const menu = async (label) => { await openMenu(); await choose(label); };
  const pageMenu = async (label) => {
    await run(`document.querySelector('[aria-label="More page options"]').click();`);
    await wait(`[...document.querySelectorAll("[role=menuitem]")].some((one) => one.textContent.trim() === ${JSON.stringify(label)})`, "the page menu");
    await run(`[...document.querySelectorAll("[role=menuitem]")].find((one) => one.textContent.trim() === ${JSON.stringify(label)}).click();`);
  };
  const openEditor = () => run(`document.querySelector('.layer-hitbox[data-id="${id.t}"]').dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true }));`);
  const editorText = () => page.evaluate(`document.querySelector(".inline-text-editor")?.value ?? null`);
  const canvasField = async (selector) => {
    await page.click("#edit-canvas");
    await wait(`!document.querySelector(".layer.selected") && document.querySelector(${JSON.stringify(selector)})`, "the page settings");
  };
  const png = `Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="), (one) => one.charCodeAt(0))`;
  const file = `(() => { const data = new DataTransfer(); data.items.add(new File([${png}], "dot.png", { type: "image/png" })); return data; })()`;
  const at = (doc, name) => doc.layers.findIndex((one) => one.id === id[name]);
  const layer = (doc, name) => doc.layers[at(doc, name)];

  /** Every edit: how the person makes it, and how the page looks when it is saved. */
  const EDITS = {
    "text on the canvas": [async () => { await openEditor(); await run(`const area = document.querySelector(".inline-text-editor"); type(area, "Mine"); enter(area);`); }, (doc) => layer(doc, "t").text === "Mine"],
    "a property": [async () => { await select("a"); await run(`const input = document.querySelector("#transform-opacity"); type(input, "0.5"); enter(input);`); }, (doc) => layer(doc, "a").opacity === 0.5],
    "a typed position": [async () => { await select("a"); await run(`const input = document.querySelector("#transform-x"); type(input, "33"); enter(input);`); }, (doc) => layer(doc, "a").transform.x === 33],
    "a name": [async () => { await select("a"); await run(`document.querySelector('.layer[data-id="${id.a}"]').dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: true, cancelable: true }));`); await wait(`document.querySelector(".layer-rename")`, "the name field"); await run(`const input = document.querySelector(".layer-rename"); type(input, "Mine"); enter(input);`); }, (doc) => layer(doc, "a").name === "Mine"],
    hide: [async () => { await select("a"); await menu("Hide"); }, (doc) => layer(doc, "a").visible === false],
    lock: [async () => { await select("a"); await menu("Lock"); }, (doc) => layer(doc, "a").locked === true],
    "bring forward": [async () => { await select("a"); await menu("Bring forward"); }, (doc) => at(doc, "a") === 1],
    align: [async () => { await select("a"); await menu("Align left"); }, (doc) => layer(doc, "a").transform.x === 0],
    group: [async () => { await select("a", "c"); await menu("Group"); }, (doc) => doc.layers.some((one) => one.type === "group")],
    delete: [async () => { await select("a"); await press("Delete"); }, (doc) => at(doc, "a") === -1],
    duplicate: [async () => { await select("a"); await menu("Duplicate"); }, (doc) => doc.layers.length === 5],
    paste: [async () => { await select("a"); await menu("Copy"); await menu("Paste"); }, (doc) => doc.layers.length === 5],
    "a new shape": [() => run(`document.querySelector('[data-shape="rect"]').click();`), (doc) => doc.layers.length === 5],
    "a new path": [async () => { await run(`document.querySelector('[data-shape="path"]').click();`); await wait(`document.querySelector("#name-dialog-input")`, "the path dialog"); await run(`type(document.querySelector("#name-dialog-input"), "M0 0 L10 10 L0 10 Z"); document.querySelector("#name-dialog-confirm").click();`); }, (doc) => doc.layers.length === 5],
    "a new text": [() => run(`document.querySelector('[data-text-preset="heading"]').click();`), (doc) => doc.layers.some((one) => one.text === "Add a heading")],
    "a new image": [() => run(`document.querySelector("#stage-viewport").dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, clientX: 1, clientY: 1, dataTransfer: ${file} }));`), (doc) => doc.layers.some((one) => one.type === "image")],
    "a new QR code": [async () => {
      await run(`document.querySelector("#open-generated").click();`);
      await wait(`document.querySelector("#generated-kind")`, "the chart dialog");
      await run(`document.querySelector('#generated-kind input[value="qr"]').click();`);
      await wait(`document.querySelector("#generated-qr-data")`, "the field for the QR code");
      await run(`type(document.querySelector("#generated-qr-data"), "mine");`);
      await page.click("#generated-confirm");
    }, (doc) => doc.layers.some((one) => one.type === "svg")],
    "a guide": [async () => { await canvasField("#guide-new-position"); await run(`const input = document.querySelector("#guide-new-position"); type(input, "123"); setTimeout(() => document.querySelector("#guide-add").click(), 30);`); await pause(80); }, (doc) => doc.canvas.guides?.some((one) => one.position === 123)],
    "a layout of guides": [async () => { await canvasField("#guides-layout"); await page.click("#guides-layout"); await wait(`document.querySelector("[data-layout-apply]")`, "the layout dialog"); await page.click("[data-layout-apply]"); }, (doc) => doc.canvas.guides?.map((one) => one.position).join() === "266.667,533.333"],
    "the page size": [async () => { await canvasField("#canvas-width"); await run(`type(document.querySelector("#canvas-width"), "810"); document.querySelector("#canvas-apply").click();`); }, (doc) => doc.canvas.width === 810],
    "a background image": [async () => { await canvasField("#canvas-background-image"); await run(`const input = [...document.querySelectorAll(".canvas-image-input input[type=file], #advanced-inspector input[type=file]")][0]; input.files = ${file}.files; input.dispatchEvent(new Event("change", { bubbles: true })); setTimeout(() => [...document.querySelectorAll(".canvas-image-input button")].at(-1)?.click(), 50);`); await pause(120); }, (doc) => Boolean(doc.canvas.backgroundImage)],
    undo: [() => page.click("#undo"), null],
    redo: [() => page.click("#redo"), null],
    "add a page": [() => page.click("#page-add"), null, (pages, before) => pages.length === 3 && pages[0] === before[0] && pages[2] === before[1]],
    "duplicate a page": [() => pageMenu("Duplicate page"), null, (pages, before) => pages.length === 3 && pages[2] === before[1]],
    "move a page": [() => pageMenu("Move page down"), null, (pages, before) => pages.join() === [before[1], before[0]].join()],
    "remove a page": [() => pageMenu("Remove page"), null, (pages, before) => pages.join() === before[1]],
    "add images as pages": [async () => { await pageMenu("Add images as pages"); await run(`const input = document.querySelector('body > input[type=file][multiple]'); input.files = ${file}.files; input.dispatchEvent(new Event("change", { bubbles: true }));`); }, null, (pages, before) => pages.length === 3 && pages[2] === before[1]],
  };

  /** The start of a case: page 1 of 2, with the layers a, b, c and the text t. */
  const fresh = async (own) => {
    await run(`gate.hold = false; gate.slow = 0; document.activeElement?.blur(); [...document.querySelectorAll("[role=dialog] .mantine-Modal-close")].forEach((one) => { if (one.getClientRects().length) one.click(); });
      // A case that failed can leave the settings open.
      if (document.querySelector("#settings-dialog")?.dataset.state === "open") document.querySelector("#settings-close").click();
      // A popover closes when the person presses the mouse beside it.
      document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));`);
    await run(`if (document.querySelector(".inline-text-editor")) document.querySelector(".inline-text-editor").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));`);
    await quiet();
    await wait(`![...document.querySelectorAll("[role=dialog]")].some((one) => one.getClientRects().length)`, "no open dialog");
    if (!await page.evaluate(`document.querySelector('[role=tab][data-tab-id="deck"]').getAttribute("aria-selected") === "true"`)) {
      await run(`document.querySelector('[role=tab][data-tab-id="deck"]').click();`);
      await wait(`document.querySelector('[role=tab][data-tab-id="deck"][aria-selected=true]')`, "the first project");
      await quiet();
    }
    let pages = await pagesOf();
    if (!pages.includes(root)) { await call("/undo", { actor }); pages = await pagesOf(); }
    assert.ok(pages.includes(root), "the first page");
    if (pages.length !== 2 || pages[0] !== root) {
      for (const one of pages.filter((one) => one !== root)) await call("/pages", { action: "remove", pageId: one, actor });
      await call("/pages", { action: "insert", at: 1, actor });
    }
    await wait(`document.querySelector("#page-indicator").textContent.trim().endsWith("/ 2")`, "two pages");
    for (let tries = 0; tries < 3 && await page.evaluate(`document.querySelector("#page-indicator").textContent.trim() !== "1 / 2"`); tries += 1) { await page.click("#page-previous"); await quiet(); }
    const doc = await read();
    const shape = (name, x) => ({ op: "create", type: "shape", name, position: { at: "root" }, transform: { x, y: 200, width: 80, height: 80 }, shape: { kind: "rect" }, fill: "#b5482f" });
    const { created } = await call("/operation-batches", { actor, pageId: root, label: "the start", expectedVersion: doc.version, commands: [
      ...(doc.slots ?? []).map(({ name }) => ({ op: "removeSlot", name })),
      ...doc.layers.flatMap((one) => [...(one.locked ? [{ op: "setLocked", id: one.id, locked: false }] : []), { op: "delete", id: one.id }]),
      shape("a", 100), shape("b", 300), shape("c", 500),
      { op: "create", type: "text", name: "t", position: { at: "root" }, transform: { x: 100, y: 500, width: 300, height: 80 }, text: "Start", fontFamily: "Noto Sans", fontSize: 32, color: "#101820" },
      { op: "updateCanvas", width: 800, height: 800, margins: null, guides: [], clearBackgroundImage: true },
    ] });
    id = Object.fromEntries(["a", "b", "c", "t"].map((name, index) => [name, created[index]]));
    await wait(`document.querySelector('.layer-hitbox[data-id="${id.t}"]') && !document.querySelector("#undo").disabled`, "the layers");
    // The page has the same place in each case, so no panel is over a layer.
    await page.click("#zoom-100");
    // Another message shows, so the same message as in the case before is new.
    await select("c");
    await press("c", ", ctrlKey: true");
    await wait(`document.querySelector("#status").textContent.startsWith("Copied")`, "a message without a refusal");
    await run(`document.querySelector('.layer[data-id="${id.c}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true }));`);
    await quiet();
    // A person alone: the step is their own, so there is no question.
    if (own) { await select("b"); await press("ArrowRight"); await quiet(); }
    if (own === "redo") { await page.click("#undo"); await quiet(); }
    await run(`gate.said.length = 0;`);
  };
  const refused = /not saved|not sent|connection was cut|list changed|Failed to fetch/i;
  const content = (doc) => { const { layers, canvas, name } = doc; return JSON.stringify({ layers, canvas, name }); };
  /** The own move of b, with the arrow key: it waits in front of the edit. */
  const moveB = async () => { await select("b"); await press("ArrowRight"); };
  const movedB = (doc) => { const copy = structuredClone(doc); layer(copy, "b").transform.x += 1; return copy; };

  const testCase = async (name, body, own = null) => {
    if (options.only && !new RegExp(options.only).test(name)) return;
    if (count++ % parts !== part - 1) return;
    result.cases += 1;
    const problems = [];
    const check = (holds, text) => { if (!holds) problems.push(text); };
    try {
      await fresh(own);
      await body(check);
      check(await page.evaluate("leaves()"), "the browser warns although everything is saved");
    } catch (error) {
      problems.push(error.message.slice(0, 400));
      await run(`gate.hold = false; for (const go of gate.held.splice(0)) go("pass");`);
    }
    if (problems.length) failures.push(`${name}: ${problems.join("; ")} | said: ${JSON.stringify(await page.evaluate("gate.said"))}`);
  };
  const spoken = async () => (await page.evaluate("gate.said")).filter((text) => refused.test(text));

  for (const [name, [act, saved, listed]] of Object.entries(EDITS)) {
    const step = name === "undo" || name === "redo";
    const redo = name === "redo";
    // A step that waits behind an own move is that move.
    const own = redo ? "redo" : null, lost = step ? name : null;
    await testCase(`slow: ${name}`, async (check) => {
      const before = await read(), pages = await pagesOf();
      await run("gate.hold = true;");
      if (!redo) await moveB();
      await act();
      check(!await page.evaluate("leaves()"), "no warning of the browser while an edit waits");
      await release("pass", false);
      await quiet();
      if (name === "remove a page") { check(listed(await pagesOf(), pages) && (await spoken()).length === 0, "it was not saved"); return; }
      const after = await read();
      if (step) check(redo ? layer(after, "b").transform.x === 301 : content(after) === content(before), "the step was not made");
      else check(layer(after, "b")?.transform.x === 301 && (!saved || saved(after)) && (!listed || listed(await pagesOf(), pages)), "it was not saved");
      check((await spoken()).length === 0, "a refusal without a reason");
      check(!await page.evaluate(`Boolean(document.querySelector("#step-question [data-step]")?.getClientRects().length)`), "a question for a person alone");
    }, own);
    if (!step) for (const [kind, first] of [["behind", true], ["held", false]]) {
      await testCase(`${kind}: ${name}`, async (check) => {
        await run("gate.hold = true;");
        if (first) await moveB();
        await act();
        // The other client changes what the edit is about, and something else.
        await edit({ op: "update", id: id.t, text: "Theirs" });
        await edit({ op: "reorder", id: id.a, to: { at: "root", index: 2 } });
        if (listed) await call("/pages", { action: "insert", at: 0, actor });
        const theirs = await read(), pages = await pagesOf();
        await release("pass", false);
        await quiet();
        check(content(await read()) === content(first ? movedB(theirs) : theirs), "it wrote over the other client");
        check((await pagesOf()).join() === pages.join(), "it changed the page list of the other client");
        check((await spoken()).length > 0 || /not saved/.test(await page.evaluate(`document.querySelector("#generated-error")?.textContent ?? ""`)), "no message");
      });
    }
    await testCase(`lost: ${name}`, async (check) => {
      const before = await read(), pages = await pagesOf();
      await run("gate.hold = true;");
      await act();
      await release("lose", false);
      await quiet();
      const after = name === "remove a page" ? null : await read();
      if (step) check(layer(after, "b").transform.x === (redo ? 301 : 300), "the step was not made");
      else check((!saved || saved(after)) && (!listed || listed(await pagesOf(), pages)), "it was not written one time");
      const said = `${await status()} ${await page.evaluate(`document.querySelector("#generated-error")?.textContent ?? ""`)}`;
      check(/connection was cut/i.test(said) && !/TypeError|Failed to fetch/.test(said), `the message is ${said}`);
    }, lost);
    if (saved) await testCase(`lost, then hide: ${name}`, async (check) => {
      await run("gate.hold = true;");
      await act();
      await run(`document.querySelector('.layer[data-id="${id.c}"] .layer-eye').click();`);
      await release("lose", false);
      await quiet();
      const after = await read();
      check(saved(after), "the first edit is not there");
      check(layer(after, "c")?.visible !== false, "the later edit was saved on a state that nobody saw");
    });
    await testCase(`project: ${name}`, async (check) => {
      const calm = await elsewhere(), before = await read(), pages = await pagesOf();
      await run("gate.hold = true;");
      await moveB();
      await run(`document.querySelector('[role=tab][data-tab-id="other"]').click();`);
      check(await page.evaluate(`Boolean(document.querySelector('.layer-hitbox[data-id="${id.b}"]'))`), "the first project left the screen too early");
      await act();
      await release("pass", false);
      await wait(`document.querySelector('[role=tab][data-tab-id="other"][aria-selected=true]')`, "the other project");
      await quiet();
      check(await elsewhere() === calm, "it changed the project on the screen");
      check(content(await read()) === content(movedB(before)) && (await pagesOf()).join() === pages.join(), "the first project is not as expected");
      check((await spoken()).length > 0 || /not sent/.test(await page.evaluate(`document.querySelector("#generated-error")?.textContent ?? ""`)), "no message");
    }, own);
  }

  // The text editor keeps its basis from the moment it opened, and its text.
  const typing = async () => { await openEditor(); await run(`type(document.querySelector(".inline-text-editor"), "My draft");`); };
  for (const [name, leave] of [["Ctrl+Enter", `enter(document.querySelector(".inline-text-editor"));`], ["a press beside it", `document.querySelector(".inline-text-editor").dispatchEvent(new FocusEvent("blur"));`]]) {
    await testCase(`open editor, other client, ${name}`, async (check) => {
      await run("gate.hold = true;");
      await moveB();
      await typing();
      await edit({ op: "update", id: id.t, text: "Theirs" });
      await release("pass", false);
      await quiet();
      check(await editorText() === "My draft", "the editor did not stay open");
      check(layer(await read(), "t").text === "Theirs", "the draft was saved before the person ended it");
      await run(leave);
      await quiet();
      check(layer(await read(), "t").text === "Theirs", "the draft replaced the text of the other client");
      check(await editorText() === "My draft", "the typed text is gone");
      check(/text was not saved/i.test(await status()), `the message is ${await status()}`);
      // Leaving the editor now does not save. The text waits for the person.
      await run(`document.querySelector(".inline-text-editor").dispatchEvent(new FocusEvent("blur"));`);
      await quiet();
      check(await editorText() === null && layer(await read(), "t").text === "Theirs", "leaving the editor saved the draft");
      await openEditor();
      check(await editorText() === "My draft", "the typed text did not come back");
      await run(`enter(document.querySelector(".inline-text-editor"));`);
      await quiet();
      check(layer(await read(), "t").text === "My draft", "the person cannot save the text");
    });
  }
  await testCase("open editor, own move", async (check) => {
    await run("gate.hold = true;");
    await moveB();
    await typing();
    await release("pass", false);
    await quiet();
    check(await editorText() === "My draft" && await page.evaluate(`document.activeElement.matches(".inline-text-editor")`), "the editor lost the text or the focus");
    await run(`enter(document.querySelector(".inline-text-editor"));`);
    await quiet();
    check(layer(await read(), "t").text === "My draft" && (await spoken()).length === 0, "the text was not saved");
  });
  await testCase("open editor, the layer is deleted", async (check) => {
    await run("gate.hold = true;");
    await moveB();
    await typing();
    await edit({ op: "delete", id: id.t });
    await release("pass", false);
    await quiet();
    await run(`enter(document.querySelector(".inline-text-editor"));`);
    await quiet();
    check(at(await read(), "t") === -1 && (await status()).includes("My draft"), `the text is gone without a word: ${await status()}`);
  });
  await testCase("open editor, another page", async (check) => {
    await run("gate.hold = true;");
    await moveB();
    await page.click("#page-next");
    await typing();
    const second = await read((await pagesOf())[1]);
    await release("pass", false);
    await wait(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
    await quiet();
    check(await editorText() === null && content(await read((await pagesOf())[1])) === content(second), "the editor went to the other page");
    await page.click("#page-previous");
    await wait(`document.querySelector('.layer-hitbox[data-id="${id.t}"]')`, "page 1");
    await openEditor();
    check(await editorText() === "My draft", "the typed text is gone");
  });
  // A field with typed text is drawn again with the new page.
  await testCase("typed field, other client", async (check) => {
    await run("gate.hold = true;");
    await moveB();
    await select("a");
    await run(`type(document.querySelector("#transform-opacity"), "0.5");`);
    await edit({ op: "update", id: id.a, opacity: 0.8 });
    await release("pass", false);
    await quiet();
    check(layer(await read(), "a").opacity === 0.8, "the typed value replaced the value of the other client");
  });
  // The browser does not always say that a hidden field lost the focus.
  await testCase("a field without the focus does not stop the page from following", async (check) => {
    await select("t");
    await run(`document.querySelector("#field-properties-fontSize").dispatchEvent(new Event("input", { bubbles: true }));`);
    await edit({ op: "rename", id: id.t, name: "Followed" });
    await wait(`document.body.textContent.includes("Followed")`, "the new name");
    check(true);
  });
  // The mouse, as a person uses it.
  const mouse = (type, { x, y }, clickCount = 1) => page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: type === "mouseMoved" ? 0 : clickCount });
  const centre = (name) => page.evaluate(`(() => { const box = document.querySelector('.layer-hitbox[data-id="${id[name]}"]').getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
  const drag = async (name, during) => {
    const from = await centre(name);
    // 30 pixels of the page.
    const by = 30 * await page.evaluate(`document.querySelector("#canvas").getBoundingClientRect().width / 800`);
    assert.ok(await page.evaluate(`document.querySelector("#canvas").contains(document.elementFromPoint(${from.x}, ${from.y}))`), "the press is not on the page: a panel is over the layer");
    await mouse("mousePressed", from);
    await mouse("mouseMoved", { x: from.x + by / 2, y: from.y });
    await during?.();
    await mouse("mouseMoved", { x: from.x + by, y: from.y });
    await mouse("mouseReleased", { x: from.x + by, y: from.y });
  };
  const OWN = {
    "a typed text": [async () => { await select("t"); await openEditor(); await run(`const area = document.querySelector(".inline-text-editor"); type(area, "Mine"); enter(area);`); }, (one) => one.text === "Mine" && one.transform.x === 130],
    "a font size": [async () => { await select("t"); await run(`const input = document.querySelector("#field-properties-fontSize"); type(input, "40"); enter(input);`); }, (one) => one.fontSize === 40 && one.transform.x === 130],
  };
  for (const [name, [act, saved]] of Object.entries(OWN)) for (const when of ["after", "during"]) {
    await testCase(`own: ${name}, then a drag, the answer comes ${when} the drag`, async (check) => {
      await run("gate.hold = true;");
      await act();
      await drag("t", when === "during" ? async () => { await release("pass", false); await pause(300); } : undefined);
      if (when === "after") { await pause(50); await release("pass", false); }
      await quiet();
      check(saved(layer(await read(), "t")), `an own edit is lost: ${JSON.stringify(layer(await read(), "t"))}`);
      check((await spoken()).length === 0, "a refusal with one window open");
    });
  }
  const PANEL = { x: ["place", 40, (one) => one.x === 70], width: ["width", 120, (one) => one.width === 120 && moved(one)], height: ["height", 120, (one) => one.height === 120 && moved(one)], rotation: ["rotation", 25, (one) => one.rotation === 25 && moved(one)] };
  const moved = (one) => one.x === 130;
  for (const [field, [name, value, wanted]] of Object.entries(PANEL)) for (const on of ["a", "t"]) for (const slow of [false, true]) {
    await testCase(`own: the ${name} of ${on} in the position panel, then a drag${slow ? ", slow" : ""}`, async (check) => {
      await select(on);
      if (await page.evaluate(`!document.querySelector("#position-${field}")?.getClientRects().length`)) await page.click(".position-button");
      await wait(`document.querySelector("#position-${field}")?.getClientRects().length`, "the position panel");
      // The panel must not be over the layer.
      const covered = (await centre(on)).x - await page.evaluate(`document.querySelector("#position-popover").getBoundingClientRect().left - 100`);
      if (covered > 0) { await run(`document.querySelector("#stage-viewport").scrollLeft += ${covered};`); await quiet(); }
      await page.evaluate(`type(document.querySelector("#position-${field}"), "${value}")`);
      if (slow) await run("gate.hold = true;");
      await drag(on);
      if (slow) { await pause(150); await release("pass", false); }
      await quiet();
      const now = layer(await read(), on).transform;
      check(wanted(now), `an own edit is lost: ${JSON.stringify(now)}`);
      check((await spoken()).length === 0, "a refusal with one window open");
    });
  }
  for (const selected of [false, true]) await testCase(`a double click opens the editor, the text is ${selected ? "" : "not "}selected`, async (check) => {
    await select(selected ? "t" : "a");
    const at = await centre("t");
    for (const clicks of [1, 2]) { await mouse("mousePressed", at, clicks); await mouse("mouseReleased", at, clicks); if (clicks === 1) await pause(55); }
    await pause(100);
    check(await editorText() === "Start", "no editor");
  });
  await testCase("the whole context menu is in the window", async (check) => {
    await select("t");
    for (const [x, y] of [[300, 120], [300, 700], [await page.evaluate("innerWidth") - 4, 120]]) {
      await run(`document.querySelector(".layer.selected").dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: ${x}, clientY: ${y} }));`);
      await wait(`document.querySelector("#context-menu [role=menuitem]")`, "the context menu");
      await pause(60);
      const box = await page.evaluate(`(() => { const box = document.querySelector("#context-menu").getBoundingClientRect(); return { top: box.top, bottom: box.bottom, left: box.left, right: box.right, width: innerWidth, height: innerHeight }; })()`);
      check(box.top >= 0 && box.bottom <= box.height && box.left >= 0 && box.right <= box.width, `the menu is at ${JSON.stringify(box)}`);
      const cut = `[...document.querySelectorAll("#context-menu [role=menuitem], #context-menu [role=menuitem] *")].filter((one) => one.scrollWidth > one.clientWidth + 1 && one.clientWidth).map((one) => one.textContent).join()`;
      check(await page.evaluate(cut) === "", `a label is cut: ${await page.evaluate(cut)}`);
      await run(`document.querySelector("#context-menu").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));`);
    }
  });
  await testCase("a new name and colour from another client do not stop a move", async (check) => {
    await run("gate.hold = true;");
    await select("a");
    await press("ArrowRight");
    await edit({ op: "rename", id: id.a, name: "Theirs" });
    await edit({ op: "update", id: id.a, fill: "#00aa00" });
    await release("pass", false);
    await quiet();
    const one = layer(await read(), "a");
    check(one.transform.x === 101 && one.name === "Theirs" && one.fill === "#00aa00", JSON.stringify(one));
  });
  await testCase("two quick page moves", async (check) => {
    const before = await pagesOf();
    await run("gate.hold = true;");
    await page.click("#page-add");
    await pageMenu("Move page down").catch(() => {});
    await release("pass", false);
    await quiet();
    const pages = await pagesOf();
    check(pages.length === 3 && pages.filter((one) => before.includes(one)).length === 2, "a page is lost");
  });

  // What a person opens keeps its layers, its page and the state of the page.
  const popover = async () => {
    if (await page.evaluate(`!document.querySelector("#position-x")?.getClientRects().length`)) await page.click(".position-button");
    await wait(`document.querySelector("#position-x")?.getClientRects().length`, "the position panel");
  };
  const search = async () => {
    await run(`document.querySelector("#canvas").dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true, cancelable: true }));`);
    await wait(`document.querySelector("#command-search")`, "the command search");
  };
  const find = async (text, command) => {
    await run(`type(document.querySelector("#command-search"), ${JSON.stringify(text)});`);
    await wait(`document.querySelector('[data-command-id="${command}"]')`, "the command");
    await run(`document.querySelector('[data-command-id="${command}"]').click();`);
  };
  const nameField = async () => {
    // A list that does not show gives no field the keyboard, and the case before can leave another view.
    await run(`document.querySelector("#layers-tab").click();`);
    await run(`document.querySelector(".layer.selected").dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: true, cancelable: true }));`);
    await wait(`document.querySelector(".layer-rename")`, "the name field");
  };
  const enterName = () => run(`const input = document.querySelector(".layer-rename"); if (input) { type(input, "Mine"); enter(input); }`);
  // Each command, for the layer b. The last part says whether it was made.
  const OPENED = {
    "menu, Delete": [openMenu, () => choose("Delete"), (doc) => at(doc, "b") === -1],
    "menu, Bring forward": [openMenu, () => choose("Bring forward"), (doc) => at(doc, "b") > at(doc, "c")],
    "menu, Send to back": [openMenu, () => choose("Send to back"), (doc) => at(doc, "b") === 0],
    "menu, Duplicate": [openMenu, () => choose("Duplicate"), (doc) => doc.layers.filter((one) => one.transform.width === 80 && one.name?.startsWith("b")).length === 2],
    "menu, Cut": [openMenu, () => choose("Cut"), (doc) => at(doc, "b") === -1],
    "menu, Lock": [openMenu, () => choose("Lock"), (doc) => layer(doc, "b").locked === true],
    "menu, Hide": [openMenu, () => choose("Hide"), (doc) => layer(doc, "b").visible === false],
    "menu, Align left": [openMenu, () => choose("Align left"), (doc) => layer(doc, "b").transform.x === 0],
    "position panel, a corner": [popover, () => run(`document.querySelector('[data-canvas-anchor="top-left"]').click();`), (doc) => layer(doc, "b").transform.x === 0 && layer(doc, "b").transform.y === 0],
    "position panel, a button": [popover, () => run(`document.querySelector('[data-layout="align-left"]').click();`), (doc) => layer(doc, "b").transform.x === 300, true],
    "position panel, a number": [popover, () => run(`const input = document.querySelector("#position-x"); type(input, "44"); enter(input);`), (doc) => layer(doc, "b").transform.x === 44],
    "command search, Delete": [search, () => find("Delete", "context.delete"), (doc) => at(doc, "b") === -1],
    "a new name": [nameField, enterName, (doc) => layer(doc, "b").name === "Mine"],
  };
  for (const [name, [open, act, made, noChange]] of Object.entries(OPENED)) {
    await testCase(`opened, then an own paste ends: ${name}`, async (check) => {
      await select("a");
      await press("c", ", ctrlKey: true");
      await run("gate.hold = true;");
      await press("v", ", ctrlKey: true");
      await select("b");
      await open();
      await release("pass", false);
      await quiet();
      check(await page.evaluate(`[...document.querySelectorAll(".layer.selected")].map((one) => one.dataset.id).join()`) === id.b, "the paste took the selection away");
      const before = await read();
      await act();
      await quiet();
      const after = await read(), pasted = before.layers.find((one) => !Object.values(id).includes(one.id));
      check(before.layers.length === 5 && made(after), "the command was not for the layer that it opened for");
      const others = (doc) => JSON.stringify(doc.layers.filter((one) => [id.a, id.c, id.t, pasted.id].includes(one.id)));
      check(others(after) === others(before), "the command changed another layer");
      check((await spoken()).length === 0, "a refusal without a reason");
    });
    if (!noChange) await testCase(`opened, then another client changes the layer: ${name}`, async (check) => {
      await select("b");
      await open();
      await edit({ op: "update", id: id.b, fill: "#00aa00" });
      await edit({ op: "move", id: id.b, dx: 7, dy: 0 });
      await pause(300);
      const before = await read();
      await act();
      await quiet();
      check(content(await read()) === content(before), "the command changed a layer that the person did not see");
      check((await spoken()).length > 0, "no message");
      if (name !== "position panel, a number") return;
      // The person saw the message and the new state: the next number is saved.
      await act();
      await quiet();
      check(made(await read()), "the next try was refused too");
    });
    if (!noChange && !name.startsWith("a new name")) await testCase(`opened, then another page shows: ${name}`, async (check) => {
      await select("b");
      await run("gate.hold = true;");
      await run(`document.querySelector('.layer[data-id="${id.c}"] .layer-eye').click();`);
      await page.click("#page-next");
      await select("b");
      await open();
      await release("pass", false);
      await wait(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
      await quiet();
      const second = (await pagesOf())[1];
      const before = [await read(), await read(second)].map(content).join();
      await run(`gate.said.length = 0;`);
      const there = !name.startsWith("position") || await page.evaluate(`Boolean(document.querySelector("#position-x")?.getClientRects().length)`);
      if (there) await act();
      await quiet();
      check([await read(), await read(second)].map(content).join() === before, "the command went to a page");
      if (there) check((await spoken()).length > 0, "no message");
    });
  }
  for (const other of [null, "t", "b"]) await testCase(`a slow new text, ${other ? `then ${other} is selected` : "and nothing else"}`, async (check) => {
    await run("gate.hold = true;");
    await run(`document.querySelector('[data-text-preset="heading"]').click();`);
    if (other) await select(other);
    await release("pass", false);
    await quiet();
    const added = (await read()).layers.find((one) => one.text === "Add a heading");
    check(added, "the text was not added");
    const selected = await page.evaluate(`[...document.querySelectorAll(".layer.selected")].map((one) => one.dataset.id).join()`);
    check(selected === (other ? id[other] : added?.id), "the selection is not the one of the person");
    check(await editorText() === (other ? null : "Add a heading"), `the editor has the text ${await editorText()}`);
  });
  await testCase("the menu does not refuse a layer when another layer changed", async (check) => {
    await select("b");
    await openMenu();
    await edit({ op: "update", id: id.a, fill: "#00aa00" });
    await pause(300);
    await choose("Hide");
    await quiet();
    check(layer(await read(), "b").visible === false && layer(await read(), "a").fill === "#00aa00", "it was refused");
  });
  await testCase("the menu opens the text that the layer has now", async (check) => {
    await select("t");
    await openMenu();
    await edit({ op: "update", id: id.t, text: "Theirs" });
    await wait(`document.querySelector("#version").textContent.trim() !== "" && document.body.textContent.includes("Theirs")`, "the text of the other client").catch(() => {});
    await pause(300);
    await choose("Edit text");
    check(await editorText() === "Theirs", `the editor shows ${await editorText()}`);
    await run(`const area = document.querySelector(".inline-text-editor"); type(area, area.value + "!"); enter(area);`);
    await quiet();
    check(layer(await read(), "t").text === "Theirs!", `it saved ${layer(await read(), "t").text}`);
  });
  await testCase("a refused text has its warning until the person decides", async (check) => {
    const warned = () => page.evaluate(`Boolean(document.querySelector(".inline-text-editor") && document.querySelector("#text-draft-warning")?.getClientRects().length)`);
    const leave = `document.querySelector(".inline-text-editor").dispatchEvent(new FocusEvent("blur"));`;
    await run("gate.hold = true;");
    await moveB();
    await typing();
    await edit({ op: "update", id: id.t, text: "Theirs" });
    await release("pass", false);
    await quiet();
    await run(`enter(document.querySelector(".inline-text-editor"));`);
    await quiet();
    check(await warned(), "no warning beside the editor");
    await run(leave);
    // Another action clears the message.
    await select("c");
    await menu("Hide");
    await quiet();
    await run(`document.querySelector('[role=tab][data-tab-id="other"]').click();`);
    await wait(`document.querySelector('[role=tab][data-tab-id="other"][aria-selected=true]')`, "the other project");
    await quiet();
    await run(`document.querySelector('[role=tab][data-tab-id="deck"]').click();`);
    await wait(`document.querySelector('.layer-hitbox[data-id="${id.t}"]')`, "the first project");
    await quiet();
    await openEditor();
    check(await editorText() === "My draft" && await warned(), "the draft came back without its warning");
    await run(`type(document.querySelector(".inline-text-editor"), "My draft, longer");`);
    check(await warned(), "the warning went away while the person typed");
    await run(leave);
    await quiet();
    check(layer(await read(), "t").text === "Theirs", "a click outside saved the draft");
    await openEditor();
    check(await editorText() === "My draft, longer" && await warned(), "the longer draft is gone");
    await run(`enter(document.querySelector(".inline-text-editor"));`);
    await quiet();
    check(layer(await read(), "t").text === "My draft, longer", "Ctrl+Enter does not save");
    await openEditor();
    check(!await warned(), "the warning stays after the text was saved");
    await run(`document.querySelector(".inline-text-editor").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));`);
  });
  for (const [name, change] of [["another client changes the chart", true], ["nothing changes", false]]) await testCase(`the dialog of a chart, ${name}`, async (check) => {
    const spec = { kind: "chart", type: "bar", categories: ["A"], series: [{ name: "One", values: [1] }] };
    const made = await call("/generated-layers", { pageId: root, actor, spec, expectedVersion: (await read()).version });
    const chart = made.layer ?? made.created?.[0];
    await wait(`document.querySelector('.layer[data-id="${chart}"]')`, "the chart");
    await run(`document.querySelector('.layer[data-id="${chart}"]').click();`);
    await wait(`document.querySelector("#generated-layer-replace-spec")`, "the button of the chart");
    await run(`document.querySelector("#generated-layer-replace-spec").click();`);
    await wait(`document.querySelector("#generated-spec")`, "the dialog");
    await run(`type(document.querySelector("#generated-spec"), ${JSON.stringify(JSON.stringify({ ...spec, series: [{ name: "Mine", values: [2] }] }))});`);
    if (change) {
      await call(`/generated-layers/${chart}`, { pageId: root, actor, spec: { ...spec, series: [{ name: "External", values: [3] }] }, expectedVersion: (await read()).version }, "deck", "PUT");
      await pause(400);
    }
    const before = content(await read());
    await page.click("#generated-confirm");
    await quiet();
    await pause(200);
    check((content(await read()) === before) === change, change ? "it changed a chart that the person did not see" : "it was not saved");
    if (change) {
      check(/not saved/i.test(await page.evaluate(`document.querySelector("#generated-error")?.textContent ?? ""`)), "no message in the dialog");
      // The dialog still shows the typed chart, so a second try is refused too.
      await page.click("#generated-confirm");
      await quiet();
      await pause(200);
      check(content(await read()) === before, "the second try replaced a chart that the person did not see");
      check(/open it again/.test(await page.evaluate(`document.querySelector("#generated-error")?.textContent ?? ""`)), "the dialog does not say what to do");
      // Opened again, it shows the chart of the other client, and saves.
      await run(`[...document.querySelectorAll("[role=dialog] button")].find((one) => one.textContent.trim() === "Cancel" && one.getClientRects().length).click();`);
      await wait(`!document.querySelector("#generated-spec")?.getClientRects().length`, "the closed dialog");
      await run(`document.querySelector("#generated-layer-replace-spec").click();`);
      await wait(`document.querySelector("#generated-spec")?.getClientRects().length`, "the dialog again");
      check((await page.evaluate(`document.querySelector("#generated-spec").value`)).includes("External"), "the dialog shows an old chart");
      await run(`type(document.querySelector("#generated-spec"), ${JSON.stringify(JSON.stringify({ ...spec, series: [{ name: "Mine", values: [2] }] }))});`);
      await page.click("#generated-confirm");
      await quiet();
      await pause(200);
      check(JSON.stringify(await read()).includes("Mine"), "the dialog that was opened again was refused");
    }
  });
  await testCase("the dialog of a chart, another layer changes at the same time", async (check) => {
    const spec = { kind: "chart", type: "bar", categories: ["A"], series: [{ name: "One", values: [1] }] };
    const made = await call("/generated-layers", { pageId: root, actor, spec, expectedVersion: (await read()).version });
    const chart = made.layer ?? made.created?.[0];
    await wait(`document.querySelector('.layer[data-id="${chart}"]')`, "the chart");
    await run(`document.querySelector('.layer[data-id="${chart}"]').click();`);
    await wait(`document.querySelector("#generated-layer-replace-spec")`, "the button of the chart");
    await run(`document.querySelector("#generated-layer-replace-spec").click();`);
    await wait(`document.querySelector("#generated-spec")`, "the dialog");
    await run(`type(document.querySelector("#generated-spec"), ${JSON.stringify(JSON.stringify({ ...spec, series: [{ name: "Mine", values: [2] }] }))}); gate.hold = true;`);
    await page.click("#generated-confirm");
    await edit({ op: "rename", id: id.a, name: "Theirs" });
    await release("pass", false);
    await wait(`document.querySelector("#generated-error")?.textContent`, "the message");
    await quiet();
    check(!JSON.stringify(await read()).includes("Mine"), "the first try was saved on another page state");
    check(!/open it again/.test(await page.evaluate(`document.querySelector("#generated-error").textContent`)), "the message says that the chart changed");
    await page.click("#generated-confirm");
    await quiet();
    await pause(200);
    check(JSON.stringify(await read()).includes("Mine"), "the chart did not change, and the second try was refused");
  });
  // After a refusal a second Enter, with nothing typed, never saves the old text.
  const TYPED = {
    "a property": [async () => { await select("b"); await wait(`document.querySelector("#transform-opacity")`, "the field"); }, "#transform-opacity", "0.5", { op: "update", opacity: 0.8 }, (doc) => layer(doc, "b").opacity === 0.8],
    "a font size": [async () => { await select("t"); await wait(`document.querySelector("#field-properties-fontSize")`, "the field"); }, "#field-properties-fontSize", "50", { op: "update", fontSize: 40 }, (doc) => layer(doc, "t").fontSize === 40],
    "the position panel": [async () => { await select("b"); await popover(); }, "#position-x", "44", { op: "move", dx: 7, dy: 0 }, (doc) => layer(doc, "b").transform.x === 307],
    "a name": [async () => { await select("b"); await nameField(); }, ".layer-rename", "Mine", { op: "rename", name: "Theirs" }, (doc) => layer(doc, "b").name === "Theirs"],
    "the text on the canvas": [openEditor, ".inline-text-editor", "Mine", { op: "update", text: "Theirs" }, (doc) => layer(doc, "t").text === "Theirs", true],
  };
  for (const [name, [open, field, value, theirs, kept, draft]] of Object.entries(TYPED)) await testCase(`Enter two times after a change of another client: ${name}`, async (check) => {
    await run("gate.hold = true;");
    await moveB();
    await open();
    await run(`type(document.querySelector(${JSON.stringify(field)}), ${JSON.stringify(value)});`);
    await edit({ ...theirs, id: name === "a font size" || draft ? id.t : id.b });
    await run(`enter(document.querySelector(${JSON.stringify(field)}));`);
    await release("pass", false);
    await quiet();
    const first = await read();
    check(kept(first) && (await spoken()).length > 0, "the first Enter was not refused");
    // The editor on the canvas keeps the draft beside a warning, and there Ctrl+Enter is the clear action.
    if (draft) { check(await page.evaluate(`Boolean(document.querySelector("#text-draft-warning")?.getClientRects().length)`), "no warning beside the draft"); return; }
    await run(`const input = document.querySelector(${JSON.stringify(field)}); if (input) enter(input);`);
    await quiet();
    check(content(await read()) === content(first), "the second Enter replaced a value that the person did not see");
  });
  // The tools above a selection: a press belongs to what was selected then.
  const tool = (key) => `document.querySelector('#selection-tools-root [data-selection-action="context.${key}"]')`;
  const at2 = (key) => page.evaluate(`(() => { const box = ${tool(key)}.getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
  const toolsShow = async (key) => { await wait(`${tool(key)}?.getClientRects().length && document.querySelector("#selection-tools-root").style.pointerEvents === ""`, "the tools"); await quietFrames(); };
  // The mouse, as a person selects: the tools come with the frame around the layer.
  const clickOn = async (name) => { const point = await centre(name); await mouse("mouseMoved", point); await mouse("mousePressed", point); await mouse("mouseReleased", point); await wait(`document.querySelector('.layer.selected[data-id="${id[name]}"]')`, "the selection"); };
  const quietFrames = () => page.evaluate(`new Promise((go) => requestAnimationFrame(() => requestAnimationFrame(() => go(true))))`);
  const chosenNow = () => page.evaluate(`[...document.querySelectorAll(".layer.selected")].map((one) => one.dataset.id).join()`);
  for (const how of ["mouse", "Space"]) for (const key of ["delete", "lock"]) await testCase(`tools, a copy arrives during the press on ${key}, ${how}`, async (check) => {
    await clickOn("b");
    await toolsShow("duplicate");
    await run(`gate.hold = true; ${tool("duplicate")}.click();`);
    await wait("gate.held.length", "the copy on its way");
    await toolsShow(key);
    const point = await at2(key);
    if (how === "mouse") { await mouse("mouseMoved", point); await mouse("mousePressed", point); }
    // With the pointer over the stage, Space is the key that pans.
    else { await mouse("mouseMoved", { x: 700, y: 10 }); await run(`${tool(key)}.focus();`); await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: " ", code: "Space", text: " ", windowsVirtualKeyCode: 32 }); }
    await release("pass", false);
    await wait(`document.querySelectorAll("[role=treeitem] .layer, .layer[data-id]").length >= 5`, "the copy");
    await pause(150);
    if (how === "mouse") await mouse("mouseReleased", point);
    else await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32 });
    await quiet();
    const after = await read(), copy = after.layers.find((one) => !Object.values(id).includes(one.id));
    check(copy && !copy.locked, "the command changed the copy");
    check(key === "delete" ? at(after, "b") === -1 : layer(after, "b")?.locked === true, "the command was not for the original");
    check((await spoken()).length === 0, "a refusal without a reason");
  });
  await testCase("tools, a press that ends beside the button does nothing", async (check) => {
    await clickOn("b");
    await toolsShow("delete");
    const before = content(await read()), point = await at2("delete");
    await mouse("mouseMoved", point);
    await mouse("mousePressed", point);
    await mouse("mouseMoved", { x: point.x, y: point.y - 60 });
    await mouse("mouseReleased", { x: point.x, y: point.y - 60 });
    await quiet();
    check(content(await read()) === before && await chosenNow() === id.b, "something changed");
    await clickOn("a");
    await toolsShow("delete");
    await run(`${tool("delete")}.click();`);
    await quiet();
    const after = await read();
    check(at(after, "a") === -1 && at(after, "b") !== -1, "the tools stayed with the layer before");
  });
  for (const key of ["delete", "duplicate", "lock", "bringForward"]) await testCase(`tools, another client changes the layer while they show: ${key}`, async (check) => {
    await clickOn("b");
    await toolsShow(key);
    await edit({ op: "update", id: id.b, fill: "#00aa00" });
    await wait(`!document.querySelector("#undo").disabled`, "the change");
    await pause(400);
    const before = content(await read());
    await run(`${tool(key)}.click();`);
    await quiet();
    check(content(await read()) === before && (await spoken()).length > 0, "the command changed a layer that changed after the tools opened");
    await run(`${tool(key)}.click();`);
    await quiet();
    check(content(await read()) !== before, "the next press after the message was refused too");
  });
  await testCase("tools, own edits and another layer do not refuse them", async (check) => {
    await clickOn("b");
    await toolsShow("lock");
    await press("ArrowRight");
    await quiet();
    await edit({ op: "rename", id: id.a, name: "Theirs" });
    await pause(400);
    await run(`${tool("bringForward")}.click();`);
    await quiet();
    await run(`${tool("lock")}.click();`);
    await quiet();
    const after = await read();
    check(at(after, "b") === 2 && layer(after, "b").locked === true && (await spoken()).length === 0, "a refusal without a reason");
  });
  await testCase("tools, after a move that was refused", async (check) => {
    await clickOn("b");
    await run("gate.hold = true;");
    await press("ArrowRight");
    await edit({ op: "move", id: id.b, dx: 9, dy: 0 });
    await release("pass", false);
    await quiet();
    check((await spoken()).length > 0, "the move was not refused");
    await toolsShow("delete");
    await run(`gate.said.length = 0; ${tool("delete")}.click();`);
    await quiet();
    check(at(await read(), "b") === -1 && (await spoken()).length === 0, "the tools were refused again after the message");
  });
  // The buttons of the Layers panel for the selection have the same press.
  const spot = (selector) => page.evaluate(`(() => { const box = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
  const keyEvent = (type, key) => page.send("Input.dispatchKeyEvent", { type, key, code: key === " " ? "Space" : key, ...(type === "keyDown" ? { text: key === " " ? " " : "\r" } : {}), windowsVirtualKeyCode: key === " " ? 32 : 13 });
  const PANEL_BUTTONS = {
    "#delete-layer": [["b"], (doc) => at(doc, "b") === -1, (doc) => doc.layers.length === 4],
    "#group-layers": [["b", "c"], (doc) => doc.layers.some((one) => one.type === "group" && one.children.map((child) => child.id).sort().join() === [id.b, id.c].sort().join()), (doc) => doc.layers.length === 5],
  };
  for (const [button, [names, made, copies]] of Object.entries(PANEL_BUTTONS)) {
    for (const how of ["mouse", " ", "Enter"]) await testCase(`Layers panel, a copy arrives during the press on ${button}, ${how === " " ? "Space" : how}`, async (check) => {
      // A case before this one can leave another panel open.
      await page.click("#layers-tab");
      await wait(`document.querySelector("#layers-view").getClientRects().length`, "the Layers panel");
      await select(...names);
      await run("gate.hold = true;");
      await press("d", ", ctrlKey: true");
      await wait("gate.held.length", "the copy on its way");
      await wait(`document.querySelector("${button}").getClientRects().length`, "the button");
      const point = await spot(button);
      if (how === "mouse") { await mouse("mouseMoved", point); await mouse("mousePressed", point); }
      else { await mouse("mouseMoved", { x: 700, y: 10 }); await run(`document.querySelector("${button}").focus();`); await keyEvent("keyDown", how); }
      await release("pass", false);
      await wait(`document.querySelectorAll(".layer[data-id]").length >= 5`, "the copy");
      await pause(150);
      if (how === "mouse") await mouse("mouseReleased", point); else await keyEvent("keyUp", how);
      await quiet();
      const after = await read();
      check(made(after) && copies(after), "the command was not for the layers of the press");
      check((await spoken()).length === 0, "a refusal without a reason");
      // The panel follows the selection again.
      await select("a");
      await run(`document.querySelector("#delete-layer").click();`);
      await quiet();
      check(at(await read(), "a") === -1, "the button stayed with the layers before");
    });
    await testCase(`Layers panel, another client changes the layer before ${button}`, async (check) => {
      await select(...names);
      await edit({ op: "update", id: id.b, fill: "#00aa00" });
      await pause(400);
      const before = content(await read());
      await run(`document.querySelector("${button}").click();`);
      await quiet();
      check(content(await read()) === before && (await spoken()).length > 0, "the command changed a layer that changed after the selection");
      await run(`document.querySelector("${button}").click();`);
      await quiet();
      check(made(await read()), "the next press after the message was refused too");
    });
  }
  // Only the pointer or the key that started a press ends it.
  const rawKey = (type, key, code, modifiers = 0) => page.send("Input.dispatchKeyEvent", { type, key, code, modifiers, windowsVirtualKeyCode: { Control: 17, Shift: 16, " ": 32 }[key], ...(key === " " && type === "keyDown" ? { text: " " } : {}) });
  // A swipe and not a tap: after a tap the browser presses its own mouse, and
  // then it makes no click for the first press.
  const finger = async () => {
    await run(`window.touched = 0; for (const type of ["pointerup", "pointercancel"]) window.addEventListener(type, (event) => { if (event.pointerType === "touch") window.touched = 1; }, { capture: true });`);
    await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 700, y: 10 }] });
    for (const x of [720, 750, 790]) await page.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: 10 }] });
    await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    assert.equal(await page.evaluate("window.touched"), 1, "the page got the second pointer");
    // Longer than the wait for the click of a finger.
    await pause(450);
  };
  const PRESSED = {
    "the tools": [["b"], '#selection-tools-root [data-selection-action="context.delete"]', ...PANEL_BUTTONS["#delete-layer"].slice(1)],
    "Delete of the Layers panel": [["b"], "#delete-layer", ...PANEL_BUTTONS["#delete-layer"].slice(1)],
    "Group of the Layers panel": [["b", "c"], "#group-layers", ...PANEL_BUTTONS["#group-layers"].slice(1)],
  };
  for (const [name, [names, button, made, copies]] of Object.entries(PRESSED)) {
    const start = async () => {
      await page.click("#layers-tab");
      if (names.length === 1) await clickOn(names[0]); else await select(...names);
      await wait(`document.querySelector(${JSON.stringify(button)})?.getClientRects().length`, "the button");
      await quietFrames();
    };
    const down = async (how) => {
      if (how === "Space") { await mouse("mouseMoved", { x: 700, y: 10 }); await run(`document.querySelector(${JSON.stringify(button)}).focus();`); await rawKey("keyDown", " ", "Space"); return null; }
      const point = await spot(button);
      await mouse("mouseMoved", point);
      await mouse("mousePressed", point);
      return point;
    };
    const up = (point) => point ? mouse("mouseReleased", point) : rawKey("keyUp", " ", "Space");
    for (const how of ["mouse", "Space"]) for (const second of ["key", "pointer"]) await testCase(`press on ${name}, ${how}, a second ${second} during it`, async (check) => {
      await start();
      await run("gate.hold = true;");
      await press("d", ", ctrlKey: true");
      await wait("gate.held.length", "the copy on its way");
      await quietFrames();
      if (second === "key" && how === "mouse") await rawKey("rawKeyDown", "Control", "ControlLeft", 2);
      const point = await down(how);
      if (second === "pointer") await finger();
      else if (how === "mouse") await rawKey("keyUp", "Control", "ControlLeft");
      else { await rawKey("rawKeyDown", "Shift", "ShiftLeft", 8); await rawKey("keyUp", "Shift", "ShiftLeft"); }
      await pause(50);
      await release("pass", false);
      await wait(`document.querySelectorAll(".layer[data-id]").length >= 5`, "the copy");
      await pause(150);
      await up(point);
      await quiet();
      const after = await read();
      check(made(after) && copies(after), "the command was not for the layers of the press");
      check((await spoken()).length === 0, "a refusal without a reason");
      await select("a");
      await run(`document.querySelector("#delete-layer").click();`);
      await quiet();
      check(at(await read(), "a") === -1, "the press did not end");
    });
    for (const [change, operation] of [["locks", { op: "setLocked", locked: true }], ["removes", { op: "delete" }]]) for (const how of ["mouse", "Space"]) await testCase(`press on ${name}, ${how}, another client ${change} the layer`, async (check) => {
      await start();
      const point = await down(how);
      await edit({ ...operation, id: id.b });
      await wait(change === "locks" ? `document.querySelector('.layer[data-id="${id.b}"]')?.classList.contains("guarded") || document.querySelector('.layer[data-id="${id.b}"] .layer-lock')` : `!document.querySelector('.layer[data-id="${id.b}"]')`, "the change");
      await pause(300);
      const before = content(await read());
      await up(point);
      await quiet();
      check(content(await read()) === before, "the command changed something");
      check((await spoken()).length > 0, "no message");
      check(await page.evaluate(`(() => { const one = document.querySelector("${button.startsWith("#group") ? button : "#delete-layer"}"); return one.disabled || !one.getClientRects().length; })()`), "the buttons stayed after the press");
    });
  }
  // A click never acts on the layers of a different press.
  const tap = async ({ x, y }) => { await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] }); await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); };
  for (const [name, [names, button, , copies]] of Object.entries(PRESSED)) {
    const group = names.length > 1;
    const later = group ? ["a", "t"] : ["a"];
    const start = async () => {
      await page.click("#layers-tab");
      if (group) await select(...names); else await clickOn("b");
      await wait(`document.querySelector(${JSON.stringify(button)})?.getClientRects().length`, "the button");
      await quietFrames();
      return spot(button);
    };
    // The button is where it shows: the tools go to the selected layer with the next frame.
    const ready = async () => { await quietFrames(); await wait(`(() => { const one = document.querySelector(${JSON.stringify(button)}), box = one?.getBoundingClientRect(); return box && one.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)); })()`, "the button in its place"); };
    const done = async (check) => {
      const after = await read();
      if (group) check(after.layers.some((one) => one.type === "group" && one.children.map((child) => child.id).sort().join() === [id.a, id.t].sort().join()) && at(after, "b") !== -1 && at(after, "c") !== -1, "the group is not the one of the last press");
      else check(at(after, "a") === -1 && at(after, "b") !== -1, "the command was for the layer of a different press");
      check((await spoken()).length === 0, "a refusal without a reason");
    };
    await testCase(`presses on ${name}: a cancelled swipe, then a tap for another layer`, async (check) => {
      // The tap says something only when it comes soon after the cancel. On a
      // busy computer it can come later, so the case then starts again.
      let waited = -1;
      for (let left = 20; left > 0; left -= 1) {
        const first = await start();
        await run(`window.cancelled = 0; window.addEventListener("pointercancel", () => { window.cancelled = performance.now(); }, { once: true, capture: true });`);
        await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [first] });
        await page.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] });
        if (group) await select(...later); else { await tap(await centre("a")); await wait(`document.querySelector('.layer.selected[data-id="${id.a}"]')`, "the selection"); }
        await ready();
        const point = await spot(button);
        waited = await page.evaluate("window.cancelled ? performance.now() - window.cancelled : -1");
        if (waited < 0 || waited < 330) { await tap(point); break; }
        await pause(600);
      }
      check(waited > 0 && waited < 330, `the computer was too busy for this case: ${waited} ms after the cancel`);
      await quiet();
      // After a tap on a layer its menu opens, as in earlier releases.
      await pause(600);
      await run(`document.querySelector("#context-menu").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));`);
      await done(check);
    });
    await testCase(`presses on ${name}: Space is down, then the mouse for another layer`, async (check) => {
      await start();
      await mouse("mouseMoved", { x: 700, y: 10 });
      await run(`document.querySelector(${JSON.stringify(button)}).focus();`);
      await rawKey("keyDown", " ", "Space");
      if (group) await select(...later); else await clickOn("a");
      await ready();
      const point = await spot(button);
      await mouse("mouseMoved", point);
      await mouse("mousePressed", point);
      await mouse("mouseReleased", point);
      await rawKey("keyUp", " ", "Space");
      await quiet();
      await done(check);
    });
    await testCase(`presses on ${name}: a copy arrives while another window is in front`, async (check) => {
      await start();
      await run("gate.hold = true;");
      await press("d", ", ctrlKey: true");
      await wait("gate.held.length", "the copy on its way");
      await quietFrames();
      const point = await spot(button);
      await mouse("mouseMoved", point);
      await mouse("mousePressed", point);
      await run(`window.dispatchEvent(new Event("blur"));`);
      await release("pass", false);
      await wait(`document.querySelectorAll(".layer[data-id]").length >= 5`, "the copy");
      await pause(150);
      await run(`window.dispatchEvent(new Event("focus"));`);
      await mouse("mouseReleased", point);
      await quiet();
      const after = await read(), copied = after.layers.filter((one) => !Object.values(id).includes(one.id) && one.type !== "group");
      check(copied.length === names.length, "the command was for the copy");
      // The tools can move to the copy then, and the release is beside them.
      if (PANEL_BUTTONS[button]) check(copies(after) && PANEL_BUTTONS[button][1](after), "the command was not for the layers of the press");
    });
    await testCase(`presses on ${name}: Enter while Space is down`, async (check) => {
      await start();
      await mouse("mouseMoved", { x: 700, y: 10 });
      await run(`document.querySelector(${JSON.stringify(button)}).focus();`);
      await rawKey("keyDown", " ", "Space");
      if (group) await select(...later); else await clickOn("a");
      await run(`document.querySelector(${JSON.stringify(button)}).focus();`);
      await keyEvent("keyDown", "Enter");
      await keyEvent("keyUp", "Enter");
      const point = { x: 700, y: 10 };
      await quiet();
      await done(check);
      const before = content(await read());
      await mouse("mouseMoved", point);
      await rawKey("keyUp", " ", "Space");
      await quiet();
      const after = await read();
      check(content(after) === before || !group && at(after, "b") === -1 && at(after, "c") !== -1 || group && [id.b, id.c].every((one) => after.layers.find((layer) => layer.type === "group" && layer.children.some((child) => child.id === one))), "Space acted on layers that it was not pressed for");
    });
  }
  // A click from a script has no press, also when a key was down or cancelled.
  for (const [name, [names, button]] of Object.entries(PRESSED)) {
    const group = names.length > 1, later = group ? ["a", "t"] : ["a"];
    const focus = () => run(`document.querySelector(${JSON.stringify(button)}).focus();`);
    const CLICKS = {
      "in the keyup that it cancels": `event.preventDefault(); queueMicrotask(() => one.click());`,
      "150 ms after a cancelled keyup": `event.preventDefault(); setTimeout(() => one.click(), 150);`,
      "after a Space that started beside the button": null,
    };
    for (const [when, script] of Object.entries(CLICKS)) await testCase(`presses on ${name}: a script clicks ${when}`, async (check) => {
      await page.click("#layers-tab");
      if (group) await select(...names); else await clickOn("b");
      await wait(`document.querySelector(${JSON.stringify(button)})?.getClientRects().length`, "the button");
      await mouse("mouseMoved", { x: 700, y: 10 });
      if (script) await focus(); else await run(`document.querySelector("#layers-tab").focus();`);
      await rawKey("keyDown", " ", "Space");
      if (group) await select(...later); else await clickOn("a");
      await quietFrames();
      await focus();
      if (script) await run(`const one = document.querySelector(${JSON.stringify(button)}); one.addEventListener("keyup", (event) => { ${script} }, { once: true });`);
      await rawKey("keyUp", " ", "Space");
      await pause(script ? 250 : 50);
      if (!script) await run(`document.querySelector(${JSON.stringify(button)}).click();`);
      await quiet();
      const after = await read();
      if (group) check(after.layers.some((one) => one.type === "group" && one.children.map((child) => child.id).sort().join() === [id.a, id.t].sort().join()) && at(after, "b") !== -1, "the group is not the selection of the click");
      else check(at(after, "a") === -1 && at(after, "b") !== -1, "the command was not for the selection of the click");
      check((await spoken()).length === 0, "a refusal without a reason");
    });
  }
  await testCase("the dialog of a chart, another project shows", async (check) => {
    const spec = { kind: "chart", type: "bar", categories: ["A"], series: [{ name: "One", values: [1] }] };
    const made = await call("/generated-layers", { pageId: root, actor, spec, expectedVersion: (await read()).version });
    const chart = made.layer ?? made.created?.[0];
    await wait(`document.querySelector('.layer[data-id="${chart}"]')`, "the chart");
    await run("gate.hold = true;");
    await moveB();
    await run(`document.querySelector('.layer[data-id="${chart}"]').click();`);
    await wait(`document.querySelector("#generated-layer-replace-spec")`, "the button of the chart");
    await run(`document.querySelector('[role=tab][data-tab-id="other"]').click(); document.querySelector("#generated-layer-replace-spec").click();`);
    await wait(`document.querySelector("#generated-spec")?.getClientRects().length`, "the dialog");
    await run(`type(document.querySelector("#generated-spec"), ${JSON.stringify(JSON.stringify({ ...spec, series: [{ name: "Mine", values: [2] }] }))});`);
    await release("pass", false);
    await wait(`document.querySelector('[role=tab][data-tab-id="other"][aria-selected=true]')`, "the other project");
    await quiet();
    const calm = await elsewhere();
    await run(`document.querySelector("#generated-confirm").click();`);
    await wait(`document.querySelector("#generated-error")?.textContent`, "the message");
    const said = await page.evaluate(`document.querySelector("#generated-error").textContent`);
    check(/another project/.test(said), `the message is ${said}`);
    check(await elsewhere() === calm && !JSON.stringify(await read()).includes("Mine"), "it changed a project");
  });
  const PAGES = { "Duplicate page": (pages, [one, two]) => pages.length === 3 && pages[0] === one && pages[2] === two, "Move page down": (pages, [one, two]) => pages.join() === [two, one].join(), "Remove page": (pages, [, two]) => pages.join() === two };
  for (const [label, made] of Object.entries(PAGES)) await testCase(`the page menu keeps its page: ${label}`, async (check) => {
    const before = await pagesOf();
    await run("gate.hold = true;");
    await moveB();
    await page.click("#page-next");
    await run(`document.querySelector('[aria-label="More page options"]').click();`);
    await wait(`[...document.querySelectorAll("[role=menuitem]")].some((one) => one.textContent.trim() === ${JSON.stringify(label)})`, "the page menu");
    await release("pass", false);
    await wait(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
    await quiet();
    await run(`[...document.querySelectorAll("[role=menuitem]")].find((one) => one.textContent.trim() === ${JSON.stringify(label)}).click();`);
    await quiet();
    check(made(await pagesOf(), before), `the pages are ${JSON.stringify([before, await pagesOf()])}`);
  });
  await testCase("new layers are selected when the person selected nothing else", async (check) => {
    const chosen = () => page.evaluate(`[...document.querySelectorAll(".layer.selected")].map((one) => one.dataset.id).join()`);
    await select("a");
    await press("c", ", ctrlKey: true");
    await run("gate.hold = true;");
    await press("v", ", ctrlKey: true");
    await press("v", ", ctrlKey: true");
    await release("pass", false);
    await quiet();
    const doc = await read();
    check(doc.layers.length === 6 && await chosen() === doc.layers.at(-1).id, "the last pasted layer is not selected");
  });
  for (const [where, key, wanted] of [["forward", "Bring forward", 2], ["backward", "Send backward", 0]]) await testCase(`two quick steps ${where} go two places`, async (check) => {
    const name = where === "forward" ? "a" : "c";
    await select(name);
    await run("gate.hold = true;");
    await menu(key);
    await menu(key);
    await release("pass", false);
    await quiet();
    check(at(await read(), name) === wanted && (await spoken()).length === 0, `the layer is at ${at(await read(), name)}`);
  });
  await testCase("the browser warns while styled text waits", async (check) => {
    await select("t");
    await run(`document.querySelector("#runs-edit").click();`);
    await wait(`document.querySelector("#runs-add")`, "the editor for styled text");
    await run(`document.querySelector("#runs-add").click();`);
    await wait(`document.querySelector("textarea[data-run-text]")`, "a part of the text");
    await run(`type(document.querySelector("textarea[data-run-text]"), "Styled"); gate.hold = true;`);
    await run(`document.querySelector("#runs-apply").click();`);
    await wait("gate.held.length", "the styled text");
    check(!await page.evaluate("leaves()"), "no warning");
    // Another selection does not stop it.
    await select("b");
    await release("pass", false);
    await quiet();
    check(layer(await read(), "t").text === "Styled", "it was not saved");
  });
  // The layer is the same, but the page has a newer version.
  const otherClient = async () => {
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await quiet();
  };
  await testCase("styled text that is refused stays, and its editor works", async (check) => {
    await select("t");
    await run(`document.querySelector("#runs-edit").click();`);
    await wait(`document.querySelector("#runs-add")`, "the editor for styled text");
    await run(`document.querySelector("#runs-add").click();`);
    await wait(`document.querySelector("textarea[data-run-text]")`, "a part of the text");
    await run(`type(document.querySelector("textarea[data-run-text]"), "Mine");`);
    // The text is from before the change of another client, so it is refused.
    // The answer is slow, and the panel draws the editor again while it waits.
    await otherClient();
    await run(`gate.slow = 800; document.querySelector("#runs-apply").click();`);
    await pause(1200);
    await quiet();
    await run("gate.slow = 0;");
    const now = await page.evaluate(`({ text: document.querySelector("textarea[data-run-text]")?.value, off: document.querySelector("#runs-apply")?.disabled || document.querySelector("#runs-apply")?.hasAttribute("data-loading"), error: document.querySelector("#runs-error")?.textContent ?? "" })`);
    check(now.text === "Mine" && now.off === false && now.error, `the editor has ${JSON.stringify(now)}`);
    await run(`document.querySelector("#runs-cancel")?.click();`);
  });
  await testCase("styled text that is refused, then its undo: the reason first, and the undo does nothing", async (check) => {
    await select("t");
    await run(`document.querySelector("#runs-edit").click();`);
    await wait(`document.querySelector("#runs-add")`, "the editor for styled text");
    await run(`document.querySelector("#runs-add").click();`);
    await wait(`document.querySelector("textarea[data-run-text]")`, "a part of the text");
    await run(`type(document.querySelector("textarea[data-run-text]"), "Mine");`);
    await otherClient();
    await run(`gate.slow = 400; document.querySelector("#runs-apply").click(); document.querySelector("#undo").click();`);
    await pause(600);
    await quiet();
    await run("gate.slow = 0;");
    const now = await page.evaluate(`({ first: document.querySelector("#status").textContent, kind: document.querySelector("#status").dataset.kind, second: document.querySelector("#status-result")?.textContent ?? "" })`);
    check(now.kind === "error" && !/changed nothing/.test(now.first) && /^The last Undo changed nothing/.test(now.second), `Studio says ${JSON.stringify(now)}`);
    check(layer(await read(), "c").name === "Theirs", "the undo took the change of the other client");
    await run(`document.querySelector("#runs-cancel")?.click();`);
  });
  await testCase("styled text that is refused leaves the keyboard in another field", async (check) => {
    await select("t");
    await run(`document.querySelector("#runs-edit").click();`);
    await wait(`document.querySelector("#runs-add")`, "the editor for styled text");
    await run(`document.querySelector("#runs-add").click();`);
    await wait(`document.querySelector("textarea[data-run-text]")`, "a part of the text");
    await run(`type(document.querySelector("textarea[data-run-text]"), "Mine");`);
    await otherClient();
    // The person goes to a different field while the answer is
    // on its way. Then again without that: Apply keeps the keyboard. The
    // message must be visible each time.
    const active = () => page.evaluate(`document.activeElement === document.body ? "the page" : document.activeElement.id`);
    for (const away of [true, false]) {
      await run(`gate.slow = 500; document.querySelector("#runs-apply").focus(); document.querySelector("#runs-apply").click();`);
      await pause(100);
      if (away) await run(`const field = document.createElement("input"); field.id = "elsewhere"; document.body.append(field); field.focus();`);
      await pause(700);
      await quiet();
      await run("gate.slow = 0;");
      await wait(`document.querySelector("#runs-error")?.textContent`, "the refusal");
      await quietFrames();
      const at = await active();
      check(at === (away ? "elsewhere" : "runs-apply"), `the keyboard is in "${at}"`);
      check(await page.evaluate(`document.querySelector("#runs-error").getClientRects().length > 0`), "the message is not visible");
      if (away) await run(`document.querySelector("#elsewhere").remove();`);
    }
    await run(`document.querySelector("#runs-cancel")?.click();`);
  });
  await testCase("the browser warns while the undo of an agent step waits", async (check) => {
    await edit({ op: "rename", id: id.b, name: "Agent" });
    await run(`document.querySelector("#activity-tab").click();`);
    await wait(`document.querySelector('.layer[data-id="${id.b}"]')?.textContent.includes("Agent")`, "the new name");
    await pause(400);
    await wait(`document.querySelector(".activity-undo:not(:disabled)")`, "the step of the agent");
    await run(`gate.hold = true; document.querySelector(".activity-undo:not(:disabled)").click();`);
    await wait("gate.held.length", "the undo");
    check(!await page.evaluate("leaves()"), "no warning");
    await release("pass", false);
    await quiet();
    await run(`document.querySelector("#layers-tab").click();`);
    check(layer(await read(), "b").name === "b", "it was not undone");
  });

  // Undo and redo take the step that the person knows. For another step there
  // is a question first. The person alone never sees it.
  const asks = () => page.evaluate(`Boolean(document.querySelector("#step-question [data-step]")?.getClientRects().length)`);
  const facts = () => page.evaluate(`Object.fromEntries([...document.querySelectorAll("#step-question [data-fact]")].map((one) => [one.dataset.fact, one.textContent]))`);
  const question = () => wait(`document.querySelector("#step-question [data-step-confirm]")?.getClientRects().length`, "the question");
  const answerYes = async () => { await run(`document.querySelector("#step-question [data-step-confirm]").click();`); await quiet(); };
  const answerNo = async () => { await run(`document.querySelector("#step-question [data-step-cancel]").click();`); await wait(`!document.querySelector("#step-question [data-step]")?.getClientRects().length`, "the question closed"); };
  /** One undo or redo, up to its result or its question. */
  const step = async (which = "undo") => { await page.click(`#${which}`); await quiet(); await quietFrames(); };
  const xOf = async (name) => layer(await read(), name).transform.x;
  const ownMove = async () => { await moveB(); await quiet(); };
  const named = async (name) => layer(await read(), name)?.name;

  await testCase("undo: the server got the own edit two times and has no answer", async (check) => {
    const before = await xOf("b");
    await select("b");
    await run("gate.hold = true;");
    await press("ArrowRight");
    await release("repeated", false);
    await quiet();
    check(await xOf("b") === before + 1, "the edit was not made one time");
    check((await spoken()).some((text) => /may have been saved/.test(text)) || /may have been saved/.test(await status()), `Studio said ${JSON.stringify(await status())}`);
    await step();
    check(!await asks(), "a question for a person alone");
    check(await xOf("b") === before, "it was not undone");
  });
  await testCase("undo: another client made the newest step", async (check) => {
    await ownMove();
    await edit({ op: "update", id: id.t, text: "Theirs" });
    const before = content(await read());
    await step();
    check(content(await read()) === before, "it took back the step of the other client without a question");
    await question();
    const said = await facts();
    check(said.change === "Edited a layer" && said.page === "Page 1" && said.by === "AI (queue-check)", `the question says ${JSON.stringify(said)}`);
    await answerNo();
    check(content(await read()) === before, "a cancel changed something");
    await step();
    await question();
    await answerYes();
    check(layer(await read(), "t").text === "Start" && await xOf("b") === 301, "not exactly the shown step was undone");
    // Below it is the own step: no question.
    await step();
    check(!await asks() && await xOf("b") === 300, "the own step needs no question");
    // And both ways back are known.
    await step("redo");
    await step("redo");
    check(!await asks() && await xOf("b") === 301 && layer(await read(), "t").text === "Theirs", "a redo of a confirmed undo needs no question");
  });
  await testCase("undo, redo, undo: the redo is pressed while the first undo waits", async (check) => {
    await ownMove();
    await ownMove();
    check(await xOf("b") === 302, "the start is another place");
    await run("gate.hold = true;");
    await page.click("#undo");
    await pause(100);
    check(await page.evaluate(`!document.querySelector("#redo").disabled && !document.querySelector("#redo").hasAttribute("data-disabled")`), "Redo is not available");
    await page.click("#redo");
    await page.click("#undo");
    await release("pass", false);
    await quiet();
    check(await xOf("b") === 301 && !await asks(), `the layer is at ${await xOf("b")}`);
  });
  await testCase("undo, redo: the undo is refused", async (check) => {
    await ownMove();
    await ownMove();
    await step();
    await run("gate.hold = true;");
    await page.click("#undo");
    await pause(100);
    await page.click("#redo");
    await release("drop", false);
    await quiet();
    check(await xOf("b") === 301, `the redo took an older step: the layer is at ${await xOf("b")}`);
  });
  await testCase("undo: the step on another page, and a step of the page list", async (check) => {
    const [, second] = await pagesOf();
    await ownMove();
    const there = content(await read(second));
    await call("/operations", { actor, pageId: second, operation: { op: "updateCanvas", width: 801 } });
    await step();
    check(content(await read(second)) !== there, "it changed the other page without a question");
    await question();
    check((await facts()).page === "Page 2", `the question says ${JSON.stringify(await facts())}`);
    await answerYes();
    check(content(await read(second)) === there && await xOf("b") === 301, "not the shown step was undone");
    await call("/pages", { action: "insert", at: 2, actor });
    await step();
    check((await pagesOf()).length === 3, "it removed the page of the other client without a question");
    await question();
    check((await facts()).page === "List of pages", `the question says ${JSON.stringify(await facts())}`);
    await answerYes();
    check((await pagesOf()).length === 2, "the page is still there");
  });
  await testCase("undo: the newest step changes while the question is open", async (check) => {
    await ownMove();
    await edit({ op: "rename", id: id.a, name: "First" });
    await step();
    await question();
    await edit({ op: "rename", id: id.c, name: "Second" });
    await answerYes();
    check(await named("a") === "First" && await named("c") === "Second", "it undid a step that the question did not show");
    await question();
    check(await page.evaluate(`Boolean(document.querySelector("#step-question [role=alert]"))`), "it does not say that the step changed");
    await answerYes();
    check(await named("a") === "First" && await named("c") === "c", "not the new step was undone");
  });
  await testCase("undo: another client is faster than the request", async (check) => {
    await ownMove();
    await run("gate.hold = true;");
    await page.click("#undo");
    await edit({ op: "rename", id: id.a, name: "Theirs" });
    await release("pass", false);
    await quiet();
    check(await named("a") === "Theirs" && await xOf("b") === 301, "it undid the step of the other client");
    await question();
    await answerNo();
  });
  await testCase("redo: another client made the step to redo", async (check) => {
    await ownMove();
    await edit({ op: "rename", id: id.a, name: "Theirs" });
    await call("/undo", { actor });
    await wait(`!document.querySelector("#redo").disabled`, "a step to redo");
    await quiet();
    await step("redo");
    check(await named("a") === "a", "it brought back the step of the other client without a question");
    await question();
    await answerYes();
    check(await named("a") === "Theirs", "the shown step did not come back");
  });
  await testCase("redo: another client undid the own step", async (check) => {
    await ownMove();
    await call("/undo", { actor });
    await wait(`!document.querySelector("#redo").disabled`, "a step to redo");
    await quiet();
    await step("redo");
    await question();
    check((await facts()).by === "You", `the question says ${JSON.stringify(await facts())}`);
    await answerYes();
    check(await xOf("b") === 301, "the own step did not come back");
  });
  await testCase("undo: the project opened with a step of an agent", async (check) => {
    await edit({ op: "rename", id: id.a, name: "Theirs" });
    await quiet();
    await page.reload();
    await wait(`document.querySelector('.layer-hitbox[data-id="${id.a}"]') && !document.querySelector("#undo").disabled`, "the project again");
    await run(PREPARE);
    await quiet();
    await step();
    check(await named("a") === "Theirs", "it undid the step of an agent without a question");
    await question();
    await answerNo();
  });
  await testCase("redo: a person alone, two steps, directly after a reload", async (check) => {
    await select("b");
    await press("ArrowRight");
    await press("ArrowRight");
    await quiet();
    await page.click("#undo");
    await page.click("#undo");
    await quiet();
    await page.reload();
    await wait(`document.querySelector('.layer-hitbox[data-id="${id.a}"]') && !document.querySelector("#redo").disabled`, "the project again");
    await run(PREPARE);
    await quiet();
    for (const x of [301, 302]) {
      await step("redo");
      check(!await asks() && await xOf("b") === x, `${await asks() ? "a question for a person alone, " : ""}b is at ${await xOf("b")}`);
      if (await asks()) await answerNo();
    }
  });
  await testCase("undo: a person alone, the answer was lost, then many edits in another project", async (check) => {
    await run("gate.hold = true;");
    await moveB();
    await release("lose", false);
    await quiet();
    const other = await call("/document", undefined, "other");
    for (let count = 0; count < 260; count++) {
      const response = await fetch(`${server.base}/api/projects/other/operations`, { method: "POST", headers: { "content-type": "application/json", "x-assemblash-request": `other-${count}` },
        body: JSON.stringify({ actor, operation: { op: "updateCanvas", width: other.canvas.width } }) });
      assert.ok(response.ok, await response.text());
    }
    check(await xOf("b") === 301, "the edit is not saved");
    await step();
    check(!await asks() && await xOf("b") === 300, `${await asks() ? "a question for a person alone, " : ""}b is at ${await xOf("b")}`);
    if (await asks()) await answerNo();
  });
  await testCase("undo: a person alone, the answer was lost, then 101 edits that never arrived", async (check) => {
    await run("gate.hold = true;");
    await moveB();
    await release("lose", false);
    await quiet();
    check(await xOf("b") === 301, "the edit is not saved");
    await run("gate.offline = true;");
    // The server looks for 100 ids at one time. The lost one is older.
    for (let count = 0; count < 101; count++) { await press("ArrowRight"); await quiet(); }
    await run("gate.offline = false;");
    check(await xOf("b") === 301, "an edit arrived");
    await step();
    check(!await asks() && await xOf("b") === 300, `${await asks() ? "a question for a person alone, " : ""}b is at ${await xOf("b")}`);
    if (await asks()) await answerNo();
  });
  // The browser itself can send a write again when the connection breaks. The
  // page does not hear of it.
  const cutOne = (route) => {
    const cut = { seen: 0 };
    front.cut = ({ method, url }) => method === "POST" && route.test(url) && ++cut.seen === 1;
    return cut;
  };
  for (const [what, route, does, ready, there, back] of [
    ["an edit", /\/operation(s|-batches)\b/, () => moveB(), () => {}, 303, 302],
    ["an undo", /\/undo$/, () => page.click("#undo"), () => {}, 301, 300],
    ["a redo", /\/redo$/, () => page.click("#redo"), () => step(), 302, 301],
  ]) await testCase(`undo: a person alone, the connection breaks after the server did ${what}`, async (check) => {
    await ownMove();
    await ownMove();
    await ready();
    const cut = cutOne(route);
    await does();
    await quiet();
    check(cut.seen > 0 && await xOf("b") === there, `b is at ${await xOf("b")} after the cut (${cut.seen}), wanted ${there}`);
    front.cut = null;
    await step();
    check(!await asks() && await xOf("b") === back, `${await asks() ? "a question for a person alone, " : ""}b is at ${await xOf("b")}, wanted ${back}`);
    if (await asks()) await answerNo();
  });
  await testCase("a connection breaks: the later quick edits are saved too", async (check) => {
    await select("a");
    const cut = cutOne(/\/operation(s|-batches)\b/);
    for (const [field, value] of [["x", 33], ["width", 150], ["opacity", 0.5]]) {
      await run(`const input = document.querySelector("#transform-${field}"); type(input, "${value}"); enter(input);`);
      await pause(40);
    }
    await quiet();
    front.cut = null;
    const { transform: { x, width }, opacity } = layer(await read(), "a");
    check(cut.seen > 0 && x === 33 && width === 150 && opacity === 0.5, `a has ${x}, ${width}, ${opacity} (${cut.seen})`);
  });
  await testCase("a connection breaks after an upload: the file is there one time, with its layer", async (check) => {
    const files = (await read()).assets.length;
    const cut = cutOne(/\/assets\?/);
    await run(`document.querySelector("#stage-viewport").dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, clientX: 1, clientY: 1, dataTransfer: ${file} }));`);
    for (let tries = 0; tries < 60 && !(await read()).layers.some((one) => one.type === "image"); tries++) await pause(50);
    await quiet();
    front.cut = null;
    const doc = await read();
    check(cut.seen > 1, "the browser did not send the file again");
    check(doc.assets.length === files + 1 && doc.layers.some((one) => one.type === "image"), `${doc.assets.length - files} files, the layer is ${doc.layers.some((one) => one.type === "image")}: ${JSON.stringify(await spoken())}`);
  });
  await testCase("undo: a person alone, quick and with a slow server", async (check) => {
    for (const key of ["ArrowRight", "ArrowDown", "ArrowRight"]) { await select("b"); await press(key); await quiet(); }
    const after = layer(await read(), "b").transform;
    await run("gate.hold = true;");
    for (let times = 0; times < 3; times += 1) await page.click("#undo");
    for (let times = 0; times < 3; times += 1) { await pause(120); await release("pass", times < 2); }
    await quiet();
    const back = layer(await read(), "b").transform;
    check(back.x === 300 && back.y === 200, `the layer is at ${back.x}, ${back.y}`);
    check(!await asks(), "a question for a person alone");
    await run("gate.hold = true;");
    for (let times = 0; times < 3; times += 1) await page.click("#redo");
    for (let times = 0; times < 3; times += 1) { await pause(120); await release("pass", times < 2); }
    await quiet();
    check(JSON.stringify(layer(await read(), "b").transform) === JSON.stringify(after) && !await asks() && (await spoken()).length === 0, "the redo is not complete");
    // Undo and redo go on over a page change of the person.
    await page.click("#page-add");
    await quiet();
    await step();
    await step();
    check((await pagesOf()).length === 2 && await xOf("b") === 301 && !await asks(), "a question after an own page");
  });
  for (const what of ["edit", "undo"]) await testCase(`undo: a person alone, the answer of the ${what} was lost`, async (check) => {
    await ownMove();
    await run("gate.hold = true;");
    if (what === "edit") { await select("b"); await press("ArrowRight"); } else await page.click("#undo");
    await release("lose", false);
    await quiet();
    check(await xOf("b") === (what === "edit" ? 302 : 300), "the lost request was not made");
    await step(what === "edit" ? "undo" : "redo");
    check(await xOf("b") === 301 && !await asks(), "a question for a person alone");
  });
  await testCase("undo: directly after an edit that is refused", async (check) => {
    await ownMove();
    await select("a");
    await run(`gate.hold = true; const input = document.querySelector("#transform-opacity"); type(input, "0.5"); enter(input);`);
    await page.click("#undo");
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await release("pass", false);
    await quiet();
    check(await named("c") === "Theirs" && await xOf("b") === 301 && !await asks(), "the undo was for another step");
    check((await spoken()).length > 0, "no message for the edit");
  });
  await testCase("undo: more presses while the question comes do nothing", async (check) => {
    await ownMove();
    await edit({ op: "rename", id: id.a, name: "Theirs" });
    await run("gate.hold = true;");
    for (let times = 0; times < 3; times += 1) await page.click("#undo");
    await run(`gate.hold = false; for (const go of gate.held.splice(0)) go("pass");`);
    await quiet();
    await question();
    await page.click("#undo");
    await quiet();
    check(await named("a") === "Theirs" && await xOf("b") === 301, "a press from before the question undid something");
    // The second click of a double click is not an answer.
    const yes = await spot("#step-question [data-step-confirm]");
    await mouse("mouseMoved", yes);
    await mouse("mousePressed", yes, 2);
    await mouse("mouseReleased", yes, 2);
    await quiet();
    check(await named("a") === "Theirs" && await asks(), "a double click answered the question");
    await mouse("mousePressed", yes);
    await mouse("mouseReleased", yes);
    await quiet();
    check(await named("a") === "a" && !await asks(), "a click did not answer the question");
  });

  // Remove page compares the content of the page with what the menu showed.
  const openPageMenu = async () => {
    await run(`document.querySelector('[aria-label="More page options"]').click();`);
    await wait(`[...document.querySelectorAll("[role=menuitem]")].some((one) => one.textContent.trim() === "Remove page")`, "the page menu");
  };
  const chooseInMenu = (label) => run(`[...document.querySelectorAll("[role=menuitem]")].find((one) => one.textContent.trim() === ${JSON.stringify(label)}).click();`);
  for (const late of [false, true]) await testCase(`remove a page: another client changed its content ${late ? "before the request arrives" : "after the menu opened"}`, async (check) => {
    const pages = await pagesOf();
    await openPageMenu();
    if (late) await run("gate.hold = true;"); else { await edit({ op: "update", id: id.t, text: "Theirs" }); await pause(400); }
    await chooseInMenu("Remove page");
    if (late) { await wait("gate.held.length", "the removal"); await edit({ op: "update", id: id.t, text: "Theirs" }); await release("pass", false); }
    await quiet();
    check((await pagesOf()).join() === pages.join(), "it removed work that the person did not see");
    check((await spoken()).length > 0, "no message");
  });
  await testCase("remove a page: an editor before 1.17.7", async (check) => {
    const pages = await pagesOf();
    await run(`const gated = window.fetch; window.fetch = async (path, init) => {
      if (!String(path).endsWith("/api/version")) return gated(path, init);
      window.fetch = gated;
      return Response.json({ ...await (await gated(path, init)).json(), version: "1.17.6" });
    };`);
    await openPageMenu();
    await chooseInMenu("Remove page");
    await quiet();
    check((await pagesOf()).join() === pages.join(), "it sent a check that the editor ignores");
    check(/editor that runs is older/.test(await status()), `the message is ${await status()}`);
  });

  // The number of the version comes again after an undo and a new edit.
  const again = (path) => run(`const gated = window.fetch; window.fetch = async (to, init) => {
    if (init?.method !== "POST" && init?.method !== "PUT" || !String(to).includes(${JSON.stringify(path)})) return gated(to, init);
    window.fetch = gated;
    const send = (at, body) => fetch("/api/projects/deck/" + at, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    await send("undo", { actor: { kind: "agent" } });
    await send("operations", { actor: { kind: "agent" }, pageId: "${root}", operation: { op: "rename", id: "${id.a}", name: "Theirs" } });
    return gated(to, init);
  };`);
  for (const [name, path] of [["a new QR code", "/generated-layers"], ["a new image", "/assets"], ["a background image", "/assets"]]) {
    await testCase(`the same version, another page state: ${name}`, async (check) => {
      const { version } = await edit({ op: "rename", id: id.a, name: "Before" });
      await wait(`document.querySelector('.layer[data-id="${id.a}"]').textContent.includes("Before")`, "the edit before");
      await quiet();
      await again(path);
      await EDITS[name][0]();
      await pause(200);
      await quiet();
      const after = await read();
      check(after.version === version && await named("a") === "Theirs", "it was saved on a state that nobody saw");
      check((await spoken()).length > 0 || /not saved/.test(await page.evaluate(`document.querySelector("#generated-error")?.textContent ?? ""`)), "no message");
    });
  }

  // A press on the toolbar and on the Properties panel.
  const toolbar = (text) => page.evaluate(`(() => { const box = [...document.querySelectorAll("#inspector button")].find((one) => (one.getAttribute("aria-label") ?? one.textContent).includes(${JSON.stringify(text)})).getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
  await testCase("toolbar, an own edit is saved during a press on Duplicate", async (check) => {
    await run("gate.hold = true;");
    await moveB();
    const point = await toolbar("Duplicate");
    await mouse("mouseMoved", point);
    await mouse("mousePressed", point);
    await release("pass", false);
    await pause(400);
    await mouse("mouseReleased", point);
    await quiet();
    check((await read()).layers.length === 5 && (await spoken()).length === 0, "the press had no effect");
    // The toolbar follows the page again.
    await ownMove();
    check(await xOf("b") === 302 && await page.evaluate(`document.querySelector("#transform-x").value`) === "302", "the panel stayed as it was at the press");
  });
  for (const [panel, label] of [["#inspector", "Duplicate"], ["#advanced-inspector", "None"]]) await testCase(`${label} of ${panel}, an own edit is saved during a press on Space`, async (check) => {
    await page.click("#properties-tab");
    await run("gate.hold = true;");
    await moveB();
    const before = content(await read());
    await mouse("mouseMoved", { x: 700, y: 10 });
    await run(`[...document.querySelectorAll("${panel} button")].find((one) => (one.getAttribute("aria-label") ?? one.textContent).includes("${label}")).focus();`);
    await rawKey("keyDown", " ", "Space");
    await release("pass", false);
    await pause(400);
    await rawKey("keyUp", " ", "Space");
    await quiet();
    const after = await read();
    check(content(after) !== before && await xOf("b") === 301 && (await spoken()).length === 0, "the move was not saved");
    check(label === "None" ? layer(after, "b").fill == null : after.layers.length === 5, "the press had no effect");
  });
  // Fields one after another: the save of the first one arrives while the
  // person types in the next one.
  const keys = async (text, wait = 0) => { for (const key of text) { await page.send("Input.dispatchKeyEvent", { type: "keyDown", key, text: key, windowsVirtualKeyCode: /\w/.test(key) ? key.toUpperCase().charCodeAt(0) : 0 }); await page.send("Input.dispatchKeyEvent", { type: "keyUp", key, windowsVirtualKeyCode: /\w/.test(key) ? key.toUpperCase().charCodeAt(0) : 0 }); if (wait) await pause(wait); } };
  const special = async (key, code, extra = {}) => { await page.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key, code: key, windowsVirtualKeyCode: code, ...extra }); await page.send("Input.dispatchKeyEvent", { type: "keyUp", key, code: key, windowsVirtualKeyCode: code }); };
  const tab = () => special("Tab", 9);
  const into = (selector) => run(`const field = document.querySelector("${selector}"); field.focus(); field.select();`);
  const focused = () => page.evaluate(`document.activeElement.id`);
  const boxOf = async () => { const { x, y, width, height } = layer(await read(), "b").transform; return [x, y, width, height]; };
  const PAIRS = [["#transform-x", "transform-y", [0, 1]], ["#transform-width", "transform-height", [2, 3]], ["#transform-x", "transform-height", [0, 3], 2],
    ["#position-x", "position-y", [0, 1]], ["#position-width", "position-height", [2, 3]]];
  for (const [first, second, [one, two], tabs = 1] of PAIRS) for (const when of ["during the typing", "after the typing", "before the typing"]) {
    await testCase(`${first} then ${second}, the save arrives ${when}`, async (check) => {
      await select("b");
    await page.click("#properties-tab");
      if (first.startsWith("#position")) { await page.click(".position-button"); await wait(`document.querySelector("${first}")?.getClientRects().length`, "the position panel"); }
      const start = await boxOf();
      await into(first);
      await run("gate.hold = true;");
      await keys("250");
      for (let i = 0; i < tabs; i++) await tab();
      if (tabs > 1) await into(`#${second}`);
      if (when === "before the typing") { await release("pass", false); await pause(400); }
      await keys("1");
      if (when === "during the typing") { await release("pass", false); await pause(400); }
      await keys("75", 40);
      const at = await focused();
      await tab();
      if (when === "after the typing") await release("pass", false);
      await quiet();
      const want = [...start];
      want[one] = 250; want[two] = 175;
      const got = await boxOf();
      check(got.join() === want.join() && at === second && (await spoken()).length === 0, `${got} and not ${want}, the keyboard was in ${at}`);
    });
  }
  for (const [key, code] of [["Backspace", 8], ["Delete", 46]]) await testCase(`a save arrives, then ${key} in the next field`, async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await into("#transform-x");
    await keys("250");
    await tab();
    await quiet();
    await pause(300);
    await special(key, code);
    await quiet();
    const now = await read();
    check(now.layers.length === 4 && at(now, "b") !== -1 && await focused() === "transform-y", "the layer was deleted, or the field has not the keyboard");
    await keys("175");
    await special("Enter", 13);
    await quiet();
    check((await boxOf()).slice(0, 2).join() === "250,175", `the layer is at ${await boxOf()}`);
    // The caret stays at its place after the save of the same field.
    await keys("2");
    await special("Enter", 13);
    await quiet();
    check((await boxOf())[1] === 1752, `the second value is ${(await boxOf())[1]}`);
  });
  for (const [name, code] of [["Enter", 13], ["Tab", 9]]) await testCase(`Ctrl+Z after a value and ${name}`, async (check) => {
    await select("b");
    await page.click("#properties-tab");
    const start = await boxOf();
    await into("#transform-x");
    await keys("250");
    await special(name, code);
    await quiet();
    await pause(300);
    check((await boxOf())[0] === 250, "the value was not saved");
    await special("z", 90, { code: "KeyZ", modifiers: 2 });
    await quiet();
    check((await boxOf()).join() === start.join() && !await asks(), `the layer is at ${await boxOf()}`);
    await special("Escape", 27);
    await special("ArrowRight", 39);
    await quiet();
    check((await boxOf())[0] === start[0] + 1, "after Escape, an arrow key does not move the layer");
  });
  for (const [first, then, want] of [["12.", "5", 12.5], ["-", "20", -20], ["1", "75", 175]]) await testCase(`a save arrives after "${first}", then "${then}"`, async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await into("#transform-x");
    await run("gate.hold = true;");
    await keys("250");
    await tab();
    await keys(first);
    await release("pass", false);
    await pause(500);
    await keys(then);
    await special("Enter", 13);
    await quiet();
    const steps = (await call("/history")).position;
    check((await boxOf()).slice(0, 2).join() === `250,${want}` && (await spoken()).length === 0, `the layer is at ${await boxOf()}`);
    check(steps === undefined || steps >= 2, "no steps");
  });
  await testCase("the caret stays in the middle of a number while a save arrives", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await into("#transform-x");
    await run("gate.hold = true;");
    await keys("250");
    await tab();
    await keys("134");
    await special("ArrowLeft", 37);
    await release("pass", false);
    await pause(500);
    await keys("9");
    await special("Enter", 13);
    await quiet();
    check((await boxOf()).slice(0, 2).join() === "250,1394", `the layer is at ${await boxOf()}`);
  });
  for (const [field, part, values] of [["#shape-stroke-width", (one) => one.stroke.width, ["3", "5", "11", "5"]], ["#transform-opacity", (one) => one.opacity ?? 1, ["0.3", "0.5", "0.9", "0.5"]]]) for (const each of [0, 60]) await testCase(`${field}, back to an earlier value, a key each ${each} ms`, async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await edit({ op: "update", id: id.b, stroke: { color: "#112233", width: 4 } });
    // The page must show this change of another client before the typing starts.
    await wait(`document.querySelector("#shape-stroke-width")?.value === "4" && document.querySelector("${field}")`, "the field");
    await run("gate.slow = 120;");
    for (const value of values) {
      await into(field);
      await keys(value, each);
      await special("Enter", 13);
      await pause(each);
    }
    await quiet();
    await pause(600);
    await quiet();
    check(part(layer(await read(), "b")) === Number(values.at(-1)) && (await spoken()).length === 0, `the value is ${part(layer(await read(), "b"))}`);
  });
  // The page shows a value that a waiting edit will replace. The person gives
  // this value again, so it is the last word, also when the text is the same.
  // It comes as one input, as with a paste: key by key, a longer text is
  // another one for a moment.
  const put = (value) => page.send("Input.insertText", { text: value });
  const colourOf = (value) => String(value).toLowerCase().slice(0, 7);
  const panel = async (selector) => { await select("b"); await page.click("#properties-tab"); await wait(`document.querySelector("${selector}")`, "the field"); };
  const enterKey = () => special("Enter", 13);
  /** How the person gives a value, the last key, the stored value, and two values. `each` runs before each value. */
  const AGAIN = {
    "a number of the panel": { open: () => panel("#shape-corner-radius"), each: () => into("#shape-corner-radius"), stored: (doc) => layer(doc, "b").cornerRadius ?? layer(doc, "b").shape.cornerRadius, values: ["5", "11"] },
    "a place of the panel": { open: () => panel("#transform-x"), each: () => into("#transform-x"), stored: (doc) => layer(doc, "b").transform.x, values: ["250", "270"] },
    "a place in the toolbar": { open: async () => { await select("b"); await page.click(".position-button"); await wait(`document.querySelector("#position-x")?.getClientRects().length`, "the position panel"); }, each: () => into("#position-x"), stored: (doc) => layer(doc, "b").transform.x, values: ["250", "270"] },
    "a dash pattern": { open: async () => { await edit({ op: "update", id: id.b, stroke: { color: "#112233", width: 4 } }); await panel("#shape-dash"); }, each: () => into("#shape-dash"), stored: (doc) => layer(doc, "b").stroke.dashArray?.join(), values: ["5", "11"] },
    "a path of the panel": { open: () => panel("#shape-path-d"), each: () => into("#shape-path-d"), done: () => special("Enter", 13, { modifiers: 2 }), stored: (doc) => layer(doc, "b").shape.d, values: ["M0 0 L9 9 L0 9 Z", "M0 0 L7 7 L0 7 Z"] },
    "a colour of the panel": { open: () => panel("[data-paint-solid=shape-fill]"), each: () => into("[data-paint-solid=shape-fill]"), stored: (doc) => colourOf(layer(doc, "b").fill), values: ["#00ff00", "#0000ff"] },
    "a colour of the toolbar": { open: async () => { await select("t"); await run(`document.querySelector("[data-paint-trigger=text-color]").click();`); await wait(`document.querySelector("[data-paint-popover] input[data-paint-solid]")?.getClientRects().length`, "the colour"); }, each: () => into("[data-paint-popover] input[data-paint-solid]"), stored: (doc) => colourOf(layer(doc, "t").color), values: ["#00ff00", "#0000ff"] },
    "the size of the page": { open: () => canvasField("#canvas-width"), each: () => into("#canvas-width"), done: () => page.click("#canvas-apply"), stored: (doc) => doc.canvas.width, values: ["810", "820"] },
    "a margin": { open: () => canvasField("#canvas-margins-top"), each: () => into("#canvas-margins-top"), done: () => page.click("#canvas-apply"), stored: (doc) => doc.canvas.margins?.top, values: ["10", "20"] },
    "the place of a guide": { open: async () => { await edit({ op: "updateCanvas", guides: [{ axis: "vertical", position: 100 }] }); await canvasField(".guide-position input"); }, each: () => into(".guide-position input"), stored: (doc) => doc.canvas.guides?.map((one) => one.position).join(), values: ["250", "270"] },
    "the name of a layer": { open: async () => { await select("b"); await page.click("#layers-tab"); }, each: nameField, stored: (doc) => layer(doc, "b").name, values: ["B", "C"] },
    "the text on the canvas": { open: () => select("t"), each: async () => { await openEditor(); await wait(`document.querySelector(".inline-text-editor")`, "the editor"); }, done: () => special("Enter", 13, { modifiers: 2 }), stored: (doc) => layer(doc, "t").text, values: ["B", "C"] },
  };
  for (const [name, { open, each, done = enterKey, stored, values: [first, second] }] of Object.entries(AGAIN)) {
    const give = async (value) => { await each(); await put(value); await done(); await quietFrames(); };
    const last = async (check) => {
      await run(`gate.hold = false; for (const go of gate.held.splice(0)) go("pass");`);
      await pause(300);
      await quiet();
      check(String(stored(await read())) === first, `the stored value is ${stored(await read())}, the person gave ${first} last`);
      check((await spoken()).length === 0, "a refusal without a reason");
    };
    await testCase(`the shown value again, behind a waiting one: ${name}`, async (check) => {
      await open();
      await give(first);
      await quiet();
      await run("gate.hold = true;");
      await give(second);
      await wait("gate.held.length", "the second value waits");
      await give(first);
      await last(check);
    });
    await testCase(`the shown value again, after a new drawing: ${name}`, async (check) => {
      await open();
      await run("gate.hold = true;");
      await give(first);
      await wait("gate.held.length", "the first value waits");
      await give(second);
      await release("pass", true);
      await wait("gate.held.length", "the second value waits");
      await quietFrames();
      await give(first);
      await last(check);
    });
  }
  // Each way to give a value to a field, for a value that the field shows already.
  const ctrlKey = async (key) => { for (const type of ["keyDown", "keyUp"]) await page.send("Input.dispatchKeyEvent", { type, key, code: `Key${key.toUpperCase()}`, windowsVirtualKeyCode: key.toUpperCase().charCodeAt(0), modifiers: 2, ...(type === "keyDown" ? { commands: [{ a: "selectAll", c: "copy", v: "paste", z: "undo" }[key]] } : {}) }); };
  const WAYS = {
    "one key": () => keys("5"),
    paste: async () => { await ctrlKey("c"); await ctrlKey("v"); },
    "Delete, then the key": async () => { await special("Delete", 46); await keys("5"); },
    "the arrow keys": async () => { await special("ArrowUp", 38); await special("ArrowDown", 40); },
    "another number, then Ctrl+Z": async () => { await keys("7"); await ctrlKey("z"); },
    composition: async () => { await page.send("Input.imeSetComposition", { text: "5", selectionStart: 1, selectionEnd: 1 }); await put("5"); },
    // The browser gives these events for a value that it fills in.
    autofill: (field) => run(`const field = document.querySelector("${field}"); type(field, "5"); field.dispatchEvent(new Event("change", { bubbles: true }));`),
  };
  for (const [way, act] of Object.entries(WAYS)) for (const saved of ["later", "during the input"]) await testCase(`the shown number again with ${way}, the save arrives ${saved}`, async (check) => {
    const field = "#shape-corner-radius";
    await panel(field);
    await run("gate.hold = true;");
    for (const value of ["5", "11"]) { await into(field); await put(value); await enterKey(); await quietFrames(); }
    await release("pass", true);
    await wait("gate.held.length", "the second value waits");
    await quietFrames();
    check(await page.evaluate(`document.querySelector("${field}").value`) === "5", "this case needs a field that shows 5");
    await into(field);
    await act(field);
    if (saved === "during the input") { await release("pass", false); await pause(400); }
    await quietFrames();
    const shown = await page.evaluate(`document.querySelector("${field}").value`);
    await enterKey();
    await run(`gate.hold = false; for (const go of gate.held.splice(0)) go("pass");`);
    await pause(300);
    await quiet();
    const corner = layer(await read(), "b").cornerRadius ?? layer(await read(), "b").shape.cornerRadius;
    check(shown === "5" && corner === 5, `the field showed ${shown}, the stored value is ${corner}`);
    check((await spoken()).length === 0, "a refusal without a reason");
  });
  await testCase("a name that the person only opens and leaves, while the new name is not saved", async (check) => {
    await select("b");
    await page.click("#layers-tab");
    await run("gate.hold = true;");
    await nameField();
    await put("New");
    await enterKey();
    await wait("gate.held.length", "the new name waits");
    // The field shows the old name, and the page gets the new one below it.
    await nameField();
    await run(`gate.hold = false; for (const go of gate.held.splice(0)) go("pass");`);
    await pause(400);
    await tab();
    await quietFrames();
    await quiet();
    check(layer(await read(), "b").name === "New", `the name is ${layer(await read(), "b").name}`);
    // A layer without a name shows its kind.
    const { created } = await edit({ op: "create", type: "shape", position: { at: "root" }, transform: { x: 10, y: 10, width: 40, height: 40 }, shape: { kind: "rect" }, fill: "#b5482f" });
    await wait(`document.querySelector('.layer[data-id="${created[0]}"] .name')`, "the layer without a name");
    await quiet();
    const { position } = await call("/history");
    await run(`document.querySelector('.layer[data-id="${created[0]}"] .name').dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true }));`);
    await wait(`document.querySelector(".layer-rename")`, "the name field");
    await quietFrames();
    await tab();
    await quietFrames();
    await quiet();
    const now = (await read()).layers.find((one) => one.id === created[0]).name;
    check((await call("/history")).position === position && now === undefined, `the layer without a name is now "${now}"`);
  });
  await testCase("Escape takes back the text of a field", async (check) => {
    const radius = (doc) => layer(doc, "b").cornerRadius ?? layer(doc, "b").shape.cornerRadius ?? 0;
    for (const [field, stored, typed] of [["#transform-x", (doc) => layer(doc, "b").transform.x, "52"], ["#shape-corner-radius", radius, "7"], ["#shape-path-d", (doc) => layer(doc, "b").shape.d ?? "", "M0 0 L9 9 L0 9 Z"]]) {
      await panel(field);
      const shows = () => page.evaluate(`document.querySelector("${field}").value`);
      const [before, old, { position }] = [stored(await read()), await shows(), await call("/history")];
      await into(field);
      await put(typed);
      await special("Escape", 27);
      check(await shows() === old, `${field} shows ${await shows()} after Escape, before ${old}`);
      check(await page.evaluate(`document.activeElement === document.querySelector("${field}")`), `${field}: Escape took the keyboard away`);
      await tab();
      await quietFrames();
      await quiet();
      check(stored(await read()) === before && (await call("/history")).position === position, `${field}: Escape, then Tab saved ${stored(await read())}`);
    }
    // New typing after Escape is an input, also the text of before.
    await panel("#transform-x");
    for (const [first, then] of [["52", "61"], ["61", "52"], ["70", "70"]]) {
      await into("#transform-x");
      await put(first);
      await special("Escape", 27);
      await into("#transform-x");
      await put(then);
      await enterKey();
      await quietFrames();
      await quiet();
      check(layer(await read(), "b").transform.x === Number(then), `${first}, Escape, ${then}: X is ${layer(await read(), "b").transform.x}`);
    }
    // After a value that waits, Escape goes back to this value.
    await run("gate.hold = true;");
    await into("#transform-x"); await put("80"); await enterKey();
    await wait("gate.held.length", "the value waits");
    await into("#transform-x"); await put("90"); await special("Escape", 27); await tab();
    await run(`gate.hold = false; for (const go of gate.held.splice(0)) go("pass");`);
    await pause(300);
    await quiet();
    check(layer(await read(), "b").transform.x === 80, `80 waits, 90 and Escape: X is ${layer(await read(), "b").transform.x}`);
  });
  await testCase("a field that the person only opens and leaves makes no step", async (check) => {
    const each = [["#shape-corner-radius", () => panel("#shape-corner-radius")], ["[data-paint-solid=shape-fill]", () => panel("[data-paint-solid=shape-fill]")]];
    const same = async (what, act) => {
      const { position } = await call("/history");
      await act();
      await quietFrames();
      await quiet();
      check((await call("/history")).position === position, `${what}: a step without a change`);
    };
    for (const [field, open] of each) {
      await open();
      for (const [how, leave] of [["Enter", enterKey], ["Escape", () => special("Escape", 27)], ["Tab", tab]]) await same(`${field} with ${how}`, async () => { await open(); await into(field); await leave(); });
      const value = await page.evaluate(`document.querySelector("${field}").value`);
      await same(`${field} with its own value`, async () => { await into(field); await put(value); await enterKey(); });
    }
    await select("b");
    await page.click("#layers-tab");
    for (const [how, leave] of [["Enter", enterKey], ["Escape", () => special("Escape", 27)]]) await same(`the name with ${how}`, async () => { await nameField(); await leave(); });
    await same("the name again", async () => { await nameField(); await put("b"); await enterKey(); });
    await select("t");
    for (const [how, keysOf] of [["Ctrl+Enter", {}], ["the same text", { text: "Start" }]]) await same(`the text on the canvas with ${how}`, async () => {
      await openEditor();
      await wait(`document.querySelector(".inline-text-editor")`, "the editor");
      if (keysOf.text) await put(keysOf.text);
      await special("Enter", 13, { modifiers: 2 });
    });
    await canvasField("#canvas-width");
    await same("the size of the page", async () => { await into("#canvas-width"); await put("800"); check(await page.evaluate(`document.querySelector("#canvas-apply").disabled`), "Apply is on for the size that the page has"); });
  });
  // A refused value was not sent. The person can type the same one again.
  await testCase("a number that another client's change stopped, and the same number again", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await into("#transform-x");
    await run("gate.hold = true;");
    await keys("250");
    await edit({ op: "update", id: id.b, fill: "#00aa00" });
    await special("Enter", 13);
    await release("pass", false);
    await wait(`gate.said.length`, "the message");
    await quiet();
    check(layer(await read(), "b").transform.x === 300, "the first try was saved");
    await into("#transform-x");
    await keys("250");
    await special("Enter", 13);
    await quiet();
    check(layer(await read(), "b").transform.x === 250, `x is ${layer(await read(), "b").transform.x}`);
  });
  await testCase("a number that the server refuses, two times", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    for (const time of [1, 2]) {
      await run("gate.hold = true;");
      await into("#transform-opacity");
      await keys("5");
      await special("Enter", 13);
      // Waits for the request. The message of the second try is the same text.
      await release("pass", false);
      await quiet();
      check((await page.evaluate(`document.querySelector("#status").textContent`)).includes("opacity"), `no message, try ${time}`);
    }
    await into("#transform-opacity");
    await keys("0.5");
    await special("Enter", 13);
    await quiet();
    check(layer(await read(), "b").opacity === 0.5, "the good number was not saved");
  });
  // A field sends only what the person typed, and the edit compares with the page.
  for (const field of ["#transform-x", "#transform-opacity", "#shape-stroke-width", "[data-paint-solid=shape-fill]"]) await testCase(`${field}: the same text again, and a field without typing, make no step`, async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector("${field}")`, "the field");
    const value = await page.evaluate(`document.querySelector("${field}").value`);
    if (field === "#transform-opacity") await edit({ op: "update", id: id.b, opacity: 1 });
    if (field === "#shape-stroke-width") await edit({ op: "update", id: id.b, stroke: { color: "#112233", width: Number(value) } });
    await quiet();
    await pause(300);
    const { position } = await call("/history");
    await into(field);
    await special("Enter", 13);
    await tab();
    await into(field);
    await keys(value);
    await special("Enter", 13);
    await quiet();
    check((await call("/history")).position === position && (await spoken()).length === 0, "a step without a change");
  });
  await testCase("Enter in a field low in the panel: the panel does not move", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await edit({ op: "update", id: id.b, stroke: { color: "#112233", width: 4 }, effects: [{ type: "brightness", amount: 1 }] });
    const last = `[...document.querySelectorAll(".effect-row input[data-field]")].at(-1)`;
    await wait(`document.querySelector("#shape-stroke-width")?.value === "4" && ${last}`, "the fields");
    await run(`const section = ${last}.closest(".dock-section").querySelector(".dock-section-control"); if (section.getAttribute("aria-expanded") !== "true") section.click();`);
    await pause(400);
    await run(`window.panelOf = (field) => { for (let at = field.parentElement; at; at = at.parentElement) if (at.scrollHeight > at.clientHeight + 40 && getComputedStyle(at).overflowY !== "visible") return at; };`);
    for (const field of [`document.querySelector("#shape-stroke-width")`, last]) {
      await run(`const field = ${field}; field.scrollIntoView({ block: "end" }); window.panel = panelOf(field); panel.scrollTop -= 30; window.top0 = panel.scrollTop; field.focus({ preventScroll: true }); field.select();`);
      if (field === last) check(await page.evaluate("top0 > 0"), "the panel is not long enough for this test");
      await keys("7");
      await run("panel.scrollTop = top0;");
      await special("Enter", 13);
      await quiet();
      await pause(300);
      check(await page.evaluate("Math.abs(panel.scrollTop - top0) < 2"), `the panel moved from ${await page.evaluate("top0")} to ${await page.evaluate("panel.scrollTop")}`);
    }
  });
  await testCase("Ctrl+Z after Enter in the size of the page: no step is undone", async (check) => {
    await select("b");
    await press("ArrowRight");
    await quiet();
    await canvasField("#canvas-width");
    const before = JSON.stringify(await read());
    await into("#canvas-width");
    await keys("900");
    await special("Enter", 13);
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "z", code: "KeyZ", windowsVirtualKeyCode: 90, modifiers: 2 });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "z", code: "KeyZ", windowsVirtualKeyCode: 90, modifiers: 2 });
    await quiet();
    check(JSON.stringify(await read()) === before, "a step was undone");
  });
  await testCase("a dash pattern that is not correct, with Enter: the message shows", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector("#shape-dash")`, "the field");
    await into("#shape-dash");
    await keys("8 4x");
    await special("Enter", 13);
    await pause(200);
    check(await page.evaluate(`Boolean(document.querySelector(".shape-dash-row [role=alert], .shape-dash-row .control-error, .shape-dash-row .shape-error"))`) , await page.evaluate(`document.querySelector(".shape-dash-row").outerHTML.slice(-300)`));
  });
  await testCase("a dash pattern, Tab, and the save arrives: the list keeps the keyboard, and Delete removes no layer", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector("#shape-dash")`, "the field");
    await into("#shape-dash");
    await run("gate.hold = true;");
    await keys("5,5");
    await tab();
    const list = await page.evaluate("document.activeElement.tagName + document.activeElement.id");
    await release("pass", false);
    await quiet();
    check(list.startsWith("SELECT") && await page.evaluate("document.activeElement.tagName + document.activeElement.id") === list, `the keyboard is in ${await page.evaluate("document.activeElement.tagName + document.activeElement.id")}, not in ${list}`);
    await special("Delete", 46);
    await quiet();
    check(at(await read(), "b") !== -1, "the layer is gone");
  });
  await testCase("the button for a new effect, two times before the first is saved", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector(".effect-add")`, "the button");
    await run("gate.hold = true;");
    for (const time of [1, 2]) { await run(`document.querySelector(".effect-add").click();`); await pause(50 * time); }
    await release("pass", false);
    await quiet();
    check(layer(await read(), "b").effects?.length === 2 && (await spoken()).length === 0, `${layer(await read(), "b").effects?.length} effects`);
  });
  // --- the keyboard in the panels ---
  // The controls come from the page and not from a list. A new control that
  // loses the keyboard when a panel is drawn again fails here.
  await run(`
    window.KEY_CONTROLS = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";
    window.panelControls = () => ["#inspector", "#advanced-inspector", "#position-fields", "[data-paint-popover]"].flatMap((root) => [...document.querySelectorAll(root)])
      .flatMap((root) => [...root.querySelectorAll(KEY_CONTROLS)])
      .filter((one, index, all) => all.indexOf(one) === index && one.getClientRects().length && !one.matches(":disabled") && one.tabIndex >= 0);
    window.kindOf = (one) => [one.tagName, one.type, one.getAttribute("aria-label"), one.id.replace(/\\d+|mantine-[^-]+/g, ""), one.type === "radio" ? one.value : ""].join(" ").trim();
    window.markOf = (one) => !one || one === document.body ? "nothing" : kindOf(one) + " " + panelControls().indexOf(one);
    window.hasText = (one) => (one.matches("textarea") || (one.matches("input") && !["checkbox", "radio", "range", "file", "color"].includes(one.type))) && !one.readOnly && one.getAttribute("aria-haspopup") !== "listbox";
  `);
  const openSections = () => run(`for (const one of document.querySelectorAll("#advanced-inspector .dock-section-control[aria-expanded=false]")) one.click();`);
  const PANEL_STATES = {
    "a shape": ["b", async () => {}],
    "a shape, the gradients as text": ["b", () => run(`for (const one of document.querySelectorAll("#advanced-inspector [data-paint-editor] input[type=radio][value=json]")) one.click();`)],
    "a shape with a stroke and effects": ["b", async () => {
      if (!layer(await read(), "b").effects?.length) await edit({ op: "update", id: id.b, stroke: { color: "#112233", width: 4, dashArray: [4, 2] }, effects: [{ type: "brightness", amount: 1 }, { type: "dropShadow", dx: 1, dy: 1, blur: 2, color: "#000000" }] });
      await wait(`document.querySelectorAll(".effect-row").length === 2`, "the effects");
      await openSections();
    }],
    "the position panel": ["b", async () => { if (!await page.evaluate(`Boolean(document.querySelector("#position-x")?.getClientRects().length)`)) await page.click(".position-button"); await wait(`document.querySelector("#position-x")?.getClientRects().length`, "the position panel"); }],
    "a text": ["t", async () => {}],
    "the colour of a text": ["t", async () => {
      if (!await page.evaluate(`Boolean(document.querySelector("[data-paint-popover]"))`)) await run(`document.querySelector("[data-paint-trigger=text-color]").click();`);
      await wait(`document.querySelector("[data-paint-popover] input")?.getClientRects().length`, "the colour");
    }],
    "the font of a text": ["t", async () => {
      await run(`document.querySelector("#inspector .toolbar-font input").focus();`);
      await quietFrames();
    }],
    "the colour of a text, as a gradient": ["t", async () => {
      if (!await page.evaluate(`Boolean(document.querySelector("[data-paint-popover]"))`)) await run(`document.querySelector("[data-paint-trigger=text-color]").click();`);
      await wait(`document.querySelector("[data-paint-popover] input")?.getClientRects().length`, "the colour");
      await run(`document.querySelector("[data-paint-popover] input[type=radio][value=json]").click();`);
      await wait(`document.querySelector("[data-paint-popover] textarea")`, "the text of the gradient");
    }],
    "styled text": ["t", async () => {
      await wait(`document.querySelector("#runs-edit, #runs-add")`, "the editor for styled text");
      await run(`document.querySelector("#runs-edit")?.click();`);
      await wait(`document.querySelector("#runs-add")`, "the button for a part");
      if (!await page.evaluate(`Boolean(document.querySelector("textarea[data-run-text]"))`)) await run(`document.querySelector("#runs-add").click();`);
      await wait(`document.querySelector("textarea[data-run-text]")`, "a part of the text");
      await openSections();
    }],
    "a slot": ["t", async () => {
      if (!(await read()).slots?.length) await edit({ op: "defineSlot", slot: { name: "title", layer: id.t, kind: "text" } });
      await wait(`document.querySelector(".slot-edit, .slot-edit-name")`, "the slot");
      await openSections();
      await run(`document.querySelector(".slot-edit")?.click();`);
      await wait(`document.querySelector(".slot-edit-name")`, "the form of the slot");
    }],
  };
  for (const [name, [target, open]] of Object.entries(PANEL_STATES)) for (const how of ["the keyboard only", "a typed character", "a change of another client"]) await testCase(`keyboard in the panels, ${name}, ${how}`, async (check) => {
    const show = async () => { await select(target); await page.click("#properties-tab"); await wait(`document.querySelector("#transform-x")`, "the panel"); };
    const enter = async () => { await show(); await open(); await openSections(); await pause(60); };
    await show();
    await openSections();
    await quietFrames();
    // The states "a shape" and "a text" have the controls that are always there.
    const usual = ["a shape", "a text"].includes(name) ? [] : await page.evaluate("panelControls().map(kindOf)");
    await enter();
    const all = await page.evaluate(`((usual) => panelControls().filter((one) => !usual.includes(kindOf(one)) || one === document.activeElement).map(markOf))(${JSON.stringify(usual)})`);
    check(all.length > 0, "no controls");
    let tried = 0;
    for (const mark of all) {
      if (how === "a typed character" && !await page.evaluate(`(() => { const one = panelControls().find((one) => markOf(one) === ${JSON.stringify(mark)}); return Boolean(one && hasText(one)); })()`)) continue;
      tried += 1;
      const foreign = how === "a change of another client";
      await run(`gate.hold = ${!foreign};`);
      if (!foreign) { await press("ArrowRight"); await wait("gate.held.length", "the move"); }
      const before = await page.evaluate(`(() => { const one = panelControls().find((one) => markOf(one) === ${JSON.stringify(mark)}); one?.focus(); if (one?.select && hasText(one)) one.select(); return markOf(document.activeElement); })()`);
      if (before !== mark) { check(false, `${mark}: it does not take the keyboard (${before})`); await run("gate.hold = false;"); if (!foreign) await release("pass", false); await quiet(); await enter(); continue; }
      if (how === "a typed character") await keys("7");
      if (foreign) { const { version } = await edit({ op: "move", id: id[target], dx: 1, dy: 0 }); await wait(`document.querySelector("#version").textContent === "${version}" || true`, "the change"); await pause(150); } else await release("pass", false);
      await quiet();
      await quietFrames();
      const after = await page.evaluate("markOf(document.activeElement)");
      if (after !== mark) check(false, `${mark}: the keyboard is in ${after}`);
      if (how === "a typed character" && after === mark) { const value = await page.evaluate("document.activeElement.value"); if (value !== "7") check(false, `${mark}: the text is ${JSON.stringify(value)}`); }
      await special("Backspace", 8);
      await special("Delete", 46);
      await quiet();
      if (at(await read(), target) === -1) { check(false, `${mark}: the layer is gone`); return; }
      await enter();
    }
    check(how === "a typed character" || tried === all.length, `${tried} of ${all.length} controls`);
    result.controls = (result.controls ?? 0) + tried;
  });
  // The second line: whatever the reason, a control that is gone keeps its keys.
  for (const key of [["Delete", 46], ["Backspace", 8], ["ArrowRight", 39], ["d", 68, { modifiers: 2 }]]) await testCase(`a field that is taken away: ${key[0]} does nothing until the person goes on`, async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector("#transform-x")`, "the field");
    await into("#transform-x");
    await run(`document.querySelector("#transform-x").closest(".field").remove();`);
    check(await page.evaluate("document.activeElement === document.body"), "the keyboard is not lost");
    const before = content(await read());
    await special(...key);
    await quiet();
    check(content(await read()) === before, "the layers changed");
    await clickOn("c");
    await special("Delete", 46);
    await quiet();
    check(at(await read(), "c") === -1 && at(await read(), "b") !== -1, "a press on a layer does not give the keys back");
  });
  await testCase("a field that is taken away: a second press in the field does not end the protection", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector("#transform-x")`, "the field");
    await run(`document.querySelector("#transform-x").scrollIntoView({ block: "center" });`);
    const point = await spot("#transform-x");
    for (let count = 0; count < 2; count++) { await mouse("mousePressed", point); await mouse("mouseReleased", point); }
    check(await focused() === "transform-x", "the press does not reach the field");
    await run(`document.querySelector("#transform-x").closest(".field").remove();`);
    await special("Backspace", 8);
    await quiet();
    check(at(await read(), "b") !== -1, "the layer is gone");
  });
  await testCase("a field that is taken away: a click without a press on a layer gives the keys back", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector("#transform-x")`, "the field");
    await into("#transform-x");
    await run(`document.querySelector("#transform-x").closest(".field").remove(); document.querySelector('.layer[data-id="${id.c}"]').click();`);
    await special("ArrowRight", 39);
    await quiet();
    check(await xOf("c") === 501 && await xOf("b") === 300, `c is at ${await xOf("c")}, b is at ${await xOf("b")}`);
  });
  await testCase("the text of a gradient: it stays after a save, and Apply saves it", async (check) => {
    const gradient = { kind: "linear", angle: 90, stops: [{ offset: 0, color: "#ff0000", alpha: 1 }, { offset: 1, color: "#0000ff", alpha: 1 }] };
    await select("b");
    await page.click("#properties-tab");
    const jsonOf = `document.querySelector("#advanced-inspector [data-paint-json=shape-fill]")`;
    await wait(`document.querySelector("#advanced-inspector [data-paint-editor=shape-fill]")`, "the colour");
    await run(`document.querySelector("#advanced-inspector [data-paint-editor=shape-fill] input[value=json]").click();`);
    await wait(jsonOf, "the text of the gradient");
    await run("gate.hold = true;");
    await press("ArrowRight");
    await run(`type(${jsonOf}, ${JSON.stringify(JSON.stringify(gradient))});`);
    await release("pass", false);
    await quiet();
    // The person leaves the text and changes another value.
    await into("#transform-y");
    await keys("55");
    await special("Enter", 13);
    await quiet();
    await tab();
    await quiet();
    check(await page.evaluate(`${jsonOf}?.value`) === JSON.stringify(gradient), "the text is gone");
    await run(`document.querySelector("#shape-fill-apply-json").click();`);
    await quiet();
    const now = layer(await read(), "b");
    check(now.fill?.kind === "linear" && now.transform.y === 55, `the fill is ${JSON.stringify(now.fill)} | ${await status()}`);
    check(!await page.evaluate(`Boolean(document.querySelector("#advanced-inspector [data-unapplied-paint]"))`), "the text still waits");
  });
  await testCase("the text of a gradient: an own edit does not drop it, without a delay", async (check) => {
    const text = '{"kind": "linear", "not ready';
    await select("b");
    await page.click("#properties-tab");
    const jsonOf = `document.querySelector("#advanced-inspector [data-paint-json=shape-fill]")`;
    await wait(`document.querySelector("#advanced-inspector [data-paint-editor=shape-fill]")`, "the colour");
    await run(`document.querySelector("#advanced-inspector [data-paint-editor=shape-fill] input[value=json]").click();`);
    await wait(jsonOf, "the text of the gradient");
    await run(`type(${jsonOf}, ${JSON.stringify(text)});`);
    await into("#transform-x");
    await keys("150");
    await special("Enter", 13);
    await quiet();
    await quietFrames();
    check(await xOf("b") === 150 && await page.evaluate(`${jsonOf}?.value`) === text, `the text is ${await page.evaluate(`${jsonOf}?.value`)}`);
    // Another selection ends it.
    await select("c");
    await select("b");
    check(!await page.evaluate(`Boolean(${jsonOf})`), "the text is still there after another selection");
  });
  // An arrow key in a number field reports a change each time and sends nothing.
  for (const [first, second, places] of [["#transform-x", "transform-y", ["x", "y"]], ["#transform-x", "transform-height", ["x", "height"]]]) await testCase(`arrow keys in ${second}, the save of ${first} arrives`, async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector("${first}")`, "the field");
    const start = layer(await read(), "b").transform[places[1]];
    await run("gate.hold = true;");
    await into(first);
    await keys("150");
    await special("Enter", 13);
    await wait("gate.held.length", "the first edit");
    await into(`#${second}`);
    for (let count = 0; count < 3; count++) await special("ArrowUp", 38);
    await release("pass", false);
    await quiet();
    check(await page.evaluate("document.activeElement.value") === String(start + 3), `the field shows ${await page.evaluate("document.activeElement.value")}`);
    await tab();
    await quiet();
    const now = layer(await read(), "b").transform;
    check(now[places[0]] === 150 && now[places[1]] === start + 3, `${places.map((one) => now[one])}`);
  });
  await testCase("arrow keys in a field, then Ctrl+Z: no older edit is undone", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await wait(`document.querySelector("#transform-x")`, "the field");
    const start = layer(await read(), "b").transform.y;
    await into("#transform-x");
    await keys("150");
    await special("Enter", 13);
    await quiet();
    await into("#transform-y");
    await special("ArrowUp", 38);
    await special("ArrowUp", 38);
    await special("z", 90, { modifiers: 2 });
    await quiet();
    check(await xOf("b") === 150, `X is ${await xOf("b")}`);
    const shows = Number(await page.evaluate(`document.querySelector("#transform-y").value`));
    await tab();
    await quiet();
    check(await xOf("b") === 150 && layer(await read(), "b").transform.y === shows && shows >= start, `Y is ${layer(await read(), "b").transform.y}, the field showed ${shows}`);
  });
  await testCase("the colour in the toolbar: Enter, then Backspace, without a delay", async (check) => {
    await select("t");
    await run(`document.querySelector("[data-paint-trigger=text-color]").click();`);
    await wait(`document.querySelector("[data-paint-popover] input[data-paint-solid]")?.getClientRects().length`, "the colour");
    await into("[data-paint-popover] input[data-paint-solid]");
    await keys("#ff0000");
    await special("Enter", 13);
    await quiet();
    await quietFrames();
    await special("Backspace", 8);
    await quiet();
    check(at(await read(), "t") !== -1, "the layer is gone");
    check(/^#ff0000(ff)?$/i.test(layer(await read(), "t").color), `the colour is ${layer(await read(), "t").color}`);
    check(await page.evaluate(`Boolean(document.activeElement.closest("[data-paint-popover]"))`), "the field lost the keyboard");
  });
  for (const [field, text] of [["[data-paint-popover] input[data-paint-solid]", "#00ff0"], ["#inspector .toolbar-font input", "Not"]]) await testCase(`${field}: the save of the font size arrives during the typing`, async (check) => {
    await select("t");
    await run("gate.hold = true;");
    await into("#toolbar-font-size");
    await keys("30");
    await special("Enter", 13);
    await wait("gate.held.length", "the first edit");
    if (field.includes("popover")) await run(`document.querySelector("[data-paint-trigger=text-color]").click();`);
    await wait(`document.querySelector(${JSON.stringify(field)})?.getClientRects().length`, "the field");
    await into(field);
    await keys(text);
    await release("pass", false);
    await quiet();
    await quietFrames();
    check(await page.evaluate("document.activeElement.value") === text, `the text is ${await page.evaluate("document.activeElement.value")}`);
    await special("Backspace", 8);
    await quiet();
    check(at(await read(), "t") !== -1, "the layer is gone");
    check(await page.evaluate("document.activeElement.value") === text.slice(0, -1), "Backspace is not for the field");
  });
  for (const inside of ["the end", "a selection"]) await testCase(`the colour in the toolbar: another client changes the page, the caret has ${inside}`, async (check) => {
    await select("t");
    await run(`document.querySelector("[data-paint-trigger=text-color]").click();`);
    await wait(`document.querySelector("[data-paint-popover] input[data-paint-solid]")?.getClientRects().length`, "the colour");
    await into("[data-paint-popover] input[data-paint-solid]");
    await keys("#ff0000");
    await special("Enter", 13);
    await quiet();
    const range = inside === "a selection" ? [1, 4] : [7, 7];
    await run(`document.activeElement.setSelectionRange(${range});`);
    const { version } = await edit({ op: "move", id: id.b, dx: 1, dy: 0 });
    await wait(`Number(document.querySelector("#version").textContent.replace(/\\D/g, "")) >= ${version}`, "the change of the other client");
    await quiet();
    await pause(400);
    const now = await page.evaluate(`(() => { const one = document.activeElement; return [Boolean(one.closest("[data-paint-popover]")), one.value, one.selectionStart, one.selectionEnd]; })()`);
    check(JSON.stringify(now) === JSON.stringify([true, "#ff0000", ...range]), JSON.stringify(now));
    await keys("7");
    check(await page.evaluate("document.activeElement.value") === (inside === "a selection" ? "#7000" : "#ff00007"), "the next key is not for the field");
    await special("Backspace", 8);
    check(at(await read(), "t") !== -1, "the layer is gone");
  });
  await testCase("the form of a slot: the text stays while another client changes the page", async (check) => {
    await edit({ op: "defineSlot", slot: { name: "title", layer: id.t, kind: "text" } });
    await select("t");
    await page.click("#properties-tab");
    await wait(`document.querySelector(".slot-edit")`, "the slot");
    await quiet();
    await openSections();
    await run(`document.querySelector(".slot-edit").click();`);
    await wait(`document.querySelector(".slot-edit-name")`, "the form");
    await into(".slot-edit-name");
    check(await page.evaluate(`document.activeElement.matches(".slot-edit-name")`), "the name does not take the keyboard");
    await keys("headline");
    await tab();
    await edit({ op: "move", id: id.b, dx: 1, dy: 0 });
    await pause(600);
    check(await page.evaluate(`document.querySelector(".slot-edit-name")?.value`) === "headline", `the name is ${await page.evaluate(`document.querySelector(".slot-edit-name")?.value`)}`);
    // The page follows again when the person leaves the form.
    await run(`document.querySelector("#canvas").focus();`);
    await wait(`!document.querySelector(".slot-edit-name")`, "the page follows");
  });
  for (const place of ["another project", "Home"]) await testCase(`undo: the person goes to ${place} before the question`, async (check) => {
    // An own step first, so the page asks the server to take a step.
    await ownMove();
    await edit({ op: "rename", id: id.a, name: "Theirs" });
    const before = content(await read()), there = await elsewhere();
    await run("gate.hold = true;");
    await page.click("#undo");
    await wait("gate.held.length", "the undo");
    await run(place === "Home" ? `document.querySelector("#home-logo").click();` : `document.querySelector('[role=tab][data-tab-id="other"]').click();`);
    await release("pass", false);
    await wait(place === "Home" ? `!document.querySelector("#canvas-empty").hidden` : `document.querySelector('[role=tab][data-tab-id="other"][aria-selected=true]')`, place);
    await quietFrames();
    check(!await asks(), "the question is still open");
    if (await asks()) await answerYes();
    check(content(await read()) === before, "it changed a project that is not on the screen");
    check(await elsewhere() === there, "it changed the other project");
  });
  // An undo between two equal values: the second one is an edit too.
  await testCase("a number, an undo that waits, another field, and the number again", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await into("#transform-x");
    await keys("250");
    await special("Enter", 13);
    await quiet();
    await run("gate.slow = 150;");
    await press("z", ", ctrlKey: true");
    await into("#transform-y");
    await keys("77");
    await special("Enter", 13);
    await quiet();
    await into("#transform-x");
    await keys("250");
    await special("Enter", 13);
    await quiet();
    check((await boxOf()).slice(0, 2).join() === "250,77", `the layer is at ${await boxOf()}`);
  });
  await testCase("a colour and Enter: the picker does not cover the next field after the save", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await into("[data-paint-solid=shape-fill]");
    const { position } = await call("/history");
    await keys("#00aa00", 40);
    await special("Enter", 13);
    await quiet();
    check((await call("/history")).position === position + 1, "a colour that was not complete was saved");
    await pause(400);
    check(layer(await read(), "b").fill === "#00aa00", `the colour is ${layer(await read(), "b").fill}`);
    check(!await page.evaluate(`[...document.querySelectorAll(".mantine-ColorInput-dropdown, .mantine-ColorPicker-wrapper")].some((one) => one.getClientRects().length)`), "the picker is open");
    await special("Backspace", 8);
    await quiet();
    check((await read()).layers.length === 4, "the layer was deleted");
  });
  await testCase("another client changes the page while a field has the keyboard", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await into("#transform-y");
    await edit({ op: "update", id: id.t, text: "Theirs" });
    await pause(600);
    await special("Backspace", 8);
    await quiet();
    check((await read()).layers.length === 4 && await focused() === "transform-y", "the layer was deleted, or the field has not the keyboard");
  });
  await testCase("the save of one field is refused while the next one is typed", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    const start = await boxOf();
    await into("#transform-x");
    await run("gate.hold = true;");
    await keys("250");
    await tab();
    await keys("17");
    await edit({ op: "update", id: id.b, fill: "#00aa00" });
    await release("pass", false);
    await quiet();
    check((await boxOf()).join() === start.join() && (await spoken()).length > 0, `the layer is at ${await boxOf()}`);
    check((await read()).layers.length === 4, "a layer is gone");
  });
  await testCase("stroke width, then the dash pattern, before the first is saved", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await edit({ op: "update", id: id.b, stroke: { color: "#112233", width: 4 } });
    await wait(`document.querySelector("#shape-stroke-width")?.value === "4"`, "the stroke");
    await into("#shape-stroke-width");
    await run("gate.hold = true;");
    await keys("9");
    await special("Enter", 13);
    await into("#shape-dash");
    await keys("4, 2");
    await special("Enter", 13);
    await release("pass", false);
    await quiet();
    const { stroke } = layer(await read(), "b");
    check(stroke.width === 9 && JSON.stringify(stroke.dashArray) === "[4,2]" && stroke.color === "#112233" && (await spoken()).length === 0, `the stroke is ${JSON.stringify(stroke)}`);
  });
  await testCase("a value and then the first value again, before the first is saved", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await edit({ op: "update", id: id.b, stroke: { color: "#112233", width: 4, dashArray: [4, 2] } });
    await wait(`document.querySelector("#shape-stroke-width")?.value === "4"`, "the stroke");
    const opacity = await page.evaluate(`document.querySelector("#transform-opacity").value`);
    await run("gate.hold = true;");
    for (const [field, values] of [["#shape-stroke-width", ["9", "4"]], ["#transform-opacity", ["0.5", opacity]]]) for (const value of values) {
      await into(field);
      await keys(value);
      await special("Enter", 13);
    }
    await release("pass", false);
    await quiet();
    const { stroke, opacity: now } = layer(await read(), "b");
    check(stroke.width === 4 && JSON.stringify(stroke.dashArray) === "[4,2]" && (now ?? 1) === Number(opacity) && (await spoken()).length === 0, `the stroke is ${JSON.stringify(stroke)}, the opacity ${now}`);
  });
  await testCase("two effect fields and then the order, before the first is saved", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await edit({ op: "update", id: id.b, effects: [{ type: "brightness", amount: 1 }, { type: "contrast", amount: 1 }] });
    const fields = `[...document.querySelectorAll(".effect-row input[data-field]")]`;
    await wait(`${fields}.length === 2`, "the effects");
    await run(`const section = ${fields}[0].closest(".dock-section").querySelector(".dock-section-control"); if (section.getAttribute("aria-expanded") !== "true") section.click();`);
    await pause(400);
    await run("gate.hold = true;");
    await run(`const field = ${fields}[0]; field.focus(); field.select();`);
    await keys("1.5");
    await special("Enter", 13);
    await page.click(".effect-row:nth-of-type(2) .effect-up, .effect-row + .effect-row .effect-up");
    await release("pass", false);
    await quiet();
    const { effects } = layer(await read(), "b");
    check(effects.map((one) => `${one.type} ${one.amount}`).join() === "contrast 1,brightness 1.5" && (await spoken()).length === 0, `the effects are ${JSON.stringify(effects)}`);
  });
  await testCase("two effect fields before the first is saved", async (check) => {
    await select("b");
    await page.click("#properties-tab");
    await edit({ op: "update", id: id.b, effects: [{ type: "brightness", amount: 1 }, { type: "contrast", amount: 1 }] });
    const fields = `[...document.querySelectorAll(".effect-row input[data-field]")]`;
    await wait(`${fields}.length === 2`, "the effects");
    await run(`const section = ${fields}[0].closest(".dock-section").querySelector(".dock-section-control"); if (section.getAttribute("aria-expanded") !== "true") section.click();`);
    await pause(400);
    await run("gate.hold = true;");
    for (const [index, value] of ["1.5", "0.5"].entries()) {
      await run(`const field = ${fields}[${index}]; field.focus(); field.select();`);
      await keys(value);
      await special("Enter", 13);
    }
    await release("pass", false);
    await quiet();
    const { effects } = layer(await read(), "b");
    check(effects[0].amount === 1.5 && effects[1].amount === 0.5 && (await spoken()).length === 0, `the effects are ${JSON.stringify(effects)}`);
  });
  await testCase("toolbar, another client changes the page during a press", async (check) => {
    await select("b");
    const point = await toolbar("Duplicate");
    await mouse("mouseMoved", point);
    await mouse("mousePressed", point);
    await edit({ op: "update", id: id.b, fill: "#00aa00" });
    await pause(500);
    const before = content(await read());
    await mouse("mouseReleased", point);
    await quiet();
    check(content(await read()) === before, "it changed a layer that the person did not see");
    check((await spoken()).length > 0, "no message");
  });
  await testCase("a double click on Group and on Delete is one command", async (check) => {
    const twice = async (point) => { await mouse("mouseMoved", point); for (const times of [1, 2]) { await mouse("mousePressed", point, times); await mouse("mouseReleased", point, times); await pause(120); } await quiet(); };
    await page.click("#layers-tab");
    await select("a", "c");
    await wait(`document.querySelector("#group-layers").getClientRects().length`, "the button");
    await twice(await spot("#group-layers"));
    const groups = (await read()).layers.filter((one) => one.type === "group");
    check(groups.length === 1 && groups[0].children.every((one) => one.type !== "group") && (await read()).layers.length === 3, "a group in a group, or a copy");
    await select("b");
    await twice(await spot("#delete-layer"));
    check(at(await read(), "b") === -1 && (await read()).layers.length === 2 && (await spoken()).length === 0, `the second click did something: ${await page.evaluate("gate.said.join()")}`);
    await select("t");
    await select("t");
    await page.evaluate(`document.querySelector('.layer[data-id="${groups[0].id}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true }))`);
    await wait(`[...document.querySelectorAll("#inspector button")].some((one) => (one.getAttribute("aria-label") ?? one.textContent).includes("Group"))`, "Group in the toolbar");
    await twice(await toolbar("Group"));
    const { layers } = await read();
    check(layers.length === 1 && layers[0].children.length === 2, "the second click of the toolbar did something");
  });

  // What a group hides or changes belongs to the layers in it.
  await testCase("a move in a group, another client changes the clip of the group", async (check) => {
    const { created } = await edit({ op: "group", ids: [id.a, id.b] });
    await wait(`document.querySelector('.layer[data-id="${created[0]}"]')`, "the group");
    await quiet();
    await run(`document.querySelector('.layer[data-id="${created[0]}"] .layer-toggle, .layer[data-id="${created[0]}"] [aria-expanded=false]')?.click();`);
    await wait(`document.querySelector('.layer[data-id="${id.b}"]')`, "the layers in the group");
    await run(`gate.said.length = 0; gate.hold = true;`);
    await moveB();
    const inGroup = async () => (await read()).layers.find((one) => one.id === created[0]).children.find((one) => one.id === id.b).transform.x;
    const x = await inGroup();
    await edit({ op: "update", id: created[0], clip: { shape: "ellipse" } });
    await release("pass", false);
    await quiet();
    check(await inGroup() === x && (await spoken()).length > 0, "the move was saved in a group with another clip");
  });

  // A file goes to the page of the press.
  await testCase("Uploads: another page shows before the file is chosen", async (check) => {
    const [, second] = await pagesOf();
    const there = content(await read(second));
    await run(`document.querySelector("#uploads-tab, [data-tool=uploads], #upload-toggle")?.click();`);
    await page.send("Page.setInterceptFileChooserDialog", { enabled: true });
    await run("gate.hold = true;");
    await moveB();
    await page.click("#page-next");
    await run(`UPLOAD_INPUT().closest("[class*=Dropzone-root]").click();`);
    await release("pass", false);
    await wait(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
    await quiet();
    await run(`const input = UPLOAD_INPUT(); input.files = ${file}.files; input.dispatchEvent(new Event("change", { bubbles: true }));`);
    await pause(400);
    await quiet();
    await page.send("Page.setInterceptFileChooserDialog", { enabled: false });
    check(content(await read(second)) === there, "the picture went to the page that shows now");
    check((await spoken()).length > 0, "no message");
  });

  // The Layers panel: a drop belongs to the list from the start of the drag.
  const dragRow = (name, script) => run(`const data = window.dragged = new DataTransfer(); const row = document.querySelector('.layer[data-id="${id[name]}"]'); (row.closest("[draggable=true]") ?? row).dispatchEvent(new DragEvent("dragstart", { bubbles: true, cancelable: true, dataTransfer: data })); ${script ?? ""}`);
  const dropOn = (name) => run(`const row = document.querySelector('.layer[data-id="${id[name]}"]'); for (const type of ["dragenter", "dragover", "drop"]) row.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: window.dragged, clientY: row.getBoundingClientRect().top + 2 })); document.querySelector('.layer[data-id]').dispatchEvent(new DragEvent("dragend", { bubbles: true }));`);
  for (const other of [true, false]) await testCase(`Layers panel, a drag, ${other ? "another client changes the order during it" : "an own edit is saved during it"}`, async (check) => {
    await page.click("#layers-tab");
    if (!other) { await run("gate.hold = true;"); await moveB(); }
    await dragRow("a");
    if (other) await edit({ op: "reorder", id: id.c, to: { at: "root", index: 0 } });
    else await release("pass", false);
    await pause(500);
    const before = (await read()).layers.map((one) => one.id).join();
    await dropOn("c");
    await quiet();
    const after = (await read()).layers.map((one) => one.id).join();
    if (other) check(after === before && (await spoken()).length > 0, "the layer went to a place in a list that the person did not see");
    else check(after !== before && (await spoken()).length === 0, "an own edit stopped the drag");
  });

  for (const [moved, to, order] of [["a", "t", "bcta"], ["a", "b", "bact"], ["t", "a", "atbc"], ["a", "c", "bcat"]]) await testCase(`Layers panel, ${moved} dropped on ${to}`, async (check) => {
    await page.click("#layers-tab");
    const names = Object.fromEntries(["a", "b", "c", "t"].map((name) => [id[name], name]));
    check((await read()).layers.map((one) => names[one.id]).join("") === "abct", "the start is another list");
    await dragRow(moved);
    await dropOn(to);
    await quiet();
    const now = (await read()).layers.map((one) => names[one.id]).join("");
    check(now === order && (await spoken()).length === 0, `the list is ${now}: ${await page.evaluate("gate.said.join()")}`);
  });

  // Two drags in the Layers panel, one after another. The place belongs to the
  // target layer in the page that the edit goes to, not in the list of the press.
  const rootOrder = async () => { const names = Object.fromEntries(Object.entries(id).map(([name, one]) => [one, name])); return (await read()).layers.map((one) => names[one.id] ?? "g").join(""); };
  const historyNow = async () => { const { position, entries } = await call("/history"); return JSON.stringify([position, entries?.length]); };
  await testCase("Layers panel, a second drag while the first one is not saved", async (check) => {
    await page.click("#layers-tab");
    await run("gate.hold = true;");
    await dragRow("a");
    await dropOn("c");
    await wait("gate.held.length", "the first drag");
    await dragRow("t");
    await dropOn("b");
    await release("pass", false);
    await quiet();
    const now = await rootOrder();
    check(now === "btca" && (await spoken()).length === 0, `the list is ${now}`);
  });
  await testCase("Layers panel, a drop at the same place makes no step", async (check) => {
    await page.click("#layers-tab");
    await select("b"); await press("ArrowRight"); await quiet();
    await page.click("#undo"); await quiet();
    const before = await historyNow();
    await run("gate.said.length = 0;");
    await dragRow("b");
    await dropOn("a");
    await quiet();
    check(await rootOrder() === "abct" && await historyNow() === before, `the drop made a step: ${await historyNow()}, before ${before}`);
    check(!await page.evaluate(`document.querySelector("#redo").disabled`), "the step to redo is gone");
    check((await page.evaluate("gate.said")).length === 0, `a message for a drop that did nothing: ${await page.evaluate("gate.said.join()")}`);
  });
  await testCase("Layers panel, drops around a group", async (check) => {
    await page.click("#layers-tab");
    const { created: [g] } = await edit({ op: "group", ids: [id.a, id.b] });
    const names = { ...Object.fromEntries(Object.entries(id).map(([name, one]) => [one, name])), [g]: "g" };
    const tree = async () => { const list = (layers) => layers.map((one) => names[one.id] + (one.children ? `(${list(one.children)})` : "")).join(""); return list((await read()).layers); };
    id.g = g;
    await wait(`document.querySelector('.layer[data-id="${g}"]')`, "the group");
    if (!await page.evaluate(`Boolean(document.querySelector('.layer[data-id="${id.a}"]')?.getClientRects().length)`)) await run(`document.querySelector('[data-layer-toggle="${g}"]').click();`);
    await wait(`document.querySelector('.layer[data-id="${id.a}"]')?.getClientRects().length`, "the layers in the group");
    await quiet();
    check(await tree() === "g(ab)ct", `the start is ${await tree()}`);
    for (const [moved, to, order] of [["a", "b", "g(ba)ct"], ["c", "b", "g(bca)t"], ["t", "g", "g(bcat)"], ["c", "g", "g(batc)"]]) {
      await dragRow(moved); await dropOn(to); await quiet();
      check(await tree() === order, `${moved} dropped on ${to}: ${await tree()} and not ${order}`);
    }
    // The top layer of the group, dropped on the group: it is there already.
    const before = await historyNow();
    await dragRow("c"); await dropOn("g"); await quiet();
    check(await tree() === "g(batc)" && await historyNow() === before, `the top layer on its group: ${await tree()}, ${await historyNow()}, before ${before}`);
    // A group cannot go into its own layer.
    await run("gate.said.length = 0;");
    await dragRow("g"); await dropOn("b"); await quiet();
    check(await tree() === "g(batc)" && /not|cannot/i.test(await page.evaluate("gate.said.join()")), `a group on its own layer: ${await tree()}, ${await page.evaluate("gate.said.join()")}`);
    await edit({ op: "ungroup", id: g });
    await quiet();
  });

  // The place of a drop is not there anymore when the edit is sent.
  const treeOf = async (more) => { const names = { ...Object.fromEntries(Object.entries(id).map(([name, one]) => [one, name])), ...more }; const list = (layers) => layers.map((one) => (names[one.id] ?? "?") + (one.children ? `(${list(one.children)})` : "")).join(""); return list((await read()).layers); };
  const NOT_THERE = {
    "went into the moved group": ["g", async (g) => { await dragRow("t"); await dropOn("g"); return () => ["g(abt)c", { [g]: "g" }]; }],
    "is deleted": ["a", async (g) => { await select("t"); await press("Delete"); return () => ["g(ab)c", { [g]: "g" }]; }],
  };
  for (const [what, [moved, first]] of Object.entries(NOT_THERE)) await testCase(`Layers panel, a drop waits and its place ${what}`, async (check) => {
    await page.click("#layers-tab");
    const { created: [g] } = await edit({ op: "group", ids: [id.a, id.b] });
    id.g = g;
    await wait(`document.querySelector('.layer[data-id="${g}"]')`, "the group");
    await quiet();
    if (moved === "a" && !await page.evaluate(`Boolean(document.querySelector('.layer[data-id="${id.a}"]')?.getClientRects().length)`)) { await run(`document.querySelector('[data-layer-toggle="${g}"]').click();`); await quietFrames(); }
    await quiet();
    const before = (await call("/history")).position;
    // The drag of the second drop starts before the first edit is saved.
    await run("gate.hold = true;");
    await run(`document.querySelector('.layer[data-id="${id.t}"]').scrollIntoView();`);
    const result = await first(g);
    await wait("gate.held.length", "the first edit");
    if (!await page.evaluate(`Boolean(document.querySelector('.layer[data-id="${id.t}"]'))`)) throw new Error("the row of the target is gone before the answer");
    await run("gate.said.length = 0;");
    await dragRow(moved); await dropOn("t");
    await release("pass", false);
    await quiet();
    const [order, more] = result();
    check(await treeOf(more) === order, `the layers are ${await treeOf(more)} and not ${order}`);
    check((await call("/history")).position === before + 1, "a second step");
    check((await spoken()).length > 0, `no refusal: ${JSON.stringify(await page.evaluate("gate.said"))}`);
  });
  await testCase("Layers panel, another client puts a layer in the group while a drop into it waits", async (check) => {
    await page.click("#layers-tab");
    const { created: [g] } = await edit({ op: "group", ids: [id.a, id.b] });
    id.g = g;
    await wait(`document.querySelector('.layer[data-id="${g}"]')`, "the group");
    await quiet();
    await run("gate.hold = true;");
    await dragRow("c"); await dropOn("g");
    await wait("gate.held.length", "the drop");
    await edit({ op: "reorder", id: id.t, to: { at: "in", parent: g } });
    await release("pass", false);
    await quiet();
    const now = await treeOf({ [g]: "g" });
    check(now === "g(abt)c" && (await spoken()).length > 0, `the layers are ${now} and not g(abt)c`);
    // Studio shows the other layer now. The dropped layer goes on top of it.
    await run("gate.said.length = 0;");
    await dragRow("c"); await dropOn("g"); await quiet();
    check(await treeOf({ [g]: "g" }) === "g(abtc)" && (await spoken()).length === 0, `the second drop: ${await treeOf({ [g]: "g" })}`);
  });

  // Settings owns the keyboard while it is open.
  const settingsOpen = `document.querySelector("#settings-dialog")?.dataset.state === "open"`;
  const openSettings = async () => { await page.click("#settings"); await wait(settingsOpen, "the settings"); await quietFrames(); await run(`document.querySelector("#settings-close").focus();`); };
  /** The middle of the button that closes them, when the dialog does not move any more. A press on a moving button can miss it. */
  const closeButton = async () => {
    const middle = () => page.evaluate(`(() => { const box = document.querySelector("#settings-close").getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
    for (let last = null, tries = 0; tries < 80; tries += 1) {
      const now = await middle();
      if (last && now.x === last.x && now.y === last.y) return now;
      last = now;
      await pause(50);
    }
    throw new Error("the settings do not stop moving");
  };
  const chosenLayers = () => page.evaluate(`[...document.querySelectorAll(".layer.selected")].map((one) => one.dataset.id).join()`);
  await testCase("Settings: a key of its button does nothing on the page", async (check) => {
    await select("b");
    const before = await read();
    await openSettings();
    for (const [key, code, extra] of [["z", 90, { code: "KeyZ", modifiers: 2 }], ["F10", 121, { modifiers: 8 }], ["Delete", 46], ["Backspace", 8], ["ArrowRight", 39], ["d", 68, { code: "KeyD", modifiers: 2 }]]) {
      await run(`document.querySelector("#settings-close").focus();`);
      await special(key, code, extra);
      await quietFrames();
      await quiet();
      const now = await read();
      check(content(now) === content(before), `${key} changed the page`);
      check(!await page.evaluate(`Boolean(document.querySelector("#context-menu [role=menuitem]")?.getClientRects().length)`), `${key} opened the menu of the page`);
      if (content(now) !== content(before)) break;
    }
    check(await page.evaluate(settingsOpen), "the settings are closed");
    await run(`document.querySelector("#settings-close").click();`);
    await wait(`!(${settingsOpen})`, "the closed settings");
    // The page has its keys again.
    await run(`document.querySelector("#canvas").focus();`);
    await special("ArrowRight", 39);
    await quiet();
    check(layer(await read(), "b").transform.x === layer(before, "b").transform.x + 1, "after the settings, the arrow key does not move the layer");
  }, true);
  await testCase("Settings: Enter on its button presses the button", async (check) => {
    await select("t");
    await openSettings();
    await run(`document.querySelector("#settings-close").focus();`);
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", text: "\r", windowsVirtualKeyCode: 13 });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
    await quietFrames();
    await pause(150);
    check(await editorText() === null, "the text editor of the page opened");
    check(!await page.evaluate(settingsOpen), "the button did not work");
    if (await page.evaluate(settingsOpen)) await run(`document.querySelector("#settings-close").click();`);
  });
  for (const held of [false, true]) await testCase(`Settings: ${held ? "a held Escape" : "Escape"} closes it and keeps the selection`, async (check) => {
    let lost = 0, open = 0;
    const times = held ? 3 : 24;
    for (let turn = 0; turn < times; turn += 1) {
      await select("b");
      await openSettings();
      await run(`document.activeElement.blur();`);
      await page.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
      for (let left = held ? 20 : 0; left > 0; left -= 1) { await pause(50); await page.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27, autoRepeat: true }); }
      await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
      await pause(80);
      if (await page.evaluate(settingsOpen)) { open += 1; await run(`document.querySelector("#settings-close").click();`); }
      await wait(`!(${settingsOpen})`, "the closed settings");
      if (await chosenLayers() !== id.b) lost += 1;
    }
    check(!lost && !open, `of ${times} times, the selection was lost ${lost} times, and the settings stayed open ${open} times`);
    // The next Escape is for the page again. An open panel to add things closes first.
    await select("b");
    if (await page.evaluate(`!document.querySelector("#add-panel").classList.contains("collapsed")`)) await special("Escape", 27);
    await special("Escape", 27);
    await quietFrames();
    check(await chosenLayers() === "", "Escape on the page does not clear the selection");
  });

  // The key went down while the settings were open. Until its own release, its
  // repeats do nothing on the page, also after another key.
  for (const [name, key, code, extra] of [["ArrowRight", "ArrowRight", 39, {}], ["Escape", "Escape", 27, {}], ["Ctrl+Z", "z", 90, { code: "KeyZ", modifiers: 2 }], ["Ctrl+D", "d", 68, { code: "KeyD", modifiers: 2 }], ["Delete", "Delete", 46, {}]]) await testCase(`Settings: ${name} is held, the mouse closes them, another key comes`, async (check) => {
    await moveB();
    await quiet();
    const before = await read(), position = (await call("/history")).position;
    await openSettings();
    const down = (more) => page.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key, code: extra.code ?? key, windowsVirtualKeyCode: code, modifiers: extra.modifiers ?? 0, ...more });
    await down();
    await down({ autoRepeat: true });
    if (await page.evaluate(settingsOpen)) {
      const { x, y } = await closeButton();
      for (const type of ["mousePressed", "mouseReleased"]) await page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
    }
    await wait(`!(${settingsOpen})`, "the closed settings");
    await quietFrames();
    await run(`document.querySelector("#canvas").focus();`);
    const same = async (step) => {
      await quietFrames(); await quiet();
      const now = await read();
      check(content(now) === content(before) && (await call("/history")).position === position, `${name} changed the page ${step}`);
      check(await chosenLayers() === id.b, `the selection is gone ${step}`);
    };
    await down({ autoRepeat: true });
    await same("after the settings");
    await page.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Shift", code: "ShiftLeft", windowsVirtualKeyCode: 16, modifiers: 8 | (extra.modifiers ?? 0) });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Shift", code: "ShiftLeft", windowsVirtualKeyCode: 16, modifiers: extra.modifiers ?? 0 });
    for (let left = 5; left > 0; left -= 1) await down({ autoRepeat: true });
    await same("after Shift");
    // The person looks at another window and comes back. The key is still down.
    await run(`window.dispatchEvent(new Event("blur")); window.dispatchEvent(new Event("focus"));`);
    for (let left = 3; left > 0; left -= 1) await down({ autoRepeat: true });
    await same("after another window");
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key, code: extra.code ?? key, windowsVirtualKeyCode: code });
    if (await page.evaluate(`!document.querySelector("#add-panel").classList.contains("collapsed")`) && name === "Escape") await special("Escape", 27);
    // After its release, or a new press without one, the key is for the page again.
    await special(key, code, extra);
    await quietFrames(); await quiet();
    check(name === "Escape" ? await chosenLayers() === "" : content(await read()) !== content(before), `after its release, ${name} does nothing on the page`);
  });

  // The browser itself presses a button with Enter or Space. A key that is held
  // since the settings does not do this on the page.
  for (const [name, key] of [["Enter", { key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 }], ["Space", { key: " ", code: "Space", windowsVirtualKeyCode: 32 }]]) for (const repeats of [0, 3]) await testCase(`Settings: ${name} is held, then the mouse goes down on Undo, ${repeats} repeats`, async (check) => {
    await moveB();
    await quiet();
    const before = await read(), position = (await call("/history")).position;
    await openSettings();
    const down = (more) => page.send("Input.dispatchKeyEvent", { type: "keyDown", ...key, text: name === "Enter" ? "\r" : " ", ...more });
    const middle = (selector) => page.evaluate(`(() => { const box = document.querySelector("${selector}").getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
    const mouse = (type, at) => page.send("Input.dispatchMouseEvent", { type, ...at, button: "left", clickCount: 1 });
    await run(`document.querySelector("#settings-close").focus();`);
    await down();
    if (await page.evaluate(settingsOpen)) { const at = await middle("#settings-close"); await mouse("mousePressed", at); await mouse("mouseReleased", at); }
    await wait(`!(${settingsOpen})`, "the closed settings");
    await quietFrames();
    await pause(300);
    await mouse("mousePressed", await middle("#undo"));
    for (let left = repeats; left > 0; left -= 1) await down({ autoRepeat: true });
    await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 700, y: 500, button: "left", buttons: 1 });
    await mouse("mouseReleased", { x: 700, y: 500 });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", ...key });
    await quiet();
    check(content(await read()) === content(before) && (await call("/history")).position === position, "the held key pressed Undo");
    // A new press works. Space on a button of the page moves the view.
    if (name === "Space") return;
    await run(`document.querySelector("#undo").focus();`);
    await down();
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", ...key });
    await quiet();
    check((await call("/history")).position === position - 1, `a new ${name} on Undo does nothing`);
  });

  await testCase("Settings: a held key does nothing on a tab and in a text field of the page", async (check) => {
    const send = (type, key, code, value, more) => page.send("Input.dispatchKeyEvent", { type, key, code, windowsVirtualKeyCode: value, ...more });
    const tabs = () => page.evaluate(`[...document.querySelectorAll("[role=tab][data-tab-id]")].map((one) => one.dataset.tabId).join()`);
    const closed = async () => {
      if (await page.evaluate(settingsOpen)) await run(`document.querySelector("#settings-close").click();`);
      await wait(`!(${settingsOpen})`, "the closed settings");
      await quietFrames();
      await pause(300);
    };
    const before = await tabs();
    await openSettings();
    await send("rawKeyDown", "Delete", "Delete", 46);
    await closed();
    await run(`document.querySelector('[role=tab][data-tab-id="deck"]').focus();`);
    for (let left = 3; left > 0; left -= 1) await send("rawKeyDown", "Delete", "Delete", 46, { autoRepeat: true });
    await pause(300);
    check(before.includes("deck") && await tabs() === before, `the tabs are ${await tabs()} and not ${before}`);
    await send("keyUp", "Delete", "Delete", 46);
    await openSettings();
    await send("keyDown", "k", "KeyK", 75, { text: "k" });
    await closed();
    await run(`const field = document.createElement("input"); field.id = "elsewhere"; document.body.append(field); field.focus();`);
    for (let left = 3; left > 0; left -= 1) await send("keyDown", "k", "KeyK", 75, { text: "k", autoRepeat: true });
    const held = await page.evaluate(`document.querySelector("#elsewhere").value`);
    await send("keyUp", "k", "KeyK", 75);
    await send("keyDown", "k", "KeyK", 75, { text: "k" });
    await send("keyUp", "k", "KeyK", 75);
    const typed = await page.evaluate(`document.querySelector("#elsewhere").value`);
    await run(`document.querySelector("#elsewhere").remove();`);
    check(held === "" && typed === "k", `the held key wrote "${held}", then the field has "${typed}"`);
  });

  // Styled text. The draft belongs to the text from the moment it opened.
  const runsText = `document.querySelector("textarea[data-run-text]")`;
  const openRuns = async (text) => {
    await select("t");
    await page.click("#properties-tab");
    await wait(`document.querySelector("#runs-edit")`, "the button for styled text");
    await run(`document.querySelector("#runs-edit").click();`);
    await wait(`document.querySelector("#runs-add")`, "the editor for styled text");
    await run(`document.querySelector("#runs-add").click();`);
    await wait(runsText, "a part of the text");
    if (text) await run(`type(${runsText}, ${JSON.stringify(text)});`);
  };
  const applyRuns = async () => { await wait(`document.querySelector("#runs-apply")?.disabled === false`, "the button Apply"); await run(`document.querySelector("#runs-apply").focus(); document.querySelector("#runs-apply").click();`); };
  const draftNow = () => page.evaluate(`({ text: ${runsText}?.value ?? null, error: document.querySelector("#runs-error")?.textContent ?? "" })`);
  const cancelRuns = () => run(`document.querySelector("#runs-cancel")?.click();`);
  for (const which of ["the text itself", "another layer"]) await testCase(`styled text: an own move of ${which} keeps the draft usable`, async (check) => {
    await openRuns("Mine");
    await select(which === "another layer" ? "b" : "t");
    await press("ArrowRight");
    await quiet();
    await select("t");
    await applyRuns();
    await quiet();
    check(layer(await read(), "t").text === "Mine" && (await spoken()).length === 0, `the text is ${layer(await read(), "t").text}: ${JSON.stringify(await draftNow())}`);
    await cancelRuns();
  });
  await testCase("styled text: opened while an own move waits", async (check) => {
    await select("t");
    await run("gate.hold = true;");
    await press("ArrowRight");
    await wait("gate.held.length", "the own move");
    await openRuns("Mine");
    await release("pass", false);
    await quiet();
    await applyRuns();
    await quiet();
    check(layer(await read(), "t").text === "Mine" && (await spoken()).length === 0, `the text is ${layer(await read(), "t").text}: ${JSON.stringify(await draftNow())}`);
    await cancelRuns();
  });
  for (const when of ["before the own move", "after the own move", "while the own move waits"]) await testCase(`styled text: another client changes the page ${when}`, async (check) => {
    await openRuns("Mine");
    const theirs = () => edit({ op: "rename", id: id.c, name: "Theirs" });
    // The page follows another client when the person left the text field.
    await select("b");
    if (when.startsWith("before")) { await theirs(); await wait(`document.querySelector('.layer[data-id="${id.c}"]')?.textContent.includes("Theirs")`, "the change of the other client"); await quiet(); }
    if (when.startsWith("while")) await run("gate.hold = true;");
    await press("ArrowRight");
    if (when.startsWith("while")) { await wait("gate.held.length", "the own move"); await theirs(); await release("pass", false); }
    await quiet();
    if (when.startsWith("after")) { await theirs(); await wait(`document.querySelector('.layer[data-id="${id.c}"]')?.textContent.includes("Theirs")`, "the change of the other client"); }
    await quiet();
    await select("t");
    await applyRuns();
    await quiet();
    const now = await draftNow();
    check(layer(await read(), "t").text === "Start" && now.text === "Mine" && now.error, `the text is ${layer(await read(), "t").text}, the editor has ${JSON.stringify(now)}`);
    await cancelRuns();
  });
  await testCase("styled text: an own undo of the text refuses the draft", async (check) => {
    await openEditor();
    await run(`const area = document.querySelector(".inline-text-editor"); type(area, "Second"); enter(area);`);
    await quiet();
    await openRuns("Mine");
    await page.click("#undo");
    await quiet();
    check(layer(await read(), "t").text === "Start", "the undo was not made");
    await select("t");
    await applyRuns();
    await quiet();
    const now = await draftNow();
    check(layer(await read(), "t").text === "Start" && now.text === "Mine" && now.error, `the text is ${layer(await read(), "t").text}, the editor has ${JSON.stringify(now)}`);
    await cancelRuns();
  });
  // The button that the person pressed keeps the keyboard while Studio waits.
  /** A size of 0: the server refuses it, and the page stays as it is. */
  const refusedDraft = async () => {
    await openRuns("Mine");
    await run(`window.sizeField = document.querySelector("[data-run-row] input[id$='-fontSize']").id;`);
    await run(`const mode = document.getElementById(sizeField).closest("[class*=Stack-root]").querySelector("input"); mode.click();`);
    await wait(`[...document.querySelectorAll("[role=option]")].some((one) => one.getClientRects().length)`, "the choice");
    await run(`[...document.querySelectorAll("[role=option]")].filter((one) => one.getClientRects().length).at(-1).click();`);
    await wait(`document.getElementById(sizeField).disabled === false`, "the field for the size");
    await run(`type(document.getElementById(sizeField), "0");`);
    await quietFrames();
  };
  const holder = () => page.evaluate(`document.activeElement === document.body ? "the page" : document.activeElement.id || document.activeElement.tagName`);
  // For a page that is 4 times slower: an answer can take longer on a busy computer.
  const slowly = (test, what) => page.waitFor(test, what, 30_000);
  await testCase("styled text: Apply keeps the keyboard during the wait and after a refusal", async (check) => {
    await refusedDraft();
    await page.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    try {
      for (let turn = 0; turn < 20; turn += 1) {
        await run("gate.hold = true;");
        await applyRuns();
        await slowly("gate.held.length", "the styled text");
        await quietFrames();
        const during = await holder();
        await special("Backspace", 8);
        await special("Delete", 46);
        await release("pass", false);
        await slowly(`document.querySelector("#runs-error")?.textContent`, "the refusal");
        await quietFrames();
        const after = await holder();
        await special("Backspace", 8);
        await quiet();
        const there = at(await read(), "t") !== -1;
        check(there && during === "runs-apply" && after === "runs-apply", `turn ${turn + 1}: the keyboard was in "${during}", then in "${after}", the layer is ${there ? "there" : "deleted"}`);
        if (!there || during !== "runs-apply" || after !== "runs-apply") break;
      }
    } finally { await page.send("Emulation.setCPUThrottlingRate", { rate: 1 }); }
    await cancelRuns();
  });
  for (const place of ["#runs-cancel", "textarea[data-run-text]"]) await testCase(`styled text: ${place} keeps the keyboard that the person gives it at the answer`, async (check) => {
    await refusedDraft();
    for (let turn = 0; turn < 10; turn += 1) {
      await run("gate.hold = true;");
      await applyRuns();
      await wait("gate.held.length", "the styled text");
      // The place is off during the wait. The person goes there as soon as it is on.
      await run(`const look = new MutationObserver(() => { const one = document.querySelector(${JSON.stringify(place)}); if (one && !one.disabled) { look.disconnect(); one.focus(); } });
        look.observe(document.querySelector("[data-runs-editor]"), { subtree: true, childList: true, attributes: true });`);
      await release("pass", false);
      await wait(`document.querySelector("#runs-error")?.textContent`, "the refusal");
      await quietFrames();
      const same = await page.evaluate(`document.activeElement === document.querySelector(${JSON.stringify(place)})`);
      check(same, `turn ${turn + 1}: the keyboard is in "${await holder()}"`);
      if (!same) break;
      await quiet();
    }
    await cancelRuns();
  });
  /** What a person sees in a button: the turning circle and its text, each with its opacity on the screen. */
  const seenIn = (selector) => page.evaluate(`(() => {
    const button = document.querySelector(${JSON.stringify(selector)}), box = button.getBoundingClientRect();
    const seen = (one) => {
      if (!one) return 0;
      const at = one.getBoundingClientRect(), x = at.x + at.width / 2, y = at.y + at.height / 2;
      if (!at.width || x < box.left || x > box.right || y < box.top || y > box.bottom) return 0;
      let opacity = 1;
      for (let now = one; now !== button; now = now.parentElement) opacity *= Number(getComputedStyle(now).opacity);
      return opacity;
    };
    return { circle: seen(button.querySelector("[class*=Loader-root]")), text: seen(button.querySelector("[class*=Button-label]")), size: [box.width, box.height].map(Math.round).join() };
  })()`);
  await testCase("styled text: the button that waits shows a turning circle, and shows it no more after the answer", async (check) => {
    await openRuns("Mine");
    const ready = await seenIn("#runs-apply");
    check(ready.text === 1 && !ready.circle, `before the press: ${JSON.stringify(ready)}`);
    await run("gate.hold = true;");
    await applyRuns();
    await wait("gate.held.length", "the styled text");
    await pause(400);
    const waits = await seenIn("#runs-apply");
    check(waits.circle === 1 && waits.size === ready.size, `during the wait: ${JSON.stringify(waits)}, before it: ${JSON.stringify(ready)}`);
    await release("lose", false);
    await wait(`document.querySelector("#runs-error")?.textContent`, "the message");
    await pause(400);
    const lost = await seenIn("#runs-apply");
    check(lost.text === 1 && !lost.circle && lost.size === ready.size && await page.evaluate(`!document.querySelector("#runs-apply").matches("[data-loading], [aria-busy]")`), `after the lost answer: ${JSON.stringify(lost)}`);
    await quiet();
    const before = await seenIn("#runs-reload");
    await run(`const real = window.fetch; window.fetch = async (path, init) => {
      if (init?.method && init.method !== "GET" || !/\\/document/.test(String(path))) return real(path, init);
      window.fetch = real;
      await new Promise((go) => setTimeout(go, 1200));
      return real(path, init);
    }; document.querySelector("#runs-reload").focus(); document.querySelector("#runs-reload").click();`);
    await pause(500);
    const loads = await seenIn("#runs-reload"), apply = await seenIn("#runs-apply");
    check(loads.circle === 1 && loads.size === before.size && !apply.circle, `while the text loads: ${JSON.stringify(loads)}, before it: ${JSON.stringify(before)}, Apply: ${JSON.stringify(apply)}`);
    await wait(`!document.querySelector("#runs-error") && document.querySelector("#runs-cancel")?.disabled === false`, "the loaded text");
    await cancelRuns();
  });
  await testCase("styled text: a second press on Apply sends nothing", async (check) => {
    await openRuns("Mine");
    const before = (await call("/history")).position;
    await run("gate.hold = true;");
    await applyRuns();
    await wait("gate.held.length", "the styled text");
    await run(`document.querySelector("#runs-apply").click(); document.querySelector("#runs-apply").click();`);
    await quietFrames();
    check(await page.evaluate("gate.held.length") === 1, "a second request");
    const waits = await page.evaluate(`(() => { const one = document.querySelector("#runs-apply"); return one.disabled || one.hasAttribute("data-loading"); })()`);
    check(waits, "the button does not say that it waits");
    await release("pass", false);
    await quiet();
    check((await call("/history")).position === before + 1 && layer(await read(), "t").text === "Mine", "not one step");
  });
  await testCase("styled text: after a lost answer, Apply is off", async (check) => {
    await openRuns("Mine");
    await run("gate.hold = true;");
    await applyRuns();
    await release("lose", false);
    await wait(`document.querySelector("#runs-error")?.textContent`, "the message");
    await quietFrames();
    const before = (await call("/history")).position;
    check(await page.evaluate(`document.querySelector("#runs-apply").getAttribute("aria-disabled") === "true"`), "Apply is not off");
    await run(`document.querySelector("#runs-apply").click();`);
    await quiet();
    check((await call("/history")).position === before, "a second step");
    await run(`document.querySelector("#runs-reload").click();`);
    await wait(`!document.querySelector("#runs-error") && !document.querySelector("#runs-cancel")?.disabled`, "the loaded text");
    await cancelRuns();
  });
  // From the press on Apply or Reload until the person does something else, the
  // button keeps the keyboard: Backspace and Delete do not delete the layer.
  const pressed = async (selector, how) => {
    await wait(`document.querySelector(${JSON.stringify(selector)})?.disabled === false`, `the button ${selector}`);
    if (how !== "mouse") {
      await run(`document.querySelector(${JSON.stringify(selector)}).focus();`);
      const key = how === "Space" ? { key: " ", code: "Space", text: " ", windowsVirtualKeyCode: 32 } : { key: "Enter", code: "Enter", text: "\r", windowsVirtualKeyCode: 13 };
      await page.send("Input.dispatchKeyEvent", { type: "keyDown", ...key });
      await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: key.key, code: key.code, windowsVirtualKeyCode: key.windowsVirtualKeyCode });
      return;
    }
    await run(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({ block: "center" });`);
    await quietFrames();
    const { x, y } = await page.evaluate(`(() => { const box = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
    for (const type of ["mousePressed", "mouseReleased"]) await page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
  };
  for (const end of ["saved", "lost"]) await testCase(`styled text: Backspace after an answer that is ${end} does not delete the layer`, async (check) => {
    await page.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    try {
      for (let turn = 0; turn < 5; turn += 1) {
        const places = [];
        const backspace = async (step) => {
          await quietFrames();
          places.push(await holder());
          await special("Backspace", 8);
          await quiet();
          const there = at(await read(), "t") !== -1;
          check(there && places.at(-1) !== "the page", `turn ${turn + 1}, after ${step}: the keyboard was in "${places.at(-1)}", the layer is ${there ? "there" : "deleted"}`);
          return there && places.at(-1) !== "the page";
        };
        await openRuns(`Mine ${turn}`);
        await run("gate.hold = true;");
        await applyRuns();
        await slowly("gate.held.length", "the styled text");
        await release(end === "lost" ? "lose" : "pass", false);
        await slowly(end === "lost" ? `document.querySelector("#runs-error")?.textContent` : `document.querySelector("#runs-edit")`, "the answer");
        if (!await backspace("the answer")) break;
        if (end === "saved") continue;
        // The person loads the text again with the keyboard.
        await pressed("#runs-reload", "Enter");
        await slowly(`!document.querySelector("#runs-error") && !document.querySelector("#runs-cancel")?.disabled`, "the loaded text");
        if (!await backspace("the reload")) break;
        await cancelRuns();
        await slowly(`document.querySelector("#runs-edit")`, "the closed editor");
      }
    } finally { await page.send("Emulation.setCPUThrottlingRate", { rate: 1 }); }
    await cancelRuns();
  });

  /** An own move of b that waits. The text is selected again after it. */
  const waitingMove = async () => {
    await select("b");
    await run("gate.hold = true;");
    await press("ArrowRight");
    await wait("gate.held.length", "the own move");
    await select("t");
    await wait(`document.querySelector("#runs-apply")`, "the draft");
  };
  const message = `document.querySelector("#runs-error")?.textContent`;
  const loaded = `!document.querySelector("#runs-error") && document.querySelector("#runs-cancel")?.disabled === false`;
  const ANSWERS = {
    "alone": async ({ apply, keys, end }) => { await run("gate.hold = true;"); await apply(); await wait("gate.held.length", "the styled text"); await keys("the press"); await end("pass", "saved"); },
    "behind an own move": async ({ apply, keys, end }) => { await waitingMove(); await apply(); await keys("the press"); await release("pass", true); await wait("gate.held.length", "the styled text"); await keys("the own move"); await end("pass", "saved"); },
    "behind an own move, with a change of another client": async ({ apply, keys, end }) => {
      await waitingMove(); await apply(); await keys("the press");
      await edit({ op: "rename", id: id.c, name: "Theirs" });
      await release("pass", true); await quietFrames(); await keys("the own move");
      if (await page.evaluate("gate.held.length")) await end("pass", "refused"); else { await run("gate.hold = false;"); await end(null, "refused"); }
    },
    "with a change of another client": async ({ apply, keys, end }) => { await run("gate.hold = true;"); await apply(); await wait("gate.held.length", "the styled text"); await edit({ op: "rename", id: id.c, name: "Theirs" }); await pause(150); await keys("the change of the other client"); await end("pass", "refused"); },
    "refused by the server": async ({ apply, keys, end }) => { await run("gate.hold = true;"); await apply(); await wait("gate.held.length", "the styled text"); await keys("the press"); await end("pass", "refused"); },
    "with a lost answer": async ({ apply, keys, end }) => { await run("gate.hold = true;"); await apply(); await wait("gate.held.length", "the styled text"); await keys("the press"); await end("lose", "unknown"); },
    "with a request that did not arrive": async ({ apply, keys, end }) => { await run("gate.hold = true;"); await apply(); await wait("gate.held.length", "the styled text"); await keys("the press"); await end("drop", "unknown"); },
  };
  for (const how of ["mouse", "Enter", "Space"]) for (const [name, act] of Object.entries(ANSWERS)) await testCase(`styled text: Apply with ${how}, ${name}: the keyboard stays`, async (check) => {
    if (name.startsWith("refused")) await refusedDraft(); else await openRuns("Mine");
    const position = (await call("/history")).position;
    const keys = async (step) => {
      for (const [key, code] of [["Backspace", 8], ["Delete", 46]]) {
        await quietFrames();
        const at = await holder();
        check(at !== "the page" && at !== "canvas", `after ${step}, before ${key}, the keyboard is in "${at}"`);
        await special(key, code);
        await quietFrames();
      }
    };
    const there = async (step) => check(at(await read(), "t") !== -1, `after ${step}, the layer is deleted`);
    let steps = name.includes("own move") ? 1 : 0;
    await act({ apply: () => pressed("#runs-apply", how), keys, end: async (fate, answer) => {
      if (fate) await release(fate, false);
      await wait(answer === "saved" ? `document.querySelector("#runs-edit")` : message, "the answer");
      await keys("the answer");
      await quiet();
      await there("the answer");
      if (answer === "saved") { steps += 1; check(layer(await read(), "t").text === "Mine", "the text is not saved"); }
      if (answer === "refused") {
        check(layer(await read(), "t").text === "Start", "a refused text is saved");
        check(await page.evaluate(`document.querySelector("#runs-apply").getAttribute("aria-disabled") === null`), "Apply stays off");
      }
      if (fate === "lose") steps += 1;
      if (answer === "unknown") {
        check(await page.evaluate(`document.querySelector("#runs-apply").getAttribute("aria-disabled") === "true"`), "Apply is not off");
        await pressed("#runs-apply", how);
        await keys("the second press");
        await quiet();
        await there("the second press");
      }
    } });
    if (name.includes("another client")) steps += 1;
    const now = (await call("/history")).position;
    check(now === position + steps, `the history went from ${position} to ${now}, and not ${steps} steps`);
    await cancelRuns();
    if (await page.evaluate(`Boolean(document.querySelector("#runs-reload"))`)) { await run(`document.querySelector("#runs-reload").click();`); await wait(loaded, "the loaded text"); await cancelRuns(); }
  });
  // Another client locks the text while Apply waits, and unlocks it later.
  for (const how of ["mouse", "Enter", "Space"]) await testCase(`styled text: Apply with ${how}, another client locks the text: the keyboard stays`, async (check) => {
    await openRuns("Mine");
    const holds = async (step) => {
      for (const [key, code] of [["Backspace", 8], ["Delete", 46]]) {
        await quietFrames();
        const at = await holder();
        check(at === "runs-apply", `${step}, before ${key}, the keyboard is in "${at}"`);
        await special(key, code);
        await quietFrames();
      }
    };
    const lock = async (locked) => { await edit({ op: "setLocked", id: id.t, locked }); await pause(300); };
    await run("gate.hold = true;");
    await pressed("#runs-apply", how);
    await wait("gate.held.length", "the styled text");
    await lock(true);
    await holds("while Apply waits and the text is locked");
    await release("pass", false);
    await wait(message, "the refusal");
    await quiet();
    await holds("after the refusal");
    const position = (await call("/history")).position;
    await run(`document.querySelector("#runs-apply").click();`);
    await quiet();
    check((await call("/history")).position === position, "a press on Apply of a locked text sends something");
    await lock(false);
    await quiet();
    await holds("after the text is unlocked");
    await quiet();
    check(at(await read(), "t") !== -1, "the layer is deleted");
    check(layer(await read(), "t").text === "Start", "the refused text is saved");
    await run(`document.querySelector("#runs-reload").click();`);
    await wait(loaded, "the loaded text");
    await cancelRuns();
  });
  for (const how of ["mouse", "Enter", "Space"]) for (const before of ["alone", "behind an own move", "that fails"]) await testCase(`styled text: Reload with ${how}, ${before}: the keyboard stays`, async (check) => {
    await openRuns("Mine");
    await run("gate.hold = true;");
    await applyRuns();
    await release("lose", false);
    await wait(message, "the message");
    await quiet();
    const keys = async (step) => {
      for (const [key, code] of [["Backspace", 8], ["Delete", 46]]) {
        await quietFrames();
        const at = await holder();
        check(at !== "the page" && at !== "canvas", `after ${step}, before ${key}, the keyboard is in "${at}"`);
        await special(key, code);
        await quietFrames();
      }
    };
    if (before === "behind an own move") { await waitingMove(); await pressed("#runs-reload", how); await keys("the press"); await release("pass", false); }
    else {
      await run(`const real = window.fetch; window.fetch = async (path, init) => {
        if (init?.method && init.method !== "GET" || !/\\/document/.test(String(path))) return real(path, init);
        window.fetch = real;
        await new Promise((go) => setTimeout(go, 600));
        if (${before === "that fails"}) throw new TypeError("Failed to fetch");
        return real(path, init);
      };`);
      await pressed("#runs-reload", how);
      await keys("the press");
    }
    await wait(before === "that fails" ? `${message} && !document.querySelector("#runs-reload").hasAttribute("aria-disabled")` : loaded, "the answer");
    await keys("the answer");
    await quiet();
    check(at(await read(), "t") !== -1, "the layer is deleted");
    if (before === "that fails") { await run(`document.querySelector("#runs-reload").click();`); await wait(loaded, "the loaded text"); }
    await cancelRuns();
  });
  // Two presses can come before Studio draws the button again.
  for (const button of ["#runs-apply", "#runs-reload"]) await testCase(`styled text: two presses on ${button} in one task do one thing`, async (check) => {
    await openRuns("Mine");
    const position = (await call("/history")).position;
    if (button === "#runs-reload") { await run("gate.hold = true;"); await applyRuns(); await release("lose", false); await wait(message, "the message"); await quiet();
      // The change was saved, and its event makes Studio read the page one time. This read is no press.
      await pause(600); await quiet(); }
    await run(`const real = window.fetch; window.sent = []; window.fetch = (path, init) => { sent.push((init?.method ?? "GET") + " " + String(path)); return real(path, init); }; window.unwrap = () => { window.fetch = real; };`);
    await run(`const one = document.querySelector("${button}"); one.focus(); one.click(); one.click(); one.click();`);
    await wait(button === "#runs-apply" ? `document.querySelector("#runs-edit")` : loaded, "the answer");
    await quiet();
    const sent = (await page.evaluate("sent")).filter((one) => button === "#runs-apply" ? /^POST .*operations/.test(one) : /^GET .*\/document/.test(one));
    await run("unwrap();");
    check(sent.length === 1, `it sent ${JSON.stringify(sent)}`);
    check((await call("/history")).position === position + 1, "not one step");
    await cancelRuns();
  });
  // An undo gives the page its earlier version number again. The next edit gives
  // it the number of the draft, but the page is another page.
  await testCase("styled text: a draft from another state with the same version number says so", async (check) => {
    const move = async (x) => edit({ op: "update", id: id.b, transform: { ...layer(await read(), "b").transform, x } });
    await move(310); await quiet();
    await openRuns("Mine");
    const old = await read();
    await select("b");
    await call("/undo", { actor }); await move(320);
    await wait(`document.querySelector('.layer-hitbox[data-id="${id.b}"]')`, "the page");
    await quiet(); await pause(300); await quiet();
    const now = await read();
    check(now.version === old.version && layer(now, "b").transform.x === 320 && layer(old, "b").transform.x === 310, `the versions are ${old.version} and ${now.version}`);
    await select("t");
    await wait(`document.querySelector("#runs-apply")`, "the draft");
    check(await page.evaluate(`Boolean(document.querySelector("#runs-reload"))`), "no button to load the text again, and no message");
    await cancelRuns();
  });

  // A number field without a number has nothing to save.
  await testCase("a number field without a number saves nothing", async (check) => {
    await edit({ op: "update", id: id.b, effects: [{ type: "blur", radius: 4 }], opacity: 0.5 });
    const blur = "[data-effect=blur] input";
    const FIELDS = [["#transform-x", "b"], ["#transform-width", "b"], ["#transform-opacity", "b"], [blur, "b"], ["#shape-corner-radius", "b"], ["#toolbar-font-size", "t"], ["#field-properties-fontSize", "t"], ["#position-x", "b"]];
    for (const [field, name] of FIELDS) {
      // A value of 0 would hide a wrong 0.
      const { x } = layer(await read(), "b").transform;
      if (x !== 300) await edit({ op: "move", id: id.b, dx: 300 - x, dy: 0 });
      await wait(`document.querySelector('.layer-hitbox[data-id="${id.b}"]')`, "the layer");
      const open = async () => {
        await select(name);
        await page.click("#properties-tab");
        if (field === "#position-x" && !await page.evaluate(`Boolean(document.querySelector("#position-x")?.getClientRects().length)`)) await page.click(".position-button");
        await wait(`document.querySelector("${field}")`, field);
        if (field === blur) await run(`const section = document.querySelector("${blur}").closest(".dock-section").querySelector(".dock-section-control"); if (section.getAttribute("aria-expanded") !== "true") section.click();`);
        await wait(`document.querySelector("${field}")?.getClientRects().length`, field);
      };
      await open();
      await quiet();
      const before = await read(), { position } = await call("/history");
      const shown = await page.evaluate(`document.querySelector("${field}").value`);
      for (const [how, act] of [["empty and Tab", async () => { await special("Delete", 46); await tab(); }], ["- and Enter", async () => { await keys("-"); await enterKey(); }]]) {
        await open();
        await into(field);
        await act();
        await quietFrames();
        await quiet();
        const now = await read();
        check(content(now) === content(before) && (await call("/history")).position === position, `${field}, ${how}: a step`);
        check(await page.evaluate(`document.querySelector("${field}")?.value`) === shown, `${field}, ${how}: it shows "${await page.evaluate(`document.querySelector("${field}")?.value`)}" and not "${shown}"`);
      }
    }
  });
  await testCase("a number field saves a typed 0", async (check) => {
    await edit({ op: "update", id: id.b, opacity: 0.5 });
    for (const [field, stored] of [["#transform-x", (doc) => layer(doc, "b").transform.x], ["#transform-opacity", (doc) => layer(doc, "b").opacity]]) {
      await panel(field);
      await into(field);
      await keys("0");
      await enterKey();
      await quiet();
      check(stored(await read()) === 0, `${field}: ${stored(await read())}`);
    }
  });
  await testCase("empty margins in the page settings take the margins away", async (check) => {
    await edit({ op: "updateCanvas", margins: { top: 10, right: 11, bottom: 12, left: 13 } });
    await canvasField("#canvas-margins-top");
    await wait(`document.querySelector("#canvas-margins-top").value === "10"`, "the margins");
    for (const side of ["top", "right", "bottom", "left"]) { await into(`#canvas-margins-${side}`); await special("Delete", 46); }
    await page.click("#canvas-apply");
    await quiet();
    check(!(await read()).canvas.margins, `the margins are ${JSON.stringify((await read()).canvas.margins)}`);
  });

  // After the use of a button of a panel, Backspace and Delete remove no layer
  // until the person goes to the page, to a layer or to another place.
  const visible = (selector) => `[...document.querySelectorAll(${JSON.stringify(selector)})].find((one) => one.getClientRects().length)`;
  const clickAt = async (selector, button = "left", to = null) => {
    await wait(visible(selector), selector);
    await run(`${visible(selector)}.scrollIntoView({ block: "center" });`);
    await quietFrames();
    const { x, y } = await page.evaluate(`(() => { const box = ${visible(selector)}.getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
    await page.send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button, clickCount: 1 });
    if (to) for (const part of [0.3, 0.6, 1]) await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: x + to * part, y, button });
    await page.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: x + (to ?? 0), y, button, clickCount: 1 });
    await quietFrames();
  };
  const pressKey = async (key) => {
    const which = key === " " ? { key, code: "Space", windowsVirtualKeyCode: 32 } : { key, code: key, windowsVirtualKeyCode: 13 };
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", ...which, text: key === " " ? " " : "\r" });
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", ...which });
    await quietFrames();
  };
  const ctrl = async (key) => { await special(key, key.toUpperCase().charCodeAt(0), { code: `Key${key.toUpperCase()}`, modifiers: 2 }); await quietFrames(); };
  const settled = async () => { await quiet(); await pause(60); await quiet(); };
  /** Presses Backspace and Delete, and answers whether the layer is there. */
  const keeps = async (name = "t", names = ["Backspace", "Delete"]) => {
    for (const key of names) {
      await settled();
      assert.ok(await page.evaluate(`document.querySelectorAll(".layer.selected").length > 0`), `no selected layer before ${key}`);
      await special(key, key === "Delete" ? 46 : 8);
      await settled();
      if (at(await read(), name) === -1) return false;
    }
    return true;
  };
  const tabTo = async (selector) => {
    await wait(visible(selector), selector);
    await run(`${visible(selector)}.focus();`);
    await special("Tab", 9, { modifiers: 8 });
    await tab();
    await quietFrames();
    assert.ok(await page.evaluate(`document.activeElement.matches(${JSON.stringify(selector)})`), `Tab came to ${await holder()}`);
  };
  const editing = () => page.evaluate(`Boolean(document.querySelector(".inline-text-editor"))`);
  const DRAWER = `!document.querySelector("#add-panel").classList.contains("collapsed")`;
  const closeDrawer = async () => { if (await page.evaluate(DRAWER)) await clickAt("#add-panel-close"); };
  const properties = async (name = "t") => {
    await page.click("#layers-tab");
    await select(name);
    await page.click("#properties-tab");
    const closed = `[...document.querySelectorAll("#advanced-inspector .dock-section-control[aria-expanded=false]")]`;
    for (let tries = 0; tries < 5 && await page.evaluate(`${closed}.length > 0`); tries += 1) { await run(`for (const one of ${closed}) one.click();`); await settled(); }
    // The person has just selected the layer, and used no button.
    await select(name);
    await settled();
  };
  const styled = async () => {
    await edit({ op: "definePreset", preset: { name: "one", properties: { opacity: 0.8 } } }).catch(() => {});
    await edit({ op: "update", id: id.t, effects: [{ type: "blur", radius: 1 }, { type: "brightness", amount: 1.1 }] });
    // The list of presets is read by itself, and the panel shows it at its next drawing.
    for (let tries = 0; tries < 20; tries += 1) {
      await properties();
      if (await page.evaluate(`Boolean(${visible(PRESET)})`)) return;
      await select("c");
      await pause(100);
    }
  };
  const PRESET = ".preset-row [id^=preset-apply]", UP = ".effect-row:nth-of-type(2) .effect-up";
  const HEADING = "#advanced-inspector .dock-section-control";
  const PROPERTIES = {
    "a preset": [PRESET], "an effect up": [UP], "an effect removed": [".effect-row .effect-remove"], "no text stroke": [".text-stroke-none"], "a heading": [HEADING],
    "a blend mode": ["[data-picker=blend]", async () => { await wait(`document.activeElement.closest(".inspector-picker-options, [role=dialog], [role=listbox], [role=menu]")`, "the list"); await special("Escape", 27); await pause(200); }],
    "a new preset": ["[id^=preset-save]", async () => {
      await wait(visible("#name-dialog-input"), "the dialog"); await pause(250);
      await run(`type(document.querySelector("#name-dialog-input"), "two");`);
      await clickAt("#name-dialog-confirm");
      await wait(`!${visible("#name-dialog-input")}`, "the closed dialog");
    }],
  };
  for (const [name, [button, then]] of Object.entries(PROPERTIES)) for (const how of ["mouse", " "]) {
    await testCase(`Properties, ${name}, ${how === " " ? "Space" : how}: Backspace keeps the layer`, async (check) => {
      await styled();
      if (name === "no text stroke") { await edit({ op: "update", id: id.t, stroke: { color: "#ff0000", width: 1 } }); await settled(); }
      if (how === "mouse") await clickAt(button);
      else { await run(`${visible(button)}.focus();`); await pressKey(how); }
      await then?.();
      check(await keeps(), "the layer is deleted");
      await edit({ op: "rename", id: id.c, name: "Theirs" });
      await pause(150);
      check(await keeps(), "after the change of another client, the layer is deleted");
    });
  }
  for (const end of ["wait", "lose", "locked"]) await testCase(`Properties, a preset with the answer "${end}": Backspace keeps the layer`, async (check) => {
    await styled();
    await run("gate.hold = true;");
    await clickAt(PRESET);
    await wait("gate.held.length", "the preset");
    if (end === "locked") for (const locked of [true, false]) { await edit({ op: "setLocked", id: id.t, locked }); await pause(150); }
    if (end === "wait") { await special("Backspace", 8); await special("Delete", 46); await quietFrames(); }
    await release(end === "lose" ? "lose" : "pass", false);
    check(await keeps(), "the layer is deleted");
  });
  const PANELS_HIDDEN = `document.querySelector(".workspace").classList.contains("panels-hidden")`;
  const panels = async () => { await special(".", 190, { code: "Period", modifiers: 2 }); await quietFrames(); };
  const openSearch = async () => { await ctrl("k"); await wait(`document.activeElement.id === "command-search"`, "the search"); await pause(120); };
  const command = async (text) => { await openSearch(); await page.send("Input.insertText", { text }); await pause(150); await pressKey("Enter"); await pause(250); };
  // The person goes on: the keys are for the layer again.
  const GOES_ON = {
    "the row of the layer": async () => { await page.click("#layers-tab"); await clickAt(`.layer[data-id="${id.t}"]`); },
    "the layer on the page": () => clickAt(`.layer-hitbox[data-id="${id.t}"]`),
    "an arrow key": () => special("ArrowRight", 39),
    "zoom": () => clickAt("#zoom-in"),
    "the hidden panels": () => panels(),
    "the button for the panels": () => clickAt("#panels-toggle"),
    "the panels in the command search": () => command("Hide or show all panels"),
    "the text in the command search, then Escape": async () => { await command("Edit text"); assert.ok(await editing(), "no text editor"); await special("Escape", 27); },
    "the layer in the command search": () => command("Start"),
    "the menu of the layer": async () => { await special("F10", 121, { modifiers: 8 }); await wait(visible("#context-menu [role=menuitem]"), "the menu"); await special("Escape", 27); await pause(200); },
    "a field, then Escape": async () => { await clickAt("#transform-x"); await special("Escape", 27); },
  };
  for (const [name, go] of Object.entries(GOES_ON)) await testCase(`Properties, a preset, then ${name}: Backspace deletes the layer`, async (check) => {
    await styled();
    await clickAt(PRESET);
    await settled();
    await go();
    check(!await keeps("t", ["Backspace"]), "the layer is there");
    if (await page.evaluate(PANELS_HIDDEN)) await panels();
  });
  await testCase("Properties, a preset, then a copy with Ctrl+D: Backspace deletes the copy", async (check) => {
    await styled();
    await clickAt(PRESET);
    await settled();
    await ctrl("d");
    await settled();
    const { length } = (await read()).layers;
    await special("Backspace", 8);
    await settled();
    check(length === 5 && (await read()).layers.length === 4, `${length} layers, then ${(await read()).layers.length}`);
  });
  const cancelled = async () => {
    await settled();
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await pause(200);
    await run(`document.activeElement.blur();`);
    await ctrl("z");
    await wait(visible("[data-step-cancel]"), "the question");
    await special("Escape", 27);
    await wait(`!${visible("[data-step-cancel]")}`, "the closed question");
    assert.equal(await holder(), "canvas");
  };
  // These are no step to another place.
  const STAYS = {
    "Ctrl+C": () => ctrl("c"),
    "Ctrl+Z": async () => { await ctrl("z"); await settled(); },
    "Undo in the command search": () => command("Undo"),
    "a drawer in the command search": () => command("Elements"),
    "the settings": async () => { await command("Settings"); await special("Escape", 27); await pause(200); },
    "a question that the person cancels": () => cancelled(),
    // The page has the keyboard, and gets it back when the search closes.
    "a cancelled question and the command search": async () => { await cancelled(); await openSearch(); await special("Escape", 27); await pause(200); },
    "a cancelled question and Tab in the command search": async () => { await cancelled(); await openSearch(); await tab(); await special("Escape", 27); await pause(200); },
    "the free part of the panel": async () => {
      const { x, y } = await page.evaluate(`(() => { const box = document.querySelector("#properties-panel").getBoundingClientRect(); return { x: box.x + 2, y: box.y + box.height / 2 }; })()`);
      assert.ok(await page.evaluate(`Boolean(document.elementFromPoint(${x}, ${y})?.closest("#properties-panel") && !document.elementFromPoint(${x}, ${y}).closest("button, input"))`), "a control is there");
      for (const type of ["mousePressed", "mouseReleased"]) await page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
    },
  };
  for (const [name, go] of Object.entries(STAYS)) await testCase(`Properties, a preset, then ${name}: Backspace keeps the layer`, async (check) => {
    await styled();
    await clickAt(PRESET);
    await settled();
    await go();
    check(await keeps(), "the layer is deleted");
    await closeDrawer();
  });
  await testCase("Properties, a preset during the wait for a copy: Backspace keeps the copy", async (check) => {
    await styled();
    // The first use ended with the copy. The second use of the same place is new.
    await clickAt(UP);
    await settled();
    await run("gate.hold = true;");
    await ctrl("d");
    await wait("gate.held.length", "the copy");
    await clickAt(PRESET);
    await run("gate.hold = false;");
    await release("pass", false);
    await settled();
    const { length } = (await read()).layers;
    await special("Backspace", 8);
    await settled();
    check(length === 5 && (await read()).layers.length === 5, `${length} layers, then ${(await read()).layers.length}`);
  });
  await testCase("Properties, Tab to a button, then a change of another client: Backspace keeps the layer", async (check) => {
    await styled();
    await run(`${visible(UP)}.focus();`);
    await special("Tab", 9, { modifiers: 8 });
    await tab();
    check(await page.evaluate(`document.activeElement.matches(${JSON.stringify(UP)})`), `Tab came to ${await holder()}`);
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await pause(150);
    check(await keeps(), "the layer is deleted");
  });

  await testCase("Properties, a preset, then Tab to another place: Backspace deletes the layer", async (check) => {
    await styled();
    await clickAt(PRESET);
    await settled();
    await run(`document.querySelector("#zoom-out").focus();`);
    await tab();
    check(await keeps("t", ["Backspace"]) === false, "the layer is there");
  });

  const BESIDE = "#page-stack .page-add-after";
  const PAGE_BAR = {
    "the closed page menu": async () => { await clickAt(".page-controls button[aria-haspopup]"); await wait(visible("[role=menuitem]"), "the menu"); await special("Escape", 27); await pause(200); },
    "Move page down": async () => { await clickAt(".page-controls button[aria-haspopup]"); await wait(visible("[role=menuitem]"), "the menu"); await pause(200); await run(`[...document.querySelectorAll("[role=menuitem]")].find((one) => /Move page down/.test(one.textContent)).dataset.probe = "down";`); await clickAt("[data-probe=down]"); },
    "Add images with a closed window": async () => {
      await page.send("Page.setInterceptFileChooserDialog", { enabled: true });
      await clickAt(".page-controls button[aria-haspopup]"); await wait(visible("[role=menuitem]"), "the menu"); await pause(200);
      await run(`[...document.querySelectorAll("[role=menuitem]")].find((one) => /Add images as pages/.test(one.textContent)).dataset.probe = "images";`);
      await clickAt("[data-probe=images]");
      await page.send("Page.setInterceptFileChooserDialog", { enabled: false });
    },
    "a page that was not added": async () => { await run("gate.hold = true;"); await clickAt("#page-add"); await release("drop", false); },
    "a page beside that was not added": async () => { await clickAt(`.layer-hitbox[data-id="${id.t}"]`); await run("gate.hold = true;"); await clickAt(BESIDE); await release("drop", false); },
  };
  for (const [name, go] of Object.entries(PAGE_BAR)) await testCase(`Pages, ${name}: Backspace keeps the layer`, async (check) => {
    await select("t");
    await settled();
    await go();
    check(await keeps(), "the layer is deleted");
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await pause(150);
    check(await keeps(), "after the change of another client, the layer is deleted");
  });
  // The press moves the page, and the button was not used.
  for (const how of ["the middle button", "Space"]) await testCase(`Pages, a pan with ${how} from a button beside the page: Backspace deletes the layer`, async (check) => {
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await settled();
    const pages = await pagesOf();
    if (how === "Space") await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: " ", code: "Space", text: " ", windowsVirtualKeyCode: 32 });
    await clickAt(BESIDE, how === "Space" ? "left" : "middle", 8);
    if (how === "Space") await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32 });
    check(!await keeps("t", ["Backspace"]), "the layer is there");
    check((await pagesOf()).join() === pages.join(), "the pan added a page");
  });

  await testCase("Activity, undo of an agent step: Backspace keeps the layer", async (check) => {
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await select("t");
    await page.click("#activity-tab");
    await wait(`${visible(".activity-undo")}?.disabled === false`, "an undo");
    await clickAt(".activity-undo");
    check(await keeps(), "the layer is deleted");
  });
  await testCase("Activity, the name of a layer: Backspace deletes the layer that it selects", async (check) => {
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await select("t");
    await page.click("#activity-tab");
    await wait(visible(".activity-focus"), "a layer");
    await clickAt(".activity-focus");
    check(!await keeps("c", ["Backspace"]), "the layer is there");
  });

  const DECK = "#project-tab-deck", OTHER = "#project-tab-other";
  const TABS = {
    "the own tab": () => clickAt(DECK),
    "the own tab, and an arrow key on it": async () => { await clickAt(DECK); await special("ArrowRight", 39); },
    "the closed tab of another project": () => clickAt('[data-tab-close="other"]'),
    "the closed tab, and an arrow key": async () => { await clickAt('[data-tab-close="other"]'); await settled(); await special("ArrowRight", 39); },
    "the next tab closed with Delete, and an arrow key": async () => {
      await clickAt(DECK);
      await special("ArrowRight", 39); await special("Delete", 46);
      await wait(`!document.querySelector("${OTHER}")`, "the closed tab");
      await settled();
      await special("ArrowRight", 39);
    },
    "a tab with another place": () => clickAt(OTHER, "left", -200),
  };
  const bothTabs = async () => {
    if (await page.evaluate(`Boolean(document.querySelector("${OTHER}"))`)) return;
    await page.click("#project-add");
    await wait(`document.querySelector('#project-options [data-project-id="other"]')`, "the project in the picker");
    await page.click('#project-options [data-project-id="other"]');
    await wait(`document.querySelector("${OTHER}[aria-selected=true]")`, "the other project");
    await settled();
    await run(`document.querySelector("${DECK}").click();`);
    await wait(`document.querySelector("${DECK}[aria-selected=true]")`, "the project");
    await settled();
  };
  for (const [name, go] of Object.entries(TABS)) await testCase(`Tabs, ${name}: Backspace keeps the layer`, async (check) => {
    try {
      await select("t");
      await settled();
      await go();
      // Delete on a tab closes the tab.
      const onTab = await page.evaluate(`Boolean(document.activeElement.closest(".project-tabs"))`);
      check(await keeps("t", onTab ? ["Backspace"] : undefined), "the layer is deleted");
    } finally { await bothTabs(); }
  });
  for (const how of ["Delete", "the middle button"]) await testCase(`Tabs, a tab closed with ${how}: the next Backspace keeps the layer of the project that shows`, async (check) => {
    try {
      await select("t");
      await settled();
      await clickAt(OTHER);
      await wait(`document.querySelector("${OTHER}[aria-selected=true]")`, "the other project");
      await settled();
      if (how === "Delete") await special("Delete", 46); else await clickAt(OTHER, "middle");
      await wait(`document.querySelector("${DECK}[aria-selected=true]")`, "the project");
      await settled();
      check(await keeps("t", ["Backspace"]), "the layer is deleted");
    } finally { await bothTabs(); }
  });

  // Studio shows the drawer of the project again. The person did not go there.
  const DRAWERS = {
    "another drawer": async () => { await clickAt("#add-text"); await panels(); await clickAt(DECK); },
    "another drawer, and the other tab closed": async () => { await clickAt("#add-text"); await panels(); await clickAt('[data-tab-close="other"]'); },
    "a closed drawer": async () => { await clickAt("#add-text"); await clickAt("#add-panel-close"); await panels(); await clickAt(DECK); },
    "the same drawer": async () => { await panels(); await clickAt(DECK); },
  };
  for (const [name, go] of Object.entries(DRAWERS)) await testCase(`Tabs, ${name} and hidden panels in the other project: Backspace keeps the layer`, async (check) => {
    try {
      await clickAt("#add-shape");
      await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
      await clickAt(OTHER);
      await wait(`document.querySelector("${OTHER}[aria-selected=true]")`, "the other project");
      await settled();
      await go();
      await wait(`document.querySelector("${DECK}[aria-selected=true]")`, "the project");
      check(await keeps("t", ["Backspace"]), "the layer is deleted");
    } finally {
      if (await page.evaluate(PANELS_HIDDEN)) await panels();
      await closeDrawer();
      await bothTabs();
    }
  });
  for (const how of ["mouse", " ", "Enter"]) await testCase(`Home, Undo in the activity, ${how === " " ? "Space" : how}: Backspace keeps the layer`, async (check) => {
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await clickAt("#home-button");
    await clickAt("#home-activity-toggle");
    const undo = '#home-activity li[data-project="deck"] .activity-undo:enabled';
    await wait(visible(undo), "an undo");
    await pause(300);
    if (how === "mouse") await clickAt(undo); else { await tabTo(undo); await pressKey(how); }
    await wait(`document.querySelector("${DECK}[aria-selected=true]") && !document.querySelector("#canvas").hidden`, "the project");
    await pause(300);
    check(layer(await read(), "c").name === "c", "the step is not undone");
    check(await keeps(), "the layer is deleted");
  });
  await testCase("Home, the name of a layer in the activity: Backspace deletes the layer that it selects", async (check) => {
    await edit({ op: "rename", id: id.c, name: "Theirs" });
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await clickAt("#home-button");
    await clickAt("#home-activity-toggle");
    await pause(300);
    await clickAt('#home-activity li[data-project="deck"] .activity-focus:enabled');
    await wait(`document.querySelector("${DECK}[aria-selected=true]") && !document.querySelector("#canvas").hidden`, "the project");
    await pause(300);
    check(!await keeps("c", ["Backspace"]), "the layer is there");
  });

  for (const how of ["a press", "Enter"]) await testCase(`Project menu, a project that is open, with ${how}: Backspace keeps the layer`, async (check) => {
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await clickAt(OTHER);
    await wait(`document.querySelector("${OTHER}[aria-selected=true]")`, "the other project");
    await settled();
    await clickAt("#project-add");
    const option = '#project-options [data-project-id="deck"]';
    await wait(visible(option), "the menu");
    if (how === "a press") await clickAt(option);
    else { await page.send("Input.insertText", { text: "deck" }); await wait(`document.querySelectorAll("#project-options [data-project-id]").length === 1`, "one project"); await pressKey("Enter"); }
    await wait(`document.querySelector("${DECK}[aria-selected=true]")`, "the project");
    await pause(200);
    check(await keeps("t", ["Backspace"]), "the layer is deleted");
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    check(!await keeps("t", ["Backspace"]), "after a press on the page, the layer is there");
  });
  // These buttons are on the page, and they are no part of it.
  const ON_PAGE = {
    "Tab to a button beside the page": () => tabTo(BESIDE),
    "a press on a button beside the page that ends on the page": () => dragOff(BESIDE, "#canvas"),
    "a press on a preset that ends on the page": async () => { await styled(); await dragOff(PRESET, "#canvas"); },
  };
  const dragOff = async (from, to) => {
    const middle = (selector) => page.evaluate(`(() => { const box = ${visible(selector)}.getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
    // The cases before this one can leave the page in another place, with a panel over the button.
    await page.click("#zoom-fit");
    await settled();
    await wait(visible(from), from);
    await run(`${visible(from)}.scrollIntoView({ block: "center", inline: "center" });`);
    await quietFrames();
    const pages = await pagesOf(), start = await middle(from), end = await middle(to);
    assert.ok(await page.evaluate(`Boolean(document.elementFromPoint(${start.x}, ${start.y})?.closest(${JSON.stringify(from)}))`), "the press is not on the button");
    await page.send("Input.dispatchMouseEvent", { type: "mousePressed", ...start, button: "left", clickCount: 1 });
    await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...end, button: "left" });
    await page.send("Input.dispatchMouseEvent", { type: "mouseReleased", ...end, button: "left", clickCount: 1 });
    await settled();
    assert.equal((await pagesOf()).join(), pages.join(), "a page was added");
  };
  for (const [name, go] of Object.entries(ON_PAGE)) await testCase(`Pages, ${name}: Backspace keeps the layer`, async (check) => {
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await settled();
    await go();
    check(await keeps(), "the layer is deleted");
  });
  // The second press comes while the menu closes.
  const twice = async (selector) => {
    await wait(visible(selector), selector);
    const { x, y } = await page.evaluate(`(() => { const box = ${visible(selector)}.getBoundingClientRect(); return { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
    for (const clickCount of [1, 2]) for (const type of ["mousePressed", "mouseReleased"]) await page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount });
    await pause(300);
    await settled();
  };
  const pageItem = async (text) => { await clickAt(".page-controls button[aria-haspopup]"); await wait(visible("[role=menuitem]"), "the menu"); await pause(200); await run(`[...document.querySelectorAll("[role=menuitem]")].find((one) => one.textContent.trim() === ${JSON.stringify(text)}).dataset.probe = "item";`); };
  const TWICE = {
    "Move page down": async () => { await pageItem("Move page down"); await twice("[data-probe=item]"); },
    "Move page up": async () => { await page.click("#page-next"); await settled(); await run(`document.querySelector("#page-previous").click();`); await settled(); await clickAt(`.layer-hitbox[data-id="${id.t}"]`); await call("/pages", { action: "move", pageId: root, to: 1, actor }); await settled(); await pause(200); await pageItem("Move page up"); await twice("[data-probe=item]"); },
    "a blend mode": async () => { await styled(); await clickAt("[data-picker=blend]"); await pause(250); await run(`(() => { const list = document.getElementById(${visible("[data-picker=blend]")}.getAttribute("aria-controls")), one = [...list.querySelectorAll("button, [role=option], [role=menuitemradio], [role=radio]")].filter((item) => item.getClientRects().length)[2]; one.dataset.probe = "item"; })();`); await twice("[data-probe=item]"); },
    "a press in a menu that Escape closes": async () => { await pageItem("Move page down"); const { x, y } = await page.evaluate(`(() => { const box = document.querySelector("[data-probe=item]").getBoundingClientRect(); return { x: box.x + 8, y: box.y + box.height / 2 }; })()`); await special("Escape", 27); for (const type of ["mousePressed", "mouseReleased"]) await page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await pause(300); },
  };
  for (const [name, go] of Object.entries(TWICE)) await testCase(`Double click, ${name}: Backspace keeps the layer`, async (check) => {
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await settled();
    await go();
    check(await keeps("t", ["Backspace"]), "the layer is deleted");
  });
  await testCase("Hidden panels with no control that has the keyboard: Tab goes to a control and shows no panels", async (check) => {
    await select("t");
    await run("document.activeElement.blur();");
    assert.equal(await holder(), "the page");
    await panels();
    try {
      await tab();
      check(await page.evaluate(PANELS_HIDDEN), "the panels show");
      check(await page.evaluate(`document.activeElement !== document.body && document.activeElement.id !== "canvas"`), `the keyboard is on ${await holder()}`);
    } finally { if (await page.evaluate(PANELS_HIDDEN)) await panels(); }
  });
  await testCase("Option+Tab to a button of a panel is Tab", async (check) => {
    await styled();
    // Safari moves the keyboard to a button with Option+Tab. The browser of this test does not.
    await run(`document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", altKey: true, bubbles: true })); ${visible(UP)}.focus();`);
    check(await keeps("t", ["Backspace"]), "the layer is deleted");
    await pressKey("Enter");
    await settled();
    check(!await editing() && layer(await read(), "t").effects[0].type === "brightness", "Enter did not press the button");
  });
  await testCase("Enter that ends a composition: the held key makes lines in the text", async (check) => {
    await openEditor();
    const stopped = await page.evaluate(`(() => {
      const area = document.querySelector(".inline-text-editor"), key = (more) => { const event = new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true, ...more }); area.dispatchEvent(event); return event.defaultPrevented; };
      key({ isComposing: true }); return key({ repeat: true });
    })()`);
    check(!stopped, "the held key does nothing");
    await special("Escape", 27);
  });
  const DOCK_OPEN = `document.querySelector("#dock-toggle").getAttribute("aria-expanded") === "true"`;
  const size = async (width) => { await page.send("Emulation.setDeviceMetricsOverride", { width, height: 1000, deviceScaleFactor: 1, mobile: false }); await pause(300); await settled(); };
  /** Keys and presses that the browser gets together, without a wait between them. */
  const rename = {
    "the menu": async () => {
      await special("F10", 121, { modifiers: 8 });
      await wait(visible("#context-menu [role=menuitem]"), "the menu");
      await run(`[...document.querySelectorAll("#context-menu [role=menuitem]")].find((one) => one.textContent.trim() === "Rename in Layers").focus();`);
    },
    "the command search": async () => { await openSearch(); await page.send("Input.insertText", { text: "Rename in Layers" }); await pause(150); },
  };
  const sendKey = (key, code, more = {}) => ["keyDown", "keyUp"].map((type) => page.send("Input.dispatchKeyEvent", { type, key, code: key, windowsVirtualKeyCode: code, ...(type === "keyDown" ? more : {}) }));
  const AT_ONCE = {
    Backspace: [() => sendKey("Backspace", 8), ""], Delete: [() => sendKey("Delete", 46), ""], "Ctrl+Z": [() => sendKey("z", 90, { modifiers: 2 }), "t"], "an arrow key": [() => sendKey("ArrowRight", 39), "t"],
    "the held Enter": [() => [1, 2, 3].map(() => page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", autoRepeat: true })), "t"],
    Escape: [() => sendKey("Escape", 27), null], "a press on another layer": [({ x, y }) => ["mousePressed", "mouseReleased"].map((type) => page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 })), null],
  };
  for (const [how, open] of Object.entries(rename)) for (const [name, [act, value]] of Object.entries(AT_ONCE)) await testCase(`Rename in ${how}, then ${name} at once: ${value === null ? "no name field" : "the name field has the key"}`, async (check) => {
    await page.click("#properties-tab");
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await settled();
    const b = await centre("b"), before = content(await read());
    await open();
    // Each drawing comes late, so a command that waits for one is too late.
    await run(`window.realFrame = window.requestAnimationFrame; window.requestAnimationFrame = (draw) => setTimeout(() => window.realFrame.call(window, draw), 300);`);
    try {
      await Promise.all([...sendKey("Enter", 13, { text: "\r" }).slice(0, name === "the held Enter" ? 1 : 2), ...act(b)]);
      await pause(900);
      const field = await page.evaluate(`document.querySelector(".layer-rename")?.value ?? null`);
      check(field === value, `the field has ${JSON.stringify(field)}`);
      check(value === null || await page.evaluate(`document.activeElement.matches(".layer-rename") && document.activeElement.closest(".layer").dataset.id === "${id.t}"`), `the keyboard is on ${await holder()}`);
      if (name === "a press on another layer") check(await page.evaluate(`[...document.querySelectorAll(".layer.selected")].map((one) => one.dataset.id).join()`) === id.b, "another selection");
      await special("Escape", 27);
      await settled();
      check(content(await read()) === before, "the page changed");
    } finally { await run("window.requestAnimationFrame = window.realFrame;"); }
  });
  await testCase("Edit text in the command search, then Backspace at once: the text editor has the key", async (check) => {
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await settled();
    await openSearch();
    await page.send("Input.insertText", { text: "Edit text" });
    await pause(150);
    await run(`window.realFrame = window.requestAnimationFrame; window.requestAnimationFrame = (draw) => setTimeout(() => window.realFrame.call(window, draw), 300);`);
    try {
      await Promise.all([...sendKey("Enter", 13, { text: "\r" }), ...sendKey("Backspace", 8)]);
      await pause(900);
      check(await editorText() === "", `the editor has ${JSON.stringify(await editorText())}`);
      await special("Escape", 27);
      await settled();
      check(layer(await read(), "t")?.text === "Start", "the layer changed");
    } finally { await run("window.requestAnimationFrame = window.realFrame;"); }
  });
  const VIEWS = {
    "the Layers view": () => page.click("#layers-tab"),
    "the Properties view": () => page.click("#properties-tab"),
    "the closed side panel": async () => { await page.click("#properties-tab"); if (await page.evaluate(DOCK_OPEN)) await clickAt("#dock-toggle"); },
    "hidden panels": () => panels(),
    "a window of 390 pixels": () => size(390),
    "a closed group and a search in the list": async () => {
      await page.click("#layers-tab");
      await edit({ op: "group", ids: [id.b, id.t] });
      await wait(visible("[data-layer-toggle]"), "the group");
      await clickAt("[data-layer-toggle]");
      await wait(`!${visible(`.layer[data-id="${id.t}"]`)}`, "the closed group");
      await run(`type(document.querySelector("#layer-search"), "zzz");`);
      await settled();
    },
  };
  for (const [name, go] of Object.entries(VIEWS)) for (const how of ["the menu", "the command search"]) await testCase(`Rename in ${how}, with ${name}: the name field has the keyboard`, async (check) => {
    try {
      await go();
      await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
      await settled();
      if (how === "the menu") {
        await special("F10", 121, { modifiers: 8 });
        await wait(visible("#context-menu [role=menuitem]"), "the menu");
        await run(`[...document.querySelectorAll("#context-menu [role=menuitem]")].find((one) => one.textContent.trim() === "Rename in Layers").dataset.probe = "rename";`);
        await clickAt("[data-probe=rename]");
      } else await command("Rename in Layers");
      await wait(`document.activeElement.matches(".layer-rename")`, "the name field");
      await page.send("Input.insertText", { text: "Mines" });
      await special("Backspace", 8);
      check(await page.evaluate("document.activeElement.value") === "Mine", `the field has ${await page.evaluate("document.activeElement.value")}`);
      await pressKey("Enter");
      await settled();
      const now = JSON.stringify((await read()).layers);
      check(now.includes(id.t) && now.includes('"name":"Mine"'), "the layer is deleted, or has no new name");
    } finally {
      const group = (await read()).layers.find((one) => one.type === "group");
      if (group) await edit({ op: "ungroup", id: group.id });
      await size(1500);
      if (await page.evaluate(PANELS_HIDDEN)) await panels();
      if (!await page.evaluate(DOCK_OPEN)) await clickAt("#dock-toggle");
      await run(`type(document.querySelector("#layer-search"), "");`);
    }
  });

  // An open name field, and the row of the layer goes away. When the row comes
  // back, no field shows: the person works on another layer then.
  const FIELD = `Boolean(document.querySelector(".layer-rename"))`;
  const rowOf = (name) => visible(`.layer[data-id="${id[name]}"]`);
  const byF2 = async () => {
    // The keyboard is on the row, and the layer is not selected.
    await page.click("#layers-tab");
    await run(`document.querySelector('#layers [role=treeitem][data-value="${id.t}"]').focus();`);
    await special("F2", 113);
    await wait(`document.activeElement.matches(".layer-rename")`, "the name field");
  };
  /** Each has what goes before, how the row goes away, and how it comes back. */
  const GOES_AWAY = {
    "the layer is deleted during the search": [async () => {
      await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
      await openSearch();
      await page.send("Input.insertText", { text: "Rename in Layers" });
      await pause(150);
    }, async () => { await edit({ op: "delete", id: id.t }); await pause(200); await pressKey("Enter"); }, () => call("/undo", { actor })],
    "the layer is deleted": [byF2, () => edit({ op: "delete", id: id.t }), () => call("/undo", { actor })],
    "the layer goes into a closed group": [async () => {
      await page.click("#layers-tab");
      await edit({ op: "group", ids: [id.b, id.c] });
      await clickAt("[data-layer-toggle]");
      await wait(`!${rowOf("b")}`, "the closed group");
      await byF2();
    }, async () => edit({ op: "reorder", id: id.t, to: { at: "in", parent: (await read()).layers.find((one) => one.type === "group").id, index: 0 } }), () => clickAt("[data-layer-toggle]")],
    "the search in the list hides it": [byF2, () => run(`type(document.querySelector("#layer-search"), "zzz");`), () => run(`type(document.querySelector("#layer-search"), "");`)],
  };
  for (const [name, [open, away, back]] of Object.entries(GOES_AWAY)) await testCase(`Rename, ${name} and comes back: no name field`, async (check) => {
    try {
      await open();
      await away();
      await wait(`!${rowOf("t")}`, "the row is gone");
      await settled();
      await clickAt(`.layer-hitbox[data-id="${id.a}"]`);
      await back();
      await wait(rowOf("t"), "the row");
      await pause(300);
      check(!await page.evaluate(FIELD), "a name field shows");
      await page.send("Input.insertText", { text: "Late" });
      await pressKey("Enter");
      await settled();
      check(!JSON.stringify((await read()).layers).includes("Late"), "the name went to a layer");
    } finally { await run(`type(document.querySelector("#layer-search"), "");`); }
  });
  for (const undo of [true, false]) await testCase(`Rename, another client locks the layer${undo ? " and unlocks it" : ""}: the name field keeps the keys`, async (check) => {
    await clickAt(`.layer-hitbox[data-id="${id.a}"]`);
    await byF2();
    for (const locked of undo ? [true, false] : [true]) { await edit({ op: "setLocked", id: id.t, locked }); await pause(300); }
    await page.send("Input.insertText", { text: "Mines" });
    await special("Backspace", 8);
    await pressKey("Enter");
    await settled();
    const doc = await read();
    check(at(doc, "a") !== -1, "the selected layer is deleted");
    check(layer(doc, "t").name === (undo ? "Mine" : "t"), `the name is ${layer(doc, "t").name}`);
  });
  // The editor on the page cannot open in a rotated group, so the command does not show.
  const grouped = async (turns) => {
    for (const [index, turn] of turns.entries()) {
      const { layers } = await read(), inner = layers.find((entry) => entry.type === "group")?.id;
      const wanted = index ? [id.c, inner] : [id.b, id.t];
      await edit({ op: "group", ids: layers.map((entry) => entry.id).filter((one) => wanted.includes(one)) });
      const { id: group } = (await read()).layers.find((entry) => entry.type === "group");
      if (turn) await edit({ op: "rotate", id: group, degrees: turn });
    }
    await page.click("#layers-tab");
    await wait(rowOf("t"), "the row");
    await clickAt(`.layer[data-id="${id.t}"] .name`);
    await settled();
  };
  for (const [name, turns, opens] of [["a rotated group", [20], false], ["a group in a rotated group", [0, 20], false], ["a group without a rotation", [0], true]]) {
    for (const key of ["Backspace", "Delete"]) await testCase(`Edit text in the command search, the text is in ${name}, then ${key}: the layer stays`, async (check) => {
      await grouped(turns);
      await openSearch();
      await page.send("Input.insertText", { text: "Edit text" });
      await pause(150);
      check(await page.evaluate(`Boolean(document.querySelector('[data-command-id="context.editText"]'))`) === opens, `the command ${opens ? "does not show" : "shows"}`);
      await pressKey("Enter");
      await pause(320);
      check(await editing() === opens, `the editor is ${opens ? "not " : ""}open`);
      await special(key, key === "Delete" ? 46 : 8);
      await settled();
      check(JSON.stringify((await read()).layers).includes(id.t), "the layer is deleted");
      await special("Escape", 27);
      await settled();
    });
    await testCase(`Edit text in the menu, the text is in ${name}: the item is ${opens ? "" : "not "}available`, async (check) => {
      await grouped(turns);
      await openMenu();
      check(await page.evaluate(`[...document.querySelectorAll("#context-menu [role=menuitem]")].find((one) => one.textContent.trim() === "Edit text").disabled`) === !opens, "it is the other way");
      await special("Escape", 27);
    });
  }

  await testCase("Edit text on canvas in Properties, the text is in a rotated group: the layer stays", async (check) => {
    await grouped([20]);
    await page.click("#properties-tab");
    await clickAt("#edit-layer-text");
    check(!await editing(), "the editor is open");
    for (const [key, code] of [["Backspace", 8], ["Delete", 46]]) { await special(key, code); await settled(); }
    check(JSON.stringify((await read()).layers).includes(id.t), "the layer is deleted");
  });
  // Another client changes the state while the menu is open, so the command opens no field.
  const NO_FIELD = {
    "Edit text": [() => grouped([0]), async () => edit({ op: "rotate", id: (await read()).layers.find((one) => one.type === "group").id, degrees: 20 }), () => {}],
    "Rename in Layers": [() => clickAt(`.layer-hitbox[data-id="${id.t}"]`), () => edit({ op: "setLocked", id: id.t, locked: true }), () => edit({ op: "setLocked", id: id.t, locked: false })],
  };
  for (const [label, [prepare, before, after]] of Object.entries(NO_FIELD)) await testCase(`${label} in the menu opens no field after a change of another client: the layer stays until a press on it`, async (check) => {
    const there = async () => JSON.stringify((await read()).layers).includes(id.t);
    await prepare();
    await settled();
    await openMenu();
    await before();
    await pause(300);
    await choose(label);
    await settled();
    check(!await page.evaluate(`Boolean(document.querySelector(".layer-rename, .inline-text-editor"))`), "a field shows");
    await after();
    await pause(300);
    for (const [key, code] of [["Backspace", 8], ["Delete", 46], ["ArrowRight", 39], ["Backspace", 8]]) { await special(key, code); await settled(); }
    check(await there(), "the layer is deleted");
    if (!await there()) return;
    await page.click("#layers-tab");
    await clickAt(`.layer[data-id="${id.t}"] .name`);
    await special("Backspace", 8);
    await settled();
    check(!await there(), "after a press on the layer, Backspace does not delete it");
  });

  // Enter on a button that the person reached with Tab presses the button, also
  // while a text layer is selected.
  const indicator = () => page.evaluate(`document.querySelector("#page-indicator").textContent.trim()`);
  const BY_ENTER = {
    "a preset": [styled, PRESET, async () => layer(await read(), "t").opacity === 0.8],
    "an effect up": [styled, UP, async () => layer(await read(), "t").effects[0].type === "brightness"],
    "a list": [styled, "[data-picker=blend]", () => page.evaluate(`Boolean(document.activeElement.closest("[role=dialog], [role=listbox], [role=menu]"))`)],
    "the next page": [() => select("t"), "#page-next", async () => await indicator() === "2 / 2"],
    "a page beside": [() => select("t"), BESIDE, async () => (await pagesOf()).length === 3],
    "zoom": [async () => { await select("t"); await page.click("#zoom-100"); }, "#zoom-in", () => page.evaluate(`document.querySelector("#zoom-value").textContent.trim() === "120%"`)],
    "undo of an agent step": [async () => { await edit({ op: "rename", id: id.c, name: "Theirs" }); await select("t"); await page.click("#activity-tab"); await wait(`${visible(".activity-undo")}?.disabled === false`, "an undo"); }, ".activity-undo", async () => layer(await read(), "c").name === "c"],
  };
  for (const [name, [prepare, button, done]] of Object.entries(BY_ENTER)) await testCase(`Enter after Tab on ${name} presses it`, async (check) => {
    await prepare();
    await settled();
    await tabTo(button);
    await pressKey("Enter");
    await settled();
    check(!await editing(), "the text editor opened");
    check(await done(), "the button was not pressed");
  });
  await testCase("Enter on an item of the menu of a layer presses the item", async (check) => {
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await special("F10", 121, { modifiers: 8 });
    await wait(visible("#context-menu [role=menuitem]"), "the menu");
    const index = await page.evaluate(`[...document.querySelectorAll("#context-menu [role=menuitem]:not(:disabled)")].findIndex((one) => one.textContent.trim() === "Duplicate")`);
    for (let left = index; left > 0; left -= 1) await special("ArrowDown", 40);
    await pressKey("Enter");
    await settled();
    check(!await editing() && (await read()).layers.length === 5, `the editor is ${await editing() ? "open" : "closed"}, and there are ${(await read()).layers.length} layers`);
  });
  // After a press with the mouse, and on the page, Enter is for the layer.
  const FOR_TEXT = {
    "a press on zoom": () => clickAt("#zoom-in"), "a press on a preset": async () => { await styled(); await clickAt(PRESET); await settled(); },
    "Tab to a handle": () => tabTo(".resize-handle.handle-e"), "a press on the text": () => clickAt(`.layer-hitbox[data-id="${id.t}"]`),
  };
  for (const [name, go] of Object.entries(FOR_TEXT)) await testCase(`Enter after ${name} opens the text`, async (check) => {
    await select("t");
    await settled();
    await go();
    await pressKey("Enter");
    check(await editing(), "the text editor is not open");
  });

  // Something opens and closes, and the button has the keyboard again. A Tab in
  // it does not say how the person came to the button.
  const OPENS = {
    "the command search": { button: "#undo", before: async () => { await special("ArrowRight", 39); await settled(); await special("ArrowRight", 39); await settled(); }, press: false, open: openSearch, middle: "#command-search" },
    "the settings": { button: "#settings", open: () => wait(visible("#settings-close"), "the settings") },
    "the export": { button: "#export", open: () => wait(visible("#export-confirm"), "the export"), middle: "#export-summary" },
    "the project menu": { button: "#project-add", open: () => wait(`document.querySelector('#project-options [data-project-id="other"]')`, "the menu"), middle: "#project-search" },
    "the page menu": { button: ".page-controls button[aria-haspopup]", open: () => wait(visible("[role=menuitem]"), "the menu") },
    "a list in Properties": { prepare: styled, button: "[data-picker=blend]", open: () => wait(`document.activeElement.closest(".inspector-picker-options, [role=dialog], [role=listbox], [role=menu]")`, "the list") },
    "a drawer": { button: "#add-shape", open: () => wait(DRAWER, "the drawer"), middle: "#add-panel-title" },
    "a cancelled question": { button: "#undo", before: async () => { await edit({ op: "rename", id: id.c, name: "Theirs" }); await pause(250); }, open: () => wait(visible("[data-step-cancel]"), "the question") },
  };
  await run(`window.pressed = 0; window.addEventListener("click", () => { window.pressed += 1; }, true);`);
  for (const [name, one] of Object.entries(OPENS)) for (const came of ["a press", "Tab"]) for (const between of ["nothing", "Tab", "a press"]) {
    if (between === "a press" && !one.middle) continue;
    const text = came === "a press" || between === "a press";
    await testCase(`Enter after ${came} on a button, ${name} with ${between} in it, and Escape ${text ? "opens the text" : "presses the button"}`, async (check) => {
      try {
        await one.prepare?.();
        await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
        await settled();
        await one.before?.();
        if (came === "Tab") { await tabTo(one.button); if (one.press !== false) await pressKey(" "); }
        else { await clickAt(one.button); await settled(); }
        await one.open();
        await pause(200);
        if (between === "Tab") { await tab(); await pause(80); }
        if (between === "a press") await clickAt(one.middle);
        await special("Escape", 27);
        await pause(300);
        await settled();
        check(await page.evaluate(`document.activeElement.matches(${JSON.stringify(one.button)})`), `the keyboard is on ${await holder()}`);
        await run("window.pressed = 0;");
        await pressKey("Enter");
        await pause(100);
        const pressed = await page.evaluate("window.pressed");
        check(await editing() === text && Boolean(pressed) !== text, `the text editor is ${await editing() ? "open" : "closed"}, and there are ${pressed} presses`);
      } finally {
        for (let left = 2; left > 0; left -= 1) { await special("Escape", 27); await pause(200); }
        await closeDrawer();
      }
    });
  }

  // A key that is still down is no second press.
  const holdEnter = async () => {
    const down = (more) => page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", text: "\r", windowsVirtualKeyCode: 13, ...more });
    await down();
    for (let left = 6; left > 0; left -= 1) { await pause(50); await down({ autoRepeat: true }); }
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
    await settled();
  };
  await testCase("a held Enter on undo makes one step", async (check) => {
    for (let left = 3; left > 0; left -= 1) { await moveB(); await settled(); }
    await tabTo("#undo");
    await holdEnter();
    check(layer(await read(), "b").transform.x === 302, `b is at ${layer(await read(), "b").transform.x}`);
  });
  await testCase("a held Enter on a shape of the Add panel adds one shape", async (check) => {
    await clickAt("#add-shape");
    await tabTo('[data-shape="rect"]');
    await holdEnter();
    check((await read()).layers.length === 5, `${(await read()).layers.length} layers`);
  });
  await testCase("a held Enter on the page opens the text and does not change it", async (check) => {
    await clickAt(`.layer-hitbox[data-id="${id.t}"]`);
    await holdEnter();
    check(await editorText() === "Start", `the editor has ${JSON.stringify(await editorText())}`);
  });
  await testCase("a held Enter on a list opens it and chooses nothing", async (check) => {
    await styled();
    await select("a");
    await settled();
    await tabTo("[data-picker=effects]");
    await holdEnter();
    check(!layer(await read(), "a").effects?.length, `an effect: ${JSON.stringify(layer(await read(), "a").effects)}`);
  });

  // Cancel in a small form.
  const slot = async () => {
    await edit({ op: "defineSlot", slot: { name: "title", layer: id.t, kind: "text" } });
    await properties();
    for (let tries = 0; tries < 20 && !await page.evaluate(`Boolean(${visible(".slot-edit")})`); tries += 1) { await select("c"); await properties(); }
  };
  await testCase("a held Enter on Edit of a slot opens the form and does not send it", async (check) => {
    await slot();
    await tabTo(".slot-edit");
    await holdEnter();
    check(await page.evaluate(`Boolean(${visible(".slot-edit-name")})`), "the form is not open");
    await special("Escape", 27);
  });
  await testCase("Enter on Cancel of a slot changes nothing", async (check) => {
    await slot();
    await clickAt(".slot-edit");
    await wait(visible(".slot-edit-name"), "the form");
    await run(`type(${visible(".slot-edit-name")}, "other");`);
    await tabTo("[id^=slot-edit-cancel]");
    await pressKey("Enter");
    await settled();
    check((await read()).slots.map((one) => one.name).join() === "title", `the slots are ${(await read()).slots.map((one) => one.name)}`);
    check(!await page.evaluate(`Boolean(${visible(".slot-edit-name")})`) && !await editing(), "the form is open, or the text editor");
  });
  await testCase("Enter on Cancel of a name dialog saves nothing", async (check) => {
    await styled();
    const presets = (await read()).presets?.length;
    await clickAt("[id^=preset-save]");
    await wait(visible("#name-dialog-input"), "the dialog");
    await pause(250);
    await run(`type(document.querySelector("#name-dialog-input"), "three");`);
    await tab();
    check(await page.evaluate(`document.activeElement.textContent`) === "Cancel", "Tab came to another control");
    await pressKey("Enter");
    await settled();
    check((await read()).presets?.length === presets, "a preset was saved");
    check(!await page.evaluate(`Boolean(${visible("#name-dialog-input")})`), "the dialog is open");
  });

  // A tap selects a layer. Only a long press opens its menu.
  await testCase("a tap on a layer that is not selected opens no menu", async (check) => {
    await select("a");
    await tap(await centre("b"));
    await wait(`document.querySelector('.layer.selected[data-id="${id.b}"]')`, "the selection");
    await pause(800);
    check(!await page.evaluate(`Boolean(document.querySelector("#context-menu [role=menuitem]")?.getClientRects().length)`), "the menu opened");
    const point = await centre("c");
    await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [point] });
    await pause(800);
    const open = await page.evaluate(`Boolean(document.querySelector("#context-menu [role=menuitem]")?.getClientRects().length)`);
    await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    check(open, "a long press opens no menu");
    await run(`document.querySelector("#context-menu").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));`);
  });

  // A person puts a backup in the place of the open project.
  await testCase("the project folder is replaced by its backup", async (check) => {
    const folder = join(workspace, "projects", "deck"), backup = join(workspace, "backup"), away = join(workspace, "away");
    const x = async () => layer(await read(), "b").transform.x;
    const start = await x();
    cpSync(folder, backup, { recursive: true });
    await moveB();
    await quiet();
    check(await x() === start + 1, "the move before is not saved");
    renameSync(folder, away);
    renameSync(backup, folder);
    await moveB();
    await quiet();
    await pause(500);
    const said = await page.evaluate("gate.said.join()");
    check(/folder of this project was replaced/.test(said), `no message: ${said}`);
    await page.reload();
    await wait(`document.querySelector('.layer-hitbox[data-id="${id.b}"]')`, "the project after the reload");
    await run(PREPARE);
    await quiet();
    check(await x() === start, `the backup has b at ${await x()} and not at ${start}`);
    await moveB();
    await quiet();
    check(await x() === start + 1 && (await spoken()).length === 0, `the edit after the reload: ${await x()}, ${await page.evaluate("gate.said.join()")}`);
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
