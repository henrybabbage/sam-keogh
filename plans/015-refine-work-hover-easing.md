# 015 — Refine Work list hover easing

- **Commit:** `e8bff3c`, plus existing uncommitted migration work
- **Date:** 2026-12-11
- **Severity:** MEDIUM
- **Category:** Easing & duration; physicality & origin
- **Estimated scope:** One source file, approximately 25 lines
- **Status:** DONE (implemented and browser-checked; further visual tuning remains possible)

## Problem

The user specifically finds the Work list translation easing unsatisfying. The current 150ms ease-out-cubic curve front-loads the 20px travel; try a more rounded acceleration/deceleration for this on-screen back-and-forth movement. This is a user-selected craft refinement, not a browser-verified performance defect.

The hovered element itself moves, which can interrupt hover near its original left edge. Stabilize the trigger while refining the curve so pointer geometry does not undermine the result.

## Where and current code

`components/pages/exhibitions/ExhibitionListItem.tsx:35–45`:

```tsx
<li
    onMouseEnter={handleHover}
    onMouseLeave={handleUnhover}
    className={css({
        transform: 'translateX(0)',
        transition: 'transform 0.15s cubic-bezier(0.33, 1, 0.68, 1)',
        willChange: 'transform',
        _hover: {
            transform: 'translateX(20px)'
        }
    })}
>
```

The child `h2` at lines 47–59 contains the title and its typography, hover underline/color, and active color. The parent Link is in `components/pages/exhibitions/ExhibitionsPage.tsx:72–74`.

## Target

Keep 20px travel and 150ms duration, changing the curve to **`cubic-bezier(0.23, 1, 0.32, 1)`** on both directions. Updated after manual QA: the user requested a curve that slows toward the end. This is the AUDIT.md ease-out-quint; 150ms is its upper recommended hover budget. Holding distance and duration constant makes the easing comparison meaningful. No overshoot, bounce, or delay on the text.

Keep the `li` stationary and apply this behavior to its child `h2`. Equivalent CSS (express through the existing Panda `css()` objects):

```css
/* Scope selectors to this component. */
li > h2 { transform: translateX(0); }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    li > h2 {
        transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
    }
    li:hover > h2 { transform: translateX(20px); }
}
```

Reduced-motion and touch paths retain the stationary title and existing color/underline feedback. Drive the existing hover color/underline from the stationary row so the moving heading does not lose its feedback beneath a stationary pointer. Preserve the active color.

## Conventions to follow

- Use Panda `css()` as in this component and `components/pages/exhibitions/ExhibitionPreview.tsx`, the existing exemplar for explicit-property, interruptible CSS transitions.
- `panda.config.ts` has no project-specific easing token system. Keep the curve local; do not introduce a global token for this one consumer.
- Remove the row's permanent `willChange` with its transform; add no permanent layer hint without observed jank.
- Root checkout is `/Users/henrybabbage/repos/sam-keogh`. Do not edit the nested `sam-keogh/` copy.

## Steps

1. Inspect status and current source; preserve all unrelated migration work. Record a desktop baseline of `/work` at 1440px width.
2. Move translation and transition from the `li` to its `h2`; keep mouse handlers on the stationary row and retain the existing 75ms preview-selection delay.
3. Apply the exact curve, duration, distance, and media conditions above. Use row hover to drive heading movement and hover feedback.
4. Verify generated CSS selectors/media conditions and compare the baseline and new movement at the same pointer speed.
5. Complete checks below and update this plan/index status only after verification.

## Out of scope

- Image previews, preview fading and loading, landing or gallery entrances.
- Changing the 75ms preview delay, list order, title typography, row spacing, link destinations, or 20px travel.
- New animation libraries, keyframes, springs, press scaling, or keyboard-triggered movement.
- Existing unrelated lint/type failures and other implementation plans.

## Verification

### Static

- Run repository lint and `npx tsc --noEmit --incremental false`; distinguish existing migration failures from new failures.
- Verify only this source component and this plan/index change.

### Behavior

- At 1440px, hover first/middle/last rows; underline, blue hover color, active color, navigation and preview selection still work.
- Hold the pointer at the original left edge: no flicker or repeated preview clearing.
- Rapidly enter/leave/re-enter before 150ms: the CSS transition retargets from its current position with no position jump.
- Emulate reduced motion: no title translation. Emulate coarse pointer and test on a real touch device: taps navigate without a sticky translation.
- Keyboard navigation retains its focus indicator and link behavior without adding animated translation.

### Feel

- Record baseline and candidate, then scrub frame by frame: candidate should accelerate and settle more evenly over the same 20px, without overshoot.
- Sweep between multiple titles at normal browsing speed. Movement should feel controlled rather than hesitant or excessively abrupt.
- The user has not visually approved this curve. Present the running result for feedback before claiming the feel is resolved; if it feels delayed, report that rather than silently lengthening duration.

## Implementation verification — 2026-12-11

Implemented the exact 150ms curve on the child heading with a stationary row, pointer/reduced-motion gating, and existing 20px travel. Browser checks confirm stationary row, 20px text transform, stable left-edge hover, blue feedback, and zero movement with reduced motion.

TypeScript and lint on all seven changed source files pass. Full repository lint fails on existing nested sam-keogh/dist and generated type files (169 errors). No production build or real-device/Safari check was performed. Manual visual approval remains pending. QA server: http://localhost:3003, launched with an empty process-only SANITY_API_READ_TOKEN override because the saved token returns 401 on static path queries; saved environment files are unchanged.

### Manual QA adjustment — 2026-12-11

User requested slowing near the end. Replaced the initial ease-in-out candidate with ease-out-quint, keeping 150ms and 20px. Browser computed-style check confirms the new curve, final 20px translation, and stationary row. Awaiting visual feedback.

## Delivery integration — 2026-12-11

Ported to a clean branch from development at 62bf9c2. Preserve development's responsive picture hero, environment defaults, and gallery image sizes. This supersedes references above to the old uncommitted migration baseline. Hover refinements also include contiguous padded hit areas, retaining the selected preview until another row is selected or the entire list is exited, and timer cleanup.

Final delivery checks: production build including TypeScript passed; full lint passed with one existing unused-directive warning. Production browser checks confirm desktop/mobile hero reveal, stationary Work row and 20px child movement, retained preview during selection, and gallery/text centre alignment. Checks ran with Node 26.3.1; the project declares Node 22.x. No dependency or lockfile changes were included.

### Manual QA adjustment — softer start

The user found the ease-out start too sudden. Final hover transition is now `transform 200ms cubic-bezier(0.4, 0, 0.2, 1)` in both directions: zero initial and final slope for gradual acceleration and deceleration. This supersedes earlier 150ms ease-out values. Travel remains 20px; hit areas and preview continuity are unchanged.
