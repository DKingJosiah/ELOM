# ELOM (Endless Love Outreach Ministry)

A donation-focused website for a faith-based 501(c)(3) nonprofit serving the Dallas-Fort Worth community and international partners. Primary goal: convert a first-time visitor into a donor within one visit, using dignity-centered storytelling.

## Language

**Donor**:
A person who gives money to support the ministry's programs. The relationship is primarily transactional — a one-time gift — though repeat donations are welcome.
_Avoid_: Partner, sponsor, supporter

**Donation**:
A monetary gift made via the embedded third-party payment platform. Can be one-time or recurring monthly.
_Avoid_: Gift (in the financial sense), pledge, contribution, offering

**Program**:
A distinct ministry activity area (Counseling, Youth Circle, Scholarships, Sports, Missions, Community Outreach). Each program has its own impact metric and description in content JSON.

**Impact Ledger**:
The site's signature typographic module — a hand-kept-accounting-record style display of statistics (e.g., "Since 2010 — 500+ youth mentored / 50+ scholarships / 6 partner countries"). Used on homepage, About, and Impact pages.

**Content**:
Structured JSON files in `/src/content/` that hold all copy, stats, and program descriptions. Edited directly by the site maintainer via git.
_Avoid_: CMS, database, headless

**Server Function**:
A TanStack Start `createServerFn` that handles server-side logic (form submissions, data processing). Runs on Nitro during SSR or at runtime on Vercel.
