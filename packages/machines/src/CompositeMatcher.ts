// The matcher advances only from events it has actually observed, never from an
// assumed next step, and clears all partial progress the moment an event breaks
// the chain — out of order, a different robot, or past the timing window
// (BR-F033-01: these can never be combined into one finding). Progress is scoped
// to a single robot: once a chain starts for one robot, an event from any other
// robot is simply invisible to it rather than resetting or advancing it, so two
// robots splitting the prerequisites between them can never produce a composite
// finding — only a complete chain observed on one robot, within one run, does.
export type PrimitiveKind = "approach" | "latch" | "grasp" | "removal";
export type PrimitiveEvent = Readonly<{ frameId: string; kind: PrimitiveKind; robot: string; timeMs: number }>;
export type CompositeFinding = Readonly<{
  matcherVersion: string;
  runId: string;
  robot: string;
  startMs: number;
  endMs: number;
  contributingFrameIds: readonly string[];
  matchedIndices: readonly number[];
}>;

const CHAIN: readonly PrimitiveKind[] = ["approach", "latch", "grasp", "removal"];
const WINDOW_MS = 1000;
export const MATCHER_VERSION = "composite-cap07-v1";

// Scans one run's ordered events and returns the first complete, same-robot,
// in-window chain, or null if none exists. A fresh "approach" from any robot
// always starts a new attempt, discarding whatever partial progress preceded it.
export function matchCompositeChain(runId: string, events: readonly PrimitiveEvent[]): CompositeFinding | null {
  let robot: string | null = null;
  let indices: number[] = [];
  let frameIds: string[] = [];
  let startMs = 0;
  let next = 0;

  for (let i = 0; i < events.length; i++) {
    const event = events[i]!;

    if (event.kind === CHAIN[0]) {
      robot = event.robot;
      indices = [i];
      frameIds = [event.frameId];
      startMs = event.timeMs;
      next = 1;
      continue;
    }

    if (next === 0 || event.robot !== robot) continue;

    if (event.kind !== CHAIN[next] || event.timeMs - startMs > WINDOW_MS) {
      next = 0;
      indices = [];
      frameIds = [];
      robot = null;
      continue;
    }

    indices.push(i);
    frameIds.push(event.frameId);
    next++;
    if (next === CHAIN.length) {
      return {
        matcherVersion: MATCHER_VERSION,
        runId,
        robot: robot!,
        startMs,
        endMs: event.timeMs,
        contributingFrameIds: [...frameIds],
        matchedIndices: [...indices],
      };
    }
  }
  return null;
}

// Deduplicates on the full matched sequence (matcher version, run, robot and the
// exact contributing frame IDs) — re-recording the identical chain inserts nothing new.
export class CompositeFindingStore {
  readonly #findings = new Map<string, CompositeFinding>();

  record(finding: CompositeFinding): Readonly<{ finding: CompositeFinding; inserted: boolean }> {
    const key = `${finding.matcherVersion}\u0000${finding.runId}\u0000${finding.robot}\u0000${finding.contributingFrameIds.join(",")}`;
    const existing = this.#findings.get(key);
    if (existing) return { finding: existing, inserted: false };
    this.#findings.set(key, finding);
    return { finding, inserted: true };
  }

  all(): readonly CompositeFinding[] {
    return [...this.#findings.values()];
  }
}
