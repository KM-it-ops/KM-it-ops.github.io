<!-- Banner: MAK blueprint profile header (text outlined; name and role repeated as real text below) -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/KM-it-ops/KM-it-ops/main/assets/profile-banner.svg">
  <img src="https://raw.githubusercontent.com/KM-it-ops/KM-it-ops/main/assets/profile-banner.svg" alt="Mahmoud Al Kurdi: Junior Security Analyst | Security Operations | IT Risk. km-it-ops.github.io" width="100%">
</picture>

<h1 align="left">Mahmoud Al Kurdi</h1>

<p align="left"><strong>Junior Security Analyst | Security Operations | IT Risk</strong></p>

<p align="left">
  <a href="https://km-it-ops.github.io/"><img src="https://img.shields.io/badge/Portfolio-live-7CC4F5?style=flat-square&logo=github&labelColor=071B33" alt="Portfolio"></a>
  <a href="https://km-it-ops.github.io/resume.html"><img src="https://img.shields.io/badge/Resume-HTML-FFC56B?style=flat-square&labelColor=071B33" alt="Resume"></a>
  <img src="https://img.shields.io/badge/CompTIA-Security%2B%20ce-7CC4F5?style=flat-square&labelColor=071B33" alt="Security+ ce">
  <img src="https://img.shields.io/badge/SNHU-Summa%203.96%20GPA-7CC4F5?style=flat-square&labelColor=071B33" alt="SNHU Summa Cum Laude">
  <img src="https://img.shields.io/badge/Charlotte%2C%20NC%20%2F%20Remote-7CC4F5?style=flat-square&labelColor=071B33" alt="Location">
  <img src="https://img.shields.io/badge/status-open%20to%20work-FFC56B?style=flat-square&labelColor=071B33" alt="Open to work">
</p>

I'm Mahmoud Al Kurdi, a new security graduate in Charlotte, NC, looking for a full-time Tier-1 SOC (security operations center) or junior security analyst role, or a security operations, incident response, or vulnerability management seat. Remote works fine. I know SIEM tools from coursework, not from a production SOC.

Before this I spent eight years at American Airlines (Mar 2015 to Nov 2023) in federally regulated aviation operations: Ramp Agent first (2015 to 2017), then Crew Chief, Fleet Service Agent for six years (2017 to 2023). It was an operations role, not a security role. The work ran on CBP-badged identity checks, access control, and documentation that had to hold up to inspection. After that, while working logistics jobs, I finished a B.S. in Information Technologies, Cybersecurity concentration, at SNHU, Summa Cum Laude with a 3.96 GPA, and earned CompTIA Security+ ce.

The repos below are the part you can actually check. Clone them, run them, read the code.

## Projects

| Project | What it is | Repo |
| --- | --- | --- |
| **Log anomaly detection** | A rule-based and statistical detector for brute force, port scans, off-hours file access, and privilege escalation. Writes severity-ranked JSON alerts you can feed into anything downstream. | [security-log-anomaly-detection](https://github.com/KM-it-ops/security-log-anomaly-detection) |
| **Phishing email classifier** | Pulls URL, PII, and typosquat features out of email text, adds TF-IDF, and trains a Random Forest. Train/test split and cross-validation are in the repo, not just the headline number. | [phishing-email-classifier](https://github.com/KM-it-ops/phishing-email-classifier) |
| **VulnTrack** | A Flask and SQLite vulnerability tracker with severity KPIs, a status workflow, and a small REST API. It's the ticket pattern VM teams live in, at a size one person can read end to end. | [Vulnerability-Management-Mini-Program](https://github.com/KM-it-ops/Vulnerability-Management-Mini-Program) |
| **SniffOutPro** | Authorized vulnerability assessment on your own computer. A desktop app runs a local scan with no account: a built-in lab sample for a safe test, or Nmap against a target you are allowed to scan. It never exploits a target. Automated tests reach 70% branch coverage (measured). Work in progress. | [Sniffoutpro](https://github.com/KM-it-ops/Sniffoutpro) |
| **ATT&CKLens benchmark** | Scores how well AI agents map evidence to MITRE ATT&CK (a public catalog of attacker techniques): citing evidence, saying "no clear mapping" when that's honest, suggesting detections, and ignoring hidden instructions planted in the input. Agents are scored on one rubric, with a final report. | [AgentForge-ATT-CKLens-Benchmark](https://github.com/KM-it-ops/AgentForge-ATT-CKLens-Benchmark) |
| **Incident response playbooks** | Playbook library mapped to ISO/IEC 27035 and NIST SP 800-61. Reference material, not a record of incidents I handled. Companion: [cyber-defense-playbook](https://github.com/KM-it-ops/cyber-defense-playbook). | [incident-response-playbooks](https://github.com/KM-it-ops/incident-response-playbooks) |
| **Proofhouse** | My main engineering side project: a local Python command-line tool on [PyPI](https://pypi.org/project/proofhouse/) (0.10.x). You describe what you want and pick any AI model, including ones on your own machine. It builds it, runs it, has a model score it, revises it, and keeps every version with its cost. Paid calls are refused if they'd go over your spending limit; an offline demo needs no API key. Not a hosted service, no benchmark claims. | [Proofhouse](https://github.com/KM-it-ops/Proofhouse) |
| **AgentForge** *(archived)* | Earlier project: one settings file for AI coding assistants that generates the config for several tools. Archived; its ideas moved into Proofhouse. | [AgentForge](https://github.com/KM-it-ops/AgentForge) |

## A few things worth knowing

- The security repos are the headline. Proofhouse shows I can design, test, and ship software, but I'm applying as an analyst.
- Where I only have classroom exposure to something (SIEM platforms, for example), I say so. The coursework labs on my portfolio are labeled as labs.
- Eight years of regulated operations taught me to document under inspection, verify identity before granting access, and escalate with facts and a timestamp. Those habits transfer directly to a SOC queue.

## Connect

- **Portfolio:** [km-it-ops.github.io](https://km-it-ops.github.io/)
- **Interactive Portfolio:** [km-security-portfolio.vercel.app](https://km-security-portfolio.vercel.app)
- **Resume:** [km-it-ops.github.io/resume.html](https://km-it-ops.github.io/resume.html) · [PDF](https://km-it-ops.github.io/Mahmoud_Al_Kurdi_Resume.pdf)
- **LinkedIn:** [mahmoud-al-kurdi-it](https://www.linkedin.com/in/mahmoud-al-kurdi-it/)
- **Contact:** [contact form](https://km-it-ops.github.io/#contact)
