# GRC & Internal Control Workpaper Portfolio

**Author:** Felipe Martins Gama  
**Focus:** Governance, Risk & Compliance (GRC) | Internal Control Systems (*IKS*) | Internal Audit & Forensic Readiness  
**Live Workpaper (GitHub Pages):** `https://<username>.github.io/grc-portfolio/`

---

## Purpose

This repository hosts a static, interactive GRC audit workpaper and Internal Control System (*Internes Kontrollsystem / IKS*) control panel prepared for compliance, internal control, risk management, and forensic consulting roles in Germany and the European Union.

Rather than summarizing governance concepts in abstract terms, the portfolio demonstrates how a structured risk and control environment is designed, tested, documented, and remediated in practice.

---

## Scope & Compliance Disclosure

Transparency and audit integrity govern every document in this repository:

- **Illustrative Mittelstand Case:** The primary workpaper models **KlimaWerk Süd GmbH** — a fictional Baden-Württemberg industrial B2B HVAC (*climate-control-as-a-service*) enterprise (~€85M annual revenue, 420 FTE) with a captive equipment-financing subsidiary (**KlimaWerk Finance GmbH**), evaluated 14 months after acquisition by a mid-market Private Equity fund.
- **Zero Confidential Data:** No proprietary employer records, client data, or confidential audit outputs are reproduced here. The methodology reflects operational patterns from hands-on GRC, post-acquisition Investor Relations, and Private Equity work.
- **Regulatory Honesty:** Hands-on execution background spans international standards (ISO 31000/31010, ISO 37001/37002/37301, ISO 27001, ISO 9001, ISO 14001/45001, BPMN 2.0, SOX-aligned internal controls, LGPD/GDPR, and GRI/SASB). German and EU statutory frameworks (*MaRisk*, *FISG*, *HinSchG*, *LkSG*, *CSRD*, *NIS2*, *DORA*, *EU AI Act*, *GwG / EU AMLR*, *PSD3*) are mapped conceptually to illustrate structural alignment and transferability, without claiming prior BaFin-regulated sign-off authority.

---

## Workpaper Structure & Methodology

The interactive interface (`index.html`) is organized as an institutional European audit workpaper with six core components:

1. **Entity & Three-Lines-of-Defense Snapshot**  
   Baseline profile for KlimaWerk Süd GmbH and KlimaWerk Finance GmbH, key financial and operational parameters, and ownership across 1LoD, 2LoD, and 3LoD (*Drei-Linien-Modell*).

2. **9-Pillar GRC Architecture**  
   Coverage across Governance, Enterprise Risk Management, Compliance & Whistleblowing/Investigations, ESG & Third-Party Risk, Process Architecture & IKS, Strategic Execution, AI Governance & Automation, Information Security & Privacy, and Internal Audit Readiness.

3. **5x5 Inherent vs. Residual Risk Heatmap**  
   Interactive Likelihood (1–5) by Impact (1–5) matrix toggling between inherent exposure and post-control residual risk. Clicking any cell filters the underlying Risk & Control Matrix.

4. **IKS Risk & Control Matrix (RCM) & *Wirksamkeitsprüfung* Inspector**  
   Twelve operational controls tested against realistic audit conditions — intentionally including a mix of **Effective**, **Deficiency Found**, and **Remediation In Progress** outcomes. Selecting any control opens its full audit workpaper sheet:
   - Risk statement and control activity
   - Test method, sample size, review period, and evidence examined
   - Audit finding and 90-day remediation plan (action, owner, due date)
   - First-person practitioner commentary

5. **Operational Workpaper Annexes (`WP-KWS-2026-ANX`)**  
   Four specialized governance and audit schedules cross-referenced directly to the RCM control set:
   - **Annex A · Forensic Inquiry (`INV-2026-04`):** *HinSchG* whistleblowing intake and Procure-to-Pay (*P2P*) data analytics across 11,420 subcontractor invoices (split-invoicing below approval thresholds, shared IBAN and *Handelsregister* UBO tracing, quantified exposure, and IKS remediation).
   - **Annex B · Outsourcing & Supply Chain Register (*MaRisk AT 9* & *LkSG*):** Tiered third-party register classifying material vs. non-material ICT and financial outsourcings (*Wesentliche Auslagerung*, DORA/AT 9, sub-outsourcing, and exit-strategy status) alongside *LkSG* Tier-1 and Tier-2 industrial supplier due diligence.
   - **Annex C · EU AI Act System Inventory:** Governance ledger of internal AI and algorithmic tools classified under the *EU AI Act* (including Annex III high-risk B2B credit scoring, operational tools under Art. 50 / minimal risk, and a gate-blocked HR screening tool), documenting GDPR Art. 22 safeguards and human-in-the-loop oversight.
   - **Annex D · *Organisationshandbuch (OHB)* Workflows & 100-Day Post-Merger Tracker:** BPMN-aligned swimlane control gates for Captive Lease New-Product & Credit Origination (*MaRisk AT 8.1* / *Vier-Augen-Prinzip*) and P2P Subcontractor Onboarding (*3-Way Match* + IBAN/LkSG gate), paired with a 6-workstream post-acquisition red/yellow-flag remediation tracker.

6. **DE/EU Terminology Bridge & Verified Track Record**  
   Cross-reference linking international GRC/IKS practice to German statutory and auditing terminology (*Organisationshandbuch*, *Internes Kontrollsystem*, *Auslagerungsmanagement*, *Hinweisgebersystem*, *Prüfungsnachweise*), alongside the author's chronological career and academic record.

The interface includes dedicated `@media print` rules so the workpaper can be exported cleanly to PDF for offline review.

---

## Repository Contents

```text
.
├── .nojekyll                   # Serves static assets directly on GitHub Pages without Jekyll
├── index.html                  # Workpaper layout, dossier header, annexes, and print structure
├── styles.css                  # Archival paper aesthetic, hairline tables, and print CSS
├── app.js                      # Interactive heatmap, RCM inspector, and annex tabs/filters
├── data/
│   ├── klimawerk-data.js       # Core KlimaWerk Süd GmbH profile, 9 pillars, and 12-control RCM
│   └── klimawerk-deepdives.js  # Section 04 annexes (Forensic, AT 9/LkSG, EU AI Act, OHB/M&A)
└── README.md                   # Repository overview and methodology notes
```

### Technical Notes
- **Zero Build Dependencies:** Built with semantic HTML, CSS, and vanilla JavaScript. No bundler, server-side runtime, or third-party framework is required.
- **Local Preview:** Serve the folder with any static HTTP server (for example, `python -m http.server 8000`) and open `http://localhost:8000/`.

---

## Author Profile

**Felipe Martins Gama** — Senior GRC Analyst & Economist  
- **Work Authorization:** Dual Portuguese–Brazilian citizen (EU Passport). Unrestricted right to work in Germany and across the EU; no visa or *Arbeitserlaubnis* required. Available for relocation starting Jan/Feb 2027.
- **Languages:** English (C1 / Business Fluent), Portuguese (Native), Spanish (B1), German (A2, active daily study).
- **Professional Track Record:**
  - **Senior GRC Analyst**, *Industrial Cooling-as-a-Service (CaaS) Company (PE Portfolio)* — `Jul 2024 – Dec 2026`  
    Technical lead structuring 9 GRC pillars across governance, enterprise risk, compliance & whistleblowing, ESG/TPRM, BPMN/IKS controls, AI governance, information security/privacy, and internal audit initiation.
  - **Senior IR Analyst (Post-Acquisition Transition)**, *Industrial Cooling-as-a-Service (CaaS) Company (PE Portfolio)* — `Nov 2023 – Jul 2024`  
    Executed the 100-day post-acquisition plan, administrative regularization, liability remediation, red/yellow-flag tracking, and board reporting.
  - **Private Equity Analyst**, *Mid-Market Search Fund / Private Equity* — `Feb 2022 – Nov 2023`  
    Buy-side M&A execution, financial modeling and valuation, multidisciplinary due diligence (legal, accounting, technical), and international bank KYC compliance.
- **Education:**
  - **Postgraduate Certificate (MBA, ongoing)** in Compliance & ESG — USP / ESALQ *(Expected: Aug 2027)*
  - **B.Sc. in Economics** — IBMEC *(Completed: Jul 2023)*

**Contact:** [felipemargama@gmail.com](mailto:felipemargama@gmail.com) | [LinkedIn](https://www.linkedin.com/in/felipemgama/)
