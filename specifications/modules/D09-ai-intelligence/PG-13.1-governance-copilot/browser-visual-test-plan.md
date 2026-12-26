# PG-13.1 · consumer verification

Proposed Playwright file `tests/browser/PG-13.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-13.1.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory.
- **Act** — Open the proposed contextual drawer with a selected record. Navigate to a cited source, close, then change workspace.
- **Assert** — Restore focus and clear stale context. Label suggestion, provider and fallback separately. No action is executed by opening a citation.
- **Adverse state** — Unsupported question, invented citation or cross-scope context yields no unsupported recommendation.
- **Re-entry** — Discard the fabricated citation. Correct explanation must link the actual missing requirement. Verify identical gate fingerprint before and after both requests.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
