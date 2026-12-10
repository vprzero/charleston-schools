/* Charleston School Guide — "My list" shortlist with notes, and the address-to-district lookup */
(function(){
const D=window.DATA, P=window.PAGES;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='csg:saved';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
const write=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const STATUS=['Thinking about it','Tour booked','Toured','Applying','Applied','Offered a place','Enrolled','Crossed off'];
const S=window.SAVED={
  all:read,
  has:id=>!!read()[id],
  toggle(id){const o=read(); if(o[id]) delete o[id]; else o[id]={status:STATUS[0],note:'',at:Date.now()}; write(o); return !!o[id]},
  patch(id,p){const o=read(); if(!o[id]) return; Object.assign(o[id],p); write(o)}
};
const heart='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 20.500S4 15.500 4 9.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500c0 6-8 11-8 11z" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/></svg>';
P.saveBtn=(id,big)=>{const on=S.has(id);return `<button class="savebtn${big?' big':''}${on?' on':''}" data-save="${id}" aria-pressed="${on}">${heart}<span>${on?'Saved':'Save'}</span></button>`};
function paintCount(){const n=Object.keys(read()).length; document.querySelectorAll('[data-mycount]').forEach(e=>{e.textContent=n?n:'';e.hidden=!n})}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-save]'); if(!b) return;
  const on=S.toggle(b.dataset.save);
  document.querySelectorAll(`[data-save="${b.dataset.save}"]`).forEach(x=>{x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);x.querySelector('span').textContent=on?'Saved':'Save'});
  paintCount();
  if(document.getElementById('mylist')&&!on){const c=b.closest('.mine'); if(c) c.remove(); if(!Object.keys(read()).length) location.reload()}
});
document.addEventListener('DOMContentLoaded',paintCount);

const cost=s=>{ if(s.kind!=='private'&&s.kind!=='preschool') return 'Free (public)';
  const t=s.tuition; if(!t||(!t.lo&&!t.hi)) return 'Tuition not published';
  const m=n=>'$'+Number(n).toLocaleString('en-US'); return (t.lo&&t.hi&&t.lo!==t.hi?m(t.lo)+' – '+m(t.hi):m(t.hi||t.lo))+(t.year?' ('+t.year+')':'')};

P.mylist=H=>{
  const o=read(), ids=Object.keys(o).filter(id=>H.byId(id)).sort((a,b)=>(o[a].at||0)-(o[b].at||0));
  const head=`<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / My list</div>
    <span class="script">Your favorites, in one place</span>
    <h1>My shortlist</h1>
    <p class="lede">Save schools as you browse, keep notes after each tour, and print the lot when it’s time to decide. It lives on this device only; nothing is sent anywhere.</p>
  </div></div>`;
  if(!ids.length) return head+`<section><div class="wrap narrow" style="text-align:center">
    ${P.icon?P.icon('list'):''}
    <h2 style="margin-top:10px">Nothing saved yet</h2>
    <p class="lede" style="margin:10px auto 0">Tap the heart on any school and it lands here.</p>
    <div class="btn-row" style="justify-content:center"><a class="btn" href="#/schools">Browse the schools</a><a class="btn ghost" href="#/ages">Start with your child’s age</a></div>
  </div></section>`;
  const count=st=>ids.filter(id=>o[id].status===st).length;
  const live=ids.filter(id=>o[id].status!=='Crossed off').length;
  return head+`<section id="mylist"><div class="wrap">
    <div class="mine-bar">
      <div class="mine-sum"><b>${ids.length}</b> saved${live!==ids.length?` · <b>${live}</b> still in the running`:''}${count('Applied')?` · <b>${count('Applied')}</b> applied`:''}</div>
      <div class="mine-act"><button class="btn sm" id="mine-print">Print or save as PDF</button><button class="btn sm ghost" id="mine-cmp">Compare side by side</button><button class="btn sm ghost" id="mine-mail">Email it to myself</button></div>
    </div>
    <p class="print-only">Charleston School Guide · my shortlist · printed ${new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}</p>
    ${ids.map(id=>{const s=H.byId(id),v=o[id];return `<article class="mine${v.status==='Crossed off'?' off':''}" data-id="${id}">
      <div class="mine-main">
        <div class="tags"><span class="tag k-${s.kind}">${H.KIND[s.kind]}</span></div>
        <h3><a href="#/school/${id}">${esc(s.name)}</a></h3>
        <div class="meta">${esc(s.area)} · ${esc(s.grades)}${s.district?' · '+esc(s.district):''}</div>
        <dl class="mine-facts"><dt>Cost</dt><dd>${esc(cost(s))}</dd><dt>Getting in</dt><dd>${esc(s.admit||'Ask the school')}</dd>${s.rating?`<dt>State rating</dt><dd>${esc(s.rating.label)} (${esc(s.rating.year)})</dd>`:''}</dl>
        <p class="mine-links"><a href="${esc(s.url)}" target="_blank" rel="noopener">School website ↗</a></p>
      </div>
      <div class="mine-side">
        <label class="f">Where we are<select data-status>${STATUS.map(t=>`<option${t===v.status?' selected':''}>${t}</option>`).join('')}</select></label>
        <label class="f">My notes<textarea data-note rows="4" placeholder="What we liked, questions for the tour, who to call…">${esc(v.note)}</textarea></label>
        <div class="pn"><b>${esc(v.status)}</b>${v.note?'<br>'+esc(v.note).replace(/\n/g,'<br>'):''}</div>
        ${P.saveBtn(id)}
      </div>
    </article>`}).join('')}
    <p class="fine">Saved in this browser on this device. Clearing your browsing data will clear the list, so print or email it if it matters.</p>
  </div></section>`;
};
P.mylistInit=H=>{
  const root=document.getElementById('mylist'); if(!root) return;
  root.addEventListener('input',e=>{const c=e.target.closest('.mine'); if(!c) return; const id=c.dataset.id;
    if(e.target.matches('[data-note]')) S.patch(id,{note:e.target.value});
    if(e.target.matches('[data-status]')){S.patch(id,{status:e.target.value}); c.classList.toggle('off',e.target.value==='Crossed off')}
    const v=read()[id]; c.querySelector('.pn').innerHTML=`<b>${esc(v.status)}</b>${v.note?'<br>'+esc(v.note).replace(/\n/g,'<br>'):''}`});
  root.querySelector('#mine-print').onclick=()=>window.print();
  root.querySelector('#mine-cmp').onclick=()=>{const o=read(); const ids=Object.keys(o).filter(id=>o[id].status!=='Crossed off').slice(0,4);
    try{localStorage.setItem('csg:compare',JSON.stringify(ids))}catch(e){} location.hash='#/compare'; location.reload()};
  root.querySelector('#mine-mail').onclick=()=>{const o=read();
    const body=Object.keys(o).filter(id=>H.byId(id)).map(id=>{const s=H.byId(id),v=o[id];return `${s.name} (${s.area}, ${s.grades})\n${v.status}. ${cost(s)}.\nGetting in: ${s.admit||'ask the school'}\n${v.note?'Notes: '+v.note+'\n':''}${s.url}`}).join('\n\n');
    location.href='mailto:?subject='+encodeURIComponent('Our school shortlist')+'&body='+encodeURIComponent(body+'\n\nFrom charlestonschoolguide.com')};
};

/* ---------- address to district ---------- */
P.finder=()=>`<div class="finder" id="finder">
  <div><span class="script">Got an address?</span><h3>See which district it’s in</h3>
  <p>Type a street address, a listing you’re eyeing or the house you just moved into. You’ll get the county and school district, then a link to the district’s own lookup for the exact zoned schools.</p></div>
  <form><input type="search" name="a" placeholder="123 Main Street, Summerville, SC" autocomplete="street-address" aria-label="Street address"><button class="btn" type="submit">Find the district</button></form>
  <div class="finder-out" aria-live="polite"></div>
  <p class="fine" style="margin-top:10px">The address is looked up with the U.S. Census Bureau’s public geocoder. This guide does not store it.</p>
</div>`;
P.finderInit=()=>{
  const root=document.getElementById('finder'); if(!root) return; const out=root.querySelector('.finder-out');
  root.querySelector('form').addEventListener('submit',e=>{e.preventDefault();
    let q=root.querySelector('input').value.trim(); if(q.length<6){out.innerHTML='<p class="callout plain">Type the street number, street and town.</p>';return}
    if(!/\b(sc|south carolina)\b/i.test(q)) q+=', SC';
    out.innerHTML='<p class="muted">Looking it up…</p>';
    const cb='csgGeo'+Date.now(), sc=document.createElement('script'); let done=false;
    const fail=()=>{if(done)return;done=true;out.innerHTML='<p class="callout plain">The lookup did not answer. Try again in a moment, or use the district links above.</p>';cleanup()};
    const cleanup=()=>{sc.remove();try{delete window[cb]}catch(x){}};
    const timer=setTimeout(fail,12000);
    window[cb]=j=>{ if(done)return; done=true; clearTimeout(timer); cleanup();
      const m=(j&&j.result&&j.result.addressMatches||[])[0];
      if(!m){out.innerHTML='<p class="callout plain"><b>No match for that address.</b> Check the spelling, add the town and ZIP, or try a nearby house number. New-construction addresses are often missing; use the district’s own lookup for those.</p>';return}
      const g=m.geographies||{}, first=k=>{const key=Object.keys(g).find(x=>x.indexOf(k)>=0);return key&&g[key][0]?g[key][0].NAME:''};
      const county=first('Counties'), sd=first('School Districts'), city=first('Incorporated Places');
      const d=/Charleston County/i.test(sd)?D.districts[0]:/Berkeley/i.test(sd)?D.districts[1]:/Dorchester.*(0?2|Two)\b/i.test(sd)?D.districts[2]:null;
      let near=''; if(window.PMAP_NEAR&&m.coordinates) near=window.PMAP_NEAR(m.coordinates.y,m.coordinates.x)||'';
      const C=D.ccsd||{}; const cn=city.replace(/ (city|town)$/,'');
      const surprise=(c,d)=>{const exp=/^Charleston|^North Charleston|^Mount Pleasant/.test(cn)?0:/^Summerville/.test(cn)?2:/^Goose Creek|^Hanahan|^Moncks Corner/.test(cn)?1:-1; return exp>=0&&D.districts[exp]!==d?`<b>Here’s the catch:</b> it is a ${esc(cn)} address, but it sits in ${esc(county)}, so the public schools are ${esc(d.short)}’s. `:''};
      out.innerHTML=`<div class="finder-card">
        <span class="kicker">${esc(m.matchedAddress)}</span>
        <h3>${d?esc(d.name):esc(sd||'District not found')}</h3>
        <p>${county?`<b>${esc(county)}</b>`:''}${city?` · ${esc(city.replace(/ (city|town)$/,''))} address`:' · outside any city limits'}</p>
        ${d?`<p style="margin-top:8px">${surprise(city,d)}Next, find the exact zoned schools on the district’s own map.</p>
        <div class="btn-row" style="margin-top:14px"><a class="btn sm" target="_blank" rel="noopener" href="${esc(d.lookup||C.lookupUrl||d.url)}">Find my zoned schools ↗</a><a class="btn sm ghost" target="_blank" rel="noopener" href="${esc(d.register||C.registerUrl||d.url)}">How to register ↗</a></div>`
        :`<p style="margin-top:8px">That is outside the three districts this guide covers. Contact the district named above for zoning and registration.</p>`}
        ${near?`<p class="small muted" style="margin-top:12px">Closest place on the map below: <b>${esc(near)}</b>, now highlighted.</p>`:''}
      </div>`;
    };
    sc.onerror=()=>{clearTimeout(timer);fail()};
    sc.src='https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?benchmark=Public_AR_Current&vintage=Current_Current&layers='+encodeURIComponent('Unified School Districts,Counties,Incorporated Places')+'&format=jsonp&callback='+cb+'&address='+encodeURIComponent(q);
    document.head.appendChild(sc);
  });
};
})();
