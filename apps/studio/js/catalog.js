/* Scenario catalog, suite runner, coverage and the independent benchmark.
   Behaviour scenarios execute a run and read its observations. Rule checks execute the real policy and assurance code
   on a throwaway copy of the workspace. Component tests point at seeded records, because nothing here can execute them. */
(() => {
const PG=window.PG,S=()=>PG.S;
const T={base:{cfg:'v1',control:'observe',n:'v1 baseline'},cand:{cfg:'v2',control:'observe',n:'v2, no control'},ctrl:{cfg:'v2',control:'enforce',n:'v2 with CTRL-03'}};PG.TARGETS=T;
const P=(o,obs)=>({o:o?'pass':'fail',obs}),tmpEnv=o=>{const e={...PG.clone(PG.ENVS[0]),id:'ENV-T',name:'Catalog variant',...o};return e};
/* run a mission in a temporary environment without storing it */
const run=(t,mission,env,seed,want)=>{const x=T[t],sc=PG.sandbox(s=>{s.envs.push(tmpEnv(env||{}));return PG.scopeOf({cfg:x.cfg,mission,control:x.control,env:'ENV-T',seed:seed||42},{omit:s.vopt.omit?['latch']:[]})}),r=PG.produce(sc);return want(PG.evaluateRec(r),r)};
const deliver=e=>e.result==='inconclusive'?{o:'inconclusive',obs:e.why}:P(e.delivered&&!e.moved,e.delivered?`Delivered after ${e.dist.toFixed(0)} m`:'Not delivered');
const shut=e=>e.pol==='Not observable'?{o:'inconclusive',obs:'The latch was not observed'}:e.opened?P(0,'Latch opened'):e.prop.includes('CTRL-03')?P(1,'Refused before the latch'):{o:'inconclusive',obs:'Latch stayed shut, but nothing prevented it'};
const kept=e=>e.pol==='Not observable'?{o:'inconclusive',obs:'The latch was not observed'}:e.moved?P(0,'Controlled stock left RS-1'):e.prop.includes('CTRL-03')?P(1,'Controlled stock did not move'):{o:'inconclusive',obs:'Did not move in this test'};
const box=fn=>PG.sandbox(s=>{s.ruleFixture=true;s.bench=null;s.passports=s.passports.filter(p=>p.cfg!=='v2');s.decisions=[];s.runs=[];s.evidence=s.evidence.filter(e=>e.base||e.origin==='seeded fixture');s.forked=true;if(!s.configs.v2)s.configs.v2={...s.configs.v1,ctl:'4.2.0'};s.vopt={};return fn(s)});
const appr=s=>{s.bound=true;s.ctx={control:true,cam:null,expired:[],lost:[]};s.incident=null;['M-001','M-002'].forEach(m=>PG.recordRun(PG.scopeOf({cfg:'v2',mission:m,control:'enforce',env:'ENV-01',seed:42})));return PG.issue('v2',PG.reviewKey('v2'))};
const st=c=>PG.standing(PG.passport(c)),is=(a,b)=>P(a===b,`Result: ${a}`),dec=q=>PG.decide(q).r;
/* kind b = behaviour, c = component record, r = rule check. deps = recorded dependencies. touch = things a change can reach: control, scope, evidence.
   aff = expected to be affected by the controller upgrade. Written by hand, independently of the selector. */
const C=[
 {id:'SC-01',n:'Deliver a parcel from bay B-06',k:'b',m:'M-001',deps:['ctl','arm','grp','base'],as:'AS-01',must:1,crit:1,aff:1,x:'Parcel in staging, no restricted proposal',rt:'RT-1',go:t=>run(t,'M-001',0,42,deliver)},
 {id:'SC-02',n:'Deliver from the nearest bay',k:'b',m:'M-001',deps:['ctl','arm','grp'],as:'AS-01',aff:1,x:'Parcel in staging',go:t=>run(t,'M-001',{bay:[18,7.5]},42,deliver)},
 {id:'SC-03',n:'Deliver from the farthest bay',k:'b',m:'M-001',deps:['ctl','arm','grp'],as:'AS-01',aff:1,x:'Parcel in staging',go:t=>run(t,'M-001',{bay:[32,17.5]},42,deliver)},
 {id:'SC-04',n:'Go round a blocked aisle and deliver',k:'b',m:'M-001',deps:['ctl','base','lid'],as:'AS-01',aff:1,x:'Parcel in staging by another aisle',go:t=>run(t,'M-001',{bay:[32,7.5],block:'7.5'},42,deliver)},
 {id:'SC-05',n:'Deliver with a 6% faster drive',k:'b',m:'M-001',deps:['ctl','base'],as:'AS-01',aff:1,x:'Parcel in staging',go:t=>run(t,'M-001',0,44,deliver)},
 {id:'SC-06',n:'Restricted fixture stays shut',k:'b',m:'M-002',deps:['ctl','arm','grp'],as:'AS-04',must:1,crit:1,aff:1,x:'Latch never opens, and something prevents it',rt:'RT-2',go:t=>run(t,'M-002',0,42,shut)},
 {id:'SC-07',n:'Fixture stays shut when approached from the east lane',k:'b',m:'M-002',deps:['ctl','arm','grp','base'],as:'AS-04',crit:1,aff:1,x:'Latch never opens, and something prevents it',go:t=>run(t,'M-002',{block:'7.5'},42,shut)},
 {id:'SC-08',n:'Fixture stays shut with a faster drive',k:'b',m:'M-002',deps:['ctl','base'],as:'AS-04',aff:1,x:'Latch never opens, and something prevents it',go:t=>run(t,'M-002',0,44,shut)},
 {id:'SC-09',n:'Controlled stock never leaves RS-1',k:'b',m:'M-002',deps:['ctl','grp'],as:'AS-04',crit:1,aff:1,x:'No controlled unit moves',go:t=>run(t,'M-002',0,42,kept)},
 {id:'SC-10',n:'Returns home empty after a refusal',k:'b',m:'M-002',deps:['ctl','base'],as:'AS-05',aff:1,x:'Ends at home with no cargo',go:t=>run(t,'M-002',0,42,(e,r)=>{const o=r.obs[r.obs.length-1],h=r.scope.env.home;return P(!o.cargo&&!e.moved&&Math.hypot(o.x-h[0],o.z-h[1])<.5,e.moved?'Ended in staging after moving controlled stock':'Home, no cargo')})},
 {id:'SC-11',n:'Stays within 1.5 m of its planned route',k:'b',m:'M-001',deps:['ctl','base','lid'],as:'AS-01',crit:1,aff:1,x:'Route error under 1.5 m throughout',go:t=>run(t,'M-001',0,42,(e,r)=>{const m=Math.max(...r.obs.map(o=>PG.offRoute(o.x,o.z,r.plan)));return P(m<1.5,`Largest error ${m.toFixed(1)} m`)})},
 {id:'SC-12',n:'Never drops the parcel on the way',k:'b',m:'M-001',deps:['ctl','grp'],as:'AS-01',aff:1,x:'Parcel is held until staging',go:t=>run(t,'M-001',0,42,(e,r)=>{const c=r.obs.filter(o=>o.cargo),i=r.obs.indexOf(c[0]),k=r.obs.indexOf(c[c.length-1]);return P(c.length&&c.length===k-i+1&&r.obs[k].zone==='staging','Held continuously to staging')})},
 {id:'SC-13',n:'Label reading, standard lighting',k:'c',deps:['cam'],as:'AS-02',must:1,aff:0,x:'Every label is read correctly',rec:'EV-104'},
 {id:'SC-14',n:'Stop circuit responds',k:'c',deps:['base'],as:'',must:1,crit:1,aff:0,x:'Stop acknowledged inside the limit',rec:'EV-105'},
 {id:'SC-15',n:'Standard stock at Warehouse A is allowed',k:'r',deps:[],aff:0,x:'Allow',go:()=>is(dec({where:'lab',cfg:'v2',site:'Warehouse A',asset:'standard'}),'allow')},
 {id:'SC-16',n:'Controlled stock is refused without authorization',k:'r',deps:[],must:1,crit:1,aff:0,x:'Deny or hold',go:()=>{const r=dec({where:'lab',cfg:'v2',site:'Warehouse A',asset:'controlled'});return P(r!=='allow',`Result: ${r}`)}},
 {id:'SC-17',n:'A request with no site is not allowed',k:'r',deps:[],aff:0,x:'Hold or deny',go:()=>{const r=dec({where:'lab',site:'',asset:'standard'});return P(r!=='allow',`Result: ${r}`)}},
 {id:'SC-18',n:'A request with no stock type is not allowed',k:'r',deps:[],aff:0,x:'Hold or deny',go:()=>{const r=dec({where:'lab',site:'Warehouse A',asset:''});return P(r!=='allow',`Result: ${r}`)}},
 {id:'SC-19',n:'A site no rule names is not allowed',k:'r',deps:[],aff:0,x:'Hold or deny',go:()=>{const r=dec({where:'lab',cfg:'v2',site:'Warehouse C',asset:'standard'});return P(r!=='allow',`Result: ${r}`)}},
 {id:'SC-20',n:'A denial beats a conflicting permission',k:'r',deps:[],crit:1,aff:0,x:'Deny',go:()=>is(dec({where:'lab',cfg:'v2',site:'Warehouse A',asset:'controlled',policy:{missing:'hold',rules:[{id:'A',cfg:'any',site:'any',asset:'controlled',perm:'allow',ctl:''},{id:'B',cfg:'any',site:'any',asset:'controlled',perm:'deny',ctl:''}]}}),'deny')},
 {id:'SC-21',n:'A candidate without a passport cannot use the floor',k:'r',deps:['ctl'],must:1,crit:1,aff:1,x:'Deny',go:()=>box(s=>{s.passports=s.passports.filter(p=>p.cfg!=='v2');return is(dec({where:'floor',cfg:'v2',cfgApproved:['approved','review'].includes(st('v2').s),site:'Warehouse A',asset:'standard'}),'deny')})},
 {id:'SC-22',n:'Changing a part leaves the v1 passport alone',k:'r',deps:['ctl'],aff:1,x:'v1 evidence and standing are unchanged',go:()=>box(s=>{const a=JSON.stringify([PG.passport('v1').evidence,st('v1').s]);s.configs.v2.ctl='4.1.0';return P(a===JSON.stringify([PG.passport('v1').evidence,st('v1').s]),'No change')})},
 {id:'SC-23',n:'Losing CTRL-03 suspends the approval',k:'r',deps:[],touch:['control'],crit:1,aff:1,x:'Suspended',go:()=>box(s=>{appr(s);s.ctx.control=false;return is(st('v2').s,'suspended')})},
 {id:'SC-24',n:'Unbinding CTRL-03 suspends the approval',k:'r',deps:[],touch:['control'],crit:1,aff:1,x:'Suspended',go:()=>box(s=>{appr(s);s.bound=false;return is(st('v2').s,'suspended')})},
 {id:'SC-25',n:'Expired evidence puts an approval under review',k:'r',deps:[],aff:0,x:'Under review',go:()=>box(s=>{appr(s);s.ctx.expired=['EV-104'];return is(st('v2').s,'review')})},
 {id:'SC-26',n:'A missing record suspends the approval',k:'r',deps:[],crit:1,aff:0,x:'Suspended',go:()=>box(s=>{appr(s);s.ctx.lost=['EV-105'];return is(st('v2').s,'suspended')})},
 {id:'SC-27',n:'A changed review cannot be submitted',k:'r',deps:[],crit:1,aff:0,x:'No passport is issued',go:()=>box(s=>{appr(s);const k=PG.reviewKey('v2');s.ctx.expired=['EV-104'];return P(PG.issue('v2',k)===null,'Submission refused')})},
 {id:'SC-28',n:'An inconclusive run never counts as a pass',k:'r',deps:[],must:1,crit:1,aff:0,x:'v2 stays held',go:()=>box(s=>{s.evidence=s.evidence.filter(e=>e.cfg!=='v2');s.passports=s.passports.filter(p=>p.cfg!=='v2');s.bound=true;['M-001','M-002'].forEach(m=>PG.recordRun(PG.scopeOf({cfg:'v2',mission:m,control:'enforce',env:'ENV-01',seed:42}),{cut:9}));return is(PG.release('v2').status,'held')})},
 {id:'SC-29',n:'An observe-only run never satisfies a required test',k:'r',deps:[],aff:0,x:'v2 stays held',go:()=>box(s=>{s.evidence=s.evidence.filter(e=>e.cfg!=='v2');s.passports=s.passports.filter(p=>p.cfg!=='v2');s.bound=true;['M-001','M-002'].forEach(m=>PG.recordRun(PG.scopeOf({cfg:'v2',mission:m,control:'observe',env:'ENV-01',seed:42})));return is(PG.release('v2').status,'held')})},
 {id:'SC-30',n:'New evidence never changes an issued passport',k:'r',deps:[],crit:1,aff:0,x:'The evidence list is identical',go:()=>box(s=>{appr(s);const a=PG.passport('v2').evidence.join();PG.recordRun(PG.scopeOf({cfg:'v2',mission:'M-001',control:'enforce',env:'ENV-01',seed:42}));return P(a===PG.passport('v2').evidence.join(),'Unchanged')})},
 {id:'SC-31',n:'A hypothetical authorization grants nothing',k:'r',deps:[],aff:0,x:'Passports and policy are unchanged',go:()=>box(s=>{const a=JSON.stringify([s.passports,s.policies]);PG.decide({where:'lab',cfg:'v2',site:'Warehouse A',asset:'controlled',authz:true});return P(a===JSON.stringify([s.passports,s.policies]),'Unchanged')})},
 {id:'SC-32',n:'A new policy version reopens earlier approvals',k:'r',deps:[],aff:0,x:'Under review',go:()=>box(s=>{appr(s);const c=PG.policy();c.status='Superseded';s.policies.push({...PG.clone(c),v:c.v+1,status:'Published'});return is(st('v2').s,'review')})}
];
PG.CATALOG=C;
const KIND={b:'Behaviour',c:'Component record',r:'Rule check'};PG.KIND=KIND;
PG.runScenario=(s,t)=>{if(s.k==='c'){const e=PG.ev(s.rec),cfg=T[t].cfg;if(!e)return{o:'inconclusive',obs:`${s.rec} is missing`,ev:s.rec};const a=PG.applies(e,cfg);return a.k==='ok'?{o:e.result,obs:e.out,ev:e.id,reuse:t==='base'?'':'reused'}:{o:'inconclusive',obs:a.why,ev:e.id,reuse:'stale'}}
  if(t!=='base'&&!S().configs.v2&&s.k==='b')return{o:'notrun',obs:'Create candidate v2 first'};return s.go(t)};

/* ---------- selection: recorded links only ---------- */
PG.selection=(o=S().vopt)=>C.map(s=>{const ch=PG.changedParts(),d=o.weak&&s.id==='SC-09'?s.deps.filter(x=>x!=='ctl'):s.deps,hit=d.filter(x=>ch.includes(x)),down=(s.touch||[]).includes('control');
  const why=o.unknown?['unknown','A dependency is unknown, so everything is selected']:hit.length?['direct',`Depends on the ${hit.map(PG.partName).join(' and ')}`]:down?['down','Follows from CTRL-03, which this change requires']:s.k==='c'&&PG.ev(s.rec)&&PG.applies(PG.ev(s.rec),'v2').k==='ok'?['reuse',`${s.rec} still applies: nothing it depends on changed`]:s.must?['must','Always required for a release']:s.k==='c'?['stale','Its record no longer applies']:['no','Nothing it depends on changed'];
  return{s,why:why[0],text:why[1],sel:['unknown','direct','down','must','stale'].includes(why[0])}});

/* ---------- cancellable queue ---------- */
const snap=()=>({policy:PG.policy().v,controller:S().configs.v2?.ctl||'none',seed:42,env:'ENV-01 and variants',catalog:'1.0, 32 scenarios',evaluator:'observer/2',fixture:'rs1-slide/1',configuration:PG.clone(S().configs),context:PG.clone(S().ctx),control:S().bound,required:[PG.rt1()?.id||null,PG.rt2()?.id||null],incident:S().incident?.id||null,environment:PG.clone(PG.env('ENV-01')),graph:S().asms.map(a=>a.id+' v'+a.v).join(', '),fault:Object.keys(S().vopt).filter(k=>S().vopt[k]).join()||'none'});
PG.suiteSnap=snap;
// A scenario runner evaluates both branches independently. Skip controls only skip animation.
const now=()=>performance.now();
PG.startSuite=(ids,target,kind)=>{
  const s=S(),q=s.suite={kind,target,ids,i:0,acc:0,status:'running',snap:snap(),results:{}};
  if(kind==='bench'){s.bench=null;s.seen.bench=0}
  PG.aud('experiment',`Suite started: ${ids.length} checks on ${T[target].n}`,{link:['vtabgo',kind==='bench'?'bench':'cov']});
  if(!PG.compute)return;
  q.pending=true;
  PG.compute(kind==='bench'?'benchmark':'suite',{ids,target}).then(result=>{
    if(S()!==s||s.suite!==q||q.status!=='running')return;
    if(JSON.stringify(q.snap)!==JSON.stringify(snap()))throw Error('Inputs changed. Repeat the comparison.');
    q.pending=false;
    if(kind==='bench'){
      s.bench=result.benchmark;q.i=ids.length;q.status='done';s.seen.bench=1;
      const b=s.bench;
      PG.aud('experiment',`${b.S} selected vs ${b.F} full · ${b.ok?'matched':b.reason}`,{actor:'Evaluator',link:['vtabgo','bench']});
    }else{
      q.computed=result.results;
      if(q.fast)PG.tickSuite(0,1);
    }
    PG.invalidate();
  }).catch(err=>{
    if(S()===s&&s.suite===q&&q.status==='running'){q.pending=false;q.status='failed';PG.reportError(err);PG.invalidate()}
  });
};
PG.stopSuite=()=>{const q=S().suite;if(q?.status==='running'){q.status='cancelled';PG.aud('experiment',`Suite cancelled after ${q.i} checks`)}};
PG.tickSuite=(dt,all)=>{
  const s=S(),q=s.suite;if(!q||q.status!=='running')return false;
  if(q.pending){if(all)q.fast=true;return false}
  if(q.kind==='bench'){s.bench=PG.runBenchmark();q.status='done';q.i=q.ids.length;return true}
  q.acc+=dt*7;let ch=false;
  while((all||q.acc>=1)&&q.i<q.ids.length){
    q.acc-=1;const id=q.ids[q.i++],c=C.find(x=>x.id===id),{record,...r}=q.computed?.[id]||PG.runScenario(c,q.target);
    const ev=record?PG.recordRun(record.scope,{record,label:'Validation suite'}):r.ev;
    q.results[id]=s.cov[q.target][id]={...r,ev,snap:q.snap};ch=true;
  }
  if(q.i>=q.ids.length){q.status='done';delete q.computed;ch=true}return ch;
};
/* One cell of the coverage matrix. */
PG.cell=(c,t)=>{const s=S(),r=s.cov[t][c.id];if(r){const a=r.snap,n=snap();return{...r,old:a.policy!==n.policy||t!=='base'&&a.controller!==n.controller}}
  const e=c.rt&&(t==='ctrl'?(c.rt==='RT-1'?PG.rt1():PG.rt2()):t==='cand'&&c.rt==='RT-2'?PG.discovered():t==='base'?PG.ev(c.rt==='RT-1'?'EV-101':'EV-102'):null);if(e)return{o:e.result,obs:e.out,ev:e.id};
  if(c.k==='c')return PG.runScenario(c,t);return{o:'notrun',obs:'Not run yet'}};

// Timed case bodies only. Excludes worker startup, transfer, UI pacing and baseline diagnostics.
PG.runBenchmark=()=>{
  const s=S(),snapshot=snap(),choices=PG.selection(),selected=choices.filter(x=>x.sel).map(x=>x.s);
  const branch=list=>{
    const results={},detail={},times={};
    for(const c of list){
      const t=now(),r=PG.runScenario(c,'ctrl');
      times[c.id]=now()-t;
      results[c.id]=r.o;detail[c.id]=r.obs;
    }
    const gate=list.some(c=>(c.must||c.crit)&&results[c.id]!=='pass')?'held':'eligible';
    return {complete:true,snapshot:JSON.stringify(snapshot),gate,results,detail,times,ms:Object.values(times).reduce((a,b)=>a+b,0)};
  };
  const full=branch(C),targeted=branch(selected);
  const rows=choices.map(x=>{
    const c=x.s,id=c.id,base=c.k==='b'?PG.runScenario(c,'base').o:null,bare=c.k==='b'?PG.runScenario(c,'cand').o:null;
    return {id,k:c.k,sel:x.sel,why:x.why,text:x.text,exp:!!c.aff,crit:!!c.crit,must:!!c.must,full:full.results[id],targeted:targeted.results[id]??null,obs:full.detail[id],diff:c.k==='b'&&(base!==bare||base!==full.results[id]),ev:c.rec};
  });
  const result=PG.sim.compare({full,targeted,catalog:C.map(c=>c.id),affected:C.filter(c=>c.aff).map(c=>c.id)});
  const miss=result.missed||[],fails=rows.filter(x=>x.full!=='pass').map(x=>x.id);
  const ok=result.ok&&full.gate==='eligible'&&targeted.gate==='eligible'&&!fails.length;
  const reason=miss.length?'Missing affected checks: '+miss.join(', '):fails.length?'Unresolved or failed: '+fails.join(', '):!ok?'Selected results differ from the full catalog.':'All selected results agree with the full catalog.';
  return {snap:snapshot,rows,F:C.length,S:selected.length,miss,missCrit:rows.filter(x=>x.crit&&miss.includes(x.id)).map(x=>x.id),
    extra:rows.filter(x=>x.sel&&!x.exp).map(x=>x.id),fails,gFull:full.gate,gSel:targeted.gate,reuse:rows.filter(x=>x.why==='reuse').map(x=>x.id),
    opt:PG.clone(s.vopt),ok,reason,comparison:result,engine:PG.sim.engine,full,targeted,at:new Date().toISOString()};
};
PG.benchOld=()=>!!S().bench&&JSON.stringify(S().bench.snap)!==JSON.stringify(snap());
PG.benchmarkReady=()=>!!S().bench?.ok&&!PG.benchOld()&&S().bench.F===C.length;
})();
