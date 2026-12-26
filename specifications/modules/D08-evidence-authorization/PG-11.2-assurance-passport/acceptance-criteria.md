# PG-11.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F067-01 | TS-F067-01 | Rerunning a standard test after approval leaves original evidence IDs unchanged in exported history. | Compare original and later as-issued JSON bytes, then query both site scopes. |
| AC-F067-02 | TS-F067-02 | Attempted use at Warehouse B is denied while the original Warehouse A record stays visible. | Export approved v2, rerun RT-1 with a different evidence ID and compare original and later export bytes. Confirm use-time status is computed independently. |
| AC-F067-03 | TS-F067-03 | Canonical record and E remain unchanged. Current applicability is separate. Warehouse B denial preserves the earlier A authorization history. | Issue the v2 passport using evidence set E. Capture canonical export. Repeat RT-1 with a new evidence ID and export the original passport again. |
| AC-F067-04 | TS-F067-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F067-05 | TS-F067-05 | The original references remain visible and identical. The distinct current-use check may deny. Do not mutate the printable body. Canonical record and E remain unchanged. Current applicability is separate. Warehouse B denial preserves the earlier A authorization history. | Open the two historical records. Export the same issuance before and after a rerun and request use in Warehouse B. |
| AC-F067-06 | TS-F067-06 | Block the export if original references cannot be verified. Do not substitute newer evidence. | Export approved v2, rerun RT-1 with a different evidence ID and compare original and later export bytes. Confirm use-time status is computed independently. Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-11.2-C01 | issuedEvidence=EV-104, currentEvidence=EV-104, site=A | exported=EV-104, scopeMatches=true |
| PG-11.2-C02 | issuedEvidence=EV-104, currentEvidence=EV-202, site=A | exported=EV-104, scopeMatches=true |
| PG-11.2-C03 | issuedEvidence=EV-104, currentEvidence=EV-202, site=B | exported=EV-104, scopeMatches=false |
| PG-11.2-C04 | issuedEvidence=EV-105, currentEvidence=EV-106, site=B | exported=EV-105, scopeMatches=false |

Serialize historical fields deterministically. Use the single evidence ID in the matrix as a representative member of the immutable list. Never join to latest outcomes while exporting. Render current scope match and effective validity in a separate panel. Warehouse B requires its own assessment and cannot change historical A bytes. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
