/* Charleston School Guide — Family Activity Guide: a month calendar fed by events.json (rebuilt daily) */
(function(){
const D=window.DATA, P=window.PAGES;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dt=s=>new Date(s.slice(0,10)+'T12:00:00');
const add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return ymd(d)};
const TODAY=()=>ymd(new Date());
const longDay=s=>dt(s).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
const clock=s=>{if(!s||s.length<16)return '';let h=+s.slice(11,13),m=s.slice(14,16);const ap=h<12?'am':'pm';h=h%12||12;return h+(m==='00'?'':':'+m)+' '+ap};
const KINDS=[['Story time','#5B82B5'],['Arts and making','#D5573A'],['Games and play','#3E6A45'],['STEM','#E0A21A'],['Music and shows','#8E5C9B'],['Festivals and outings','#C2607A'],['More fun','#8C8676']];
const KC=Object.fromEntries(KINDS);
const KI={'Story time':'book','Arts and making':'palette','Games and play':'ball','STEM':'flask','Music and shows':'note','Festivals and outings':'balloon','More fun':'star','School deadline':'pencil','School calendar':'calendar','School tour':'search'};
const AUD=[['','Everyone'],['little','Little ones, 0 to 5'],['kids','Kids'],['teens','Teens']];
const AL={little:'Ages 0 to 5',kids:'Kids',teens:'Teens',all:'All ages'};
const TRAD={1:['Lowcountry Oyster Festival at Boone Hall','https://boonehallplantation.com/'],2:['Southeastern Wildlife Exposition','https://sewe.com/'],3:['Cooper River Bridge Run and Kids Run (late March or early April)','https://bridgerun.com/'],4:['Cooper River Bridge Run and Kids Run (late March or early April)','https://bridgerun.com/'],5:['Spoleto and Piccolo Spoleto festivals begin','https://piccolospoleto.com/'],6:['Piccolo Spoleto, and summer reading at the library','https://www.ccpl.org/'],7:['Fourth of July fireworks at Patriots Point','https://www.patriotspoint.org/'],8:['Back to school: first-day dates are on the Dates page','#/dates'],9:['MOJA Arts Festival','https://mojafestival.com/'],10:['Coastal Carolina Fair in Ladson','https://coastalcarolinafair.org/'],11:['Holiday Festival of Lights opens at James Island County Park','https://www.ccprc.com/'],12:['Holiday Festival of Lights at James Island County Park','https://www.ccprc.com/']};

let DATA=null, LOADING=null;
const load=()=>LOADING||(LOADING=fetch('events.json?d='+TODAY()).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>(DATA=j)).catch(()=>(DATA={ev:[],sources:[],failed:1})));

/* plan (saved events) */
const PK='csg:plan';
const plan=()=>{try{return JSON.parse(localStorage.getItem(PK)||'{}')}catch(e){return {}}};
const savePlan=o=>{try{localStorage.setItem(PK,JSON.stringify(o))}catch(e){}};
const key=e=>e.url+'|'+e.s;

/* school items shown alongside the fun */
const schoolItems=()=>{
  const out=[]; (D.dates||[]).forEach(x=>{if(x.date) out.push({school:1,t:x.title,s:x.date,e:x.end||x.date,ad:1,loc:x.who||'',url:x.url||'#/dates',d:x.note||'',k:x.cat==='calendar'?'School calendar':'School deadline',point:1})});
  const T=(D.more&&D.more.tours)||{}; Object.keys(T).forEach(id=>{const s=D.schools.find(z=>z.id===id); if(s) T[id].ev.forEach(v=>out.push({school:1,t:s.name+': '+v.what,s:v.date,e:v.date,ad:1,loc:s.area,url:'#/school/'+id,d:v.who||'',k:'School tour',point:1}))});
  return out;
};

let ST={month:null,days:null,aud:'',area:'',kind:'',school:true};
const pass=e=>e.school?ST.school:((!ST.aud||e.aud.includes(ST.aud)||(ST.aud!=='teens'&&e.aud.includes('all')))&&(!ST.area||e.area===ST.area)&&(!ST.kind||e.k===ST.kind));
const onDay=(e,day)=>e.point?e.s.slice(0,10)===day:(e.s.slice(0,10)<=day&&(e.e||e.s).slice(0,10)>=day);
const all=()=>(DATA?DATA.ev:[]).concat(schoolItems());
const forDay=day=>all().filter(e=>pass(e)&&onDay(e,day)).sort((a,b)=>(b.school|0)-(a.school|0)||(b.ad-a.ad)||(a.s<b.s?-1:1));

const ics=list=>{
  const z=s=>s.replace(/[-:]/g,''), t=s=>String(s||'').replace(/([,;\\])/g,'\\$1').replace(/\n/g,' ');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Charleston School Guide//Family Activity Guide//EN'];
  list.forEach((e,i)=>{L.push('BEGIN:VEVENT','UID:'+Date.now()+'-'+i+'@charlestonschoolguide.com','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''));
    if(e.ad||e.s.length<16){L.push('DTSTART;VALUE=DATE:'+z(e.s.slice(0,10)),'DTEND;VALUE=DATE:'+z(add((e.point?e.s:(e.e||e.s)).slice(0,10),1)))}
    else{L.push('DTSTART;TZID=America/New_York:'+z(e.s)+'00'); const en=e.e&&e.e.length>=16?e.e:e.s.slice(0,11)+pad(Math.min(23,+e.s.slice(11,13)+1))+e.s.slice(13); L.push('DTEND;TZID=America/New_York:'+z(en)+'00')}
    L.push('SUMMARY:'+t(e.t),'LOCATION:'+t(e.loc),'DESCRIPTION:'+t((e.d||'')+' '+(e.url.startsWith('#')?'https://www.charlestonschoolguide.com/'+e.url:e.url)),'END:VEVENT')});
  L.push('END:VCALENDAR');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar'})); a.download=list.length===1?'event.ics':'family-plan.ics'; document.body.appendChild(a); a.click(); a.remove();
};

const item=(e,i)=>{const pl=plan(), on=!!pl[key(e)], c=e.school?'#1F2F4D':(KC[e.k]||'#8C8676');
  const when=e.school?(e.e&&e.e!==e.s&&!e.point?'':'')+'All day':e.ad?(e.e&&e.e.slice(0,10)!==e.s.slice(0,10)?'Through '+dt(e.e).toLocaleDateString('en-US',{month:'short',day:'numeric'}):'All day'):clock(e.s)+(e.e&&clock(e.e)?'<br><small>to '+clock(e.e)+'</small>':'');
  const link=e.url.startsWith('#')?`<a href="${esc(e.url)}">${esc(e.t)}</a>`:`<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.t)} ↗</a>`;
  return `<li class="ev${e.school?' ev-school':''}" style="--kc:${c}"><div class="ev-t">${when}</div><div class="ev-b"><h4>${link}</h4>
    <p class="ev-m"><span class="ev-k">${P.icon(KI[e.k]||'star','sm')}${esc(e.k)}</span>${e.aud?' · '+e.aud.map(a=>AL[a]).join(', '):''}${e.loc?' · '+esc(e.loc):''}${e.reg?' · sign-up needed':''}</p>${e.d?`<p class="ev-d">${esc(e.d)}</p>`:''}
    <p class="ev-a"><button class="linkbtn" data-plan="${i}" aria-pressed="${on}">${on?'♥ In my plan':'♡ Add to my plan'}</button><button class="linkbtn" data-ics="${i}">Add to my phone’s calendar</button></p></div></li>`};

let SHOWN=[];
const drawAgenda=()=>{
  const el=document.getElementById('cal-agenda'); if(!el) return; SHOWN=[]; let h='';
  ST.days.forEach(day=>{const l=forDay(day); h+=`<h3 class="ag-h">${longDay(day)}${day===TODAY()?' <span class="tag">Today</span>':''}<small>${l.length} ${l.length===1?'thing':'things'}</small></h3>`;
    h+=l.length?`<ul class="evl">${l.map(e=>{SHOWN.push(e);return item(e,SHOWN.length-1)}).join('')}</ul>`:`<p class="muted ag-none">${DATA&&DATA.through&&day>DATA.through?'Nothing posted this far ahead yet. Libraries and towns add events a few weeks out, and this page picks them up each morning.':'Nothing matches for this day. Try loosening a filter.'}</p>`});
  el.innerHTML=h;
};
const drawPlan=()=>{
  const el=document.getElementById('cal-plan'); if(!el) return; const t=TODAY();
  const l=Object.values(plan()).filter(e=>(e.e||e.s).slice(0,10)>=t).sort((a,b)=>a.s<b.s?-1:1);
  el.innerHTML=l.length?`<ul class="planl">${l.map(e=>`<li><b>${dt(e.s).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}${e.ad?'':', '+clock(e.s)}</b> ${esc(e.t)}<span class="small muted"> · ${esc(e.loc)}</span> <button class="linkbtn no-print" data-unplan="${esc(key(e))}">Remove</button></li>`).join('')}</ul>
    <div class="btn-row no-print"><button class="btn" id="plan-ics">Send it all to my calendar</button><button class="btn ghost" onclick="window.print()">Print my plan</button></div>`
    :'<p class="muted">Tap “Add to my plan” on anything that looks fun and it lands here, ready to print or send to your phone. It stays on this device.</p>';
};
const drawGrid=()=>{
  const el=document.getElementById('cal-grid'); if(!el) return;
  const [y,m]=ST.month.split('-').map(Number), first=new Date(y,m-1,1), n=new Date(y,m,0).getDate(), t=TODAY();
  document.getElementById('cal-title').textContent=first.toLocaleDateString('en-US',{month:'long',year:'numeric'});
  let h=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<div class="cg-h">${d}</div>`).join('')+'<div class="cg-x"></div>'.repeat(first.getDay());
  for(let d=1;d<=n;d++){const day=y+'-'+pad(m)+'-'+pad(d), l=forDay(day), fun=l.filter(e=>!e.school), sc=l.length-fun.length;
    const ks=[...new Set(fun.map(e=>e.k))].slice(0,4);
    h+=`<button class="cg-d${day===t?' is-today':''}${ST.days.includes(day)?' is-sel':''}${day<t?' is-past':''}" data-day="${day}" aria-label="${longDay(day)}, ${fun.length} activities${sc?', '+sc+' school dates':''}"><span class="cg-n">${d}</span>${sc?'<span class="cg-s" title="School date">★</span>':''}${fun.length?`<span class="cg-c">${fun.length}</span><span class="cg-k">${ks.map(k=>`<i style="background:${KC[k]}"></i>`).join('')}</span>`:''}</button>`}
  el.innerHTML=h;
  const tr=TRAD[m], box=document.getElementById('cal-trad');
  const sd=schoolItems().filter(e=>e.s.slice(0,7)===ST.month).length;
  box.innerHTML=`<b>${first.toLocaleDateString('en-US',{month:'long'})} at a glance</b><span>${(DATA?DATA.ev:[]).filter(e=>e.s.slice(0,7)===ST.month).length} family activities posted so far</span><span>★ ${sd} school ${sd===1?'date':'dates'} and tours</span>${tr?`<span>A Lowcountry tradition: <a href="${tr[1]}"${tr[1].startsWith('#')?'':' target="_blank" rel="noopener"'}>${esc(tr[0])}</a>. Dates move each year, so check with the organizer.</span>`:''}`;
};
const draw=()=>{drawGrid();drawAgenda();drawPlan()};
const weekend=()=>{const d=new Date(), g=d.getDay(); const sat=g===0?add(TODAY(),-1):add(TODAY(),6-g); return g===0?[TODAY()]:[sat,add(sat,1)]};

P.calendar=H=>{
  const opt=(v,l,c)=>`<option value="${esc(v)}"${v===c?' selected':''}>${esc(l)}</option>`;
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Family Activity Guide</div>
    <span class="script">What are we doing this weekend?</span>
    <h1>Family Activity Guide</h1>
    <p class="lede">Story times, craft afternoons, parades and museum mornings across the Lowcountry, on one calendar with your school deadlines. It refills itself every morning from library, town and museum listings.</p>
    <p class="cal-fresh" id="cal-fresh">Loading today’s listings…</p>
  </div></div>
  <section><div class="wrap">
    <div class="cal-bar">
      <div class="cal-nav"><button class="btn ghost" id="cal-prev" aria-label="Previous month">‹</button><h2 id="cal-title"></h2><button class="btn ghost" id="cal-next" aria-label="Next month">›</button></div>
      <div class="cal-quick"><button class="btn" id="cal-today">Today</button><button class="btn" id="cal-wknd">This weekend</button></div>
    </div>
    <div class="filters cal-f">
      <label class="f">Who’s coming<select id="cal-aud">${AUD.map(a=>opt(a[0],a[1],ST.aud)).join('')}</select></label>
      <label class="f">Where<select id="cal-area"><option value="">Anywhere</option></select></label>
      <label class="f">What kind<select id="cal-kind">${opt('','Anything',ST.kind)}${KINDS.map(k=>opt(k[0],k[0],ST.kind)).join('')}</select></label>
      <label class="f cal-chk"><span>School dates</span><span class="chk"><input type="checkbox" id="cal-school"${ST.school?' checked':''}> Show deadlines and tours</span></label>
    </div>
    <div class="cal-main">
      <div>
        <div class="cal-grid" id="cal-grid"></div>
        <div class="cal-legend">${KINDS.map(k=>`<span style="--kc:${k[1]}">${P.icon(KI[k[0]],'sm')}${k[0]}</span>`).join('')}<span>★ School date</span></div>
        <div class="cal-trad" id="cal-trad"></div>
      </div>
      <div class="cal-agenda" id="cal-agenda" aria-live="polite"></div>
    </div>
  </div></section>
  <section class="blk b-sun"><div class="wrap narrow">
    <div class="sec-head"><div><span class="script">Pencil it in</span><h2>My family plan</h2></div></div>
    <div id="cal-plan"></div>
  </div></section>
  <section><div class="wrap narrow">
    <h3>Where this comes from</h3>
    <div id="cal-src" class="small"></div>
    <p class="fine">Listings are copied from each organizer’s public calendar once a day and can change or fill up after that, so tap through to confirm before you load the car. Activities are sorted into kinds and ages automatically from their titles, which is occasionally wrong. Nobody pays to be listed.</p>
  </div></section>`;
};
P.calendarInit=()=>{
  const t=TODAY(); if(!ST.month){ST.month=t.slice(0,7);ST.days=[t]}
  const $=id=>document.getElementById(id);
  const shift=n=>{const [y,m]=ST.month.split('-').map(Number), d=new Date(y,m-1+n,1); ST.month=d.getFullYear()+'-'+pad(d.getMonth()+1); drawGrid()};
  $('cal-prev').onclick=()=>shift(-1); $('cal-next').onclick=()=>shift(1);
  $('cal-today').onclick=()=>{ST.month=t.slice(0,7);ST.days=[t];draw()};
  $('cal-wknd').onclick=()=>{ST.days=weekend();ST.month=ST.days[0].slice(0,7);draw();$('cal-agenda').scrollIntoView({behavior:'smooth',block:'nearest'})};
  ['aud','area','kind'].forEach(k=>$('cal-'+k).onchange=e=>{ST[k]=e.target.value;draw()});
  $('cal-school').onchange=e=>{ST.school=e.target.checked;draw()};
  $('cal-grid').onclick=e=>{const b=e.target.closest('[data-day]'); if(!b) return; ST.days=[b.dataset.day]; draw(); if(window.innerWidth<900) $('cal-agenda').scrollIntoView({behavior:'smooth',block:'start'})};
  $('cal-agenda').onclick=e=>{const p=e.target.closest('[data-plan]'), i=e.target.closest('[data-ics]');
    if(p){const ev=SHOWN[+p.dataset.plan], o=plan(), k=key(ev); if(o[k]) delete o[k]; else o[k]={t:ev.t,s:ev.s,e:ev.e,ad:ev.ad,loc:ev.loc,url:ev.url,d:ev.d,point:ev.point}; savePlan(o); drawAgenda(); drawPlan()}
    if(i) ics([SHOWN[+i.dataset.ics]])};
  $('cal-plan').onclick=e=>{const u=e.target.closest('[data-unplan]'); if(u){const o=plan(); delete o[u.dataset.unplan]; savePlan(o); drawAgenda(); drawPlan()} if(e.target.id==='plan-ics'){const t2=TODAY(); ics(Object.values(plan()).filter(x=>(x.e||x.s).slice(0,10)>=t2))}};
  draw();
  load().then(()=>{ if(!$('cal-grid')) return;
    const areas=[...new Set(DATA.ev.map(e=>e.area))].sort(); $('cal-area').innerHTML='<option value="">Anywhere</option>'+areas.map(a=>`<option${a===ST.area?' selected':''}>${esc(a)}</option>`).join('');
    $('cal-fresh').textContent=DATA.failed?'Today’s listings could not be loaded. School dates are still shown; try again in a little while.':`${DATA.ev.length} activities through ${dt(DATA.through).toLocaleDateString('en-US',{month:'long',day:'numeric'})} · last refreshed ${dt(DATA.updated).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}`;
    $('cal-src').innerHTML=DATA.sources.length?'<ul class="plainlist">'+DATA.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a> · ${s.n} listings${s.ok?'':' (could not be reached on the last refresh; showing the previous copy)'}</li>`).join('')+'<li>School deadlines and tours come from this guide’s own <a href="#/dates">Dates page</a>.</li></ul>':'';
    draw()});
};

/* home page teaser */
P.calTeaser=()=>`<section class="blk b-blue"><div class="wrap">
  <div class="sec-head"><div><span class="script">Fresh every morning</span><h2>What are we doing this weekend?</h2><p>Story times, crafts, parades and museum mornings, pulled daily from library, town and museum calendars.</p></div><a class="btn" href="#/calendar">Open the Family Activity Guide</a></div>
  <div class="g3" id="cal-teaser"><div class="card"><p class="muted">Loading this weekend…</p></div></div>
</div></section>`;
P.calTeaserInit=()=>load().then(()=>{const el=document.getElementById('cal-teaser'); if(!el) return;
  const w=weekend(), t=TODAY(); let l=DATA.ev.filter(e=>w.some(d=>onDay(e,d))); let lab='This weekend';
  if(l.length<3){l=DATA.ev.filter(e=>(e.e||e.s).slice(0,10)>=t);lab='Coming up'}
  const seen=new Set(), pick=[]; ['Festivals and outings','Music and shows','STEM','Arts and making','Story time','Games and play','More fun'].forEach(k=>{const e=l.find(x=>x.k===k&&!seen.has(x.t)); if(e&&pick.length<3){pick.push(e);seen.add(e.t)}});
  el.innerHTML=pick.length?pick.map(e=>`<a class="card typecard" href="#/calendar">${P.sticker(KI[e.k]||'star',['sun','pink','green'][pick.indexOf(e)%3])}<span class="kicker">${lab} · ${esc(e.k)}</span><h3>${esc(e.t)}</h3><p>${dt(e.s).toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'})}${e.ad?'':', '+clock(e.s)}<br>${esc(e.loc)}</p><span class="more">${l.length} things on</span></a>`).join(''):'<div class="card"><p class="muted">Listings are refreshing. Open the guide to see the month.</p></div>';
});
})();
