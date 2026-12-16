// Measure an input event through rendering and layout of the results.
// Pass a fixture workspace containing the perf-heavy project and its fonts.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as pause } from "node:timers/promises";
import { parseArgs } from "node:util";
import { startBrowser } from "../ui/browser-harness.mjs";

const { values } = parseArgs({ options: {
  binary: { type: "string" }, fixture: { type: "string" }, "ui-dir": { type: "string" },
} });
assert.ok(values.binary && values.fixture, "Pass --binary and --fixture");
const workspace = mkdtempSync(join(tmpdir(), "assemblash-palette-"));
let server;
let session;
try {
  const project = "perf-heavy";
  for (const part of ["fonts", join("projects", project)]) {
    cpSync(join(values.fixture, part), join(workspace, part), {
      recursive: true, filter: (source) => !source.endsWith(".assemblash-lock"),
    });
  }
  writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\nupdateCheck = 'off'\n");
  writeFileSync(join(workspace, "open-tabs.json"), JSON.stringify({ projects: [project], active: project }));
  const args = ["serve", "--workspace", workspace, "--port", "0"];
  if (values["ui-dir"]) args.push("--ui-dir", resolve(values["ui-dir"]));
  const env = { ...process.env };
  for (const name of ["ASSEMBLASH_WORKSPACE", "ASSEMBLASH_FONT_STORE", "ASSEMBLASH_BIND", "ASSEMBLASH_TOKEN"]) delete env[name];
  server = spawn(resolve(values.binary), args, { env, windowsHide: true, stdio: "ignore" });
  let url;
  for (let i = 0; i < 300 && !url; i++) {
    await pause(100);
    assert.equal(server.exitCode, null, "server startup");
    try { url = JSON.parse(readFileSync(join(workspace, "running.json"))).url; } catch { /* still starting */ }
  }
  assert.ok(url);
  session = await startBrowser(url);
  assert.ok(session);
  const { page } = session;
  await page.waitFor(`document.querySelector("#canvas-image")?.naturalWidth > 0 &&
    document.querySelectorAll(".layer").length > 40`, "fixture render", 60000);
  await page.key("k", { ctrlKey: true });
  await page.waitFor(`document.activeElement?.id === "command-search"`, "search");
  const samples = await page.evaluate(`(async () => {
    const input = document.querySelector("#command-search");
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    await document.fonts.ready;
    const samples = [];
    for (const query of ["a", "lay", "layer", "text", "z", "zoom", "200%", "noto", "lyr", "perf", "zzzzzz", ""]) {
      await new Promise(resolve => requestAnimationFrame(resolve));
      const start = performance.now();
      set.call(input, query);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await Promise.resolve();
      document.querySelector("#command-results").getBoundingClientRect();
      const count = document.querySelectorAll("[data-command-id]").length;
      samples.push({ query, count, ms: performance.now() - start });
    }
    return samples;
  })()`);
  console.log(JSON.stringify({ project, samples, maximum: Math.max(...samples.map(({ ms }) => ms)) }));
  assert.equal(samples.at(-2).count, 0, "an unmatched query clears the list");
  assert.ok(samples.at(-1).count > 40);
  assert.ok(samples.every(({ ms }) => ms < 50), "each query must display results in under 50 ms");
} finally {
  await session?.close();
  if (server?.exitCode === null) {
    const closed = new Promise((resolve) => server.once("exit", resolve));
    server.kill();
    await closed;
  }
  rmSync(workspace, { recursive: true, force: true, maxRetries: 3 });
}
