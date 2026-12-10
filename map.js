/* Charleston School Guide — the "lay of the land" particle map on the moving page.
   A sketch map: each bubble is an area, each dot is a school in the guide. */
(function(){
const D=window.DATA;
const COL={C:'#5B82B5',B:'#3E6A45',D:'#D5573A',P:'#E0A21A',S:'#1F2F4D'};
const RUN={C:'Charleston County schools',B:'Berkeley County schools',D:'Dorchester Two schools',P:'Private and preschool',S:'State-authorized charters'};
// name in D.areas -> [lat, lon, short label, area name used on school records]
const GEO={
 'Mount Pleasant':[32.845,-79.83,'Mount Pleasant','Mount Pleasant'],
 'Isle of Palms & Sullivan’s Island':[32.775,-79.775,'IOP & Sullivan’s',null],
 'Downtown Charleston':[32.782,-79.938,'Downtown','Downtown'],
 'West Ashley':[32.805,-80.045,'West Ashley','West Ashley'],
 'James Island & Folly Beach':[32.705,-79.945,'James Island & Folly','James Island'],
 'Johns Island, Kiawah & Seabrook':[32.69,-80.09,'Johns Island & Kiawah','Johns Island'],
 'North Charleston & Park Circle':[32.885,-79.995,'North Charleston','North Charleston'],
 'Daniel Island & Cainhoy':[32.875,-79.895,'Daniel Island','Daniel Island'],
 'Hanahan':[32.935,-80.0,'Hanahan','Hanahan'],
 'Goose Creek':[32.995,-80.035,'Goose Creek','Goose Creek'],
 'Summerville':[33.02,-80.19,'Summerville','Summerville'],
 'Nexton, Cane Bay & Carnes Crossroads':[33.09,-80.11,'Nexton & Cane Bay',null],
 'Moncks Corner':[33.2,-80.0,'Moncks Corner','Moncks Corner'],
 'Ladson':[32.975,-80.115,'Ladson',null],
 'Hollywood, Ravenel & Meggett':[32.755,-80.225,'Hollywood & Ravenel','Hollywood & Meggett'],
 'Awendaw & McClellanville':[33.04,-79.61,'Awendaw','Awendaw & McClellanville']
};
const B={lon0:-80.31,lon1:-79.52,lat0:32.6,lat1:33.27};
const runOf=s=>{const d=s.district||'';
  if(s.kind==='private'||s.kind==='preschool') return 'P';
  if(/Charleston County/.test(d)) return 'C'; if(/Berkeley/.test(d)) return 'B'; if(/Dorchester/.test(d)) return 'D'; return 'S'};
const distOf=a=>{const d=a.district,o=[];
  if(/^Three/.test(d)) return ['C','B','D'];
  if(/Charleston County/.test(d)) o.push('C'); if(/Berkeley/.test(d)) o.push('B'); if(/Dorchester/.test(d)) o.push('D'); return o};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};

window.PMAP_HTML=()=>`
<div class="pmap" id="pmap">
  <div class="pmap-head"><span class="script">Poke around</span><h3>The lay of the land</h3>
    <p>Every bubble is a place families land, and every dot inside is a school in this guide, colored by who runs it. Tap a place to see its district and high school.</p></div>
  <div class="pmap-chips" role="group" aria-label="Highlight schools by who runs them">
    <button data-f="all" class="on">Everything</button>
    ${['C','B','D','P','S'].map(k=>`<button data-f="${k}"><i style="background:${COL[k]}"></i>${RUN[k]}</button>`).join('')}
  </div>
  <div class="pmap-body">
    <div class="pmap-stage"><canvas aria-label="Sketch map of the Charleston area. Use the list beside it to pick a place."></canvas><div class="pmap-tip" hidden></div></div>
    <aside class="pmap-panel" aria-live="polite"></aside>
  </div>
  <p class="fine" style="margin-top:14px">A sketch, not a survey. Places sit roughly where they are on a real map, nudged apart so you can read them, and dots are grouped by area rather than pinned to each school’s address. Always check an exact address with the district.</p>
</div>`;

window.PMAP_INIT=()=>{
  const root=document.getElementById('pmap'); if(!root) return;
  const cv=root.querySelector('canvas'), ctx=cv.getContext('2d'), tip=root.querySelector('.pmap-tip'), panel=root.querySelector('.pmap-panel'), stage=root.querySelector('.pmap-stage');
  const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const areas=D.areas.filter(a=>GEO[a.name]).map(a=>{const g=GEO[a.name];return {a,lat:g[0],lon:g[1],label:g[2],key:g[3],dist:distOf(a),schools:g[3]?D.schools.filter(s=>s.area===g[3]):[],x:0,y:0,r:0,grow:0}});
  areas.forEach(A=>A.r0=17+Math.sqrt(A.schools.length)*6.2);
  const parts=[];
  areas.forEach((A,i)=>A.schools.forEach(s=>parts.push({s,ai:i,run:runOf(s),ang:Math.random()*6.283,rad:Math.sqrt(Math.random()),sp:(Math.random()<.5?-1:1)*(.12+Math.random()*.28),x:0,y:0,init:false,al:1})));
  let W=0,H=0,sel=-1,filter='all',mx=-999,my=-999,hot=null,scale=1;

  function layout(){
    const w=stage.clientWidth; W=w; H=Math.round(Math.min(w*0.9,620)); if(w<520) H=Math.round(w*1.45);
    const dpr=Math.min(window.devicePixelRatio||1,2); cv.width=W*dpr; cv.height=H*dpr; cv.style.height=H+'px'; ctx.setTransform(dpr,0,0,dpr,0,0);
    scale=Math.max(.62,Math.min(1,W/640));
    const px=46*scale+10, py=34*scale+8;
    areas.forEach(A=>{A.r=A.r0*scale; A.x=px+(A.lon-B.lon0)/(B.lon1-B.lon0)*(W-2*px); A.y=py+(B.lat1-A.lat)/(B.lat1-B.lat0)*(H-2*py-14)});
    ctx.font=`700 ${Math.round(11.5*scale+1)}px Figtree,sans-serif`;
    areas.forEach(A=>{A.hw=Math.max(A.r,ctx.measureText(A.label).width/2)+6; A.hh=A.r+13});   // box = bubble + label
    for(let k=0;k<240;k++){ // nudge overlapping boxes apart along the shallower axis
      for(let i=0;i<areas.length;i++)for(let j=i+1;j<areas.length;j++){
        const p=areas[i],q=areas[j]; const dx=q.x-p.x, dy=(q.y+9)-(p.y+9), ox=p.hw+q.hw-Math.abs(dx), oy=p.hh+q.hh-Math.abs(dy);
        if(ox>0&&oy>0){ if(ox<oy){const s=(dx<0?-1:1)*ox/2; p.x-=s; q.x+=s} else {const s=(dy<0?-1:1)*oy/2; p.y-=s; q.y+=s} }
      }
      areas.forEach(A=>{A.x=Math.max(A.hw+2,Math.min(W-A.hw-2,A.x)); A.y=Math.max(A.r+6,Math.min(H-A.r-24,A.y))});
    }
    parts.forEach(p=>p.init=false);
  }

  function match(p){return (filter==='all'||p.run===filter)}
  function draw(t){
    if(!cv.isConnected) return;
    ctx.clearRect(0,0,W,H);
    // a hint of ocean, bottom right
    ctx.save(); ctx.translate(W-92*scale,H-34*scale); ctx.rotate(-.42); ctx.scale(scale,scale); ctx.strokeStyle=rgba('#5B82B5',.35); ctx.lineWidth=2; ctx.lineCap='round';
    for(let r=0;r<3;r++){ctx.beginPath(); for(let x=-90;x<=110;x+=4){const y=r*13+Math.sin(x/11+(still?0:t/900)+r)*3.2; x===-90?ctx.moveTo(x,y):ctx.lineTo(x,y)} ctx.stroke()}
    ctx.fillStyle=rgba('#5B82B5',.75); ctx.font=`22px 'Pinyon Script',cursive`; ctx.textAlign='center'; ctx.fillText('the Atlantic',10,-10); ctx.restore();
    ctx.fillStyle='#7C8498'; ctx.font=`700 ${Math.round(10*scale+1)}px Figtree,sans-serif`; ctx.textAlign='right'; ctx.fillText('N  ↑',W-12,18);

    areas.forEach((A,i)=>{
      A.grow+=((i===sel?1:0)-A.grow)*.14;
      const R=A.r*(1+.16*A.grow);
      const dim=(sel>=0&&i!==sel)||(['C','B','D'].includes(filter)&&!A.dist.includes(filter));
      ctx.globalAlpha=dim?.5:1;
      const n=A.dist.length;
      for(let k=0;k<n;k++){ctx.beginPath(); if(n>1){ctx.moveTo(A.x,A.y)} ctx.arc(A.x,A.y,R,-Math.PI/2+k/n*6.2832,-Math.PI/2+(k+1)/n*6.2832); ctx.closePath(); ctx.fillStyle=rgba(COL[A.dist[k]],.22+.08*A.grow); ctx.fill()}
      for(let k=0;k<n;k++){ctx.beginPath(); ctx.arc(A.x,A.y,R,-Math.PI/2+k/n*6.2832,-Math.PI/2+(k+1)/n*6.2832); ctx.strokeStyle=COL[A.dist[k]]; ctx.lineWidth=i===sel?3:1.6; ctx.stroke()}
      if(A.grow>.02){ctx.beginPath(); ctx.arc(A.x,A.y,R+5,0,6.2832); ctx.strokeStyle=rgba('#F3C54B',A.grow); ctx.lineWidth=2.5; ctx.setLineDash([2,6]); ctx.lineCap='round'; ctx.stroke(); ctx.setLineDash([])}
      ctx.fillStyle='#1F2F4D'; ctx.textAlign='center'; ctx.font=`${i===sel?700:600} ${Math.round(11.5*scale+1)}px Figtree,sans-serif`;
      ctx.fillText(A.label,A.x,A.y+R+15);
      A.R=R;
    });
    ctx.globalAlpha=1;
    hot=null; let best=81;
    parts.forEach(p=>{
      const A=areas[p.ai]; if(!still) p.ang+=p.sp*.012*(p.ai===sel?1.8:1);
      const rr=p.rad*(A.R-7), tx=A.x+Math.cos(p.ang)*rr, ty=A.y+Math.sin(p.ang)*rr*(1+.06*Math.sin(t/700+p.rad*9));
      if(!p.init){p.x=tx;p.y=ty;p.init=true}
      p.x+=(tx-p.x)*.1; p.y+=(ty-p.y)*.1;
      const dx=p.x-mx, dy=p.y-my, d2=dx*dx+dy*dy;
      if(d2<best){best=d2;hot=p}
      const on=match(p)&&(sel<0||p.ai===sel); p.al+=((on?1:.13)-p.al)*.15;
      ctx.globalAlpha=p.al; ctx.beginPath(); ctx.arc(p.x,p.y,(p===hotPrev?5.2:3.4)*Math.max(.8,scale),0,6.2832); ctx.fillStyle=COL[p.run]; ctx.fill();
      ctx.lineWidth=1; ctx.strokeStyle='rgba(255,253,248,.9)'; ctx.stroke();
    });
    ctx.globalAlpha=1;
    if(hot!==hotPrev){hotPrev=hot; if(hot){tip.hidden=false; tip.innerHTML=`<b>${esc(hot.s.name)}</b><span>${esc(hot.s.grades)} · ${RUN[hot.run]}</span>`}else tip.hidden=true}
    if(hot){tip.style.left=Math.max(90,Math.min(W-90,hot.x))+'px'; tip.style.top=(hot.y-12)+'px'}
    cv.style.cursor=hot||areaAt(mx,my)>=0?'pointer':'default';
    if(!still||dirty){dirty=false; requestAnimationFrame(draw)} else setTimeout(()=>requestAnimationFrame(draw),120);
  }
  let hotPrev=null, dirty=true;
  const areaAt=(x,y)=>{let b=-1,bd=1e9; areas.forEach((A,i)=>{const d=Math.hypot(A.x-x,A.y-y); if(d<(A.R||A.r)+12&&d<bd){bd=d;b=i}}); return b};

  function showPanel(){
    if(sel<0){
      panel.innerHTML=`<span class="kicker">Start anywhere</span><h3>Where are you thinking of living?</h3>
        <p>Tap a bubble, or pick from the list. Blue places are in Charleston County schools, green in Berkeley County, coral in Dorchester Two. A bubble with more than one color is split between districts, and that is where families get caught out.</p>
        <label class="f" style="margin-top:16px">Pick a place<select>${'<option value="-1">Choose…</option>'+areas.map((A,i)=>`<option value="${i}">${esc(A.a.name)}</option>`).join('')}</select></label>
        <ul class="pmap-key">${['C','B','D'].map(k=>`<li><i style="background:${COL[k]}"></i>${RUN[k].replace(' schools','')}: ${areas.filter(A=>A.dist.includes(k)).length} places</li>`).join('')}</ul>`;
    } else {
      const A=areas[sel], a=A.a, by={}; A.schools.forEach(s=>{const r=runOf(s);by[r]=(by[r]||0)+1});
      panel.innerHTML=`<button class="pmap-back">← All places</button>
        <span class="kicker">${A.dist.map(k=>`<i class="dot" style="background:${COL[k]}"></i>`).join('')} ${esc(a.district)}</span>
        <h3>${esc(a.name)}</h3>
        <p class="hs"><b>Zoned high school:</b> ${esc(a.hs)}</p>
        ${a.trap?`<div class="callout" style="margin:14px 0"><b>Watch for:</b> ${esc(a.trap)}</div>`:''}
        ${A.schools.length?`<ul class="pmap-key">${Object.keys(by).map(k=>`<li><i style="background:${COL[k]}"></i>${by[k]} · ${RUN[k]}</li>`).join('')}</ul>
        <div class="btn-row" style="margin-top:16px"><a class="btn sm" href="#/schools?area=${encodeURIComponent(A.key)}">See the ${A.schools.length} schools here</a></div>`:`<p class="muted small" style="margin-top:10px">No schools are filed under this name in the directory. Look at the neighboring places.</p>`}`;
    }
  }
  function pick(i){sel=i; dirty=true; showPanel()}

  const pos=e=>{const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]};
  cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return; [mx,my]=pos(e); dirty=true});
  cv.addEventListener('pointerleave',()=>{mx=my=-999; dirty=true});
  cv.addEventListener('click',e=>{const [x,y]=pos(e);
    if(hot&&hotPrev&&mx>-900){location.hash='#/school/'+hot.s.id; return}
    const i=areaAt(x,y); pick(i===sel?-1:i)});
  panel.addEventListener('change',e=>{if(e.target.tagName==='SELECT') pick(+e.target.value)});
  panel.addEventListener('click',e=>{if(e.target.closest('.pmap-back')) pick(-1)});
  root.querySelector('.pmap-chips').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return; filter=b.dataset.f; dirty=true;
    root.querySelectorAll('.pmap-chips button').forEach(x=>x.classList.toggle('on',x===b))});
  let rt; window.addEventListener('resize',()=>{clearTimeout(rt); rt=setTimeout(()=>{if(cv.isConnected){layout(); dirty=true}},120)});
  window.PMAP_NEAR=(lat,lon)=>{if(!cv.isConnected)return '';let b=0,bd=1e9;areas.forEach((A,i)=>{const d=Math.hypot((A.lat-lat),(A.lon-lon)*.84);if(d<bd){bd=d;b=i}});if(bd>.25)return '';pick(b);return areas[b].a.name};
  layout(); showPanel(); requestAnimationFrame(draw);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{dirty=true});
};
})();
