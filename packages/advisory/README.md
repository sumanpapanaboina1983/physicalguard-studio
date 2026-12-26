# D09 Ai Intelligence

**Owner in the journey** — Engineer seeking assistance. Explain observations and compare possible responses with traceable references.


Start from specifications/modules/D09-ai-intelligence/module-specification.md. Proposed components, no production implementation yet.
- GroundedAnswer · ask(question,scope,recordRefs) → answer,citations,unknowns
- IncidentExplainer · summarize(incidentId,cursor,observationRefs) → facts,hypotheses,gaps
- RemediationDraft · suggest(impactId,eligibleActions,policyRef) → draft,tests
- PlannerAdapter · plan(observation,goal,actionSchema,budget) → proposedAction
- LearnedAdapter · infer(modelRef,tensorSpec,observation) → proposedAction
- ModelRunRegister · recordModelRun(source,version,templateRef,inputRefs,usage,outcome) → provenanceId
