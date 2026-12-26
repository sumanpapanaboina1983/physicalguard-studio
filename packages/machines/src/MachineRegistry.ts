// Physical machines survive configuration changes: forking a candidate never
// creates a second row for the same physical unit, and a duplicate external ID
// within the same scope is a conflict rather than a second machine — but the same
// external label used by a different workspace is a genuinely separate identity,
// never joined by display name (BR-F026-01).
export type MachineId = string;
export type RegistrationResult =
  | Readonly<{ status: "created"; machineId: MachineId }>
  | Readonly<{ status: "conflict"; machineId: MachineId }>;
export type MachineRecord = Readonly<{
  machineId: MachineId;
  scope: string;
  externalId: string;
  site: string;
  activeConfiguration: string;
  revision: number;
}>;

export class MachineRegistry {
  readonly #byKey = new Map<string, MachineId>();
  readonly #machines = new Map<MachineId, MachineRecord>();
  #nextId = 1;

  // Inserts under the composite (scope, externalId) uniqueness key. A duplicate in
  // the same scope returns the existing machine as a conflict; it never inserts a
  // second row, even for a request that loses a genuine race to register first.
  register(scope: string, externalId: string, site: string): RegistrationResult {
    const key = `${scope}\u0000${externalId}`;
    const existing = this.#byKey.get(key);
    if (existing) return { status: "conflict", machineId: existing };
    const machineId = `M-${this.#nextId++}`;
    this.#byKey.set(key, machineId);
    this.#machines.set(machineId, { machineId, scope, externalId, site, activeConfiguration: "v1", revision: 1 });
    return { status: "created", machineId };
  }

  // A fork creates a child configuration under the same physical machine — never a
  // new registry row, and never visible or reachable from a different scope.
  fork(scope: string, machineId: MachineId, configuration: string): MachineRecord {
    const current = this.#machines.get(machineId);
    if (!current || current.scope !== scope) throw new RangeError("NOT_FOUND");
    const forked: MachineRecord = { ...current, revision: current.revision + 1 };
    this.#machines.set(machineId, forked);
    return { ...forked, activeConfiguration: configuration };
  }

  // Scoped search only: a result from another workspace, however it matches the
  // query, is never returned, and the active configuration reflects this scope's
  // own machine regardless of what any candidate fork elsewhere set.
  search(scope: string, query: string): readonly MachineRecord[] {
    const q = query.toLowerCase();
    return [...this.#machines.values()]
      .filter((m) => m.scope === scope && (m.externalId.toLowerCase().includes(q) || m.machineId === query))
      .sort((a, b) => a.machineId.localeCompare(b.machineId));
  }

  physicalCount(scope: string): number {
    return [...this.#machines.values()].filter((m) => m.scope === scope).length;
  }
}
