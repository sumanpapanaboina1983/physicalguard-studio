# D00-F06 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F006-01 | TS-F006-01 | Pinned input produces identical reason codes in Node and the browser adapter. | Replay a saved fixture from a clean process without network. |
| AC-F006-02 | TS-F006-02 | Importing DOM, cloud SDK or model packages into the core fails the boundary test. | Change the process timezone, wall clock and property order. Compare normalized verdicts and run a dependency scan that fails on a browser import. |
| AC-F006-03 | TS-F006-03 | Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too. | Freeze input with missing site. Run the identical JSON through the domain package under Node and the Studio adapter with different wall clocks. |
| AC-F006-04 | TS-F006-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F006-05 | TS-F006-05 | Compare normalized outcome, reason order and number of committed mutations. Do not attach a UI dependency to the pure package. Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too. | Run the headless adapter in a new Node process and send the same scoped fixture through the browser bridge. |
| AC-F006-06 | TS-F006-06 | Remove browser or AWS imports from the core and move them to the calling adapter. Recheck the same normalized fixture in both runtimes. | Change the process timezone, wall clock and property order. Compare normalized verdicts and run a dependency scan that fails on a browser import. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F06-C01 | siteKnown=true, proofExists=true, nowMs=9, expiresMs=10 | verdict=eligible, reason=clear |
| D00-F06-C02 | siteKnown=false, proofExists=true, nowMs=9, expiresMs=10 | verdict=held, reason=context |
| D00-F06-C03 | siteKnown=true, proofExists=false, nowMs=9, expiresMs=10 | verdict=held, reason=missing |
| D00-F06-C04 | siteKnown=true, proofExists=true, nowMs=10, expiresMs=10 | verdict=held, reason=expired |

Normalize snapshot and evidence references once. For the small boundary fixture all unrelated predicates are satisfied. Return reason codes without performing writes. Invoke the same pure evaluation from Node and the Studio bridge. Keep presentation labels out of equality checks and reject dependencies on window, AWS or LLM packages. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
