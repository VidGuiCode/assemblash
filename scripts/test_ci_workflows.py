"""Check the rules that the three workflows must keep.

The tests read the workflow files as text. They need no YAML library and no
network connection.
"""

from pathlib import Path
import re
import unittest

import release_gates as gates

ROOT = Path(__file__).resolve().parents[1]
WORKFLOWS = ROOT / ".github/workflows"


def text(name):
    return (WORKFLOWS / name).read_text(encoding="utf-8")


def jobs(name):
    """Return {job id: job text} for one workflow file."""
    body = text(name).split("\njobs:\n", 1)[1]
    parts = re.split(r"^  ([A-Za-z][\w-]*):\n", body, flags=re.M)
    return dict(zip(parts[1::2], parts[2::2]))


def steps(job):
    """Return the text of each step of one job."""
    if "\n    steps:" not in job:
        return []
    body = job.split("\n    steps:", 1)[1]
    return [part for part in re.split(r"^      - ", body, flags=re.M)[1:]]


def targets(job):
    return re.findall(r"^\s+target-name: (\S+)$", job, flags=re.M)


def runners(job):
    """Return {target: runner} for the matrix of one job."""
    return {target: runner for runner, target in re.findall(
        r"^\s+- os: (\S+)\n\s+target-name: (\S+)$", job, flags=re.M)}


WINDOWS = tuple(target for target in gates.TARGETS if target.startswith("windows-"))


def names(name):
    """Return the check names of one workflow, with each matrix expanded."""
    result = []
    for job in jobs(name).values():
        label = re.search(r"^    name: (.+)$", job, flags=re.M)[1]
        if "${{ matrix.target-name }}" in label:
            result += [label.replace("${{ matrix.target-name }}", target) for target in targets(job)]
        else:
            result.append(label)
    return result


def workspace_version():
    cargo = (ROOT / "Cargo.toml").read_text(encoding="utf-8")
    return re.search(r'^\[workspace\.package\]\nversion = "([^"]+)"', cargo, flags=re.M)[1]


class Names(unittest.TestCase):
    def test_ci_has_exactly_the_required_checks(self):
        self.assertEqual(sorted(names("ci.yml")), sorted(gates.REQUIRED_CHECKS))

    def test_candidate_has_the_candidate_checks_and_the_verdict(self):
        self.assertEqual(sorted(names("candidate.yml")), sorted(
            gates.CANDIDATE_CHECKS + gates.WINDOWS_PACKAGE_CHECKS + (gates.CANDIDATE_VERDICT,)))

    def test_release_has_the_release_checks(self):
        self.assertEqual(sorted(names("release.yml")), sorted(gates.RELEASE_CHECKS))

    def test_no_workflow_reports_a_check_name_of_another_workflow(self):
        # Two runs with one check name on one revision replace each other.
        every = names("ci.yml") + names("candidate.yml") + names("release.yml")
        self.assertEqual(len(every), len(set(every)))


class Targets(unittest.TestCase):
    def test_each_workflow_has_the_six_targets(self):
        matrices = {(name, key): targets(job) for name in ("ci.yml", "candidate.yml", "release.yml")
                    for key, job in jobs(name).items() if "matrix:" in job}
        self.assertEqual(list(matrices), [
            ("ci.yml", "test"), ("candidate.yml", "candidate"), ("candidate.yml", "candidate-windows"),
            ("candidate.yml", "windows-package"), ("release.yml", "build"), ("release.yml", "verify")])
        for key in (("ci.yml", "test"), ("release.yml", "build"), ("release.yml", "verify")):
            self.assertEqual(sorted(matrices[key]), sorted(gates.TARGETS), key)
        # The two candidate jobs divide the six targets. No target is in both.
        candidate = matrices[("candidate.yml", "candidate")]
        windows = matrices[("candidate.yml", "candidate-windows")]
        self.assertEqual(sorted(candidate + windows), sorted(gates.TARGETS))
        self.assertEqual(sorted(windows), sorted(WINDOWS))

    def test_linux_targets_build_on_a_pinned_ubuntu(self):
        # ubuntu-latest moved to a newer glibc. The 1.16.4 and 1.16.5
        # linux-x86_64 binaries required glibc 2.43 and did not start on
        # Ubuntu 24.04. Each target matrix pins its Linux runner.
        for name in ("ci.yml", "candidate.yml", "release.yml"):
            for key, job in jobs(name).items():
                for target, runner in runners(job).items():
                    if target.startswith("linux-"):
                        self.assertIn(runner, ("ubuntu-24.04", "ubuntu-24.04-arm"),
                                      f"{name}: {key}: {target}")

    def test_a_compiler_cache_belongs_to_one_runner_image(self):
        # A cache from another image can hold build programs that need a
        # newer glibc than the runner has.
        for name in ("ci.yml", "candidate.yml", "release.yml"):
            for key in re.findall(r"(?m)^\s+key: (.*\$\{\{ matrix.target-name \}\}.*)$", text(name)):
                self.assertIn("${{ matrix.os }}", key, name)

    def test_packaging_uses_the_runner_of_the_candidate_job(self):
        # The packaging job starts the executables. It needs the same processor.
        found = jobs("candidate.yml")
        self.assertEqual(runners(found["windows-package"]), runners(found["candidate-windows"]))
        self.assertEqual(sorted(runners(found["windows-package"])), sorted(WINDOWS))
        test = runners(jobs("ci.yml")["test"])
        for key in ("candidate", "candidate-windows"):
            for target, runner in runners(found[key]).items():
                self.assertEqual(runner, test[target], target)


class Candidate(unittest.TestCase):
    def test_a_push_to_a_version_branch_or_a_manual_start_runs_the_candidate(self):
        head = text("candidate.yml").split("\njobs:\n", 1)[0]
        triggers = re.search(r"^on:\n((?:  .*\n)+)", head, flags=re.M)[1]
        self.assertEqual(triggers, "  push:\n    branches: ['release/**']\n  workflow_dispatch:\n")

    def test_candidate_does_not_run_the_ci_jobs_again(self):
        found = jobs("candidate.yml")
        self.assertEqual(list(found), ["candidate", "candidate-windows", "windows-package",
                                       "candidate-identity", "verdict"])
        for key in ("candidate", "candidate-windows"):
            self.assertNotIn("needs:", found[key], key)
        self.assertNotIn("cargo test --workspace", text("candidate.yml"))
        self.assertNotIn("Candidate", "".join(names("ci.yml")))

    def test_candidate_runs_only_on_a_release_branch(self):
        for key in ("candidate", "candidate-windows"):
            self.assertIn("    if: startsWith(github.ref, 'refs/heads/release/')\n",
                          jobs("candidate.yml")[key], key)

    def test_windows_candidate_jobs_use_the_steps_of_the_other_targets(self):
        # One list of steps. A check that is added for one target group is
        # added for all six targets.
        found = jobs("candidate.yml")
        self.assertIn("    steps: &candidate-steps\n", found["candidate"])
        self.assertTrue(found["candidate-windows"].rstrip().endswith("steps: *candidate-steps"))
        self.assertEqual(text("candidate.yml").count("candidate-steps"), 2)

    def test_verdict_requires_candidates_packages_comparison_and_pull_request_checks(self):
        verdict = jobs("candidate.yml")["verdict"]
        needed = ["candidate", "candidate-windows", "windows-package", "candidate-identity"]
        self.assertIn(f"    needs: [{', '.join(needed)}]\n", verdict)
        # The job must run after a failed or skipped job, and then fail.
        self.assertIn("    if: ${{ !cancelled() }}\n", verdict)
        first = verdict.split("      - uses: actions/checkout@v4")[0]
        for key in needed:
            self.assertIn(f"needs.{key}.result != 'success'", first, key)
        self.assertIn("exit 1", first)
        self.assertIn('--require-pr-checks "${{ github.sha }}"', verdict)
        self.assertIn("    needs: [candidate, candidate-windows]\n",
                      jobs("candidate.yml")["candidate-identity"])

    def test_packaging_runs_only_after_all_checks(self):
        job = jobs("candidate.yml")["candidate"]
        checks, packaging = job.split("      - name: Save the verified candidate binary\n")
        self.assertIn("id: build", checks)
        # A step with `!cancelled()` runs after a failed check. No packaging
        # step and no step that saves the executables can have it.
        self.assertNotIn("cancelled()", packaging)
        self.assertNotIn("always()", packaging)
        self.assertIn("candidate_checkpoint.py save", packaging)
        self.assertNotIn("candidate_checkpoint.py save", checks)
        self.assertNotIn("windows_distribution.py", job)


class WindowsPackaging(unittest.TestCase):
    def setUp(self):
        self.job = jobs("candidate.yml")["windows-package"]

    def test_packaging_does_not_compile(self):
        for word in ("cargo", "rust-toolchain", "rust-cache", "target/release"):
            self.assertNotIn(word, self.job, word)

    def test_packaging_waits_only_for_the_windows_candidate_jobs(self):
        self.assertIn("    needs: candidate-windows\n", self.job)
        self.assertIn("    if: ${{ !cancelled() && needs.candidate-windows.result != 'skipped' }}\n",
                      self.job)

    def test_candidate_job_saves_both_executables_with_revision_and_run(self):
        steps = jobs("candidate.yml")["candidate"]
        save = steps.split("candidate_checkpoint.py save")[1].split("      - name:")[0]
        for argument in ('--bin-dir target/release', '--output candidate-checkpoint',
                         '--target "${{ matrix.target-name }}"', '--revision "${{ github.sha }}"',
                         '--run-id "${{ github.run_id }}"'):
            self.assertIn(argument, save, argument)
        self.assertIn("          name: candidate-${{ matrix.target-name }}\n"
                      "          path: candidate-checkpoint/\n", steps)

    def test_packaging_reads_the_artifact_of_the_same_run_and_target(self):
        download = self.job.split("uses: actions/download-artifact@v4\n")[1].split("      - name:")[0]
        self.assertEqual(download, "        with:\n          name: candidate-${{ matrix.target-name }}\n"
                                   "          path: candidate-checkpoint\n")
        # A named run or a token can select the files of a different run.
        for word in ("run-id:", "github-token:", "repository:", "pattern:"):
            self.assertNotIn(word, self.job, word)

    def test_executables_are_verified_before_and_after_packaging(self):
        order = [self.job.index(marker) for marker in (
            "uses: actions/download-artifact@v4", "candidate_checkpoint.py verify\n",
            "scripts/windows_distribution.py", "--sums candidate-dist/SHA256SUMS",
            "uses: actions/upload-artifact@v4")]
        self.assertEqual(order, sorted(order))
        verifications = self.job.split("candidate_checkpoint.py verify")[1:]
        self.assertEqual(len(verifications), 2)
        for step in verifications:
            step = step.split("      - name:")[0]
            for argument in ('--input candidate-checkpoint', '--target "${{ matrix.target-name }}"',
                             '--revision "${{ github.sha }}"', '--run-id "${{ github.run_id }}"'):
                self.assertIn(argument, step, argument)

    def test_packaging_keeps_the_setup_zip_and_update_file_checks(self):
        package = self.job.split("scripts/windows_distribution.py")[1].split("      - name:")[0]
        for argument in ('--target "${{ matrix.target-name }}"', "--bin-dir candidate-checkpoint",
                         "--output candidate-dist", "--setup", "--fetch-nsis"):
            self.assertIn(argument, package, argument)
        self.assertIn("          name: candidate-package-${{ matrix.target-name }}\n", self.job)
        for pattern in ("candidate-dist/*.zip", "candidate-dist/*.exe", "candidate-dist/SHA256SUMS"):
            self.assertIn(pattern, self.job, pattern)
        self.assertNotIn("cancelled()", self.job.split("    steps:\n")[1])

    def test_version_strings_are_the_workspace_version(self):
        version = workspace_version()
        found = []
        for line in text("candidate.yml").splitlines():
            if "toolchain:" in line or "cargo install" in line:
                continue
            found += re.findall(r"\d+\.\d+\.\d+", line)
        self.assertGreaterEqual(len(found), 7)
        self.assertEqual(set(found), {version})
        browser = (ROOT / "scripts/resize_browser.mjs").read_text(encoding="utf-8")
        self.assertIn(f'"assemblash {version}"', browser)


class Safety(unittest.TestCase):
    def test_only_the_release_workflow_can_write(self):
        self.assertIn("\npermissions:\n  contents: read\n\n", text("ci.yml"))
        self.assertIn("\npermissions:\n  contents: read\n\n", text("candidate.yml"))
        for name in ("ci.yml", "candidate.yml"):
            self.assertNotIn(": write", text(name), name)
        self.assertEqual(re.findall(r"^\s+(\w[\w-]*): (?:read|write)$", text("candidate.yml"), flags=re.M),
                         ["contents", "contents", "actions"])
        self.assertIn("\npermissions:\n  contents: write\n\n", text("release.yml"))

    def test_a_run_on_main_is_never_cancelled(self):
        ci = text("ci.yml")
        self.assertIn("(github.event_name == 'push' && github.sha)", ci)
        self.assertIn("  cancel-in-progress: ${{ github.event_name != 'push' }}\n", ci)
        self.assertNotIn("concurrency:", text("release.yml"))

    def test_ci_runs_for_main_pull_requests_and_a_manual_start(self):
        head = text("ci.yml").split("\njobs:\n", 1)[0]
        self.assertIn("on:\n  push:\n    branches: [main]\n  pull_request:\n  workflow_dispatch:\n", head)

    def test_workflows_use_the_pinned_toolchain(self):
        pinned = re.search(r'^channel = "([^"]+)"', (ROOT / "rust-toolchain.toml").read_text(), flags=re.M)[1]
        for name in ("ci.yml", "candidate.yml", "release.yml"):
            found = set(re.findall(r'toolchain: "([^"]+)"', text(name)))
            self.assertEqual(found, {pinned}, name)

    def test_every_job_has_a_time_limit(self):
        for name in ("ci.yml", "candidate.yml", "release.yml"):
            for key, job in jobs(name).items():
                self.assertRegex(job, r"(?m)^    timeout-minutes: \d+$", f"{name}: {key}")

    def test_every_step_has_a_time_limit(self):
        for name in ("ci.yml", "candidate.yml", "release.yml"):
            for key, job in jobs(name).items():
                for step in steps(job):
                    self.assertRegex(step, r"(?m)^        timeout-minutes: \d+$",
                                     f"{name}: {key}: {step.splitlines()[0]}")

    def test_waiting_for_a_runner_cannot_end_a_job(self):
        # The job limit can include the time in the queue. On 2026-12-17 a
        # macOS job was cancelled two times after 15 minutes without a runner.
        for name in ("ci.yml", "candidate.yml", "release.yml"):
            for key, job in jobs(name).items():
                limits = [int(limit) for step in steps(job) for limit in
                          re.findall(r"(?m)^        timeout-minutes: (\d+)$", step)]
                if not limits:
                    continue  # The steps come from a YAML anchor.
                job_limit = int(re.search(r"(?m)^    timeout-minutes: (\d+)$", job)[1])
                self.assertGreaterEqual(job_limit - max(limits), 120, f"{name}: {key}")

    def test_a_failed_check_step_cannot_pass_the_job(self):
        for name in ("ci.yml", "candidate.yml", "release.yml"):
            self.assertNotIn("continue-on-error", text(name), name)


if __name__ == "__main__":
    unittest.main()
