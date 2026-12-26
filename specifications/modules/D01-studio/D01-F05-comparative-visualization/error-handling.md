# D01-F05 · error and recovery

**Proposed diagnostic** — `UNMATCHED_RUNS`

Observed progression — pair selected → comparability checked → aligned → inspected.

## Failure to reproduce first

Unequal seed or site discloses confounding variables. Timestamp jitter alone never creates discovery. 

Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.

## Recovery sequence

1. Identify which part of the operation completed. Keep pair IDs and alignment anchors as view state. Preserve both source traces and display offsets independently of stored event time.
2. List the differing site, seed or input and allow the user to launch a compatible new pair. Preserve both originals.
3. Retry from a verified context. Ignore timing jitter alone. Pin the genuine difference to its frame. Show a non-comparable warning after the seed change.
4. Compare visible first difference with independently labeled event IDs. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
