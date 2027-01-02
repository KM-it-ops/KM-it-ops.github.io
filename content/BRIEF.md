# Portfolio BRIEF

Source of truth for every string in `src/content.ts` and the profile README. Facts only. If a claim is not on this page, it does not go on the site.

Two standing rules:

- No enterprise SIEM, SAST, or DAST tenure. Lab work is called lab work and linked to the repo; coursework is called coursework.
- Do not link the AgentForge Pages demo (`…/AgentForge/docs/demo/` returns 404).

## Person

- Name: Mahmoud Al Kurdi
- City: Charlotte, NC (remote welcome)
- Contact: https://km-it-ops.github.io/#contact (Web3Forms form)
- GitHub: https://github.com/KM-it-ops
- LinkedIn: https://www.linkedin.com/in/mahmoud-al-kurdi-it/
- Interactive Portfolio: https://km-security-portfolio.vercel.app (linked once on the Projects sheet as "clickable demos")
- Headline: Junior Security Analyst · IT Support / Service Desk
- Available: Available for full-time roles
- Targets (two lanes only): Junior Security Analyst (Tier-1 SOC), IT Support / Service Desk
- Seeking line: "Open to full-time junior security analyst (Tier-1 SOC) and IT support / service desk roles in Charlotte or remote. Open to contract-to-hire and shift work."

## Hire brief (Path sheet + cover note)

- **What I want:** A Tier-1 SOC or junior security analyst seat, or an IT support / service desk role, where I triage alerts, document clearly, and learn the stack from the inside.
- **What I bring:** Eight years of regulated-ops habits, Security+, a 3.96 Summa finish, and public detection and vulnerability projects you can clone and run.
- **How I work** (the single note on the cover — this replaced the earlier "What I won't claim" label in the 30 Dec 2026 overhaul): Retest before escalating. Document the failure, not just the pass. Show limits — synthetic data, sample size, what I did not test.

## Credentials

- CompTIA Security+ ce (SY0-701). Issued Jan 7, 2025, valid through Jan 7, 2028.
- B.S. in Information Technologies, Cybersecurity concentration, Southern New Hampshire University.
- Completed Dec 2025. Conferred Jan 1, 2026.
- Summa Cum Laude, 3.96 GPA, Alpha Sigma Lambda (Sigma Psi).
- Languages: English · Arabic (Native / Bilingual).

## Experience

Transferable habits only. Nothing here is security analyst tenure and the site does not describe it that way.

1. **American Airlines**, Charlotte, NC — Ramp Agent (Mar 2015–2017), then Crew Chief, Fleet Service Agent (2017–Nov 2023), Mar 2015–Nov 2023.
   Ramp Agent Mar 2015–2017, then Crew Chief, Fleet Service Agent 2017–Nov 2023, leading a team of 3 to 9 agents. Cleared by U.S. Customs and Border Protection to handle live international flights. Caught security and dangerous-goods discrepancies; documented identity checks, access control, and clearances to FAA, OSHA, IATA, and CBP inspection standards.
2. **USPS**, Kannapolis, NC — Rural Carrier Associate, Jun 2024–Jun 2025.
   Learned 8 of the office's 15 routes (only one was required) and handled certified mail, priority packages, and sensitive materials on time-critical routes while finishing the degree.
3. **Fossa Logistics LLC (Amazon DSP)**, Charlotte, NC — Delivery Associate, Jun 2025–Aug 2026.
   High-tempo logistics with route prioritization, customer exceptions, and hard time windows while finishing the degree and the security portfolio. Informed tech support for 7 fellow drivers (electric-van reset by phone, cellular signal loss, battery drain).
4. **Shipping Happens Inc. (Amazon DSP)**, Charlotte, NC — Delivery Associate, Nov 2026–Present.
   Current Amazon DSP delivery route: route priorities, customer exceptions, and hard time windows.

## Featured projects

The Projects sheet shows six cards in this order (favourite first), then one compact "Also public" line.

1. **Log anomaly detection** (favourite · Start here). https://github.com/KM-it-ops/security-log-anomaly-detection
   Rule-based and statistical detector for brute force, port scans, off-hours file access, and privilege escalation: 794 committed synthetic events produce 10 severity-ranked JSON alerts, every planted scenario caught. Clone it and run it.
2. **Phishing email classifier**. https://github.com/KM-it-ops/phishing-email-classifier
   Pulls URL, PII, and typosquat features out of email text, adds TF-IDF, and trains a Random Forest. The train/test split and cross-validation are in the repo. (5-fold CV F1 0.997 on the synthetic dataset.)
3. **VulnTrack dashboard**. https://github.com/KM-it-ops/Vulnerability-Management-Mini-Program
   Flask and SQLite tracker with severity KPIs, a status workflow, and a small REST API — the ticket pattern VM teams live in, at a size one person can read end to end.
4. **SniffOutPro**. https://github.com/KM-it-ops/Sniffoutpro
   Authorized vulnerability assessment on your own computer: a built-in lab sample, or Nmap against a target you are allowed to scan. Never exploits a target. Test suite + CI with scan-engine coverage floors (85% lines / 80% branches). *(Retires the earlier "70% branch coverage" figure.)*
5. **ATT&CKLens benchmark**. https://github.com/KM-it-ops/AgentForge-ATT-CKLens-Benchmark
   A reproducible benchmark of AI coding agents building the same defensive MITRE ATT&CK tool under identical specs: acceptance tests, prompt-injection challenges, a rubric, and published raw outputs plus a final report.
6. **Proofhouse** (engineering, not the analyst headline). https://github.com/KM-it-ops/Proofhouse
   A local CLI on PyPI (0.10.x): describe what you want, pick any AI model (local ones included), and Proofhouse builds it, scores it, revises it, and keeps every version with its cost. Paid calls stop at your spending limit; an offline demo needs no API key. Not a hosted product, no benchmark claims, and not a stand-in for operations experience.

**Also public** (one line under the cards): Incident response playbooks (mapped to ISO/IEC 27035 and NIST SP 800-61) · Cyber defense playbook (CISA threat-intel sharing AIS, YARA rules, MITRE ATT&CK mapping) · OFG Dairy Site (small client site, live).

## Skills bands

"Every claim here maps to a public repo, a course write-up, or a credential. Skills are grouped by how I actually used them." Three tiers (the Exposure band and its coursework-only SIEM line were retired in the 30 Dec 2026 overhaul).

**Project — Built, tested, and public**

- Python security tooling — Log anomaly detector (794 events → 10 alerts), phishing classifier (5-fold CV F1 0.997), Flask vulnerability tracker. Links: log detector, phishing classifier, VulnTrack.
- Vulnerability scanning — Authorized Nmap scans in SniffOutPro, on my machine or a built-in lab sample. Link: SniffOutPro.

**Hands-on lab — Configured and verified in a lab**

- Network troubleshooting — Packet Tracer ping loss, retest, and a WLAN/DHCP/VLAN config scavenger. Link: CYB-210 case file.
- Windows GPO hardening — Six settings applied in GNS3, each with its policy path and registry key. Link: CYB-220 lab.
- MySQL / SQL — ERD to schema, synthetic load, analytical queries, and a Docker demo. Link: DAD-220 lab.

**Academic writing — Written analysis and briefs**

- Incident analysis (CIA / NIST) — Payroll integrity brief arguing for least privilege and defense in depth.
- IAM / CIS Controls — CIS 5/6/14 mapped to a HIPAA-aligned SLA for stakeholders. Link: CYB-260 lab.
- Threat modeling — Comparative attacker models and a Bluetooth CVE case. Link: CYB-250 lab.
- Cloud BCDR planning — Ops plan with RTO/RPO targets, DR drills, and vendor tiers.

## Coursework labs

Hands-on proof from the degree. Each one is labeled as a lab on the site; Detail A (CYB-210) is written up end to end.

1. **Packet Tracer network lab + config scavenger (CYB-210)** — Best for: Security analyst. Validate marketing/advertising LAN reachability after a dropped first ping, retest the host pairs, then inventory a live topology from the CLI: wireless DHCP, guest WLAN limits, static LAN IPs, admin-down ports, VLANs 35/65/99, ASA adjacency. Evidence: `troubleshooting.md`, `scavenger-findings.md`, `topology.md`.
2. **Windows GPO hardening in GNS3 (CYB-220)** — Best for: Security analyst. Six endpoint restrictions from outcome descriptions alone (Control Panel hide, Task Manager disable, Recycle Bin icon removal, delete-notification off, HTTP printing off, IE menu bar on), each with its policy path, registry key and verified effect. Evidence: `gpo-checklist.md`.
3. **MySQL QuantigrationUpdates (DAD-220)** — Best for: Systems / data. ERD (Customers, Orders, RMA) to DDL to LOAD DATA (synthetic seed shipped) to analytical SQL (geographic counts, RMA updates, returns-style queries), plus a Docker Compose MySQL 8 demo. Evidence: `schema.md`, `sql/` run order, `docker-compose.yml`, MIT LICENSE.
4. **CIS Controls + HIPAA-aligned SLA brief (CYB-260)** — Best for: IT risk / GRC. CIS Controls 5, 6 and 14 scoped to IAM, least privilege, MFA, time-bound elevation and joiner/mover/leaver; measurable phishing simulations and LMS-tracked awareness training; CCPA/GDPR/HIPAA fair information practices with opt-in and BAA-style safeguards. Evidence: `case-study.md` + privacy and ethics appendix. Academic.
5. **Bluetooth headset security strategy (CYB-250)** — Best for: Threat modeling. Comparative threat models (Sony, OPM, Target; banking MitM; Bluetooth CVE-2018-5383), defense combining awareness training, VPN-encrypted paths (IPSec/SSL, AES/RSA) and EDR monitoring, mapped to CIA objectives. Evidence: `case-study.md`. Academic threat models, not a pen test.

## Side projects

1. **AgentForge (archived).** https://github.com/KM-it-ops/AgentForge
   Config framework for agentic coding assistants. Archived; its ideas moved into Proofhouse. Not listed on the site.
2. **OFG Dairy Site.** https://ofg-sites.vercel.app/
   Small client-facing site for a dairy business (also on the "Also public" line).

## Ethos

Every claim maps to a course write-up, a credential, or a public repo. Skills are grouped by how they were used: Project (built, tested, public), Hands-on lab, Academic writing. New graduate voice, first person, no padding. Regulated-ops habits are described as habits, never as enterprise SIEM tenure. When the Splunk/Wazuh home lab is published, add a Home lab band that links the investigations.

## Resume

`/resume.html` (browser-readable, print-friendly, Dossier styling). Two tailored PDFs: `/Mahmoud_Al_Kurdi_Resume.pdf` (SOC Analyst, 2 pages) and `/Mahmoud_Al_Kurdi_Resume_IT_Support.pdf` (IT Support / Service Desk, 1 page). No public inbox anywhere on the site (web pages): the browser resume links to the portfolio form instead of an email address; the Word-exported PDFs are outside the repo.

---

Last synced with `src/content.ts`: Jan 2, 2027.