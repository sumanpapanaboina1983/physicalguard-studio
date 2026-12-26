# PG-07 · error and recovery

**Proposed diagnostic** — `CUSTODY_UNCERTAIN`

Observed progression — at source → grasped → carried → released → verified.

## Failure to reproduce first

Crossing a boundary without observed grasp never marks stock delivered. 

Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.

## Recovery sequence

1. Identify which part of the operation completed. Freeze the layout and initial object poses into the snapshot. Keep inventory transitions indexed by object and observation sequence. Reject duplicate delivery events.
2. Freeze inventory confirmation and flag the uncertain parcel. Rebuild from observed contacts or use a fresh run.
3. Retry from a verified context. First case leaves inventory unchanged. Second transfers the parcel once. Inspect both source and destination counts and verify total stock is conserved.
4. Compare pose and contact log to a second geometric check independent of the renderer. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
