# D06 Assurance Intelligence

**Owner in the journey** — Assurance engineer. Explain precisely how a changed dependency affects old evidence and current authorizations.


Start from specifications/modules/D06-assurance-intelligence/module-specification.md. Proposed components, no production implementation yet.
- DependencyGraph · buildGraph(version,nodes,typedEdges,scope) → index
- AssumptionEditor · registerAssumption(id,version,kind,owner,scope,predicate,refs) → record
- ImpactWalker · impact(diff,graphVersion,scope) → affected,unknown,paths
- DispositionIndex · classify(evidenceIds,oldScope,newScope,impact) → dispositions
- IncrementalResolver · refresh(changeId,reverseIndex,priorAssessment) → requirements
- ApplicabilityChecker · applies(record,targetScope,dependencyRefs,now) → status,reasons
