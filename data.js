/* Charleston School Guide — core data. Schools are added by data-private.js and data-public.js. */
window.DATA = {
  meta: { verified: 'December 10, 2026' },

  /* grade scale used by lo/hi: 0 = under 3, 1 = age 3, 2 = age 4 (4K), 3 = K, 4 = grade 1 … 15 = grade 12 */
  stages: [
    { id:'baby',       label:'Baby & toddler', age:'Birth – 2',   lo:0,  hi:0,  d:'Infant care, waitlists, what “licensed” means, free help.' },
    { id:'preschool',  label:'Preschool & 4K', age:'Ages 3 – 4',  lo:1,  hi:2,  d:'Half-day church programs, Montessori, free public 4K.' },
    { id:'elementary', label:'Elementary',     age:'K – grade 5', lo:3,  hi:8,  d:'Zoned schools, choice lotteries, private K–8s.' },
    { id:'middle',     label:'Middle',         age:'Grades 6 – 8',lo:9,  hi:11, d:'Arts auditions, magnets, the sixth-grade entry point.' },
    { id:'high',       label:'High school',    age:'Grades 9 – 12',lo:12,hi:15, d:'Academic Magnet, IB, early college, private upper schools.' }
  ],

  schools: [],

  /* cat: apply | money | calendar.  stages: which age pages show it. */
  dates: [
    {date:'2026-11-01',end:'2027-01-14',title:'ESTF scholarship: renewal window',who:'State',cat:'money',stages:['elementary','middle','high'],url:'https://sc-estf-program.com/',note:'Returning Education Scholarship Trust Fund students and their siblings only, for 2027–28.'},
    {date:'2026-11-24',end:'2027-02-22',title:'Dorchester Two transfer applications',who:'Dorchester 2',cat:'apply',stages:['elementary','middle','high'],url:'https://www.ddtwo.org/families/student-transfers',note:'The only window for 2027–28. Up to three school choices. Answers March 8, accept by March 22.'},
    {date:'2026-12-01',end:'2027-03-01',title:'Berkeley County school choice applications',who:'Berkeley County',cat:'apply',stages:['elementary','middle','high'],url:'https://www.bcsdschools.net/o/bcsd/page/resident-school-choice-program',note:'Back for 2027–28 after a one-year pause. First come, first served; no bus. Answers by April 2.'},
    {date:'2026-12-01',end:'2027-02-12',title:'Berkeley Middle College applications',who:'Berkeley County',cat:'apply',stages:['high'],url:'https://bcsdschools.net/o/bmc/page/application-process-and-lottery-system',note:'For rising juniors: about 65 seats on the Trident Tech campus. Information night January 12.'},
    {date:'2026-12-11',title:'Mason Prep: Pre-K and kindergarten applications due',who:'Private',cat:'apply',stages:['preschool','elementary'],url:'https://www.masonprep.org/admissions',note:'First application pool for fall 2027.'},
    {date:'2026-12-18',title:'Mason Prep: grades 1–8 applications due',who:'Private',cat:'apply',stages:['elementary','middle'],url:'https://www.masonprep.org/admissions',note:'First application pool for fall 2027.'},
    {date:'2027-01-01',title:'Kindergarten applications due: Charleston Day, The Cooper School',who:'Private',cat:'apply',stages:['elementary'],note:'Both schools answer on February 12.'},
    {date:'2027-01-01',title:'Pinewood Prep: first-round application deadline',who:'Private',cat:'apply',stages:['preschool','elementary','middle','high'],url:'https://www.pinewoodprep.com/'},
    {date:'2027-01-03',title:'Summerville Preparatory Academy: lottery applications close',who:'Charter',cat:'apply',stages:['elementary','middle'],url:'https://www.summervilleprep.org/',note:'Lottery is drawn January 7. Rolling waitlist after.'},
    {date:'2027-01-05',title:'Mevers School of Excellence: applications open',who:'Charter',cat:'apply',stages:['elementary','middle'],url:'https://www.mevers.org/',note:'Goose Creek K–8 charter. Lottery March 26.'},
    {date:'2027-01-15',end:'2027-02-15',title:'ESTF scholarship: priority window',who:'State',cat:'money',stages:['elementary','middle','high'],url:'https://sc-estf-program.com/',note:'For households at or under 300% of the poverty line ($99,000 for a family of four), active-duty military, and students in public school this year.'},
    {date:'2027-01-15',title:'Blessed Sacrament: recommended date to finish applying',who:'Private',cat:'apply',stages:['preschool','elementary','middle'],url:'https://www.scbss.org/',note:'Decisions by February 1.'},
    {date:'2027-01-19',end:'2027-01-25',title:'St. Andrew’s Day School: open registration',who:'Preschool',cat:'apply',stages:['baby','preschool'],url:'https://standrews.church/dayschool/',note:'Mount Pleasant church preschool. Typical of East Cooper half-day programs, which register in mid-January for the fall. Waitlists do not carry over.'},
    {date:'2027-01-19',title:'Providence Church Preschool: new-family registration opens',who:'Preschool',cat:'apply',stages:['baby','preschool'],url:'https://providencecharleston.org/preschool-calendar',note:'Daniel Island.'},
    {date:'2027-01-22',title:'Porter-Gaud: application form due',who:'Private',cat:'apply',stages:['elementary','middle','high'],url:'https://www.portergaud.edu/how-to-apply',note:'All supporting materials due February 5. Decisions March 12.'},
    {date:'2027-01-29',title:'Charleston Collegiate: early childhood and kindergarten priority date',who:'Private',cat:'apply',stages:['preschool','elementary'],url:'https://charlestoncollegiate.org/admissions/'},
    {date:'2027-02-01',title:'Grades 1–8 applications due: Charleston Day, The Cooper School',who:'Private',cat:'apply',stages:['elementary','middle'],note:'Both answer on March 12.'},
    {date:'2027-02-01',title:'Financial aid due for new families: Porter-Gaud, Ashley Hall',who:'Private',cat:'money',stages:['elementary','middle','high'],note:'Aid applications are separate from admission applications. Most independent schools set a date close to this one.'},
    {date:'2027-02-01',title:'Exceptional-needs tuition tax credit: application opens',who:'State',cat:'money',stages:['elementary','middle','high'],url:'https://dor.sc.gov/ecenc',note:'For tuition paid in 2026 at an eligible school. Opens 8:30 a.m. in MyDORWAY and is first come, first served.'},
    {date:'2027-02-12',title:'Charleston Collegiate: grades 1–12 priority date',who:'Private',cat:'apply',stages:['elementary','middle','high'],url:'https://charlestoncollegiate.org/admissions/'},
    {date:'2027-02-16',title:'ESTF scholarship: opens to all eligible families',who:'State',cat:'money',stages:['elementary','middle','high'],url:'https://sc-estf-program.com/',note:'Household income up to 500% of the poverty line ($165,000 for a family of four). Stays open until the cap is reached; last year it filled.'},
    {date:'2027-02-18',title:'Berkeley Preparatory Academy: lottery applications close',who:'Charter',cat:'apply',stages:['elementary','middle'],url:'https://www.berkeleypreparatory.org/',note:'Results February 19. A tour or parent meeting is required.'},
    {date:'2027-03-12',title:'Decision day at most independent schools',who:'Private',cat:'apply',stages:['elementary','middle','high'],note:'Porter-Gaud, Charleston Day, Mason Prep, The Cooper School and Charleston Collegiate all send grades 1–12 decisions on this date. Replies are usually due a week later.'},
    {date:'2027-03-26',title:'Mevers School of Excellence: lottery',who:'Charter',cat:'apply',stages:['elementary','middle']},

    {date:'2026-12-21',end:'2027-01-06',title:'Winter break: Berkeley County',who:'Berkeley County',cat:'calendar',note:'Students return Thursday, January 7.'},
    {date:'2026-12-21',end:'2027-01-04',title:'Winter break: Dorchester Two',who:'Dorchester 2',cat:'calendar',note:'Half day December 18. Students return Tuesday, January 5.'},
    {date:'2027-01-18',title:'Martin Luther King Jr. Day: no school',who:'All districts',cat:'calendar'},
    {date:'2027-02-15',title:'Presidents Day: no school',who:'Berkeley, Dorchester 2',cat:'calendar'},
    {date:'2027-03-26',end:'2027-04-02',title:'Spring break: Berkeley County',who:'Berkeley County',cat:'calendar'},
    {date:'2027-03-29',end:'2027-04-02',title:'Spring break: Dorchester Two',who:'Dorchester 2',cat:'calendar'},
    {date:'2027-05-27',title:'Last day of school: Dorchester Two',who:'Dorchester 2',cat:'calendar',note:'Half day.'},
    {date:'2027-06-03',title:'Last day of school: Berkeley County',who:'Berkeley County',cat:'calendar',note:'Half day.'},
    {date:'2027-08-04',title:'First day of school 2027–28: Dorchester Two',who:'Dorchester 2',cat:'calendar'}
  ],

  districts: [
    { id:'ccsd', name:'Charleston County School District', short:'CCSD', url:'https://www.ccsdschools.com/',
      serves:'Downtown, West Ashley, James Island, Johns Island, Mount Pleasant, the islands, and the Charleston County part of North Charleston.' },
    { id:'bcsd', name:'Berkeley County School District', short:'BCSD', url:'https://www.bcsdschools.net/',
      serves:'Daniel Island and Cainhoy, Hanahan, Goose Creek, Moncks Corner, and the Berkeley County side of Summerville: Nexton, Cane Bay, Carnes Crossroads.',
      register:'https://www.bcsdschools.net/o/bcsd/page/student-registration', lookup:'https://gis.berkeleycountysc.gov/maps/school/2026/', phone:'843-899-8600' },
    { id:'dd2', name:'Dorchester School District Two', short:'DD2', url:'https://www.ddtwo.org/',
      serves:'Most of Summerville and the Dorchester County part of North Charleston.',
      register:'https://www.ddtwo.org/families/register-for-school', lookup:'https://www.ddtwo.org/welcome/find-my-school', phone:'843-873-2901' }
  ],

  areas: []
};
