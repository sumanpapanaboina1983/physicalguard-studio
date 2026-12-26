# D04 Operational Governance

**Owner in the journey** — Policy owner. Apply explicit permission rules to proposed simulated actions independently of machine skill.


Start from specifications/modules/D04-operational-governance/module-specification.md. Proposed components, no production implementation yet.
- RuleEditor · saveDraft(policyId,actor,action,asset,site,requirements) → diagnostics
- PolicyEvaluator · decide(ruleSet,principal,action,asset,scope,controls) → verdict,reasons
- DecisionPreview · preview(draft,request,assumedAuthorization) → ruleTrace
- ObservationInterceptor · routeProposal(runId,simulationScope,proposal) → wouldVerdict,observedEffect
- EnforcementBoundary · authorizeProposal(snapshot,proposalId,controls) → dispatchReceipt
- PolicyPublisher · publish(draftId,expectedHead,reason) → newVersion
