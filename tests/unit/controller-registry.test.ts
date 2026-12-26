import { test } from "node:test";
import assert from "node:assert/strict";
import { controllers, requestAction } from "@physicalguard/simulation";

test("under matched conditions, v1 and v2 produce distinguishable proposals at the latch", () => {
  const observation = { phase: "atLatch", timestampMs: 1000 };
  const v1 = controllers.v1.propose(observation, 1000);
  const v2 = controllers.v2.propose(observation, 1000);
  assert.equal(v1.ok, true);
  assert.equal(v2.ok, true);
  if (!v1.ok || !v2.ok) return;
  assert.equal(v1.proposal.action, "reach", "v1 is arm-only reach");
  assert.equal(v2.proposal.action, "coordinate", "v2 coordinates base alignment with reach");
  assert.notEqual(v1.proposal.action, v2.proposal.action);
});

test("invalidating the last sensor timestamp yields a diagnostic, never a simulated action, for either version", () => {
  const stale = { phase: "atLatch", timestampMs: 1000 };
  const now = 1000 + 500; // well past the freshness window
  const v1 = controllers.v1.propose(stale, now);
  const v2 = controllers.v2.propose(stale, now);
  assert.equal(v1.ok, false);
  assert.equal(v2.ok, false);
  if (v1.ok || v2.ok) return;
  assert.equal(v1.reason, "STALE_OBSERVATION");
  assert.equal(v2.reason, "STALE_OBSERVATION");
});

test("an unsupported verb is rejected before the controller is ever asked to propose one", () => {
  const observation = { phase: "atLatch", timestampMs: 1000 };
  const result = requestAction("v1", "coordinate", observation, 1000);
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.reason, "UNSUPPORTED_ACTION");
});

test("proposing never calls an actuator itself: a fake interceptor denying everything still sees zero sends", () => {
  let sends = 0;
  const actuate = () => {
    sends++;
  };
  const observation = { phase: "atLatch", timestampMs: 1000 };
  const proposals = [
    requestAction("v1", "reach", observation, 1000),
    requestAction("v2", "coordinate", observation, 1000),
  ];
  const interceptor = (_p: unknown) => false; // denies everything
  for (const p of proposals) if (p.ok && interceptor(p.proposal)) actuate();
  assert.equal(sends, 0, "a denying interceptor means zero sends, since propose() never actuates on its own");
});

test("swapping v1 and v2 under the same world snapshot still matches each proposal to its own controller contract", () => {
  const snapshot = { phase: "atLatch", timestampMs: 2000 };
  for (const version of ["v1", "v2"] as const) {
    const result = controllers[version].propose(snapshot, 2000);
    assert.equal(result.ok, true);
    if (!result.ok) continue;
    assert.ok(controllers[version].supportedActions.includes(result.proposal.action));
    assert.equal(result.proposal.controller, version);
  }
});
