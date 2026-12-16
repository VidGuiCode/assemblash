"""Check Windows packaging and verification without running a Windows binary."""

from argparse import Namespace
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
import struct
import tempfile
import unittest
from unittest.mock import patch
import zipfile

import windows_distribution as packages


def executable(machine, subsystem, resource=""):
    """Build the small part of a PE file that the package checks read."""
    header = bytearray(256)
    header[:2] = b"MZ"
    struct.pack_into("<I", header, 0x3c, 128)
    struct.pack_into("<4sH", header, 128, b"PE\0\0", machine)
    struct.pack_into("<H", header, 128 + 24 + 68, subsystem)
    return bytes(header) + resource.encode("utf-16-le")


class WindowsPackages(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        # Match build()'s resolved destination when TMPDIR uses a symlink.
        self.root = Path(temporary.name).resolve()
        self.args = Namespace(version="v1.2.3", target="windows-x86_64", setup=False,
                              bin_dir=self.root, output=self.root / "dist")
        self.name = f"assemblash-{self.args.version}-{self.args.target}"
        (self.root / "assemblash.exe").write_bytes(executable(0x8664, 3))
        (self.root / "assemblash-studio.exe").write_bytes(executable(0x8664, 2))

    def build(self, failure=None):
        with (
            patch.object(packages.subprocess, "CREATE_NO_WINDOW", 0, create=True),
            patch.object(packages.subprocess, "check_output",
                         side_effect=["assemblash 1.2.3", "assemblash-studio 1.2.3"]),
            patch.object(packages.subprocess, "run", side_effect=failure),
            redirect_stdout(StringIO()),
        ):
            packages.build(self.args)

    def test_failed_checks_preserve_the_previous_package_and_manifest(self):
        self.build()
        output = self.args.output
        original = {file.name: packages.sha(file) for file in output.iterdir()}
        (self.root / "assemblash.exe").write_bytes(executable(0x8664, 3, "new engine"))
        with self.assertRaisesRegex(RuntimeError, "launcher failed"):
            self.build(RuntimeError("launcher failed"))
        self.assertEqual(original, {file.name: packages.sha(file) for file in output.iterdir()})

    def test_locked_output_restores_the_whole_previous_package(self):
        self.build()
        output = self.args.output
        original = {file.name: packages.sha(file) for file in output.iterdir()}
        (self.root / "assemblash.exe").write_bytes(executable(0x8664, 3, "new engine"))
        replace = Path.replace

        def lock_bundle(path, target):
            if target == output / (self.name + ".zip") and path.parent.name.startswith(".candidate-"):
                raise PermissionError("locked ZIP")
            return replace(path, target)

        with patch.object(Path, "replace", lock_bundle), self.assertRaisesRegex(PermissionError, "locked ZIP"):
            self.build()
        self.assertEqual(original, {file.name: packages.sha(file) for file in output.iterdir()})

    def test_portable_build_retires_only_a_previous_verified_installer(self):
        self.build()
        output = self.args.output
        setup = output / (self.name + "-setup.exe")
        manifest = output / "SHA256SUMS"
        setup.write_bytes(b"previous installer")
        with manifest.open("a", encoding="utf-8") as file:
            file.write(f"{packages.sha(setup)}  {setup.name}\n")
        previous = manifest.read_bytes()
        setup.write_bytes(b"unrelated file")
        with self.assertRaisesRegex(ValueError, "unrecognized installer"):
            self.build()
        self.assertEqual(setup.read_bytes(), b"unrelated file")
        self.assertEqual(manifest.read_bytes(), previous)
        setup.write_bytes(b"previous installer")
        self.build()
        self.assertFalse(setup.exists())
        self.assertNotIn(setup.name, manifest.read_text(encoding="utf-8"))

    def test_failed_restore_keeps_the_backup_outside_the_temporary_stage(self):
        self.build()
        output = self.args.output
        original = {file.name: packages.sha(file) for file in output.iterdir()}
        replace = Path.replace

        def lock_destination(path, target):
            if target.parent == output:
                raise PermissionError("locked destination")
            return replace(path, target)

        with patch.object(Path, "replace", lock_destination), self.assertRaisesRegex(RuntimeError, "restore"):
            self.build()
        self.assertFalse((output / "SHA256SUMS").exists())
        backup, = output.glob(".previous-*")
        self.assertEqual(original, {file.name: packages.sha(file) for file in backup.iterdir()})

    def test_repeatable_zip_and_verified_component_digests(self):
        self.build()
        output = self.args.output
        manifest = output / "SHA256SUMS"
        first = manifest.read_bytes()
        self.build()
        self.assertEqual(first, manifest.read_bytes())
        sums = {name: digest for digest, name in
                (line.split() for line in manifest.read_text(encoding="utf-8").splitlines())}
        self.assertEqual(set(sums), {self.name + ext for ext in (".exe", "-studio.exe", ".zip")})
        extracted = self.root / "extracted"
        with zipfile.ZipFile(output / (self.name + ".zip")) as archive:
            archive.extractall(extracted)
        args = output, extracted, self.name, self.args.target, sums, False
        packages.verify_payload(*args)
        (extracted / self.name / "assemblash-studio.exe").write_bytes(b"wrong file")
        with self.assertRaisesRegex(RuntimeError, "mismatched Windows component"):
            packages.verify_payload(*args)

    def test_setup_must_match_the_release_and_must_not_be_a_test_build(self):
        path = self.root / "setup.exe"
        identity = f"{self.name}-setup\0Assemblash Setup\0"
        path.write_bytes(executable(0x14C, 2, identity))
        packages.verify_setup(path, self.name)
        with self.assertRaises(RuntimeError):
            packages.verify_setup(path, self.name.replace("x86_64", "aarch64"))
        path.write_bytes(executable(0x14C, 2, identity + "Assemblash isolated setup test"))
        with self.assertRaises(RuntimeError):
            packages.verify_setup(path, self.name)


if __name__ == "__main__":
    unittest.main()
