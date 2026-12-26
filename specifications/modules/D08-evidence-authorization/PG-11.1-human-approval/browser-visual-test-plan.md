# PG-11.1 · consumer verification

Proposed Playwright file `tests/browser/PG-11.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-11.1.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S07 · #evidence in js/views-trust.js V.evidence and js/views.js V.dlgApprove. Recheck stale scope server-side on #approveOk. Preserve #ack and rejection.
- **Act** — Open Evidence, review restrictions and acknowledge. Change the basis in a peer session before confirming and reopen the review.
- **Assert** — The stale action shows a conflict, focus returns to the reason and no new passport appears. Cancellation is distinct from rejection.
- **Adverse state** — Change a dependency between opening and confirming. Reject the stale fingerprint without issuing a decision.
- **Re-entry** — A receives stale conflict. B can reject only against a fresh reviewable state. Neither path produces an approved passport. Repeat valid approval with one key to test idempotency.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
