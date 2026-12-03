# Plan 012: Validate responsive Sanity image migration

> Planned at `e8bff3c` plus uncommitted migration, 2026-12-03. Compare live files to plan 010 snapshot and run `git diff --stat e8bff3c..HEAD -- components/common components/pages/home types sanity/lib/sanity.queries.ts`. Do not overwrite concurrent image changes. No commit or deployment.

## Status

P1 · M · MED risk · Migration · Depends on 010 and 011 for production verification · DONE

## Current state

`components/common/DynamicImage.tsx` already wraps `sanity-image`, resolves `image.id`/asset reference, forwards crop and hotspot, sets lazy/eager and fetch priority, and defaults requested width to 2400. `NextImage`, `AspectImage`, `ZoomImage` and `ImageBox` delegate to it. Home hero has desktop and mobile images; exhibition gallery has a mobile/desktop branch and desktop modal. GROQ selects image IDs and crop/hotspot; verify each actual payload. Earlier plan 008's assumption that DynamicImage is unused is stale.

## Scope and steps

In scope: image wrapper and callers, image types and query projections only if needed. Out of scope: CMS data mutations, changing art direction, unrelated page or animation refactors.

1. Inspect all image callers and `sanity/lib/sanity.queries.ts`; map each image shape to the wrapper. Confirm missing assets return null safely, crop/hotspot and alt propagate, and no active image path still relies on removed helper. Verify with `rg 'next-sanity-image|sanity.image' components sanity` (no active references expected).
2. Correct any mismatch using `sanity-image` responsive `srcSet` and accurate `sizes`; retain visual dimensions, object fit and positions. Check whether both hidden and visible hero images load eagerly; adjust priority so the visible hero receives it without losing mobile/desktop coverage. Preserve responsive gallery sizing and desktop modal focus/Escape behavior.
3. Run `npx tsc --noEmit --incremental false`, `npm run lint`, `npm run build` (all exit 0 after 011). Inspect rendered `srcset`, `sizes`, image requests and layout at 390px and 1440px with portrait and landscape images; test missing assets, crop/hotspot, zoom open/close and resizing across 1024px. Compare with the existing site and record results.

**Done:** all gates pass and browser matrix documented, including meaningful network requests and no hydration errors. **Stop:** payload lacks an asset ID or visual baseline is unavailable; report rather than silently drop images. Coordinate with existing plan 006, which describes the pre-migration implementation.

## Execution outcome (2026-12-03)

Responsive `picture` art direction now requests only the matching desktop or mobile hero asset. Gallery `sizes` match the rendered geometry, and landscape/portrait widths were verified at 1025px; the modal breakpoint and Escape close behavior were checked. Missing-asset handling, alt text, crop, and hotspot propagation were reviewed. Typecheck, lint, and build pass; lint retains one pre-existing unused-disable warning. Browser QA found no image or hydration errors; the existing Vimeo unload console error is unrelated.
