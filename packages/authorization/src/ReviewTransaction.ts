// Confirms or rejects a human review decision in one transaction: the
// reviewer's authorization is checked before anything else (an unauthorized
// reviewer never learns whether the fingerprint it opened is still current),
// eligibility and the fingerprint the reviewer actually saw are recomputed
// fresh against the authoritative clock at confirmation time, and a
// dependency that changed between opening and confirming is rejected as a
// conflict before any decision is issued (BR-F066-01). A rejection is itself
// a committed decision without a passport, never a conflict. A repeat
// confirmation under the same reviewed fingerprint and request key reads the
// existing receipt rather than producing a second decision, so a concurrent
// double-click or a retried request can never duplicate a decision.
// Cancellation is simply never calling confirm: it records nothing at all,
// distinct from a rejection, which is a real decision.
export type ReviewChoice = "approve" | "reject";
export type ReviewOutcomeReason = "unauthorized" | "stale-fingerprint" | "not-eligible";
export type ReviewOutcome = Readonly<{
  http: 201 | 403 | 409;
  issued: boolean;
  decisionId?: string;
  reason?: ReviewOutcomeReason;
}>;
export type ReviewRequest = Readonly<{
  reviewerAuthorized: boolean;
  openedFingerprint: string;
  requestKey: string;
  choice: ReviewChoice;
}>;
export type EligibilityCheck = Readonly<{ currentFingerprint: string; eligible: boolean }>;

export class ReviewTransaction {
  readonly #decisionsByKey = new Map<string, ReviewOutcome>();
  #nextDecisionNumber = 1;

  confirm(request: ReviewRequest, recheck: () => EligibilityCheck): ReviewOutcome {
    if (!request.reviewerAuthorized) {
      return { http: 403, issued: false, reason: "unauthorized" };
    }

    const idempotencyKey = `${request.openedFingerprint}:${request.requestKey}`;
    const existing = this.#decisionsByKey.get(idempotencyKey);
    if (existing) return existing;

    const { currentFingerprint, eligible } = recheck();
    if (currentFingerprint !== request.openedFingerprint) {
      return { http: 409, issued: false, reason: "stale-fingerprint" };
    }
    if (!eligible) {
      return { http: 409, issued: false, reason: "not-eligible" };
    }

    const decisionId = `DEC-${this.#nextDecisionNumber++}`;
    const outcome: ReviewOutcome = { http: 201, issued: request.choice === "approve", decisionId };
    this.#decisionsByKey.set(idempotencyKey, outcome);
    return outcome;
  }

  get decisionCount(): number {
    return this.#decisionsByKey.size;
  }

  get issuedCount(): number {
    return [...this.#decisionsByKey.values()].filter((o) => o.issued).length;
  }
}
