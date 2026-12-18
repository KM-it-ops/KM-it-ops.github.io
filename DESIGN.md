# DESIGN — Blueprint drawing set

**Lane:** hire-first personal site · Junior Security Analyst (Tier-1 SOC) / IT Support · Service Desk
**Live:** <https://km-it-ops.github.io/>
**Content SoT:** [`content/BRIEF.md`](content/BRIEF.md) · [`src/content.ts`](src/content.ts)

## Direction

A technical drawing set: five sheets on blueprint paper (dark) or light paper. The theme carries the
identity; the content stays scannable and claims-first. No interactive diagrams — the evidence is the
content, not the interface.

| Sheet | Title | Job |
| --- | --- | --- |
| 01 | Cover | Who, the two target roles, Resume / Message / GitHub / LinkedIn, featured repo, title block (Security+, degree, languages, "What I won't claim"). No career-history block. |
| 02 | Skills | "Skills, with receipts": four bands grouped by how each skill was used — Project, Hands-on lab, Academic writing, Exposure — each with proof and a link. |
| 03 | Projects | Six cards in a 3 / 2 / 1-column grid: five public security projects (log anomaly detection marked Start here) and Proofhouse. One compact "Also public" line lists the two reference playbooks and the client site. Bonus demos link sits here, once. |
| 04 | Labs | Detail A case file (CYB-210) with problem / method / evidence / result / hire signal, plus the lab schedule table. |
| 05 | Path | "Eight years of regulated ops, then cybersecurity": two short paragraphs, What I want / What I bring, scaled experience timeline, three roles, contact form. |

## Copy rules

- Lead with the target role (Junior Security Analyst · IT Support / Service Desk). Ramp Agent / Crew
  Chief is evidence on Sheet 05, never the hero.
- One disclaimer on the page: "What I won't claim" in the Cover title block. Everything else states what
  a thing is, not what it isn't.
- Exposure is only for coursework-only skills. Built public repos are Project; lab work is Hands-on lab.
- Contact is the Web3Forms form. No public email or phone (see BRIEF).

## Tokens

`src/blueprint/blueprint.css` — `--page`, `--sheet`, `--panel`, `--line`, `--text`, `--muted`, `--cyan`,
`--amber`, `--cta-bg/fg`, `--wire`, `--focus` for dark; `[data-theme="light"]` and
`@media (prefers-color-scheme: light)` for paper. Fonts: Unbounded (display), Red Hat Text (body),
Roboto Mono (labels), self-hosted, OFL.

## Deploy

- `npm run build` → `tsc --noEmit`, `vite build` to `docs/`, then `scripts/prerender.mjs`
- Gate: `npm run preview` → QA the built page before committing the rebuilt `docs/`
- Commit rebuilt `docs/`; push to `main`; `.github/workflows/pages.yml` deploys `docs/` as-is
