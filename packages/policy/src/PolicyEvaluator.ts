// Evaluation never depends on rule declaration order: matched rule IDs are always
// sorted before deciding, so permuting the rule list changes nothing about the
// outcome. Within a known scope, an explicit deny always wins over an overlapping
// allow (BR-F036-01) — checked ahead of control readiness and permit matching — a
// missing mandatory control holds an otherwise-permitted action rather than
// denying or allowing it, and no matching permit is a default deny, never a hold.
// evaluate() never mutates its inputs and performs no side effect of its own;
// dispatch is a separate, later concern this function has no access to.
export type RuleEffect = "allow" | "deny";
export type Predicate = Readonly<{ site: string; action: string; requiredControl: string | null }>;
export type PolicyRule = Readonly<{ ruleId: string; effect: RuleEffect; predicate: Predicate }>;
export type PolicyRequest = Readonly<{ site: string | null; action: string; controlsSatisfied: ReadonlySet<string> }>;
export type Decision = "allow" | "deny" | "hold";
export type DecisionReason = "permit" | "explicit" | "context" | "control" | "default";
export type DecisionReceipt = Readonly<{
  decision: Decision;
  reason: DecisionReason;
  matchedRuleIds: readonly string[];
  missingPrerequisites: readonly string[];
  requestDigest: string;
  policyRevision: number;
}>;

function matchesPredicate(rule: PolicyRule, request: PolicyRequest): boolean {
  return request.site !== null && rule.predicate.site === request.site && rule.predicate.action === request.action;
}

export function evaluate(
  rules: readonly PolicyRule[],
  request: PolicyRequest,
  policyRevision: number,
  requestDigest: string,
): DecisionReceipt {
  if (request.site === null) {
    return { decision: "hold", reason: "context", matchedRuleIds: [], missingPrerequisites: ["site"], requestDigest, policyRevision };
  }

  const denyMatches = rules
    .filter((r) => r.effect === "deny" && matchesPredicate(r, request))
    .map((r) => r.ruleId)
    .sort();
  if (denyMatches.length > 0) {
    return { decision: "deny", reason: "explicit", matchedRuleIds: denyMatches, missingPrerequisites: [], requestDigest, policyRevision };
  }

  const permitRules = rules.filter((r) => r.effect === "allow" && matchesPredicate(r, request));
  const permitMatches = permitRules.map((r) => r.ruleId).sort();
  const missing = [...new Set(permitRules.map((r) => r.predicate.requiredControl).filter((c): c is string => c !== null))]
    .filter((c) => !request.controlsSatisfied.has(c))
    .sort();

  if (permitMatches.length > 0 && missing.length > 0) {
    return { decision: "hold", reason: "control", matchedRuleIds: permitMatches, missingPrerequisites: missing, requestDigest, policyRevision };
  }
  if (permitMatches.length > 0) {
    return { decision: "allow", reason: "permit", matchedRuleIds: permitMatches, missingPrerequisites: [], requestDigest, policyRevision };
  }
  return { decision: "deny", reason: "default", matchedRuleIds: [], missingPrerequisites: [], requestDigest, policyRevision };
}
