import test from "node:test";
import assert from "node:assert/strict";
import { TelemetryReducer } from "@physicalguard/runtime";

const pose = (n) => ({ x: n, z: n, heading: 0 });

test("AC-F041-01/03: interleaved Atlas and Relay samples populate separate inspectors; a gap requires reconciliation and Relay stays untouched", () => {
  const reducer = new TelemetryReducer();
  reducer.reconcile("atlas", "run-1", 9, pose(9), 0.5, 0, 0);
  reducer.reconcile("relay", "run-1", 3, pose(3), 0.3, 0, 0);

  // Atlas samples 10, 12, 11, 12 interleaved with Relay sample 3.
  const a10 = reducer.ingest("atlas", "run-1", 10, 100, pose(10), 0.5, 0);
  const r3 = reducer.ingest("relay", "run-1", 3, 100, pose(3), 0.3, 0); // duplicate for Relay
  const a12 = reducer.ingest("atlas", "run-1", 12, 300, pose(12), 0.5, 0);
  const a11 = reducer.ingest("atlas", "run-1", 11, 400, pose(11), 0.5, 0); // now stale relative to 12
  const a12b = reducer.ingest("atlas", "run-1", 12, 500, pose(12), 0.5, 0); // duplicate of the gap sample

  assert.equal(a10.state, "current");
  assert.equal(r3.state, "duplicate");
  assert.equal(a12.state, "gap");
  assert.equal(a11.state, "old");
  assert.equal(a12b.state, "duplicate");

  const atlas = reducer.status("atlas", "run-1");
  const relay = reducer.status("relay", "run-1");
  // Latest Atlas stays 12 before reconciliation; Relay remains 3, completely unaffected
  // by every Atlas packet in between - the two inspectors never cross-contaminate.
  assert.equal(atlas.lastSeq, 12);
  assert.equal(atlas.pendingReconciliation, true);
  assert.equal(relay.lastSeq, 3);
  assert.equal(relay.pendingReconciliation, false);
});

test("AC-F041-02/06: reconnect with a fresh epoch freezes the old cursor as stale until a trusted snapshot rebases it", () => {
  const reducer = new TelemetryReducer();
  reducer.reconcile("atlas", "run-1", 20, pose(20), 0.5, 0, 0);

  // A packet under a new epoch, before reconciliation, cannot rewind or advance state.
  const resync1 = reducer.ingest("atlas", "run-1", 21, 100, pose(21), 0.5, 1);
  const resync2 = reducer.ingest("atlas", "run-1", 1, 200, pose(1), 0.5, 1);
  assert.equal(resync1.state, "resync");
  assert.equal(resync2.state, "resync");
  const beforeReconcile = reducer.status("atlas", "run-1");
  assert.equal(beforeReconcile.lastSeq, 20, "the cursor must not move while unreconciled packets arrive under the new epoch");
  assert.equal(beforeReconcile.pendingReconciliation, true);

  // Only an explicit trusted snapshot rebases the cursor onto the new epoch.
  reducer.reconcile("atlas", "run-1", 1, pose(1), 0.5, 300, 1);
  const afterReconcile = reducer.status("atlas", "run-1");
  assert.equal(afterReconcile.lastSeq, 1);
  assert.equal(afterReconcile.epoch, 1);
  assert.equal(afterReconcile.pendingReconciliation, false);

  // A genuinely new current packet under the rebased epoch now advances normally.
  const current = reducer.ingest("atlas", "run-1", 2, 400, pose(2), 0.5, 1);
  assert.equal(current.state, "current");
  assert.equal(reducer.status("atlas", "run-1").lastSeq, 2);
});

test("a bounded recent-sample buffer never grows past its limit across a long replay", () => {
  const reducer = new TelemetryReducer();
  reducer.reconcile("atlas", "run-1", 0, pose(0), 0, 0, 0);
  for (let seq = 1; seq <= 200; seq++) reducer.ingest("atlas", "run-1", seq, seq * 10, pose(seq), 0.5, 0);
  const status = reducer.status("atlas", "run-1");
  assert.equal(status.lastSeq, 200);
  assert.ok(status.bufferSize <= 50, "the buffer must stay bounded, not grow with every observation ever seen");
});

test("an invalid packet (non-finite pose) is rejected without touching the cursor", () => {
  const reducer = new TelemetryReducer();
  reducer.reconcile("atlas", "run-1", 5, pose(5), 0.5, 0, 0);
  const result = reducer.ingest("atlas", "run-1", 6, 100, { x: NaN, z: 0, heading: 0 }, 0.5, 0);
  assert.equal(result.accepted, false);
  assert.equal(reducer.status("atlas", "run-1").lastSeq, 5);
});
