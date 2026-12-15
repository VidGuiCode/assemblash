import assert from "node:assert/strict";
import { spawn } from "node:child_process";

/** A minimal MCP client over the stdio relay, which moves to the running server. */
export class Mcp {
  constructor(binary, workspace, env) {
    this.process = spawn(binary, ["mcp", "--workspace", workspace], { env, stdio: ["pipe", "pipe", "ignore"], windowsHide: true });
    this.buffer = "";
    this.waiting = new Map();
    this.nextId = 1;
    this.process.stdout.setEncoding("utf8");
    this.process.stdout.on("data", (chunk) => {
      this.buffer += chunk;
      let newline;
      while ((newline = this.buffer.indexOf("\n")) >= 0) {
        const line = this.buffer.slice(0, newline).trim();
        this.buffer = this.buffer.slice(newline + 1);
        if (!line) continue;
        const message = JSON.parse(line);
        const entry = this.waiting.get(message.id);
        if (!entry) continue;
        this.waiting.delete(message.id);
        message.error ? entry.reject(new Error(JSON.stringify(message.error))) : entry.resolve(message.result);
      }
    });
  }
  send(message) {
    this.process.stdin.write(JSON.stringify(message) + "\n");
  }
  call(method, params) {
    const id = this.nextId++;
    const answer = new Promise((done, fail) => {
      const timer = setTimeout(() => {
        this.waiting.delete(id);
        fail(new Error(`MCP ${method} timed out`));
      }, 30000);
      this.waiting.set(id, {
        resolve(value) { clearTimeout(timer); done(value); },
        reject(error) { clearTimeout(timer); fail(error); },
      });
    });
    this.send({ jsonrpc: "2.0", id, method, params });
    return answer;
  }
  async start(name) {
    const answer = await this.call("initialize", {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name, version: "1" },
    });
    assert.equal(answer.serverInfo?.name, "assemblash");
    this.send({ jsonrpc: "2.0", method: "notifications/initialized", params: {} });
  }
  async tool(name, args) {
    const result = await this.call("tools/call", { name, arguments: args });
    assert.ok(!result.isError, `MCP ${name} refused: ${JSON.stringify(result)}`);
    return result.structuredContent ?? {};
  }
  close() {
    for (const entry of this.waiting.values()) entry.reject(new Error("MCP client closed"));
    this.waiting.clear();
    this.process.stdin.end();
    this.process.kill();
  }
}
