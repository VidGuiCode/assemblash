// Shared installed-browser protocol for fixture and embedded-server journeys.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const WAIT_MS = 5000;
const COMMAND_MS = 15000;
const STARTUP_MS = 30000;
const NAVIGATION_REFUSAL = /navigated or closed|Execution context was destroyed|Cannot find context/;
function withTimeout(promise, what, timeoutMs = WAIT_MS) {
  let timer;
  return Promise.race([
    Promise.resolve(promise),
    new Promise((_resolve, reject) => {
      timer = setTimeout(
        () => reject(new Error(`timed out after ${timeoutMs} ms waiting for ${what}`)),
        timeoutMs,
      );
    }),
  ]).finally(() => clearTimeout(timer));
}

// The condition itself is bounded by whatever is left of the budget, so a
// probe that never answers fails the same way a probe that keeps answering
// `false` does.
async function waitFor(condition, what, timeoutMs = WAIT_MS) {
  const deadline = Date.now() + timeoutMs;
  for (let remaining = timeoutMs; remaining > 0; remaining = deadline - Date.now()) {
    const value = await withTimeout(condition(), what, remaining);
    if (value) return value;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  throw new Error(`timed out after ${timeoutMs} ms waiting for ${what}`);
}

// Chrome can create this file before it writes the first line. Windows
// also blocks a read while Chrome still holds the file for writing.
export function readBrowserPort(profile) {
  try {
    const text = readFileSync(join(profile, "DevToolsActivePort"), "utf8");
    return /^(\d+)\r?\n/.exec(text)?.[1];
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EBUSY") return undefined;
    throw error;
  }
}

function browserExecutable() {
  const configured = process.env.ASSEMBLASH_TEST_BROWSER;
  const candidates = process.platform === "win32"
    ? [
        configured,
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
        "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
      ]
    : process.platform === "darwin"
      ? [configured, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
      : [configured, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"];
  return candidates.find((candidate) => candidate && existsSync(candidate)) ?? null;
}

class CdpPage {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    // Why no answer can come any more, and the dialog that holds the page.
    this.lost = null;
    this.dialog = null;
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (!message.id) {
        if (message.method === "Inspector.targetCrashed") this.lose("the page crashed");
        if (message.method === "Page.javascriptDialogOpening") this.dialog = message.params;
        if (message.method === "Page.javascriptDialogClosed") this.dialog = null;
        if (message.method === "Runtime.exceptionThrown") {
          this.events.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
        }
        if (message.method === "Runtime.consoleAPICalled") {
          this.events.push(message.params.args.map((arg) => arg.value ?? arg.description).join(" "));
        }
        return;
      }
      const pending = this.pending.get(message.id);
      if (!pending) return;
      this.pending.delete(message.id);
      if (message.error) pending.reject(new Error(message.error.message));
      else pending.resolve(message.result);
    });
  }

  /** Ends each command that waits. A page that is only busy keeps the time limit. */
  lose(reason) {
    this.lost ??= reason;
    for (const { reject } of this.pending.values()) reject(new Error(this.lost));
    this.pending.clear();
  }

  // A command whose answer never arrives — a browser that died, a socket that
  // closed under us, an `awaitPromise` on a promise the page never settles —
  // used to leave an entry in `pending` that nothing would ever resolve.
  send(method, params = {}) {
    const id = this.nextId++;
    const answer = new Promise((resolve, reject) => {
      if (this.lost) return reject(new Error(`${this.lost}, before ${method}`));
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
    return withTimeout(answer, `the browser to answer ${method}`, COMMAND_MS)
      .catch((error) => {
        this.pending.delete(id);
        if (this.dialog) error.message += `, while a dialog of the page is open (${this.dialog.type}: ${this.dialog.message})`;
        throw error;
      });
  }

  async evaluate(expression) {
    const result = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
      userGesture: true,
    });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    }
    return result.result.value;
  }

  // A probe that arrives while the page navigates (a login redirect, a
  // reload) is refused by the browser. That refusal means "not yet", not a
  // failure: the next probe runs in the new document.
  async waitFor(expression, description, timeoutMs = WAIT_MS) {
    try {
      await waitFor(
        () => this.evaluate(`Boolean(${expression})`).catch((error) => {
          if (NAVIGATION_REFUSAL.test(error?.message ?? "")) return false;
          throw error;
        }),
        description,
        timeoutMs,
      );
    } catch (error) {
      const page = await this.evaluate(`({
        url: location.href,
        ready: document.readyState,
        status: document.querySelector("#status")?.textContent,
        save: document.querySelector("#save-state")?.textContent
      })`).catch((reason) => ({ unreachable: reason.message }));
      throw new Error(`${error.message}: ${JSON.stringify(page)} ${this.events.join(" | ")}`);
    }
  }

  /**
   * Loads the page again. The old document can satisfy each later check, so
   * this waits until the new one is complete.
   */
  async reload() {
    await this.evaluate("window.beforeReload = true");
    await this.send("Page.reload");
    await this.waitFor(`!window.beforeReload && document.readyState === "complete"`, "the new document after a reload", STARTUP_MS);
  }

  click(selector) {
    return this.evaluate(`(() => { const node = document.querySelector(${JSON.stringify(selector)}); if (!node) throw new Error(${JSON.stringify(`missing ${selector}`)}); node.click(); return true; })()`);
  }



  key(key, options = {}) {
    return this.evaluate(`(() => {
      const target = document.activeElement instanceof Element ? document.activeElement : document.body;
      target.dispatchEvent(new KeyboardEvent("keydown", ${JSON.stringify({ key, code: options.code ?? key, bubbles: true, ...options })}));
      return true;
    })()`);
  }
}

// `scale` is the display scale. It is a browser flag, not an emulated pixel
// ratio: with an emulated one the browser scrolls in whole CSS pixels, so a
// page can stop between two device pixels, which a real display does not do.
export async function startBrowser(url, width = 1400, height = 900, beforeNavigate, scale = 1) {
  const executable = browserExecutable();
  if (!executable) return null;
  const profile = mkdtempSync(join(tmpdir(), "assemblash-ui-test-"));
  const child = spawn(executable, [
    "--headless=new",
    "--disable-gpu",
    ...(scale === 1 ? [] : [`--force-device-scale-factor=${scale}`]),
    "--no-first-run",
    "--no-default-browser-check",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "about:blank",
  ], { stdio: "ignore", windowsHide: true });
  let childError;
  child.on("error", (error) => { childError = error; });
  let socket;
  let stopped = false;
  const stop = async () => {
    if (stopped) return;
    stopped = true;
    try {
      socket?.close();
    } catch (error) {
      console.warn(`could not close the DevTools socket: ${error.message}`);
    }
    if (child.exitCode === null && child.signalCode === null && !childError) {
      const exited = new Promise((resolve) => child.once("exit", resolve));
      child.kill();
      try {
        await withTimeout(exited, "the browser to exit", STARTUP_MS);
      } catch {
        child.kill("SIGKILL");
        try {
          await withTimeout(exited, "the browser to exit after forced termination", WAIT_MS);
        } catch (error) {
          // A referenced ChildProcess can keep Node alive even after the test
          // has finished. The job timeout remains the final bound if the OS
          // refuses both termination requests.
          child.unref();
          console.warn(error.message);
        }
      }
    }
    try {
      // Chromium helpers can finish writing after the parent exits. Let
      // the asynchronous remover rescan a directory that changed meanwhile.
      await rm(profile, { recursive: true, force: true, maxRetries: 20, retryDelay: 50 });
    } catch (error) {
      console.warn(`could not remove the browser profile ${profile}: ${error.message}`);
    }
  };

  try {
    const port = await waitFor(async () => {
      if (childError) throw new Error(`browser failed to start: ${childError.message}`);
      if (child.exitCode !== null || child.signalCode !== null) {
        throw new Error(`browser exited with ${child.exitCode ?? child.signalCode}`);
      }
      return readBrowserPort(profile);
    }, "the browser to write its DevTools port file", STARTUP_MS);
    const targetController = new AbortController();
    let targets;
    try {
      targets = await withTimeout(
        fetch(`http://127.0.0.1:${port}/json/list`, {
          signal: targetController.signal,
        }).then((response) => response.json()),
        "the browser target list to be fetched and read",
        STARTUP_MS,
      );
    } catch (error) {
      targetController.abort();
      throw error;
    }
    const target = targets.find((one) => one.type === "page");
    assert.ok(target?.webSocketDebuggerUrl, "headless browser did not create a page target");
    socket = new WebSocket(target.webSocketDebuggerUrl);
    await withTimeout(
      new Promise((resolve, reject) => {
        socket.addEventListener("open", resolve, { once: true });
        socket.addEventListener("error", reject, { once: true });
      }),
      "the DevTools socket to open",
      STARTUP_MS,
    );
    const page = new CdpPage(socket);
    // Else a browser that is gone looks like a page that is busy.
    socket.addEventListener("close", () => { if (!stopped) page.lose("the connection to the browser is closed"); });
    child.once("exit", (code, signal) => { if (!stopped) page.lose(`the browser ended (${signal ?? code})`); });
    await page.send("Runtime.enable");
    await page.send("Page.enable");
    await page.send("Inspector.enable");
    await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale === 1 ? 1 : 0, mobile: false });
    if (beforeNavigate) await beforeNavigate(page);
    await page.send("Page.navigate", { url });
    await page.waitFor(`document.readyState === "complete" && document.querySelector("#status")?.textContent?.toLowerCase().includes("ready")`, "editor startup", STARTUP_MS);
    // A swipe to the right goes back to the empty page before this one. Studio
    // then asks before it closes, and no command gets an answer.
    await page.send("Page.resetNavigationHistory");
    return { page, child, profile, close: stop };
  } catch (error) {
    await stop();
    throw error;
  }
}
