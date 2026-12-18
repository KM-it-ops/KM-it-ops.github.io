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
const TOTAL = '05'
const where = `${PERSON.city}${PERSON.remote ? ' · Remote' : ''}`
const fullName = PERSON.name
/** Same-page / relative forms of content.ts URLs (data untouched): works on any sub-path preview. */
const MESSAGE_HREF = /#contact$/.test(PERSON.contactUrl) ? '#contact' : PERSON.contactUrl
const RESUME_HREF = RESUME_PDF.startsWith('/') ? `.${RESUME_PDF}` : RESUME_PDF
/** Web copy of the headshot (480x600, EXIF stripped). Relative like RESUME_HREF so sub-path previews work. */
const PORTRAIT_SRC = './img/portrait.jpg'
const PORTRAIT_ALT = `${PERSON.name} in a navy suit`

function Chrome() {
  const six = [1, 2, 3, 4, 5, 6].map((n) => <i key={n}>{n}</i>)
  const abcd = ['A', 'B', 'C', 'D'].map((n) => <i key={n}>{n}</i>)
  return (
    <div className="chrome" aria-hidden="true">
      <span className="zones zt">{six}</span>
      <span className="zones zb">{six}</span>
      <span className="zones zl">{abcd}</span>
      <span className="zones zr">{abcd}</span>
      <span className="reg tl" /><span className="reg tr" /><span className="reg bl" /><span className="reg br" />
      <span className="fl fl-t" /><span className="fl fl-r" /><span className="fl fl-b" /><span className="fl fl-l" />
    </div>
  )
}

function SheetFrame(props: { no: string; name: string; labelledBy: string; children: ReactNode }) {
  return (
    <section className="sheet" tabIndex={-1} id={`sheet-${props.no}`} aria-labelledby={props.labelledBy} data-sheet={props.no}>
      <Chrome />
      <p className="sheet-tag"><span>Sheet {props.no} / {TOTAL}</span><span>{props.name}</span></p>
      {props.children}
    </section>
  )
}

function Cta({ message = true }: { message?: boolean }) {
  return (
    <div className="cta">
      <a className="btn btn-pri" href={RESUME_HREF}>{RESUME_LABEL}</a>
      {message ? <a className="btn" href={MESSAGE_HREF}>Message</a> : null}
      <a className="btn" href={PERSON.github}>GitHub</a>
      <a className="btn" href={PERSON.linkedin}>LinkedIn</a>
    </div>
  )
}

const nameParts = PERSON.name.split(' ')
function Cover() {
  return (
    <SheetFrame no="01" name="Cover" labelledBy="h-name">
      <div className="cover">
        <div className="ident rv">
          <p className="kicker"><span className="lbl">{PERSON.available}</span><span className="lbl">{where}</span></p>
          <h1 id="h-name">
            <span className="n1">{nameParts[0]} <span className="nw">{nameParts.slice(1).join(' ')}</span></span>
          </h1>
          <p className="role">{PERSON.role}</p>
          <Cta />
          <a className="proof" href={FEATURED.href}>
            <span className="lbl">Start here · public repo</span>
            <span className="proof-name">{FEATURED.name} <span aria-hidden="true">→</span></span>
            <span className="proof-line">{firstSentence(FEATURED.line)}</span>
          </a>
          <p className="seek">{THROUGHLINE.seeking}</p>
          <div className="noclaim">
            <p className="lbl">{HIRE_BRIEF[2].label}</p>
            <p>{HIRE_BRIEF[2].text}</p>
          </div>
        </div>

        <aside className="titleblock rv" aria-labelledby="tb-h">
          <h2 className="tb-h" id="tb-h"><span className="lbl">Title block</span></h2>
          <div className="stamp" aria-hidden="true"><span>CompTIA</span><b>Security+ ce</b><span>SY0-701</span></div>
          <div className="tb-top">
            <figure className="tb-photo">
              <span className="tb-frame">
                <img src={PORTRAIT_SRC} width={480} height={600} alt={PORTRAIT_ALT} loading="eager" decoding="async" fetchPriority="high" />
              </span>
              <figcaption className="lbl">MAK / {PERSON.city}</figcaption>
            </figure>
            <dl className="tb tb-drawn">
              <div className="tb-row"><dt className="lbl">Drawn by</dt><dd>{fullName}</dd></div>
            </dl>
          </div>
          <dl className="tb">
            <div className="tb-row"><dt className="lbl">Credential</dt><dd>{CREDENTIALS.secPlus}<span className="sub">{CREDENTIALS.secPlusDates}</span></dd></div>
            <div className="tb-row"><dt className="lbl">Degree</dt><dd>{CREDENTIALS.degree}<span className="sub">{CREDENTIALS.degreeDates}</span><span className="sub">{CREDENTIALS.honors}</span></dd></div>
            <div className="tb-row"><dt className="lbl">Languages</dt><dd>{CREDENTIALS.languages}</dd></div>
            <div className="tb-row tb-half"><dt className="lbl">Location</dt><dd>{where}</dd></div>
            <div className="tb-row tb-half tb-half2"><dt className="lbl">Sheet</dt><dd>01 of {TOTAL}</dd></div>
          </dl>
        </aside>

        <div className="cover-foot" aria-hidden="true">
          <svg className="north" viewBox="0 0 40 52"><path d="M20 4 L30 40 L20 33 L10 40 Z" className="na-f" /><path d="M20 4 L20 33" className="na-l" /><text x="20" y="51" textAnchor="middle">N</text></svg>
          <div className="scale"><span className="scale-bar"><i /><i /><i /><i /></span><span className="lbl">Scale 1:1 · not to be scaled</span></div>
        </div>
      </div>
      <div className="xhair" aria-hidden="true"><i className="xh-x" /><i className="xh-y" /><span className="xh-r">X 0000 · Y 0000</span></div>
    </SheetFrame>
  )
}

function Skills() {
  return (
    <SheetFrame no="02" name="Skills" labelledBy="h-schem">
      <div className="sheet-head rv">
        <h2 id="h-schem">Skills, with receipts</h2>
        <p className="lede">{ETHOS}</p>
      </div>
      <div className="skill-bands">
        {SKILL_BANDS.map((b) => {
          const id = `band-${LEVEL[b.tier]}`
          return (
            <section key={b.tier} className="skill-band rv" aria-labelledby={id}>
              <header className="band-h">
                <h3 className="lbl band-tier" id={id}><span className="lvl" data-l={LEVEL[b.tier]}>{b.tier}</span></h3>
                <p className="lbl band-blurb">{b.blurb}</p>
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
    </SheetFrame>
  )
}

function Projects() {
  return (
    <SheetFrame no="03" name="Projects" labelledBy="h-asm">
      <div className="sheet-head rv">
        <h2 id="h-asm">Projects</h2>
        <p className="lede">Five security projects you can clone and run, plus engineering, reference, and client work.</p>
      </div>
      <ol className="proj-grid">
        {PARTS.map((x) => (
          <li key={x.p.id} className="proj rv">
            <p className="proj-meta">
              <span className="pno">{x.no}</span>
              <span className="ptag">{x.p.tag}{x.start ? ' · Start here' : ''}</span>
            </p>
            <h3>{x.p.name}</h3>
            <p>{x.p.line}</p>
            <a className="plink" href={x.href}>{x.linkLabel}</a>
          </li>
        ))}
      </ol>
      <p className="also-line rv">
        <span className="lbl">Also public</span>
        {ALSO.map((x) => <a key={x.p.id} href={x.href}>{x.p.name} →</a>)}
      </p>
      <p className="demos-line rv">
        <a href={LINKS.interactivePortfolio} target="_blank" rel="noreferrer">Bonus: clickable demos of four projects (synthetic data) →</a>
      </p>
    </SheetFrame>
  )
}

function Details() {
  const a = CASE_FILES[0]
  return (
    <SheetFrame no="04" name="Labs" labelledBy="h-det">
      <div className="sheet-head rv">
        <h2 id="h-det">Detail A: case file {a.course}</h2>
        <p className="lede">One coursework lab, written up end to end: the problem, the method, the evidence, and the result.</p>
      </div>
      <article className="detail rv" id="detail-a" aria-labelledby="h-case">
        <div className="detail-mark" aria-hidden="true"><span>A</span></div>
        <header className="detail-h">
          <p className="lbl">{a.course} · Best for: {a.bestFor} · Coursework lab</p>
          <h3 id="h-case">{a.name}</h3>
        </header>
        <div className="detail-grid">
          <section className="dg dg-prob"><h4 className="lbl">Problem</h4><p>{a.problem}</p></section>
          <section className="dg dg-meth"><h4 className="lbl">Method</h4><ol className="steps">{a.method.map((m) => <li key={m}>{m}</li>)}</ol></section>
          <section className="dg dg-ev"><h4 className="lbl">Evidence</h4><ul className="files">{a.evidence.map((e) => {
            const [f, ...d] = e.split(': ')
            return <li key={e}>{d.length ? <><code>{f}</code>: {d.join(': ')}</> : e}</li>
          })}</ul></section>
          <section className="dg dg-res"><h4 className="lbl">Result</h4><p>{a.result}</p></section>
          <section className="dg dg-sig"><h4 className="lbl">Hire signal</h4><p className="sig">{a.hireSignal}</p></section>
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
    </SheetFrame>
  )
}

/* Year axis 2015 → 2026. Positions are presentation geometry. */
const Y0 = 2015
const Y1 = 2026
const pos = (y: number) => ((y - Y0) / (Y1 - Y0)).toFixed(3)
// Dates may carry months ("Mar 2015–Nov 2023"); the timeline only needs the year.
const year = (s: string) => Number((s.match(/\d{4}/) ?? ['NaN'])[0])
const span = (dates: string) => {
  const [a, b] = dates.split('–')
  return [pos(year(a)), pos(year(b))]
}

function Path() {
  return (
    <SheetFrame no="05" name="Path" labelledBy="h-path">
      <div className="sheet-head rv"><h2 id="h-path">{THROUGHLINE.title}</h2></div>
      <div className="path-grid">
        <div className="through rv">{THROUGHLINE.body.map((p) => <p key={p}>{p}</p>)}</div>
        <dl className="brief rv">{HIRE_BRIEF.slice(0, 2).map((h) => <div key={h.label}><dt className="lbl">{h.label}</dt><dd>{h.text}</dd></div>)}</dl>
      </div>
      <section className="tl rv" aria-labelledby="h-exp">
        <h3 id="h-exp">Experience, to scale</h3>
        <div className="tl-axis" aria-hidden="true">
          <div className="tl-ticks">
            {[2015, 2017, 2019, 2021, 2023].map((y) => <span key={y} style={{ ['--x' as string]: pos(y) }}>{y}</span>)}
            <span style={{ ['--x' as string]: '1' }}>2026</span>
          </div>
          <div className="tl-bars">
            {EXPERIENCE.map((e, i) => {
              const [a, b] = span(e.dates)
              return (
                <span key={e.org} className="tlb" style={{ ['--a' as string]: a, ['--b' as string]: b }}>
                  <i className="dl-h" /><em>{i === 0 ? `${e.org} · ${e.dates}` : e.org.split(' ')[0]}</em>
                </span>
              )
            })}
          </div>
        </div>
        <ol className="jobs">
          {EXPERIENCE.map((e) => (
            <li key={e.org}>
              <p className="lbl">{e.dates} · {e.loc}</p>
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
          <label className="bp-field"><span className="lbl">Name</span><input type="text" name="name" required maxLength={120} autoComplete="name" /></label>
          <label className="bp-field"><span className="lbl">Your email</span><input type="email" name="email" required maxLength={200} autoComplete="email" /></label>
          <label className="bp-field bp-wide"><span className="lbl">Message</span><textarea name="message" required rows={5} maxLength={4000} /></label>
          <div className="bp-foot">
            <button type="submit" className="btn btn-pri">Send message</button>
            <p id="bp-form-status" className="bp-status" role="status" aria-live="polite" />
          </div>
        </form>
      </div>
    </SheetFrame>
  )
}

export default function Blueprint() {
  return (
    <>
      <a className="skip" href="#sheet-01">Skip to content</a>
      <div className="deep" aria-hidden="true" />
      <header className="bar">
        <div className="bar-in">
          <a className="mark" href="#sheet-01" aria-label={`MAK, ${PERSON.name}, back to cover sheet`}><span aria-hidden="true">MAK</span></a>
          <nav className="index-nav" aria-label="Sheet index">
            <ol>
              {SHEETS.map(([no, nm], i) => (
                <li key={no}><a href={`#sheet-${no}`} aria-current={i === 0 ? 'true' : undefined}><span className="no">{no}</span><span className="nm">{nm}</span></a></li>
              ))}
            </ol>
          </nav>
          <button className="paper" type="button" id="paper" aria-pressed="false" hidden>
            <span className="sw" aria-hidden="true" /><span className="pl-long">Light paper</span><span className="pl-short">Light</span>
          </button>
        </div>
      </header>
      <main id="main">
        <Cover />
        <Skills />
        <Projects />
        <Details />
        <Path />
      </main>
      <footer className="foot">
        <p className="lbl">{fullName} · {where} · Sheet set 01–{TOTAL}</p>
        <p className="foot-links"><a href="fonts/LICENSES.txt">Font licenses</a></p>
      </footer>
    </>
  )
}
