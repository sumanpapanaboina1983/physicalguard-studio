# PG-21 · error and recovery

**Proposed diagnostic** — `STALE_OBSERVATION`

Observed progression — observation → proposal → validated → delegated.

## Failure to reproduce first

Unsupported actions or stale observation produce no execution and a reason. 

Swap v1 and v2 under the same world snapshot. Match proposed motions to the controller contract, then deny both in a fake interceptor and require zero sends. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.

## Recovery sequence

1. Identify which part of the operation completed. Pin controller version, parameters and random stream per run. Keep pending intents separate from actual actuation and observation history.
2. Discard the intent and request a current frame. Never extrapolate a command from stale position.
3. Retry from a verified context. Expose differing controller behavior without changing policy. An invalid sensor input must yield a diagnostic without a simulated action.
4. Compare proposals to declared action schema without reading final controller success. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
