"""Check the release gate report without a network connection."""

from contextlib import redirect_stdout
from io import StringIO
import unittest
from unittest.mock import patch

import release_gates as gates

HEAD = "a" * 40
MERGE = "b" * 40
CI = ".github/workflows/ci.yml"
CANDIDATE = ".github/workflows/candidate.yml"
RELEASE = ".github/workflows/release.yml"
# The required jobs of one run of candidate.yml.
CANDIDATE_RUN = gates.CANDIDATE_CHECKS + gates.WINDOWS_PACKAGE_CHECKS + (gates.CANDIDATE_VERDICT,)


def job(name, conclusion="success", status="completed"):
    return {"name": name, "status": status, "conclusion": conclusion if status == "completed" else None}


def passed(names):
    return [job(name) for name in names]


def run(run_id, path, event, status="completed", created="2026-01-01T00:00:00Z", branch="x"):
    return {"id": run_id, "path": path, "event": event, "status": status, "created_at": created,
            "head_branch": branch, "html_url": f"https://example.invalid/runs/{run_id}"}


class FakeGitHub:
    """Hold the answers of the GitHub API for one test."""

    def __init__(self, runs=None, jobs=None, release=None, tag=None):
        self.runs_by_revision = runs or {}
        self.jobs_by_run = jobs or {}
        self.release_data = release
        self.tag = tag
        self.requested = []

    def runs(self, revision):
        self.requested.append(revision)
        return self.runs_by_revision.get(revision, [])

    def jobs(self, run_id):
        return self.jobs_by_run.get(run_id, [])

    def release(self, tag):
        return self.release_data

    def tag_commit(self, tag):
        return self.tag


def pull(branch="release/1.2.3-example", state="OPEN", **changes):
    data = {"number": 7, "url": "https://example.invalid/pull/7", "state": state, "isDraft": False,
            "headRefName": branch, "headRefOid": HEAD, "baseRefName": "main",
            "reviewDecision": "", "mergeStateStatus": "CLEAN",
            "mergeCommit": {"oid": MERGE} if state == "MERGED" else None}
    data.update(changes)
    return data


def green_before_merge():
    return FakeGitHub(
        runs={HEAD: [run(1, CI, "pull_request"), run(2, CANDIDATE, "workflow_dispatch")]},
        jobs={1: passed(gates.REQUIRED_CHECKS),
              2: passed(CANDIDATE_RUN)})


def states(result):
    return {gate.name: gate.state for gate in result}


class BeforeMerge(unittest.TestCase):
    def test_green_revision_leaves_only_the_merge(self):
        github = green_before_merge()
        result = gates.evaluate(github, pull())
        self.assertEqual(states(result), {
            "Pull request": "PASS", "Pull request checks": "PASS", "Candidate": "PASS",
            "Review": "PASS", "Branch and main": "PASS", "Merge": "TODO"})
        self.assertIn("merge commit", gates.next_action(result))
        # Every run comes from a query for the exact head revision.
        self.assertEqual(github.requested, [HEAD])

    def test_required_checks_are_the_eleven_rule_set_names(self):
        self.assertEqual(len(gates.REQUIRED_CHECKS), 11)
        self.assertEqual(len(set(gates.REQUIRED_CHECKS)), 11)
        self.assertEqual(len(gates.CANDIDATE_CHECKS), 7)
        self.assertEqual(len(set(CANDIDATE_RUN)), 10)

    def test_manual_run_of_ci_does_not_replace_the_pull_request_run(self):
        github = FakeGitHub(runs={HEAD: [run(1, CI, "workflow_dispatch")]},
                            jobs={1: passed(gates.REQUIRED_CHECKS)})
        gate = gates.pr_checks_gate(github, HEAD)
        self.assertEqual(gate.state, "WAIT")
        self.assertIn("No pull request run", gate.detail)

    def test_latest_pull_request_run_decides(self):
        github = FakeGitHub(
            runs={HEAD: [run(1, CI, "pull_request", created="2026-01-01T00:00:00Z"),
                         run(2, CI, "pull_request", created="2026-01-02T00:00:00Z")]},
            jobs={1: passed(gates.REQUIRED_CHECKS),
                  2: passed(gates.REQUIRED_CHECKS[:-1]) + [job(gates.RENDERER_CHECK, "failure")]})
        gate = gates.pr_checks_gate(github, HEAD)
        self.assertEqual(gate.state, "FAIL")
        self.assertIn("Compare renderer bytes on all six targets (failure)", gate.detail)

    def test_failed_cancelled_and_skipped_jobs_fail_the_gate(self):
        for conclusion in ("failure", "cancelled", "skipped", "timed_out"):
            with self.subTest(conclusion=conclusion):
                jobs = passed(gates.REQUIRED_CHECKS[1:]) + [job(gates.REQUIRED_CHECKS[0], conclusion)]
                github = FakeGitHub(runs={HEAD: [run(1, CI, "pull_request")]}, jobs={1: jobs})
                self.assertEqual(gates.pr_checks_gate(github, HEAD).state, "FAIL")

    def test_job_in_work_and_job_not_yet_listed_wait(self):
        jobs = passed(gates.REQUIRED_CHECKS[:9]) + [job(gates.REQUIRED_CHECKS[9], status="queued")]
        github = FakeGitHub(runs={HEAD: [run(1, CI, "pull_request", status="in_progress")]},
                            jobs={1: jobs})
        gate = gates.pr_checks_gate(github, HEAD)
        self.assertEqual(gate.state, "WAIT")
        self.assertIn("9 of 11", gate.detail)
        self.assertIn(gates.RENDERER_CHECK, gate.detail)

    def test_complete_run_with_a_missing_job_fails(self):
        github = FakeGitHub(runs={HEAD: [run(1, CI, "pull_request")]},
                            jobs={1: passed(gates.REQUIRED_CHECKS[:10])})
        self.assertEqual(gates.pr_checks_gate(github, HEAD).state, "FAIL")

    def test_missing_candidate_gives_the_start_command(self):
        github = green_before_merge()
        github.runs_by_revision[HEAD].pop()
        result = gates.evaluate(github, pull())
        self.assertEqual(states(result)["Candidate"], "TODO")
        self.assertEqual(gates.next_action(result),
                         "Start it: gh workflow run candidate.yml --ref release/1.2.3-example")

    def test_candidate_for_another_revision_does_not_count(self):
        github = green_before_merge()
        github.runs_by_revision = {HEAD: [run(1, CI, "pull_request")],
                                   "c" * 40: [run(2, CANDIDATE, "workflow_dispatch")]}
        self.assertEqual(states(gates.evaluate(github, pull()))["Candidate"], "TODO")

    def test_candidate_workflow_requires_its_verdict(self):
        github = green_before_merge()
        github.jobs_by_run[2] = passed(CANDIDATE_RUN[:-1]) + [
            job(gates.CANDIDATE_VERDICT, "failure")]
        gate = gates.evaluate(github, pull())[2]
        self.assertEqual((gate.name, gate.state), ("Candidate", "FAIL"))

    def test_both_windows_packaging_jobs_are_required(self):
        self.assertEqual(gates.WINDOWS_PACKAGE_CHECKS, (
            "Package Windows candidate (windows-x86_64)",
            "Package Windows candidate (windows-aarch64)"))
        for missing in gates.WINDOWS_PACKAGE_CHECKS:
            with self.subTest(missing=missing):
                github = green_before_merge()
                github.jobs_by_run[2] = [item for item in github.jobs_by_run[2]
                                         if item["name"] != missing]
                gate = gates.evaluate(github, pull())[2]
                self.assertEqual(gate.state, "FAIL")
                self.assertIn("9 of 10 jobs passed", gate.detail)
                self.assertIn(missing, gate.detail)

    def test_failed_packaging_gives_the_rerun_and_the_new_run_commands(self):
        github = green_before_merge()
        name = gates.WINDOWS_PACKAGE_CHECKS[1]
        github.jobs_by_run[2] = [job(item["name"], "failure") if item["name"] in (
            name, gates.CANDIDATE_VERDICT) else item for item in github.jobs_by_run[2]]
        result = gates.evaluate(github, pull())
        self.assertEqual(states(result)["Candidate"], "FAIL")
        action = gates.next_action(result)
        self.assertIn("gh run rerun 2 --failed", action)
        self.assertIn("gh workflow run candidate.yml --ref release/1.2.3-example", action)

    def test_packaging_in_work_waits(self):
        github = green_before_merge()
        github.runs_by_revision[HEAD][1]["status"] = "in_progress"
        github.jobs_by_run[2] = passed(gates.CANDIDATE_CHECKS[:6]) + [
            job(gates.WINDOWS_PACKAGE_CHECKS[0], status="in_progress")]
        gate = gates.evaluate(github, pull())[2]
        self.assertEqual(gate.state, "WAIT")
        self.assertIn("6 of 10 jobs passed", gate.detail)

    def test_one_failed_candidate_target_fails_the_gate(self):
        github = green_before_merge()
        github.jobs_by_run[2] = passed(CANDIDATE_RUN[1:]) + [
            job(gates.CANDIDATE_CHECKS[0], "failure")]
        self.assertEqual(states(gates.evaluate(github, pull()))["Candidate"], "FAIL")

    def test_earlier_layout_with_candidate_jobs_in_ci_is_read(self):
        github = FakeGitHub(
            runs={HEAD: [run(1, CI, "pull_request"), run(2, CI, "workflow_dispatch")]},
            jobs={1: passed(gates.REQUIRED_CHECKS),
                  2: passed(gates.REQUIRED_CHECKS + gates.CANDIDATE_CHECKS)})
        self.assertEqual(states(gates.evaluate(github, pull()))["Candidate"], "PASS")
        github.runs_by_revision[HEAD][1]["status"] = "in_progress"
        github.jobs_by_run[2] = passed(gates.REQUIRED_CHECKS[:4])
        self.assertEqual(states(gates.evaluate(github, pull()))["Candidate"], "WAIT")

    def test_chore_branch_has_no_candidate_gate(self):
        github = FakeGitHub(runs={HEAD: [run(1, CI, "pull_request")]},
                            jobs={1: passed(gates.REQUIRED_CHECKS)})
        result = gates.evaluate(github, pull(branch="chore/example"))
        self.assertNotIn("Candidate", states(result))

    def test_review_and_branch_state(self):
        result = gates.evaluate(green_before_merge(), pull(
            reviewDecision="CHANGES_REQUESTED", mergeStateStatus="BEHIND"))
        self.assertEqual(states(result)["Review"], "FAIL")
        self.assertEqual(states(result)["Branch and main"], "TODO")
        result = gates.evaluate(green_before_merge(), pull(isDraft=True))
        self.assertEqual(states(result)["Pull request"], "TODO")
        result = gates.evaluate(green_before_merge(), pull(baseRefName="other"))
        self.assertEqual(states(result)["Pull request"], "FAIL")


class AfterMerge(unittest.TestCase):
    def github(self, **changes):
        data = {
            "runs": {HEAD: [run(2, CANDIDATE, "workflow_dispatch")],
                     MERGE: [run(3, CI, "push", branch="main"),
                             run(4, RELEASE, "push", branch="v1.2.3")]},
            "jobs": {2: passed(CANDIDATE_RUN),
                     3: passed(gates.REQUIRED_CHECKS), 4: passed(gates.RELEASE_CHECKS)},
            "release": {"tag_name": "v1.2.3", "draft": False, "html_url": "u"},
            "tag": MERGE,
        }
        data.update(changes)
        return FakeGitHub(**data)

    def test_published_release_has_no_open_gate(self):
        result = gates.evaluate(self.github(), pull(state="MERGED"))
        self.assertTrue(all(gate.state == "PASS" for gate in result), states(result))
        self.assertEqual(gates.next_action(result), "None. All gates passed.")

    def test_tag_waits_for_green_main(self):
        github = self.github(release=None, tag=None)
        github.runs_by_revision[MERGE][0]["status"] = "in_progress"
        github.jobs_by_run[3] = passed(gates.REQUIRED_CHECKS[:5])
        result = gates.evaluate(github, pull(state="MERGED"))
        self.assertEqual(states(result)["Main after merge"], "WAIT")
        # The first open gate is main. The report does not offer the tag yet.
        self.assertTrue(gates.next_action(result).startswith("Wait for the run."))

    def test_draft_comes_before_the_tag(self):
        result = gates.evaluate(self.github(release=None, tag=None), pull(state="MERGED"))
        self.assertEqual(states(result)["Draft release"], "TODO")
        self.assertEqual(states(result)["Tag"], "TODO")
        self.assertIn("gh release create v1.2.3 --draft", gates.next_action(result))
        self.assertNotIn("Release workflow", states(result))

    def test_tag_on_another_commit_fails(self):
        result = gates.evaluate(self.github(tag="d" * 40), pull(state="MERGED"))
        self.assertEqual(states(result)["Tag"], "FAIL")

    def test_draft_release_is_not_published(self):
        github = self.github(release={"tag_name": "v1.2.3", "draft": True})
        result = gates.evaluate(github, pull(state="MERGED"))
        self.assertEqual(states(result)["Publication"], "TODO")

    def test_merge_without_a_green_candidate_is_reported(self):
        github = self.github()
        github.runs_by_revision[HEAD] = []
        result = gates.evaluate(github, pull(state="MERGED"))
        self.assertEqual(states(result)["Candidate"], "FAIL")
        self.assertIn("Do not create the tag", gates.next_action(result))

    def test_merged_chore_needs_only_green_main(self):
        result = gates.evaluate(self.github(), pull(branch="chore/example", state="MERGED"))
        self.assertEqual(states(result), {"Pull request": "PASS", "Main after merge": "PASS"})


class Helpers(unittest.TestCase):
    def test_version_of(self):
        self.assertEqual(gates.version_of("release/1.2.3-studio-setup"), "1.2.3")
        self.assertEqual(gates.version_of("Owner/release/2.0.0-x"), "2.0.0")
        self.assertIsNone(gates.version_of("chore/release-notes"))
        self.assertIsNone(gates.version_of("prerelease/1.2.3-x"))

    def test_workflow_file_ignores_folder_and_reference(self):
        self.assertEqual(gates.workflow_file({"path": ".github/workflows/ci.yml@refs/heads/x"}), "ci.yml")

    def test_wait_reads_again_until_no_gate_is_in_work(self):
        answers = [gates.Gate("g", "WAIT", ""), gates.Gate("g", "WAIT", ""), gates.Gate("g", "PASS", "")]
        slept = []
        result = gates.wait_for(lambda: answers.pop(0), 10, sleep=slept.append, clock=lambda: 0)
        self.assertEqual((result.state, slept), ("PASS", [60, 60]))

    def test_wait_stops_at_the_time_limit(self):
        now = [0]

        def sleep(seconds):
            now[0] += seconds

        reads = []

        def read():
            reads.append(1)
            return gates.Gate("g", "WAIT", "")

        result = gates.wait_for(read, 2, sleep=sleep, clock=lambda: now[0])
        self.assertEqual((result.state, len(reads)), ("WAIT", 3))

    def test_no_wait_reads_one_time(self):
        reads = []
        gates.wait_for(lambda: reads.append(1) or gates.Gate("g", "WAIT", ""), 0,
                       sleep=self.fail, clock=lambda: 0)
        self.assertEqual(len(reads), 1)


class RequirePullRequestChecks(unittest.TestCase):
    def call(self, github):
        output = StringIO()
        with patch.object(gates, "GitHub", return_value=github), redirect_stdout(output):
            status = gates.main(["--require-pr-checks", HEAD])
        return status, output.getvalue()

    def test_green_run_passes(self):
        status, text = self.call(FakeGitHub(runs={HEAD: [run(1, CI, "pull_request")]},
                                            jobs={1: passed(gates.REQUIRED_CHECKS)}))
        self.assertEqual(status, 0)
        self.assertIn("11 of 11 jobs passed", text)

    def test_missing_failed_and_unfinished_runs_do_not_pass(self):
        unfinished = FakeGitHub(runs={HEAD: [run(1, CI, "pull_request", status="in_progress")]},
                                jobs={1: passed(gates.REQUIRED_CHECKS[:3])})
        failed = FakeGitHub(runs={HEAD: [run(1, CI, "pull_request")]},
                            jobs={1: [job(name, "failure") for name in gates.REQUIRED_CHECKS]})
        for github in (FakeGitHub(), unfinished, failed):
            status, text = self.call(github)
            self.assertEqual(status, 1)
            self.assertIn("Next action:", text)

    def test_gh_error_is_a_failure(self):
        class Broken(FakeGitHub):
            def runs(self, revision):
                raise gates.GhError("HTTP 403")

        with patch.object(gates, "GitHub", return_value=Broken()), patch("sys.stderr", StringIO()):
            self.assertEqual(gates.main(["--require-pr-checks", HEAD]), 1)


if __name__ == "__main__":
    unittest.main()
