#!/usr/bin/env python3
"""Record and compare export baselines for the 1.17.0 vector PDF work.

The script builds a temporary workspace from the example projects. It
exports these page sets to raster PDF, each several times in separate
processes:

- ``one``: one page (readme-hero).
- ``three``: readme-capabilities, readme-hero and readme-pipeline.
- ``ten``: ten copies of the three projects, in the same cycle.
- ``three-print``: the three projects with a 12 px bleed, exported with
  ``--print`` (trim box, bleed box and crop marks).

It also exports each example project once in each format (PNG, SVG, JPEG,
WebP, PDF) at scale 1, two times. With ``--vector``, it additionally exports
the four page sets with ``--pdf-mode vector``, checks explicit
``--pdf-mode raster --page-size canvas`` parity, and exports physical page
sizes (``a4``, ``a3``, ``letter``) in both PDF modes.

Usage:
    python scripts/pdf_baseline.py --binary target/release/assemblash --out DIR [--vector] [--check-1-16-6-baseline]
    python scripts/pdf_baseline.py --compare DIR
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
TARGETS = {
    "linux-x86_64",
    "linux-aarch64",
    "windows-x86_64",
    "windows-aarch64",
    "macos-x86_64",
    "macos-aarch64",
}

# Locked six-target 1.16.6 raster baseline hashes (Step 0, CI run 50176589837).
BASELINE_1_16_6_PDF_SETS = {
    "one": "cf712b66cf88c7e5fa145d249273e32ce9259c71a8b37c1a36d34e932604cf72",
    "three": "564b4ac8b03c203fbe5875bd199ea81a6285d1ac487416bea73ccdc6fe39867a",
    "ten": "11e512834ae90a4fb6ed245b592aef0c78ff0ca83d050c57f932f51072ab08d1",
    "three-print": "70ff666db535d013fe99ba08d9fd83705820fcdd74eae02efef5c4bcc1c97d79",
}

# Version-independent 1.16.6 single-project hashes for launch-card.
# PNG embeds `assemblash:renderer=<version>` in a tEXt chunk (FR-11), so PNG
# hashes are compared across all six targets for the current version rather
# than against the 1.16.6 version string.
BASELINE_1_16_6_LAUNCH_CARD = {
    "svg": "b32bca7e932a26f7ec84ecd88e01f6983ad4cdaf8531df1b00ecbe8262e6075d",
    "jpeg": "6dc02f0297fbf40639ac756dc4cb94c9076976915314c2f651f81f7377c3398b",
    "webp": "c6e987d4cc5912c48ee62067d3950d09a98ee3ab9d3248ee474cbf457959b66b",
    "pdf": "c533836ce883cbdb1d295c7833c2bece74c56cb2792c34181171a5640fce150c",
}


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


def export_sets(
    binary: Path,
    workspace: Path,
    out: Path,
    sets: dict,
    runs: int,
    *,
    prefix: str = "set",
    extra_args: list[str] | None = None,
) -> dict:
    results = {}
    extra = list(extra_args or [])
    for name, projects in sets.items():
        hashes, sizes, times = [], [], []
        for attempt in range(runs):
            target = out / f"{prefix}-{name}-{attempt + 1}.pdf"
            args = [
                "export", "--no-forward", "--workspace", str(workspace),
                "--pages", name, "--format", "pdf", "--font-dir", str(FONTS),
                *extra,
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


def export_page_sizes(binary: Path, out: Path) -> dict:
    """Export readme-hero across physical page sizes in both PDF modes."""
    results = {}
    source = EXAMPLES / "readme-hero"
    extra = font_args()
    for mode in ("raster", "vector"):
        for size in ("a4", "a3", "letter"):
            key = f"{mode}-{size}"
            hashes, times, size_bytes = [], [], 0
            for attempt in range(2):
                target = out / f"pagesize-{key}-{attempt + 1}.pdf"
                times.append(run(binary, [
                    "export", "--no-forward", str(source), str(target),
                    "--format", "pdf", "--pdf-mode", mode, "--page-size", size,
                    "--scale", "1", *extra,
                ]))
                hashes.append(sha256(target))
                size_bytes = target.stat().st_size
            results[key] = {
                "identical": len(set(hashes)) == 1,
                "sha256": hashes[0],
                "bytes": size_bytes,
                "processMs": {"min": round(min(times), 1)},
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


def verify_1_16_6_baseline(manifest: dict) -> list[str]:
    """Return mismatch descriptions against the locked 1.16.6 raster baseline."""
    errors: list[str] = []
    for name, expected in BASELINE_1_16_6_PDF_SETS.items():
        actual = manifest.get("pdfSets", {}).get(name, {}).get("sha256")
        if actual != expected:
            errors.append(f"pdfSets.{name}: expected {expected}, got {actual}")
    launch = manifest.get("formats", {}).get("launch-card", {}).get("formats", {})
    for fmt, expected in BASELINE_1_16_6_LAUNCH_CARD.items():
        actual = launch.get(fmt, {}).get("sha256")
        if actual != expected:
            errors.append(f"formats.launch-card.{fmt}: expected {expected}, got {actual}")
    explicit = manifest.get("explicitRasterSets", {})
    for name, entry in explicit.items():
        expected = manifest.get("pdfSets", {}).get(name, {}).get("sha256")
        if entry.get("sha256") != expected:
            errors.append(
                f"explicitRasterSets.{name}: {entry.get('sha256')} != omitted {expected}"
            )
    return errors


def compare_reports(directory: Path, prefix: str = "pdf-baseline-") -> None:
    """Verify all six target reports match bit-for-bit and preserve 1.16.6 raster hashes."""
    reports = sorted(directory.glob("*/pdf-baseline.json"))
    found_targets = {report.parent.name for report in reports}
    expected_targets = {f"{prefix}{target}" for target in TARGETS}
    if found_targets != expected_targets:
        raise ValueError(
            f"Require exactly one report from each of the six targets; "
            f"missing={sorted(expected_targets - found_targets)}, "
            f"extra={sorted(found_targets - expected_targets)}"
        )

    def extract_hashes(manifest: dict) -> dict[str, str]:
        hashes: dict[str, str] = {}
        for section in ("pdfSets", "vectorPdfSets", "explicitRasterSets", "pageSizeExports"):
            for key, entry in manifest.get(section, {}).items():
                if not entry.get("identical", False):
                    raise ValueError(f"{section}.{key}: not reproducible across repeated processes")
                hashes[f"{section}.{key}"] = entry["sha256"]
        for project, entry in manifest.get("formats", {}).items():
            for fmt, result in entry.get("formats", {}).items():
                if not result.get("identical", False):
                    raise ValueError(f"formats.{project}.{fmt}: not reproducible across processes")
                hashes[f"formats.{project}.{fmt}"] = result["sha256"]
        return hashes

    reference_name: str | None = None
    reference_hashes: dict[str, str] | None = None
    for report in reports:
        target = report.parent.name
        manifest = json.loads(report.read_text(encoding="utf-8"))
        baseline_errors = verify_1_16_6_baseline(manifest)
        if baseline_errors:
            raise ValueError(f"{target}: 1.16.6 raster baseline mismatch: {'; '.join(baseline_errors)}")
        hashes = extract_hashes(manifest)
        if reference_hashes is None:
            reference_name = target
            reference_hashes = hashes
        elif hashes != reference_hashes:
            diffs = [
                f"{k}: {reference_name}={reference_hashes.get(k)} vs {target}={hashes.get(k)}"
                for k in sorted(set(reference_hashes) | set(hashes))
                if reference_hashes.get(k) != hashes.get(k)
            ]
            raise ValueError(f"{target}: hash mismatch vs {reference_name}: {'; '.join(diffs)}")
        print(f"{target}: {len(hashes)} hashes match (program={manifest.get('program')})")
    print(
        f"PASS: all six targets produced identical raster, vector, and physical page-size PDF bytes "
        f"({len(reference_hashes or {})} hashes)."
    )


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--binary", type=Path)
    parser.add_argument("--out", type=Path)
    parser.add_argument("--runs", type=int, default=3)
    parser.add_argument("--vector", action="store_true", help="Also run vector PDF and physical page-size exports")
    parser.add_argument(
        "--check-1-16-6-baseline",
        action="store_true",
        help="Fail if raster PDF or format hashes diverge from the locked 1.16.6 baseline",
    )
    parser.add_argument("--compare", type=Path, help="Compare six-target pdf-baseline.json reports in DIR")
    parser.add_argument("--prefix", default="pdf-baseline-")
    args = parser.parse_args()

    if args.compare is not None:
        try:
            compare_reports(args.compare, args.prefix)
        except (ValueError, OSError, json.JSONDecodeError) as error:
            print(f"FAIL: {error}", file=sys.stderr)
            return 1
        return 0

    if args.binary is None or args.out is None:
        parser.error("--binary and --out are required unless --compare is given")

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
    manifest: dict = {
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
    if args.vector:
        manifest["options"]["vectorPdfSets"] = (
            "export --no-forward --workspace W --pages SET --format pdf --pdf-mode vector --font-dir examples/fonts [--print]"
        )
        manifest["vectorPdfSets"] = export_sets(
            binary,
            workspace,
            files,
            sets,
            args.runs,
            prefix="vector-set",
            extra_args=["--pdf-mode", "vector"],
        )
        manifest["explicitRasterSets"] = export_sets(
            binary,
            workspace,
            files,
            {"one": sets["one"], "three": sets["three"]},
            2,
            prefix="explicit-raster",
            extra_args=["--pdf-mode", "raster", "--page-size", "canvas"],
        )
        manifest["pageSizeExports"] = export_page_sizes(binary, files)

    (out / "pdf-baseline.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    unstable = [
        f"{section}.{name}"
        for section in ("pdfSets", "vectorPdfSets", "explicitRasterSets", "pageSizeExports")
        for name, entry in manifest.get(section, {}).items()
        if not entry["identical"]
    ] + [
        f"{project}.{fmt}"
        for project, entry in manifest["formats"].items()
        for fmt, result in entry["formats"].items()
        if not result["identical"]
    ]
    summary = {
        "pdfSets": {
            k: {"sha256": v["sha256"], "bytes": v["bytes"], "minMs": v["processMs"]["min"]}
            for k, v in manifest["pdfSets"].items()
        }
    }
    if args.vector:
        summary["vectorPdfSets"] = {
            k: {"sha256": v["sha256"], "bytes": v["bytes"], "minMs": v["processMs"]["min"]}
            for k, v in manifest["vectorPdfSets"].items()
        }
        summary["pageSizeExports"] = {
            k: {"sha256": v["sha256"], "bytes": v["bytes"], "minMs": v["processMs"]["min"]}
            for k, v in manifest["pageSizeExports"].items()
        }
    print(json.dumps(summary, indent=2))
    if unstable:
        print(f"NOT REPRODUCIBLE: {', '.join(unstable)}", file=sys.stderr)
        return 1
    if args.check_1_16_6_baseline:
        errors = verify_1_16_6_baseline(manifest)
        if errors:
            for err in errors:
                print(f"BASELINE MISMATCH: {err}", file=sys.stderr)
            return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
