# Mahmoud Al Kurdi Portfolio

Portfolio for a **Junior Security Analyst · IT Support / Service Desk** job search. B.S. in Information Technologies, Cybersecurity concentration, summa cum laude, SNHU · CompTIA Security+.

**Design:** An editorial hire dossier ("The Dossier") with five sheets (Cover, Skills, Projects, Labs, Path): ivory paper, warm ink, copper accent, a navy art hero with a generated gradient surface and a two-ink portrait print. The HTML is prerendered, `src/blueprint/enhance.ts` adds the sheet reveal, index tracking and contact form after load, and `prefers-reduced-motion` is honoured. Copy lives in [`src/content.ts`](src/content.ts) and [`content/BRIEF.md`](content/BRIEF.md).

## Live

- Site: <https://km-it-ops.github.io/>
- Resume: [`resume.html`](https://km-it-ops.github.io/resume.html) · [PDF](https://km-it-ops.github.io/Mahmoud_Al_Kurdi_Resume.pdf)

## Stack

- Vite + React 19 + TypeScript, prerendered by `scripts/prerender.mjs`
- Single stylesheet (`src/blueprint/blueprint.css`) with self-hosted Inter Tight, Newsreader and JetBrains Mono fonts (OFL)
- CDP + axe QA: 1440×950 and 390×844, reveal-on-scroll, zero axe violations, no horizontal overflow, no-JS pass (`qa/qa.py` is the older Playwright script)

## Develop and deploy

```powershell
$env:Path = "C:\\Program Files\\nodejs;" + $env:Path
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` writes the site to `docs/`. Commit the rebuilt `docs/`. On push to **main**, `.github/workflows/pages.yml` does a static deploy of that prebuilt `docs/` folder; it doesn't run a build.
