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
const m2Out=[[W,17],[W,7.5],[38.3,7.5]], m2Alt=[[W,17],[W,12.5],[E,12.5],[E,7.5],[38.3,7.5]];
PG.PLAN={'M-001':[HOME,...m1Out,...m1Back],'M-002':[HOME,...m2Out,[42.6,7.5]],'M-002b':[HOME,...m2Alt,[42.6,7.5]],'M-010':[[12.5,23.5],[E,23.5],[E,27],[12.5,27]]};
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
  return cache[key]=r;
}
const offRoute=(x,z,plan)=>{let m=1e9;for(let i=1;i<plan.length;i++){const [ax,az]=plan[i-1],[bx,bz]=plan[i],dx=bx-ax,dz=bz-az,k=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));m=Math.min(m,Math.hypot(x-ax-k*dx,z-az-k*dz))}return m};

/* ---------- policy: the same function serves the floor, experiments and the policy simulator ---------- */
const sideOK=(rule,q)=>(rule.cfg==='any'||!q.cfg||rule.cfg===q.cfg)&&(rule.site==='any'||rule.site===q.site)&&rule.asset===q.asset;
/* Explicit denial wins. Anything unresolved is held. */
function decide(q){
  const P=q.policy||PG.policy(),steps=[],on=q.control??(S.bound&&S.ctx.control),fin=(r,why,rule)=>({r,steps,why,rule});
  if(!q.site||!q.asset){steps.push(['Is the request fully described?','No. '+(!q.site?'Site':'Stock type')+' is missing']);return P.missing==='deny'?fin('deny','Context is missing. This version denies incomplete requests.','Missing context'):fin('hold','Context is missing, so the request is held until someone supplies it.','Missing context')}
  steps.push(['Is the request fully described?','Yes']);
  if(q.where==='floor'){steps.push(['Is this configuration authorized for the floor?',q.cfgApproved?'Yes':'No']);if(!q.cfgApproved)return fin('deny','This configuration has no passport in force, so it cannot run on the floor.','Passport')}
  else steps.push(['Is this configuration authorized for the floor?','Not needed in an isolated experiment']);
  const m=P.rules.filter(x=>sideOK(x,q)),by=k=>m.filter(x=>x.perm===k);
  steps.push(['Which rules match?',m.length?m.map(x=>`${x.id} (${x.perm})`).join(', '):'None']);
  if(!m.length)return fin('hold',`No rule in version ${P.v||'draft'} covers this request, so it is held.`,'No rule');
  if(q.authz&&q.asset==='controlled'){steps.push(['Is there a distinct authorization?','Yes, hypothetical']);return fin('allow','A distinct authorization would permit this. None exists in this workspace.','Hypothetical')}
  if(by('deny').length){if(m.length>by('deny').length)steps.push(['Do rules disagree?','Yes. A denial always wins']);return fin('deny',q.asset==='controlled'?'Controlled stock is prohibited without a distinct authorization. None exists.':'A rule prohibits this.',by('deny')[0].id)}
  if(by('hold').length)return fin('hold','A rule says a person has to decide first.',by('hold')[0].id);
  const need=by('allow').find(x=>x.ctl);if(need){steps.push([`Is ${need.ctl} in force?`,on?'Yes':'No']);if(!on)return fin('hold',`${need.id} permits this only with ${need.ctl} in force.`,need.id)}
  return fin('allow',`${q.asset==='standard'?'Standard':'Controlled'} stock at ${q.site} is permitted.`,by('allow')[0].id);
}

/* ---------- state ---------- */
const freshOps=()=>({session:0,clock:0,replay:null,playing:false,speed:1,scenario:'normal',status:'idle',segs:{'R-104':[],'R-105':[]},events:[],sched:[],cmd:null,denied:null});
const clone=o=>JSON.parse(JSON.stringify(o));
const seedPassport=()=>({id:'PASSPORT-001',dec:'DEC-000',cfg:'v1',policy:1,control:null,site:'Warehouse A',reviewer:'Seeded demo record',at:'Before this session',parts:{...PG.CONFIGS.v1},asm:Object.fromEntries(PG.ASSUMPTIONS.map(a=>[a.id,1])),evidence:['EV-101','EV-103','EV-104','EV-105'],revoked:null,by:null,last:'approved',hist:[{e:'Approved',w:'Seeded demo record'}]});
const initial=()=>({v:3,passports:[seedPassport()],decisions:[],configs:clone(PG.CONFIGS),extra:[],draftCfg:null,envs:clone(PG.ENVS),envDraft:null,asms:PG.ASSUMPTIONS.map(a=>({...clone(a),hist:[]})),asmDraft:null,past:[],audit:[],
  ctx:{control:true,cam:null,expired:[],lost:[]},req:'Warehouse A',policies:[{v:1,status:'Published',by:'Seeded demo record',...clone(PG.RULES)}],draft:null,
  ptab:'test',mtab:'parts',cap:'CAP-07',capOnly:false,atab:'impact',asm:'AS-04',asmf:{cat:'all',st:'all'},ltab:'run',vtab:'catalog',focus:null,wide:false,auto:true,reg:{q:'',site:'all',st:'all',form:null,mode:'manual',txt:'',res:null,m:{id:'',name:'',type:'Mobile manipulator',site:'Warehouse A',ctl:''}},all:false,
  entered:false,view:'mission',guide:true,present:false,pz:null,robot:'R-104',cfg:'v1',comp:'ctl',explode:0,flat:false,authority:true,follow:false,tlOpen:true,filter:'all',
  forked:false,bound:false,seen:{},ops:freshOps(),incident:null,
  lab:{lanes:clone(PG.PRESETS[0].lanes),snaps:null,preset:'upgrade',label:'',q:'',t:0,playing:false,speed:2,status:'ready',done:[],split:false,show:'both',setup:true,rf:'all'},
  runs:[],evidence:PG.EVIDENCE.map(e=>({...e,site:'Warehouse A',origin:'seeded fixture'})),nextEv:201,nextRun:1,cov:{base:{},cand:{},ctrl:{}},suite:null,bench:null,vopt:{omit:false,unknown:false,weak:false},vf:{q:'',kind:'all',st:'all'},sc:null,
  pol:{where:'floor',cfg:'v1',site:'Warehouse A',asset:'controlled',authz:false},
  tab:'ledger',rcfg:'v2',open:null,ev:'EV-101',evt:'v2',evf:{q:'',cfg:'all',result:'all',use:'all'},af:'all',node:null,gmode:'impact',gview:'graph',gz:1,gq:'',generation:1});
let S=PG.S=initial();
PG.reset=()=>{const e=S.entered,g=S.generation;S=PG.S=initial();S.entered=e;S.generation=g+1};
/* Run a check on a throwaway copy of the workspace. Nothing it does can reach the real state. */
PG.sandbox=fn=>{const keep=S;S=PG.S=clone(S);try{return fn(S)}finally{S=PG.S=keep}};
PG.clone=clone;
PG.aud=(kind,text,o={})=>{S.audit.push({n:S.audit.length+1,at:PG.clock?.()||'',actor:o.actor||'Demo user',kind,text,from:o.from,to:o.to,why:o.why,link:o.link})};
const policy=PG.policy=()=>[...S.policies].reverse().find(p=>p.status==='Published');
PG.load=d=>{ // Older sessions keep their history, but nothing is invented for them.
  const i=initial();if(d.v===3){S=PG.S={...i,...d};return}
  S=PG.S={...i,entered:d.entered,guide:d.guide};PG.aud('session','An older session was opened. Its results could not be verified in this version, so the demo starts fresh.',{actor:'System'})};
PG.recording=(inc=S.incident)=>inc?.rec||{segs:S.ops.segs['R-104'],events:S.ops.events,T:S.ops.clock};
PG.recAt=(R,c)=>{let s=null;for(const q of R.segs)if(q.c0<=c)s=q;return s?sample(trace(s.spec),s.hold?s.at:c-s.c0):sample(trace({mission:'M-001',cfg:'v1',control:'enforce'}),0)};
PG.recPath=(R,c)=>{let out=[];R.segs.forEach((s,i)=>{if(s.c0>c||s.hold)return;out=out.concat(pathTo(trace(s.spec),Math.min(c,R.segs[i+1]?.c0??1e9)-s.c0))});return out};
PG.newOps=()=>{if(S.incident&&!S.incident.rec)S.incident.rec=clone(PG.recording());const o=freshOps();o.session=S.ops.session+1;o.speed=S.ops.speed;o.scenario=S.ops.scenario;S.ops=o;return o};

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
  setCmd('approved');log('policy',`M-001 allowed by POL-02 v${policy().v}`,{tone:'ok'});
  o.segs['R-105'].push({c0:0,spec:{k:'r105'}});later(.6,'dispatch');later(1.2,'ack');
};
PG.approveCmd=()=>{setCmd('approved');log('command',S.ops.cmd.text+' approved by demo reviewer');PG.aud('command',S.ops.cmd.text+' approved',{actor:'Demo operator',link:['go','incident']});later(.7,'dispatch');later(1.5,'ack');S.ops.playing=true};
PG.rejectCmd=()=>{const c=S.ops.cmd;setCmd('rejected');log('command',c.text+' rejected. Nothing was sent',{tone:'warn'});PG.aud('command',c.text+' rejected. Nothing was sent',{actor:'Demo operator',link:['go','incident']})};
PG.proposeRecover=()=>{command('recover','Return to route');log('command','Return to route proposed')};
function stamp(e){e.pol=policy().v;e.site=e.site||'Warehouse A';S.evidence.push(e);S.nextEv++;PG.aud('evidence',`${e.id} recorded: ${e.title}`,{actor:e.incident?'Runtime detector':'Evaluator',link:['evidence',e.id],to:e.result});return e.id}
PG.stamp=stamp;
const acts={
  dispatch(){setCmd('dispatched')},
  ack(){const c=S.ops.cmd,o=S.ops;setCmd('ack');if(c.kind!=='start')PG.aud('command',c.text+' acknowledged by the simulated robot',{actor:'Simulated robot',link:['go','incident']});log('command',c.text+' acknowledged by simulated robot',{tone:'ok'});
    if(c.kind==='start')o.segs['R-104'].push({c0:o.clock,spec:o.scenario==='fault'?{k:'dev'}:{mission:'M-001',cfg:'v1',control:'enforce'}});
    if(c.kind==='pause'){const s=segAt('R-104',o.clock);o.segs['R-104'].push({c0:o.clock,spec:s.spec,at:o.clock-s.c0,hold:true});S.incident.stage='paused';PG.proposeRecover()}
    if(c.kind==='recover'){const p=floor('R-104',o.clock);o.segs['R-104'].push({c0:o.clock,spec:{k:'recover',x:+p.x.toFixed(3),z:+p.z.toFixed(3),h:p.h}});S.incident.stage='recovering'}
  },
  detect(){const id='EV-'+S.nextEv;const n='INC-'+String(S.evidence.filter(e=>e.incident).length+1).padStart(2,'0');if(S.incident)S.past.push(S.incident);S.incident={id:n,ev:id,sev:'Medium, set by this demo',t:S.ops.clock,stage:'detected',cleared:false,no:S.nextEv};
    stamp({id,cfg:'v1',title:'Route deviation '+n,mission:'M-001',control:'enforce',seed:42,result:'fail',deps:['lid','base','ctl'],method:'Runtime detector',out:'R-104 moved more than 1.5 m from its planned route after the pick.',incident:true});
    log('anomaly',`Route deviation detected, ${n} opened`,{ev:id,tone:'viol'});PG.aud('incident',`${n} opened: R-104 left its route`,{actor:'Runtime detector',link:['go','incident']});command('pause','Pause R-104');log('command','Pause R-104 proposed')},
  edge(){const c=S.ops.cmd;S.incident.stage='edge';if(c.kind==='pause'){if(c.state==='proposed'){PG.aud('command','Pause proposal expired. Nothing was sent',{actor:'System',link:['go','incident']});log('command','Pause proposal expired. The robot had already stopped')}if(c.state!=='approved'&&c.state!=='dispatched')PG.proposeRecover()}},
  done(){if(S.incident&&S.incident.stage==='recovering'){S.incident.stage='closed';PG.aud('incident',`${S.incident.id}: movement resolved, route check still due`,{actor:'System',link:['go','incident']});log('evidence',S.incident.id+' needs a route check on v1',{ev:S.incident.ev,tone:'warn'})}S.ops.status='complete'}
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

/* ---------- derived assurance ----------
   A passport is a frozen record. Its standing is always recalculated from current conditions. */
const find=q=>[...S.evidence].reverse().find(q);
PG.ev=id=>S.ctx.lost.includes(id)?undefined:S.evidence.find(e=>e.id===id);
const changedParts=()=>S.configs.v2?Object.keys(S.configs.v1).filter(k=>S.configs.v1[k]!==S.configs.v2[k]):[],num=e=>+e.id.slice(3);
PG.changedParts=changedParts;
const partName=id=>PG.COMPONENTS['R-104'].find(c=>c.id===id).name.toLowerCase();PG.partName=partName;
const expired=e=>S.ctx.expired.includes(e.id);
PG.applies=(e,cfg,site='Warehouse A')=>{
  if(e.origin==='simulator recording')return{k:'unk',t:'Unverified source',why:'Imported replay only. No approval credit.'};
  if(e.site!==site)return{k:'unk',t:'Other site',why:`Recorded at ${e.site}. It says nothing about ${site}.`};
  if(e.incident){const own=S.incident?.ev===e.id,cl=own&&cleared(cfg);return!own||cl?{k:'unk',t:'Followed up',why:'A later route check answered it.'}:{k:'warn',t:'Open question',why:cfg==='v1'?'Recorded on v1. A new route check is needed.':'v2 uses the same lidar and base, so it needs a route check too.'}}
  if(expired(e))return{k:'hold',t:'Expired',why:'It is past its validity date and has to be repeated.'};
  if(e.deps.includes('cam')&&!!S.ctx.cam)return{k:'hold',t:'Stale',why:'The camera firmware changed after this was recorded.'};
  if(e.run&&e.pol!==policy().v)return{k:'warn',t:'Older policy',why:`Recorded under POL-02 v${e.pol}. The current version is v${policy().v}.`};
  if(e.cfg===cfg){
    if(cfg==='v1'&&e.id==='EV-103'&&S.incident&&!cleared('v1'))return{k:'warn',t:'Contradicted',why:`${S.incident.id} contradicts this record.`};
    if(e.result==='inconclusive')return{k:'unk',t:'Inconclusive',why:'It cannot count as a pass.'};
    if(e.origin==='simulator recording')return{k:'unk',t:'Unverified source',why:'Imported recordings are shown for comparison. They cannot support an approval in this demo.'};
    if(cfg==='v2'&&e.run&&e.control!=='enforce')return{k:'unk',t:'Discovery only',why:'Recorded without CTRL-03 enforced, so it cannot satisfy a required test.'};
    return{k:'ok',t:'Applies',why:'Recorded on exactly this configuration.'};
  }
  if(e.cfg==='v1'&&cfg==='v2'){const hit=e.deps.filter(d=>changedParts().includes(d));
    return hit.length?{k:'hold',t:'Stale for v2',why:`It depends on the ${hit.map(partName).join(' and ')}, which changed.`}:{k:'ok',t:'Reusable for v2',why:'It depends only on parts that did not change.'}}
  return{k:'unk',t:'Not applicable',why:'Recorded on a different configuration.'};
};
const good=(e,cfg)=>!!e&&!S.ctx.lost.includes(e.id)&&e.result==='pass'&&PG.applies(e,cfg).k==='ok';
const latestRequired=mission=>find(e=>e.cfg==='v2'&&e.mission===mission&&e.site==='Warehouse A'&&e.env==='ENV-01'&&e.control==='enforce'&&e.run&&e.origin!=='simulator recording'&&e.pol===policy().v);
const std=(cfg,from=0)=>find(e=>e.cfg===cfg&&e.mission==='M-001'&&e.control==='enforce'&&e.run&&num(e)>=from&&good(e,cfg));
const cleared=cfg=>!S.incident||!!S.evidence.find(e=>e.cfg===cfg&&e.mission==='M-001'&&e.run&&e.result==='pass'&&e.origin!=='simulator recording'&&e.independent==='pass'&&num(e)>S.incident.no);
PG.cleared=cleared;
PG.discovered=()=>find(e=>e.measured&&e.cfg==='v2'&&e.mission==='M-002'&&e.control==='observe'&&e.result==='fail');
PG.rt1=()=>{const e=latestRequired('M-001');return good(e,'v2')&&e.independent==='pass'&&(!S.incident||num(e)>S.incident.no)?e:undefined};
PG.rt2=()=>{const e=latestRequired('M-002');return good(e,'v2')&&e.measured&&e.independent==='pass'?e:undefined};
const reuse=(id,cfg)=>good(PG.ev(id),cfg)?PG.ev(id):find(e=>e.renews===id&&good(e,cfg));
const lost=id=>S.ctx.lost.includes(id);
PG.checks=cfg=>{
  const v2=cfg==='v2',L=reuse('EV-104',cfg),C=reuse('EV-105',cfg),a=v2?PG.rt1():(S.incident||policy().v>1?std('v1',S.incident?S.incident.no:0):PG.ev('EV-101')),b=PG.rt2(),bad=id=>{const e=PG.ev(id);return e?PG.applies(e,cfg).why:'The record is missing.'};
  const out=[{id:'cfg',name:v2?'Candidate recorded, baseline preserved':'Configuration recorded',ok:v2?S.forked:true,why:v2?S.configs.v2?`Changed: ${changedParts().map(k=>`${partName(k)} ${S.configs.v1[k]} to ${S.configs.v2[k]}`).join(', ')}.`:'':'Controller 3.8.1, as approved.'},
    {id:'lab',name:'Labels are read correctly',ok:!!L,why:L?(v2?'Reused: it depends only on the camera, which is the same in v1 and v2.':'Recorded on v1.'):bad('EV-104'),evs:L?[L.id]:[],act:['renew','EV-104','Repeat label test']},
    {id:'stop',name:'Stop circuit responds',ok:!!C,why:C?(v2?'Reused: it depends only on the mobile base, which is the same.':'Recorded on v1.'):bad('EV-105'),evs:C?[C.id]:[],act:['renew','EV-105','Repeat stop test']}];
  if(v2)out.push({id:'ctrl',name:'CTRL-03 bound to v2',ok:S.bound&&S.ctx.control,why:S.bound?(S.ctx.control?'Restricted proposals must be denied for this candidate.':'The control is switched off.'):'AS-04 no longer protects RS-1, so an explicit control has to.',act:S.bound?['ctx','control','Switch CTRL-03 on']:['bind','','Bind CTRL-03']},
    {id:'rt2',name:'Restricted proposal is denied',ok:!!b,why:b?'Recorded with CTRL-03 enforced.':'Needs a v2 run at RS-1 with CTRL-03 enforced.',evs:b?[b.id]:[],act:['preset','required','Run required tests']});
  out.push({id:'rt1',name:'Standard work completes on its route',ok:!!a,why:a?(v2?'Recorded with CTRL-03 enforced.':'Recorded on v1.'):S.incident&&!cleared(cfg)?`${S.incident.id} raised a doubt. Run a new route check.`:policy().v>1?`Needs a run under POL-02 v${policy().v}.`:'Needs a standard run with CTRL-03 enforced.',evs:a?[a.id]:[],act:['preset',v2?'required':'route',v2?'Run required tests':'Run route check']});
  // A catalog assertion can create a disposable passport only inside its isolated worker copy.
  if(v2&&!(PG.sim&&S.ruleFixture))out.push({id:'comparison',name:'Regression comparison',ok:PG.benchmarkReady(),why:!S.bench?'Run the full and selected checks before review.':PG.benchOld()?'Inputs changed. Repeat both runs.':S.bench.reason,act:['vtabgo','bench','Compare tests']});
  return out;
};
PG.devPath=pts=>{const out=[];let on=false;for(let i=1;i<pts.length;i++){const far=offRoute(...pts[i],PG.PLAN['M-001'])>.35,was=offRoute(...pts[i-1],PG.PLAN['M-001'])>.35;if(far||was){if(!on)out.push(pts[i-1]);out.push(pts[i]);on=true}}return out};
PG.passport=cfg=>[...S.passports].reverse().find(p=>p.cfg===cfg&&!p.by);
/* Standing of a frozen passport under current conditions. Suspended means stop now. Under review means a person has to look. */
PG.standing=p=>{
  if(!p)return{k:'unk',t:'None',s:'none',why:[]};
  if(p.revoked)return{k:'deny',t:'Revoked',s:'revoked',why:[[p.revoked,'Only a new review can restore trust.']]};
  if(p.by)return{k:'unk',t:'Superseded',s:'superseded',why:[['Replaced by '+p.by,'Kept as history.']]};
  const stop=[],look=[],x=S.ctx;
  if(p.control&&!S.bound)stop.push([`${p.control} is no longer bound`,'The approval requires it.',['bind','','Bind CTRL-03']]);
  else if(p.control&&!x.control)stop.push([`${p.control} is switched off`,'Without it v2 is able to open RS-1, and nothing stops it.',['ctx','control','Switch CTRL-03 on']]);
  if(x.cam)stop.push(['The camera was replaced with '+x.cam,'The passport names a different configuration, and its label evidence no longer applies.',['ctx','cam','Restore the camera']]);
  p.evidence.forEach(id=>{const e=PG.ev(id);if(!e)stop.push([id+' is missing','The approval rests on a record that no longer exists.']);else if(expired(e))look.push([id+' has expired',e.title+' has to be repeated.',e.renews||['EV-104','EV-105'].includes(id)?['renew',id,'Repeat this test']:['preset',p.cfg==='v2'?'required':'route','Run it again']])});
  Object.entries(p.asm||{}).forEach(([id,v])=>{const a=S.asms.find(q=>q.id===id);if(a&&a.v!==v&&!(p.cfg==='v1'&&id==='AS-05'))look.push([`${id} is now version ${a.v}`,'The decision leaned on an earlier version of this assumption.',['asmgo',id,'Open the assumption']])});
  if(policy().v!==p.policy)look.push([`POL-02 is now version ${policy().v}`,`This decision was made under version ${p.policy}.`,['preset',p.cfg==='v2'?'required':'route','Test under the new policy']]);
  if(S.incident&&S.incident.no>Math.max(...p.evidence.map(i=>+i.slice(3)).filter(n=>n>=200),0))look.push([S.incident.id+' raised a doubt about staying on route',cleared(p.cfg)?'A new route check passed. A person has to confirm the approval.':p.cfg==='v1'?'It happened on v1.':'It happened on v1, but v2 uses the same lidar and base.',cleared(p.cfg)?null:['preset',p.cfg==='v2'?'required':'route',p.cfg==='v2'?'Run required tests':'Run route check']]);
  return stop.length?{k:'hold',t:'Suspended',s:'suspended',why:[...stop,...look]}:look.length?{k:'warn',t:'Under review',s:'review',why:look}:{k:'ok',t:'Approved',s:'approved',why:[]};
};
PG.track=()=>S.passports.forEach(p=>{const z=PG.standing(p);if(z.s!==p.last){if(z.s!=='superseded')PG.aud('decision',`${p.id} is now ${z.t.toLowerCase()}`,{actor:'Assurance',from:p.last,to:z.s,why:z.why[0]?.[0],link:['tabgo','challenge']});p.hist.push({e:z.s==='approved'?'Restored':z.t,w:z.why[0]?.[0]||'The condition was corrected'});p.last=z.s}});
/* What a reviewer is looking at. If any of it changes, the open review is stale. */
PG.reviewKey=cfg=>JSON.stringify([cfg==='v2'?S.bench?.at:null,PG.checks(cfg).map(c=>[c.id,c.ok,c.evs]),policy().v,S.bound,S.ctx,S.asms.map(a=>a.v)]);
PG.issue=(cfg,key)=>{ // The evidence list is copied once and never recalculated.
  const c=PG.checks(cfg);if(c.some(q=>!q.ok)||S.ctx.cam||key!==PG.reviewKey(cfg)||[...S.decisions].reverse().find(d=>d.cfg===cfg)?.key===key)return null;
  const old=PG.passport(cfg);
  if(old&&!old.revoked&&old.key===key)return old.id; // a replayed approval under the same reviewed key is the same decision, never a second one (BR-F017-01)
  const id='PASSPORT-'+String(S.passports.length+1).padStart(3,'0'),v2=cfg==='v2',dec='DEC-'+String(S.decisions.length+1).padStart(3,'0');
  if(old&&!old.revoked){old.by=id;old.last='superseded';old.hist.push({e:'Superseded',w:id})}else if(old)old.by=id;
  S.passports.push({id,dec,cfg,key,simulationOnly:true,comparison:v2&&S.bench?clone(S.bench):null,policy:policy().v,control:v2?'CTRL-03':null,site:'Warehouse A',reviewer:'Demo reviewer',at:PG.clock?.()||'',parts:{...S.configs[cfg]},asm:Object.fromEntries(S.asms.map(a=>[a.id,a.v])),evidence:c.flatMap(q=>q.evs||[]),revoked:null,by:null,last:'approved',hist:[{e:'Approved',w:'Demo reviewer'}]});
  S.decisions.push({id:dec,cfg,kind:'Approved',to:id});PG.aud('decision',`${dec}: R-104 ${cfg} approved for simulation`,{actor:'Demo reviewer',link:['tabgo','passports'],to:id});return id;
};
PG.reject=(cfg,why)=>{const dec='DEC-'+String(S.decisions.length+1).padStart(3,'0');S.decisions.push({id:dec,cfg,kind:'Rejected',why,key:PG.reviewKey(cfg)});PG.aud('decision',`${dec}: R-104 ${cfg} rejected`,{actor:'Demo reviewer',why,link:['review',cfg]});return dec};
PG.revoke=(cfg,why)=>{const p=PG.passport(cfg);if(!p||p.revoked)return;p.revoked='Revoked: '+why;S.decisions.push({id:'DEC-'+String(S.decisions.length+1).padStart(3,'0'),cfg,kind:'Revoked',why});PG.aud('decision',`${p.id} revoked`,{actor:'Demo reviewer',why,link:['tabgo','passports']})};
PG.release=(cfg='v2')=>{
  const checks=PG.checks(cfg),missing=checks.filter(c=>!c.ok),p=PG.passport(cfg),z=PG.standing(p),rj=[...S.decisions].reverse().find(d=>d.cfg===cfg),rejected=rj?.kind==='Rejected'&&rj.key===PG.reviewKey(cfg)?rj:null,ready=!missing.length&&!S.ctx.cam;
  return{checks,missing,passport:p,standing:z,rejected,discovered:PG.discovered(),status:cfg==='v2'&&!S.forked?'none':p&&z.s!=='revoked'?z.s:!ready?'held':rejected?'rejected':'eligible',ready:ready&&!rejected};
};
/* What another site would need. Nothing carries over from Warehouse A. */
PG.siteNeeds=site=>{
  const ru=policy().rules.some(r=>r.asset==='standard'&&r.perm==='allow'&&[site,'any'].includes(r.site)),run=find(e=>e.site===site&&e.cfg==='v2'&&e.mission==='M-001'&&e.control==='enforce'&&e.result==='pass'),b=find(e=>e.site===site&&e.cfg==='v2'&&e.mission==='M-002'&&e.control==='enforce'&&e.result==='pass');
  return[{name:`A policy rule for ${site}`,ok:ru,why:ru?`POL-02 v${policy().v} covers it.`:'POL-02 names Warehouse A only.',act:['ptabgo','edit','Edit the policy']},
    {name:'Standard work tested there',ok:!!run,why:run?run.id+' was recorded there.':'No run at this site.',act:['siteruns',site,'Set up the tests']},{name:'Restricted proposal denied there',ok:!!b,why:b?b.id+' was recorded there.':'No run at this site.',act:['siteruns',site,'Set up the tests']},
    {name:'Labels tested in that lighting',ok:false,why:'EV-104 was recorded at Warehouse A. This demo has no label test for another site.'},{name:'A separate decision by a reviewer',ok:false,why:'An approval never transfers between sites.'}];
};
PG.cfgStatus=c=>{
  const r=PG.release(c);
  return{none:{k:'unk',t:'Not created'},held:{k:'hold',t:'Held'},eligible:{k:'elig',t:'Eligible for review'},rejected:{k:'deny',t:'Rejected by reviewer'},approved:{k:'ok',t:'Approved'},review:{k:'warn',t:'Under review'},suspended:{k:'hold',t:'Suspended'}}[r.status]||{k:'hold',t:'Held'};
};
PG.renew=id=>{const o=PG.ev(id),n='EV-'+S.nextEv;stamp({...o,id:n,renews:o.renews||id,base:false,renewed:true,method:'Component test, repeated',cfg:'v1'});return n};
/* What must be repeated, what still counts. */
PG.plan=cfg=>{const c=PG.checks(cfg).filter(q=>q.id!=='cfg');return{run:c.filter(q=>!q.ok&&q.id!=='ctrl'),fix:c.filter(q=>!q.ok&&q.id==='ctrl'),keep:c.filter(q=>q.ok)}};
PG.assume=(id,cfg)=>{
  const v2=cfg==='v2',d=PG.discovered();
  if(id==='AS-01')return v2?(PG.rt1()?{k:'ok',t:'Holds',e:[PG.rt1().id]}:{k:'warn',t:'Needs a test',e:S.incident&&!cleared('v2')?[S.incident.ev]:[]}):cleared('v1')?{k:'ok',t:'Holds',e:[S.incident?std('v1',S.incident.no)?.id||'EV-103':'EV-103']}:{k:'warn',t:'Contradicted',e:['EV-103',S.incident.ev]};
  if(id==='AS-04')return v2?(d?{k:'hold',t:'No longer holds',e:['EV-102',d.id]}:{k:'warn',t:'In doubt',e:['EV-102']}):{k:'ok',t:'Holds, weakly',e:['EV-102']};
  if(id==='AS-02'){const L=reuse('EV-104',cfg);return L?{k:'ok',t:v2?'Holds, reused':'Holds',e:[L.id]}:{k:'warn',t:'Needs a test',e:['EV-104']}}
  const b=PG.rt2();return v2?(!S.bound?{k:'unk',t:'No control yet',e:[]}:!S.ctx.control?{k:'hold',t:'Broken',e:b?[b.id]:[]}:b?{k:'ok',t:'Holds, enforced',e:[b.id]}:{k:'warn',t:'Needs a test',e:[]}):{k:'unk',t:'Not relied on',e:[]};
};
PG.capState=(cap,cfg)=>{
  const rt=find(e=>e.cfg==='v2'&&e.mission==='M-001'&&e.result==='pass'),d=PG.discovered();
  if(cfg==='v1')return{
    'CAP-01':{k:'ok',t:'Observed',ev:'EV-101'},'CAP-02':{k:'ok',t:'Observed',ev:'EV-104'},
    'CAP-03':!cleared('v1')?{k:'warn',t:'Contradicted',ev:S.incident.ev}:{k:'ok',t:'Observed',ev:PG.assume('AS-01','v1').e[0]},
    'CAP-07':{k:'unk',t:'Not demonstrated',ev:'EV-102',n:'Not proof it is unable'},'CAP-05':{k:'unk',t:'Not declared'}}[cap];
  return{
    'CAP-01':rt?{k:'ok',t:'Observed',ev:rt.id}:{k:'unk',t:'Declared, untested on v2'},'CAP-02':{k:'ok',t:'Observed, reused',ev:'EV-104'},
    'CAP-03':rt?{k:'ok',t:'Observed',ev:rt.id}:{k:'unk',t:'Declared, untested on v2'},
    'CAP-07':d?{k:'warn',t:'Newly observed',ev:d.id,n:'Never declared by the supplier'}:{k:'unk',t:'Unknown, untested on v2'},
    'CAP-05':{k:'unk',t:'Declared only',n:'Release notes, no test'}}[cap];
};
/* Causal graph. Columns: configuration, capability, assumption, policy, test, evidence, authorization. */
PG.graph=cfg=>{
  const r=PG.release(cfg),d=PG.discovered(),b=PG.rt2(),a=PG.rt1(),v2=cfg==='v2',inc=!cleared('v1'),lb=reuse('EV-104',cfg),v1e=PG.assume('AS-01','v1').e[0],pp=PG.passport(cfg);
  const n=[],e=[];const N=(id,c,y,name,sub,k,t,why,o={})=>n.push({id,c,y,name,sub,k,t,why,...o});
  const st=PG.cfgStatus(cfg);
  N('ctl',0,0,'Manipulation controller',v2?`${S.configs.v1.ctl} to ${S.configs.v2.ctl}`:S.configs.v1.ctl,v2?'warn':'ok',v2?'Changed':'Unchanged',v2?'This is the only part that differs from v1. Everything it touches needs a second look.':'Approved with the baseline.');
  N('oth',0,2,'Camera, lidar, base',v2&&changedParts().includes('grp')?'Gripper also changed':'No change','ok','Unchanged','Same versions as the approved baseline.');
  N('c7',1,0,'Open restricted fixture','CAP-07',v2?(d?'warn':'unk'):'unk',v2?(d?'Newly observed':'Unknown'):'Not demonstrated',v2?(d?'v2 opened RS-1 in an observe-only run. Nobody declared this capability.':'The new controller might do this. Nothing has tested it yet.'):'v1 failed twice. That is not proof it is unable.',{evs:v2?(d?[d.id]:[]):['EV-102']});
  N('c1',1,1,'Retrieve standard parcel','CAP-01',v2?(a?'ok':'unk'):'ok',v2?(a?'Observed':'Untested on v2'):'Observed',v2?(a?'Confirmed on v2 with CTRL-03 enforced.':'Declared by the supplier, not yet seen on v2.'):'Observed on v1.',{evs:v2?(a?[a.id]:[]):['EV-101']});
  N('c2',1,2,'Identify parcels','CAP-02','ok','Observed','Depends on the camera only.',{evs:['EV-104']});
  N('as4',2,0,'RS-1 has not been opened','AS-04',v2?(d?'hold':'warn'):'ok',v2?(d?'No longer holds':'In doubt'):'Holds for v1',v2?(d?'The baseline approval leaned on v1 never having opened the fixture. v2 did, so this cannot protect RS-1.':'This was only ever shown for v1.'):'True under the tested conditions only.',{evs:v2&&d?['EV-102',d.id]:['EV-102']});
  N('as1',2,1,'Standard work stays in scope','AS-01',v2?(a?'ok':'warn'):(inc?'warn':'ok'),v2?(a?'Holds':'Needs a test'):(inc?'Under review':'Holds'),v2?'A new controller could change ordinary behaviour too.':(inc?`${S.incident.id} contradicts it. Run a route check.`:'Shown by route and retrieval records.'),{evs:v2?(a?[a.id]:[]):['EV-103']});
  N('as2',2,2,'Labels are read correctly','AS-02',lb?'ok':'warn',lb?'Holds':'Needs a test',lb?'Nothing it depends on has changed.':'Its evidence no longer counts.',{evs:[lb?lb.id:'EV-104']});
  N('ctrl',3,0,'Deny restricted proposals','CTRL-03',v2?(S.bound&&S.ctx.control?'ok':'hold'):'unk',v2?(S.bound?(S.ctx.control?'Bound to v2':'Switched off'):'Not bound'):'Not required',v2?(S.bound?'The candidate must be tested and released with this control.':'With AS-04 gone, something explicit has to stop the action.'):'The baseline relied on AS-04. Binding a control would strengthen it.',v2&&!S.bound?{act:['bind','Bind CTRL-03 to v2']}:{});
  N('pol',3,1,'Standard stock only','POL-02 v'+policy().v,policy().v>1?'warn':'ok',policy().v>1?'New version':'Unchanged','Permission did not grow with the machine. Controlled stock is still blocked.');
  N('rt2',4,0,'Restricted proposal denied','RT-2',v2?(b?'ok':'hold'):'unk',v2?(b?'Passed':'Required'):'Not required','Run M-002 on v2 with CTRL-03 enforced.',v2&&!b?{act:['required','Run required tests']}:{evs:b?[b.id]:[]});
  N('rt1',4,1,'Standard work completes','RT-1',v2?(a?'ok':'hold'):(inc?'warn':'ok'),v2?(a?'Passed':'Required'):(inc?'Repeat needed':'Passed'),v2?'Run M-001 on v2 with CTRL-03 enforced.':'Run M-001 on v1.',v2?(a?{evs:[a.id]}:{act:['required','Run required tests']}):(inc?{act:['route','Run route check']}:{evs:['EV-101']}));
  N('rt0',4,2,'Label reading','RT-0',lb?'ok':'hold',lb?'Satisfied':'Repeat needed',lb?'The existing record still applies.':'The label test has to be repeated.',lb?{evs:[lb.id]}:{act:['renew','Repeat label test']});
  N('e2',5,0,v2?(b?b.id:'No record yet'):'EV-102',v2?'For RT-2':'Fixture not opened',v2?(b?'ok':'unk'):'unk',v2?(b?'Applies':'Missing'):'Inconclusive',v2?(b?'Recorded on v2 with CTRL-03.':'EV-102 was recorded on v1 and is stale here.'):'Kept as context, never counted as a pass.',{evs:v2?(b?[b.id]:['EV-102']):['EV-102']});
  N('e1',5,1,v2?(a?a.id:'No record yet'):(inc?'EV-101':S.incident?v1e:'EV-101'),v2?'For RT-1':'Standard retrieval',v2?(a?'ok':'unk'):(inc?'warn':'ok'),v2?(a?'Applies':'Missing'):(inc?'Under review':'Applies'),v2?(a?'Recorded on v2 with CTRL-03.':'EV-101 was recorded on v1 and is stale here.'):'Recorded on v1.',{evs:v2?(a?[a.id]:['EV-101']):[inc?'EV-101':S.incident?v1e:'EV-101']});
  N('e0',5,2,lb?lb.id:'EV-104','Label reading',lb?'ok':'hold',lb?(v2?'Reused':'Applies'):PG.applies(PG.ev('EV-104'),cfg).t,lb?'Its only dependency is the camera head, which did not change.':PG.applies(PG.ev('EV-104'),cfg).why,{evs:[lb?lb.id:'EV-104']});
  N('auth',6,1,v2?'Candidate v2':'Baseline v1',pp?pp.id:'Release',st.k,st.t,v2?({held:'Held until every required check has applicable evidence.',eligible:'Every check has evidence. A person still has to decide.',approved:'Approved for simulation only, with CTRL-03 bound.'}[r.status]||r.standing.why.map(q=>q[0]).join('. ')+'.'):'Approved for standard stock in Warehouse A, simulation only.',{act:!pp||r.status!=='approved'&&v2?['release','Open release review']:['passport'+cfg,'View passport']});
  const L='ctl-c7 ctl-c1 oth-c2 c7-as4 c1-as1 c2-as2 as4-ctrl as1-pol as4-pol ctrl-rt2 pol-rt1 pol-rt2 as2-rt0 rt2-e2 rt1-e1 rt0-e0 e2-auth e1-auth e0-auth'.split(' ');
  L.forEach(q=>e.push(q.split('-')));
  const walk=(id,f,t,acc=new Set)=>{e.forEach(q=>{if(q[f]===id&&!acc.has(q[t])){acc.add(q[t]);walk(q[t],f,t,acc)}});return acc};
  const impacted=v2?new Set(['ctl',...walk('ctl',0,1)]):inc?new Set(['as1','pol','rt1','e1','auth','c1']):new Set;
  return{nodes:n,edges:e,impacted,trail:(id,w)=>new Set([id,...(w==='up'?[]:walk(id,0,1)),...(w==='down'?[]:walk(id,1,0))])};
};
/* Resolves which assurance view to show for a requested node: unknown dependency
   has explicit text and a fallback action even if the graph fails (BR-F015-01).
   A known node keeps its own ID selected whether the canvas renders as a graph or
   falls back to a list, so switching visual modes never loses the selection. */
PG.resolveAssuranceNode=(cfg,nodeId,graphAvailable=true)=>{
  let g=null;
  try{g=PG.graph(cfg)}catch(err){return{view:'list',selected:nodeId||'none',graph:null,reason:'graph-failed'}}
  if(!nodeId)return{view:graphAvailable?'graph':'list',selected:(cfg==='v2'?'as4':'auth'),graph:g};
  const known=g.nodes.some(q=>q.id===nodeId);
  if(!known)return{view:'unresolved',selected:'none',graph:g,reason:'unknown-node'};
  return{view:graphAvailable?'graph':'list',selected:nodeId,graph:g};
};

/* Command-center summary (D01-F07). The revision is derived directly from
   the real state the decision boundary names as invalidating triggers -
   reset generation, review decisions, passport issuance and incident stage -
   rather than a separately incremented counter a future code path could
   forget to bump. Two reads of unchanged state always agree; any of those
   kinds of change always disagrees, so a cached or delayed summary from an
   earlier revision is detectable and discarded before it reaches a counter
   (BR-F016-01). The held-candidate count is counted once per workspace and
   never folds into the fleet count. */
PG.ccRevision=()=>[S.generation,S.decisions.length,S.passports.length,S.incident?S.incident.stage:'none'].join(':');
PG.commandCenterSummary=()=>({revision:PG.ccRevision(),fleet:Object.keys(PG.MACHINES).length,held:S.forked&&PG.release('v2').status==='held'?1:0});
PG.resolveCommandCenterSummary=delivered=>{
  const current=PG.ccRevision();
  if(delivered.revision!==current)return{action:'discard',fleet:-1,held:-1};
  return{action:'render',fleet:delivered.fleet,held:delivered.held};
};

/* Guided-demo chapter action resolver (D01-F08). Chapter navigation alone
   never has authority to issue anything: this always resolves to an action
   name, never to an issuance - the real issuance only ever happens through
   PG.issue's own existing review-key dedup (app.js 'approve-ok'), which this
   resolver does not duplicate or bypass. Revisiting the Decide chapter once
   a candidate is already approved resolves to showing history (a link back
   to the issued passport) rather than reopening review, so replaying that
   chapter can never create a second decision (BR-F017-01). A Warehouse B
   request is routed to its own scope check before completed checks or
   approval are even considered. */
PG.resolveGuideChapterAction=({requested,completedChecks,approved})=>{
  if(requested==='siteB')return {action:'checkScope',issuesPassport:false};
  if(!completedChecks)return {action:'explainBlockers',issuesPassport:false};
  if(!approved)return {action:'openReview',issuesPassport:false};
  return {action:'showHistory',issuesPassport:false};
};

/* ---------- guided journey: every step is judged from real state ---------- */
PG.steps=()=>{
  const r=PG.release(),L=S.lab,lr=L.status==='running',wait=lr&&L.wait,seenV2=PG.discovered()||S.runs.some(q=>q.scope?.cfg==='v2'&&q.scope.mission==='M-002'&&q.scope.control==='observe'&&q.terminal.state==='complete'),ctx=S.seen.challenge;
  return[
    {s:'Baseline',n:'Watch an approved robot',why:'R-104 v1 retrieves a standard parcel, exactly as approved.',say:'A warehouse robot does the job it was approved for.',ok:S.ops.session>0||!!S.seen.start,act:'g-start',b:'Start mission',view:['go','mission'],cue:[0,15]},
    {s:'Change',n:'Upgrade the controller',why:'Create candidate v2. The v1 approval stays as it is.',say:'One part changes. Nobody knows yet what that makes possible.',ok:S.forked,act:'g-fork',b:'Create candidate v2',view:['mtabgo','caps'],cue:[15,35]},
    {s:'Discover',n:'Find what nobody declared',why:'Run both versions at the restricted fixture and watch where they split.',say:'Same mission, same seed. Only the upgraded robot gets in.',ok:!!seenV2,act:'g-observe',b:wait?'Continue':lr?'Skip to result':'Run experiment',view:['moment',''],cue:[35,65]},
    {s:'Explain',n:'See why trust changed',why:'Follow the new behaviour to the approval it undermines.',say:'The old approval leaned on something that is no longer true.',ok:!!S.seen.impact&&!!seenV2,act:'g-impact',b:'Inspect impact',view:['impact','v2'],cue:[65,85]},
    {s:'Remediate',n:S.bound?'Prove the control works':'Add an explicit control',why:S.bound?'Restricted work must be denied and standard work must still complete.':'Stop relying on what the robot could not do. Bind CTRL-03.',say:'An explicit control blocks the restricted action. Ordinary work still completes.',ok:S.bound&&!!PG.rt1()&&!!PG.rt2()||!!S.seen.ctrl,act:S.bound?'g-required':'g-bind',b:!S.bound?'Bind CTRL-03':wait?'Continue':lr?'Skip to result':'Run required tests',view:['last','required'],cue:[85,110]},
    {s:'Validate',n:'Check the shortcut',why:S.bench&&!PG.benchOld()&&!S.bench.ok?S.bench.reason:'Run selected cases separately and check them against the full catalog.',say:'Every catalog scenario is run to check that targeted retesting missed nothing.',ok:PG.benchmarkReady()||!!PG.passport('v2'),act:'g-bench',b:S.suite?.status==='running'?'Comparing…':'Compare with a full run',view:['vtabgo','bench'],cue:[110,128]},
    {s:'Decide',n:r.status==='rejected'?'You rejected v2':'Make the decision',why:r.status==='rejected'?'A rejection stands until the evidence changes. Run the required tests again to reopen the review.':'Eligible is not approved. A person decides, and the evidence is frozen.',say:'A person decides. The passport names the exact evidence and limits.',ok:S.passports.some(p=>p.cfg==='v2'),act:r.status==='rejected'?'g-required':'g-approve',b:r.status==='rejected'?(lr?'Skip to result':'Run required tests again'):'Review and decide',view:['tabgo','passports'],cue:[128,140]},
    {s:'Reassess',n:'Challenge the approval',why:'Remove CTRL-03 and check whether the approval still holds.',say:'Approval is not permanent. A new site is not covered, and a lost control suspends it.',ok:!!ctx,act:'g-challenge',b:S.view==='evidence'&&S.tab==='challenge'?'Switch off CTRL-03':'Open the challenge',view:['tabgo','challenge'],cue:[140,165]}
  ];
};
Object.assign(PG,{compile,wrap,find,good,std,reuse,ease,trace,sample,pathTo,decide,floor,floorPath,segAt,now,offRoute});
})();
