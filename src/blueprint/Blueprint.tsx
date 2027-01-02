import type { ReactNode } from 'react'
import {
  CASE_FILES,
  CONTACT_FORM,
  CREDENTIALS,
  ETHOS,
  EXPERIENCE,
  HIRE_BRIEF,
  LINKS,
  PERSON,
  RESUME_LABEL,
  RESUME_PDF,
  SKILL_BANDS,
  THROUGHLINE,
} from '../content'
import { ALSO, FEATURED, LEVEL, PARTS, firstSentence } from './model'

const SHEETS = [
  ['01', 'Cover'],
  ['02', 'Skills'],
  ['03', 'Projects'],
  ['04', 'Labs'],
  ['05', 'Path'],
] as const
const where = `${PERSON.city}${PERSON.remote ? ' · Remote' : ''}`
const fullName = PERSON.name
/** Same-page / relative forms of content.ts URLs (data untouched): works on any sub-path preview. */
const MESSAGE_HREF = /#contact$/.test(PERSON.contactUrl) ? '#contact' : PERSON.contactUrl
const RESUME_HREF = RESUME_PDF.startsWith('/') ? `.${RESUME_PDF}` : RESUME_PDF
/** Two-ink print of the headshot (480x600), generated with the Taste Skill ink plate. */
const PORTRAIT_SRC = './img/portrait-ink.webp'
const PORTRAIT_ALT = `${PERSON.name} in a navy suit, printed in two inks`

/* The Dossier v2 — evidence stamps under the cover. Every line is a credential claim from content.ts / BRIEF. */
const STAMPS = [
  { b: CREDENTIALS.secPlus, s: 'Valid through Jan 7, 2028' },
  { b: 'B.S. IT · Cybersecurity', s: 'SNHU · 3.96 GPA · Summa Cum Laude' },
  { b: 'CBP-cleared', s: 'live international flights' },
  { b: '8 years regulated ops', s: 'FAA · OSHA · IATA · CBP' },
  { b: PERSON.city, s: 'Remote welcome' },
] as const
const STAMP_TILT = ['-2.2deg', '1.4deg', '-1.2deg', '2deg', '-1.6deg']

function StampStrip() {
  return (
    <aside className="strip" aria-label="Credentials at a glance">
      <div className="wrap strip-in">
        {STAMPS.map((x, i) => (
          <p key={x.b} className="stamp" style={{ ['--r' as string]: STAMP_TILT[i] }}>
            <b>{x.b}</b>
            <span>{x.s}</span>
          </p>
        ))}
      </div>
    </aside>
  )
}

/* Drawn MAK wordmark (Taste Skill sign.mjs, 'arch' cut). */
function ArchMark(props: { className?: string }) {
  return (
    <svg className={props.className} viewBox="0 0 286.18 110" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="6.75" strokeLinejoin="round">
        <g transform="matrix(1 0 0 1 6.38 5)">
          <g><path d="M0 100V2L49 95L98 2V100" /></g>
          <g transform="translate(114.76 0)"><path d="M0 100V36 C0 16 15 1 35 1 C55 1 70 16 70 36 V100 M0 59H70" /></g>
          <g transform="translate(201.43 0)"><path d="M0 0V100 M68 0L0 67 M30 38L72 100" /></g>
        </g>
      </g>
    </svg>
  )
}

function Sheet(props: { no: string; name: string; labelledBy: string; tone?: 'alt' | 'dark' | 'plain'; id?: string; children: ReactNode }) {
  return (
    <section
      className={`sheet${props.tone ? ` sheet--${props.tone}` : ''}`}
      tabIndex={-1}
      id={props.id ?? `sheet-${props.no}`}
      aria-labelledby={props.labelledBy}
      data-sheet={props.no}
    >
      {props.children}
    </section>
  )
}

function Cta({ message = true }: { message?: boolean }) {
  return (
    <div className="cta">
      <a className="btn btn-cream" href={RESUME_HREF}>{RESUME_LABEL}</a>
      {message ? <a className="btn btn-line" href={MESSAGE_HREF}>Message</a> : null}
      <a className="btn btn-line" href={PERSON.github}>GitHub</a>
      <a className="btn btn-line" href={PERSON.linkedin}>LinkedIn</a>
    </div>
  )
}

function Cover() {
  return (
    <Sheet no="01" name="Cover" labelledBy="h-name">
      <div className="cover-hero">
        <div className="wrap hero-grid">
          <div className="hero-copy rv">
            <p className="folio folio--onDark">Sheet 01 · Cover</p>
            <h1 id="h-name" className="hero-name">Mahmoud <em>Al Kurdi</em></h1>
            <p className="hero-role">{PERSON.role}</p>
            <p className="hero-meta"><span className="dot" aria-hidden="true" />{PERSON.available}<span className="sep" aria-hidden="true">·</span>{where}</p>
            <div className="hero-cta">
              <a className="btn btn-cream" href={RESUME_HREF}>{RESUME_LABEL}</a>
              <a className="btn btn-line" href={MESSAGE_HREF}>Message</a>
              <a className="btn btn-line" href={PERSON.github}>GitHub</a>
              <a className="btn btn-line" href={PERSON.linkedin}>LinkedIn</a>
            </div>
            <a className="feature" href={FEATURED.href}>
              <span className="feature-k">Start here · public repo</span>
              <span className="feature-name">{FEATURED.name} <span aria-hidden="true">→</span></span>
              <span className="feature-line">{firstSentence(FEATURED.line)}</span>
            </a>
          </div>

          <aside className="hero-side rv" aria-labelledby="tb-h">
            <h2 className="tb-h" id="tb-h">Credentials</h2>
            <figure className="portrait">
              <img src={PORTRAIT_SRC} width={480} height={600} alt={PORTRAIT_ALT} loading="eager" decoding="async" fetchPriority="high" />
            </figure>
            <dl className="cred-list">
              <div><dt>Credential</dt><dd>{CREDENTIALS.secPlus}<span className="sub">{CREDENTIALS.secPlusDates}</span></dd></div>
              <div><dt>Degree</dt><dd>{CREDENTIALS.degree}<span className="sub">{CREDENTIALS.degreeDates} · {CREDENTIALS.honors}</span></dd></div>
              <div><dt>Languages</dt><dd>{CREDENTIALS.languages}</dd></div>
            </dl>
          </aside>
        </div>
      </div>

      <div className="wrap cover-foot">
        <p className="seek">{THROUGHLINE.seeking}</p>
        <div className="cover-note">
          <p className="cover-note-k">{HIRE_BRIEF[2].label}</p>
          <p>{HIRE_BRIEF[2].text}</p>
        </div>
      </div>
    </Sheet>
  )
}

function Skills() {
  return (
    <Sheet no="02" name="Skills" labelledBy="h-schem" tone="alt">
      <div className="wrap">
        <p className="folio rv">Sheet 02 · Skills</p>
        <header className="sec-head rv">
          <h2 id="h-schem">Skills, with receipts</h2>
          <p className="lede">{ETHOS}</p>
        </header>
        <div className="bands">
          {SKILL_BANDS.map((b) => {
            const id = `band-${LEVEL[b.tier]}`
            return (
              <section key={b.tier} className="band rv" aria-labelledby={id}>
                <header className="band-h">
                  <h3 className="band-tier" id={id}><i className="tier-mark" data-l={LEVEL[b.tier]} aria-hidden="true" />{b.tier}</h3>
                  <p className="band-blurb">{b.blurb}</p>
                </header>
                <ul className={`band-list${b.items.length === 1 ? ' one' : ''}`}>
                  {b.items.map((it) => (
                    <li key={it.name}>
                      <p className="sk-name">{it.name}</p>
                      <p className="sk-proof">{it.proof}</p>
                      {it.links?.length ? (
                        <p className="sk-links">
                          {it.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </Sheet>
  )
}

function Projects() {
  return (
    <Sheet no="03" name="Projects" labelledBy="h-asm">
      <div className="wrap">
        <p className="folio rv">Sheet 03 · Projects</p>
        <header className="sec-head rv">
          <h2 id="h-asm">Projects</h2>
          <p className="lede">Five security projects you can clone and run, plus engineering, reference, and client work.</p>
        </header>
        <ol className="proj-grid">
          {PARTS.map((x) => (
            <li key={x.p.id} className={`proj rv${x.start ? ' proj--start' : ''}`}>
              <span className="proj-stamp" aria-hidden="true">Public repo</span>
              <p className="proj-meta">
                <span className="pno">{x.no}</span>
                <span className="ptag">{x.p.tag}{x.start ? ' · Start here' : ''}</span>
              </p>
              <h3>{x.p.name}</h3>
              <p className="proj-line">{x.p.line}</p>
              <a className="plink" href={x.href}>{x.linkLabel}</a>
            </li>
          ))}
        </ol>
        <p className="also-line rv">
          <span className="k">Also public</span>
          {ALSO.map((x) => <a key={x.p.id} href={x.href}>{x.p.name} →</a>)}
        </p>
        <p className="demos-line rv">
          <a href={LINKS.interactivePortfolio} target="_blank" rel="noreferrer">Bonus: clickable demos of four projects (synthetic data) →</a>
        </p>
      </div>
    </Sheet>
  )
}

function Details() {
  const a = CASE_FILES[0]
  return (
    <Sheet no="04" name="Labs" labelledBy="h-det" tone="alt">
      <div className="wrap">
        <p className="folio rv">Sheet 04 · Labs</p>
        <header className="sec-head rv">
          <h2 id="h-det">Detail A: case file {a.course}</h2>
          <p className="lede">One coursework lab, written up end to end: the problem, the method, the evidence, and the result.</p>
        </header>
        <article className="detail rv" id="detail-a" aria-labelledby="h-case">
          <header className="detail-h">
            <div>
              <p className="detail-meta">{a.course} · Best for: {a.bestFor}</p>
              <h3 id="h-case">{a.name}</h3>
            </div>
            <span className="stamp stamp--ink" aria-hidden="true"><b>Coursework lab</b><span>{a.course}</span></span>
          </header>
          <div className="detail-grid">
            <section className="dg dg-prob"><h4>Problem</h4><p>{a.problem}</p></section>
            <section className="dg dg-meth"><h4>Method</h4><ol className="steps">{a.method.map((m) => <li key={m}>{m}</li>)}</ol></section>
            <section className="dg dg-ev"><h4>Evidence</h4><ul className="files">{a.evidence.map((e) => {
              const [f, ...d] = e.split(': ')
              return <li key={e}>{d.length ? <><code>{f}</code>: {d.join(': ')}</> : e}</li>
            })}</ul></section>
            <section className="dg dg-res"><h4>Result</h4><p>{a.result}</p></section>
            <section className="dg dg-sig"><h4>Hire signal</h4><p className="sig">{a.hireSignal}</p></section>
          </div>
        </article>
        <section className="labs rv" id="labs" aria-labelledby="h-labs">
          <h3 id="h-labs">Lab schedule</h3>
          <div className="tbl-wrap" role="region" aria-label="Lab schedule table, scrollable" tabIndex={0}>
            <table className="labs-t">
              <thead><tr><th scope="col">Course</th><th scope="col">Lab</th><th scope="col">Best for</th></tr></thead>
              <tbody>
                {CASE_FILES.map((c, i) => (
                  <tr key={c.id} id={`lab-${c.id}`}>
                    <td className="code">{c.course}</td>
                    <td>{i === 0 ? <a href="#detail-a">{c.name}</a> : c.name}</td>
                    <td>{c.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </Sheet>
  )
}

/* Year axis 2015 → 2027. Positions are presentation geometry. */
const Y0 = 2015
const Y1 = 2027
const pos = (y: number) => ((y - Y0) / (Y1 - Y0)).toFixed(3)
const year = (s: string) => Number((s.match(/\d{4}/) ?? ['NaN'])[0])
const span = (dates: string) => {
  const [a, b] = dates.split('–')
  // An open-ended role ("–Present") runs to the end of the axis.
  const end = /present/i.test(b ?? '') ? Y1 : year(b)
  return [pos(year(a)), pos(end)]
}

function Path() {
  return (
    <Sheet no="05" name="Path" labelledBy="h-path">
      <div className="wrap">
        <p className="folio rv">Sheet 05 · Path</p>
        <header className="sec-head rv"><h2 id="h-path">{THROUGHLINE.title}</h2></header>
        <div className="path-grid">
          <div className="through rv">{THROUGHLINE.body.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="brief rv">{HIRE_BRIEF.slice(0, 2).map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.text}</dd></div>)}</dl>
        </div>
        <section className="tl rv" aria-labelledby="h-exp">
          <h3 id="h-exp">Experience, to scale</h3>
          <div className="tl-axis" aria-hidden="true">
            <div className="tl-ticks">
              {[2015, 2017, 2019, 2021, 2023, 2025, 2027].map((y) => <span key={y} style={{ ['--x' as string]: pos(y) }}>{y}</span>)}
            </div>
            <div className="tl-bars">
              {EXPERIENCE.map((e, i) => {
                const [a, b] = span(e.dates)
                return (
                  <span key={e.org} className="tlb" style={{ ['--a' as string]: a, ['--b' as string]: b }}>
                    <em>{i === 0 ? `${e.org} · ${e.dates}` : e.org.split(' ').slice(0, 2).join(' ')}</em>
                  </span>
                )
              })}
            </div>
          </div>
          <ol className="jobs">
            {EXPERIENCE.map((e) => (
              <li key={e.org}>
                <p className="job-meta">{e.dates} · {e.loc}</p>
                <h4>{e.title} · {e.org}</h4>
                <p>{e.detail}</p>
                <ul className="xfer">{e.transfer.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>
        <div className="contact rv" id="contact">
          <div className="contact-copy">
            <h3>Contact</h3>
            <p>{THROUGHLINE.seeking}</p>
            <Cta message={false} />
          </div>
          <form className="bp-form" action={CONTACT_FORM.endpoint} method="POST" aria-describedby="bp-form-status">
            <input type="hidden" name="access_key" value={CONTACT_FORM.accessKey} />
            <input type="hidden" name="subject" value="New message from km-it-ops.github.io" />
            <input type="hidden" name="from_name" value="KM-it-ops portfolio" />
            <input type="checkbox" name="botcheck" className="bp-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label className="bp-field"><span>Name</span><input type="text" name="name" required maxLength={120} autoComplete="name" /></label>
            <label className="bp-field"><span>Your email</span><input type="email" name="email" required maxLength={200} autoComplete="email" /></label>
            <label className="bp-field bp-wide"><span>Message</span><textarea name="message" required rows={5} maxLength={4000} /></label>
            <div className="bp-foot">
              <button type="submit" className="btn btn-cream">Send message</button>
              <p id="bp-form-status" className="bp-status" role="status" aria-live="polite" />
            </div>
          </form>
        </div>
      </div>
    </Sheet>
  )
}

export default function Blueprint() {
  return (
    <>
      <a className="skip" href="#sheet-01">Skip to content</a>
      <header className="bar">
        <div className="bar-in">
          <a className="mark" href="#sheet-01" aria-label={`MAK, ${PERSON.name}, back to cover`}><span aria-hidden="true">MAK</span></a>
          <nav className="index-nav" aria-label="Sheet index">
            <ol>
              {SHEETS.map(([no, nm], i) => (
                <li key={no}><a href={`#sheet-${no}`} aria-current={i === 0 ? 'true' : undefined}><span className="no">{no}</span><span className="nm">{nm}</span></a></li>
              ))}
            </ol>
          </nav>
          <a className="bar-cta" href={RESUME_HREF}>{RESUME_LABEL}</a>
        </div>
      </header>
      <main id="main">
        <Cover />
        <StampStrip />
        <Skills />
        <Projects />
        <Details />
        <Path />
      </main>
      <footer className="foot">
        <div className="wrap foot-in">
          <div className="foot-id">
            <ArchMark className="arch" />
            <p>{fullName} · {where} · Sheet set 01–05</p>
          </div>
          <p className="foot-links"><a href="fonts/LICENSES.txt">Font licenses</a></p>
        </div>
      </footer>
    </>
  )
}