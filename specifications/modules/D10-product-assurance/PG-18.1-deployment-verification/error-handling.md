# PG-18.1 · error and recovery

**Proposed diagnostic** — `PUBLIC_UNAVAILABLE`

Observed progression — preview tested → public probe → health monitored.

## Failure to reproduce first

Password gate, sleeping unavailable backend or missing worker asset blocks ship even if HTTP returns 200. 

Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.

## Recovery sequence

1. Identify which part of the operation completed. Keep URL, timestamp, build hash, region, browser and observed dependency status with the rollback receipt. Keep operational logs private.
2. Escalate the failed URL, check backend readiness and restore the approved revision before retesting in a new profile.
3. Retry from a verified context. Verify exact submitted revision and stored run. Reject the broken preview even when the root returns 200. Do not disrupt the public deployment.
4. Repeat from an independent network and inspect application build stamp. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
