# D00-F02 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F002-01 | TS-F002-01 | A fresh Claude session discovers aws-amplify and its action links to an actual revision. | Match the preserved invocation to the repository diff and installation transcript. |
| AC-F002-02 | TS-F002-02 | Installation alone or a screenshot with credentials cannot satisfy usage. | Have another reader find the exact changed file using the recorded session. Repeat against the adjacent commit and require a mismatch. |
| AC-F002-03 | TS-F002-03 | Both sets remain incomplete. Provide a sanitized invocation for the same change and have the reviewer reproduce skill discovery independently. | Give the reviewer an install transcript and a diff without an invocation. Add an invocation pointing to another commit. |
| AC-F002-04 | TS-F002-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F002-05 | TS-F002-05 | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. Both sets remain incomplete. Provide a sanitized invocation for the same change and have the reviewer reproduce skill discovery independently. | Review the local artifact from a clean checkout, then open any public links in a signed-out context appropriate to their audience. |
| AC-F002-06 | TS-F002-06 | Inspect the active CLI and session, restart Claude Code, then capture a genuine matching invocation. Never reconstruct proof from memory. | Have another reader find the exact changed file using the recorded session. Repeat against the adjacent commit and require a mismatch. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F02-C01 | installed=true, invoked=true, sameCommit=true, redacted=true | proof=linked, reason=clear |
| D00-F02-C02 | installed=true, invoked=false, sameCommit=true, redacted=true | proof=incomplete, reason=unused |
| D00-F02-C03 | installed=false, invoked=true, sameCommit=true, redacted=true | proof=incomplete, reason=install |
| D00-F02-C04 | installed=true, invoked=true, sameCommit=false, redacted=true | proof=incomplete, reason=revision |
| D00-F02-C05 | installed=true, invoked=true, sameCommit=true, redacted=false | proof=rejected, reason=sensitive |

Capture a real Amplify skill invocation, repository diff, command result and commit. Compare the invocation target with the diff, keeping installation and usage distinct. Inspect for identifiers and credentials before copying. Quarantine sensitive proof ahead of evaluating completeness. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
