#!/usr/bin/env python3
"""Build a Windows ZIP, both update files and an optional setup candidate."""

import argparse
import hashlib
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile

from windows_launcher_smoke import subsystem

ROOT = Path(__file__).resolve().parents[1]
RESOURCES = ROOT / "packaging" / "windows"
COMPILER = "https://downloads.sourceforge.net/project/nsis/NSIS%203/3.13/nsis-3.13.zip"
PIN = "ba63dffc4410ee89193e1cb5a41989991bd77c61068da17e3156d136b7b0b3d8"
MACHINES = {"windows-x86_64": 0x8664, "windows-aarch64": 0xAA64}
MARKER = b"assemblash-studio-v1"
LICENSES = ("LICENSE", "NOTICE", "THIRD_PARTY_LICENSES.md")


def sha(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def compiler(directory):
    archive = directory / "nsis.zip"
    subprocess.run(["curl.exe", "--fail", "--location", "--proto", "=https", "--retry", "2",
                    "--max-time", "90", "--output", archive, COMPILER], check=True, timeout=300)
    if sha(archive) != PIN:
        raise RuntimeError("unexpected NSIS compiler checksum")
    with zipfile.ZipFile(archive) as source:
        source.extractall(directory)
    return directory / "nsis-3.13" / "Bin" / "makensis.exe"


def compile_setup(stage, target, version, nsis, *, isolated):
    for name in ("setup.nsi", "messages.nsh", "ownership.nsh", "assemblash.ico"):
        shutil.copyfile(RESOURCES / name, stage / name)
    (stage / ".assemblash-setup").write_bytes(MARKER)
    arch = target.removeprefix("windows-")
    command = [nsis, "/V2", "/WX", "/INPUTCHARSET", "UTF8", f"/DVERSION={version}", f"/DARCH={arch}"]
    if isolated:
        command.append("/DTEST_PROFILE")
    subprocess.run([*command, "setup.nsi"], cwd=stage, check=True, timeout=180)
    return stage / ("setup-test.exe" if isolated else "Assemblash-Setup.exe")


def verify_setup(path, name):
    # The bootstrap is x86 on both targets. Check the payload architecture
    # in the version resource too, before accepting the published download.
    with path.open("rb") as stream:
        header = stream.read(1024 * 1024)
    if (subsystem(path) != (0x14C, 2)
            or f"{name}-setup\0".encode("utf-16-le") not in header
            or "Assemblash Setup\0".encode("utf-16-le") not in header
            or "Assemblash isolated setup test".encode("utf-16-le") in header):
        raise RuntimeError(f"unexpected Windows installer for {name}")


def make_setup(stage, target, version, output, nsis):
    test = compile_setup(stage, target, version, nsis, isolated=True)
    subprocess.run([sys.executable, "-B", ROOT / "scripts" / "windows_setup_smoke.py", "--setup", test],
                   check=True, timeout=300)
    result = compile_setup(stage, target, version, nsis, isolated=False)
    verify_setup(result, f"assemblash-v{version}-{target}")
    shutil.copyfile(result, output)


def verify_payload(root, extracted, name, target, sums, setup):
    """Check all distributed files against the public manifest and the ZIP."""
    engine = extracted / name / "assemblash.exe"
    launcher = engine.with_name("assemblash-studio.exe")
    if engine.with_name(".assemblash-portable").read_bytes() != MARKER:
        raise RuntimeError("missing portable installation marker")
    for item, suffix, kind in [(engine, ".exe", 3), (launcher, "-studio.exe", 2)]:
        raw = root / (name + suffix)
        if sha(raw) != sums.get(raw.name) or sha(item) != sums.get(raw.name):
            raise RuntimeError(f"mismatched Windows component {raw.name}")
        if subsystem(item) != (MACHINES[target], kind):
            raise RuntimeError(f"wrong Windows target or subsystem for {item.name}")
    installer = root / (name + "-setup.exe")
    if setup or installer.name in sums:
        if sha(installer) != sums.get(installer.name):
            raise RuntimeError("wrong Windows setup file")
        verify_setup(installer, name)
    return engine, launcher


def verify_windows(root, extracted, name, target, sums, setup):
    engine, launcher = verify_payload(root, extracted, name, target, sums, setup)
    subprocess.run([sys.executable, "-B", ROOT / "scripts" / "windows_launcher_smoke.py",
                    "--binary", engine, "--launcher", launcher], check=True, timeout=180)


def portable(stage, name, output):
    """Create the ZIP before any files for Setup enter the staging area."""
    for file in (*LICENSES, "README.md", "CHANGELOG.md"):
        shutil.copyfile(ROOT / file, stage / file)
    shutil.copytree(ROOT / "assets", stage / "assets")
    (stage / ".assemblash-portable").write_bytes(MARKER)
    bundle = output / (name + ".zip")
    with zipfile.ZipFile(bundle, "w") as archive:
        for file in sorted(stage.rglob("*")):
            if file.is_file():
                info = zipfile.ZipInfo(f"{name}/{file.relative_to(stage).as_posix()}")
                info.create_system = 0
                archive.writestr(info, file.read_bytes(), compress_type=zipfile.ZIP_DEFLATED)
    return bundle


def save_package(destination, name, sources, manifest):
    """Keep the previous files together until the new manifest is in place."""
    prior = destination / manifest.name
    files = [destination / file.name for file in sources]
    installer = destination / (name + "-setup.exe")
    if installer not in files and installer.exists():
        # A ZIP-only rebuild must not leave an older Setup in the release inventory.
        if (installer.is_symlink() or not installer.is_file() or not prior.is_file()
                or f"{sha(installer)}  {installer.name}" not in prior.read_text(encoding="utf-8").splitlines()):
            raise ValueError(f"unrecognized installer in {destination}")
        files.append(installer)

    backup = Path(tempfile.mkdtemp(prefix=".previous-", dir=destination))
    saved, written = [], []
    try:
        # Remove the old manifest first. Make the new manifest visible last.
        for path in [prior, *files]:
            if path.is_symlink() or (path.exists() and not path.is_file()):
                raise ValueError(f"unexpected package path: {path}")
            if path.exists():
                path.replace(backup / path.name)
                saved.append(path)
        for file in [*sources, manifest]:
            target = destination / file.name
            file.replace(target)
            written.append(target)
    except BaseException:
        try:
            for path in reversed(written):
                path.unlink()
            for path in reversed(saved):
                (backup / path.name).replace(path)
            backup.rmdir()
        except OSError as error:
            # Keep all remaining originals outside the temporary staging directory.
            raise RuntimeError(f"restore the previous Windows package from {backup}") from error
        raise
    for path in saved:
        (backup / path.name).unlink()
    backup.rmdir()


def build(args):
    version = args.version.removeprefix("v")
    if not re.fullmatch(r"\d+\.\d+\.\d+", version):
        raise ValueError("use a stable Windows release version")
    name = f"assemblash-v{version}-{args.target}"
    destination = args.output.resolve()
    destination.mkdir(parents=True, exist_ok=True)
    with (
        tempfile.TemporaryDirectory(prefix="assemblash-package-") as work,
        tempfile.TemporaryDirectory(prefix=".candidate-", dir=destination) as pending,
    ):
        output = Path(pending)
        stage = Path(work) / "payload"
        stage.mkdir()
        sources = []
        for program, suffix, kind in [("assemblash", ".exe", 3), ("assemblash-studio", "-studio.exe", 2)]:
            file = args.bin_dir.resolve() / (program + ".exe")
            if subsystem(file) != (MACHINES[args.target], kind):
                raise ValueError(f"{file.name} does not match {args.target}")
            reported = subprocess.check_output([file, "--version"], text=True, timeout=20,
                                               creationflags=subprocess.CREATE_NO_WINDOW).strip()
            if reported != f"{program} {version}":
                raise ValueError(f"wrong version in {file.name}")
            shutil.copyfile(file, stage / file.name)
            sources.append(output / (name + suffix))
            shutil.copyfile(file, sources[-1])
        bundle = portable(stage, name, output)
        sources.append(bundle)
        if args.setup:
            tool = compiler(Path(work)) if args.fetch_nsis else args.nsis.resolve()
            sources.append(output / (name + "-setup.exe"))
            make_setup(stage, args.target, version, sources[-1], tool)
        sums = {file.name: sha(file) for file in sources}
        with zipfile.ZipFile(bundle) as archive:
            archive.extractall(Path(work) / "extracted")
        verify_windows(output, Path(work) / "extracted", name, args.target, sums, args.setup)
        subprocess.run([sys.executable, ROOT / "scripts" / "release_smoke.py",
                        "--binary", Path(work) / "extracted" / name / "assemblash.exe",
                        "--workspace", Path(work) / "workspace", "--expected-version", version],
                       check=True, timeout=240)
        text = "".join(f"{digest}  {filename}\n" for filename, digest in sorted(sums.items()))
        manifest = output / "SHA256SUMS"
        manifest.write_text(text, encoding="utf-8", newline="\n")
        save_package(destination, name, sources, manifest)
        print(text, end="")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--version", required=True)
    parser.add_argument("--target", choices=MACHINES, required=True)
    parser.add_argument("--bin-dir", type=Path, default=Path("target/release"))
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--setup", action="store_true", help="Build and test an unsigned per-user setup candidate")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--fetch-nsis", action="store_true", help="Download and check the pinned NSIS build tool")
    group.add_argument("--nsis", type=Path, help="Local path to makensis.exe")
    options = parser.parse_args()
    if options.setup and not (options.fetch_nsis or options.nsis):
        parser.error("--setup requires --fetch-nsis or --nsis")
    build(options)
