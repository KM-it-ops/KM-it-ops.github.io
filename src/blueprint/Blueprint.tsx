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
/** "Valid through Jan 7, 2028" — the second half of the credential dates string. */
const SEC_PLUS_VALID = CREDENTIALS.secPlusDates.split('·').pop()?.trim() ?? CREDENTIALS.secPlusDates

/* ---------- small drawn marks (currentColor, inline so they inherit the page fonts/inks) ---------- */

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

/** Verified-seal mark for the Security+ credential. */
function SealMark() {
  return (
    <svg className="cred-mark" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <circle cx="28" cy="28" r="22.5" fill="none" stroke="#f0913d" strokeWidth="1.6" />
      <circle cx="28" cy="28" r="18.5" fill="none" stroke="rgba(255,176,114,.55)" strokeWidth="1" />
      <path d="M20 28.4l5.4 5.4L36.4 22.8" fill="none" stroke="#f0913d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 3.96 / 4.00 ring for the degree. */
function RingMark() {
  const frac = Number(CREDENTIALS.gpa) / 4
  const r = 21
  const c = 2 * Math.PI * r
  return (
    <svg className="cred-mark" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(247,241,227,.22)" strokeWidth="4.6" />
      <circle cx="28" cy="28" r={r} fill="none" stroke="#ffb072" strokeWidth="4.6" strokeLinecap="round"
        strokeDasharray={`${(c * frac).toFixed(1)} ${c.toFixed(1)}`} transform="rotate(-90 28 28)" />
      <text x="28" y="32" textAnchor="middle" className="ring-num">{CREDENTIALS.gpa}</text>
    </svg>
  )
}

/** 24px line glyphs for the skill tiles, keyed by the skill name in content.ts. */
function Glyph({ name }: { name: string }) {
  const p: Record<string, ReactNode> = {
    'Python security tooling': (<><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M7.5 9.5l3 2.5-3 2.5" /><path d="M12.5 15h4" /></>),
    'Vulnerability scanning': (<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.4" /><path d="M12 12l6-5.2" /><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" /></>),
    'Network troubleshooting': (<><circle cx="5" cy="6" r="2.2" /><circle cx="19" cy="6" r="2.2" /><circle cx="12" cy="18" r="2.2" /><path d="M7.2 6h9.6M6.2 8.1l4.6 7.8M17.8 8.1l-4.6 7.8" /></>),
    'Windows GPO hardening': (<><path d="M12 3l7.5 2.8v5.7c0 4.4-3.1 7.7-7.5 9.5-4.4-1.8-7.5-5.1-7.5-9.5V5.8z" /><path d="M8.8 12l2.3 2.3 4.2-4.4" /></>),
    'MySQL / SQL': (<><ellipse cx="12" cy="6" rx="7.5" ry="2.8" /><path d="M4.5 6v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" /><path d="M4.5 12v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-6" /></>),
    'Incident analysis (CIA / NIST)': (<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 12.2h6M9 15.6h4.5" /></>),
    'IAM / CIS Controls': (<><rect x="3" y="5" width="18" height="14" rx="2.5" /><circle cx="8.5" cy="11" r="2" /><path d="M5.8 16c.5-1.4 1.6-2.1 2.7-2.1s2.2.7 2.7 2.1" /><path d="M14 10h4M14 13.5h3" /></>),
    'Threat modeling': (<><circle cx="12" cy="12" r="7.3" /><circle cx="12" cy="12" r="3" /><path d="M12 2.4v3.8M12 17.8v3.8M2.4 12h3.8M17.8 12h3.8" /></>),
    'Cloud BCDR planning': (<><path d="M7.5 18h9.2a4 4 0 0 0 .6-7.95A5.6 5.6 0 0 0 6.6 9.3 4.4 4.4 0 0 0 7.5 18z" /><path d="M12 14.6V9M9.7 11.2L12 8.9l2.3 2.3" /></>),
  }
  return (
    <svg viewBox="0 0 24 24" className="glyph" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {p[name] ?? <circle cx="12" cy="12" r="4" />}
    </svg>
  )
}

/** Brief icons: a target for "What I want", a toolkit for "What I bring". */
function BriefGlyph({ kind }: { kind: 'want' | 'bring' }) {
  return (
    <svg viewBox="0 0 24 24" className="glyph" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {kind === 'want'
        ? <><circle cx="12" cy="12" r="8.2" /><circle cx="12" cy="12" r="4.2" /><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" /></>
        : <><rect x="3" y="7.5" width="18" height="12" rx="2.2" /><path d="M9 7.5V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6v1.9M3 12.5h18" /></>}
    </svg>
  )
}

/* ---------- sheet + cta ---------- */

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

/* ---------- 01 cover ---------- */

function Cover() {
  return (
    <Sheet no="01" name="Cover" labelledBy="h-name">
      <div className="cover-hero">
        <div className="wrap hero-grid">
          <div className="hero-copy rv">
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
            <div className="cred-toks">
              <div className="cred-tok">
                <SealMark />
                <div>
                  <p className="cred-t">{CREDENTIALS.secPlus}</p>
                  <p className="cred-s">{SEC_PLUS_VALID}</p>
                </div>
              </div>
              <div className="cred-tok">
                <RingMark />
                <div>
                  <p className="cred-t">B.S. IT · Cybersecurity · SNHU</p>
                  <p className="cred-s">{CREDENTIALS.gpa} GPA · {CREDENTIALS.honorsShort}</p>
                </div>
              </div>
            </div>
            <p className="cred-lang">{CREDENTIALS.languages}</p>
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

/* ---------- 02 skills ---------- */

function Skills() {
  return (
    <Sheet no="02" name="Skills" labelledBy="h-schem" tone="alt">
      <div className="wrap">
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
                      <span className="sk-ic" aria-hidden="true"><Glyph name={it.name} /></span>
                      <div className="sk-body">
                        <p className="sk-name">{it.name}</p>
                        <p className="sk-proof">{it.proof}</p>
                        {it.links?.length ? (
                          <p className="sk-links">
                            {it.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
                          </p>
                        ) : null}
                      </div>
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

/* ---------- 03 projects: data-inked thumbnails ---------- */

const INK = '#1a1813'
const COP = '#c2571d'
const NAV = '#12263a'
const MUT = '#6a655a'
const LINE = '#d6cfbe'

function Thumb({ id }: { id: string }) {
  let art: ReactNode = null
  if (id === 'logdetect') {
    const cols = 40, total = 794
    const dots = Array.from({ length: total }, (_, i) => {
      const r = Math.floor(i / cols), c = i % cols
      const hot = i % 79 === 39
      return { x: 40 + c * 9.6, y: 34 + r * 7.3, hot, k: i }
    })
    art = (
      <>
        {dots.map((d) => d.hot
          ? <g key={d.k}><circle cx={d.x} cy={d.y} r="5" fill="none" stroke={COP} strokeWidth="1.1" /><circle cx={d.x} cy={d.y} r="2.5" fill={COP} /></g>
          : <circle key={d.k} cx={d.x} cy={d.y} r="1.5" fill="#9d9686" />)}
        <line x1="446" y1="24" x2="446" y2="176" stroke={LINE} strokeWidth="1" />
        <text x="470" y="74" className="t-big">10</text>
        <text x="470" y="94" className="t-num">alerts</text>
        <path d="M470 108h96" stroke={LINE} strokeWidth="1" />
        <text x="470" y="126">severity-ranked JSON</text>
        <text x="470" y="148">every planted</text>
        <text x="470" y="162">scenario caught</text>
        <text x="40" y="190" className="t-lbl">794 committed synthetic events</text>
      </>
    )
  } else if (id === 'phishing') {
    art = (
      <>
        <path d="M110 152 A130 130 0 0 1 370 152" fill="none" stroke={LINE} strokeWidth="12" strokeLinecap="round" />
        <path d="M110 152 A130 130 0 0 1 369.98 150.8" fill="none" stroke={COP} strokeWidth="12" strokeLinecap="round" />
        <text x="102" y="180">0</text>
        <text x="232" y="30">0.5</text>
        <text x="382" y="180">1.0</text>
        <text x="240" y="118" textAnchor="middle" className="t-big">0.997</text>
        <text x="240" y="140" textAnchor="middle">5-fold cross-validation · F1</text>
        <text x="470" y="100">Random Forest</text>
        <text x="470" y="118">TF-IDF + URL, PII,</text>
        <text x="470" y="132">typosquat features</text>
      </>
    )
  } else if (id === 'vulntrack') {
    art = (
      <>
        {[0, 1, 2].map((i) => {
          const y = 26 + i * 50
          return (
            <g key={i}>
              <rect x="56" y={y} width="528" height="38" rx="8" fill="#fffdf8" stroke={LINE} />
              <circle cx="80" cy={y + 19} r="5" fill={[COP, '#f0913d', NAV][i]} />
              <rect x="96" y={y + 11} width={[150, 118, 134][i]} height="5" rx="2.5" fill="#cbc4b3" />
              <rect x="96" y={y + 23} width={[92, 70, 108][i]} height="4" rx="2" fill="#e0d9ca" />
              {[0, 1, 2].map((s) => {
                const cx = 440 + s * 55
                return (
                  <g key={s}>
                    {s < 2 && <line x1={cx + 6} y1={y + 19} x2={cx + 49} y2={y + 19} stroke={LINE} strokeWidth="2" />}
                    <circle cx={cx} cy={y + 19} r="6.5" fill={s <= i ? COP : '#fffdf8'} stroke={s <= i ? COP : LINE} strokeWidth="1.4" />
                  </g>
                )
              })}
            </g>
          )
        })}
        <text x="56" y="190" className="t-lbl">severity KPIs · status workflow · REST API</text>
      </>
    )
  } else if (id === 'sniffoutpro') {
    art = (
      <>
        <circle cx="72" cy="100" r="30" fill="none" stroke={LINE} strokeWidth="1.5" />
        <circle cx="72" cy="100" r="15" fill="none" stroke={COP} strokeWidth="1.5" />
        <path d="M72 60v18M72 122v18M32 100h18M94 100h18" stroke={INK} strokeWidth="1.5" />
        <circle cx="72" cy="100" r="3" fill={COP} />
        <text x="130" y="38" className="t-lbl">scan-engine coverage floors</text>
        <text x="130" y="82">lines</text>
        <rect x="186" y="68" width="370" height="18" rx="9" fill="#e5decd" />
        <rect x="186" y="68" width="314.5" height="18" rx="9" fill={COP} />
        <text x="568" y="82" className="t-num">85%</text>
        <text x="130" y="128">branches</text>
        <rect x="186" y="114" width="370" height="18" rx="9" fill="#e5decd" />
        <rect x="186" y="114" width="296" height="18" rx="9" fill={NAV} />
        <text x="568" y="128" className="t-num">80%</text>
        <text x="130" y="176">authorized targets only — never exploits a target</text>
      </>
    )
  } else if (id === 'attcklens') {
    art = (
      <>
        <rect x="34" y="64" width="82" height="72" rx="8" fill="#fffdf8" stroke={LINE} />
        <path d="M48 84h54M48 98h54M48 112h34" stroke="#cbc4b3" strokeWidth="4" strokeLinecap="round" />
        <text x="75" y="164" textAnchor="middle">same spec</text>
        {[0, 1, 2, 3].map((i) => {
          const y = 26 + i * 40
          return (
            <g key={i}>
              <path d={`M116 100 C150 100 160 ${y + 15} 194 ${y + 15}`} fill="none" stroke={LINE} strokeWidth="1.5" />
              <rect x="194" y={y} width="116" height="30" rx="7" fill="#fffdf8" stroke={LINE} />
              <circle cx="214" cy={y + 15} r="6" fill="none" stroke={NAV} strokeWidth="1.5" />
              <rect x="230" y={y + 12} width="62" height="5" rx="2.5" fill="#cbc4b3" />
            </g>
          )
        })}
        <path d="M310 100 C350 100 360 100 392 100" fill="none" stroke={LINE} strokeWidth="1.5" />
        <rect x="392" y="38" width="212" height="124" rx="10" fill="#fffdf8" stroke={LINE} />
        <text x="410" y="70" className="t-lbl">acceptance tests</text>
        <text x="410" y="96" className="t-lbl">prompt-injection challenges</text>
        <text x="410" y="122" className="t-lbl">rubric</text>
        <text x="410" y="148" className="t-lbl">raw outputs + report</text>
      </>
    )
  } else if (id === 'proofhouse') {
    const nodes = [['Describe', 96], ['Build', 248], ['Score', 400], ['Revise', 548]] as const
    art = (
      <>
        {nodes.map(([label, x], i) => (
          <g key={label}>
            {i < 3 && <path d={`M${x + 37} 86 h${nodes[i + 1][1] - x - 74}`} stroke={LINE} strokeWidth="2" markerEnd="url(#arr)" />}
            <circle cx={x} cy="86" r="29" fill="#fffdf8" stroke={i === 0 ? COP : LINE} strokeWidth="1.6" />
            <text x={x} y="90" textAnchor="middle" className="t-lbl" style={{ fontSize: 11.5 }}>{label}</text>
          </g>
        ))}
        <path d="M548 114 C548 166 96 166 96 114" fill="none" stroke={COP} strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#arrc)" />
        <text x="322" y="182" textAnchor="middle">keeps every version with its cost</text>
        <text x="24" y="26" className="t-lbl">local CLI · PyPI 0.10.x · paid calls stop at your spending limit</text>
        <defs>
          <marker id="arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill={LINE} /></marker>
          <marker id="arrc" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill={COP} /></marker>
        </defs>
      </>
    )
  }
  return (
    <svg className="thumb" viewBox="0 0 640 200" aria-hidden="true" focusable="false">
      <rect width="640" height="200" fill="#f7f2e6" />
      {art}
    </svg>
  )
}

function Projects() {
  return (
    <Sheet no="03" name="Projects" labelledBy="h-asm">
      <div className="wrap">
        <header className="sec-head rv">
          <h2 id="h-asm">Projects</h2>
          <p className="lede">Five security projects you can clone and run, plus engineering, reference, and client work.</p>
        </header>
        <ol className="proj-grid">
          {PARTS.map((x) => (
            <li key={x.p.id} className={`proj rv${x.start ? ' proj--start' : ''}`}>
              <div className="proj-fig"><Thumb id={x.p.id} /></div>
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

/* ---------- 04 labs: Detail A with a redrawn topology ---------- */

function Topology() {
  const box = (x: number, y: number, w: number, h: number, t: string, sub?: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="#fffdf8" stroke={INK} strokeWidth="1.4" />
      <text x={x + w / 2} y={sub ? y + h / 2 - 3 : y + h / 2 + 4} textAnchor="middle" className="t-lbl" style={{ fontSize: 12 }}>{t}</text>
      {sub ? <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" style={{ fontSize: 10.5 }}>{sub}</text> : null}
    </g>
  )
  return (
    <svg className="topo" viewBox="0 0 640 268" aria-hidden="true" focusable="false">
      <rect width="640" height="268" fill="#f7f2e6" />
      {/* static LAN group */}
      <rect x="16" y="16" width="176" height="236" rx="10" fill="none" stroke={MUT} strokeWidth="1" strokeDasharray="4 4" />
      <text x="28" y="36" style={{ fontSize: 11 }}>static LAN IPs</text>
      {box(32, 46, 140, 36, 'PC1_Marketing')}
      {box(32, 142, 140, 36, 'PC3_Marketing')}
      {box(32, 204, 140, 36, 'Printer')}
      {/* dropped ping → retest */}
      <path d="M26 90 C10 106 10 124 26 138" fill="none" stroke={COP} strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="12" cy="114" r="8" fill={COP} />
      <path d="M8.6 114l2.4 2.4 4-4.4" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* links into the switch */}
      <path d="M172 64 C210 64 214 122 252 130" fill="none" stroke={INK} strokeWidth="1.3" />
      <path d="M172 160 C212 160 214 142 252 140" fill="none" stroke={INK} strokeWidth="1.3" />
      <path d="M172 222 C216 222 226 160 262 152" fill="none" stroke={INK} strokeWidth="1.3" />
      {/* guest WLAN */}
      {box(256, 22, 158, 44, 'Guest WLAN', 'DHCP')}
      <path d="M335 66 V112" fill="none" stroke={INK} strokeWidth="1.3" />
      {/* switch */}
      <rect x="252" y="112" width="162" height="48" rx="8" fill={INK} stroke={INK} />
      <text x="333" y="132" textAnchor="middle" fill="#f7f1e3" style={{ fontFamily: 'var(--f-sans)', fontWeight: 600, fontSize: 12 }}>Access switch</text>
      <text x="333" y="148" textAnchor="middle" fill="#c9c1af" style={{ fontSize: 10.5 }}>VLANs 35 / 65 / 99</text>
      {/* ports + admin-down marker */}
      {[292, 314, 336, 358, 380].map((x, i) => (
        <rect key={x} x={x} y="166" width="14" height="7" rx="1.5" fill={i === 2 ? '#fffdf8' : '#efe8d8'} stroke={i === 2 ? COP : LINE} strokeWidth="1.1" />
      ))}
      <path d="M333 164 l10 11 M343 164 l-10 11" stroke={COP} strokeWidth="1.6" strokeLinecap="round" />
      <text x="333" y="198" textAnchor="middle" style={{ fontSize: 11 }}>admin-down ports</text>
      {/* ASA */}
      {box(486, 112, 124, 48, 'ASA', 'adjacency')}
      <path d="M414 136 H486" fill="none" stroke={INK} strokeWidth="1.3" />
    </svg>
  )
}

function Details() {
  const a = CASE_FILES[0]
  return (
    <Sheet no="04" name="Labs" labelledBy="h-det" tone="alt">
      <div className="wrap">
        <header className="sec-head rv">
          <h2 id="h-det">Detail A: case file {a.course}</h2>
          <p className="lede">One coursework lab, written up end to end: the problem, the method, the evidence, and the result.</p>
        </header>
        <article className="detail rv" id="detail-a" aria-labelledby="h-case">
          <header className="detail-h">
            <div>
              <p className="detail-meta">{a.course} · Coursework lab · Best for: {a.bestFor}</p>
              <h3 id="h-case">{a.name}</h3>
            </div>
          </header>
          <div className="detail-grid">
            <div className="dg-col">
              <section className="dg dg-prob"><h4>Problem</h4><p>{a.problem}</p></section>
              <section className="dg dg-meth"><h4>Method</h4><ol className="steps">{a.method.map((m) => <li key={m}>{m}</li>)}</ol></section>
            </div>
            <div className="dg-col">
              <figure className="dg dg-fig">
                <Topology />
                <figcaption>Lab topology, redrawn — first ping dropped, retest clean.</figcaption>
              </figure>
              <div className="dg-trio">
                <section className="dg dg-ev"><h4>Evidence</h4><ul className="files">{a.evidence.map((e) => {
                  const [f, ...d] = e.split(': ')
                  return <li key={e}>{d.length ? <><code>{f}</code>: {d.join(': ')}</> : e}</li>
                })}</ul></section>
                <section className="dg dg-res"><h4>Result</h4><p>{a.result}</p></section>
                <section className="dg dg-sig"><h4>Hire signal</h4><p className="sig">{a.hireSignal}</p></section>
              </div>
            </div>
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

/* ---------- 05 path ---------- */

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
        <header className="sec-head rv"><h2 id="h-path">{THROUGHLINE.title}</h2></header>
        <div className="path-grid">
          <div className="through rv">{THROUGHLINE.body.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="brief rv">{HIRE_BRIEF.slice(0, 2).map((h, i) => (
            <div key={h.label}>
              <dt><span className="sk-ic" aria-hidden="true"><BriefGlyph kind={i === 0 ? 'want' : 'bring'} /></span>{h.label}</dt>
              <dd>{h.text}</dd>
            </div>
          ))}</dl>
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