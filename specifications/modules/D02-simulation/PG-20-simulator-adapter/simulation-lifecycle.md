# PG-20 · Proposed implementation addendum

**Review draft for PhysicalGuard kit v1.0** · Supplement to F018 · This new proposal is separate from the archived specification. It records design choices to review, not results of a simulation or an AWS deployment.

## What a visitor should see

In the existing Lab, run a small, isolated physics check. The scene shows one moving object, a fixed stop and a timestamp. A visitor can watch the measured position change, inspect the first contact, stop, retry, and tell which engine produced the observations. No simulator check can issue a passport or satisfy a release requirement by itself.

## Part A · Decide whether the engine is viable

Read D00-F06, the D02 module, PG-20, ADR-003, the simulation standard and simulator feasibility spike. Confirm the D00-F06 port actually exists before creating another interface. Verify the asset and dependency licenses, pin the precise package and model versions, and record versions for all results. Start with a MuJoCo browser worker. If it cannot meet the same checks, evaluate Rapier. Preserve the scripted Studio as an explicitly labeled demonstration. A demonstration does not pass the physics check.

Use two levels of fixtures.

1. **Adapter conformance.** Use a one-dimensional frictionless slider constrained to the X axis, no gravity, mass 1 kg, no damping, starting center x = 0 m, speed 0.5 m/s. Use a 20 ms reporting interval. Run 100 advances at fixed intervals with no subsequent forces. With no obstacle, the independent expected positions at ticks 0, 50 and 100 are 0, 0.5 and 1.0 m. For a separate contact test, use a slider half-width of 0.05 m, a fixed stop whose near face is at x = 0.55 m and no bounce. Expect a contact near t = 1 s. Check the engine’s contact observations, not a UI position threshold. The stop must prevent free passage. Preserve solver settings and exact substeps.
2. **Feasibility for PhysicalGuard.** Use minimal test-only scenes or scripted inputs for ordinary pick/drop, a coordinated latch attempt and a blocked command. Record the change in object pose or latch state, not a controller success flag. For the blocked command, inject a test denial before stepping and assert zero actuator dispatches and no stock movement. This verifies adapter integration only. PG-23.2 owns production policy enforcement. Document missing scenarios as incomplete. A successful slider alone does not select the warehouse engine.

Proposed tolerances for the slider only are 0.001 m absolute error on the free trajectory, initial stop contact within 40 ms of 1 s and final stopped center within 0.01 m of 0.5 m. Confirm the geometry, units and thresholds before implementation. Do not apply them to arbitrary warehouse assets. Use seeds 17, 42 and 73, with at least three repetitions per seed per render condition. Compare event type, subject and ordering exactly for the same seed. If a scene has no stochastic input, record that the seed has no effect. Report any solver difference rather than quietly relaxing tolerances.

## Part B · Build the first complete adapter

The following proposed TypeScript shapes reconcile the old step(action) language with the kit’s advance operation. Implement one public port. Adapt the engine-specific stepping API privately. Reuse D00-F06 types if available. The object definitions below cover the conformance scene only.

~~~ts
type Spec = Readonly<{
  runId: string
  snapshotId: string
  snapshotDigest: string
  scene: 'free-slide' | 'stop-contact'
  seed: number
  stepMs: 20
  maxSteps: 100
}>
type Source = Readonly<{
  engine: string
  version: string
  assetDigest: string
  fidelity: 'physics' | 'behavioral' | 'recorded'
}>
type Frame = Readonly<{
  runId: string
  generation: number
  seq: number
  simTimeMs: number
  xM: number
  velocityMps: number
  events: readonly { type: 'contact-start' | 'contact-end', pair: [string, string] }[]
}>
interface SimulatorPort {
  open(input: Spec, signal: AbortSignal): Promise<Session>
}
interface Session {
  readonly source: Source
  observe(): Promise<Frame>
  advance(action: {kind: 'coast'}): Promise<Frame>
  reset(): Promise<Frame>
  dispose(): Promise<void>
}
~~~

- Reject non-finite inputs, invalid seeds, mismatched snapshot digests, unknown scenes and unsupported step counts before allocating a worker. Resolve assets from an allowlist packaged with the app. Never accept arbitrary URLs or executable model input.
- Open returns a ready session. Observe initially returns frame 0. Each successful advance adds one tick. Observe is read-only. Exactly 100 advances yield 101 frames including the initial frame and end at 2,000 ms. Reject advance 101 with LIMIT_REACHED. Keep the final frame readable.
- Allow a single in-flight advance per session. Reject overlapping calls with BUSY. Reset restores the frozen initial state and seed, increments generation and supersedes pending work. Never accept replies from an old run, generation or request. Use a new run ID for a new experiment.
- Worker requests carry runId, generation, requestId, operation and payload. Responses echo all three IDs and contain either a validated result or a reason code. Reject invalid frames, non-monotonic sequences and impossible times. Do not use display refresh time to determine tick count.
- Abort or Stop freezes the last accepted frame and marks the run stopped. Timeout returns an inconclusive result. Proposed starter budgets are 15 seconds to initialize and 5 seconds per request, configurable with an injected clock in tests. Stop, timeout and route exit release the worker, listeners, model resources and pending promises. Dispose is idempotent. After disposal reject other calls with CLOSED. Retry starts a fresh session.
- Record engine, version, fidelity, step interval, snapshot digest, run ID, generation, terminal reason and final frame together. Keep the bounded trace in memory for this slice and export a redacted test record. PG-24 owns durable replay. The browser is an untrusted source for authorization.

## Existing Studio wiring

| File relative to apps/studio | Change | Preserve |
|---|---|---|
| js/views.js | Add a small adapter check inside V.lab with source badge, position, tick, event and retry status. Provide a text alternative. | Existing #lab route, guide, preset names and comparison lanes |
| js/app.js | At runLab select the run source explicitly. Keep the session outside rerendered markup. Connect Stop, reset and route exit to disposal. | Existing navigation, focus and renderer toggle |
| js/engine.js | Keep PG.laneTrace and PG.evaluate on the fixture path. Feed observed adapter frames to a separate read model. Never send the probe to PG.recordRun. | Original scripted guide until PG-08.3 can independently evaluate actual mission traces |
| js/plan.js and js/twin.js | Project the same accepted frame and preserve cursor when switching renderers. Convert milliseconds to display seconds at one boundary. | Existing camera and plan controls |

When the worker fails, show an unavailable reason and Retry. Allow the user to explicitly switch to the labeled fixture. Do not silently synthesize a passing outcome. While waiting for PG-08.3, display observed facts and an unevaluated status. A completed run can still show a policy violation.

## Test-first sequence and release decision

Implement the port and tests under packages/simulation and tests/features. Use a deterministic double for lifecycle faults, then exercise actual engine bytes in a browser worker. A mocked worker pass is insufficient for physics acceptance. Ensure the local server can serve the worker and WASM from its allowed Studio asset root using a reviewed build or copy step. Avoid exposing the repository root.

| Proposed ID | Action | Expected independent observation |
|---|---|---|
| PG20-T01 | Run free slide without rendering and with throttled rendering | 101 frames, expected positions at all three sample points, same ordered events and 2,000 ms terminal time |
| PG20-T02 | Run the contact scene with the same input | Contact from the engine, bounded final position and no passage through the stop |
| PG20-T03 | Stop after frame 37 and deliver a delayed response | Cutoff remains 740 ms, result inconclusive, no new proof or successful decision |
| PG20-T04 | Reset during an advance, deliver the previous response, then dispose twice | New generation at frame zero, old result ignored, no workers or listeners remain |
| PG20-T05 | Intercept the WASM request with a 404, then restore it | Visible unavailable state, no scripted success, explicit retry starts a fresh run |
| PG20-T06 | Hold initialization or an advance beyond its deadline | Timeout, bounded cleanup, no late mutation |
| PG20-T07 | Run two sessions, cancel one, repeat 10 create/dispose cycles | Surviving session matches its isolated reference and live worker count returns to baseline |
| PG20-T08 | Keep controller labels unchanged but remove the expected observed effect | Lab stops reporting the effect. No inferred pass and no new evidence credit |
| PG20-T09 | Toggle plan and twin at a fixed tick, scrub without advancing | Same frame ID, object pose and event details. Zero extra physics steps |
| PG20-T10 | Open an authorized Amplify preview with a fresh browser profile | Correct revision, assets load with correct MIME types, real worker runs, forced failure is visible and scoped records remain unchanged |

Run npm run verify and record the existing npm run test:known failures before editing. Add tests/features/PG-20.test.mjs and tests/browser/pg20.spec.mjs. After implementation run the following from the repository root.

~~~sh
node --test tests/features/PG-20.test.mjs
npm run test:e2e -- tests/browser/pg20.spec.mjs --project=chromium
npm run test:e2e
~~~

The kit’s browser configuration currently targets loopback. Create a separate approved preview configuration with explicit target validation and no local server before claiming PG20-T10. Capture a trace, screenshots, normalized events, observed position errors, memory method and measurements, worker counts, exact commands and license references under evidence/feature-verification/<revision>/PG-20/. If memory cannot be measured on a target, record it as unavailable. Never record zero by default.

Update ADR-003 with the measurements, viable scenarios, limitations and engine decision. Keep local acceptance, engine selection and preview acceptance separate. If preview access is pending, report that gate as pending. Do not claim complete end-to-end verification. Keep full warehouse construction, policy implementation, real hardware, fleet scheduling and AI controllers outside this feature.

## v2 convention

Use open(input, signal) as the single public entry. The operation result schema is the serializable open receipt. The session object retains its methods locally. The fixed free-slide test maps to free-slide and the contact test to stop-contact. A pause just stops scheduling advances. Resume continues from the same accepted frame. At step 37 stop rather than completing the remaining 63 steps.
