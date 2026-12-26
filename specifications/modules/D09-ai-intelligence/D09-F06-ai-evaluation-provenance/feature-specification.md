# D09-F06 · Ai evaluation provenance · scope

## User and value

As the assisted engineer, I need to verify the following outcome before moving on.

> A recorded response remains visibly replay even with the same model ID.

**FR-F075-01** — Store redacted input references, response digest, timing, budgets, validation result and actual provider or replay source.

**BR-F075-01** — Over-budget or untraceable output cannot be relabeled as live inference.

## Walkthrough

1. Replay stored output for the same model and prompt as a previous live call. Set remaining live allowance to zero.
2. Replay remains labeled with original reference and zero new invocations. Live attempt is denied. Verify no prompt secrets appear in the exported record.
3. Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source.

A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Record provider, model revision, timing, input digests, usage, source and output validation. A failed completion still records any reported billable usage. Persist redacted append-only receipts linked to feature, scope, run and provider request ID. Remove prompt text and tokens from regular logs. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D09-F06-ai-evaluation-provenance.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
