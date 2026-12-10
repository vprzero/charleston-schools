/* Charleston School Guide — long-form pages (home, by age). More in pages2.js */
window.PAGES = {};
(function(){
const P = window.PAGES, D = window.DATA;
const ext = (url,text) => `<a href="${url}" target="_blank" rel="noopener">${text} ↗</a>`;
P.ext = ext;

/* ================= HOME ================= */
const C='https://commons.wikimedia.org/wiki/File:';
P.photos = {
  broad:{src:'img/broad-street.jpg',alt:'Broad Street in downtown Charleston, with the white steeple of St. Michael’s Church',cap:'Broad Street and St. Michael’s Church, downtown',by:'Warren LeMay',lic:'CC0',page:C+'Broad_Street,_French_Quarter,_Charleston,_SC_(49451698933).jpg'},
  bridge:{src:'img/ravenel-bridge.jpg',alt:'The Arthur Ravenel Jr. Bridge over the Cooper River',cap:'The Ravenel Bridge, between downtown Charleston and Mount Pleasant',by:'DXR',lic:'CC BY-SA 4.0',page:C+'Arthur_Ravenel_Jr_Bridge,_West_Partial_View_20160704_1.jpg'},
  rainbow:{src:'img/rainbow-row.jpg',alt:'Pastel row houses and palmetto trees on East Bay Street',cap:'Rainbow Row, East Bay Street',pos:'50% 22%',by:'Thomson200',lic:'CC0',page:C+'Rainbow_Row_Charleston_July_2024_1.jpg'},
  shem:{src:'img/shem-creek.jpg',alt:'Boats moored along Shem Creek',cap:'Shem Creek',area:'Mount Pleasant',by:'Lightbulb Noob',lic:'CC BY-SA 4.0',page:C+'Shem_Creek,_Mount_Pleasant,_SC.jpg'},
  oak:{src:'img/angel-oak.jpg',alt:'The spreading limbs of the Angel Oak',cap:'The Angel Oak',area:'Johns Island',by:'Galen Parks Smith',lic:'CC BY-SA 3.0',page:C+'Angel_Oak_Johns_Island_SC_horz.jpg'},
  folly:{src:'img/folly-pier.jpg',alt:'Folly Beach pier under a cloudy sky',cap:'Folly Beach pier',area:'James Island',by:'Brian Stansberry',lic:'CC BY 3.0',page:C+'Folly-beach-pier-sc1.jpg'},
  summerville:{src:'img/summerville.jpg',alt:'Summerville Town Hall behind trees and flags',cap:'Town Hall',area:'Summerville',by:'Thunder60447',lic:'CC BY 4.0',page:C+'Townhall_of_Summerville,_South_Carolina,_U.S.A.jpg'}
};
P.photo = (k,cls) => { const p=P.photos[k]; return `<figure class="photo ${cls||''}"><img src="${p.src}" style="object-position:${p.pos||'50% 50%'}" alt="${p.alt}" loading="lazy" decoding="async"><figcaption><span>${p.cap}</span><a href="${p.page}" target="_blank" rel="noopener">Photo: ${p.by}, ${p.lic}</a></figcaption></figure>`; };
P.banner = k => `<div class="wrap">${P.photo(k,'banner')}</div>`;

P.home = H => {
  const C = D.ccsd;
  const key = e => H.daysTo(e.date)<0 ? e.end : e.date;
  const next = H.upcoming(0, e=>e.cat!=='calendar').sort((a,b)=>key(a)<key(b)?-1:key(a)>key(b)?1:0).slice(0,4);
  const count = k => D.schools.filter(s=>k.includes(s.kind)).length;
  return `
<div class="hero">
  <div class="hero-split">
    <div class="hero-pic">${(()=>{const b=P.photos.broad;return `<figure class="arch"><img src="${b.src}" alt="${b.alt}" style="object-position:84% 12%"><figcaption>${b.cap} <a href="${b.page}" target="_blank" rel="noopener">Photo: ${b.by}, ${b.lic}</a></figcaption></figure>`})()}</div>
    <div class="hero-txt">
      <span class="script">Welcome to the Lowcountry!</span>
      <h1>Finding a school in Charleston, from the first daycare tour to <em>senior year</em></h1>
      <p class="lede">Deep breath. Every public, magnet, charter and private option in Charleston, Berkeley and Dorchester counties is in here, with this year's real deadlines and prices, explained the way a neighbor would over the fence.</p>
      <ul class="hero-links">
        <li><a href="#/ages">Start with your child's age</a></li>
        <li><a href="#/moving">Just moved here, or about to</a></li>
        <li><a href="#/dates">What's due, and when</a></li>
        <li><a href="#/schools">Browse all ${D.schools.length} schools</a></li>
      </ul>
    </div>
  </div>
</div>

${P.pathfinder()}

<section class="upnext"><div class="wrap">
  <div class="sec-head"><div><span class="script">On the calendar</span><h2>Coming up next</h2></div><a class="more" href="#/dates">All dates and deadlines</a></div>
  <div class="g4 notes">${next.map(e=>`<div class="note"><span class="when">${e.end&&H.daysTo(e.date)<0?'Closes '+H.fmt(e.end):H.fmt(e.date)}</span><b>${H.esc(e.title)}</b></div>`).join('')}</div>
</div></section>

<section><div class="wrap">
  <div class="sec-head center"><div><span class="script">Start here</span><h2>How old is your kiddo?</h2><p>Every stage has its own choices, its own deadlines and its own way in. Pick one and take it from there.</p></div></div>
  <div class="stages">${D.stages.map(s=>`<a href="#/ages/${s.id}">${P.icon(s.id)}<span class="age">${s.age}</span><b>${s.label}</b><span class="d">${s.d}</span></a>`).join('')}</div>
</div></section>

<section class="blk b-blue"><div class="wrap">
  <div class="sec-head"><div><span class="script">Insider notes</span><h2>Four things nobody tells you until it’s too late</h2></div></div>
  <div class="g2">
    <div class="card"><span class="num">01</span><h3>The county line picks your school district, not the city name.</h3><p>Daniel Island is in the City of Charleston but in Berkeley County schools. A Summerville address can be in any of three districts. North Charleston is split between two. Check the exact address before you sign anything.</p><a class="more" href="#/moving#districts">Which district is which</a></div>
    <div class="card"><span class="num">02</span><h3>Winter is application season for the following August.</h3><p>Private school deadlines run from mid-December to mid-February. Public choice, magnet and charter lotteries are open from December to early March. By spring, the well-known options are full.</p><a class="more" href="#/dates">See the dates</a></div>
    <div class="card"><span class="num">03</span><h3>The free options have applications too.</h3><p>Magnet schools, public Montessori, charter schools and public 4K are all free, and none of them is automatic. Each has its own form and its own window. Your zoned school is the only one that has to take you.</p><a class="more" href="#/schools?kind=public">Browse the public options</a></div>
    <div class="card"><span class="num">04</span><h3>Infant care is the tightest market in town.</h3><p>In a 2024 survey of providers in the three counties, 45% had no openings at all and 83% had turned a family away in the past year. If you are expecting, get on lists now.</p><a class="more" href="#/ages/baby">Baby and toddler guide</a></div>
  </div>
  <div class="btn-row" style="justify-content:center"><a class="btn" href="#/insider">Read all ${P.insiderCount} insider notes</a></div>
</div></section>

<section><div class="wrap g2" style="align-items:start">
  ${H.calcBox()}
  <div class="card movecard">
    <span class="script">New in town?</span>
    <h3>Moving here, or still surrounded by boxes?</h3>
    <p>A step-by-step guide: how to tell which district an address is in, what paperwork South Carolina wants that your last state did not, and what you can still apply for depending on when you land.</p>
    <ul style="margin:10px 0 4px 18px;font-size:14.5px;color:var(--ink-2)">
      <li>District and high school for every part of the metro</li>
      <li>The South Carolina immunization certificate, and where to get it</li>
      <li>A first-week checklist that saves your progress</li>
    </ul>
    <div class="btn-row" style="margin-top:14px"><a class="btn" href="#/moving">Open the moving guide</a></div>
  </div>
</div></section>

<section><div class="wrap">
  <div class="sec-head"><div><span class="script">Go exploring</span><h2>${D.schools.length} schools, every one checked against its own website</h2><p>Filter by neighborhood, age, type and cost, then line up your favorites side by side.</p></div><a class="more" href="#/schools">Open the directory</a></div>
  <div class="places">${['shem','oak','folly','summerville'].map(k=>{const p=P.photos[k];const n=D.schools.filter(x=>x.area===p.area).length;return `<a href="#/schools?area=${encodeURIComponent(p.area)}"><img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async"><span class="mono">${p.cap}</span><b>${p.area}</b><span class="n">${n} schools listed</span></a>`}).join('')}</div>
  <p class="fine" style="margin:10px 0 28px">Photographs from Wikimedia Commons. <a href="#/about">Credits</a>.</p>
  <div class="g4">
    <a class="card typecard" href="#/schools?kind=zoned">${P.icon('home')}<span class="num">${count(['zoned'])}</span><h3>Zoned public</h3><p>The neighborhood school your address is assigned to. Free, and guaranteed.</p><ol class="flow"><li>Look up your address</li><li>Register</li><li>You’re in</li></ol></a>
    <a class="card typecard" href="#/schools?kind=magnet">${P.icon('magnet')}<span class="num">${count(['magnet'])}</span><h3>Magnet & choice</h3><p>District schools you apply to: by lottery, by academic record or by audition.</p><ol class="flow"><li>Apply in winter</li><li>Lottery, test or audition</li><li>Offer in spring</li></ol></a>
    <a class="card typecard" href="#/schools?kind=charter">${P.icon('ticket')}<span class="num">${count(['charter'])}</span><h3>Public charter</h3><p>Free public schools run independently. Lottery when there are more applicants than seats.</p><ol class="flow"><li>Apply to the school</li><li>Lottery if it’s full</li><li>Offer or waitlist</li></ol></a>
    <a class="card typecard" href="#/schools?kind=private">${P.icon('columns')}<span class="num">${count(['private','preschool'])}</span><h3>Private & preschool</h3><p>Independent, Catholic, Christian, Jewish and Montessori schools, with published tuition.</p><ol class="flow"><li>Tour</li><li>Apply and ask about aid</li><li>Decision in March</li></ol></a>
  </div>
</div></section>

${P.calTeaser?P.calTeaser():''}

<section><div class="wrap">
  <div class="sec-head center"><div><span class="script">More in the guide</span><h2>The bits parents ask for next</h2></div></div>
  <div class="g3">
    <a class="card typecard" href="#/care">${P.icon('baby')}<h3>Child care and preschool</h3><p>${D.more?D.more.care.length:''} programs for birth to five, with hours, published prices and how to get a place.</p><span class="more">Browse programs</span></a>
    <a class="card typecard" href="#/support">${P.icon('bulb')}<h3>Extra help</h3><p>Special education, gifted testing, after-school care, English learners and military moves, district by district.</p><span class="more">Who to call</span></a>
    <a class="card typecard" href="#/mylist">${P.icon('list')}<h3>My shortlist</h3><p>Save schools, keep tour notes, track where each application stands, then print it.</p><span class="more">Open my list</span></a>
  </div>
</div></section>

<section class="blk b-pink last"><div class="wrap narrow">
  <span class="script">Quick answers</span>
  <h2 style="margin-bottom:22px">The questions everyone asks first</h2>
  <details><summary>When does my child start kindergarten?</summary><div class="a">A child must be 5 on or before September 1 to start kindergarten that August, and 4 on or before September 1 for 4K. Kindergarten is part of compulsory schooling in South Carolina, though a parent can sign a waiver at the district office for a child who is not yet 6. Use the <a href="#/">birthday calculator</a> above for your child's years.</div></details>
  <details><summary>How do I find out which public school we are zoned for?</summary><div class="a">Each district has an address lookup: ${C?ext(C.lookupUrl,'Charleston County'):''}, ${ext(D.districts[1].lookup,'Berkeley County')} and ${ext(D.districts[2].lookup,'Dorchester Two')}. Start with the county on the property record, because that decides the district. <a href="#/moving#districts">More on districts</a>.</div></details>
  <details><summary>Is there help paying for private school?</summary><div class="a">Three kinds. Most private schools give need-based aid from their own budgets. The state's Education Scholarship Trust Fund pays $7,795 per student for 2027–28 to families under an income limit ($165,000 for a family of four), and applications open in stages from January 15, 2027. Students with documented exceptional needs have a separate scholarship of up to $11,000. <a href="#/cost">Cost and aid</a>.</div></details>
  <details><summary>Is public pre-K free?</summary><div class="a">Public 4K is free for children who qualify, mainly by family income (185% of the federal poverty line or Medicaid eligibility). It is not universal yet. The same rule gets a child a free full-day seat at a participating private provider through First Steps 4K. <a href="#/ages/preschool">Preschool and 4K</a>.</div></details>
  <details><summary>How are public schools rated?</summary><div class="a">The state gives every elementary, middle and high school an overall rating each October: Excellent, Good, Average, Below Average or Unsatisfactory. The ratings in this guide are from the 2026 report cards, released October 12, 2026. Look up any school at ${ext('https://screportcards.com/','screportcards.com')}.</div></details>
</div></section>`;
};

/* ================= BY AGE ================= */
const stageBody = {};

stageBody.baby = H => `
<div class="prose">
  <h2 style="margin-top:0">What you are choosing</h2>
  <p>Before age 3 the choice is about care, not school. Charleston has four main kinds, and they are regulated differently.</p>
  <div class="tbl-wrap" style="margin:18px 0"><table>
    <thead><tr><th>Kind</th><th>What it is</th><th>How it is regulated</th></tr></thead>
    <tbody>
      <tr><td><b>Child care center</b></td><td>Full day, year-round, 13 or more children. Many take babies from 6 weeks.</td><td>Licensed by the state Department of Social Services (DSS), with a yearly unannounced inspection.</td></tr>
      <tr><td><b>Home-based care</b></td><td>In the provider's home. A family home has up to 6 children; a group home has 7 to 12.</td><td>Group homes must be licensed. Family homes must be registered and can choose to be licensed.</td></tr>
      <tr><td><b>Church half-day programs</b></td><td>“Mother's Morning Out” and church preschools, usually mornings, two to five days a week, from about 12 months.</td><td>Programs open less than four hours a day can be legally exempt from licensing. Ask.</td></tr>
      <tr><td><b>Montessori infant and toddler</b></td><td>Infant and toddler rooms attached to a Montessori school, often leading into the primary class at 3.</td><td>Licensed like a center if full day.</td></tr>
    </tbody></table></div>

  <h3>How to check a provider</h3>
  <ul>
    <li><b>Look up the license and inspection reports</b> at ${P.ext('https://www.scchildcare.org/','scchildcare.org')}, the state's provider search. Every visit and every violation is listed.</li>
    <li><b>Look for an ABC Quality rating.</b> It is South Carolina's voluntary quality scale: A+ and A at the top, then B+, B and C. A provider with no rating has not joined; it does not mean it failed.</li>
    <li><b>Ask for the infant ratio and who covers breaks.</b> Then ask how long the current lead teacher has been in the room.</li>
  </ul>

  <h3>How tight is it?</h3>
  <p>Tight. In a 2024 survey of providers in Charleston, Berkeley and Dorchester counties, 45% reported no available places and 83% had turned away a family in the previous twelve months. Nobody publishes reliable waitlist lengths, so ask each provider directly, get on several lists, and ask what it costs to stay on them.</p>

  <h3>What it costs</h3>
  <p>There is no official price list for Charleston. The best available estimate, built from U.S. Department of Labor data and adjusted to 2026, puts full-time center care in Charleston County at roughly $12,300 a year for an infant and $11,400 for a toddler, with home-based care near $8,400. Treat those as rough midpoints and ask each provider for its current rates.</p>

  <h3>Help paying, and free services</h3>
  <ul>
    <li><b>The state child care scholarship is paused.</b> DSS stopped taking new applications for the Working Families scholarship on December 1, 2025, except for a few protected groups (families on TANF, homeless families, children with special needs, child welfare and domestic violence cases). A waitlist opened October 1, 2026 through the ${P.ext('https://benefitsportal.dss.sc.gov/#/login','DSS Benefits Portal')}.</li>
    <li><b>Early Head Start</b> serves pregnant women and children from birth to 3 in families at or under the federal poverty line. In Charleston County it is run by the school district: call the Early Learning office at 843-937-7914.</li>
    <li><b>BabyNet</b> gives free developmental evaluations and early intervention from birth to 3. You do not need a doctor's referral: call 1-866-512-8881 or use the ${P.ext('https://babynet.scdhhs.gov/prebabynet/','online referral form')}.</li>
    <li><b>Library storytimes</b> are free at Charleston County Public Library branches, with separate sessions for babies (0–2) and toddlers (2–3). ${P.ext('https://www.ccpl.org/storytime','Schedule')}.</li>
    <li><b>Charleston County First Steps</b> runs home-visiting and early literacy programs and can tell you whether Dolly Parton's Imagination Library (a free book a month until age 5) is enrolling in your zip code: 843-745-0237, ${P.ext('https://www.charlestonfirststeps.org/','charlestonfirststeps.org')}.</li>
  </ul>
  <div class="callout"><b>One document to get early.</b> Every child in child care needs a South Carolina Certificate of Immunization. If your records are from another state, a South Carolina pediatrician or a county health department has to transfer them onto the state form. <a href="#/moving#paperwork">How that works</a>.</div>
</div>`;

stageBody.preschool = H => {
  const C=D.ccsd||{};
  return `
<div class="prose">
  <h2 style="margin-top:0">What you are choosing</h2>
  <p>At 3 and 4 the options multiply. Roughly, from least to most expensive:</p>
  <div class="tbl-wrap" style="margin:18px 0"><table>
    <thead><tr><th>Option</th><th>Who it is for</th><th>Cost</th><th>How you get in</th></tr></thead>
    <tbody>
      <tr><td><b>Public 4K</b><br><span class="small muted">also written K4 or CD</span></td><td>Children who are 4 by September 1 and qualify, mainly by family income (185% of the poverty line, or Medicaid).</td><td>Free</td><td>District application. ${C.prekLine||''}</td></tr>
      <tr><td><b>First Steps 4K</b></td><td>The same income rule, but at a private child care center or school that takes part. Usually a full 8-hour day.</td><td>Free</td><td>Apply at ${P.ext('https://www.scfirststeps.org/','scfirststeps.org')} or call 1-877-621-0865.</td></tr>
      <tr><td><b>Head Start</b></td><td>Ages 3 to 5, families at or under the poverty line, plus children in foster care or without stable housing.</td><td>Free</td><td>Through the school district in Charleston County; Berkeley-Dorchester Head Start in the other two.</td></tr>
      <tr><td><b>Public Montessori</b></td><td>Charleston County's public Montessori schools take children into the primary class from age 3.</td><td>${C.montessoriCost||'Free from kindergarten; ask about fees for 3- and 4-year-olds'}</td><td>School choice lottery.</td></tr>
      <tr><td><b>Church half-day preschool</b></td><td>Ages 2 to 4 or 5, mornings, two to five days a week.</td><td>About $2,400 – $5,400 a year at one Mount Pleasant example</td><td>Registration week in January, members and siblings first.</td></tr>
      <tr><td><b>Private Montessori</b></td><td>Mixed-age primary class, ages 3 to 6, half or full day.</td><td>About $10,000 – $16,000</td><td>Rolling, with waitlists.</td></tr>
      <tr><td><b>Independent school early programs</b></td><td>The pre-K classes at schools that run through 8th or 12th grade.</td><td>About $14,000 – $28,000</td><td>Application due December to January.</td></tr>
      <tr><td><b>Full-day child care center</b></td><td>Working-hours care with a preschool classroom.</td><td>Roughly $11,000 a year</td><td>Year-round as places open.</td></tr>
    </tbody></table></div>

  <h3>The timing that surprises people</h3>
  <ul>
    <li><b>Church preschools register in one week in mid-January</b> for the following fall. St. Andrew's Day School in Mount Pleasant opens to the public January 19–25, 2027; Providence Church Preschool on Daniel Island opens to new families January 19. Waitlists often do not carry over from year to year.</li>
    <li><b>Some open far earlier.</b> Christ Our King Preschool in Mount Pleasant starts registration on September 1, a full year ahead.</li>
    <li><b>Independent schools want pre-K applications by December or January.</b> Mason Prep's first pool closes December 11, 2026. Charleston Collegiate's priority date is January 29, 2027.</li>
    <li><b>Public 4K and Head Start applications open in January</b> and seats are offered in rounds through the spring.</li>
  </ul>

  <h3>If you are not sure what you qualify for</h3>
  <p>${P.ext('https://www.first5sc.org/palmetto-pre-k/','Palmetto Pre-K')} is the state's finder. It asks a few questions, then shows which free programs your child is eligible for and where the nearest sites are. It is a finder, not an application: each program still has its own form.</p>

  <h3>If you have a concern about development</h3>
  <p>School districts must screen and evaluate any child aged 3 to 5 who lives in the district, free, whether or not the child is in public school. This is called Child Find. Charleston County: 843-958-2700. Berkeley County: 843-899-8890. Dorchester Two: 843-875-4161.</p>

  <div class="callout"><b>Montessori note.</b> A Montessori primary class is a three-year cycle, ages 3 to 6. Charleston County's public Montessori schools take new primary students at age 3, so ask any Montessori school how many places it has for a child starting later.</div>
</div>`;
};

stageBody.elementary = H => {
  const C=D.ccsd||{};
  return `
<div class="prose">
  <h2 style="margin-top:0">What you are choosing</h2>
  <p>Kindergarten is where most families first deal with a school district. You have a guaranteed place at your zoned school and the right to apply elsewhere.</p>
  <div class="steps" style="margin:20px 0">
    <div class="step"><div><h3>Your zoned school</h3><p>Assigned by home address, free, and it has to take you. Look it up before you choose a house, because lines are redrawn (Berkeley County redrew its lines for 2026–27). Quality varies a lot from one zone to the next, so check the school's state report card rather than the district's reputation.</p></div></div>
    <div class="step"><div><h3>A school you apply to inside your district</h3><p>${C.choiceLine||'Charleston County runs a school choice application each winter for its magnet, Montessori and specialty schools.'} Berkeley County's choice window is December 1, 2026 to March 1, 2027, first come, first served. Dorchester Two's single transfer window is November 24, 2026 to February 22, 2027.</p></div></div>
    <div class="step"><div><h3>A public charter school</h3><p>Free, open to any South Carolina resident, and run independently of the district. If more children apply than there are seats, there is a lottery. Each charter sets its own dates.</p></div></div>
    <div class="step"><div><h3>A private school</h3><p>Kindergarten is the big entry year at the K–8 and K–12 independent schools, with applications due around January 1. Porter-Gaud starts at first grade; its kindergarten is the separate O'Quinn Schools. Catholic parish schools charge registered parishioners $2,000 to $7,000 less than other families.</p></div></div>
  </div>

  <h3>Things worth knowing in these years</h3>
  <ul>
    <li><b>Third-grade reading has teeth.</b> Since 2024–25, a third grader who scores at the lowest level on the state reading test must repeat the grade unless an exemption applies, such as passing a retest after summer reading camp. Ask your school how it identifies struggling readers in first and second grade.</li>
    <li><b>Every second grader is screened for gifted and talented.</b> A child who qualifies in one South Carolina district keeps that status in any other. Children moving from out of state are tested against South Carolina's criteria.</li>
    <li><b>State tests start in third grade.</b> SC READY covers English and math in grades 3 to 8, and science in grades 4 and 6.</li>
    <li><b>A child who misses the cutoff has one route.</b> Charleston County will consider a written request for early kindergarten placement after you meet the zoned school's principal; a district committee decides.</li>
    <li><b>Lunch is not free everywhere.</b> Berkeley County and Dorchester Two give every student free breakfast and lunch. Charleston County does it school by school; at the rest, families apply each year.</li>
    <li><b>Start times differ by district.</b> Dorchester Two elementary schools start at 7:15 a.m.</li>
  </ul>
</div>`;
};

stageBody.middle = H => {
  const C=D.ccsd||{};
  return `
<div class="prose">
  <h2 style="margin-top:0">What you are choosing</h2>
  <p>Sixth grade is the largest entry point after kindergarten. Families who were happy with a zoned elementary often look around now, and several of the area's best-known schools start here.</p>
  <ul>
    <li><b>Arts schools admit by audition, and auditions come early.</b> ${C.soaLine||'Charleston County School of the Arts takes students from sixth grade by audition.'} In Dorchester Two, fifth graders register between October 1 and early December to audition for Rollings Middle School of the Arts. Berkeley County has Marrington Middle School of the Arts.</li>
    <li><b>Charters that start at sixth grade</b> include Allegro Charter School of Music, Charleston Charter School for Math and Science downtown and Palmetto Scholars Academy in North Charleston, both running through 12th grade.</li>
    <li><b>Independent schools add seats at sixth grade.</b> Porter-Gaud names grades 1, 6 and 9 as its main entry points.</li>
    <li><b>K–8 schools end at eighth grade.</b> At Mason Prep, Charleston Day, The Cooper School and the Catholic parish schools, every eighth grader goes through a high school search. Ask where last year's class went.</li>
  </ul>

  <h3>Things worth knowing in these years</h3>
  <ul>
    <li><b>High school credit can start in middle school.</b> Algebra 1 and other courses taken in seventh or eighth grade go on the high school transcript, and the state end-of-course exam counts for 20% of the grade.</li>
    <li><b>New shots are due.</b> For 2026–27, sixth graders need two doses of hepatitis A vaccine, and seventh graders need a Tdap booster.</li>
    <li><b>Middle schools vary more than elementaries.</b> In the 2026 report cards, several zones had an Excellent elementary feeding an Average middle school. Check the specific school.</li>
  </ul>
</div>`;
};

stageBody.high = H => {
  const C=D.ccsd||{};
  return `
<div class="prose">
  <h2 style="margin-top:0">What you are choosing</h2>
  <p>High school options are the widest of any stage, and most of the selective ones are free.</p>
  <ul>
    <li><b>Your zoned high school.</b> Several are rated Excellent in 2026, including Wando and Lucy Beckham in Mount Pleasant, West Ashley High, Philip Simmons, Hanahan, Cane Bay, Ashley Ridge and Fort Dorchester.</li>
    <li><b>Application-only public high schools.</b> ${C.hsLine||'Charleston County has Academic Magnet High School and School of the Arts, both admitting countywide by application.'}</li>
    <li><b>Early college.</b> Berkeley Middle College puts juniors and seniors on the Trident Technical College campus, tuition-free. Dorchester Two has an early college program with Trident Tech as well.</li>
    <li><b>Charter high schools.</b> James Island Charter High School is the public high school for James Island. Oceanside Collegiate Academy in Mount Pleasant is open to any state resident.</li>
    <li><b>Private upper schools.</b> Ninth grade is an entry point at Porter-Gaud, Ashley Hall, Bishop England, Pinewood Prep and others. Bishop England reads applications in three pools from December to March, each with a placement test.</li>
  </ul>

  <h3>How high school works in South Carolina</h3>
  <ul>
    <li><b>24 credits to graduate,</b> including four each of English and math, three of science, and a half credit of personal finance for students who started ninth grade in 2023–24 or later.</li>
    <li><b>One grading scale statewide.</b> 90–100 is an A, 80–89 a B, and so on, with extra weight for honors, AP, IB and dual-credit classes. This is the scale the state scholarships use.</li>
    <li><b>Four end-of-course exams</b> count for 20% of the final grade: Algebra 1, English 2, Biology 1 and U.S. History.</li>
    <li><b>College classes in high school.</b> Students in all three counties can take Trident Technical College courses for both high school and college credit. In-county tuition is $200 a credit hour for 2026–27; ask your school whether it covers the cost.</li>
    <li><b>State scholarships reward grades earned here.</b> Palmetto Fellows (3.5 GPA, 1200 SAT or 25 ACT, top 6% of class) is worth up to $6,700 in the first year of college and more after. HOPE is up to $2,800 for a 3.0. LIFE sits between them at up to $5,000 a year. Rules are on the ${P.ext('https://che.sc.gov/students-families-and-military/scholarships-and-grants-sc-residents','Commission on Higher Education site')}.</li>
    <li><b>Seniors need a second chickenpox shot.</b> New for 2026–27: two doses of varicella vaccine, or a history of the disease, in 12th grade.</li>
    <li><b>Homeschooled students can play for their zoned school.</b> State law lets them join public school sports and activities after one full year of homeschooling.</li>
  </ul>
</div>`;
};

const stageChecks = {
  baby:[
    {t:'Get on more than one waitlist',d:'Ask each provider how the list works, what it costs to stay on it, and when places usually open.'},
    {t:'Read the inspection reports',d:'Search each provider at scchildcare.org before you tour.'},
    {t:'Line up a South Carolina pediatrician',d:'You will need one for the state immunization certificate.'},
    {t:'Put next January in your calendar',d:'That is when church preschools register for the fall your child turns 2 or 3.'}
  ],
  preschool:[
    {t:'Work out your child’s 4K year',d:'4 on or before September 1. The birthday calculator on the home page does it for you.'},
    {t:'Check whether you qualify for free 4K',d:'Use the Palmetto Pre-K finder. Income-eligible families get a free full-day seat, public or private.'},
    {t:'Tour in the fall',d:'Independent school pre-K applications are due December to January, and church preschools register in mid-January.'},
    {t:'Decide whether you want a school that continues',d:'A pre-K seat at a K–8 or K–12 school usually carries through. A stand-alone preschool means applying again for kindergarten.'}
  ],
  elementary:[
    {t:'Look up your zoned school and read its report card',d:'screportcards.com has every school. Look at the school, not the district.'},
    {t:'List the application schools you would actually take',d:'Magnet, Montessori, charter or private. Each has its own form and date.'},
    {t:'Apply in the window',d:'Most windows for August 2027 close between January 1 and March 1.'},
    {t:'Register at your zoned school anyway',d:'It is your guaranteed seat while lotteries and waitlists play out.'},
    {t:'Gather the documents',d:'Birth certificate, South Carolina immunization certificate, proof of address, your photo ID.'}
  ],
  middle:[
    {t:'Ask about auditions a full year ahead',d:'Arts school auditions happen in the fall and winter of fifth grade.'},
    {t:'Check the middle school, not just the elementary',d:'Look up the report card for the school your zone feeds into.'},
    {t:'Ask what earns high school credit',d:'Algebra 1, world languages and others can count from seventh or eighth grade.'},
    {t:'Book the sixth and seventh grade shots',d:'Hepatitis A (two doses) for sixth grade, Tdap booster for seventh.'}
  ],
  high:[
    {t:'Decide by the fall of eighth grade',d:'Applications for selective public and private high schools are due between December and February.'},
    {t:'Compare course offerings, not just ratings',d:'AP, IB, dual enrollment and career programs differ school to school.'},
    {t:'Keep the state scholarships in view',d:'Palmetto Fellows, LIFE and HOPE are all based on the South Carolina GPA scale.'},
    {t:'Ask who pays for dual enrollment',d:'Some schools cover Trident Tech tuition and books; others do not.'}
  ]
};

P.ages = (H,id) => {
  const st = D.stages.find(s=>s.id===id);
  if(!st){
    return `<div class="page-head"><div class="wrap">
      <div class="crumb"><a href="#/">Home</a> / By age</div>
      <span class="script">One stage at a time</span>
      <h1>From the first daycare tour to senior year</h1>
      <p class="lede">Pick the stage your child is in, or the one coming next. Each page covers what you are choosing between, how to get in, and what to do now.</p>
    </div>${P.banner('rainbow')}</div>
    <section><div class="wrap">
      <div class="stages">${D.stages.map(s=>`<a href="#/ages/${s.id}">${P.icon(s.id)}<span class="age">${s.age}</span><b>${s.label}</b><span class="d">${s.d}</span></a>`).join('')}</div>
      <div style="margin-top:40px" class="narrow">${H.calcBox()}</div>
    </div></section>`;
  }
  const dates = H.upcoming(7, e=>e.cat!=='calendar' && (e.stages||[]).includes(st.id));
  const schools = D.schools.filter(s=>s.lo<=st.hi && s.hi>=st.lo);
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / <a href="#/ages">By age</a> / ${st.label}</div>
    <span class="kicker">${st.age}</span>
    <h1>${st.label}</h1>
    <div class="stage-tabs">${D.stages.map(s=>`<a href="#/ages/${s.id}" class="${s.id===st.id?'on':''}">${s.label}</a>`).join('')}</div>
  </div></div>
  <section><div class="wrap two">
    <div>${st.id==='baby'||st.id==='preschool'?`<a class="jump" href="#/care">${P.icon('preschool')}<span><b>Browse ${D.more?D.more.care.length:''} child care and preschool programs</b>Full-day centers, church half-day preschools, Montessori and Head Start, by area.</span></a>`:`<a class="jump" href="#/support">${P.icon('bulb')}<span><b>Need something extra?</b>Special education, gifted programs, after-school care and English learner support in each district.</span></a>`}${stageBody[st.id](H)}</div>
    <aside>
      <div class="side-box" style="position:static">
        <h4>Do this</h4>
        ${H.checklist('stage-'+st.id, stageChecks[st.id])}
      </div>
      <div class="side-box" style="position:static;margin-top:20px">
        <h4>${schools.length} schools in the directory serve this age</h4>
        <p class="small" style="color:var(--ink-2)">Filter by area, type and cost.</p>
        <div class="btn-row" style="margin-top:12px"><a class="btn sm" href="#/schools?stage=${st.id}">See them</a></div>
      </div>
    </aside>
  </div></section>
  ${dates.length?`<section><div class="wrap">
    <div class="sec-head"><div><span class="kicker">Coming up</span><h2>Dates for this age</h2></div><a class="more" href="#/dates">All dates</a></div>
    <div class="dates">${dates.map(H.dateRow).join('')}</div>
  </div></section>`:''}`;
};
})();
