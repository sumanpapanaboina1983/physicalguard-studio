# Domain workspaces

Each package exports src/index.ts directly to Node or the browser build. Order implementation by the [feature source map](../specifications/source-map.md). These are first slices with limited authority.

| Package | Current surface | Next domain work |
|---|---|---|
| contracts | Run, Receipt, Store, Problem and limits | Validated release and graph DTOs |
| core | Canonical JSON and assertion helper | Stable identifiers and version references |
| simulation | Slider probe and samples | Worker lifecycle, session generations and warehouse observations |
| machines | Seed fleet and supported subjects | Immutable manifests, configuration versions and capability provenance |
| policy | Proposal and decision history | Versioned rule evaluation and pre-actuation enforcement |
| runtime | Segment distance and anomaly threshold | Stream freshness, incident and acknowledgment state |
| assurance | Trace coverage and evidence applicability subset | Assumptions, graph traversal and invalidation |
| experiments | Recorded effects and original compare.mjs utility | Execution orchestration and independent evaluation |
| authorization | Diagnostic assessor and validity subset | Decision transaction and immutable passport |
| advisory | Explanation contract | Retrieval, grounding, evaluation and bounded advice |

Legacy .mjs projections support focused tests. Never import them to grant authorization.
