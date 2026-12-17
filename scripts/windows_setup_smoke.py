#!/usr/bin/env python3
"""Exercise only an isolated Windows setup test build. Never run a release installer."""

import argparse
import configparser
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import time
import urllib.request

from windows_launcher_smoke import editor_exit, subsystem


def wait(check, what):
    end = time.monotonic() + 30
    while time.monotonic() < end:
        if check():
            return
        time.sleep(0.1)
    raise RuntimeError(f"timeout waiting for {what}")


def sha(path):
    return hashlib.sha256(path.read_bytes()).digest()


def read_ini(path, section, field):
    data = configparser.ConfigParser(interpolation=None)
    raw = path.read_bytes()
    data.read_string(raw.decode("utf-16" if raw.startswith(b"\xff\xfe") else "mbcs"))
    return data.get(section, field)


def check(setup, root):
    if (setup.name != "setup-test.exe" or subsystem(setup)[1] != 2 or
            "Assemblash isolated setup test".encode("utf-16-le") not in setup.read_bytes()[:1024 * 1024]):
        raise ValueError("use the separate test binary compiled with TEST_PROFILE")
    # Windows runners can use an 8.3 alias in TEMP. Shell shortcuts return
    # the long path, which Setup compares with the installation directory.
    profile = root.resolve(strict=True) / "Test é"
    workspace = profile / "Workspace"
    app = profile / "Programs" / "Assemblash"
    cli, gui = app / "assemblash.exe", app / "assemblash-studio.exe"
    uninstall = app / "uninstall.exe"
    start = profile / "Start" / "Assemblash.lnk"
    desktop = profile / "Desktop" / "Assemblash.lnk"
    entry, path = profile / "registration.ini", profile / "environment.ini"
    env = {k: v for k, v in os.environ.items() if not k.startswith("ASSEMBLASH_")}
    env.update(ASSEMBLASH_WORKSPACE=str(workspace), ASSEMBLASH_SETUP_SANDBOX=str(profile))
    for directory in [workspace, start.parent, desktop.parent]:
        directory.mkdir(parents=True)
    (profile / ".test-profile").write_bytes(b"test")
    previous = r"%USERPROFILE%\Tools;C:\Mixed Case"
    path.write_text(f"[Environment]\nPath={previous}\n", encoding="utf-16")
    user_path = lambda: read_ini(path, "Environment", "Path")
    owned = lambda name: read_ini(entry, "Installed apps", name)

    def invoke(program, *args, options="", fail=False):
        detail = profile / "setup-refusal.ini"
        detail.unlink(missing_ok=True)
        result = subprocess.run([program, *args], env=dict(env, ASSEMBLASH_SETUP_OPTIONS=options),
                                timeout=60, cwd=root, capture_output=True, encoding="utf-8",
                                creationflags=subprocess.CREATE_NO_WINDOW)
        if bool(result.returncode) != fail:
            cause = read_ini(detail, "Setup", "Reason") if detail.exists() else result.stderr
            raise AssertionError((program.name, options, result.returncode, cause))
        return result.stdout.strip()

    def install(options="", fail=False):
        invoke(setup, "/S", options=options, fail=fail)
        assert not (app / ".setup-transaction").exists()

    def remove():
        invoke(uninstall, "/S")
        # NSIS removes the original program from a temporary child.
        wait(lambda: not entry.exists() and not uninstall.exists() and
             not (app / ".setup-transaction").exists(), "removal")
        assert not start.exists() and not desktop.exists()
        assert not cli.exists() and not gui.exists()

    def launch():
        editor = json.loads(invoke(gui, "--check"))
        assert not editor["console"] and editor["canStop"]
        assert editor["url"].startswith("http://127.0.0.1:")
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))

        def api(name, data=None):
            req = urllib.request.Request(editor["url"] + "/api/" + name, data=data,
                                         headers={"Content-Type": "application/json"})
            with opener.open(req, timeout=10) as response:
                return json.load(response)

        try:
            access = api("agent-access")
            assert Path(access["workspace"]).samefile(workspace)
            assert Path(access["executable"]).samefile(cli)
            assert api("update-status")["studio"]["owner"] == "setup"
            assert api("projects/art/document")["canvas"]["width"] == 256
            install(fail=True)
            assert json.loads(invoke(gui, "--check")) == editor
        finally:
            with editor_exit(editor["pid"]):
                assert api("shutdown", b"{}")["stopping"]
            assert not (workspace / "running.json").exists()

    # Cancellation and unrelated destinations must not write an installation.
    install("cancel", fail=True)
    assert not app.exists() and not start.exists() and not entry.exists()
    for location in ("", str(app)):
        registration = f"[Installed apps]\nDisplayName=Other\nInstallLocation={location}\n"
        entry.write_text(registration, encoding="utf-16")
        install(fail=True)
        assert entry.read_text(encoding="utf-16") == registration and not cli.exists()
        entry.unlink()
    app.mkdir(parents=True)
    stranger = app / "keep.txt"
    stranger.write_text("unmanaged", encoding="utf-8")
    install(fail=True)
    assert stranger.read_text(encoding="utf-8") == "unmanaged" and not cli.exists()
    stranger.unlink()
    start.write_text("another shortcut", encoding="utf-8")
    install(fail=True)
    assert start.read_text(encoding="utf-8") == "another shortcut"
    start.unlink()
    install("fail-after-replace", fail=True)
    assert not cli.exists() and not gui.exists() and not entry.exists() and not start.exists()
    install("fail-after-registration", fail=True)
    assert not any(item.exists() for item in (cli, gui, uninstall, entry, start, desktop))
    assert user_path() == previous

    install("all")
    assert cli.is_file() and gui.is_file() and uninstall.is_file()
    assert start.is_file() and desktop.is_file() and entry.is_file()
    assert Path(owned("InstallLocation")).samefile(app) and owned("PathOwned") == "1"
    assert owned("InstallerId") == "assemblash-studio-v1"
    assert user_path() == f"{previous};{app}"
    assert (app / ".assemblash-setup").read_bytes() == b"assemblash-studio-v1"
    assert invoke(cli, "--version").split()[-1] == invoke(gui, "--version").split()[-1]
    invoke(cli, "workspace", "--workspace", workspace)
    config = workspace / "config.toml"
    config.write_text("open-browser = false\nport = 0\nupdateCheck = 'off'\n", encoding="utf-8")
    art = workspace / "projects" / "art"
    invoke(cli, "new", art, "--width", "256", "--height", "100")
    document = art / "document.json"
    (workspace / "fonts" / "keep.txt").write_bytes(b"user font")
    (workspace / "exports").mkdir(exist_ok=True)
    (workspace / "exports" / "keep.txt").write_bytes(b"export")
    preserved = {f: sha(f) for f in [document, config, workspace / "fonts" / "keep.txt",
                                     workspace / "exports" / "keep.txt"]}
    expected = sha(gui), sha(cli)
    launch()
    gui.unlink()
    start.unlink()
    install()
    assert (sha(gui), sha(cli)) == expected and start.is_file() and desktop.is_file()
    install()
    assert user_path() == f"{previous};{app}"
    (app / "NOTICE").write_bytes(b"old notice")
    install("fail-after-replace", fail=True)
    assert (app / "NOTICE").read_bytes() == b"old notice" and (sha(gui), sha(cli)) == expected
    install("fail-after-registration", fail=True)
    assert (app / "NOTICE").read_bytes() == b"old notice" and (sha(gui), sha(cli)) == expected
    assert user_path() == f"{previous};{app}" and owned("PathOwned") == "1"
    assert owned("DesktopOwned") == "1" and start.is_file() and desktop.is_file()
    launch()
    stranger.write_bytes(b"keep")
    remove()
    assert stranger.read_bytes() == b"keep"
    assert user_path() == previous
    assert all(sha(f) == before for f, before in preserved.items())
    stranger.unlink()

    # Pre-existing PATH entries must survive install and uninstall.
    existing = f"{app};{previous}"
    path.write_text(f"[Environment]\nPath={existing}\n", encoding="utf-16")
    install("all")
    assert user_path() == existing
    assert owned("PathOwned") == "0"
    launch()
    remove()
    assert user_path() == existing
    install()
    assert start.is_file() and not desktop.exists()
    launch()
    remove()
    assert all(sha(f) == before for f, before in preserved.items())
    print("Isolated Windows setup passed cancellation, ownership, install, live refusal, repair, rollback, PATH, removal and reinstall")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--setup", required=True, type=Path)
    args = parser.parse_args()
    if os.name != "nt":
        parser.error("run this smoke test on Windows")
    with tempfile.TemporaryDirectory(prefix="assemblash-setup-") as work:
        check(args.setup.resolve(), Path(work))
