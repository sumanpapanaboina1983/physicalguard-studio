# PG-29 · error and recovery

**Proposed diagnostic** — `COVERAGE_MISMATCH`

Observed progression — comparable → constraints applied → feasible set ranked.

## Failure to reproduce first

Incomparable or incomplete coverage prevents ranking and never implies approval. 

Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.

## Recovery sequence

1. Identify which part of the operation completed. Bind a report to both snapshot references and objective version. Store original units, sample counts and confidence notes. Do not overwrite earlier comparisons.
2. Withhold the recommendation and link the missing measurements for each affected variant.
3. Retry from a verified context. Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner.
4. Recompute the feasible set directly from mandatory constraints and inspect exclusions. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
