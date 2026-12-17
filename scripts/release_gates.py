"""Show the release gates of one pull request and the next action.

The report reads GitHub through the `gh` program. It changes nothing.

    python scripts/release_gates.py                 the branch in this folder
    python scripts/release_gates.py --pr 46
    python scripts/release_gates.py --wait-minutes 30

Exit status 0 means that no gate is open. Exit status 1 means that a gate
failed, is in work, or needs an action.

The candidate workflow uses `--require-pr-checks <revision>`. That mode
passes only when the pull request run of ci.yml is green for the revision.
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass
import json
import re
import subprocess
import sys
import time

TARGETS = (
    "linux-x86_64", "linux-aarch64", "windows-x86_64", "windows-aarch64",
    "macos-x86_64", "macos-aarch64",
)
RENDERER_CHECK = "Compare renderer bytes on all six targets"
# The names that the rule set of main requires. test_ci_workflows.py compares
# them with ci.yml.
REQUIRED_CHECKS = (
    "Repository hygiene", "Format and lint", "Reference interface",
    "Dependency licenses and advisories",
    *(f"Test ({target})" for target in TARGETS),
    RENDERER_CHECK,
)
CANDIDATE_CHECKS = (
    *(f"Candidate binary ({target})" for target in TARGETS),
    "Compare candidate renderer bytes on all six targets",
)
# Each Windows target has a packaging job. It uses the executables that the
# candidate job of the same run saved.
WINDOWS_PACKAGE_CHECKS = tuple(
    f"Package Windows candidate ({target})" for target in TARGETS if target.startswith("windows-"))
CANDIDATE_VERDICT = "Candidate verdict"
RELEASE_CHECKS = (
    *(f"Build ({target})" for target in TARGETS),
    "Compare release renderer bytes on all six targets",
    "Attach binaries to the release",
    *(f"Verify downloaded release ({target})" for target in TARGETS),
)

PASS, WAIT, TODO, FAIL = "PASS", "WAIT", "TODO", "FAIL"


class GhError(RuntimeError):
    """The `gh` program is missing or returned an error."""


@dataclass
class Gate:
    name: str
    state: str
    detail: str
    action: str = ""


def gh(*arguments: str) -> str:
    try:
        result = subprocess.run(
            ["gh", *arguments], capture_output=True, text=True, encoding="utf-8", check=False,
        )
    except OSError as error:
        raise GhError(f"Cannot start gh: {error}") from error
    if result.returncode != 0:
        raise GhError(result.stderr.strip() or f"gh {' '.join(arguments)} failed")
    return result.stdout


class GitHub:
    """Read access to one repository. Tests replace this class."""

    def __init__(self, repo: str | None):
        # gh replaces {owner}/{repo} with the repository of the current folder.
        self.repo = repo
        self.base = f"repos/{repo}" if repo else "repos/{owner}/{repo}"

    def api(self, path: str, missing=None):
        try:
            return json.loads(gh("api", f"{self.base}/{path}"))
        except GhError as error:
            if missing is not None and re.search(r"HTTP (404|422)", str(error)):
                return missing
            raise

    def pull_request(self, selector: str | None) -> dict:
        fields = ("number,url,state,isDraft,headRefName,headRefOid,baseRefName,"
                  "reviewDecision,mergeStateStatus,mergeCommit")
        arguments = ["pr", "view", *([selector] if selector else []), "--json", fields]
        if self.repo:
            arguments += ["--repo", self.repo]
        return json.loads(gh(*arguments))

    def runs(self, revision: str) -> list[dict]:
        return self.api(f"actions/runs?head_sha={revision}&per_page=100")["workflow_runs"]

    def jobs(self, run_id: int) -> list[dict]:
        return self.api(f"actions/runs/{run_id}/jobs?filter=latest&per_page=100")["jobs"]

    def release(self, tag: str) -> dict | None:
        # A draft has no tag URL. Only the list shows it.
        for release in self.api("releases?per_page=30"):
            if release.get("tag_name") == tag:
                return release
        return None

    def tag_commit(self, tag: str) -> str | None:
        return self.api(f"commits/{tag}", missing={}).get("sha")


def version_of(branch: str) -> str | None:
    """Return X.Y.Z for release/X.Y.Z-<description>, with or without a prefix."""
    match = re.search(r"(?:^|/)release/(\d+\.\d+\.\d+)-", branch)
    return match[1] if match else None


def workflow_file(run: dict) -> str:
    return (run.get("path") or "").split("@")[0].rsplit("/", 1)[-1]


def latest_run(runs: list[dict], files: tuple[str, ...], event: str | tuple[str, ...]) -> dict | None:
    events = (event,) if isinstance(event, str) else event
    matches = [run for run in runs if workflow_file(run) in files and run.get("event") in events]
    return max(matches, key=lambda run: (run.get("created_at") or "", run.get("id") or 0), default=None)


def summarize(jobs: list[dict], required: tuple[str, ...], run_done: bool):
    """Sort the required job names into passed, in work and failed."""
    by_name = {job["name"]: job for job in jobs}
    passed, working, failed = [], [], []
    for name in required:
        job = by_name.get(name)
        if job is None:
            # GitHub lists a job only after the jobs it needs are complete.
            (failed if run_done else working).append(name)
        elif job.get("status") != "completed":
            working.append(name)
        elif job.get("conclusion") == "success":
            passed.append(name)
        else:
            failed.append(f"{name} ({job.get('conclusion')})")
    return passed, working, failed


def checks_gate(name: str, run: dict | None, jobs: list[dict], required: tuple[str, ...],
                absent: Gate, failed_action: str | None = None) -> Gate:
    if run is None:
        return absent
    url = run.get("html_url", "")
    passed, working, failed = summarize(jobs, required, run.get("status") == "completed")
    count = f"{len(passed)} of {len(required)} jobs passed."
    if failed:
        return Gate(name, FAIL, f"{count} Failed: {', '.join(failed)}. {url}",
                    failed_action or "Read the failed job. Run it again one time, or correct "
                    "the defect.")
    if working:
        return Gate(name, WAIT, f"{count} In work: {', '.join(working)}. {url}",
                    f"Wait for the run. {url}")
    return Gate(name, PASS, f"{count} {url}")


def pr_checks_gate(github: GitHub, revision: str, runs: list[dict] | None = None) -> Gate:
    runs = github.runs(revision) if runs is None else runs
    run = latest_run(runs, ("ci.yml",), "pull_request")
    absent = Gate("Pull request checks", WAIT,
                  f"No pull request run of ci.yml exists for {revision[:7]}.",
                  "Open the pull request, or push the revision to its branch.")
    return checks_gate("Pull request checks", run, github.jobs(run["id"]) if run else [],
                       REQUIRED_CHECKS, absent)


def candidate_gate(github: GitHub, revision: str, runs: list[dict], branch: str) -> Gate:
    # Before candidate.yml, the manual run of ci.yml held the candidate jobs.
    # candidate.yml starts on a push to the version branch or by hand.
    run = latest_run(runs, ("candidate.yml",), ("push", "workflow_dispatch")) \
        or latest_run(runs, ("ci.yml",), "workflow_dispatch")
    absent = Gate("Candidate", TODO, f"No candidate run exists for {revision[:7]}.",
                  f"Start it: gh workflow run candidate.yml --ref {branch}")
    required, action = CANDIDATE_CHECKS, None
    if run is not None and workflow_file(run) == "candidate.yml":
        required += WINDOWS_PACKAGE_CHECKS + (CANDIDATE_VERDICT,)
        # A run that starts again keeps each passed job and the saved Windows
        # executables. Only a new commit needs a new run.
        action = (f"Read each failed job. If the revision is correct, run only the failed jobs "
                  f"again one time: gh run rerun {run['id']} --failed . If the code needs a "
                  f"change, push the commit and start a new run: "
                  f"gh workflow run candidate.yml --ref {branch}")
    return checks_gate("Candidate", run, github.jobs(run["id"]) if run else [], required, absent,
                       action)


def evaluate(github: GitHub, pull: dict) -> list[Gate]:
    """Return the gates in the order of the release procedure."""
    branch, revision = pull["headRefName"], pull["headRefOid"]
    version = version_of(branch)
    merged = pull["state"] == "MERGED"
    gates = []

    if merged:
        gates.append(Gate("Pull request", PASS, f"Merged. {pull['url']}"))
    elif pull["state"] != "OPEN":
        gates.append(Gate("Pull request", FAIL, f"State {pull['state']}. {pull['url']}",
                          "Open a new pull request."))
    elif pull.get("baseRefName") != "main":
        gates.append(Gate("Pull request", FAIL, f"The base is {pull.get('baseRefName')}.",
                          "Change the base of the pull request to main."))
    elif pull.get("isDraft"):
        gates.append(Gate("Pull request", TODO, f"Draft. {pull['url']}",
                          "Mark the pull request as ready for review."))
    else:
        gates.append(Gate("Pull request", PASS, f"Open, targets main. {pull['url']}"))

    runs = github.runs(revision)
    if not merged:
        gates.append(pr_checks_gate(github, revision, runs))
    if version and not merged:
        gates.append(candidate_gate(github, revision, runs, branch))
    elif version:
        # The candidate gate applied before the merge. Show its last result.
        gate = candidate_gate(github, revision, runs, branch)
        gates.append(gate if gate.state == PASS else Gate(
            "Candidate", FAIL, f"Merged with an open candidate gate. {gate.detail}",
            "Tell the maintainer. Do not create the tag."))

    if not merged:
        review = pull.get("reviewDecision") or ""
        if review == "CHANGES_REQUESTED":
            gates.append(Gate("Review", FAIL, "A reviewer requested changes.",
                              "Make the requested changes."))
        elif review == "REVIEW_REQUIRED":
            gates.append(Gate("Review", TODO, "A review is required.", "Ask for the review."))
        else:
            gates.append(Gate("Review", PASS, "Approved." if review == "APPROVED"
                              else "No review decision blocks the merge."))
        state = pull.get("mergeStateStatus") or "UNKNOWN"
        if state == "BEHIND":
            gates.append(Gate("Branch and main", TODO, "The branch does not contain main.",
                              "Merge origin/main into the branch. All checks run again."))
        elif state == "DIRTY":
            gates.append(Gate("Branch and main", FAIL, "The branch conflicts with main.",
                              "Merge origin/main into the branch and resolve the conflicts."))
        else:
            gates.append(Gate("Branch and main", PASS,
                              f"No conflict, and the branch contains main. Merge state {state}."))
        gates.append(Gate("Merge", TODO, "Not merged.",
                          "Merge with a merge commit. Then run this report again."))
        return gates

    commit = (pull.get("mergeCommit") or {}).get("oid") or ""
    main_runs = github.runs(commit) if commit else []
    run = latest_run(main_runs, ("ci.yml",), "push")
    gates.append(checks_gate(
        "Main after merge", run, github.jobs(run["id"]) if run else [], REQUIRED_CHECKS,
        Gate("Main after merge", WAIT, f"No run of ci.yml on main exists for {commit[:7]}.",
             "Wait for the run on main.")))
    if not version:
        return gates

    tag = f"v{version}"
    release = github.release(tag)
    if release is None:
        gates.append(Gate("Draft release", TODO, f"No release exists for {tag}.",
                          f"Create the draft before the tag: gh release create {tag} --draft "
                          f"--title {tag} --target {commit} --notes-file <file>"))
    else:
        gates.append(Gate("Draft release", PASS, f"The release for {tag} exists."))
    tagged = github.tag_commit(tag)
    if tagged is None:
        gates.append(Gate("Tag", TODO, f"The tag {tag} does not exist.",
                          f"Create the annotated tag on the merge commit, then push it: "
                          f"git tag -a {tag} {commit} -m {tag} && git push origin {tag}"))
    elif tagged != commit:
        gates.append(Gate("Tag", FAIL, f"{tag} is {tagged[:7]}. The merge commit is {commit[:7]}.",
                          "Tell the maintainer. Do not publish."))
    else:
        gates.append(Gate("Tag", PASS, f"{tag} is the merge commit {commit[:7]}."))
    if tagged:
        tag_runs = [run for run in github.runs(tagged) if run.get("head_branch") == tag]
        run = latest_run(tag_runs, ("release.yml",), "push") \
            or latest_run(tag_runs, ("release.yml",), "workflow_dispatch")
        gates.append(checks_gate(
            "Release workflow", run, github.jobs(run["id"]) if run else [], RELEASE_CHECKS,
            Gate("Release workflow", WAIT, f"No run of release.yml exists for {tag}.",
                 "Wait for the Release workflow.")))
    if release is not None and not release.get("draft"):
        gates.append(Gate("Publication", PASS, f"Published. {release.get('html_url', '')}"))
    else:
        gates.append(Gate("Publication", TODO, "Not published.",
                          "Verify the assets and the checksums. Download one archive and "
                          "run it. Then publish as the latest release."))
    return gates


def next_action(gates: list[Gate]) -> str:
    """Give the action of the first gate that does not pass."""
    for gate in gates:
        if gate.state != PASS:
            return gate.action
    return "None. All gates passed."


def render(title: str, gates: list[Gate]) -> str:
    width = max(len(gate.name) for gate in gates)
    lines = [title, ""]
    lines += [f"{gate.state}  {gate.name.ljust(width)}  {gate.detail}" for gate in gates]
    lines += ["", f"Next action: {next_action(gates)}"]
    return "\n".join(lines)


def wait_for(read, minutes: float, sleep=time.sleep, clock=time.monotonic):
    """Read again each minute while a gate is in work and time remains."""
    deadline = clock() + minutes * 60
    while True:
        result = read()
        gates = result if isinstance(result, list) else [result]
        if not any(gate.state == WAIT for gate in gates) or clock() >= deadline:
            return result
        sleep(60)


def main(arguments: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--pr", help="pull request number, URL or branch")
    parser.add_argument("--repo", help="owner/name; the default is the current repository")
    parser.add_argument("--wait-minutes", type=float, default=0,
                        help="read again each minute while a gate is in work")
    parser.add_argument("--require-pr-checks", metavar="REVISION",
                        help="pass only when the pull request checks of this revision passed")
    args = parser.parse_args(arguments)
    github = GitHub(args.repo)
    try:
        if args.require_pr_checks:
            gate = wait_for(lambda: pr_checks_gate(github, args.require_pr_checks),
                            args.wait_minutes)
            print(f"{gate.state}  {gate.name}  {gate.detail}")
            if gate.state != PASS:
                print(f"Next action: {gate.action}")
            return 0 if gate.state == PASS else 1
        pull = github.pull_request(args.pr)
        gates = wait_for(lambda: evaluate(github, github.pull_request(args.pr)), args.wait_minutes)
    except GhError as error:
        print(f"FAIL: {error}", file=sys.stderr)
        return 1
    print(render(f"Release gates for {pull['headRefName']} at {pull['headRefOid'][:7]} "
                 f"(pull request {pull['number']})", gates))
    return 0 if all(gate.state == PASS for gate in gates) else 1


if __name__ == "__main__":
    raise SystemExit(main())
