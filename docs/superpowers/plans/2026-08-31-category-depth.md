# Category depth implementation plan

**Goal:** Remove only the blue commitment link and subtly lift the eight category cards from an ice-blue section background.

**Architecture:** Scoped native CSS in the existing compact-category-grid style block. Preserve all category dimensions, image clipping, actions, copy, and responsive breakpoints.

**Approved scope:** Keep the full trust section and footer disclaimer. No changes to the recruitment website or domain. User clarified removal applies only to the blue link.

## Inline execution

- Add regression checks in tests/test_category_grid.py for the missing link, retained trust/disclaimer, background, and layered shadow. Run `python -m unittest discover -s tests -v` and confirm the new checks fail.
- Remove the trust-link anchor and its unused styles in index.html. Add an ice-blue-to-silver gradient to the category section and inset highlights plus tinted contact/ambient shadows to every category card. Do not add motion or change card geometry.
- Run all tests and `git diff --check`. Inspect desktop and phone screenshots; measure image-stage clearance from visible buttons, horizontal overflow, column counts, and WhatsApp routes.
- Commit only these scoped files, merge into the sales repository main branch, push to jayd3n7117/coway-website, and verify the updated Cloudflare Pages site.
