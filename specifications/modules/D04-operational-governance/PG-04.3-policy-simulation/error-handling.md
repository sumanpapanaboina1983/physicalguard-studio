# PG-04.3 · error and recovery

**Proposed diagnostic** — `PREVIEW_STALE`

Observed progression — scoped clone → hypothetical input → preview → discard.

## Failure to reproduce first

Testing a hypothetical distinct authorization never binds a real control or issues approval. 

Change the hypothetical grant in Lab, switch to floor then inspect CTRL-03 and current decision fingerprint from another session. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.

## Recovery sequence

1. Identify which part of the operation completed. Cache preview results only inside the active form, invalidating on input change. Persistent writes in the matrix count changes to governance records.
2. Reload the base version and clear hypothetical grants before showing an updated trace.
3. Retry from a verified context. Show the different matching predicates. Compare stored versions, passport count and control bindings before and after. No mutation is allowed.
4. Compare decision trace to stored rule version and count mutations before and after. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
