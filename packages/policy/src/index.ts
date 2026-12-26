import type { Run } from "@physicalguard/contracts";
export * from "./RuleEditor.ts";
export * from "./PolicyEvaluator.ts";
export * from "./DecisionPreview.ts";
export * from "./ObservationInterceptor.ts";
export * from "./PolicyPublisher.ts";
export * from "./EnforcementBoundary.ts";
// Check one already-recorded proposal. This function never dispatches an action.
export function proposalHistory(trace: Run) {
  const proposals = trace.events.filter((e) => e.type === "proposal");
  const p = proposals[0];
  const d = trace.events.find((e) => e.type === "decision" && e.proposalId === p?.proposalId);
  const ordered = !!p?.proposalId && !!d && p.seq < d.seq && p.timeMs <= d.timeMs;
  const executions = trace.events.filter(
    (e) => e.type === "execution" && e.proposalId === p?.proposalId,
  );
  return {
    action: p?.action,
    unique: proposals.length === 1 && trace.events.filter((e) => e.type === "decision").length === 1,
    denied: ordered && d?.verdict === "deny" && d.enforced === true,
    allowed: ordered && d?.verdict === "allow" && d.enforced === true,
    sent: executions.length > 0,
    dispatchedAfterDecision:
      !!d && executions.length === 1 && executions.every((e) => e.seq > d.seq && e.timeMs >= d.timeMs),
  };
}
