# PG-08.1 · error and recovery

**Proposed diagnostic** — `DUPLICATE_REVISION`

Observed progression — draft catalog → references verified → activated.

## Failure to reproduce first

Duplicate scenario revision or missing required claim rejects catalog activation. 

Query AS-04, attempt an unsupported duplicate and open an older revision. Verify the prior expected outcomes did not change. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.

## Recovery sequence

1. Identify which part of the operation completed. Index by catalog version, scenario ID and revision. Keep expected predicates under independent review and separate from controller labels.
2. Keep the active catalog unchanged and require a unique version for revised scenario content.
3. Retry from a verified context. The historical query remains stable. Reject the duplicate. Current catalog lists the intended active version and all mandatory assumptions.
4. Compare exported IDs with the reviewed scenario inventory and identify uncovered claims. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
