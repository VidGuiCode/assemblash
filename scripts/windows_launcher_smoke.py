#!/usr/bin/env python3
"""Check the real Windows GUI launcher in a new, offline workspace."""

import argparse
import concurrent.futures
from contextlib import contextmanager
import ctypes
import json
import os
from pathlib import Path
import shutil
import socket
import struct
import subprocess
import tempfile
import urllib.request


@contextmanager
def editor_exit(pid, timeout_ms=30000):
    """Wait for the exact editor process, including its Windows image handles."""
    kernel = ctypes.WinDLL("kernel32", use_last_error=True)
    kernel.OpenProcess.argtypes = [ctypes.c_ulong, ctypes.c_int, ctypes.c_ulong]
    kernel.OpenProcess.restype = ctypes.c_void_p
    kernel.WaitForSingleObject.argtypes = [ctypes.c_void_p, ctypes.c_ulong]
    kernel.GetExitCodeProcess.argtypes = [ctypes.c_void_p, ctypes.POINTER(ctypes.c_ulong)]
    kernel.CloseHandle.argtypes = [ctypes.c_void_p]
    handle = kernel.OpenProcess(0x00101000, False, pid)  # SYNCHRONIZE | PROCESS_QUERY_LIMITED_INFORMATION
    if not handle:
        raise ctypes.WinError(ctypes.get_last_error())
    try:
        yield
        if kernel.WaitForSingleObject(handle, timeout_ms) != 0:
            raise RuntimeError(f"editor {pid} did not exit after shutdown")
        code = ctypes.c_ulong()
        if not kernel.GetExitCodeProcess(handle, ctypes.byref(code)):
            raise ctypes.WinError(ctypes.get_last_error())
        if code.value != 0:
            raise RuntimeError(f"editor {pid} exited with code {code.value:#x}")
    finally:
        kernel.CloseHandle(handle)


def subsystem(path):
    with path.open("rb") as file:
        file.seek(0x3c)
        position = struct.unpack("<I", file.read(4))[0]
        file.seek(position)
        assert file.read(4) == b"PE\0\0"
        machine = struct.unpack("<H", file.read(2))[0]
        file.seek(position + 24 + 68)
        return machine, struct.unpack("<H", file.read(2))[0]


def verify(engine, launcher, temporary):
    arch, kind = subsystem(engine)
    assert arch in (0x8664, 0xAA64)
    assert kind == 3 and subsystem(launcher) == (arch, 2)
    root = temporary / "Espace privé 測試"
    directory = temporary / "Apps & essais é"
    directory.mkdir()
    gui = directory / "assemblash-studio.exe"
    cli = directory / "assemblash.exe"
    shutil.copy2(launcher, gui)
    shutil.copy2(engine, cli)
    env = {k: v for k, v in os.environ.items() if not k.startswith("ASSEMBLASH_")}
    env["ASSEMBLASH_WORKSPACE"] = str(root)
    record = root / "running.json"

    def run(program, *arguments, succeeds=True):
        result = subprocess.run([program, *arguments], capture_output=True, timeout=60, encoding="utf-8",
                                env=env, cwd=temporary, creationflags=subprocess.CREATE_NO_WINDOW)
        assert (result.returncode == 0) == succeeds, (result.returncode, result.stdout, result.stderr)
        if not succeeds:
            assert str(temporary) not in result.stderr
        return result.stdout.strip()

    version = run(cli, "--version").split()[-1]
    assert run(gui, "--version") == f"assemblash-studio {version}"
    run(gui, "--check", succeeds=False)
    assert not root.exists()
    marker = directory / ".assemblash-portable"
    marker.write_text("assemblash-studio-v1\n", encoding="utf-8")
    run(cli, "workspace", "--workspace", root)
    config = root / "config.toml"
    config.write_text("bind = '0.0.0.0'\nopen-browser = false\n", encoding="utf-8")
    run(gui, "--check", succeeds=False)
    assert not record.exists()
    run(gui, "--workspace", "elsewhere", succeeds=False)
    with socket.socket() as busy:
        busy.bind(("127.0.0.1", 0))
        busy.listen()
        port = busy.getsockname()[1]
        config.write_text(f"bind = '127.0.0.1'\nport = {port}\nopen-browser = false\nupdateCheck = 'off'\n",
                          encoding="utf-8")
        run(cli, "new", root / "projects" / "existing", "--width", "144", "--height", "100")
        original = (root / "projects" / "existing" / "document.json").read_bytes()
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))

        def api(server, path, body=None):
            request = urllib.request.Request(server["url"] + "/api/" + path, data=body,
                                             headers={"Content-Type": "application/json"})
            with opener.open(request, timeout=10) as response:
                return json.load(response)

        def stop():
            if not record.is_file():
                return
            server = json.loads(record.read_text(encoding="utf-8"))
            assert server["url"].startswith("http://127.0.0.1:")
            assert Path(api(server, "agent-access")["workspace"]).samefile(root)
            with editor_exit(server["pid"]):
                assert api(server, "shutdown", b"{}")["stopping"]
            assert not record.exists()

        def start():
            return json.loads(run(gui, "--check"))

        try:
            with concurrent.futures.ThreadPoolExecutor(2) as pool:
                a, b = [task.result() for task in [pool.submit(start), pool.submit(start)]]
            assert a == b == start()
            assert a["version"] == version and not a["console"] and a["canStop"]
            assert a["url"] != f"http://127.0.0.1:{port}"
            assert Path(api(a, "agent-access")["executable"]).samefile(cli)
            assert api(a, "update-status")["studio"]["owner"] == "portable"
            assert api(a, "projects/existing/document")["canvas"]["width"] == 144
            stop()
            marker.rename(directory / ".assemblash-setup")
            c = start()
            assert c["pid"] != a["pid"] and c["version"] == version
            assert api(c, "update-status")["studio"]["owner"] == "setup"
            assert Path(api(c, "agent-access")["executable"]).samefile(cli)
            assert (root / "projects" / "existing" / "document.json").read_bytes() == original
        finally:
            stop()
    assert not (root / "projects" / "existing" / ".assemblash-lock").exists()
    assert sorted(p.name for p in (root / "projects").iterdir()) == ["existing"]
    print(f"Windows {arch:#x} {version}: GUI, console, loopback, busy port, concurrent launch, MCP path, stop and reopen passed")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--binary", required=True, type=Path)
    parser.add_argument("--launcher", required=True, type=Path)
    args = parser.parse_args()
    if os.name != "nt":
        parser.error("run this smoke test on Windows")
    with tempfile.TemporaryDirectory(prefix="assemblash-gui-") as work:
        verify(args.binary, args.launcher, Path(work))
