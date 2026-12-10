/* Charleston School Guide — moving guide, dates, cost, sources */
(function(){
const P = window.PAGES, D = window.DATA, ext = P.ext;

/* ================= MOVING ================= */
P.moving = H => {
  const C = D.ccsd||{};
  const [ , B, DD] = D.districts;
  const areaCard = a => `<div class="area">
    <h3>${a.name}</h3>
    <div class="dist">${a.district}</div>
    <p>${a.note}</p>
    ${a.hs?`<p class="hs"><b>Zoned high school:</b> ${a.hs}</p>`:''}
    ${a.trap?`<div class="callout" style="margin:12px 0 0"><b>Watch for:</b> ${a.trap}</div>`:''}
  </div>`;
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Moving here</div>
    <span class="script">Welcome, y’all!</span>
    <h1>Moving to Charleston with kids</h1>
    <p class="lede">What to sort out before you choose a house, what to do the week you arrive, and the handful of South Carolina rules that are different from wherever you are coming from.</p>
    <div class="stage-tabs">
      <a href="#/moving#districts">1. Districts</a><a href="#/moving#timing">2. Timing</a><a href="#/moving#first-week">3. First week</a><a href="#/moving#paperwork">4. Paperwork</a><a href="#/moving#different">5. What's different here</a>
    </div>
  </div>${P.banner('bridge')}</div>

  <section id="districts"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">Step 1 · Before you pick a house</span><h2>Three school districts, and the county line decides</h2>
    <p>“Charleston” on a listing tells you nothing about schools. The county does. Charleston County addresses go to Charleston County School District, Berkeley County addresses to Berkeley County School District, and most of Summerville to Dorchester School District Two. The three run separate calendars, separate applications and separate lotteries.</p></div></div>
    <div class="g3">
      ${D.districts.map(d=>`<div class="card"><span class="num">${d.short}</span><h3>${d.name}</h3><p>${d.serves}</p><p style="margin-top:auto;padding-top:8px">${ext(d.lookup||C.lookupUrl||d.url,'Look up an address')}<br>${ext(d.register||C.registerUrl||d.url,'New student registration')}</p></div>`).join('')}
    </div>
    <div class="callout" style="margin-top:28px"><b>Do the lookup on the exact address, not the neighborhood.</b> Attendance lines get redrawn when new schools open. Berkeley County redrew its lines for 2026–27, so a listing written last year can name the wrong school. And being zoned for a school does not always mean a seat: Cane Bay Elementary and Cane Bay Middle are capped, and overflow students are bused elsewhere.</div>

    ${P.finder?P.finder():''}

    ${window.PMAP_HTML?window.PMAP_HTML():''}

    <h3 style="margin:52px 0 6px">Area by area, in full</h3>
    <p class="muted" style="margin-bottom:18px">District and zoned high school for the places families most often land. Ratings are the state's 2026 overall rating.</p>
    <div class="areas">${D.areas.map(areaCard).join('')}</div>
  </div></section>

  <section id="timing"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">Step 2 · Timing</span><h2>What you can still do depends on when you land</h2></div></div>
    <div class="g3">
      <div class="card"><span class="num">Arriving before March</span><h3>You can still apply almost everywhere</h3><p>Most private deadlines fall between January 1 and mid-February, and the public choice and charter windows are open until late February or March 1. Start now, from wherever you are, and ask each district what proof of a local address it needs and when: Berkeley County's choice program, for one, is for county residents.</p><a class="more" href="#/dates">Open windows</a></div>
      <div class="card"><span class="num">Arriving April to August</span><h3>Zoned school first, waitlists second</h3><p>Register at your zoned school as soon as you have a lease or contract. Then call the schools you wanted: independent schools take late applications where a grade has space, and charters keep rolling waitlists.</p><a class="more" href="#/schools">Find schools</a></div>
      <div class="card"><span class="num">Arriving mid-year</span><h3>Your child can start within days</h3><p>Public schools enroll all year. Bring the documents below; if the immunization certificate is not ready, the school can issue a one-time 30-day exemption so your child starts while you sort it out. Ask for a tour and a named contact before the first morning.</p><a class="more" href="#/moving#paperwork">Documents</a></div>
    </div>
  </div></section>

  <section id="first-week"><div class="wrap two">
    <div>
      <span class="kicker">Step 3 · The week you arrive</span>
      <h2 style="margin-bottom:8px">First-week checklist</h2>
      <p class="muted" style="margin-bottom:10px">Tick things off as you go. It saves on this device.</p>
      ${H.checklist('moving',[
        {t:'Confirm the county and the district for your address',d:'Use the district lookup, not the listing. The county on the property record decides.'},
        {t:'Look up your zoned schools and read their report cards',d:'Elementary, middle and high. Every school is at screportcards.com.'},
        {t:'Start online registration with your district',d:'All three districts register online and ask you to upload documents. Do one form per child.'},
        {t:'Get the South Carolina Certificate of Immunization',d:'Book a pediatrician or a county health department to transfer your out-of-state records onto the state form.'},
        {t:'Ask the old school for records',d:'Transcript or report cards, test scores, and any IEP, 504 plan or gifted identification.'},
        {t:'Tell the new school about services before day one',d:'Special education, a 504 plan, English language support, or advanced classes. Send the paperwork ahead.'},
        {t:'Check which application windows are still open',d:'Choice, magnet, charter and private schools all have their own dates.'},
        {t:'Sort out the school day',d:'Bell times, the bus stop, before- and after-school care, and whether your school serves free meals or needs a form.'},
        {t:'Get library cards',d:'Free, and Charleston County’s branches run storytimes for babies through preschoolers.'}
      ])}
    </div>
    <aside class="side-box">
      <h4>Who to call</h4>
      <ul>
        <li><b>Charleston County schools</b><br>${C.phone||''} ${ext(C.registerUrl||'https://www.ccsdschools.com/','Registration')}</li>
        <li><b>Berkeley County schools</b><br>${B.phone} · ${ext(B.register,'Registration')}</li>
        <li><b>Dorchester Two</b><br>${DD.phone} · ${ext(DD.register,'Registration')}</li>
        <li><b>Health department appointments</b><br>855-472-3432, weekdays</li>
        <li><b>Charleston County school choice office</b><br>843-937-6582</li>
        <li><b>Charleston County pre-K</b><br>843-937-7914</li>
        <li><b>Military school liaison</b><br>843-963-2931</li>
      </ul>
    </aside>
  </div></section>

  <section id="paperwork"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">Step 4 · Paperwork</span><h2>What every district asks for</h2></div></div>
    <div class="two">
      <div>
        <dl class="facts">
          <dt>Proof of age</dt><dd>Your child's birth certificate. A passport or adoption record is accepted in some districts.</dd>
          <dt>Immunization</dt><dd>The <b>South Carolina Certificate of Immunization</b> (form DPH 4024). An out-of-state shot record is not accepted as it is: a South Carolina doctor's office or a county health department reviews it and issues the state certificate.</dd>
          <dt>Proof of address</dt><dd>${C.residencyLine||'A lease, mortgage statement or current utility bill in the parent’s name.'} Berkeley County asks for two proofs. Dorchester Two asks for proof again every school year.</dd>
          <dt>Your ID</dt><dd>A parent or guardian's photo ID, and custody or guardianship papers if they apply.</dd>
          <dt>School records</dt><dd>The withdrawal form, transcript or latest report card, and any IEP, 504 plan, English-learner or gifted records.</dd>
          <dt>For 4K</dt><dd>Proof of income or a Medicaid card, since most public 4K seats are income-based.</dd>
        </dl>
        <div class="callout ok"><b>If the certificate is not ready.</b> The school can issue a one-time special exemption, good for 30 calendar days, so a transferring student can start. Religious exemptions come from a health department and must be notarized. Medical exemptions are signed by a doctor on the certificate itself.</div>
      </div>
      <aside class="side-box" style="position:static">
        <h4>Health departments that do school immunizations</h4>
        <ul>
          <li><b>Charleston County</b><br><span class="small">3685 Rivers Ave., Suite 201, North Charleston · 843-953-4713</span></li>
          <li><b>Berkeley County</b><br><span class="small">109 W. Main St., Moncks Corner · 843-719-4600</span></li>
          <li><b>Goose Creek</b><br><span class="small">106 Westview Blvd. · 843-572-3313</span></li>
          <li><b>Dorchester County</b><br><span class="small">1452 Boone Hill Road, Summerville · 843-832-0041</span></li>
        </ul>
        <p class="small muted" style="margin-top:10px">The Mount Pleasant health office does not give school shots. ${ext('https://dph.sc.gov/public/public-health-clinics','Clinic list')}</p>
      </aside>
    </div>

    <div class="g2" style="margin-top:40px">
      <div class="card"><h3>If your child has an IEP or 504 plan</h3><p>Send it to the new school before the first day and ask who the special education contact is. The school provides comparable services while it reviews the plan and decides whether to adopt it or write a South Carolina one. For a child aged 3 to 5 who has not been evaluated, call the district's Child Find office.</p></div>
      <div class="card"><h3>If your child was in a gifted program</h3><p>South Carolina uses its own test-based criteria, so an out-of-state label does not transfer automatically. Bring test scores; the district will tell you whether they qualify or whether your child will be tested here. A child identified in one South Carolina district keeps that status in any other.</p></div>
      <div class="card"><h3>Military families</h3><p>The base school liaison office (843-963-2931) helps with school choice and transfer problems at no charge. Under the interstate compact South Carolina has signed, schools enroll your child on hand-carried records, give 30 days for immunizations, honor course placements such as honors and AP, and place a kindergartner or first grader at the grade level attended in the last state whatever the age cutoff. The base was renamed Joint Base Lindsey Graham in August 2026; many school pages still say Joint Base Charleston.</p></div>
      <div class="card"><h3>Homeschool and online public school</h3><p>South Carolina has three legal routes to homeschool: through your district, through the state association of independent home schools, or through an accountability association with at least 50 members, which is the route most families use. All require a parent with a diploma or GED and 180 days of instruction. There are also tuition-free statewide online charter schools, and VirtualSC offers free single courses for grades 6 to 12.</p></div>
    </div>
  </div></section>

  <section id="different"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">Step 5 · What's different here</span><h2>Things nobody mentions until you have already moved</h2></div></div>
    <div class="g3">
      <div class="card"><span class="num">01</span><h3>School starts in early August</h3><p>Dorchester Two started on August 5 this year and Berkeley County on August 12. ${C.startLine||''} If you are coming from a state that starts after Labor Day, plan the move around it.</p></div>
      <div class="card"><span class="num">02</span><h3>The three districts take different days off</h3><p>Dorchester Two takes a fall break in October; Berkeley County does not. Spring breaks can differ by a few days. If you live in one district and work or use child care in another, check both calendars.</p><a class="more" href="#/dates#calendars">Calendars</a></div>
      <div class="card"><span class="num">03</span><h3>“K4” and “CD” mean pre-K</h3><p>4K, K4 and CD (child development) all mean the class for 4-year-olds. 5K and K5 mean kindergarten. Private schools often say K2, K3 and K4 for their 2-, 3- and 4-year-old classes.</p></div>
      <div class="card"><span class="num">04</span><h3>Magnet, choice and charter are three different things</h3><p>A magnet or choice school belongs to the district and you apply through the district. A charter is a free public school with its own board and its own application. A “partial magnet” serves its neighborhood and takes other students by application.</p></div>
      <div class="card"><span class="num">05</span><h3>Bell times can be very early or very late</h3><p>Most Charleston County elementary schools run 7:25 to 2:25, with middle and high schools at 8:30. In Dorchester Two, elementary runs 7:15 to 2:15 and high school 9:15 to 4:00. Check your school's hours before you arrange work and child care.</p></div>
      <div class="card"><span class="num">06</span><h3>Storms close schools</h3><p>Every district builds weather make-up days into its calendar. Charleston County can also call up to five learn-from-home days in an emergency before it uses them. Sign up for your district's alerts as soon as you register.</p></div>
    </div>
  </div></section>`;
};

/* ================= DATES ================= */
P.dates = H => {
  const C = D.ccsd||{};
  const apply = H.upcoming(0, e=>e.cat!=='calendar');
  const cal = H.upcoming(0, e=>e.cat==='calendar');
  const tbc = D.dates.filter(e=>!e.date && e.tbc);
  const calRows = D.calendars||[];
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Dates</div>
    <span class="script">Mark your calendar</span>
    <h1>Dates and deadlines</h1>
    <p class="lede">Application windows for the school year starting August 2027, and the days off left in this one. The list updates itself as dates pass.</p>
    <div class="stage-tabs"><a href="#/dates#season">The season at a glance</a><a href="#/dates#apply">Applications and aid</a><a href="#/dates#visits">Tours and open houses</a><a href="#/dates#year">The yearly rhythm</a><a href="#/dates#calendars">School calendars</a></div>
  </div></div>

  <section id="season"><div class="wrap">
    <div class="sec-head"><div><span class="script">The big picture</span><h2>Application season at a glance</h2><p>Nearly everything for next August happens between November and March. Here is how the windows overlap.</p></div></div>
    ${P.season(H)}
  </div></section>

  <section id="apply"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">For August 2027</span><h2>Applications and aid</h2><p>Each line links to the page the date came from. Schools not listed here either take applications all year or had not posted fall 2027 dates when this guide was checked.</p></div></div>
    <div class="dates">${apply.map(H.dateRow).join('')}${tbc.map(H.dateRow).join('')}</div>
  </div></section>

  ${P.visits?P.visits(H):''}

  <section id="year"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">Every year</span><h2>The yearly rhythm</h2><p>The exact dates move a little each year. The pattern does not.</p></div></div>
    <div class="tbl-wrap"><table>
      <thead><tr><th>When</th><th>Private schools</th><th>Public choice, magnet and charter</th><th>Preschool and 4K</th></tr></thead>
      <tbody>
        <tr><th>Sep – Oct</th><td>Open houses. Applications open. Financial aid forms open.</td><td>Arts school audition sign-ups. Charter applications start to open.</td><td>Tour. A few church preschools open registration a year ahead.</td></tr>
        <tr><th>Nov – Dec</th><td>Testing and shadow days. First deadlines in mid-December.</td><td>Berkeley and Dorchester Two choice windows open.</td><td>Independent school pre-K applications due.</td></tr>
        <tr><th>January</th><td>Kindergarten deadlines around January 1. Most others by month end.</td><td>Charleston County's choice application opens.</td><td>Church preschool registration week. Public 4K and Head Start applications open.</td></tr>
        <tr><th>February</th><td>Last deadlines. Aid forms due for new families. Kindergarten answers.</td><td>Most windows close. Charter lotteries are drawn.</td><td>Offers go out at independent schools.</td></tr>
        <tr><th>March</th><td>Decisions around the second Friday. Replies due a week later.</td><td>Berkeley closes March 1. Dorchester Two answers. Arts auditions.</td><td>Screening appointments for public 4K.</td></tr>
        <tr><th>April – May</th><td>Waitlists move. Rolling admission where there is space.</td><td>Charleston County sends choice results in late April. Registration for the new year opens.</td><td>First-round public 4K offers in late April.</td></tr>
        <tr><th>Jun – Aug</th><td>Rolling admission.</td><td>Waitlists move until school starts in early August.</td><td>Second-round 4K offers in mid-June.</td></tr>
      </tbody></table></div>
  </div></section>

  <section id="calendars"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">2026–27 and 2027–28</span><h2>School calendars</h2><p>Private schools set their own calendars, usually close to the local district's. Always confirm against the official calendar, which lists half days and weather make-up days.</p></div></div>
    ${calRows.length?`<div class="tbl-wrap" style="margin-bottom:32px"><table>
      <thead><tr><th></th>${calRows[0].cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead>
      <tbody>${calRows.slice(1).map(r=>`<tr><th>${r.label}</th>${r.cols.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`:''}
    <h3 style="margin-bottom:14px">Days off still to come</h3>
    <div class="dates">${cal.map(H.dateRow).join('')}</div>
  </div></section>`;
};

/* ================= COST ================= */
P.cost = H => {
  const priv = D.schools.filter(s=>(s.kind==='private'||s.kind==='preschool') && s.tuition && s.tuition.lo!=null)
    .sort((a,b)=>(b.tuition.hi||b.tuition.lo)-(a.tuition.hi||a.tuition.lo));
  const nop = D.schools.filter(s=>(s.kind==='private'||s.kind==='preschool') && (!s.tuition || s.tuition.lo==null));
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Cost and aid</div>
    <span class="script">Let’s talk money</span>
    <h1>What school costs here, and who helps pay</h1>
    <p class="lede">Published tuition at ${priv.length} private schools, the state scholarship that now covers private tuition, and what “free” public school leaves out.</p>
    <div class="stage-tabs"><a href="#/cost#tuition">Tuition</a><a href="#/cost#aid">School aid</a><a href="#/cost#estf">State scholarships</a><a href="#/cost#early">Child care and pre-K</a><a href="#/cost#public">Public school costs</a></div>
  </div></div>

  <section id="tuition"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">Private schools</span><h2>Published tuition, highest to lowest</h2><p>The range runs from the school's youngest full-time grade to its oldest. Fees, uniforms, lunch and after-care are extra unless the school says otherwise.</p></div></div>
    <div class="tbl-wrap"><table>
      <thead><tr><th>School</th><th>Area</th><th>Grades</th><th>Tuition</th><th>Year</th></tr></thead>
      <tbody>${priv.map(s=>`<tr><td><a href="#/school/${s.id}">${H.esc(s.name)}</a></td><td>${H.esc(s.area)}</td><td>${H.esc(s.grades)}</td><td style="white-space:nowrap">${s.tuition.hi&&s.tuition.hi!==s.tuition.lo?H.money(s.tuition.lo)+' – '+H.money(s.tuition.hi):H.money(s.tuition.lo)}${s.tuition.note?`<br><span class="small muted" style="white-space:normal">${H.esc(s.tuition.note)}</span>`:''}</td><td style="white-space:nowrap">${H.esc(s.tuition.year)}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="fine">Not published online, so ask the school: ${nop.map(s=>`<a href="#/school/${s.id}">${H.esc(s.name)}</a>`).join(', ')}.</p>
    <div class="g3" style="margin-top:32px">
      <div class="card"><span class="num">Pattern 1</span><h3>Independent day schools: $19,000 to $38,000</h3><p>Porter-Gaud, Ashley Hall, Charleston Day, Mason Prep, The Cooper School and Trident Academy sit here. Tuition rises with grade level.</p></div>
      <div class="card"><span class="num">Pattern 2</span><h3>Catholic parish schools: $7,000 to $17,000</h3><p>Every parish school has two or three prices. Registered, contributing parishioners pay the lowest, often $2,000 to $7,000 less than other families.</p></div>
      <div class="card"><span class="num">Pattern 3</span><h3>Christian schools: $6,700 to $17,000</h3><p>The widest spread, and the lowest prices for a K–12 school. Several give discounts for a second and third child. Some require a statement of faith.</p></div>
    </div>
  </div></section>

  <section id="aid"><div class="wrap two">
    <div class="prose">
      <span class="kicker">From the school</span>
      <h2 style="margin-top:0">Need-based aid</h2>
      <p>Most private schools here give aid from their own budgets. It is based on what a family can afford, not on grades, it lasts one year, and you reapply every year.</p>
      <ul>
        <li><b>It is a separate application.</b> You apply for admission to the school and for aid through an outside service that reviews your tax return. Porter-Gaud, Ashley Hall, Charleston Day and Mason Prep use Clarity; many Catholic and Christian schools use FACTS; a few use SSS or TADS.</li>
        <li><b>The deadline is early.</b> New families usually have until about February 1. Porter-Gaud and Ashley Hall both set February 1, 2027.</li>
        <li><b>Ask what the typical award is.</b> Mason Prep says its usual maximum is 50% of tuition. Pinewood Prep says about 31% of its students receive aid.</li>
        <li><b>Ask about tuition that is set by income.</b> Meeting Street Academy charges from $400 a year for families who qualify for free or reduced-price meals.</li>
      </ul>
    </div>
    <aside class="side-box">
      <h4>Questions to ask every school</h4>
      <ul>
        <li>What is not included: fees, books, lunch, trips, technology?</li>
        <li>How much has tuition gone up each of the last three years?</li>
        <li>Is there a sibling or parish discount?</li>
        <li>Do you accept the state ESTF scholarship?</li>
        <li>When is the deposit due, and is it refundable?</li>
      </ul>
    </aside>
  </div></section>

  <section id="estf"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">From the state</span><h2>Scholarships that follow the student</h2></div></div>
    <div class="two">
      <div>
        <h3>Education Scholarship Trust Fund (ESTF)</h3>
        <p style="margin:8px 0 14px;color:var(--ink-2);max-width:66ch">A state scholarship that can pay private school tuition, or tutoring, therapies, transport and out-of-district fees. The law was rewritten in 2025 after a court ruling, so anything you read from before then is out of date.</p>
        <dl class="facts">
          <dt>Amount</dt><dd><b>$7,795 per student for 2027–28</b>, paid in four instalments into an online account. It was $7,634 for 2026–27.</dd>
          <dt>Income limit</dt><dd>Household income up to 500% of the federal poverty line: $136,600 for a family of three, <b>$165,000 for a family of four</b>, $193,400 for five. Families at or under 300% ($99,000 for four) apply first.</dd>
          <dt>Who</dt><dd>South Carolina residents in kindergarten to grade 12. The student cannot attend their zoned public school, be homeschooled, or hold an Exceptional SC scholarship in the same year. Having attended public school is not required.</dd>
          <dt>When</dt><dd>Returning students and siblings: November 1, 2026 to January 14, 2027.<br>Priority (lower income, active-duty military, current public school students): January 15 to February 15, 2027.<br>Everyone else who qualifies: from February 16, 2027 until places run out.</dd>
          <dt>Places</dt><dd>At least 15,000 statewide. The 2026–27 round filled completely, so apply on the first day you are allowed to.</dd>
          <dt>Apply</dt><dd>${ext('https://sc-estf-program.com/','sc-estf-program.com')}. You will need a tax return, proof of address and proof of the student's age.</dd>
        </dl>
        <p class="fine">Not every private school takes ESTF. ${D.schools.filter(s=>/ESTF/.test(s.aid||'')).length} schools in this guide say on their own websites that they do; it is noted on their pages. For the others, ask.</p>
      </div>
      <div>
        <div class="card" style="margin-bottom:20px"><h3>Exceptional SC</h3><p>For students with a documented exceptional need: up to $11,000 a year toward tuition at an eligible private school. It is funded by donations, so awards depend on the money available and returning students come first. The last application window ran June 1 to September 30, 2026.</p><p>Parents who pay tuition themselves can instead claim a refundable state tax credit of up to $11,000 per child. The application for tuition paid in 2026 opens February 1, 2027.</p><p>${ext('https://dor.sc.gov/ecenc','Tax credit details')}</p></div>
        <div class="card"><h3>529 plans now go further</h3><p>From 2026, federal law lets families take up to $20,000 a year per student from a 529 plan for K–12 costs, up from $10,000, and the list of allowed costs now includes tutoring, books and test fees as well as tuition. Contributions to South Carolina's own plan, Future Scholar, are deductible from state taxable income. Check with a tax adviser how the state treats K–12 withdrawals.</p></div>
      </div>
    </div>
  </div></section>

  <section id="early"><div class="wrap">
    <div class="sec-head"><div><span class="kicker">Birth to 5</span><h2>Child care and pre-K</h2></div></div>
    <div class="g3">
      <div class="card"><h3>What care costs</h3><p>The best estimate for full-time center care in Charleston County in 2026 is about $12,300 a year for an infant and $11,200 for a preschooler. A statewide average across all types of care is about $9,100.</p><p class="small muted">Estimates from U.S. Department of Labor price data and the Bipartisan Policy Center, January 2026.</p></div>
      <div class="card"><h3>The state scholarship is paused</h3><p>The Working Families child care scholarship stopped taking new applications on December 1, 2025, apart from a few protected groups. A waitlist opened in October 2026. If you already hold a scholarship, it runs to the end of its term.</p><a class="more" href="#/ages/baby">More in the baby guide</a></div>
      <div class="card"><h3>Free 4K if you qualify</h3><p>A family at or under 185% of the poverty line, or with a child on Medicaid, can get a free full-day 4K place, in a public school or at a private provider through First Steps. Head Start is free for ages 3 to 5 at lower incomes.</p><a class="more" href="#/ages/preschool">Preschool and 4K</a></div>
    </div>
  </div></section>

  <section id="public"><div class="wrap narrow">
    <span class="kicker">Public school</span>
    <h2 style="margin-bottom:22px">What “free” leaves out</h2>
    <details><summary>Meals</summary><div class="a">Berkeley County and Dorchester Two serve free breakfast and lunch to every student. Charleston County does so only at designated schools; at the others, families who need free or reduced-price meals apply each year.</div></details>
    <details><summary>Getting there</summary><div class="a">Zoned schools have buses. For schools you choose, it varies. Charleston County runs buses to its countywide magnets from central pick-up points, usually shopping centers a few miles from home, and says rides can run past 90 minutes. Most charters have no bus. Berkeley County provides no transport for choice students, and none of the districts buses students who transfer to another neighborhood school.</div></details>
    <details><summary>Before- and after-school care</summary><div class="a">Charleston County runs a paid after-school program called Kaleidoscope at 48 schools, with before-school care at some. Registration for this year opened on April 15, and a submitted form is not a confirmed place. Ask your school in Berkeley or Dorchester what it offers.</div></details>
    <details><summary>College classes in high school</summary><div class="a">Dual-credit courses at Trident Technical College cost $200 a credit hour for in-county students in 2026–27, plus books. Some schools and districts pay; state lottery tuition assistance covers part of it for students taking at least six credit hours.</div></details>
    <details><summary>Montessori and pre-K fees</summary><div class="a">Public schools are free from kindergarten. Classes for 3- and 4-year-olds are free only for families who qualify by income; ask each school what it charges others.</div></details>
  </div></section>`;
};

/* ================= ABOUT ================= */
P.about = H => {
  const n=D.schools.length;
  return `<div class="page-head"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Sources and method</div>
    <span class="script">The fine print</span>
    <h1>Sources and method</h1>
    <p class="lede">Where the facts in this guide come from, what it leaves out, and how far to trust it.</p>
  </div></div>
  <section><div class="wrap narrow prose">
    <h2 style="margin-top:0">How it was put together</h2>
    <p>Every figure was read from a primary source on ${D.meta.verified}: the school's own website for tuition and admission dates, district websites for calendars and application windows, state agencies for rules and scholarships, and the state's 2026 School Report Card data for ratings and enrollment. Each school page lists the pages it was checked against.</p>
    <p>Where a school does not publish a number, the guide says so and leaves it blank. Where a date for fall 2027 had not been posted yet, the guide gives last year's date and labels it as last year's.</p>

    <h2>What is in the directory</h2>
    <p>${n} schools. It includes every private school in the area that publishes enough to verify, the public magnet and choice schools families apply to, the charter schools, and the zoned schools that anchor each part of the metro. It does not list every zoned elementary and middle school in three counties: for those, use your district's address lookup and the state report cards.</p>
    <p>No school paid to be included, and none is ranked. The order is alphabetical.</p>

    <h2>What to double-check yourself</h2>
    <ul>
      <li><b>Tuition for 2027–28.</b> Most schools publish next year's tuition in January or February. Most figures here are for 2026–27.</li>
      <li><b>Zoning.</b> The area guide works at neighborhood level. Only the district's address lookup is reliable for a specific house.</li>
      <li><b>Child care prices.</b> No official local price list exists. The figures here are estimates and are labelled that way.</li>
      <li><b>Anything marked “last cycle”.</b> A few schools block automated reading of their sites or had not posted new dates.</li>
    </ul>

    <h2>Photographs</h2>
    <p>The photographs are from Wikimedia Commons and are used under the licence shown. Each credit links to the original.</p>
    <ul>${Object.values(P.photos).map(p=>`<li>${p.cap}${p.area?', '+p.area:''}: ${ext(p.page,p.by)}, ${p.lic}</li>`).join('')}</ul>

    <h2>Main sources</h2>
    <ul>
      <li>${ext('https://screportcards.com/','SC School Report Cards')}: 2026 ratings and enrollment, released October 12, 2026</li>
      <li>${ext('https://www.ccsdschools.com/','Charleston County School District')}, ${ext('https://www.bcsdschools.net/','Berkeley County School District')}, ${ext('https://www.ddtwo.org/','Dorchester School District Two')}</li>
      <li>${ext('https://ed.sc.gov/','SC Department of Education')}: testing, graduation, grading, homeschooling, the ESTF scholarship</li>
      <li>${ext('https://sc-estf-program.com/','Education Scholarship Trust Fund')} program site</li>
      <li>${ext('https://dph.sc.gov/health-wellness/child-teen-health/vaccine-requirements-info','SC Department of Public Health')}: immunization requirements for 2026–27 and clinic locations</li>
      <li>${ext('https://www.scchildcare.org/','SC Department of Social Services, child care')}: licensing and the child care scholarship</li>
      <li>${ext('https://www.scfirststeps.org/','SC First Steps')} and ${ext('https://www.first5sc.org/palmetto-pre-k/','Palmetto Pre-K')}: free 4K</li>
      <li>${ext('https://dor.sc.gov/ecenc','SC Department of Revenue')}: Exceptional SC and the tuition tax credit</li>
      <li>U.S. Census Bureau 2025 population estimates, for how towns split across counties</li>
      <li>Each school's own tuition and admissions pages, linked from its entry</li>
    </ul>

    <h2>A note on advice</h2>
    <p>This guide describes the options and the rules. It does not tell you which school is best for your child, and it is not legal or tax advice. Visit, ask hard questions, and confirm dates with the school.</p>
  </div></section>`;
};
})();
