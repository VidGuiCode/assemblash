// The engine server, and an interface build in front of it, for the page view
// benchmark and the page view browser check.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer, request as httpRequest } from "node:http";
import { createServer as createTcpServer } from "node:net";
import { extname, join, normalize } from "node:path";

const env = { ...process.env };
for (const key of ["ASSEMBLASH_WORKSPACE", "ASSEMBLASH_FONT_STORE", "ASSEMBLASH_BIND", "ASSEMBLASH_TOKEN"]) delete env[key];
export const pause = (ms) => new Promise((done) => setTimeout(done, ms));

/** Runs one command of the engine and returns what it prints. */
export function cli(binary, ...args) {
  const run = spawnSync(binary, args.map(String), { env, encoding: "utf8", windowsHide: true, timeout: 60000 });
  assert.equal(run.status, 0, `${args[0]}: ${run.stderr}`);
  return run.stdout.trim();
}

async function freePort() {
  const probe = createTcpServer();
  await new Promise((done) => probe.listen(0, "127.0.0.1", done));
  const { port } = probe.address();
  await new Promise((done) => probe.close(done));
  return port;
}

/** Starts the server of the engine on a workspace. */
export async function serve(binary, workspace) {
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(binary, ["serve", "--workspace", workspace, "--port", String(port), "--reclaim-stale-locks"],
    { env, stdio: "ignore", windowsHide: true });
  for (let tries = 0; ; tries += 1) {
    try { if ((await fetch(`${base}/api/version`)).ok) break; } catch { /* not yet */ }
    assert.ok(child.exitCode === null && tries < 300, "the server did not start");
    await pause(50);
  }
  return {
    base,
    child,
    async stop() {
      try {
        await fetch(`${base}/api/shutdown`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
      } catch { /* already gone */ }
      for (let tries = 0; child.exitCode === null && tries < 60; tries += 1) await pause(50);
      if (child.exitCode === null) child.kill();
    },
  };
}

// --- another interface build --------------------------------------------------

/**
 * Serves `folder` in front of the engine: same API, another interface. With
 * `null`, the interface is the one of the engine too. While `cut` in the
 * answer accepts a request, the engine does it and the connection then closes
 * with no answer.
 */
export async function serveInterface(folder, engine) {
  const target = new URL(engine);
  const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
  const server = createServer((incoming, outgoing) => {
    const { pathname } = new URL(incoming.url, "http://localhost");
    const file = folder && join(folder, normalize(pathname === "/" ? "/index.html" : pathname));
    if (file && !pathname.startsWith("/api/") && file.startsWith(folder) && existsSync(file) && statSync(file).isFile()) {
      outgoing.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream", "cache-control": "no-cache" });
      outgoing.end(readFileSync(file));
      return;
    }
    const headers = { ...incoming.headers, host: target.host };
    if (headers.origin) headers.origin = target.origin;
    const upstream = httpRequest({ host: target.hostname, port: target.port, path: incoming.url, method: incoming.method, headers }, (answer) => {
      if (front.cut?.(incoming)) {
        answer.resume();
        answer.on("end", () => incoming.socket.destroy());
        return;
      }
      outgoing.writeHead(answer.statusCode, answer.headers);
      answer.pipe(outgoing);
    });
    upstream.on("error", () => outgoing.destroy());
    // The page cancelled the request: the engine must see that too.
    outgoing.on("close", () => upstream.destroy());
    incoming.pipe(upstream);
  });
  const port = await freePort();
  await new Promise((done) => server.listen(port, "127.0.0.1", done));
  const front = { base: `http://127.0.0.1:${port}`, cut: null, stop: () => { server.closeAllConnections(); server.close(); } };
  return front;
}
