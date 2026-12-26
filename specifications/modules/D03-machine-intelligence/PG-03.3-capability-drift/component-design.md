# DriftClassifier · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Create aligned profiles by action, object class, source quality, predicate version and operating conditions. Reject comparisons across unmatched sites or measurement methods. |
| Core behavior | Classify newly observed actions, expanded bounds, narrowed bounds and lost observation coverage separately. Normalize payload units before comparing intervals. |
| Result and integration | Route material changes to impact analysis with the old and new observation references. Do not infer capability from a version string. |
| Persistence or local state | Key the drift report to both profile digests and comparison context. Preserve an explicit reason for every incomparable dimension. |

Use these boundaries within `packages/machines/src/DriftClassifier.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-02.4](../../../modules/D03-machine-intelligence/PG-02.4-manifest-comparison/README.md), [PG-03.2](../../../modules/D03-machine-intelligence/PG-03.2-capability-observation/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**profiles scoped → aligned → drift classified**

On `CONFOUNDED_SCOPE` stop at the last reliable state. Display changed context dimensions and schedule matched observations before asserting a behavior gain. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Display changed context dimensions and schedule matched observations before asserting a behavior gain.
