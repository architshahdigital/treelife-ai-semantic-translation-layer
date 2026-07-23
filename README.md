# Treelife AI — Semantic Business Data Translation Layer

> **Technical Assessment Submission**  
> *Autonomous, dynamic translation layer that bridges plain English business questions to messy, non-standard SaaS data structures.*

---

## 🎯 Executive Summary & Core Philosophy

When non-technical business users ask questions like **"How many open deals does Garima own?"**, traditional SaaS integrations and naive Text-to-SQL / RAG pipelines fail. 

They fail because they rely on **textbook assumptions**:
1. **Schema Mismatch**: They query official owner fields (`owner_id`), which in real-world teams are left blank or set to generic shared accounts. The real owner lives in an unindexed text field (`Assigned To`) full of nicknames (`"Gari"`, `"Garima S."`) and typos.
2. **Implicit Business Logic**: A user asks for "lost deals," but the client never marks anything as lost—they drag it to a custom pipeline folder called `"Dead Leads"` while system status remains `"open"`.
3. **The Silent Zero Disaster**: When standard queries fail to match textbook criteria, they output `0`, completely destroying user trust.

### The Architectural Solution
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

## 🌟 Key Technical Innovations

### 1. Autonomous Data & Schema Profiling (Zero Manual Rules)
When connected to any dataset or REST API, the system automatically inspects row value distributions:
- **Free-Text Owner Profiling**: Scans string columns for human name distributions to detect hand-typed owner fields.
- **Entity Alias Clustering**: Groups aliases (e.g. `Garima` → `["Garima", "Garima S.", "Gari", "Garima Sharma"]`) into unified canonical clusters.
- **Title Tag Parsing**: Identifies priority flags stuffed into title brackets (e.g., `"[URGENT]"`, `"[CRITICAL]"`).
- **Folder Path Semantics**: Extracts lifecycle status implicit in folder paths (`/Company Shared/Client Work/Active/` vs `/Archive/Dead_Projects/`).

### 2. Multi-Hypothesis Query Execution
When a query is executed, the engine runs competing hypotheses:
- **Hypothesis A (Naive System Search)**: Queries official system fields (`official_owner` and `status == "open"`).
- **Hypothesis B (Discovered Semantic Translation)**: Uses free-text owner fields with alias resolution and filters out implicit dead stages.

### 3. Empirical Root Cause Zero-Diagnosis
When a query yields **0 matches**, the system never just displays "0". It performs a tree-search diagnosis to answer **WHY**:
> *"Garima has 6 total deals, but 2 are parked in 'Dead Leads' and 1 is 'Closed Won'. Active deals = 3."*  
> *"Rahul has 3 deals total, but ALL 3 are in 'Dead Leads' or 'Closed Lost'. Zero active deals remain."*

---

## 🛠️ Multi-Platform Case Studies Included in Demo

The demonstration workspace includes 3 pre-loaded messy SaaS environments plus an **Evaluator Test Suite**:

| Platform | Real-World Messy Behavior | Tested Question Scenario | Result & Rationale |
| :--- | :--- | :--- | :--- |
| **CRM (Pipedrive)** | Blank official owners, free-text `"assigned_to_text"`, hidden `"Dead Leads"` stage | *"How many open deals does Garima own?"* | **3 active deals** (Resolves `"Gari"`, `"Garima S."`, excludes 2 dead leads). |
| **CRM (Pipedrive)** | User with zero active deals | *"How many open deals does Rahul own?"* | **0 active deals** + **Empirical Zero-Diagnosis** (Explains 3 deals exist but all are dead/lost). |
| **Jira (Projects)** | Priority flag stuffed in title tags (`[URGENT]`), custom assignees | *"How many high priority tickets are assigned to Alex?"* | **3 urgent tickets** (Discovers title bracket flags `[URGENT]`, `[CRITICAL]`). |
| **Google Drive** | State encoded in folder hierarchy (`/Active/` vs `/Archive/`) | *"Find active contracts modified by Garima"* | **3 active PDFs** (Pulls path `/Active Contracts/` matching Garima's aliases). |
| **Evaluator Custom API**| Custom REST API or JSON payload | *Evaluator-defined* | Paste custom JSON or connect any REST API URL. |

---

## 🚀 Quickstart & Local Setup Instructions

### Prerequisites
- Node.js `v18.0.0` or higher
- npm `v9.0.0` or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/treelife-semantic-translation-layer.git
   cd treelife-semantic-translation-layer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser to test the interactive dashboard.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🧪 Testing Your Own CRM / API Data (Evaluator Mode)

We built a dedicated **Evaluator Test Suite** directly into the UI so reviewers can plug in their own CRM API or custom datasets:

1. Click **"Test Your Own CRM / API"** in the top right header.
2. Select **Option A** to paste raw JSON records, OR **Option B** to input a live REST API URL (e.g. `https://api.yourcrm.com/v1/deals`).
3. Click **"Apply & Run Autonomous Profiler"**.
4. Watch the profiler discover column anomalies, build entity clusters, and answer natural language queries instantly!

---

## 🔮 Enterprise Production Roadmap

For full production deployment at scale, this translation layer is designed to support:
- **Model Context Protocol (MCP)**: Native integration with Claude / AGY MCP servers to query tools dynamically via standardized MCP tools.
- **Vector Embedding Hybrid Search**: Combining dense semantic embeddings with sparse string alias clustering for ultra-fast multi-tenant profiling.
- **Active Feedback Learning Loop**: Allowing domain admins to confirm or adjust detected schema quirks with 1-click approvals.

---

## 📄 License & Attribution

Designed and built for **Treelife AI Technical Assessment**.
