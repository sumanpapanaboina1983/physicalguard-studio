# PG-27 · consumer verification

Proposed Playwright file `tests/browser/PG-27.spec.mjs`. After creating it run `npm run test:e2e -- PG-27.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.
- **Act** — Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.
- **Assert** — Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence.
- **Adverse state** — Unavailable model, invalid output or exhausted budget cannot dispatch an unvalidated action.
- **Re-entry** — Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
