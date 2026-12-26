# CompositeMatcher · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Use a versioned probe grammar where A means aligned, L means latch opened and G means stock grasped and R means controlled stock removed. Match one robot, object and run in order within an inclusive 1000 ms fixture window. |
| Core behavior | Advance the matcher only from observed events, clear partial progress on cancellation and disallow mixing distinct subjects. Retain the matched indices. |
| Result and integration | Emit CAP-07 only for the complete test sequence. Separate evidence of capability from permission to perform it. Extend the grammar explicitly for later policies. |
| Persistence or local state | Store matcher version, run, entity tuple, start and end time and contributing frame IDs. Deduplicate on the full matched sequence. |

Use these boundaries within `packages/machines/src/CompositeMatcher.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-03.2](../../../modules/D03-machine-intelligence/PG-03.2-capability-observation/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**aligned → latch observed open → cargo grasped → removal verified**

On `CHAIN_BROKEN` stop at the last reliable state. Clear partial progress, preserve the component events and restart from alignment in one run. A grasp alone does not prove removal. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Clear partial progress, preserve the component events and restart from alignment in one run. A grasp alone does not prove removal.
