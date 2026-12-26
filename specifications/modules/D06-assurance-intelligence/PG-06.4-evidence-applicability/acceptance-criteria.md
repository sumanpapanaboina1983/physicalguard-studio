# PG-06.4 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F055-01 | TS-F055-01 | A camera test with equal required inputs applies after an unrelated controller change. | Hand-label a cross-product of same, changed, missing and expired dimensions. |
| AC-F055-02 | TS-F055-02 | At validUntil or on a missing fingerprint the check fails closed even if the original test passed. | Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set. |
| AC-F055-03 | TS-F055-03 | Only the first is applicable. Provide independent expiry and identity reasons and keep the original passed result visible in all three cases. | Use identical camera fingerprints at expiry minus 1 ms and at expiry. Repeat with missing fingerprint and a valid earlier timestamp. |
| AC-F055-04 | TS-F055-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F055-05 | TS-F055-05 | Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action. Only the first is applicable. Provide independent expiry and identity reasons and keep the original passed result visible in all three cases. | Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay. |
| AC-F055-06 | TS-F055-06 | Reject reuse, expose the missing dependency and revalidate from a complete observation. | Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set. Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-06.4-C01 | fingerprint=true, requiredEqual=true, nowMs=99, validUntilMs=100 | applicable=true, reason=clear |
| PG-06.4-C02 | fingerprint=false, requiredEqual=true, nowMs=10, validUntilMs=100 | applicable=false, reason=unknown |
| PG-06.4-C03 | fingerprint=true, requiredEqual=false, nowMs=10, validUntilMs=100 | applicable=false, reason=dependency |
| PG-06.4-C04 | fingerprint=true, requiredEqual=true, nowMs=100, validUntilMs=100 | applicable=false, reason=expired |

Ignore a difference only where a reviewed dependency declaration proves irrelevance. Treat unspecified dimensions as unknown. Check issuedAt inclusive and validUntil exclusive. Return per-dimension explanations and an aggregate result. In the matrix issuedAt is zero. Applicability alone cannot raise the trust level of an observation. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
