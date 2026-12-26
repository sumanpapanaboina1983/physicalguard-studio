// Indexes behavior and governance scenarios by catalog version, scenario ID
// and revision, and publishes a new revision as an immutable record: once
// written, a revision's content is never edited and never deleted, so a
// pinned historical query always stays stable even after later activity.
// Only mandatory coverage (a claim link and a required-observation predicate)
// moves the active pointer; a duplicate revision is rejected before either
// claim requirement is even checked, since re-publishing an existing revision
// is never a content problem to begin with (BR-F056-01). An expected
// predicate is reviewed independently from execution and never derived from
// a controller label.
export type ScenarioKind = "behavior" | "governance";
export type ScenarioContent = Readonly<{
  kind: ScenarioKind;
  category: string;
  assumptionIds: readonly string[];
  claims: readonly string[];
  predicates: readonly string[];
}>;
export type CatalogEntry = Readonly<{ scenarioId: string; revision: number; content: ScenarioContent }>;
export type PublishResult =
  | Readonly<{ activated: true; reason: "clear" }>
  | Readonly<{ activated: false; reason: "duplicate" | "noClaim" | "noPredicate" }>;

function revisionKey(scenarioId: string, revision: number): string {
  return `${scenarioId}@${revision}`;
}

export class ScenarioCatalog {
  readonly #revisions = new Map<string, CatalogEntry>();
  readonly #activeRevision = new Map<string, number>();

  // Validates mandatory coverage before moving the active pointer for this
  // scenario ID; a rejected publish leaves both the active catalog and every
  // previously published revision completely untouched.
  publish(scenarioId: string, revision: number, content: ScenarioContent): PublishResult {
    const key = revisionKey(scenarioId, revision);
    if (this.#revisions.has(key)) return { activated: false, reason: "duplicate" };
    if (content.claims.length === 0) return { activated: false, reason: "noClaim" };
    if (content.predicates.length === 0) return { activated: false, reason: "noPredicate" };

    this.#revisions.set(key, { scenarioId, revision, content });
    this.#activeRevision.set(scenarioId, revision);
    return { activated: true, reason: "clear" };
  }

  // A pinned historical revision always resolves, whether or not it is still
  // the active one; omitting the revision resolves the current active entry.
  query(scenarioId: string, revision?: number): CatalogEntry | null {
    const target = revision ?? this.#activeRevision.get(scenarioId);
    if (target === undefined) return null;
    return this.#revisions.get(revisionKey(scenarioId, target)) ?? null;
  }

  activeCatalog(): readonly CatalogEntry[] {
    const entries: CatalogEntry[] = [];
    for (const [scenarioId, revision] of this.#activeRevision) {
      const entry = this.#revisions.get(revisionKey(scenarioId, revision));
      if (entry) entries.push(entry);
    }
    return entries;
  }

  // Retrieves every currently active scenario that names this assumption
  // among its required observations, across every category it belongs to.
  searchByAssumption(assumptionId: string): readonly CatalogEntry[] {
    return this.activeCatalog().filter((entry) => entry.content.assumptionIds.includes(assumptionId));
  }
}
