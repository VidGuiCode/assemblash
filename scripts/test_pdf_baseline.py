"""Unit tests for scripts/pdf_baseline.py without invoking the binary."""

from __future__ import annotations

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import pdf_baseline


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


if __name__ == "__main__":
    unittest.main()
