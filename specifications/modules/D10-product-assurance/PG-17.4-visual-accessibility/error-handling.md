# PG-17.4 · error and recovery

**Proposed diagnostic** — `VISUAL_REGRESSION`

Observed progression — state captured → diff reviewed → accessibility checked.

## Failure to reproduce first

Clipping the decision action or dropping text alternatives fails review even with small image difference. 

Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.

## Recovery sequence

1. Identify which part of the operation completed. Keep baseline IDs, candidate capture, diff and accessibility observations by browser and viewport. The matrix projects functional visual checks only.
2. Keep the approved baseline, fix the obstruction and recapture the same cursor and viewport for independent review.
3. Retry from a verified context. Each visible result has text. Focus returns after cancel. Attach screenshots before and after. A hidden confirmation button fails despite a small pixel difference.
4. Review each viewport and keyboard video manually with baseline IDs. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
