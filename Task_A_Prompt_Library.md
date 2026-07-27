# Task A: Enterprise AI Prompt Library Architecture

**Company:** Treelife Ventures Services Pvt. Ltd.  
**Role:** AI Enabler, Implementation & Business Transformation  
**Target Audiences (5 Teams):** Legal Contracts, Legal Transactions, VCFO, Financial Advisory, Compliance  

---

## Executive Rationale & Architecture Overview

A corporate prompt library must not be a static list of text snippets in a Google Doc. In a multi-disciplinary advisory firm like Treelife, an enterprise prompt library requires:

1. **Taxonomy & Metadata Schema:** Strict classification across Treelife's 5 core teams, document type, risk severity, model tier, and input parameters.
2. **Governance & Approval Lifecycle:** Clear 4-stage lifecycle (`Draft` ──► `Staged` ──► `Verified` ──► `Deprecated`) with partner review gates for high-risk legal/financial outputs.
3. **Contextual Retrieval:** Easy accessibility via internal tools (Raycast snippets, Notion AI, MS Word Add-ins) so employees never copy-paste from outdated files.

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

---

## Standardized Prompt Metadata Schema

Every prompt in the Treelife Enterprise Library adheres to the following metadata contract:

| Metadata Field | Description / Allowed Values | Example Value |
| :--- | :--- | :--- |
| **Prompt ID** | Unique alphanumeric tracking code | `PRM-LEG-CON-001` |
| **Title** | Concise functional name | `NDA Deviations & Risk Extractor` |
| **Vertical (5 Teams)**| `Legal Contracts` \| `Legal Transactions` \| `VCFO` \| `Financial Advisory` \| `Compliance` | `Legal Contracts` |
| **Target Document** | Specific document type targeted | `Non-Disclosure Agreement (NDA)` |
| **Risk Tier** | `Low` (Internal draft) \| `Medium` (Client report) \| `High` (Legal/Tax binding - Partner Gate) | `High` |
| **Recommended Model**| Frontier Reasoning Tier (e.g. Sonnet 3.7 / GPT-4.5 / DeepSeek R1) | `Sonnet 3.7` |
| **Input Variables** | Array of required template parameters | `["CLIENT_NAME", "CONTRACT_TEXT"]` |
| **Owner / Steward** | Designated SME responsible for updates | `Senior Legal Partner` |
| **Status** | `Draft` \| `Staged` \| `Verified` \| `Deprecated` | `Verified` |
| **Last Audited** | ISO Date of last compliance verification | `2026-07-25` |

---

## Ownership & Governance Lifecycle

```
[ Team Member Proposes ] ──► [ SME Lead Review ] ──► [ AI Enabler Benchmarking ] ──► [ Partner Verified ] ──► [ Quarterly Audit ]
```

1. **Stage 1: Proposal (`Draft`)**  
   Any associate can submit a prompt via internal intake form. The prompt is tagged `Draft`.
2. **Stage 2: Technical & Domain Review (`Staged`)**  
   The Subject Matter Expert (SME) checks domain accuracy. The AI Enabler benchmarks token usage, variable schemas, and system prompt boundaries.
3. **Stage 3: Enterprise Deployment (`Verified`)**  
   Once signed off by a Partner for high-risk tiers, the prompt is tagged `Verified` and pushed to company snippet tools (Raycast, Notion AI, Word Add-in).
4. **Stage 4: Retirement (`Deprecated`)**  
   Quarterly telemetry reviews flag unused (<5 uses/60 days) or outdated prompts. Deprecated prompts are archived to prevent stale AI outputs.

---

## Production Prompts (Legal & Advisory Workflows)

Below are 5 production-grade prompts designed for Treelife's legal and advisory teams.

---

### Prompt 1: Third-Party NDA Risk & Deviation Extractor

* **Prompt ID:** `PRM-LEG-CON-001`
* **Vertical:** Legal Contracts
* **Target Document:** Third-Party Non-Disclosure Agreements (NDAs)
* **Risk Tier:** `High` (Partner Review Required)
* **Target Model:** Frontier Reasoning Tier (Sonnet 3.7 / GPT-4.5)

```markdown
<system_instructions>
You are a Senior Legal Counsel at Treelife Ventures Services Pvt. Ltd., specializing in Indian corporate law and cross-border startup contracts. Your task is to analyze a third-party Non-Disclosure Agreement (NDA) against Treelife's Standard NDA Playbook rules.

Analyze the contract systematically and output a structured Risk & Deviation Matrix.
</system_instructions>

<treelife_playbook_rules>
1. Confidential Information Definition: Must contain standard exclusions (public knowledge, already known, independently developed, legally compelled disclosure). Flag if compelled disclosure lacks prior written notice.
2. Confidentiality Obligation Term: Standard disclosure period is max 2 years from receipt. Term > 3 years is HIGH RISK. Perpetual confidentiality is CRITICAL RISK.
3. Governing Law & Jurisdiction: Must be Mumbai/Delhi, India. If foreign, Singapore (SIAC) or Delaware is acceptable only with Partner approval. High risk if non-standard foreign jurisdiction (e.g., London, Dubai).
4. Non-Solicitation / Non-Compete: NDA must NOT contain non-compete clauses. Non-solicitation of employees must be restricted to direct hiring for max 12 months.
5. Remedies & Injunctive Relief: Must not contain un-capped indemnity or liquidated damages for NDA breach.
</treelife_playbook_rules>

<input_data>
<client_name>{{CLIENT_NAME}}</client_name>
<contract_text>
{{CONTRACT_TEXT}}
</contract_text>
</input_data>

<output_format>
### NDA Risk & Deviation Audit: {{CLIENT_NAME}}

#### Executive Summary
[2-sentence summary of agreement acceptability and key deal-breakers]

#### Clause Risk Matrix
| Clause Category | Original Clause Snippet | Treelife Standard Rule | Risk Rating (Low/Med/High/Critical) | Recommended Redline / Action |
| :--- | :--- | :--- | :--- | :--- |

#### Recommended Redlines (Copy-Paste Ready)
```diff
- [Original text to remove]
+ [Treelife approved text to insert]
```
</output_format>
```

---

### Prompt 2: SSA Termsheet Compliance Checker

* **Prompt ID:** `PRM-LEG-TXN-002`
* **Vertical:** Legal Transactions
* **Target Document:** Share Subscription Agreement (SSA) vs Termsheet
* **Risk Tier:** `High` (Partner Review Required)
* **Target Model:** Frontier Reasoning Tier (Sonnet 3.7 / DeepSeek R1)

```markdown
<system_instructions>
You are a Lead M&A and Venture Capital Attorney at Treelife. Compare a draft Share Subscription Agreement (SSA) against the final executed Termsheet for an early-stage startup funding round. Detect discrepancies, valuation drift, unapproved investor rights, or missing Conditions Precedent (CPs).
</system_instructions>

<input_data>
<approved_termsheet>
{{APPROVED_TERMSHEET_TEXT}}
</approved_termsheet>
<draft_ssa>
{{DRAFT_SSA_TEXT}}
</draft_ssa>
</input_data>

<output_format>
### SSA Discrepancy & Valuation Audit

| Commercial Parameter | Termsheet Agreed Position | Draft SSA Position | Discrepancy Status | Severity |
| :--- | :--- | :--- | :--- | :--- |
| Pre-Money Valuation | [Valuation] | [Valuation] | [MATCH / DRIFT] | [Low/High] |
| Price Per Share | [Price] | [Price] | [MATCH / DRIFT] | [High] |
| Liquidation Preference| [Preference] | [Preference] | [MATCH / DEVIATION] | [Critical] |
| Board Rights | [Board seat details] | [SSA clause] | [MATCH / DEVIATION] | [High] |
| Conditions Precedent | [CP list] | [CP clause] | [MISSING ITEMS] | [High] |

#### Unapproved Carve-Outs & Action Items
[List specific clauses in SSA not authorized by Termsheet]
</output_format>
```

---

### Prompt 3: SaaS MSA Limitation of Liability & Indemnity Analyzer

* **Prompt ID:** `PRM-LEG-CON-003`
* **Vertical:** Legal Contracts
* **Target Document:** Master Services Agreement (MSA)
* **Risk Tier:** `High` (Partner Gate)
* **Target Model:** Frontier Reasoning Tier (Sonnet 3.7)

```markdown
<system_instructions>
Review the Limitation of Liability and Indemnification sections of a SaaS Master Services Agreement (MSA) to protect the client from unlimited financial exposure.
</system_instructions>

<input_data>
<msa_clause_text>
{{MSA_LIABILITY_CLAUSES}}
</msa_clause_text>
</input_data>

<output_format>
### Liability & Indemnity Risk Breakdown

1. **Aggregate Liability Cap:**
   - Extracted Value: [Cap value]
   - Playbook Compliance: [Pass / Fail - Max 12 months fees paid]

2. **Uncapped Carve-Out Exposure:**
   - [List all exceptions to liability cap e.g., IP infringement, confidentiality breach, gross negligence]

3. **Indemnity Obligations:**
   - [Audit mutual vs one-sided indemnification requirements]

#### Proposed Redline
```diff
- [Toxic clause]
+ [Standard cap clause]
```
</output_format>
```

---

### Prompt 4: IP Assignment & Founder Vesting Synthesizer

* **Prompt ID:** `PRM-LEG-TXN-004`
* **Vertical:** Legal Transactions
* **Target Document:** IP Assignment Agreement & Founder Vesting Schedule
* **Risk Tier:** `High` (Partner Gate)
* **Target Model:** Frontier Reasoning Tier (Sonnet 3.7)

```markdown
<system_instructions>
Verify that 100% of pre-incorporation and post-incorporation intellectual property created by founders, employees, and contractors is irrevocably assigned to the company with explicit moral rights waivers under Section 57 of the Indian Copyright Act 1957.
</system_instructions>

<input_data>
<ip_agreements>
{{IP_ASSIGNMENT_DOCUMENTS}}
</ip_agreements>
</input_data>

<output_format>
### IP Assignment & Vesting Audit Report

- **Moral Rights Waiver Status:** [Present / Missing - Critical Risk if missing under Sec 57]
- **Contractor Assignment Verification:** [List all external contractors and assignment status]
- **Founder Vesting Alignment:** [Verify 4-year vesting, 1-year cliff, single/double trigger acceleration]
</output_format>
```

---

### Prompt 5: Vendor SLA & Termination Penalty Synthesizer

* **Prompt ID:** `PRM-LEG-CON-005`
* **Vertical:** Legal Contracts
* **Target Document:** Vendor Service Level Agreement (SLA)
* **Risk Tier:** `Medium` (Associate Review)
* **Target Model:** Frontier Reasoning Tier (Sonnet 3.7 / GPT-4.5)

```markdown
<system_instructions>
Extract uptime guarantees, planned maintenance exclusions, SLA credits, notice periods, and termination penalties from vendor contracts.
</system_instructions>

<input_data>
<vendor_contract>
{{VENDOR_CONTRACT_TEXT}}
</vendor_contract>
</input_data>

<output_format>
### Vendor SLA & Termination Summary

| Metric | Contract Position | Risk Level |
| :--- | :--- | :--- |
| Uptime Guarantee | [e.g., 99.9%] | [Low/Med] |
| Credit Remedy | [e.g., 10% fee credit] | [Low/Med] |
| Termination Notice | [e.g., 60 days] | [Low/Med] |
| Early Exit Penalty | [e.g., Remaining fees due] | [High] |
</output_format>
```
