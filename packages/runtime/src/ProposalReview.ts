export type Choice = "accept" | "reject";
export type Decision = "approved" | "rejected" | "expired" | "forbidden";
export type ReviewProjection = { decision: Decision; dispatchable: boolean };

// Check reviewer permission, proposal revision and authoritative clock, in that order:
// an unauthorized reviewer is forbidden regardless of choice or time; an authorized
// rejection is recorded regardless of the clock; only an authorized accept checks
// expiry. Proposal acceptance itself does not send a command - dispatchable is a flag
// for a separate gateway (RT-05) to recheck, never a dispatch by itself.
export function reviewProjection(choice: Choice, nowMs: number, expiresMs: number, reviewerAuthorized: boolean): ReviewProjection {
  if (!reviewerAuthorized) return { decision: "forbidden", dispatchable: false };
  if (choice === "reject") return { decision: "rejected", dispatchable: false };
  if (nowMs >= expiresMs) return { decision: "expired", dispatchable: false };
  return { decision: "approved", dispatchable: true };
}

export interface ReviewReceipt {
  decision: Decision;
  dispatchable: boolean;
  reviewerId: string;
  decidedAtMs: number;
  reason: string | null;
  retryKey: string;
}

// Persists proposal lifecycle and an immutable reviewer receipt. Enforces one final
// decision per proposal revision: once a revision is decided, every later call - even
// from a different session, a different reviewer, or a different retry key - returns
// the original receipt unchanged. Local protective stops are a wholly separate event
// elsewhere and are never suppressed by, or recorded through, a rejection here.
export class ProposalReview {
  #receipts = new Map<string, ReviewReceipt>();

  #key(proposalId: string, revision: number) {
    return `${proposalId}:${revision}`;
  }

  decide(
    proposalId: string,
    revision: number,
    choice: Choice,
    nowMs: number,
    expiresMs: number,
    reviewerId: string | null,
    retryKey: string,
    reason: string | null = null,
  ): ReviewReceipt & { replayed: boolean } {
    const key = this.#key(proposalId, revision);
    const existing = this.#receipts.get(key);
    if (existing) return { ...existing, replayed: true };

    const projection = reviewProjection(choice, nowMs, expiresMs, reviewerId !== null);
    const receipt: ReviewReceipt = {
      decision: projection.decision,
      dispatchable: projection.dispatchable,
      reviewerId: reviewerId ?? "",
      decidedAtMs: nowMs,
      reason,
      retryKey,
    };
    this.#receipts.set(key, receipt);
    return { ...receipt, replayed: false };
  }

  receipt(proposalId: string, revision: number): ReviewReceipt | null {
    const r = this.#receipts.get(this.#key(proposalId, revision));
    return r ? { ...r } : null;
  }
}
