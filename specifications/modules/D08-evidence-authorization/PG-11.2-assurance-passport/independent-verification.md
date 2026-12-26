# PG-11.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-11.2-assurance-passport.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Issue the v2 passport using evidence set E. Capture canonical export. Repeat RT-1 with a new evidence ID and export the original passport again.
2. Compare original and later as-issued JSON bytes, then query both site scopes. Canonical record and E remain unchanged. Current applicability is separate. Warehouse B denial preserves the earlier A authorization history.
3. Export approved v2, rerun RT-1 with a different evidence ID and compare original and later export bytes. Confirm use-time status is computed independently. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Block the export if original references cannot be verified. Do not substitute newer evidence.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-11.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
