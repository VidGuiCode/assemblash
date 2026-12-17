"""Run the local checks that the changed files need, before a push.

    python scripts/dev_check.py            checks for the changed files
    python scripts/dev_check.py --plan     show the checks, run nothing
    python scripts/dev_check.py --full     all checks that one machine can run
    python scripts/dev_check.py --doctor   compare the local tools with CI

The changed files are the difference between the base (`origin/main`) and
the working tree, with files that Git does not track. The selection is a
subset. The pull request run tests all six targets.
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass, field
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parents[1]

# A change to one of these files can change every package.
WORKSPACE_FILES = ("Cargo.toml", "Cargo.lock", "rust-toolchain.toml", "rustfmt.toml", "clippy.toml")
WORKSPACE_FOLDERS = ("examples/", "assets/", "packaging/", ".cargo/")
WORKSPACE_READ = ("THIRD_PARTY_LICENSES.md", "LICENSE", "NOTICE")
# Tests of these packages read these paths. Their dependents do not.
READERS = {
    "ui/": ("assemblash-core", "assemblash-server"),
    "schema/": ("assemblash-core", "assemblash-server"),
    "DEPENDENCIES.md": ("assemblash-core",),
}
DEPENDENCY_FILES = ("Cargo.lock", "deny.toml")
PYTHON_FOLDERS = ("scripts/", ".github/", "packaging/")
PYTHON_FILES = ("Cargo.toml", "rust-toolchain.toml")


@dataclass
class Plan:
    """The checks that a set of changed files selects."""

    rust_all: bool = False
    packages: set[str] = field(default_factory=set)
    dependencies: bool = False
    interface: bool = False
    python: bool = False

    @property
    def rust(self) -> bool:
        return self.rust_all or bool(self.packages)


@dataclass
class Step:
    name: str
    command: list[str]
    folder: str = "."
    # Give the tests a temporary folder with a symbolic link in its path.
    linked_temp: bool = False


def dependents(packages: dict[str, set[str]], changed: set[str]) -> set[str]:
    """Add each workspace package that depends on a changed package."""
    selected = set(changed)
    while True:
        more = {name for name, needs in packages.items() if needs & selected} - selected
        if not more:
            return selected
        selected |= more


def classify(paths: list[str], packages: dict[str, set[str]], folders: dict[str, str]) -> Plan:
    """Select checks. `folders` maps a package folder, such as crates/x/, to its name."""
    plan = Plan()
    changed, readers = set(), set()
    for path in paths:
        path = path.replace("\\", "/")
        owner = next((name for folder, name in folders.items() if path.startswith(folder)), None)
        if owner:
            changed.add(owner)
        elif path in WORKSPACE_FILES or path in WORKSPACE_READ or path.startswith(WORKSPACE_FOLDERS):
            plan.rust_all = True
        elif path.startswith("crates/"):
            plan.rust_all = True
        for prefix, names in READERS.items():
            if path == prefix or (prefix.endswith("/") and path.startswith(prefix)):
                readers.update(names)
        if path in DEPENDENCY_FILES or path.endswith("/Cargo.toml") or path == "Cargo.toml":
            plan.dependencies = True
        if path.startswith("ui/"):
            plan.interface = True
        if path.startswith(PYTHON_FOLDERS) or path in PYTHON_FILES:
            plan.python = True
    plan.packages = dependents(packages, changed) | (readers & packages.keys())
    if plan.rust_all:
        plan.packages = set()
    return plan


def full_plan() -> Plan:
    return Plan(rust_all=True, dependencies=True, interface=True, python=True)


def steps(plan: Plan, base: str | None, have_deny: bool, have_modules: bool) -> list[Step]:
    """Turn a plan into commands, in the order of the CI jobs."""
    python = sys.executable
    result = []
    if base:
        result.append(Step("Whitespace errors", ["git", "diff", "--check", base]))
    if plan.rust:
        scope = ["--workspace"] if plan.rust_all else [
            argument for name in sorted(plan.packages) for argument in ("-p", name)]
        result += [
            Step("Format", ["cargo", "fmt", "--all", "--check"]),
            Step("Lint", ["cargo", "clippy", "--locked", *scope, "--all-targets", "--all-features",
                          "--", "-D", "warnings"]),
            Step("Rust tests", ["cargo", "test", "--locked", "--no-fail-fast", *scope]),
        ]
    if plan.dependencies and have_deny:
        result.append(Step("Dependency licenses and advisories", ["cargo", "deny", "check"]))
    if plan.python:
        result.append(Step("Script tests", [python, "-B", "-m", "unittest", "discover", "-s", "scripts",
                                            "-p", "test_*.py"], linked_temp=True))
    if plan.interface:
        if not have_modules:
            result.append(Step("Interface packages", ["npm", "ci", "--prefer-offline", "--no-audit",
                                                      "--no-fund"], "ui"))
        result += [
            Step("Interface typecheck, build and tests", ["npm", "run", "check"], "ui"),
            Step("Interface licence notices", [python, "scripts/ui_notices.py", "--check"]),
            Step("Embedded interface assets", [python, "scripts/ui_assets.py", "--check"]),
            Step("Committed interface build", ["git", "diff", "--exit-code", "--", "ui/dist"]),
        ]
    return result


def skipped(plan: Plan, have_deny: bool) -> list[str]:
    notes = []
    if plan.dependencies and not have_deny:
        notes.append("cargo-deny is not installed. CI runs the dependency check.")
    return notes


def output(*command: str) -> str:
    program = shutil.which(command[0]) or command[0]
    return subprocess.run([program, *command[1:]], cwd=ROOT, capture_output=True, text=True,
                          encoding="utf-8", check=True).stdout


def workspace() -> tuple[dict[str, set[str]], dict[str, str]]:
    """Read package names, workspace dependencies and folders from Cargo."""
    data = json.loads(output("cargo", "metadata", "--no-deps", "--format-version", "1", "--locked"))
    names = {package["name"] for package in data["packages"]}
    packages, folders = {}, {}
    for package in data["packages"]:
        packages[package["name"]] = {
            dependency["name"] for dependency in package["dependencies"]} & names
        folder = os.path.relpath(os.path.realpath(Path(package["manifest_path"]).parent),
                                 os.path.realpath(ROOT))
        folders[folder.replace(os.sep, "/") + "/"] = package["name"]
    return packages, folders


def changed_paths(base: str) -> tuple[list[str], str]:
    """Return the changed paths and the commit that they are compared with."""
    start = output("git", "merge-base", base, "HEAD").strip()
    tracked = output("git", "diff", "--name-only", "-z", start).split("\0")
    untracked = output("git", "ls-files", "--others", "--exclude-standard", "-z").split("\0")
    return sorted({path for path in tracked + untracked if path}), start


def conflict_copies() -> list[str]:
    """Find the copies that a file sync program makes after a conflict."""
    listed = output("git", "ls-files", "--cached", "--others", "--exclude-standard", "-z").split("\0")
    return [path for path in listed if "conflicted copy" in path]


def run(step: Step) -> tuple[bool, float]:
    program = shutil.which(step.command[0]) or step.command[0]
    environment = dict(os.environ)
    started = time.monotonic()
    with tempfile.TemporaryDirectory() as holder:
        if step.linked_temp and os.name != "nt":
            # macOS has a symbolic link in its temporary path. This shows the
            # same defects on Linux.
            real = Path(holder, "real")
            real.mkdir()
            Path(holder, "link").symlink_to(real, target_is_directory=True)
            environment["TMPDIR"] = str(Path(holder, "link"))
        try:
            status = subprocess.run([program, *step.command[1:]], cwd=ROOT / step.folder,
                                    env=environment, check=False).returncode
        except OSError as error:
            print(f"Cannot start {step.command[0]}: {error}")
            status = 127
    return status == 0, time.monotonic() - started


def pinned(pattern: str, path: str) -> str | None:
    match = re.search(pattern, (ROOT / path).read_text(encoding="utf-8"), re.M)
    return match[1] if match else None


def version(*command: str) -> str | None:
    program = shutil.which(command[0])
    if not program:
        return None
    try:
        result = subprocess.run([program, *command[1:]], cwd=ROOT, capture_output=True, text=True,
                                encoding="utf-8", check=False)
    except OSError:
        return None
    match = re.search(r"\d+\.\d+(\.\d+)?", result.stdout)
    return match[0] if result.returncode == 0 and match else None


def doctor() -> int:
    """Compare the local tools with the versions that CI pins."""
    rust = pinned(r'^channel = "([^"]+)"', "rust-toolchain.toml")
    node = pinned(r'node-version: "([^"]+)"', ".github/workflows/ci.yml")
    python = pinned(r'python-version: "([^"]+)"', ".github/workflows/ci.yml")
    local_python = ".".join(str(part) for part in sys.version_info[:3])
    rows = []

    def row(state: str, name: str, detail: str) -> None:
        rows.append((state, name, detail))

    found = version("rustc", "--version")
    row("PASS" if found == rust else "FAIL", "Rust", f"local {found}, pinned {rust}")
    found = version("node", "--version")
    row("PASS" if found and found.split(".")[0] == node else "FAIL", "Node.js",
        f"local {found}, CI uses {node}")
    row("PASS" if local_python.startswith(f"{python}.") else "WARN", "Python",
        f"local {local_python}, CI uses {python}")
    for name, command, purpose in (
        ("npm", ("npm", "--version"), "interface checks"),
        ("cargo-deny", ("cargo-deny", "--version"), "dependency check; CI runs it"),
        ("gh", ("gh", "--version"), "release gate report"),
    ):
        found = version(*command)
        row("PASS" if found else "WARN", name, f"local {found}" if found else f"absent ({purpose})")
    copies = conflict_copies()
    row("FAIL" if copies else "PASS", "Conflict copies", ", ".join(copies) or "none")
    try:
        behind = output("git", "rev-list", "--count", "HEAD..origin/main").strip()
        row("PASS" if behind == "0" else "WARN", "origin/main",
            f"{behind} commits of the last fetch are not in this branch")
    except subprocess.CalledProcessError:
        row("WARN", "origin/main", "not available; run git fetch origin")
    for state, name, detail in rows:
        print(f"{state}  {name.ljust(15)}  {detail}")
    return 1 if any(state == "FAIL" for state, _, _ in rows) else 0


def main(arguments: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--base", default="origin/main", help="compare with this revision")
    parser.add_argument("--plan", action="store_true", help="show the checks and run nothing")
    parser.add_argument("--full", action="store_true", help="run all checks of this machine")
    parser.add_argument("--doctor", action="store_true", help="compare the local tools with CI")
    args = parser.parse_args(arguments)
    if args.doctor:
        return doctor()
    try:
        copies = conflict_copies()
        if copies:
            print("FAIL: remove these conflict copies: " + ", ".join(copies))
            return 1
        paths, start = changed_paths(args.base)
        plan = full_plan() if args.full else classify(paths, *workspace())
    except (subprocess.CalledProcessError, OSError) as error:
        detail = getattr(error, "stderr", "") or str(error)
        print(f"FAIL: {detail.strip()}")
        return 1
    have_deny = shutil.which("cargo-deny") is not None
    selected = steps(plan, start, have_deny, (ROOT / "ui/node_modules").exists())
    print(f"{len(paths)} changed files compared with {start[:7]} ({args.base})."
          + (" All checks selected." if args.full else ""))
    for step in selected:
        print(f"  {step.name}: {' '.join(step.command)}" + (f"  (in {step.folder})" if step.folder != "." else ""))
    for note in skipped(plan, have_deny):
        print(f"  Not run: {note}")
    if not selected:
        print("No check applies to these files.")
    if args.plan or not selected:
        return 0
    results = []
    for step in selected:
        print(f"\n--- {step.name}", flush=True)
        results.append((step, *run(step)))
    print()
    for step, passed, seconds in results:
        print(f"{'PASS' if passed else 'FAIL'}  {step.name} ({seconds:.0f} s)")
    return 0 if all(passed for _, passed, _ in results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
