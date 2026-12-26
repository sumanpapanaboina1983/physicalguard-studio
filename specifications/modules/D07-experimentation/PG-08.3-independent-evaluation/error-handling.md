# PG-08.3 · error and recovery

**Proposed diagnostic** — `MISSING_OBSERVATION`

Observed progression — trace pinned → facts extracted → assertions evaluated.

## Failure to reproduce first

Deleting a required observation or truncating the trace prevents pass even if controller declares success. 

Invert the planner success flag with frames unchanged, then remove the latch sample. Compare the verdict, reason and run provenance after each mutation. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.

## Recovery sequence

1. Identify which part of the operation completed. Version evaluator and predicates with the raw run digest and cutoff. Store reason codes and exact failing frame references. Never consume expected output as an input to the controller.
2. Return inconclusive for unsupported assertions. Preserve observed violations and explicitly identify missing frames.
3. Retry from a verified context. First fails the enforcement assertion even with a success flag. Second is inconclusive. Confirm evaluator consumes immutable trace data only.
4. Mutate controller success flag alone and confirm independent verdict unchanged. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
