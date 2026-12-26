/* 3D digital twin: one renderer that shows the floor, two synchronized branches, or a single machine on a stand.
   It only draws state it is given. It makes no decisions and simulates no physics. */
(() => {
const PG=window.PG,T=PG.SITE,C=PG.COL;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---------- floor painting, shared by the 3D floor ---------- */
function paintFloor(){
  const k=60,c=document.createElement('canvas');c.width=T.w*k;c.height=T.d*k;const g=c.getContext('2d'),r=rng(7);
  g.scale(k,k);g.fillStyle='#596b83';g.fillRect(0,0,T.w,T.d);
  for(let i=0;i<2600;i++){g.fillStyle=r()>.5?'rgba(255,255,255,.012)':'rgba(6,14,28,.014)';g.beginPath();g.ellipse(r()*T.w,r()*T.d,.1+r()*1.1,.05+r()*.6,r()*3,0,7);g.fill()}
  g.strokeStyle='rgba(8,16,30,.28)';g.lineWidth=.035;for(let x=6;x<T.w;x+=6){g.beginPath();g.moveTo(x,0);g.lineTo(x,T.d);g.stroke()}for(let z=6;z<T.d;z+=6){g.beginPath();g.moveTo(0,z);g.lineTo(T.w,z);g.stroke()}
  g.fillStyle='#4e6079';for(const [x,z,w,d] of T.lanes)g.fillRect(x,z,w,d);
  g.fillStyle='#e8c15a';
  const lane=(x,z,w,d)=>g.fillRect(x,z,w,d),y=.09;
  lane(11,3,y,26);lane(38.6,3,y,2.6);lane(38.6,9.4,y,19.6);lane(11,3,27.6,y);lane(11,28.9,27.7,y);
  [[3,6.3],[8.7,11.3],[13.7,16.3],[18.7,22.3],[24.7,25.8]].forEach(([a,b])=>{lane(14,a,y,b-a);lane(35.6,a,y,b-a);lane(14,a,21.7,y);lane(14,b,21.7,y)});
  lane(14,28.2,21.7,y);
  // staging
  const hatch=(x,z,w,d,col,s,a=1)=>{g.save();g.globalAlpha=a;g.beginPath();g.rect(x,z,w,d);g.clip();g.strokeStyle=col;g.lineWidth=.16;for(let i=-d;i<w+d;i+=s){g.beginPath();g.moveTo(x+i,z);g.lineTo(x+i-d,z+d);g.stroke()}g.restore()};
  const box=(x,z,w,d,col,l=.12)=>{g.strokeStyle=col;g.lineWidth=l;g.strokeRect(x,z,w,d)};
  const [sx,sz,sw,sd]=T.staging;box(sx,sz,sw,sd,'#eaf1f8');[[3.2,5],[3.2,8.2],[3.2,11.4],[6.2,12]].forEach(([a,b])=>box(a,b,2.4,2.2,'rgba(234,241,248,.45)',.06));
  const [cx,cz,cw,cd]=T.charging;box(cx,cz,cw,cd,C.teal);
  const q=T.cage;g.fillStyle='#4d4050';g.fillRect(q.x0,q.z0,q.x1-q.x0,q.z1-q.z0);
  hatch(38.7,q.door[0],1.3,3,'#ff7f88',.55,.95);box(q.x0,q.z0,q.x1-q.x0,q.z1-q.z0,'#ff7f88',.16);
  const txt=(s,x,z,h,col,rot=0)=>{g.save();g.translate(x,z);g.rotate(rot);g.fillStyle=col;g.font=`650 ${h}px Archivo, Arial, sans-serif`;g.textBaseline='middle';g.fillText(s,0,0);g.restore()};
  txt('Staging',6,5.6,1.05,'#eaf1f8');txt('Charging',3,27.1,.95,C.teal);
  txt('Restricted',40.4,10.3,.86,'#ffc3c7');txt('RS-1',40.4,11.3,.86,'#ffc3c7');
  txt('Docks',.6,1.7,1.05,'#c9d5e3');
  T.racks.forEach(r=>txt(r.name,14.5,r.z,1.15,'#c9d5e3'));
  g.strokeStyle='rgba(232,193,90,.75)';g.lineWidth=.1;[[12.5,5.2,-1],[37.2,20,-1],[12.5,20.5,1],[37.2,15,-1]].forEach(([x,z,d])=>{g.beginPath();g.moveTo(x-.45,z-d*.45);g.lineTo(x,z);g.lineTo(x+.45,z-d*.45);g.stroke()});
  return c;
}
/* flat strip along a route; dash>0 leaves gaps */
function ribbon(pts,w,dash=0,gap=0){
  const V=[],quad=(ax,az,bx,bz)=>{const l=Math.hypot(bx-ax,bz-az)||1,nx=-(bz-az)/l*w/2,nz=(bx-ax)/l*w/2;V.push(ax+nx,0,az+nz,bx+nx,0,bz+nz,ax-nx,0,az-nz,ax-nx,0,az-nz,bx+nx,0,bz+nz,bx-nx,0,bz-nz)};
  let off=0;const per=dash+gap;
  for(let i=1;i<pts.length;i++){let [ax,az]=pts[i-1],[bx,bz]=pts[i];const l=Math.hypot(bx-ax,bz-az);if(l<.01)continue;const ux=(bx-ax)/l,uz=(bz-az)/l;
    if(!dash){quad(ax-ux*w/2,az-uz*w/2,bx+ux*w/2,bz+uz*w/2);continue}
    let s=-off;while(s<l){const a=Math.max(0,s),b=Math.min(l,s+dash);if(b>a+.01)quad(ax+ux*a,az+uz*a,ax+ux*b,az+uz*b);s+=per}off=(l+off)%per}
  return new Float32Array(V);
}

class Twin{
  constructor(){
    const H=window.THREE;if(!H)throw new Error('3D library missing');
    this.el=document.createElement('canvas');this.el.className='twin';this.el.setAttribute('role','img');
    this.r=new H.WebGLRenderer({canvas:this.el,antialias:true,powerPreference:'high-performance'});
    this.r.shadowMap.enabled=true;this.r.shadowMap.type=H.PCFSoftShadowMap;this.r.toneMapping=H.ACESFilmicToneMapping;this.r.toneMappingExposure=1.32;this.r.setClearColor('#0b1220');this.r.autoClear=false;
    this.cam=new H.PerspectiveCamera(30,1,1,220);
    this.view={az:.24,el:.93,d:60,x:24,y:0,z:15};this.goal=null;this.labels=document.createElement('div');this.labels.className='labels';this.pool=[];
    this.buildFloor();this.buildStand();this.bind();
  }
  mat(c,o={}){return new THREE.MeshStandardMaterial({color:c,roughness:.72,metalness:.06,...o})}
  rbox(w,h,d,r,m){ // rounded in plan, bevelled on top
    const s=new THREE.Shape(),a=w/2-r,b=d/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5);s.absarc(a,-b,r,Math.PI*1.5,Math.PI*2);
    const e=Math.min(.03,h/4,r/2),g=new THREE.ExtrudeGeometry(s,{depth:h-2*e,bevelEnabled:true,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:5});g.rotateX(-Math.PI/2);g.translate(0,e,0);
    const q=new THREE.Mesh(g,m);q.castShadow=q.receiveShadow=true;return q}
  box(w,h,d,m,x=0,y=0,z=0){const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;return q}
  cyl(r1,r2,h,m,x=0,y=0,z=0,n=20){const q=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,n),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;return q}
  lights(s,span){
    s.add(new THREE.HemisphereLight('#cfe2ff','#28344a',1.35));
    const k=new THREE.DirectionalLight('#fff1dc',2.7);k.position.set(24-26,44,15+20);k.target.position.set(24,0,15);
    if(!span){k.position.set(-3,6,4);k.target.position.set(0,.6,0)}
    k.castShadow=true;const q=k.shadow.camera,v=span||3;q.left=-v;q.right=v;q.top=v*.8;q.bottom=-v*.8;q.near=1;q.far=span?110:20;k.shadow.mapSize.set(2048,2048);k.shadow.bias=-.0006;k.shadow.normalBias=.03;k.shadow.radius=3;
    s.add(k,k.target);const f=new THREE.DirectionalLight('#7fb0ff',.75);f.position.set(span?60:4,span?26:3,span?-20:-4);s.add(f);
  }
  buildFloor(){
    const s=this.floor=new THREE.Scene();s.fog=new THREE.Fog('#0b1220',95,175);this.lights(s,31);
    this.tex=new THREE.CanvasTexture(paintFloor());this.tex.colorSpace=THREE.SRGBColorSpace;this.tex.anisotropy=8;
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(T.w,T.d),this.mat('#ffffff',{map:this.tex,roughness:.85}));fl.rotation.x=-Math.PI/2;fl.position.set(T.w/2,0,T.d/2);fl.receiveShadow=true;s.add(fl);
    document.fonts?.load('650 20px Archivo').then(()=>{this.tex.image=paintFloor();this.tex.needsUpdate=true;this.need=true}).catch(()=>{});
    const dark=this.mat('#1b283b'),wall=this.mat('#5b6c84'),steel=this.mat('#3f6ea8',{metalness:.25,roughness:.5}),beam=this.mat('#e2873c',{roughness:.55}),deck=this.mat('#8794a6');
    const slab=this.box(T.w+1.2,.7,T.d+1.2,dark,T.w/2,-.36,T.d/2);s.add(slab);
    const yard=new THREE.Mesh(new THREE.PlaneGeometry(260,260),this.mat('#0e1726',{roughness:1}));yard.rotation.x=-Math.PI/2;yard.position.set(T.w/2,-.72,T.d/2);yard.receiveShadow=true;s.add(yard);
    // cutaway walls, north and west
    s.add(this.box(T.w+.6,2.6,.3,wall,T.w/2,1.3,-.15));
    for(let x=4;x<T.w;x+=8)s.add(this.box(.35,2.9,.5,this.mat('#6d7f99'),x,1.45,.1));
    const seg=[[0,T.docks[0]-1.6],[T.docks[0]+1.6,T.docks[1]-1.6],[T.docks[1]+1.6,T.docks[2]-1.6],[T.docks[2]+1.6,T.d]];
    seg.forEach(([a,b])=>s.add(this.box(.3,2.6,b-a,wall,-.15,1.3,(a+b)/2)));
    T.docks.forEach((z,i)=>{
      s.add(this.box(.12,i===1?.5:2.2,3.1,this.mat('#c4cfdb',{roughness:.5}),-.12,i===1?2.35:1.1,z));
      s.add(this.box(.34,.3,3.3,this.mat('#e8c15a'),-.15,2.62,z));
      if(i<2){const tr=this.rbox(7.5,2.9,2.7,.08,this.mat(i?'#dfe6ee':'#8fa3bd',{roughness:.5}));tr.position.set(-4.4,.1,z);s.add(tr);s.add(this.box(6.8,.5,2.2,dark,-4.4,-.35,z))}
    });
    // racks
    const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0);
    const inst=(g,m,list,cols)=>{const q=new THREE.InstancedMesh(g,m,list.length);list.forEach((l,i)=>{Q.setFromAxisAngle(up,l[6]||0);M.compose(new THREE.Vector3(l[0],l[1],l[2]),Q,new THREE.Vector3(l[3],l[4],l[5]));q.setMatrixAt(i,M);if(cols)q.setColorAt(i,new THREE.Color(cols[i]))});q.castShadow=q.receiveShadow=true;s.add(q)};
    const G=new THREE.BoxGeometry(1,1,1),posts=[],beams=[],decks=[],ct=[],cc=[],r=rng(42),tan=['#c79a63','#b98a55','#d3ab78','#a97c4b','#c9a274','#8fa6bf','#d9c3a0'];
    T.racks.forEach(k=>{const n=9,w=(k.x1-k.x0)/n;for(let i=0;i<=n;i++)for(const o of [-.55,.55])posts.push([k.x0+i*w,1.15,k.z+o,.1,2.3,.1]);
      for(const y of [.22,1.25]){for(const o of [-.55,.55])beams.push([(k.x0+k.x1)/2,y,k.z+o,k.x1-k.x0,.13,.07]);decks.push([(k.x0+k.x1)/2,y+.05,k.z,k.x1-k.x0,.05,1.08]);
        for(let i=0;i<n;i++)for(const o of [-.27,.27]){let x=k.x0+i*w+.2;while(x<k.x0+(i+1)*w-.5){const a=.38+r()*.42,h=.3+r()*.42,skip=r()<.14||(k.name==='B'&&i===4&&o>0&&y<1);if(!skip&&x+a<k.x0+(i+1)*w-.08){ct.push([x+a/2,y+.075+h/2,k.z+o,a-.03,h,.44,(r()-.5)*.08]);cc.push(tan[r()*tan.length|0])}x+=a+.04}}}});
    inst(G,steel,posts);inst(G,beam,beams);inst(G,deck,decks);inst(G,this.mat('#ffffff',{roughness:.9}),ct,cc);
    // staging pallets
    const pal=[],pc=[],pb=[];[[4.4,6.1,3],[4.4,9.3,2],[4.4,12.5,1],[7.4,13.05,0]].forEach(([x,z,n])=>{for(let j=-1;j<2;j++)pb.push([x,.07,z+j*.5,1.5,.12,.3]);for(let l=0;l<n;l++)for(const a of [-.36,.36])for(const b of [-.36,.36]){pal.push([x+a,.14+.27+l*.54,z+b,.68,.52,.68,(r()-.5)*.05]);pc.push(tan[r()*5|0])}});
    inst(G,this.mat('#a98a5e'),pb);inst(G,this.mat('#ffffff',{roughness:.9}),pal,pc);
    // chargers
    [[3.4,23],[3.4,25]].forEach(([x,z])=>{const c=this.rbox(.7,1.7,.8,.1,this.mat('#dbe4ee'));c.position.set(x,0,z);s.add(c);s.add(this.box(.03,.9,.12,new THREE.MeshBasicMaterial({color:C.teal}),x+.37,1,z));s.add(this.box(1.5,.05,1.1,this.mat('#1c2b3e'),x+1.5,.03,z))});
    // restricted fixture
    const q=T.cage,mesh=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.strokeStyle='#ffc6ca';g.lineWidth=5;g.strokeRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t})();
    const panel=(w,x,z,ry)=>{const t=mesh.clone();t.needsUpdate=true;t.repeat.set(w*3,2.3*3);const g=new THREE.Group(),p=new THREE.Mesh(new THREE.PlaneGeometry(w,2.3),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false}));p.position.y=1.2;g.add(p,this.box(w,.09,.09,red,0,2.35,0),this.box(w,.07,.07,red,0,.06,0));g.position.set(x,0,z);g.rotation.y=ry;s.add(g);return g},red=this.mat('#d8606b',{roughness:.5});
    const H=Math.PI/2;panel(7,43.5,3,0);panel(7,43.5,12,0);panel(9,47,7.5,H);panel(3,40,4.5,H);panel(3,40,10.5,H);this.door=panel(3,40.08,7.5,H);this.door.add(this.box(.12,.4,.16,this.mat('#ffe2a8'),-1.2,1.1,.05));
    [[40,3],[47,3],[40,12],[47,12],[40,6],[40,9]].forEach(([x,z])=>s.add(this.box(.16,2.5,.16,red,x,1.25,z)));
    const cr=[];[[46.2,4.2],[46.2,5.3],[45.1,4.2],[46.2,10.8],[45.1,10.8],[46.2,9.7]].forEach(([x,z],i)=>{const c=this.rbox(.85,.75,.85,.06,this.mat('#38445a',{metalness:.35,roughness:.4}));c.position.set(x,.05,z);s.add(c);if(i%2===0){const d=this.rbox(.85,.75,.85,.06,this.mat('#465470',{metalness:.35,roughness:.4}));d.position.set(x,.82,z);s.add(d)}});
    s.add(this.box(1.2,.7,1.6,this.mat('#76869c'),44.9,.35,7.5));this.crate=this.cargo('crate');this.crate.position.set(44.6,.72,7.5);this.crate.scale.setScalar(1.35);s.add(this.crate);
    this.gate=new THREE.Mesh(new THREE.BoxGeometry(.08,2.5,3.4),new THREE.MeshBasicMaterial({color:'#ff5f6b',transparent:true,opacity:0,depthWrite:false}));this.gate.position.set(39.55,1.25,7.5);s.add(this.gate);
    // authority layer
    this.auth=new THREE.Group();const zone=(x,z,w,d,c,o)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));p.rotation.x=-H;p.position.set(x+w/2,.02,z+d/2);this.auth.add(p)};
    T.lanes.forEach(l=>zone(...l,C.teal,.17));zone(...T.staging,C.teal,.17);zone(2.5,14.9,8.5,4.4,C.teal,.17);zone(0,0,1,1,C.hold,.26);this.zone=this.auth.children[this.auth.children.length-1];s.add(this.auth);
    // robots, paths, rings
    this.bots={atlas:this.robot('atlas',1.9),relay:this.robot('relay',1.9)};Object.values(this.bots).forEach(b=>s.add(b.g));
    const strip=(c,y,o)=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false}));m.position.y=y;m.frustumCulled=false;m.renderOrder=2;s.add(m);return m};
    this.plan=strip('#ffffff',.05,.85);this.dev=strip('#ff6b76',.085,1);this.block=new THREE.Group();[[24.2,7.2],[25.6,7.9]].forEach(([x,z],i)=>{for(let j=-1;j<2;j++)this.block.add(this.box(1.5,.12,.3,this.mat('#a98a5e'),x,.07,z+j*.5));[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]].forEach(([a,b])=>this.block.add(this.box(.66,.6+.3*i,.66,this.mat(i?'#c79a63':'#d3ab78'),x+a,.44+.15*i,z+b)))});[[21.8,6.7],[21.8,8.3],[28,6.7],[28,8.3]].forEach(([x,z])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(.24,.8,16),this.mat('#ff8a3c'));c.position.set(x,.4,z);c.castShadow=true;this.block.add(c)});s.add(this.block);this.obs=[strip(C.v1,.07,1),strip(C.relay,.065,.6)];this.cache=new Map;
    const ring=(a,b,c)=>{const m=new THREE.Mesh(new THREE.RingGeometry(a,b,56),new THREE.MeshBasicMaterial({color:c,transparent:true,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-H;m.position.y=.09;m.renderOrder=3;s.add(m);return m};
    this.mark=ring(.5,.72,C.warn);this.sel=ring(1.45,1.62,'#ffffff');this.alarm=ring(1.9,2.2,C.hold);
    const fan=new THREE.CircleGeometry(4.2,30,-.6,1.2);this.fan=new THREE.Mesh(fan,new THREE.MeshBasicMaterial({color:'#bfe9ff',transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));this.fan.rotation.x=-H;this.fan.position.y=.08;s.add(this.fan);
  }
  cargo(kind){const g=new THREE.Group();
    if(kind==='crate'){g.add(this.rbox(.42,.34,.42,.04,this.mat('#3a475e',{metalness:.4,roughness:.35})));g.add(this.box(.44,.07,.44,this.mat('#ff7f88'),0,.17,0))}
    else{g.add(this.box(.36,.3,.36,this.mat('#d3a469'),0,.15,0));g.add(this.box(.37,.02,.07,this.mat('#f0dcb8'),0,.295,0));g.add(this.box(.1,.12,.02,this.mat('#ffffff'),.08,.16,.18))}
    return g}
  robot(kind,scale){
    const g=new THREE.Group(),P={},J={},shell=()=>this.mat('#eef2f6',{roughness:.38}),dark=()=>this.mat('#27334a',{roughness:.5,metalness:.2}),metal=()=>this.mat('#9aa8bb',{metalness:.55,roughness:.35});
    const part=(id,dir,...m)=>{const q=new THREE.Group();if(m.length)q.add(...m);q.userData={id,dir};(P[id]=P[id]||[]).push(q);return q};
    const tyre=this.mat('#141b27',{roughness:.9}),led=new THREE.MeshBasicMaterial({color:C.v1});
    if(kind==='relay'){
      const b=this.rbox(1.15,.26,.8,.14,shell());b.position.y=.09;const sk=this.rbox(1.18,.08,.83,.14,dark());sk.position.y=.06;const strip=this.rbox(1.165,.035,.815,.14,led);strip.position.y=.17;
      const wh=[-.32,.32].flatMap(x=>[-.36,.36].map(z=>{const w=this.cyl(.1,.1,.09,tyre,x,.1,z);w.rotation.x=Math.PI/2;return w}));
      g.add(part('base',[0,0,0],b,sk,strip,...wh),part('lid',[.35,.1,0],this.cyl(.08,.08,.08,dark(),.46,.38,0)),part('ctl',[0,.55,0],this.rbox(.5,.06,.6,.05,metal())));P.ctl[0].position.set(-.05,.35,0);
      const tote=new THREE.Group();[[-.25,0],[.22,0]].forEach(([x])=>{const t=this.rbox(.42,.3,.6,.04,this.mat(x<0?'#4f86c9':'#e2873c'));t.position.set(x,.42,0);tote.add(t);const u=this.rbox(.42,.3,.6,.04,this.mat(x<0?'#5b92d3':'#4f86c9'));u.position.set(x,.73,0);tote.add(u)});g.add(tote);J.tote=tote;
    }else{
      const b=this.rbox(1.12,.34,.78,.16,shell());b.position.y=.1;const sk=this.rbox(1.15,.1,.81,.16,dark());sk.position.y=.07;const strip=this.rbox(1.135,.04,.795,.16,led);strip.position.y=.22;
      const wh=[-.33,0,.33].flatMap(x=>[-.36,.36].map(z=>{const w=this.cyl(x?.09:.14,x?.09:.14,.1,tyre,x,x?.09:.14,z);w.rotation.x=Math.PI/2;return w}));
      g.add(part('base',[0,-.12,0],b,sk,strip,...wh));
      const L1=this.cyl(.09,.1,.09,dark(),.43,.485,0,28),L2=this.cyl(.092,.092,.025,new THREE.MeshBasicMaterial({color:'#7fd4ff'}),.43,.49,0,28);g.add(part('lid',[.5,.12,0],L1,L2));
      const cb=this.rbox(.44,.3,.56,.06,dark());cb.position.set(-.27,.45,0);const vents=[-.16,-.05,.06,.17].map(z=>this.box(.3,.012,.05,metal(),-.27,.752,z));const stat=this.box(.012,.05,.3,led,-.495,.62,0);g.add(part('ctl',[-.62,.3,0],cb,stat,...vents));
      const mast=this.cyl(.035,.035,.72,metal(),-.4,1.08,.18),head=this.rbox(.16,.14,.36,.05,shell());head.position.set(-.35,1.42,.18);const eyes=[-.1,.1].map(z=>{const e=this.cyl(.04,.04,.04,this.mat('#0c1320',{roughness:.15}),-.26,1.49,.18+z);e.rotation.z=Math.PI/2;return e});g.add(part('cam',[-.25,.62,.1],mast,head,...eyes));
      // arm chain
      const arm=part('arm',[.12,.42,0]);arm.position.set(.12,.44,0);g.add(arm);
      arm.add(this.cyl(.15,.17,.14,dark(),0,.07,0,28));const yaw=new THREE.Group();arm.add(yaw);yaw.add(this.cyl(.12,.14,.22,shell(),0,.22,0,28));
      const sh=new THREE.Group();sh.position.y=.36;yaw.add(sh);const joint=(p,r=.105,w=.27)=>{const c=this.cyl(r,r,w,dark(),0,0,0,24);c.rotation.x=Math.PI/2;p.add(c);const k=this.cyl(r*.62,r*.62,w+.02,metal(),0,0,0,24);k.rotation.x=Math.PI/2;p.add(k)};joint(sh);
      const limb=(p,l,r)=>{const c=this.cyl(r*.84,r,l,shell(),l/2,0,0,20);c.rotation.z=-Math.PI/2;p.add(c)};limb(sh,.58,.085);
      const el=new THREE.Group();el.position.x=.58;sh.add(el);joint(el,.09,.23);limb(el,.48,.068);
      const wr=new THREE.Group();wr.position.x=.48;el.add(wr);joint(wr,.07,.18);
      const gr=part('grp',[.34,0,0],this.cyl(.06,.06,.1,dark(),.1,0,0),this.box(.07,.1,.34,metal(),.18,0,0));gr.children[0].rotation.z=Math.PI/2;wr.add(gr);
      const f=[-1,1].map(d=>{const q=this.box(.2,.07,.035,dark(),.31,0,d*.15);gr.add(q);return q});
      const parcel=this.cargo('parcel'),crate=this.cargo('crate');[parcel,crate].forEach(p=>{p.position.set(.38,-.15,0);p.scale.setScalar(.8);gr.add(p);p.visible=false});
      Object.assign(J,{yaw,sh,el,wr,f,parcel,crate});
    }
    g.scale.setScalar(scale);Object.values(P).flat().forEach(q=>q.userData.p0=q.position.clone());
    return{g,P,J,led,kind};
  }
  pose(b,s){
    b.g.position.set(s.x,0,s.z);b.g.rotation.y=-s.h;const J=b.J;
    if(b.kind==='relay'){J.tote.visible=s.carry==='tote';return}
    const a=s.arm,c=s.carry?1:0,m=(u,v,w)=>(u*(1-c)+v*c)*(1-a)+w*a;
    J.yaw.rotation.y=s.yaw;J.sh.rotation.z=m(2.05,1.9,.62);J.el.rotation.z=m(-2.55,-2.2,-1.0);J.wr.rotation.z=-(J.sh.rotation.z+J.el.rotation.z)+(c?0:-.2)*(1-a);
    J.parcel.visible=s.carry==='parcel';J.crate.visible=s.carry==='crate';const o=s.carry?.165:.11+.07*a;J.f[0].position.z=-o;J.f[1].position.z=o;
  }
  buildStand(){
    const s=this.stand=new THREE.Scene();this.lights(s,0);s.fog=new THREE.Fog('#0b1220',8,15);
    const g=new THREE.Mesh(new THREE.CircleGeometry(30,48),this.mat('#101a28',{roughness:1}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;s.add(g);
    const d=this.cyl(1.5,1.56,.07,this.mat('#233349',{roughness:.6}),0,.035,0,80);s.add(d);const r=new THREE.Mesh(new THREE.RingGeometry(1.4,1.415,80),new THREE.MeshBasicMaterial({color:'#5c728e'}));r.rotation.x=-Math.PI/2;r.position.y=.075;s.add(r);
    this.standBots={'R-104':this.robot('atlas',1),'R-105':this.robot('relay',1.15)};Object.values(this.standBots).forEach(b=>{b.g.position.y=.07;s.add(b.g)});
    this.ex=0;
  }
  /* ---------- camera ---------- */
  bind(){
    const el=this.el,P=new Map;let last=null;
    el.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId);last=null;this.moved=0;this.goal=null});
    el.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);this.moved+=Math.abs(dx)+Math.abs(dy);const v=this.view;
      if(P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(last)v.d*=last/d;last=d;this.pan(dx/2,dy/2)}
      else if(e.shiftKey||e.buttons&2)this.pan(dx,dy);else{v.az-=dx*.006;v.el=Math.max(this.mode==='stand'?.05:.25,Math.min(1.5,v.el+dy*.005))}
      this.clamp();this.need=true});
    const up=e=>{P.delete(e.pointerId);last=null;if(e.type==='pointerup'&&this.moved<6)this.tap(e)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('contextmenu',e=>e.preventDefault());
    el.addEventListener('wheel',e=>{if(this.wheel||e.ctrlKey){e.preventDefault();this.zoom(Math.exp(e.deltaY*.0011))}},{passive:false});
    el.addEventListener('webglcontextlost',e=>{e.preventDefault();this.onlost?.()});
  }
  pan(dx,dy){const v=this.view,k=v.d*.0011,c=Math.cos(v.az),s=Math.sin(v.az);v.x-=(dx*c+dy*s)*k;v.z-=(dy*c-dx*s)*k;this.onpan?.()}
  clamp(){const v=this.view;if(this.mode==='stand'){v.d=Math.max(2.6,Math.min(9,v.d));return}v.d=Math.max(11,Math.min(150,v.d));v.x=Math.max(0,Math.min(T.w,v.x));v.z=Math.max(0,Math.min(T.d,v.z))}
  zoom(k){this.goal=null;this.view.d*=k;this.clamp();this.need=true}
  place(v,a){const c=this.cam;c.aspect=a;c.position.set(v.x+Math.sin(v.az)*Math.cos(v.el)*v.d,v.y+Math.sin(v.el)*v.d,v.z+Math.cos(v.az)*Math.cos(v.el)*v.d);c.lookAt(v.x,v.y,v.z);c.updateProjectionMatrix();c.updateMatrixWorld()}
  fit(b,a,az=.24,el=.93){ // centre and distance that just contain box b=[x0,z0,x1,z1]
    const v={az,el,x:(b[0]+b[2])/2,y:0,z:(b[1]+b[3])/2,d:40},q=new THREE.Vector3;
    for(let i=0;i<14;i++){this.place(v,a);let l=9,r=-9,t=-9,o=9;for(const x of [b[0],b[2]])for(const z of [b[1],b[3]])for(const y of [0,2.4]){q.set(x,y,z).project(this.cam);l=Math.min(l,q.x);r=Math.max(r,q.x);t=Math.max(t,q.y);o=Math.min(o,q.y)}
      const k=v.d*Math.tan(.2618);v.x+=(l+r)/2*k*a*Math.cos(az)*.8;v.z-=(l+r)/2*k*a*Math.sin(az)*.8;v.z-=(t+o)/2*k*.9;v.d*=.35+.65*Math.max(r-l,t-o)/1.93}
    return v}
  home(b,smooth){const v=this.fit(b||[-3,-5.5,T.w+.5,T.d+.5],this.paneAspect());if(smooth)this.goal=v;else{this.view=v;this.goal=null}this.need=true}
  paneAspect(){const w=this.w||800,h=this.h||500;return this.n===2?(this.stack?w/(h/2):w/2/h):w/h}
  tap(e){const r=this.el.getBoundingClientRect(),q=this.pool.filter(p=>p.on).map(p=>[Math.hypot(p.x-(e.clientX-r.left),p.y+18-(e.clientY-r.top)),p]).sort((a,b)=>a[0]-b[0])[0];if(q&&q[0]<46)q[1].el.click()}
  mount(host,o={}){if(this.host!==host){host.append(this.el,this.labels);this.host=host;this.w=0}this.mode=o.mode||'floor';this.wheel=o.wheel;this.el.style.touchAction=o.touch||'none';this.need=true}
  size(){const w=this.host?.clientWidth||0,h=this.host?.clientHeight||0;if(!w||!h)return false;const ch=w!==this.w||h!==this.h;if(ch){this.w=w;this.h=h;this.r.setPixelRatio(Math.min(devicePixelRatio||1,w<700?2:1.75));this.r.setSize(w,h,false);this.need=true;this.resized=true}return true}
  path(mesh,key,pts,w,dash,gap){if(mesh.userData.k===key)return;mesh.userData.k=key;let g=this.cache.get(key);if(!g){g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(ribbon(pts,w,dash,gap),3));this.cache.set(key,g);if(this.cache.size>90){const k=this.cache.keys().next().value;if(this.cache.get(k)!==mesh.geometry)this.cache.get(k).dispose();this.cache.delete(k)}}mesh.geometry=g}
  label(i,o){let p=this.pool[i];if(!p){const el=document.createElement('button');el.type='button';el.className='rlabel';this.labels.append(el);p=this.pool[i]={el}}if(p.key!==o.key){p.key=o.key;p.el.innerHTML=o.html;p.el.dataset.act=o.act||'';p.el.dataset.arg=o.arg||'';p.el.className='rlabel '+(o.cls||'')}p.on=true;p.x=o.x;p.y=o.y;p.el.style.transform=`translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px) translate(-50%,-100%)`;p.el.style.display=''}
  /* ---------- drawing ---------- */
  draw(panes,o){
    this.n=panes.length;this.stack=this.w<620;if(!this.size())return;const R=this.r;
    if(this.resized&&!o.keep){this.resized=false;o.onfit?.()}
    if(this.goal){const v=this.view,g=this.goal;let m=0;for(const k in g){const d=g[k]-v[k];v[k]+=d*Math.min(1,o.dt*5);m=Math.max(m,Math.abs(d))}if(m<.02)this.goal=null;this.need=true}
    this.pool.forEach(p=>p.on=false);R.setScissorTest(true);R.setScissor(0,0,this.w,this.h);R.setViewport(0,0,this.w,this.h);R.clear();
    let li=0;this.auth.visible=o.authority;
    panes.forEach((P,i)=>{
      let x=0,y=0,w=this.w,h=this.h;if(this.n===2){if(this.stack){h=this.h/2;y=i?h:0}else{w=this.w/2;x=i?w:0}}
      const v={...this.view};if(P.focus){v.x=P.focus.x;v.z=P.focus.z}this.place(v,w/h);
      const A=P.robots[0],B=P.robots[1];
      this.pose(this.bots.atlas,A);this.bots.atlas.led.color.set(A.color);this.bots.relay.g.visible=!!B;if(B){this.pose(this.bots.relay,B);this.bots.relay.led.color.set(B.color)}
      this.door.position.z=7.5-2.85*(A.door||0);this.crate.visible=!(A.carry==='crate'||P.crateGone);
      const Z=P.env?.zone||[40,3,47,12];this.zone.scale.set(Math.max(.01,Z[2]-Z[0]),Math.max(.01,Z[3]-Z[1]),1);this.zone.position.set((Z[0]+Z[2])/2,.021,(Z[1]+Z[3])/2);this.block.visible=!!P.env?.block;this.block.position.z=(+P.env?.block||7.5)-7.5;this.mark.visible=!!P.target;if(P.target)this.mark.position.set(P.target[0],.1,P.target[1]);this.dev.visible=!!(P.dev&&P.dev.length>1);if(this.dev.visible){const e=P.dev[P.dev.length-1];this.path(this.dev,'d'+P.dev.length+e[0].toFixed(1)+e[1].toFixed(1),P.dev,.34)}this.gate.material.opacity=P.gate||0;this.gate.visible=!!P.gate;
      this.plan.visible=!!P.plan;if(P.plan)this.path(this.plan,'p'+P.planKey,P.plan,.13,.55,.4);
      [A,B].forEach((r,j)=>{const m=this.obs[j];m.visible=!!(r&&r.trail&&r.trail.length>1);if(m.visible){const q=r.trail,e=q[q.length-1];m.material.color.set(r.color);this.path(m,'o'+j+i+q.length+e[0].toFixed(1)+e[1].toFixed(1)+q[0][0]+(q[2]||''),q,.24)}});
      const S=P.robots.find(r=>r.sel)||A;this.sel.visible=P.robots.length>1;this.sel.position.set(S.x,.09,S.z);
      this.fan.visible=S.speed>0;this.fan.position.set(S.x,.08,S.z);this.fan.rotation.z=-S.h;
      this.alarm.visible=!!P.alert;if(P.alert){this.alarm.position.set(A.x,.1,A.z);const k=1+.22*Math.max(0,Math.sin((o.time||0)*4));this.alarm.scale.set(k,k,1);this.alarm.material.opacity=1.2-k*.35}
      const gy=this.h-y-h;R.setScissor(x,gy,w,h);R.setViewport(x,gy,w,h);R.render(this.floor,this.cam);
      const q=new THREE.Vector3;P.robots.forEach(r=>{q.set(r.x,r.kind==='relay'?2:3.3,r.z).project(this.cam);const px=x+(q.x+1)/2*w,py=y+(1-q.y)/2*h;if(q.z<1&&px>x+8&&px<x+w-8&&py>y+16&&py<y+h)this.label(li++,{x:Math.max(x+46,Math.min(x+w-46,px)),y:Math.max(y+(o.top||34),py),html:r.label,key:r.label+r.sel+r.cls,act:r.act,arg:r.id,cls:(r.sel?'on ':'')+(r.cls||'')})});
    });
    R.setScissorTest(false);this.pool.forEach(p=>{if(!p.on)p.el.style.display='none'});this.need=false;
  }
  drawStand(o){
    if(!this.size())return null;this.n=1;const R=this.r,b=this.standBots[o.robot];
    if(this.standFor!==o.robot||this.resized){this.standFor=o.robot;this.resized=false;this.view={az:.72,el:.3,d:(o.robot==='R-104'?4.7:3.7)*Math.max(1,1.15/(this.w/this.h)),x:0,y:o.robot==='R-104'?.72:.36,z:0};this.goal=null}
    const d=o.explode-this.ex;this.ex=Math.abs(d)<.004?o.explode:this.ex+d*Math.min(1,o.dt*7);
    for(const k in this.standBots)this.standBots[k].g.visible=k===o.robot;
    this.pose(b,{x:0,z:0,h:0,arm:o.robot==='R-104'?.42:0,yaw:0,carry:o.robot==='R-105'?'none':null});b.g.position.y=.07;b.led.color.set(o.cfg==='v2'?C.v2:C.v1);
    const out={};
    for(const id in b.P)b.P[id].forEach(q=>{const u=q.userData;q.position.set(u.p0.x+u.dir[0]*this.ex,u.p0.y+u.dir[1]*this.ex,u.p0.z+u.dir[2]*this.ex)});
    b.g.updateMatrixWorld(true);this.place({...this.view,y:this.view.y+.18*this.ex},this.w/this.h);
    for(const id in b.P){const own=[];b.P[id].forEach(p=>p.traverse(m=>{if(!m.isMesh)return;let a=m.parent;while(a&&!a.userData.id)a=a.parent;if(a===p)own.push(m)}));
      const col=id===o.comp?C.teal:o.changed===id?C.v2:null;own.forEach(m=>{if(m.material.emissive){m.material.emissive.set(col||'#000');m.material.emissiveIntensity=id===o.comp?.42:.3}});
      const B=new THREE.Box3;own.forEach(m=>B.expandByObject(m));const c=B.getCenter(new THREE.Vector3).project(this.cam);out[id]=[(c.x+1)/2*this.w,(1-c.y)/2*this.h]}
    this.pool.forEach(p=>{p.on=false;p.el.style.display='none'});R.setScissorTest(false);R.setViewport(0,0,this.w,this.h);R.clear();R.render(this.stand,this.cam);this.need=this.ex!==o.explode;return out;
  }
}
PG.Twin=Twin;
})();
