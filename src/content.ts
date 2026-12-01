/** BRIEF facts only. See ../content/BRIEF.md */

/*
 * Blueprint Schematic view (src/blueprint/): presentation-only labels that are NOT content claims.
 * Sheet names/numbers (Cover, General arrangement, Schematic, Exploded assembly, Details + labs,
 * Path + contact, Sheet 0N / 05), zone letters (1–6, A–D), "Title block",
 * "Revision block · career milestones", "Drawn by", "Explode view", "Open all parts",
 * "Detail callout", "Connects to (n)", "Scale 1:1 · not to be scaled", "Start here · public repo",
 * "Experience, to scale", "General notes · how I work", "Lab schedule", "Pinned",
 * "Skills → evidence → lanes", "Projects, exploded", "Coursework labs" (lane), and the merged lane
 * "Vulnerability management / assessment". All other copy on the page comes from this file.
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
  role: 'IT Support & Junior Security Analyst | Security Operations | IT Risk',
  available: 'Available for full-time roles',
  targets: [
    'IT Support / Service Desk',
    'Junior Security Analyst',
    'Security Operations',
    'Vulnerability Management',
    'Incident Response',
    'IT Risk / GRC',
  ],
} as const

/** Web3Forms: the access key is public by design; it only lets the form send to the inbox it was issued for. */
export const CONTACT_FORM = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '06d60e58-b6b0-4bf6-a234-c2ce1bdb6d3d',
} as const

export const THROUGHLINE = {
  title: 'Ramp Agent, then Crew Chief, Fleet Service Agent',
  body: [
    'I spent eight years at American Airlines (Mar 2015 to Nov 2023) in federally regulated aviation operations: Ramp Agent first (2015 to 2017), then Crew Chief, Fleet Service Agent for six years (2017 to 2023). It was an operations role, not a security role. The work ran on CBP-badged identity checks, access control, and documentation that had to hold up to inspection, where a sloppy write-up had real consequences.',
    'After that, while working logistics jobs, I finished a B.S. in Information Technologies, Cybersecurity concentration, at SNHU, Summa Cum Laude with a 3.96 GPA, and earned CompTIA Security+. I have published security projects you can clone: a log anomaly detector, a phishing classifier, a vulnerability tracker, a benchmark for MITRE ATT&CK mapping (ATT&CK is a public catalog of attacker techniques), and SniffOutPro, a local vulnerability-assessment app.',
    'Proofhouse is my main engineering side project. It shows I can design, test, and ship software. My coursework labs are labeled as labs. Where I only have classroom exposure to a tool, I say so rather than dress it up as experience.',
  ],
  seeking:
    'Looking for a full-time IT Support / Service Desk, Tier-1 SOC, or junior security analyst role, or a security operations, vulnerability management, or IT risk / GRC seat, in Charlotte or remote.',
} as const

export const HIRE_BRIEF = [
  {
    label: 'What I want',
    text: 'A Tier-1 SOC or junior security analyst seat (or VM / IT risk) where I triage alerts, document, and learn the stack from the inside.',
  },
  {
    label: 'What I bring',
    text: 'Eight years of regulated-ops habits, Security+, a 3.96 Summa finish, and public detection and VM projects you can clone and run.',
  },
  {
    label: 'What I won\'t claim',
    text: 'Enterprise SIEM tenure or production detection ownership I have not done yet.',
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

export type SkillBand = {
  tier: 'Hands-on lab' | 'Academic writing' | 'Exposure'
  items: { name: string; proof: string }[]
}

export const SKILL_BANDS: SkillBand[] = [
  {
    tier: 'Hands-on lab',
    items: [
      { name: 'Network troubleshooting', proof: 'Packet Tracer ping loss, retest, and a WLAN/DHCP/VLAN config scavenger' },
      { name: 'Windows GPO hardening', proof: 'Six settings applied in GNS3, each with its policy path and registry key' },
      { name: 'MySQL / SQL', proof: 'ERD to schema, synthetic load, analytical queries, and a Docker demo' },
    ],
  },
  {
    tier: 'Academic writing',
    items: [
      { name: 'Incident analysis (CIA / NIST)', proof: 'Payroll integrity brief arguing for least privilege and defense in depth' },
      { name: 'IAM / CIS Controls', proof: 'CIS 5/6/14 mapped to a HIPAA-aligned SLA for stakeholders' },
      { name: 'Threat modeling', proof: 'Comparative attacker models and a Bluetooth CVE case (academic)' },
      { name: 'Cloud BCDR planning', proof: 'Academic ops plan with RTO/RPO targets, DR drills, and vendor tiers' },
    ],
  },
  {
    tier: 'Exposure',
    items: [
      { name: 'SIEM (coursework)', proof: 'SIEM concepts and vocabulary from coursework, not production tenure' },
      { name: 'Python security tooling', proof: 'Log anomaly detector, phishing classifier, and Flask vuln tracker, all public' },
      { name: 'Vulnerability scanning', proof: 'Nmap-based authorized scans in SniffOutPro (my own machine or a built-in lab sample), not enterprise scanner tenure' },
    ],
  },
]

export const OPERATING = [
  {
    title: 'Retest before you close',
    source: 'CYB-210 Packet Tracer',
    body: 'The first ping dropped a packet. Instead of calling it a pass or a fail, I repeated the test, compared host pairs, and wrote up both the anomaly and the recovery. That is the same habit a junior analyst needs before closing a ticket.',
  },
  {
    title: 'Map intent to the real control',
    source: 'CYB-220 GPO lab',
    body: 'The lab gave me hardening outcomes with no click-paths. I used the Microsoft policy reference to find the User versus Machine locations and the registry keys behind each setting, then verified every change in the guest.',
  },
  {
    title: 'Name the broken property first',
    source: 'CYB-200 incident brief',
    body: 'On a payroll abuse scenario I argued that integrity was the CIA property under attack, then chose least privilege and defense in depth as the controls. Not a shopping list of tools.',
  },
  {
    title: 'Brief stakeholders without watering down controls',
    source: 'CYB-260 CIS / HIPAA',
    body: 'I tied CIS Controls 5, 6, and 14 to SLA language a business reader could sign, and added an ethics appendix that refused "anonymized is fine" as a shortcut.',
  },
] as const

export const EXPERIENCE = [
  {
    title: 'Ramp Agent, then Crew Chief, Fleet Service Agent',
    org: 'American Airlines',
    loc: 'Charlotte, NC',
    dates: 'Mar 2015–Nov 2023',
    detail:
      'Ramp Agent from Mar 2015 to 2017, then Crew Chief, Fleet Service Agent from 2017 to Nov 2023, leading a team of 3 to 9 agents and handling up to 5 flights per 8-hour shift (3.5 on average). Cleared by U.S. Customs and Border Protection to handle live inbound and outbound international flights. Caught security and dangerous-goods discrepancies on international flights. Worked under FAA, OSHA, IATA, and CBP requirements with recurrent incident-response and safety and security training: daily identity validation, access control, and documentation that had to hold up to inspection.',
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
      'High-tempo logistics with route prioritization, customer exceptions, and hard time windows, alongside finishing the degree and the security portfolio.',
    transfer: ['Prioritization under pressure', 'Customer-facing problem solving'],
  },
] as const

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
      'Desktop support and baseline hardening skill. Not a claim of managing GPMC across an enterprise fleet.',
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
      'A mid-sized manufacturer needed a defensive strategy for its Bluetooth headset system against MitM and malware risk. Academic case, not a client engagement.',
    method: [
      'Built comparative threat models (Sony, OPM, Target; banking MitM; Bluetooth CVE-2018-5383)',
      'Combined awareness training, VPN-encrypted paths (IPSec/SSL with an AES/RSA discussion), and EDR monitoring',
      'Mapped each impact to a CIA objective',
    ],
    evidence: ['case-study.md: architecture, threat tables, strategy', 'Explicit "not a pen test" banner'],
    result: 'A coherent defensive strategy with adversarial framing and honest scope limits.',
    hireSignal: 'Threat-modeling practice for analyst interviews, without pretending to a live exploit portfolio.',
  },
]

export const LABS = CASE_FILES.map((c) => ({
  course: c.course,
  name: c.name,
  line: c.problem,
  bestFor: c.bestFor,
}))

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
    line: 'A rule-based and statistical detector for brute force, port scans, off-hours file access, and privilege escalation. Writes severity-ranked JSON alerts you can hand to anything downstream. Clone it and run it.',
    href: 'https://github.com/KM-it-ops/security-log-anomaly-detection',
    favorite: true,
  },
  {
    id: 'phishing',
    name: 'Phishing email classifier',
    tag: 'Detection',
    line: 'Pulls URL, PII, and typosquat features out of email text, adds TF-IDF, and trains a Random Forest. The train/test split and cross-validation are in the repo, not just the headline number.',
    href: 'https://github.com/KM-it-ops/phishing-email-classifier',
  },
  {
    id: 'vulntrack',
    name: 'VulnTrack dashboard',
    tag: 'Vulnerability management',
    line: 'A Flask and SQLite tracker with severity KPIs, a status workflow, and a small REST API. The ticket pattern VM teams live in, at a size one person can read end to end.',
    href: 'https://github.com/KM-it-ops/Vulnerability-Management-Mini-Program',
  },
  {
    id: 'sniffoutpro',
    name: 'SniffOutPro',
    tag: 'Vulnerability assessment',
    line: 'Authorized vulnerability assessment on your own computer. A desktop app runs a local scan with no account: a built-in lab sample for a safe test, or Nmap against a target you are allowed to scan. It never exploits a target. Automated tests reach 70% branch coverage (measured). Work in progress: no signed installer or hosted service yet.',
    href: 'https://github.com/KM-it-ops/Sniffoutpro',
  },
  {
    id: 'attcklens',
    name: 'ATT&CKLens benchmark',
    tag: 'Detection / MITRE ATT&CK',
    line: 'A defensive benchmark that scores how well AI agents map evidence to MITRE ATT&CK techniques: citing evidence, saying "no clear mapping" when that is the honest answer, suggesting detections, and ignoring hidden instructions planted in the input (prompt injection). Agents are scored against one rubric, with raw outputs and a final report in the repo.',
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
    line: 'A local command-line tool I build in Python, published on PyPI (0.10.x). You describe what you want and pick any AI model, including models on your own machine. Proofhouse builds it (a prompt, a tool, a small site or app), runs it, has a model score it, revises it, and keeps every version with its cost. Paid calls are refused if they would go over your spending limit, and an offline demo runs with no API key. A local tool, not a hosted service. Model scores are advice, not proof, and I make no benchmark claims.',
    href: 'https://github.com/KM-it-ops/Proofhouse',
  },
  {
    id: 'agentforge',
    name: 'AgentForge',
    tag: 'Archived',
    line: 'Earlier project: one settings file for AI coding assistants that generates the matching config for several tools. Archived; its ideas moved into Proofhouse.',
    href: 'https://github.com/KM-it-ops/AgentForge',
  },
  {
    id: 'ir-playbooks',
    name: 'Incident response playbooks',
    tag: 'Incident response / docs',
    line: 'A playbook library mapped to ISO/IEC 27035 and NIST SP 800-61 (the standard incident-handling guides). Written reference material, not a record of incidents I handled.',
    href: 'https://github.com/KM-it-ops/incident-response-playbooks',
  },
  {
    id: 'cdp',
    name: 'Cyber defense playbook',
    tag: 'Threat intel / docs',
    line: 'A defense-in-depth reference covering CISA threat-intel sharing (AIS), YARA malware-matching rules, and MITRE ATT&CK mapping. Study and reference work.',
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
  'Every claim on this page maps to a course write-up, a credential, or a public repo. Hands-on work and classroom exposure are labeled differently.'
