# RT-08 · error and recovery

**Proposed diagnostic** — `FRAME_UNMAPPED`

Observed progression — recording checked → frame normalized → replayed.

## Failure to reproduce first

An unknown transform is quarantined. No hardware publishers or credentials are loaded. 

Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Capture recording digest, transform revision, topic and source timestamp. Use only local test material and no device credentials.
2. Quarantine that sample, identify its source coordinate frame and replay only with a reviewed mapping.
3. Retry from a verified context. First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints.
4. Replay the same recording through a reference transform and compare poses. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
