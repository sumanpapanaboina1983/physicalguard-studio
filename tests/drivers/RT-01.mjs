import { TelemetryReducer } from "@physicalguard/runtime";

export function run({ lastSeq, incomingSeq, sameEpoch }) {
  const reducer = new TelemetryReducer();
  const pose = { x: 1, z: 1, heading: 0 };
  // Seed the baseline exactly like a real reconnect would: a trusted snapshot
  // establishes the cursor, never the probe branch under test.
  reducer.reconcile("atlas", "run-1", lastSeq, pose, 0.5, 0, 0);
  const incomingEpoch = sameEpoch ? 0 : 1;
  const result = reducer.ingest("atlas", "run-1", incomingSeq, 1000, pose, 0.5, incomingEpoch);
  const status = reducer.status("atlas", "run-1");
  return { state: result.state, projectedSeq: status.lastSeq };
}
