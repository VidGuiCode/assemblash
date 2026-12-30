// Browser acceptance for the layout guides: columns and a grid from a dialog.
//
// Each case has its own project. The keys and the mouse are real input of the
// browser, so a key goes where the focus is. The check counts the journal
// entries and the requests, and it compares the complete list of the guides.
//
//   node scripts/layout_guides_browser.mjs --binary <assemblash> \
//     --workspace <fresh folder> --output <result.json>
//
//   --ui <folder>    use this interface build, not the embedded one
//   --part 1/3       run each third case, to run the parts side by side
//   --only <text>    run only the cases with a name that matches
//   --shots <folder> write a screenshot of each theme, language and width
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startBrowser } from "../ui/browser-harness.mjs";
import { cli, pause, serve, serveInterface } from "./page_view_server.mjs";

const options = Object.fromEntries(process.argv.slice(2).reduce((all, value, index, args) => {
  if (value.startsWith("--")) all.push([value.slice(2), args[index + 1]]);
  return all;
}, []));
for (const key of ["binary", "workspace", "output"]) assert.ok(options[key], `Require --${key}`);
const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const binary = resolve(options.binary), workspace = resolve(options.workspace), output = resolve(options.output);
assert.ok(!existsSync(join(workspace, "projects")), "Use a fresh workspace");
mkdirSync(dirname(output), { recursive: true });
if (options.shots) mkdirSync(options.shots, { recursive: true });
const [part, parts] = (options.part ?? "1/1").split("/").map(Number);
assert.ok(part >= 1 && part <= parts, "Use --part as 1/3");

const v = (position, more = {}) => ({ axis: "vertical", position, ...more });
const h = (position) => ({ axis: "horizontal", position });
const equal = (left, right) => JSON.stringify(left) === JSON.stringify(right);
const inset = (left, right = left, top = left, bottom = right) => ({ top, right, bottom, left });
const actor = { kind: "agent", name: "layout-check" };
const CTRL = 2, SHIFT = 8;
const CODES = { Enter: 13, Escape: 27, Tab: 9, " ": 32, Delete: 46, Backspace: 8, ArrowRight: 39, ArrowLeft: 37, z: 90, y: 89, k: 75, a: 65 };

cli(binary, "workspace", "--workspace", workspace);
cli(binary, "font", "add", join(repo, "crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf"), "--license", "OFL-1.1", "--font-store", join(workspace, "fonts"));
writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\n");
const result = { check: "layoutGuides", ok: false, cases: {} };
const failures = [];
const server = await serve(binary, workspace);
let front, browser;

async function call(project, path, body) {
  const response = await fetch(`${server.base}/api/projects/${project}${path}`, body === undefined ? undefined
    : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const answer = await response.json();
  assert.ok(response.ok, `${path}: ${JSON.stringify(answer)}`);
  return answer;
}
const folder = (id) => join(workspace, "projects", id);
const entries = (id) => { const file = join(folder(id), "history/journal.jsonl"); return existsSync(file) ? readFileSync(file, "utf8").split("\n").filter(Boolean).length : 0; };

const cases = [];
/** `canvas` is what the file of the project has at the start, `raw` changes its text. */
const testCase = (name, setup, body) => cases.push({ name, setup, body });

// --- the cases -----------------------------------------------------------------

testCase("each layout is one step, and undo brings the exact list back", { size: [1440, 900], canvas: { margins: inset(72), guides: [v(500, { label: "old" }), h(9000), v(20)] } }, async (at) => {
  const old = await at.guides();
  for (const [layout, area, wanted] of [
    ["columns3", "page", [v(480), v(960)]],
    ["columns12", "safe", [72, 180, 288, 396, 504, 612, 720, 828, 936, 1044, 1152, 1260, 1368].map((one) => v(one))],
    ["grid3", "safe", [v(72), v(504), v(936), v(1368), h(72), h(324), h(576), h(828)]],
    ["grid3", "page", [v(480), v(960), h(300), h(600)]],
  ]) {
    const before = entries(at.id), list = await at.guides();
    await at.openDialog();
    await at.choose(layout, area);
    const text = await at.dialog();
    at.check(text.lines === wanted.length && text.replaces.includes(`${list.length}`) && text.apply === "Replace guides" && !text.off, `the dialog says ${JSON.stringify(text)}`);
    if (equal(list, old)) at.check(/1 of them is outside/.test(text.replaces) && /Undo/.test(text.replaces), `outside: ${text.replaces}`);
    at.sent.length = 0;
    await at.click("[data-layout-apply]");
    await at.closed();
    await at.quiet();
    at.check(equal(await at.guides(), wanted), `${layout} ${area}: ${JSON.stringify(await at.guides())}`);
    at.check(entries(at.id) === before + 1 && at.sent.length === 1, `one step, one request: ${entries(at.id) - before} ${at.sent}`);
    at.check(await at.focus() === "guides-layout", `the focus is at ${await at.focus()}`);
  }
  await at.click("#undo"); await at.quiet();
  await at.click("#redo"); await at.quiet();
  at.check(equal(await at.guides(), [v(480), v(960), h(300), h(600)]), "redo");
  for (let step = 0; step < 4; step += 1) { await at.click("#undo"); await at.quiet(); }
  at.check(equal(await at.guides(), old), `four undos: ${JSON.stringify(await at.guides())}`);
});

testCase("nothing is sent without a confirmation", { canvas: { margins: inset(30), guides: [v(10)] }, layer: true }, async (at) => {
  await at.click("#zoom-100");
  for (const from of ["button", "command"]) for (const close of ["cancel", "Escape", "cross"]) {
    if (from === "button") await at.openDialog(); else await at.command();
    await at.choose("grid3", "safe");
    if (close === "cancel") await at.click("[data-layout-cancel]");
    else if (close === "Escape") await at.key("Escape");
    else await at.click("#layout-guides .mantine-Modal-close");
    await at.closed();
    at.check(await at.focus() === "guides-layout", `${from}, ${close}: the focus is at ${await at.focus()}`);
  }
  at.check(!at.sent.length && equal(await at.guides(), [v(10)]), `a request went out: ${at.sent}`);
  // Each opening starts from the same choice.
  await at.openDialog();
  const text = await at.dialog();
  at.check(text.name === "columns3" && text.area === "page", `the first choice is ${text.name} ${text.area}`);
  await at.key("Escape");
});

testCase("the same layout is not written again", { size: [900, 600], canvas: { guides: [v(600), v(300, { label: "one" })] } }, async (at) => {
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", background: "#eeeeee" } });
  await at.openDialog();
  let text = await at.dialog();
  at.check(text.off && /already/.test(text.problem), `the state is ${JSON.stringify(text)}`);
  await at.key("Tab", 0, 4);
  await at.key("Enter");
  await at.key("Escape");
  await at.closed();
  at.check(!at.sent.length, "a request went out");
  await at.openDialog();
  await at.choose("columns12");
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  await at.openDialog();
  await at.choose("columns12");
  text = await at.dialog();
  at.check(text.off, "the second time is on");
  await at.key("Escape");
  await at.click("#undo"); await at.quiet();
  at.check(equal(await at.guides(), [v(600), v(300, { label: "one" })]), "undo took a different step");
});

testCase("a kept line keeps its unknown keys, and unknown entries stay", { size: [900, 600], canvas: { guides: [{ axis: "diagonal", position: 77777 }, v(300, { label: "one" }), "text", v(4000), { x: { y: [66666] } }] },
  raw: (text) => text.replace("77777", "45.0").replace("66666", "2.0") }, async (at) => {
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  at.check(equal(await at.guides(), [{ axis: "diagonal", position: 45 }, "text", { x: { y: [2] } }, v(300, { label: "one" }), v(600)]), JSON.stringify(await at.guides()));
  await at.click("#undo"); await at.quiet();
  at.check((await at.guides()).length === 5 && readFileSync(join(folder(at.id), "document.json"), "utf8").includes("45.0"), "undo restores 45.0");
});

testCase("no room beside the entries of another program", { size: [1440, 900], canvas: { margins: inset(72), guides: Array.from({ length: 188 }, (_, id) => ({ id })) } }, async (at) => {
  await at.openDialog();
  await at.choose("columns12", "page");
  at.check(!(await at.dialog()).off, "11 lines fit");
  await at.choose("columns12", "safe");
  const text = await at.dialog();
  at.check(text.off && /188/.test(text.problem) && /200/.test(text.problem), JSON.stringify(text));
  await at.key("Escape");
});

testCase("guides that are not a list", { canvas: { guides: "grid" } }, async (at) => {
  await at.canvasPanel();
  at.check(!await at.has("#guides-layout"), "the button shows");
  await at.command();
  const text = await at.dialog();
  at.check(text.off && /cannot read/.test(text.problem) && !text.preview, JSON.stringify(text));
  await at.key("Escape"); await at.closed();
  at.check(!at.sent.length && await at.guides() === "grid" && await at.focus() === "canvas", `the focus is at ${await at.focus()}`);
});

testCase("a layout that does not fit", { size: [10, 10] }, async (at) => {
  await at.openDialog();
  await at.choose("columns12");
  const text = await at.dialog();
  at.check(text.off && /does not fit/.test(text.problem), JSON.stringify(text));
  await at.key("Escape");
});

testCase("no margins, then margins that go away", { size: [900, 600] }, async (at) => {
  const margins = (value) => call(at.id, "/operations", { actor, operation: { op: "updateCanvas", ...(value ? { margins: value } : { margins: null }) } });
  await at.openDialog();
  at.check((await at.dialog()).safeOff, "the safe area can be chosen without margins");
  await margins(inset(30));
  await at.wait(`!document.querySelector('#layout-guides input[value="safe"]').disabled`, "the new margins");
  await at.choose("columns3", "safe");
  // The keyboard is on the area that goes off.
  await margins(null);
  await at.wait(`document.querySelector('#layout-guides [data-fact="problem"]')`, "the message");
  const text = await at.dialog();
  at.check(text.off && /no safe area/.test(text.problem) && text.alert && text.inside, JSON.stringify(text));
  await at.choose("columns3", "page");
  at.check(!(await at.dialog()).off && !(await at.dialog()).alert, `a new choice does not help: ${await at.page.evaluate('document.querySelector("[data-layout-key]").dataset.layoutKey')} ${JSON.stringify(await at.dialog())}`);
  await at.key("Escape");
});

for (const [what, change] of [["a guide", { guides: [v(10), v(77)] }], ["the size", { width: 960 }], ["the margins", { margins: inset(12) }]]) {
  testCase(`another client changes ${what} while the dialog is open`, { size: [900, 600], canvas: { guides: [v(10)] }, layer: true }, async (at) => {
    await at.command();
    await at.focusApply();
    const theirs = async () => { await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", ...change } }); };
    await theirs();
    await at.wait(`document.querySelector('#layout-guides [data-fact="changed"]')`, "the alert");
    const calm = JSON.stringify(await at.document());
    let text = await at.dialog();
    at.check(text.inside && await at.focus() === "changed" && /Check the preview/.test(text.alert), `the focus is at ${await at.focus()}`);
    for (const [key, modifiers] of [["Enter"], [" "], ["z", CTRL], ["Delete"], ["ArrowRight"], ["z", CTRL | SHIFT]]) await at.key(key, modifiers);
    await pause(300);
    at.check(!at.sent.length && JSON.stringify(await at.document()) === calm, `a key did something: ${at.sent}`);
    for (let press = 0; press < 12; press += 1) { await at.key("Tab"); if (!(await at.dialog()).inside) at.check(false, `Tab ${press} left the dialog`); }
    // Now the person sees the new page, and confirms this one.
    const guides = await at.guides();
    await at.click("[data-layout-apply]");
    await at.closed(); await at.quiet();
    const width = change.width ?? 900;
    at.check(equal(await at.guides(), [v(width / 3), v((width * 2) / 3)]), JSON.stringify(await at.guides()));
    await at.click("#undo"); await at.quiet();
    at.check(equal(await at.guides(), guides), "undo");
  });
}

testCase("a press that began before the change does not count", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  for (const kind of ["mouse", "space"]) {
    await at.openDialog();
    await at.focusApply();
    const place = await at.place("[data-layout-apply]");
    if (kind === "mouse") { await at.mouse("mouseMoved", place); await at.mouse("mousePressed", place, 1); } else await at.keyDown(" ");
    await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", guides: [v(kind === "mouse" ? 11 : 12)] } });
    await at.wait(`document.querySelector('#layout-guides [data-fact="changed"]')`, "the alert");
    if (kind === "mouse") await at.mouse("mouseReleased", await at.place("[data-layout-apply]"), 1); else await at.keyUp(" ");
    await pause(200);
    at.check(!at.sent.length && await at.isOpen(), `${kind}: ${at.sent}`);
    await at.key("Escape"); await at.closed();
  }
});

testCase("a finger, a second pointer and another key during a press", { size: [900, 600], canvas: { guides: [v(10)] }, layer: true }, async (at) => {
  const touch = (type, points = []) => at.page.send("Input.dispatchTouchEvent", { type, touchPoints: points });
  const calm = JSON.stringify(await at.document());
  const nothing = async (what) => {
    await pause(200);
    at.check(!at.sent.length && await at.isOpen() && (await at.dialog()).inside, `${what}: ${at.sent}`);
    if (!await at.isOpen()) await at.openDialog();
  };
  await at.openDialog();
  await at.focusApply();
  await at.keyDown(" "); await at.key("Tab"); await at.keyUp(" ");
  await nothing("Tab during Space");
  await at.focusApply();
  await at.keyDown(" "); await at.key("Delete"); await at.page.evaluate(`document.querySelector("[data-layout-cancel]").focus()`); await at.keyUp(" ");
  await nothing("the focus goes to Cancel during Space");
  const apply = await at.place("[data-layout-apply]");
  // The release is beside the button.
  await at.mouse("mousePressed", apply, 1); await at.mouse("mouseReleased", { x: apply.x, y: apply.y - 80 }, 1);
  await nothing("a release beside the button");
  await touch("touchStart", [{ ...apply, id: 1 }]); await touch("touchCancel");
  await nothing("a finger that is lost");
  // The page changes below the finger.
  await touch("touchStart", [{ ...apply, id: 1 }]);
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", guides: [v(11)] } });
  await at.wait(`document.querySelector('#layout-guides [data-fact="changed"]')`, "the alert");
  await touch("touchEnd");
  await nothing("a change below the finger");
  // A tap beside the dialog does not close it. A tap on the button is one layout, also with a second finger.
  await touch("touchStart", [{ x: 5, y: 500, id: 1 }]); await touch("touchEnd");
  await nothing("a tap beside the dialog");
  const now = await at.place("[data-layout-apply]");
  await touch("touchStart", [{ ...now, id: 1 }]); await touch("touchEnd");
  await touch("touchStart", [{ ...now, id: 2 }]); await touch("touchEnd");
  await at.closed(); await at.quiet();
  at.check(at.sent.length === 1 && equal(await at.guides(), [v(300), v(600)]), `${at.sent} ${JSON.stringify(await at.guides())}`);
  await at.click("#undo"); await at.quiet();
  at.check(equal(await at.guides(), [v(11)]) && JSON.stringify((await at.document()).layers) === JSON.stringify(JSON.parse(calm).layers), "the first state");
});

const theirs = (at, position) => call(at.id, "/operations", { actor, operation: { op: "updateCanvas", guides: [v(position)] } });
const alerted = (at) => at.wait(`document.querySelector('#layout-guides [data-fact="changed"]')`, "the alert");

for (const key of ["Tab", "ArrowRight"]) testCase(`a finger is down, the page changes, then ${key}, then the finger goes up`, { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  const touch = (type, touchPoints = []) => at.page.send("Input.dispatchTouchEvent", { type, touchPoints });
  await at.openDialog();
  // The message moves the buttons down. The finger stays, and is on the button before and after.
  const apply = await at.place("[data-layout-apply]");
  await touch("touchStart", [{ x: apply.x, y: apply.y + 13, id: 1 }]);
  await theirs(at, 701);
  await alerted(at);
  await at.key(key);
  at.check(await at.page.evaluate(`document.elementFromPoint(${apply.x}, ${apply.y + 13})?.closest("[data-layout-apply]") !== null`), "the finger is not on the button");
  await touch("touchEnd");
  await pause(400); await at.quiet();
  at.check(!at.sent.length && await at.isOpen() && equal(await at.guides(), [v(701)]), `${at.sent} ${JSON.stringify(await at.guides())}`);
  await at.key("Escape"); await at.closed();
});

testCase("a press on a choice from before a change chooses nothing", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  const radio = '[data-layout-key] input[value="columns12"]';
  for (const [at2, kind] of ["mouse", "space", "label"].entries()) {
    await at.openDialog();
    const target = kind === "label" ? '[data-layout-key] label[for="' + await at.page.evaluate(`document.querySelector('${radio}').id`) + '"]' : radio;
    if (kind === "space") { await at.page.evaluate(`document.querySelector('${radio}').focus()`); await at.keyDown(" "); }
    else { const place = await at.place(target); await at.mouse("mouseMoved", place); await at.mouse("mousePressed", place, 1); }
    await theirs(at, 701 + at2);
    await alerted(at);
    if (kind === "space") await at.keyUp(" "); else await at.mouse("mouseReleased", await at.place(target), 1);
    await pause(100);
    const seen = await at.dialog();
    at.check(seen.name === "columns3" && /Check the preview/.test(seen.alert), `${kind}: ${JSON.stringify(seen)}`);
    // A new press chooses, and takes the message away.
    await at.tap(target); await pause(60);
    const next = await at.dialog();
    at.check(next.name === "columns12" && !next.alert, `${kind}, again: ${JSON.stringify(next)}`);
    await at.key("Escape"); await at.closed();
  }
  at.check(!at.sent.length, `${at.sent}`);
});

testCase("a click without a press is for what shows now", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  await at.openDialog();
  await at.tap('[data-layout-key] input[value="columns12"]');
  await theirs(at, 701);
  await alerted(at);
  await at.page.evaluate(`document.querySelector("[data-layout-apply]").click()`);
  await at.closed(); await at.quiet();
  at.check(at.sent.length === 1 && (await at.guides()).length === 11, `${at.sent} ${JSON.stringify(await at.guides())}`);
});

for (const answer of ["Escape", "confirm"]) testCase(`the question about the undo of another client, and the dialog: ${answer}`, { size: [900, 600] }, async (at) => {
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  await at.page.evaluate("gate.hold = true");
  await at.click("#undo");
  await at.wait("gate.held.length", "the undo");
  await at.openDialog();
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", guides: [v(77)] } });
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.wait(`document.querySelector("[data-step-confirm]")?.getClientRects().length`, "the question");
  await pause(200);
  const seen = await at.page.evaluate(`(() => { const box = document.querySelector("[data-step-confirm]").getBoundingClientRect();
    return { top: Boolean(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)?.closest("[data-step-confirm]")), layout: Boolean(layoutDialog()), inside: Boolean(document.activeElement.closest('[role="dialog"]')) }; })()`);
  at.check(seen.top && !seen.layout && seen.inside, JSON.stringify(seen));
  if (answer === "Escape") {
    await at.key("Escape");
    await at.wait(`!document.querySelector("[data-step-confirm]")`, "the answer");
    await pause(100);
    at.check(equal(await at.guides(), [v(77)]) && await at.focus() !== "BODY", `the focus is at ${await at.focus()}`);
  } else {
    await at.click("[data-step-confirm]");
    await at.quiet(); await pause(200);
    at.check(equal(await at.guides(), [v(300), v(600)]), JSON.stringify(await at.guides()));
  }
});

// --- the steps of the review of this version ------------------------------------

const finger = (at) => (type, touchPoints = []) => at.page.send("Input.dispatchTouchEvent", { type, touchPoints });
const release = async (at) => { await finger(at)("touchEnd"); await pause(400); await at.quiet(); };

for (const where of ["page", "project", "opening"]) testCase(`a finger is down on Apply, and goes up in a new dialog of another ${where} of the same size`, { size: [900, 600], pages: where === "page" }, async (at) => {
  const other = "zz-other", same = where !== "project";
  const all = async () => JSON.stringify([await call(at.id, "/pages").catch(() => null), await at.guides(), await call(other, "/document").then((doc) => doc.canvas.guides)]);
  if (!same) {
    await at.click("#project-add");
    await at.wait(`document.querySelector('#project-options [data-project-id="${other}"]')`, "the other project");
    await at.click(`#project-options [data-project-id="${other}"]`);
    await at.wait(`document.querySelector('[role=tab][data-tab-id="${other}"][aria-selected=true]')`, "the other tab");
    await at.click(`[role=tab][data-tab-id="${at.id}"]`);
    await at.wait(`document.querySelector('[role=tab][data-tab-id="${at.id}"][aria-selected=true]')`, "the first tab");
    await at.quiet();
  }
  const calm = await all();
  await at.openDialog();
  const apply = await at.place("[data-layout-apply]");
  await finger(at)("touchStart", [{ ...apply, id: 1 }]);
  await pause(80);
  if (where === "opening") { await at.key("Escape"); await at.closed(); await at.command(); }
  else {
    if (same) await at.page.evaluate(`document.querySelector("#page-next").click()`);
    else await at.page.evaluate(`document.querySelector('[role=tab][data-tab-id="${other}"]').click()`);
    await at.closed(); await at.quiet();
    await at.command();
  }
  await pause(150);
  at.check(await at.page.evaluate(`document.elementFromPoint(${apply.x}, ${apply.y})?.closest("[data-layout-apply]") !== null`), "the finger is not on the button");
  await release(at);
  at.check(!at.sent.some((one) => /operations/.test(one)) && await at.isOpen() && await all() === calm, `${at.sent}`);
  // A new press is for this dialog.
  await finger(at)("touchStart", [{ ...await at.place("[data-layout-apply]"), id: 2 }]); await finger(at)("touchEnd");
  await at.closed(); await at.quiet();
  at.check(at.sent.filter((one) => /operations/.test(one)).length === 1, `a new press: ${at.sent}`);
  // The other cases use this project too.
  if (!same) await call(other, "/operations", { actor, operation: { op: "updateCanvas", guides: null } });
});

testCase("a finger is down on Apply, and a key changes the choice", { size: [900, 600], canvas: { margins: inset(30) } }, async (at) => {
  for (const [name, key] of [["layout-name", "ArrowRight"], ["layout-area", "ArrowRight"]]) {
    await at.openDialog();
    await at.page.evaluate(`document.querySelector('[data-layout-key] input[name="${name}"]:checked').focus()`);
    const apply = await at.place("[data-layout-apply]");
    await finger(at)("touchStart", [{ ...apply, id: 1 }]);
    await pause(60);
    const before = JSON.stringify(await at.dialog());
    await at.key(key); await pause(60);
    at.check(JSON.stringify(await at.dialog()) !== before, `${name}: the key chose nothing`);
    await release(at);
    at.check(!at.sent.length && await at.isOpen() && !await at.guides(), `${name}: ${at.sent}`);
    await at.key("Escape"); await at.closed();
  }
});

testCase("a finger is down in the layout dialog, and goes up on the question about a step of another page", { size: [900, 600], pages: true }, async (at) => {
  const second = async () => (await call(at.id, "/pages")).pages.find((page) => page.pageId !== at.first)?.pageId;
  at.first = (await at.document()).id;
  const other = await second();
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  await at.page.evaluate("gate.hold = true");
  await at.click("#undo");
  await at.wait("gate.held.length", "the undo");
  await at.openDialog();
  await finger(at)("touchStart", [{ x: 840, y: 547, id: 1 }]);
  await call(at.id, `/operations`, { pageId: other, actor, operation: { op: "updateCanvas", guides: [v(77)] } });
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.wait(`document.querySelector("[data-step-confirm]")?.getClientRects().length`, "the question");
  await pause(200);
  const box = await at.place("[data-step-confirm]");
  // The place of the button follows the texts. The finger of the review was on it.
  (result.finger ??= {}).confirm = box;
  at.check(await at.page.evaluate(`document.elementFromPoint(840, 547)?.closest("[data-step-confirm]") !== null`), `the finger is not on the button at ${JSON.stringify(box)}`);
  const sent = at.sent.length;
  await release(at);
  const guides = (await call(at.id, `/document?pageId=${other}`)).canvas.guides;
  at.check(at.sent.length === sent && equal(guides, [v(77)]) && await at.has("[data-step-confirm]"), `${at.sent} ${JSON.stringify(guides)}`);
  // The answer at once, with a new press.
  await at.tap("[data-step-confirm]"); await at.quiet(); await pause(200);
  at.check(!(await call(at.id, `/document?pageId=${other}`)).canvas.guides, "the answer did nothing");
});

for (const [kind, canvas] of [["beside a number with a point", { guides: [{ other: 45 }, v(300, { code: 0 })] }], ["alone", { guides: [v(300, { code: 0 })] }], ["in an unknown entry", { guides: [{ other: 0 }] }]]) {
  testCase(`a whole number that the browser cannot have, ${kind}: no guide edit changes it`, { size: [900, 600], canvas,
    raw: (text) => text.replace('"other": 45', '"other": 45.0').replace(/"(code|other)": 0/, '"$1": 9007199254740993') }, async (at) => {
    const text = () => readFileSync(join(folder(at.id), "document.json"), "utf8");
    const calm = text();
    at.check(calm.includes("9007199254740993"), "the file does not have the number");
    await at.page.evaluate(`type(document.querySelector("#guide-new-position"), "33")`);
    await at.key("Enter"); await pause(300); await at.quiet();
    at.check(/too large for a browser/.test(await at.page.evaluate(`document.querySelector("#guides-panel").textContent + document.querySelector("#status").textContent`)), "no message");
    await at.openDialog();
    const seen = await at.dialog();
    at.check(seen.off && /too large for a browser/.test(seen.problem) && !seen.replaces, JSON.stringify(seen));
    await at.key("Escape"); await at.closed();
    at.check(!at.sent.length && text() === calm, `${at.sent}`);
  });
}

for (const refusal of ["conflict", "drop"]) testCase(`a refused edit, a copy and an undo, all waiting: ${refusal}`, { size: [900, 600] }, async (at) => {
  // An own step, so Studio does not ask before it goes.
  await at.page.evaluate(`document.querySelector('[data-shape="rect"]').click()`);
  await at.quiet(); await at.canvasPanel();
  at.check((await at.document()).layers.length === 1, "no layer");
  const own = at.sent.length;
  await at.page.evaluate("gate.hold = true");
  await at.page.evaluate(`type(document.querySelector("#guide-new-position"), "20")`);
  await at.key("Enter");
  await at.wait("gate.held.length", "the guide");
  await at.click("#duplicate-project");
  await at.wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name");
  await at.page.evaluate(`type(document.querySelector("#name-dialog-input"), "${at.id}-no")`);
  await pause(50);
  await at.click("#name-dialog-confirm");
  await pause(80);
  await at.page.evaluate(`document.querySelector("#undo").click()`);
  if (refusal === "conflict") await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", background: "#dddddd" } });
  await at.page.evaluate(`gate.hold = false, gate.held.shift()('${refusal === "drop" ? "drop" : "pass"}')`);
  await at.quiet(); await pause(500);
  const now = await at.document();
  at.check(now.layers.length === 1 && !existsSync(folder(`${at.id}-no`)) && !at.sent.slice(own).some((one) => /undo/.test(one)), `${now.layers.length} layers, ${at.sent}`);
  at.check(/No copy was made/.test(await at.status()), await at.status());
});

testCase("eight dialogs and sixteen taps leave no listener", { size: [900, 600] }, async (at) => {
  await at.page.evaluate(`(() => { window.live = new Map(); const add = window.addEventListener, remove = window.removeEventListener; window.realListeners = [add, remove];
    window.addEventListener = function (type, run, how) { live.set(type, (live.get(type) ?? 0) + 1); return add.call(window, type, run, how); };
    window.removeEventListener = function (type, run, how) { live.set(type, (live.get(type) ?? 0) - 1); return remove.call(window, type, run, how); }; })()`);
  const count = () => at.page.evaluate(`JSON.stringify(["keydown", "keyup", "click", "pointerdown"].map((type) => live.get(type) ?? 0))`);
  await at.openDialog(); await at.tap("[data-layout-cancel]"); await at.closed(); await pause(50);
  const calm = await count();
  for (let turn = 0; turn < 8; turn += 1) { await at.openDialog(); await pause(40); await at.tap("[data-layout-cancel]"); await at.closed(); await pause(40); }
  at.check(await count() === calm, `${calm} listeners, then ${await count()}`);
  await at.page.evaluate("[window.addEventListener, window.removeEventListener] = realListeners");
});

testCase("a click of a tool with the pointer number 0 counts", { size: [900, 600] }, async (at) => {
  const tool = (selector) => at.page.evaluate(`document.querySelector('${selector}').dispatchEvent(new PointerEvent("click", { bubbles: true, cancelable: true }))`);
  await at.openDialog(); await tool("[data-layout-cancel]"); await at.closed();
  await at.openDialog(); await tool('[data-layout-key] input[value="columns12"]'); await pause(60);
  at.check((await at.dialog()).name === "columns12", "the choice"); await tool("[data-layout-apply]");
  await at.closed(); await at.quiet();
  at.check((await at.guides()).length === 11, "the layout");
});

testCase("a page that gets no frame during a change takes the next press", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  await at.openDialog();
  // As in a hidden tab: the browser runs timers, and no frame.
  await at.page.evaluate("window.realFrame = window.requestAnimationFrame, window.requestAnimationFrame = () => 0");
  await theirs(at, 701); await alerted(at);
  await theirs(at, 702);
  await at.wait(`document.querySelector('[data-layout-key]')?.dataset.layoutKey.includes("702")`, "the second change");
  await pause(400);
  await at.tap("[data-layout-apply]");
  await at.page.evaluate("window.requestAnimationFrame = realFrame");
  await at.closed(); await at.quiet();
  at.check(at.sent.length === 1 && equal(await at.guides(), [v(300), v(600)]), `${at.sent}`);
});

testCase("a choice, and a change of another client before the next frame: Apply waits", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  for (const first of ["choice", "change"]) {
    await at.openDialog(); await pause(100);
    // No frame comes, so the page counts the change as shown after its longest wait.
    await at.page.evaluate("window.realFrame = window.requestAnimationFrame, window.requestAnimationFrame = () => 0");
    const seen = `document.querySelector("[data-layout-key]").dataset.layoutKey.includes("${first === "choice" ? 701 : 702}")`;
    if (first === "choice") await at.tap('[data-layout-key] input[value="columns12"]');
    await theirs(at, first === "choice" ? 701 : 702); await at.wait(seen, "the change");
    if (first === "change") await at.page.evaluate(`document.querySelector('[data-layout-key] input[value="columns12"]').click()`);
    const now = await at.place("[data-layout-apply]");
    await at.mouse("mouseMoved", now); await at.mouse("mousePressed", now, 1); await at.mouse("mouseReleased", now, 1);
    at.check(!at.sent.length && await at.isOpen(), `${first}: ${at.sent}`);
    await at.page.evaluate("window.requestAnimationFrame = realFrame");
    await pause(350);
    await at.key("Escape"); await at.closed();
  }
});

testCase("a choice, and Apply at once", { size: [900, 600] }, async (at) => {
  for (const [how, count] of [["mouse", 11], ["keys", 4]]) {
    await at.openDialog();
    if (how === "mouse") { await at.tap('[data-layout-key] input[value="columns12"]'); await at.tap("[data-layout-apply]"); }
    else { await at.key("ArrowRight"); await at.key("ArrowRight"); await at.key("Tab"); await at.key("Tab"); await at.key("Tab"); await at.key("Enter"); }
    await at.closed(); await at.quiet();
    at.check((await at.guides()).length === count, `${how}: ${JSON.stringify(await at.guides())}`);
  }
});

testCase("the question about an undo is above the settings: one Escape closes one dialog", { size: [900, 600], layer: true }, async (at) => {
  await at.select(); await at.key("ArrowRight"); await at.quiet();
  await at.page.evaluate("gate.hold = true");
  await at.click("#undo");
  await at.wait("gate.held.length", "the undo");
  await at.tap("#settings");
  const settings = `document.querySelector('#settings-dialog')?.dataset.state === "open"`;
  await at.wait(settings, "the settings");
  await at.wait(`document.activeElement?.closest("#settings-dialog")`, "the focus in the settings");
  const before = await at.focus();
  await theirs(at, 77);
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.wait(`document.querySelector("[data-step-confirm]")?.getClientRects().length`, "the question"); await pause(150);
  await at.key("Escape"); await at.wait(`!document.querySelector("[data-step-confirm]")`, "the answer"); await pause(150);
  at.check(await at.page.evaluate(settings) && await at.focus() === before && before !== "BODY", `the focus was at ${before} and is at ${await at.focus()}`);
  await at.key("Escape"); await at.wait(`!(${settings})`, "the closed settings"); await pause(150);
  at.check(await at.focus() === "settings", `the focus is at ${await at.focus()}`);
});

testCase("the question about an undo: Enter at once cancels, and Tab and Enter at once undo", { size: [900, 600], layer: true }, async (at) => {
  for (const answer of ["cancel", "undo"]) {
    await at.select(); await at.key("ArrowRight"); await at.quiet();
    await at.page.evaluate("gate.hold = true");
    await at.click("#undo");
    await at.wait("gate.held.length", "the undo");
    await theirs(at, 77);
    await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
    await at.wait(`document.activeElement?.matches("[data-step-cancel]")`, "the question");
    // A key from before the first frame with the question is not an answer to it.
    await at.page.evaluate("new Promise((go) => requestAnimationFrame(() => setTimeout(() => setTimeout(go, 0), 0)))");
    if (answer === "undo") await at.key("Tab");
    await at.key("Enter");
    await at.wait(`!document.querySelector("[data-step-confirm]")`, "the answer"); await at.quiet(); await pause(200);
    const guides = await at.guides();
    at.check(answer === "undo" ? !guides?.length : equal(guides, [v(77)]), `${answer}: ${JSON.stringify(guides)}`);
    if (answer === "cancel") await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", guides: null } });
    await at.quiet();
  }
});

testCase("the dialog says what it replaces only when it can", { size: [900, 600], canvas: { guides: [v(300), v(600)] } }, async (at) => {
  await at.openDialog();
  const same = await at.dialog();
  at.check(same.off && !same.replaces && same.problem, JSON.stringify(same));
  await at.choose("columns12");
  const other = await at.dialog();
  at.check(!other.off && /2 guides/.test(other.replaces) && !other.problem, JSON.stringify(other));
  await at.key("Escape"); await at.closed();
});

testCase("the question about an undo gives the keyboard back", { size: [900, 600], layer: true }, async (at) => {
  for (const answer of ["Escape", "confirm"]) {
    await at.select(); await at.key("ArrowRight"); await at.quiet();
    await at.page.evaluate("gate.hold = true");
    await at.keyDownWith("z", CTRL);
    await at.wait("gate.held.length", "the undo");
    await theirs(at, answer === "Escape" ? 77 : 78);
    await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
    await at.wait(`document.querySelector("[data-step-confirm]")?.contains(document.elementFromPoint(...(() => { const box = document.querySelector("[data-step-confirm]").getBoundingClientRect(); return [box.x + box.width / 2, box.y + box.height / 2]; })()))`, "the question");
    await pause(150);
    if (answer === "Escape") await at.key("Escape"); else await at.tap("[data-step-confirm]");
    await at.wait(`!document.querySelector("[data-step-confirm]")`, "the answer");
    await at.quiet(); await pause(150);
    at.check(await at.focus() === "canvas", `${answer}: the focus is at ${await at.focus()}`);
  }
});

testCase("a preview of a variant that fails does not stop a copy", { size: [900, 600], layer: "text" }, async (at) => {
  await call(at.id, "/operations", { actor, operation: { op: "defineSlot", slot: { name: "headline", layer: at.layer, kind: "text", required: true } } });
  await at.reload();
  await at.page.evaluate("gate.holdVariants = true");
  await at.page.evaluate(`document.querySelector("#preview-variant").click()`);
  await at.wait("gate.held.length", "the preview");
  await at.click("#duplicate-project");
  await at.wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name");
  await at.page.evaluate(`type(document.querySelector("#name-dialog-input"), "${at.id}-made")`);
  await pause(50);
  await at.click("#name-dialog-confirm");
  await pause(50);
  await at.page.evaluate("gate.holdVariants = false, gate.held.shift()('pass')");
  await at.wait(`document.querySelector('[role=tab][data-tab-id="${at.id}-made"][aria-selected=true]')`, "the copy");
});

testCase("with hidden panels, the canvas gets the keyboard back", { size: [900, 600] }, async (at) => {
  await at.page.evaluate(`document.querySelector("#canvas").focus()`);
  await at.key("Escape", 0, 2);
  await at.key("Tab");
  const hidden = `document.querySelector(".panels-hidden") !== null`;
  await at.wait(hidden, "the hidden panels");
  for (const close of ["Escape", "apply"]) {
    await at.command();
    if (close === "Escape") await at.key("Escape"); else await at.click("[data-layout-apply]");
    await at.closed(); await at.quiet();
    at.check(await at.focus() === "canvas", `${close}: the focus is at ${await at.focus()}`);
  }
  await at.key("Tab"); await pause(100);
  at.check(!await at.page.evaluate(hidden), "Tab does not show the panels");
});

testCase("only an edit that failed stops a copy, and the message has the reason", { size: [900, 600] }, async (at) => {
  const copy = async (name) => {
    await at.click("#duplicate-project");
    await at.wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name");
    await at.page.evaluate(`type(document.querySelector("#name-dialog-input"), "${name}")`);
    await pause(50);
    await at.click("#name-dialog-confirm");
    await pause(50);
  };
  // An edit waits, then a page is added. The edit is refused.
  await at.openDialog();
  await at.page.evaluate("gate.hold = true");
  await at.click("[data-layout-apply]");
  await at.closed();
  await at.wait("gate.held.length", "the layout");
  await at.click("#page-add");
  await copy(`${at.id}-no`);
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", background: "#dddddd" } });
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.quiet(); await pause(500);
  at.check(!existsSync(folder(`${at.id}-no`)) && await at.status() === "No copy was made. Studio could not confirm that an edit of this project was saved. The last change was not saved, because the project changed first. The page shows the current state.", `the message is ${await at.status()}`);
  // A copy that fails is no edit.
  await at.page.evaluate("gate.holdCopy = true");
  await copy(at.id);
  await at.wait("gate.held.length", "the first copy");
  await copy(`${at.id}-free`);
  await at.page.evaluate("gate.holdCopy = false, gate.held.shift()('pass')");
  await at.wait(`document.querySelector('[role=tab][data-tab-id="${at.id}-free"][aria-selected=true]')`, "the second copy");
});

testCase("the guides become unreadable while the dialog is open", { size: [900, 600], canvas: { guides: "grid" } }, async (at) => {
  // The other client removes what Studio cannot read, and takes that back later.
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", guides: null } });
  await at.wait(`document.querySelector("#guides-layout")`, "the button");
  await at.openDialog();
  await at.focusApply();
  await call(at.id, "/undo", { actor });
  await at.wait(`/cannot read/.test(document.querySelector('#layout-guides [data-fact="problem"]')?.textContent ?? "")`, "the message");
  const seen = await at.dialog();
  at.check(seen.off && seen.inside && !seen.preview, JSON.stringify(seen));
  await at.key("Enter"); await at.key(" ");
  await pause(200);
  at.check(!at.sent.length && await at.guides() === "grid", `${at.sent}`);
  await at.key("Escape");
  await at.closed();
});

testCase("another client writes between the press and the send", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  await at.openDialog();
  await at.page.evaluate("gate.hold = true");
  await at.click("[data-layout-apply]");
  await at.closed();
  await at.wait("gate.held.length", "the request");
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", guides: [v(10), v(20)] } });
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.quiet();
  at.check(equal(await at.guides(), [v(10), v(20)]), "the guide of the other client is gone");
  await at.wait(`[...document.querySelectorAll(".page-guide")].map((one) => one.dataset.position).join() === "10,20"`, "the guides of the server on the screen");
  at.check(/not saved|changed/i.test(await at.status()), `the message is ${await at.status()}`);
});

testCase("another client changes only a layer", { size: [900, 600], layer: true }, async (at) => {
  await at.openDialog();
  await call(at.id, "/operations", { actor, operation: { op: "move", id: at.layer, dx: 50, dy: 0 } });
  await at.wait(`document.querySelector("#version")?.textContent !== "1" && !document.querySelector("#save-state").textContent.match(/Working|Saving/)`, "the new page");
  await at.quiet();
  at.check(!(await at.dialog()).alert, "an alert");
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  at.check(equal(await at.guides(), [v(300), v(600)]), JSON.stringify(await at.guides()));
});

testCase("an own size that waits is not the size that the person saw", { size: [900, 600] }, async (at) => {
  await at.canvasPanel();
  await at.page.evaluate(`gate.hold = true, type(document.querySelector("#canvas-width"), "960")`);
  await at.openDialog();
  at.check(/not applied/.test((await at.dialog()).waits), "no notice about the typed size");
  await at.key("Escape"); await at.closed();
  at.check(await at.page.evaluate(`document.querySelector("#canvas-width").value`) === "960", "the typed size is gone");
  await at.click("#canvas-apply");
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.closed();
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.quiet();
  const { canvas } = await at.document();
  at.check(canvas.width === 960 && canvas.guides === undefined, JSON.stringify(canvas));
  at.check(/The guides were not replaced/.test(await at.status()), `the message is ${await at.status()}`);
  // The person looks again and confirms.
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  at.check(equal(await at.guides(), [v(320), v(640)]), JSON.stringify(await at.guides()));
});

testCase("an own guide that waits, then a layout", { size: [900, 600] }, async (at) => {
  await at.canvasPanel();
  await at.page.evaluate(`gate.hold = true, type(document.querySelector("#guide-new-position"), "33.5")`);
  await pause(50);
  await at.click("#guide-add");
  await at.openDialog();
  at.check(/1 guide/.test((await at.dialog()).replaces), "the guide on its way does not show");
  await at.click("[data-layout-apply]");
  await at.closed();
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.quiet();
  at.check(equal(await at.guides(), [v(300), v(600)]), `${JSON.stringify(await at.guides())} ${await at.status()}`);
  // The next edits of single guides.
  const row = (name) => `document.querySelector('[data-guide="${name}"] input')`;
  await at.page.evaluate(`type(${row("vertical:300:0")}, "310")`);
  await at.key("Enter"); await at.quiet();
  await at.page.evaluate(`document.querySelector('[data-guide="vertical:600:0"] .guide-remove').click()`); await at.quiet();
  await at.page.evaluate(`type(document.querySelector("#guide-new-position"), "5")`); await pause(50);
  await at.click("#guide-add"); await at.quiet();
  at.check(equal(await at.guides(), [v(310), v(5)]), JSON.stringify(await at.guides()));
});

testCase("a held key, a double click and a second press confirm nothing", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  // Held Enter on the button that opens the dialog.
  await at.canvasPanel();
  await at.page.evaluate(`document.querySelector("#guides-layout").focus()`);
  await at.keyDown("Enter");
  await at.opened();
  for (let turn = 0; turn < 8; turn += 1) { await at.keyDown("Enter", true); await pause(20); }
  await at.keyUp("Enter");
  at.check(await at.isOpen() && !at.sent.length, "held Enter on the entry button");
  // Held Enter on Apply: one step, and the dialog does not open again.
  await at.focusApply();
  await at.keyDown("Enter");
  for (let turn = 0; turn < 8; turn += 1) { await at.keyDown("Enter", true); await pause(20); }
  at.check(!await at.isOpen(), "held Enter opened the dialog again");
  await at.keyUp("Enter");
  await at.quiet();
  at.check(at.sent.length === 1 && entries(at.id) === 1, `${at.sent.length} requests`);
  // A double click where the button of the dialog is.
  await at.click("#undo"); await at.quiet();
  at.sent.length = 0;
  const place = await at.place("#guides-layout");
  for (const count of [1, 2]) { await at.mouse("mousePressed", place, count); await at.mouse("mouseReleased", place, count); }
  await at.opened(); await pause(100);
  at.check(await at.isOpen() && !at.sent.length, "a double click on the entry button");
  const apply = await at.place("[data-layout-apply]");
  for (const count of [1, 2, 3]) { await at.mouse("mousePressed", apply, count); await at.mouse("mouseReleased", apply, count); }
  await at.closed(); await at.quiet();
  at.check(at.sent.length === 1 && entries(at.id) <= 3 && equal(await at.guides(), [v(300), v(600)]), `a double click on Apply: ${at.sent}`);
});

testCase("held Enter after the command does not open the text of a layer", { size: [900, 600], layer: "text" }, async (at) => {
  await at.select();
  await at.command();
  at.check(await at.page.evaluate(`document.querySelectorAll(".layer.selected").length`) === 1, "the command cleared the selection");
  await at.focusApply();
  await at.keyDown("Enter");
  for (let turn = 0; turn < 6; turn += 1) { await at.keyDown("Enter", true); await pause(20); }
  await at.keyUp("Enter");
  await at.quiet();
  at.check(!await at.has(".inline-text-editor") && equal(await at.guides(), [v(300), v(600)]), "the key went to the layer");
  at.check(await at.page.evaluate(`document.querySelectorAll(".layer.selected").length`) === 1 && await at.focus() === "canvas", `the selection or the focus: ${await at.focus()}`);
});

testCase("held Escape closes only the dialog", { size: [900, 600], layer: true }, async (at) => {
  for (const from of ["command", "button"]) {
    if (from === "button") await at.openDialog(); else { await at.select(); await at.command(); }
    await at.keyDown("Escape");
    await at.closed();
    for (let turn = 0; turn < 5; turn += 1) { await pause(30); await at.keyDown("Escape", true); }
    await at.keyUp("Escape");
    await pause(60);
    if (from === "command") at.check(await at.has(".layer.selected"), "the layer is not selected any more");
    else at.check(await at.focus() === "guides-layout", `the focus is at ${await at.focus()}`);
    // The next presses are ordinary ones: one for the drawer, one for the selection.
    if (from === "command") { await at.key("Escape", 0, 2); await pause(60); at.check(!await at.has(".layer.selected"), "a new Escape does nothing"); await at.canvasPanel(); }
  }
});

testCase("an edit that is refused while the person types the name of the copy", { size: [900, 600] }, async (at) => {
  await at.openDialog();
  await at.page.evaluate("gate.hold = true");
  await at.click("[data-layout-apply]");
  await at.closed();
  await at.wait("gate.held.length", "the layout");
  await at.click("#duplicate-project");
  await at.wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name");
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", background: "#dddddd" } });
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.quiet(); await pause(300);
  await at.page.evaluate(`type(document.querySelector("#name-dialog-input"), "${at.id}-no")`);
  await pause(50);
  await at.click("#name-dialog-confirm");
  await pause(800);
  at.check(!existsSync(folder(`${at.id}-no`)) && /No copy was made\. .*was saved\. ./.test(await at.status()), `the message is ${await at.status()}`);
});

testCase("no key and no press reaches the page behind the dialog", { size: [900, 600], layer: true }, async (at) => {
  await at.select();
  const calm = JSON.stringify(await at.document());
  await at.command();
  for (const lost of ["blur", "press"]) {
    if (lost === "blur") await at.page.evaluate("document.activeElement.blur()");
    else { await at.mouse("mousePressed", { x: 5, y: 500 }, 1); await at.mouse("mouseReleased", { x: 5, y: 500 }, 1); }
    for (const [key, modifiers] of [["Delete"], ["Backspace"], ["ArrowRight"], ["z", CTRL], ["k", CTRL], ["a", CTRL], ["Enter"]]) {
      if (lost === "blur") await at.page.evaluate("document.activeElement.blur()");
      await at.key(key, modifiers);
    }
    await pause(100);
    at.check(await at.isOpen() && (await at.dialog()).inside, `${lost}: the focus is at ${await at.focus()}`);
  }
  at.check(!at.sent.length && JSON.stringify(await at.document()) === calm, `a key did something: ${at.sent}`);
  at.check(!await at.page.evaluate(`Boolean(document.querySelector("#command-dialog [role=dialog]")?.getClientRects().length)`), "the command search opened behind it");
  await at.page.evaluate("document.activeElement.blur()");
  await at.key("Escape");
  await at.closed();
});

testCase("the dialog goes away with its page and its project", { size: [900, 600], pages: 2 }, async (at) => {
  const { pages } = await call(at.id, "/pages");
  await at.wait(`document.querySelector("#page-indicator").textContent.trim() === "1 / 2"`, "page 1");
  // Page 2 is on its way when the dialog opens for page 1.
  const state = async (slow, target) => {
    await at.canvasPanel();
    await at.page.evaluate(`gate.slowReads = 700`);
    await slow();
    await at.openDialog();
    await at.choose("columns12");
    await at.closed();
    await at.page.evaluate(`gate.slowReads = 0`);
    await at.wait(target, "the other page");
    await at.quiet();
    await pause(200);
    at.check(!await at.isOpen(), "the dialog came back");
  };
  await state(() => at.click("#page-next"), `document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`);
  await at.page.evaluate(`document.querySelector("#page-previous").click()`);
  await at.wait(`document.querySelector("#page-indicator").textContent.trim() === "1 / 2"`, "page 1 again");
  await at.quiet();
  at.check(!await at.isOpen(), "the dialog came back with its page");
  // A tab of another project shows at once, before its page is read.
  await at.canvasPanel();
  await at.openDialog();
  await at.page.evaluate(`gate.slowReads = 700, document.querySelector('[role=tab][data-tab-id="zz-other"]').click()`);
  await at.closed();
  await at.page.evaluate(`gate.slowReads = 0`);
  await at.wait(`document.querySelector('[role=tab][data-tab-id="zz-other"][aria-selected=true]') && document.querySelector("#status").textContent.startsWith("Opened")`, "the other project");
  await at.quiet();
  at.check(!await at.isOpen(), "the dialog came back in the other project");
  // Another client removes the page.
  await at.page.evaluate(`document.querySelector('[role=tab][data-tab-id="${at.id}"]').click()`);
  await at.wait(`document.querySelector('[role=tab][data-tab-id="${at.id}"][aria-selected=true]') && !document.querySelector("#canvas").hidden`, "the project again");
  await at.quiet();
  await at.click("#page-next");
  await at.wait(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
  await at.quiet();
  await at.openDialog();
  await call(at.id, "/pages", { action: "remove", pageId: pages[1].pageId, actor });
  await at.closed();
  at.check(!at.sent.some((one) => /operations/.test(one)), `something was written: ${at.sent}`);
  at.check(equal([(await at.guides()) ?? null, (await call("zz-other", "/document")).canvas.guides ?? null], [null, null]), "a page got guides");
});

testCase("a press on Apply while another page loads writes nothing to that page", { size: [900, 600], pages: 2 }, async (at) => {
  await at.canvasPanel();
  await at.page.evaluate("gate.slowReads = 1200");
  await at.click("#page-next");
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.page.evaluate("gate.slowReads = 0");
  await at.wait(`document.querySelector("#page-indicator").textContent.trim() === "2 / 2"`, "page 2");
  await at.quiet();
  const lists = [];
  for (const { pageId } of (await call(at.id, "/pages")).pages) lists.push((await call(at.id, `/document?pageId=${pageId}`)).canvas.guides ?? null);
  at.check(equal(lists, [null, null]) && /not sent/i.test(await at.status()), `${JSON.stringify(lists)} ${await at.status()}`);
});

testCase("a lost answer is not repeated", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  for (const [fate, wanted, requests] of [["drop", [v(10)], 0], ["lose", [v(300), v(600)], 1]]) {
    await at.openDialog();
    await at.page.evaluate("gate.hold = true");
    await at.click("[data-layout-apply]");
    await at.wait("gate.held.length", "the request");
    at.sent.length = 0;
    await at.page.evaluate(`gate.hold = false, gate.held.shift()("${fate}")`);
    await at.quiet(); await pause(300);
    at.check(equal(await at.guides(), wanted) && at.sent.length === requests, `${fate}: ${JSON.stringify(await at.guides())} ${at.sent}`);
    at.check(/connection was cut/i.test(await at.status()), `${fate}: ${await at.status()}`);
    const shown = await at.page.evaluate(`[...document.querySelectorAll(".page-guide")].map((one) => Number(one.dataset.position))`);
    at.check(equal(shown, wanted.map((one) => one.position)), `${fate}: the screen shows ${shown}`);
  }
});

testCase("typed text in the panel stays, and hidden guides show again", { size: [900, 600] }, async (at) => {
  await at.canvasPanel();
  await at.page.evaluate(`type(document.querySelector("#guide-new-position"), "77")`);
  await at.openDialog();
  await at.key("Escape"); await at.closed();
  at.check(await at.page.evaluate(`document.querySelector("#guide-new-position").value`) === "77", "the text is gone");
  await at.click("#view-menu");
  await at.wait(`document.querySelector('[data-overlay="guides"]')`, "the view menu");
  await at.page.evaluate(`document.querySelector('[data-overlay="guides"][aria-checked=true]').click()`);
  await at.page.evaluate(`document.querySelector("#canvas").focus()`);
  await at.command();
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  at.check(await at.page.evaluate(`[...document.querySelectorAll(".page-guide")].filter((one) => one.getClientRects().length).length`) === 2, "the new guides do not show");
});

testCase("a copy gets each edit and its own name, or it is not made", { size: [900, 600] }, async (at) => {
  const duplicate = async (name) => {
    await at.click("#duplicate-project");
    await at.wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name");
    await at.page.evaluate(`type(document.querySelector("#name-dialog-input"), "${name}")`);
    await pause(50);
    await at.click("#name-dialog-confirm");
  };
  // Edit 1 is refused, edit 2 is saved, and the copy waits for both.
  await at.openDialog();
  await at.page.evaluate("gate.hold = true");
  await at.click("[data-layout-apply]");
  await at.closed();
  await at.page.evaluate(`document.querySelector('[data-shape="rect"]').click()`);
  await duplicate(`${at.id}-no`);
  await at.wait("gate.held.length", "the layout");
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", background: "#dddddd" } });
  await at.page.evaluate("gate.hold = false, gate.held.shift()('pass')");
  await at.quiet(); await pause(300);
  at.check(!existsSync(folder(`${at.id}-no`)) && /No copy was made\. .*was saved\. ./.test(await at.status()), `the message is ${await at.status()}`);
  // Now the layout is there, and the copy has it.
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.closed();
  await duplicate(`${at.id}-yes`);
  await at.wait(`document.querySelector('[role=tab][data-tab-id="${at.id}-yes"][aria-selected=true]')`, "the copy");
  await at.quiet();
  const copy = await call(`${at.id}-yes`, "/document");
  at.check(copy.name === `${at.id}-yes` && equal(copy.canvas.guides, [v(300), v(600)]), `${copy.name} ${JSON.stringify(copy.canvas.guides)}`);
});

testCase("a template with a layout: the copy has the typed text, and the template never changes", { size: [900, 600], layer: "text" }, async (at) => {
  await call(at.id, "/operations", { actor, operation: { op: "defineSlot", slot: { name: "headline", layer: at.layer, kind: "text", required: true } } });
  // The search knows the templates that were there when the page opened.
  await at.reload();
  await at.canvasPanel();
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  // Text that is still in a field when the person makes the copy.
  await at.select();
  const field = await at.page.evaluate(`(() => { const one = document.querySelector("#transform-x"); if (!one) return false; type(one, "123"); return true; })()`);
  at.check(field, "no field for the position");
  await at.keyDownWith("k", CTRL);
  await at.wait(`document.querySelector("#command-search") === document.activeElement`, "the search");
  await at.page.evaluate(`type(document.querySelector("#command-search"), "${at.id}")`);
  await at.wait(`document.querySelector('[data-command-id="template-${at.id}"]')`, "the template in the search");
  await at.click(`[data-command-id="template-${at.id}"]`);
  await at.wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name");
  await at.page.evaluate(`type(document.querySelector("#name-dialog-input"), "${at.id}-made")`);
  await pause(50);
  await at.click("#name-dialog-confirm");
  await at.wait(`document.querySelector('[role=tab][data-tab-id="${at.id}-made"][aria-selected=true]')`, "the copy");
  await at.quiet();
  const made = await call(`${at.id}-made`, "/document");
  at.check(made.name === `${at.id}-made` && made.slots?.[0]?.name === "headline" && equal(made.canvas.guides, [v(300), v(600)]), JSON.stringify([made.name, made.slots, made.canvas.guides]));
  at.check(made.layers[0].transform.x === 123, `the typed position is not in the copy: ${made.layers[0].transform.x}`);
  const source = () => ["document.json", "history/journal.jsonl"].map((name) => readFileSync(join(folder(at.id), name), "utf8")).join("");
  const before = source();
  await at.openDialog();
  await at.choose("columns12");
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  at.check((await call(`${at.id}-made`, "/document")).canvas.guides.length === 11, "the layout of the copy");
  await at.click("#undo"); await at.quiet();
  await at.click("#redo"); await at.quiet();
  at.check((await call(`${at.id}-made`, "/document")).canvas.guides.length === 11 && source() === before, "the template changed");
});

// --- the steps of the third review ----------------------------------------------

const nameCopy = async (at, name) => {
  await at.click("#duplicate-project");
  await at.wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name");
  await at.page.evaluate(`type(document.querySelector("#name-dialog-input"), "${name}")`);
  await pause(50);
};
const rectangle = async (at) => { await at.page.evaluate(`document.querySelector('[data-shape="rect"]').click()`); await at.quiet(); };

for (const direction of ["undo", "redo"]) testCase(`a copy that fails, and ${direction === "undo" ? "an undo" : "a redo"} that waits behind it`, { size: [900, 600] }, async (at) => {
  await rectangle(at);
  if (direction === "redo") { await at.click("#undo"); await at.quiet(); }
  const calm = JSON.stringify((await at.document()).layers);
  at.sent.length = 0;
  await at.page.evaluate("gate.holdCopy = true");
  await nameCopy(at, "zz-other");
  await at.click("#name-dialog-confirm");
  await at.wait("gate.held.length", "the copy");
  // The first skipped command must not let a second one reach older work.
  await at.page.evaluate(`document.querySelector("#${direction}").click()`);
  await at.page.evaluate(`document.querySelector("#${direction}").click()`);
  await pause(80);
  await at.page.evaluate("gate.holdCopy = false, gate.held.shift()('pass')");
  await at.quiet(); await pause(300);
  at.check(JSON.stringify((await at.document()).layers) === calm && !at.sent.some((one) => /undo|redo/.test(one)), `${at.sent}`);
  at.check(/already|exists/.test(await at.status()), `the message is ${await at.status()}`);
});

const others = (count) => Array.from({ length: count }, (_, id) => ({ id }));
for (const [what, more] of [["a number that is too large", [{ other: 9007199254740992 }]], ["199 entries of another program", others(199)]]) {
  testCase(`a finger is down on the button that is off, and another client takes ${what} away`, { size: [900, 600], canvas: { guides: [v(44), ...more] } }, async (at) => {
    await at.openDialog();
    at.check((await at.dialog()).off, "the button is on");
    const box = await at.page.evaluate(`(() => { const { x, y, width, height } = document.querySelector("[data-layout-apply]").getBoundingClientRect(); return { x: x + width / 2, y, height }; })()`);
    // The message goes away and the dialog gets lower, so the finger is where both buttons are.
    let put = null;
    for (const part of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      const place = { x: box.x, y: box.y + box.height * part };
      await finger(at)("touchStart", [{ ...place, id: 1 }]);
      await theirs(at, 44);
      await at.wait(`document.querySelector("[data-layout-apply]")?.disabled === false`, "the button that is on");
      await pause(100);
      if (await at.page.evaluate(`document.elementFromPoint(${place.x}, ${place.y})?.closest("[data-layout-apply]") !== null`)) put = place;
      await release(at);
      at.check(!at.sent.length && await at.isOpen() && equal(await at.guides(), [v(44)]), `${part}: ${at.sent}`);
      if (!await at.isOpen()) return;
      await call(at.id, "/undo", { actor });
      await at.wait(`document.querySelector("[data-layout-apply]")?.disabled`, "the button that is off");
      await pause(100);
    }
    at.check(put, "the finger was never on the new button");
    await theirs(at, 44); await alerted(at); await pause(100);
    await at.tap("[data-layout-apply]"); await at.closed(); await at.quiet();
    at.check(equal(await at.guides(), [v(300), v(600)]), `a new press: ${JSON.stringify(await at.guides())}`);
  });
}

testCase("a page that stops for eleven seconds during a key: a press from that time does not confirm", { size: [900, 600] }, async (at) => {
  await at.openDialog();
  const apply = await at.place("[data-layout-apply]");
  await at.mouse("mouseMoved", apply);
  await at.page.evaluate(`window.addEventListener("keydown", () => { const end = performance.now() + 10700; while (performance.now() < end); }, { capture: true, once: true })`);
  const key = at.key("ArrowRight");
  await pause(300);
  const press = at.mouse("mousePressed", apply, 1);
  await Promise.all([key, press]);
  await at.mouse("mouseReleased", await at.place("[data-layout-apply]"), 1);
  await pause(300); await at.quiet();
  at.check((await at.dialog()).name === "columns12", "the key chose nothing");
  at.check(!at.sent.length && await at.isOpen(), `${at.sent}`);
});

testCase("an undo of an agent step that cannot be done, then a copy", { size: [900, 600], pages: true }, async (at) => {
  await theirs(at, 44);
  await at.page.evaluate(`document.querySelector("#activity-tab").click()`);
  const undo = `document.querySelector("#activity-view .activity-undo:enabled")`;
  await at.wait(`${undo}?.getClientRects().length`, "the step");
  await at.page.evaluate(`gate.slowReads = 1500, document.querySelector("#page-next").click()`);
  await pause(50);
  await at.page.evaluate(`${undo}.click()`);
  await nameCopy(at, `${at.id}-no`);
  await at.click("#name-dialog-confirm");
  await pause(1800);
  await at.page.evaluate("gate.slowReads = 0");
  await at.quiet(); await pause(500);
  at.check(!existsSync(folder(`${at.id}-no`)) && /No copy was made/.test(await at.status()), `the message is ${await at.status()}`);
  at.check(!at.sent.length, `${at.sent}`);
});

testCase("Remove all guides says why it did nothing", { size: [900, 600], canvas: { guides: [v(100), { x: [{ test: 9007199254740992 }] }] } }, async (at) => {
  await at.click("#guides-clear"); await pause(150);
  at.check(!at.sent.length && /too large for a browser/.test(await at.status()), `the message is ${await at.status()}`);
});

for (const fate of ["lose", "drop"]) testCase(`an edit whose answer does not come, then a copy: ${fate}`, { size: [900, 600] }, async (at) => {
  await at.page.evaluate(`gate.hold = true, document.querySelector('[data-shape="rect"]').click()`);
  await at.wait("gate.held.length", "the rectangle");
  await nameCopy(at, `${at.id}-no`);
  await at.page.evaluate(`gate.hold = false, gate.held.shift()("${fate}")`);
  await at.quiet(); await pause(300);
  await at.click("#name-dialog-confirm"); await pause(600);
  at.check((await at.document()).layers.length === (fate === "lose" ? 1 : 0), "the layer");
  const status = await at.status();
  at.check(!existsSync(folder(`${at.id}-no`)) && /No copy was made. Studio could not confirm that an edit of this project was saved\. ./.test(status), `the message is ${status}`);
  const state = await at.page.evaluate(`document.querySelector("#save-state").textContent`);
  at.check(/attention/.test(state), `the save indicator is ${state}`);
});

testCase("a second form does not take the reason from a copy that waits", { size: [900, 600] }, async (at) => {
  await at.page.evaluate(`gate.hold = true, document.querySelector('[data-shape="rect"]').click()`);
  await at.wait("gate.held.length", "the rectangle");
  await nameCopy(at, `${at.id}-no`);
  await at.click("#name-dialog-confirm"); await pause(100);
  await nameCopy(at, `${at.id}-two`);
  await at.page.evaluate(`gate.hold = false, gate.held.shift()("drop")`);
  await at.quiet(); await pause(300);
  at.check(!existsSync(folder(`${at.id}-no`)), "the first copy was made");
  await at.click("#name-dialog-confirm"); await pause(500);
  at.check(!existsSync(folder(`${at.id}-two`)), "the second copy was made");
  // The person saw the message. The next copy is for what shows now.
  await nameCopy(at, `${at.id}-three`); await at.click("#name-dialog-confirm");
  await at.wait(`document.querySelector('[role=tab][data-tab-id="${at.id}-three"][aria-selected=true]')`, "the third copy");
});

testCase("the last undo and the last redo keep the keyboard on the page", { size: [900, 600] }, async (at) => {
  // The only step is the one of another client, so Studio asks.
  await theirs(at, 77); await at.wait(`!document.querySelector("#undo").disabled`, "the step");
  for (const direction of ["undo", "redo"]) {
    await at.page.evaluate(`document.querySelector("#${direction}").focus()`);
    await at.key("Enter");
    await pause(300);
    if (await at.has("[data-step-confirm]")) await at.tap("[data-step-confirm]");
    await at.wait(`document.querySelector("#${direction}").disabled`, "the button that is off");
    await at.quiet(); await pause(200);
    const seen = await at.page.evaluate(`({ tag: document.activeElement.tagName, near: Boolean(document.activeElement.querySelector?.("#undo")), body: document.activeElement === document.body })`);
    at.check(!seen.body && seen.near, `${direction}: ${JSON.stringify(seen)}`);
    // Tab goes on from there. On the canvas it hides the panels.
    await at.key("Tab"); await pause(50);
    at.check(!await at.has(".panels-hidden") && await at.page.evaluate(`document.activeElement.closest(".topbar-history") !== null`), `Tab after ${direction}: ${await at.focus()}`);
  }
});

testCase("after Cancel, the next button takes a click at once, and a double click does nothing more", { size: [900, 600] }, async (at) => {
  await at.openDialog(); await pause(100);
  // No frame comes, so a change from outside would wait for 250 ms.
  await at.page.evaluate("window.realFrame = window.requestAnimationFrame, window.requestAnimationFrame = () => 0");
  const next = await at.place("#guide-axis input[value=horizontal] + label");
  await at.tap("[data-layout-cancel]");
  await at.closed();
  await at.mouse("mousePressed", next, 1); await at.mouse("mouseReleased", next, 1);
  const chosen = await at.page.evaluate(`document.querySelector("#guide-axis input:checked").value`);
  await at.page.evaluate("window.requestAnimationFrame = realFrame");
  at.check(chosen === "horizontal", `the choice is ${chosen}`);
});

testCase("an own removal of the only guide waits, then a layout", { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  for (const how of ["#guides-clear", '[data-guide="vertical:10:0"] .guide-remove']) {
    await at.page.evaluate(`gate.hold = true, document.querySelector('${how}').click()`);
    await at.wait("gate.held.length", "the removal");
    await at.openDialog();
    await at.tap("[data-layout-apply]"); await at.closed();
    await at.page.evaluate(`gate.hold = false, gate.held.shift()("pass")`);
    await at.quiet(); await pause(200);
    at.check(equal(await at.guides(), [v(300), v(600)]), `${how}: ${JSON.stringify(await at.guides())} ${await at.status()}`);
    // And the answer comes while a finger is down.
    await theirs(at, 10); await at.wait(`document.querySelector('[data-guide="vertical:10:0"]')`, "the guide");
    await at.page.evaluate(`gate.hold = true, document.querySelector('${how}').click()`);
    await at.wait("gate.held.length", "the removal");
    await at.openDialog();
    // The mouse: a long touch makes no click.
    const apply = await at.place("[data-layout-apply]");
    await at.mouse("mouseMoved", apply); await at.mouse("mousePressed", apply, 1);
    await at.page.evaluate(`gate.hold = false, gate.held.shift()("pass")`);
    await at.quiet(); await pause(150);
    at.check(!(await at.dialog()).alert, `${how}: a message without a change`);
    await at.mouse("mouseReleased", apply, 1); await at.closed(); await at.quiet();
    at.check(equal(await at.guides(), [v(300), v(600)]), `${how}, a press: ${JSON.stringify(await at.guides())}`);
    await theirs(at, 10); await at.wait(`document.querySelector('[data-guide="vertical:10:0"]')`, "the guide");
  }
});

// --- the steps of the fourth review ---------------------------------------------

/** Writes guides as this exact text: JavaScript cannot have each whole number. */
const exact = async (at, guides) => {
  const answer = await fetch(`${server.base}/api/projects/${at.id}/operations`, { method: "POST", headers: { "content-type": "application/json" },
    body: `{"actor":${JSON.stringify(actor)},"operation":{"op":"updateCanvas","guides":${guides}}}` });
  assert.ok(answer.ok, await answer.text());
};
/** Holds a press on Apply, also when the button is off, and answers its end. */
const hold = async (at, kind) => {
  const place = await at.place("[data-layout-apply]");
  if (kind === "touch") await finger(at)("touchStart", [{ ...place, id: 1 }]);
  else if (kind === "mouse") { await at.mouse("mouseMoved", place); await at.mouse("mousePressed", place, 1); }
  else { await at.focusApply(); await at.keyDown(" "); }
  return async () => {
    if (kind === "touch") await finger(at)("touchEnd"); else if (kind === "mouse") await at.mouse("mouseReleased", await at.place("[data-layout-apply]"), 1); else await at.keyUp(" ");
    await pause(300); await at.quiet();
  };
};

for (const kind of ["touch", "mouse", "Space"]) testCase(`a guide that would go away has a number that the browser cannot have, and another client changes it: ${kind}`, { size: [900, 600] }, async (at) => {
  const text = () => readFileSync(join(folder(at.id), "document.json"), "utf8");
  await exact(at, '[{"axis":"vertical","position":44,"code":9007199254740992}]');
  await at.wait(`document.querySelector('[data-guide="vertical:44:0"]')`, "the guide");
  await at.openDialog(); await pause(100);
  const end = await hold(at, kind);
  const version = await at.page.evaluate(`document.querySelector("#version").textContent`);
  await exact(at, '[{"axis":"vertical","position":44,"code":9007199254740993}]');
  await at.wait(`document.querySelector("#version").textContent !== "${version}"`, "the change");
  await pause(150);
  await end();
  at.check(!at.sent.length && await at.isOpen() && text().includes("9007199254740993"), `${at.sent}`);
  const seen = await at.dialog();
  at.check(seen.off && /too large for a browser/.test(seen.problem) && !seen.replaces, JSON.stringify(seen));
  if (await at.isOpen()) { await at.key("Escape"); await at.closed(); }
  // The person removes this guide, and then the layout can go on the page.
  await at.page.evaluate(`document.querySelector('[data-guide="vertical:44:0"] .guide-remove').click()`); await at.quiet();
  await at.openDialog(); await at.tap("[data-layout-apply]"); await at.closed(); await at.quiet();
  at.check(equal(await at.guides(), [v(300), v(600)]), `after the removal: ${JSON.stringify(await at.guides())}`);
});

for (const [what, size, canvas, change] of [
  // With 198 other entries, only the three columns of the page have room.
  ["the height, with a guide that is then outside", [900, 600], { guides: [h(500), ...others(198)] }, { height: 300 }],
  ["a height of two pixels", [900, 2], { guides: [v(44)] }, { height: 1 }],
  ["the place of a low safe area", [900, 600], { guides: [v(44)], margins: { top: 299, bottom: 299, left: 30, right: 30 } }, { margins: { top: 100, bottom: 498, left: 30, right: 30 } }],
]) testCase(`a press is held, the operation stays the same, and another client changes ${what}`, { size, canvas }, async (at) => {
  const guides = JSON.stringify(await at.guides());
  for (const kind of ["touch", "mouse", "Space"]) {
    await at.openDialog(); await pause(100);
    at.check(!(await at.dialog()).off, `${kind}: the button is off at the start`);
    const end = await hold(at, kind);
    await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", ...change } });
    await pause(500);
    const alert = (await at.dialog()).alert;
    at.check(/Check the preview/.test(alert ?? ""), `${kind}: no message`);
    await end();
    at.check(!at.sent.length && await at.isOpen() && JSON.stringify(await at.guides()) === guides, `${kind}: ${at.sent}`);
    if (!await at.isOpen()) return;
    await at.key("Escape"); await at.closed();
    await call(at.id, "/undo", { actor }); await at.quiet(); await pause(200);
  }
});

testCase("the question about an undo, when no control had the keyboard before it", { size: [900, 600], layer: true }, async (at) => {
  for (const answer of ["Escape", "cancel", "confirm"]) {
    await at.select();
    await at.tap("#save-state");
    at.check(await at.focus() === "BODY", `before: ${await at.focus()}`);
    await at.keyDownWith("z", CTRL);
    await at.wait(`document.querySelector("[data-step-confirm]")?.getClientRects().length`, "the question"); await pause(150);
    if (answer === "Escape") await at.key("Escape"); else await at.tap(`[data-step-${answer}]`);
    await at.wait(`!document.querySelector("[data-step-confirm]")`, "the answer"); await at.quiet(); await pause(150);
    at.check(await at.focus() === "canvas", `${answer}: the focus is at ${await at.focus()}`);
  }
});

testCase("after a layout, each guide is an ordinary guide", { size: [1000, 600], layer: true }, async (at) => {
  await at.openDialog();
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  const lines = [v(333.333), v(666.667)];
  at.check(equal(await at.guides(), lines), JSON.stringify(await at.guides()));
  // A layer that goes near the line stops on it.
  await at.page.evaluate(`document.querySelector("#zoom-fit").click()`);
  await pause(200);
  await at.select();
  const scale = await at.page.evaluate(`document.querySelector("#canvas").getBoundingClientRect().width / 1000`);
  const from = await at.place(`.layer-hitbox[data-id="${at.layer}"]`), across = 231 * scale;
  await at.mouse("mouseMoved", from); await at.mouse("mousePressed", from, 1);
  for (let turn = 1; turn <= 6; turn += 1) await at.page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: from.x + (across * turn) / 6, y: from.y, button: "left", buttons: 1 });
  await at.mouse("mouseReleased", { x: from.x + across, y: from.y }, 1);
  await at.quiet();
  at.check((await at.document()).layers[0].transform.x === 333.333, `the layer is at ${(await at.document()).layers[0].transform.x}`);
  // Change one guide, add one, remove one. Then undo each step, and the layout.
  await at.canvasPanel();
  await at.page.evaluate(`type(document.querySelector('.guide-row[data-guide="vertical:333.333:0"] input'), "340")`);
  await at.key("Enter"); await at.quiet();
  at.check(equal(await at.guides(), [v(340), v(666.667)]), `changed: ${JSON.stringify(await at.guides())}`);
  await at.page.evaluate(`type(document.querySelector("#guide-new-position"), "12.5")`);
  await pause(50);
  await at.click("#guide-add"); await at.quiet();
  at.check((await at.guides()).length === 3 && (await at.guides()).some((one) => one.position === 12.5), `added: ${JSON.stringify(await at.guides())}`);
  await at.page.evaluate(`document.querySelector('.guide-row[data-guide="vertical:666.667:0"] .guide-remove').click()`);
  await at.quiet();
  at.check((await at.guides()).length === 2, `removed: ${JSON.stringify(await at.guides())}`);
  // A copy of the page has the same guides.
  const { pages } = await call(at.id, "/pages");
  const before = await at.guides();
  await call(at.id, "/pages", { action: "duplicate", pageId: pages[0].pageId, actor });
  const second = (await call(at.id, "/pages")).pages[1].pageId;
  at.check(equal((await call(at.id, `/document?pageId=${second}`)).canvas.guides, before), "the copy of the page");
  await call(at.id, "/undo", { actor });
  await at.quiet(); await pause(300);
  for (let step = 0; step < 3; step += 1) { await at.click("#undo"); await at.quiet(); }
  at.check(equal(await at.guides(), lines), `after undo: ${JSON.stringify(await at.guides())}`);
  for (let step = 0; step < 2; step += 1) { await at.click("#undo"); await at.quiet(); }
  const first = await at.document();
  at.check(!first.canvas.guides && first.layers[0].transform.x === 100, "the first state");
});

testCase("in a narrow window with 13 guides, a layer can be dragged with the rulers off", { size: [1440, 1800], canvas: { margins: inset(72) }, layer: true }, async (at) => {
  await at.openDialog();
  await at.choose("columns12", "safe");
  await at.click("[data-layout-apply]");
  await at.closed(); await at.quiet();
  await at.page.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: false });
  const rulers = async (on) => {
    await at.page.evaluate(`document.querySelector("#canvas").focus()`);
    if (await at.page.evaluate(`document.querySelector(".workspace, #workspace, .show-rulers") !== null && Boolean(document.querySelector(".show-rulers"))`) !== on) await at.key("R", SHIFT);
    await pause(200);
  };
  const drag = async (dx) => {
    await at.page.evaluate(`document.querySelector('[aria-controls][id="structure-toggle"][aria-expanded=true]')?.click(), document.querySelector("#zoom-fit").click()`);
    await pause(300);
    const from = await at.place(`.layer-hitbox[data-id="${at.layer}"]`);
    const under = await at.page.evaluate(`document.elementFromPoint(${from.x}, ${from.y})?.closest("[class]")?.className`);
    // The first press selects the layer. The next one can move it.
    for (const press of ["mouseMoved", "mousePressed", "mouseReleased"]) await at.mouse(press, from, press === "mouseMoved" ? 0 : 1);
    await pause(600);
    await at.mouse("mousePressed", from, 1);
    for (let turn = 1; turn <= 5; turn += 1) await at.page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: from.x + (dx * turn) / 5, y: from.y + 6 * turn, button: "left", buttons: 1 });
    await at.mouse("mouseReleased", { x: from.x + dx, y: from.y + 30 }, 1);
    await at.quiet();
    return under;
  };
  const place = async () => { const { layers, canvas } = await at.document(); return JSON.stringify([layers[0].transform.x, layers[0].transform.y, canvas.guides.length]); };
  await rulers(false);
  const before = await place();
  const off = await drag(20);
  at.check(await place() !== before && (await at.guides()).length === 13, `rulers off: the layer did not move, under the pointer: ${off}`);
  const guides = JSON.stringify(await at.guides()), moved = await place();
  await rulers(true);
  const under = await drag(20);
  result.gripsAt390 = { under, layerMoved: await place() !== moved, guidesChanged: JSON.stringify(await at.guides()) !== guides };
  await at.page.send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 900, deviceScaleFactor: 1, mobile: false });
  await rulers(false);
});

testCase("the command is found in each language, and the dialog fits", { size: [900, 1200], canvas: { margins: inset(40), guides: [v(5), v(4000)] } }, async (at) => {
  for (const [language, words] of [["en", ["layout", "grid", "columns"]], ["fr", ["grille", "colonnes", "grid"]], ["de", ["raster", "spalten", "columns"]]]) {
    await at.page.evaluate(`localStorage.setItem("assemblash.language", "${language}")`);
    await at.reload();
    for (const word of words) {
      await at.key("k", CTRL);
      await at.wait(`document.querySelector("#command-search")?.getClientRects().length`, "the search");
      await at.page.evaluate(`type(document.querySelector("#command-search"), ${JSON.stringify(word)})`);
      await pause(50);
      const place = await at.page.evaluate(`[...document.querySelectorAll("[data-command-id]")].findIndex((one) => one.dataset.commandId === "layouts.open")`);
      at.check(place >= 0 && place < 5, `${language}: ${word} at place ${place + 1}`);
      await at.key("Escape");
      await pause(30);
    }
    for (const scheme of ["light", "dark"]) for (const [width, height] of [[1400, 900], [1100, 800], [720, 900], [390, 844], [390, 500]]) {
      await at.page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
      await at.page.evaluate(`document.documentElement.setAttribute("data-mantine-color-scheme", "${scheme}")`);
      await at.command();
      await at.choose("grid3", "safe");
      const box = await at.page.evaluate(`(() => { const dialog = document.querySelector("#layout-guides [role=dialog]") ?? document.querySelector("[role=dialog] [data-layout-apply]").closest("[role=dialog]"); const box = dialog.getBoundingClientRect(); const apply = document.querySelector("[data-layout-apply]"); apply.scrollIntoView(); const to = apply.getBoundingClientRect(); return { left: box.left, right: box.right, bottom: to.bottom, wide: dialog.scrollWidth > dialog.clientWidth, keys: dialog.textContent.match(/\\[?layouts\\.\\w+/g) }; })()`);
      at.check(box.left >= 0 && box.right <= width && box.bottom <= height && !box.wide && !box.keys, `${language} ${scheme} ${width}: ${JSON.stringify(box)}`);
      if (options.shots) {
        await at.page.evaluate(`document.querySelector("[data-layout-key]").parentElement.closest("section").scrollTop = 0`);
        const { data } = await at.page.send("Page.captureScreenshot", { format: "png" });
        writeFileSync(join(options.shots, `${language}-${scheme}-${width}x${height}.png`), Buffer.from(data, "base64"));
      }
      await at.key("Escape"); await at.closed();
    }
    await at.page.send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 900, deviceScaleFactor: 1, mobile: false });
  }
  await at.page.evaluate(`localStorage.removeItem("assemblash.language")`);
  await at.reload();
  at.check(!at.sent.some((one) => /operations/.test(one)), "something was written");
});

// The folder or a file below the dialog changes. Nothing goes over it, and no
// message says that something was saved. These cases are the last ones: a
// project can keep its lock after them.
const bytes = (path) => ["document.json", "history/journal.jsonl"].map((name) => existsSync(join(path, name)) ? readFileSync(join(path, name), "utf8") : "none").join("\n");
const paths = {
  "a backup is in the place of the project": { swap: (id) => { renameSync(folder(id), `${folder(id)}-old`); cpSync(`${folder(id)}-backup`, folder(id), { recursive: true }); },
    back: (id) => { rmSync(folder(id), { recursive: true }); renameSync(`${folder(id)}-old`, folder(id)); }, now: folder, says: /folder of this project was replaced/ },
  "one file of the project is restored": { swap: (id) => writeFileSync(join(folder(id), "document.json"), readFileSync(join(`${folder(id)}-backup`, "document.json"))),
    back: () => {}, now: folder, says: /project files changed outside/ },
  "the workspace has another name": { swap: () => renameSync(workspace, `${workspace}-moved`),
    back: () => { rmSync(workspace, { recursive: true, force: true }); renameSync(`${workspace}-moved`, workspace); }, now: (id) => join(`${workspace}-moved`, "projects", id), says: /workspace folder was replaced|not saved/ },
};
for (const [what, { swap, back, now, says }] of Object.entries(paths)) testCase(`${what} while the dialog is open`, { size: [900, 600], canvas: { guides: [v(10)] } }, async (at) => {
  cpSync(folder(at.id), `${folder(at.id)}-backup`, { recursive: true });
  await call(at.id, "/operations", { actor, operation: { op: "updateCanvas", guides: [v(11)] } });
  await at.wait(`document.querySelector('.guide-row[data-guide="vertical:11:0"]')`, "the guide");
  await at.openDialog();
  const saved = bytes(folder(at.id));
  swap(at.id);
  try {
    const before = bytes(now(at.id));
    await at.click("[data-layout-apply]");
    await at.closed(); await at.quiet(); await pause(200);
    const status = await at.status();
    at.check(says.test(status), `the message is ${status}`);
    at.check(bytes(now(at.id)) === before, "something was written");
    // A copy cannot have what the page shows. It is refused, or it has what is on the disk.
    const copy = `${at.id}-copy`;
    await at.click("#duplicate-project");
    await at.wait(`document.querySelector("#name-dialog-input")?.getClientRects().length`, "the name");
    await at.page.evaluate(`type(document.querySelector("#name-dialog-input"), "${copy}")`);
    await pause(50);
    await at.click("#name-dialog-confirm");
    await pause(900); await at.quiet();
    const made = existsSync(join(now(copy), "document.json"));
    (result.copyAfter ??= {})[what] = { made, guides: made ? JSON.parse(readFileSync(join(now(copy), "document.json"), "utf8")).canvas.guides : null, status: await at.status() };
    // When a project opens again, the engine makes the document from its history. That is no work of the copy.
    at.check([before, saved].includes(bytes(now(at.id))), "the copy changed its source");
    at.check(existsSync(workspace) !== existsSync(`${workspace}-moved`), "a new folder is at the old path");
  } finally { back(at.id); }
});

// --- the run -------------------------------------------------------------------

try {
  const mine = cases.filter(({ name }) => !options.only || new RegExp(options.only).test(name)).filter((_, index) => index % parts === part - 1);
  const make = (id, { size = [900, 600], canvas, raw = (text) => text }) => {
    cli(binary, "new", folder(id), "--width", size[0], "--height", size[1], "--background", "#ffffff", "--name", `${id} title`);
    const file = join(folder(id), "document.json");
    const document = JSON.parse(readFileSync(file, "utf8"));
    Object.assign(document.canvas, canvas);
    writeFileSync(file, raw(`${JSON.stringify(document, null, 2)}\n`));
  };
  make("zz-other", {});
  // The page reads the list of the projects when it opens.
  for (const [index, { setup }] of mine.entries()) make(`case-${part}-${index}`, setup);
  front = await serveInterface(options.ui ? resolve(options.ui) : null, server.base);
  browser = await startBrowser(front.base, 1400, 900);
  assert.ok(browser, "Chrome or Chromium is required");
  const { page } = browser;
  await page.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  await page.send("Network.enable");
  let sent = [];
  page.socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method !== "Network.requestWillBeSent") return;
    const { method, url } = message.params.request;
    if (method !== "GET" && /\/api\/projects\//.test(url)) sent.push(`${method} ${new URL(url).pathname}`);
  });
  const PREPARE = `
    const real = window.fetch;
    window.gate = { held: [], hold: false, slowReads: 0 };
    window.fetch = async (path, init) => {
      if ((init?.method ?? "GET") === "GET" && gate.slowReads && /\\/document([?]|$)/.test(String(path))) await new Promise((go) => setTimeout(go, gate.slowReads));
      if (gate.holdVariants && /\\/variants([/?]|$)/.test(String(path))) await new Promise((go) => gate.held.push(go));
      if (gate.holdCopy && /\\/duplicate([?]|$)/.test(String(path))) await new Promise((go) => gate.held.push(go));
      if (init?.method !== "POST" || !/\\/(operations|operation-batches|undo|redo)([/?]|$)/.test(String(path))) return real(path, init);
      const fate = gate.hold ? await new Promise((go) => gate.held.push(go)) : "pass";
      if (fate === "drop") throw new TypeError("Failed to fetch");
      const answer = await real(path, init);
      if (fate === "lose") throw new TypeError("Failed to fetch");
      return answer;
    };
    window.type = (input, text) => {
      input.focus();
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, text);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
    window.layoutDialog = () => document.querySelector("[data-layout-key]")?.closest("[role=dialog]") ?? null;`;
  const prepare = () => page.evaluate(`(() => { ${PREPARE} })()`);
  await prepare();
  const wait = (test, what) => page.waitFor(test, what, 8000);
  const keyEvent = (type, key, modifiers = 0, repeat = false) => page.send("Input.dispatchKeyEvent", { type, key, code: key === " " ? "Space" : key.length === 1 ? `Key${key.toUpperCase()}` : key,
    modifiers, autoRepeat: repeat, windowsVirtualKeyCode: CODES[key], ...(type === "keyDown" && key === "Enter" ? { text: "\r" } : type === "keyDown" && key === " " ? { text: " " } : {}) });
  const click = (selector) => page.click(selector);

  for (const [index, { name, setup, body }] of mine.entries()) {
    const id = `case-${part}-${index}`;
    const problems = [];
    const at = {
      id, page, wait, click,
      get sent() { return sent; },
      check(holds, text) { if (!holds) problems.push(text); },
      document: () => call(id, "/document"),
      guides: async () => (await call(id, "/document")).canvas.guides,
      has: (selector) => page.evaluate(`Boolean(document.querySelector(${JSON.stringify(selector)}))`),
      status: () => page.evaluate(`document.querySelector("#status").textContent`),
      async quiet() {
        for (let calm = 0, left = 300; calm < 3 && left > 0; left -= 1) {
          calm = await page.evaluate(`!gate.held.length && !document.querySelector("#save-state").textContent.match(/Working|Saving|Travail|Enregistrement|Wird|Speicher/)`) ? calm + 1 : 0;
          await pause(25);
        }
      },
      keyDown: (key, repeat = false) => keyEvent("keyDown", key, 0, repeat),
      keyUp: (key) => keyEvent("keyUp", key),
      async keyDownWith(key, modifiers) { await keyEvent("keyDown", key, modifiers); await keyEvent("keyUp", key, modifiers); },
      async key(key, modifiers = 0, times = 1) {
        for (let turn = 0; turn < times; turn += 1) { await keyEvent("keyDown", key, modifiers); await keyEvent("keyUp", key, modifiers); }
      },
      mouse: (type, { x, y }, clickCount = 0) => page.send("Input.dispatchMouseEvent", { type, x, y, ...(clickCount ? { button: "left", buttons: type === "mousePressed" ? 1 : 0, clickCount } : {}) }),
      /** A press of the mouse. `click` makes a click without a press. */
      async tap(selector) { const to = await at.place(selector); await at.mouse("mouseMoved", to); await at.mouse("mousePressed", to, 1); await at.mouse("mouseReleased", to, 1); },
      place: (selector) => page.evaluate(`(() => { const node = document.querySelector(${JSON.stringify(selector)}); node.scrollIntoView({ block: "nearest" }); const box = node.getBoundingClientRect(); return { x: box.left + box.width / 2, y: box.top + box.height / 2 }; })()`),
      focus: () => page.evaluate(`document.activeElement?.dataset?.fact || document.activeElement?.id || document.activeElement?.tagName`),
      isOpen: () => page.evaluate("Boolean(layoutDialog())"),
      opened: () => wait("layoutDialog()?.contains(document.activeElement)", "the open dialog"),
      closed: () => wait("!layoutDialog()", "the closed dialog"),
      async canvasPanel() { await click("#edit-canvas"); await wait(`document.querySelector("#guides-panel") && document.querySelector("#canvas-width")`, "the page settings"); },
      async openDialog() {
        if (!await at.has("#guides-layout")) await at.canvasPanel();
        await page.evaluate(`document.querySelector("#guides-layout").focus(), document.querySelector("#guides-layout").click()`);
        await at.opened();
      },
      async command() {
        await keyEvent("keyDown", "k", CTRL); await keyEvent("keyUp", "k", CTRL);
        await wait(`document.querySelector("#command-search") === document.activeElement`, "the command search");
        await page.evaluate(`type(document.querySelector("#command-search"), "columns layout")`);
        await wait(`document.querySelector('[data-command-id="layouts.open"][aria-selected=true]')`, "the command");
        await at.key("Enter");
        await at.opened();
        // The search gives the focus back some milliseconds later.
        await pause(60);
        at.check((await at.dialog()).inside, "the search took the focus back");
      },
      choose: async (layout, area) => {
        for (const value of [layout, area]) if (value) await page.evaluate(`document.querySelector('[data-layout-key] input[value="${value}"]').focus(), document.querySelector('[data-layout-key] input[value="${value}"]').click()`);
        await pause(30);
      },
      focusApply: () => page.evaluate(`document.querySelector("[data-layout-apply]").focus()`),
      dialog: () => page.evaluate(`(() => { const root = document.querySelector("[data-layout-key]"); if (!root) return { closed: true, inside: false };
        const text = (name) => root.querySelector('[data-fact="' + name + '"]')?.textContent ?? ""; const apply = root.querySelector("[data-layout-apply]");
        return { inside: layoutDialog().contains(document.activeElement), name: root.querySelector("input[name=layout-name]:checked")?.value, area: root.querySelector("input[name=layout-area]:checked")?.value,
          safeOff: root.querySelector("input[value=safe]").disabled, lines: Number(text("lines")), replaces: text("replaces"), waits: text("waits"), alert: text("changed"), problem: text("problem"),
          apply: apply.textContent, off: apply.disabled, preview: Boolean(root.querySelector("svg.layout-preview")) }; })()`),
      async select() {
        await page.evaluate(`document.querySelector('.layer[data-id="${at.layer}"]').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })), document.querySelector("#canvas").focus()`);
        await wait(`document.querySelector(".layer.selected")`, "the selection");
      },
      async reload() {
        await page.reload();
        await prepare();
        await wait(`document.querySelector('[role=tab][data-tab-id="${id}"][aria-selected=true]') && !document.querySelector("#canvas").hidden && document.querySelector("#canvas-image")?.naturalWidth`, "the project after a reload");
        await at.quiet();
      },
    };
    try {
      // Studio opens up to 64 projects.
      while (await page.evaluate(`document.querySelectorAll("[data-tab-close]").length`) > 30) {
        const old = await page.evaluate(`[...document.querySelectorAll("[data-tab-close]")].find((one) => one.dataset.tabClose !== "zz-other").dataset.tabClose`);
        await click(`[data-tab-close="${old}"]`);
        await wait(`!document.querySelector('[data-tab-close="${old}"]')`, "the closed tab");
      }
      await page.evaluate("gate.hold = false, gate.holdCopy = gate.holdVariants = false, gate.slowReads = 0, gate.held.length = 0");
      if (setup.layer) {
        const text = setup.layer === "text";
        const { created } = await call(id, "/operations", { actor, operation: { op: "create", position: { at: "root" }, transform: { x: 100, y: 100, width: 200, height: 100 },
          ...(text ? { type: "text", text: "Hello", fontFamily: "Noto Sans", fontSize: 32, color: "#101820" } : { type: "shape", shape: { kind: "rect" }, fill: "#b5482f" }) } });
        at.layer = created[0];
      }
      if (setup.pages) await call(id, "/pages", { action: "insert", at: 1, actor });
      for (const one of setup.pages ? ["zz-other", id] : [id]) {
        await click("#project-add");
        await wait(`document.querySelector('#project-options [data-project-id="${one}"]')`, `${one} in the list`);
        await click(`#project-options [data-project-id="${one}"]`);
        await wait(`document.querySelector('[role=tab][data-tab-id="${one}"][aria-selected=true]') && !document.querySelector("#canvas").hidden`, `the project ${one}`);
        await at.quiet();
      }
      await at.canvasPanel();
      sent = [];
      await body(at);
      const faults = page.events.filter((text) => /error|exception/i.test(text) && !/Failed to load resource/.test(text));
      if (faults.length) problems.push(`the console: ${faults.join(" | ").slice(0, 300)}`);
    } catch (error) {
      problems.push(error.message.slice(0, 500));
      await page.evaluate(`(() => { gate.hold = false; gate.slowReads = 0; for (const go of gate.held.splice(0)) go("pass"); })()`).catch(() => {});
      await at.key("Escape").catch(() => {});
    }
    page.events.length = 0;
    result.cases[name] = problems.length ? problems : "passed";
    if (problems.length) failures.push(`${name}: ${problems.join("; ")}`);
  }
  assert.ok(mine.length, "no case");
  result.ok = failures.length === 0;
} catch (error) {
  failures.push(error.stack);
} finally {
  await browser?.close();
  front?.stop();
  await server.stop();
}
result.failures = failures;
writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result, null, 2));
process.exitCode = result.ok ? 0 : 1;
