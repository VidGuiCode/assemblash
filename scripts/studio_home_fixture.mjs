// Neutral offline projects for the real-server Home test and screenshot set.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, utimesSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { join } from "node:path";
import { setTimeout as pause } from "node:timers/promises";

const env = { ...process.env };
for (const key of ["ASSEMBLASH_WORKSPACE", "ASSEMBLASH_FONT_STORE", "ASSEMBLASH_BIND", "ASSEMBLASH_TOKEN"]) delete env[key];

export function cli(binary, ...args) {
  const run = spawnSync(binary, args, { env, encoding: "utf8", windowsHide: true, timeout: 30000 });
  assert.equal(run.status, 0, `${args[0]}: ${run.stderr}`);
  return run.stdout.trim();
}

const colours = [
  ["#f5d385", "#982e26", "#fcf4dc", "#352221"],
  ["#192c3d", "#73b5ad", "#e9c679", "#edf3eb"],
  ["#f0e2d9", "#ce4c35", "#3c4b50", "#ffba52"],
  ["#234641", "#f7e6bf", "#81a589", "#e09565"],
  ["#cdddeb", "#1c3953", "#fdf5ec", "#dc6844"],
  ["#242127", "#ffa76d", "#ef6e50", "#fde6c8"],
];
const sizes = [[1200, 900], [1920, 1080], [1080, 1350], [1080, 1080], [1200, 800], [1050, 1485]];
const names = ["Summer edition", "Harbour studies", "Launch poster", "Field notes", "Form and space", "Evening programme"];
const serial = (index) => String(index).padStart(3, "0");
const ident = (type, index) => `${type}_${String(index + 1).padStart(26, "0")}`;

export function makeProject(workspace, index) {
  const id = `project-${serial(index)}`;
  const pattern = index % colours.length;
  const [background, a, b, c] = colours[pattern];
  const [width, height] = sizes[pattern];
  const layers = [];
  function shape(kind, fill, x, y, w, h, rotation = 0) {
    layers.push({
      id: ident("layer", index * 10 + layers.length), name: `Form ${layers.length + 1}`,
      transform: { x, y, width: w, height: h, rotation },
      visible: true, locked: false, protected: false, readOnly: false, opacity: 1, effects: [],
      type: "shape", shape: { kind }, fill,
    });
  }
  const r = Math.min(width, height);
  if (pattern % 3 === 0) {
    shape("ellipse", a, width * .09, height * .11, r * .74, r * .74);
    shape("ellipse", b, width * .42, height * .3, r * .55, r * .55);
    shape("rect", c, width * .53, 0, r * .07, height, 25);
  } else if (pattern % 3 === 1) {
    shape("ellipse", b, width * .63, height * .12, r * .35, r * .35);
    shape("rect", a, -r * .14, height * .5, width * 1.2, height * .6, -12);
    shape("rect", c, -r * .18, height * .64, width * 1.2, height * .6, 9);
  } else {
    shape("rect", a, width * .11, height * .09, width * .78, height * .82);
    shape("ellipse", c, width * .17, height * .15, r * .66, r * .66);
    shape("rect", b, width * .3, height * .37, width * .4, height * .45, 28);
  }
  const project = {
    schemaVersion: 1, version: 0, id: ident("doc", index),
    name: index < names.length ? names[pattern] : `Study ${serial(index)}`,
    canvas: { width, height, background }, layers, assets: [],
    slots: index % 20 === 2 ? [{ name: "accent", kind: "color", layer: layers[0].id, required: false }] : [],
  };
  if (index === 6) project.name = "Autumn exhibition — layouts for the main entrance and gallery";
  const directory = join(workspace, "projects", id);
  mkdirSync(directory);
  const source = join(directory, "document.json");
  writeFileSync(source, JSON.stringify(project));
  const modified = 1760000000 - index * 60;
  utimesSync(source, modified, modified);
  return id;
}

export async function startHomeWorkspace(binary, workspace, count, uiDir) {
  assert.ok(!existsSync(workspace), `Use a fresh workspace for Home: ${workspace}`);
  cli(binary, "workspace", "--workspace", workspace);
  writeFileSync(join(workspace, "config.toml"), "open-browser = false\nbind = '127.0.0.1'\nupdateCheck = 'off'\n");
  const ids = Array.from({ length: count }, (_, n) => makeProject(workspace, n));
  const probe = createServer();
  await new Promise((done) => probe.listen(0, "127.0.0.1", done));
  const port = probe.address().port;
  await new Promise((done) => probe.close(done));
  const base = `http://127.0.0.1:${port}`;
  const args = ["serve", "--workspace", workspace, "--port", String(port)];
  if (uiDir) args.push("--ui-dir", uiDir);
  const start = performance.now();
  const server = spawn(binary, args, { env, stdio: "ignore", windowsHide: true });
  const close = async () => {
    if (server.exitCode !== null || server.signalCode !== null) return;
    const exited = new Promise((done) => server.once("exit", done));
    server.kill();
    await exited;
  };
  try {
    for (;;) {
      assert.ok(server.exitCode === null, `server exited ${server.exitCode}`);
      assert.ok(performance.now() - start < 60000, "server startup timed out");
      try { if ((await fetch(`${base}/api/version`)).ok) break; } catch { /* not ready */ }
      await pause(50);
    }
    return { base, ids, close, startupMs: performance.now() - start };
  } catch (error) {
    await close();
    throw error;
  }
}
