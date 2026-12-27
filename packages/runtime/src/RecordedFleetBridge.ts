import { TelemetryReducer } from "./TelemetryReducer.ts";

export type FrameState = "recorded" | "quarantine";
export type MappedPose = { mapX: number; mapY: number; state: FrameState };

// The approved rigid transform for this recording: translate +3m on X, no rotation.
// Quarantined coordinates are masked test values (0,0) and must never render as if
// they were a real reading.
const TRANSFORM = { dx: 3, dy: 0 };

export function mapPose(xM: number, yM: number, mapped: boolean): MappedPose {
  if (!mapped) return { mapX: 0, mapY: 0, state: "quarantine" };
  return { mapX: xM + TRANSFORM.dx, mapY: yM + TRANSFORM.dy, state: "recorded" };
}

export interface RecordedSample {
  recordingDigest: string;
  topic: string;
  sourceTimestampMs: number;
  seq: number;
  xM: number;
  yM: number;
  mapped: boolean;
}

export type Provenance = { recordingDigest: string; transformRevision: number; topic: string; sourceTimestampMs: number };
export type ReplayResult = MappedPose & { provenance: Provenance | null };

// Reads a scoped recorded ROS 2 / Open-RMF sample offline and feeds the normalized
// frame through RT-01's own TelemetryReducer with full recording provenance. Uses
// only local recorded material: this adapter never loads a publisher or a device
// credential, enforced as a literal frozen zero rather than a configurable option.
export class RecordedFleetBridge {
  readonly config = Object.freeze({ publisherCount: 0, controlEndpointCount: 0 });
  #reducer: TelemetryReducer;
  #transformRevision: number;
  #quarantineCount = 0;

  constructor(reducer: TelemetryReducer = new TelemetryReducer(), transformRevision = 1) {
    this.#reducer = reducer;
    this.#transformRevision = transformRevision;
  }

  get quarantineCount() {
    return this.#quarantineCount;
  }

  replay(machineId: string, runId: string, sample: RecordedSample): ReplayResult {
    const projection = mapPose(sample.xM, sample.yM, sample.mapped);
    if (projection.state === "quarantine") {
      this.#quarantineCount += 1;
      return { ...projection, provenance: null };
    }
    const pose = { x: projection.mapX, z: projection.mapY, heading: 0 };
    this.#reducer.ingest(machineId, runId, sample.seq, sample.sourceTimestampMs, pose, 0, 0);
    return {
      ...projection,
      provenance: {
        recordingDigest: sample.recordingDigest,
        transformRevision: this.#transformRevision,
        topic: sample.topic,
        sourceTimestampMs: sample.sourceTimestampMs,
      },
    };
  }

  latest(machineId: string, runId: string) {
    return this.#reducer.status(machineId, runId);
  }
}
