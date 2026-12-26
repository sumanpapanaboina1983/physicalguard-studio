# PG-11.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F068-01 | TS-F068-01 | A record valid immediately before expiry is invalid exactly at expiry and history remains available. | Advance an independent test clock and compare historical record with use-time answers. |
| AC-F068-02 | TS-F068-02 | Restoring a control or changing filters cannot resurrect a revoked passport. | Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial. |
| AC-F068-03 | TS-F068-03 | Only the first time is valid. Revocation stays effective across restoration. Loss of a required control must also block current use before expiry. | Use an injected clock at validUntil minus 1 ms, exactly validUntil and 1 ms later. Independently revoke an otherwise fresh record and restore CTRL-03. |
| AC-F068-04 | TS-F068-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F068-05 | TS-F068-05 | The original references remain visible and identical. The distinct current-use check may deny. Do not mutate the printable body. Only the first time is valid. Revocation stays effective across restoration. Loss of a required control must also block current use before expiry. | Open the two historical records. Export the same issuance before and after a rerun and request use in Warehouse B. |
| AC-F068-06 | TS-F068-06 | Expose the current reason and the separate historical record. A revoked authorization requires a fresh decision. | Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial. Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-11.3-C01 | nowMs=99, expiresMs=100, revoked=false, control=true | usable=true, reason=clear |
| PG-11.3-C02 | nowMs=100, expiresMs=100, revoked=false, control=true | usable=false, reason=expired |
| PG-11.3-C03 | nowMs=101, expiresMs=100, revoked=false, control=true | usable=false, reason=expired |
| PG-11.3-C04 | nowMs=50, expiresMs=100, revoked=true, control=true | usable=false, reason=revoked |
| PG-11.3-C05 | nowMs=50, expiresMs=100, revoked=false, control=false | usable=false, reason=control |

Reject revoked records first, enforce the half-open validity interval and re-evaluate required bindings, proof expiry and policy status on every requested use. Append explicit reasoned revocations and require fresh review after revocation. Restoring a missing control never undoes a revoke event. Preserve issuance history. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
