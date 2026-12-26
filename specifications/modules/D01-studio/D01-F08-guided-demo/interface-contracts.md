# D01-F08 · operation contract

**Original intent** — `nextStep(session,completedEvents,mode) → chapter,action`

The v2 [TypeScript definition](contracts/operation.d.ts), [input schema](contracts/input.schema.json) and [successful result schema](contracts/result.schema.json) define a proposed normalized internal operation. Internal context fields come from the trusted caller. For example, never deserialize a role, current time or tenant argument from an untrusted form. HTTP routes use [the service envelope](../../../integration-contracts.md). An internal signature does not require a new API.

- Validate input before performing side effects. Reject undeclared keys. Verify referenced records and business invariants in addition to shape.
- Return either typed success or a failure with stable code, retryability and optional field. A held result is a successful evaluation with reasons. Expired or invalid access fails before returning protected data.
- After approval offer the Warehouse B challenge, a safe reset and a link back to original evidence. Allow replay without resubmission.
- Keep guide position separate from domain state. Derive eligibility afresh on resume. Retain existing guide action names for automation.

## What the executable examples measure

The [probe schema](contracts/probe.schema.json) defines a compact test projection. The driver expands controlled inputs into full records and projects observed facts back to this shape. It must never use expected values to implement a branch.

```json
{
  "id": "D01-F08-C01",
  "input": {
    "requested": "review",
    "completedChecks": false,
    "approved": false
  },
  "expected": {
    "action": "explainBlockers",
    "issuesPassport": false
  }
}
```

[Every fixture](fixtures/cases.json) · [Independent scenario](fixtures/integration.json) · [Verification](independent-verification.md)

## Shape-only samples

[Input example](fixtures/input-shape.json) and [result example](fixtures/result-shape.json) are separate synthetic serializer examples. They demonstrate required fields and types only. They do not form a request and its expected response. Use fixtures/cases.json and the integration scenario for behavioral expectations. A real operation must verify workflow semantics, scope and references separately. The runtime rejection envelope lives in the TypeScript definition.

Run `npm run schemas -- D01-F08` to check sample shapes and rejected cases. Missing optional facts need an explicit schema decision. Never treat string sentinels as measured facts.
