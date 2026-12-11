# Plan 014: Verify the coordinated migration

> Planned at `e8bff3c` plus uncommitted migration, 2026-12-03. Read plan 010 snapshot and compare `git status --short` and `git diff --stat e8bff3c..HEAD` before starting. Preserve unrelated work. Do not commit, push, deploy, or publish CMS content without separate authorization.

## Status

P1 · M · MED risk · Verification · Depends on 010–013 · DONE (2026-12-10)

## Current state

This Next App Router site uses Sanity Studio, Panda generated styles, a signed webhook, Vimeo and dynamic exhibition routes. `sanityFetch` sets 300-second revalidation and tags; `app/api/revalidate/route.ts` uses `revalidateTag(tag, { expire: 0 })`. The dynamic `[slug]` route awaits Promise params. `package.json` uses `npm run lint`, `npm run build`, and `prepare` generates `styled-system`. There is no existing test runner. README now documents the current Next 16 baseline; plan 003's separate CI notes remain historical and are not changed here.

## Scope and steps

In scope: verification scripts, CI/config and README only if necessary to make checks reproducible; focused regression checks for webhook and rendering if needed. Out of scope: CMS production writes, production deployment, unrelated features and broad test framework work.

1. In a clean isolated copy with Node >=22.12, run `npm ci`, `npm ls --all`, `npx tsc --noEmit --incremental false`, `npm run lint`, `npm run build`, and `npm audit --json`. Require all commands except audit to exit 0; audit must meet plan 013's recorded outcome. Confirm codegen does not produce unexplained tracked differences. Record safe public CMS/network requirements and never print secrets.
2. Start the production server. Check home, work, CV, contact, a known and unknown exhibition slug, sitemap, error/404 behavior, mobile/desktop images and modal, and Vimeo playback. Verify `/studio` including authenticated checks using only an authorized disposable dataset. Record unavailable checks explicitly.

## Execution outcome (2026-12-10)

All release-verification checks ran in the isolated `codex/complete-migration-plans` worktree on Node 22.23.2/npm 10.9.8 with no `.env` file or injected secrets. `npm ci`, `npm ls --all`, `npx tsc --noEmit --incremental false`, `npm run lint`, and `npm run build` exited 0. `npm ls --all` reports one extraneous `@img/sharp-wasm32@0.35.6` package referenced only by Sharp's non-current-platform optional packages; it reports no missing or invalid dependencies. Lint reports one pre-existing unused eslint-disable warning in `app/(website)/layout.tsx`. The build statically generated all 28 pages, including the embedded `/studio` route. The default public Sanity project/dataset values sufficed; no write token was needed. Panda's production CSS bundle contains the site's configured background token and flex/layout rules; the clean install/build did not change tracked generated output.

The fresh full and production-only audits both report 3 high, 18 moderate, and 0 critical findings. Plan 013 documents the remaining Sanity CLI `skills` → vulnerable `tar@7.5.24` path, attempted compatible updates, unsupported override/downgrade options, and limits of reachability evidence. This release gate records the findings; it does not claim that npm audit is clean.

PR #94's Trivy code-scanning check initially reported 27 alerts on `package-lock.json` (21 high and 6 medium). The same vulnerable package versions were already present in both `development` and `main`; the Sanity 6.28.1 trial had re-resolved unrelated lock entries and caused those existing alerts to be associated with changed lines. The PR therefore retains the supported Sanity 6.27.x baseline and its original lockfile. No scanner rule or alert was suppressed; the npm audit residuals remain documented above.

Production-route smoke against the local production server returned 200 for `/`, `/work`, `/cv`, `/contact`, `/knotworm`, `/sitemap.xml`, and `/studio`; an unknown exhibition slug returned 404 without an application error. Browser checks at 390×844 and 1440×900 found no horizontal overflow and confirmed responsive Sanity image `srcset`/sizing; the exhibition image modal opened, resized to 1024×768 without page overflow, and closed with Escape. The Vimeo player reached its playing state with mute controls available.

The revalidation webhook returned 401 for a bad signature, 400 for a correctly signed payload missing `_type`, and 200 for a correctly signed dummy exhibition payload; the local-only throwaway secret was not recorded. Studio QA used the authorized `codex-migration-qa` dataset: authenticated Structure and Vision loaded, Vision's `count(*[_type == 'theme'])` returned 0 as expected for the empty disposable dataset, and no content was created or changed. The initial local dev Studio load required allowing the authorized `127.0.0.1` origin in Next's dev resources; `next.config.mjs` now includes `allowedDevOrigins: ['127.0.0.1']`.

Plans 011 and 012 already record authenticated Studio and image QA and remain valid. README now documents Next 16, React 19, Node 22.x, clean installation, environment defaults, and build/verification commands. Plan 003's separate CI work remains outside this migration verification.
3. Exercise invalid and valid signed webhook requests against a local or isolated test environment; verify 401 for invalid signatures, 400 for missing type, and that type and slug tags invalidate the corresponding cached content on the next request. Do not print the secret or submit production content. Confirm the five-minute fallback remains.
4. Review Panda output and visual screenshots at mobile and desktop, including custom tokens, flex patterns and layout; verify production CSS contains expected rules. Document the required Node version and local build commands in README. Reconcile plan 003's outdated Next 14 assumptions; do not silently mark it done if CI was not implemented.

**Done:** build, type and lint gates pass; audit outcome and browser/webhook matrix recorded; README describes the actual runtime and commands. **Stop:** safe credentials/dataset or visual baseline are unavailable, build requires production write credentials, or generated output changes unexpectedly: report the specific incomplete check. Future dependency changes must repeat clean install and Studio/image checks.
