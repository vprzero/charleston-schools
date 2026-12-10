/* Charleston School Guide — tours, school numbers, child care directory, extra-help guide */
(function(){
const D=window.DATA, P=window.PAGES, M=D.more||{tours:{},acad:{},care:[],support:null,state:{}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ext=(u,t)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${t} ↗</a>`;
const day=s=>new Date(s+'T00:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ico=(k,c)=>P.icon?P.icon(k,c):'';

/* ---------- on each school page ---------- */
const bar=(label,v,state)=>`<div class="nb"><span class="nb-l">${label}</span><div class="nb-t"><i style="width:${Math.max(2,Math.min(100,v))}%"></i>${state!=null?`<u style="left:${state}%" title="State average ${state}%"></u>`:''}</div><span class="nb-v"><b>${v}%</b>${state!=null?` <small>state ${state}%</small>`:''}</span></div>`;
P.schoolExtra=s=>{
  const t=M.tours[s.id], a=M.acad[s.id], st=M.state; let h='';
  if(t){const ev=t.ev.filter(e=>e.date>=todayStr());
    h+=`<dt>Go and see it</dt><dd>${esc(t.how)}
      ${ev.length?`<ul class="evs">${ev.map(e=>`<li><b>${day(e.date)}</b> ${esc(e.what)}${e.who?` <span class="small muted">· ${esc(e.who)}</span>`:''}</li>`).join('')}</ul>`:''}
      <span class="small">${[t.book?ext(t.book,'Book or ask about a visit'):'',t.phone?esc(t.phone):'',t.email?`<a href="mailto:${esc(t.email)}">${esc(t.email)}</a>`:''].filter(Boolean).join(' · ')}</span></dd>`}
  if(a){
    const pub=a.ela!=null||a.grad!=null||a.st||a.sat;
    if(pub){
      let b='';
      if(a.lv){const nm={E:'Elementary grades',M:'Middle grades'}; Object.keys(a.lv).forEach(k=>{b+=`<p class="nb-h">${nm[k]}</p>`+bar('Reading and writing on grade level',a.lv[k].ela,st.ela)+bar('Math on grade level',a.lv[k].math,st.math)})}
      else{ if(a.ela!=null) b+=bar('Reading and writing on grade level',a.ela,st.ela); if(a.math!=null) b+=bar('Math on grade level',a.math,st.math) }
      if(a.grad!=null) b+=bar('Graduate in four years',a.grad,st.grad);
      if(a.ccr!=null) b+=bar('College or career ready',a.ccr,null);
      const chips=[a.st?['Students per teacher, core subjects',a.st.replace(' to 1',' : 1')]:0,a.sat?['Average SAT',a.sat]:0,a.act?['Average ACT',a.act]:0].filter(Boolean);
      h+=`<dt>By the numbers</dt><dd><div class="nums">${b}${chips.length?`<div class="nchips">${chips.map(c=>`<span><b>${esc(c[1])}</b>${c[0]}</span>`).join('')}</div>`:''}</div>
        <span class="small muted">From the state’s ${esc(a.yr||'2026')} report card (2025–26 school year). “On grade level” means meeting or exceeding expectations on the SC READY tests. The dark tick is the state average. ${a.src?ext(a.src,'State data'):''}</span></dd>`;
    } else {
      const rows=[a.cls?['Class size',a.cls]:0,a.ap?['Advanced courses',a.ap]:0,a.out?['Where students go next',a.out]:0,a.acc?['Accreditation',a.acc]:0].filter(Boolean);
      if(rows.length) h+=`<dt>In the school’s words</dt><dd><ul class="evs">${rows.map(r=>`<li><b>${r[0]}:</b> ${esc(r[1])}</li>`).join('')}</ul><span class="small muted">As published by the school, not independently measured. ${a.src?ext(a.src,'Source'):''}</span></dd>`;
    }
  }
  return h;
};
P.cmpRows=r=>{const pct=v=>v!=null?v+'%':'';
  return r('Reading on grade level',s=>{const a=M.acad[s.id];return a?pct(a.ela):''})+r('Math on grade level',s=>{const a=M.acad[s.id];return a?pct(a.math):''})
   +r('Graduation rate',s=>{const a=M.acad[s.id];return a?pct(a.grad):''})+r('Students per teacher',s=>{const a=M.acad[s.id];return a?esc(a.st||a.cls||''):''})
   +r('How to visit',s=>{const t=M.tours[s.id];return t?esc(t.how):''})};

/* ---------- tours on the dates page ---------- */
P.visits=H=>{
  const ev=[]; Object.keys(M.tours).forEach(id=>{const s=H.byId(id); if(s) M.tours[id].ev.forEach(e=>{if(e.date>=todayStr()) ev.push(Object.assign({s},e))})});
  ev.sort((a,b)=>a.date<b.date?-1:1);
  const n=Object.keys(M.tours).length;
  return `<section id="visits"><div class="wrap">
    <div class="sec-head"><div><span class="script">Go and see for yourself</span><h2>Tours and open houses</h2><p>The dated events schools had posted when this guide was checked. Most schools book tours one family at a time instead; ${n} school pages in the directory say how.</p></div></div>
    ${ev.length?`<div class="dates">${ev.map(e=>`<div class="date-row"><div class="when">${day(e.date)}<br>${e.date.slice(0,4)}</div><div class="what"><b><a href="#/school/${e.s.id}">${esc(e.s.name)}</a></b><span class="n">${esc(e.what)}${e.who?' · '+esc(e.who):''}</span></div><div class="who">${esc(e.s.area)}</div></div>`).join('')}</div>`:'<p class="muted">No dated events are posted right now. Each school page says how to book a visit.</p>'}
    <div class="callout" style="margin-top:22px"><b>Charleston County magnets and charters:</b> the district says each one holds at least one tour or open house around the January 13 to February 18 application window. Those dates are posted on each school’s own site, usually in early January.</div>
  </div></section>`;
};

/* ---------- child care directory ---------- */
const CT={center:'Full-day center','church-halfday':'Church half-day',montessori:'Montessori','head-start':'Head Start',other:'Other'};
const CI={center:'home','church-halfday':'clock',montessori:'preschool','head-start':'apple',other:'bulb'};
let CF={area:'',type:'',baby:false};
const careCard=c=>`<article class="care">
  <div class="tags"><span class="tag k-${c.type==='center'?'charter':c.type==='church-halfday'?'private':c.type==='head-start'?'magnet':'preschool'}">${CT[c.type]||'Program'}</span>${c.abc_quality?`<span class="tag">ABC Quality ${esc(String(c.abc_quality).replace(/^ABC Quality:?\s*/i,''))}</span>`:''}</div>
  ${P.sticker?P.sticker(CI[c.type]||'home',c.type==='center'?'blue':c.type==='church-halfday'?'sun':c.type==='head-start'?'green':'pink','stk-sm'):''}<h3>${c.url?`<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>`:esc(c.name)}</h3>
  <div class="meta">${esc(c.area)}${c.ages?' · '+esc(c.ages):''}</div>
  ${c.schedule?`<p><b>Hours:</b> ${esc(c.schedule)}</p>`:''}
  ${c.tuition?`<p><b>Cost:</b> ${esc(c.tuition.text)} <span class="muted">(${esc(c.tuition.year||'year not stated')})</span></p>`:''}
  ${c.registration?`<p><b>Getting a place:</b> ${esc(c.registration)}</p>`:''}
  ${c.note?`<p class="muted">${esc(c.note)}</p>`:''}
  <p class="small muted" style="margin-top:auto">${esc(c.address||'')}${c.url?'':' · no website found; details from the state licensing record'}</p>
</article>`;
const careList=()=>M.care.filter(c=>(!CF.area||c.area===CF.area)&&(!CF.type||c.type===CF.type)&&(!CF.baby||(c.youngest_months!=null&&c.youngest_months<12))).sort((a,b)=>a.area===b.area?a.name.localeCompare(b.name):a.area.localeCompare(b.area));
P.care=H=>{
  const areas=[...new Set(M.care.map(c=>c.area))].sort(), opt=(v,l,cur)=>`<option value="${esc(v)}"${v===cur?' selected':''}>${esc(l)}</option>`;
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / <a href="#/ages">By age</a> / Child care and preschool</div>
    <span class="script">For the littlest ones</span>
    <h1>Child care and preschool</h1>
    <p class="lede">${M.care.length} programs for children from birth to five, across the three counties: full-day centers, church half-day preschools, Montessori and Head Start. Each was confirmed on its own website or the state licensing record on ${esc(D.meta.verified)}.</p>
  </div></div>
  <section><div class="wrap">
    <div class="g3 carehow">
      <div class="card">${ico('doc')}<h3>Check the inspection record</h3><p>Every licensed center’s inspections and any violations are public. Search the provider by name before you tour.</p><p>${ext('https://www.scchildcare.org/','State child care search')}</p></div>
      <div class="card">${ico('bulb')}<h3>What an ABC rating means</h3><p>ABC Quality is the state’s voluntary rating, A+ to C. Many good church and private-pay programs never sign up, so no rating is not a bad sign.</p></div>
      <div class="card">${ico('clock')}<h3>Move early</h3><p>Church preschools register in January for the fall. Infant rooms run waitlists all year, so call before the baby arrives.</p><p><a class="more" href="#/ages/baby">Baby and toddler guide</a></p></div>
    </div>
    <div class="filters" style="grid-template-columns:1fr 1fr 1fr;margin-top:28px">
      <label class="f">Area<select id="c-area">${opt('','Anywhere',CF.area)}${areas.map(a=>opt(a,a,CF.area)).join('')}</select></label>
      <label class="f">Kind<select id="c-type">${opt('','Any kind',CF.type)}${Object.keys(CT).map(k=>opt(k,CT[k],CF.type)).join('')}</select></label>
      <label class="f">Age<select id="c-baby">${opt('','Any age',CF.baby?'1':'')}${opt('1','Takes babies under 12 months',CF.baby?'1':'')}</select></label>
    </div>
    <div class="result-bar"><span id="c-count"></span></div>
    <div class="cares" id="c-list"></div>
    <p class="fine">This is a starting list, not every program in three counties, and no program paid to be on it. Prices are shown only where the program publishes them. Schools with preschool classes that continue into the grades are in the <a href="#/schools?stage=preschool">main directory</a>.</p>
  </div></section>`;
};
P.careInit=()=>{
  const draw=()=>{const l=careList(); document.getElementById('c-count').textContent=`${l.length} of ${M.care.length} programs`;
    document.getElementById('c-list').innerHTML=l.length?l.map(careCard).join(''):'<p class="muted">Nothing matches. Loosen a filter.</p>'};
  ['c-area','c-type','c-baby'].forEach(id=>document.getElementById(id).addEventListener('change',()=>{CF.area=document.getElementById('c-area').value;CF.type=document.getElementById('c-type').value;CF.baby=!!document.getElementById('c-baby').value;draw()}));
  draw();
};

/* ---------- extra help: special needs, gifted, after school, languages, military ---------- */
const DN={CCSD:'Charleston County',BCSD:'Berkeley County',DD2:'Dorchester Two'};
const dn=d=>DN[d]||d;
const src=u=>u?` <span class="small">${ext(String(u).split(' ; ')[0],'Source')}</span>`:'';
const fact=(k,v)=>v?`<p><b>${k}:</b> ${esc(v)}</p>`:'';
P.support=H=>{
  const S=M.support; if(!S) return '';
  const tabs=[['special','Learning differences'],['gifted','Gifted'],['after','After school and summer'],['language','English learners'],['military','Military families']];
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Extra help</div>
    <span class="script">Every kid is different</span>
    <h1>Extra help, and where to find it</h1>
    <p class="lede">Special education, gifted programs, after-school care, English learners and military moves: who to call in each district, and what the rules say.</p>
    <div class="stage-tabs">${tabs.map(t=>`<a href="#/support#${t[0]}">${t[1]}</a>`).join('')}</div>
  </div></div>

  <section id="special"><div class="wrap">
    <div class="sec-head"><div>${ico('bulb')}<h2>Learning differences and special education</h2><p>If you think your child needs to be evaluated, you can ask. The district has to respond, and it costs nothing.</p></div></div>
    <div class="g3">${S.special_ed.districts.map(d=>`<div class="card"><span class="kicker">${dn(d.district)}</span><h3>${esc(d.office.split(' (')[0])}</h3><p class="big-phone">${esc(d.phone)}</p>${fact('To ask for an evaluation',d.how)}${fact('Ages 3 to 5',d.child_find)}<p style="margin-top:auto">${ext(d.url,'District page')}</p></div>`).join('')}</div>
    <div class="callout" style="margin-top:24px"><b>Moving here with an IEP?</b> Federal law says a child who arrives with an IEP from another state keeps getting comparable services, at no cost, until the new district evaluates (if it needs to) and writes its own plan. Charleston County says no new screening is needed: hand over the IEP when you register.${src(S.special_ed.moving_with_iep.source)}</div>
    <h3 style="margin:36px 0 12px">Schools built for it</h3>
    <div class="g3">${S.special_ed.schools.map(x=>`<div class="card"><h3>${esc(x.name)}</h3><p>${esc(x.serves)}</p>${fact('Grades',x.grades)}${fact('Where',x.area)}${fact('Tuition',x.tuition)}<p style="margin-top:auto">${ext(x.url,'School site')}</p></div>`).join('')}</div>
    <p class="small muted" style="margin-top:10px">Pattison’s Academy, a public charter for children with severe disabilities, is in the <a href="#/school/pattisons">school directory</a>.</p>
    <h3 style="margin:36px 0 12px">Money that follows the child</h3>
    <div class="tips">${S.special_ed.money.map(x=>`<div class="tip">${ico('coin')}<div><h3>${esc(x.name)}</h3><p>${esc(x.text)}${src(x.source)}</p></div></div>`).join('')}</div>
    <h3 style="margin:36px 0 12px">People on your side</h3>
    <div class="tips">${S.special_ed.state_resources.map(x=>`<div class="tip">${ico('list')}<div><h3>${esc(x.name)}</h3><p>${esc(x.what)}</p><p class="small">${x.phone?esc(x.phone)+' · ':''}${x.url?ext(x.url,'Website'):''}</p></div></div>`).join('')}</div>
  </div></section>

  <section id="gifted" class="blk b-sun"><div class="wrap">
    <div class="sec-head"><div>${ico('high')}<h2>Gifted and talented</h2><p>South Carolina sets the bar statewide; each district runs its own testing and its own program.</p></div></div>
    <div class="callout plain"><b>The state rule:</b> ${esc(S.gifted.state_criteria.text)}${src(S.gifted.state_criteria.source)}</div>
    <div class="g3" style="margin-top:20px">${S.gifted.districts.map(d=>`<div class="card"><span class="kicker">${dn(d.district)}</span>${fact('When they test',d.screening)}${fact('The program',d.program)}${fact('Identified somewhere else',d.transfer)}<p style="margin-top:auto">${d.url?ext(d.url,'District page'):''}</p></div>`).join('')}</div>
    <h3 style="margin:32px 0 12px">In high school</h3>
    <ul class="plainlist">${S.gifted.high_school.map(x=>`<li>${esc(x.text)}${src(x.source)}</li>`).join('')}</ul>
  </div></section>

  <section id="after"><div class="wrap">
    <div class="sec-head"><div>${ico('clock')}<h2>After school and summer</h2><p>Each district runs its own paid program at school. Places are limited and registration opens months ahead.</p></div></div>
    <div class="g3">${S.after_school.districts.map(d=>`<div class="card"><span class="kicker">${dn(d.district)}</span><h3>${esc(d.program.split(' (')[0].split(',')[0])}</h3>${fact('Where',d.sites)}${fact('Hours',d.hours)}${fact('Cost',d.cost)}${fact('Signing up',d.registration)}${fact('Call',d.contact)}<p style="margin-top:auto">${d.url?ext(d.url,'Program page'):''}</p></div>`).join('')}</div>
    <h3 style="margin:36px 0 12px">Around town</h3>
    <div class="tips">${S.after_school.community.map(x=>`<div class="tip">${ico('pin')}<div><h3>${esc(x.name)}</h3><p>${esc(x.what)}</p>${fact('Cost',x.cost)}<p class="small">${x.url?ext(x.url,'Website'):''}</p></div></div>`).join('')}</div>
    <h3 style="margin:36px 0 12px">Summer</h3>
    <ul class="plainlist">${S.after_school.summer.map(x=>`<li>${esc(x.text)}${src(x.source)}</li>`).join('')}</ul>
    <p class="small muted">These are the most recent dates posted; none of the districts had published 2027–28 registration when this was checked. Expect similar timing and confirm with the program.</p>
  </div></section>

  <section id="language" class="blk b-blue"><div class="wrap">
    <div class="sec-head"><div>${ico('doc')}<h2>English learners</h2><p>Schools screen new students whose home language is not English and provide language support. You can ask for an interpreter.</p></div></div>
    <div class="g3">${S.english_learners.map(d=>`<div class="card"><span class="kicker">${dn(d.district)}</span>${fact('Who to call',d.contact)}${fact('How it works',d.how)}<p style="margin-top:auto">${d.url?ext(d.url,'Page'):''}</p></div>`).join('')}</div>
  </div></section>

  <section id="military"><div class="wrap narrow">
    <div class="sec-head"><div>${ico('box')}<h2>Military families</h2><p>South Carolina follows the interstate compact that protects children who move with a parent’s orders.</p></div></div>
    <ul class="plainlist">${S.military.map(x=>`<li>${esc(x.text)}${src(x.source)}</li>`).join('')}</ul>
  </div></section>`;
};
})();
