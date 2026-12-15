#!/usr/bin/env python3
"""Check the live event stream with two concurrent MCP writers for ten minutes.

Run python scripts/activity_soak.py --binary PATH. Use --seconds for a shorter check.
The test uses an isolated workspace and prints one JSON report.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request
from collections import deque
from concurrent.futures import ThreadPoolExecutor
from contextlib import ExitStack
from pathlib import Path
from typing import NamedTuple

from release_smoke import Mcp, Server, SmokeFailure, TIMEOUT, json_request, run


REPLAY_LIMIT = 256
BYTE_LIMIT = 1024 * 1024
RECENT_LIMIT = 50
AGENTS = ("East", "West")


def require(condition: bool, message: str) -> None:
    if not condition:
        raise SmokeFailure(message)


def resident_bytes(pid: int) -> int | None:
    """Measure the whole server. Its journal also grows with each write."""
    if sys.platform == "linux":
        for line in (Path("/proc") / str(pid) / "status").read_text().splitlines():
            if line.startswith("VmRSS:"):
                return int(line.split()[1]) * 1024
    elif sys.platform == "win32":
        import ctypes as c
        from ctypes import wintypes as w

        class Counters(c.Structure):
            _fields_ = [("size", w.DWORD), ("faults", w.DWORD),
                        ("peak", c.c_size_t), ("working_set", c.c_size_t),
                        ("remaining", c.c_size_t * 6)]

        kernel = c.WinDLL("kernel32")
        kernel.OpenProcess.argtypes = [w.DWORD, w.BOOL, w.DWORD]
        kernel.OpenProcess.restype = w.HANDLE
        kernel.CloseHandle.argtypes = [w.HANDLE]
        read = kernel.K32GetProcessMemoryInfo
        read.argtypes = [w.HANDLE, c.POINTER(Counters), w.DWORD]
        handle = kernel.OpenProcess(0x0400 | 0x0010, False, pid)
        if handle:
            try:
                counters = Counters()
                counters.size = c.sizeof(counters)
                if read(handle, c.byref(counters), counters.size):
                    return counters.working_set
            finally:
                kernel.CloseHandle(handle)
    return None


class Frame(NamedTuple):
    cursor: str
    data: bytes


def connect(base: str, cursor: str | None = None):
    headers = {"Accept": "text/event-stream"}
    if cursor:
        headers["Last-Event-ID"] = cursor
    request = urllib.request.Request(base + "/api/events", headers=headers)
    return urllib.request.urlopen(request, timeout=TIMEOUT)


def read_frame(stream) -> Frame:
    deadline = time.monotonic() + TIMEOUT
    cursor, data = "", []
    for line in stream:
        require(time.monotonic() < deadline, "timed out waiting for an event")
        line = line.rstrip(b"\r\n")
        if line.startswith(b"id:"):
            cursor = line[3:].strip().decode()
        elif line.startswith(b"data:"):
            data.append(line[5:].lstrip())
        elif not line and data:
            require(bool(cursor), "event has no cursor")
            return Frame(cursor, b"\n".join(data))
    raise SmokeFailure("event stream ended early")


def check_replay(base: str, initial: str, frames: deque[Frame], edits: deque[dict]) -> int:
    # All frames in this workload are small. The count limit applies first.
    before, *expected = frames
    size = sum(len(frame.data) for frame in expected)
    require(len(expected) == REPLAY_LIMIT and size <= BYTE_LIMIT, "unexpected replay size")
    with connect(base, before.cursor) as stream:
        for frame in expected:
            require(read_frame(stream) == frame, "replay skipped, duplicated or changed an event")
    with connect(base, initial) as stream:
        reset = read_frame(stream)
        snapshot = json.loads(reset.data)
        require(reset.cursor == expected[-1].cursor, "stale cursor did not resume at the head")
        require(snapshot["type"] == "snapshot", "stale cursor did not receive a snapshot")
        require(snapshot["activity"] == list(edits), "incorrect window of recent edits")
    return size


def exercise(server: Server, clients: list[Mcp], seconds: float) -> dict:
    clients[0].tool("create_project", {"project": "test", "width": 256, "height": 256})
    layer = clients[1].tool("add_shape_layer", {
        "project": "test", "shape": "rect", "x": 100, "y": 100,
        "width": 12, "height": 12, "expectedVersion": 0,
    })["created"][0]
    frames: deque[Frame] = deque(maxlen=REPLAY_LIMIT + 1)
    edits: deque[dict] = deque(maxlen=RECENT_LIMIT)
    rounds, probes, largest = 0, 0, 0
    samples = []
    # Each call produces a tool start, a commit and a tool finish.
    minimum_rounds = REPLAY_LIMIT // 6 + 1
    interval = min(1.0, seconds / minimum_rounds)
    with connect(server.base) as stream, ThreadPoolExecutor(max_workers=2) as pool:
        initial = read_frame(stream)
        snapshot = json.loads(initial.data)
        require(snapshot["type"] == "snapshot", "missing initial snapshot")
        require(sorted(agent["name"] for agent in snapshot["agents"]) == list(AGENTS),
                "both agents must connect through the editor")
        started = last_sample = time.monotonic()
        samples.append(resident_bytes(server.process.pid))
        while rounds < minimum_rounds or time.monotonic() - started < seconds:
            # Opposite relative moves commute. Both requests can run at once.
            writes = [pool.submit(client.tool, "move_layer", {
                "project": "test", "layerId": layer, "dx": dx, "dy": 0,
            }) for client, dx in zip(clients, (1, -1))]
            expected = {task.result()["transaction"]: name for task, name in zip(writes, AGENTS)}
            busy = set()
            version = 1 + rounds * 2
            for _ in range(6):
                frame = read_frame(stream)
                frames.append(frame)
                event = json.loads(frame.data)
                if event["type"] == "agents":
                    busy.update(a["name"] for a in event["agents"] if a.get("tool") == "move_layer")
                    continue
                require(event["type"] == "project", f"unexpected event {event['type']}")
                edit = event["activity"]
                version += 1
                require(edit["version"] == edit["sequence"] == version, "out-of-order commit")
                require(edit["source"] == "mcp" and edit["project"] == "test", "wrong source")
                require(edit["actor"]["detail"] == expected.pop(edit["transaction"]),
                        "wrong agent on committed change")
                require(edit["changed"] == [layer], "wrong layer in activity")
                edits.append(edit)
            require(not expected and busy == set(AGENTS), "missing edit or tool notification")
            rounds += 1
            if rounds >= minimum_rounds and (rounds == minimum_rounds or
                                             time.monotonic() - last_sample >= 60):
                largest = max(largest, check_replay(server.base, initial.cursor, frames, edits))
                probes += 1
                samples.append(resident_bytes(server.process.pid))
                last_sample = time.monotonic()
            delay = min(rounds * interval, seconds) - (time.monotonic() - started)
            if delay > 0:
                time.sleep(delay)
        elapsed = time.monotonic() - started
        largest = max(largest, check_replay(server.base, initial.cursor, frames, edits))
        samples.append(resident_bytes(server.process.pid))
        status, doc = json_request(server.base, "GET", "/api/projects/test/document")
        require(status == 200 and doc["version"] == 1 + rounds * 2, "incorrect final version")
        require(doc["layers"][0]["transform"]["x"] == 100, "one writer lost a move")
    return {
        "seconds": round(elapsed, 3), "writesPerAgent": rounds, "events": 6 * rounds,
        "finalVersion": doc["version"], "replayChecks": probes + 1,
        "replayEvents": len(frames) - 1, "largestReplayBytes": largest,
        "recentEdits": len(edits), "serverResidentBytes": samples,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--binary", type=Path, required=True)
    parser.add_argument("--seconds", type=float, default=600)
    args = parser.parse_args()
    if not math.isfinite(args.seconds) or args.seconds <= 0:
        parser.error("--seconds must be positive and finite")
    os.environ.pop("ASSEMBLASH_FONT_STORE", None)
    try:
        with tempfile.TemporaryDirectory(prefix="assemblash-activity-") as directory:
            root = Path(directory)
            binary = Path(shutil.copy2(args.binary, root))
            workspace = root / "workspace"
            version = run(binary, "--version").strip()
            with binary.open("rb") as source:
                digest = hashlib.file_digest(source, "sha256").hexdigest()
            # Server.start sets open-browser = false before launch.
            server = Server.start(binary, workspace)
            try:
                with ExitStack() as stack:
                    clients = []
                    for name in AGENTS:
                        client = Mcp.start(binary, workspace, name=name)
                        stack.callback(client.close)
                        clients.append(client)
                    result = exercise(server, clients, args.seconds)
                server.close()
            finally:
                if server.process.poll() is None:
                    server.process.kill()
                    server.process.wait(timeout=TIMEOUT)
        print(json.dumps({"ok": True, "version": version, "sha256": digest, **result}))
        return 0
    except (SmokeFailure, subprocess.TimeoutExpired, OSError, KeyError, ValueError, TypeError) as error:
        print(json.dumps({"ok": False, "error": str(error)}))
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
