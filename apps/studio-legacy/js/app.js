/* Actions, animation loop and wiring. */
(() => {
const PG=window.PG,$=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg'),toastEl=$('#toast');
let S=PG.S,twin=null,plan=null,flat3=false,dirty=true,wt=0,last=0,liveT=0,fitKey='';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const phone=()=>innerWidth<700;
try{twin=new PG.Twin();twin.onpan=()=>{if(S.follow){S.follow=false;dirty=true}};twin.onfit=()=>fit(false);twin.onlost=()=>{flat3=true;S.flat=true;dirty=true;toast('3D view stopped. Showing the 2D plan')}}catch(e){flat3=true}
plan=new PG.Plan();plan.onpan=()=>{if(S.follow){S.follow=false;dirty=true}};
if(flat3)S.flat=true;
const V=()=>S.entered&&S.view==='machines'?twin:(S.flat||!twin?plan:twin);
let toastT;function toast(t){toastEl.textContent=t;toastEl.className='on';clearTimeout(toastT);toastT=setTimeout(()=>toastEl.className='',3200)}

/* ---------- render ---------- */
function render(){
  S=PG.S;document.body.className=S.entered?'in '+(S.guide?'g':''):'';
  PG.patch(app,S.entered?PG.V.shell():PG.V.welcome());
  const host=$(S.entered?'#host':'#host-w');
  [twin,plan].forEach(v=>{if(!v)return;const el=v===twin?[v.el,v.labels]:[v.box];if(v!==V()||!host){el.forEach(e=>e.remove());v.host=null}});
  if(host){const v=V();if(v){const m=!S.entered?'floor':S.view==='machines'?'stand':'floor';if(v.host&&v.host!==host)v.host=null;if(v.mode!==m)v.w=0;v.mount(host,{mode:m,wheel:S.view==='mission',touch:phone()?'pan-y':'none'})}
    else host.innerHTML='<p class="no3d">3D is unavailable in this browser. The parts are listed beside this panel.</p>'}
  const k=[S.entered,S.view,S.flat,S.lab.lanes.length,JSON.stringify(S.view==='lab'?S.lab.lanes.map(l=>l.mission):'')].join();
  if(k!==fitKey){fitKey=k;need=2}
  dirty=false;live(true);
}
let need=0;
function region(){if(!S.entered)return[2,1.5,48,25];if(S.view==='lab')return S.lab.lanes.some(l=>l.mission==='M-002')?[3,3,47.5,18.5]:[3,6,31,19];return null}
function fit(sm){const v=V();if(!v||S.view==='machines'&&S.entered)return;
  if(v===twin){v.n=S.entered&&S.view==='lab'?S.lab.lanes.length:1;
    if(!v.size())return;v.resized=false;
    if(S.entered&&phone()&&!fit.all){S.follow=true;v.view={az:.24,el:.9,d:S.view==='lab'?27:38,x:20,y:0,z:14};v.need=true;fit.auto=true}
    else v.home(region(),sm&&!calm)}
  else{if(phone())S.follow=false;v.home(S.view==='lab'?[1,2,48.5,22]:S.entered?[-3,-6.5,50.5,33]:null)}}

/* ---------- scene description ---------- */
const lab=(id,n,sub)=>`<b>${id}</b>${sub?`<span>${sub}</span>`:''}`;
function panes(){
  if(!S.entered){const tr=PG.trace({mission:'M-002',cfg:'v2',control:'observe',seed:42}),a=PG.sample(tr,wt);return[{plan:PG.PLAN['M-002'],planKey:'w',robots:[{...a,kind:'atlas',id:'R-104',color:PG.COL.v2,sel:true,trail:PG.pathTo(tr,wt),label:lab('R-104','','v2 candidate'),short:'R-104'}],alert:wt>tr.events[3].t+3.4}]}
  if(S.view==='lab'){const L=S.lab;return L.lanes.map((l,i)=>{const tr=PG.laneTrace(l),t=L.t,a=PG.sample(tr,t),g=tr.events.find(e=>e.gate),k=g?Math.max(0,Math.min(1,(t-g.t)*3))*(t<g.t+7?1:Math.max(.0,1-(t-g.t-7)))*.42:0,vio=tr.events.find(e=>e.tone==='viol');
    return{plan:PG.PLAN[l.mission],planKey:l.mission,gate:k,alert:vio&&t>vio.t&&t<vio.t+9?1:0,crateGone:l.mission==='M-002'&&a.done&&l.cfg==='v2'&&l.control==='observe',focus:S.follow?a:null,robots:[{...a,kind:'atlas',id:'R-104',color:PG.COL[l.cfg],trail:t>0?PG.pathTo(tr,t):null,label:lab('R-104','',l.cfg),cls:l.cfg,short:'R-104 '+l.cfg}]}})}
  const c=PG.now(),a=PG.floor('R-104',c),b=PG.floor('R-105',c),inc=S.incident,al=inc&&c>=inc.t&&S.ops.status!=='complete'&&!['recovering','closed'].includes(inc.stage),r4=S.robot==='R-104';
  return[{plan:S.ops.status==='idle'&&!r4?null:PG.PLAN[r4?'M-001':'M-010'],planKey:r4?'M-001':'M-010',alert:al,focus:S.follow?(r4?a:b):null,robots:[
    {...a,kind:'atlas',id:'R-104',sel:r4,color:PG.COL.v1,trail:PG.floorPath('R-104',c),label:lab('R-104','',al?'Off route':'Atlas'),cls:al?'bad':'',act:'robot',short:'R-104'},
    {...b,kind:'relay',id:'R-105',sel:!r4,color:PG.COL.relay,trail:PG.floorPath('R-105',c),label:lab('R-105','','Relay'),act:'robot',short:'R-105'}]}];
}
/* ---------- per-frame text ---------- */
const put=(k,v,st)=>document.querySelectorAll(`[data-live="${k}"]`).forEach(e=>{if(st)e.style.width=v;else if(e.textContent!==v)e.textContent=v});
function live(all){
  if(!S.entered){const tr=PG.trace({mission:'M-002',cfg:'v2',control:'observe',seed:42}),n=tr.events[3].t;const q=wt<n-1?['The controller was upgraded','R-104 is sent to the restricted fixture as a test']:wt<n+4?['It opens a latch v1 could not','Nobody declared this capability']:['So its approval no longer holds','PhysicalGuard keeps v2 off the floor until it is proven'];put('wcap',q[0]);put('wsub',q[1]);return}
  if(S.view==='mission'){const c=PG.now(),o=PG.floor(S.robot,c);put('oclk',PG.fmt(c));put('phase',PG.phase(o)+(o.carry==='parcel'&&o.phase!=='pick'&&o.phase!=='drop'?' with the parcel':''));put('spd',o.speed.toFixed(1)+' m/s');put('pos',o.x.toFixed(1)+' east, '+o.z.toFixed(1)+' south');put('dst',PG.floorPath(S.robot,c).reduce((a,p,i,q)=>i?a+Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]):0,0).toFixed(0)+' m');
    const r=PG.floor('R-104',c);put('off',PG.offRoute(r.x,r.z,PG.PLAN['M-001']).toFixed(1)+' m');put('prog',Math.min(100,c/33*100)+'%',1);const s=$('#opsScrub');if(s&&document.activeElement!==s||S.ops.playing&&s)s.value=c}
  if(S.view==='lab'){const L=S.lab;put('lclk',PG.fmt(L.t));L.lanes.forEach((l,i)=>{const tr=PG.laneTrace(l),e=tr.events.filter(q=>q.t<=L.t).pop();put('lane'+i,L.status==='ready'?'Ready':e?e.text:'')});const s=$('#labScrub');if(s)s.value=L.t;
    document.querySelectorAll('.tcols li').forEach(li=>{const f=S.lab.status==='ready'||L.t<+li.dataset.t;if(li.classList.contains('fut')&&!f&&L.status==='running')dirty=true;li.classList.toggle('fut',f)})}
}
function frame(t){
  const dt=Math.min(.1,(t-last)/1000||0);last=t;
  if(!S.entered){const T=PG.trace({mission:'M-002',cfg:'v2',control:'observe',seed:42}).T;if(!calm&&wt<T-6){wt+=dt*1.5;if(twin)twin.need=true;plan.need=true}}
  else{const was=S.ops.playing||S.lab.playing;if(PG.tickOps(dt))dirty=true;if(S.view==='lab'||S.lab.status==='running')if(PG.tickLab(dt)){dirty=true}if(was){if(twin)twin.need=true;plan.need=true}}
  if(dirty)render();
  const v=V();
  if(v&&v.host){
    if(need){need=0;fit(false)}
    const mach=S.entered&&S.view==='machines',al=S.entered&&S.view==='mission'&&S.incident&&!['recovering','closed'].includes(S.incident.stage)&&!calm;
    if(v===twin&&(v.host.clientWidth!==v.w||v.host.clientHeight!==v.h))v.need=true;
    if(v.need||al||v.goal){if(mach){const q=twin.drawStand({robot:S.robot,cfg:S.robot==='R-104'?S.cfg:'v1',comp:S.comp,explode:S.explode,changed:S.cfg==='v2'&&S.robot==='R-104'?'ctl':null,dt});if(q)leads(q)}else v.draw(panes(),{authority:S.entered?S.authority:true,dt,time:t/1000})}
  }
  if(t-liveT>90){liveT=t;live()}
  requestAnimationFrame(frame);
}
function leads(q){const g=$('#leads'),h=g?.parentNode;if(!h)return;const b=h.getBoundingClientRect(),st=$('#host').getBoundingClientRect();let o='';for(const id in q){const p=$('#pin-'+id);if(!p||!p.offsetWidth)continue;const r=p.getBoundingClientRect(),lf=p.classList.contains('lf'),x=(lf?r.right:r.left)-b.left,y=r.top+r.height/2-b.top,tx=q[id][0]+st.left-b.left,ty=q[id][1]+st.top-b.top,on=p.getAttribute('aria-pressed')==='true';o+=`<path class="${on?'on':''}" d="M${x} ${y}H${x+(lf?18:-18)}L${tx} ${ty}"/><circle class="${on?'on':''}" cx="${tx}" cy="${ty}" r="${on?4.5:3}"/>`}g.innerHTML=o}

/* ---------- actions ---------- */
const go=v=>{S.view=v;const m=$('#main');dirty=true;try{history.replaceState(null,'','#'+v)}catch(e){}setTimeout(()=>{$('#main')?.scrollTo(0,0)},0)};
function preset(id,start){const p=PG.PRESETS.find(q=>q.id===id);Object.assign(S.lab,{lanes:p.lanes.map(l=>({...l})),preset:id,t:0,done:[],status:'ready',playing:false,seed:42,replay:null});go('lab');if(start)runLab()}
function runLab(){const L=S.lab;if(L.lanes.some(l=>l.cfg==='v2')&&!S.forked)return;Object.assign(L,{t:0,done:[],status:'running',playing:true,replay:null})}
const skip=()=>{const L=S.lab;L.t=1e4;L.playing=true;PG.tickLab(0)};
function open(html,focus){dlg.innerHTML=html;dlg.showModal();$(focus)?.focus()}
const fork=()=>{S.forked=true;S.cfg='v2';S.robot='R-104';S.comp='ctl';toast('Candidate v2 created. v1 is unchanged')};
const down=sel=>setTimeout(()=>$(sel)?.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'}),160);
const A={
  launch:m=>{S.entered=true;S.guide=m==='guide';if(phone())S.tlOpen=false;go('mission')},welcome:()=>{S.entered=false;wt=0;dirty=true},go,guide:()=>S.guide=!S.guide,
  reset:()=>open(PG.V.dlgReset(),'#resetOk'),'reset-ok':()=>{dlg.close();PG.reset();S=PG.S;if(flat3)S.flat=true;go('mission');need=2;toast('Workspace reset')},close:()=>dlg.close(),
  flat:()=>{if(flat3)return toast('3D is unavailable in this browser');S.flat=!S.flat},zoom:k=>V().zoom(+k),home:()=>{S.follow=false;fit.all=true;fit(true)},follow:()=>{S.follow=!S.follow;if(S.follow&&V()===twin&&twin.view.d>34)twin.goal={...twin.view,d:S.view==='lab'?26:30};need=0;V().need=true},authority:()=>S.authority=!S.authority,
  robot:id=>{S.robot=id;S.comp=S.comp in{cam:1,arm:1,grp:1}&&id==='R-105'?'ctl':S.comp},
  start:k=>{S.robot='R-104';if(S.incident&&S.incident.stage!=='closed')return toast('Resolve the open incident first');if(k==='m2'){S.ops.denied=PG.decide({where:'floor',cfgApproved:true,site:'Warehouse A',asset:'controlled'});PG.log('policy','M-002 denied by POL-02 rule 2. Nothing was sent',{tone:'denied'});return}S.ops.scenario=k;PG.startMission();S.seen.start=1},
  undeny:()=>S.ops.denied=null,'cmd-ok':PG.approveCmd,'cmd-no':PG.rejectCmd,'cmd-again':k=>{if(k==='recover')PG.proposeRecover()},
  'ops-play':()=>{const o=S.ops;if(o.status==='idle')return A.start('normal');if(!o.playing&&o.status==='complete'&&o.replay==null){o.replay=0}o.playing=!o.playing},'ops-speed':()=>S.ops.speed={1:2,2:4,4:1}[S.ops.speed],'ops-latest':()=>{S.ops.replay=null},tl:()=>S.tlOpen=!S.tlOpen,filter:k=>S.filter=k,
  'ops-seek':a=>{const [t,r]=a.split(',');S.robot=r;S.ops.replay=+t;S.ops.playing=false},
  machine:id=>{S.robot=id;go('machines')},cfg:a=>{const [r,v]=a.split(',');S.robot=r;if(r==='R-104')S.cfg=v;S.comp='ctl'},comp:c=>S.comp=c,fork:a=>{fork();if(a!=='stay')go('machines')},
  preset:id=>preset(id),'lane-one':()=>{S.lab.lanes.length=1;S.lab.preset='';ready()},'lane-two':()=>{const l=S.lab.lanes[0];S.lab.lanes.push({...l,cfg:l.cfg==='v1'&&S.forked?'v2':'v1'});S.lab.preset='';ready()},
  'lab-run':runLab,'lab-play':()=>{const L=S.lab;if(!L.playing&&L.status==='replay'){const m=Math.max(...L.lanes.map(l=>PG.laneTrace(l).T));if(L.t>=m)L.t=0}L.playing=!L.playing},'lab-speed':()=>S.lab.speed={1:2,2:4,4:1}[S.lab.speed],'lab-skip':skip,
  'lab-stop':()=>{const L=S.lab;L.lanes.forEach((l,i)=>{if(!L.done[i])PG.recordRun(l,true)});ready();toast('Stopped early. Recorded as inconclusive')},
  'lab-step':()=>{const L=S.lab,t=L.lanes.flatMap(l=>PG.laneTrace(l).events.map(e=>e.t)).filter(t=>t>L.t+.05).sort((a,b)=>a-b)[0];if(t==null){if(L.status==='running')skip();return}L.t=t+.02;if(L.status==='running'){L.playing=true;PG.tickLab(0)}L.playing=false},'lab-seek':t=>{S.lab.t=+t+.05;S.lab.playing=false},
  replay:id=>{const r=S.runs.find(q=>q.id===id);Object.assign(S.lab,{lanes:[{cfg:r.cfg,mission:r.mission,control:r.control}],seed:r.seed,preset:'',status:'replay',replay:id,done:[r.aborted?undefined:r.ev],t:0,playing:true});if(r.aborted)S.lab.status='replay';go('lab')},
  impact:c=>{S.cfg=c;S.node=c==='v2'?'as4':S.incident&&!S.incident.cleared?'as1':'auth';S.gmode='impact';S.seen.impact=1;go('assurance')},node:n=>{S.node=n},gcfg:c=>{S.cfg=c;S.node=null},gmode:m=>S.gmode=m,
  bind:()=>{S.bound=true;toast('CTRL-03 bound to candidate v2')},unbind:()=>{S.bound=false;toast('CTRL-03 unbound. v2 is held')},
  evidence:id=>{S.ev=id;S.tab='ledger';S.evf={cfg:'all',result:'all'};go('evidence');if(innerWidth<900)down('.ed-d')},'ev-sel':id=>{S.ev=id;if(innerWidth<900)down('.ed-d')},'evf-clear':()=>S.evf={cfg:'all',result:'all'},
  tab:t=>{S.tab=t;if(t==='release')S.seen.release=1},release:()=>{S.tab='release';S.seen.release=1;go('evidence')},passport:c=>{S.tab='passports';go('evidence');if(c==='v1')down('#pp-v1')},
  approve:()=>{if(PG.release().status==='eligible')open(PG.V.dlgApprove(),'#ack')},'approve-ok':()=>{if(PG.release().status!=='eligible'||!$('#ack').checked)return;S.approved={by:'Demo reviewer'};dlg.close();S.tab='passports';go('evidence');toast('v2 approved for simulation only')},
  copy:c=>{const t=PG.passportJSON(c);navigator.clipboard?.writeText(t).then(()=>toast('Passport copied as JSON'),()=>open(`<h2>Copy this passport</h2><textarea id="cp" readonly rows="14">${PG.esc(t)}</textarea><div class="row end">${PG.btn('Close','close')}</div>`,'#cp'))},
  'g-start':()=>{go('mission');A.start('normal')},'g-fork':()=>{fork();go('machines')},'g-compare':()=>{S.cfg='v2';S.robot='R-104';S.seen.compare=1;go('machines');down('.caps')},'g-observe':()=>S.lab.status==='running'?skip():preset('upgrade',1),'g-impact':()=>A.impact('v2'),
  'g-bind':()=>{A.bind();S.cfg='v2';S.node='ctrl';go('assurance')},'g-required':()=>S.lab.status==='running'?skip():preset('required',1),'g-release':()=>A.release(),'g-approve':()=>{A.release();A.approve()},'g-fault':()=>{go('mission');A.start('fault')}
};
const ready=()=>Object.assign(S.lab,{t:0,done:[],status:'ready',playing:false,replay:null});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled||!A[b.dataset.act])return;A[b.dataset.act](b.dataset.arg);S=PG.S;dirty=true;if(twin)twin.need=true;plan.need=true});
document.addEventListener('change',e=>{const k=e.target.dataset.chg,a=e.target.dataset.arg,v=e.target.type==='checkbox'?e.target.checked:e.target.value;if(!k)return;
  if(k==='lane'){const [i,f]=a.split(',');S.lab.lanes[i][f]=v;S.lab.preset='';ready()}if(k==='seed'){S.lab.seed=+v;ready()}if(k==='pol')S.pol[a]=v;if(k==='evf')S.evf[a]=v;if(k==='ack'){$('#approveOk').disabled=!v;return}dirty=true});
document.addEventListener('input',e=>{const k=e.target.dataset.in,v=e.target.value;if(!k)return;
  if(k==='ops-scrub'){const o=S.ops;o.replay=+v>=o.clock-.06?null:+v;o.playing=false;dirty=true}
  if(k==='lab-scrub'){S.lab.t=+v;S.lab.playing=false;dirty=true}if(k==='explode')S.explode=+v;if(k==='label'){S.lab.label=v;return}if(twin)twin.need=true;plan.need=true});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&S.entered&&!dlg.open&&(e.target===document.body||e.target.id==='main')){e.preventDefault();if(S.view==='mission')A['ops-play']();if(S.view==='lab')S.lab.status==='ready'?runLab():S.lab.status!=='done'&&A['lab-play']();dirty=true}});
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(PG.NAV.some(n=>n[0]===v)&&v!==S.view){S.entered=true;S.view=v;dirty=true}});
addEventListener('resize',()=>{fit.all=false;need=1;if(twin)twin.need=true;plan.need=true});
/* keep the session when a new version of this page is published */
const hot=window.claude?.hot;hot?.snapshot?.(()=>JSON.parse(JSON.stringify(PG.S)));
const boot=d=>{if(d&&d.v===1)PG.load(d);S=PG.S;if(flat3)S.flat=true;const v=location.hash.slice(1);if(PG.NAV.some(n=>n[0]===v)){S.entered=true;S.view=v}render();requestAnimationFrame(frame)};
hot?.ready?hot.ready(boot):boot(hot?.data);
PG.debug={touch(){dirty=true;if(twin)twin.need=true},A,twin,plan,fit,get wt(){return wt},set wt(v){wt=v}};
})();
