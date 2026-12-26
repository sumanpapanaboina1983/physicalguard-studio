// Each lane (baseline, candidate, ...) owns its own run header and observation
// cursor, tracked fully independently — cancelling one lane never touches the
// other. Cancel persists a cutoff sequence BEFORE the lane's lease is released,
// so a completion callback already in flight that arrives late (after the
// cutoff, or tagged with a stale generation from before a fork) is simply
// dropped rather than appended — cancelled work can never resume through a late
// callback (BR-F022-01). Editing a completed lane forks a brand-new draft lane
// under a fresh run ID; the completed lane's own history is never mutated, and
// the draft only becomes a real run on an explicit start.
export type RunState = "ready" | "running" | "stopped" | "completed" | "draft";
export type LaneHeader = Readonly<{
  runId: string;
  seed: number;
  generation: number;
  state: RunState;
  cutoffSeq: number | null;
}>;
export type RunObservation = Readonly<{ seq: number; generation: number; payload: unknown }>;

export class ExperimentLane {
  #header: LaneHeader;
  readonly #observations: RunObservation[] = [];

  constructor(runId: string, seed: number, state: "ready" | "draft" = "ready") {
    this.#header = { runId, seed, generation: 1, state, cutoffSeq: null };
  }

  header(): LaneHeader {
    return this.#header;
  }

  observations(): readonly RunObservation[] {
    return this.#observations;
  }

  // Freezes inputs by moving to running; only possible from ready or draft.
  start(): void {
    if (this.#header.state !== "ready" && this.#header.state !== "draft") {
      throw new RangeError("NOT_STARTABLE");
    }
    this.#header = { ...this.#header, state: "running" };
  }

  // Appends an observation only for the lane's current generation and only
  // before any cutoff this lane has recorded — a stale generation or a frame at
  // or past the cutoff is silently dropped, never appended, and the call
  // reports that so a caller can distinguish "accepted" from "ignored".
  observe(seq: number, generation: number, payload: unknown): boolean {
    if (generation !== this.#header.generation) return false;
    if (this.#header.cutoffSeq !== null && seq >= this.#header.cutoffSeq) return false;
    this.#observations.push({ seq, generation, payload });
    return true;
  }

  // Persists the cutoff before the lane is marked stopped, so any observation
  // already in flight at or after this point is rejected by observe() above.
  cancel(cutoffSeq: number): void {
    if (this.#header.state !== "running") return;
    this.#header = { ...this.#header, state: "stopped", cutoffSeq };
  }

  finish(): void {
    if (this.#header.state !== "running") return;
    this.#header = { ...this.#header, state: "completed" };
  }
}

export class ExperimentCoordinator {
  readonly #lanes = new Map<string, ExperimentLane>();
  #nextRunId = 1;

  #freshRunId(): string {
    return `RUN-${this.#nextRunId++}`;
  }

  createLane(laneName: string, seed: number): ExperimentLane {
    const lane = new ExperimentLane(this.#freshRunId(), seed);
    this.#lanes.set(laneName, lane);
    return lane;
  }

  lane(laneName: string): ExperimentLane | undefined {
    return this.#lanes.get(laneName);
  }

  // Forks a fresh draft lane with its own run ID and generation; the lane it
  // replaces in the map keeps existing exactly as it was under its own run ID —
  // nothing about it is edited or removed, only the active slot moves forward.
  editCompleted(laneName: string): ExperimentLane {
    const current = this.#lanes.get(laneName);
    if (!current) throw new RangeError("NO_LANE");
    if (current.header().state !== "completed") throw new RangeError("NOT_COMPLETED");
    const draft = new ExperimentLane(this.#freshRunId(), current.header().seed, "draft");
    this.#lanes.set(laneName, draft);
    return draft;
  }
}
