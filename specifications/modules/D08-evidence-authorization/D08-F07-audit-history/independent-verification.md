# D08-F07 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D08-F07-audit-history.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Commit a candidate, roll back a review and retry its successful replacement twice. Reload via a two-row audit cursor.
2. Reconcile committed entity changes and audit sequence on separate reads. Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps.
3. Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Roll back the associated business mutation, preserve the request key and retry through the complete transaction.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D08-F07/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
