export * from "./WarehouseModel.ts";
export * from "./WorkerBudget.ts";
export * from "./ControllerRegistry.ts";
export * from "./SnapshotBuilder.ts";
export * from "./ExperimentCoordinator.ts";
export type Probe = { scene: "free-slide" | "stop-contact"; ticks: number; stepMs: 20 };
export type Sample = { timeMs: number; xM: number; contact: boolean };
export interface Simulator {
  run(input: Probe): Promise<{ engine: string; trace: Sample[] }>;
}

// SimulatorPort: the lifecycle a consumer (Studio's Lab, or a future warehouse run)
// drives a conformance scene through. Engine-independent: it steps a Simulator's
// precomputed trace rather than knowing how any engine actually integrates physics.
export type Scene = "free-slide" | "stop-contact";
export type Spec = Readonly<{
  runId: string;
  scene: Scene;
  seed: number;
  stepMs: 20;
  maxSteps: number;
}>;
export type Source = Readonly<{ engine: string; fidelity: "physics" | "behavioral" | "recorded" }>;
export type SimEvent = Readonly<{ type: "contact-start" | "contact-end"; pair: readonly [string, string] }>;
export type Frame = Readonly<{
  runId: string;
  generation: number;
  seq: number;
  simTimeMs: number;
  xM: number;
  velocityMps: number;
  events: readonly SimEvent[];
}>;
export type SimulatorErrorCode = "INVALID" | "BUSY" | "LIMIT_REACHED" | "STALE" | "CLOSED";
export class SimulatorError extends Error {
  readonly code: SimulatorErrorCode;
  constructor(code: SimulatorErrorCode, message: string) {
    super(message);
    this.code = code;
  }
}
export interface Session {
  readonly source: Source;
  observe(): Promise<Frame>;
  advance(action: { kind: "coast" }): Promise<Frame>;
  reset(): Promise<Frame>;
  dispose(): Promise<void>;
}

function buildFrames(runId: string, generation: number, raw: readonly Sample[]): Frame[] {
  const frames: Frame[] = [];
  for (let i = 0; i < raw.length; i++) {
    const s = raw[i]!;
    const prev = i > 0 ? raw[i - 1]! : undefined;
    const velocityMps = i === 0 || !prev ? 0.5 : (s.xM - prev.xM) / 0.02;
    const events: SimEvent[] = [];
    if (s.contact && !prev?.contact) events.push({ type: "contact-start", pair: ["slider", "stop"] });
    if (!s.contact && prev?.contact) events.push({ type: "contact-end", pair: ["slider", "stop"] });
    frames.push({ runId, generation, seq: i, simTimeMs: s.timeMs, xM: s.xM, velocityMps, events });
  }
  return frames;
}

export async function open(input: Spec, engine: Simulator): Promise<Session> {
  if (!Number.isInteger(input.maxSteps) || input.maxSteps < 0 || input.maxSteps > 100)
    throw new SimulatorError("INVALID", "maxSteps must be an integer from 0 to 100");
  if (!Number.isFinite(input.seed)) throw new SimulatorError("INVALID", "seed must be finite");
  if (input.stepMs !== 20) throw new SimulatorError("INVALID", "stepMs must be 20");
  if (input.scene !== "free-slide" && input.scene !== "stop-contact")
    throw new SimulatorError("INVALID", "unknown scene");

  let generation = 1;
  let closed = false;
  let busy = false;
  let cursor = 0;
  let frames: Frame[];
  let source: Source;

  const build = async () => {
    const r = await engine.run({ scene: input.scene, ticks: input.maxSteps, stepMs: 20 });
    source = { engine: r.engine, fidelity: "physics" };
    frames = buildFrames(input.runId, generation, r.trace);
  };
  await build();

  const assertOpen = () => {
    if (closed) throw new SimulatorError("CLOSED", "session disposed");
  };

  return {
    get source() {
      return source;
    },
    async observe() {
      assertOpen();
      return frames[cursor]!;
    },
    async advance() {
      assertOpen();
      if (busy) throw new SimulatorError("BUSY", "an advance is already in flight for this session");
      if (cursor >= frames.length - 1) throw new SimulatorError("LIMIT_REACHED", "no further steps recorded for this run");
      busy = true;
      const myGeneration = generation;
      try {
        // Yield once so a reset issued while this call is in flight can supersede it:
        // the stale generation check below is what makes a late reply inert.
        await Promise.resolve();
        assertOpen();
        if (myGeneration !== generation) throw new SimulatorError("STALE", "superseded by a reset");
        cursor += 1;
        return frames[cursor]!;
      } finally {
        busy = false;
      }
    },
    async reset() {
      assertOpen();
      generation += 1;
      cursor = 0;
      await build();
      return frames[0]!;
    },
    async dispose() {
      closed = true;
    },
  };
}
