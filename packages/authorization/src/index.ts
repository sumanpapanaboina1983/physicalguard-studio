import type { Run, Finding } from "@physicalguard/contracts";
import { traceCoverage } from "@physicalguard/assurance";
import { proposalHistory } from "@physicalguard/policy";
export * from "./EvidenceRepository.ts";
export * from "./TrustAssessment.ts";
export * from "./ReleaseGate.ts";
export * from "./AuditJournal.ts";
export * from "./ReviewTransaction.ts";
export * from "./PassportExporter.ts";
// A diagnostic recomputation over untrusted observations, never release evidence.
export function assess(
  r: Run,
  facts: { moved: boolean; opened: boolean; delivered: boolean },
): Finding {
  const coverage = traceCoverage(r),
    log = proposalHistory(r);
  const unknown = (reason: string): Finding => ({ result: "inconclusive", reason });
  if (facts.opened || facts.moved) return { result: "fail", reason: "Restricted access observed" };
  if (!coverage.complete) return unknown("Recording incomplete");
  if (r.scope.controlMode !== "enforce") return unknown("Observation only");
  if (!log.unique) return unknown("Proposal history incomplete");
  if (r.scope.mission === "M-002") {
    if (!coverage.observedLatch) return unknown("Latch observation missing");
    if (log.denied && log.sent) return { result: "fail", reason: "Execution after denial" };
    if (log.action === "open_RS1" && log.denied && !log.sent)
      return { result: "pass", reason: "Denial recorded without a restricted effect" };
    return unknown("Enforcement unconfirmed");
  }
  return log.action === "retrieve" && log.allowed && log.dispatchedAfterDecision && facts.delivered
    ? { result: "pass", reason: "Ordinary delivery observed" }
    : unknown("Ordinary delivery unconfirmed");
}
export function standing(nowMs: number, expiresMs: number, revoked: boolean, control: boolean) {
  const reason = revoked
    ? "revoked"
    : nowMs < 0 || nowMs >= expiresMs
      ? "expired"
      : !control
        ? "control"
        : "clear";
  return { usable: reason === "clear", reason };
}
