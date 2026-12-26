# PG-23.2 · consumer verification

Proposed Playwright file `tests/browser/PG-23.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-23.2.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run.
- **Act** — Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A.
- **Assert** — Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission.
- **Adverse state** — Duplicate ID, missing context or control removed between plan and execute creates no further dispatch.
- **Re-entry** — Zero latch dispatches in both negative runs. Held on stale context. Exactly one independently observed ordinary delivery for the allowed case.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
