# Contributing to Assemblash

Thank you for your interest. Assemblash is a local-first, headless visual
document engine for humans and AI agents. This document explains what the
project wants from contributions and how you propose one.

Please also read the [Code of Conduct](CODE_OF_CONDUCT.md).

## Project status

This branch contains version **1.17.10**. Released binaries support six targets.
See [README.md](README.md) for implemented features.
See [PRD.md](PRD.md) for the product requirements.

`1.0.0` makes the document schema (`schemaVersion` 1) and the operation API
stable. A change that breaks either is a MAJOR release and ships a migration.
So a pull request that changes the shape of an existing operation, or of a
document field, must say so and must give arguments for it. It must not add the
change quietly. Additive fields with defaults are the usual way to extend both.

## The one question to ask first

> Does this belong in the generic engine, or in a downstream adapter?

Assemblash stays deliberately small (PRD §4, "Non-goals"). Product-specific
behavior, brand rules, templates, and private workflows belong in adapters or
downstream applications. They do not belong in the core.

## What contributions should prioritize

- small, composable features;
- stable document semantics;
- tests for every document operation;
- reproducible exports;
- explicit security boundaries;
- provider-neutral integrations;
- documentation and examples.

## Ground rules that come from the PRD

These are not style preferences — they are product requirements:

- **One operation layer** (PRD §7.2). The UI, CLI, API, and MCP server must call
  the same validated operations. Do not add a second implementation of document
  logic in an adapter or in the MCP server.
- **Determinism is a feature** (PRD §7.5). If an operation can be deterministic,
  it must be. Provider-dependent operations must record provider, parameters,
  and seed.
- **AI stays optional** (PRD FR-15). The core must never require an AI provider,
  a cloud account, or network access.
- **Protected content is respected** (PRD §10.2). Normal operations and AI
  adapters must not mutate `locked`, `protected`, and `readOnly` layers.
- **No private content in this repository** (PRD §7.6, R5). Never commit brand
  kits, customer assets, credentials, or downstream business logic. Use neutral
  fixtures and example assets.
- **Every mutation is reversible** (PRD FR-8). This includes MCP-triggered
  writes.

## Proposing a change

1. **Open an issue first** for anything beyond a typo or a docs fix. This
   applies especially to schema changes, new layer types, new MCP tools, and
   new dependencies.
2. **Discuss scope.** Say explicitly if the change belongs in the core or in an
   adapter. Say which PRD requirement it serves.
3. **Keep pull requests small and single-purpose.** A PR that changes the
   document schema and adds a renderer feature and adds an MCP tool is three
   PRs. A release pull request is the exception: it holds one whole version,
   including its documentation and version bump.

## Changes that need extra scrutiny

Expect a slower review, and please open an issue before you write code:

- **Document schema changes.** These affect persistence, migration, every
  renderer, and every downstream consumer. Include the schema version bump and
  the migration path.
- **New dependencies.** Record the license before you propose it (PRD R8). We
  do not accept a dependency because its demo looks good. License terms,
  serialization behavior, export reliability, testability, and agent access
  matter more (PRD §14).
- **New MCP tools.** Read-only tools come before mutating tools. Mutating tools
  need dry-run, expected-version checks, protected-layer checks, and an undo
  transaction ID (PRD FR-13).
- **Anything that touches the filesystem boundary.** MCP tools must stay inside
  the configured project root (PRD §10.1).

## Testing expectations

Tests must run without a live cloud provider or paid API (PRD NFR-5).

We expect coverage for: document validation, layer and group operations,
transforms, ordering, protected-layer behavior, serialization and migration,
operation history, rendering, export, and MCP tool schemas (PRD §17).

The end-to-end smoke test must create a document, add text and image layers,
save it, reload it, request a preview, apply one MCP mutation, undo it, and
export a PNG. **No release may be described as working until that smoke test
has run successfully on both Windows and Linux.**

## Documentation expectations

Every public operation, document field, MCP tool, and extension point needs
documentation and an example (PRD NFR-7).

Do not document a capability as supported until it is implemented and verified.
The README's claims follow the same rule.

## Versioning

Releases follow [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).
A breaking schema or API change is a MAJOR release. A large new feature is a
MINOR release. Incremental implementations, issue updates, improvements, and
defect fixes increment PATCH (`1.16.1`, `1.16.2`, `1.16.3`, and so on).
The document `schemaVersion` is an independent integer: a schema change always
increments it and must ship with a migration path. This rule applies
regardless of the release version. If your change touches the document schema,
say so in the PR and include the migration. See PRD §16.1 for the full policy.

## How a version is released

One version is in work at one time. Each version uses one branch and one pull
request. The tag comes after the merge.

1. **Branch.** Create `release/X.Y.Z-<description>` from `origin/main`. Do not start from a
   local `main` that differs from `origin/main`.
2. **Build.** Add one plan step for each commit group. Each commit builds, and
   its tests pass.
3. **Review.** Run the format check, the lint check, the dependency check, and
   the test suite. `python scripts/dev_check.py --full` runs them. Read the
   full diff.
4. **Version and documentation.** Bump every version string and update the
   release documentation in the same commit:
   - the version in `Cargo.toml` and all workspace dependency pins,
     `Cargo.lock`, `ui/package.json` and `ui/package-lock.json`;
   - the version asserts in `.github/workflows/candidate.yml` and in
     `scripts/resize_browser.mjs`;
   - the `[Unreleased]` items of `CHANGELOG.md`, moved into a new version
     section;
   - every current-release claim in `README.md`, `AGENTS.md`,
     `CONTRIBUTING.md`, `PRD.md`, `SECURITY.md`, `skills/assemblash/SKILL.md`,
     and `.github/ISSUE_TEMPLATE/bug_report.yml`.

   Then search the tree for the previous version string and change every
   current claim. Do not change historical entries.
5. **Pull request.** Open one pull request to `main`. The pull request holds the
   whole version: code, tests, documentation, and the version bump.
6. **CI.** The full six-target matrix must pass on the head revision of the
   pull request. One re-run of a failed job is permitted. A second failure is a
   defect.
7. **Candidate.** Each push to the version branch starts the candidate
   workflow. To start it by hand, run
   `gh workflow run candidate.yml --ref release/X.Y.Z-<description>`. The six
   candidate jobs, the two Windows packaging jobs, the candidate renderer
   comparison and the candidate verdict must pass on the same head revision. A
   new commit needs a new candidate run.
8. **Merge.** Merge with a merge commit. Confirm that `main` is green on the
   merge commit.
9. **Draft.** Create the draft release for `vX.Y.Z` before you push the tag.
   The Release workflow attaches the assets to an existing release.
10. **Tag.** Create an annotated tag `vX.Y.Z` on the merge commit, then push the
    tag. The Release workflow builds the six targets and attaches the assets.
11. **Publish.** Verify the assets and the checksums. Download one archive and
    run it. Then publish as the latest release.

The release title is the bare tag, for example `v1.15.1`. Builds before 1.15.1
read the version from the title.

The [Homebrew formula](packaging/homebrew/assemblash.rb) needs the hashes of the published archives.
Update its version, URLs and checksums in one short pull request after publication.

### How to release without avoidable waits

The three workflows are in `.github/workflows/`:

- `ci.yml` runs for each pull request and for each commit on `main`. The rule
  set of `main` requires its 11 checks.
- `candidate.yml` builds and tests the release-profile binary on the six
  targets. Each push to a version branch starts it. It does not run
  the jobs of `ci.yml` again. Each Windows candidate job saves the two
  executables that it tested. A separate job for each Windows target makes the
  installer, the ZIP and the update files from the saved executables. The last
  job, the candidate verdict, passes only when all these jobs passed and the
  pull request checks of the same revision are green.
- `release.yml` runs for a tag.

Use this routine:

1. Run `python scripts/dev_check.py --doctor` one time on each machine. It
   compares the local tools with the versions that CI uses. Correct each
   `FAIL` line.
2. Run `python scripts/dev_check.py` before each push. It runs only the checks
   that the changed files need. Add `--plan` to see the checks and run nothing.
   Add `--full` to run all checks.
3. Open the pull request when the first commit group passes the local checks.
   The push starts the candidate workflow. Do not wait for the pull request
   checks. The candidate jobs start immediately.
4. Read all failed steps of a run before you make a correction. The check steps
   of one job do not stop at the first failure. Correct all failures in one
   commit.
5. Push the correction. The push cancels the earlier pull request run and
   the earlier candidate run. It starts both workflows again.
6. Run `python scripts/release_gates.py` to see each gate and the next action.
   Add `--wait-minutes 30` to wait while a run is in work. The report reads
   GitHub and changes nothing.
7. Merge only when the report shows the merge as the only open gate.
8. Run the report again after the merge. It shows `main`, the draft, the tag,
   the Release workflow and the publication.

#### Run the failed jobs again, or start a new run

Use the same run when the revision is correct. A runner failure, a network
failure and a failed download are examples.

1. Run `gh run rerun <run-id> --failed`. The report from
   `python scripts/release_gates.py` shows the command with the run number.
2. Only the failed jobs and the jobs that need them run again. Each passed job
   keeps its result.
3. A Windows packaging job that runs again downloads the executables that the
   candidate job saved in the same run. It does not compile.
4. One re-run of a failed job is permitted. A second failure is a defect.

Start a new run when a file must change. A change to the program, to a script,
to a packaging file or to a workflow is a new commit.

1. Push the commit. The pull request checks and the candidate workflow run
   again.
2. All candidate jobs compile and test the new revision. The saved executables
   of an earlier run are not used.

The packaging job accepts the saved executables only for the run and the
revision that made them. It compares the revision, the run, the target, the
version, the sizes and the SHA-256 digests. It also checks the processor type
and the Windows subsystem of each executable. After packaging, it compares the
digests in `SHA256SUMS` with the saved executables.

Obey these limits:

- GitHub starts `candidate.yml` by hand only when the file is on `main`. A
  push starts it also when the file is only on the version branch.
- Watch each run that you start until it completes: the pull request run, the
  candidate run and the Release run. Use `gh run watch <run-id> --exit-status`.
  A watch of the pull request does not show the candidate run or the Release
  run.
- The time limit of a job can include the time that the job waits for a
  runner. Each step has its own limit. Each job limit adds 120 minutes for the
  queue. If a job stops with no steps and no runner, run only that job again.
- The rule set of `main` requires an up-to-date branch. Merge other pull
  requests before the last candidate run. A later merge on `main` makes a new
  head revision necessary, and all checks run again.
- The rule set of `main` does not require the candidate checks. Use the report
  to confirm them before the merge.
- Do not start `ci.yml` by hand on a branch that has a pull request. The second
  run reports the same check names for the same revision.
- If the candidate verdict stops before the pull request run is complete, run
  only the failed job again: `gh run rerun <run-id> --failed`.
- The first candidate run of a version branch has no compiler cache.
- A candidate job that failed compiles again when it runs again. Only the
  Windows packaging jobs continue from saved files.
- GitHub keeps the saved executables for the artifact retention time of the
  repository. Run the failed jobs again before that time ends.
- The local checks run on one machine. Only CI tests the six targets.

### Windows release checks

Use the [Windows build guide](packaging/windows/README.md) to test Setup and the portable ZIP.
Review the publisher identity and signing method before release.
Check the final hashes after signing. The candidate workflow builds unsigned test packages.

Do not tag a commit that is not green. Do not describe a release as working
until its smoke checks ran.

## Branch names

Use one form for work that ships:

```text
release/X.Y.Z-<description>
```

- Put the version that will ship the work in the name. A large new feature
  ships in a MINOR version: `release/1.14.0-page-sets`. Incremental
  implementations, issue updates, improvements, and defect fixes ship in PATCH
  versions (`1.16.1`, `1.16.2`, `1.16.3`, and so on):
  `release/1.16.1-zoom-performance`.
- Use lowercase letters, digits, and hyphens.
- Open one `release/` branch for each version at a time. That branch is the one
  that gets the tag.
- Delete the branch after its tag exists.
- Never start a branch with a tool or agent name.
- Use `chore/<description>` for repository work that ships with no version.
- Use `spike/<description>` for an experiment. Never merge a spike branch.

## Commit and PR conventions

- Write commit messages in the imperative mood: "add group transform
  validation", not "added" or "adds".
- Reference the issue and the relevant PRD requirement where one applies
  (for example, `FR-7`, `NFR-3`).
- Note explicitly in the PR description if the change alters the document
  schema, the public API surface, or MCP tool behavior.

## Licensing of contributions

Assemblash is licensed under the [Apache License 2.0](LICENSE). When you submit
a contribution, you agree that it is licensed under the same terms (Apache-2.0
§5). Do not submit code that you do not have the right to license this way.

## Security issues

Do not open a public issue for a vulnerability. Follow
[SECURITY.md](SECURITY.md).
