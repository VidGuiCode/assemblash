"""Check the Windows candidate checkpoint without running a Windows binary."""

from contextlib import redirect_stdout
from io import StringIO
import hashlib
import json
from pathlib import Path
import struct
import tempfile
import unittest

import candidate_checkpoint as checkpoint

REVISION = "a" * 40
X64, ARM64 = 0x8664, 0xAA64


def executable(machine, kind, extra=b""):
    """Build the small part of a PE file that the checks read."""
    header = bytearray(256)
    header[:2] = b"MZ"
    struct.pack_into("<I", header, 0x3c, 128)
    struct.pack_into("<4sH", header, 128, b"PE\0\0", machine)
    struct.pack_into("<H", header, 128 + 24 + 68, kind)
    return bytes(header) + extra


def probe(version="1.2.3"):
    return lambda path: f"{path.stem} {version}"


class Checkpoint(unittest.TestCase):
    identity = {"target": "windows-x86_64", "version": "1.2.3", "revision": REVISION, "run_id": "77"}

    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name).resolve()
        self.bin = self.root / "release"
        self.bin.mkdir()
        (self.bin / "assemblash.exe").write_bytes(executable(X64, 3, b"engine"))
        (self.bin / "assemblash-studio.exe").write_bytes(executable(X64, 2, b"launcher"))
        self.saved = self.root / "checkpoint"

    def save(self, **changes):
        return checkpoint.save(self.bin, self.saved, probe=probe(), **{**self.identity, **changes})

    def verify(self, reported="1.2.3", sums=None, **changes):
        return checkpoint.verify(self.saved, sums=sums, probe=probe(reported),
                                 **{**self.identity, **changes})

    def refused(self, text, **arguments):
        with self.assertRaises(checkpoint.CheckpointError) as caught:
            self.verify(**arguments)
        self.assertIn(text, str(caught.exception))

    def sums(self, **changes):
        manifest = json.loads((self.saved / checkpoint.MANIFEST).read_text())
        lines = {
            "assemblash-v1.2.3-windows-x86_64.exe": manifest["files"]["assemblash.exe"]["sha256"],
            "assemblash-v1.2.3-windows-x86_64-studio.exe":
                manifest["files"]["assemblash-studio.exe"]["sha256"],
            "assemblash-v1.2.3-windows-x86_64.zip": "0" * 64,
        }
        lines.update(changes)
        path = self.root / "SHA256SUMS"
        path.write_text("".join(f"{value}  {name}\n" for name, value in lines.items() if value))
        return path

    def test_saved_files_pass_the_check_of_the_same_run(self):
        manifest = self.save(run_attempt="2")
        self.assertEqual(sorted(item.name for item in self.saved.iterdir()),
                         ["assemblash-studio.exe", "assemblash.exe", "checkpoint.json"])
        self.assertEqual(manifest["files"]["assemblash.exe"]["size"], 262)
        self.assertEqual((self.saved / "assemblash.exe").read_bytes(),
                         (self.bin / "assemblash.exe").read_bytes())
        self.assertEqual(self.verify(), manifest)
        self.assertEqual(manifest["runAttempt"], "2")

    def test_another_revision_run_target_or_version_is_refused(self):
        self.save()
        self.refused("revision is", revision="b" * 40)
        self.refused("runId is", run_id="78")
        self.refused("target is", target="windows-aarch64")
        self.refused("version is", version="1.2.4", reported="1.2.4")

    def test_a_later_attempt_of_the_same_run_is_accepted(self):
        # A run that starts the failed jobs again keeps its run identifier.
        self.save(run_attempt="1")
        self.assertEqual(self.verify()["runAttempt"], "1")

    def test_changed_content_is_refused(self):
        self.save()
        path = self.saved / "assemblash-studio.exe"
        data = bytearray(path.read_bytes())
        data[-1] ^= 1
        path.write_bytes(data)
        self.refused("assemblash-studio.exe has a different digest")
        path.write_bytes(bytes(data) + b"x")
        self.refused("assemblash-studio.exe has a different size")

    def test_missing_or_additional_file_is_refused(self):
        self.save()
        (self.saved / "other.exe").write_bytes(b"x")
        self.refused("unexpected file list")
        (self.saved / "other.exe").unlink()
        (self.saved / "assemblash-studio.exe").unlink()
        self.refused("unexpected file list")

    def test_manifest_must_list_exactly_the_two_executables(self):
        self.save()
        path = self.saved / checkpoint.MANIFEST
        manifest = json.loads(path.read_text())
        del manifest["files"]["assemblash-studio.exe"]
        path.write_text(json.dumps(manifest))
        self.refused("does not list exactly the two executables")
        path.write_text("{")
        self.refused("cannot read checkpoint.json")
        path.write_text(json.dumps({"schemaVersion": 2}))
        self.refused("unknown format")
        path.unlink()
        self.refused("cannot read checkpoint.json")

    def test_wrong_reported_version_is_refused(self):
        self.save()
        self.refused("reports 'assemblash 1.2.2', not 'assemblash 1.2.3'", reported="1.2.2")
        with self.assertRaises(checkpoint.CheckpointError):
            checkpoint.save(self.bin, self.root / "second", probe=probe("1.2.2"), **self.identity)

    def test_wrong_processor_type_or_subsystem_is_not_saved(self):
        for name, content, target in [
            ("assemblash.exe", executable(ARM64, 3), "windows-x86_64"),
            ("assemblash.exe", executable(X64, 3), "windows-aarch64"),
            ("assemblash-studio.exe", executable(X64, 3), "windows-x86_64"),
            ("assemblash.exe", executable(X64, 2), "windows-x86_64"),
            ("assemblash.exe", b"MZ", "windows-x86_64"),
            ("assemblash.exe", b"\0" * 300, "windows-x86_64"),
        ]:
            with self.subTest(name=name, target=target, size=len(content)):
                original = (self.bin / name).read_bytes()
                (self.bin / name).write_bytes(content)
                with self.assertRaises(checkpoint.CheckpointError):
                    checkpoint.save(self.bin, self.root / f"out-{len(content)}-{target}-{name}",
                                    probe=probe(), **{**self.identity, "target": target})
                (self.bin / name).write_bytes(original)

    def test_executable_for_another_processor_is_refused_after_download(self):
        self.save()
        # Replace both the file and its record, as a wrong artifact would.
        path = self.saved / "assemblash.exe"
        path.write_bytes(executable(ARM64, 3, b"engine"))
        manifest_path = self.saved / checkpoint.MANIFEST
        manifest = json.loads(manifest_path.read_text())
        manifest["files"]["assemblash.exe"] = {"sha256": checkpoint.digest(path),
                                               "size": path.stat().st_size}
        manifest_path.write_text(json.dumps(manifest))
        self.refused("assemblash.exe does not match windows-x86_64")

    def test_missing_launcher_is_not_saved(self):
        (self.bin / "assemblash-studio.exe").unlink()
        with self.assertRaises(checkpoint.CheckpointError) as caught:
            self.save()
        self.assertIn("assemblash-studio.exe is missing", str(caught.exception))

    def test_save_refuses_a_directory_with_files_and_bad_identity(self):
        self.saved.mkdir()
        (self.saved / "old.exe").write_bytes(b"x")
        with self.assertRaises(checkpoint.CheckpointError):
            self.save()
        for change in ({"revision": "abc1234"}, {"run_id": "x"}, {"version": "1.2"},
                       {"target": "linux-x86_64"}):
            with self.subTest(change=change), self.assertRaises(checkpoint.CheckpointError):
                checkpoint.save(self.bin, self.root / "third", probe=probe(),
                                **{**self.identity, **change})

    def test_package_list_must_hold_the_verified_executables(self):
        self.save()
        self.assertTrue(self.verify(sums=self.sums()))
        self.refused("assemblash-v1.2.3-windows-x86_64-studio.exe in SHA256SUMS is not the verified",
                     sums=self.sums(**{"assemblash-v1.2.3-windows-x86_64-studio.exe": "1" * 64}))
        self.refused("assemblash-v1.2.3-windows-x86_64.exe in SHA256SUMS is not the verified",
                     sums=self.sums(**{"assemblash-v1.2.3-windows-x86_64.exe": None}))
        broken = self.root / "SHA256SUMS"
        broken.write_text("not a digest line\n")
        self.refused("not a digest and a name", sums=broken)
        self.refused("cannot read", sums=self.root / "absent")

    def test_command_line_reports_pass_and_failure(self):
        base = ["--target", "windows-x86_64", "--version", "v1.2.3", "--revision", REVISION]
        output = StringIO()
        with redirect_stdout(output):
            saved = checkpoint.main(["save", *base, "--run-id", "77", "--run-attempt", "3",
                                     "--bin-dir", str(self.bin), "--output", str(self.saved)], probe())
            verified = checkpoint.main(["verify", *base, "--run-id", "77", "--input", str(self.saved),
                                        "--sums", str(self.sums())], probe())
            other_run = checkpoint.main(["verify", *base, "--run-id", "78",
                                         "--input", str(self.saved)], probe())
        text = output.getvalue()
        self.assertEqual((saved, verified, other_run), (0, 0, 1))
        self.assertIn("run 77 attempt 3, packages match", text)
        self.assertIn("FAIL: runId is '77'. This job requires '78'.", text)



class Published(unittest.TestCase):
    def test_downloads_must_match_the_release_sums(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            (folder / "a.tar.gz").write_bytes(b"archive")
            good = hashlib.sha256(b"archive").hexdigest()
            (folder / "SHA256SUMS").write_text(f"{good}  a.tar.gz\n{'0' * 64}  other.zip\n")
            self.assertEqual(checkpoint.verify_published(folder), ["a.tar.gz"])
            (folder / "a.tar.gz").write_bytes(b"changed")
            with self.assertRaises(checkpoint.CheckpointError):
                checkpoint.verify_published(folder)
            (folder / "a.tar.gz").unlink()
            with self.assertRaises(checkpoint.CheckpointError):
                checkpoint.verify_published(folder)


if __name__ == "__main__":
    unittest.main()
