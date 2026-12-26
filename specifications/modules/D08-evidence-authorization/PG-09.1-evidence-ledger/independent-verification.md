# PG-09.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-09.1-evidence-ledger.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Submit the same run and assertion twice. Change the verdict under the original key, then submit an independently executed run.
2. Rebuild the evidence list from raw trace receipts and compare IDs and original results. Return the original evidence ID on identical retry. Reject modified content. New run obtains a distinct ID while original bytes remain stable.
3. Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Retain the original bytes, reject the replacement and request a distinct upstream run or explicit correction.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-09.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
