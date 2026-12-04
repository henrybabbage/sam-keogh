# Plan 013: Resolve high-severity dependency findings

> Planned at `e8bff3c` plus uncommitted migration, 2026-12-03. Compare package manifests and lockfile against plan 010 snapshot and `git diff --stat e8bff3c..HEAD -- package.json package-lock.json`. Preserve other migration changes. Never use force or legacy peer resolution, and do not publish or deploy.

## Status

P1 · M · MED risk · Security · Depends on 010; coordinate package versions with 011 · BLOCKED

## Current state

The recorded audit reported 9 high and 15 moderate findings, mostly propagated through Sanity CLI. The vulnerable leaves included `js-yaml`, `smol-toml`, `tar`, and `ws`; npm proposed downgrading Sanity to 5.14.1. Counts and available releases change. Sanity 6 and Next-Sanity 13 are installed with Next 16/React 19. Reachability and compatible fixes have not been established.

## Scope and steps

In scope: package manifests and lockfile, minimal compatibility changes strictly required by dependency fixes. Out of scope: unrelated feature changes, blind `npm audit fix --force`, production data and deployment.

1. Run `npm audit --json` and `npm explain` for each affected leaf; record advisory, installed version, parent, production/build/CLI reachability and available fixed versions. Never paste credentials or full environment output into reports.
2. Prefer supported upstream patch/minor updates and compatible Sanity ecosystem versions. For each unresolved leaf evaluate a scoped override only after checking parent version ranges and API compatibility. Do not force a major transitive override just to reduce a count. Run `npm install` and `npm ls --all`; both should exit 0 without peer overrides.
3. Run `npm ci`, `npx tsc --noEmit --incremental false`, `npm run lint`, and `npm run build`; all exit 0. Run `npm audit --json` again and compare high/critical totals with baseline. Verify Studio and CLI startup after any Sanity dependency change.

**Done:** zero high/critical findings where compatible fixes exist; otherwise list each remaining advisory, affected path, reachability, attempted fixes and upstream blocker explicitly. Moderate findings are documented. **Stop:** the only apparent fix requires an unsupported peer/major override or changes Studio behavior without a verification path. Re-run the audit before release because advisories change.

## Execution outcome (2026-12-03)

Three compatible same-major updates were applied in the isolated execution worktree: `js-yaml` 3.13.1 → 3.15.2 and `smol-toml` 1.5.2 → 1.9.1 under `@vercel/frameworks`, plus `ws` 8.21.3 → 8.23.1 under `@module-federation/dts-plugin`. Install, full dependency-tree validation, clean install, typecheck, lint, build and Sanity CLI startup passed. The audit moved from 9 high / 15 moderate to 3 high / 15 moderate / 0 critical.

The remaining high findings are the `tar` advisory set, propagated as `tar` → `skills@1.10.0` → `@sanity/cli` → `sanity@6.27.0`. `skills@1.10.0` requires `tar ^7.5.22`; patched `tar` is 8.0.2+, so overriding it crosses an unsupported major. `npm audit fix --dry-run` offered only a Sanity 5.14.1 downgrade. `npm audit --omit=dev` reports the same 3 high package findings; these are in the Sanity CLI/archive extraction path, and reachability from public website requests was not established. No major override was applied. Fifteen moderate findings remain in Sanity CLI/tooling and `minimatch`.

The remaining `node-tar` advisory IDs are [GHSA-25mm-r35j-6hgm](https://github.com/advisories/GHSA-25mm-r35j-6hgm), [GHSA-mhqm-9wj8-w7r4](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4), [GHSA-jmj2-9c5q-vw73](https://github.com/advisories/GHSA-jmj2-9c5q-vw73), [GHSA-hqgx-p3r3-2cfg](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg), [GHSA-gvrf-jx37-rjv5](https://github.com/advisories/GHSA-gvrf-jx37-rjv5), [GHSA-6wwr-g865-f46r](https://github.com/advisories/GHSA-6wwr-g865-f46r), [GHSA-4pf9-5fpx-xmr6](https://github.com/advisories/GHSA-4pf9-5fpx-xmr6), [GHSA-3wwj-8j6r-q339](https://github.com/advisories/GHSA-3wwj-8j6r-q339), [GHSA-98v3-7xjr-fg83](https://github.com/advisories/GHSA-98v3-7xjr-fg83), [GHSA-wpwg-r92p-fjjh](https://github.com/advisories/GHSA-wpwg-r92p-fjjh), [GHSA-rgjp-p5j7-w36x](https://github.com/advisories/GHSA-rgjp-p5j7-w36x), [GHSA-qv2w-fc3h-pm27](https://github.com/advisories/GHSA-qv2w-fc3h-pm27), [GHSA-p96f-8xj2-g85p](https://github.com/advisories/GHSA-p96f-8xj2-g85p), [GHSA-mpg7-vg3p-wc3m](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m), [GHSA-ffhw-4r4q-5cwv](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv), [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp), [GHSA-72fp-85cc-g945](https://github.com/advisories/GHSA-72fp-85cc-g945), [GHSA-xm6h-2993-3ch9](https://github.com/advisories/GHSA-xm6h-2993-3ch9), and [GHSA-9hmx-4f52-v64x](https://github.com/advisories/GHSA-9hmx-4f52-v64x).

Registry recheck on 2026-12-03 found Sanity 6.27.0 and `@sanity/cli` 8.38.1 current, while `skills` 1.10.0 remains latest and still declares `tar ^7.5.22`. The latest Sanity 6 line therefore does not remove the incompatible parent range; Plan 013 remains blocked pending an upstream compatible `skills` release or Sanity update.
