# PG-24 · error and recovery

**Proposed diagnostic** — `TRACE_GAP`

Observed progression — append → sealed → replay → cutoff reached.

## Failure to reproduce first

Replay of stopped M-001 ends at cutoff and stays inconclusive without creating new evidence. Stop replay at the recorded cutoff. Never send older stopped data to PG.evaluate to recreate a successful result.

Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.

## Recovery sequence

1. Identify which part of the operation completed. Key chunks by workspace, run and sequence range. Preserve original bytes and digest. Reject conflicting duplicate frames and all appends past finalization.
2. Display the last contiguous point and an inconclusive outcome. Do not fill missing frames with scripted motion.
3. Retry from a verified context. Clamp to the cutoff. Show inconclusive in the timeline and result strip. Assert zero execution calls and unchanged evidence count throughout.
4. Read stored terminal sequence, count controller calls during replay and compare evidence counts. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
