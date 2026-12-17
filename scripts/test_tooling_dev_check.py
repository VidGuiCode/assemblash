"""Check the selection of local checks without running a build."""

from contextlib import redirect_stdout
from io import StringIO
import os
from pathlib import Path
import sys
import tempfile
import unittest

import dev_check as checks

PACKAGES = {
    "assemblash-desktop": set(),
    "assemblash-liveness": set(),
    "assemblash-core": {"assemblash-liveness"},
    "assemblash-export": set(),
    "assemblash-renderer": {"assemblash-core", "assemblash-export"},
    "assemblash-server": {"assemblash-core", "assemblash-desktop", "assemblash-export",
                          "assemblash-renderer"},
    "assemblash-mcp": {"assemblash-core", "assemblash-export", "assemblash-renderer",
                       "assemblash-server"},
    "assemblash-cli": {"assemblash-core", "assemblash-desktop", "assemblash-export",
                       "assemblash-mcp", "assemblash-renderer", "assemblash-server"},
}
FOLDERS = {f"crates/{name}/": name for name in PACKAGES}


def plan(*paths):
    return checks.classify(list(paths), PACKAGES, FOLDERS)


def names(selected):
    return [step.name for step in selected]


class Selection(unittest.TestCase):
    def test_documentation_selects_no_build(self):
        found = plan("README.md", "docs/automation.md", "CONTRIBUTING.md")
        self.assertFalse(found.rust or found.interface or found.python or found.dependencies)
        self.assertEqual(names(checks.steps(found, "abc", True, True)), ["Whitespace errors"])

    def test_package_change_selects_the_package_and_its_dependents(self):
        self.assertEqual(plan("crates/assemblash-mcp/src/relay.rs").packages,
                         {"assemblash-mcp", "assemblash-cli"})
        self.assertEqual(plan("crates/assemblash-liveness/src/lib.rs").packages,
                         set(PACKAGES) - {"assemblash-desktop", "assemblash-export"})
        self.assertEqual(plan("crates/assemblash-cli/tests/smoke.rs").packages, {"assemblash-cli"})

    def test_shared_test_fonts_select_the_packages_that_read_them(self):
        # The CLI and MCP tests read fonts in the renderer folder.
        found = plan("crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf").packages
        self.assertLessEqual({"assemblash-renderer", "assemblash-mcp", "assemblash-cli"}, found)

    def test_workspace_files_select_all_packages(self):
        for path in ("Cargo.toml", "Cargo.lock", "rust-toolchain.toml", "examples/fonts/a.ttf",
                     "assets/a.svg", "packaging/windows/a.nsi", "crates/unknown/src/lib.rs",
                     "THIRD_PARTY_LICENSES.md"):
            with self.subTest(path=path):
                found = plan(path)
                self.assertTrue(found.rust_all)
                self.assertIn("--workspace", checks.steps(found, None, True, True)[1].command)

    def test_interface_change_selects_the_packages_that_read_it(self):
        found = plan("ui/src/app.ts", "ui/dist/chunk-app.js")
        self.assertTrue(found.interface)
        self.assertEqual(found.packages, {"assemblash-core", "assemblash-server"})
        self.assertFalse(found.rust_all)

    def test_schema_and_inventory_select_their_readers(self):
        self.assertEqual(plan("schema/document.schema.json").packages,
                         {"assemblash-core", "assemblash-server"})
        self.assertEqual(plan("DEPENDENCIES.md").packages, {"assemblash-core"})

    def test_dependency_files_select_the_dependency_check(self):
        for path in ("Cargo.lock", "deny.toml", "Cargo.toml", "crates/assemblash-core/Cargo.toml"):
            self.assertTrue(plan(path).dependencies, path)
        self.assertFalse(plan("crates/assemblash-core/src/lib.rs").dependencies)

    def test_scripts_workflows_and_version_files_select_the_script_tests(self):
        for path in ("scripts/dev_check.py", ".github/workflows/ci.yml", "Cargo.toml",
                     "packaging/windows/assemblash.nsi", "rust-toolchain.toml"):
            self.assertTrue(plan(path).python, path)
        self.assertFalse(plan("crates/assemblash-core/src/lib.rs").python)

    def test_windows_separators_are_accepted(self):
        self.assertEqual(plan("crates\\assemblash-cli\\src\\main.rs").packages, {"assemblash-cli"})


class Commands(unittest.TestCase):
    def test_package_scope_is_sorted_and_locked(self):
        found = checks.steps(plan("crates/assemblash-mcp/src/relay.rs"), "abc", True, True)
        self.assertEqual(names(found), ["Whitespace errors", "Format", "Lint", "Rust tests"])
        self.assertEqual(found[3].command, ["cargo", "test", "--locked", "--no-fail-fast",
                                            "-p", "assemblash-cli", "-p", "assemblash-mcp"])
        self.assertEqual(found[2].command[:7], ["cargo", "clippy", "--locked", "-p",
                                                "assemblash-cli", "-p", "assemblash-mcp"])
        self.assertEqual(found[2].command[-2:], ["-D", "warnings"])

    def test_full_plan_runs_each_group(self):
        found = checks.steps(checks.full_plan(), "abc", True, False)
        self.assertEqual(names(found), [
            "Whitespace errors", "Format", "Lint", "Rust tests",
            "Dependency licenses and advisories", "Script tests", "Interface packages",
            "Interface typecheck, build and tests", "Interface licence notices",
            "Embedded interface assets", "Committed interface build"])
        self.assertEqual(found[7].folder, "ui")

    def test_absent_dependency_tool_is_reported_and_not_run(self):
        found = plan("Cargo.lock")
        self.assertNotIn("Dependency licenses and advisories", names(checks.steps(found, None, False, True)))
        self.assertEqual(len(checks.skipped(found, False)), 1)
        self.assertEqual(checks.skipped(found, True), [])

    def test_installed_interface_packages_are_kept(self):
        found = checks.steps(plan("ui/src/app.ts"), None, True, True)
        self.assertNotIn("Interface packages", names(found))


class Run(unittest.TestCase):
    def test_step_reports_failure_and_missing_program(self):
        self.assertEqual(checks.run(checks.Step("ok", [sys.executable, "-c", "pass"]))[0], True)
        self.assertEqual(checks.run(checks.Step("bad", [sys.executable, "-c", "raise SystemExit(3)"]))[0], False)
        with redirect_stdout(StringIO()) as output:
            self.assertEqual(checks.run(checks.Step("none", ["assemblash-no-such-program"]))[0], False)
        self.assertIn("Cannot start assemblash-no-such-program", output.getvalue())

    @unittest.skipIf(os.name == "nt", "A symbolic link needs a privilege on Windows.")
    def test_script_tests_get_a_temporary_folder_behind_a_symbolic_link(self):
        with tempfile.TemporaryDirectory() as holder:
            report = Path(holder, "report")
            code = ("import pathlib,sys,tempfile; d=pathlib.Path(tempfile.gettempdir()); "
                    "pathlib.Path(sys.argv[1]).write_text(str(d != d.resolve()))")
            step = checks.Step("temp", [sys.executable, "-c", code, str(report)], linked_temp=True)
            self.assertTrue(checks.run(step)[0])
            self.assertEqual(report.read_text(), "True")


class Workspace(unittest.TestCase):
    def test_each_cargo_package_selects_itself(self):
        # Without Cargo, such as in a source archive, this comparison has no input.
        try:
            packages, folders = checks.workspace()
        except (OSError, checks.subprocess.CalledProcessError):
            self.skipTest("cargo metadata is not available")
        self.assertEqual(set(folders.values()), set(packages))
        for folder, name in folders.items():
            found = checks.classify([folder + "src/lib.rs"], packages, folders)
            self.assertIn(name, found.packages)
            self.assertFalse(found.rust_all)
            self.assertTrue((checks.ROOT / folder / "Cargo.toml").is_file())

if __name__ == "__main__":
    unittest.main()
