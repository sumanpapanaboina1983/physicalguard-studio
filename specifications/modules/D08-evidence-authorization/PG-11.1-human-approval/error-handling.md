# PG-11.1 · error and recovery

**Proposed diagnostic** — `STALE_REVIEW`

Observed progression — review opened → acknowledged → rechecked → committed.

## Failure to reproduce first

Change a dependency between opening and confirming. Reject the stale fingerprint without issuing a decision. 

Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.

## Recovery sequence

1. Identify which part of the operation completed. Unique decision per reviewed fingerprint and request key. Separate cancellation from rejection. Roll back writes on any audit or issuance failure.
2. Clear the acknowledgment, return a conflict and show the changed prerequisites before another decision.
3. Retry from a verified context. A receives stale conflict. B can reject only against a fresh reviewable state. Neither path produces an approved passport. Repeat valid approval with one key to test idempotency.
4. Race two writes on separate connections and independently count committed decisions. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
