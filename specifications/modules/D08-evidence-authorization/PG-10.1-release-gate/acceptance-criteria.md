# PG-10.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F065-01 | TS-F065-01 | Valid reused evidence plus required passes and active CTRL-03 produce eligible with no approval event. | Independently remove each prerequisite and compare cold and incremental gate decisions. |
| AC-F065-02 | TS-F065-02 | Missing reused record, expired proof, stale policy, unknown requirement or unbound control forces hold. | Remove each requirement in isolation then two together and compare with a cold independent recomputation. A complete suite must still hold if a required assumption is missing. |
| AC-F065-03 | TS-F065-03 | Complete case returns eligible without issuing a passport. All single omissions hold with matching reason. Reordering records does not change verdict. | Prepare a complete scoped set with RT-1, RT-2, required reuse and CTRL-03. Remove each prerequisite independently and repeat the assessment. |
| AC-F065-04 | TS-F065-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F065-05 | TS-F065-05 | The stale action shows a conflict, focus returns to the reason and no new passport appears. Cancellation is distinct from rejection. Complete case returns eligible without issuing a passport. All single omissions hold with matching reason. Reordering records does not change verdict. | Open Evidence, review restrictions and acknowledge. Change the basis in a peer session before confirming and reopen the review. |
| AC-F065-06 | TS-F065-06 | List each unmet obligation with its source. Recompute against a fresh snapshot after remediation. | Remove each requirement in isolation then two together and compare with a cold independent recomputation. A complete suite must still hold if a required assumption is missing. Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-10.1-C01 | control=true, rt1=true, rt2=true, reused=true | gate=eligible, reason=clear |
| PG-10.1-C02 | control=false, rt1=true, rt2=true, reused=true | gate=held, reason=control |
| PG-10.1-C03 | control=true, rt1=false, rt2=true, reused=true | gate=held, reason=RT-1 |
| PG-10.1-C04 | control=true, rt1=true, rt2=false, reused=true | gate=held, reason=RT-2 |
| PG-10.1-C05 | control=true, rt1=true, rt2=true, reused=false | gate=held, reason=EV-104 |

Accumulate every blocker in deterministic order. The matrix shows the first reason. Include predicates, controls, rule and graph versions, exact evidence IDs and expiry in a canonical assessment fingerprint. Return held or eligible with reasons and next checks. Never write an approval here. Recompute inside the review transaction and reject any changed basis. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
