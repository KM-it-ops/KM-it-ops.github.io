# DESIGN — The Dossier

**Lane:** hire-first personal site · Junior Security Analyst (Tier-1 SOC) / IT Support · Service Desk
**Live:** <https://km-it-ops.github.io/>
**Content SoT:** [`content/BRIEF.md`](content/BRIEF.md) · [`src/content.ts`](src/content.ts)

## Direction

An editorial hire dossier printed in two inks on ivory: warm ivory paper, warm near-black ink, a copper
accent, and one navy art band on the cover. Hire-first and scannable; the evidence is the content, not the
interface — no interactive diagrams. (Taste Skill draw for `portfolio` + `--media photo`: `register`, "two
passes of ink make a picture".)

| Sheet | Title | Job |
| --- | --- | --- |
| 01 | Cover | Dark art hero: name, the two target roles, availability + location, Resume / Message / GitHub / LinkedIn, featured repo ("Start here"). Credentials panel: two-ink portrait, Security+ ce, degree, languages. Strip below: seeking line + the "How I work" note (`HIRE_BRIEF[2]`). No career-history block. |
| 02 | Skills | "Skills, with receipts": evidence bands grouped by how each skill was used — Project, Hands-on lab, Academic writing — each with proof and a link. |
| 03 | Projects | Six cards in a 3 / 2 / 1-column grid: five public security projects (log anomaly detection marked Start here) and Proofhouse. One compact "Also public" line lists the two reference playbooks and the client site. Bonus demos link sits here, once. |
| 04 | Labs | Detail A case file (CYB-210) with problem / method / evidence / result / hire signal, plus the lab schedule table. |
| 05 | Path | "Eight years of regulated ops, then cybersecurity": two short paragraphs, What I want / What I bring, scaled experience timeline (axis 2015–2027, open-ended "Present" roles run to the end), four roles, contact form. |

## Copy rules

- Lead with the target role (Junior Security Analyst · IT Support / Service Desk). Ramp Agent / Crew
  Chief is evidence on Sheet 05, never the hero.
- The Cover carries one short note from `HIRE_BRIEF[2]` ("How I work"). Keep it as written in
  `src/content.ts`; don't multiply caveats across cards.
- Built public repos are Project; lab work is Hands-on lab; written coursework is Academic writing.
- Contact is the Web3Forms form. No public email or phone (see BRIEF).

## Artwork & thematic elements (Taste Skill scripts)

- Cover art: `public/img/hero-wide.png` + `hero-phone.png` — `gradient.mjs` surface `fold`
  (colors `0c1626,17293f,3d5a78,c06a35,f1d6ac`, `--at low-left`). CSS adds a scrim for text contrast.
- Contact finale: `public/img/finale-wide.png` + `finale-phone.png` — `gradient.mjs` surface `fold`
  (colors `0d1a2b,1c3149,4b6480,c06a35,f1d6ac`, `--at high-right`), flipped and scrimmed in CSS; the form
  sits on a dark glass panel.
- Portrait: `public/img/portrait-ink.webp` — `ink.mjs --image portrait.jpg --inks 12263a,c2571d --paper f4f0e6`
  (two-ink halftone print, 480×600). Source `public/img/portrait.jpg` kept.
- Wordmark: `ArchMark` in `Blueprint.tsx` — `sign.mjs "MAK"` `arch` cut (hairline strokes, currentColor),
  used in the footer.
- OG card: `scripts/og/og-card-blueprint.html` → `public/og-card-blueprint.png` (1200×630; same hero + portrait).
- Profile banner: `scripts/og/profile-banner.html` → `profile-repo/assets/profile-banner.png` (1500×500).
- Visual layer (2 Jan 2027, replacing the earlier stamp strip and text-first tiles):
  - Cover credentials panel: portrait + drawn **seal** (Security+) and **3.96/4.00 ring** tokens with one-line
    captions, then the languages line. No wordy credential table.
  - Skills: each band item carries a 24px line **glyph** (`Glyph` in `Blueprint.tsx`): terminal, radar, nodes,
    shield-check, database, document, ID card, target, cloud.
  - Projects: six **data-inked thumbnails** (`Thumb`), one per repo, in a 2-column card grid: 794-event dot
    field → 10 alerts; F1 0.997 arc gauge; severity-KPI workflow rows; 85/80% coverage bars; one-spec → agents
    → tests/rubric/reports pipeline; describe→build→score→revise loop. Every figure/label comes from the
    project's line in `content.ts`; no invented results.
  - Labs: **topology diagram** (`Topology`) redrawn from the CYB-210 text — static LAN group (PC1_Marketing /
    PC3_Marketing / Printer), dropped-ping retest badge, Guest WLAN · DHCP, Access switch on VLANs 35/65/99
    with admin-down port, ASA adjacency. Detail grid: Problem + Method left; diagram + Evidence / Result /
    Hire signal trio right.
  - Path: target + toolkit glyphs on What I want / What I bring; drop cap on the first paragraph; scaled
    timeline unchanged.
  - Kept quiet: ghost folio numerals per sheet, fixed paper grain (`body::after`), dark finale contact band
    with glass form, MAK arch wordmark in the footer. Sheet-tab chips (`.folio`), the stamp strip and the
    "Public repo"/"Coursework lab" stamps were removed to cut label noise.
- Standalone surfaces: `public/resume.html` and `public/404.html` carry their own copy of the tokens.

## Tokens

`src/blueprint/blueprint.css` — ivory `#f4f0e6`, paper `#fffdf8`, band `#e9e4d6`, ink `#1a1813`,
ink-2 `#302c24`, muted `#545048`, navy `#12263a`, dark `#0d1a2b`, d-ink `#f7f1e3`, copper `#c2571d`,
copper-deep `#a2440f`, copper-light `#ffb072`, copper-fill `#f0913d`. Fonts (self-hosted, OFL in
`public/fonts/`): Inter Tight (display / UI), Newsreader (editorial serif body), JetBrains Mono (meta, code).
One light theme; the hero band, credentials panel, stamp strip and contact finale are dark by design.
The old dark "blueprint paper" theme toggle and its Unbounded/Red Hat/Roboto files are deleted.

## Deploy

- `npm run build` → `tsc --noEmit`, `vite build` to `docs/`, then `scripts/prerender.mjs`
- Gate: `npm run preview` → QA the built page before committing the rebuilt `docs/`
- Commit rebuilt `docs/`; push to `main`; `.github/workflows/pages.yml` deploys `docs/` as-is