# CI Gates

CI gates and their configuration from *The New Engineering Ladder*, Appendix A. The workflows here are samples and don't run from this folder. Copy one into your repository's `.github/workflows/` folder to use it.

| File | From the book |
|---|---|
| [`dependency-cruiser.cjs`](dependency-cruiser.cjs), [`eslint.config.js`](eslint.config.js), [`CODEOWNERS.example`](CODEOWNERS.example) | A.6 Dependency Boundaries, ESLint `fetch` Ban, and CODEOWNERS (Staff Engineers, Chapter 6) |
| [`security-diff-check.sh`](security-diff-check.sh) | A.9 Starter Secret and Risky-Pattern Scanner (AppSec, Chapter 10) |
| [`pr-guardrails.yml`](pr-guardrails.yml) | A.10 Pull Request Size and High-Blast-Radius Workflow (Staff and Platform Engineers, Chapter 6) |
| [`bounded-verification.yml`](bounded-verification.yml) | A.11 Bounded CI Verification Workflow (Platform and SRE, Chapter 11) |
| [`stryker.config.json`](stryker.config.json), [`mutation-gate.yml`](mutation-gate.yml) | A.12 Mutation Gate for High-Risk Code (SDETs, Chapter 9) |

## A.6 Dependency Boundaries, ESLint `fetch` Ban, and CODEOWNERS (Staff Engineers)

dependency-cruiser blocks deep imports between packages and imports of raw HTTP libraries and Node's network modules. It parses `.ts` files with the repository's TypeScript, so pin a version that it and typescript-eslint both support. On an unsupported version it cruises 0 modules and passes. Fail CI when that count is 0.

The configuration is [`dependency-cruiser.cjs`](dependency-cruiser.cjs). Save it as `.dependency-cruiser.cjs` at the root of your repository.

dependency-cruiser checks imports, so it can't see the global `fetch`. ESLint covers that case:

The configuration is [`eslint.config.js`](eslint.config.js).

Record today's violations as a baseline in every repository and block only new ones, since A.11 runs with `--ignore-known` and fails when the file is missing (a new repository commits `[]`): `pnpm exec depcruise packages --output-type baseline --output-to .dependency-cruiser-known-violations.json`, then run the gate with `--ignore-known`. For ESLint, `eslint --suppress-all` writes the current violations to `eslint-suppressions.json`. Pair the workflow in A.10 with CODEOWNERS and the branch-protection setting "Require review from Code Owners":

The file is [`CODEOWNERS.example`](CODEOWNERS.example). Save it as `.github/CODEOWNERS` in your repository.

## A.9 Starter Secret and Risky-Pattern Scanner (AppSec)

Test the script on your CI runner with a branch that deliberately has fake keys. Chapter 10, section 4, lists what it misses, and a match means the key is already on GitHub and must be revoked.

The script is [`security-diff-check.sh`](security-diff-check.sh).

## A.10 Pull Request Size and High-Blast-Radius Workflow (Staff and Platform Engineers)

The workflow is [`pr-guardrails.yml`](pr-guardrails.yml).

Exclude lockfiles and snapshots from the count with pathspecs on the `--numstat` line. The size step honors `approved-large-refactor` only when a login in `.github/large-refactor-approvers.txt` on the base branch applied it, and any later push or label change automatically re-runs the check (Chapter 6).

## A.11 Bounded CI Verification Workflow (Platform and SRE)

The workflow is [`bounded-verification.yml`](bounded-verification.yml).

Files outside any package, such as the lockfile or a root `tsconfig`, don't select any package, so a dependency bump can pass while barely being tested. Also run the full suite nightly and on pushes to `main`, plus on pull requests that touch root files (Chapter 11).

## A.12 Mutation Gate for High-Risk Code (SDETs)

The Stryker configuration (`stryker.config.json`) scopes mutation testing strictly to billing and authorization code. It needs `@stryker-mutator/vitest-runner` installed. Schedule a weekly `stryker run --force` as well, because incremental mode doesn't see dependency bumps (Chapter 9):

The configuration is [`stryker.config.json`](stryker.config.json).

The workflow is [`mutation-gate.yml`](mutation-gate.yml).

Because of its `paths` filter, this workflow can't be a required check as written. A pull request it skips leaves the check pending indefinitely, which blocks the merge. To require it, run the workflow on every pull request and list changed paths with `git diff --name-only` in a first job. Then gate the mutation job with `if:` on its output and require both jobs (Chapter 9).
