# PG-16 · error and recovery

**Proposed diagnostic** — `BENCHMARK_MISS`

Observed progression — inputs frozen → reference run → targeted run → compared.

## Failure to reproduce first

Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A. 

Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.

## Recovery sequence

1. Identify which part of the operation completed. Keep raw per-case results, snapshot, labels and classifier revision. Persist separate repetitions and elapsed times. Demo numbers must be traceable to actual runs.
2. Suppress reduction, link the missed IDs and correct the selector. Rerun both branches with identical verified inputs.
3. Retry from a verified context. First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit.
4. Recalculate set differences and timing medians from raw exports without selector logic. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
