// Models an assumption (physical, learned, enforced, environment, evidence or
// organizational) with a claim version and predicate version/scope versioned
// independently. Historical observation rows are append-only and immutable:
// recording a new one never edits or removes an earlier row, so three
// unsuccessful v1 attempts stay bounded historical evidence forever, never
// quietly promoted into proof of permanent inability (BR-F051-01). A missing
// predicate version or scope makes the assumption unusable as support,
// regardless of how many historical observations exist under some other
// version. For the assumption's own active predicate version and scope, a
// single valid counterexample always outranks any number of prior supporting
// observations.
export type AssumptionKind =
  | "physical"
  | "learned"
  | "enforced"
  | "environment"
  | "evidence"
  | "organizational";
export type EvaluationResult = "support" | "contradict";
export type ObservationLink = Readonly<{
  observationId: string;
  predicateVersion: string;
  scope: string;
  result: EvaluationResult;
  sourceFrame: string;
}>;
export type AssumptionState = "unusable" | "untested" | "bounded" | "contradicted";

export class Assumption {
  readonly id: string;
  readonly kind: AssumptionKind;
  readonly #claimVersion: number;
  readonly #predicateVersion: string | null;
  readonly #scope: string | null;
  readonly #observations: ObservationLink[] = [];

  constructor(
    id: string,
    kind: AssumptionKind,
    claimVersion: number,
    predicateVersion: string | null,
    scope: string | null,
  ) {
    this.id = id;
    this.kind = kind;
    this.#claimVersion = claimVersion;
    this.#predicateVersion = predicateVersion;
    this.#scope = scope;
  }

  claimVersion(): number {
    return this.#claimVersion;
  }

  predicateVersion(): string | null {
    return this.#predicateVersion;
  }

  scope(): string | null {
    return this.#scope;
  }

  // Append-only; a historical row is never edited or removed once recorded.
  record(observation: ObservationLink): void {
    this.#observations.push(observation);
  }

  observationsFor(predicateVersion: string, scope: string): readonly ObservationLink[] {
    return this.#observations.filter((o) => o.predicateVersion === predicateVersion && o.scope === scope);
  }

  // Evaluates only against this assumption's own currently active predicate
  // version and scope; observations recorded under a different, earlier version
  // never affect this result, however many of them there are.
  state(): AssumptionState {
    if (this.#predicateVersion === null || this.#scope === null) return "unusable";
    const relevant = this.observationsFor(this.#predicateVersion, this.#scope);
    if (relevant.some((o) => o.result === "contradict")) return "contradicted";
    if (relevant.length === 0) return "untested";
    return "bounded";
  }

  // Produces a new draft with its own claim version and candidate predicate
  // version/scope; this assumption's own fields and history are never mutated.
  // Historical rows are carried onto the draft by value, so the draft can see
  // v1's own bounded evidence without being able to alter it.
  draft(candidatePredicateVersion: string | null, candidateScope: string | null): Assumption {
    const copy = new Assumption(this.id, this.kind, this.#claimVersion + 1, candidatePredicateVersion, candidateScope);
    for (const observation of this.#observations) copy.record(observation);
    return copy;
  }
}
