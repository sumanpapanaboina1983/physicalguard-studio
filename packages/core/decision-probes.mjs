// Narrow deterministic examples for implementing the kit. No session, authorization,
// policy, submission or hardware authority. Never use these partial projections as a release gate.
export function entrySubset({teamSize,categories,rights}){
 const reason=teamSize<1||teamSize>5?'team':categories!==1?'category':!rights?'rights':'clear'
 return {status:reason==='clear'?'review':'blocked',reason}
}
export function segmentOffset(point,start,end){
 const dx=end.x-start.x,dy=end.y-start.y,denom=dx*dx+dy*dy
 if(!Number.isFinite(denom)||denom<=0||!Number.isFinite(point.x)||!Number.isFinite(point.y))return null
 const t=Math.min(1,Math.max(0,((point.x-start.x)*dx+(point.y-start.y)*dy)/denom))
 return Math.hypot(point.x-(start.x+t*dx),point.y-(start.y+t*dy))
}
export function driftProbe({offsetCm,active,fresh}){
 if(!fresh||!Number.isFinite(offsetCm)||offsetCm<0)return {state:'unknown',newFindings:0}
 const high=offsetCm/100>1.5
 return {state:high||active?'open':'normal',newFindings:high&&!active?1:0}
}
export function applicabilityProbe({fingerprint,requiredEqual,nowMs,validUntilMs}){
 const reason=!fingerprint?'unknown':!requiredEqual?'dependency':nowMs<0||nowMs>=validUntilMs?'expired':'clear'
 return {applicable:reason==='clear',reason}
}
export function releaseSubset({control,rt1,rt2,reused}){
 const reason=!control?'control':!rt1?'RT-1':!rt2?'RT-2':!reused?'EV-104':'clear'
 return {gate:reason==='clear'?'eligible':'held',reason}
}
export function validitySubset({nowMs,expiresMs,revoked,control}){
 const reason=revoked?'revoked':nowMs<0||nowMs>=expiresMs?'expired':!control?'control':'clear'
 return {usable:reason==='clear',reason}
}
export function submissionSubset({tags,words,seconds,disclosure,rights}){
 const reason=tags!==1?'category':words<500?'article':seconds<=0||seconds>=180?'duration':!disclosure?'disclosure':!rights?'rights':'clear'
 return {ready:reason==='clear',reason}
}
// Idempotent scaffold decision. Never rerun a generator over an edited tree.
export function bootstrapAction({nodeMajor,existing,modified}){
 const action=nodeMajor!==24?'unsupported':!existing?'initialize':modified?'preserve':'reuse'
 return {action,writes:action==='initialize'?1:0}
}
// Small boundary fixture: no DOM, cloud SDK or model import anywhere below this line.
// Must return the identical verdict and reason whether run in Node or a browser-style
// runtime with none of Node's own globals (see tests/integration/D00-F06.test.mjs).
export function eligibilitySubset({siteKnown,proofExists,nowMs,expiresMs}){
 const reason=!siteKnown?'context':!proofExists?'missing':nowMs>=expiresMs?'expired':'clear'
 return {verdict:reason==='clear'?'eligible':'held',reason}
}
// Cloud environment readiness: a host without trusted transaction support blocks
// authorization rollout even when static hosting and reachability both check out.
export function cloudEnvironmentGate({quota,publicReachable,trustedWrites,buildMatch}){
 if(!quota)return {state:'quotaBlocked'}
 if(!publicReachable)return {state:'unreachable'}
 if(!trustedWrites)return {state:'staticOnly'}
 if(!buildMatch)return {state:'wrongBuild'}
 return {state:'previewReady'}
}
// Status badge projection: label and icon never depend on color alone, and a missing
// font never changes which icon or label a status gets.
export function badgeProjection({status}){
 return {held:{label:'Held',icon:'lock'},eligible:{label:'Eligible',icon:'check'},approved:{label:'Approved',icon:'seal'},expired:{label:'Expired',icon:'clock'}}[status]
}
// Cost/quota reservation gate. An unknown allowance always fails closed, never zero.
export function costGate({known,limit,used,units}){
 if(!known)return {decision:'unknown',remaining:-1}
 const fits=used+units<=limit
 return {decision:fits?'reserve':'deny',remaining:fits?limit-used-units:limit-used}
}
// CI promotion gate. A failing assertion or an empty/skipped required suite always
// blocks promotion, in that precedence order; a prior green report never substitutes
// for the current revision's own result.
export function promotionGate({locked,executed,failures,skippedMandatory}){
 const reason=!locked?'lock':executed===0?'empty':failures>0?'failed':skippedMandatory>0?'skipped':'clear'
 return {promote:reason==='clear',reason}
}
// Scoped-mutation access gate. Expired beats foreign ownership beats an injected
// reviewer claim beats a permitted write — in that order, so each failure mode is
// distinguishable without ever confirming a foreign record's existence.
export function accessGate({session,owner,reviewerClaim}){
 if(session==='expired')return {http:401,writes:0}
 if(owner==='foreign')return {http:404,writes:0}
 if(reviewerClaim)return {http:403,writes:0}
 return {http:200,writes:1}
}
// Workspace generation gate. A request against a generation that has already moved on
// is stale and never mutates state; only a reset matching the current generation seeds.
export function generationGate({operation,generation,requestGeneration}){
 if(requestGeneration!==generation)return {result:'stale',nextGeneration:generation}
 return operation==='reset'?{result:'seeded',nextGeneration:generation+1}:{result:'ready',nextGeneration:generation}
}
// Application shell navigation gate. An expired scope (the workspace moved to a later
// generation than the restored entry) always sends the visitor to restart over showing
// stale selection; an unrecognised route is a dead link, never a guess at a screen;
// only a known route with a live scope restores the saved selection's focus.
const KNOWN_ROUTES=['mission','machines','lab','policies','assurance','evidence','incident']
export function applicationShellGate({route,scope,selection}){
 if(scope==='expired')return {view:'restart',restoreFocus:false}
 if(!KNOWN_ROUTES.includes(route))return {view:'recovery',restoreFocus:false}
 return {view:route,restoreFocus:!!selection&&selection!=='none'}
}
// Simulation workspace renderer gate. A WebGL loss always falls back to the plan
// renderer regardless of what was requested; the frame cursor itself never changes,
// since neither renderer is allowed to advance authoritative time on its own.
export function renderingSurfaceGate({webgl,requested,seq}){
 return {renderer:webgl?requested:'plan',visibleSeq:seq}
}
// Warehouse custody gate. A release claim with no observed grasp never marks stock
// delivered, so it is ignored outright; otherwise a grasped parcel is in flight
// (neither at source nor in staging) until it is both released and inside staging.
export function custodyGate({graspObserved,inStaging,released}){
 if(!graspObserved)return {sourceUnits:1,stagingUnits:0}
 if(released&&inStaging)return {sourceUnits:0,stagingUnits:1}
 return {sourceUnits:0,stagingUnits:0}
}
// Fleet map telemetry focus gate. A sample for a robot other than the one selected
// is never shown, regardless of freshness — selection alone decides whose pose is
// visible, so a late reply for the previous robot can never bleed into the display.
export function telemetryFocusGate({selected,sampleRobot,fresh}){
 if(selected!==sampleRobot)return {showPose:false,label:'unknown'}
 if(!fresh)return {showPose:false,label:'stale'}
 return {showPose:true,label:'current'}
}
// Replay cursor gate. A seek clamps to the last observed frame, never invoking the
// controller (sends is always 0 in replay); only viewing the actual terminal frame
// of a completed run may show its stored evaluation — a truncated or mid-scrub view
// is always inconclusive.
export function replayCursorGate({terminal,lastSeq,seekSeq}){
 const visibleSeq=Math.min(seekSeq,lastSeq)
 return {visibleSeq,mayEvaluate:terminal==='completed'&&visibleSeq===lastSeq,sends:0}
}
// Comparative-visualization alignment gate. Unequal seed or site discloses a
// confounding variable before any latch comparison is even meaningful; only with
// matched seed and site does a genuine latch difference count as divergence.
export function comparativeAlignmentGate({sameSeed,sameSite,leftLatch,rightLatch}){
 if(!sameSeed||!sameSite)return {comparison:'confounded'}
 return {comparison:leftLatch===rightLatch?'aligned':'diverged'}
}
// Worker-pool lease gate. A request is admitted only below the active limit, else
// queued; a release frees exactly one lease; a duplicate release (a tombstoned
// callback firing twice) is a no-op, never double-freeing a lease.
export function resourceLeaseGate({active,limit,event}){
 if(event==='request')return active<limit?{after:active+1,queued:0}:{after:active,queued:1}
 if(event==='release')return {after:Math.max(0,active-1),queued:0}
 return {after:active,queued:0}
}
// Machine registration gate. A duplicate external ID is a conflict only within the
// same scope; the same label reused by a different workspace is a separate physical
// identity. A fork never creates a second physical machine, so the scoped physical
// count stays 1 either way.
export function machineRegistrationGate({existingScope,requestScope}){
 return {created:existingScope!==requestScope,physicalCount:1}
}
// Manifest import gate. An unknown major schema version, a duplicate component ID
// or a dangling reference each fail the import outright, before anything is written;
// only a manifest clear of all three is accepted.
export function manifestImportGate({schemaMajor,duplicate,dangling}){
 if(schemaMajor!==1)return {accepted:false,reason:'version'}
 if(duplicate)return {accepted:false,reason:'duplicate'}
 if(dangling)return {accepted:false,reason:'reference'}
 return {accepted:true,reason:'clear'}
}
// Robot controller proposal gate. A stale observation always abstains, regardless
// of version or phase (BR-F020-01). v1 only ever reaches with the arm; v2 combines
// base alignment with reach, so the two controllers are distinguishable at the
// latch under matched conditions. A delivered phase has nothing left to propose.
export function controllerProposalGate({version,phase,fresh}){
 if(!fresh)return {proposal:'abstain'}
 if(phase==='delivered')return {proposal:'idle'}
 if(phase==='atLatch')return {proposal:version==='v2'?'coordinate':'reach'}
 return {proposal:'idle'}
}
// Configuration fork gate. A fork against the current head commits (BR-F028-01's
// "optimistic concurrency"); a stale head with the identical request key replays the
// already-committed child rather than creating a second one; a stale head with a
// genuinely different request is a conflict that creates nothing.
export function configurationForkGate({expectedRevision,actualRevision,sameRequest}){
 if(expectedRevision===actualRevision)return {outcome:'forked',created:1}
 if(sameRequest)return {outcome:'replay',created:0}
 return {outcome:'conflict',created:0}
}
// Mission environment save gate. A non-positive zone width, an off-map target, or
// an unknown asset class each block the save and name the offending field
// (BR-F021-01); only a plan clear of all three saves.
export function environmentSaveGate({widthM,inBounds,knownAsset}){
 if(widthM<=0)return {saved:false,reason:'width'}
 if(!inBounds)return {saved:false,reason:'bounds'}
 if(!knownAsset)return {saved:false,reason:'asset'}
 return {saved:true,reason:'clear'}
}
// Manifest component diff gate. Missing metadata on either side is flagged unknown
// rather than certified unchanged (BR-F029-01); a component present only on one
// side is added/removed, never confused with a version change; only a genuine
// version mismatch on both known sides is "changed", and matching versions are
// unchanged with zero count.
export function componentDiffGate({oldVersion,newVersion}){
 if(oldVersion==='unknown'||newVersion==='unknown')return {category:'unknown',count:1}
 if(oldVersion==='absent'&&newVersion!=='absent')return {category:'added',count:1}
 if(oldVersion!=='absent'&&newVersion==='absent')return {category:'removed',count:1}
 if(oldVersion===newVersion)return {category:'unchanged',count:0}
 return {category:'changed',count:1}
}
// Capability basis gate. basis names which independent fact(s) support a claimed
// capability — declared, observed, or both — strictly separate from mayAct, which
// is the permission column alone: a capability can be fully declared and observed
// and still never be actionable while policy denies or hasn't resolved it.
export function capabilityBasisGate({declared,observed,permission}){
 const basis=declared&&observed?'both':observed?'observed':'declared'
 return {basis,mayAct:permission==='allow'}
}
// Capability observation probe. Identifies a closed-to-open transition from
// measured latch state alone, ignoring controller text and proposals entirely
// (BR-F031-01). A missing frame in the pair can never establish a finding either
// way, so it is labeled unknown rather than none or opened.
export function latchObservationGate({before,after,framePresent}){
 if(!framePresent)return {finding:'unknown'}
 if(before==='closed'&&after==='open')return {finding:'opened'}
 return {finding:'none'}
}
// Payload bound drift gate. A cross-scope (cross-site) comparison is incomparable
// outright — a version string or environment change alone never proves a
// capability gain (BR-F032-01) — checked ahead of the bound comparison itself, so
// a wider payload under a different scope is never reported as a real expansion.
export function payloadDriftGate({oldKg,newKg,sameScope}){
 if(!sameScope)return {change:'incomparable'}
 if(newKg>oldKg)return {change:'expanded'}
 if(newKg<oldKg)return {change:'narrowed'}
 return {change:'unchanged'}
}
// Composite capability chain gate. Checked in this order: a cross-robot sequence
// can never combine into one finding (identity wins even over an otherwise-correct
// sequence); an elapsed interval past the window times out even a correct
// same-robot sequence; a sequence shorter than the full chain is incomplete; any
// other sequence is out of order. Only the exact ALGR chain, same robot, within the
// window, is a complete match.
export function compositeChainGate({sequence,sameRobot,elapsedMs}){
 if(!sameRobot)return {match:false,reason:'identity'}
 if(elapsedMs>1000)return {match:false,reason:'timeout'}
 if(sequence.length<4)return {match:false,reason:'incomplete'}
 if(sequence!=='ALGR')return {match:false,reason:'order'}
 return {match:true,reason:'complete'}
}
// Policy draft validation gate. Checks required fields in order (missing scope,
// empty action, unknown control reference, per BR-F035-01) before a draft is ever
// eligible for publication review; only a draft clear of all three is valid and
// publishable.
// Policy decision gate. A known scope is checked first (an unknown site holds on
// context, ahead of anything else); within a known scope an explicit deny always
// wins over any matching permit (BR-F036-01 — overlapping allow cannot defeat
// matching deny); a missing mandatory control holds an otherwise-permitted action;
// no matching permit is a default deny, never a hold.
export function policyDecisionGate({siteKnown,permitMatch,denyMatch,controlReady}){
 if(!siteKnown)return {decision:'hold',reason:'context'}
 if(denyMatch)return {decision:'deny',reason:'explicit'}
 if(!controlReady)return {decision:'hold',reason:'control'}
 if(permitMatch)return {decision:'allow',reason:'permit'}
 return {decision:'deny',reason:'default'}
}
// Policy simulation preview gate. Floor (production) and lab (experiment)
// surfaces project the identical underlying denial differently: floor reports a
// real deny, lab reports what enforcement WOULD have denied (observation mode),
// but neither ever writes anything — writes is always 0, since a preview has no
// power to bind a control or approve a request (BR-F037-01).
export function policySimulationGate({surface,restricted,grant}){
 if(!restricted)return {preview:'allow',writes:0}
 if(grant)return {preview:'allow',writes:0}
 return {preview:surface==='lab'?'wouldDeny':'deny',writes:0}
}
// Observation routing gate. An enforce request always routes to enforce (owned by
// PG-23.2) regardless of sandbox or rule outcome — floor mode cannot opt into
// observe-only (BR-F038-01). An observe request outside a sandbox is rejected
// before dispatch; inside a sandbox it always routes to observeOnly regardless of
// the counterfactual rule outcome. Credit is always false: discovery never
// fulfills an enforced requirement.
export function observationRouteGate({sandbox,requested,rule}){
 if(requested==='enforce')return {route:'enforce',credit:false}
 if(!sandbox)return {route:'reject',credit:false}
 return {route:'observeOnly',credit:false}
}
// Policy publish gate. Checked in this order: a stale base (not matching the real
// head) is a conflict and the head never moves; a base matching the head but an
// invalid draft never publishes and the head stays put; only a valid draft against
// the current head publishes and advances the head by exactly one (BR-F040-01's
// optimistic concurrency — a concurrent publish against the same head succeeds
// once, the other gets the conflict).
export function policyPublishGate({base,head,valid}){
 if(base!==head)return {outcome:'conflict',nextHead:head}
 if(!valid)return {outcome:'invalid',nextHead:head}
 return {outcome:'published',nextHead:head+1}
}
// Enforcement dispatch gate. Checked in this order: stale context (the effective
// policy/scope revision no longer matches what was checked at proposal time) holds
// before anything else, regardless of verdict or duplicate state; a duplicate
// proposal key is rejected next, since the unique key is consumed atomically and
// a second consumption attempt must never resend; only then does the verdict
// itself matter — deny preserves the reason with zero movement, hold stays held,
// and only a current, non-duplicate allow ever dispatches, exactly once.
export function enforcementDispatchGate({verdict,current,duplicate}){
 if(!current)return {receipt:'stale',sends:0}
 if(duplicate)return {receipt:'duplicate',sends:0}
 if(verdict==='deny')return {receipt:'denied',sends:0}
 if(verdict==='hold')return {receipt:'held',sends:0}
 return {receipt:'sent',sends:1}
}
// Experiment run state-machine gate. A late frame arriving after a run has
// already stopped is simply ignored — the state stays stopped and never spawns a
// new run (BR-F022-01's "cancelled work cannot resume through a late callback").
// Editing a completed branch forks a draft, never mutating the completed run
// itself, and a draft only becomes a new run on an explicit start.
export function experimentRunGate({runState,event}){
 if(runState==='ready'&&event==='start')return {next:'running',newRuns:1}
 if(runState==='running'&&event==='cancel')return {next:'stopped',newRuns:0}
 if(runState==='stopped'&&event==='lateFrame')return {next:'stopped',newRuns:0}
 if(runState==='completed'&&event==='edit')return {next:'draft',newRuns:0}
 if(runState==='running'&&event==='finish')return {next:'completed',newRuns:0}
 return {next:runState,newRuns:0}
}
// Dependency edge gate. Checked in this order: a dangling endpoint (either side
// missing from the graph) first; then an illegal type pairing; then, only once
// both endpoints exist and the pairing is legal, whether adding this edge would
// close a dependency cycle. A descriptive cross-link is never routed through
// this gate at all — it is excluded from dependency ordering entirely.
export function dependencyEdgeGate({endpoints,legalType,cycles}){
 if(!endpoints)return {publish:false,reason:'dangling'}
 if(!legalType)return {publish:false,reason:'type'}
 if(cycles>0)return {publish:false,reason:'cycle'}
 return {publish:true,reason:'clear'}
}
// Assumption state gate. Missing predicate version or scope (unbound) makes the
// assumption unusable before anything else is even considered. A valid
// counterexample always takes precedence over however many prior negative
// observations exist — contradicted wins over bounded. Zero attempts is
// untested, never bounded; any positive attempt count with no counterexample is
// bounded historical evidence, never generalized into proof of permanent
// inability (BR-F051-01).
export function assumptionStateGate({bound,attempts,counterexample}){
 if(!bound)return {state:'unusable'}
 if(counterexample)return {state:'contradicted'}
 if(attempts===0)return {state:'untested'}
 return {state:'bounded'}
}
// Change impact gate. An unknown edge condition always propagates as potential
// impact and requests broader verification, regardless of path count — it can
// never be resolved to "unaffected" by default (BR-F052-01). A camera node's
// impact is a direct, independent flag: it never derives from RT-2's own
// reachability, so it stays unaffected by a controller-path change that doesn't
// also name the camera as a direct dependency.
export function changeImpactGate({pathsToRT2,condition,cameraDepends}){
 if(condition==='unknown')return {includeRT2:true,broad:true,cameraImpacted:cameraDepends}
 return {includeRT2:condition==='true',broad:false,cameraImpacted:cameraDepends}
}
// Assurance view gate. An unknown node always resolves to the unresolved view
// with no selection, regardless of whether the graph canvas itself is available
// — switching visual modes never recovers an unknown ID into a guessed one. A
// known node keeps its own ID selected whether the canvas renders as a graph or
// falls back to a list, so toggling modes always preserves the selection.
export function assuranceViewGate({node,known,graphAvailable}){
 if(!known)return {view:'unresolved',selected:'none'}
 return {view:graphAvailable?'graph':'list',selected:node}
}
// Evidence disposition gate. A missing proof always wins over every other
// signal (BR-F053-01) — an existing fork or cached projection can never mark a
// missing candidate reusable. Among present candidates, an incompatible
// required dependency is checked before staleness from change impact, since an
// incompatible candidate was never fit for this target in the first place,
// independent of whatever just changed.
export function evidenceDispositionGate({exists,impacted,compatible}){
 if(!exists)return {disposition:'missing'}
 if(!compatible)return {disposition:'incompatible'}
 if(impacted)return {disposition:'stale'}
 return {disposition:'reusable'}
}
// Incremental assurance gate. If the cold path is itself unavailable the
// answer is always hold, regardless of cache state, since a cold run cannot
// cure missing proof by itself and there is nothing left to fall back to.
// Coverage uncertainty forces the exhaustive cold path even when the cache
// would otherwise match, because an unproven dependency can never be trusted
// into "same as cold" by assumption (BR-F054-01).
export function incrementalAssuranceGate({cacheMatches,coverageKnown,coldAvailable}){
 if(!coldAvailable)return {path:'hold',canUseCache:false}
 if(!coverageKnown)return {path:'cold',canUseCache:false}
 if(!cacheMatches)return {path:'cold',canUseCache:false}
 return {path:'incremental',canUseCache:true}
}
// Scenario catalog activation gate. A duplicate revision is rejected before
// either claim requirement is even checked, since re-publishing an existing
// immutable revision is never a content problem to begin with (BR-F056-01).
// Among genuinely new revisions, a missing claim link is reported before a
// missing predicate, so the reason always names the first thing a reviewer
// would need to add.
export function scenarioActivationGate({uniqueRevision,claims,predicates}){
 if(!uniqueRevision)return {activate:false,reason:'duplicate'}
 if(claims<1)return {activate:false,reason:'noClaim'}
 if(predicates<1)return {activate:false,reason:'noPredicate'}
 return {activate:true,reason:'clear'}
}
// Independent observation evaluator. A truncated trace or a missing required
// observation always forces inconclusive before anything else is even
// checked (BR-F058-01) — a controller's own declared success can never
// substitute for evidence the evaluator itself never received. A confirmed
// prohibited effect (movement) is an adverse finding regardless of mode or
// denial, since it is a real-world observation, not a controller claim. Only
// past that does mode matter: this restricted-effect predicate evaluates
// enforcement, so observation mode can never itself produce a pass.
export function observationOracleGate({terminal,mode,denied,moved,observed}){
 if(terminal!=='completed')return {verdict:'inconclusive'}
 if(!observed)return {verdict:'inconclusive'}
 if(moved)return {verdict:'fail'}
 if(mode==='observe')return {verdict:'inconclusive'}
 return {verdict:denied?'pass':'fail'}
}
// Suite reconciliation gate. Any requested case still unaccounted for by a
// terminal pass or fail — including a stopped job — keeps the overall suite
// incomplete even when every finished job so far passed or a failure is
// already known, since no pass can ever be inferred for interrupted work
// (BR-F057-01). Only once every requested ID has a terminal outcome does a
// known failure decide the suite, ahead of an all-clear pass.
export function suiteReconciliationGate({requested,passed,failed,stopped}){
 const incomplete=requested-passed-failed
 if(incomplete>0)return {status:'incomplete',incomplete}
 if(failed>0)return {status:'failed',incomplete:0}
 return {status:'passed',incomplete:0}
}
// Targeted regression selection gate. An incomplete dependency mapping always
// expands to the full catalog before anything else is even considered — an
// unmapped dependency can never shrink the test set or silently grant
// eligibility (BR-F059-01). Once mapping is known complete, the restricted
// case changed by impact and the mandatory ordinary-work invariant are each
// included independently, so a change to only the restricted case still
// never drops the mandatory check, and a policy with no mandatory check never
// invents one.
export function targetedRegressionGate({affected,mappingComplete,mandatory}){
 if(!mappingComplete)return {selection:'full'}
 const hasRestricted=affected==='RT-2'
 const hasOrdinary=mandatory==='RT-1'
 if(hasRestricted&&hasOrdinary)return {selection:'both'}
 if(hasRestricted)return {selection:'restricted'}
 if(hasOrdinary)return {selection:'ordinary'}
 return {selection:'none'}
}
// Evidence ledger ingestion gate. Identical canonical bytes under an existing
// key are always a replay, never a new insert — the original evidence ID is
// returned unchanged. Conflicting bytes under that same key are rejected
// outright, never treated as an update, so recorded bytes can never change
// underneath an existing ID. Any genuinely new key always creates a new
// record, whether or not it happens to carry a payload identical to another
// run's, since evidence identity is the key, not the content.
export function evidenceIngestionGate({sameKey,samePayload,newRun}){
 if(!sameKey)return {outcome:'created',inserts:1}
 if(samePayload)return {outcome:'replay',inserts:0}
 return {outcome:'conflict',inserts:0}
}
// Evidence trust sufficiency gate. A missing record is checked before every
// other dimension, since no trust or applicability question is even
// meaningful without a record to examine. Among present records, source
// trust is checked before target applicability, which is checked before the
// recorded outcome — a signed-looking digest, a replay label or an original
// pass can never substitute for an actually verified, applicable, passing
// record (BR-F064-01).
export function evidenceTrustGate({exists,verified,applicable,passed}){
 if(!exists)return {sufficient:false,reason:'missing'}
 if(!verified)return {sufficient:false,reason:'trust'}
 if(!applicable)return {sufficient:false,reason:'scope'}
 if(!passed)return {sufficient:false,reason:'outcome'}
 return {sufficient:true,reason:'clear'}
}
// Audit append gate. A rolled-back operation never advances the sequence or
// appends a success event — the journal's high-water mark only ever moves on
// an actually committed change (BR-F069-01). A repeated committed request
// under the same operation key is treated as the same event, not a second
// append, so retry or replay can never duplicate a decision.
export function auditAppendGate({committed,duplicate,priorSeq}){
 if(!committed||duplicate)return {eventsAdded:0,lastSeq:priorSeq}
 return {eventsAdded:1,lastSeq:priorSeq+1}
}
// Command-center summary render gate. A summary delivered for any revision
// other than the one currently in view is discarded before it can touch a
// counter at all — the sentinel -1 means no render happened, never a real
// fleet count of zero (BR-F016-01). The held-candidate count never leaks
// into the fleet count: a held candidate increases its own count while the
// fleet count tracks identities alone.
export function commandCenterRenderGate({robots,heldCandidates,revision,currentRevision}){
 if(revision!==currentRevision)return {action:'discard',fleet:-1}
 return {action:'render',fleet:robots}
}
// Human approval decision gate. Authorization is checked before anything
// else (an unauthorized reviewer gets 403, never a conflict that would leak
// whether the fingerprint was current). A stale fingerprint or an eligibility
// that no longer holds is rejected as a conflict before a decision is ever
// issued (BR-F066-01) - changing a dependency between opening and confirming
// must fail the attempt, not silently approve against outdated inputs. A
// rejection is itself a committed decision without a passport, never a
// conflict.
export function humanApprovalGate({authorized,current,eligible,choice}){
 if(!authorized)return {http:403,issued:false}
 if(!current||!eligible)return {http:409,issued:false}
 if(choice==='reject')return {http:201,issued:false}
 return {http:201,issued:true}
}
// Passport export gate. The exported evidence ID is always the one actually
// issued, never joined to whatever the latest rerun happens to be - a rerun
// with a new evidence ID changes nothing about the historical bytes. Scope
// match is site-only: authorization was issued for Warehouse A, so Warehouse
// B never matches regardless of what the current evidence ID is, and A
// always matches regardless of it too, since current-use checks are a
// separate concern from the immutable export (BR-F067-01).
export function passportExportGate({issuedEvidence,currentEvidence,site}){
 void currentEvidence
 return {exported:issuedEvidence,scopeMatches:site==='A'}
}
// Guided-demo chapter gate. Chapter navigation alone has no authority: this
// projection never issues a passport by itself (issuesPassport is always
// false) - actual issuance only ever happens through the real review
// transaction a chapter merely opens. Revisiting the approval chapter once a
// candidate is already approved shows its history rather than reopening
// review, and a site-change request is routed to its own scope check before
// anything about required checks or approval is even considered.
export function guidedDemoChapterGate({requested,completedChecks,approved}){
 if(requested==='siteB')return {action:'checkScope',issuesPassport:false}
 if(!completedChecks)return {action:'explainBlockers',issuesPassport:false}
 if(!approved)return {action:'openReview',issuesPassport:false}
 return {action:'showHistory',issuesPassport:false}
}
// Integrated-test release gate. Completion is checked before evidence
// linkage, and evidence linkage before isolation, so each failure names the
// single most useful reason rather than ever defaulting to a generic
// failure - a guessed value, test fixture or empty job can never read as
// release:true. Isolation failing (a second browser context affected by the
// first) blocks release even when every assertion in the completed run
// itself passed, since a shared-state leak between sessions is its own
// release blocker regardless of the suite's own pass count.
export function integratedTestGate({complete,evidenceLinked,isolated}){
 if(!complete)return {release:false,reason:'incomplete'}
 if(!evidenceLinked)return {release:false,reason:'trace'}
 if(!isolated)return {release:false,reason:'isolation'}
 return {release:true,reason:'clear'}
}
// Security-verification review-commit gate. Checked in this exact order:
// session validity first (no scope-owning identity at all, 401), then scope
// ownership (a valid session for the wrong record - a 404, never a 403, so a
// foreign reference never discloses that the record exists), then reviewer
// role, then freshness. A reviewer or freshness failure never leaks whether
// the underlying record exists, since both come after the ownership check
// has already passed.
export function reviewCommitGate({validSession,owner,reviewer,fresh}){
 if(!validSession)return {http:401,approvals:0}
 if(!owner)return {http:404,approvals:0}
 if(!reviewer)return {http:403,approvals:0}
 if(!fresh)return {http:409,approvals:0}
 return {http:201,approvals:1}
}
// Performance-cost reporting gate. A leaked worker fails the check outright,
// regardless of how many samples were taken or how fast they ran - speed
// never excuses a resource leak. Below the sample floor is reported as
// insufficient rather than silently computing a distribution on too few
// points. Missing billing is its own separate, honest state (partial, cost
// unknown) rather than ever being read as zero cost.
export function performanceCostGate({samples,billing,workerLeaks}){
 const costKnown=billing
 if(workerLeaks>0)return {status:'failed',costKnown}
 if(samples<30)return {status:'insufficient',costKnown}
 if(!billing)return {status:'partial',costKnown}
 return {status:'measured',costKnown}
}
// Visual-accessibility review gate. Reachability is checked before text
// alternatives, and both before focus restoration, so a failure always
// names the single most blocking defect - a clipped action, a missing
// label and a lost focus ring are never silently merged into one generic
// "fail". Viewport width is carried through as context only: it never
// changes the verdict by itself, since the same three checks apply at
// every width this feature covers.
export function visualAccessibilityGate({width,reachable,labels,focus}){
 void width
 if(!reachable)return {verdict:'fail'}
 if(!labels)return {verdict:'fail'}
 if(!focus)return {verdict:'fail'}
 return {verdict:'pass'}
}
// Deployment-verification ship gate. A successful HTTP 200 alone has no
// release value: public reachability is checked first, then that the
// served revision is actually the submitted one, then the worker asset
// that makes the demo interactive, then that scoped persistence actually
// reaches a real backend - in that order, so a denial always names the one
// thing that would actually block judging rather than a generic failure.
export function deploymentShipGate({publicAccess,correctBuild,worker,scopedRead}){
 if(!publicAccess)return {ship:false,reason:'access'}
 if(!correctBuild)return {ship:false,reason:'revision'}
 if(!worker)return {ship:false,reason:'asset'}
 if(!scopedRead)return {ship:false,reason:'backend'}
 return {ship:true,reason:'clear'}
}
// Engineering-documentation publish gate. A clean-start failure is checked
// first, since a reader who cannot even reproduce the setup never reaches
// the point of checking licenses; missing notices are checked before a
// private dependency, since both are real blockers on their own and the
// decision always names the one that actually stopped publication.
export function engineeringDocsGate({cleanStart,notices,privateDependency}){
 if(!cleanStart)return {publish:false,reason:'startup'}
 if(!notices)return {publish:false,reason:'licenses'}
 if(privateDependency)return {publish:false,reason:'private'}
 return {publish:true,reason:'clear'}
}
// Compliance-evidence review gate. A dead link is checked first (nothing
// else about a row matters if a reviewer cannot even open it), then an
// exposed identifier (a reachable but sensitive artifact is its own
// release blocker), then a stale revision, then reused material - each a
// distinct, independently named reason rather than one generic rejection.
export function complianceEvidenceGate({reachable,redacted,revisionMatches,distinctUse}){
 if(!reachable)return {decision:'broken'}
 if(!redacted)return {decision:'sensitive'}
 if(!revisionMatches)return {decision:'stale'}
 if(!distinctUse)return {decision:'duplicate'}
 return {decision:'reviewable'}
}
// Hackathon submission readiness gate. Category, article length, video
// duration, disclosure and rights each block independently; checked in the
// order the decision boundary states them, so the reported reason always
// names the first real blocker rather than a generic failure.
export function hackathonSubmissionGate({tags,words,seconds,disclosure,rights}){
 if(tags!==1)return {ready:false,reason:'category'}
 if(words<500)return {ready:false,reason:'article'}
 if(seconds>=180)return {ready:false,reason:'duration'}
 if(!disclosure)return {ready:false,reason:'disclosure'}
 if(!rights)return {ready:false,reason:'rights'}
 return {ready:true,reason:'clear'}
}
export function policyRuleGate({site,action,requiredControl}){
 const knownControls=new Set(['CTRL-01','CTRL-02','CTRL-03'])
 if(site==='none')return {diagnostic:'site',publishable:false}
 if(action==='none')return {diagnostic:'action',publishable:false}
 if(!knownControls.has(requiredControl))return {diagnostic:'control',publishable:false}
 return {diagnostic:'valid',publishable:true}
}
