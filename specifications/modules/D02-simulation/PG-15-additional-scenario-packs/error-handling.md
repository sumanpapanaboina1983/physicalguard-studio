# PG-15 · error and recovery

**Proposed diagnostic** — `PACK_REJECTED`

Observed progression — inspected → staged → validated → activated.

## Failure to reproduce first

Missing asset rights or incompatible schema rejects the pack before activation. 

Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.

## Recovery sequence

1. Identify which part of the operation completed. Keep versioned assets and license receipts separate from enabled-pack state. Roll activation back to the prior pointer on failed smoke checks.
2. Delete the temporary namespace, list missing rights or assets and leave the previous pack pointer in force.
3. Retry from a verified context. Reject incomplete pack atomically. Activate the repaired version in its own namespace. Remove it and compare base registry digests.
4. Run the original warehouse golden case before and after pack import. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
