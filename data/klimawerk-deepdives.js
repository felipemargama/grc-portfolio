/*
 * KlimaWerk Sued GmbH — Operational Workpaper Annexes & Executive Readiness Briefs
 * Author: Felipe Martins Gama
 * Notice: Illustrative Mittelstand audit annexes (Forensic Case INV-2026-04, MaRisk AT 9 / LkSG
 *         Register, EU AI Act Inventory, OHB Workflows & 100-Day M&A Tracker) plus public-safe
 *         Executive Regulatory Readiness Memos. Contains zero confidential employer or personal data.
 */

window.GRC_DEEPDIVES = {
  forensicCase: {
    caseId: "INV-2026-04",
    title: "Regional Depot Subcontractor Split-Invoicing & Former Employee IBAN Match",
    triggerChannel: "Encrypted Whistleblowing Portal (Hinweisgebersystem — Anonymous Report #WB-2026-04)",
    statutoryBasis: "HinSchG §§ 16–18 · IDW PS 980 · GDPR Art. 6(1)(f) / § 26 BDSG · ISO 37002",
    periodExamined: "01 Oct 2025 – 30 Sep 2026 (12-month P2P ledger & 24-month HR payroll lookback)",
    populationAnalysed: "11,420 AP invoices (EUR 46.8M consolidated vendor spend across 5 service depots)",
    quantifiedExposure: "EUR 471,120 across 41 anomalous invoices (EUR 111,420 undisclosed related-party billing; EUR 341,300 dual-approval bypass; EUR 18,400 duplicate retainers recovered)",
    status: "Substantiated — Civil Recovery & IKS Control Remediation Active",
    executiveSummary: "An anonymous field-service report alleged that emergency chiller repair call-outs at Depot South-2 were repeatedly awarded without competitive quotes to a newly incorporated contractor. Within 48 hours of intake, 2LoD Compliance logged statutory receipt under HinSchG § 17, executed a GDPR/BDSG data-preservation protocol, and ran full-population Computer-Assisted Audit Techniques (CAATs) across all 11,420 accounts-payable invoices. Testing confirmed 23 split invoices priced just below the EUR 5,000 depot single-signature threshold paid to an entity sharing an IBAN with a former regional dispatcher, while broader ledger clustering exposed 14 ducting subcontractor invoices bypassing the EUR 25,000 Vier-Augen CapEx gate (IKS-FOR-01) and 4 duplicate post-merger retainers.",
    timeline: [
      {
        day: "Day 01",
        phase: "Intake & Triage",
        action: "Anonymous tip received via ISO 27001 whistleblowing portal citing unbid night-shift subcontractor awards at Depot South-2; conflict check cleared and statutory receipt acknowledgement issued within 48 hours (HinSchG § 17(1)).",
        artifact: "Case Intake File WB-2026-04 & Restricted Access Log"
      },
      {
        day: "Day 04",
        phase: "Scoping & Evidence Freeze",
        action: "Compliance and Legal signed a proportionality scoping memo under GDPR Art. 6(1)(f) and § 26 BDSG; read-only forensic extract taken of ERP AP tables (11,420 invoices), vendor master changelog, and dispatch work orders.",
        artifact: "Data Protection Scoping Memo & SHA-256 Extract Hash"
      },
      {
        day: "Day 11",
        phase: "Master Data & UBO Trace",
        action: "Hashed IBAN and address cross-matching against 24-month HR active/leaver payroll flagged an exact IBAN match between contractor NeckarLuft Montage UG (founded Jan 2026) and a former regional dispatcher exited in Dec 2025; Handelsregister filings showed a family relative as sole managing director.",
        artifact: "Handelsregister Chronological Extract & IBAN Match Workpaper"
      },
      {
        day: "Day 19",
        phase: "Full-Population CAATs",
        action: "Statistical threshold-clustering across EUR 46.8M annual spend isolated 23 NeckarLuft invoices between EUR 4,650 and EUR 4,980 (under the EUR 5,000 single-signature call-out cap) plus 14 regional ducting invoices clustered between EUR 23,800 and EUR 24,950 under the EUR 25,000 dual-approval limit.",
        artifact: "CAATs P2P Distribution & Split-Window Script Output"
      },
      {
        day: "Day 28",
        phase: "Site Vouching & Interviews",
        action: "Physical inspection of 18 client chiller rooms and structured fact-finding interviews revealed 7 billed emergency call-outs lacked customer-signed commissioning slips (Abnahmeprotokoll) and uncovered 4 duplicate seasonal retainers across legacy cost centers.",
        artifact: "Depot Vouching Schedule & Signed Interview Minutes"
      },
      {
        day: "Day 41",
        phase: "Resolution & Statutory Feedback",
        action: "Final investigation dossier presented to the Beirat Audit Committee; NeckarLuft vendor account blocked, EUR 18,400 duplicates offset against open payables, civil recovery initiated on unverified call-outs, IKS-FOR-01 remediation mandated, and 3-month HinSchG reporter feedback issued.",
        artifact: "Forensic Closing Report INV-2026-04 & Beirat Resolution"
      }
    ],
    anomalies: [
      {
        id: "ANM-01",
        pattern: "Depot Single-Signature Split Billing (< EUR 5,000) & Ex-Employee IBAN Match",
        invoiceCount: 23,
        amountEur: 111420,
        detectionMethod: "7-day rolling invoice clustering (EUR 4,650–4,980 band) + SHA-256 IBAN join against 24-month HR leaver table + Handelsregister UBO trace",
        controlGap: "Emergency depot maintenance orders below EUR 5,000 bypassed central PO creation; vendor onboarding lacked automated HR/leaver bank-account screening."
      },
      {
        id: "ANM-02",
        pattern: "Dual-Approval Ceiling Clustering (95%–99.9% of EUR 25,000 CapEx Gate)",
        invoiceCount: 14,
        amountEur: 341300,
        detectionMethod: "Upper-band Benford/threshold clustering across 11,420 AP invoices within rolling 14-day windows per vendor",
        controlGap: "Monthly split-invoice monitoring script (IKS-FOR-01) was inadvertently disabled during a Feb 2026 ERP patch without IT change-management alert."
      },
      {
        id: "ANM-03",
        pattern: "Post-Merger Duplicate Maintenance Retainer Billing",
        invoiceCount: 4,
        amountEur: 18400,
        detectionMethod: "Exact gross-amount + service-quarter + fuzzy invoice-string matching across pre- and post-acquisition ERP cost centers",
        controlGap: "Legacy regional vendor numbers remained active alongside harmonized group vendor IDs during Q1 2026 chart-of-accounts migration."
      }
    ],
    remediationLinks: [
      {
        controlId: "IKS-FOR-01",
        gapSummary: "Disabled P2P clustering script and absent HR-to-vendor IBAN check allowed split billing and undisclosed former-employee conflict of interest.",
        controlUpgrade: "Automated 24-month HR active/leaver IBAN hash check at vendor creation plus rolling 30-day cumulative threshold alerts at EUR 5,000 and EUR 25,000.",
        status: "Open — Due 28 Feb 2027"
      },
      {
        controlId: "IKS-GOV-01",
        gapSummary: "ERP dual control operated effectively above EUR 25,000, but local depot emergency call-out authority (< EUR 5,000) lacked a cumulative vendor ceiling.",
        controlUpgrade: "Amended Delegation of Authority introducing a hard EUR 10,000 quarterly cumulative cap on single-signature emergency depot orders per subcontractor.",
        status: "Implemented"
      },
      {
        controlId: "IKS-PRC-02",
        gapSummary: "Subcontractor call-out invoices were settled without requiring the digital customer commissioning slip (Abnahmeprotokoll) already enforced in O2C billing.",
        controlUpgrade: "Extended mandatory digital Abnahmeprotokoll attachment to ERP 3-way match before releasing field subcontractor payments.",
        status: "In Rollout — Q1 2027"
      }
    ],
    practitionerNote: "A whistleblowing tip is rarely the full story — it is an entry vector into the ledger. By treating the Depot South-2 tip as a hypothesis and running structured distribution tests across all 11,420 AP invoices under strict GDPR/HinSchG confidentiality, the inquiry resolved the specific conflict of interest while uncovering a wider EUR 341,300 control bypass that routine sampling had missed."
  },

  outsourcingRegister: {
    summaryMetrics: {
      totalVendors: 8,
      materialAT9: 3,
      lksgHighPriority: 2,
      openExitGaps: 3
    },
    rows: [
      {
        vendorId: "VND-AT9-01",
        name: "LeaseCore Cloud Solutions GmbH",
        serviceCategory: "Core SaaS Leasing Subledger & Contract Servicing",
        entityServed: "KlimaWerk Finance GmbH",
        country: "Germany (Frankfurt)",
        tier: "Tier 1",
        classification: "Wesentliche Auslagerung (AT 9)",
        regulations: ["MaRisk AT 9", "DORA", "GDPR"],
        annualSpendEur: 410000,
        rfiScore: "74 / 100",
        subOutsourcing: "AWS eu-central-1 (Frankfurt) + unmapped L2 support contractor in Sofia (BG)",
        exitStrategy: "Gap — Action Open",
        riskFlag: "High",
        auditFinding: "Materiality risk analysis (Wesentlichkeitsanalyse) outdated; fourth-party sub-outsourcing notice clause and tested data-portability exit plan absent (IKS-PRC-01)."
      },
      {
        vendorId: "VND-AT9-02",
        name: "RheinMain Forderungsservice GmbH",
        serviceCategory: "B2B Arrears Workout & Special Lease Servicing",
        entityServed: "KlimaWerk Finance GmbH",
        country: "Germany (Mainz)",
        tier: "Tier 1",
        classification: "Wesentliche Auslagerung (AT 9)",
        regulations: ["MaRisk AT 9", "GwG", "GDPR"],
        annualSpendEur: 195000,
        rfiScore: "81 / 100",
        subOutsourcing: "Contractually prohibited; verified onshore German hosting",
        exitStrategy: "Drafted",
        riskFlag: "Moderate",
        auditFinding: "AT 9 audit rights and SLA KPIs signed; internal step-in servicing runbook drafted in Q3 2026 and scheduled for annual dry-run validation."
      },
      {
        vendorId: "VND-AT9-03",
        name: "AlpenCloud ERP Hosting AG",
        serviceCategory: "Managed Cloud ERP, IAM & Financial Backup Infrastructure",
        entityServed: "Consolidated Group",
        country: "Germany (Munich)",
        tier: "Tier 1",
        classification: "Wesentliche Auslagerung (AT 9)",
        regulations: ["MaRisk AT 9", "DORA", "NIS2", "ISO 27001"],
        annualSpendEur: 520000,
        rfiScore: "88 / 100",
        subOutsourcing: "ISO 27001 Tier-III colocation in Munich & Nuremberg (approved)",
        exitStrategy: "Tested",
        riskFlag: "Moderate",
        auditFinding: "ISO 27001 / SOC 2 Type II reports and backup restoration verified; joint 24-hour NIS2 cyber-incident tabletop exercise scheduled for Q1 2027 (IKS-SEC-01)."
      },
      {
        vendorId: "VND-AT9-04",
        name: "EuroBoni Wirtschaftsauskunftei GmbH",
        serviceCategory: "Automated B2B Credit Bureau & UBO Registry Data Feed",
        entityServed: "KlimaWerk Finance GmbH",
        country: "Germany (Neuss)",
        tier: "Tier 1",
        classification: "Nicht wesentlich (AT 9)",
        regulations: ["MaRisk AT 9", "AMLR", "GDPR Art. 22"],
        annualSpendEur: 92000,
        rfiScore: "86 / 100",
        subOutsourcing: "European commercial registry aggregators (disclosed)",
        exitStrategy: "Tested",
        riskFlag: "Low",
        auditFinding: "Classified as non-material external market-data feed; secondary bureau API credential maintained and tested quarterly."
      },
      {
        vendorId: "VND-AT9-05",
        name: "NordicGrid IoT Telematics AB",
        serviceCategory: "Chiller Sensor Telemetry Firmware & MQTT Cloud Broker",
        entityServed: "KlimaWerk Süd GmbH",
        country: "Sweden (Stockholm)",
        tier: "Tier 1",
        classification: "Nicht wesentlich (AT 9)",
        regulations: ["NIS2", "ISO 27001", "EU Data Act"],
        annualSpendEur: 148000,
        rfiScore: "79 / 100",
        subOutsourcing: "Azure Sweden Central (documented)",
        exitStrategy: "Gap — Action Open",
        riskFlag: "Moderate",
        auditFinding: "Non-material to financial leasing ledger, but legacy 2023 agreement omits right-to-audit language and standardized time-series export specification."
      },
      {
        vendorId: "VND-LKSG-06",
        name: "Lombardia Compressori Industriali S.p.A.",
        serviceCategory: "Industrial Screw & Scroll Chiller Compressors",
        entityServed: "KlimaWerk Süd GmbH",
        country: "Italy (Bergamo)",
        tier: "Tier 1",
        classification: "LkSG Tier-1 Priority",
        regulations: ["LkSG", "CSRD", "ISO 14001", "ISO 45001"],
        annualSpendEur: 6400000,
        rfiScore: "84 / 100",
        subOutsourcing: "Machined castings sourced in Northern Italy & Slovenia",
        exitStrategy: "Drafted",
        riskFlag: "Low",
        auditFinding: "Signed Supplier Code of Conduct, ISO 14001/45001 certificates, and Scope 3 product carbon footprint data verified; secondary supplier tooling pre-qualified."
      },
      {
        vendorId: "VND-LKSG-07",
        name: "BalkanBuntmetall d.o.o.",
        serviceCategory: "Copper Heat-Exchanger Coils & Brazed Assemblies",
        entityServed: "KlimaWerk Süd GmbH",
        country: "Serbia (Novi Sad)",
        tier: "Tier 1",
        classification: "LkSG Tier-1 Priority",
        regulations: ["LkSG", "CSRD", "ISO 45001"],
        annualSpendEur: 2850000,
        rfiScore: "58 / 100",
        subOutsourcing: "Upstream copper cathode refining in Southeastern Europe (partial visibility)",
        exitStrategy: "Gap — Action Open",
        riskFlag: "High",
        auditFinding: "Returned incomplete LkSG/EHS self-assessment lacking brazing-fume PPE audit logs and working-hour records; corrective action plan and on-site audit required by Apr 2027 (IKS-ESG-01)."
      },
      {
        vendorId: "VND-LKSG-08",
        name: "FluoroChem Iberia S.L.",
        serviceCategory: "Low-GWP Refrigerants (R-32 / R-1234ze) & Cylinder Reclamation",
        entityServed: "KlimaWerk Süd GmbH",
        country: "Spain (Tarragona)",
        tier: "Tier 2",
        classification: "LkSG Tier-2 Monitored",
        regulations: ["EU F-Gas (2024/573)", "LkSG", "CSRD"],
        annualSpendEur: 1120000,
        rfiScore: "76 / 100",
        subOutsourcing: "EU customs-quota verified fluorochemical production",
        exitStrategy: "Drafted",
        riskFlag: "Moderate",
        auditFinding: "EU F-Gas quota certificates verified; digital cylinder serial-number manifest integration requested to close KlimaWerk's 18.6% field mass-balance variance (IKS-ESG-01)."
      }
    ]
  },

  aiInventory: {
    summaryMetrics: {
      totalSystems: 6,
      highRiskCount: 1,
      blockedCount: 1,
      humanOversightRate: "80% (4 of 5 active systems verified)"
    },
    systems: [
      {
        systemId: "AI-SYS-01",
        name: "CreditPulse B2B Lease Pre-Scorer v1.4",
        businessUnit: "KlimaWerk Finance GmbH (Credit Origination)",
        useCase: "Automated probability-of-default & credit-limit pre-scoring for B2B lessees (including sole-proprietor Handwerksbetriebe and personal guarantors)",
        euAiActClass: "High-Risk (Annex III)",
        gdprAndSecurity: "Processes natural-person guarantor & sole-trader financial data (GDPR Art. 22); hosted on Frankfurt VPC; formal DPIA and bias/drift validation log overdue.",
        humanOversight: "Partial — 4 of 15 sampled credit rejections lacked logged human underwriter rationale",
        integrationType: "Internal Python scoring script via Leasing CRM webhook",
        status: "Remediation Required",
        auditNote: "Triggers EU AI Act Annex III §5(b) where natural persons/sole proprietors are evaluated. Mandatory human override/confirmation log and model validation dossier due 31 Mar 2027 (IKS-AI-01)."
      },
      {
        systemId: "AI-SYS-02",
        name: "TalentRank CV Screener (Shadow SaaS Trial)",
        businessUnit: "Human Resources",
        useCase: "Automated ranking and competency scoring of field-service technician applicants",
        euAiActClass: "Blocked at Gate",
        gdprAndSecurity: "Unapproved US-hosted SaaS lacking EU data-transfer safeguards, Works Council co-determination (BetrVG § 87(1) No. 6), and Annex III §4(a) conformity.",
        humanOversight: "None configured in vendor trial",
        integrationType: "Standalone browser SaaS upload (blocked via DNS/endpoint rule)",
        status: "Prohibited / Blocked",
        auditNote: "Detected during Q3 2026 shadow-AI audit prior to production deployment; domain blocked, 34 test CVs purged, and written vendor deletion attestation filed."
      },
      {
        systemId: "AI-SYS-03",
        name: "DocuMatch P2P Invoice OCR & Split-Anomaly Engine",
        businessUnit: "Finance & Controlling",
        useCase: "Extracts supplier PDF invoice fields and flags statistical threshold-splitting clusters for AP review",
        euAiActClass: "Minimal Risk",
        gdprAndSecurity: "EU-hosted ERP module; processes corporate billing records and hashed IBAN tokens under GDPR Art. 6(1)(c)/(f) with role-restricted logs.",
        humanOversight: "Mandatory — AP Controller reviews and signs off every flagged payment hold",
        integrationType: "Embedded ERP Accounts Payable connector",
        status: "Approved with Controls",
        auditNote: "Zero autonomous vendor rejection; provides detective forensic population coverage supporting IKS-FOR-01 remediation."
      },
      {
        systemId: "AI-SYS-04",
        name: "KlimaSense Chiller Vibration & Leak Predictor",
        businessUnit: "Field Service Operations",
        useCase: "Time-series anomaly detection on compressor pressure, superheat, and vibration telemetry to schedule preventive maintenance",
        euAiActClass: "Minimal Risk",
        gdprAndSecurity: "Non-personal industrial machine telemetry over TLS-encrypted MQTT broker; strictly advisory output with zero direct actuation of safety valves.",
        humanOversight: "Mandatory — Regional Lead Technician validates alert before dispatching crew",
        integrationType: "Read-only IoT telemetry pipeline to ERP Service module",
        status: "Approved with Controls",
        auditNote: "Confirmed outside EU AI Act Annex I safety-component scope because physical chiller safety cut-offs remain hardwired PLCs; supports EU F-Gas leak prevention (IKS-ESG-01)."
      },
      {
        systemId: "AI-SYS-05",
        name: "KlimaDocs Enterprise Policy & Contract Copilot",
        businessUnit: "Legal, Compliance & Commercial Operations",
        useCase: "Retrieval-augmented generation (RAG) over internal OHB procedures, lease templates, and bilingual supplier clauses",
        euAiActClass: "Limited Risk (Art. 50)",
        gdprAndSecurity: "Zero-data-retention EU enterprise tenant (Frankfurt) with SSO; DLP prompt filter being finalized to block raw client balance-sheet uploads.",
        humanOversight: "Mandatory — Legal or 2LoD Compliance sign-off required on all external contract text",
        integrationType: "Enterprise API connected to permissioned SharePoint RAG index",
        status: "Remediation Required",
        auditNote: "Provisioned as the sanctioned replacement after blocking 3 unauthorized browser LLM extensions (IKS-AI-01); automated IBAN/PII prompt redaction completing rollout in Q1 2027."
      },
      {
        systemId: "AI-SYS-06",
        name: "ServiceDesk SLA Triage & Spare-Parts Classifier",
        businessUnit: "Customer Support & Dispatch",
        useCase: "Classifies inbound B2B maintenance requests by urgency tier and suggests compatible chiller spare-part SKUs",
        euAiActClass: "Limited Risk (Art. 50)",
        gdprAndSecurity: "Art. 50 AI-assisted interaction banner active on customer portal; contact PII masked prior to classification; 90-day log retention.",
        humanOversight: "Mandatory — Dispatcher confirms SLA priority and technician assignment",
        integrationType: "Service ticketing webhook (read/tag permissions only)",
        status: "Approved with Controls",
        auditNote: "Quarterly sampling confirmed < 1.2% SLA misclassification rate and zero autonomous ticket closures."
      }
    ]
  },

  ohbAndPostMerger: {
    workflows: [
      {
        flowId: "OHB-PROC-01",
        title: "Captive Lease New Product Assessment (NPP) & B2B Credit Origination",
        regulationAnchor: "MaRisk AT 8.1 · MaRisk AT 4.4.2 · GwG / AMLR · Vier-Augen-Prinzip",
        owner: "Risk & Compliance (2LoD) + Credit Origination (1LoD)",
        version: "OHB v2.3 (Effective Apr 2026)",
        steps: [
          {
            stepNo: 1,
            lane: "Commercial / Product (1LoD)",
            activity: "Submit structured lease or CaaS product dossier (> 36 months, bundled energy rebate, or modified residual chiller value) with cash-flow sensitivity model.",
            controlGate: "NPP Trigger Classification",
            system: "OHB Governance Portal",
            riskMitigated: "Unvetted commercial lease structures entering active sales (IKS-RMS-01)"
          },
          {
            stepNo: 2,
            lane: "Risk, Tax & Compliance (2LoD)",
            activity: "Complete cross-functional NPP assessment across credit risk, HGB/VAT treatment, MaRisk AT 9 servicing dependencies, and regulatory compliance before product-code activation.",
            controlGate: "Mandatory 2LoD NPP Sign-Off (IKS-RMS-01)",
            system: "GRC Workpaper Repository",
            riskMitigated: "Unmodeled residual-value loss, VAT reclassification, or covenant breach"
          },
          {
            stepNo: 3,
            lane: "Credit Onboarding (1LoD)",
            activity: "Retrieve Handelsregister and Transparenzregister filings, unwrap multi-tier GmbH & Co. KG / SPV chains to >25% natural-person UBOs, and run EU sanctions screening.",
            controlGate: "KYC / UBO System Gate (IKS-AML-03)",
            system: "Leasing CRM + Registry API",
            riskMitigated: "Money-laundering exposure, sanctions breach, or opaque lessee ownership"
          },
          {
            stepNo: 4,
            lane: "Credit Underwriting (1LoD)",
            activity: "Evaluate lessee financial statements alongside CreditPulse pre-score and record independent human underwriter rationale confirming or overriding the model output.",
            controlGate: "Human-in-the-Loop Credit Gate (IKS-AI-01)",
            system: "Credit Underwriting Workbench",
            riskMitigated: "Unexplainable automated credit rejection under GDPR Art. 22 & EU AI Act"
          },
          {
            stepNo: 5,
            lane: "Finance & Beirat Approvers",
            activity: "Execute dual electronic release (Vier-Augen-Prinzip > EUR 150,000; documented Advisory Board resolution > EUR 500,000) prior to contract countersignature.",
            controlGate: "Dual-Control Release Matrix (IKS-GOV-01)",
            system: "ERP Release Workflow",
            riskMitigated: "Off-mandate credit concentration or single-signatory commitment"
          },
          {
            stepNo: 6,
            lane: "Field Ops & Lease Accounting",
            activity: "Activate recurring CaaS/lease billing strictly after matching customer-signed digital commissioning protocol (Abnahmeprotokoll) to installed chiller serial number.",
            controlGate: "Commissioning Cut-Off Reconciliation (IKS-PRC-02)",
            system: "LeaseCore Subledger + ERP",
            riskMitigated: "Premature revenue recognition and HGB/IFRS 16 monthly cut-off error"
          }
        ]
      },
      {
        flowId: "OHB-PROC-02",
        title: "Procure-to-Pay (P2P), Subcontractor Onboarding & Forensic 3-Way Match",
        regulationAnchor: "FISG · IDW PS 982 · LkSG · ISO 37001",
        owner: "Finance & Controlling (1LoD) + Procurement",
        version: "OHB v2.1 (Updated Sep 2026)",
        steps: [
          {
            stepNo: 1,
            lane: "Procurement (1LoD)",
            activity: "Collect trade registration, VAT ID, bank confirmation letter, and risk-tiered LkSG/EHS supplier self-assessment prior to onboarding.",
            controlGate: "Supplier KYC & LkSG Onboarding Check (IKS-ESG-01)",
            system: "ERP Supplier Portal",
            riskMitigated: "Unvetted subcontractor safety, human-rights, or environmental non-compliance"
          },
          {
            stepNo: 2,
            lane: "Master Data Governance",
            activity: "Run automated IBAN and postal-address hash check against active and 24-month exited HR payroll records; enforce ERP Segregation of Duties separating vendor setup from payment run.",
            controlGate: "HR-IBAN Cross-Match & SoD Gate (IKS-FOR-01 / IKS-SEC-01)",
            system: "ERP Master Data + IAM",
            riskMitigated: "Undisclosed employee conflicts of interest and fictitious vendor setup"
          },
          {
            stepNo: 3,
            lane: "Depot / Budget Owner (1LoD)",
            activity: "Create purchase order before work begins; enforce Vier-Augen sign-off above EUR 25,000 and hard EUR 10,000 quarterly cumulative cap on emergency depot call-outs.",
            controlGate: "PO Approval & Cumulative Spend Cap (IKS-GOV-01)",
            system: "ERP Materials Management",
            riskMitigated: "Single-signature call-out splitting and unapproved subcontractor spend"
          },
          {
            stepNo: 4,
            lane: "Field Service & AP Accounting",
            activity: "Complete automated 3-way match linking approved PO, customer-signed digital Abnahmeprotokoll, and OCR-captured supplier invoice prior to posting.",
            controlGate: "Digital 3-Way Match (IKS-PRC-02)",
            system: "ERP AP + DocuMatch OCR",
            riskMitigated: "Settlement of unperformed call-outs or duplicate post-merger retainers"
          },
          {
            stepNo: 5,
            lane: "Controlling & 2LoD Assurance",
            activity: "Inspect monthly CAATs exception log for 90%–99.9% threshold clustering and bank-detail changes prior to dual-authorized SEPA payment execution.",
            controlGate: "Forensic Split-Invoice Review (IKS-FOR-01)",
            system: "CAATs Script + Banking Portal",
            riskMitigated: "Deliberate threshold splitting under EUR 5,000 / EUR 25,000 gates"
          }
        ]
      }
    ],
    postMergerTracker: {
      headline: "100-Day & 14-Month Post-Acquisition Due-Diligence Remediation Ledger (24 of 28 Red/Yellow Flags Closed — 85.7% Verified)",
      totalFlags: 28,
      closedFlags: 24,
      workstreams: [
        {
          id: "WS-01",
          workstream: "Corporate Governance & Signatory Regularization",
          redTotal: 2,
          redClosed: 2,
          yellowTotal: 3,
          yellowClosed: 3,
          keyDeliverable: "Revoked legacy founder Prokura signatories, enacted Beirat governance charter, and embedded dual-control thresholds into ERP (IKS-GOV-01).",
          status: "Closed",
          evidenceRef: "Handelsregister Filings & Beirat Resolution #2025-01"
        },
        {
          id: "WS-02",
          workstream: "Financial Closing, Tax & Working-Capital Remediation",
          redTotal: 2,
          redClosed: 2,
          yellowTotal: 4,
          yellowClosed: 4,
          keyDeliverable: "Resolved pre-closing VAT input-tax timing differences, aligned HGB/IFRS 16 captive lease schedules, and compressed monthly close from 14 to 7 business days (IKS-PRC-02).",
          status: "Closed",
          evidenceRef: "External Tax Clearance Note & Q3 2026 Close Binder"
        },
        {
          id: "WS-03",
          workstream: "Commercial Contracts & Legacy Warranty Ring-Fencing",
          redTotal: 1,
          redClosed: 1,
          yellowTotal: 5,
          yellowClosed: 2,
          keyDeliverable: "Introduced standardized liability caps across new CaaS templates; 3 legacy multi-year industrial warranty clauses remain under active customer amendment (IKS-PMO-01).",
          status: "In Remediation",
          evidenceRef: "Legal Contract Renegotiation Log (Board Target: Q2 2027)"
        },
        {
          id: "WS-04",
          workstream: "EHS, Municipal Permits & F-Gas Handling",
          redTotal: 1,
          redClosed: 0,
          yellowTotal: 3,
          yellowClosed: 3,
          keyDeliverable: "Passed pressure-vessel safety inspections across all 5 depots; 1 legacy municipal refrigerant-storage permit transfer at Depot South-1 awaiting Landratsamt clearance (IKS-PMO-01).",
          status: "In Remediation",
          evidenceRef: "Landratsamt Esslingen Application Receipt #2026-884"
        },
        {
          id: "WS-05",
          workstream: "IT Licensing, IAM & ERP Access Hygiene",
          redTotal: 1,
          redClosed: 1,
          yellowTotal: 3,
          yellowClosed: 3,
          keyDeliverable: "Completed ERP license true-up, eliminated shared depot terminals, and established quarterly User Access & SoD recertification (IKS-SEC-01).",
          status: "Closed",
          evidenceRef: "Vendor License Settlement & Q2 2026 UAR Sign-Off"
        },
        {
          id: "WS-06",
          workstream: "Ethics, HinSchG Channel & Captive KYC Baseline",
          redTotal: 1,
          redClosed: 1,
          yellowTotal: 2,
          yellowClosed: 2,
          keyDeliverable: "Deployed ISO 27001 encrypted Hinweisgebersystem across all depots and instituted Transparenzregister UBO checks on new captive leases (IKS-CMP-02 / IKS-AML-03).",
          status: "Closed",
          evidenceRef: "Portal Go-Live Attestation & Group Compliance Charter"
        }
      ]
    }
  },

  sniperBriefs: {
    "captive-finance": {
      slug: "captive-finance",
      docRef: "MEMO-GRC-2026-CAP",
      badge: "Executive Regulatory Readiness Memo · Captive Equipment Finance & Leasing",
      targetContext: "Captive Industrial Equipment Finance & Regulated Leasing Governance Context",
      title: "Operationalizing IKS, MaRisk AT 9 Outsourcing & AT 8.1 NPP in International Captive Finance",
      subtitle: "How four years of Private Equity financial modeling, post-merger PMO, and 9-pillar operational GRC translate into structured 2LoD execution alongside a statutory German Compliance function.",
      executiveThesis: "Rapidly scaling international equipment-financing platforms rarely lack statutory awareness — the bottleneck is translating regulatory requirements into auditable English-language process blueprints (Organisationshandbuch / BPMN 2.0), vendor registers, and risk-scored IKS testing across borders. My background combines B.Sc. Economics quantitative rigor and buy-side KYC/valuation diligence with hands-on design of internal controls, third-party risk registers, and post-acquisition governance. While my MaRisk and KWG grounding is conceptual rather than derived from prior BaFin filings, the underlying operational mechanics — materiality risk scoring, New Product Process gates, Segregation of Duties, and structured 2LoD monitoring — match what I have built and operated firsthand.",
      pillars: [
        {
          code: "AT 4.4.2",
          area: "2LoD Compliance Architecture & Überwachungsplan",
          challenge: "Keeping the annual compliance risk analysis and monitoring plan synchronized with commercial leasing growth across multiple European entities.",
          executionApproach: "Translate statutory obligations into a risk-scored IKS matrix with clear 1LoD control owners, attribute sampling protocols, and binary remediation tracking."
        },
        {
          code: "AT 9 / DORA",
          area: "Auslagerungssteuerung & Third-Party ICT Governance",
          challenge: "Managing SaaS core-leasing platforms, credit bureaus, and group IT dependencies with complete Wesentlichkeitsanalyse, sub-outsourcing visibility, and exit plans.",
          executionApproach: "Maintain a centralized Register of Information linking vendor criticality scores, fourth-party cloud chains, audit-access clauses, and tabletop-tested exit runbooks."
        },
        {
          code: "AT 8.1",
          area: "Neue-Produkte-Prozess (NPP) & Cross-Border Structures",
          challenge: "Evaluating usage-based machinery financing, bundled service contracts, or new market entries before long-tail credit, tax, or residual-value risks hit the balance sheet.",
          executionApproach: "Pair commercial cash-flow/residual sensitivity review with a mandatory cross-functional sign-off workflow (Credit, Tax, Legal, IT, 2LoD Compliance) embedded in the OHB."
        },
        {
          code: "OHB / IKS",
          area: "BPMN 2.0 Process Documentation & GwG/AMLR KYC Gates",
          challenge: "Bridging German regulatory precision with clear English operational manuals usable by international commercial, IT, and finance stakeholders.",
          executionApproach: "Map end-to-end credit origination and onboarding in BPMN 2.0 with hard CRM gates for multi-tier UBO verification (>25% natural person) and Vier-Augen release."
        }
      ],
      ninetyDayPlan: [
        {
          horizon: "Days 1–30 · Diagnostic & OHB Mapping",
          focus: "Inventory current Organisationshandbuch (OHB) policies, annual compliance Überwachungsplan, and active outsourcing/vendor dossiers.",
          deliverables: [
            "Structured gap readout across existing IKS controls, OHB process currency, and open audit/remediation items",
            "Complete mapping of Tier-1 IT and servicing providers against MaRisk AT 9 / DORA Register of Information fields"
          ]
        },
        {
          horizon: "Days 31–60 · Control Execution & Vendor Remediation",
          focus: "Execute scheduled 2LoD control testing and close documentation gaps in outsourcing materiality and KYC/UBO workflows.",
          deliverables: [
            "Updated Wesentlichkeitsanalyse and exit-strategy templates for material IT/servicing outsourcings",
            "BPMN 2.0 workflow alignment for New Product Process (AT 8.1) triggers and multi-tier B2B lessee UBO checks"
          ]
        },
        {
          horizon: "Days 61–90 · Reporting Automation & Group Alignment",
          focus: "Standardize bilingual executive compliance reporting and embed continuous control indicators ahead of annual audit cycles.",
          deliverables: [
            "Quarterly management & shareholder compliance pack with inherent-to-residual risk movement and verified closure proof",
            "Governed AI/automation guardrails for internal document review and credit-triage workflows"
          ]
        }
      ],
      deepDivePointers: [
        {
          targetTab: "rcm",
          controlId: "IKS-RMS-01",
          label: "Inspect Control IKS-RMS-01 · MaRisk AT 8.1 New Product Process",
          rationale: "Demonstrates pre-launch cross-functional risk sign-off on 7-year bundled equipment leasing structures."
        },
        {
          targetTab: "outsourcing",
          controlId: "IKS-PRC-01",
          label: "Open Annex B · MaRisk AT 9 & DORA Outsourcing Register",
          rationale: "Shows Wesentlichkeitsanalyse classification, fourth-party cloud tracking, and exit-plan gap remediation across 8 providers."
        },
        {
          targetTab: "ohb",
          controlId: "IKS-GOV-01",
          label: "Open Annex D · OHB-PROC-01 Captive Lease Origination Workflow",
          rationale: "End-to-end BPMN swimlane linking NPP, UBO hard-stops, human underwriting sign-off, and Vier-Augen release."
        },
        {
          targetTab: "rcm",
          controlId: "IKS-AML-03",
          label: "Inspect Control IKS-AML-03 · Multi-Tier B2B Lessee UBO & Sanctions",
          rationale: "Addresses GmbH & Co. KG and cross-border SPV ownership verification prior to equipment dispatch."
        }
      ]
    },

    "forensic-advisory": {
      slug: "forensic-advisory",
      docRef: "MEMO-GRC-2026-FOR",
      badge: "Executive Regulatory Readiness Memo · Forensic Services, HinSchG & IKS Assurance",
      targetContext: "Mittelstand Forensic Special Investigations, Whistleblowing & IKS Assurance Context",
      title: "Quantitative Ledger Forensics (Zahlenaffinität), HinSchG Triage & Post-Investigation IKS Hardening",
      subtitle: "Combining B.Sc. Economics econometrics, Private Equity financial-statement due diligence, and ISO 37001/37002 investigation workflows for international Mittelstand mandates.",
      executiveThesis: "Effective forensic work in decentralized Mittelstand groups requires two disciplines that rarely sit in the same profile: accounting and statistical fluency to interrogate tens of thousands of ERP journal/AP lines, and procedural discipline under HinSchG, GDPR, and IDW PS 980 so findings withstand legal scrutiny and translate into durable IKS controls. Having executed buy-side financial and UBO due diligence in Private Equity before building and running whistleblowing triage, internal investigations, and BPMN process controls in an acquired industrial company, I bring immediate execution capacity on data-heavy forensic and compliance mandates while advancing toward the CIA designation and B2 German proficiency.",
      pillars: [
        {
          code: "CAATs / P2P",
          area: "Forensic Data Analytics & Zahlenaffinität",
          challenge: "Detecting split-invoicing, ghost subcontractors, kickback patterns, and post-merger duplicate billing hidden inside clean-looking approval workflows.",
          executionApproach: "Run full-population distribution clustering, rolling threshold-window tests, and hashed HR-to-vendor IBAN/address cross-joins tied directly to physical voucher inspection."
        },
        {
          code: "HinSchG",
          area: "Whistleblowing Systems (Hinweisgeberlösungen) & Case Triage",
          challenge: "Meeting strict 7-day acknowledgement and 3-month feedback deadlines while protecting reporter anonymity and GDPR/BDSG employee data rights.",
          executionApproach: "Apply ISO 37002 intake protocols, documented proportionality scoping memos, restricted role-based case files, and verifiable chain-of-custody hashes."
        },
        {
          code: "IDW / IKS",
          area: "From Forensic Root Cause to Auditable IKS Remediation",
          challenge: "Preventing repeat control failures after a special investigation closes by re-engineering underlying P2P, O2C, and ERP Segregation of Duties controls.",
          executionApproach: "Map broken handoffs in BPMN 2.0, convert ad-hoc policy rules into ERP 3-way match / cumulative spend gates, and perform independent 3LoD re-testing."
        },
        {
          code: "AI in Audit",
          area: "Governed AI & Anomaly-Detection Workflows",
          challenge: "Accelerating contract/invoice review and anomaly triage across multi-jurisdiction engagements without breaching client confidentiality or EU AI Act rules.",
          executionApproach: "Deploy zero-retention document extraction and deterministic anomaly scripts with mandatory human investigator verification on every evidentiary flag."
        }
      ],
      ninetyDayPlan: [
        {
          horizon: "Days 1–30 · Methodology Alignment & Analytics Readiness",
          focus: "Align with firm-wide forensic workpaper standards, German evidentiary templates (with team peer review on German-language filings), and CAATs toolchains.",
          deliverables: [
            "Standardized P2P / journal-entry anomaly testing scripts ready for client ERP extracts (threshold splitting, IBAN/VAT cross-match, weekend/manual postings)",
            "Immediate support on international English-speaking Mittelstand engagements and cross-border subsidiary reviews"
          ]
        },
        {
          horizon: "Days 31–60 · Investigation & HinSchG Delivery",
          focus: "Execute end-to-end workstreams on special investigations, whistleblowing case triage, and third-party integrity due diligence.",
          deliverables: [
            "Audit-ready case chronologies, UBO/corporate-registry traces, and quantified financial-exposure schedules",
            "HinSchG / ISO 37002 client health-check assessments verifying statutory response SLAs and GDPR access segregation"
          ]
        },
        {
          horizon: "Days 61–90 · IKS Remediation & Assurance Bridge",
          focus: "Translate forensic findings into client IKS control upgrades (IDW PS 980 / PS 982 conceptual alignment) and structured follow-up audits.",
          deliverables: [
            "Post-investigation IKS remediation roadmaps linking ERP SoD, 3-way match, and Delegation of Authority fixes",
            "Active progression toward German B1/B2 professional fluency and Certified Internal Auditor (CIA) exam milestones"
          ]
        }
      ],
      deepDivePointers: [
        {
          targetTab: "forensic",
          controlId: "IKS-FOR-01",
          label: "Open Annex A · Forensic Case INV-2026-04 (EUR 471k P2P Inquiry)",
          rationale: "Full 41-day chronology from anonymous HinSchG tip and Handelsregister/IBAN match to 11,420-invoice CAATs clustering."
        },
        {
          targetTab: "rcm",
          controlId: "IKS-FOR-01",
          label: "Inspect Control IKS-FOR-01 · Vendor Master & Split-Invoice Deficiency",
          rationale: "Shows how full-population ledger testing exposed threshold-splitting missed by standard PO approval sampling."
        },
        {
          targetTab: "rcm",
          controlId: "IKS-CMP-02",
          label: "Inspect Control IKS-CMP-02 · HinSchG 7-Day Triage & Case Confidentiality",
          rationale: "100% population test of whistleblowing response SLAs, access segregation, and substantiated remediation."
        },
        {
          targetTab: "ohb",
          controlId: "IKS-PRC-02",
          label: "Open Annex D · OHB-PROC-02 Forensic P2P & 100-Day M&A Flag Ledger",
          rationale: "Demonstrates post-investigation 3-way match redesign and Private Equity due-diligence liability tracking."
        }
      ]
    },

    "fintech-payments": {
      slug: "fintech-payments",
      docRef: "MEMO-GRC-2026-FIN",
      badge: "Executive Regulatory Readiness Memo · FinTech, BNPL & AI/AML Product Compliance",
      targetContext: "European FinTech, Buy-Now-Pay-Later (BNPL), Payments & Collections Compliance Context",
      title: "Embedding CCD2, PSD3, AMLR & EU AI Act Guardrails Directly into Product & Underwriting Flows",
      subtitle: "Bridging 1LoD Product/Engineering speed and 2LoD regulatory assurance through automated workflow gates, API governance, and auditable human-in-the-loop controls.",
      executiveThesis: "In high-volume BNPL, payment, and debt-servicing products, manual post-hoc compliance reviews cannot scale — controls have to live inside checkout, onboarding, and scoring APIs without breaking conversion on low-risk transactions. Having built a 9-pillar GRC architecture covering AI & workflow automation governance, ISO 27001/GDPR privacy controls, BPMN 2.0 process gates, and international banking KYC/UBO packages, I operate comfortably with product managers, data teams, and legal counsel in English to turn incoming EU rules (CCD2, PSD3, AMLR, EU AI Act) into concrete system specifications and testable IKS evidence.",
      pillars: [
        {
          code: "CCD2 & POG",
          area: "BNPL Creditworthiness & EBA Product Oversight",
          challenge: "Bringing short-term/low-ticket deferred payments under rigorous CCD2 affordability checks and pre-contractual transparency without friction-heavy manual queues.",
          executionApproach: "Embed proportional affordability thresholds, version-controlled pre-contractual disclosure logs, and pre-launch New Product Process (NPP) gates before feature release."
        },
        {
          code: "EU AI Act",
          area: "Annex III Credit-Scoring Governance & GDPR Art. 22",
          challenge: "Creditworthiness and fraud-scoring models face High-Risk EU AI Act obligations (Annex III §5(b)), bias/drift monitoring, and contestability rights on adverse decisions.",
          executionApproach: "Maintain a live AI System Inventory, enforce human-in-the-loop review logs on borderline/rejected decisions, and block unvetted shadow-AI extensions via zero-retention tooling."
        },
        {
          code: "AMLR / KYC",
          area: "Automated Merchant/Customer CDD, UBO & Sanctions",
          challenge: "Harmonizing onboarding and event-driven re-KYC across European markets under the directly applicable EU AMLR rulebook.",
          executionApproach: "Configure hard API onboarding stops requiring verified >25% UBO unwrapping and consolidated EU sanctions screening prior to account activation or payout."
        },
        {
          code: "PSD3 / DORA",
          area: "Payment Fraud Controls & Third-Party ICT Resilience",
          challenge: "Managing Strong Customer Authentication (SCA) exceptions, IBAN-name verification, and cloud/API vendor concentration across payment and collections rails.",
          executionApproach: "Pair automated anomaly/IBAN mismatch controls with DORA-aligned ICT third-party risk registers, SLA monitoring, and tested vendor exit plans."
        }
      ],
      ninetyDayPlan: [
        {
          horizon: "Days 1–30 · Product & Regulatory Touchpoint Mapping",
          focus: "Map active BNPL, payment, and collections user journeys against CCD2, PSD2/PSD3, AMLR, and EU AI Act obligations across 1LoD and 2LoD.",
          deliverables: [
            "Control-to-journey traceability matrix identifying manual bottlenecks vs. API-enforceable compliance gates",
            "Complete inventory verification of internal scoring models, LLM copilots, and third-party data/ICT dependencies"
          ]
        },
        {
          horizon: "Days 31–60 · AI, Credit & Onboarding Control Hardening",
          focus: "Close high-priority gaps in automated credit-decision explainability, KYC/UBO trigger monitoring, and product-change governance.",
          deliverables: [
            "EU AI Act Annex III / GDPR Art. 22 control dossier templates (bias checks, adverse-action reason codes, human override logs)",
            "Lightweight pre-release Product Compliance check integrated into product/engineering sprint gates"
          ]
        },
        {
          horizon: "Days 61–90 · Continuous Control Monitoring & KPIs",
          focus: "Replace periodic spreadsheet sampling with automated compliance key risk indicators (KRIs) and audit-ready dashboards.",
          deliverables: [
            "Automated monitoring metrics for KYC pass/exception rates, SLA complaints, and credit-model override drift",
            "Audit-ready Wirksamkeitsprüfung evidence packs prepared for Group Compliance, Internal Audit, and supervisory reviews"
          ]
        }
      ],
      deepDivePointers: [
        {
          targetTab: "ai",
          controlId: "IKS-AI-01",
          label: "Open Annex C · EU AI Act System Inventory & Annex III Credit Scorer",
          rationale: "Covers High-Risk creditworthiness scoring, shadow-AI blocking, Art. 50 transparency, and human-in-the-loop remediation."
        },
        {
          targetTab: "rcm",
          controlId: "IKS-AI-01",
          label: "Inspect Control IKS-AI-01 · Automated Credit Triage & GDPR Art. 22 Audit",
          rationale: "Detailed walkthrough of 15 rejected credit applications, endpoint discovery, and pragmatic zero-retention LLM replacement."
        },
        {
          targetTab: "rcm",
          controlId: "IKS-AML-03",
          label: "Inspect Control IKS-AML-03 · API-Gated KYC, UBO & EU Sanctions",
          rationale: "Demonstrates transitioning manual onboarding checklists to hard CRM/API gates aligned with EU AMLR expectations."
        },
        {
          targetTab: "outsourcing",
          controlId: "IKS-PRC-01",
          label: "Open Annex B · DORA & Third-Party Cloud/Servicing Risk Register",
          rationale: "Tracks SaaS core ledger, credit-bureau APIs, arrears servicing, fourth-party cloud hosting, and exit readiness."
        }
      ]
    },

    "aml-compliance": {
      slug: "aml-compliance",
      docRef: "MEMO-GRC-2026-AML",
      badge: "Executive Regulatory Readiness Memo · EU AML/CFT Supervision & Financial Crime Risk",
      targetContext: "European AML/CFT Supervision & Single-Rulebook Compliance Context",
      title: "Quantitative Risk Scoring, Cross-Border UBO Unwrapping & Audit-Grade AML/CFT Control Testing",
      subtitle: "Applying Economics econometrics, international banking KYC/UBO diligence, and structured IKS inspection methodology to harmonized EU AMLR supervision.",
      executiveThesis: "Converging anti-money-laundering supervision across the European Union under the directly applicable EU Anti-Money Laundering Regulation (AMLR) requires analysts who can evaluate both legal corporate structures and quantitative control effectiveness in fluent English. My foundation combines a B.Sc. in Economics (with top marks in Econometrics, Risk Management, and Corporate Structures/UBO Analysis), hands-on compilation of multi-tier KYC/UBO dossiers for international banks in Private Equity, and structured design and testing of whistleblowing, third-party, and internal-control workpapers.",
      pillars: [
        {
          code: "EU AMLR",
          area: "Harmonized CDD, Complex UBO Chains & Sanctions Controls",
          challenge: "Testing whether obliged entities genuinely unwrap multi-tier cross-border SPVs, trusts, and partnership chains to natural-person beneficial owners rather than filing superficial registry extracts.",
          executionApproach: "Inspect onboarding populations via attribute sampling, verify ownership/control calculation rules (>25% and control-by-other-means), and test system hard-stops prior to transaction execution."
        },
        {
          code: "Risk Models",
          area: "Quantitative Entity Risk Scoring & Transaction Anomalies",
          challenge: "Calibrating inherent and residual financial-crime risk scores across cross-border institutions, payment flows, and high-risk third-country corridors.",
          executionApproach: "Combine structured inherent-vs-residual risk matrices (ISO 31000/31010) with full-population statistical anomaly testing (threshold splitting, IBAN clustering, velocity spikes)."
        },
        {
          code: "Governance",
          area: "2LoD/3LoD Independence, Outsourcing & Remediation Tracking",
          challenge: "Ensuring AML compliance functions possess real escalation authority, governed KYC/screening outsourcings, and independently verified remediation.",
          executionApproach: "Audit governance charters, outsourcing registers (SLA/audit-access rights), whistleblowing protections, and refuse self-attestation closures without primary re-testing evidence."
        },
        {
          code: "AI / RegTech",
          area: "Explainability in Automated AML Screening & Scoring",
          challenge: "Evaluating machine-learning transaction monitoring and customer-risk scoring tools for false-negative blind spots, undocumented thresholds, and lack of human review.",
          executionApproach: "Review model validation files, rule-tuning governance, data-lineage integrity, and documented analyst disposition rationales."
        }
      ],
      ninetyDayPlan: [
        {
          horizon: "Days 1–30 · Supervisory Manual & EU Single-Rulebook Immersion",
          focus: "Align fully with EU single-rulebook supervisory methodology, RTS/guidelines under the EU AML package (AMLR, AMLD6, TFR), and institutional dossier standards.",
          deliverables: [
            "Structured mapping of CDD, UBO, PEP/sanctions, and outsourcing test procedures to harmonized EU supervisory templates",
            "Ready deployment on cross-border English-language risk assessments and multi-national institutional files"
          ]
        },
        {
          horizon: "Days 31–60 · Risk-Profile Analysis & Control Effectiveness Testing",
          focus: "Execute quantitative inherent/residual risk assessments and thematic desk-based or on-site control inspections.",
          deliverables: [
            "Sample-backed workpapers evaluating UBO verification depth, transaction-monitoring threshold governance, and STR escalation timeliness",
            "Data-driven anomaly analyses identifying threshold-splitting and third-party servicing vulnerabilities"
          ]
        },
        {
          horizon: "Days 61–90 · Remediation Follow-Up & Cross-Border Consistency",
          focus: "Track supervisory findings through binary closure verification and contribute to consistent cross-border risk benchmarking.",
          deliverables: [
            "Standardized remediation trackers requiring primary evidentiary proof and independent re-testing before finding closure",
            "Comparative risk briefings synthesizing typologies across complex corporate vehicles, FinTech rails, and outsourced KYC providers"
          ]
        }
      ],
      deepDivePointers: [
        {
          targetTab: "rcm",
          controlId: "IKS-AML-03",
          label: "Inspect Control IKS-AML-03 · Cross-Border SPV UBO & Sanctions Testing",
          rationale: "Attribute-sampling workpaper (n = 25) uncovering unverified multi-tier holding chains and driving API hard-stop remediation."
        },
        {
          targetTab: "forensic",
          controlId: "IKS-FOR-01",
          label: "Open Annex A · Case INV-2026-04 Threshold-Splitting & IBAN/UBO Trace",
          rationale: "Demonstrates financial-crime typology detection across 11,420 transactions combining IBAN hashing and commercial-registry UBO tracing."
        },
        {
          targetTab: "outsourcing",
          controlId: "IKS-PRC-01",
          label: "Open Annex B · Third-Party Servicing & Screening Governance Register",
          rationale: "Evaluates audit rights, fourth-party chains, and operational resilience across external servicing and registry-data providers."
        },
        {
          targetTab: "rcm",
          controlId: "IKS-AUD-01",
          label: "Inspect Control IKS-AUD-01 · Independent Follow-Up & Rejection of Self-Attestation",
          rationale: "Illustrates strict assurance discipline rejecting premature management closure claims until primary proof is verified."
        }
      ]
    }
  }
};
