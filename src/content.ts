/** BRIEF facts only. See ../content/BRIEF.md */

/*
 * Blueprint view (src/blueprint/): presentation-only labels that are NOT content claims.
 * Sheet names/numbers (Cover, Skills, Projects, Labs, Path, Sheet 0N / 05), zone letters
 * (1–6, A–D), "Title block", "Drawn by", "Scale 1:1 · not to be scaled", "Start here · public repo",
 * "Experience, to scale". All other copy on the page comes from this file.
 */

/** Public profile URLs. LinkedIn lives in one constant so a future slug change is a one-line edit. */
export const LINKS = {
  github: 'https://github.com/KM-it-ops',
  linkedin: 'https://www.linkedin.com/in/mahmoud-al-kurdi-it/',
  site: 'https://km-it-ops.github.io/',
  interactivePortfolio: 'https://km-security-portfolio.vercel.app',
} as const

export const PERSON = {
  name: 'Mahmoud Al Kurdi',
  city: 'Charlotte, NC',
  remote: true,
  contactUrl: 'https://km-it-ops.github.io/#contact',
  github: LINKS.github,
  linkedin: LINKS.linkedin,
  interactivePortfolio: LINKS.interactivePortfolio,
  role: 'Junior Security Analyst · IT Support / Service Desk',
  available: 'Available for full-time roles',
  /** The two hiring lanes this site is written for. Everything else is range, not a target. */
  targets: ['Junior Security Analyst (Tier-1 SOC)', 'IT Support / Service Desk'],
} as const

/** Web3Forms: the access key is public by design; it only lets the form send to the inbox it was issued for. */
export const CONTACT_FORM = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '06d60e58-b6b0-4bf6-a234-c2ce1bdb6d3d',
} as const

export const THROUGHLINE = {
  title: 'Eight years of regulated ops, then cybersecurity',
  body: [
    'Eight years at American Airlines (Mar 2015–Nov 2023) in federally regulated aviation operations: Ramp Agent, then Crew Chief, Fleet Service Agent. I was cleared by U.S. Customs and Border Protection to handle live international flights and worked to FAA, OSHA, IATA, and CBP requirements, where identity validation, access control, and inspection-ready documentation were the daily job.',
    'While working logistics jobs, I finished a B.S. in Information Technologies, Cybersecurity concentration, at SNHU — Summa Cum Laude, 3.96 GPA — earned CompTIA Security+, and built the public projects above. Proofhouse is my main engineering side project.',
  ],
  seeking:
    'Open to full-time junior security analyst (Tier-1 SOC) and IT support / service desk roles in Charlotte or remote. Open to contract-to-hire and shift work.',
} as const

export const HIRE_BRIEF = [
  {
    label: 'What I want',
    text: 'A Tier-1 SOC or junior security analyst seat, or an IT support / service desk role, where I triage alerts, document clearly, and learn the stack from the inside.',
  },
  {
    label: 'What I bring',
    text: 'Eight years of regulated-ops habits, Security+, a 3.96 Summa finish, and public detection and vulnerability projects you can clone and run.',
  },
  {
    label: 'How I work',
    text: 'Retest before escalating. Document the failure, not just the pass. Show limits — synthetic data, sample size, what I did not test.',
  },
] as const

export const CREDENTIALS = {
  secPlus: 'CompTIA Security+ ce (SY0-701)',
  secPlusDates: 'Issued Jan 7, 2025 · Valid through Jan 7, 2028',
  degree:
    'B.S. in Information Technologies, Cybersecurity concentration, Southern New Hampshire University',
  degreeDates: 'Completed Dec 2025 · Conferred Jan 1, 2026',
  honors: 'Summa Cum Laude · 3.96 GPA · Alpha Sigma Lambda (Sigma Psi)',
  gpa: '3.96',
  honorsShort: 'Summa Cum Laude',
  languages: 'English · Arabic (Native / Bilingual)',
} as const

export const EXPERIENCE = [
  {
    title: 'Ramp Agent, then Crew Chief, Fleet Service Agent',
    org: 'American Airlines',
    loc: 'Charlotte, NC',
    dates: 'Mar 2015–Nov 2023',
    detail:
      'Ramp Agent from Mar 2015 to 2017, then Crew Chief, Fleet Service Agent from 2017 to Nov 2023, leading a team of 3 to 9 agents. Cleared by U.S. Customs and Border Protection to handle live international flights. Caught security and dangerous-goods discrepancies, and documented identity checks, access control, and clearances to FAA, OSHA, IATA, and CBP inspection standards.',
    transfer: [
      'Ticket-quality documentation under inspection pressure',
      'Identity validation and access control habits',
      'Escalation with clear facts and a timed response',
    ],
  },
  {
    title: 'Rural Carrier Associate',
    org: 'USPS',
    loc: 'Kannapolis, NC',
    dates: 'Jun 2024–Jun 2025',
    detail: 'Learned 8 of the office\'s 15 routes (only one was required) and handled certified mail, priority packages, and sensitive materials on time-critical routes while finishing the degree.',
    transfer: ['Hard time windows', 'Exception handling'],
  },
  {
    title: 'Delivery Associate',
    org: 'Fossa Logistics LLC (Amazon DSP)',
    loc: 'Charlotte, NC',
    dates: 'Jun 2025–Aug 2026',
    detail:
      'High-tempo logistics with route prioritization, customer exceptions, and hard time windows while finishing the degree and the security portfolio. Informed tech support for 7 fellow drivers (electric-van reset by phone, cellular signal loss, battery drain).',
    transfer: ['Peer-level device troubleshooting', 'Prioritization under pressure', 'Customer-facing problem solving'],
  },
  {
    title: 'Delivery Associate',
    org: 'Shipping Happens Inc. (Amazon DSP)',
    loc: 'Charlotte, NC',
    dates: 'Nov 2026–Present',
    detail:
      'Current Amazon DSP delivery route: route priorities, customer exceptions, and hard time windows.',
    transfer: ['Prioritization under pressure', 'Customer-facing problem solving'],
  },
] as const

export type SkillBand = {
  tier: 'Project' | 'Hands-on lab' | 'Academic writing' | 'Exposure'
  blurb: string
  items: { name: string; proof: string; links?: { label: string; href: string }[] }[]
}

const REPO = {
  logdetect: 'https://github.com/KM-it-ops/security-log-anomaly-detection',
  phishing: 'https://github.com/KM-it-ops/phishing-email-classifier',
  vulntrack: 'https://github.com/KM-it-ops/Vulnerability-Management-Mini-Program',
  sniffoutpro: 'https://github.com/KM-it-ops/Sniffoutpro',
} as const

export const SKILL_BANDS: SkillBand[] = [
  {
    tier: 'Project',
    blurb: 'Built, tested, and public',
    items: [
      {
        name: 'Python security tooling',
        proof: 'Log anomaly detector (794 events → 10 alerts), phishing classifier (5-fold CV F1 0.997), Flask vulnerability tracker',
        links: [
          { label: 'Log anomaly detection', href: REPO.logdetect },
          { label: 'Phishing classifier', href: REPO.phishing },
          { label: 'VulnTrack', href: REPO.vulntrack },
        ],
      },
      {
        name: 'Vulnerability scanning',
        proof: 'Authorized Nmap scans in SniffOutPro, on my machine or a built-in lab sample',
        links: [{ label: 'SniffOutPro', href: REPO.sniffoutpro }],
      },
    ],
  },
  {
    tier: 'Hands-on lab',
    blurb: 'Configured and verified in a lab',
    items: [
      {
        name: 'Network troubleshooting',
        proof: 'Packet Tracer ping loss, retest, and a WLAN/DHCP/VLAN config scavenger',
        links: [{ label: 'CYB-210 case file', href: '#detail-a' }],
      },
      {
        name: 'Windows GPO hardening',
        proof: 'Six settings applied in GNS3, each with its policy path and registry key',
        links: [{ label: 'CYB-220 lab', href: '#lab-cyb-220' }],
      },
      {
        name: 'MySQL / SQL',
        proof: 'ERD to schema, synthetic load, analytical queries, and a Docker demo',
        links: [{ label: 'DAD-220 lab', href: '#lab-dad-220' }],
      },
    ],
  },
  {
    tier: 'Academic writing',
    blurb: 'Written analysis and briefs',
    items: [
      { name: 'Incident analysis (CIA / NIST)', proof: 'Payroll integrity brief arguing for least privilege and defense in depth' },
      {
        name: 'IAM / CIS Controls',
        proof: 'CIS 5/6/14 mapped to a HIPAA-aligned SLA for stakeholders',
        links: [{ label: 'CYB-260 lab', href: '#lab-cyb-260' }],
      },
      {
        name: 'Threat modeling',
        proof: 'Comparative attacker models and a Bluetooth CVE case',
        links: [{ label: 'CYB-250 lab', href: '#lab-cyb-250' }],
      },
      { name: 'Cloud BCDR planning', proof: 'Ops plan with RTO/RPO targets, DR drills, and vendor tiers' },
    ],
  },
]

export type CaseFile = {
  id: string
  course: string
  name: string
  bestFor: string
  problem: string
  method: string[]
  evidence: string[]
  result: string
  hireSignal: string
  featured?: boolean
}

export const CASE_FILES: CaseFile[] = [
  {
    id: 'cyb-210',
    course: 'CYB-210',
    name: 'Packet Tracer network lab + config scavenger',
    bestFor: 'Security analyst',
    featured: true,
    problem:
      'Validate marketing and advertising LAN reachability in Packet Tracer after the first ping from PC1_Marketing to PC3_Marketing dropped a packet, then inventory a live lab topology from the CLI.',
    method: [
      'Did not treat a single flaky ping as the final answer',
      'Retested and compared the required host pairs, including the printer and advertising checks',
      'Documented wireless DHCP, guest WLAN limits, static LAN IPs, admin-down ports, VLANs 35/65/99, and ASA adjacency',
    ],
    evidence: [
      'troubleshooting.md: failure and recovery',
      'scavenger-findings.md: addressing tables',
      'topology.md: mermaid lab map',
    ],
    result:
      'The retest succeeded with all packets received. The write-up shows the anomaly and the recovery, not just a clean pass.',
    hireSignal:
      'Retest, compare, and document before you escalate or close. Same muscle a junior analyst uses every shift.',
  },
  {
    id: 'cyb-220',
    course: 'CYB-220',
    name: 'Windows GPO hardening in GNS3',
    bestFor: 'Security analyst',
    problem:
      'Apply six endpoint restrictions on a GNS3 Windows guest from outcome descriptions alone, with no click-by-click instructions.',
    method: [
      'Mapped each outcome to its User or Machine policy path using the Microsoft policy reference',
      'Applied Control Panel hide, Task Manager disable, Recycle Bin icon removal, delete-notification off, HTTP printing off, and IE menu bar on',
      'Recorded the registry key behind each setting and verified the behavior in the guest',
    ],
    evidence: [
      'gpo-checklist.md: setting, path, registry key, observed effect',
      'All six hardenings documented',
    ],
    result:
      'A complete checklist showing that a hardening requirement can be turned into concrete GPO and registry controls.',
    hireSignal:
      'Desktop support and baseline hardening: turning a hardening requirement into a concrete GPO and registry control.',
  },
  {
    id: 'dad-220',
    course: 'DAD-220',
    name: 'MySQL QuantigrationUpdates',
    bestFor: 'Systems / data',
    problem:
      'Stand up the QuantigrationUpdates database from an ERD (Customers, Orders, RMA), load data cleanly, and write analytical SQL under lab constraints.',
    method: [
      'Wrote DDL from the ERD, with supporting Regions data',
      'Used LOAD DATA with explicit terminators (the portfolio ships a synthetic seed)',
      'Wrote geographic counts, RMA updates, and returns-style queries',
      'Added a Docker Compose MySQL 8 setup so the demo starts with one command',
    ],
    evidence: ['schema.md', 'sql/ run order', 'docker-compose.yml', 'MIT LICENSE'],
    result: 'A working schema and documented queries a reviewer can re-run locally.',
    hireSignal: 'Data model to DDL to load to analysis, the discipline support engineering and cloud-adjacent roles expect.',
  },
  {
    id: 'cyb-260',
    course: 'CYB-260',
    name: 'CIS Controls + HIPAA-aligned SLA brief',
    bestFor: 'IT risk / GRC',
    problem:
      'Fit-vantage needed confidence in its Helios Health Insurance SLA while a data-sharing partnership raised privacy and ethics questions.',
    method: [
      'Scoped CIS Controls 5, 6, and 14 to IAM, least privilege, MFA, time-bound elevation, and automated joiner/mover/leaver',
      'Proposed measurable phishing simulations and LMS-tracked awareness training',
      'Mapped CCPA, GDPR, and HIPAA fair information practices, and pushed for explicit opt-in and BAA-style safeguards',
    ],
    evidence: ['case-study.md: control, implementation, SLA table', 'Privacy and ethics appendix'],
    result: 'A board-ready academic brief that ties technical controls to SLA language without treating ethics as optional.',
    hireSignal: 'The identity, access, and compliance conversation you have in analyst and GRC interviews.',
  },
  {
    id: 'cyb-250',
    course: 'CYB-250',
    name: 'Bluetooth headset security strategy',
    bestFor: 'Threat modeling',
    problem:
      'A mid-sized manufacturer needed a defensive strategy for its Bluetooth headset system against MitM and malware risk.',
    method: [
      'Built comparative threat models (Sony, OPM, Target; banking MitM; Bluetooth CVE-2018-5383)',
      'Combined awareness training, VPN-encrypted paths (IPSec/SSL with an AES/RSA discussion), and EDR monitoring',
      'Mapped each impact to a CIA objective',
    ],
    evidence: ['case-study.md: architecture, threat tables, strategy'],
    result: 'A coherent defensive strategy with adversarial framing and honest scope limits.',
    hireSignal: 'Threat-modeling practice for analyst interviews.',
  },
]

export type FeaturedProject = {
  id: string
  name: string
  tag: string
  line: string
  href: string
  live?: string
  favorite?: boolean
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'logdetect',
    name: 'Log anomaly detection',
    tag: 'Security operations',
    line: 'Rule-based and statistical detector for brute force, port scans, off-hours file access, and privilege escalation: 794 committed synthetic events produce 10 severity-ranked JSON alerts, every planted scenario caught. Clone it and run it.',
    href: REPO.logdetect,
    favorite: true,
  },
  {
    id: 'phishing',
    name: 'Phishing email classifier',
    tag: 'Detection',
    line: 'Pulls URL, PII, and typosquat features out of email text, adds TF-IDF, and trains a Random Forest. The train/test split and cross-validation are in the repo.',
    href: REPO.phishing,
  },
  {
    id: 'vulntrack',
    name: 'VulnTrack dashboard',
    tag: 'Vulnerability management',
    line: 'A Flask and SQLite tracker with severity KPIs, a status workflow, and a small REST API. The ticket pattern VM teams live in, at a size one person can read end to end.',
    href: REPO.vulntrack,
  },
  {
    id: 'sniffoutpro',
    name: 'SniffOutPro',
    tag: 'Vulnerability assessment',
    line: 'Authorized vulnerability assessment on your own computer: a built-in lab sample, or Nmap against a target you are allowed to scan. Never exploits a target. Test suite + CI with scan-engine coverage floors (85% lines / 80% branches).',
    href: REPO.sniffoutpro,
  },
  {
    id: 'attcklens',
    name: 'ATT&CKLens benchmark',
    tag: 'Detection / MITRE ATT&CK',
    line: 'A reproducible benchmark of AI coding agents building the same defensive MITRE ATT&CK tool under identical specs: acceptance tests, prompt-injection challenges, a rubric, and published raw outputs plus a final report.',
    href: 'https://github.com/KM-it-ops/AgentForge-ATT-CKLens-Benchmark',
  },
]

export type SideProject = {
  id: string
  name: string
  tag: string
  line: string
  href: string
  live?: string
  openLabel?: string
}

export const SIDE_PROJECTS: SideProject[] = [
  {
    id: 'proofhouse',
    name: 'Proofhouse',
    tag: 'Engineering',
    line: 'A local CLI on PyPI (0.10.x): describe what you want, pick any AI model (local ones included), and Proofhouse builds it, scores it, revises it, and keeps every version with its cost. Paid calls stop at your spending limit; an offline demo needs no API key.',
    href: 'https://github.com/KM-it-ops/Proofhouse',
  },
  {
    id: 'ir-playbooks',
    name: 'Incident response playbooks',
    tag: 'Incident response / docs',
    line: 'A playbook library mapped to ISO/IEC 27035 and NIST SP 800-61, the two standard incident-handling guides.',
    href: 'https://github.com/KM-it-ops/incident-response-playbooks',
  },
  {
    id: 'cdp',
    name: 'Cyber defense playbook',
    tag: 'Threat intel / docs',
    line: 'A defense-in-depth reference covering CISA threat-intel sharing (AIS), YARA malware-matching rules, and MITRE ATT&CK mapping.',
    href: 'https://github.com/KM-it-ops/cyber-defense-playbook',
  },
  {
    id: 'ofg',
    name: 'OFG Dairy Site',
    tag: 'Client delivery',
    line: 'A small client-facing site for a dairy business.',
    href: 'https://ofg-sites.vercel.app/',
    live: 'https://ofg-sites.vercel.app/',
    openLabel: 'Open site →',
  },
]

export const RESUME_PDF = '/resume.html'
export const RESUME_LABEL = 'Resume'
export const ETHOS =
  'Every claim here maps to a public repo, a course write-up, or a credential. Skills are grouped by how I actually used them.'
