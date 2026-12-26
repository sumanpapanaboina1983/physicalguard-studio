# PG-11.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-11.3-expiry-revocation.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use an injected clock at validUntil minus 1 ms, exactly validUntil and 1 ms later. Independently revoke an otherwise fresh record and restore CTRL-03.
2. Advance an independent test clock and compare historical record with use-time answers. Only the first time is valid. Revocation stays effective across restoration. Loss of a required control must also block current use before expiry.
3. Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Expose the current reason and the separate historical record. A revoked authorization requires a fresh decision.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-11.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
