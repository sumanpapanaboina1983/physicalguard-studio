// Append-only evidence store keyed by a unique evaluation key (session,
// machine, run and assertion together): once a record is written under a
// key, its canonical bytes are never changed. A retry with byte-identical
// canonical content under the same key is a replay and always returns the
// original evidence ID, never a new row. A retry with genuinely different
// content under that same key is a conflict, rejected outright rather than
// treated as an update — recorded bytes can never change underneath an
// existing ID (BR-F063-01). A genuinely new evaluation key always creates a
// new record and a new ID, even if its payload happens to be byte-identical
// to another run's, since evidence identity is the key, not the content. A
// historical correction never mutates an old record — it appends a new one
// that explicitly references the record it supersedes.
export type EvidenceResult = "passed" | "failed" | "inconclusive";
export type EvidenceRecord = Readonly<{
  evidenceId: string;
  evaluationKey: string;
  canonicalBytes: string;
  traceDigest: string;
  inputVersions: Readonly<Record<string, string>>;
  producer: string;
  trustClass: string;
  originalResult: EvidenceResult;
  observedAtMs: number;
  session: string;
  machine: string;
  runId: string;
  supersedes?: string;
}>;
export type IngestInput = Readonly<{
  evaluationKey: string;
  canonicalBytes: string;
  traceDigest: string;
  inputVersions: Readonly<Record<string, string>>;
  producer: string;
  trustClass: string;
  originalResult: EvidenceResult;
  observedAtMs: number;
  session: string;
  machine: string;
  runId: string;
}>;
export type IngestOutcome =
  | Readonly<{ outcome: "created"; evidenceId: string }>
  | Readonly<{ outcome: "replay"; evidenceId: string }>
  | Readonly<{ outcome: "conflict"; evidenceId: string; reason: string }>;

export class EvidenceRepository {
  readonly #byKey = new Map<string, EvidenceRecord>();
  readonly #byId = new Map<string, EvidenceRecord>();
  #nextId = 1;

  ingest(input: IngestInput): IngestOutcome {
    const existing = this.#byKey.get(input.evaluationKey);
    if (!existing) {
      const evidenceId = `EV-${this.#nextId++}`;
      const record: EvidenceRecord = { evidenceId, ...input };
      this.#byKey.set(input.evaluationKey, record);
      this.#byId.set(evidenceId, record);
      return { outcome: "created", evidenceId };
    }
    if (existing.canonicalBytes === input.canonicalBytes) {
      return { outcome: "replay", evidenceId: existing.evidenceId };
    }
    return { outcome: "conflict", evidenceId: existing.evidenceId, reason: "conflicting payload under an existing evaluation key" };
  }

  // A correction appends a brand-new record under its own evaluation key,
  // referencing the record it supersedes; the superseded record's own bytes
  // and ID are never touched.
  correct(supersededEvidenceId: string, input: IngestInput): EvidenceRecord {
    const evidenceId = `EV-${this.#nextId++}`;
    const record: EvidenceRecord = { evidenceId, ...input, supersedes: supersededEvidenceId };
    this.#byKey.set(input.evaluationKey, record);
    this.#byId.set(evidenceId, record);
    return record;
  }

  get(evidenceId: string): EvidenceRecord | null {
    return this.#byId.get(evidenceId) ?? null;
  }

  listBy(session: string, machine: string, runId: string): readonly EvidenceRecord[] {
    return [...this.#byId.values()].filter((r) => r.session === session && r.machine === machine && r.runId === runId);
  }

  get size(): number {
    return this.#byId.size;
  }
}
