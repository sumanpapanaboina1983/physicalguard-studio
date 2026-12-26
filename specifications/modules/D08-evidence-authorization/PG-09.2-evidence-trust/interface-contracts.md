# PG-09.2 · operation contract

**Original intent** — `assess(evidenceRef,scope,requirements,clock) → dimensions`

The v2 [TypeScript definition](contracts/operation.d.ts), [input schema](contracts/input.schema.json) and [successful result schema](contracts/result.schema.json) define a proposed normalized internal operation. Internal context fields come from the trusted caller. For example, never deserialize a role, current time or tenant argument from an untrusted form. HTTP routes use [the service envelope](../../../integration-contracts.md). An internal signature does not require a new API.

- Validate input before performing side effects. Reject undeclared keys. Verify referenced records and business invariants in addition to shape.
- Return either typed success or a failure with stable code, retryability and optional field. A held result is a successful evaluation with reasons. Expired or invalid access fails before returning protected data.
- Evaluate against the required trust level for the simulated scenario. Show each dimension and reason. Missing EV-104 must invalidate the reuse projection.
- Persist the assessment and evidence revision, never rewrite source provenance. Recheck on use to catch missing records and time-based expiry.

## What the executable examples measure

The [probe schema](contracts/probe.schema.json) defines a compact test projection. The driver expands controlled inputs into full records and projects observed facts back to this shape. It must never use expected values to implement a branch.

```json
{
  "id": "PG-09.2-C01",
  "input": {
    "exists": true,
    "verified": true,
    "applicable": true,
    "passed": true
  },
  "expected": {
    "sufficient": true,
    "reason": "clear"
  }
}
```

[Every fixture](fixtures/cases.json) · [Independent scenario](fixtures/integration.json) · [Verification](independent-verification.md)

## Shape-only samples

[Input example](fixtures/input-shape.json) and [result example](fixtures/result-shape.json) are separate synthetic serializer examples. They demonstrate required fields and types only. They do not form a request and its expected response. Use fixtures/cases.json and the integration scenario for behavioral expectations. A real operation must verify workflow semantics, scope and references separately. The runtime rejection envelope lives in the TypeScript definition.

Run `npm run schemas -- PG-09.2` to check sample shapes and rejected cases. Missing optional facts need an explicit schema decision. Never treat string sentinels as measured facts.
