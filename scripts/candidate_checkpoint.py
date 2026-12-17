"""Save and verify the Windows executables that one candidate run tested.

A candidate job saves the two executables after all its checks passed:

    python scripts/candidate_checkpoint.py save --bin-dir target/release ...

The packaging job downloads them and accepts them only after this check:

    python scripts/candidate_checkpoint.py verify --input candidate-checkpoint ...

The check compares the revision, the run, the target, the version, the file
list, the sizes, the SHA-256 digests, the processor type and the Windows
subsystem. With `--sums` it also compares the digests with the package list.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import struct
import subprocess
import sys

from windows_distribution import MACHINES
from windows_launcher_smoke import subsystem

MANIFEST = "checkpoint.json"
# File name and Windows subsystem: 3 is a console program, 2 has no console.
PROGRAMS = {"assemblash.exe": 3, "assemblash-studio.exe": 2}
# The suffix of each executable in the package list SHA256SUMS.
PUBLISHED = {"assemblash.exe": ".exe", "assemblash-studio.exe": "-studio.exe"}


class CheckpointError(Exception):
    """The saved executables are not the files that the candidate job tested."""


def digest(path: Path) -> str:
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def reported_version(path: Path) -> str:
    """Start the executable and return the text of `--version`."""
    return subprocess.check_output(
        [path, "--version"], text=True, timeout=20,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0)).strip()


def check_identity(target: str, version: str, revision: str, run_id: str) -> None:
    if target not in MACHINES:
        raise CheckpointError(f"{target} is not a Windows target")
    if not re.fullmatch(r"\d+\.\d+\.\d+", version):
        raise CheckpointError(f"{version} is not a stable release version")
    if not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise CheckpointError("the revision is not a full commit identifier")
    if not re.fullmatch(r"[1-9]\d*", run_id):
        raise CheckpointError("the run identifier is not a number")


def check_program(path: Path, target: str, version: str, probe) -> None:
    """Check the processor type, the subsystem and the reported version."""
    if not path.is_file():
        raise CheckpointError(f"{path.name} is missing")
    try:
        found = subsystem(path)
    except (AssertionError, OSError, struct.error) as error:
        # struct.error comes from a file that is too short for its headers.
        raise CheckpointError(f"{path.name} is not a Windows executable") from error
    if found != (MACHINES[target], PROGRAMS[path.name]):
        raise CheckpointError(f"{path.name} does not match {target} or its subsystem")
    try:
        reported = probe(path)
    except (OSError, subprocess.SubprocessError) as error:
        raise CheckpointError(f"{path.name} did not report a version: {error}") from error
    expected = f"{path.stem} {version}"
    if reported != expected:
        raise CheckpointError(f"{path.name} reports '{reported}', not '{expected}'")


def save(bin_dir: Path, output: Path, *, target: str, version: str, revision: str, run_id: str,
         run_attempt: str = "1", probe=reported_version) -> dict:
    """Copy the two executables and write their manifest."""
    check_identity(target, version, revision, run_id)
    if output.exists() and any(output.iterdir()):
        raise CheckpointError(f"{output} is not empty")
    output.mkdir(parents=True, exist_ok=True)
    files = {}
    for name in PROGRAMS:
        source = bin_dir / name
        check_program(source, target, version, probe)
        shutil.copyfile(source, output / name)
        files[name] = {"sha256": digest(output / name), "size": (output / name).stat().st_size}
        if files[name]["sha256"] != digest(source):
            raise CheckpointError(f"{name} changed during the copy")
    manifest = {"schemaVersion": 1, "target": target, "version": version, "revision": revision,
                "runId": run_id, "runAttempt": run_attempt, "files": files}
    (output / MANIFEST).write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n",
                                   encoding="utf-8", newline="\n")
    return manifest


def read_sums(path: Path) -> dict[str, str]:
    try:
        lines = path.read_text(encoding="utf-8").splitlines()
    except OSError as error:
        raise CheckpointError(f"cannot read {path}: {error}") from error
    sums = {}
    for line in lines:
        parts = line.split("  ", 1)
        if len(parts) != 2 or not re.fullmatch(r"[0-9a-f]{64}", parts[0]):
            raise CheckpointError(f"{path.name} has a line that is not a digest and a name")
        sums[parts[1]] = parts[0]
    return sums


def verify(directory: Path, *, target: str, version: str, revision: str, run_id: str,
           sums: Path | None = None, probe=reported_version) -> dict:
    """Accept the directory only if it is the checkpoint of this run and revision."""
    check_identity(target, version, revision, run_id)
    try:
        manifest = json.loads((directory / MANIFEST).read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        raise CheckpointError(f"cannot read {MANIFEST}: {error}") from error
    if not isinstance(manifest, dict) or manifest.get("schemaVersion") != 1:
        raise CheckpointError(f"{MANIFEST} has an unknown format")
    expected = {"target": target, "version": version, "revision": revision, "runId": run_id}
    for key, value in expected.items():
        if manifest.get(key) != value:
            raise CheckpointError(f"{key} is '{manifest.get(key)}'. This job requires '{value}'.")
    present = sorted(item.name for item in directory.iterdir())
    if present != sorted([*PROGRAMS, MANIFEST]):
        raise CheckpointError(f"unexpected file list: {', '.join(present)}")
    files = manifest.get("files")
    if not isinstance(files, dict) or sorted(files) != sorted(PROGRAMS):
        raise CheckpointError(f"{MANIFEST} does not list exactly the two executables")
    for name in PROGRAMS:
        path, record = directory / name, files[name]
        if not isinstance(record, dict) or path.stat().st_size != record.get("size"):
            raise CheckpointError(f"{name} has a different size than the saved file")
        if digest(path) != record.get("sha256"):
            raise CheckpointError(f"{name} has a different digest than the saved file")
        check_program(path, target, version, probe)
    if sums is not None:
        listed = read_sums(sums)
        for name, suffix in PUBLISHED.items():
            published = f"assemblash-v{version}-{target}{suffix}"
            if listed.get(published) != files[name]["sha256"]:
                raise CheckpointError(f"{published} in {sums.name} is not the verified {name}")
    return manifest


def verify_published(directory: Path) -> list[str]:
    """Compare each downloaded release file with SHA256SUMS of that release."""
    listed = read_sums(directory / "SHA256SUMS")
    files = sorted(p for p in directory.iterdir() if p.is_file() and p.name != "SHA256SUMS")
    if not files:
        raise CheckpointError(f"{directory} has no downloaded release file")
    for path in files:
        if listed.get(path.name) != digest(path):
            raise CheckpointError(f"{path.name} does not match SHA256SUMS of the release")
    return [path.name for path in files]


def main(arguments: list[str] | None = None, probe=reported_version) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    commands = parser.add_subparsers(dest="command", required=True)
    published = commands.add_parser("published")
    published.add_argument("--input", type=Path, required=True)
    for name in ("save", "verify"):
        command = commands.add_parser(name)
        command.add_argument("--target", required=True)
        command.add_argument("--version", required=True)
        command.add_argument("--revision", required=True)
        command.add_argument("--run-id", required=True)
        if name == "save":
            command.add_argument("--bin-dir", type=Path, required=True)
            command.add_argument("--output", type=Path, required=True)
            command.add_argument("--run-attempt", default="1")
        else:
            command.add_argument("--input", type=Path, required=True)
            command.add_argument("--sums", type=Path,
                                 help="SHA256SUMS of the packages made from these executables")
    args = parser.parse_args(arguments)
    if args.command == "published":
        try:
            names = verify_published(args.input)
        except CheckpointError as error:
            print(f"FAIL: {error}")
            return 1
        print(f"PASS: {', '.join(names)} match SHA256SUMS of the release")
        return 0
    identity = {"target": args.target, "version": args.version.removeprefix("v"),
                "revision": args.revision, "run_id": args.run_id}
    try:
        if args.command == "save":
            manifest = save(args.bin_dir, args.output, run_attempt=args.run_attempt,
                            probe=probe, **identity)
        else:
            manifest = verify(args.input, sums=args.sums, probe=probe, **identity)
    except CheckpointError as error:
        print(f"FAIL: {error}")
        return 1
    for name, record in sorted(manifest["files"].items()):
        print(f"{record['sha256']}  {name}")
    print(f"PASS: {manifest['target']} {manifest['version']} at {manifest['revision'][:7]}, "
          f"run {manifest['runId']} attempt {manifest.get('runAttempt', '?')}"
          + (", packages match" if getattr(args, "sums", None) else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
