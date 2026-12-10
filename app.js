/* Charleston School Guide — app engine. Data lives in data.js, long-form pages in pages.js */
(function(){
'use strict';
const D = window.DATA, P = window.PAGES;
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const esc = s => String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store = {
  get(k,d){try{const v=localStorage.getItem('csg:'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('csg:'+k,JSON.stringify(v))}catch(e){}}
};

/* ---------- dates ---------- */
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const pd = s => {const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today = () => {const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const fmt = (s,withYear) => {const d=pd(s);return `${DOW[d.getDay()]} ${MON[d.getMonth()]} ${d.getDate()}${withYear?', '+d.getFullYear():''}`};
const fmtShort = s => {const d=pd(s);return `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`};
const daysTo = s => Math.round((pd(s)-today())/864e5);
function fmtRange(ev){
  if(ev.text) return esc(ev.text);
  const a=pd(ev.date), y=a.getFullYear(), md=d=>`${MON[d.getMonth()]} ${d.getDate()}`;
  if(!ev.end) return `${fmt(ev.date)}<br>${y}`;
  const b=pd(ev.end);
  if(daysTo(ev.date)<0 && daysTo(ev.end)>=0) return `Open now<br>until ${md(b)}`;
  return `${md(a)} – ${md(b)}<br>${b.getFullYear()}`;
}
function dateRow(ev){
  const last = ev.end||ev.date;
  const past = last && daysTo(last)<0;
  const dt = ev.date?daysTo(ev.date):null;
  let flag='';
  if(!past && dt!==null){
    if(dt<=0 && ev.end){ const left=daysTo(ev.end); flag=left<=21?`<span class="soon">${left===0?'Closes today':'Closes in '+left+' day'+(left===1?'':'s')}</span>`:'' }
    else if(dt===0) flag='<span class="soon">Today</span>';
    else if(dt<=21) flag=`<span class="soon">In ${dt} day${dt===1?'':'s'}</span>`;
  }
  if(ev.tbc) flag+='<span class="tbc">Not yet announced</span>';
  const title = ev.url?`<a href="${esc(ev.url)}" target="_blank" rel="noopener">${esc(ev.title)}</a>`:esc(ev.title);
  return `<div class="date-row${past?' past':''}">
    <div class="when">${fmtRange(ev)}</div>
    <div class="what"><b>${title}</b>${flag}${ev.note?`<span class="n">${ev.note}</span>`:''}</div>
    <div class="who">${esc(ev.who||'')}</div></div>`;
}
function upcoming(n, filter){
  let evs = D.dates.filter(e=>e.date && daysTo(e.end||e.date)>=0);
  if(filter) evs = evs.filter(filter);
  const open=e=>daysTo(e.date)<0;
  evs.sort((a,b)=>{
    if(open(a)!==open(b)) return open(a)?-1:1;           // windows already open come first
    return open(a) ? pd(a.end)-pd(b.end) : pd(a.date)-pd(b.date);
  });
  return n?evs.slice(0,n):evs;
}

/* ---------- schools ---------- */
const KIND = {private:'Private',magnet:'Magnet / choice',charter:'Public charter',zoned:'Zoned public',preschool:'Preschool & child care'};
const STAGES = D.stages; // [{id,label,age,lo,hi,...}]
const byId = id => D.schools.find(s=>s.id===id);
const money = n => '$'+Number(n).toLocaleString('en-US');
function priceText(s){
  if(s.kind!=='private' && s.kind!=='preschool') return {main:'Free',sub:'Public school'};
  const t=s.tuition;
  if(!t || t.lo==null) return {main:'Ask the school',sub:(t&&t.note)||'Tuition not published'};
  const main = (t.hi && t.hi!==t.lo) ? `${money(t.lo)} – ${money(t.hi)}` : money(t.lo);
  return {main, sub:`${t.year} tuition${t.note?' · '+t.note:''}`};
}
const inStage = (s,st) => s.lo<=st.hi && s.hi>=st.lo;
function schoolCard(s){
  const p=priceText(s), cmp=compare.has(s.id);
  return `<article class="school">
    <div>
      <div class="tags"><span class="tag k-${s.kind}">${KIND[s.kind]}</span>${(s.tags||[]).slice(0,4).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
      <h3 style="margin-top:8px"><a href="#/school/${s.id}">${esc(s.name)}</a></h3>
      <div class="meta">${esc(s.area)} · ${esc(s.grades)}${s.district?' · '+esc(s.district):''}</div>
      <p class="blurb">${esc(s.blurb||'')}</p>
    </div>
    <div class="side">
      <div class="price">${p.main}<small>${esc(p.sub)}</small></div>
      ${s.admit?`<div class="adm">${esc(s.admit)}</div>`:''}
      <div class="side-act">${P.saveBtn(s.id)}<label class="cmp"><input type="checkbox" data-cmp="${s.id}" ${cmp?'checked':''}> Compare</label></div>
    </div>
  </article>`;
}

/* compare set */
const compare = new Set(store.get('compare',[]).filter(id=>byId(id)));
function setCompare(id,on){
  if(on){ if(compare.size>=4){ return false } compare.add(id) } else compare.delete(id);
  store.set('compare',[...compare]); drawTray(); return true;
}
function drawTray(){
  const t=$('#tray'); if(!t) return;
  if(!compare.size || location.hash.startsWith('#/compare')){t.classList.remove('show');return}
  t.classList.add('show');
  $('#tray-text').textContent = `${compare.size} school${compare.size>1?'s':''} selected` + (compare.size>=4?' (maximum)':'');
}

/* directory state */
const F = {q:'',area:'',stage:'',kind:'',cost:''};
function filtered(){
  const q=F.q.trim().toLowerCase();
  const st=STAGES.find(x=>x.id===F.stage);
  return D.schools.filter(s=>{
    if(F.area && s.area!==F.area) return false;
    if(st && !inStage(s,st)) return false;
    if(F.kind){
      if(F.kind==='public'){ if(s.kind==='private'||s.kind==='preschool') return false }
      else if(F.kind==='montessori'){ if(!(s.tags||[]).some(t=>/montessori/i.test(t))) return false }
      else if(F.kind==='faith'){ if(!s.faith) return false }
      else if(s.kind!==F.kind) return false;
    }
    if(F.cost){
      const paid = s.kind==='private'||s.kind==='preschool';
      if(F.cost==='free'){ if(paid) return false }
      else{
        if(!paid||!s.tuition||s.tuition.lo==null) return false;
        const lo=s.tuition.lo, hi=s.tuition.hi||lo;
        if(F.cost==='u15' && lo>=15000) return false;
        if(F.cost==='15-25' && (hi<15000||lo>25000)) return false;
        if(F.cost==='o25' && hi<=25000) return false;
      }
    }
    if(q){
      const hay=[s.name,s.area,s.grades,s.blurb,(s.tags||[]).join(' '),KIND[s.kind],s.district||''].join(' ').toLowerCase();
      if(!q.split(/\s+/).every(w=>hay.includes(w))) return false;
    }
    return true;
  }).sort((a,b)=>a.name.replace(/^The /,'').localeCompare(b.name.replace(/^The /,'')));
}
function drawResults(){
  const list=filtered();
  $('#count').textContent = `${list.length} of ${D.schools.length} schools`;
  $('#results').innerHTML = list.length ? list.map(schoolCard).join('') :
    `<div class="callout plain"><b>Nothing matches those filters.</b> Try clearing one, or search a neighborhood or program instead (for example “Montessori”, “IB”, “arts”).</div>`;
  $('#clear').style.display = Object.values(F).some(Boolean)?'':'none';
}
const AREAS = () => [...new Set(D.schools.map(s=>s.area))].sort();
function viewSchools(arg){
  // allow deep links: #/schools?stage=high&kind=magnet
  const qs = new URLSearchParams((arg||'').replace(/^\?/,''));
  if([...qs.keys()].length){ for(const k of Object.keys(F)) F[k]=qs.get(k)||'' }
  const opt=(v,l,cur)=>`<option value="${esc(v)}"${v===cur?' selected':''}>${esc(l)}</option>`;
  const nPriv=D.schools.filter(s=>s.kind==='private'||s.kind==='preschool').length;
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Schools</div>
    <span class="script">Go exploring</span>
    <h1>Find a school</h1>
    <p class="lede">${D.schools.length} schools across the Charleston area: ${nPriv} private and ${D.schools.length-nPriv} public magnet, charter and zoned. Each entry links to the page the figures came from. This is a working shortlist, not every school in three counties. <a href="#/about">How the list was built</a>.</p>
  </div></div>
  <section><div class="wrap">
    <div class="filters">
      <label class="f">Search<input type="search" id="f-q" placeholder="Name, program, neighborhood" value="${esc(F.q)}"></label>
      <label class="f">Area<select id="f-area">${opt('','Anywhere',F.area)}${AREAS().map(a=>opt(a,a,F.area)).join('')}</select></label>
      <label class="f">Child's stage<select id="f-stage">${opt('','Any age',F.stage)}${STAGES.map(s=>opt(s.id,`${s.label} (${s.age})`,F.stage)).join('')}</select></label>
      <label class="f">Type<select id="f-kind">${opt('','Any type',F.kind)}${opt('public','All public (free)',F.kind)}${opt('zoned','Zoned public',F.kind)}${opt('magnet','Magnet / choice',F.kind)}${opt('charter','Public charter',F.kind)}${opt('private','Private',F.kind)}${opt('montessori','Montessori (public or private)',F.kind)}${opt('faith','Faith-based',F.kind)}</select></label>
      <label class="f">Cost<select id="f-cost">${opt('','Any',F.cost)}${opt('free','Free',F.cost)}${opt('u15','Tuition under $15,000',F.cost)}${opt('15-25','$15,000 – $25,000',F.cost)}${opt('o25','Over $25,000',F.cost)}</select></label>
    </div>
    <div class="result-bar"><span id="count"></span><button class="linkbtn" id="clear">Clear filters</button></div>
    <div id="results"></div>
    <p class="fine">Tuition is the published range for the year shown, lowest grade to highest, before fees and aid. Public school entries show admission method. Check the school's own page before you rely on a date or a number. <a href="#/about">Sources and method</a>.</p>
  </div></section>`;
}
function bindSchools(){
  const sync=()=>{F.q=$('#f-q').value;F.area=$('#f-area').value;F.stage=$('#f-stage').value;F.kind=$('#f-kind').value;F.cost=$('#f-cost').value;drawResults()};
  ['f-q','f-area','f-stage','f-kind','f-cost'].forEach(id=>$('#'+id).addEventListener('input',sync));
  $('#clear').addEventListener('click',()=>{for(const k in F)F[k]='';$('#f-q').value='';$$('.filters select').forEach(s=>s.value='');drawResults()});
  drawResults();
}

function viewSchool(id){
  const s=byId(id);
  if(!s) return `<div class="page-head"><div class="wrap"><h1>School not found</h1><p class="lede"><a href="#/schools">Back to all schools</a></p></div></div>`;
  const p=priceText(s);
  const row=(k,v)=>v?`<dt>${k}</dt><dd>${v}</dd>`:'';
  const paid=s.kind==='private'||s.kind==='preschool';
  const near=D.schools.filter(x=>x.id!==s.id && x.area===s.area && x.lo<=s.hi && x.hi>=s.lo).slice(0,5);
  const srcs=(s.sources||[]).map(u=>{let h=u;try{h=new URL(u).hostname.replace(/^www\./,'')}catch(e){}return `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(h)}</a>`}).join(', ');
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / <a href="#/schools">Schools</a> / ${esc(s.name)}</div>
    <div class="tags" style="margin-bottom:14px"><span class="tag k-${s.kind}">${KIND[s.kind]}</span>${(s.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
    <h1>${esc(s.name)}</h1>
    <p class="lede">${esc(s.blurb||'')}</p>
    <div class="btn-row">
      ${s.url?`<a class="btn" href="${esc(s.url)}" target="_blank" rel="noopener">School website ↗</a>`:''}
      ${P.saveBtn(s.id,true)}
      <label class="btn ghost" style="cursor:pointer"><input type="checkbox" data-cmp="${s.id}" ${compare.has(s.id)?'checked':''} style="accent-color:var(--accent)"> Add to compare</label>
    </div>
  </div></div>
  <section><div class="wrap two">
    <div>
      <dl class="facts">
        ${row('Grades',esc(s.grades))}
        ${row('Area',esc(s.area)+(s.address?`<br><span class="small muted">${esc(s.address)}</span>`:''))}
        ${row(paid?'Affiliation':'District / authorizer',esc(paid?(s.affil||'Independent'):(s.district||'')))}
        ${row('Enrollment',s.enrollment?esc(s.enrollment):'')}
        ${row('Founded',s.founded?esc(s.founded):'')}
        ${row(paid?'Tuition':'Cost',`${p.main}<br><span class="small muted">${esc(p.sub)}</span>${s.tuition&&s.tuition.url?` · <a class="small" href="${esc(s.tuition.url)}" target="_blank" rel="noopener">tuition page ↗</a>`:''}`)}
        ${row('How to get in',s.admitLong?s.admitLong:esc(s.admit||''))}
        ${P.schoolExtra?P.schoolExtra(s):''}
        ${row('Financial aid',s.aid?esc(s.aid):'')}
        ${row('State report card',s.rating?`${esc(s.rating.label)} <span class="small muted">(${esc(s.rating.year)} overall rating)</span>`:'')}
        ${row('Good to know',s.note?s.note:'')}
        ${row('Checked against',srcs?`${srcs}<br><span class="small muted">Last checked ${esc(D.meta.verified)}</span>`:'')}
      </dl>
      <p class="fine">Spotted something out of date? Schools change tuition and deadlines every year. The school's own site is always the final word.</p>
    </div>
    <aside class="side-box">
      <h4>Also in ${esc(s.area)}</h4>
      ${near.length?`<ul>${near.map(x=>`<li><a href="#/school/${x.id}">${esc(x.name)}</a><br><span class="small muted">${KIND[x.kind]} · ${esc(x.grades)}</span></li>`).join('')}</ul>`:'<p class="small muted">No other listed schools overlap these grades in this area.</p>'}
      <p style="margin-top:14px"><a class="more" href="#/schools">All schools</a></p>
    </aside>
  </div></section>`;
}

function viewCompare(){
  const list=[...compare].map(byId).filter(Boolean);
  const head=`<div class="page-head"><div class="wrap"><div class="crumb"><a href="#/">Home</a> / <a href="#/schools">Schools</a> / Compare</div><h1>Compare schools</h1>`;
  if(list.length<2) return head+`<p class="lede">Tick “Compare” on two to four schools in the directory and they will line up here side by side.</p><div class="btn-row"><a class="btn" href="#/schools">Choose schools</a></div></div></div>`;
  const r=(label,fn)=>`<tr><th>${label}</th>${list.map(s=>`<td>${fn(s)||'<span class="muted">—</span>'}</td>`).join('')}</tr>`;
  return head+`<p class="lede">Side by side, from each school's published information.</p></div></div>
  <section><div class="wrap">
    <div class="tbl-wrap"><table>
      <thead><tr><th></th>${list.map(s=>`<th>${KIND[s.kind]}</th>`).join('')}</tr></thead>
      <tbody>
      <tr><th>School</th>${list.map(s=>`<td class="c-name"><a href="#/school/${s.id}">${esc(s.name)}</a></td>`).join('')}</tr>
      ${r('Area',s=>esc(s.area))}
      ${r('Grades',s=>esc(s.grades))}
      ${r('Cost',s=>{const p=priceText(s);return `${p.main}<br><span class="small muted">${esc(p.sub)}</span>`})}
      ${r('How to get in',s=>esc(s.admit))}
      ${r('Enrollment',s=>esc(s.enrollment))}
      ${r('Programs',s=>(s.tags||[]).map(esc).join(', '))}
      ${r('Financial aid',s=>esc(s.aid))}
      ${r('Report card',s=>s.rating?`${esc(s.rating.label)} (${esc(s.rating.year)})`:'')}
      ${P.cmpRows?P.cmpRows(r):''}
      ${r('Founded',s=>esc(s.founded))}
      ${r('Website',s=>s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener">Visit ↗</a>`:'')}
      <tr><th></th>${list.map(s=>`<td><button class="linkbtn" data-uncmp="${s.id}">Remove</button></td>`).join('')}</tr>
      </tbody></table></div>
    <div class="btn-row"><a class="btn ghost" href="#/schools">Add another school</a><button class="btn ghost" onclick="window.print()">Print</button></div>
  </div></section>`;
}

/* ---------- checklist ---------- */
function checklist(key, items){
  const done=new Set(store.get('chk:'+key,[]));
  return `<div data-chk="${key}"><div class="progress"></div><ul class="check">${items.map((it,i)=>`<li data-i="${i}" class="${done.has(i)?'done':''}" role="checkbox" aria-checked="${done.has(i)}" tabindex="0"><div class="box"></div><div><b>${it.t}</b><span>${it.d}</span></div></li>`).join('')}</ul></div>`;
}
function bindChecklists(){
  $$('[data-chk]').forEach(root=>{
    const key='chk:'+root.dataset.chk, items=$$('li',root);
    const paint=()=>{const n=items.filter(li=>li.classList.contains('done')).length;$('.progress',root).textContent=`${n} of ${items.length} done · saved on this device`};
    const flip=li=>{li.classList.toggle('done');li.setAttribute('aria-checked',li.classList.contains('done'));store.set(key,items.map((x,i)=>x.classList.contains('done')?i:-1).filter(i=>i>=0));paint()};
    items.forEach(li=>{
      li.addEventListener('click',e=>{if(e.target.closest('a'))return;flip(li)});
      li.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip(li)}});
    });
    paint();
  });
}

/* ---------- kindergarten calculator ---------- */
function calcBox(){
  return `<div class="calc" id="calc">
    <span class="kicker">Birthday calculator</span>
    <h3>When does my child start school here?</h3>
    <p class="small" style="color:var(--ink-2);margin-top:6px">South Carolina's cutoff is September 1: a child must be 5 on or before that date to start kindergarten that fall, and 4 for 4K.</p>
    <div class="calc-row"><label class="f">Child's date of birth<input type="date" id="dob" min="2005-01-01" max="2028-12-31"></label></div>
    <div class="calc-out" id="calc-out" aria-live="polite"></div>
  </div>`;
}
function bindCalc(){
  const inp=$('#dob'); if(!inp) return;
  const saved=store.get('dob',''); if(saved){inp.value=saved}
  const run=()=>{
    const out=$('#calc-out'); const v=inp.value;
    if(!v){out.classList.remove('show');return}
    store.set('dob',v);
    const b=pd(v);
    // kindergarten fall year: first Sept 1 on which child is >=5
    const kYear = b.getFullYear()+5+((b.getMonth()>8||(b.getMonth()===8&&b.getDate()>1))?1:0);
    const t=today();
    const curFall = t.getMonth()>=7 ? t.getFullYear() : t.getFullYear()-1; // school year in progress started this fall
    const g = curFall-kYear; // 0 = K now
    let now;
    if(g>12) now='Past high school age.';
    else if(g>=1) now=`${ord(g)} grade this school year (${curFall}–${String(curFall+1).slice(2)}).`;
    else if(g===0) now=`Kindergarten this school year (${curFall}–${String(curFall+1).slice(2)}).`;
    else if(g===-1) now=`4K age this school year. Kindergarten starts August ${kYear}.`;
    else if(g===-2) now=`3K / preschool age this school year. Kindergarten starts August ${kYear}.`;
    else now=`Starts kindergarten in August ${kYear}.`;
    const stage = g>=9?'high':g>=6?'middle':g>=0?'elementary':g>=-2?'preschool':'baby';
    const st=STAGES.find(x=>x.id===stage);
    const rows=[];
    if(g<0){
      rows.push(['4K year',`${kYear-1}–${String(kYear).slice(2)} school year`]);
      rows.push(['Kindergarten',`August ${kYear}`]);
      rows.push(['Apply for K',`Choice and private applications run the winter before: roughly November ${kYear-1} to February ${kYear}`]);
    }
    if(g<6) rows.push(['Middle school',`6th grade in August ${kYear+6}`]);
    if(g<9) rows.push(['High school',`9th grade in August ${kYear+9}`]);
    if(g<=12) rows.push(['Graduates',`Class of ${kYear+13}`]);
    out.innerHTML=`<div class="big">${now}</div><ul>${rows.map(r=>`<li><span>${r[0]}</span><span>${r[1]}</span></li>`).join('')}</ul>
      ${g<=12?`<div class="btn-row" style="margin-top:16px"><a class="btn sm" href="#/ages/${st.id}">What to do at this stage: ${st.label}</a><a class="btn sm ghost" href="#/schools?stage=${st.id}">Schools for this age</a></div>`:''}`;
    out.classList.add('show');
  };
  inp.addEventListener('input',run); run();
}
const ord=n=>n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:n%10]||'th');

/* ---------- router ---------- */
const H = {esc,fmt,fmtShort,daysTo,dateRow,upcoming,checklist,calcBox,schoolCard,byId,money,KIND,STAGES,
  schoolsWhere:fn=>D.schools.filter(fn),
  miniList(list){return `<div>${list.map(schoolCard).join('')}</div>`}
};
const routes = [
  [/^$/, ()=>({html:P.home(H),nav:'',title:'',after:()=>{P.pathInit(H);P.calTeaserInit&&P.calTeaserInit()}})],
  [/^mylist$/, ()=>({html:P.mylist(H),nav:'mylist',title:'My shortlist',after:()=>P.mylistInit(H)})],
  [/^calendar$/, ()=>({html:P.calendar(H),nav:'calendar',title:'Family Activity Guide',after:P.calendarInit})],
  [/^care$/, ()=>({html:P.care(H),nav:'ages',title:'Child care and preschool',after:P.careInit})],
  [/^support$/, ()=>({html:P.support(H),nav:'',title:'Extra help'})],
  [/^insider$/, ()=>({html:P.insider(H),nav:'insider',title:'Insider notes'})],
  [/^ages(?:\/([a-z]+))?$/, m=>({html:P.ages(H,m[1]),nav:'ages',title:'By age'})],
  [/^schools(\?.*)?$/, m=>({html:viewSchools(m[1]),nav:'schools',title:'Find a school',after:bindSchools})],
  [/^school\/([a-z0-9-]+)$/, m=>({html:viewSchool(m[1]),nav:'schools',title:(byId(m[1])||{}).name||'School'})],
  [/^compare$/, ()=>({html:viewCompare(),nav:'schools',title:'Compare schools'})],
  [/^moving$/, ()=>({html:P.moving(H),nav:'moving',title:'Moving to Charleston',after:()=>{window.PMAP_INIT();P.finderInit()}})],
  [/^dates$/, ()=>({html:P.dates(H),nav:'dates',title:'Dates and deadlines'})],
  [/^cost$/, ()=>({html:P.cost(H),nav:'cost',title:'Cost and aid'})],
  [/^about$/, ()=>({html:P.about(H),nav:'',title:'Sources and method'})]
];
function render(){
  let h=location.hash.replace(/^#\/?/,'');
  let anchor=null;
  // support in-page anchors as #/route#anchor
  const i=h.indexOf('#'); if(i>=0){anchor=h.slice(i+1);h=h.slice(0,i)}
  let r=null;
  for(const [re,fn] of routes){const m=h.match(re);if(m){r=fn(m);break}}
  if(!r) r={html:`<div class="page-head"><div class="wrap"><h1>Page not found</h1><p class="lede"><a href="#/">Back to the start</a></p></div></div>`,nav:'',title:'Not found'};
  $('#app').innerHTML=r.html;
  document.body.dataset.route=r.nav||(h?'other':'home');
  document.title=(r.title?r.title+' · ':'')+'Charleston School Guide';
  $$('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.nav===r.nav));
  bindChecklists(); bindCalc(); if(r.after) r.after();
  drawTray();
  if(anchor && document.getElementById(anchor)) document.getElementById(anchor).scrollIntoView();
  else window.scrollTo(0,0);
  $('#app').focus({preventScroll:true});
}
document.addEventListener('change',e=>{
  const id=e.target.dataset&&e.target.dataset.cmp; if(!id) return;
  if(!setCompare(id,e.target.checked)){e.target.checked=false;alert('You can compare up to four schools at a time. Remove one first.')}
});
document.addEventListener('click',e=>{
  const u=e.target.closest('[data-uncmp]'); if(u){setCompare(u.dataset.uncmp,false);render();return}
  if(e.target.closest('#tray-clear')){compare.clear();store.set('compare',[]);drawTray();$$('[data-cmp]').forEach(c=>c.checked=false)}
});
window.addEventListener('hashchange',render);
document.addEventListener('DOMContentLoaded',()=>{
  $$('[data-verified]').forEach(el=>el.textContent=D.meta.verified);
  render();
});
})();
