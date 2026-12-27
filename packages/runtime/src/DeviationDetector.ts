export type AnomalyState = "normal" | "open" | "unknown";
export type Observation = { state: AnomalyState; newFindings: number };

const DEFAULT_THRESHOLD_M = 1.5;

interface Episode {
  active: boolean;
  openedAtSeq: number | null;
  peakM: number;
  peakSeq: number | null;
  lastSeenSeq: number | null;
  thresholdRevision: number;
}

// Open on the first strictly greater fresh sample. Update peak and last-seen during the
// same episode without producing extra findings - this pure check never sees state.
function exceeds(offsetM: number, thresholdM: number) {
  return Number.isFinite(offsetM) && offsetM >= 0 && offsetM > thresholdM;
}

// Episodes are indexed by robot, route and epoch; the opening sequence and threshold
// revision are persisted on the episode itself so a replay can recover both.
export class DeviationDetector {
  #episodes = new Map<string, Episode>();
  #thresholdRevision = 1;

  #key(machineId: string, routeId: string, epoch: number) {
    return `${machineId}:${routeId}:${epoch}`;
  }

  #episode(machineId: string, routeId: string, epoch: number): Episode {
    const key = this.#key(machineId, routeId, epoch);
    let ep = this.#episodes.get(key);
    if (!ep) {
      ep = { active: false, openedAtSeq: null, peakM: -Infinity, peakSeq: null, lastSeenSeq: null, thresholdRevision: this.#thresholdRevision };
      this.#episodes.set(key, ep);
    }
    return ep;
  }

  observe(
    machineId: string,
    routeId: string,
    epoch: number,
    seq: number,
    offsetM: number | null,
    fresh: boolean,
    thresholdM = DEFAULT_THRESHOLD_M,
  ): Observation {
    const episode = this.#episode(machineId, routeId, epoch);

    // A telemetry gap is unknown and cannot close a prior finding: suspend inference,
    // keep the open episode exactly as it is, and report no new finding either way.
    if (!fresh || offsetM === null || !Number.isFinite(offsetM)) return { state: "unknown", newFindings: 0 };

    if (episode.active) {
      episode.peakM = Math.max(episode.peakM, offsetM);
      if (offsetM === episode.peakM) episode.peakSeq = seq;
      episode.lastSeenSeq = seq;
      return { state: "open", newFindings: 0 };
    }

    if (exceeds(offsetM, thresholdM)) {
      episode.active = true;
      episode.openedAtSeq = seq;
      episode.peakM = offsetM;
      episode.peakSeq = seq;
      episode.lastSeenSeq = seq;
      return { state: "open", newFindings: 1 };
    }

    return { state: "normal", newFindings: 0 };
  }

  status(machineId: string, routeId: string, epoch: number) {
    const ep = this.#episodes.get(this.#key(machineId, routeId, epoch));
    if (!ep) return null;
    return { active: ep.active, openedAtSeq: ep.openedAtSeq, peakM: ep.peakM, peakSeq: ep.peakSeq, lastSeenSeq: ep.lastSeenSeq, thresholdRevision: ep.thresholdRevision };
  }

  // A simulated acknowledged recovery is the only way to close an open episode; a
  // missing sample never does, per BR-F043-01.
  resolve(machineId: string, routeId: string, epoch: number) {
    const ep = this.#episodes.get(this.#key(machineId, routeId, epoch));
    if (ep) ep.active = false;
  }
}
