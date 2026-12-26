// A fork never inherits authorization: physical identity, the active baseline and
// any site approval ("passport") attached to the parent all stay with the parent.
// The branch head and the immutable revision history are kept as two separate
// concepts (BR-F028-01's optimistic concurrency): forking against a stale head is
// a conflict that creates nothing, unless the exact same request key already won —
// in which case the original child is replayed, never duplicated.
export type ConfigurationId = string;
export type Approval = Readonly<{ approvedBy: string; site: string }> | null;
export type Configuration = Readonly<{
  id: ConfigurationId;
  machineId: string;
  revision: number;
  parentId: ConfigurationId | null;
  fields: Readonly<Record<string, unknown>>;
  approval: Approval;
}>;
export type ForkOutcome =
  | Readonly<{ outcome: "forked"; created: 1; child: Configuration }>
  | Readonly<{ outcome: "conflict"; created: 0; currentRevision: number }>
  | Readonly<{ outcome: "replay"; created: 0; child: Configuration }>;

export class ConfigurationService {
  readonly #history = new Map<ConfigurationId, Configuration>();
  readonly #head = new Map<string, Configuration>();
  readonly #activeConfigId = new Map<string, ConfigurationId>();
  readonly #requestKeys = new Map<string, Configuration>();
  #nextId = 1;

  // Seeds the branch head (and, by default, the active baseline) with a parent that
  // may itself already carry a passport — a pre-existing site approval a later fork
  // must never inherit.
  seed(machineId: string, fields: Record<string, unknown>, approval: Approval = null, revision = 1): Configuration {
    const config: Configuration = {
      id: `C-${this.#nextId++}`,
      machineId,
      revision,
      parentId: null,
      fields: Object.freeze({ ...fields }),
      approval,
    };
    this.#history.set(config.id, config);
    this.#head.set(machineId, config);
    this.#activeConfigId.set(machineId, config.id);
    return config;
  }

  headRevision(machineId: string): number {
    return this.#head.get(machineId)?.revision ?? 0;
  }

  activeConfiguration(machineId: string): Configuration | null {
    const id = this.#activeConfigId.get(machineId);
    return id ? (this.#history.get(id) ?? null) : null;
  }

  get(id: ConfigurationId): Configuration | null {
    return this.#history.get(id) ?? null;
  }

  // Creates an immutable child off the current head, bumping the branch's head
  // revision, but never touches the active baseline — a candidate must be
  // explicitly activated elsewhere, never implicitly by the act of forking it.
  fork(machineId: string, expectedRevision: number, fields: Record<string, unknown>, requestKey: string): ForkOutcome {
    const replay = this.#requestKeys.get(requestKey);
    if (replay) return { outcome: "replay", created: 0, child: replay };

    const head = this.#head.get(machineId);
    if (!head) throw new RangeError("NOT_FOUND");
    if (head.revision !== expectedRevision) {
      return { outcome: "conflict", created: 0, currentRevision: head.revision };
    }

    const child: Configuration = {
      id: `C-${this.#nextId++}`,
      machineId,
      revision: head.revision + 1,
      parentId: head.id,
      fields: Object.freeze({ ...head.fields, ...fields }),
      approval: null,
    };
    this.#history.set(child.id, child);
    this.#head.set(machineId, child);
    this.#requestKeys.set(requestKey, child);
    return { outcome: "forked", created: 1, child };
  }
}
