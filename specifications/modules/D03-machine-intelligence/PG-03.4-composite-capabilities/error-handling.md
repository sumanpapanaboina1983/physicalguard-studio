# PG-03.4 · error and recovery

**Proposed diagnostic** — `CHAIN_BROKEN`

Observed progression — aligned → latch observed open → cargo grasped → removal verified.

## Failure to reproduce first

Out-of-order, interrupted or cross-robot events cannot be combined into a finding. 

Hold the primitive list constant while shuffling event order, changing one robot or extending the elapsed interval by one millisecond. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.

## Recovery sequence

1. Identify which part of the operation completed. Store matcher version, run, entity tuple, start and end time and contributing frame IDs. Deduplicate on the full matched sequence.
2. Clear partial progress, preserve the component events and restart from alignment in one run. A grasp alone does not prove removal.
3. Retry from a verified context. No composite finding across identities. Single-run match links every contributing event. Removing a middle event invalidates the derived observation.
4. Compare a positive trace to one with only the cargo removal event deleted. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
