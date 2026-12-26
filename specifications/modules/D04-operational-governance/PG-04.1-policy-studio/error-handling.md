# PG-04.1 · error and recovery

**Proposed diagnostic** — `INVALID_PREDICATE`

Observed progression — published copy → working draft → validated draft.

## Failure to reproduce first

Invalid scope or empty action marks the field and prevents publishing. 

Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.

## Recovery sequence

1. Identify which part of the operation completed. Use a scoped draft revision with author and edit timestamp. Keep publication under D04-F06 and redact sensitive principal metadata.
2. Keep the draft editable and focus the invalid rule. Active policy continues unchanged.
3. Retry from a verified context. Inline error clears when fixed. Preview reports one changed outcome. Published head remains unchanged until explicit version publication.
4. Compare persisted published version with the draft before and after cancel. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
