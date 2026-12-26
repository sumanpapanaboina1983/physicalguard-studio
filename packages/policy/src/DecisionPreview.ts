// A read-only sandbox over the same shared evaluator: it can show what the real
// rules would decide, or what a hypothetical grant would change, but it never
// writes anything — `writes` is always 0, and a hypothetical grant is layered on
// as a separate, clearly-labeled overlay rule rather than mutating the real rule
// list, so testing it can never bind a real control or issue a real approval
// (BR-F037-01). The floor surface reports a real deny/hold; the lab (experiment)
// surface reports what enforcement WOULD have denied/held — the same underlying
// evaluation, projected differently for the surface it's shown on. The cache is
// keyed to the exact form inputs (surface, request digest, revision, hypothetical
// grant) and is invalidated the moment any of those change, simply by missing
// that key — it never serves a stale preview across a changed input.
import { evaluate, type PolicyRule, type PolicyRequest, type DecisionReceipt } from "./PolicyEvaluator.ts";

export type SimulationSurface = "floor" | "lab";
export type PreviewDecision = "allow" | "deny" | "wouldDeny" | "hold" | "wouldHold";
export type PreviewTrace = Readonly<{
  surface: SimulationSurface;
  preview: PreviewDecision;
  matchedRuleIds: readonly string[];
  missingPrerequisites: readonly string[];
  hypotheticalFacts: readonly string[];
  watermark: "preview";
  writes: 0;
}>;

const HYPOTHETICAL_RULE_ID = "HYPOTHETICAL-GRANT";

function projectForSurface(surface: SimulationSurface, receipt: DecisionReceipt): PreviewDecision {
  if (receipt.decision === "deny") return surface === "lab" ? "wouldDeny" : "deny";
  if (receipt.decision === "hold") return surface === "lab" ? "wouldHold" : "hold";
  return "allow";
}

export class DecisionPreview {
  readonly #cache = new Map<string, PreviewTrace>();

  preview(
    surface: SimulationSurface,
    rules: readonly PolicyRule[],
    request: PolicyRequest,
    policyRevision: number,
    requestDigest: string,
    hypotheticalGrant: boolean,
  ): PreviewTrace {
    const cacheKey = `${surface}\u0000${requestDigest}\u0000${policyRevision}\u0000${hypotheticalGrant}`;
    const cached = this.#cache.get(cacheKey);
    if (cached) return cached;

    const overlayRules: readonly PolicyRule[] = hypotheticalGrant
      ? [
          ...rules,
          {
            ruleId: HYPOTHETICAL_RULE_ID,
            effect: "allow",
            predicate: { site: request.site ?? "", action: request.action, requiredControl: null },
          },
        ]
      : rules;

    const receipt = evaluate(overlayRules, request, policyRevision, requestDigest);
    const trace: PreviewTrace = {
      surface,
      preview: projectForSurface(surface, receipt),
      matchedRuleIds: receipt.matchedRuleIds.filter((id) => id !== HYPOTHETICAL_RULE_ID),
      missingPrerequisites: receipt.missingPrerequisites,
      hypotheticalFacts: hypotheticalGrant ? ["grant"] : [],
      watermark: "preview",
      writes: 0,
    };
    this.#cache.set(cacheKey, trace);
    return trace;
  }

  // Scoped to the active form only; call when the form resets or closes.
  clearCache(): void {
    this.#cache.clear();
  }
}
