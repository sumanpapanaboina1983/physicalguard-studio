import { RecordedFleetBridge } from "@physicalguard/runtime";

export function run({ xM, yM, mapped }) {
  const bridge = new RecordedFleetBridge();
  const result = bridge.replay("atlas", "run-1", {
    recordingDigest: "sha256:test-recording",
    topic: "/tf",
    sourceTimestampMs: 1000,
    seq: 1,
    xM,
    yM,
    mapped,
  });
  return { mapX: result.mapX, mapY: result.mapY, state: result.state };
}
