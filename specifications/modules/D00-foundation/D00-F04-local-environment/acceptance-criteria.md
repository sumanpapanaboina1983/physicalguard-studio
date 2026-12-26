# D00-F04 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F004-01 | TS-F004-01 | Two isolated namespaces start with two machines and five seeded evidence items each. | Read both scopes directly after restart and compare with seed manifest. |
| AC-F004-02 | TS-F004-02 | Resetting one workspace never deletes another workspace or cloud data. | Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes. |
| AC-F004-03 | TS-F004-03 | Reject the old generation, preserve B byte for byte and show A the two seed machines with no v2 approval. | Start guest A and guest B. Create a v2 run in A. Delay its last write, reset A, then deliver that write. |
| AC-F004-04 | TS-F004-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F004-05 | TS-F004-05 | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. Reject the old generation, preserve B byte for byte and show A the two seed machines with no v2 approval. | Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset. |
| AC-F004-06 | TS-F004-06 | Abort the partial transaction, preserve the previous workspace, and retry with the same signed seed revision or verified local digest. | Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F04-C01 | operation=read, generation=1, requestGeneration=1 | result=ready, nextGeneration=1 |
| D00-F04-C02 | operation=reset, generation=1, requestGeneration=1 | result=seeded, nextGeneration=2 |
| D00-F04-C03 | operation=write, generation=2, requestGeneration=1 | result=stale, nextGeneration=2 |
| D00-F04-C04 | operation=reset, generation=3, requestGeneration=2 | result=stale, nextGeneration=3 |

Compare generation under a lock before writes. Reset rotates generation, cancels jobs and replaces only this namespace in one transaction. Read back two robot identities and five baseline evidence entries, and discard any callback from an earlier generation. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
