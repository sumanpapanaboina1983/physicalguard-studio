# PG-09.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-09.2-evidence-trust.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Take a valid-looking digest and change provenance from verified observer to browser fixture. Then remove EV-104 from a complete-looking set.
2. Compare dimension outcomes to a hand-authored evidence table and the raw source. Neither can count as trusted proof. Preserve raw record labels, distinguish untrusted source from missing record and show the relevant gate reason.
3. Remove EV-104 after an eligible read then refresh directly. Replace a verified observation with an identical untrusted fixture and compare the distinct blockers. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Explain the failed trust dimension and require a fresh verified observation. Never upgrade a browser declaration automatically.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-09.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
