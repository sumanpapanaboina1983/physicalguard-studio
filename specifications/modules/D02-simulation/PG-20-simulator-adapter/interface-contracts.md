# PG-20 · operation contract

**Original intent** — `open(snapshot,seed,stepMs) → reset,advance,observe,dispose`

The v2 [TypeScript definition](contracts/operation.d.ts), [input schema](contracts/input.schema.json) and [successful result schema](contracts/result.schema.json) define a proposed normalized internal operation. Internal context fields come from the trusted caller. For example, never deserialize a role, current time or tenant argument from an untrusted form. HTTP routes use [the service envelope](../../../integration-contracts.md). An internal signature does not require a new API.

- Validate input before performing side effects. Reject undeclared keys. Verify referenced records and business invariants in addition to shape.
- Return either typed success or a failure with stable code, retryability and optional field. A held result is a successful evaluation with reasons. Expired or invalid access fails before returning protected data.
- Ignore obsolete generations, dispose on failure or exit and preserve the terminal cutoff. The existing scripted Lab must stay visibly separate from measured results.
- Bound the in-memory frame list to the conformance run. Keep run and generation with each message. Save raw observations and engine choice in the spike evidence, with no authorization credit.

## What the executable examples measure

The [probe schema](contracts/probe.schema.json) defines a compact test projection. The driver expands controlled inputs into full records and projects observed facts back to this shape. It must never use expected values to implement a branch.

```json
{
  "id": "PG-20-C01",
  "input": {
    "scene": "free-slide",
    "ticks": 100,
    "stepMs": 20
  },
  "expected": {
    "frames": 101,
    "timeMs": 2000,
    "contact": false
  }
}
```

[Every fixture](fixtures/cases.json) · [Independent scenario](fixtures/integration.json) · [Verification](independent-verification.md)

[PG-20 physics protocol and ten additional checks](simulation-lifecycle.md)

## Shape-only samples

[Input example](fixtures/input-shape.json) and [result example](fixtures/result-shape.json) are separate synthetic serializer examples. They demonstrate required fields and types only. They do not form a request and its expected response. Use fixtures/cases.json and the integration scenario for behavioral expectations. A real operation must verify workflow semantics, scope and references separately. The runtime rejection envelope lives in the TypeScript definition.

Run `npm run schemas -- PG-20` to check sample shapes and rejected cases. Missing optional facts need an explicit schema decision. Never treat string sentinels as measured facts.

## Simulator-specific runtime

Use [the runtime port](contracts/session.d.ts) with the [analytic reference](fixtures/physics-reference.json). Resolve scene, run and limits from a reviewed fixture at the boundary. Persist only serializable state. Operation Input describes snapshot and timing after the run context is resolved. The open result is the metadata projected from the session. No method reference crosses a worker boundary.
