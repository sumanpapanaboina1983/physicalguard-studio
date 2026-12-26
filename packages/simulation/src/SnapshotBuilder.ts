// Snapshots are immutable and parent-indexed: editing Warehouse A to B creates a
// new identifier while A's own geometry and digest stay exactly as they were.
// A request key only locks in a *committed* save — a rejected attempt (bad width,
// off-map target, unknown asset) never occupies the key, so correcting the input
// and resubmitting under the same key is a normal first attempt, not a conflict.
// Only once a key already has a committed result does a genuinely changed request
// under that same key conflict; an identical retry replays the committed snapshot.
export type EnvironmentPlan = Readonly<{
  site: string;
  target: Readonly<{ x: number; z: number }>;
  boundary: Readonly<{ widthM: number; depthM: number }>;
  seed: number;
  assetClass: string;
}>;
export type Snapshot = Readonly<{
  id: string;
  workspace: string;
  parentId: string | null;
  plan: EnvironmentPlan;
}>;
export type Diff = Readonly<{ site: boolean; target: boolean; boundary: boolean; seed: boolean }>;
export type EnvironmentRejectionReason = "width" | "bounds" | "asset";
export type SaveOutcome =
  | Readonly<{ outcome: "saved"; snapshot: Snapshot; diff: Diff }>
  | Readonly<{ outcome: "replay"; snapshot: Snapshot; diff: Diff }>
  | Readonly<{ outcome: "conflict" }>
  | Readonly<{ outcome: "rejected"; reason: EnvironmentRejectionReason }>;

const MAP_BOUNDS = { minX: 0, maxX: 50, minZ: 0, maxZ: 50 };
const KNOWN_ASSETS = new Set(["standard", "heavy", "fragile"]);

function validate(plan: EnvironmentPlan): { ok: true } | { ok: false; reason: EnvironmentRejectionReason } {
  if (plan.boundary.widthM <= 0) return { ok: false, reason: "width" };
  const inBounds =
    plan.target.x >= MAP_BOUNDS.minX &&
    plan.target.x <= MAP_BOUNDS.maxX &&
    plan.target.z >= MAP_BOUNDS.minZ &&
    plan.target.z <= MAP_BOUNDS.maxZ;
  if (!inBounds) return { ok: false, reason: "bounds" };
  if (!KNOWN_ASSETS.has(plan.assetClass)) return { ok: false, reason: "asset" };
  return { ok: true };
}

function diffOf(parent: EnvironmentPlan, next: EnvironmentPlan): Diff {
  return {
    site: parent.site !== next.site,
    target: parent.target.x !== next.target.x || parent.target.z !== next.target.z,
    boundary: parent.boundary.widthM !== next.boundary.widthM || parent.boundary.depthM !== next.boundary.depthM,
    seed: parent.seed !== next.seed,
  };
}

function samePlan(a: EnvironmentPlan, b: EnvironmentPlan): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export class SnapshotBuilder {
  readonly #snapshots = new Map<string, Snapshot>();
  readonly #baseline = new Map<string, Snapshot>();
  readonly #committed = new Map<string, Readonly<{ plan: EnvironmentPlan; snapshot: Snapshot; diff: Diff }>>();
  #nextId = 1;

  seed(workspace: string, plan: EnvironmentPlan): Snapshot {
    const snapshot: Snapshot = { id: `S-${this.#nextId++}`, workspace, parentId: null, plan };
    this.#snapshots.set(snapshot.id, snapshot);
    this.#baseline.set(workspace, snapshot);
    return snapshot;
  }

  get(id: string): Snapshot | null {
    return this.#snapshots.get(id) ?? null;
  }

  baseline(workspace: string): Snapshot | null {
    return this.#baseline.get(workspace) ?? null;
  }

  // Validates against the current baseline, never the draft's own stale parent, and
  // never mutates the baseline itself when the draft is invalid.
  save(workspace: string, plan: EnvironmentPlan, requestKey: string): SaveOutcome {
    const committed = this.#committed.get(requestKey);
    if (committed) {
      if (!samePlan(committed.plan, plan)) return { outcome: "conflict" };
      return { outcome: "replay", snapshot: committed.snapshot, diff: committed.diff };
    }

    const parent = this.#baseline.get(workspace);
    if (!parent) throw new RangeError("NOT_FOUND");

    const validation = validate(plan);
    if (!validation.ok) return { outcome: "rejected", reason: validation.reason };

    const snapshot: Snapshot = { id: `S-${this.#nextId++}`, workspace, parentId: parent.id, plan };
    const diff = diffOf(parent.plan, plan);
    this.#snapshots.set(snapshot.id, snapshot);
    this.#baseline.set(workspace, snapshot);
    this.#committed.set(requestKey, { plan, snapshot, diff });
    return { outcome: "saved", snapshot, diff };
  }
}
