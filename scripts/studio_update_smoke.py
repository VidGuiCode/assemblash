#!/usr/bin/env python3
"""Exercise the local update protocol with disposable copies and a loopback feed.

Pass --binary for failure and rollback checks. To test a successful upgrade,
also pass --next-binary with a newer version from the same restart protocol.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import io
import json
import os
import platform
import secrets
import shutil
import subprocess
import tarfile
import tempfile
import threading
import time
import urllib.error
import urllib.request
from contextlib import contextmanager, nullcontext
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from release_smoke import Mcp


def wait(probe, reason, timeout=30):
    end = time.monotonic() + timeout
    while time.monotonic() < end:
        try:
            if value := probe():
                return value
        except (OSError, ValueError):
            pass
        time.sleep(0.1)
    raise RuntimeError(f"timeout waiting for {reason}")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def command(exe, *args, env=None):
    return subprocess.run([exe, *args], env=env, capture_output=True, check=True, text=True, timeout=30,
                          creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0)).stdout.strip()


def version(exe):
    return command(exe, "--version").split()[-1]


class Feed(BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def do_GET(self):
        self.server.requests.append(self.path)
        body = self.server.routes.get(self.path)
        if body is None:
            self.send_error(404)
            return
        if self.path == self.server.blocked:
            self.server.waiting.set()
            # The cancellation test releases this response in its finally
            # block. Its HTTP requests already have timeouts. A separate
            # deadline here can turn cancellation into a download failure.
            self.server.release.wait()
        self.send_response(200)
        self.send_header("Content-Length", str(len(body) + (100 if self.path == self.server.interrupted else 0)))
        self.end_headers()
        self.wfile.write(body)


def publish(server, target, binary, launcher=None):
    os_id = {"windows": "windows", "linux": "linux", "darwin": "macos"}[platform.system().lower()]
    arch = server.arch
    stem = f"assemblash-v{target}-{os_id}-{arch}"
    name = f"{stem}.exe" if os_id == "windows" else f"{stem}.tar.gz"
    if os_id != "windows":
        stream = io.BytesIO()
        with tarfile.open(fileobj=stream, mode="w:gz") as archive:
            member = tarfile.TarInfo(f"{stem}/assemblash")
            member.size = len(binary)
            archive.addfile(member, io.BytesIO(binary))
        binary = stream.getvalue()
    base = f"/v{target}"
    sums = f"{digest(binary)}  {name}\n"
    server.routes = {
        "/releases.atom": f"<feed><entry><title>v{target}</title></entry></feed>".encode(),
        f"{base}/{name}": binary,
    }
    if launcher:
        label = f"{stem}-studio.exe"
        server.routes[f"{base}/{label}"] = launcher
        sums += f"{digest(launcher)}  {label}\n"
    server.routes[f"{base}/SHA256SUMS"] = sums.encode()
    return f"{base}/{name}"


def run(args, directory, feed):
    root = directory / "workspace"
    folder = directory / "install with spaces"
    folder.mkdir()
    exe = folder / ("assemblash.exe" if os.name == "nt" else "assemblash")
    shutil.copy2(args.binary, exe)
    installed = version(exe)
    if os.name == "nt":
        from windows_launcher_smoke import editor_exit, subsystem
        feed.arch = "aarch64" if subsystem(exe)[0] == 0xAA64 else "x86_64"
    else:
        feed.arch = "aarch64" if platform.machine().lower() in {"arm64", "aarch64"} else "x86_64"
    engine_before = digest(exe.read_bytes())
    launcher = folder / "assemblash-studio.exe"
    if args.launcher:
        assert os.name == "nt"
        shutil.copy2(args.launcher, launcher)
        (folder / f".assemblash-{args.owner}").write_bytes(b"assemblash-studio-v1")
    initial_launcher = launcher.read_bytes() if args.launcher else None
    cli_copy = directory / "cli"
    if args.next_binary:
        # Freeze the exact same inputs for both upgrade paths. A concurrent
        # build can replace either source path while the browser is running.
        shutil.copytree(folder, cli_copy)
    target = version(args.next_binary) if args.next_binary else ".".join(
        [*installed.split(".")[:2], str(int(installed.split(".")[2]) + 1)])
    assert tuple(map(int, target.split("."))) > tuple(map(int, installed.split(".")))
    feed_url = f"http://127.0.0.1:{feed.server_port}"
    environment = {k: v for k, v in os.environ.items() if not k.startswith("ASSEMBLASH_")}
    environment.update(ASSEMBLASH_WORKSPACE=str(root), ASSEMBLASH_UPDATE_FEED=f"{feed_url}/releases.atom",
                       ASSEMBLASH_UPDATE_DOWNLOAD=feed_url)
    command(exe, "workspace", "--workspace", root, env=environment)
    config = root / "config.toml"
    config.write_text("bind = '127.0.0.1'\nopen-browser = false\nupdateCheck = 'off'\n", encoding="utf-8")
    project = root / "projects" / "example"
    command(exe, "new", project, "--width", "256", "--height", "200", env=environment)
    command(exe, "add-rect", project, "--width", "32", "--height", "32", "--fill", "#336699", env=environment)
    if args.browser:
        command(exe, "new", root / "projects" / "other", "--width", "300", "--height", "200", env=environment)
        lettering = root / "projects" / "lettering"
        font = Path(__file__).resolve().parents[1] / "crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf"
        command(exe, "font", "add", font, "--license", "OFL-1.1", "--font-store", root / "fonts", env=environment)
        command(exe, "new", lettering, "--width", "350", "--height", "160", env=environment)
        layer = command(exe, "add-text", lettering, "--text", "Hello", "--font", "Noto Sans", "--size", "24",
                        "--runs", '[{"text":"Hello","color":"#996633"}]', "--width", "220", "--height", "90",
                        env=environment)
        command(exe, "slot", "define", lettering, "--layer", layer, "--name", "headline", env=environment)
    record = root / "running.json"
    source = lambda: json.loads(record.read_text(encoding="utf-8"))
    base = None
    checks = []

    def request(path, data=None, expected=200, *, method=None, origin=True):
        headers = {"Content-Type": "application/json"}
        if origin:
            headers.update({"Origin": base, "Sec-Fetch-Site": "same-origin", "X-Assemblash-Update": path.split("-")[-1]})
        req = urllib.request.Request(base + path, None if data is None else json.dumps(data).encode(), headers, method=method)
        try:
            with local.open(req, timeout=30) as reply:
                code, payload = reply.status, json.loads(reply.read())
        except urllib.error.HTTPError as error:
            code, payload = error.code, json.loads(error.read())
        if code == 503 and payload.get("error", {}).get("code") == "starting":
            raise ConnectionRefusedError("the supervisor is still checking the replacement")
        assert code == expected, (path, code, payload)
        return payload

    local = urllib.request.build_opener(urllib.request.ProxyHandler({}))

    def start(friendly=True):
        cmd = [exe, "serve", "--workspace", root, "--port", "0"]
        if friendly:
            cmd.append("--friendly")
        return subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=log,
                                env=environment, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))

    def status():
        return request("/api/update-status")

    def offered():
        result = request("/api/update-check", {})
        assert result["latest"] == target and result["newer"] and result["consent"] == "off"

    def cleaned():
        return not any(folder.glob("*.old")) and not any(folder.glob("*.old.confirmed"))

    @contextmanager
    def live_client():
        # A Windows client can keep the previous image mapped until it exits.
        # Reuse its original pipe after restart, then check a new process too.
        client = Mcp.start(exe, root, "studio-update")
        try:
            before = client.tool("get_document_state", {"project": "example"})

            def same(after):
                # A newer version can answer with more fields, such as `revision`.
                return {key: after.get(key) for key in before} == before
            yield
            assert same(client.tool("get_document_state", {"project": "example"}))
        finally:
            client.close()
        wait(cleaned, "cleanup after the original MCP process exits")
        current = Mcp.start(exe, root, "studio-update-new")
        try:
            assert same(current.tool("get_document_state", {"project": "example"}))
        finally:
            current.close()
        checks.append("original MCP connection and new client after restart")

    def prepare(expected=200, ticket=None, **extra):
        ticket = ticket or {"requestId": secrets.token_hex(16)}
        reply = request("/api/update-install", {**ticket, "version": target, **extra}, expected)
        if expected == 200:
            assert reply["phase"] == "ready"
        return ticket

    def restart(ticket, rollback):
        pid = source()["pid"]
        before = (project / "document.json").read_bytes()
        supervisor = editor_exit(pid, timeout_ms=60000) if os.name == "nt" else nullcontext()
        with supervisor:
            request("/api/update-restart", ticket)
        wait(lambda: source()["pid"] != pid and source()["url"] == base and status().get("studio", {}).get("restart"),
             "restart at the original address", 50)
        result = status()
        assert result["studio"]["restart"] == {**ticket, "rolledBack": rollback}, result
        assert result["current"] == (installed if rollback else target)
        assert request("/api/open-tabs") == tabs
        assert not (project / ".assemblash-lock").exists()
        assert (project / "document.json").read_bytes() == before
        request("/api/projects/example/document")
        assert (project / ".assemblash-lock").exists()
        if rollback:
            wait(cleaned, "recovery cleanup")
        assert version(exe) == result["current"]

    def browser_restart(rollback):
        saved = request("/api/open-tabs")
        assert saved["active"] == "example", saved
        before = {path: path.read_bytes() for path in (root / "projects").glob("*/document.json")}
        pid = source()["pid"]
        outcome = "restored" if rollback else "updated"
        test = subprocess.run(["node", Path(__file__).with_name("studio_update_browser.mjs"), base, root,
                               installed, target, outcome, *([args.screenshot] if args.screenshot else [])],
                              timeout=180, capture_output=True, encoding="utf-8",
                              creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        assert test.returncode == 0, test.stderr
        saved = request("/api/open-tabs")
        assert saved == {"projects": ["example", "lettering", "other"], "active": "example"}, saved
        assert source()["pid"] != pid and source()["url"] == base
        assert status()["studio"]["restart"]["rolledBack"] == rollback
        assert version(exe) == (installed if rollback else target)
        assert all(path.read_bytes() == data for path, data in before.items())
        if rollback:
            wait(cleaned, "browser restart cleanup")
        checks.append(f"Settings {outcome}, same tab, viewport, canvas, styled text, template batch and blocked storage")

    def cli_upgrade(installation, paired):
        # Use a separate copy and workspace so that the live editor stays open.
        binary = installation / exe.name
        companion = installation / launcher.name
        env = dict(environment, ASSEMBLASH_WORKSPACE=str(directory / f"{installation.name}-workspace"))
        detail = command(binary, "upgrade", "--check", env=env)
        assert f"local: {installed}" in detail and f"latest: {target}" in detail
        assert digest(binary.read_bytes()) == engine_before
        # The manifest has the correct hash for a file with the wrong version.
        newer = args.next_binary.read_bytes()
        publish(feed, target, newer if paired else binary.read_bytes(), initial_launcher if paired else None)
        refused = subprocess.run([binary, "upgrade"], env=env, capture_output=True, timeout=60,
                                 creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        assert refused.returncode != 0 and b"do not match the release" in refused.stderr, refused.stderr
        assert digest(binary.read_bytes()) == engine_before
        if paired:
            assert companion.read_bytes() == initial_launcher
        assert not list(installation.glob("*.old*")) and not list(installation.glob(".assemblash-update-*"))
        publish(feed, target, newer, args.next_launcher.read_bytes() if paired else None)
        assert f"updated to {target}" in command(binary, "upgrade", env=env)
        assert version(binary) == target and digest(binary.read_bytes()) == digest(newer)
        if paired:
            assert version(companion) == target and companion.read_bytes() == args.next_launcher.read_bytes()
        assert not list(installation.glob("*.old*")) and not list(installation.glob(".assemblash-update-*"))
        owner = args.owner if paired else "standalone"
        checks.append(f"{owner} CLI check, rollback, replacement, version and cleanup")

    with (directory / "editor.log").open("wb") as log:
        process = start(False)
        try:
            base = wait(lambda: source()["url"], "explicit server")
            assert "studio" not in status()
            request("/api/update-check", {}, 403)
            checks.append("explicit server refused")
            process.terminate()
            process.wait(15)
            process = start()
            base = wait(lambda: source()["url"] if source()["pid"] == process.pid else None, "interactive editor")
            assert not feed.requests
            assert status()["studio"]["owner"] == (args.owner if args.launcher else "standalone")
            assert command(exe, env=environment) == base
            assert source()["pid"] == process.pid
            checks.append("same-workspace reuse")
            request("/api/update-check", {}, 403, origin=False)
            request("/api/update-install", {"version": target, "url": feed_url, "requestId": "0"*32}, 400)
            assert not feed.requests
            checks.append("origin and request validation")
            request("/api/update-check", {}, 502)
            assert status()["studio"]["phase"] == "idle"
            checks.append("offline")
            asset = publish(feed, target, b"invalid program", initial_launcher)
            managed = directory / ("WinGet" if os.name == "nt" else "Cellar") / exe.name
            managed.parent.mkdir()
            shutil.copy2(exe, managed)
            previous = len(feed.requests)
            result = subprocess.run([managed, "upgrade"], capture_output=True, timeout=30,
                                    env=dict(environment, ASSEMBLASH_WORKSPACE=str(directory / "managed-workspace")),
                                    creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
            assert result.returncode != 0 and digest(managed.read_bytes()) == engine_before
            assert feed.requests[previous:] == ["/releases.atom"]
            checks.append("package manager ownership")
            # A directory in the cache slot denies atomic replacement even
            # in an elevated build container. Keep its contents untouched.
            cache = root / "update-cache.json"
            cache.mkdir()
            (cache / "unrelated").write_bytes(b"keep")
            failure = request("/api/update-check", {}, 500)
            assert failure["error"]["code"] == "updateWrite", failure
            assert (cache / "unrelated").read_bytes() == b"keep"
            (cache / "unrelated").unlink()
            cache.rmdir()
            checks.append("denied write")
            offered()
            tabs = {"projects": ["example"], "active": "example"}
            document = request("/api/projects/example/document")
            request("/api/open-tabs", tabs, method="PUT")
            feed.routes[asset] += b"tampered"
            prepare(422)
            asset = publish(feed, target, b"invalid program", initial_launcher)
            feed.interrupted = asset
            prepare(502)
            feed.interrupted = None
            checks.append("bad checksum and interrupted download")
            with concurrent.futures.ThreadPoolExecutor(1) as pool:
                ticket = {"requestId": secrets.token_hex(16)}
                feed.blocked = asset
                pending = pool.submit(prepare, 409, ticket)
                try:
                    assert feed.waiting.wait(15)
                    assert status()["studio"]["phase"] == "downloading"
                    request("/api/update-cancel", ticket)
                    assert status()["studio"]["phase"] == "idle"
                    assert request("/api/projects/example/document") == document
                finally:
                    feed.release.set()
                    feed.blocked = None
                pending.result()
            assert not list(folder.glob(".assemblash-update-*"))
            checks.append("cancel during download")
            feed.routes["/releases.atom"] = b"<feed><entry><title>v999.9.9</title></entry></feed>"
            prepare(409)
            publish(feed, target, b"invalid program", initial_launcher)
            ticket = prepare()
            prepare(409)
            request("/api/update-restart", {"requestId": "0"*32}, 409)
            feed.routes["/releases.atom"] = b"<feed><entry><title>v999.9.9</title></entry></feed>"
            request("/api/update-restart", ticket, 409)
            publish(feed, target, b"invalid program", initial_launcher)
            request("/api/update-cancel", ticket)
            request("/api/update-restart", ticket, 409)
            assert digest(exe.read_bytes()) == engine_before
            checks.append("release changed, duplicate, wrong ticket and cancellation")
            request("/api/open-tabs", {"projects": ["busy"], "active": "busy"}, method="PUT")
            ticket = prepare()
            request("/api/update-restart", ticket, 409)
            request("/api/update-cancel", ticket)
            request("/api/open-tabs", tabs, method="PUT")
            checks.append("unavailable project")
            # An agent edit committed during preparation must survive rollback exactly once.
            ticket = prepare()
            change = {"expectedVersion": document["version"], "actor": {"kind": "agent", "detail": "test"},
                      "operation": {"op": "move", "id": document["layers"][0]["id"], "dx": 5, "dy": 0}}
            request("/api/projects/example/operations", change)
            with live_client():
                restart(ticket, True)
            assert digest(exe.read_bytes()) == engine_before
            if initial_launcher:
                assert launcher.read_bytes() == initial_launcher
            assert request("/api/projects/example/document")["version"] == document["version"] + 1
            checks.append("failed startup, rollback, project bytes and locks")
            publish(feed, target, exe.read_bytes(), initial_launcher)
            wrong_version = prepare()
            if os.name == "nt":
                # Windows readers can deny deletion while they inspect the
                # record. Recovery must still publish the new editor process.
                with record.open("rb") as reader:
                    release = threading.Timer(1, reader.close)
                    release.start()
                    try:
                        restart(wrong_version, True)
                    finally:
                        release.join()
                checks.append("rollback with an open instance record")
            else:
                restart(wrong_version, True)
            assert digest(exe.read_bytes()) == engine_before
            checks.append("wrong executable version")
            publish(feed, target, b"invalid program", initial_launcher)
            if args.browser:
                browser_restart(True)
            if args.next_binary:
                after = args.next_launcher.read_bytes() if args.next_launcher else initial_launcher
                if initial_launcher:
                    publish(feed, target, args.next_binary.read_bytes(), initial_launcher)
                    # The engine is correct but the launcher still names the previous version.
                    ticket = prepare()
                    request("/api/update-restart", ticket)
                    wait(lambda: (status()["studio"].get("restart") or {}).get("requestId") == ticket["requestId"],
                         "mixed pair refusal", 50)
                    assert status()["studio"]["restart"]["rolledBack"]
                    assert digest(exe.read_bytes()) == engine_before and launcher.read_bytes() == initial_launcher
                    checks.append("mismatched launcher rollback")
                publish(feed, target, args.next_binary.read_bytes(), after)
                offered()
                with live_client():
                    if args.browser:
                        browser_restart(False)
                    else:
                        restart(prepare(), False)
                assert status()["studio"]["owner"] == (args.owner if args.launcher else "standalone")
                assert digest(exe.read_bytes()) == digest(args.next_binary.read_bytes())
                if after:
                    assert launcher.read_bytes() == after
                checks.append("upgrade and verified restart")
                if args.launcher:
                    standalone = directory / "standalone"
                    standalone.mkdir()
                    shutil.copy2(cli_copy / exe.name, standalone / exe.name)
                    cli_upgrade(standalone, paired=False)
                cli_upgrade(cli_copy, paired=bool(args.launcher))
            assert not list(folder.glob(".assemblash-update-*"))
            assert "updateCheck = 'off'" in config.read_text(encoding="utf-8")
            print(json.dumps({"installed": installed, "target": target, "checks": checks}))
        except Exception:
            print("Completed checks:", checks, flush=True)
            print("Installation files:", sorted(p.name for p in folder.iterdir()), flush=True)
            print("Instance:", source() if record.exists() else None, flush=True)
            raise
        finally:
            if base:
                try:
                    if source()["url"] == base:
                        request("/api/shutdown", {})
                        wait(lambda: not record.exists(), "shutdown")
                except (ValueError, OSError, AssertionError):
                    pass
            if process.poll() is None:
                process.terminate()
            process.wait(15)
            log.flush()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--binary", required=True, type=Path)
    parser.add_argument("--next-binary", type=Path)
    parser.add_argument("--launcher", type=Path)
    parser.add_argument("--next-launcher", type=Path)
    parser.add_argument("--owner", choices=("portable", "setup"), default="portable")
    parser.add_argument("--browser", action="store_true")
    parser.add_argument("--screenshot", type=Path)
    args = parser.parse_args()
    if bool(args.next_launcher) != bool(args.launcher and args.next_binary):
        parser.error("a paired upgrade needs --launcher and --next-launcher")
    if args.owner == "setup" and not args.launcher:
        parser.error("--owner setup requires --launcher")
    with tempfile.TemporaryDirectory(prefix="assemblash-update-") as tmp, ThreadingHTTPServer(("127.0.0.1", 0), Feed) as feed:
        feed.requests, feed.routes, feed.interrupted = [], {}, None
        feed.blocked, feed.waiting, feed.release = None, threading.Event(), threading.Event()
        thread = threading.Thread(target=feed.serve_forever, daemon=True)
        thread.start()
        try:
            run(args, Path(tmp), feed)
        except Exception:
            log = Path(tmp) / "editor.log"
            if log.exists():
                print(log.read_text(encoding="utf-8", errors="replace")[-2000:])
            raise
        finally:
            feed.release.set()
            feed.shutdown()
