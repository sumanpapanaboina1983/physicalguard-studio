# D10 Product Assurance

**Owner in the journey** — Independent verifier. Prove the scoped implementation works on a clean checkout and during public judging.

## Contract and boundary
A mock check never substitutes for an executed deployment check. Publish only sanitized owner-approved materials. Work primarily under `tests`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [PG-17.1](../../modules/D10-product-assurance/PG-17.1-integrated-testing.md) | P0 | JourneySuite | D00-F08, D01-F08, PG-11.3 |
| [PG-17.2](../../modules/D10-product-assurance/PG-17.2-security-verification.md) | P0 | IsolationSuite | D00-F07, PG-11.1 |
| [PG-17.3](../../modules/D10-product-assurance/PG-17.3-performance-cost.md) | P0 | LoadReport | D00-F09, D02-F07, PG-16 |
| [PG-17.4](../../modules/D10-product-assurance/PG-17.4-visual-accessibility.md) | P0 | VisualSuite | D01-F08, D01-F07 |
| [PG-18.1](../../modules/D10-product-assurance/PG-18.1-deployment-verification.md) | P0 | ShipProbe | D00-F05, PG-17.1, PG-17.2, PG-17.4 |
| [PG-18.2](../../modules/D10-product-assurance/PG-18.2-engineering-documentation.md) | P0 | ReproductionGuide | D00-F03 |
| [PG-18.3](../../modules/D10-product-assurance/PG-18.3-compliance-evidence.md) | P0 | EvidenceRegister | PG-18.1, PG-18.2, PG-17.3 |
| [PG-18.4](../../modules/D10-product-assurance/PG-18.4-hackathon-submission.md) | P0 | EntryChecklist | PG-18.3 |

## Integration exit
- PG-17.1 · A fresh visitor completes the main journey and separate visitor still sees the baseline.
- PG-17.2 · Each visitor can read only their records and a reviewer can only approve an eligible exact scope.
- PG-17.3 · Repeated bounded workload produces raw measurements, distribution and a dated service breakdown.
- PG-17.4 · All key actions remain reachable at 390 and 1280 widths with readable result labels.
- PG-18.1 · Public URL resolves to submitted revision with interactive demo and functioning scoped persistence.
- PG-18.2 · Another reader reproduces the local fixture and identifies where synthetic observations originate.
- PG-18.3 · Each required row has a verified owner, timestamp, revision and accessible artifact.
- PG-18.4 · Only a complete public entry with exactly one category and all verified materials can be marked ready.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [PG-17.1](../../modules/D10-product-assurance/PG-17.1-integrated-testing/README.md) | tests/verification/JourneySuite.ts | 4 |
| [PG-17.2](../../modules/D10-product-assurance/PG-17.2-security-verification/README.md) | tests/verification/IsolationSuite.ts | 5 |
| [PG-17.3](../../modules/D10-product-assurance/PG-17.3-performance-cost/README.md) | tests/verification/LoadReport.ts | 4 |
| [PG-17.4](../../modules/D10-product-assurance/PG-17.4-visual-accessibility/README.md) | tests/verification/VisualSuite.ts | 5 |
| [PG-18.1](../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md) | tests/verification/ShipProbe.ts and specifications/hackathon | 5 |
| [PG-18.2](../../modules/D10-product-assurance/PG-18.2-engineering-documentation/README.md) | tests/verification/ReproductionGuide.ts and specifications/hackathon | 4 |
| [PG-18.3](../../modules/D10-product-assurance/PG-18.3-compliance-evidence/README.md) | tests/verification/EvidenceRegister.ts and specifications/hackathon | 5 |
| [PG-18.4](../../modules/D10-product-assurance/PG-18.4-hackathon-submission/README.md) | tests/verification/EntryChecklist.ts and specifications/hackathon | 6 |
