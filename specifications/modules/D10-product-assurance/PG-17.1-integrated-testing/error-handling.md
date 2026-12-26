# PG-17.1 · error and recovery

**Proposed diagnostic** — `BROKEN_JOURNEY`

Observed progression — clean seed → journey recorded → independent comparison.

## Failure to reproduce first

Dropping a required evidence link causes a failing assertion with a reproducible trace. 

Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.

## Recovery sequence

1. Identify which part of the operation completed. Write a sanitized trace, expected and observed decision IDs, screenshots and per-step timings for each browser. Keep peer data synthetic.
2. Preserve the trace and reproduce from a new profile. Never skip the failed chapter to make the suite green.
3. Retry from a verified context. First run preserves B. Second run fails the appropriate gate assertion with trace and fixture identifier. Restore the fixture without editing the assertion.
4. Re-run on a fresh checkout against independently fixed expected outcomes. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
