# PG-16 · Benchmarking · scope

## User and value

As the validation engineer, I need to verify the following outcome before moving on.

> Identical comparable runs show counts, matched judgments and links to raw case results.

**FR-F060-01** — Enumerate full suite independently, compare critical recall, reuse accuracy, gate agreement, execution count and repeated wall time.

**BR-F060-01** — Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A.

## Walkthrough

1. Use four passing reference cases A–D. Mark B and D affected. Select B and D, then select B alone with the same gate.
2. First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit.
3. Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status.

Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Use packages/experiments/compare.mjs to compare results, missed affected cases, missed failures and gate agreement. Also verify independent proof reuse correctness and invariants outside that helper. Keep raw per-case results, snapshot, labels and classifier revision. Persist separate repetitions and elapsed times. Demo numbers must be traceable to actual runs. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-16-benchmarking.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
