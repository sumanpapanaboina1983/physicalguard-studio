# PG-03.3 · consumer verification

Proposed Playwright file `tests/browser/PG-03.3.spec.mjs`. After creating it run `npm run test:e2e -- PG-03.3.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state.
- **Act** — Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run.
- **Assert** — Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row.
- **Adverse state** — A version string alone or incomparable environment never proves a capability gain.
- **Re-entry** — Report a bound change only in the matched run. Cross-site comparison identifies the confound and cannot independently assert a new capability.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
