#!/usr/bin/env python3
"""Record the export baseline for the 1.17.0 vector PDF work.

The script builds a temporary workspace from the example projects. It
exports these page sets to raster PDF, each several times in separate
processes:

- ``one``: one page (readme-hero).
- ``three``: readme-capabilities, readme-hero and readme-pipeline.
- ``ten``: ten copies of the three projects, in the same cycle.
- ``three-print``: the three projects with a 12 px bleed, exported with
  ``--print`` (trim box, bleed box and crop marks).

It also exports each example project once in each format (PNG, SVG, JPEG,
WebP, PDF) at scale 1, two times. The result is one JSON file with the
sha256, size and process time of each file, the program version, and the
hashes of the fonts and the project inputs.

Use the same program and the same fixtures to compare a later build with
this baseline. Omitted export options must keep these bytes.

Usage:
    python scripts/pdf_baseline.py --binary target/release/assemblash --out DIR
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import platform
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXAMPLES = ROOT / "examples"
FONTS = EXAMPLES / "fonts"
EXTRA_FONTS = [ROOT / "crates" / "assemblash-renderer" / "tests" / "fonts" / "NotoSans-Subset.ttf"]
CYCLE = ["readme-capabilities", "readme-hero", "readme-pipeline"]
SINGLE_PROJECTS = ["launch-card", *CYCLE]
FORMATS = ["png", "svg", "jpeg", "webp", "pdf"]
PRINT_BLEED_PX = "12"


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def clean_env() -> dict[str, str]:
    """Return the process environment without a machine-local font store."""
    return {k: v for k, v in os.environ.items() if k != "ASSEMBLASH_FONT_STORE"}


def run(binary: Path, args: list[str]) -> float:
    """Runs the program once and returns the wall time in milliseconds."""
    start = time.perf_counter()
    result = subprocess.run(
        [str(binary), *args],
        capture_output=True,
        text=True,
        check=False,
        env=clean_env(),
    )
    elapsed = (time.perf_counter() - start) * 1000.0
    if result.returncode != 0:
        raise SystemExit(
            f"command failed ({result.returncode}): {' '.join(args)}\n{result.stderr}"
        )
    return elapsed


def copy_project(source: str, workspace: Path, project_id: str) -> Path:
    target = workspace / "projects" / project_id
    shutil.copytree(EXAMPLES / source, target)
    return target


def project_inputs(directory: Path) -> dict:
    document = json.loads((directory / "document.json").read_text(encoding="utf-8"))
    assets = directory / "assets"
    return {
        "documentId": document.get("id"),
        "documentSha256": sha256(directory / "document.json"),
        "assets": {
            path.name: sha256(path) for path in sorted(assets.iterdir())
        }
        if assets.is_dir()
        else {},
    }


def build_workspace(binary: Path, workspace: Path) -> dict[str, list[str]]:
    sets: dict[str, list[str]] = {
        "one": [copy_project("readme-hero", workspace, "one-hero").name],
        "three": [copy_project(name, workspace, f"three-{name}").name for name in CYCLE],
        "ten": [
            copy_project(CYCLE[index % 3], workspace, f"ten-{index + 1:02}-{CYCLE[index % 3]}").name
            for index in range(10)
        ],
        "three-print": [],
    }
    for name in CYCLE:
        project = copy_project(name, workspace, f"print-{name}")
        run(binary, ["canvas", "set", str(project), "--bleed", PRINT_BLEED_PX])
        sets["three-print"].append(project.name)
    page_sets = workspace / "page-sets"
    page_sets.mkdir()
    for name, projects in sets.items():
        body = {"pages": [{"project": project} for project in projects]}
        (page_sets / f"{name}.json").write_text(json.dumps(body), encoding="utf-8")
    return sets


def export_sets(binary: Path, workspace: Path, out: Path, sets: dict, runs: int) -> dict:
    results = {}
    for name, projects in sets.items():
        hashes, sizes, times = [], [], []
        for attempt in range(runs):
            target = out / f"set-{name}-{attempt + 1}.pdf"
            args = [
                "export", "--no-forward", "--workspace", str(workspace),
                "--pages", name, "--format", "pdf", "--font-dir", str(FONTS),
                str(target),
            ]
            if name.endswith("-print"):
                args.append("--print")
            times.append(run(binary, args))
            hashes.append(sha256(target))
            sizes.append(target.stat().st_size)
        results[name] = {
            "pages": len(projects),
            "projects": projects,
            "print": name.endswith("-print"),
            "identical": len(set(hashes)) == 1,
            "sha256": hashes[0],
            "allSha256": hashes,
            "bytes": sizes[0],
            "processMs": {"min": round(min(times), 1), "all": [round(t, 1) for t in times]},
        }
    return results


def font_args() -> list[str]:
    args = ["--font-dir", str(FONTS)]
    for path in EXTRA_FONTS:
        args.extend(["--font", str(path)])
    return args


def export_formats(binary: Path, out: Path) -> dict:
    results = {}
    extra = font_args()
    for project in SINGLE_PROJECTS:
        source = EXAMPLES / project
        entry = {"inputs": project_inputs(source), "formats": {}}
        for fmt in FORMATS:
            hashes, times, size = [], [], 0
            for attempt in range(2):
                target = out / f"{project}-{attempt + 1}.{fmt}"
                times.append(run(binary, [
                    "export", "--no-forward", str(source), str(target),
                    "--format", fmt, "--scale", "1", *extra,
                ]))
                hashes.append(sha256(target))
                size = target.stat().st_size
            entry["formats"][fmt] = {
                "identical": len(set(hashes)) == 1,
                "sha256": hashes[0],
                "bytes": size,
                "processMs": {"min": round(min(times), 1)},
            }
        results[project] = entry
    return results


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--binary", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--runs", type=int, default=3)
    args = parser.parse_args()

    binary = args.binary.resolve()
    out = args.out.resolve()
    if out.exists():
        raise SystemExit(f"{out} exists; give a new directory")
    files = out / "files"
    workspace = out / "workspace"
    files.mkdir(parents=True)
    workspace.mkdir()

    version = subprocess.run(
        [str(binary), "--version"], capture_output=True, text=True, check=True
    ).stdout.strip()
    sets = build_workspace(binary, workspace)
    manifest = {
        "program": version,
        "binarySha256": sha256(binary),
        "platform": f"{platform.system()} {platform.machine()}",
        "python": platform.python_version(),
        "fonts": {
            **{path.name: sha256(path) for path in sorted(FONTS.iterdir()) if path.suffix in {".ttf", ".otf"}},
            **{path.name: sha256(path) for path in EXTRA_FONTS},
        },
        "options": {
            "pdfSets": "export --no-forward --workspace W --pages SET --format pdf --font-dir examples/fonts [--print]",
            "formats": "export --no-forward PROJECT OUT --format F --scale 1 --font-dir examples/fonts --font crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf",
            "printBleedPx": int(PRINT_BLEED_PX),
            "runs": args.runs,
        },
        "pdfSets": export_sets(binary, workspace, files, sets, args.runs),
        "formats": export_formats(binary, files),
    }
    (out / "pdf-baseline.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    unstable = [
        name for name, entry in manifest["pdfSets"].items() if not entry["identical"]
    ] + [
        f"{project}.{fmt}"
        for project, entry in manifest["formats"].items()
        for fmt, result in entry["formats"].items()
        if not result["identical"]
    ]
    print(json.dumps({k: {"sha256": v["sha256"], "bytes": v["bytes"], "minMs": v["processMs"]["min"]} for k, v in manifest["pdfSets"].items()}, indent=2))
    if unstable:
        print(f"NOT REPRODUCIBLE: {', '.join(unstable)}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
