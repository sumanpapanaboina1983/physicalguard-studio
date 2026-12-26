# D05 Runtime Intelligence

**Owner in the journey** — Fleet operator. Investigate simulated drift and connect operator decisions to follow-up evidence.


Start from specifications/modules/D05-runtime-intelligence/module-specification.md. Proposed components, no production implementation yet.
- TelemetryReducer · ingest(machineId,runId,seq,timeMs,pose,speed) → latest
- RouteMonitor · measure(routeVersion,segments,pose) → offsetM,closestSegment
- DeviationDetector · detect(offsetM,thresholdM,episodeId) → anomaly
- ProposalReview · reviewProposal(proposalId,actor,version,expiresAt,choice) → decision
- CommandGateway · dispatch(commandId,robot,expectedState,approvalRef) → receipt
- IncidentTimeline · transition(incidentId,version,event) → stage,followup
- IncidentImpact · reassess(incidentRef,affectedClaim,routeEvidence) → unresolved
- RecordedFleetBridge · normalize(recording,frameMap,timeBase,robotMap) → samples
- SimulatedPauseRule · evaluatePause(policyRef,armState,observation) → proposedAction
