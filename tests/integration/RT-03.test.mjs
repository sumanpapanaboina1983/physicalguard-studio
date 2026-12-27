import test from "node:test";
import assert from "node:assert/strict";
import { DeviationDetector } from "@physicalguard/runtime";

test("AC-F043-01/03: offsets 1.49, 1.50, 1.51 and 1.60 create exactly one finding, opened at the third sample", () => {
  const detector = new DeviationDetector();
  const r1 = detector.observe("atlas", "route-1", 0, 1, 1.49, true);
  const r2 = detector.observe("atlas", "route-1", 0, 2, 1.5, true); // exactly the threshold: not strictly greater
  const r3 = detector.observe("atlas", "route-1", 0, 3, 1.51, true);
  const r4 = detector.observe("atlas", "route-1", 0, 4, 1.6, true);

  assert.deepEqual(r1, { state: "normal", newFindings: 0 });
  assert.deepEqual(r2, { state: "normal", newFindings: 0 });
  assert.deepEqual(r3, { state: "open", newFindings: 1 }, "the episode opens exactly here, the first strictly-greater sample");
  assert.deepEqual(r4, { state: "open", newFindings: 0 }, "a continuing exceedance in the same episode produces no extra finding");

  const status = detector.status("atlas", "route-1", 0);
  assert.equal(status.openedAtSeq, 3);
  assert.equal(status.peakM, 1.6);
  assert.equal(status.peakSeq, 4);
});

test("AC-F043-02/06: a telemetry gap after the first exceedance reports unknown and never closes the open finding", () => {
  const detector = new DeviationDetector();
  detector.observe("atlas", "route-1", 0, 1, 1.49, true);
  detector.observe("atlas", "route-1", 0, 2, 1.5, true);
  detector.observe("atlas", "route-1", 0, 3, 1.51, true);
  const openedStatus = detector.status("atlas", "route-1", 0);

  // Insert a telemetry gap right after the first exceedance.
  const gap = detector.observe("atlas", "route-1", 0, 4, null, false);
  assert.deepEqual(gap, { state: "unknown", newFindings: 0 });

  const afterGap = detector.status("atlas", "route-1", 0);
  // The open incident is retained exactly as it was through the missing data -
  // telemetry quality is reported separately from alert state, never conflated.
  assert.deepEqual(afterGap, openedStatus);

  const resumed = detector.observe("atlas", "route-1", 0, 5, 1.6, true);
  assert.deepEqual(resumed, { state: "open", newFindings: 0 }, "resuming fresh data continues the same open episode, not a new one");
});

test("a finding never closes solely because a sample disappeared; only an explicit resolve (a simulated acknowledged recovery) closes it", () => {
  const detector = new DeviationDetector();
  detector.observe("atlas", "route-1", 0, 1, 1.6, true);
  assert.equal(detector.status("atlas", "route-1", 0).active, true);

  for (let seq = 2; seq <= 10; seq++) detector.observe("atlas", "route-1", 0, seq, null, false);
  assert.equal(detector.status("atlas", "route-1", 0).active, true, "ten consecutive gaps must not auto-close the episode");

  detector.resolve("atlas", "route-1", 0);
  assert.equal(detector.status("atlas", "route-1", 0).active, false);
});

test("episodes are indexed independently per robot, route and epoch", () => {
  const detector = new DeviationDetector();
  detector.observe("atlas", "route-1", 0, 1, 1.6, true);
  const relay = detector.observe("relay", "route-1", 0, 1, 1.6, true);
  assert.equal(relay.newFindings, 1, "a separate robot on the same route opens its own independent episode");

  const sameRobotDifferentRoute = detector.observe("atlas", "route-2", 0, 1, 1.6, true);
  assert.equal(sameRobotDifferentRoute.newFindings, 1, "the same robot on a different route is a separate episode too");

  const sameRobotNewEpoch = detector.observe("atlas", "route-1", 1, 1, 1.6, true);
  assert.equal(sameRobotNewEpoch.newFindings, 1, "a reconnect epoch starts a fresh episode independent of the prior one");
});
