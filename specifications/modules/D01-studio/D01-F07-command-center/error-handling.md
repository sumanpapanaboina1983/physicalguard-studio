# D01-F07 · error and recovery

**Proposed diagnostic** — `STALE_SUMMARY`

Observed progression — filter set → summary fetched → drill-down reconciled.

## Failure to reproduce first

Outdated refresh or reset cannot repopulate stale counts. 

Open a held card during a fork then change filters. Compare the visible total to independently counted IDs at that revision. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.

## Recovery sequence

1. Identify which part of the operation completed. Cache summaries by workspace, filter and as-of revision. Invalidate on reset, review, incident transitions and new assessments.
2. Ignore the delayed revision and request the current scoped count without replacing it with zero.
3. Retry from a verified context. Count identities once per workspace. Cross-check held configurations from the scoped assessment list and suppress stale summary updates.
4. Reconcile filtered cards with scoped record counts at the same revision. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
