# PG-10.1 · error and recovery

**Proposed diagnostic** — `GATE_HELD`

Observed progression — facts loaded → obligations resolved → eligible or held.

## Failure to reproduce first

Missing reused record, expired proof, stale policy, unknown requirement or unbound control forces hold. 

Remove each requirement in isolation then two together and compare with a cold independent recomputation. A complete suite must still hold if a required assumption is missing. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.

## Recovery sequence

1. Identify which part of the operation completed. Persist a scoped assessment snapshot and immutable input list. Never read eligibility from a client flag. Resolve clock and authorization from trusted services.
2. List each unmet obligation with its source. Recompute against a fresh snapshot after remediation.
3. Retry from a verified context. Complete case returns eligible without issuing a passport. All single omissions hold with matching reason. Reordering records does not change verdict.
4. Independently remove each prerequisite and compare cold and incremental gate decisions. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
