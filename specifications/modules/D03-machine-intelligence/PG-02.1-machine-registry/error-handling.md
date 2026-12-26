# PG-02.1 · error and recovery

**Proposed diagnostic** — `DUPLICATE_MACHINE`

Observed progression — proposed identity → registered → configured.

## Failure to reproduce first

Duplicate external ID in the same scope returns conflict with no second row. 

Race two registrations for one external ID, then fork the winner and query search, inspector and fleet totals independently. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.

## Recovery sequence

1. Identify which part of the operation completed. Persist machine, site, active configuration reference and revision. Never join by display name. Restrict record access to its workspace.
2. Open the existing authorized machine and offer a configuration fork. Do not silently attach or overwrite records.
3. Retry from a verified context. One conflict in A. Separate scoped identity in B. Search in A returns the original machine with the candidate as a child.
4. Count distinct machines in storage and compare filtered result. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
