/* Shared UI helpers and components: icons, status badges, evidence links, DOM patching. */
(() => {
const PG=window.PG;
const I={
 mission:'M3 20 9 17l6 3 6-3V4l-6 3-6-3-6 3zM9 4v13M15 7v13',machine:'M5 20h10M7 20v-4h6v4M10 16v-4l-4-4 3-4 7 3M16 7l4-1M16 7l3 3',lab:'M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9',
 policy:'M12 3l8 3v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6zM9 12h6',graph:'M5 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 6.5l10 4.6M7 17.5l10-4.6',evidence:'M6 3h9l4 4v14H6zM14 3v5h5M9 13l2 2 4-4',
 play:'M7 4.5v15l12-7.5z',pause:'M8 5v14M16 5v14',reset:'M4 5v5h5M4.6 10A8 8 0 1 1 4 14',stop:'M6 6h12v12H6z',skip:'M5 5v14l9-7zM18 5v14',step:'M6 5v14l8-7zM17 5v14',
 plus:'M12 5v14M5 12h14',minus:'M5 12h14',home:'M4 11l8-7 8 7M6 10v10h12V10',follow:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v4M12 18v4M2 12h4M18 12h4',shield:'M12 3l8 3v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z',
 ok:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.3l2.8 2.7L16 9.5',warn:'M12 4 2.8 20h18.4zM12 10v4.5M12 17.2v.3',hold:'M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3zM12 7.5v5.5M12 16v.4',unk:'M12 3a9 9 0 0 1 4 1M20 8a9 9 0 0 1 1 4M20 16a9 9 0 0 1-4 4M12 21a9 9 0 0 1-4-1M4 16a9 9 0 0 1-1-4M4 8a9 9 0 0 1 4-4M12 13v-.6c2-.8 2.4-1.5 2.4-2.4a2.4 2.4 0 0 0-4.7-.5M12 16.2v.3',
 elig:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18M12 7h5.8M12 12h8.8M12 17h5.6',deny:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.7 5.7l12.6 12.6',
 x:'M6 6l12 12M18 6 6 18',down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',users:'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.5 2-6 5-6s5 2.500 5 6M16 11a3 3 0 1 0-1-5.800M16 14c3 0 5 2.500 5 6',screen:'M3 5h18v12H3zM9 21h6M12 17v4',fork:'M7 5v14M7 12h6a4 4 0 0 0 4-4V5M4.5 5h5M4.5 19h5M14.5 5h5',link:'M9 7h8v8M17 7 7 17',copy:'M9 9h11v11H9zM5 15H4V4h11v1',list:'M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1',flag:'M5 21V4h13l-3 4.5L18 13H5',split:'M4 5h16v14H4zM12 5v14',full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5M9 9h6v6H9z',bolt:'M13 3 5 14h6l-1 7 8-11h-6z'
};
const icon=(n,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]||I.unk}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const badge=(k,t)=>`<span class="badge ${k}">${icon(k,15)}<span>${esc(t)}</span></span>`;
const btn=(t,act,arg='',o={})=>`<button type="button" class="btn ${o.cls||''}" data-act="${act}" data-arg="${esc(arg)}" ${o.id?`id="${o.id}"`:''} ${o.off?`disabled aria-describedby="${o.off}"`:''} ${o.aria?`aria-label="${o.aria}" title="${o.aria}"`:''} ${o.on!=null?`aria-pressed="${!!o.on}"`:''}>${o.ic?icon(o.ic,o.sz||17):''}${t?`<span>${t}</span>`:''}</button>`;
const evl=id=>`<button type="button" class="evl" data-act="evidence" data-arg="${id}">${id}</button>`;
const cfg=c=>`<span class="cfg ${c}"><i></i>${c==='v1'?'v1 baseline':'v2 candidate'}</span>`;
const fmt=t=>{t=Math.max(0,t);return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')};
/* Minimal keyed DOM patch, so focus, scroll and the 3D canvas survive re-rendering. */
function patch(el,html){const t=document.createElement('template');t.innerHTML=html;kids(el,t.content)}
function kids(a,b){
  const keyed={};for(const c of a.children)if(c.id)keyed[c.id]=c;let i=0;
  for(const n of [...b.childNodes]){let o=a.childNodes[i];
    if(n.id&&keyed[n.id]&&keyed[n.id]!==o){a.insertBefore(keyed[n.id],o||null);o=a.childNodes[i]}
    if(!o)a.append(n);else if(o.nodeType!==n.nodeType||o.nodeName!==n.nodeName||(o.id||'')!==(n.id||''))a.replaceChild(n,o);
    else if(o.nodeType===3){if(o.data!==n.data)o.data=n.data}
    else if(o.nodeType===1){
      for(const x of [...o.attributes])if(!n.hasAttribute(x.name)&&!(x.name==='open'&&/DIALOG|DETAILS/.test(o.nodeName)))o.removeAttribute(x.name);
      for(const x of n.attributes)if(o.getAttribute(x.name)!==x.value&&!(x.name==='open'&&o.nodeName==='DETAILS'))o.setAttribute(x.name,x.value);
      if(!o.hasAttribute('data-keep'))kids(o,n);
      if(o.nodeName==='SELECT'){const s=n.querySelector('[selected]');if(s&&o.value!==s.value)o.value=s.value}
      if(o.nodeName==='TEXTAREA'&&document.activeElement!==o&&o.value!==n.textContent)o.value=n.textContent;
      if(o.nodeName==='INPUT'&&o.type!=='file'&&document.activeElement!==o){if(o.type==='checkbox')o.checked=n.hasAttribute('checked');else if(o.type!=='range')o.value=n.getAttribute('value')||''}
    }i++}
  while(a.childNodes.length>i)a.lastChild.remove();
}
const select=(id,label,val,opts,act,arg='')=>`<label class="fld" for="${id}"><span>${label}</span><select id="${id}" data-chg="${act}" data-arg="${arg}">${opts.map(([v,t,off])=>`<option value="${v}" ${v==val?'selected':''} ${off?'disabled':''}>${t}</option>`).join('')}</select></label>`;
Object.assign(PG,{icon,esc,badge,btn,evl,cfgTag:cfg,fmt,patch,select});
})();
