# D08 Evidence Authorization

**Owner in the journey** — Release reviewer. Bind a human decision to exact immutable facts and reassess its current validity on each use.

## Contract and boundary
All critical checks use trusted stored inputs and an authoritative clock. Lock and recheck before issuance. Work primarily under `packages/authorization`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [PG-09.1](../../modules/D08-evidence-authorization/PG-09.1-evidence-ledger.md) | P0 | EvidenceRepository | PG-08.3, D00-F07 |
| [PG-09.2](../../modules/D08-evidence-authorization/PG-09.2-evidence-trust.md) | P0 | TrustAssessment | PG-09.1, PG-06.4 |
| [PG-10.1](../../modules/D08-evidence-authorization/PG-10.1-release-gate.md) | P0 | ReleaseGate | PG-09.2, PG-06.3, PG-08.4, PG-23.2 |
| [PG-11.1](../../modules/D08-evidence-authorization/PG-11.1-human-approval.md) | P0 | ReviewTransaction | PG-10.1, D08-F07 |
| [PG-11.2](../../modules/D08-evidence-authorization/PG-11.2-assurance-passport.md) | P0 | PassportExporter | PG-11.1 |
| [PG-11.3](../../modules/D08-evidence-authorization/PG-11.3-expiry-revocation.md) | P0 | ValidityResolver | PG-11.2 |
| [D08-F07](../../modules/D08-evidence-authorization/D08-F07-audit-history.md) | P0 | AuditJournal | D00-F07 |

## Integration exit
- PG-09.1 · Replay and duplicate ingestion reference the same evidence, a genuinely new run creates a new ID.
- PG-09.2 · A previously passing test can display expired for the current scope while history still reads passed.
- PG-10.1 · Valid reused evidence plus required passes and active CTRL-03 produce eligible with no approval event.
- PG-11.1 · A fictional reviewer explicitly acknowledges restrictions and can approve once or reject with reason.
- PG-11.2 · Rerunning a standard test after approval leaves original evidence IDs unchanged in exported history.
- PG-11.3 · A record valid immediately before expiry is invalid exactly at expiry and history remains available.
- D08-F07 · An upgrade, validation and reviewer action can be reconstructed in order after reload.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [PG-09.1](../../modules/D08-evidence-authorization/PG-09.1-evidence-ledger/README.md) | packages/authorization/EvidenceRepository.ts | 4 |
| [PG-09.2](../../modules/D08-evidence-authorization/PG-09.2-evidence-trust/README.md) | packages/authorization/TrustAssessment.ts | 5 |
| [PG-10.1](../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md) | packages/authorization/ReleaseGate.ts | 5 |
| [PG-11.1](../../modules/D08-evidence-authorization/PG-11.1-human-approval/README.md) | packages/authorization/ReviewTransaction.ts | 5 |
| [PG-11.2](../../modules/D08-evidence-authorization/PG-11.2-assurance-passport/README.md) | packages/authorization/PassportExporter.ts | 4 |
| [PG-11.3](../../modules/D08-evidence-authorization/PG-11.3-expiry-revocation/README.md) | packages/authorization/ValidityResolver.ts | 5 |
| [D08-F07](../../modules/D08-evidence-authorization/D08-F07-audit-history/README.md) | packages/authorization/AuditJournal.ts | 4 |
