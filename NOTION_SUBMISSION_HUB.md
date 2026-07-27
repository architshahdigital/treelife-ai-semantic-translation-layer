# Treelife AI Enabler — Technical Assessment Submission

**Candidate:** Archit Shah  
**Role:** AI Enabler, Implementation & Business Transformation  
**Company:** Treelife Ventures Services Pvt. Ltd. (Founders Office, BKC, Mumbai)  
👉 **Live Netlify App:** [https://treelifeai.netlify.app/](https://treelifeai.netlify.app/)  
👉 **GitHub Repository:** [https://github.com/architshahdigital/treelife-ai-semantic-translation-layer](https://github.com/architshahdigital/treelife-ai-semantic-translation-layer)  

---

## Submission Navigation Hub

This Notion workspace contains the complete end-to-end deliverables for the **Treelife AI Technical Assessment**:

| Task | Core Focus | Status | Quick Jump |
| :--- | :--- | :--- | :--- |
| **Task A** | **Enterprise AI Prompt Library Architecture & 5 Sample Prompts** | Complete | [Go to Task A](#task-a-the-prompt-library) |
| **Task B** | **Legal Team Workflow Transformation, Tool Stack & Risk Boundaries** | Complete | [Go to Task B](#task-b-the-legal-team-workflow) |
| **Task D** | **Semantic Business Data Translation & Diagnostic Layer (Live Code)** | Shipped & Deployed | [Live Web App](https://treelifeai.netlify.app/) |

---

# Task A: The Prompt Library

> **Goal:** Design a prompt library architecture so any team member across Treelife's 5 core verticals (VCFO, Financial Advisory, Legal Contracts, Legal Transactions, Compliance) can find, trust, and use prompts independently.

### 1. Structure & Taxonomy (5 Core Treelife Teams)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   TREELIFE ENTERPRISE PROMPT HUB                                       │
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ 🔍 Global Search & Filter (Vertical | Doc Type | Risk Tier | Model)                                    │
├───────────────────┬───────────────────┬───────────────────┬─────────────────────┬──────────────────────┤
│ 📁 LEGAL CONTRACTS│ 📁 LEGAL TRANS.   │    📁 VCFO       │ 📁 FIN. ADVISORY    │    📁 COMPLIANCE     │
│ - NDAs & MSAs     - SSAs & SHAs       - Cash Runway       - Valuations          - Statutory Tax        │
│ - Vendor SLAs     - Termsheet Audit   - MIS Reporting     - M&A Financials      - MCA Filings          │
└───────────────────┴───────────────────┴───────────────────┴─────────────────────┴──────────────────────┘
```

#### Standardized Prompt Metadata Schema
- **Prompt ID:** Unique alphanumeric code (e.g. `PRM-LEG-CON-001`).
- **Vertical (5 Teams):** Legal Contracts / Legal Transactions / VCFO / Financial Advisory / Compliance.
- **Risk Tier:** **Low** (Internal draft) | **Medium** (Client report) | **High** (Legal/Tax binding - Partner Gate).
- **Recommended Model Tier:** Frontier Reasoning Tier (e.g., Sonnet 3.7 / GPT-4.5 / DeepSeek R1).
- **Input Variables:** Formatted as `{{VARIABLE_NAME}}`.
- **Owner / Steward:** Designated Subject Matter Expert (SME).

---

### 2. Ownership & Governance Lifecycle

```
[ Team Member Proposes ] ──► [ SME Lead Review ] ──► [ AI Enabler Benchmarking ] ──► [ Partner Verified ] ──► [ Quarterly Audit ]
```

1. **Stage 1: Proposal (`Draft`)** — Any associate submits a new prompt via internal intake.
2. **Stage 2: Technical Review (`Staged`)** — SME checks domain accuracy; AI Enabler optimizes tags, boundaries, and variables.
3. **Stage 3: Enterprise Deployment (`Verified`)** — Published to internal library and snippet tools (Raycast / Notion AI).
4. **Stage 4: Retirement (`Deprecated`)** — Quarterly audits flag unused or stale prompts.

---

### 3. Five Sample Production Prompts (Legal Teams)

<details>
<summary><b>Prompt 1: NDA Deviations & Risk Matrix Extractor (PRM-LEG-CON-001)</b></summary>

```markdown
<system_instructions>
You are a Senior Legal Counsel at Treelife Ventures. Analyze a third-party Non-Disclosure Agreement (NDA) against Treelife's Standard Playbook, identify non-standard deviations, rate risk severity, and suggest redlines.
</system_instructions>

<treelife_playbook_rules>
1. Confidential Information: Must exclude public, independent, and legally compelled disclosures.
2. Confidentiality Term: Max 2 years disclosure term. >3 years is HIGH RISK. Perpetual is CRITICAL.
3. Governing Law: Must be Mumbai/Delhi, India (Delaware/UK allowed for offshore).
4. Non-Solicitation: No non-competes in NDA.
</treelife_playbook_rules>

<input_data>
<client_name>{{CLIENT_NAME}}</client_name>
<contract_text>{{CONTRACT_TEXT}}</contract_text>
</input_data>

<output_format>
### NDA Risk Report: {{CLIENT_NAME}}
| Clause Category | Original Snippet | Treelife Rule | Risk Rating | Recommended Redline |
</output_format>
```
</details>

<details>
<summary><b>Prompt 2: SSA Termsheet Compliance Checker (PRM-LEG-TXN-002)</b></summary>

```markdown
<system_instructions>
Compare a draft Share Subscription Agreement (SSA) against the agreed VC Termsheet to detect unapproved investor rights, valuation discrepancies, or unagreed CPs.
</system_instructions>

<input_data>
<termsheet_summary>{{APPROVED_TERMSHEET_TEXT}}</termsheet_summary>
<draft_ssa_text>{{DRAFT_SSA_TEXT}}</draft_ssa_text>
</input_data>

<output_format>
### SSA Discrepancy Alert Matrix
| Commercial Term | Termsheet Position | Draft SSA Position | Discrepancy Status | Severity |
</output_format>
```
</details>

<details>
<summary><b>Prompt 3: SaaS MSA Liability & Indemnity Analyzer (PRM-LEG-CON-003)</b></summary>

```markdown
<system_instructions>
Review SaaS Master Services Agreement (MSA) Limitation of Liability and Indemnification clauses to protect clients from unlimited exposure or toxic indemnity carve-outs.
</system_instructions>

<input_data>
<msa_clause_text>{{MSA_LIABILITY_CLAUSES}}</msa_clause_text>
</input_data>

<output_format>
### Liability Cap & Indemnity Review
- Aggregate Cap Status: [Extracted Value vs 12 Month Fee Limit]
- Toxic Clause Red Flags: [List]
- Proposed Negotiation Redline: [Diff format]
</output_format>
```
</details>

<details>
<summary><b>Prompt 4: IP Assignment & Founder Vesting Synthesizer (PRM-LEG-TXN-004)</b></summary>

```markdown
<system_instructions>
Verify that 100% of pre-incorporation and future IP is irrevocably assigned to the company with moral rights waivers under Sec 57 Copyright Act 1957.
</system_instructions>

<input_data>
<ip_agreements>{{IP_ASSIGNMENT_DOCUMENTS}}</ip_agreements>
</input_data>
```
</details>

<details>
<summary><b>Prompt 5: Vendor SLA & Termination Penalty Synthesizer (PRM-LEG-CON-005)</b></summary>

```markdown
<system_instructions>
Extract uptime guarantees, planned maintenance exclusions, SLA credits, notice periods, and termination penalties from vendor agreements.
</system_instructions>

<input_data>
<vendor_contract>{{VENDOR_CONTRACT_TEXT}}</vendor_contract>
</input_data>
```
</details>

---

# Task B: The Legal Team Workflow

> **Goal:** Compress legal drafting and review time for high-volume contracts (SSAs, SHAs, MSAs, NDAs) without sacrificing quality or increasing risk.

### 1. Architecture Diagram (Trigger ──► Processing ──► Output)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                TRIGGER ──► PROCESSING ──► OUTPUT                                        │
├─────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ [TRIGGER]                                                                                               │
│ Client submits VC Termsheet or Contract Intake Form (Tally.so / Email)                                  │
│                                                   │                                                     │
│                                                   ▼                                                     │
│ [PROCESSING TIER 1: Extraction & Drafting]                                                              │
│  ├── Structuring Agent extracts variables (Valuation, Cap, Vesting) to JSON                             │
│  └── Dynamic Engine merges JSON with Treelife Approved Baseline Clause Vault (Qdrant Vector DB)         │
│                                                   │                                                     │
│                                                   ▼                                                     │
│ [PROCESSING TIER 2: AI Redlining & Risk Scoring]                                                        │
│  ├── In-Editor Word Assistant (Harvey AI / Spellbook) compares redlines against Treelife Playbook       │
│  └── Flags risk severity: Green (Auto-Pass) | Yellow (Assoc Review) | Red (Partner Gate)                │
│                                                   │                                                     │
│                                                   ▼                                                     │
│ [PROCESSING TIER 3: Human-in-the-Loop Review Gate]                                                      │
│  └── Associate & Partner sign off on Red Risk Items (Indemnities, Liability Caps, IP Waivers)           │
│                                                   │                                                     │
│                                                   ▼                                                     │
│ [OUTPUT]                                                                                                │
│ Executable Contract + Risk Audit Matrix dispatched via Digio.in e-Sign & archived in Drive Indexer     │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2. One-Line Tool Stack Table

| Tool Name | Tool Job / Role in Pipeline |
| :--- | :--- |
| **Tally.so + Make.com** | Captures client intake parameters and routes structured JSON variables to drafting engines. |
| **Qdrant Vector DB** | Stores Treelife's vetted baseline clause library for dynamic, context-aware drafting retrieval. |
| **Microsoft Word + Cursor** | Serves as the primary associate drafting interface with auto-populating template snippets. |
| **Harvey AI / Spellbook** | Scans counterparty redlines inside Word, generating playbook risk scores and counter-proposals. |
| **Digio.in** | Handles legally binding Aadhaar/PAN e-signatures and e-stamping compliant with Indian law. |
| **Treelife Semantic Engine** | Indexing and plain English natural language search over execution copies (Task D Core). |

---

### 3. Time Allocation & Bottleneck Compression

```
BASELINE (40 hrs/wk) : [ Intake 10% ] [ First Draft 35% ] [ Review & Redlining 40% ] [ Execution 15% ]
TRANSFORMED (12 hrs)  : [ Intake 3% ] [ Auto-Draft 7% ]   [ Risk Gate Review 15% ]   [ Auto-Exec 5% ]  (70% Modeled Reduction)
```

| Lifecycle Stage | Baseline Time | Transformed Time | Operational Friction Solved |
| :--- | :--- | :--- | :--- |
| **Intake** | 4 hrs | 0.5 hrs | Eliminates email back-and-forth; auto-converts termsheets to JSON. |
| **First Draft** | 14 hrs | 1 hr | Replaces copy-pasting old templates with 3-minute baseline generation. |
| **Review & Redline** | 16 hrs | 2.5 hrs | **Primary Bottleneck:** AI pre-screens boilerplate; partners review only Red Flag items. |
| **Execution** | 6 hrs | 0.5 hrs | Auto-prepares execution bundles and triggers Digio e-stamping workflows. |

---

### 4. What We Do NOT Automate & Why (Legal Risk Boundaries)

| Non-Automated Boundary | Why AI Cannot Handle It (Legal / Commercial Exposure) | Human Guardrail & Partner Gate |
| :--- | :--- | :--- |
| **1. Liability Caps & Indemnities** | AI cannot judge a startup's balance sheet capacity; uncapped liability risks liquidation. | **Mandatory Red Flag:** Partner sign-off required for any cap > 1x contract value. |
| **2. IP & Moral Rights Waivers** | Sec 57 Copyright Act 1957 requires explicit moral rights waivers that generic AI misses. | **Manual Audit:** Legal associate verifies founder & contractor IP rosters. |
| **3. Liquidation Preference Terms** | Nuances between 1x Participating vs Non-Participating alter exit payout mechanics. | **Transaction Lead Check:** Math model validated before SHA dispatch. |
| **4. Jurisdiction & Governing Law** | Moving forum (e.g. India to Singapore/Delaware) alters tax, SIAC arbitration & enforceability. | **Litigation Partner Approval:** Mandatory for any non-Indian dispute forum. |
| **5. Final Execution Sign-Off** | Professional negligence liability rests strictly on licensed human partners. | **DocuSign Audit Gate:** No document sent to client without partner digital signature. |

---

# Task D: Semantic Business Data Translation Layer

> **Goal:** Build an autonomous translation layer that bridges plain English business questions to non-standard, messy SaaS data structures with transparent audit trails and zero-result root cause diagnostics.

👉 **Live Netlify Web App:** [https://treelifeai.netlify.app/](https://treelifeai.netlify.app/)  
👉 **Live GitHub Codebase:** [https://github.com/architshahdigital/treelife-ai-semantic-translation-layer](https://github.com/architshahdigital/treelife-ai-semantic-translation-layer)

---

### 1. Architecture Overview

```
[ User Plain English Question ]
             │
             ▼
┌────────────────────────────────────────────────────────┐
│ 1. Dynamic Discovery & Schema Profiler Engine           │
│    - Inspects field schemas & sample row values         │
│    - Detects free-text owner columns & alias clusters   │
│    - Extracts implicit state transitions & title tags   │
└────────────────────────────┬───────────────────────────┘
                             │ (Discovered Semantic Data Graph)
                             ▼
┌────────────────────────────────────────────────────────┐
│ 2. Intent Resolution & Multi-Hypothesis Execution      │
│    - Formulates Naive API vs. Discovered Semantic paths │
│    - Applies fuzzy entity alias resolution              │
│    - Evaluates semantic stage & folder constraints      │
└────────────────────────────┬───────────────────────────┘
                             │ (Result + Execution Log)
                             ▼
┌────────────────────────────────────────────────────────┐
│ 3. Transparency, Diagnostic & Audit Layer             │
│    - Generates human-explainable proof of translation   │
│    - Performs Root Cause Diagnosis on 0-result cases    │
└────────────────────────────┬───────────────────────────┘
```

---

### 2. Live Tested Edge Cases

| SaaS Platform | Real-World Messy Behavior | Tested Question | Verified Result & Rationale |
| :--- | :--- | :--- | :--- |
| **CRM (Pipedrive)** | Abandoned official owner ID; free-text `"assigned_to_text"`; hidden `"Dead Leads"` stage | *"How many open deals does Garima own?"* | **3 active deals** (Resolves `"Gari"`, `"Garima S."`, excludes 2 dead leads). |
| **CRM (Pipedrive)** | User with zero active deals | *"How many open deals does Rahul own?"* | **0 active deals + Zero-Diagnosis** (Explains 3 deals exist but all are dead/lost). |
| **Jira (Projects)** | Priority flag stuffed in title tags (`[URGENT]`), custom assignees | *"How many high priority tickets are assigned to Alex?"* | **3 urgent tickets** (Discovers title bracket flags `[URGENT]`, `[CRITICAL]`). |
| **Google Drive** | State encoded in folder hierarchy (`/Active/` vs `/Archive/`) | *"Find active contracts modified by Garima"* | **3 active PDFs** (Pulls path `/Active Contracts/` matching Garima's aliases). |
| **Evaluator Custom API**| Custom REST API or JSON payload | *Evaluator-defined* | Paste custom JSON or connect any REST API URL. |

---

### 3. Known Technical Boundaries & System Limits

1. **Seed Lexicon + Heuristic Profiling (Not Pure Unconstrained LLM)**:
   - The current browser implementation relies on a deterministic profiling engine using seed lexicons (`dead`, `lost`, `archive`, `terminated`) combined with cardinality and name distribution heuristics.
   - *Production Roadmap:* Replace the static seed lexicon with a hybrid pipeline combining local regex/cardinality heuristics with zero-shot LLM classification (Sonnet 3.7 / GPT-4.5) for un-indexed custom stage vocabulary.

2. **CORS & Authentication Boundary on Live REST Endpoints**:
   - In Evaluator Mode, direct browser-side fetching (`fetch(apiUrl)`) to live SaaS platforms (Pipedrive, Zoho, Jira) will hit browser CORS policies and requires missing authentication headers (Bearer tokens / OAuth).
   - *Production Roadmap:* Route external REST API queries through a secure backend proxy server (Node.js/Express or AWS Lambda) that handles token injection and CORS headers. Use **Option A (JSON Paste)** for local browser-side evaluator testing.

3. **In-Browser Compute Scale Ceiling**:
   - Full string scan and entity alias clustering run in-memory within the client browser. This executes in under 5ms for datasets up to ~5,000 rows.
   - *Production Roadmap:* For enterprise datasets (>50,000 records), push string profiling down to the database tier using Postgres trigram indexing (`pg_trgm`) or vector similarity search (Qdrant / Pinecone).

4. **Modeled Operational Metrics in Task B**:
   - The time allocation figures in Task B (70% time reduction, 40-to-12 hours per week) are **modeled operational projections based on workflow mapping**, not measured empirical benchmarks. We recommend validating these projections via a 2-week time-sample pilot with Treelife legal associates.

---

## Quickstart to Run the Demo Locally

```bash
git clone https://github.com/architshahdigital/treelife-ai-semantic-translation-layer.git
cd treelife-ai-semantic-translation-layer
npm install
npm run dev
```
Open `http://localhost:5173` to test the interactive dashboard.
