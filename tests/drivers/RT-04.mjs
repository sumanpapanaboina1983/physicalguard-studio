import { ProposalReview } from "@physicalguard/runtime";

export function run({ choice, nowMs, expiresMs, reviewer }) {
  const review = new ProposalReview();
  const result = review.decide("P-1", 1, choice, nowMs, expiresMs, reviewer ? "reviewer-1" : null, "retry-1");
  return { decision: result.decision, dispatchable: result.dispatchable };
}
