# Plan 010: Capture the migration baseline

> Execute in the existing migration worktree, preserving every pre-existing change. Planned at `e8bff3c` plus an **uncommitted** migration on 2026-12-03. Record `git status --short` and `git diff --binary` before work; a commit-only drift check cannot capture this baseline. Compare the live files against the excerpts below and stop if concurrent changes make ownership unclear. Do not commit or push.

## Status

P1 · S · LOW risk · Migration · Depends on none · DONE

## Why and current state

The branch has a large uncommitted Next 16/React 19 migration. `package.json` specifies Next 16.5, React 19.3, Sanity 6.27, Panda 1.12 and Node >=22.12. `npm run build` invokes webpack and previously failed on Studio remote fonts and React exports. `npm audit` reported 9 high and 15 moderate findings. These results may drift. README still describes Next 14; the repo has no test script. Existing plan 003 predates the migration.

## Scope and steps

Scope: record evidence outside tracked source (for example a temporary directory), and update this plan's status in `plans/README.md`. Do not modify application files, credentials, CMS content, deployments, or other people's work. Never print environment values.

1. Save `git status --short`, `git diff --stat`, and a private binary diff including untracked-file inventory. Record `node -v`, `npm -v`, and `npm ls --depth=0`; use Node >=22.12. Confirm the snapshot is complete before running install.
2. In an isolated copy containing the uncommitted changes, run `npm ci`, `npx tsc --noEmit --incremental false`, `npm run lint`, `npm run build`, and `npm audit --json`. Save full logs privately; record exit codes, exact errors, audit totals and dependency paths without secrets. Expect build or audit may fail: those failures are the baseline, not a reason to suppress checks.
3. Confirm whether `prepare` changes tracked `styled-system` output after a clean install. Record this as a reproducibility issue for plan 014. Record public CMS/network prerequisites without exposing values.

**Done:** reproducible snapshot and command outcomes available to executor; update index. **Stop:** uncommitted changes cannot be preserved, or install modifies data outside the isolated copy. Future plans must compare their live working tree with this snapshot as well as `git diff e8bff3c..HEAD`.

## Execution outcome (2026-12-03)

Captured the original dirty checkout into isolated worktree `/tmp/sam-keogh-migration-execution` on `codex/migration-plan-execution`; private binary/status snapshots and full command logs are under `/tmp/sam-keogh-migration-baseline.vE6cjk/`. Node 26.3.1 and npm 11.19.1 were used. `npm ci`, typecheck, lint, and build passed; lint reported one existing unused-disable warning. The build generated 28 pages. Audit baseline: 9 high, 15 moderate, 0 critical. `prepare` generated Panda output identical to the captured tree. The original working checkout was left intact.
