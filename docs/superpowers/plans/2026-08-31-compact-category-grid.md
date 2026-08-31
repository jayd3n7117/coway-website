# Compact Category Grid Implementation Plan

**Goal:** Implement the approved four-column desktop and two-column phone category grid, with products never overlapping buttons.

**Architecture:** Keep the static homepage and its eight category tiles. Each tile uses a text/actions row followed by a clipped product-image row. Preserve all other sections and existing WhatsApp destinations.

**Tech Stack:** HTML, CSS, Python unittest, browser geometry checks.

## Constraints

- Work only in Coway Sales1 Website and jayd3n7117/coway-website.
- Four columns from 1100px; two columns from 360px to 1099px; one below 360px.
- Retain colours, glass backgrounds, rounded corners and all eight categories.
- Show one clearly named enquiry CTA per phone card; retain two actions on larger screens.
- Reserve at least 12px between the actions and the clipped product area, including hover states.
- No changes to recruitment files or domain settings.

## Implementation and verification

- [x] Add tests for eight visual wrappers, desktop/mobile columns and contained images. Run unittest and confirm the new tests fail.
- [x] Wrap each category image in `.tile-visual`. Add scoped compact-grid CSS after the existing category rules: grid rows `auto minmax(0, 1fr)`, visual `position: relative; min-height: 0; overflow: hidden`, and images sized within that row. Ensure transforms cannot escape the row.
- [x] Use 44px minimum CTA height, shorter phone action labels, and aligned title/description slots.
- [x] Run all unit tests and inspect browser DOM geometry at 320, 375, 390, 412, 768, 1100, 1440 and 1744px. Assert eight tiles, expected column count, no horizontal page overflow, and each visual row starts at least 12px below its buttons.
- [x] Visually review phone and desktop screenshots, including mattress/laundry. Confirm every sales action still targets the requested WhatsApp number.
- [ ] Commit, fast-forward only the sales main branch, push to its verified remote, and check the new layout at coway-website.pages.dev.

## Verification evidence

Seven unit tests pass. Browser checks passed at all eight listed widths, each with eight loaded product images, no horizontal page overflow, at least 12px of separation above the clipped visual row, and 44px visible CTA targets. Screenshot inspection covered desktop 4-by-2 and phone 2-by-4 layouts, including mattress and laundry. A comparison with HEAD confirmed all homepage content outside the category section is unchanged. All sales CTA destinations remain on wa.me/601125375633.
