# Domain Contracts

## Proposed v1 field model
Every persisted entity has schemaVersion, workspaceId, opaque ID, revision, createdAt UTC, source and correlationId. New versions use new IDs with parent links. Unique keys include workspace. Unknown is distinct from absent and false. Distances are metres, simulation time integer ms, angles normalized radians. Store money as decimal strings with currency and billing period.

| Record | Required data and invariant |
|---|---|
| Machine, configuration | Stable identity, type, site, activeConfig. Immutable config parent, manifestRef, component and snapshot digests. No inherited approval. |
| PAI-BOM | Unique component ID, kind, version, supplier or observation source, dependency refs. Reject unresolved refs. Preserve originals on import. |
| Capability | Action, shape, constraints, origin, permission, coverage, ordered observed events and operating bounds. Maintain separate dimensions. |
| Policy, control | Versioned principal, asset, site, action, permit/deny predicate, required controls and assumptions. Only one effective head per scope. |
| Assumption, edge | Claim, kind, owner, condition, source, required scenarios, validity. Directed from prerequisite to dependent with scope predicate and version. |
| Snapshot, scenario | Machine/config, mission, site/layout, policy, control state, predicate set, controller, seed and version. Canonical sort only unordered collections. |
| Run, trace | Unique (workspace,run,seq), monotonic time, robot, proposalId, decision, action and observed effect. Terminal completed/stopped/failed/timeout. Preserve cutoff. |
| Finding, test | Assertion version, expected/observed, pass/fail/inconclusive, missing observations. Discovery evidence cannot fulfill enforced checks. |
| Evidence | Original run, source, observer, input digest, dependencies, evaluator version, result, validity interval, trust. Applicability is a separate projection. |
| Review, passport | Assessment fingerprint, actor, scoped decision, exact proof IDs and versions, restrictions, [issuedAt, validUntil), revocation events, simulationOnly=true. |
| Incident, audit | Subject, episode, observed time, current stage, source event, actor, reason and sequence. Append-only history. |

Integrity identifiers use standard library SHA-256 over explicitly canonical, versioned bytes. They identify content, not authenticity. Never include raw tokens. Distinguish controller command sent, acknowledged and observed. No evidence promotion from browser-supplied booleans. Keep historical passport bytes stable and evaluate current validity separately.

## Gate algorithm
Resolve target tuple and derive all mandatory requirements from policy and current dependency graph. Union invariant tests even if user selects fewer. For each requirement resolve specific evidence, verify existence, applicability, trusted method, freshness and sufficient result. Unresolved conflict, stale current evidence, unknown coverage or unavailable authority holds. Attach machine-readable reasons. If every requirement is met return eligible. Approval is separate and rechecks the locked fingerprint. A control change or expired evidence reopens assessment. A B-site request cannot inherit A-site scope or invalidate an unchanged A-site record by itself.
