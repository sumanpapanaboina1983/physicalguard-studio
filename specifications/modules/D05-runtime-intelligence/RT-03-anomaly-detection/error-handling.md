# RT-03 · error and recovery

**Proposed diagnostic** — `TELEMETRY_GAP`

Observed progression — normal → deviation detected → open → recovery checked.

## Failure to reproduce first

A telemetry gap is unknown and cannot close a prior finding. 

Drive 149, 150, 151 and 160 cm through the monitor in order and insert a telemetry gap after the first exceedance. Count incident and proposal creation separately. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Index episodes by robot, route, epoch and opening sequence. Persist the threshold revision and peak observation reference for replay.
2. Show unknown signal quality and preserve the prior incident. Require fresh measurements before resolving it.
3. Retry from a verified context. Open exactly once at the third sample. Retain the open incident through missing data. Report telemetry quality separately from alert state.
4. Check the first threshold crossing against an independent sample table. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
