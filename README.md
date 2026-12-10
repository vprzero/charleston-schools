# Charleston School Guide

Static site for www.charlestonschoolguide.com, served by GitHub Pages from `main`.

- `index.html`, `styles.css`, `app.js`: shell, styles, routing and directory
- `pages.js`, `pages2.js`: guide pages
- `data.js`, `data-private.js`, `data-public.js`, `data-ccsd.js`: schools, dates, areas (facts checked December 10, 2026)

No build step. To preview: `python3 -m http.server` and open http://localhost:8000.

## Family Activity Guide (self-updating)

`#/calendar` reads `events.json`, which `scripts/update-events.mjs` rebuilds from public event feeds
(Charleston County Public Library, Berkeley County Library System, Town of Summerville, Children's Museum of the Lowcountry).
`.github/workflows/events.yml` runs it every morning and commits the file if it changed. To add a source, add an entry to
`SOURCES` in the script. Run it by hand with `node scripts/update-events.mjs` (Node 20+, no dependencies).
