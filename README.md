# Treelife AI — Semantic Business Data Translation Layer

**Technical Assessment Submission**  
*Autonomous, dynamic translation layer that bridges plain English business questions to non-standard, messy SaaS data structures.*

---

## Executive Submission Index

This repository contains the complete end-to-end deliverables for the **Treelife AI Enabler Technical Assessment**:

| Task | Title & Subject | Status | Deliverable Location |
| :--- | :--- | :--- | :--- |
| **Task A** | **Enterprise AI Prompt Library Architecture** | Completed | [`Task_A_Prompt_Library.md`](Task_A_Prompt_Library.md) |
| **Task B** | **Legal Team Workflow Transformation & Risk Boundaries** | Completed | [`Task_B_Legal_AI_Workflow.md`](Task_B_Legal_AI_Workflow.md) |
| **Task D** | **Semantic Business Data Translation & Diagnostic Layer** | Shipped & Deployed | [`README.md`](#task-d-semantic-business-data-translation-layer) & [`src/`](src) |

---

# Task D: Semantic Business Data Translation Layer

## Problem Statement & System Design Rationale

When business users ask questions like **"How many open deals does Garima own?"**, traditional SaaS integrations and naive Text-to-SQL or RAG pipelines fail.

They fail because they rely on **textbook assumptions**:
1. **Schema Mismatch**: They query official owner fields (`owner_id`), which in real-world teams are left blank or set to generic shared accounts. The real owner lives in an unindexed text field (`Assigned To`) full of nicknames (`"Gari"`, `"Garima S."`) and typos.
2. **Implicit Business Logic**: A user asks for "lost deals," but the client never marks anything as lost—they drag it to a custom pipeline folder called `"Dead Leads"` while technical system status remains `"open"`.
3. **The Misleading Zero**: When standard queries fail to match textbook criteria, they output `0`. Zero is worse than an error code because users believe it.

### Architectural Solution
Rather than manually hardcoding per-client field mappings (which breaks the moment a client renames a field), this system introduces an **Autonomous 3-Tier Semantic Translation Engine**:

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
└────────────────────────────────────────────────────────┘
```

---

## Key Technical Features

### 1. Autonomous Data & Schema Profiling
When connected to any dataset or REST API payload, the system automatically inspects row value distributions:
- **Free-Text Owner Profiling**: Scans string columns for human name distributions to detect hand-typed owner fields.
- **Entity Alias Clustering**: Groups aliases (e.g. `Garima` → `["Garima", "Garima S.", "Gari", "Garima Sharma"]`) into unified canonical clusters.
- **Title Tag Parsing**: Identifies priority flags stuffed into title brackets (e.g., `"[URGENT]"`, `"[CRITICAL]"`).
- **Folder Path Semantics**: Extracts lifecycle status implicit in folder paths (`/Company Shared/Client Work/Active/` vs `/Archive/Dead_Projects/`).

### 2. Multi-Hypothesis Query Execution
When a query is executed, the engine runs competing hypotheses:
- **Hypothesis A (Naive System Search)**: Queries official system fields (`official_owner` and `status == "open"`).
- **Hypothesis B (Discovered Semantic Translation)**: Uses free-text owner fields with alias resolution and filters out implicit dead stages.

### 3. Empirical Root Cause Zero-Diagnosis
When a query yields **0 matches**, the system never displays a cold "0". It performs a tree-search diagnosis to answer **WHY**:
> *"Garima has 6 total deals, but 2 are parked in 'Dead Leads' and 1 is 'Closed Won'. Active deals = 3."*  
> *"Rahul has 3 deals total, but ALL 3 are in 'Dead Leads' or 'Closed Lost'. Zero active deals remain."*

---

## Multi-Platform Case Studies Included in Demo

The demonstration workspace includes 3 pre-loaded messy SaaS environments plus an **Evaluator Test Suite**:

| Platform | Real-World Messy Behavior | Tested Question Scenario | Result & Rationale |
| :--- | :--- | :--- | :--- |
| **CRM (Pipedrive)** | Blank official owners, free-text `"assigned_to_text"`, hidden `"Dead Leads"` stage | *"How many open deals does Garima own?"* | **3 active deals** (Resolves `"Gari"`, `"Garima S."`, excludes 2 dead leads). |
| **CRM (Pipedrive)** | User with zero active deals | *"How many open deals does Rahul own?"* | **0 active deals** + **Empirical Zero-Diagnosis** (Explains 3 deals exist but all are dead/lost). |
| **Jira (Projects)** | Priority flag stuffed in title tags (`[URGENT]`), custom assignees | *"How many high priority tickets are assigned to Alex?"* | **3 urgent tickets** (Discovers title bracket flags `[URGENT]`, `[CRITICAL]`). |
| **Google Drive** | State encoded in folder hierarchy (`/Active/` vs `/Archive/`) | *"Find active contracts modified by Garima"* | **3 active PDFs** (Pulls path `/Active Contracts/` matching Garima's aliases). |
| **Evaluator Custom API**| Custom REST API or JSON payload | *Evaluator-defined* | Paste custom JSON or connect any REST API URL. |

---

## Known Technical Limitations & System Boundaries

To maintain full engineering transparency, the following technical trade-offs and boundaries in the current implementation should be noted:

1. **Seed Lexicon + Heuristic Profiling (Not Pure Unconstrained LLM)**:
   - The current lightweight browser implementation relies on a deterministic profiling engine using seed lexicons (`dead`, `lost`, `archive`, `terminated`) combined with cardinality and name distribution heuristics.
   - *Production Roadmap:* Replace the static seed lexicon with a hybrid pipeline combining local regex/cardinality heuristics with zero-shot LLM classification (Claude / GPT-4o) for un-indexed custom stage vocabulary.

2. **CORS & Authentication Boundary on Live REST Endpoints**:
   - In Evaluator Mode, direct browser-side fetching (`fetch(apiUrl)`) to live SaaS platforms (Pipedrive, Zoho, Jira) will hit browser CORS policies and requires missing authentication headers (Bearer tokens / OAuth).
   - *Production Roadmap:* Route external REST API queries through a secure backend proxy server (Node.js/Express or AWS Lambda) that handles token injection and CORS headers. Use **Option A (JSON Paste)** for local browser-side evaluator testing.

3. **In-Browser Compute Scale Ceiling**:
   - Full string scan and entity alias clustering run in-memory within the client browser. This executes in under 5ms for datasets up to ~5,000 rows.
   - *Production Roadmap:* For enterprise datasets (>50,000 records), push string profiling down to the database tier using Postgres trigram indexing (`pg_trgm`) or vector similarity search (Qdrant / Pinecone).

4. **Modeled Operational Metrics in Task B**:
   - The time allocation figures in Task B (70% time reduction, 40-to-12 hours per week) are **modeled operational projections based on workflow mapping**, not measured empirical benchmarks. We recommend validating these projections via a 2-week time-sample pilot with Treelife legal associates.

---

## Deployment & Hosting Options

### Option 1: Netlify Deployment (Recommended)
This repository includes a pre-configured `netlify.toml` file. To deploy:
1. Log in to [app.netlify.com](https://app.netlify.com).
2. Click **Add new site** → **Import an existing project** → Select **GitHub**.
3. Choose `architshahdigital/treelife-ai-semantic-translation-layer`.
4. Netlify will auto-detect `netlify.toml` and deploy the site in ~30 seconds.

### Option 2: Local Development Setup
```bash
git clone https://github.com/architshahdigital/treelife-ai-semantic-translation-layer.git
cd treelife-ai-semantic-translation-layer
npm install
npm run dev
```
Open `http://localhost:5173` to test the interactive dashboard.
