# Plan 011: Restore the embedded Studio production build

> Planned at `e8bff3c` plus uncommitted migration, 2026-12-03. Read plan 010's snapshot first. Run `git diff --stat e8bff3c..HEAD -- next.config.js sanity.config.ts next.lock package.json package-lock.json app/studio` and compare the working tree to the snapshot; stop on unexpected drift. Preserve unrelated work. Do not commit or deploy.

## Status

P1 · M · MED risk · Migration · Depends on 010 · DONE

## Current state and scope

`sanity.config.ts` imports a theme over `https://themer.sanity.build/...` and configures Studio plugins, singleton structure and `/studio`. `next.config.js` enables experimental webpack URL imports and `next.lock` contains a frozen cache. Prior webpack build reports missing Sanity UI font cache entries and an import warning/error involving `React.captureOwnerStack`; root causes require verification. Sanity 6 uses this optional API in its installed bundle. Do not assume the warning causes failure.

In scope: `sanity.config.ts`, `next.config.js`, `next.lock`, Studio files and package manifests only as needed for supported compatibility. Out of scope: CMS schema/content changes, deployment, replacing Studio, changing public site design.

## Steps and verification

1. Reproduce the exact errors from plan 010. Inspect actual client/server React resolution and installed package peer ranges; record whether `captureOwnerStack` is warning or blocking error. Do not add a React shim or alias without evidence of supported behavior.
2. Replace the HTTP theme with a locally generated supported Sanity theme preserving the current palette. Remove experimental URL imports and obsolete cache entries when no longer referenced; preserve all Studio tools and singleton actions. Check `rg 'themer.sanity.build|urlImports' sanity.config.ts next.config.js` returns no matches.
3. Resolve any remaining React/bundler incompatibility with a supported Next/React/Sanity combination, keeping Next 16 and React 19. Confirm npm resolves peers normally. Run `npm run build` and `npx tsc --noEmit --incremental false`; both exit 0. If network/CMS prevents static generation, record the exact external failure and rerun with a safe configured dataset.
4. Start the production server and check `/studio` loads; with authorized test credentials verify structure, Vision, singleton actions and color input. Use a disposable dataset or draft for edit/publish checks; do not write production content. Record any unavailable authenticated checks.

**Done:** clean install and build succeed; Studio checks documented; no remote theme dependency. **Stop:** preserving the theme requires unsupported private APIs, peer fixes need force/legacy flags, or safe authenticated verification is unavailable (report the limitation). Future Sanity updates may change theme APIs and Studio CSS dependencies.

## Execution outcome (2026-12-03)

The local theme is in place and the Studio production build, typecheck, and `/studio` HTTP check pass. After the user authorized a private `codex-migration-qa` dataset and the project-wide CORS origin `http://127.0.0.1:3101`, authenticated browser checks confirmed the Structure tool, Vision, and the Theme color input. A Theme draft in the QA dataset enabled Publish; it was discarded, and Vision confirmed no Theme documents remained. No production content was changed. The local origin remains in the Sanity project CORS allowlist.
