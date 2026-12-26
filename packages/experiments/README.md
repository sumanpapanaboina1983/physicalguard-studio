# D07 Experimentation

**Owner in the journey** — Validation engineer. Evaluate actual observations against independent expectations and quantify selective retesting.


Start from specifications/modules/D07-experimentation/module-specification.md. Proposed components, no production implementation yet.
- ScenarioCatalog · registerScenario(id,version,cohort,claims,expectedPredicates) → catalogVersion
- SuiteRunner · POST /suites {snapshotId,scenarioIds,seed} → suiteId
- ObservationOracle · evaluateTrace(expectedPredicates,events,terminal) → observations,verdict
- TestSelector · select(impact,catalog,invariants) → included,excluded,reasons
- BenchmarkHarness · compareSuites(frozenInputs,labels,full,targeted) → misses,agreement
- BranchPool · forkBranches(baseRef,patches,quota) → jobs
- RemediationMatrix · compareAlternatives(snapshotRefs,coverage,goals) → eligibleSet
