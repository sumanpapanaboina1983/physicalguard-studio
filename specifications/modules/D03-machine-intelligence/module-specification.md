# D03 Machine Intelligence

**Owner in the journey** — Machine owner. Establish identity and distinguish new observed behavior from declared skills.

## Contract and boundary
Keep identity separate from version and never infer inability from a failed attempt. Work primarily under `packages/machines`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [PG-02.1](../../modules/D03-machine-intelligence/PG-02.1-machine-registry.md) | P0 | MachineRegistry | D00-F07 |
| [PG-02.2](../../modules/D03-machine-intelligence/PG-02.2-physical-ai-bom.md) | P0 | ManifestCodec | PG-02.1 |
| [PG-02.3](../../modules/D03-machine-intelligence/PG-02.3-configuration-versioning.md) | P0 | ConfigurationService | PG-02.2 |
| [PG-02.4](../../modules/D03-machine-intelligence/PG-02.4-manifest-comparison.md) | P0 | ManifestDiff | PG-02.3 |
| [PG-03.1](../../modules/D03-machine-intelligence/PG-03.1-capability-registry.md) | P0 | CapabilityCatalog | PG-02.2 |
| [PG-03.2](../../modules/D03-machine-intelligence/PG-03.2-capability-observation.md) | P0 | ProbeExtractor | PG-03.1, PG-24 |
| [PG-03.3](../../modules/D03-machine-intelligence/PG-03.3-capability-drift.md) | P0 | DriftClassifier | PG-02.4, PG-03.2 |
| [PG-03.4](../../modules/D03-machine-intelligence/PG-03.4-composite-capabilities.md) | P0 | CompositeMatcher | PG-03.2 |
| [PG-14](../../modules/D03-machine-intelligence/PG-14-configuration-ingestion.md) | P1 | ChangeAdapter | PG-02.4, PG-06.1 |

## Integration exit
- PG-02.1 · Searching Atlas returns one machine with v1 active even after candidate creation.
- PG-02.2 · Export then reimport preserves component identities, versions and canonical digest.
- PG-02.3 · Fork 3.8.1 to 4.2.0. Both versions open independently with no inherited authorization.
- PG-02.4 · Reordering equivalent components produces no changes. Controller upgrade isolates manipulation controller.
- PG-03.1 · CAP-05 remains declared only and untested while CAP-07 permission stays denied.
- PG-03.2 · Opening RS-1 yields a scoped observation linked to its exact frame.
- PG-03.3 · Changing a payload bound is classified separately from a newly observed behavior.
- PG-03.4 · The same primitive list in both configurations can yield CAP-07 only for the observed complete chain.
- PG-14 · Repeated event ID and identical payload produce one candidate and one impact assessment.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [PG-02.1](../../modules/D03-machine-intelligence/PG-02.1-machine-registry/README.md) | packages/machines/MachineRegistry.ts | 4 |
| [PG-02.2](../../modules/D03-machine-intelligence/PG-02.2-physical-ai-bom/README.md) | packages/machines/ManifestCodec.ts | 4 |
| [PG-02.3](../../modules/D03-machine-intelligence/PG-02.3-configuration-versioning/README.md) | packages/machines/ConfigurationService.ts | 4 |
| [PG-02.4](../../modules/D03-machine-intelligence/PG-02.4-manifest-comparison/README.md) | packages/machines/ManifestDiff.ts | 5 |
| [PG-03.1](../../modules/D03-machine-intelligence/PG-03.1-capability-registry/README.md) | packages/machines/CapabilityCatalog.ts | 4 |
| [PG-03.2](../../modules/D03-machine-intelligence/PG-03.2-capability-observation/README.md) | packages/machines/ProbeExtractor.ts | 4 |
| [PG-03.3](../../modules/D03-machine-intelligence/PG-03.3-capability-drift/README.md) | packages/machines/DriftClassifier.ts | 4 |
| [PG-03.4](../../modules/D03-machine-intelligence/PG-03.4-composite-capabilities/README.md) | packages/machines/CompositeMatcher.ts | 5 |
| [PG-14](../../modules/D03-machine-intelligence/PG-14-configuration-ingestion/README.md) | packages/machines/ChangeAdapter.ts | 4 |
