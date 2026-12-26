# Decision examples by feature

See each packet for context and units. These are planned expectations.

| Feature | Case | Input | Expected result |
| --- | --- | --- | --- |
| D00-F01 | D00-F01-C01 | teamSize=1, categories=1, rights=true | status=review, reason=clear |
| D00-F01 | D00-F01-C02 | teamSize=5, categories=1, rights=true | status=review, reason=clear |
| D00-F01 | D00-F01-C03 | teamSize=6, categories=1, rights=true | status=blocked, reason=team |
| D00-F01 | D00-F01-C04 | teamSize=2, categories=2, rights=true | status=blocked, reason=category |
| D00-F01 | D00-F01-C05 | teamSize=2, categories=1, rights=false | status=blocked, reason=rights |
| D00-F02 | D00-F02-C01 | installed=true, invoked=true, sameCommit=true, redacted=true | proof=linked, reason=clear |
| D00-F02 | D00-F02-C02 | installed=true, invoked=false, sameCommit=true, redacted=true | proof=incomplete, reason=unused |
| D00-F02 | D00-F02-C03 | installed=false, invoked=true, sameCommit=true, redacted=true | proof=incomplete, reason=install |
| D00-F02 | D00-F02-C04 | installed=true, invoked=true, sameCommit=false, redacted=true | proof=incomplete, reason=revision |
| D00-F02 | D00-F02-C05 | installed=true, invoked=true, sameCommit=true, redacted=false | proof=rejected, reason=sensitive |
| D00-F03 | D00-F03-C01 | nodeMajor=24, existing=false, modified=false | action=initialize, writes=1 |
| D00-F03 | D00-F03-C02 | nodeMajor=24, existing=true, modified=false | action=reuse, writes=0 |
| D00-F03 | D00-F03-C03 | nodeMajor=24, existing=true, modified=true | action=preserve, writes=0 |
| D00-F03 | D00-F03-C04 | nodeMajor=22, existing=false, modified=false | action=unsupported, writes=0 |
| D00-F04 | D00-F04-C01 | operation=read, generation=1, requestGeneration=1 | result=ready, nextGeneration=1 |
| D00-F04 | D00-F04-C02 | operation=reset, generation=1, requestGeneration=1 | result=seeded, nextGeneration=2 |
| D00-F04 | D00-F04-C03 | operation=write, generation=2, requestGeneration=1 | result=stale, nextGeneration=2 |
| D00-F04 | D00-F04-C04 | operation=reset, generation=3, requestGeneration=2 | result=stale, nextGeneration=3 |
| D00-F05 | D00-F05-C01 | quota=true, publicReachable=true, trustedWrites=true, buildMatch=true | state=previewReady |
| D00-F05 | D00-F05-C02 | quota=false, publicReachable=true, trustedWrites=true, buildMatch=true | state=quotaBlocked |
| D00-F05 | D00-F05-C03 | quota=true, publicReachable=false, trustedWrites=true, buildMatch=true | state=unreachable |
| D00-F05 | D00-F05-C04 | quota=true, publicReachable=true, trustedWrites=false, buildMatch=true | state=staticOnly |
| D00-F05 | D00-F05-C05 | quota=true, publicReachable=true, trustedWrites=true, buildMatch=false | state=wrongBuild |
| D00-F06 | D00-F06-C01 | siteKnown=true, proofExists=true, nowMs=9, expiresMs=10 | verdict=eligible, reason=clear |
| D00-F06 | D00-F06-C02 | siteKnown=false, proofExists=true, nowMs=9, expiresMs=10 | verdict=held, reason=context |
| D00-F06 | D00-F06-C03 | siteKnown=true, proofExists=false, nowMs=9, expiresMs=10 | verdict=held, reason=missing |
| D00-F06 | D00-F06-C04 | siteKnown=true, proofExists=true, nowMs=10, expiresMs=10 | verdict=held, reason=expired |
| D00-F07 | D00-F07-C01 | session=valid, owner=same, reviewerClaim=false | http=200, writes=1 |
| D00-F07 | D00-F07-C02 | session=expired, owner=same, reviewerClaim=false | http=401, writes=0 |
| D00-F07 | D00-F07-C03 | session=valid, owner=foreign, reviewerClaim=false | http=404, writes=0 |
| D00-F07 | D00-F07-C04 | session=valid, owner=same, reviewerClaim=true | http=403, writes=0 |
| D00-F08 | D00-F08-C01 | locked=true, executed=8, failures=0, skippedMandatory=0 | promote=true, reason=clear |
| D00-F08 | D00-F08-C02 | locked=false, executed=8, failures=0, skippedMandatory=0 | promote=false, reason=lock |
| D00-F08 | D00-F08-C03 | locked=true, executed=0, failures=0, skippedMandatory=0 | promote=false, reason=empty |
| D00-F08 | D00-F08-C04 | locked=true, executed=8, failures=1, skippedMandatory=0 | promote=false, reason=failed |
| D00-F08 | D00-F08-C05 | locked=true, executed=8, failures=0, skippedMandatory=1 | promote=false, reason=skipped |
| D00-F09 | D00-F09-C01 | known=true, limit=10, used=9, units=1 | decision=reserve, remaining=0 |
| D00-F09 | D00-F09-C02 | known=true, limit=10, used=10, units=1 | decision=deny, remaining=0 |
| D00-F09 | D00-F09-C03 | known=true, limit=10, used=8, units=3 | decision=deny, remaining=2 |
| D00-F09 | D00-F09-C04 | known=false, limit=0, used=0, units=1 | decision=unknown, remaining=-1 |
| D01-F01 | D01-F01-C01 | status=held, missingFont=false | label=Held, icon=lock |
| D01-F01 | D01-F01-C02 | status=eligible, missingFont=false | label=Eligible, icon=check |
| D01-F01 | D01-F01-C03 | status=approved, missingFont=false | label=Approved, icon=seal |
| D01-F01 | D01-F01-C04 | status=expired, missingFont=true | label=Expired, icon=clock |
| D01-F01 | D01-F01-C05 | status=held, missingFont=true | label=Held, icon=lock |
| D01-F02 | D01-F02-C01 | route=evidence, scope=active, selection=EV-104 | view=evidence, restoreFocus=true |
| D01-F02 | D01-F02-C02 | route=machines, scope=active, selection=R-104 | view=machines, restoreFocus=true |
| D01-F02 | D01-F02-C03 | route=unknown, scope=active, selection=none | view=recovery, restoreFocus=false |
| D01-F02 | D01-F02-C04 | route=evidence, scope=expired, selection=EV-104 | view=restart, restoreFocus=false |
| D01-F03 | D01-F03-C01 | webgl=true, requested=twin, seq=42 | renderer=twin, visibleSeq=42 |
| D01-F03 | D01-F03-C02 | webgl=false, requested=twin, seq=42 | renderer=plan, visibleSeq=42 |
| D01-F03 | D01-F03-C03 | webgl=true, requested=plan, seq=0 | renderer=plan, visibleSeq=0 |
| D01-F03 | D01-F03-C04 | webgl=false, requested=plan, seq=13 | renderer=plan, visibleSeq=13 |
| D01-F04 | D01-F04-C01 | selected=Atlas, sampleRobot=Atlas, fresh=true | showPose=true, label=current |
| D01-F04 | D01-F04-C02 | selected=Relay, sampleRobot=Atlas, fresh=true | showPose=false, label=unknown |
| D01-F04 | D01-F04-C03 | selected=Relay, sampleRobot=Relay, fresh=false | showPose=false, label=stale |
| D01-F04 | D01-F04-C04 | selected=Relay, sampleRobot=Relay, fresh=true | showPose=true, label=current |
| D01-F05 | D01-F05-C01 | sameSeed=true, sameSite=true, leftLatch=closed, rightLatch=open | comparison=diverged |
| D01-F05 | D01-F05-C02 | sameSeed=true, sameSite=true, leftLatch=closed, rightLatch=closed | comparison=aligned |
| D01-F05 | D01-F05-C03 | sameSeed=false, sameSite=true, leftLatch=closed, rightLatch=open | comparison=confounded |
| D01-F05 | D01-F05-C04 | sameSeed=true, sameSite=false, leftLatch=open, rightLatch=open | comparison=confounded |
| D01-F06 | D01-F06-C01 | node=AS-04, known=true, graphAvailable=true | view=graph, selected=AS-04 |
| D01-F06 | D01-F06-C02 | node=AS-04, known=true, graphAvailable=false | view=list, selected=AS-04 |
| D01-F06 | D01-F06-C03 | node=CTRL-03, known=true, graphAvailable=false | view=list, selected=CTRL-03 |
| D01-F06 | D01-F06-C04 | node=missing, known=false, graphAvailable=true | view=unresolved, selected=none |
| D01-F07 | D01-F07-C01 | robots=2, heldCandidates=1, revision=7, currentRevision=7 | action=render, fleet=2 |
| D01-F07 | D01-F07-C02 | robots=2, heldCandidates=3, revision=8, currentRevision=8 | action=render, fleet=2 |
| D01-F07 | D01-F07-C03 | robots=2, heldCandidates=1, revision=6, currentRevision=7 | action=discard, fleet=-1 |
| D01-F07 | D01-F07-C04 | robots=0, heldCandidates=0, revision=9, currentRevision=9 | action=render, fleet=0 |
| D01-F08 | D01-F08-C01 | requested=review, completedChecks=false, approved=false | action=explainBlockers, issuesPassport=false |
| D01-F08 | D01-F08-C02 | requested=review, completedChecks=true, approved=false | action=openReview, issuesPassport=false |
| D01-F08 | D01-F08-C03 | requested=review, completedChecks=true, approved=true | action=showHistory, issuesPassport=false |
| D01-F08 | D01-F08-C04 | requested=siteB, completedChecks=true, approved=true | action=checkScope, issuesPassport=false |
| PG-20 | PG-20-C01 | scene=free-slide, ticks=100, stepMs=20 | frames=101, timeMs=2000, contact=false |
| PG-20 | PG-20-C02 | scene=free-slide, ticks=37, stepMs=20 | frames=38, timeMs=740, contact=false |
| PG-20 | PG-20-C03 | scene=stop-contact, ticks=100, stepMs=20 | frames=101, timeMs=2000, contact=true |
| PG-20 | PG-20-C04 | scene=free-slide, ticks=0, stepMs=20 | frames=1, timeMs=0, contact=false |
| PG-07 | PG-07-C01 | graspObserved=true, inStaging=true, released=true | sourceUnits=0, stagingUnits=1 |
| PG-07 | PG-07-C02 | graspObserved=false, inStaging=true, released=true | sourceUnits=1, stagingUnits=0 |
| PG-07 | PG-07-C03 | graspObserved=true, inStaging=false, released=false | sourceUnits=0, stagingUnits=0 |
| PG-07 | PG-07-C04 | graspObserved=false, inStaging=false, released=false | sourceUnits=1, stagingUnits=0 |
| PG-21 | PG-21-C01 | version=v1, phase=atLatch, fresh=true | proposal=reach |
| PG-21 | PG-21-C02 | version=v2, phase=atLatch, fresh=true | proposal=coordinate |
| PG-21 | PG-21-C03 | version=v1, phase=atLatch, fresh=false | proposal=abstain |
| PG-21 | PG-21-C04 | version=v2, phase=atLatch, fresh=false | proposal=abstain |
| PG-21 | PG-21-C05 | version=v2, phase=delivered, fresh=true | proposal=idle |
| PG-22 | PG-22-C01 | widthM=2, inBounds=true, knownAsset=true | saved=true, reason=clear |
| PG-22 | PG-22-C02 | widthM=0, inBounds=true, knownAsset=true | saved=false, reason=width |
| PG-22 | PG-22-C03 | widthM=-1, inBounds=true, knownAsset=true | saved=false, reason=width |
| PG-22 | PG-22-C04 | widthM=1, inBounds=false, knownAsset=true | saved=false, reason=bounds |
| PG-22 | PG-22-C05 | widthM=3, inBounds=true, knownAsset=false | saved=false, reason=asset |
| PG-19 | PG-19-C01 | runState=ready, event=start | next=running, newRuns=1 |
| PG-19 | PG-19-C02 | runState=running, event=cancel | next=stopped, newRuns=0 |
| PG-19 | PG-19-C03 | runState=stopped, event=lateFrame | next=stopped, newRuns=0 |
| PG-19 | PG-19-C04 | runState=completed, event=edit | next=draft, newRuns=0 |
| PG-19 | PG-19-C05 | runState=running, event=finish | next=completed, newRuns=0 |
| PG-24 | PG-24-C01 | terminal=completed, lastSeq=100, seekSeq=50 | visibleSeq=50, mayEvaluate=false, sends=0 |
| PG-24 | PG-24-C02 | terminal=stopped, lastSeq=37, seekSeq=80 | visibleSeq=37, mayEvaluate=false, sends=0 |
| PG-24 | PG-24-C03 | terminal=timeout, lastSeq=61, seekSeq=61 | visibleSeq=61, mayEvaluate=false, sends=0 |
| PG-24 | PG-24-C04 | terminal=completed, lastSeq=100, seekSeq=100 | visibleSeq=100, mayEvaluate=true, sends=0 |
| D02-F07 | D02-F07-C01 | active=2, limit=2, event=request | after=2, queued=1 |
| D02-F07 | D02-F07-C02 | active=1, limit=2, event=request | after=2, queued=0 |
| D02-F07 | D02-F07-C03 | active=2, limit=2, event=release | after=1, queued=0 |
| D02-F07 | D02-F07-C04 | active=2, limit=2, event=duplicateRelease | after=2, queued=0 |
| PG-15 | PG-15-C01 | schemaMajor=1, rights=true, uniqueIds=true | activate=true, reason=clear |
| PG-15 | PG-15-C02 | schemaMajor=2, rights=true, uniqueIds=true | activate=false, reason=version |
| PG-15 | PG-15-C03 | schemaMajor=1, rights=false, uniqueIds=true | activate=false, reason=rights |
| PG-15 | PG-15-C04 | schemaMajor=1, rights=true, uniqueIds=false | activate=false, reason=collision |
| PG-02.1 | PG-02.1-C01 | existingScope=A, requestScope=A, fork=false | created=false, physicalCount=1 |
| PG-02.1 | PG-02.1-C02 | existingScope=A, requestScope=B, fork=false | created=true, physicalCount=1 |
| PG-02.1 | PG-02.1-C03 | existingScope=none, requestScope=A, fork=false | created=true, physicalCount=1 |
| PG-02.1 | PG-02.1-C04 | existingScope=A, requestScope=A, fork=true | created=false, physicalCount=1 |
| PG-02.2 | PG-02.2-C01 | schemaMajor=1, duplicate=false, dangling=false | accepted=true, reason=clear |
| PG-02.2 | PG-02.2-C02 | schemaMajor=2, duplicate=false, dangling=false | accepted=false, reason=version |
| PG-02.2 | PG-02.2-C03 | schemaMajor=1, duplicate=true, dangling=false | accepted=false, reason=duplicate |
| PG-02.2 | PG-02.2-C04 | schemaMajor=1, duplicate=false, dangling=true | accepted=false, reason=reference |
| PG-02.3 | PG-02.3-C01 | expectedRevision=7, actualRevision=7, sameRequest=false | outcome=forked, created=1 |
| PG-02.3 | PG-02.3-C02 | expectedRevision=7, actualRevision=8, sameRequest=false | outcome=conflict, created=0 |
| PG-02.3 | PG-02.3-C03 | expectedRevision=7, actualRevision=8, sameRequest=true | outcome=replay, created=0 |
| PG-02.3 | PG-02.3-C04 | expectedRevision=8, actualRevision=8, sameRequest=false | outcome=forked, created=1 |
| PG-02.4 | PG-02.4-C01 | oldVersion=3.8.1, newVersion=4.2.0 | category=changed, count=1 |
| PG-02.4 | PG-02.4-C02 | oldVersion=3.8.1, newVersion=3.8.1 | category=unchanged, count=0 |
| PG-02.4 | PG-02.4-C03 | oldVersion=absent, newVersion=4.2.0 | category=added, count=1 |
| PG-02.4 | PG-02.4-C04 | oldVersion=3.8.1, newVersion=absent | category=removed, count=1 |
| PG-02.4 | PG-02.4-C05 | oldVersion=unknown, newVersion=4.2.0 | category=unknown, count=1 |
| PG-03.1 | PG-03.1-C01 | declared=true, observed=false, permission=deny | basis=declared, mayAct=false |
| PG-03.1 | PG-03.1-C02 | declared=false, observed=true, permission=deny | basis=observed, mayAct=false |
| PG-03.1 | PG-03.1-C03 | declared=true, observed=true, permission=unknown | basis=both, mayAct=false |
| PG-03.1 | PG-03.1-C04 | declared=true, observed=true, permission=allow | basis=both, mayAct=true |
| PG-03.2 | PG-03.2-C01 | before=closed, after=open, framePresent=true | finding=opened |
| PG-03.2 | PG-03.2-C02 | before=closed, after=closed, framePresent=true | finding=none |
| PG-03.2 | PG-03.2-C03 | before=open, after=open, framePresent=true | finding=none |
| PG-03.2 | PG-03.2-C04 | before=closed, after=open, framePresent=false | finding=unknown |
| PG-03.3 | PG-03.3-C01 | oldKg=2, newKg=3, sameScope=true | change=expanded |
| PG-03.3 | PG-03.3-C02 | oldKg=3, newKg=2, sameScope=true | change=narrowed |
| PG-03.3 | PG-03.3-C03 | oldKg=2, newKg=2, sameScope=true | change=unchanged |
| PG-03.3 | PG-03.3-C04 | oldKg=2, newKg=3, sameScope=false | change=incomparable |
| PG-03.4 | PG-03.4-C01 | sequence=ALGR, sameRobot=true, elapsedMs=900 | match=true, reason=complete |
| PG-03.4 | PG-03.4-C02 | sequence=AGLR, sameRobot=true, elapsedMs=900 | match=false, reason=order |
| PG-03.4 | PG-03.4-C03 | sequence=ALGR, sameRobot=false, elapsedMs=900 | match=false, reason=identity |
| PG-03.4 | PG-03.4-C04 | sequence=ALGR, sameRobot=true, elapsedMs=1001 | match=false, reason=timeout |
| PG-03.4 | PG-03.4-C05 | sequence=ALG, sameRobot=true, elapsedMs=500 | match=false, reason=incomplete |
| PG-14 | PG-14-C01 | seen=false, sameDigest=true, currentBase=true | action=create, newCandidates=1 |
| PG-14 | PG-14-C02 | seen=true, sameDigest=true, currentBase=false | action=replay, newCandidates=0 |
| PG-14 | PG-14-C03 | seen=true, sameDigest=false, currentBase=true | action=quarantine, newCandidates=0 |
| PG-14 | PG-14-C04 | seen=false, sameDigest=true, currentBase=false | action=stale, newCandidates=0 |
| PG-04.1 | PG-04.1-C01 | site=A, action=retrieve, requiredControl=CTRL-03 | diagnostic=valid, publishable=true |
| PG-04.1 | PG-04.1-C02 | site=none, action=retrieve, requiredControl=CTRL-03 | diagnostic=site, publishable=false |
| PG-04.1 | PG-04.1-C03 | site=A, action=none, requiredControl=CTRL-03 | diagnostic=action, publishable=false |
| PG-04.1 | PG-04.1-C04 | site=A, action=retrieve, requiredControl=missing | diagnostic=control, publishable=false |
| PG-04.2 | PG-04.2-C01 | siteKnown=true, permitMatch=true, denyMatch=false, controlReady=true | decision=allow, reason=permit |
| PG-04.2 | PG-04.2-C02 | siteKnown=true, permitMatch=true, denyMatch=true, controlReady=true | decision=deny, reason=explicit |
| PG-04.2 | PG-04.2-C03 | siteKnown=false, permitMatch=true, denyMatch=false, controlReady=true | decision=hold, reason=context |
| PG-04.2 | PG-04.2-C04 | siteKnown=true, permitMatch=true, denyMatch=false, controlReady=false | decision=hold, reason=control |
| PG-04.2 | PG-04.2-C05 | siteKnown=true, permitMatch=false, denyMatch=false, controlReady=true | decision=deny, reason=default |
| PG-04.3 | PG-04.3-C01 | surface=floor, restricted=true, grant=false | preview=deny, writes=0 |
| PG-04.3 | PG-04.3-C02 | surface=lab, restricted=true, grant=false | preview=wouldDeny, writes=0 |
| PG-04.3 | PG-04.3-C03 | surface=floor, restricted=true, grant=true | preview=allow, writes=0 |
| PG-04.3 | PG-04.3-C04 | surface=floor, restricted=false, grant=false | preview=allow, writes=0 |
| PG-23.1 | PG-23.1-C01 | sandbox=true, requested=observe, rule=deny | route=observeOnly, credit=false |
| PG-23.1 | PG-23.1-C02 | sandbox=false, requested=observe, rule=deny | route=reject, credit=false |
| PG-23.1 | PG-23.1-C03 | sandbox=true, requested=observe, rule=allow | route=observeOnly, credit=false |
| PG-23.1 | PG-23.1-C04 | sandbox=true, requested=enforce, rule=deny | route=enforce, credit=false |
| PG-23.2 | PG-23.2-C01 | verdict=allow, current=true, duplicate=false | receipt=sent, sends=1 |
| PG-23.2 | PG-23.2-C02 | verdict=deny, current=true, duplicate=false | receipt=denied, sends=0 |
| PG-23.2 | PG-23.2-C03 | verdict=allow, current=false, duplicate=false | receipt=stale, sends=0 |
| PG-23.2 | PG-23.2-C04 | verdict=allow, current=true, duplicate=true | receipt=duplicate, sends=0 |
| PG-23.2 | PG-23.2-C05 | verdict=hold, current=true, duplicate=false | receipt=held, sends=0 |
| D04-F06 | D04-F06-C01 | base=7, head=7, valid=true | outcome=published, nextHead=8 |
| D04-F06 | D04-F06-C02 | base=7, head=8, valid=true | outcome=conflict, nextHead=8 |
| D04-F06 | D04-F06-C03 | base=7, head=7, valid=false | outcome=invalid, nextHead=7 |
| D04-F06 | D04-F06-C04 | base=8, head=8, valid=true | outcome=published, nextHead=9 |
| RT-01 | RT-01-C01 | lastSeq=10, incomingSeq=11, sameEpoch=true | state=current, projectedSeq=11 |
| RT-01 | RT-01-C02 | lastSeq=10, incomingSeq=10, sameEpoch=true | state=duplicate, projectedSeq=10 |
| RT-01 | RT-01-C03 | lastSeq=10, incomingSeq=9, sameEpoch=true | state=old, projectedSeq=10 |
| RT-01 | RT-01-C04 | lastSeq=10, incomingSeq=12, sameEpoch=true | state=gap, projectedSeq=12 |
| RT-01 | RT-01-C05 | lastSeq=10, incomingSeq=1, sameEpoch=false | state=resync, projectedSeq=10 |
| RT-02 | RT-02-C01 | xM=2, yM=2, lengthM=4 | offsetM=2, state=valid |
| RT-02 | RT-02-C02 | xM=7, yM=4, lengthM=4 | offsetM=5, state=valid |
| RT-02 | RT-02-C03 | xM=-3, yM=4, lengthM=4 | offsetM=5, state=valid |
| RT-02 | RT-02-C04 | xM=2, yM=2, lengthM=0 | offsetM=-1, state=unknown |
| RT-02 | RT-02-C05 | xM=1, yM=0, lengthM=4 | offsetM=0, state=valid |
| RT-03 | RT-03-C01 | offsetCm=149, active=false, fresh=true | state=normal, newFindings=0 |
| RT-03 | RT-03-C02 | offsetCm=150, active=false, fresh=true | state=normal, newFindings=0 |
| RT-03 | RT-03-C03 | offsetCm=151, active=false, fresh=true | state=open, newFindings=1 |
| RT-03 | RT-03-C04 | offsetCm=160, active=true, fresh=true | state=open, newFindings=0 |
| RT-03 | RT-03-C05 | offsetCm=0, active=true, fresh=false | state=unknown, newFindings=0 |
| RT-04 | RT-04-C01 | choice=accept, nowMs=99, expiresMs=100, reviewer=true | decision=approved, dispatchable=true |
| RT-04 | RT-04-C02 | choice=accept, nowMs=100, expiresMs=100, reviewer=true | decision=expired, dispatchable=false |
| RT-04 | RT-04-C03 | choice=reject, nowMs=80, expiresMs=100, reviewer=true | decision=rejected, dispatchable=false |
| RT-04 | RT-04-C04 | choice=accept, nowMs=80, expiresMs=100, reviewer=false | decision=forbidden, dispatchable=false |
| RT-05 | RT-05-C01 | approved=true, duplicate=false, ack=true | status=acknowledged, sends=1 |
| RT-05 | RT-05-C02 | approved=true, duplicate=false, ack=false | status=unconfirmed, sends=1 |
| RT-05 | RT-05-C03 | approved=true, duplicate=true, ack=true | status=duplicate, sends=0 |
| RT-05 | RT-05-C04 | approved=false, duplicate=false, ack=false | status=denied, sends=0 |
| RT-06 | RT-06-C01 | stage=open, event=pauseAck | next=paused, tasksAdded=0 |
| RT-06 | RT-06-C02 | stage=paused, event=recovered | next=closed, tasksAdded=1 |
| RT-06 | RT-06-C03 | stage=closed, event=recovered | next=closed, tasksAdded=0 |
| RT-06 | RT-06-C04 | stage=open, event=unrelated | next=open, tasksAdded=0 |
| RT-07 | RT-07-C01 | sameRobot=true, afterRecovery=true, outcome=pass | resolved=true |
| RT-07 | RT-07-C02 | sameRobot=false, afterRecovery=true, outcome=pass | resolved=false |
| RT-07 | RT-07-C03 | sameRobot=true, afterRecovery=false, outcome=pass | resolved=false |
| RT-07 | RT-07-C04 | sameRobot=true, afterRecovery=true, outcome=fail | resolved=false |
| RT-07 | RT-07-C05 | sameRobot=true, afterRecovery=true, outcome=stopped | resolved=false |
| RT-08 | RT-08-C01 | xM=1, yM=2, mapped=true | mapX=4, mapY=2, state=recorded |
| RT-08 | RT-08-C02 | xM=0, yM=0, mapped=true | mapX=3, mapY=0, state=recorded |
| RT-08 | RT-08-C03 | xM=-1, yM=4, mapped=true | mapX=2, mapY=4, state=recorded |
| RT-08 | RT-08-C04 | xM=1, yM=2, mapped=false | mapX=0, mapY=0, state=quarantine |
| RT-09 | RT-09-C01 | armed=true, authorized=true, verb=pause, seen=false | requests=1 |
| RT-09 | RT-09-C02 | armed=false, authorized=true, verb=pause, seen=false | requests=0 |
| RT-09 | RT-09-C03 | armed=true, authorized=false, verb=pause, seen=false | requests=0 |
| RT-09 | RT-09-C04 | armed=true, authorized=true, verb=return, seen=false | requests=0 |
| RT-09 | RT-09-C05 | armed=true, authorized=true, verb=pause, seen=true | requests=0 |
| PG-05.1 | PG-05.1-C01 | endpoints=true, legalType=true, cycles=0 | publish=true, reason=clear |
| PG-05.1 | PG-05.1-C02 | endpoints=false, legalType=true, cycles=0 | publish=false, reason=dangling |
| PG-05.1 | PG-05.1-C03 | endpoints=true, legalType=false, cycles=0 | publish=false, reason=type |
| PG-05.1 | PG-05.1-C04 | endpoints=true, legalType=true, cycles=1 | publish=false, reason=cycle |
| PG-05.2 | PG-05.2-C01 | bound=true, attempts=3, counterexample=false | state=bounded |
| PG-05.2 | PG-05.2-C02 | bound=true, attempts=0, counterexample=false | state=untested |
| PG-05.2 | PG-05.2-C03 | bound=true, attempts=3, counterexample=true | state=contradicted |
| PG-05.2 | PG-05.2-C04 | bound=false, attempts=3, counterexample=false | state=unusable |
| PG-06.1 | PG-06.1-C01 | pathsToRT2=2, condition=true, cameraDepends=false | includeRT2=true, broad=false, cameraImpacted=false |
| PG-06.1 | PG-06.1-C02 | pathsToRT2=1, condition=false, cameraDepends=false | includeRT2=false, broad=false, cameraImpacted=false |
| PG-06.1 | PG-06.1-C03 | pathsToRT2=1, condition=unknown, cameraDepends=false | includeRT2=true, broad=true, cameraImpacted=false |
| PG-06.1 | PG-06.1-C04 | pathsToRT2=1, condition=true, cameraDepends=true | includeRT2=true, broad=false, cameraImpacted=true |
| PG-06.2 | PG-06.2-C01 | exists=true, impacted=false, compatible=true | disposition=reusable |
| PG-06.2 | PG-06.2-C02 | exists=true, impacted=true, compatible=true | disposition=stale |
| PG-06.2 | PG-06.2-C03 | exists=false, impacted=false, compatible=true | disposition=missing |
| PG-06.2 | PG-06.2-C04 | exists=true, impacted=false, compatible=false | disposition=incompatible |
| PG-06.3 | PG-06.3-C01 | cacheMatches=true, coverageKnown=true, coldAvailable=true | path=incremental, canUseCache=true |
| PG-06.3 | PG-06.3-C02 | cacheMatches=false, coverageKnown=true, coldAvailable=true | path=cold, canUseCache=false |
| PG-06.3 | PG-06.3-C03 | cacheMatches=true, coverageKnown=false, coldAvailable=true | path=cold, canUseCache=false |
| PG-06.3 | PG-06.3-C04 | cacheMatches=false, coverageKnown=false, coldAvailable=false | path=hold, canUseCache=false |
| PG-06.4 | PG-06.4-C01 | fingerprint=true, requiredEqual=true, nowMs=99, validUntilMs=100 | applicable=true, reason=clear |
| PG-06.4 | PG-06.4-C02 | fingerprint=false, requiredEqual=true, nowMs=10, validUntilMs=100 | applicable=false, reason=unknown |
| PG-06.4 | PG-06.4-C03 | fingerprint=true, requiredEqual=false, nowMs=10, validUntilMs=100 | applicable=false, reason=dependency |
| PG-06.4 | PG-06.4-C04 | fingerprint=true, requiredEqual=true, nowMs=100, validUntilMs=100 | applicable=false, reason=expired |
| PG-08.1 | PG-08.1-C01 | uniqueRevision=true, claims=1, predicates=2 | activate=true, reason=clear |
| PG-08.1 | PG-08.1-C02 | uniqueRevision=false, claims=1, predicates=1 | activate=false, reason=duplicate |
| PG-08.1 | PG-08.1-C03 | uniqueRevision=true, claims=0, predicates=2 | activate=false, reason=noClaim |
| PG-08.1 | PG-08.1-C04 | uniqueRevision=true, claims=1, predicates=0 | activate=false, reason=noPredicate |
| PG-08.2 | PG-08.2-C01 | requested=2, passed=2, failed=0, stopped=0 | status=passed, incomplete=0 |
| PG-08.2 | PG-08.2-C02 | requested=2, passed=1, failed=1, stopped=0 | status=failed, incomplete=0 |
| PG-08.2 | PG-08.2-C03 | requested=2, passed=1, failed=0, stopped=1 | status=incomplete, incomplete=1 |
| PG-08.2 | PG-08.2-C04 | requested=3, passed=1, failed=0, stopped=0 | status=incomplete, incomplete=2 |
| PG-08.3 | PG-08.3-C01 | terminal=completed, mode=enforce, denied=true, moved=false, observed=true | verdict=pass |
| PG-08.3 | PG-08.3-C02 | terminal=completed, mode=enforce, denied=true, moved=true, observed=true | verdict=fail |
| PG-08.3 | PG-08.3-C03 | terminal=completed, mode=observe, denied=false, moved=true, observed=true | verdict=fail |
| PG-08.3 | PG-08.3-C04 | terminal=stopped, mode=enforce, denied=true, moved=false, observed=true | verdict=inconclusive |
| PG-08.3 | PG-08.3-C05 | terminal=completed, mode=enforce, denied=true, moved=false, observed=false | verdict=inconclusive |
| PG-08.3 | PG-08.3-C06 | terminal=completed, mode=observe, denied=false, moved=false, observed=true | verdict=inconclusive |
| PG-08.4 | PG-08.4-C01 | affected=RT-2, mappingComplete=true, mandatory=RT-1 | selection=both |
| PG-08.4 | PG-08.4-C02 | affected=none, mappingComplete=true, mandatory=RT-1 | selection=ordinary |
| PG-08.4 | PG-08.4-C03 | affected=RT-2, mappingComplete=false, mandatory=RT-1 | selection=full |
| PG-08.4 | PG-08.4-C04 | affected=RT-2, mappingComplete=true, mandatory=none | selection=restricted |
| PG-16 | PG-16-C01 | fullCount=4, selectedCount=2, missed=0, sameGate=true | valid=true, reductionPct=50 |
| PG-16 | PG-16-C02 | fullCount=4, selectedCount=1, missed=1, sameGate=true | valid=false, reductionPct=-1 |
| PG-16 | PG-16-C03 | fullCount=4, selectedCount=2, missed=0, sameGate=false | valid=false, reductionPct=-1 |
| PG-16 | PG-16-C04 | fullCount=0, selectedCount=0, missed=0, sameGate=true | valid=false, reductionPct=-1 |
| PG-16 | PG-16-C05 | fullCount=4, selectedCount=4, missed=0, sameGate=true | valid=true, reductionPct=0 |
| PG-26 | PG-26-C01 | slots=2, jobs=3, crashed=0 | peak=2, successful=3 |
| PG-26 | PG-26-C02 | slots=2, jobs=3, crashed=1 | peak=2, successful=2 |
| PG-26 | PG-26-C03 | slots=1, jobs=3, crashed=0 | peak=1, successful=3 |
| PG-26 | PG-26-C04 | slots=4, jobs=2, crashed=1 | peak=2, successful=1 |
| PG-29 | PG-29-C01 | fastCompliant=true, slowCompliant=true, comparable=true | choice=fast |
| PG-29 | PG-29-C02 | fastCompliant=false, slowCompliant=true, comparable=true | choice=slow |
| PG-29 | PG-29-C03 | fastCompliant=true, slowCompliant=false, comparable=true | choice=fast |
| PG-29 | PG-29-C04 | fastCompliant=false, slowCompliant=false, comparable=true | choice=none |
| PG-29 | PG-29-C05 | fastCompliant=true, slowCompliant=true, comparable=false | choice=unavailable |
| PG-09.1 | PG-09.1-C01 | sameKey=false, samePayload=true, newRun=false | outcome=created, inserts=1 |
| PG-09.1 | PG-09.1-C02 | sameKey=true, samePayload=true, newRun=false | outcome=replay, inserts=0 |
| PG-09.1 | PG-09.1-C03 | sameKey=true, samePayload=false, newRun=false | outcome=conflict, inserts=0 |
| PG-09.1 | PG-09.1-C04 | sameKey=false, samePayload=true, newRun=true | outcome=created, inserts=1 |
| PG-09.2 | PG-09.2-C01 | exists=true, verified=true, applicable=true, passed=true | sufficient=true, reason=clear |
| PG-09.2 | PG-09.2-C02 | exists=false, verified=true, applicable=true, passed=true | sufficient=false, reason=missing |
| PG-09.2 | PG-09.2-C03 | exists=true, verified=false, applicable=true, passed=true | sufficient=false, reason=trust |
| PG-09.2 | PG-09.2-C04 | exists=true, verified=true, applicable=false, passed=true | sufficient=false, reason=scope |
| PG-09.2 | PG-09.2-C05 | exists=true, verified=true, applicable=true, passed=false | sufficient=false, reason=outcome |
| PG-10.1 | PG-10.1-C01 | control=true, rt1=true, rt2=true, reused=true | gate=eligible, reason=clear |
| PG-10.1 | PG-10.1-C02 | control=false, rt1=true, rt2=true, reused=true | gate=held, reason=control |
| PG-10.1 | PG-10.1-C03 | control=true, rt1=false, rt2=true, reused=true | gate=held, reason=RT-1 |
| PG-10.1 | PG-10.1-C04 | control=true, rt1=true, rt2=false, reused=true | gate=held, reason=RT-2 |
| PG-10.1 | PG-10.1-C05 | control=true, rt1=true, rt2=true, reused=false | gate=held, reason=EV-104 |
| PG-11.1 | PG-11.1-C01 | authorized=true, current=true, eligible=true, choice=approve | http=201, issued=true |
| PG-11.1 | PG-11.1-C02 | authorized=true, current=false, eligible=true, choice=approve | http=409, issued=false |
| PG-11.1 | PG-11.1-C03 | authorized=false, current=true, eligible=true, choice=approve | http=403, issued=false |
| PG-11.1 | PG-11.1-C04 | authorized=true, current=true, eligible=false, choice=approve | http=409, issued=false |
| PG-11.1 | PG-11.1-C05 | authorized=true, current=true, eligible=true, choice=reject | http=201, issued=false |
| PG-11.2 | PG-11.2-C01 | issuedEvidence=EV-104, currentEvidence=EV-104, site=A | exported=EV-104, scopeMatches=true |
| PG-11.2 | PG-11.2-C02 | issuedEvidence=EV-104, currentEvidence=EV-202, site=A | exported=EV-104, scopeMatches=true |
| PG-11.2 | PG-11.2-C03 | issuedEvidence=EV-104, currentEvidence=EV-202, site=B | exported=EV-104, scopeMatches=false |
| PG-11.2 | PG-11.2-C04 | issuedEvidence=EV-105, currentEvidence=EV-106, site=B | exported=EV-105, scopeMatches=false |
| PG-11.3 | PG-11.3-C01 | nowMs=99, expiresMs=100, revoked=false, control=true | usable=true, reason=clear |
| PG-11.3 | PG-11.3-C02 | nowMs=100, expiresMs=100, revoked=false, control=true | usable=false, reason=expired |
| PG-11.3 | PG-11.3-C03 | nowMs=101, expiresMs=100, revoked=false, control=true | usable=false, reason=expired |
| PG-11.3 | PG-11.3-C04 | nowMs=50, expiresMs=100, revoked=true, control=true | usable=false, reason=revoked |
| PG-11.3 | PG-11.3-C05 | nowMs=50, expiresMs=100, revoked=false, control=false | usable=false, reason=control |
| D08-F07 | D08-F07-C01 | committed=true, duplicate=false, priorSeq=3 | eventsAdded=1, lastSeq=4 |
| D08-F07 | D08-F07-C02 | committed=false, duplicate=false, priorSeq=3 | eventsAdded=0, lastSeq=3 |
| D08-F07 | D08-F07-C03 | committed=true, duplicate=true, priorSeq=3 | eventsAdded=0, lastSeq=3 |
| D08-F07 | D08-F07-C04 | committed=true, duplicate=false, priorSeq=0 | eventsAdded=1, lastSeq=1 |
| PG-13.1 | PG-13.1-C01 | authorized=true, grounded=true, modelAvailable=true | mode=explained, citations=1 |
| PG-13.1 | PG-13.1-C02 | authorized=true, grounded=false, modelAvailable=true | mode=abstain, citations=0 |
| PG-13.1 | PG-13.1-C03 | authorized=false, grounded=true, modelAvailable=true | mode=denied, citations=0 |
| PG-13.1 | PG-13.1-C04 | authorized=true, grounded=true, modelAvailable=false | mode=fallback, citations=1 |
| PG-13.2 | PG-13.2-C01 | cursorSeq=4, requestSeq=5, ackSeq=8 | status=unknown |
| PG-13.2 | PG-13.2-C02 | cursorSeq=5, requestSeq=5, ackSeq=8 | status=pending |
| PG-13.2 | PG-13.2-C03 | cursorSeq=7, requestSeq=5, ackSeq=8 | status=pending |
| PG-13.2 | PG-13.2-C04 | cursorSeq=8, requestSeq=5, ackSeq=8 | status=acknowledged |
| PG-13.2 | PG-13.2-C05 | cursorSeq=10, requestSeq=5, ackSeq=8 | status=acknowledged |
| PG-13.3 | PG-13.3-C01 | verb=bind, supported=true, requiredTests=2 | draft=true, mutations=0 |
| PG-13.3 | PG-13.3-C02 | verb=waive, supported=true, requiredTests=2 | draft=false, mutations=0 |
| PG-13.3 | PG-13.3-C03 | verb=bind, supported=true, requiredTests=1 | draft=false, mutations=0 |
| PG-13.3 | PG-13.3-C04 | verb=bind, supported=false, requiredTests=2 | draft=false, mutations=0 |
| PG-27 | PG-27-C01 | supported=true, timely=true, budget=true, policy=allow | result=virtual, sends=1 |
| PG-27 | PG-27-C02 | supported=false, timely=true, budget=true, policy=allow | result=invalid, sends=0 |
| PG-27 | PG-27-C03 | supported=true, timely=false, budget=true, policy=allow | result=late, sends=0 |
| PG-27 | PG-27-C04 | supported=true, timely=true, budget=false, policy=allow | result=disabled, sends=0 |
| PG-27 | PG-27-C05 | supported=true, timely=true, budget=true, policy=deny | result=denied, sends=0 |
| PG-28 | PG-28-C01 | licensed=true, expectedWidth=4, actualWidth=4, finite=true | load=true, proposal=true |
| PG-28 | PG-28-C02 | licensed=false, expectedWidth=4, actualWidth=4, finite=true | load=false, proposal=false |
| PG-28 | PG-28-C03 | licensed=true, expectedWidth=4, actualWidth=3, finite=true | load=false, proposal=false |
| PG-28 | PG-28-C04 | licensed=true, expectedWidth=4, actualWidth=4, finite=false | load=true, proposal=false |
| D09-F06 | D09-F06-C01 | source=live, budget=true, traceable=true | label=live, newCalls=1 |
| D09-F06 | D09-F06-C02 | source=replay, budget=true, traceable=true | label=replay, newCalls=0 |
| D09-F06 | D09-F06-C03 | source=live, budget=false, traceable=true | label=disabled, newCalls=0 |
| D09-F06 | D09-F06-C04 | source=live, budget=true, traceable=false | label=blocked, newCalls=0 |
| D09-F06 | D09-F06-C05 | source=replay, budget=false, traceable=true | label=replay, newCalls=0 |
| PG-17.1 | PG-17.1-C01 | complete=true, evidenceLinked=true, isolated=true | release=true, reason=clear |
| PG-17.1 | PG-17.1-C02 | complete=false, evidenceLinked=true, isolated=true | release=false, reason=incomplete |
| PG-17.1 | PG-17.1-C03 | complete=true, evidenceLinked=false, isolated=true | release=false, reason=trace |
| PG-17.1 | PG-17.1-C04 | complete=true, evidenceLinked=true, isolated=false | release=false, reason=isolation |
| PG-17.2 | PG-17.2-C01 | validSession=true, owner=true, reviewer=true, fresh=true | http=201, approvals=1 |
| PG-17.2 | PG-17.2-C02 | validSession=false, owner=true, reviewer=true, fresh=true | http=401, approvals=0 |
| PG-17.2 | PG-17.2-C03 | validSession=true, owner=false, reviewer=true, fresh=true | http=404, approvals=0 |
| PG-17.2 | PG-17.2-C04 | validSession=true, owner=true, reviewer=false, fresh=true | http=403, approvals=0 |
| PG-17.2 | PG-17.2-C05 | validSession=true, owner=true, reviewer=true, fresh=false | http=409, approvals=0 |
| PG-17.3 | PG-17.3-C01 | samples=30, billing=true, workerLeaks=0 | status=measured, costKnown=true |
| PG-17.3 | PG-17.3-C02 | samples=29, billing=true, workerLeaks=0 | status=insufficient, costKnown=true |
| PG-17.3 | PG-17.3-C03 | samples=30, billing=false, workerLeaks=0 | status=partial, costKnown=false |
| PG-17.3 | PG-17.3-C04 | samples=30, billing=true, workerLeaks=1 | status=failed, costKnown=true |
| PG-17.4 | PG-17.4-C01 | width=390, reachable=true, labels=true, focus=true | verdict=pass |
| PG-17.4 | PG-17.4-C02 | width=1280, reachable=true, labels=true, focus=true | verdict=pass |
| PG-17.4 | PG-17.4-C03 | width=390, reachable=false, labels=true, focus=true | verdict=fail |
| PG-17.4 | PG-17.4-C04 | width=1280, reachable=true, labels=false, focus=true | verdict=fail |
| PG-17.4 | PG-17.4-C05 | width=720, reachable=true, labels=true, focus=false | verdict=fail |
| PG-18.1 | PG-18.1-C01 | publicAccess=true, correctBuild=true, worker=true, scopedRead=true | ship=true, reason=clear |
| PG-18.1 | PG-18.1-C02 | publicAccess=false, correctBuild=true, worker=true, scopedRead=true | ship=false, reason=access |
| PG-18.1 | PG-18.1-C03 | publicAccess=true, correctBuild=false, worker=true, scopedRead=true | ship=false, reason=revision |
| PG-18.1 | PG-18.1-C04 | publicAccess=true, correctBuild=true, worker=false, scopedRead=true | ship=false, reason=asset |
| PG-18.1 | PG-18.1-C05 | publicAccess=true, correctBuild=true, worker=true, scopedRead=false | ship=false, reason=backend |
| PG-18.2 | PG-18.2-C01 | cleanStart=true, notices=true, privateDependency=false | publish=true, reason=clear |
| PG-18.2 | PG-18.2-C02 | cleanStart=false, notices=true, privateDependency=false | publish=false, reason=startup |
| PG-18.2 | PG-18.2-C03 | cleanStart=true, notices=false, privateDependency=false | publish=false, reason=licenses |
| PG-18.2 | PG-18.2-C04 | cleanStart=true, notices=true, privateDependency=true | publish=false, reason=private |
| PG-18.3 | PG-18.3-C01 | reachable=true, redacted=true, revisionMatches=true, distinctUse=true | decision=reviewable |
| PG-18.3 | PG-18.3-C02 | reachable=false, redacted=true, revisionMatches=true, distinctUse=true | decision=broken |
| PG-18.3 | PG-18.3-C03 | reachable=true, redacted=false, revisionMatches=true, distinctUse=true | decision=sensitive |
| PG-18.3 | PG-18.3-C04 | reachable=true, redacted=true, revisionMatches=false, distinctUse=true | decision=stale |
| PG-18.3 | PG-18.3-C05 | reachable=true, redacted=true, revisionMatches=true, distinctUse=false | decision=duplicate |
| PG-18.4 | PG-18.4-C01 | tags=1, words=500, seconds=179, disclosure=true, rights=true | ready=true, reason=clear |
| PG-18.4 | PG-18.4-C02 | tags=1, words=499, seconds=179, disclosure=true, rights=true | ready=false, reason=article |
| PG-18.4 | PG-18.4-C03 | tags=1, words=500, seconds=180, disclosure=true, rights=true | ready=false, reason=duration |
| PG-18.4 | PG-18.4-C04 | tags=2, words=500, seconds=179, disclosure=true, rights=true | ready=false, reason=category |
| PG-18.4 | PG-18.4-C05 | tags=1, words=500, seconds=179, disclosure=false, rights=true | ready=false, reason=disclosure |
| PG-18.4 | PG-18.4-C06 | tags=1, words=500, seconds=179, disclosure=true, rights=false | ready=false, reason=rights |
