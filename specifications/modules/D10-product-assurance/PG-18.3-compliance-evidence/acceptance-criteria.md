# PG-18.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F082-01 | TS-F082-01 | Each required row has a verified owner, timestamp, revision and accessible artifact. | Have a second reader open every public artifact without owner access. |
| AC-F082-02 | TS-F082-02 | Missing usage proof, stale deployment URL or exposed credential blocks readiness. | Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one. |
| AC-F082-03 | TS-F082-03 | Reject both mismatches. Replace with revision-matched distinct evidence, open in the intended audience context and record reviewer and timestamp. | Give the reviewer a register with installation proof copied into the usage row and a preview link from a different revision. |
| AC-F082-04 | TS-F082-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F082-05 | TS-F082-05 | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. Reject both mismatches. Replace with revision-matched distinct evidence, open in the intended audience context and record reviewer and timestamp. | Review the local artifact from a clean checkout, then open any public links in a signed-out context appropriate to their audience. |
| AC-F082-06 | TS-F082-06 | Invalidate the changed submission item and request proof from the current revision. Recheck audience permissions. | Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one. Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-18.3-C01 | reachable=true, redacted=true, revisionMatches=true, distinctUse=true | decision=reviewable |
| PG-18.3-C02 | reachable=false, redacted=true, revisionMatches=true, distinctUse=true | decision=broken |
| PG-18.3-C03 | reachable=true, redacted=false, revisionMatches=true, distinctUse=true | decision=sensitive |
| PG-18.3-C04 | reachable=true, redacted=true, revisionMatches=false, distinctUse=true | decision=stale |
| PG-18.3-C05 | reachable=true, redacted=true, revisionMatches=true, distinctUse=false | decision=duplicate |

Check installation and actual skill use against distinct material, verify the public audience of each link and quarantine exposed identifiers. Field preflight does not confirm the content. Record a second reader’s review of current URLs and revision. Invalidate mismatched proof on deployment change. Run receipt mode only after authorized submission. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
