/* Charleston School Guide — icons, the "where do I start" picker, the application-season chart, insider notes */
(function(){
const D=window.DATA, P=window.PAGES;
const I={
 baby:'M9 3h6M10 3v3l-2 3v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9l-2-3V3M8 13h8',
 preschool:'M3 13h8v8H3zM13 13h8v8h-8zM8 3h8v8H8z',
 elementary:'M7 9a5 5 0 0 1 10 0v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM9.5 5.5V5a2.5 2.5 0 0 1 5 0v.5M9 14h6v3H9zM7 11h10',
 middle:'M4 4.5A1.5 1.5 0 0 1 5.5 3H20v14H6a2 2 0 0 0 0 4h14M8 7h8M8 11h5',
 high:'M2 9l10-5 10 5-10 5zM6 11.5V16c2 2 10 2 12 0v-4.500M22 9v6',
 home:'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
 magnet:'M6 3v9a6 6 0 0 0 12 0V3h-4v9a2 2 0 0 1-4 0V3zM6 7h4M14 7h4',
 ticket:'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v2M14 11v2M14 15v2',
 columns:'M3 9l9-6 9 6zM5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18',
 pin:'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
 calendar:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
 coin:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9.5c-.5-1-1.600-1.500-3-1.500-1.700 0-3 .8-3 2s1.200 1.800 3 2 3 .8 3 2-1.300 2-3 2c-1.500 0-2.600-.6-3-1.500M12 6v12',
 bus:'M5 4h14a1 1 0 0 1 1 1v12H4V5a1 1 0 0 1 1-1zM4 11h16M7 17v2.500M17 17v2.500M7.500 14h.01M16.500 14h.01',
 apple:'M12 7.500c-2-2-6-1-6 4 0 4 2.500 8 4 8 1 0 1-.5 2-.5s1 .5 2 .5c1.500 0 4-4 4-8 0-5-4-6-6-4zM12 7.500c0-2 1-3.500 3-4.500',
 clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
 bulb:'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.7.7-1 1.500-1 2.500H9c0-1-.3-1.800-1-2.500z',
 box:'M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9',
 doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',
 list:'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2'
};
P.icon=(k,cls)=>`<svg class="ico ${cls||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[k]||I.bulb}"/></svg>`;

/* ---------- where do I start ---------- */
const Q=[
 {k:'stage',q:'My child is',o:[['baby','Under 3'],['preschool','3 or 4'],['elementary','In elementary'],['middle','In middle school'],['high','In high school']]},
 {k:'where',q:'We are',o:[['here','Living here'],['moving','Moving here soon'],['arrived','Just arrived']]},
 {k:'kind',q:'We are thinking',o:[['public','Public'],['private','Private'],['unsure','Not sure yet']]}
];
const load=()=>{try{return JSON.parse(localStorage.getItem('csg:path')||'{}')}catch(e){return {}}};
P.pathfinder=()=>`<section class="blk b-sun pathsec"><div class="wrap">
  <div class="sec-head center"><div><span class="script">Not sure where to begin?</span><h2>Three taps, and here’s your plan</h2></div></div>
  <div class="path" id="path">
    ${Q.map(q=>`<div class="path-q"><span class="path-l">${q.q}…</span><div class="path-o" data-k="${q.k}">${q.o.map(o=>`<button data-v="${o[0]}">${o[1]}</button>`).join('')}</div></div>`).join('')}
    <div class="path-out" aria-live="polite"></div>
  </div>
</div></section>`;
function plan(a,H){
  const st=D.stages.find(s=>s.id===a.stage), steps=[];
  if(a.where==='moving') steps.push(['pin','Work out your district before you fall for a house','The county line, not the city name, decides the schools. The map shows which places are which.','#/moving#districts','Open the map']);
  if(a.where==='arrived') steps.push(['list','Run the first-week checklist','Address lookup, registration, the South Carolina immunization certificate and records from your old school.','#/moving#first-week','Open the checklist']);
  steps.push([st.id,`Read the ${st.label.toLowerCase()} guide`,'What you are choosing between at this age, how each one lets children in, and what to do now.','#/ages/'+st.id,'Read the guide']);
  if(a.stage==='baby'||a.stage==='preschool') steps.push(['preschool','Browse child care and preschool programs','Full-day centers, church half-day preschools, Montessori and Head Start, with hours and how to get a place.','#/care','See programs']);
  if(a.stage==='baby') steps.push(['coin','Know what care costs, and what help exists','Infant care is the hardest thing to find here. See the prices and the programs that help pay.','#/cost#early','See costs']);
  else if(a.kind==='public') steps.push(['magnet','Look past your zoned school too','Magnets, public Montessori and charters are free, but every one has its own application.',`#/schools?stage=${st.id}&kind=public`,'See public options']);
  else if(a.kind==='private') steps.push(['columns','Compare private schools and what they charge','Published tuition for each school, plus the state scholarship and school aid that bring it down.',`#/schools?stage=${st.id}&kind=private`,'See private schools']);
  else steps.push(['bulb','See both sides before you decide','Start with what is free and what it takes to get in, then look at tuition and the help available.',`#/schools?stage=${st.id}`,'See every option']);
  if(a.kind!=='public'&&a.stage!=='baby') steps.push(['coin','Check the money early','Aid forms are separate from admission and are due around February 1.','#/cost','Cost and aid']);
  const next=H.upcoming(0,e=>e.cat!=='calendar'&&(!e.stages||e.stages.includes(st.id))).slice(0,3);
  return `<div class="plan"><span class="script">Your game plan</span>
    <ol>${steps.map((s,i)=>`<li>${P.icon(s[0])}<div><b>${i+1}. ${s[1]}</b><span>${s[2]}</span><a class="more" href="${s[3]}">${s[4]}</a></div></li>`).join('')}</ol>
    ${next.length?`<div class="plan-dates"><span class="kicker">${P.icon('calendar','sm')} On your calendar</span>${next.map(e=>`<div><span class="when">${e.end&&H.daysTo(e.date)<0?'Closes '+H.fmt(e.end):H.fmt(e.date)}</span> ${H.esc(e.title)}</div>`).join('')}<a class="more" href="#/dates">All dates</a></div>`:''}
  </div>`;
}
P.pathInit=H=>{
  const root=document.getElementById('path'); if(!root) return; let a=load();
  const paint=()=>{
    root.querySelectorAll('.path-o').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',a[g.dataset.k]===b.dataset.v)));
    const out=root.querySelector('.path-out'), left=Q.filter(q=>!a[q.k]).length;
    out.innerHTML=left?`<p class="path-hint">${left===3?'Pick one in each row.':left+' more to go.'}</p>`:plan(a,H);
  };
  root.addEventListener('click',e=>{const b=e.target.closest('.path-o button'); if(!b) return; a[b.parentNode.dataset.k]=b.dataset.v; try{localStorage.setItem('csg:path',JSON.stringify(a))}catch(x){} paint()});
  paint();
};

/* ---------- application season at a glance ---------- */
const Y0=new Date(2026,8,1), Y1=new Date(2027,8,1), pos=s=>{const d=new Date(s+'T00:00:00');return Math.max(0,Math.min(100,(d-Y0)/(Y1-Y0)*100))};
const ROWS=[
 {i:'columns',n:'Private schools',pre:['2026-09-15','2026-12-10','Tours and open houses'],bar:['2026-12-11','2027-02-12','Applications due, school by school'],dots:[['2027-03-12','Decisions at most independent schools']]},
 {i:'magnet',n:'Charleston County magnets, Montessori and choice',bar:['2027-01-13','2027-02-18','One application, up to five schools'],dots:[['2027-04-22','Results']]},
 {i:'magnet',n:'Berkeley County choice',bar:['2026-12-01','2027-03-01','First come, first served'],dots:[['2027-04-02','Answers']]},
 {i:'magnet',n:'Dorchester Two transfers',bar:['2026-11-24','2027-02-22','The only window'],dots:[['2027-03-08','Answers']]},
 {i:'ticket',n:'Charter school lotteries',bar:['2026-11-01','2027-03-11','Each school sets its own dates'],dots:[]},
 {i:'preschool',n:'Public pre-K, Charleston County',bar:['2027-01-13','2027-04-21','Apply at your zoned school'],dots:[['2027-04-22','First offers'],['2027-06-15','Second round']]},
 {i:'coin',n:'State scholarship (ESTF)',bar:['2026-11-01','2027-02-15','Renewals, then priority families'],post:['2027-02-16','2027-04-15','Everyone eligible, until places run out'],dots:[]},
 {i:'home',n:'Your zoned school',pre:['2026-09-01','2027-08-31','No deadline. Register once you have an address.'],dots:[]}
];
const MON=['Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'];
P.season=H=>{
  const now=new Date(), t=(now-Y0)/(Y1-Y0)*100, show=t>=0&&t<=100;
  const seg=(s,cls)=>s?`<i class="sz-bar ${cls}" style="left:${pos(s[0])}%;width:${Math.max(1.200,pos(s[1])-pos(s[0]))}%" title="${s[2]}"></i>`:'';
  const f=s=>H.fmtShort?H.fmtShort(s):H.fmt(s);
  return `<div class="season">
   <div class="sz-legend"><span><i class="sz-bar on" style="position:static;width:26px"></i>Window to apply</span><span><i class="sz-dot" style="position:static"></i>Answers arrive</span>${show?'<span><i class="sz-now" style="position:static;height:14px"></i>Today</span>':''}</div>
   <div class="sz-scroll"><div class="sz-grid">
    <div class="sz-row sz-head"><div class="sz-name"></div><div class="sz-track">${MON.map((m,i)=>`<b style="left:${i/12*100}%">${m}</b>`).join('')}</div></div>
    ${ROWS.map(r=>`<div class="sz-row"><div class="sz-name">${P.icon(r.i,'sm')}<span>${r.n}</span></div>
      <div class="sz-track">${seg(r.pre,'pre')}${seg(r.bar,'on')}${seg(r.post,'post')}${r.dots.map(d=>`<i class="sz-dot" style="left:${pos(d[0])}%" title="${d[1]}"></i>`).join('')}${show?`<i class="sz-now" style="left:${t}%"></i>`:''}
      <em>${[r.pre&&!r.bar?r.pre[2]:'',r.bar?`${r.bar[2]}: ${f(r.bar[0])} to ${f(r.bar[1])}`:'',r.post?r.post[2]+' from '+f(r.post[0]):'',...r.dots.map(d=>`${d[1]} ${f(d[0])}`)].filter(Boolean).join(' · ')}</em></div></div>`).join('')}
   </div></div>
   <p class="fine" style="margin-top:10px">For the school year that starts in August 2027. Private and charter schools each set their own dates inside these spans; the exact ones are in the list below.</p>
  </div>`;
};

/* ---------- insider notes ---------- */
const NOTES=[
 ['Getting in',[
  ['list','In Charleston County, the order you list schools in does not matter.','You can name up to five, and neither the ranking nor how early you apply inside the window changes your odds. You can only accept one seat.'],
  ['clock','Berkeley County works the opposite way.','Its school choice is first come, first served, so there the day you apply does matter.'],
  ['ticket','A waitlist does not carry over.','Charleston County magnet waitlists stop at 150 names and are wiped each year. If you want the school next year, you apply again.'],
  ['home','Zoned does not always mean a seat.','Cane Bay Elementary and Cane Bay Middle are capped. When they fill, new children are bused to the Westview schools, in the order families registered.'],
  ['magnet','Buist Academy now starts in third grade.','The kindergarten route in is Memminger Elementary, whose students get priority at Buist later.'],
  ['preschool','Public Montessori needs an application even if you live in the zone.','For the 3-year-old and 4-year-old classes and for grades 6 to 8, every family applies.'],
  ['ticket','Most charters run their own lottery.','Only four are inside the Charleston County application. The rest have their own forms and their own dates, some closing in January.'],
  ['high','At Academic Magnet, the top two eighth graders from every county middle school are in.','Everyone else needs 12 points out of 14 and is ranked by score.'],
  ['pin','You can apply before you move, but you have to prove you arrived.','A Charleston County choice seat won from outside the county needs proof of residency by June 30, 2027.']
 ]],
 ['Daily life',[
  ['calendar','School starts in early August.','August 5 in Dorchester Two, August 11 in Charleston County and August 12 in Berkeley this year. Plan summer travel around it.'],
  ['clock','The school day may not be the one you are used to.','Most Charleston County elementary schools run 7:25 to 2:25. Dorchester Two high schools run 9:15 to 4:00.'],
  ['bus','A free school is not always a free ride.','Countywide magnets use central bus stops, often a shopping center, and rides can pass 90 minutes. Most charters have no bus at all.'],
  ['apple','Lunch is free for everyone in Berkeley and Dorchester Two, and only at some schools in Charleston County.','None of the Mount Pleasant schools were on the latest free-meals list.'],
  ['calendar','The three districts do not share a spring break.','Berkeley starts March 26 this year; the other two start March 29. It matters if your children end up in different districts or you carpool across the line.'],
  ['doc','You register again every year in Charleston County.','And a new student is not enrolled until the school has approved the paperwork.']
 ]],
 ['Money and paperwork',[
  ['coin','Financial aid is a separate application, and it is due early.','Around February 1 at the big independent schools, often before you know whether your child got in.'],
  ['coin','The state scholarship reaches further up the income scale than people expect.','$7,795 per child for 2027–28, for a family of four earning up to $165,000. Places ran out last time, so apply the first day you are allowed.'],
  ['columns','Catholic schools have two or three prices.','Registered, contributing parishioners often pay $2,000 to $7,000 less than everyone else.'],
  ['doc','Your out-of-state shot record will not do.','South Carolina wants its own Certificate of Immunization, which a doctor here or a county health department transfers your records onto.'],
  ['baby','Get on infant care lists before the baby arrives.','In a 2024 survey of local providers, 45% had no openings at all.']
 ]]
];
P.insiderCount=NOTES.reduce((n,g)=>n+g[1].length,0);
P.insider=H=>`<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Insider notes</div>
    <span class="script">Psst…</span>
    <h1>${P.insiderCount} things nobody tells you</h1>
    <p class="lede">The stuff parents here usually learn a year too late, in one place. Every one comes from a school, district or state source, checked ${D.meta.verified}.</p>
  </div></div>
  ${NOTES.map((g,gi)=>`<section><div class="wrap"><div class="sec-head"><div><span class="kicker">Part ${gi+1}</span><h2>${g[0]}</h2></div></div>
    <div class="tips">${g[1].map(n=>`<div class="tip">${P.icon(n[0])}<div><h3>${n[1]}</h3><p>${n[2]}</p></div></div>`).join('')}</div></div></section>`).join('')}
  <section class="blk b-blue last"><div class="wrap narrow" style="text-align:center"><span class="script">Now what?</span><h2>Put it to work</h2>
    <div class="btn-row" style="justify-content:center"><a class="btn" href="#/dates">See what’s due</a><a class="btn ghost" href="#/schools">Browse the schools</a><a class="btn ghost" href="#/moving">Moving guide</a></div></div></section>`;
})();
