# D01-F04 · error and recovery

**Proposed diagnostic** — `SAMPLE_MISMATCH`

Observed progression — selected → awaiting sample → current or stale.

## Failure to reproduce first

A missing sample displays unknown, never the previous robot value. 

Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.

## Recovery sequence

1. Identify which part of the operation completed. Store per-robot last frame and active selection within the workspace generation. Clear stale focus and cached trails on reset.
2. Keep the current robot selected, clear the current pose and wait for its own fresh frame.
3. Retry from a verified context. Map selection remains Relay. Inspector displays unavailable position and never copies Atlas values. Reconnecting Relay updates exactly its own marker.
4. Read selected pose and timestamp against a separate per-robot trace. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
