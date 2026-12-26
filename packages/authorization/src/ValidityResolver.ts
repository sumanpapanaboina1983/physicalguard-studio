import { standing } from "./Standing.ts";

// Resolves current usability fresh on every access, re-evaluating control,
// expiry and revocation facts rather than ever inferring it from an earlier
// approved flag alone. Revocation is append-only and idempotent per request:
// once a record is revoked, restoring a lost control or any other live fact
// can never resurrect it (BR-F068-01) - a revoked record always needs a
// fresh review, never an automatic reinstatement. A request whose live facts
// cannot be checked is reported as unavailable rather than guessed at.
export type ValidityReason = "revoked" | "expired" | "control" | "clear" | "unavailable";
export type ValidityOutcome = Readonly<{ usable: boolean; reason: ValidityReason; needsFreshReview: boolean }>;
export type LiveFacts = Readonly<{ nowMs: number; expiresMs: number; control: boolean }> | null;

export class ValidityResolver {
  readonly #revocations = new Map<string, Readonly<{ reason: string; atMs: number }>>();

  revoke(recordId: string, reason: string, atMs: number): void {
    if (this.#revocations.has(recordId)) return; // idempotent per request
    this.#revocations.set(recordId, { reason, atMs });
  }

  isRevoked(recordId: string): boolean {
    return this.#revocations.has(recordId);
  }

  resolve(recordId: string, liveFacts: LiveFacts): ValidityOutcome {
    if (this.#revocations.has(recordId)) {
      return { usable: false, reason: "revoked", needsFreshReview: true };
    }
    if (!liveFacts) {
      return { usable: false, reason: "unavailable", needsFreshReview: false };
    }
    const { usable, reason } = standing(liveFacts.nowMs, liveFacts.expiresMs, false, liveFacts.control);
    return { usable, reason: reason as ValidityReason, needsFreshReview: false };
  }
}
