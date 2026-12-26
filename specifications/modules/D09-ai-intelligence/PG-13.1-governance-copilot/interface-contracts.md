# PG-13.1 · operation contract

**Original intent** — `ask(question,scope,recordRefs) → answer,citations,unknowns`

The v2 [TypeScript definition](contracts/operation.d.ts), [input schema](contracts/input.schema.json) and [successful result schema](contracts/result.schema.json) define a proposed normalized internal operation. Internal context fields come from the trusted caller. For example, never deserialize a role, current time or tenant argument from an untrusted form. HTTP routes use [the service envelope](../../../integration-contracts.md). An internal signature does not require a new API.

- Validate input before performing side effects. Reject undeclared keys. Verify referenced records and business invariants in addition to shape.
- Return either typed success or a failure with stable code, retryability and optional field. A held result is a successful evaluation with reasons. Expired or invalid access fails before returning protected data.
- If grounded deterministic facts exist on model failure, render a labeled template with its source. Drop unsupported claims and never offer a control override through the chat.
- Store a redacted model receipt separately from the assessment. One source is available in this fixture. Limit answer context and expire cached content on scope changes.

## What the executable examples measure

The [probe schema](contracts/probe.schema.json) defines a compact test projection. The driver expands controlled inputs into full records and projects observed facts back to this shape. It must never use expected values to implement a branch.

```json
{
  "id": "PG-13.1-C01",
  "input": {
    "authorized": true,
    "grounded": true,
    "modelAvailable": true
  },
  "expected": {
    "mode": "explained",
    "citations": 1
  }
}
```

[Every fixture](fixtures/cases.json) · [Independent scenario](fixtures/integration.json) · [Verification](independent-verification.md)

## Shape-only samples

[Input example](fixtures/input-shape.json) and [result example](fixtures/result-shape.json) are separate synthetic serializer examples. They demonstrate required fields and types only. They do not form a request and its expected response. Use fixtures/cases.json and the integration scenario for behavioral expectations. A real operation must verify workflow semantics, scope and references separately. The runtime rejection envelope lives in the TypeScript definition.

Run `npm run schemas -- PG-13.1` to check sample shapes and rejected cases. Missing optional facts need an explicit schema decision. Never treat string sentinels as measured facts.
