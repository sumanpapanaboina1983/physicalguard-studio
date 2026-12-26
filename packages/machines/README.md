# D03 Machine Intelligence

**Owner in the journey** — Machine owner. Establish identity and distinguish new observed behavior from declared skills.


Start from specifications/modules/D03-machine-intelligence/module-specification.md. Proposed components, no production implementation yet.
- MachineRegistry · POST /machines {externalId,type,siteId,name} → machineId
- ManifestCodec · importManifest(schemaVersion,components,dependencies,source) → manifestRef
- ConfigurationService · POST /candidates {machineId,parentId,expectedRevision,patch} → candidateId
- ManifestDiff · diff(baseRef,candidateRef) → added,removed,changed,unknown
- CapabilityCatalog · listCapabilities(config,scope,origin) → records
- ProbeExtractor · observe(traceRef,predicateVersion,scope) → findings
- DriftClassifier · compareProfiles(old,new,scope) → driftSet
- CompositeMatcher · matchSequence(trace,entityRefs,window) → evidenceRefs
- ChangeAdapter · POST /changes {source,eventId,before,after} → impactRef
