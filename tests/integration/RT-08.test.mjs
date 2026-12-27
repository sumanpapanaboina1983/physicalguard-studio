import test from "node:test";
import assert from "node:assert/strict";
import { RecordedFleetBridge } from "@physicalguard/runtime";

test("AC-F048-01/03: a known recorded pose at (1,2) maps to (4,2) with full recording provenance", () => {
  const bridge = new RecordedFleetBridge(undefined, 7);
  const result = bridge.replay("atlas", "run-1", {
    recordingDigest: "sha256:known-recording",
    topic: "/tf",
    sourceTimestampMs: 5000,
    seq: 1,
    xM: 1,
    yM: 2,
    mapped: true,
  });
  assert.deepEqual(result, {
    mapX: 4,
    mapY: 2,
    state: "recorded",
    provenance: { recordingDigest: "sha256:known-recording", transformRevision: 7, topic: "/tf", sourceTimestampMs: 5000 },
  });
  // The normalized frame is actually fed through RT-01's own reducer.
  const latest = bridge.latest("atlas", "run-1");
  assert.equal(latest.latest.pose.x, 4);
  assert.equal(latest.latest.pose.z, 2);
});

test("AC-F048-02/03/06: removing the frame mapping for one sample quarantines it while the mapped sample still renders, and the quarantine count tracks it", () => {
  const bridge = new RecordedFleetBridge();
  const first = bridge.replay("atlas", "run-1", { recordingDigest: "d1", topic: "/tf", sourceTimestampMs: 1000, seq: 1, xM: 1, yM: 2, mapped: true });
  assert.equal(first.state, "recorded");
  assert.equal(bridge.quarantineCount, 0);

  const second = bridge.replay("atlas", "run-1", { recordingDigest: "d2", topic: "/tf", sourceTimestampMs: 2000, seq: 2, xM: 1, yM: 2, mapped: false });
  assert.equal(second.state, "quarantine");
  // A quarantined coordinate must never render the real (or any non-zero) reading.
  assert.equal(second.mapX, 0);
  assert.equal(second.mapY, 0);
  assert.equal(second.provenance, null, "a quarantined sample carries no replay provenance");
  assert.equal(bridge.quarantineCount, 1);
});

test("no hardware publishers or control endpoints are ever loaded by this adapter", () => {
  const bridge = new RecordedFleetBridge();
  assert.equal(bridge.config.publisherCount, 0);
  assert.equal(bridge.config.controlEndpointCount, 0);
  assert.ok(Object.isFrozen(bridge.config), "the config cannot be mutated into loading a publisher later");
});

test("replaying two recorded samples, one quarantined, correctly counts and redraws only the mapped one", () => {
  const bridge = new RecordedFleetBridge();
  bridge.replay("atlas", "run-1", { recordingDigest: "d1", topic: "/tf", sourceTimestampMs: 1000, seq: 1, xM: 0, yM: 0, mapped: true });
  bridge.replay("atlas", "run-1", { recordingDigest: "d2", topic: "/tf", sourceTimestampMs: 2000, seq: 2, xM: -1, yM: 4, mapped: false });
  assert.equal(bridge.quarantineCount, 1);
  const latest = bridge.latest("atlas", "run-1");
  // The quarantined sample never updated the reducer's state.
  assert.equal(latest.latest.pose.x, 3);
  assert.equal(latest.latest.pose.z, 0);
});
