# D09-F06 · error and recovery

**Proposed diagnostic** — `SOURCE_UNVERIFIED`

Observed progression — source resolved → metered → recorded → evaluated.

## Failure to reproduce first

Over-budget or untraceable output cannot be relabeled as live inference. 

Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.

## Recovery sequence

1. Identify which part of the operation completed. Persist redacted append-only receipts linked to feature, scope, run and provider request ID. Remove prompt text and tokens from regular logs.
2. Suppress live claims and block the call until the template, model and authorized input references are available.
3. Retry from a verified context. Replay remains labeled with original reference and zero new invocations. Live attempt is denied. Verify no prompt secrets appear in the exported record.
4. Reconcile recorded calls to metered counts and test for sensitive values in logs. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
