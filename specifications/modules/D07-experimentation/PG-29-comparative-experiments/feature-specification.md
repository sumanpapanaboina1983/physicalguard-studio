# PG-29 · Comparative experiments · scope

## User and value

As the validation engineer, I need to verify the following outcome before moving on.

> A slower compliant variant can remain feasible while a faster violating one is excluded.

**FR-F062-01** — Compare baseline, changed configuration and two controls with matched seeds, test counts, elapsed time, productivity, compliance and uncertainty.

**BR-F062-01** — Incomparable or incomplete coverage prevents ranking and never implies approval.

## Walkthrough

1. Compare a 3-second violating variant to a 6-second compliant one with identical coverage, then omit one mandatory observation.
2. Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner.
3. Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate.

Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Eliminate violating variants before optimizing time or cost. In the matrix both meet measurement requirements and fast takes 3 s versus 6 s for slow. Only compliance and comparability vary. Bind a report to both snapshot references and objective version. Store original units, sample counts and confidence notes. Do not overwrite earlier comparisons. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-29-comparative-experiments.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
