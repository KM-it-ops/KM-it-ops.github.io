# AGENTS.md — km-portfolio

driver: cursor

Personal portfolio for Mahmoud Al Kurdi — Junior Security Analyst / IT Support · Service Desk.
Design: "The Dossier" — five sheets (Cover, Skills, Projects, Labs, Path) on ivory paper with warm ink,
a copper accent, dark navy/copper gradient art bands, a two-ink portrait print, letterpress stamps and
paper grain. Live at https://km-it-ops.github.io/.

Read before editing: `content/BRIEF.md` (content source of truth), `DESIGN.md` (design + copy rules),
`src/content.ts` (typed copy that renders on the page).

## Stack

- Vite + React 19 + TypeScript. Plain CSS in `src/blueprint/blueprint.css` — no UI framework, no Tailwind.
  Fonts are self-hosted: Inter Tight (display/UI), Newsreader (serif body), JetBrains Mono (meta/code).
- Prerendered at build: `scripts/prerender.mjs` renders `src/entry-server.tsx` into `docs/index.html`;
  `src/blueprint/enhance.ts` adds the sheet reveal, index tracking and contact form after load.
- `docs/` is committed and deployed as-is by `.github/workflows/pages.yml` on push to `main`
  (CI does not build).

## Commands

- `npm install`
- `npm run dev` — local dev server
- `npm run build` — `tsc --noEmit && vite build && node scripts/prerender.mjs`; rewrites `docs/`
- `npm run preview` — serve the built site at http://127.0.0.1:4181
- QA: built-page checks run through headless Edge via CDP + axe (`qa/axe.min.js`). `qa/qa.py` is the
  older Playwright matrix (Linux paths, dark/light toggle era) — check before assuming it runs here.

## Layout

- `src/blueprint/` — components, `blueprint.css`, `enhance.ts`
- `src/content.ts` — all copy shown on the site
- `content/BRIEF.md` — content source of truth (facts, dates, claims)
- `DESIGN.md` — sheet structure, tokens, artwork, copy rules
- `public/` — static assets: resume PDF/HTML, icons, fonts, og images, finale art, 404
- `scripts/og/` — OG card + profile banner HTML sources (rendered to PNG)
- `profile-repo/` — mirror of the GitHub profile README + banner (synced by a manual workflow)
- `notes/` — working notes, not shipped
- `docs/` — generated output; never hand-edit, rebuild instead

## Rules

- **No public email or phone on the web pages.** Contact is the Web3Forms form at `#contact`;
  `resume.html` links to the form too. The two PDFs are Word exports outside the repo — don't claim to
  have edited them.
- **Never invent facts.** Every claim, date, employer, credential, link or metric must already exist in
  `content/BRIEF.md` or `src/content.ts`. If it is not there, ask — do not write it.
- Lead with the target role (Junior Security Analyst · IT Support / Service Desk). Ramp Agent / Crew
  Chief is evidence on Sheet 05, never the hero.
- `HIRE_BRIEF[2]` ("How I work") is the single note on the Cover; elsewhere state what a thing is.
- Skill bands: Project = built public repo; Hands-on lab = lab work; Academic writing = written
  coursework. (Exposure was retired Dec 2026.) Do not promote a skill across bands without evidence.
- Copy lives in two places: change `content/BRIEF.md` and `src/content.ts` together and keep them
  consistent.
- One light theme; the dark art bands and panels are part of the design. Honour
  `prefers-reduced-motion`; self-hosted fonts only.
- No new dependencies unless asked. Do not touch `.github/workflows/` or `notes/` unless the task is
  about them.
- When `src/`, `public/` or copy changes, rebuild `docs/` with `npm run build` and keep the rebuilt
  output in the same change as the source edit. Commit only when asked; never push unless asked.

## Definition of done

1. `npm run build` passes with no TypeScript errors.
2. For visible changes: `npm run preview`, then check the affected sheet at mobile (360/390), tablet
   (768) and desktop (1280/1920) widths — no horizontal overflow, no clipped text, zero axe violations.
3. Report what changed (files), what you ran, and what you saw. If you could not verify something,
   say so.
