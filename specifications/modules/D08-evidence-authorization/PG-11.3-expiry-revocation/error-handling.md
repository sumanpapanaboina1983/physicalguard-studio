# PG-11.3 · error and recovery

**Proposed diagnostic** — `CURRENT_USE_DENIED`

Observed progression — issued → use evaluated → expired or revoked.

## Failure to reproduce first

Restoring a control or changing filters cannot resurrect a revoked passport. Reproduce a lost CTRL-03 binding. Never infer current usability from an earlier approved flag alone.

Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.

## Recovery sequence

1. Identify which part of the operation completed. Make revocation append-only and idempotent per request. Expire cached projections at the earliest relevant dependency boundary. Return unavailable if live facts cannot be checked.
2. Expose the current reason and the separate historical record. A revoked authorization requires a fresh decision.
3. Retry from a verified context. Only the first time is valid. Revocation stays effective across restoration. Loss of a required control must also block current use before expiry.
4. Advance an independent test clock and compare historical record with use-time answers. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
