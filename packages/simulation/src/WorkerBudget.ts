// Bounds how many simulation workers run at once and how many bytes they may hold,
// queuing excess requests in FIFO order. A release tombstone (BR-F024-01) prevents a
// duplicate callback — the same worker's crash and timeout both firing, or a crash
// callback arriving twice — from decrementing the active count a second time or
// admitting a second waiting job for a lease that already left.
export type LeaseId = string;
export type TerminationReason = "complete" | "crash" | "timeout";
export type RunOutcome = "complete" | "incomplete";
export type WaitEntry = Readonly<{ workspace: string; run: string; deadline: number; byteLimit: number }>;
export type Lease = Readonly<{
  id: LeaseId;
  workspace: string;
  run: string;
  deadline: number;
  byteLimit: number;
}>;
export type TerminationResult = Readonly<{ outcome: "released" | "duplicate"; admitted: LeaseId | null }>;

export class WorkerBudget {
  readonly #limit: number;
  readonly #totalByteBudget: number;
  readonly #active = new Map<LeaseId, Lease>();
  readonly #queue: WaitEntry[] = [];
  readonly #released = new Set<LeaseId>();
  readonly #outcomes = new Map<string, RunOutcome>();
  #totalBytesInUse = 0;
  #peakActive = 0;
  #nextId = 1;

  constructor(limit: number, totalByteBudget: number = Number.POSITIVE_INFINITY) {
    this.#limit = limit;
    this.#totalByteBudget = totalByteBudget;
  }

  get activeCount(): number {
    return this.#active.size;
  }
  get queuedCount(): number {
    return this.#queue.length;
  }
  get peakActive(): number {
    return this.#peakActive;
  }
  outcomeOf(run: string): RunOutcome | undefined {
    return this.#outcomes.get(run);
  }
  leaseFor(run: string): Lease | undefined {
    return [...this.#active.values()].find((l) => l.run === run);
  }

  // Admits immediately below the limit, else queues. Over the total byte budget is
  // refused outright, queued or not, rather than silently admitted later.
  request(workspace: string, run: string, deadline: number, byteLimit: number): LeaseId | null {
    if (this.#totalBytesInUse + byteLimit > this.#totalByteBudget)
      throw new RangeError("BYTE_BUDGET_EXCEEDED");
    if (this.#active.size < this.#limit) return this.#admit({ workspace, run, deadline, byteLimit });
    this.#queue.push({ workspace, run, deadline, byteLimit });
    return null;
  }

  #admit(entry: WaitEntry): LeaseId {
    const id = String(this.#nextId++);
    this.#active.set(id, { id, ...entry });
    this.#totalBytesInUse += entry.byteLimit;
    this.#peakActive = Math.max(this.#peakActive, this.#active.size);
    return id;
  }

  // Terminates one lease for any reason. A crash or a timeout marks its run
  // incomplete; nothing transfers that run's state onto whichever job is admitted
  // next. A second termination of the same lease, by any reason, is a no-op.
  terminate(id: LeaseId, reason: TerminationReason): TerminationResult {
    if (this.#released.has(id) || !this.#active.has(id)) return { outcome: "duplicate", admitted: null };
    const lease = this.#active.get(id)!;
    this.#active.delete(id);
    this.#released.add(id);
    this.#totalBytesInUse -= lease.byteLimit;
    this.#outcomes.set(lease.run, reason === "complete" ? "complete" : "incomplete");
    const next = this.#queue.shift();
    return { outcome: "released", admitted: next ? this.#admit(next) : null };
  }

  // Drops any active lease whose worker is no longer among the ones actually alive,
  // as a crash — closing leaks a crashed worker's own callback never arrived to close.
  reconcile(aliveIds: ReadonlySet<LeaseId>): LeaseId[] {
    const leaked = [...this.#active.keys()].filter((id) => !aliveIds.has(id));
    for (const id of leaked) this.terminate(id, "crash");
    return leaked;
  }

  // Cancels every outstanding lease and queued request at once, as a workspace reset
  // does; no partial state of any cancelled run survives it.
  reset(): void {
    this.#active.clear();
    this.#queue.length = 0;
    this.#totalBytesInUse = 0;
  }
}
