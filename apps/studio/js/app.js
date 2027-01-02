/* Actions, animation loop and wiring. */
(() => {
const PG=window.PG,$=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg'),toastEl=$('#toast');
let S=PG.S,twin=null,plan=null,flat3=false,dirty=true,wt=0,last=0,liveT=0,fitKey='',need=0,D=null;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<700;
PG.clock=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const WR=PG.sandbox(s=>{s.configs.v2={...s.configs.v1,ctl:'4.2.0'};return PG.produce(PG.scopeOf({cfg:'v2',mission:'M-002',control:'observe',env:'ENV-01',seed:42}))}),WP=WR.events.find(e=>e.type==='proposal').t;
try{twin=new PG.Twin();twin.onpan=()=>{if(S.follow){S.follow=false;dirty=true}};twin.onfit=()=>fit(false);twin.onlost=()=>{flat3=true;S.flat=true;dirty=true;toast('3D view stopped. Showing the 2D plan')}}catch(e){flat3=true}
plan=new PG.Plan();plan.onpan=()=>{if(S.follow){S.follow=false;dirty=true}};if(flat3)S.flat=true;
window.claude?.use?.('downloads').then(d=>D=d,()=>{});
const V=()=>S.entered&&S.view==='machines'?twin:(S.flat||!twin?plan:twin),wake=()=>{if(twin)twin.need=true;plan.need=true};
let toastT;function toast(t){toastEl.textContent=t;toastEl.className='on';clearTimeout(toastT);toastT=setTimeout(()=>toastEl.className='',3000)}
PG.invalidate=()=>{dirty=true;wake()};
PG.reportError=err=>toast(err?.message||'Execution failed. Retry the test.');
PG.compute=(job,extra)=>new Promise((resolve,reject)=>{
  const worker=new Worker('physics/worker.js',{type:'module'});
  const finish=(error,data)=>{clearTimeout(timer);worker.terminate();if(error)reject(Error(error));else resolve(data)};
  const timer=setTimeout(()=>finish('Simulation timed out. Retry the test.'),60000);
  worker.onmessage=({data})=>finish(data.error,data);
  worker.onerror=worker.onmessageerror=()=>finish('Simulation worker unavailable. No evidence added.');
  const state={...S,lab:{...S.lab,records:null},suite:null,bench:null,runs:[],audit:[]};
  try{worker.postMessage({job,state,...extra})}catch(e){finish(e.message)}
});
async function save(name,o){const t=typeof o==='string'?o:JSON.stringify(o,null,2);if(D)try{await D.save({filename:name,data:t});return toast(name+' saved')}catch(e){}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function copy(t){const f=()=>open(`<h2>Copy this JSON</h2><textarea id="cp" readonly rows="14">${PG.esc(t)}</textarea><div class="row end">${PG.btn('Close','close')}</div>`,'#cp');navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast('Copied as JSON'),f):f()}

/* ---------- render ---------- */
function render(){
  S=PG.S;PG.track();if(S.bound&&PG.rt1()&&PG.rt2())S.seen.ctrl=1;
  document.body.className=S.entered?'in '+(S.guide?'g ':'')+(S.wide&&S.view==='mission'?'wide ':'')+(S.present?'presenting':''):'';
  PG.patch(app,S.entered?PG.V.shell():PG.V.welcome());
  const host=$(S.entered?'#host':'#host-w');
  [twin,plan].forEach(v=>{if(!v)return;const el=v===twin?[v.el,v.labels]:[v.box];if(v!==V()||!host){el.forEach(e=>e.remove());v.host=null}});
  if(host){const v=V();if(v){const m=S.entered&&S.view==='machines'?'stand':'floor';if(v.host&&v.host!==host)v.host=null;if(v.mode!==m)v.w=0;v.mount(host,{mode:m,wheel:S.view==='mission',touch:phone()?'pan-y':'none'})}
    else if(!host.firstChild)host.innerHTML='<p class="no3d">3D is unavailable in this browser. Every part is listed below.</p>'}
  const L=S.lab,k=[S.entered,S.view,S.flat,S.wide,S.ltab,S.present,L.setup,L.show,!!S.envDraft,JSON.stringify(S.view==='lab'?L.lanes.map(l=>l.mission):'')].join();if(k!==fitKey){fitKey=k;need=2}
  document.querySelectorAll('.seg').forEach(q=>{if(q.scrollWidth>q.clientWidth+2){const b=q.querySelector('[aria-pressed=true]');if(b)q.scrollLeft=b.offsetLeft-q.offsetLeft-24}});
  dirty=false;live();
}
const nPanes=()=>S.entered&&S.view==='lab'?(S.lab.show==='both'?S.lab.lanes.length:1):1;
function region(){if(!S.entered)return[2,1.5,48,25];if(S.view==='lab')return S.lab.lanes.some(l=>l.mission==='M-002')?[3,3,47.5,18.5]:[3,6,34,19];return null}
function fit(sm){const v=V();if(!v||S.view==='machines'&&S.entered)return;
  if(v===twin){if(!sm)v.goal=null;v.n=nPanes();if(!v.size())return;v.resized=false;
    if(S.lab.zoomed&&S.view==='lab'&&S.entered)return close(true);
    if(S.entered&&phone()&&!fit.all){S.follow=true;v.view={az:.24,el:.9,d:S.view==='lab'?27:38,x:20,y:0,z:14};v.need=true}else v.home(region(),sm&&!calm)}
  else{if(phone())S.follow=false;S.lab.zoomed&&S.view==='lab'?v.home([30,1.5,48.5,13.5]):v.home(S.view==='lab'?[1,2,48.5,22]:S.entered?[-3,-6.5,50.5,33]:null)}}

/* ---------- scene description ---------- */
const lab=(id,sub)=>`<b>${id}</b>${sub?`<span>${sub}</span>`:''}`;
function runPane(r,t,cfg,o={}){const a=PG.at(r,t),g=r.events.find(e=>e.gate),k=g?Math.max(0,Math.min(1,(t-g.t)*3))*(t<g.t+7?1:Math.max(0,8-(t-g.t)))*.42:0,v=r.events.find(e=>e.tone==='viol'),e=r.scope.env;
  return{plan:r.plan,planKey:JSON.stringify(r.plan),env:e,target:r.scope.mission==='M-001'?[e.bay[0],e.bay[1]-1.55]:null,gate:k,alert:v&&t>v.t&&t<v.t+9?1:0,crateGone:r.scope.mission==='M-002'&&!a.carry&&r.obs.some(q=>q.cargo==='crate'&&q.timeMs<=t*1000),focus:S.entered&&S.follow?a:null,robots:[{...a,kind:'atlas',id:'R-104',color:PG.COL[cfg],trail:t>0?PG.trackTo(r,t):null,label:lab('R-104',o.sub||cfg),cls:o.sub?'':cfg,sel:!!o.sub,short:'R-104 '+cfg}]}}
function panes(){
  if(!S.entered)return[runPane(WR,wt,'v2',{sub:'v2 candidate'})];
  if(S.view==='lab'){const L=S.lab,P=PG.laneRecs().filter(Boolean).map(r=>runPane(r,L.t,r.scope.cfg));return L.show==='both'||P.length<2?P:[P[+L.show]]}
  const c=PG.now(),a=PG.floor('R-104',c),b=PG.floor('R-105',c),n=S.incident,al=n&&c>=n.t&&S.ops.status!=='complete'&&!['recovering','closed'].includes(n.stage),r4=S.robot!=='R-105';
  return[{plan:S.ops.status==='idle'&&!r4?null:PG.PLAN[r4?'M-001':'M-010'],planKey:r4?'M-001':'M-010',alert:al,dev:n&&!n.rec?PG.devPath(PG.floorPath('R-104',c)):null,focus:S.follow?(r4?a:b):null,robots:[
    {...a,kind:'atlas',id:'R-104',sel:r4,color:PG.COL.v1,trail:PG.floorPath('R-104',c),label:lab('R-104',al?'Off route':'Atlas'),cls:al?'bad':'',act:'robot',short:'R-104'},
    {...b,kind:'relay',id:'R-105',sel:!r4,color:PG.COL.relay,trail:PG.floorPath('R-105',c),label:lab('R-105','Relay'),act:'robot',short:'R-105'}]}];
}
/* ---------- per-frame text ---------- */
const put=(k,v,st)=>document.querySelectorAll(`[data-live="${k}"]`).forEach(e=>{if(st)e.style.width=v;else if(e.textContent!==v)e.textContent=v});
function live(){
  if(!S.entered){const q=wt<WP-1?['The controller was upgraded','R-104 is sent to the restricted fixture as a test']:wt<WP+4?['Can it open restricted storage?','Run the RS-1 contact test to find out']:['Which checks must run again?','Preview only · review the evidence in the lab'];put('wcap',q[0]);put('wsub',q[1]);return}
  if(S.present){const z=S.pz,c=PG.steps()[z.i].cue;put('pclk',PG.fmt(z.t)+' of 2:45');put('pcue',`This chapter: ${PG.fmt(c[0])} to ${PG.fmt(c[1])}`)}
  if(S.view==='mission'){const id=S.robot==='R-105'?'R-105':'R-104',c=PG.now(),o=PG.floor(id,c);put('oclk',PG.fmt(c));put('phase',PG.phase(o)+(o.carry==='parcel'&&o.phase!=='pick'&&o.phase!=='drop'?' with the parcel':''));put('spd',o.speed.toFixed(1)+' m/s');put('pos',o.x.toFixed(1)+' east, '+o.z.toFixed(1)+' south');put('dst',PG.floorPath(id,c).reduce((a,p,i,q)=>i?a+Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]):0,0).toFixed(0)+' m');put('age',S.ops.status==='idle'?'No session yet.':S.ops.replay!=null?'Replaying a recorded moment.':S.ops.playing?'Observed now.':'Last observed at '+PG.fmt(c)+'.');
    const r=PG.floor('R-104',c);put('off',PG.offRoute(r.x,r.z,PG.PLAN['M-001']).toFixed(1)+' m');put('prog',Math.min(100,c/33*100)+'%',1);const s=$('#opsScrub');if(s&&(document.activeElement!==s||S.ops.playing))s.value=c}
  if(S.view==='lab'&&S.ltab==='run'&&!S.envDraft){const L=S.lab;put('lclk',PG.fmt(L.t));PG.laneRecs().forEach((r,i)=>{if(r)put('lane'+i,L.status==='ready'?'Ready':r.events.filter(q=>q.t<=L.t).pop()?.text||'')});const s=$('#labScrub');if(s)s.value=L.t;
    document.querySelectorAll('.tcols li[data-t]').forEach(li=>{const f=L.status==='ready'||L.t<+li.dataset.t;if(li.classList.contains('fut')&&!f&&L.status==='running')dirty=true;li.classList.toggle('fut',f)})}
}
function frame(t){
  const dt=Math.min(.1,(t-last)/1000||0);last=t;requestAnimationFrame(frame);
  if(!S.entered){if(!calm&&wt<WR.T-6){wt+=dt*1.5;wake()}}
  else{const was=S.ops.playing||S.lab.playing;if(PG.tickOps(dt))dirty=true;
    if(S.lab.playing){const st=S.lab.status,sp=S.lab.split;if(PG.tickLab(dt)){dirty=true;if(S.view==='lab'){if(sp!==S.lab.split)S.lab.split?S.auto&&PG.split()?.gate&&close():S.lab.status==='running'&&home();if(st==='running'&&S.lab.status==='done')finish()}}}
    if(PG.tickSuite(dt))dirty=true;if(S.present&&S.pz.run)S.pz.t+=dt;watch();if(was)wake()}
  if(dirty)render();
  const v=V();
  if(v&&v.host){
    if(need){need=0;fit(false)}
    const mach=S.entered&&S.view==='machines',al=S.entered&&S.view==='mission'&&S.incident&&!['recovering','closed'].includes(S.incident.stage)&&!calm;
    if(v===twin&&(v.host.clientWidth!==v.w||v.host.clientHeight!==v.h))v.need=true;
    if(v.need||al||v.goal){if(mach){const q=twin.drawStand({robot:S.robot,cfg:S.robot==='R-104'?S.cfg:'v1',comp:S.comp,explode:S.explode,changed:S.cfg==='v2'&&S.robot==='R-104'?PG.changedParts()[0]:null,dt});if(q)leads(q)}else{const P=panes();if(P.length)v.draw(P,{authority:S.entered?S.authority:true,dt,time:t/1000,top:S.entered&&S.view==='lab'?98:34})}}
  }
  if(t-liveT>90){liveT=t;live()}
}
/* camera: move in when it matters, move back when it is over */
const RS={az:.62,el:.6,d:17,x:40.4,y:0,z:6.7};
function close(now){const v=V();S.follow=false;S.lab.zoomed=true;if(v===twin){const g={...RS,d:v.stack&&nPanes()>1?15:17};calm||now?v.view=g:v.goal=g}else v.home([30,1.5,48.5,13.5]);v.need=true}
function home(){need=0;S.lab.zoomed=false;const v=V();if(phone()&&v===twin){S.follow=true;v.goal={az:.24,el:.9,d:S.view==='lab'?27:38,x:20,y:0,z:14}}else fit(true)}
function finish(){const p=PG.split();S.lab.split=false;S.lab.setup=false;if(!p||!p.gate)return home();S.lab.t=p.t+3.2;S.lab.zoomed=true;close()}
let stage=null;
function watch(){const n=S.incident,st=n&&!n.rec?n.stage:null;if(st===stage)return;const was=stage;stage=st;if(S.view!=='mission'||!S.auto)return;const v=V();
  if(st==='detected'&&v===twin){const p=PG.floor('R-104');S.follow=true;const g={az:.42,el:.72,d:phone()?26:25,x:p.x,y:0,z:p.z};calm?v.view=g:v.goal=g;dirty=true}
  else if(was&&(st==='closed'||!st)){S.follow=phone();home();dirty=true}}
function leads(q){const g=$('#leads'),h=g?.parentNode;if(!h)return;const b=h.getBoundingClientRect(),st=$('#host').getBoundingClientRect();let o='';for(const id in q){const p=$('#pin-'+id);if(!p||!p.offsetWidth)continue;const r=p.getBoundingClientRect(),lf=p.classList.contains('lf'),x=(lf?r.right:r.left)-b.left,y=r.top+r.height/2-b.top,tx=q[id][0]+st.left-b.left,ty=q[id][1]+st.top-b.top,on=p.getAttribute('aria-pressed')==='true';o+=`<path class="${on?'on':''}" d="M${x} ${y}H${x+(lf?18:-18)}L${tx} ${ty}"/><circle class="${on?'on':''}" cx="${tx}" cy="${ty}" r="${on?4.5:3}"/>`}g.innerHTML=o}

/* ---------- actions ---------- */
/* Scoped origin descriptor: what Back/Forward restores for a view. selection is the
   one thing each screen keys its focus on; generation guards against restoring a
   selection that reset has since invalidated. */
const selectionFor=v=>({mission:S.robot,machines:S.robot,incident:S.incSel,evidence:S.ev})[v]??null;
const restoreSelection=(route,selection)=>{if(selection==null)return;if(route==='mission'||route==='machines')S.robot=selection;else if(route==='incident')S.incSel=selection;else if(route==='evidence')S.ev=selection};
const go=v=>{
  // The entry being left keeps its own generation: a reset must never relabel an
  // older entry as current just because leaving it happens to come after the reset.
  const prevGen=history.state&&history.state.generation!=null?history.state.generation:S.generation;
  try{history.replaceState({route:S.view,selection:selectionFor(S.view),scrollY:$('#main')?.scrollTop||0,generation:prevGen},'')}catch(e){}
  if(v!==S.view){S.follow=phone();S.view=v;S.wide=false;S.focus=null}
  dirty=true;
  try{history.pushState({route:v,selection:selectionFor(v),scrollY:0,generation:S.generation},'','#'+v)}catch(e){}
  setTimeout(()=>$('#main')?.scrollTo(0,0),0)
};
let back=null;function open(html,focus){if(!dlg.open)back=document.activeElement;dlg.innerHTML=html;if(!dlg.open)dlg.showModal();$(focus)?.focus()}
dlg.addEventListener('close',()=>{const id=back?.id;(id&&$('#'+CSS.escape(id))||(back?.isConnected?back:$('#main')))?.focus?.()});
const down=sel=>setTimeout(()=>$(sel)?.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'}),160);
const ready=()=>Object.assign(S.lab,{t:0,done:[],pending:false,skipRequested:false,records:null,snaps:null,status:'ready',playing:false,split:false,wait:false,zoomed:false,replay:null});
function preset(id,start){const p=PG.PRESETS.find(q=>q.id===id);Object.assign(S.lab,{lanes:PG.clone(p.lanes),preset:id,q:'',setup:true});ready();S.ltab='run';S.envDraft=null;go('lab');if(start)runLab()}
async function runLab(){const L=S.lab;if(L.pending)return;if(L.lanes.some(l=>l.cfg==='v2')&&!S.forked)return;ready();
  const token=L.lanes.map(l=>PG.scopeOf(l));
  Object.assign(L,{snaps:token,status:'running',playing:false,pending:true});
  PG.invalidate();
  try{
    const {records}=await PG.compute('lab',{scopes:token});
    if(PG.S.lab!==L||L.snaps!==token)return;
    L.records=records;L.pending=false;
  }catch(err){
    if(PG.S.lab===L&&L.snaps===token){ready();PG.reportError(err);PG.invalidate()}
    return;
  }
  Object.assign(L,{snaps:token,status:'running',playing:true,waited:false,guided:S.guide||S.present,setup:!(S.guide||S.present)&&L.setup});S.ltab='run';L.snaps.forEach(s=>PG.aud('experiment',`Run started: ${s.cfg}, ${PG.MISSIONS[s.mission].name.toLowerCase()}, ${s.control==='enforce'?'CTRL-03 enforced':'observe only'}`,{link:['go','lab']}));if(S.view==='lab')home();if(L.skipRequested)skip();PG.invalidate()}
const skip=()=>{const L=S.lab;if(L.pending){L.skipRequested=true;return}L.waited=true;L.wait=false;L.t=1e4;L.playing=true;PG.tickLab(0);if(S.view==='lab')finish()};
const pair=(q1,q2)=>{const f=q=>[...S.runs].reverse().find(r=>r.scope&&r.terminal.state==='complete'&&r.origin!=='simulator recording'&&q(r.scope)),a=f(q1),b=f(q2);return a&&b?[a,b]:null};
function replay(R,t){Object.assign(S.lab,{lanes:R.map(r=>({cfg:r.scope?.cfg||r.cfg,mission:r.scope?.mission||r.mission,control:r.scope?.control||r.control,env:r.scope?.env.id||'ENV-01',seed:r.scope?.seed||42})),preset:'',snaps:null,pending:false,records:null,status:'replay',replay:R.map(r=>r.id),done:[],t:t??0,playing:t==null,split:false,wait:false,zoomed:false,setup:false});S.ltab='run';S.envDraft=null;go('lab');fitKey=''}
const fork=o=>{if(S.forked)return;S.configs.v2={...S.configs.v1,ctl:'4.2.0',...o};S.forked=true;S.cfg='v2';S.robot='R-104';S.comp='ctl';S.draftCfg=null;S.all=false;PG.aud('configuration','Candidate v2 created. v1 is unchanged',{from:'controller '+S.configs.v1.ctl,to:'controller '+S.configs.v2.ctl,link:['mtabgo','conf']});toast('Candidate v2 created. v1 is unchanged')};
const chal=(t,o)=>{S.seen.challenge=1;PG.aud('challenge',t,{link:['tabgo','challenge'],...o})};
const suite=k=>{const all=PG.CATALOG.map(c=>c.id);if(k==='sel')PG.startSuite(PG.selection().filter(x=>x.sel).map(x=>x.s.id),'ctrl','sel');else if(k==='rt')PG.startSuite(['SC-01','SC-06'],'ctrl','rt');else PG.startSuite(all,k,'all')};
const A={
  launch:m=>{S.entered=true;S.guide=m==='guide';if(phone())S.tlOpen=false;if(m==='studio'){S.all=true;go('machines')}else go('mission')},welcome:()=>{S.entered=false;S.present=false;wt=0},go,guide:()=>S.guide=!S.guide,
  workspace:()=>open(PG.V.dlgWork(),'#wsReset'),reset:()=>open(PG.V.dlgReset(),'#resetOk'),'reset-ok':()=>{dlg.close();PG.reset();S=PG.S;if(flat3)S.flat=true;stage=null;go('mission');need=2;toast('Workspace reset')},close:()=>dlg.close(),
  /* presenter */
  present:()=>{S.present=!S.present;if(S.present){const i=PG.steps().findIndex(x=>!x.ok);S.pz={i:i<0?7:i,t:0,run:false};S.wide=false;S.lab.setup=false;if(i<=0)i?A.tabgo('challenge'):go('mission')}},'pres-nav':d=>{const st=PG.steps(),i=S.pz.i+ +d;if(!st[i]||+d>0&&!st[S.pz.i].ok)return;S.pz.i=i;if(st[i].ok)A[st[i].view[0]](st[i].view[1])},'pres-time':()=>S.pz.run=!S.pz.run,'pres-zero':()=>{S.pz.t=0;S.pz.run=false},
  /* views */
  flat:()=>{if(flat3)return toast('3D is unavailable in this browser');S.flat=!S.flat},zoom:k=>V().zoom(+k),home:()=>{S.follow=false;fit.all=true;S.lab.zoomed=false;fit(true)},fixture:()=>close(),follow:()=>{S.follow=!S.follow;S.lab.zoomed=false;if(S.follow&&V()===twin&&twin.view.d>34)twin.goal={...twin.view,d:S.view==='lab'?26:30}},authority:()=>S.authority=!S.authority,wide:()=>S.wide=!S.wide,noop:()=>{},
  /* mission control */
  robot:id=>{S.robot=id;if(id==='R-105'&&['cam','arm','grp'].includes(S.comp))S.comp='ctl'},
  start:k=>{S.robot='R-104';if(S.incident&&S.incident.stage!=='closed')return toast('Resolve the open incident first');const m2=k==='m2',d=PG.decide({where:'floor',cfg:'v1',cfgApproved:['approved','review'].includes(PG.standing(PG.passport('v1')).s),site:'Warehouse A',asset:m2?'controlled':'standard'});
    if(d.r!=='allow'){S.ops.denied=d;PG.log('policy',`${m2?'M-002':'M-001'} ${d.r==='hold'?'held':'denied'}: ${d.rule}. Nothing was sent`,{tone:'denied'});PG.aud('command',`${m2?'Restricted':'Standard'} mission ${d.r==='hold'?'held':'denied'} on the floor. Nothing was sent`,{actor:'Policy',why:d.why,link:['go','mission']});return}
    S.ops.scenario=k==='fault'?'fault':'normal';stage=null;PG.startMission();S.seen.start=1;PG.aud('command','Standard mission started on the floor',{actor:'Demo operator',link:['go','mission']})},
  undeny:()=>S.ops.denied=null,'cmd-ok':()=>{if(S.ops.cmd?.state==='proposed')PG.approveCmd()},'cmd-no':()=>{if(S.ops.cmd?.state==='proposed')PG.rejectCmd()},'cmd-again':k=>{if(k==='recover')PG.proposeRecover()},
  'ops-play':()=>{const o=S.ops;if(o.status==='idle')return A.start('normal');if(!o.playing&&o.status==='complete'&&o.replay==null)o.replay=0;o.playing=!o.playing},'ops-speed':()=>S.ops.speed={1:2,2:4,4:1}[S.ops.speed],'ops-latest':()=>{S.ops.replay=null},tl:()=>S.tlOpen=!S.tlOpen,filter:k=>S.filter=k,
  'ops-seek':a=>{const [t,r]=a.split(',');S.robot=r;S.ops.replay=+t;S.ops.playing=false;const v=V();if(v===twin&&!S.follow){const p=PG.floor(r,+t);S.follow=true;v.goal={...v.view,d:Math.min(v.view.d,34),x:p.x,z:p.z}}},
  incsel:id=>{S.incSel=id;S.focus=null},'inc-seek':t=>{S.focus=+t},
  /* machines */
  allm:()=>{S.all=true},machine:id=>{S.robot=id;S.all=false;S.mtab='parts';S.comp='ctl';go('machines')},cfg:a=>{const [r,v]=a.split(',');S.robot=r;if(r==='R-104')S.cfg=v;S.comp='ctl'},comp:c=>S.comp=c,cap:c=>S.cap=c,mtab:t=>S.mtab=t,mtabgo:t=>{S.all=false;S.robot='R-104';if(S.forked)S.cfg='v2';S.mtab=t;go('machines')},
  fork:a=>{fork();if(a!=='stay'){S.mtab=a==='conf'?'conf':'parts';go('machines')}},editcfg:()=>S.draftCfg={ctl:'4.2.0',grp:'FW 1.4'},dropcfg:()=>S.draftCfg=null,savecfg:()=>{const d=S.draftCfg;if(!PG.CTL_OPTIONS.find(o=>o[0]===d.ctl)?.[2])return;fork({...d});S.mtab='conf'},
  discardv2:()=>{delete S.configs.v2;S.forked=false;S.bound=false;S.cfg='v1';ready();PG.aud('configuration','Candidate v2 discarded before any test',{link:['mtabgo','conf']})},
  manifest:c=>save(`R-104-${c}-paibom.json`,PG.manifest('R-104',c)),maniimport:()=>open(PG.V.dlgImport('mani'),'#ij'),importrun:()=>open(PG.V.dlgImport('run'),'#ij'),
  'import-ok':k=>{const t=$('#ij').value,o=$('#iout');if(k==='run'){const r=PG.importRun(t);if(r.err){o.innerHTML=`<p class="err">${PG.esc(r.err)}</p>`;return}dlg.close();toast(r.id+' imported as an unverified recording')}else{const r=PG.checkManifest(t);o.innerHTML=r.err.length?`<ul class="err">${r.err.map(e=>`<li><code>${PG.esc(e[0])}</code> ${PG.esc(e[1])}</li>`).join('')}</ul>`:`<p><b>${PG.esc(r.head)}</b></p>${r.diff?.length?`<ul class="plain">${r.diff.map(d=>`<li>${PG.esc(d)}</li>`).join('')}</ul>`:''}${r.note?`<p class="fine">${PG.esc(r.note)}</p>`:''}${r.cand?PG.btn('Create a candidate from this','regcand','',{cls:'pri'}):r.add?PG.btn('Register it','regadd','',{cls:'pri'}):''}`;S.reg.res=r}},
  regform:o=>{S.reg.form=o||null;S.reg.res=null},regmode:m=>{S.reg.mode=m;S.reg.res=null},regcheck:()=>S.reg.res=S.reg.mode==='json'?PG.checkManifest(S.reg.txt):PG.checkManual(),regclear:()=>Object.assign(S.reg,{q:'',site:'all',st:'all'}),
  regadd:()=>{const a=S.reg.res?.add;if(!a||S.extra.some(x=>x.id===a.id))return;S.extra.push(a);PG.aud('configuration',`${a.id} registered. Capabilities unknown, not assessed`,{link:['machine',a.id]});S.reg.form=null;S.reg.res=null;if(dlg.open)dlg.close();S.all=true;go('machines');toast(a.id+' registered')},regcand:()=>{const c=S.reg.res?.cand;if(!c)return;fork(c);S.reg.form=null;S.reg.res=null;if(dlg.open)dlg.close();S.mtab='conf';go('machines')},
  /* lab */
  preset:id=>preset(id),'lab-new':()=>preset('upgrade'),setup:()=>S.lab.setup=!S.lab.setup,show:k=>S.lab.show=k,'lane-one':()=>{S.lab.lanes.length=1;S.lab.preset='';S.lab.show='both';ready()},'lane-two':()=>{S.lab.lanes.push({...S.lab.lanes[0]});S.lab.preset='';ready()},siteruns:site=>{const e=S.envs.find(x=>x.site===site);Object.assign(S.lab,{lanes:[{cfg:'v2',mission:'M-001',control:'enforce',env:e.id,seed:42},{cfg:'v2',mission:'M-002',control:'enforce',env:e.id,seed:42}],preset:'',q:'Nothing recorded at Warehouse A tells us how v2 behaves here.',setup:true});ready();S.ltab='run';go('lab')},
  'lab-run':runLab,'lab-go':()=>{const L=S.lab;L.wait=false;L.playing=true;if(S.view==='lab')home()},'lab-play':()=>{const L=S.lab;if(L.wait)return A['lab-go']();if(!L.playing&&L.status==='replay'){const m=Math.max(...PG.laneRecs().map(r=>r.cut??r.T));if(L.t>=m)L.t=0}L.playing=!L.playing},'lab-speed':()=>S.lab.speed={1:2,2:4,4:1}[S.lab.speed],'lab-skip':skip,
  'lab-stop':()=>{const L=S.lab;if(L.pending){ready();return toast('Cancelled before simulation completed')}L.snaps.forEach((s,i)=>{if(!L.done[i])PG.recordRun(s,{cut:+L.t.toFixed(2),record:L.records?.[i],label:L.label})});ready();toast('Stopped early. Kept as inconclusive')},
  'lab-step':()=>{const L=S.lab,t=PG.laneRecs().flatMap(r=>r.events.map(e=>e.t)).filter(t=>t>L.t+.05).sort((a,b)=>a-b)[0];L.wait=false;if(t==null){if(L.status==='running')skip();return}L.t=t+.02;if(L.status==='running'){L.waited=true;L.playing=true;PG.tickLab(0)}L.playing=false},'lab-seek':t=>{S.lab.t=+t+.05;S.lab.playing=false},
  replay:id=>{const r=S.runs.find(q=>q.id===id);if(r)replay([r])},saverun:id=>save(id+'.json',PG.toContract(S.runs.find(q=>q.id===id))),
  'moment-here':()=>{const p=PG.split();if(!p)return;const L=S.lab;L.playing=false;L.t=p.t+3.2;if(L.wait){L.t=p.t-1;L.wait=false;L.waited=false;L.playing=true}p.gate?close():0},
  moment:()=>{const p=pair(s=>s.cfg==='v1'&&s.mission==='M-002'&&s.control==='observe',s=>s.cfg==='v2'&&s.mission==='M-002'&&s.control==='observe');if(!p){const d=PG.discovered(),r=d&&S.runs.find(q=>q.ev===d.id);if(!r)return preset('upgrade');replay([r],r.events.find(e=>e.text==='Latch opens')?.t+.1);S.lab.zoomed=true;return}replay(p,0);S.lab.t=PG.split().t+3.2;S.lab.zoomed=true},
  momentat:a=>{const [id,t]=a.split(','),r=S.runs.find(q=>q.id===id);replay([r],+t+.1);S.lab.zoomed=+t>15&&+t<40},last:()=>{const p=pair(s=>s.cfg==='v2'&&s.mission==='M-002'&&s.control==='enforce',s=>s.cfg==='v2'&&s.mission==='M-001'&&s.control==='enforce');if(p)replay(p,1e3);S.lab.t=60},
  ltab:t=>S.ltab=t,ltabgo:t=>{S.ltab=t;go('lab')},vtab:t=>S.vtab=t,vtabgo:t=>{S.ltab='bench';S.vtab=t;go('lab')},cell:a=>S.sc=a.split(','),cellgo:a=>{S.sc=a.split(',');S.vtab='cov';down('.cvw')},
  suite,suite1:a=>{const [id,t]=a.split(',');PG.startSuite([id],t,'one')},'suite-stop':PG.stopSuite,'bench-run':()=>{S.br=null;PG.startSuite(PG.CATALOG.map(c=>c.id),'ctrl','bench');if(calm)PG.tickSuite(0,1)},'bench-skip':()=>PG.tickSuite(0,1),benchrow:id=>S.br=id,savebench:()=>save('benchmark-comparison.json',{limits:'Simulation only. Case execution time excludes startup and UI. Costs unmeasured.',...S.bench}),
  'env-edit':id=>{const e=PG.clone(PG.env(id));e.name+=' (edited)';S.envDraft={from:id,e,u:[]}},'env-cancel':()=>S.envDraft=null,'env-undo':()=>{const d=S.envDraft;if(d.u.length)d.e=d.u.pop()},'env-revert':()=>{const d=S.envDraft;d.u.push(PG.clone(d.e));d.e={...PG.clone(PG.env(d.from)),name:d.e.name}},
  'env-save':()=>{const d=S.envDraft;if(PG.envProblems(d.e).length)return;const id='ENV-'+String(S.envs.length+1).padStart(2,'0');S.envs.push({...PG.clone(d.e),id,seed:false});S.envDraft=null;S.lab.lanes.forEach(l=>l.env=id);S.lab.preset='';ready();PG.aud('experiment',`Environment ${id} saved: ${d.e.name}`,{link:['go','lab']});toast(`${id} saved. Both branches now use it`)},
  /* assurance and policy */
  impact:c=>{S.cfg=c;S.atab='impact';S.node=c==='v2'?'as4':!PG.cleared('v1')?'as1':'auth';S.gmode='impact';S.seen.impact=1;go('assurance')},node:n=>{S.node=n},gcfg:c=>{S.cfg=c;S.node=null},gmode:m=>S.gmode=m,gview:g=>S.gview=g,gz:d=>S.gz=Math.max(1,Math.min(2,S.gz+(d==='+'?.25:-.25))),trail:w=>S.gt=S.gt===w?null:w,atab:t=>S.atab=t,
  asm:a=>{S.asm=a;S.asmDraft=null},asmgo:a=>{S.asm=a;S.asmDraft=null;S.atab='asm';go('assurance')},asmtests:a=>{S.vf={q:a,kind:'all',st:'all'};A.vtabgo('catalog')},'asm-edit':id=>{const a=S.asms.find(q=>q.id===id);S.asmDraft=PG.clone({name:a.name,cat:a.cat,owner:a.owner,on:a.on,deps:a.deps,tests:a.tests})},'asm-cancel':()=>S.asmDraft=null,
  'asm-save':()=>{const a=S.asms.find(q=>q.id===S.asm);if(PG.asmProblems(S.asmDraft,a).length)return;a.hist.push({v:a.v,name:a.name});Object.assign(a,S.asmDraft,{v:a.v+1});S.asmDraft=null;PG.aud('policy',`${a.id} is now version ${a.v}`,{actor:a.owner,link:['asmgo',a.id]});toast(`${a.id} version ${a.v} saved`)},
  bind:()=>{if(!S.forked)return;S.bound=true;PG.aud('policy','CTRL-03 bound to candidate v2',{link:['ptabgo','ctl']});toast('CTRL-03 bound to candidate v2')},unbind:()=>{if(PG.passport('v2'))return;S.bound=false;PG.aud('policy','CTRL-03 unbound from candidate v2',{link:['ptabgo','ctl']});toast('CTRL-03 unbound. v2 is held')},
  ptab:t=>S.ptab=t,ptabgo:t=>{S.ptab=t;go('policies')},draft:v=>{const p=S.policies.find(q=>q.v===+v)||PG.policy();S.draft=PG.clone({rules:p.rules,missing:p.missing});S.ptab='edit'},discard:()=>S.draft=null,'rule-add':()=>{const d=S.draft,n=Math.max(0,...d.rules.map(x=>+x.id.slice(1)||0))+1;d.rules.push({id:'R'+n,cfg:'any',site:'Warehouse A',asset:'',perm:'deny',ctl:''})},'rule-del':i=>S.draft.rules.splice(+i,1),
  publish:()=>open(PG.V.dlgPublish(),'#publishOk'),'publish-ok':()=>{if(!S.draft||PG.policyProblems(S.draft).length)return;const c=PG.policy();c.status='Superseded';S.policies.push({v:c.v+1,status:'Published',by:'Demo policy owner',at:PG.clock(),...S.draft});S.draft=null;S.ptab='lib';S.seen.challenge=S.passports.some(p=>p.cfg==='v2')?1:S.seen.challenge;dlg.close();PG.aud('policy',`POL-02 v${c.v+1} published`,{actor:'Demo policy owner',from:'v'+c.v,to:'v'+(c.v+1),link:['ptabgo','lib']});toast(`POL-02 v${c.v+1} published. Passports are under review`)},
  /* evidence and decisions */
  evidence:id=>{S.ev=id;S.tab='ledger';S.evf={q:'',cfg:'all',result:'all',use:'all'};if(dlg.open)dlg.close();go('evidence');if(innerWidth<900)down('.ed-d')},'ev-sel':id=>{S.ev=id;if(innerWidth<900)down('.ed-d')},'evf-clear':()=>S.evf={q:'',cfg:'all',result:'all',use:'all'},tab:t=>S.tab=t,tabgo:t=>{S.tab=t;go('evidence')},review:c=>{S.open=c;S.tab='release';S.seen.release=1;if(S.view!=='evidence')go('evidence')},
  approve:c=>{const r=PG.release(c);if(!r.ready||r.status==='approved')return;S.rk=PG.reviewKey(c);open(PG.V.dlgApprove(c),'#ack')},'approve-ok':c=>{if(!$('#ack')?.checked)return;const id=PG.issue(c,S.rk);if(!id)return open(PG.V.dlgApprove(c),'#ack');dlg.close();S.tab='passports';go('evidence');toast(`${id} issued for simulation only`)},reject:c=>open(PG.V.dlgApprove(c,'reject'),'#rj'),'reject-ok':c=>{const w=$('#rj').value.trim();if(!w)return;if(S.rk!==PG.reviewKey(c))return open(PG.V.dlgApprove(c),'#ack');const d=PG.reject(c,w);dlg.close();toast(d+' recorded: rejected')},
  'stale-demo':c=>{const k=S.rk;PG.renew('EV-104');S.evidence.find(e=>e.id==='EV-104');S.asms.find(a=>a.id==='AS-02').v++;PG.aud('policy','AS-02 changed while a review was open',{actor:'Another demo user',link:['asmgo','AS-02']});S.rk=k;open(PG.V.dlgApprove(c),'#ack')},
  revoke:c=>open(PG.V.dlgRevoke(c),'#rj'),'revoke-ok':c=>{const w=$('#rj').value.trim();if(!w)return;PG.revoke(c,w);S.seen.challenge=1;dlg.close();toast(`${c} passport revoked`)},renew:id=>{const n=PG.renew(id);toast(`Test repeated. ${n} recorded`)},
  ctx:k=>{const x=S.ctx,tg=(a,id)=>a.includes(id)?a.filter(q=>q!==id):[...a,id];if(k==='site'){S.req=S.req==='Warehouse A'?'Warehouse B':'Warehouse A';chal(S.req==='Warehouse B'?'Asked for v2 to work at Warehouse B. Not covered':'Withdrew the Warehouse B request')}if(k==='control'){x.control=!x.control;chal(x.control?'CTRL-03 switched back on':'CTRL-03 switched off')}if(k==='cam'){x.cam=x.cam?null:'HW 2.1';chal(x.cam?'Camera replaced with HW 2.1':'Camera HW 2.0 restored')}if(k==='expired'){x.expired=tg(x.expired,'EV-104');chal(x.expired.includes('EV-104')?'EV-104 expired on the demo clock':'EV-104 is in date again')}if(k==='lost'){x.lost=tg(x.lost,'EV-105');chal(x.lost.includes('EV-105')?'EV-105 marked as missing':'EV-105 restored')}},
  'ctx-reset':()=>{S.req='Warehouse A';Object.assign(S.ctx,{control:true,cam:null,expired:[],lost:[]});chal('All challenge conditions put back')},afall:()=>S.af='all',saveaudit:()=>save('physicalguard-activity.json',{illustrative:true,entries:S.audit}),
  copy:id=>copy(PG.passportJSON(id)),savepass:id=>save(id+'.json',PG.passportJSON(id)),
  /* guided journey */
  'g-start':()=>{go('mission');A.start('normal')},'g-fork':()=>{fork();S.mtab='parts';go('machines')},'g-observe':()=>S.lab.wait?A['lab-go']():S.lab.status==='running'?skip():preset('upgrade',1),'g-impact':()=>A.impact('v2'),'g-bind':()=>{A.bind();S.cfg='v2';S.node='ctrl';S.atab='impact';go('assurance')},'g-required':()=>S.lab.wait?A['lab-go']():S.lab.status==='running'?skip():preset('required',1),
  'g-bench':()=>{if(S.suite?.kind==='bench'&&S.suite.status==='running')return PG.tickSuite(0,1);A.vtabgo('bench');A['bench-run']()},'g-approve':()=>{A.review('v2');A.approve('v2')},'g-challenge':()=>{if(S.view==='evidence'&&S.tab==='challenge'){if(S.ctx.control)A.ctx('control')}else A.tabgo('challenge')},'g-fault':()=>{go('mission');S.ops.speed=1;A.start('fault')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled||!A[b.dataset.act])return;A[b.dataset.act](b.dataset.arg);S=PG.S;dirty=true;wake()});
const LIM={reg:S=>S.reg,vf:S=>S.vf,evf:S=>S.evf,asmf:S=>S.asmf};
document.addEventListener('change',e=>{const d=e.target.dataset,k=d.chg,a=d.arg,v=e.target.type==='checkbox'?e.target.checked:e.target.value;
  if(d.file&&e.target.files?.[0]){const f=e.target.files[0];if(f.size>2e6)return toast('That file is larger than 2 MB');f.text().then(t=>{if(d.file==='#ij')$('#ij').value=t;else{S.reg.txt=t;S.reg.res=PG.checkManifest(t)}dirty=true});return}
  if(d.env){envSet(d.env,v);return}if(!k)return;
  if(k==='lane'){const [i,f]=a.split(',');S.lab.lanes[i][f]=f==='seed'?+v:v;S.lab.preset='';ready()}else if(k==='env'){envSet(a,v)}else if(k==='pol')S.pol[a]=v;else if(LIM[k])LIM[k](S)[a]=v;else if(k==='regm')S.reg.m[a]=v;else if(k==='dcfg')S.draftCfg[a]=v;else if(k==='caponly')S.capOnly=v;else if(k==='vopt')S.vopt[a]=v;else if(k==='rf')S.lab.rf=v;else if(k==='af')S.af=v;else if(k==='evt')S.evt=v;else if(k==='dmiss')S.draft.missing=v;
  else if(k==='rule'){const [i,f]=a.split(','),r=S.draft.rules[i];r[f]=v;if(r.perm!=='allow')r.ctl=''}else if(k==='asmd')S.asmDraft[a]=v;else if(k==='asmck'){const [f,x]=a.split(','),q=S.asmDraft[f];S.asmDraft[f]=v?[...q,x]:q.filter(y=>y!==x)}else if(k==='pref'){S[a]=v||a==='flat'&&flat3}
  else if(k==='ack'){const b=$('#approveOk');if(b)b.disabled=!v;return}dirty=true;wake()});
document.addEventListener('input',e=>{const d=e.target.dataset,k=d.in,v=e.target.value;if(d.chg2){const b=$('#rejectOk');if(b)b.disabled=!v.trim();return}if(d.env==='name'){S.envDraft.e.name=v;dirty=true;return}if(!k)return;
  if(k==='ops-scrub'){const o=S.ops;o.replay=+v>=o.clock-.06?null:+v;o.playing=false}else if(k==='inc-scrub')S.focus=+v;else if(k==='lab-scrub'){S.lab.t=+v;S.lab.playing=false}else if(k==='explode')S.explode=+v;else if(k==='label'){S.lab.label=v;return}else if(k==='q'){S.lab.q=v;return}
  else{const p=k.split('.');let o=S;while(p.length>1)o=o[p.shift()];o[p[0]]=v}if(k!=='explode')dirty=true;wake()});
/* environment editor: typed values and dragging share one path */
function envSet(k,v,drag){const d=S.envDraft;if(!d)return;if(!drag)d.u.push(PG.clone(d.e));const [f,i]=k.split('.'),n=x=>x===''?NaN:Math.round(+x*2)/2;if(f==='aisle')d.e.bay[1]=+v;else if(i!=null)d.e[f][i]=n(v);else d.e[f]=v;dirty=true}
let H=null;document.addEventListener('pointerdown',e=>{const h=e.target.closest?.('[data-h]');if(!h||!S.envDraft)return;H=h.dataset.h;S.envDraft.u.push(PG.clone(S.envDraft.e));e.preventDefault()});
document.addEventListener('pointermove',e=>{if(!H||!S.envDraft)return;const svg=$('#envsvg'),m=svg.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);if(H.startsWith('zone'))envSet('zone.'+H[4],H[4]==='0'?p.x:p.y,1);else if(H==='bay'){envSet('bay.0',p.x,1);envSet('aisle',PG.AISLES.reduce((a,b)=>Math.abs(b[0]-p.y)<Math.abs(a[0]-p.y)?b:a)[0],1)}else{envSet(H+'.0',p.x,1);envSet(H+'.1',p.y,1)}});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>H=null));
document.addEventListener('keydown',e=>{if(dlg.open)return;if(e.key==='Escape'){if(S.present)A.present();else if(S.wide)S.wide=false;else return;dirty=true}
  if(e.code==='Space'&&S.entered&&(e.target===document.body||e.target.id==='main')){e.preventDefault();if(S.view==='mission')A['ops-play']();if(S.view==='lab'&&S.ltab==='run'&&!S.envDraft)S.lab.status==='ready'?runLab():S.lab.status!=='done'&&A['lab-play']();dirty=true}
  if(S.present&&e.target===document.body){if(e.key==='ArrowRight')A['pres-nav'](1);if(e.key==='ArrowLeft')A['pres-nav'](-1);dirty=true}});
const known=v=>v==='incident'||PG.NAV.some(n=>n[0]===v);
/* A real history navigation (Back/Forward) fires popstate with our descriptor.
   hashchange also fires alongside it when the hash differs; skip there once popstate
   already restored it, so only a hash typed or edited by hand falls through to it. */
addEventListener('popstate',e=>{
  const desc=e.state;
  if(!desc||!known(desc.route)){const v=location.hash.slice(1);if(known(v)){S.entered=true;S.view=v;S.focus=null;dirty=true}return}
  if(desc.generation!==S.generation){S.entered=true;S.view='mission';S.focus=null;dirty=true;toast('The workspace was reset since that page. Showing the current one');return}
  S.entered=true;S.view=desc.route;S.focus=null;restoreSelection(desc.route,desc.selection);dirty=true;
  setTimeout(()=>{const m=$('#main');if(m)m.scrollTop=desc.scrollY||0},0);
});
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(history.state&&(history.state.route===v||history.state.generation!==S.generation))return;if(known(v)&&v!==S.view){S.entered=true;S.view=v;S.focus=null;dirty=true}});
addEventListener('resize',()=>{fit.all=false;need=1;wake()});
/* keep the session when a new version of this page is published */
const hot=window.claude?.hot;hot?.snapshot?.(()=>PG.clone(PG.S));
const boot=d=>{if(d&&d.v)PG.load(d);S=PG.S;if(flat3)S.flat=true;const v=location.hash.slice(1);if(known(v)){S.entered=true;S.view=v}render();requestAnimationFrame(frame)};
hot?.ready?hot.ready(boot):boot(hot?.data);
PG.debug={touch(){S=PG.S;dirty=true;wake()},A,twin,plan,fit,get wt(){return wt},set wt(v){wt=v}};
})();
