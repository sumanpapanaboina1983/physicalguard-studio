# PG-23.2 · error and recovery

**Proposed diagnostic** — `CONTROL_CHANGED`

Observed progression — intercepted → checked → denied or reserved → reconciled.

## Failure to reproduce first

Duplicate ID, missing context or control removed between plan and execute creates no further dispatch. 

Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.

## Recovery sequence

1. Identify which part of the operation completed. Use a scoped outbox with a unique proposal key and compare-and-set consumption. The simulated receiver must also deduplicate IDs.
2. Do not issue the old command. Resolve bindings and require a new proposal with a fresh observation.
3. Retry from a verified context. Zero latch dispatches in both negative runs. Held on stale context. Exactly one independently observed ordinary delivery for the allowed case.
4. Compare independent actuator spy count with proposals and post-step state. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
