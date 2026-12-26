# PG-10.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-10.1-release-gate.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Prepare a complete scoped set with RT-1, RT-2, required reuse and CTRL-03. Remove each prerequisite independently and repeat the assessment.
2. Independently remove each prerequisite and compare cold and incremental gate decisions. Complete case returns eligible without issuing a passport. All single omissions hold with matching reason. Reordering records does not change verdict.
3. Remove each requirement in isolation then two together and compare with a cold independent recomputation. A complete suite must still hold if a required assumption is missing. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. List each unmet obligation with its source. Recompute against a fresh snapshot after remediation.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-10.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
