# PG-20 · Simulator adapter · scope

## User and value

As the robotics engineer, I need to verify the following outcome before moving on.

> Two same-seed runs yield identical categorical events and poses within recorded tolerance.

**FR-F018-01** — Spike browser MuJoCo in a worker with a small licensed scene, fixed steps, explicit units and cleanup. Compare Rapier if blocked. Record the selected adapter and limits.

**BR-F018-01** — WASM load failure yields a labeled fallback or unavailable state without authoritative evidence.

## Walkthrough

1. Use seed 17, 20 ms steps and 100 ticks. Run once headless and once with rendering throttled. Then block the worker asset.
2. Compare 2 seconds of simulated progression against recorded adapter tolerance. Require the same ordered events, explicit degraded source on failure and no active worker after disposal.
3. Compare seed 17 and two additional seeds against the free trajectory formula and measured stop contact. Block the worker import, retry and count remaining listeners.

Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Run fixed reporting steps independently of rendering. Read contact from the engine and return actual observations. The probe at 37 ticks stops early and must remain inconclusive. Bound the in-memory frame list to the conformance run. Keep run and generation with each message. Save raw observations and engine choice in the spike evidence, with no authorization credit. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-20-simulator-adapter.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
