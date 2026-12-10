// Builds events.json for the Family Activity Guide from public event feeds.
// Runs daily in GitHub Actions (.github/workflows/events.yml). Node 20+, no dependencies.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

const UA = 'Mozilla/5.0 (compatible; community-calendar/1.0)';
const DAYS = 45;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pad = n => String(n).padStart(2, '0');
// "today" in Charleston, as YYYY-MM-DD
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
const addDays = (ymd, n) => { const d = new Date(ymd + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const lastDay = addDays(today, DAYS);
const text = s => String(s || '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&rsquo;|&#8217;/g, '’').replace(/&quot;|&#8220;|&#8221;/g, '"').replace(/&#8211;|&ndash;/g, '–').replace(/&hellip;|\[…\]|\[&hellip;\]/g, '…').replace(/&#\d+;|&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const clip = (s, n = 170) => { s = text(s); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s; };
async function get(url, as = 'json') {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url, { headers: { 'User-Agent': UA } }); if (r.ok) return as === 'json' ? await r.json() : await r.text(); if (r.status < 500 && r.status !== 429) throw new Error('HTTP ' + r.status); }
    catch (e) { if (i === 2) throw e; }
    await sleep(1500 * (i + 1));
  }
  throw new Error('failed ' + url);
}

const KIND = [
  ['Story time', /story ?time|storytime|early literacy|family literacy|tales|read(ing)? (to|with)|baby|toddler|lapsit|wiggle/i],
  ['STEM', /steam|stem\b|science|coding|robot|lego|technology|engineer|chess/i],
  ['Arts and making', /\bart|craft|paint|draw|maker|sew|knit|writing|cook|gingerbread|ornament/i],
  ['Music and shows', /music|concert|film|movie|cinema|theat|perform|dance|puppet|show\b/i],
  ['Festivals and outings', /festival|parade|\bmarket|\bfair\b|santa|holiday|celebrat|christmas|hanukkah|kwanzaa|egg hunt|fireworks|5k|picnic/i],
  ['Games and play', /game|\bplay|after school|club|teen|anime|video|movement|yoga|sport|skate|challenge|connections/i],
];
const kindOf = s => (KIND.find(k => k[1].test(s)) || ['More fun'])[0];
const LITTLE = /baby|babies|toddler|preschool|story ?time|storytime|early literacy|lapsit|tots?\b|birth|ages? ?0|ages? ?[1-4] ?(-|–|to) ?[2-5]|under 5|little ones|wiggle/i;

const AREA = [
  [/james island|baxter/i, 'James Island'], [/bees ferry|hurd|st\. andrews|west ashley/i, 'West Ashley'],
  [/north charleston|dorchester road|otranto|summey/i, 'North Charleston'], [/wando|mt\. pleasant|mount pleasant|village/i, 'Mount Pleasant'],
  [/main|dart|downtown/i, 'Downtown'], [/hollywood|st\. paul/i, 'Hollywood & Meggett'], [/john'?s island/i, 'Johns Island'],
  [/mcclellanville|awendaw/i, 'Awendaw & McClellanville'], [/sullivan|poe|folly|edisto|isle of palms/i, 'Islands & beaches'],
  [/goose creek/i, 'Goose Creek'], [/daniel island/i, 'Daniel Island'], [/hanahan/i, 'Hanahan'], [/moncks corner/i, 'Moncks Corner'],
  [/sangaree|cane bay|summerville/i, 'Summerville'], [/st\. stephen|cross|huger|jamestown/i, 'Upper Berkeley'],
];
const areaOf = (s, dflt) => (AREA.find(a => a[0].test(s || '')) || [0, dflt])[1];

// LibCal public calendar list (Charleston County and Berkeley County libraries)
async function libcal(host, src, dflt, audOf) {
  const out = new Map(); let d = today, first = true;
  while (d <= lastDay) {
    let max = d;
    for (let page = 1; page < 12; page++) {
      const j = await get(`https://${host}/ajax/calendar/list?c=-1&date=${first ? '0000-00-00' : d}&perpage=100&page=${page}`);
      const rs = j.results || [];
      for (const e of rs) {
        const day = (e.startdt || '').slice(0, 10); if (day > max) max = day;
        const aud = /career|job search|happy hour|resume|medicare|toastmasters|blood drive|tax help|notary/i.test(e.title) ? [] : audOf(e); if (!aud.length || day < today || day > lastDay) continue;
        const blob = `${e.title} ${e.categories || ''}`;
        if (LITTLE.test(blob) && !aud.includes('little') && !aud.includes('teens')) aud.unshift('little');
        out.set(String(e.id), { t: text(e.title), s: e.startdt.replace(' ', 'T').slice(0, 16), e: (e.enddt || '').replace(' ', 'T').slice(0, 16), ad: String(e.all_day) === 'true' || e.all_day === true ? 1 : 0,
          loc: text(e.campus || e.calendar || '') + ' Library', area: areaOf(e.campus || e.calendar, dflt), src, url: e.url, aud, k: kindOf(blob), d: clip(e.shortdesc || e.description), reg: e.registration_enabled === true || e.online_registration === true ? 1 : 0 });
      }
      if (rs.length < 100) break; await sleep(400);
    }
    first = false; d = addDays(max > d ? max : d, 1); await sleep(400);
  }
  return [...out.values()];
}
const ccplAud = e => { const n = (e.audiences || []).map(a => a.name); const a = []; if (n.some(x => /kids|famil/i.test(x))) a.push('kids'); if (n.some(x => /teen/i.test(x))) a.push('teens'); if (n.some(x => /all ages/i.test(x))) a.push('all'); return a; };
const bclAud = e => { const n = (e.categories_arr || []).map(a => a.name); const a = []; if (n.some(x => /child/i.test(x))) a.push('kids'); if (n.some(x => /teen/i.test(x))) a.push('teens'); if (n.some(x => /family/i.test(x))) a.push('all'); return a; };

// CivicPlus calendar RSS (Town of Summerville)
const MON = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
const pd = s => { const m = /([A-Za-z]+) (\d+), (\d{4})/.exec(s || ''); return m ? `${m[3]}-${pad(MON[m[1].toLowerCase()])}-${pad(+m[2])}` : null; };
const pt = s => { const m = /(\d+):(\d+) (AM|PM)/.exec(s || ''); if (!m) return null; let h = +m[1] % 12; if (m[3] === 'PM') h += 12; return `${pad(h)}:${m[2]}`; };
async function civic(base, src, area) {
  const x = await get(`${base}/RSSFeed.aspx?ModID=58&CID=All-calendar.xml`, 'text'); const out = [];
  for (const it of x.match(/<item>[\s\S]*?<\/item>/g) || []) {
    const g = re => (re.exec(it) || [])[1] || '';
    const title = text(g(/<title>([\s\S]*?)<\/title>/));
    if (/closed|closure|observed|council|committee|board|commission|hearing|meeting|service\b/i.test(title)) continue;
    const [d1, d2] = g(/EventDates>([\s\S]*?)</).split(' - ').map(pd); if (!d1) continue;
    const [t1, t2] = g(/EventTimes>([\s\S]*?)</).split(' - ').map(pt);
    const ad = (t1 === '00:00' && t2 === '23:59') || !t1 ? 1 : 0, end = d2 || d1;
    if (end < today || d1 > lastDay) continue;
    const desc = text(g(/<description>([\s\S]*?)<\/description>/)).replace(/^.*?Description:\s*/i, '').replace(/^Event dates?:.*$/i, '');
    const locn = text(g(/Location>([\s\S]*?)<\/calendarEvent:Location/)).replace(/(\D)(Summerville, SC)/, '$1, $2');
    const blob = title + ' ' + desc;
    out.push({ t: title, s: ad ? d1 : `${d1}T${t1}`, e: ad ? end : `${end}T${t2 || t1}`, ad, loc: locn, area, src, url: g(/<link>([\s\S]*?)<\/link>/).trim(), aud: [LITTLE.test(blob) ? 'little' : 'all'], k: kindOf(title), d: clip(desc), reg: 0 });
  }
  return out;
}

// Children's Museum of the Lowcountry events feed (item date is the event start)
async function cml() {
  const x = await get('https://explorecml.org/events/feed/', 'text'); const out = [];
  for (const it of x.match(/<item>[\s\S]*?<\/item>/g) || []) {
    const g = re => (re.exec(it) || [])[1] || '';
    const dt = new Date(g(/<pubDate>([\s\S]*?)<\/pubDate>/)); if (isNaN(dt)) continue;
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(dt).map(o => [o.type, o.value]));
    const day = `${p.year}-${p.month}-${p.day}`; if (day < today || day > lastDay) continue;
    const title = text(g(/<title>([\s\S]*?)<\/title>/)), desc = g(/<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/);
    out.push({ t: title, s: `${day}T${p.hour}:${p.minute}`, e: '', ad: 0, loc: "Children's Museum of the Lowcountry, 25 Ann St", area: 'Downtown', src: 'cml', url: g(/<link>([\s\S]*?)<\/link>/).trim(), aud: [LITTLE.test(title + desc) ? 'little' : 'kids'], k: kindOf(title), d: clip(desc), reg: 0 });
  }
  return out;
}

const SOURCES = [
  { id: 'ccpl', name: 'Charleston County Public Library', url: 'https://www.ccpl.org/events', run: () => libcal('ccplsc.libcal.com', 'ccpl', 'Charleston County', ccplAud) },
  { id: 'bcl', name: 'Berkeley County Library System', url: 'https://berkeleylibrarysc.libcal.com/calendar', run: () => libcal('berkeleylibrarysc.libcal.com', 'bcl', 'Berkeley County', bclAud) },
  { id: 'summ', name: 'Town of Summerville', url: 'https://www.summervillesc.gov/Calendar.aspx', run: () => civic('https://www.summervillesc.gov', 'summ', 'Summerville') },
  { id: 'cml', name: "Children's Museum of the Lowcountry", url: 'https://explorecml.org/events/', run: cml },
];

const prev = existsSync('events.json') ? JSON.parse(readFileSync('events.json', 'utf8')) : { ev: [], sources: [] };
let ev = []; const sources = [];
for (const s of SOURCES) {
  try { const r = await s.run(); ev.push(...r); sources.push({ id: s.id, name: s.name, url: s.url, n: r.length, ok: 1 }); console.log(s.id, r.length); }
  catch (e) { // keep yesterday's events for a source that is down today
    const keep = (prev.ev || []).filter(x => x.src === s.id && (x.e || x.s).slice(0, 10) >= today);
    ev.push(...keep); sources.push({ id: s.id, name: s.name, url: s.url, n: keep.length, ok: 0 }); console.log(s.id, 'FAILED', e.message, 'kept', keep.length);
  }
}
ev.sort((a, b) => a.s.slice(0, 10) === b.s.slice(0, 10) ? (b.ad - a.ad) || (a.s < b.s ? -1 : 1) : (a.s < b.s ? -1 : 1));
if (!ev.length) { console.error('No events from any source; leaving events.json untouched.'); process.exit(1); }
writeFileSync('events.json', JSON.stringify({ updated: today, through: lastDay, sources, ev }));
console.log('total', ev.length);
