# D01-F03 · error and recovery

**Proposed diagnostic** — `WEBGL_LOST`

Observed progression — subscribed → rendered → switched → disposed.

## Failure to reproduce first

Loss of WebGL switches to 2D with a source notice, never duplicate frames. 

Pause on a latch change, force WebGL loss and compare projected object IDs, position and tick to the stored frame through the plan fallback. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.

## Recovery sequence

1. Identify which part of the operation completed. Keep camera and active renderer local to the viewport. Read poses only from the trace adapter. Neither renderer advances authoritative time.
2. Unmount the old renderer and draw the same accepted frame in plan view. Restore the twin only after an explicit retry.
3. Retry from a verified context. Same cursor and cargo in both views. A single plan renderer takes over and no new run or duplicate animation loop appears.
4. Compare visible coordinates with the pinned trace on both renderers. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
