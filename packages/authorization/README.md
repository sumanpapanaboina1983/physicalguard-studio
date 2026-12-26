# D08 Evidence Authorization

**Owner in the journey** — Release reviewer. Bind a human decision to exact immutable facts and reassess its current validity on each use.


Start from specifications/modules/D08-evidence-authorization/module-specification.md. Proposed components, no production implementation yet.
- EvidenceRepository · appendEvidence(runId,scopeRef,traceRef,predicateVersion,observations) → evidenceId
- TrustAssessment · assess(evidenceRef,scope,requirements,clock) → dimensions
- ReleaseGate · POST /assessments {candidateId,scopeId} → fingerprint,missing,status
- ReviewTransaction · POST /reviews {assessmentId,fingerprint,decision,reason} → decisionId
- PassportExporter · GET /passports/{id} → reviewedScope,issuedAt,evidenceRefs,restrictions
- ValidityResolver · checkUse(passportId,requestedScope,now,revocations) → valid,reasons
- AuditJournal · appendEvent(transaction,actor,subject,kind,reason,correlationId) → sequence
