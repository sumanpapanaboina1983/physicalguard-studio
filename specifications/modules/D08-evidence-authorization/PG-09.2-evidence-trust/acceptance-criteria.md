# PG-09.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F064-01 | TS-F064-01 | A previously passing test can display expired for the current scope while history still reads passed. | Compare dimension outcomes to a hand-authored evidence table and the raw source. |
| AC-F064-02 | TS-F064-02 | Valid digest alone or client-supplied verdict cannot confer sufficient trust. | Remove EV-104 after an eligible read then refresh directly. Replace a verified observation with an identical untrusted fixture and compare the distinct blockers. |
| AC-F064-03 | TS-F064-03 | Neither can count as trusted proof. Preserve raw record labels, distinguish untrusted source from missing record and show the relevant gate reason. | Take a valid-looking digest and change provenance from verified observer to browser fixture. Then remove EV-104 from a complete-looking set. |
| AC-F064-04 | TS-F064-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F064-05 | TS-F064-05 | Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action. Neither can count as trusted proof. Preserve raw record labels, distinguish untrusted source from missing record and show the relevant gate reason. | Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay. |
| AC-F064-06 | TS-F064-06 | Explain the failed trust dimension and require a fresh verified observation. Never upgrade a browser declaration automatically. | Remove EV-104 after an eligible read then refresh directly. Replace a verified observation with an identical untrusted fixture and compare the distinct blockers. Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-09.2-C01 | exists=true, verified=true, applicable=true, passed=true | sufficient=true, reason=clear |
| PG-09.2-C02 | exists=false, verified=true, applicable=true, passed=true | sufficient=false, reason=missing |
| PG-09.2-C03 | exists=true, verified=false, applicable=true, passed=true | sufficient=false, reason=trust |
| PG-09.2-C04 | exists=true, verified=true, applicable=false, passed=true | sufficient=false, reason=scope |
| PG-09.2-C05 | exists=true, verified=true, applicable=true, passed=false | sufficient=false, reason=outcome |

Determine source trust, method sufficiency and target applicability independently. A signed-looking client value, replay label or original pass alone is insufficient. Evaluate against the required trust level for the simulated scenario. Show each dimension and reason. Missing EV-104 must invalidate the reuse projection. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
