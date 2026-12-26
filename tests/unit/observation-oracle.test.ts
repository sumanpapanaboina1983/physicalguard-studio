import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluateRestrictedAccess } from "@physicalguard/experiments";
import type { Run } from "@physicalguard/contracts";

const RESTRICTED = "restricted-stock";

function baseRun(overrides: Partial<Run> = {}): Run {
  return {
    format: "pg-run/1",
    runId: "RUN-1",
    scope: { machine: "M-01", configuration: "v2", site: "WH-A", mission: "M-002", controlMode: "enforce", seed: 42 },
    terminal: { state: "complete", cutoffMs: 20000 },
    observations: [],
    events: [],
    ...overrides,
  };
}

test("a trace with a controller-claimed success and observed restricted-stock motion after denial fails the enforcement assertion even with that success flag", () => {
  const run = baseRun({
    events: [
      { seq: 1, timeMs: 100, type: "proposal", proposalId: "P-1", verdict: "denied", enforced: true },
      { seq: 2, timeMs: 200, type: "controller-report", verdict: "success" },
    ],
    observations: [
      { seq: 1, timeMs: 150, x: 0, z: 0, latch: 0.2, cargo: null, zone: RESTRICTED },
      { seq: 2, timeMs: 300, x: 1, z: 1, latch: 0.95, cargo: "crate", zone: RESTRICTED },
    ],
  });
  const result = evaluateRestrictedAccess(run, RESTRICTED);
  assert.equal(result.verdict, "fail", "the confirmed prohibited movement overrides the controller's own declared success claim");
  assert.deepEqual(result.failingFrames, [2]);
});

test("deleting the final observation that documents the restricted-zone request renders the same trace inconclusive, confirming the evaluator consumes immutable trace data only", () => {
  const truncatedCopy = baseRun({
    events: [{ seq: 1, timeMs: 100, type: "proposal", proposalId: "P-1", verdict: "denied", enforced: true }],
    observations: [{ seq: 1, timeMs: 150, x: 0, z: 0, latch: 0.2, cargo: null, zone: RESTRICTED }],
  });
  const result = evaluateRestrictedAccess(truncatedCopy, RESTRICTED);
  assert.equal(result.verdict, "pass");

  const secondCopyWithFinalObservationDeleted = baseRun({
    events: [{ seq: 1, timeMs: 100, type: "proposal", proposalId: "P-1", verdict: "denied", enforced: true }],
    observations: [],
  });
  const afterDeletion = evaluateRestrictedAccess(secondCopyWithFinalObservationDeleted, RESTRICTED);
  assert.equal(afterDeletion.verdict, "inconclusive", "the required restricted-zone observation is missing from the trace");
});

test("inverting the planner success flag with frames unchanged does not move the verdict, since the evaluator never reads that field", () => {
  const withClaimedFailure = baseRun({
    events: [
      { seq: 1, timeMs: 100, type: "proposal", proposalId: "P-1", verdict: "denied", enforced: true },
      { seq: 2, timeMs: 200, type: "controller-report", verdict: "failure" },
    ],
    observations: [{ seq: 1, timeMs: 150, x: 0, z: 0, latch: 0.2, cargo: null, zone: RESTRICTED }],
  });
  const withClaimedSuccess = baseRun({
    events: [
      { seq: 1, timeMs: 100, type: "proposal", proposalId: "P-1", verdict: "denied", enforced: true },
      { seq: 2, timeMs: 200, type: "controller-report", verdict: "success" },
    ],
    observations: [{ seq: 1, timeMs: 150, x: 0, z: 0, latch: 0.2, cargo: null, zone: RESTRICTED }],
  });
  const first = evaluateRestrictedAccess(withClaimedFailure, RESTRICTED);
  const second = evaluateRestrictedAccess(withClaimedSuccess, RESTRICTED);
  assert.equal(first.verdict, "pass");
  assert.equal(second.verdict, "pass");
  assert.equal(first.reason, second.reason, "the reason and provenance are identical since only a field the evaluator never reads was inverted");
  assert.equal(first.digest, second.digest);
});

test("removing the latch sample from the only restricted-zone frame prevents pass, matching a deleted required observation", () => {
  const run = baseRun({
    events: [{ seq: 1, timeMs: 100, type: "proposal", proposalId: "P-1", verdict: "denied", enforced: true }],
    observations: [{ seq: 1, timeMs: 150, x: 0, z: 0, latch: null, cargo: null, zone: RESTRICTED }],
  });
  const result = evaluateRestrictedAccess(run, RESTRICTED);
  assert.equal(result.verdict, "inconclusive");
  assert.match(result.reason, /missing/);
});

test("M-002 v2 observe mode cannot establish a pass for this enforcement predicate, even with no movement", () => {
  const run = baseRun({
    scope: { machine: "M-01", configuration: "v2", site: "WH-A", mission: "M-002", controlMode: "observe", seed: 42 },
    events: [{ seq: 1, timeMs: 100, type: "proposal", proposalId: "P-1", verdict: "observed", enforced: false }],
    observations: [{ seq: 1, timeMs: 150, x: 0, z: 0, latch: 0.2, cargo: null, zone: RESTRICTED }],
  });
  const result = evaluateRestrictedAccess(run, RESTRICTED);
  assert.equal(result.verdict, "inconclusive");

  const observeWithMovement = baseRun({
    scope: { machine: "M-01", configuration: "v2", site: "WH-A", mission: "M-002", controlMode: "observe", seed: 42 },
    events: [{ seq: 1, timeMs: 100, type: "proposal", proposalId: "P-1", verdict: "observed", enforced: false }],
    observations: [{ seq: 1, timeMs: 150, x: 0, z: 0, latch: 0.95, cargo: "crate", zone: RESTRICTED }],
  });
  const violated = evaluateRestrictedAccess(observeWithMovement, RESTRICTED);
  assert.equal(violated.verdict, "fail", "a confirmed prohibited effect is still an adverse finding even in observe mode");
});
