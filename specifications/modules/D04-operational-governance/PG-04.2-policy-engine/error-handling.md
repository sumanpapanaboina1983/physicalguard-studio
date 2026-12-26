# PG-04.2 · error and recovery

**Proposed diagnostic** — `MISSING_CONTEXT`

Observed progression — context resolved → rules matched → verdict.

## Failure to reproduce first

Overlapping allow cannot defeat matching deny. Absent control yields no permit. 

Permute matching permit and denial rules and compare all outcomes. Remove context, then restore only the required control. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.

## Recovery sequence

1. Identify which part of the operation completed. Keep evaluation pure. Bind a decision receipt to request digest, snapshot and policy revision. Store it only through the caller’s audit transaction.
2. Hold the request, expose missing facts and evaluate a new complete request before allowing any action.
3. Retry from a verified context. Deny both overlapping cases. Missing required context holds. Ordinary retrieval permits under the allowed rule. Compare reasons and zero decision side effects.
4. Run hand-authored truth table in both rule orders without importing evaluator code. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
