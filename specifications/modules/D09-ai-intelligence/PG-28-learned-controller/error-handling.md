# PG-28 · error and recovery

**Proposed diagnostic** — `INVALID_TENSOR`

Observed progression — artifact verified → tensor validated → intent decoded.

## Failure to reproduce first

Missing weights, incompatible dimensions or invalid output disables inference and labels any fallback. 

Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.

## Recovery sequence

1. Identify which part of the operation completed. Keep model manifest, normalization revision, reference vectors and decoder bounds together. Remove unlicensed weights and clearly label any recorded output.
2. Disable inference for this model revision and use a clearly labeled non-learned option only on request.
3. Retry from a verified context. Check tolerance against a separately saved reference. Invalid variants disable the adapter. Show actual fallback source and record zero model-driven dispatches.
4. Compare output to a trusted reference tensor and confirm no direct dispatch. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
