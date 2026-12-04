# Plan 014: Verify the coordinated migration

> Planned at `e8bff3c` plus uncommitted migration, 2026-12-03. Read plan 010 snapshot and compare `git status --short` and `git diff --stat e8bff3c..HEAD` before starting. Preserve unrelated work. Do not commit, push, deploy, or publish CMS content without separate authorization.

## Status

P1 · M · MED risk · Verification · Depends on 010–013 · BLOCKED

## Current state

This Next App Router site uses Sanity Studio, Panda generated styles, a signed webhook, Vimeo and dynamic exhibition routes. `sanityFetch` sets 300-second revalidation and tags; `app/api/revalidate/route.ts` uses `revalidateTag(tag, { expire: 0 })`. The dynamic `[slug]` route awaits Promise params. `package.json` uses `npm run lint`, `npm run build`, and `prepare` generates `styled-system`. There is no existing test runner. README and prior plan 003 describe the old Next 14 baseline.

## Scope and steps

In scope: verification scripts, CI/config and README only if necessary to make checks reproducible; focused regression checks for webhook and rendering if needed. Out of scope: CMS production writes, production deployment, unrelated features and broad test framework work.

1. In a clean isolated copy with Node >=22.12, run `npm ci`, `npm ls --all`, `npx tsc --noEmit --incremental false`, `npm run lint`, `npm run build`, and `npm audit --json`. Require all commands except audit to exit 0; audit must meet plan 013's recorded outcome. Confirm codegen does not produce unexplained tracked differences. Record safe public CMS/network requirements and never print secrets.
2. Start the production server. Check home, work, CV, contact, a known and unknown exhibition slug, sitemap, error/404 behavior, mobile/desktop images and modal, and Vimeo playback. Verify `/studio` including authenticated checks using only an authorized disposable dataset. Record unavailable checks explicitly.

## Execution outcome (2026-12-03)

Not run because Plan 013 remains blocked by the Sanity CLI `skills` dependency requiring the vulnerable `tar` 7.x range. Plan 011 Studio and Plan 012 image checks are recorded independently; coordinated release verification waits for the dependency gate.
3. Exercise invalid and valid signed webhook requests against a local or isolated test environment; verify 401 for invalid signatures, 400 for missing type, and that type and slug tags invalidate the corresponding cached content on the next request. Do not print the secret or submit production content. Confirm the five-minute fallback remains.
4. Review Panda output and visual screenshots at mobile and desktop, including custom tokens, flex patterns and layout; verify production CSS contains expected rules. Document the required Node version and local build commands in README. Reconcile plan 003's outdated Next 14 assumptions; do not silently mark it done if CI was not implemented.

**Done:** build, type and lint gates pass; audit outcome and browser/webhook matrix recorded; README describes the actual runtime and commands. **Stop:** safe credentials/dataset or visual baseline are unavailable, build requires production write credentials, or generated output changes unexpectedly: report the specific incomplete check. Future dependency changes must repeat clean install and Studio/image checks.
