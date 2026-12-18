"""Unit tests for scripts/pdf_baseline.py without invoking the binary."""

from __future__ import annotations

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import pdf_baseline


def sample_manifest(vector_hash: str = "a" * 64) -> dict:
    return {
        "program": "assemblash 1.17.0",
        "pdfSets": {
            name: {"identical": True, "sha256": digest}
            for name, digest in pdf_baseline.BASELINE_1_16_6_PDF_SETS.items()
        },
        "explicitRasterSets": {
            "one": {"identical": True, "sha256": pdf_baseline.BASELINE_1_16_6_PDF_SETS["one"]},
            "three": {"identical": True, "sha256": pdf_baseline.BASELINE_1_16_6_PDF_SETS["three"]},
        },
        "vectorPdfSets": {
            "one": {"identical": True, "sha256": vector_hash},
            "three": {"identical": True, "sha256": vector_hash},
            "ten": {"identical": True, "sha256": vector_hash},
            "three-print": {"identical": True, "sha256": vector_hash},
        },
        "pageSizeExports": {
            "raster-a4": {"identical": True, "sha256": "b" * 64},
            "vector-a4": {"identical": True, "sha256": "c" * 64},
        },
        "formats": {
            "launch-card": {
                "formats": {
                    "png": {"identical": True, "sha256": "d" * 64},
                    **{
                        fmt: {"identical": True, "sha256": digest}
                        for fmt, digest in pdf_baseline.BASELINE_1_16_6_LAUNCH_CARD.items()
                    },
                }
            }
        },
    }


class PdfBaselineTest(unittest.TestCase):
    def test_clean_env_removes_assemblash_font_store(self) -> None:
        with mock.patch.dict(os.environ, {"ASSEMBLASH_FONT_STORE": "/tmp/private-fonts"}):
            env = pdf_baseline.clean_env()
            self.assertNotIn("ASSEMBLASH_FONT_STORE", env)

    def test_project_inputs_reads_document_and_assets(self) -> None:
        inputs = pdf_baseline.project_inputs(pdf_baseline.EXAMPLES / "readme-hero")
        self.assertTrue(inputs["documentId"])
        self.assertEqual(len(inputs["documentSha256"]), 64)
        self.assertIsInstance(inputs["assets"], dict)

    def test_build_workspace_creates_expected_sets_and_calls_bleed(self) -> None:
        calls: list[list[str]] = []

        def fake_run(_binary: Path, args: list[str]) -> float:
            calls.append(args)
            return 1.0

        with tempfile.TemporaryDirectory() as tmp:
            workspace = Path(tmp)
            with mock.patch.object(pdf_baseline, "run", side_effect=fake_run):
                sets = pdf_baseline.build_workspace(Path("assemblash"), workspace)

            self.assertEqual(len(sets["one"]), 1)
            self.assertEqual(len(sets["three"]), 3)
            self.assertEqual(len(sets["ten"]), 10)
            self.assertEqual(len(sets["three-print"]), 3)
            self.assertEqual(len(calls), 3)
            for args in calls:
                self.assertEqual(args[:2], ["canvas", "set"])
                self.assertEqual(args[-2:], ["--bleed", pdf_baseline.PRINT_BLEED_PX])
            for name, projects in sets.items():
                page_set = json.loads(
                    (workspace / "page-sets" / f"{name}.json").read_text(encoding="utf-8")
                )
                self.assertEqual([entry["project"] for entry in page_set["pages"]], projects)

    def test_verify_1_16_6_baseline_accepts_match_and_flags_drift(self) -> None:
        good = sample_manifest()
        self.assertEqual(pdf_baseline.verify_1_16_6_baseline(good), [])

        bad = sample_manifest()
        bad["pdfSets"]["one"]["sha256"] = "0" * 64
        errors = pdf_baseline.verify_1_16_6_baseline(bad)
        self.assertTrue(any("pdfSets.one" in err for err in errors))

        bad_explicit = sample_manifest()
        bad_explicit["explicitRasterSets"]["three"]["sha256"] = "1" * 64
        errors = pdf_baseline.verify_1_16_6_baseline(bad_explicit)
        self.assertTrue(any("explicitRasterSets.three" in err for err in errors))

    def test_compare_reports_accepts_six_matching_targets_and_rejects_mismatch(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for target in pdf_baseline.TARGETS:
                folder = root / f"pdf-baseline-{target}"
                folder.mkdir()
                (folder / "pdf-baseline.json").write_text(
                    json.dumps(sample_manifest()), encoding="utf-8"
                )
            pdf_baseline.compare_reports(root)

            # Mutate one target's vector hash and verify compare fails.
            changed = root / "pdf-baseline-macos-aarch64" / "pdf-baseline.json"
            changed.write_text(
                json.dumps(sample_manifest(vector_hash="f" * 64)), encoding="utf-8"
            )
            with self.assertRaises(ValueError):
                pdf_baseline.compare_reports(root)


if __name__ == "__main__":
    unittest.main()
