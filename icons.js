/* Charleston School Guide — the fun icon family: extra drawings, "sticker" badges, coastal motifs,
   and one rule-based pass that places them wherever a label repeats. */
(function(){
const P=window.PAGES, base=P.icon;
const J={
 book:'M4 5c3-1 6-1 8 1c2-2 5-2 8-1v13c-3-1-6-1-8 1c-2-2-5-2-8-1zM12 6v13',
 palette:'M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200c-.6-1.400.3-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 12v.01M9.500 8v.01M14 7v.01',
 ball:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM3.500 9.500c4 0 6.500-2.500 7-6.300M20.500 14.500c-4 0-6.500 2.500-7 6.300M6 5.500c6 2 10.500 6.500 12.500 12.500',
 flask:'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9',
 note:'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0a3 3 0 0 1 6 0z',
 balloon:'M12 3a6 6 0 0 1 6 6c0 4-3 7-6 7s-6-3-6-7a6 6 0 0 1 6-6zM11 16h2M12 16v1.500c0 2-2 1.500-2 3.500',
 star:'M12 3l2.700 5.600l6.100.9l-4.400 4.300l1 6.100L12 17l-5.400 2.900l1-6.100L3.200 9.500l6.100-.9z',
 wave:'M2 9c2.500-3 5-3 7.500 0s5 3 7.500 0s3.500-2 5-1M2 15c2.500-3 5-3 7.500 0s5 3 7.500 0s3.500-2 5-1',
 sun:'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.800 1.800M17.200 17.200L19 19M19 5l-1.800 1.800M6.800 17.200L5 19',
 shell:'M3 12a9 9 0 0 1 18 0l-6 8H9zM12 20V3M9 20L5.500 6M15 20l3.500-14',
 palmetto:'M12 21V11M12 11c-1-4-4-6-8-5.500M12 11c1-4 4-6 8-5.500M12 11c-3-1.500-6-.5-8 2M12 11c3-1.500 6-.5 8 2M12 11V4M9 21h6',
 pineapple:'M12 9c3 0 5 2.500 5 6s-2 6-5 6s-5-2.500-5-6s2-6 5-6zM12 9c0-3-2-4-3.500-5M12 9c0-3 2-4 3.500-5M12 9V3M8.500 13l7 5M15.500 13l-7 5',
 anchor:'M12 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4zM12 7v14M5 13a7 7 0 0 0 14 0M8 11h8',
 heart:'M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z',
 search:'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM16 16l5 5',
 pencil:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
 chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 people:'M9 11a3.500 3.500 0 1 0 0-7a3.500 3.500 0 0 0 0 7zM2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.500 2.800 3.500 5.500',
 chat:'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5'
};
P.icon=(k,cls)=>J[k]?`<svg class="ico ${cls||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${J[k]}"/></svg>`:base(k,cls);
const TONES=['sun','blue','pink','green'];
P.sticker=(k,tone,cls)=>`<span class="stk t-${tone||'sun'} ${cls||''}" aria-hidden="true">${P.icon(k)}</span>`;
P.motif=()=>`<div class="motif" aria-hidden="true">${['wave','shell','palmetto','pineapple','sun','anchor','wave'].map(k=>P.icon(k)).join('')}</div>`;

/* which drawing goes with which heading or label */
const HEAD=[[/tour|open house|see for yourself/i,'search'],[/weekend|family plan/i,'sun'],[/tuition|scholarship|money|cost|aid\b/i,'coin'],[/child care|pre-k|preschool|littlest/i,'baby'],
 [/calendar|rhythm|season|coming up|dates|deadline|applications/i,'calendar'],[/district|area by area|county|map/i,'pin'],[/paperwork|asks for|where this comes from|sources/i,'doc'],
 [/nobody|insider|different here|bits parents/i,'chat'],[/how old|kiddo/i,'apple'],[/schools,|explor|find a school|compare/i,'search'],[/three taps|plan|what you can still do/i,'list'],
 [/gifted/i,'star'],[/after school|summer/i,'sun'],[/military/i,'anchor'],[/english/i,'book'],[/learning differences|special/i,'heart'],[/photograph/i,'shell']];
const DT={'Grades':'pencil','Area':'pin','District / authorizer':'columns','Affiliation':'columns','Enrollment':'people','Founded':'anchor','Tuition':'coin','Cost':'coin','How to get in':'ticket','Go and see it':'search','By the numbers':'chart','In the school’s words':'chat','Financial aid':'heart','State report card':'star','Good to know':'bulb','Checked against':'list'};
const TAG={'k-private':'columns','k-preschool':'preschool','k-magnet':'magnet','k-charter':'ticket','k-zoned':'home'};
P.decorate=()=>{
  const app=document.getElementById('app'); if(!app) return;
  app.querySelectorAll('.sec-head:not([data-i])').forEach((h,i)=>{h.dataset.i=1; if(h.querySelector('.ico')) return; const t=(h.querySelector('h2')||{}).textContent||''; const m=HEAD.find(r=>r[0].test(t)); if(!m) return;
    const box=h.querySelector('h2').parentNode; box.insertAdjacentHTML('afterbegin',P.sticker(m[1],TONES[i%4],'stk-head'))});
  app.querySelectorAll('.facts dt:not([data-i]), dl dt:not([data-i])').forEach(d=>{d.dataset.i=1; const k=DT[d.textContent.trim()]; if(k) d.insertAdjacentHTML('afterbegin',P.icon(k,'sm'))});
  app.querySelectorAll('.tag[class*="k-"]:not([data-i])').forEach(t=>{t.dataset.i=1; if(t.closest('.care')) return; const c=[...t.classList].find(x=>TAG[x]); if(c) t.insertAdjacentHTML('afterbegin',P.icon(TAG[c],'sm'))});
};
document.addEventListener('DOMContentLoaded',()=>{
  const app=document.getElementById('app'); if(app){new MutationObserver(()=>P.decorate()).observe(app,{childList:true,subtree:true}); P.decorate()}
  const so=document.querySelector('.signoff'); if(so) so.insertAdjacentHTML('beforebegin',P.motif());
});
})();
