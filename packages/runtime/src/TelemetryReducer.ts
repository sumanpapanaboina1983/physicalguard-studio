export type Pose = Readonly<{ x: number; z: number; heading: number }>;
export type Sample = Readonly<{ seq: number; timeMs: number; pose: Pose; speed: number }>;
export type SampleState = "current" | "duplicate" | "old" | "gap" | "resync";

function finitePose(pose: Pose) {
  return Number.isFinite(pose.x) && Number.isFinite(pose.z) && Number.isFinite(pose.heading);
}

// Pure projection the executable examples exercise directly: no side effects, no buffer,
// just where a bare (lastSeq, incomingSeq, sameEpoch) triple lands.
export function classify(lastSeq: number, incomingSeq: number, sameEpoch: boolean): { state: SampleState; projectedSeq: number } {
  if (!sameEpoch) return { state: "resync", projectedSeq: lastSeq };
  if (incomingSeq === lastSeq) return { state: "duplicate", projectedSeq: lastSeq };
  if (incomingSeq < lastSeq) return { state: "old", projectedSeq: lastSeq };
  if (incomingSeq === lastSeq + 1) return { state: "current", projectedSeq: incomingSeq };
  return { state: "gap", projectedSeq: incomingSeq };
}

const BUFFER_LIMIT = 50;

interface StreamState {
  epoch: number;
  lastSeq: number;
  latest: Sample | null;
  buffer: Sample[];
  pendingReconciliation: boolean;
}

export type IngestResult =
  | { accepted: false; reason: "invalid" }
  | { accepted: true; state: SampleState; latest: Sample | null; pendingReconciliation: boolean };

// One stream epoch per robot and mission: each (machineId, runId) pair owns an
// independent cursor, buffer and epoch, so interleaved Relay and Atlas samples can
// never cross-contaminate each other's state - the outcome AC-F041-01 requires.
export class TelemetryReducer {
  #streams = new Map<string, StreamState>();

  #key(machineId: string, runId: string) {
    return `${machineId}:${runId}`;
  }

  #stream(machineId: string, runId: string, epoch: number): StreamState {
    const key = this.#key(machineId, runId);
    let s = this.#streams.get(key);
    if (!s) {
      s = { epoch, lastSeq: -1, latest: null, buffer: [], pendingReconciliation: false };
      this.#streams.set(key, s);
    }
    return s;
  }

  ingest(machineId: string, runId: string, seq: number, timeMs: number, pose: Pose, speed: number, epoch = 0): IngestResult {
    if (!machineId || !runId || !Number.isInteger(seq) || !Number.isFinite(timeMs) || !Number.isFinite(speed) || !finitePose(pose))
      return { accepted: false, reason: "invalid" };

    const stream = this.#stream(machineId, runId, epoch);
    const bootstrapping = stream.lastSeq === -1 && stream.latest === null;
    const sameEpoch = bootstrapping || stream.epoch === epoch;
    const { state } = classify(stream.lastSeq, seq, sameEpoch);

    // Out-of-order or stale packets cannot rewind current state: old and duplicate
    // packets, and a fresh epoch's packets before reconciliation, never touch the cursor.
    if (state === "old" || state === "duplicate") return { accepted: true, state, latest: stream.latest, pendingReconciliation: stream.pendingReconciliation };
    if (state === "resync") {
      stream.pendingReconciliation = true;
      return { accepted: true, state, latest: stream.latest, pendingReconciliation: true };
    }

    const sample: Sample = { seq, timeMs, pose, speed };
    stream.buffer.push(sample);
    if (stream.buffer.length > BUFFER_LIMIT) stream.buffer.shift();
    stream.epoch = epoch;
    stream.lastSeq = seq;
    stream.latest = sample;
    // A newer gap pose is display-only until reconciliation: the cursor and the shown
    // pose both advance (so a later old/duplicate packet still compares correctly), but
    // the incident flag stays set apart from the freshness value until reconcile() runs.
    stream.pendingReconciliation = state === "gap";
    return { accepted: true, state, latest: sample, pendingReconciliation: stream.pendingReconciliation };
  }

  // On reconnect obtain a trusted snapshot then rebase the local cursor: this is the
  // only way a stream's epoch and cursor move forward once a resync has been flagged.
  reconcile(machineId: string, runId: string, snapshotSeq: number, pose: Pose, speed: number, timeMs: number, epoch: number) {
    const stream = this.#stream(machineId, runId, epoch);
    const sample: Sample = { seq: snapshotSeq, timeMs, pose, speed };
    stream.epoch = epoch;
    stream.lastSeq = snapshotSeq;
    stream.latest = sample;
    stream.buffer = [sample];
    stream.pendingReconciliation = false;
    return { latest: sample };
  }

  status(machineId: string, runId: string) {
    const s = this.#streams.get(this.#key(machineId, runId));
    return s ? { latest: s.latest, lastSeq: s.lastSeq, epoch: s.epoch, pendingReconciliation: s.pendingReconciliation, bufferSize: s.buffer.length } : null;
  }
}
