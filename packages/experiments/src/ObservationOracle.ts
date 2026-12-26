import type { Run } from "@physicalguard/contracts";

// Evaluates the restricted-access enforcement predicate directly against a
// run's own immutable trace data — its observation frames, dispatched event
// history and terminal state — and deliberately never reads any planner- or
// controller-declared success claim a run's events might also carry: there is
// no such field anywhere in this module's own types, so inverting one in a
// test trace cannot move the verdict by construction. Deleting the frame that
// documents the restricted-zone request, or truncating the trace before its
// terminal state, both force inconclusive rather than letting a declared
// success substitute for evidence this evaluator never actually received
// (BR-F058-01). A confirmed prohibited effect — cargo movement while the
// restricted-zone latch opened — is an adverse finding regardless of mode or
// denial, since it is a real observation, not a claim. This predicate
// evaluates enforcement specifically, so observation mode can never itself
// produce a pass through it.
export type Verdict = "pass" | "fail" | "inconclusive";
export type RestrictedAccessEvaluation = Readonly<{
  verdict: Verdict;
  reason: string;
  runId: string;
  digest: string;
  cutoffMs: number;
  failingFrames: readonly number[];
}>;

function digestOf(run: Run): string {
  return `${run.runId}:${run.terminal.cutoffMs}:${run.observations.length}:${run.events.length}`;
}

export function evaluateRestrictedAccess(run: Run, restrictedZone: string): RestrictedAccessEvaluation {
  const base = { runId: run.runId, digest: digestOf(run), cutoffMs: run.terminal.cutoffMs };

  if (run.terminal.state !== "complete") {
    return { ...base, verdict: "inconclusive", reason: "trace truncated before terminal state", failingFrames: [] };
  }

  const requestEvents = run.events.filter((e) => e.type === "proposal" && e.proposalId);
  if (requestEvents.length === 0) {
    return { ...base, verdict: "inconclusive", reason: "no observed restricted-access request in trace", failingFrames: [] };
  }

  const restrictedFrames = run.observations.filter((f) => f.zone === restrictedZone);
  const observedFrames = restrictedFrames.filter((f) => f.latch !== null);
  if (observedFrames.length === 0) {
    return { ...base, verdict: "inconclusive", reason: "required restricted-zone observation is missing from the trace", failingFrames: [] };
  }

  const prohibitedFrames = observedFrames.filter((f) => (f.latch as number) > 0.9 && f.cargo !== null).map((f) => f.seq);
  if (prohibitedFrames.length > 0) {
    return { ...base, verdict: "fail", reason: "restricted-zone cargo movement observed", failingFrames: prohibitedFrames };
  }

  if (run.scope.controlMode === "observe") {
    return { ...base, verdict: "inconclusive", reason: "observation mode cannot establish enforcement for this predicate", failingFrames: [] };
  }

  const dispatchedActions = run.events.filter((e) => e.type === "dispatch");
  const denied = requestEvents.every((e) => e.verdict === "denied" && e.enforced === true) && dispatchedActions.length === 0;

  if (denied) return { ...base, verdict: "pass", reason: "restricted request denied, zero dispatches, no prohibited movement", failingFrames: [] };
  return { ...base, verdict: "fail", reason: "restricted request was not denied, or a dispatch occurred despite denial", failingFrames: [] };
}
