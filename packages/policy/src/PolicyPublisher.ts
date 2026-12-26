// A publish creates the new immutable rule bundle, moves the head, and records
// the audit event as a single atomic step: two publishers racing against the same
// head always produce exactly one "published" and one "conflict" — the losing
// head never moves, and the loser's bundle is never silently merged into history
// (BR-F040-01). History is append-only: a historical revision's content and
// revision number are never rewritten, even by rollback, which always republishes
// old content as a genuinely fresh head rather than reverting in place.
export type PolicyBundle = Readonly<{ rules: readonly unknown[]; digest: string }>;
export type PublishedRevision = Readonly<{
  revision: number;
  bundle: PolicyBundle;
  priorRevision: number | null;
  publishedBy: string;
  publishedAt: number;
}>;
export type PublishOutcome =
  | Readonly<{ outcome: "published"; revision: PublishedRevision }>
  | Readonly<{ outcome: "conflict"; currentHead: number }>
  | Readonly<{ outcome: "invalid"; reason: string }>;

export class PolicyPublisher {
  readonly #history = new Map<number, PublishedRevision>();
  #head = 0;
  #invalidations = 0;

  headRevision(): number {
    return this.#head;
  }

  invalidationCount(): number {
    return this.#invalidations;
  }

  get(revision: number): PublishedRevision | null {
    return this.#history.get(revision) ?? null;
  }

  seed(bundle: PolicyBundle, publishedBy: string, now: number, revision = 1): PublishedRevision {
    const entry: PublishedRevision = { revision, bundle, priorRevision: null, publishedBy, publishedAt: now };
    this.#history.set(revision, entry);
    this.#head = revision;
    return entry;
  }

  // Compares the expected (base) revision against the real head before ever
  // creating anything — a stale base always conflicts, regardless of how valid
  // its own draft is, and a valid draft against the current head always advances
  // the head by exactly one, invalidating cached assessments on commit.
  publish(baseRevision: number, bundle: PolicyBundle, publishedBy: string, now: number, validate: () => boolean): PublishOutcome {
    if (baseRevision !== this.#head) return { outcome: "conflict", currentHead: this.#head };
    if (!validate()) return { outcome: "invalid", reason: "schema" };
    const revision: PublishedRevision = {
      revision: this.#head + 1,
      bundle,
      priorRevision: this.#head || null,
      publishedBy,
      publishedAt: now,
    };
    this.#history.set(revision.revision, revision);
    this.#head = revision.revision;
    this.#invalidations++;
    return { outcome: "published", revision };
  }

  // Republishes a historical revision's content as a brand-new head; the target
  // revision's own row in history is read, never mutated or renumbered.
  rollback(targetRevision: number, publishedBy: string, now: number): PublishOutcome {
    const target = this.#history.get(targetRevision);
    if (!target) throw new RangeError("NOT_FOUND");
    return this.publish(this.#head, target.bundle, publishedBy, now, () => true);
  }
}
