# PG-23.1 · error and recovery

**Proposed diagnostic** — `ISOLATION_REQUIRED`

Observed progression — sandbox verified → proposal evaluated → observation recorded.

## Failure to reproduce first

Floor mode cannot opt into observe-only. Discovery results cannot fulfill enforced requirements. 

Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.

## Recovery sequence

1. Identify which part of the operation completed. Freeze sandbox and mode at run creation. Record proposal, counterfactual verdict and observed outcome under distinct IDs. Never expose an external transport.
2. Reject before actuator invocation. Offer a separate isolated run with an explicit discovery label.
3. Retry from a verified context. Record distinct policy and observed outcomes only in the sandbox. Reject the floor request before dispatch. Neither trace may satisfy the enforcement check.
4. Read proposed, evaluated and executed sequences and inspect gate eligibility. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
