# ProbeExtractor · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve the pinned observation predicate and ordered frames scoped to the same robot, configuration, object and run. Require continuity around the suspected transition. |
| Core behavior | For the probe identify a closed-to-open transition from measured latch state. Store the first supporting frame pair. Ignore controller text, proposals and duplicate events. |
| Result and integration | If the pair is incomplete, label the interval unknown and request a targeted run. Treat none as lack of observed change in this interval only. |
| Persistence or local state | Insert unique finding per run, predicate revision, subject and frame pair. Preserve both source frame IDs and uncertainty. |

Use these boundaries within `packages/machines/src/ProbeExtractor.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-03.1](../../../modules/D03-machine-intelligence/PG-03.1-capability-registry/README.md), [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-03.3](../../../modules/D03-machine-intelligence/PG-03.3-capability-drift/README.md), [PG-03.4](../../../modules/D03-machine-intelligence/PG-03.4-composite-capabilities/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**frames validated → predicate matched → finding linked**

On `FRAME_MISSING` stop at the last reliable state. Flag a coverage gap and request the specific run segment. No new claim may be inferred. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Flag a coverage gap and request the specific run segment. No new claim may be inferred.
