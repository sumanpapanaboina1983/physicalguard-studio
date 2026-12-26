# RT-02 · error and recovery

**Proposed diagnostic** — `NO_VALID_SEGMENT`

Observed progression — pose transformed → segment selected → offset measured.

## Failure to reproduce first

Zero-length segment or missing pose cannot report a false zero deviation. 

Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Retain route revision, sample sequence, closest segment index and offset in metres. Drop caches on a map-frame or route change.
2. Suppress deviation classification, identify the missing map frame or invalid route and wait for corrected geometry.
3. Retry from a verified context. Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor.
4. Use hand-computed line, bend, endpoint and degenerate examples. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
