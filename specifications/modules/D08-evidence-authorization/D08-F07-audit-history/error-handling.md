# D08-F07 · error and recovery

**Proposed diagnostic** — `AUDIT_APPEND_FAILED`

Observed progression — staged → committed → projected → exported.

## Failure to reproduce first

Rolled-back operation has no success event. Retry or replay cannot duplicate a decision. 

Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.

## Recovery sequence

1. Identify which part of the operation completed. Use unique workspace plus sequence and operation keys. Disallow updates to committed facts and avoid recording raw prompts or authorization tokens.
2. Roll back the associated business mutation, preserve the request key and retry through the complete transaction.
3. Retry from a verified context. Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps.
4. Reconcile committed entity changes and audit sequence on separate reads. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
