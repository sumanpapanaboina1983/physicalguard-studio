/* 2D floor plan in SVG. Used as the 2D map, the fallback when 3D is unavailable, and the scope map on a passport. */
(() => {
const PG=window.PG,T=PG.SITE,C=PG.COL;
const P=pts=>pts.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ');
PG.planBase=(o={})=>{
  const pa=o.paper,ln=pa?'#8294aa':'#50647f',ok=pa?'#0f8f7f':C.teal,no=pa?'#c23b48':'#ff7f88',tx=pa?'#132033':'#c9d5e3',q=T.cage,z=o.zone||[40,3,47,12],a=o.authority!==false;
  return`<rect x="0" y="0" width="${T.w}" height="${T.d}" rx=".3" fill="${pa?'#f7fafc':'#1a2739'}" stroke="${ln}" stroke-width=".18"/>
  ${T.lanes.map(l=>`<rect x="${l[0]}" y="${l[1]}" width="${l[2]}" height="${l[3]}" fill="${a?ok:'#2a3b52'}" fill-opacity="${a?.2:.7}"/>`).join('')}
  <rect x="2.5" y="4" width="8" height="11" fill="${ok}" fill-opacity="${a?.2:0}" stroke="${ln}" stroke-width=".12"/>
  <rect x="2.5" y="21.5" width="7" height="6.5" fill="none" stroke="${ok}" stroke-width=".12"/>
  ${T.racks.map(r=>`<rect x="${r.x0}" y="${r.z-.6}" width="${r.x1-r.x0}" height="1.2" fill="${pa?'#a9b8ca':'#7d6a53'}"/><path d="${Array.from({length:8},(_,i)=>`M${r.x0+2*(i+1)} ${r.z-.6}v1.2`).join('')}" stroke="${pa?'#f7fafc':'#1a2739'}" stroke-width=".12"/><text x="14.5" y="${r.z+.4}" font-size="1.1" fill="${tx}">${r.name}</text>`).join('')}
  ${T.docks.map(z=>`<rect x="-.25" y="${z-1.5}" width=".5" height="3" fill="${tx}"/>`).join('')}
  <rect x="${z[0]}" y="${z[1]}" width="${Math.max(0,z[2]-z[0])}" height="${Math.max(0,z[3]-z[1])}" fill="${no}" fill-opacity=".22"/><rect x="${q.x0}" y="${q.z0}" width="7" height="9" fill="none" stroke="${no}" stroke-width=".2"/>${o.block?`<rect x="23" y="${+o.block-1.1}" width="4" height="2.2" fill="#ff8a3c"/>`:''}<path d="M40 6v3" stroke="${pa?'#f7fafc':'#1a2739'}" stroke-width=".3"/>
  <g fill="${tx}" font-size="1.1"><text x="6.1" y="5.6">Staging</text><text x="3" y="27.3">Charging</text><text x="40.6" y="10.3" fill="${no}">Restricted</text><text x="40.6" y="11.5" fill="${no}">RS-1</text></g>`;
};
class Plan{
  constructor(){this.box=document.createElement('div');this.box.className='plan2d';this.v={x:-1.5,y:-1.5,w:51,h:33};this.key='';
    const P=new Map;this.box.addEventListener('pointerdown',e=>{if(e.target.closest('[data-act]'))return;P.set(e.pointerId,[e.clientX,e.clientY]);this.box.setPointerCapture(e.pointerId)});
    this.box.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const k=this.v.w/this.box.clientWidth*(this.n||1);this.v.x-=(e.clientX-p[0])*k;this.v.y-=(e.clientY-p[1])*k;P.set(e.pointerId,[e.clientX,e.clientY]);this.need=true;this.onpan?.()});
    ['pointerup','pointercancel'].forEach(t=>this.box.addEventListener(t,e=>P.delete(e.pointerId)))}
  mount(host,o){if(this.host!==host){host.append(this.box);this.host=host}this.box.style.touchAction=o.touch||'none';this.need=true}
  zoom(k){const v=this.v,cx=v.x+v.w/2,cy=v.y+v.h/2;v.w=Math.max(10,Math.min(70,v.w*k));v.h=v.w*33/51;v.x=cx-v.w/2;v.y=cy-v.h/2;this.need=true}
  home(b){b=b||[-1.5,-1.5,49.5,31.5];this.v={x:b[0],y:b[1],w:b[2]-b[0],h:b[3]-b[1]};this.need=true}
  draw(panes,o){
    this.n=panes.length;const k=JSON.stringify([panes.map(p=>p.env&&[p.env.zone,p.env.block]),o.authority]);if(k!==this.key){this.key=k;this.box.innerHTML=panes.map(p=>`<svg role="img" aria-label="Floor plan of ${p.env?.site||'Warehouse A'}"><g>${PG.planBase({authority:o.authority,zone:p.env?.zone,block:p.env?.block})}</g><g></g></svg>`).join('')}
    this.box.style.gridTemplateColumns=this.box.clientWidth<620?'1fr':`repeat(${panes.length},1fr)`;
    [...this.box.children].forEach((s,i)=>{const p=panes[i],v={...this.v};if(p.focus){v.x=p.focus.x-v.w/2;v.y=p.focus.z-v.h/2}s.setAttribute('viewBox',`${v.x} ${v.y} ${v.w} ${v.h}`);
      s.lastChild.innerHTML=(p.plan?`<polyline points="${P(p.plan)}" fill="none" stroke="#fff" stroke-width=".16" stroke-dasharray=".6 .45"/>`:'')+p.robots.map(r=>r.trail&&r.trail.length>1?`<polyline points="${P(r.trail)}" fill="none" stroke="${r.color}" stroke-width=".32" stroke-linejoin="round"/>`:'').join('')+
      (p.dev&&p.dev.length>1?`<polyline points="${P(p.dev)}" fill="none" stroke="#ff7f88" stroke-width=".5" stroke-linejoin="round"/>`:'')+(p.gate?`<path d="M39.5 5.8v3.4" stroke="#ff5f6b" stroke-width=".5"/>`:'')+
      p.robots.map(r=>`<g data-act="${r.act||''}" data-arg="${r.id}" style="cursor:pointer" transform="translate(${r.x} ${r.z})"><circle r="${r.sel?1.5:1.2}" fill="${r.sel?'#fff':'transparent'}" fill-opacity=".18" stroke="${p.alert&&r.kind!=='relay'?C.hold:r.sel?'#fff':'none'}" stroke-width=".14"/><path transform="rotate(${r.h*180/Math.PI})" d="M1 0L-.7-.65-.35 0-.7.65Z" fill="${r.color}"/><text y="-1.8" text-anchor="middle" font-size="1.15" font-weight="650" fill="#fff">${r.short}</text></g>`).join('')});
    this.need=false;
  }
}
PG.Plan=Plan;
})();
