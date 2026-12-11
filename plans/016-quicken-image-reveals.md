# 016 — Quicken landing and Work image reveals

- **Commit:** `e8bff3c` plus existing uncommitted migration
- **Date:** 2026-12-11
- **Severity:** MEDIUM
- **Category:** Easing & duration
- **Estimated scope:** Five existing components and optionally one shared reveal component
- **Status:** DONE (implemented and browser-checked; further visual tuning remains possible)

## Problem

The user finds the current slow image fades dated and wants faster, smooth appearances. Landing and Work gallery images currently fade over one second with a symmetric curve. Their visibility animations also run independently of image loading, so a slow image can arrive after its fade has finished.

## Where and current code

`components/pages/home/HomePage.tsx:35–43` and `56–64`, desktop/mobile respectively:

```tsx
initial={{ opacity: 0 }}
animate={{
    opacity: isInView ? 1 : 0,
    transition: { duration: 1, ease: 'easeInOut' }
}}
```

`components/pages/exhibition/ExhibitionPage.tsx:197–205`, gallery only:

```tsx
initial="hidden"
whileInView="visible"
viewport={{ once: true }}
transition={{ duration: 1, ease: 'easeInOut' }}
variants={{ visible: { opacity: 1 }, hidden: { opacity: 0 } }}
```

Image wrappers are `components/common/NextImage.tsx`, `components/common/AspectImage.tsx`, and `components/common/DynamicImage.tsx`. DynamicImage currently declares no load/readiness callbacks and renders SanityImage with `loading={priority ? 'eager' : 'lazy'}` at line 41. AspectImage has separate desktop/mobile image branches; readiness must work for both.

## Target

- Opacity from 0 to 1 in **300ms**, zero delay, using **`cubic-bezier(0.23, 1, 0.32, 1)`** (AUDIT.md ease-out-quint). If retaining Framer Motion, use `duration: 0.3` and `ease: [0.23, 1, 0.32, 1]`.
- The curve makes the image substantially visible early, with a gentle final settle. The 300ms duration is a concrete starting value for the user's quicker treatment; verify the feel in-browser.
- No scale, translation, blur, stagger, or additional decorative movement.
- Gallery reveal runs once per image per mount, after viewport entry AND image readiness. Use the existing first-intersection trigger without a new intersection delay or minimum visible fraction. Once visible, scrolling back does not hide it.
- Landing reveal runs once after the corresponding visible hero image is ready. Remove its repeatable main-element viewport dependency. Desktop and mobile readiness are independent; never wait for the hidden hero to load.
- Reduced motion: reveal immediately when ready, with no transition.
- Keep gallery captions visible independently of image readiness. Apply opacity to the image surface, not the entire caption/modal subtree.
- Reserve existing dimensions during loading. An error must clear the pending state and retain accessible alt/error output rather than leave an invisible region forever.

## Conventions

- Use existing Framer Motion/Panda patterns. `components/pages/exhibitions/ExhibitionPreview.tsx` is the local exemplar for opacity-only CSS transitions; HomePage and ExhibitionPage exemplify the existing Motion integration.
- No project-specific easing token system exists in `panda.config.ts`. Share these values only between the two new reveal consumers; do not change unrelated easing.
- Keep callback additions optional so existing image consumers retain their behavior. Inspect installed sanity-image types and current documentation before selecting an event/ref API; do not assume Next Image's API.

## Steps

1. Inspect status and preserve migration WIP. Work in the root checkout, not the nested `sam-keogh/` copy. Capture cached/uncached landing and gallery baselines.
2. Provide optional readiness/error notification through DynamicImage and the relevant NextImage/AspectImage branches. Handle images already complete at attachment, initial network loads, source changes, and responsive branch remounts. Decode before revealing where supported; decode failure must not permanently hide a loaded image. Avoid changing default image behavior for other consumers.
3. Implement a small per-image reveal boundary/state if needed. Observe a stationary, dimensioned container for gallery intersection; latch entry and readiness independently. Do not introduce React state updates per animation frame.
4. Apply the exact 300ms curve to both landing hero variants and gallery image surfaces. Remove the old wrapper opacity to prevent nested/double fades. Preserve caption and modal focus behavior.
5. Apply the reduced-motion path. Verify cached images and breakpoint changes cannot remain hidden.
6. Complete verification and update this plan/index status.

## Out of scope

- Work preview fades, hover easing (Plan 015), video and press-release entrances, smooth section scrolling.
- Changes to image URLs, crop/hotspot, breakpoints, art direction, sizing, loading priority, or CMS content.
- New motion libraries or broad image architecture refactors.

## Verification

### Static

- Run lint and `npx tsc --noEmit --incremental false`; report unrelated pre-existing failures separately.
- Review diff for preserved image props and unchanged unrelated consumers.

### Behavior

- Test landing at 390px and 1440px with cache on/off and network throttling. Fade begins when the visible hero is ready, takes 300ms, and does not wait for the hidden variant.
- Resize across 768px and the AspectImage desktop/mobile boundary: no permanently hidden or stale image state.
- Scroll a Work page with portrait/landscape images slowly, rapidly, and back upward. Each image reveals once, is visible early, and does not replay; captions remain readable.
- Throttle loading and simulate a failed image: no completed fade followed by a sudden image pop, and no indefinitely hidden error state.
- Verify gallery zoom, close, focus return, and image click target before/during/after reveal.
- Reduced motion shows ready images immediately. Check Safari and a real mobile device.

### Feel

- Record and scrub baseline/candidate: candidate should show most artwork promptly with only a short final settle, without flashes or nested opacity effects.
- Review with the user at normal scroll speed. Treat 300ms as awaiting visual approval; do not claim the feel is resolved from code alone.

## Implementation verification — 2026-12-11

Implemented opt-in reveal modes through the existing image wrappers using a native image adapter in RevealedImage.tsx. Readiness is encapsulated in the adapter rather than passed through callbacks. Browser checks cover desktop/mobile landing and gallery, cached and deliberately delayed images, failed downloads, reduced-motion transition removal, breakpoint remounts, one-shot gallery visibility, and zoom open/Escape close.

TypeScript and lint on all seven changed source files pass. Full repository lint fails on existing nested sam-keogh/dist and generated type files (169 errors). No production build or real-device/Safari check was performed. Manual visual approval remains pending. QA server: http://localhost:3003, launched with an empty process-only SANITY_API_READ_TOKEN override because the saved token returns 401 on static path queries; saved environment files are unchanged.

## Delivery integration — 2026-12-11

Ported to a clean branch from development at 62bf9c2. Preserve development's responsive picture hero, environment defaults, and gallery image sizes. This supersedes references above to the old uncommitted migration baseline. Hover refinements also include contiguous padded hit areas, retaining the selected preview until another row is selected or the entire list is exited, and timer cleanup.

Final delivery checks: production build including TypeScript passed; full lint passed with one existing unused-directive warning. Production browser checks confirm desktop/mobile hero reveal, stationary Work row and 20px child movement, retained preview during selection, and gallery/text centre alignment. Checks ran with Node 26.3.1; the project declares Node 22.x. No dependency or lockfile changes were included.
