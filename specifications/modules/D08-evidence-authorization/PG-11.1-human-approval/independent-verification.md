# PG-11.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-11.1-human-approval.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Two tabs open the same eligible fingerprint. Change a control before confirming tab A. Refresh tab B and reject with a reason.
2. Race two writes on separate connections and independently count committed decisions. A receives stale conflict. B can reject only against a fresh reviewable state. Neither path produces an approved passport. Repeat valid approval with one key to test idempotency.
3. Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Clear the acknowledgment, return a conflict and show the changed prerequisites before another decision.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-11.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
