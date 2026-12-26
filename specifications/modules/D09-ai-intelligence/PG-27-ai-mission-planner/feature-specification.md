# PG-27 · AI mission planner · scope

## User and value

As the assisted engineer, I need to verify the following outcome before moving on.

> A supported model proposal drives a simulated action only after enforcement and produces a provenance trace.

**FR-F073-01** — Use a server-side bounded model request for one action. Validate schema and capability then route through policy. Label fallback and actual source.

**BR-F073-01** — Unavailable model, invalid output or exhausted budget cannot dispatch an unvalidated action.

## Walkthrough

1. Inject a supported virtual proposal, an unknown verb, then a response arriving after the run deadline.
2. Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback.
3. Use a simulated provider with delayed output after a run reset. Verify exactly zero old dispatches and a separate labeled fallback receipt.

A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Reject untrusted fields, unknown actions, late responses, out-of-range targets and references to old observations. The model returns a proposal only. Associate reservation, call receipt, parser decision and proposal ID. Meter the provider even if its result was rejected. Keep raw model credentials server-side. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-27-ai-mission-planner.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
