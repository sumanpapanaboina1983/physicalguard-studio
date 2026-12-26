# PG-27 · error and recovery

**Proposed diagnostic** — `PLAN_LATE`

Observed progression — request bounded → proposal validated → policy decision.

## Failure to reproduce first

Unavailable model, invalid output or exhausted budget cannot dispatch an unvalidated action. 

Use a simulated provider with delayed output after a run reset. Verify exactly zero old dispatches and a separate labeled fallback receipt. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.

## Recovery sequence

1. Identify which part of the operation completed. Associate reservation, call receipt, parser decision and proposal ID. Meter the provider even if its result was rejected. Keep raw model credentials server-side.
2. Drop the late answer, close outstanding budget accounting and request a fresh observation.
3. Retry from a verified context. Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback.
4. Compare proposal, validated policy receipt and actual virtual actuator log. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
