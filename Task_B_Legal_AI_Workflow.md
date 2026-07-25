# Task B: Legal Team AI Workflow Transformation & Risk Boundaries

> **Candidate:** Archit Shah | **Role:** AI Enabler, Implementation & Business Transformation  
> **Target Brand:** Treelife Ventures Services Pvt. Ltd. (Founders Office, BKC, Mumbai)  

---

## 1. Flow & Architecture Diagram (Trigger ──► Processing ──► Output)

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
│  └── Flags risk severity: 🟢 Green (Auto-Pass) | 🟡 Yellow (Assoc Review) | 🔴 Red (Partner Gate)      │
│                                                   │                                                     │
│                                                   ▼                                                     │
│ [PROCESSING TIER 3: Human-in-the-Loop Review Gate]                                                      │
│  └── Associate & Partner sign off on 🔴 Red Risk Items (Indemnities, Liability Caps, IP Waivers)        │
│                                                   │                                                     │
│                                                   ▼                                                     │
│ [OUTPUT]                                                                                                │
│ Executable Contract + Risk Audit Matrix dispatched via Digio.in e-Sign & archived in Drive Indexer    │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. One-Line Tool Stack Table

| Tool Name | Tool Job / Role in Pipeline |
| :--- | :--- |
| **Tally.so + Make.com** | Captures client intake parameters and routes structured JSON variables to drafting engines. |
| **Qdrant Vector DB** | Stores Treelife's vetted baseline clause library for dynamic, context-aware drafting retrieval. |
| **Microsoft Word + Cursor** | Serves as the primary associate drafting interface with auto-populating template snippets. |
| **Harvey AI / Spellbook** | Scans counterparty redlines inside Word, generating playbook risk scores and counter-proposals. |
| **Digio.in** | Handles legally binding Aadhaar/PAN e-signatures and e-stamping compliant with Indian law. |
| **Treelife Semantic Engine** | Indexing and plain English natural language search over execution copies (Task D Core). |

---

## 3. Time Allocation Mapping (Baseline vs. AI-Compressed)

```
BASELINE (40 hrs/wk) : [ Intake 10% ] [ First Draft 35% ] [ Review & Redlining 40% ] [ Execution 15% ]
TRANSFORMED (12 hrs)  : [ Intake 3% ] [ Auto-Draft 7% ]   [ Risk Gate Review 15% ]   [ Auto-Exec 5% ]  (70% Reduction)
```

| Stage | Baseline Time | Transformed Time | Operational Friction Solved |
| :--- | :--- | :--- | :--- |
| **Intake** | 4 hrs | 0.5 hrs | Eliminates email back-and-forth; auto-converts termsheets to JSON. |
| **First Draft** | 14 hrs | 1 hr | Replaces copy-pasting old templates with 3-minute baseline generation. |
| **Review & Redline** | 16 hrs | 2.5 hrs | **Primary Bottleneck:** AI pre-screens boilerplate; partners review only Red Flag items. |
| **Execution** | 6 hrs | 0.5 hrs | Auto-prepares execution bundles and triggers Digio e-stamping workflows. |

---

## 4. What We Do NOT Automate & Why (Legal Risk Boundaries)

| Non-Automated Boundary | Why AI Cannot Handle It (Legal / Commercial Exposure) | Human Guardrail & Partner Gate |
| :--- | :--- | :--- |
| **1. Liability Caps & Indemnities** | AI cannot judge a startup's balance sheet capacity; uncapped liability risks liquidation. | **Mandatory Red Flag:** Partner sign-off required for any cap > 1x contract value. |
| **2. IP & Moral Rights Waivers** | Sec 57 Copyright Act 1957 requires explicit moral rights waivers that generic AI misses. | **Manual Audit:** Legal associate verifies founder & contractor IP rosters. |
| **3. Liquidation Preference Terms** | Nuances between 1x Participating vs Non-Participating alter exit payout mechanics. | **Transaction Lead Check:** Math model validated before SHA dispatch. |
| **4. Jurisdiction & Governing Law** | Moving forum (e.g. India to Singapore/Delaware) alters tax, SIAC arbitration & enforceability. | **Litigation Partner Approval:** Mandatory for any non-Indian dispute forum. |
| **5. Final Execution Sign-Off** | Professional negligence liability rests strictly on licensed human partners. | **DocuSign Audit Gate:** No document sent to client without partner digital signature. |
