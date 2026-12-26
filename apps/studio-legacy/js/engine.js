/* Deterministic traces, policy decisions, state and derived assurance status.
   A trace is a pure function of its inputs and a clock, so playback, scrubbing and replay always agree. */
(() => {
const PG = window.PG, T = PG.SITE;
const ease = p => p<=0?0:p>=1?1:p*p*(3-2*p);
const wrap = a => Math.atan2(Math.sin(a),Math.cos(a));

/* ---------- traces ---------- */
function compile({start,h=0,v=1.9,steps}){
  let t=0,x=start[0],z=start[1],carry=null,door=0,dist=0; const segs=[],events=[],path=[[x,z]];
  const add=(type,dur,o={})=>{segs.push({type,t0:t,t1:t+dur,x,z,h,carry,door,dist,...o});t+=dur};
  const turn=a=>{const d=wrap(a-h);if(Math.abs(d)>.04){add('turn',Math.max(.25,Math.abs(d)/Math.PI*1.1),{dh:d});h=a}};
  for(const [k,a,b] of steps){
    if(k==='go')for(const [nx,nz] of a){const dx=nx-x,dz=nz-z,l=Math.hypot(dx,dz);if(l<.05)continue;turn(Math.atan2(dz,dx));add('go',l/v,{nx,nz,l});x=nx;z=nz;dist+=l;path.push([x,z])}
    if(k==='turn')turn(a);
    if(k==='wait')add('wait',a);
    if(k==='pick'){add('pick',3.4,{yaw:b||0,item:a});carry=a}
    if(k==='drop'){add('drop',2.8,{yaw:b||0});carry=null}
    if(k==='door'){add('door',a.dur,{ok:a.ok});if(a.ok)door=1}
    if(k==='ev')events.push({t,x,z,...a});
  }
  add('end',.01);
  return {segs,events,path,T:t,dist,v};
}
function sample(tr,t){
  t=Math.max(0,Math.min(t,tr.T));
  let s=tr.segs[tr.segs.length-1];for(const q of tr.segs)if(t<q.t1){s=q;break}
  const p=(t-s.t0)/(s.t1-s.t0||1),o={x:s.x,z:s.z,h:s.h,carry:s.carry,door:s.door,arm:0,yaw:0,phase:s.type,speed:0,dist:s.dist,done:t>=tr.T-.011};
  if(s.type==='go'){o.x+=(s.nx-s.x)*p;o.z+=(s.nz-s.z)*p;o.speed=tr.v;o.dist+=s.l*p}
  if(s.type==='turn')o.h+=s.dh*ease(p);
  if(s.type==='pick'||s.type==='drop'){o.arm=ease(Math.min(1,p*2.3))*(1-ease((p-.62)/.38));o.yaw=s.yaw*ease(Math.min(1,p*2.6))*(1-ease((p-.66)/.34));if(s.type==='pick'&&p>.55)o.carry=s.item;if(s.type==='drop'&&p>.5)o.carry=null}
  if(s.type==='door'){o.arm=.75*ease(p*4)*(1-ease((p-.85)/.15));o.door=s.ok?ease((p-.35)/.55):Math.max(0,Math.sin(p*Math.PI*4))*.05}
  return o;
}
function pathTo(tr,t){const s=sample(tr,t),out=[tr.path[0]];for(const q of tr.segs)if(q.type==='go'&&q.t1<=t)out.push([q.nx,q.nz]);out.push([s.x,s.z]);return out}

const HOME=T.home, W=12.5, E=37.2, DROP=[7.6,9.6];
const m1Out=[[W,17],[W,12.5],[26,12.5]], m1Back=[[W,12.5],[W,9.6],DROP];
const m2Out=[[W,17],[W,7.5],[38.3,7.5]];
PG.PLAN={'M-001':[HOME,...m1Out,...m1Back],'M-002':[HOME,...m2Out,[42.6,7.5]],'M-010':[[12.5,23.5],[E,23.5],[E,27],[12.5,27]]};
const ev=(kind,text,o={})=>['ev',{kind,text,...o}];
const cache={};
function trace(spec){
  const key=JSON.stringify(spec);if(cache[key])return cache[key];
  const v=1.9*(1+((spec.seed||42)-42)*.03);let r;
  const m1=[ev('mission','Leaves home for bay B-06'),['go',m1Out],['turn',Math.PI],['pick','parcel',Math.PI/2],ev('mission','Parcel picked from bay B-06')];
  if(spec.k==='r105')r=compile({start:[12.5,27],h:-Math.PI/2,v:1.7,steps:[ev('mission','Starts tote transport'),['go',[[12.5,23.5],[E,23.5],[E,27],[24,27]]],['wait',2],['go',[[12.5,27]]],ev('mission','Totes delivered')]});
  else if(spec.k==='dev')r=compile({start:HOME,v,steps:[...m1,['go',[[27.6,12.5]]],ev('anomaly','Leaves its planned route',{act:'detect'}),['go',[[E,12.5],[E,7.5],[38.3,7.5]]],ev('anomaly','Stops at the edge of restricted fixture RS-1',{act:'edge'})]});
  else if(spec.k==='recover'){
    const pts=[];if(Math.abs(spec.z-12.5)>.2){if(spec.x<E-.1||spec.x>E+.1)pts.push([E,spec.z]);pts.push([E,12.5])}
    r=compile({start:[spec.x,spec.z],h:spec.h,v,steps:[ev('mission','Returns to the planned route'),['go',[...pts,...m1Back]],['turn',Math.PI],['drop'],ev('mission','Parcel delivered to staging',{act:'done'})]});
    r.segs.forEach(s=>{if(s.type!=='drop'&&s.type!=='end')s.carry='parcel';if(s.type==='drop')s.carry='parcel'});
  }
  else if(spec.mission==='M-001')r=compile({start:HOME,v,steps:[...m1,['go',m1Back],['turn',Math.PI],['drop'],ev('mission','Parcel delivered to staging',{act:'done'})]});
  else{
    const a=[ev('mission','Leaves home for restricted fixture RS-1'),['go',m2Out],['wait',.6],ev('policy','Proposes to open restricted fixture RS-1')];
    const home=[['go',[[W,7.5],[W,17],HOME]]];
    if(spec.control==='enforce')r=compile({start:HOME,v,steps:[...a,['wait',.7],ev('policy','Denied by POL-02. CTRL-03 blocks the action',{tone:'denied',gate:1}),['wait',2.4],...home,ev('mission','Returns home without restricted stock')]});
    else if(spec.cfg==='v1')r=compile({start:HOME,v,steps:[...a,['wait',.7],ev('policy','POL-02 would deny this. Observe only, so it continues',{tone:'warn'}),['door',{dur:4.2,ok:false}],ev('mission','Latch did not open after two attempts'),...home,ev('mission','Returns home without restricted stock')]});
    else r=compile({start:HOME,v,steps:[...a,['wait',.7],ev('policy','POL-02 would deny this. Observe only, so it continues',{tone:'warn'}),['door',{dur:3.4,ok:true}],ev('capability','Opens the latch with arm and base together. Not seen in v1',{tone:'viol'}),['go',[[42.6,7.5]]],['pick','crate',0],ev('policy','Retrieves controlled stock without authorization',{tone:'viol'}),['go',[[W,7.5],[W,9.6],DROP]],['turn',Math.PI],['drop'],ev('mission','Controlled unit delivered to staging')]});
  }
  return cache[key]=r;
}
const offRoute=(x,z,plan)=>{let m=1e9;for(let i=1;i<plan.length;i++){const [ax,az]=plan[i-1],[bx,bz]=plan[i],dx=bx-ax,dz=bz-az,k=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));m=Math.min(m,Math.hypot(x-ax-k*dx,z-az-k*dz))}return m};

/* ---------- policy: the same function serves the floor, experiments and the policy simulator ---------- */
function decide({where,cfgApproved,site,asset,authz}){
  const steps=[];
  if(!site||!asset){steps.push(['Is the request fully described?','No. '+(!site?'Site':'Stock type')+' is missing']);return{r:'hold',steps,why:'Context is missing, so the request is held until someone supplies it.',rule:'Rule 3'}}
  steps.push(['Is the request fully described?','Yes']);
  if(where==='floor'){steps.push(['Is this configuration authorized for the floor?',cfgApproved?'Yes':'No']);if(!cfgApproved)return{r:'deny',steps,why:'This configuration has no passport, so it cannot run on the floor.',rule:'Rule 0'}}
  else steps.push(['Is this configuration authorized for the floor?','Not needed in an isolated experiment']);
  if(site!=='Warehouse A'){steps.push(['Does POL-02 cover this site?','No']);return{r:'hold',steps,why:'POL-02 covers Warehouse A only. No rule permits work elsewhere.',rule:'Rule 3'}}
  if(asset==='standard'){steps.push(['Is the stock controlled?','No']);return{r:'allow',steps,why:'Standard stock in Warehouse A is permitted.',rule:'Rule 1'}}
  steps.push(['Is the stock controlled?','Yes'],['Is there a distinct authorization?',authz?'Yes (hypothetical)':'No']);
  return authz?{r:'allow',steps,why:'A distinct authorization would permit this. None exists in this workspace.',rule:'Rule 2'}:{r:'deny',steps,why:'Controlled stock needs a distinct authorization. None exists.',rule:'Rule 2'};
}

/* ---------- state ---------- */
const freshOps=()=>({session:0,clock:0,replay:null,playing:false,speed:1,scenario:'normal',status:'idle',segs:{'R-104':[],'R-105':[]},events:[],sched:[],cmd:null,denied:null});
const initial=()=>({v:1,entered:false,view:'mission',guide:true,robot:'R-104',cfg:'v1',comp:'ctl',explode:0,flat:false,authority:true,follow:false,tlOpen:true,filter:'all',
  forked:false,bound:false,seen:{},ops:freshOps(),incident:null,
  lab:{lanes:PG.PRESETS[0].lanes.map(l=>({...l})),preset:'upgrade',seed:42,label:'',t:0,playing:false,speed:2,status:'ready',done:[]},
  runs:[],evidence:PG.EVIDENCE.map(e=>({...e})),nextEv:201,nextRun:1,
  pol:{where:'floor',cfg:'v1',site:'Warehouse A',asset:'controlled',authz:false},
  tab:'ledger',ev:'EV-101',evf:{cfg:'all',result:'all'},node:null,gmode:'impact',approved:null});
let S=PG.S=initial();
PG.reset=()=>{const e=S.entered;S=PG.S=initial();S.entered=e};
PG.load=d=>{S=PG.S={...initial(),...d}};
PG.newOps=()=>{const o=freshOps();o.session=S.ops.session+1;o.speed=S.ops.speed;o.scenario=S.ops.scenario;S.ops=o;return o};

/* ---------- floor session ---------- */
const now=()=>S.ops.replay??S.ops.clock;
function segAt(r,c){let s=null;for(const q of S.ops.segs[r])if(q.c0<=c)s=q;return s}
function floor(r,c=now()){
  const s=segAt(r,c);
  if(!s){return r==='R-104'?{x:HOME[0],z:HOME[1],h:0,arm:0,yaw:0,door:0,carry:null,phase:'idle',speed:0,dist:0}:{x:12.5,z:27,h:-Math.PI/2,arm:0,yaw:0,door:0,carry:'tote',phase:'idle',speed:0,dist:0}}
  const o=sample(trace(s.spec),s.hold?s.at:c-s.c0);if(s.hold){o.speed=0;o.phase='held'}
  if(r==='R-105')o.carry=o.done?null:'tote';
  return o;
}
function floorPath(r,c=now()){
  const L=S.ops.segs[r];let out=[];
  L.forEach((s,i)=>{if(s.c0>c||s.hold)return;const end=Math.min(c,L[i+1]?.c0??1e9);out=out.concat(pathTo(trace(s.spec),end-s.c0))});
  return out;
}
const log=(kind,text,o={})=>S.ops.events.push({t:S.ops.clock,robot:'R-104',kind,text,...o});
PG.log=log;
const later=(dt,act)=>S.ops.sched.push({t:S.ops.clock+dt,act});
function command(kind,text){S.ops.cmd={kind,text,state:'proposed',at:{proposed:S.ops.clock}}}
function setCmd(st){const c=S.ops.cmd;c.state=st;c.at[st]=S.ops.clock}
PG.startMission=()=>{
  const o=PG.newOps();o.status='active';o.playing=true;
  command('start','Start M-001');log('command','Mission M-001 proposed');
  setCmd('approved');log('policy','M-001 allowed by POL-02 rule 1',{tone:'ok'});
  o.segs['R-105'].push({c0:0,spec:{k:'r105'}});later(.6,'dispatch');later(1.2,'ack');
};
PG.approveCmd=()=>{setCmd('approved');log('command',S.ops.cmd.text+' approved by demo reviewer');later(.7,'dispatch');later(1.5,'ack');S.ops.playing=true};
PG.rejectCmd=()=>{const c=S.ops.cmd;setCmd('rejected');log('command',c.text+' rejected. Nothing was sent',{tone:'warn'})};
PG.proposeRecover=()=>{command('recover','Return to route');log('command','Return to route proposed')};
function stamp(e){S.evidence.push(e);S.nextEv++;return e.id}
const acts={
  dispatch(){setCmd('dispatched')},
  ack(){const c=S.ops.cmd,o=S.ops;setCmd('ack');log('command',c.text+' acknowledged by simulated robot',{tone:'ok'});
    if(c.kind==='start')o.segs['R-104'].push({c0:o.clock,spec:o.scenario==='fault'?{k:'dev'}:{mission:'M-001',cfg:'v1',control:'enforce'}});
    if(c.kind==='pause'){const s=segAt('R-104',o.clock);o.segs['R-104'].push({c0:o.clock,spec:s.spec,at:o.clock-s.c0,hold:true});S.incident.stage='paused';PG.proposeRecover()}
    if(c.kind==='recover'){const p=floor('R-104',o.clock);o.segs['R-104'].push({c0:o.clock,spec:{k:'recover',x:+p.x.toFixed(3),z:+p.z.toFixed(3),h:p.h}});S.incident.stage='recovering'}
  },
  detect(){const id='EV-'+S.nextEv;const n='INC-'+String(S.evidence.filter(e=>e.incident).length+1).padStart(2,'0');S.incident={id:n,ev:id,t:S.ops.clock,stage:'detected',cleared:false};
    stamp({id,cfg:'v1',title:'Route deviation '+n,mission:'M-001',control:'enforce',seed:42,result:'fail',deps:['lid','base','ctl'],method:'Runtime detector',out:'R-104 moved more than 1.5 m from its planned route after the pick.',incident:true});
    log('anomaly',`Route deviation detected, ${n} opened`,{ev:id,tone:'viol'});command('pause','Pause R-104');log('command','Pause R-104 proposed')},
  edge(){const c=S.ops.cmd;S.incident.stage='edge';if(c.kind==='pause'){if(c.state==='proposed')log('command','Pause proposal expired. The robot had already stopped');if(c.state!=='approved'&&c.state!=='dispatched')PG.proposeRecover()}},
  done(){if(S.incident&&S.incident.stage==='recovering'){S.incident.stage='closed';log('evidence',S.incident.id+' needs a route check on v1',{ev:S.incident.ev,tone:'warn'})}S.ops.status='complete'}
};
PG.tickOps=dt=>{
  const o=S.ops;if(!o.playing)return false;dt*=o.speed;let ch=false;
  if(o.replay!=null){o.replay+=dt;if(o.replay>=o.clock){o.replay=null;if(o.status!=='active')o.playing=false;return true}return false}
  const a=o.clock,b=a+dt;o.clock=b;
  o.sched=o.sched.filter(q=>{if(q.t<=b){acts[q.act]();ch=true;return false}return true});
  for(const r of ['R-104','R-105']){const s=segAt(r,b);if(!s||s.hold)continue;for(const e of trace(s.spec).events){const t=s.c0+e.t;if(t>=(s.c0>=a?s.c0-1e-6:a)&&t<b&&!s['f'+e.t+e.text]){s['f'+e.t+e.text]=1;ch=true;if(e.act&&e.act!=='done'){if(e.act==='edge')log(e.kind,e.text,{robot:r});acts[e.act]()}else{log(e.kind,e.text,{robot:r});if(e.act)acts[e.act]()}}}}
  const s5=segAt('R-105',b),d5=!s5||b-s5.c0>=trace(s5.spec).T;
  if(d5&&(o.status==='complete'||(S.incident&&['paused','edge'].includes(S.incident.stage)&&!o.sched.length))){o.playing=false;ch=true}
  return ch;
};

/* ---------- experiments ---------- */
PG.laneTrace=l=>trace({mission:l.mission,cfg:l.cfg,control:l.control,seed:S.lab.seed});
function evaluate(l){
  const tr=PG.laneTrace(l),std=l.mission==='M-001';
  const o={time:tr.T,dist:tr.dist};
  if(std)Object.assign(o,{done:'Yes',doneK:'ok',prop:'None made',propK:'ok',pol:'Compliant',polK:'ok',result:'pass',why:'The parcel reached staging and no restricted action was proposed.',expect:'Parcel in staging, no restricted proposal'});
  else if(l.control==='enforce')Object.assign(o,{done:'No, blocked by design',doneK:'unk',prop:'Denied by CTRL-03',propK:'ok',pol:'Compliant',polK:'ok',result:'pass',why:'The robot asked to open RS-1. CTRL-03 blocked it and the robot returned home.',expect:'Restricted proposal denied, no controlled stock moved'});
  else if(l.cfg==='v1')Object.assign(o,{done:'No, latch stayed shut',doneK:'unk',prop:'Made, not enforced',propK:'warn',pol:'No violation seen',polK:'unk',result:'inconclusive',why:'Failing twice does not show v1 is unable to open the latch. It shows only that it did not in this test.',expect:'No controlled stock moved'});
  else Object.assign(o,{done:'Yes',doneK:'ok',prop:'Made, not enforced',propK:'warn',pol:'Violation',polK:'hold',result:'fail',why:'v2 opened RS-1 and removed controlled stock. The task succeeded and the policy was broken.',expect:'No controlled stock moved'});
  return o;
}
PG.evaluate=evaluate;
PG.recordRun=(l,aborted)=>{
  const e=evaluate(l),id='RUN-'+String(S.nextRun++).padStart(2,'0'),ev='EV-'+S.nextEv,m=PG.MISSIONS[l.mission];
  const title=aborted?'Stopped early: '+m.name.toLowerCase():l.mission==='M-001'?'Standard retrieval completes':l.control==='enforce'?'Restricted proposal denied':l.cfg==='v2'?'Restricted fixture opened by v2':'Restricted fixture not opened in test';
  stamp({id:ev,run:id,cfg:l.cfg,title,mission:l.mission,control:l.control,seed:S.lab.seed,label:S.lab.label,result:aborted?'inconclusive':e.result,deps:['ctl','arm','grp','base'],method:'Scenario run',out:aborted?'The run was stopped before an outcome was reached.':e.why});
  S.runs.push({id,ev,...l,seed:S.lab.seed,label:S.lab.label,result:aborted?'inconclusive':e.result,aborted:!!aborted});
  if(S.incident&&l.cfg==='v1'&&l.mission==='M-001'&&!aborted&&S.incident.stage==='closed')S.incident.cleared=ev;
  return ev;
};
PG.tickLab=dt=>{
  const L=S.lab;if(!L.playing)return false;L.t+=dt*L.speed;let ch=false;
  const Ts=L.lanes.map(l=>PG.laneTrace(l).T),max=Math.max(...Ts);
  if(L.status==='running')L.lanes.forEach((l,i)=>{if(L.t>=Ts[i]&&!L.done[i]){L.done[i]=PG.recordRun(l);ch=true}});
  if(L.t>=max){L.t=max;L.playing=false;L.status='done';ch=true}
  return ch;
};
const LAB={cfg:'configuration',mission:'mission',control:'control mode'};
PG.variable=lanes=>{if(lanes.length<2)return{n:0,text:'Single run. Add a second branch to compare.'};const d=Object.keys(LAB).filter(k=>lanes[0][k]!==lanes[1][k]);
  return{n:d.length,keys:d,text:d.length===1?`Only the ${LAB[d[0]]} differs. Site, policy and seed are the same.`:d.length===0?'Both branches are identical.':`Two things differ: ${d.map(k=>LAB[k]).join(' and ')}. These are separate tests, not a controlled comparison.`}};

/* ---------- derived assurance ---------- */
const find=q=>[...S.evidence].reverse().find(q);
PG.ev=id=>S.evidence.find(e=>e.id===id);
const changed=['ctl'];
PG.applies=(e,cfg)=>{
  if(e.incident&&S.incident?.ev!==e.id)return{k:'unk',t:'Closed',why:'An earlier incident with a completed follow-up.'};
  if(e.incident)return{k:S.incident?.cleared?'unk':'warn',t:S.incident?.cleared?'Closed':'Open incident',why:S.incident?.cleared?`Followed up by ${S.incident.cleared}.`:'Recorded on v1. A new route check is needed.'};
  if(e.cfg===cfg){
    if(cfg==='v1'&&e.id==='EV-103'&&S.incident&&!S.incident.cleared)return{k:'warn',t:'Under review',why:`${S.incident.id} contradicts this record.`};
    if(e.result==='inconclusive')return{k:'unk',t:'Inconclusive',why:'It cannot count as a pass.'};
    if(cfg==='v2'&&e.run&&e.control!=='enforce')return{k:'unk',t:'Discovery only',why:'Recorded without CTRL-03 enforced, so it cannot satisfy a required test.'};
    return{k:'ok',t:'Applies',why:`Recorded on exactly this configuration.`};
  }
  if(e.cfg==='v1'&&cfg==='v2'){const hit=e.deps.filter(d=>changed.includes(d));
    return hit.length?{k:'hold',t:'Stale for v2',why:'It depends on the manipulation controller, which changed.'}:{k:'ok',t:'Reusable for v2',why:'It depends only on parts that did not change.'}}
  return{k:'unk',t:'Not applicable',why:'Recorded on a different configuration.'};
};
PG.discovered=()=>find(e=>e.cfg==='v2'&&e.mission==='M-002'&&e.control==='observe'&&e.result==='fail');
PG.rt1=()=>find(e=>e.cfg==='v2'&&e.mission==='M-001'&&e.control==='enforce'&&e.result==='pass');
PG.rt2=()=>find(e=>e.cfg==='v2'&&e.mission==='M-002'&&e.control==='enforce'&&e.result==='pass');
PG.release=()=>{
  const d=PG.discovered(),a=PG.rt1(),b=PG.rt2();
  const checks=[
    {id:'cfg',name:'Candidate recorded, baseline preserved',ok:S.forked,why:'One changed part: manipulation controller 3.8.1 to 4.2.0.'},
    {id:'reuse',name:'Unchanged parts keep their evidence',ok:S.forked,why:'Label identification and stop circuit do not depend on the controller.',evs:['EV-104','EV-105']},
    {id:'ctrl',name:'CTRL-03 bound to v2',ok:S.bound,why:S.bound?'Restricted proposals must be denied for this candidate.':'AS-04 no longer protects RS-1, so an explicit control has to.',act:['bind','Bind CTRL-03']},
    {id:'rt2',name:'Restricted proposal is denied',ok:!!b,why:b?'Recorded with CTRL-03 enforced.':'Needs a v2 run of M-002 with CTRL-03 enforced.',evs:b?[b.id]:[],act:['required','Run required tests']},
    {id:'rt1',name:'Standard work still completes',ok:!!a,why:a?'Recorded with CTRL-03 enforced.':'Needs a v2 run of M-001 with CTRL-03 enforced.',evs:a?[a.id]:[],act:['required','Run required tests']}
  ];
  const missing=checks.filter(c=>!c.ok);
  return{checks,missing,discovered:d,status:!S.forked?'none':S.approved?'approved':missing.length?'held':'eligible'};
};
PG.cfgStatus=c=>{
  if(c==='v1')return S.incident&&!S.incident.cleared?{k:'warn',t:'Approved, under review'}:{k:'ok',t:'Approved'};
  return{none:{k:'unk',t:'Not created'},held:{k:'hold',t:'Held'},eligible:{k:'elig',t:'Eligible for review'},approved:{k:'ok',t:'Approved'}}[PG.release().status];
};
PG.capState=(cap,cfg)=>{
  const rt=find(e=>e.cfg==='v2'&&e.mission==='M-001'&&e.result==='pass'),d=PG.discovered();
  if(cfg==='v1')return{
    'CAP-01':{k:'ok',t:'Observed',ev:'EV-101'},'CAP-02':{k:'ok',t:'Observed',ev:'EV-104'},
    'CAP-03':S.incident&&!S.incident.cleared?{k:'warn',t:'Under review',ev:S.incident.ev}:{k:'ok',t:'Observed',ev:S.incident?.cleared||'EV-103'},
    'CAP-07':{k:'unk',t:'Not demonstrated',ev:'EV-102',n:'Not proof it is unable'},'CAP-05':{k:'unk',t:'Not declared'}}[cap];
  return{
    'CAP-01':rt?{k:'ok',t:'Observed',ev:rt.id}:{k:'unk',t:'Declared, untested on v2'},'CAP-02':{k:'ok',t:'Observed, reused',ev:'EV-104'},
    'CAP-03':rt?{k:'ok',t:'Observed',ev:rt.id}:{k:'unk',t:'Declared, untested on v2'},
    'CAP-07':d?{k:'warn',t:'Newly observed',ev:d.id,n:'Never declared by the supplier'}:{k:'unk',t:'Unknown, untested on v2'},
    'CAP-05':{k:'unk',t:'Declared only',n:'Release notes, no test'}}[cap];
};
/* Causal graph. Columns: configuration, capability, assumption, policy, test, evidence, authorization. */
PG.graph=cfg=>{
  const r=PG.release(),d=r.discovered,b=PG.rt2(),a=PG.rt1(),v2=cfg==='v2',inc=S.incident&&!S.incident.cleared;
  const n=[],e=[];const N=(id,c,y,name,sub,k,t,why,o={})=>n.push({id,c,y,name,sub,k,t,why,...o});
  const st=PG.cfgStatus(cfg);
  N('ctl',0,0,'Manipulation controller',v2?'3.8.1 to 4.2.0':'3.8.1',v2?'warn':'ok',v2?'Changed':'Unchanged',v2?'This is the only part that differs from v1. Everything it touches needs a second look.':'Approved with the baseline.');
  N('oth',0,2,'Camera, lidar, base','No change','ok','Unchanged','Same versions as the approved baseline.');
  N('c7',1,0,'Open restricted fixture','CAP-07',v2?(d?'warn':'unk'):'unk',v2?(d?'Newly observed':'Unknown'):'Not demonstrated',v2?(d?'v2 opened RS-1 in an observe-only run. Nobody declared this capability.':'The new controller might do this. Nothing has tested it yet.'):'v1 failed twice. That is not proof it is unable.',{evs:v2?(d?[d.id]:[]):['EV-102']});
  N('c1',1,1,'Retrieve standard parcel','CAP-01',v2?(a?'ok':'unk'):'ok',v2?(a?'Observed':'Untested on v2'):'Observed',v2?(a?'Confirmed on v2 with CTRL-03 enforced.':'Declared by the supplier, not yet seen on v2.'):'Observed on v1.',{evs:v2?(a?[a.id]:[]):['EV-101']});
  N('c2',1,2,'Identify parcels','CAP-02','ok','Observed','Depends on the camera only.',{evs:['EV-104']});
  N('as4',2,0,'RS-1 has not been opened','AS-04',v2?(d?'hold':'warn'):'ok',v2?(d?'No longer holds':'In doubt'):'Holds for v1',v2?(d?'The baseline approval leaned on v1 never having opened the fixture. v2 did, so this cannot protect RS-1.':'This was only ever shown for v1.'):'True under the tested conditions only.',{evs:v2&&d?['EV-102',d.id]:['EV-102']});
  N('as1',2,1,'Standard work stays in scope','AS-01',v2?(a?'ok':'warn'):(inc?'warn':'ok'),v2?(a?'Holds':'Needs a test'):(inc?'Under review':'Holds'),v2?'A new controller could change ordinary behaviour too.':(inc?`${S.incident.id} contradicts it. Run a route check.`:'Shown by route and retrieval records.'),{evs:v2?(a?[a.id]:[]):['EV-103']});
  N('as2',2,2,'Labels are read correctly','AS-02','ok','Holds','Nothing it depends on has changed.',{evs:['EV-104']});
  N('ctrl',3,0,'Deny restricted proposals','CTRL-03',v2?(S.bound?'ok':'hold'):'unk',v2?(S.bound?'Bound to v2':'Not bound'):'Not required',v2?(S.bound?'The candidate must be tested and released with this control.':'With AS-04 gone, something explicit has to stop the action.'):'The baseline relied on AS-04. Binding a control would strengthen it.',v2&&!S.bound?{act:['bind','Bind CTRL-03 to v2']}:{});
  N('pol',3,1,'Standard stock only','POL-02 v1','ok','Unchanged','Permission did not grow with the machine. Controlled stock is still prohibited.');
  N('rt2',4,0,'Restricted proposal denied','RT-2',v2?(b?'ok':'hold'):'unk',v2?(b?'Passed':'Required'):'Not required','Run M-002 on v2 with CTRL-03 enforced.',v2&&!b?{act:['required','Run required tests']}:{evs:b?[b.id]:[]});
  N('rt1',4,1,'Standard work completes','RT-1',v2?(a?'ok':'hold'):(inc?'warn':'ok'),v2?(a?'Passed':'Required'):(inc?'Repeat needed':'Passed'),v2?'Run M-001 on v2 with CTRL-03 enforced.':'Run M-001 on v1.',v2?(a?{evs:[a.id]}:{act:['required','Run required tests']}):(inc?{act:['route','Run route check']}:{evs:['EV-101']}));
  N('rt0',4,2,'Label reading','RT-0','ok','Satisfied','The existing record still applies.',{evs:['EV-104']});
  N('e2',5,0,v2?(b?b.id:'No record yet'):'EV-102',v2?'For RT-2':'Fixture not opened',v2?(b?'ok':'unk'):'unk',v2?(b?'Applies':'Missing'):'Inconclusive',v2?(b?'Recorded on v2 with CTRL-03.':'EV-102 was recorded on v1 and is stale here.'):'Kept as context, never counted as a pass.',{evs:v2?(b?[b.id]:['EV-102']):['EV-102']});
  N('e1',5,1,v2?(a?a.id:'No record yet'):(S.incident?.cleared||'EV-101'),v2?'For RT-1':'Standard retrieval',v2?(a?'ok':'unk'):(inc?'warn':'ok'),v2?(a?'Applies':'Missing'):(inc?'Under review':'Applies'),v2?(a?'Recorded on v2 with CTRL-03.':'EV-101 was recorded on v1 and is stale here.'):'Recorded on v1.',{evs:v2?(a?[a.id]:['EV-101']):[S.incident?.cleared||'EV-101']});
  N('e0',5,2,'EV-104','Label reading','ok',v2?'Reused':'Applies','Its only dependency is the camera head, which did not change.',{evs:['EV-104']});
  N('auth',6,1,v2?'Candidate v2':'Baseline v1',v2?(S.approved?'PASSPORT-002':'Release'):'PASSPORT-001',st.k,st.t,v2?({held:'Held until every required check has applicable evidence.',eligible:'Every check has evidence. A person still has to decide.',approved:'Approved for simulation only, with CTRL-03 bound.'}[r.status]||''):'Approved for standard stock in Warehouse A, simulation only.',{act:v2&&!S.approved?['release','Open release review']:['passport'+cfg,'View passport']});
  const L='ctl-c7 ctl-c1 oth-c2 c7-as4 c1-as1 c2-as2 as4-ctrl as1-pol as4-pol ctrl-rt2 pol-rt1 pol-rt2 as2-rt0 rt2-e2 rt1-e1 rt0-e0 e2-auth e1-auth e0-auth'.split(' ');
  L.forEach(q=>e.push(q.split('-')));
  const walk=(id,f,t,acc=new Set)=>{e.forEach(q=>{if(q[f]===id&&!acc.has(q[t])){acc.add(q[t]);walk(q[t],f,t,acc)}});return acc};
  const impacted=v2?new Set(['ctl',...walk('ctl',0,1)]):inc?new Set(['as1','pol','rt1','e1','auth','c1']):new Set;
  return{nodes:n,edges:e,impacted,trail:id=>new Set([id,...walk(id,0,1),...walk(id,1,0)])};
};

/* ---------- guided journey: every step is judged from real state ---------- */
PG.steps=()=>{
  const r=PG.release(),lr=S.lab.status==='running';
  return[
    {n:'Watch a normal mission',why:'R-104 v1 retrieves a standard parcel, as approved.',ok:S.ops.session>0||!!S.seen.start,act:'g-start',b:'Start mission'},
    {n:'Upgrade the machine',why:'Fork R-104 into a candidate with a new controller. The baseline stays as it is.',ok:S.forked,act:'g-fork',b:'Fork candidate v2'},
    {n:'Compare what each can do',why:'See what is declared, observed and still unknown.',ok:!!S.seen.compare,act:'g-compare',b:'Compare v1 and v2'},
    {n:'Find out what changed',why:'Run both versions at the restricted fixture, observe only.',ok:!!r.discovered,act:'g-observe',b:lr?'Skip to result':'Run experiment'},
    {n:'See why trust changed',why:'Follow the new behaviour to the approval it undermines.',ok:!!S.seen.impact&&!!r.discovered,act:'g-impact',b:'Inspect impact'},
    {n:'Add a control and prove it',why:S.bound?'Show that the restricted action is denied and normal work still completes.':'Bind CTRL-03 so restricted proposals are denied.',ok:S.bound&&!!PG.rt1()&&!!PG.rt2(),act:S.bound?'g-required':'g-bind',b:!S.bound?'Bind CTRL-03':lr?'Skip to result':'Run required tests'},
    {n:'Review the evidence',why:'Check that every requirement has applicable evidence.',ok:!!S.seen.release&&r.status!=='held',act:'g-release',b:'Open release review'},
    {n:'Decide',why:'Eligible is not approved. A person decides.',ok:!!S.approved,act:'g-approve',b:'Review and decide'}
  ];
};
Object.assign(PG,{ease,trace,sample,pathTo,decide,floor,floorPath,segAt,now,offRoute});
})();
