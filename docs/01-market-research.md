# 01 — Market Research

_Research date: 2026-12-23. Pricing/features captured from vendor pages fetched directly on this date. Prices change — re-verify before quoting publicly. See `08-sources.md`._

---

## 1. Problem space

People who work with spreadsheets (sales reports, inventory, expenses, leads, attendance, marketing exports, college data) want to **see trends, KPIs and breakdowns** without:

- learning DAX, SQL, data modeling, or a BI tool,
- paying per-seat enterprise prices,
- spending hours building charts manually in Excel / Google Sheets,
- uploading sensitive data to a heavy platform.

The job-to-be-done: **"I have this file. Show me what matters, let me tweak it, and let me share it."**

## 2. Market trends (qualitative, 2026)

1. **AI copilots everywhere in BI** — Power BI (Copilot / Fabric IQ), Metabase Metabot, Zoho Ask Zia, ThoughtSpot Spotter, Grafana Assistant, Julius, Powerdrill. AI is now table stakes; the differentiator is **how little setup the user needs** and **how much the output can be trusted/edited**.
2. **Spreadsheet-native AI** — Rows (now part of Superhuman), Quadratic, Julius, Powerdrill are turning spreadsheets/files into analysis workspaces. Most are **workspace- or chat-first**, not "dashboard as the product".
3. **Pricing pressure from free tiers** — Google Data Studio (formerly Looker Studio) is free for creators/viewers; Metabase OSS is free (AGPL); Grafana Cloud has a real free tier; Power BI Desktop is free. Users expect a generous free entry point.
4. **Per-seat fatigue** — Heavy BI is priced per user ($14–$50+/user/mo). SMBs and agencies want a flat/usage-based affordable tool.
5. **Trust, explainability and privacy** — LLM hallucination and data privacy are top blockers; products win with grounded answers, "show your work", no-training policies, self-host/BYOK options.
6. **Embedded analytics & sharing** — Public links, embeds, scheduled PDF/email snapshots are how dashboards reach non-analysts (clients, managers, stakeholders).

> Market-size numbers were not re-verified in this session because the web-search API was unavailable; treat any external "$X B by 2030" figure as unverified until a primary source is checked.

## 3. Competitor landscape

### 3.1 Traditional / enterprise BI

| Product | Captured facts (2026-12-23) | Strengths | Weakness for our user |
|---|---|---|---|
| **Microsoft Power BI / Fabric** | Free desktop/account; **Pro $14/user/mo** (paid yearly); **Premium Per User $24/user/mo**; Embedded variable; Copilot/Fabric IQ, dataflows, 8–48 refreshes/day | Ubiquitous, Excel integration, deep modeling, cheap-ish per seat | Needs desktop/modeling/sharing licenses; heavy for a quick file→dashboard; per-user cost stacks for teams |
| **Tableau** | Pricing page blocked our fetch (403); known to be premium per-seat (Creator/Explorer/Viewer tiers) | Best-in-class visualization, enterprise trust | Expensive, steep learning curve, overkill for one spreadsheet |
| **Google Data Studio (Looker Studio)** | **Free** for creators & viewers; **Data Studio Pro $9/user/project/month**; 1,400+ connectors; drag-and-drop manual editor; BigQuery conversational agents | Free, collaborative, easy sharing, Google ecosystem | **Manual** report building; no "upload file → auto dashboard"; Google-centric |
| **Zoho Analytics** | **Free plan: 2 users, 10K rows, 5 workspaces, unlimited reports**; 15-day trial; paid Basic/Standard/Premium/Enterprise by users + rows + AI credits (10K–100K/month), 80+ chart types, 50+ app connectors, Ask Zia agents, Auto Analysis (auto-generated reports), BYOK LLM | Cheap entry, broad connectors, AI agents, India-friendly pricing | Zoho ecosystem/UI feel, row caps, tier complexity; still a classic BI setup flow |
| **ThoughtSpot** | **Essentials from $25/user/mo** (10–50 users, 25M rows); **Pro $50/user/mo** (agents, MCP); Enterprise custom; 14-day trial; Spotter conversational agent; dashboard/visualization agent | Strong NL query + agents, enterprise governance | Per-user price and sales-led, not self-serve SMB file upload |
| **Qlik / Domo / Sisense** (not fetched) | Enterprise BI suites | Governance at scale | Cost/complexity |

### 3.2 Developer / open-source BI

| Product | Captured facts | Strengths | Weakness for our user |
|---|---|---|---|
| **Metabase** | **Open source (AGPL) free** self-hosted; Starter **$100/mo for 5 users + $6/user/mo** (~$1,080/yr); Pro **$575/mo for 10 users + $12/user** (~$6,210/yr); Enterprise from **$20K/yr**; CSV upload + built-in storage add-on **from $2/mo per 1M rows (1M free)**; **Metabot AI** BYOK free or managed **$3.75/1M tokens** (first 1M free); transforms $0.01–$0.02/run; 14-day trial | Polished, huge community, good SQL + visual query builder, dashboards, embedding | Needs a database/connection setup, still a BI tool the user must drive; cloud starts at $100/mo; not "drop a spreadsheet, get a finished dashboard" |
| **Grafana / Grafana Cloud** | Free tier (3 users, 10k metrics series, 50GB logs), **Pro from $19/mo + usage** ($8/active user for visualization), Enterprise $25K+/yr; Grafana Assistant AI, OSS self-host | Best for metrics/observability dashboards | Built for time-series/devops telemetry, not arbitrary business spreadsheets |
| **Apache Superset / Redash / Lightdash** (not fetched) | OSS, SQL-driven | Free, flexible | Setup + SQL skills required |

### 3.3 AI data-analysis / spreadsheet products (closest to "upload file, AI does analysis")

| Product | Captured facts (2026-12-23) | What it is | Gap vs us |
|---|---|---|---|
| **Julius AI** | Free tier; **Plus $20/mo**, **Pro $45/mo**, **Business $450/mo** (50 team members), Enterprise custom; credits 2,000–60,000/mo; 7-day file storage on lower tiers; analyzes files, makes charts, **reports & dashboards**, presentations, websites, images, video; connectors Snowflake/BigQuery/Postgres (paid); SOC 2 Type II on higher tiers | Broad AI workspace; chat/analysis-first | General-purpose assistant, credit-based, chat output; dashboard is one of many outputs, not a structured repeatable product with share/refresh workflow |
| **Powerdrill Bloom** | Free (1,000 daily credits); **Pro ~$13.27–16.58/mo** annual (was $199/yr); Plus ~$26.60–33.25/mo; Premium ~$132.67–165.83/mo; Team Pro per seat; upload Excel/CSV/PDF, insights/charts/summaries, slides/docs/sheets, 20 scheduled tasks; SOC2/ISO badges | AI data agent workspace with open data sources | Agent/credit workspace, chart/slide output, not "instant shareable dashboard from my file" |
| **Quadratic** | Free tier; paid plans (not shown on fetched page); sheets + docs + slides with AI agents, Python/SQL cells, up to 100M rows, live DB connectors, MCP, self-host; SOC2/HIPAA | AI-native spreadsheet/analysis suite | Power-user spreadsheet experience; learning curve; not zero-step auto-dashboard |
| **Rows** (joined Superhuman) | Free (5 AI tasks/mo, 1MB import); **Plus $8/user/mo** (5MB import); **Pro $79/mo + $8/user** (100MB); Enterprise custom; spreadsheet + AI + integrations | AI spreadsheet for teams | Spreadsheet-first; user still builds the analysis; file import size capped |
| **ChatGPT / Claude / Gemini data analysis** | Consumer subscriptions; upload CSV, get charts in chat | Ubiquitous, smart | Ephemeral chat output, no persistent editable dashboard, sharing, refresh, embed, or governance |
| **Excel Copilot / Google Sheets Gemini** (not fetched) | Bundled with M365/Workspace | Inside the tool people already use | Locked to their spreadsheet; not a shareable web product/dashboard layer |

### 3.4 Adjacent categories

- **BI embed/portal tools** (Zoho embedded analytics, Metabase embedding, ThoughtSpot embedded) — signal that sharing/embedding is a paid need.
- **Data quality / profiling** — Great Expectations, ydata-profiling — profiling reports matter for trust in auto-generated dashboards.
- **No-code app/dashboard builders** (Retool, Metabase, Looker Studio) — validate drag-and-drop demand, but still require manual assembly.

## 4. Where the gaps are (opportunity)

1. **No one owns "upload spreadsheet → finished, editable, shareable dashboard in under a minute" as a focused self-serve product.** Traditional BI needs setup; AI workspaces are chat-first and credit-metered.
2. **Microsoft/Google AI is locked inside their editors** — a neutral, file-first web product works for any CSV/XLSX.
3. **Messy real-world spreadsheets are underserved**: multi-sheet Excel, title rows above headers, merged cells, Indian date/number formats (DD/MM/YYYY, lakh/crore), currency symbols, percentage strings, blank rows, duplicate headers. Handling this well is a real moat.
4. **Explainability & editability**: chat tools produce a chart you can't easily tweak or trust. An editable structured dashboard with "why this chart" + natural-language edits is a clear step up.
5. **Repeatability**: users don't upload once. Monthly sales exports should refresh the same dashboard across uploads (schema-mapped refresh). Few competitors make this dead simple for files.
6. **Pricing gap for SMBs/agencies/students**: tools jump from free (manual) to $100/mo (Metabase cloud) or $14–50/user/mo (Power BI/ThoughtSpot). A $15–29/mo file-first product with generous free tier fits.
7. **Local-first privacy**: "process in your browser / delete after analysis / AI never sees full data" is a strong differentiation for sensitive spreadsheets.

## 5. Target segments (beachheads)

| Segment | Example files | Willingness to pay | Why us |
|---|---|---|---|
| **Small business owners / managers** (retail, D2C, services) | Sales export, inventory, expenses, leads | Medium ($10–30/mo) | Excel-native, no analyst, need monthly dashboard |
| **Agencies / freelancers / consultants** | Client marketing exports, ad spend, SEO reports | High ($20–50/mo, per-client embeds) | Share branded dashboards with clients; schedule reports |
| **Sales / operations / HR teams in SMBs** | CRM exports, pipelines, attendance, payroll sheets | Medium–High | Quick dashboards without BI tickets |
| **Students / educators / researchers** | Survey results, lab data, college admin data | Low direct, high acquisition volume | Free tier, viral sharing, portfolio demo |
| **Ops/finance analysts (upgrade path)** | Multi-file joins, DB connectors | High later | Grow into them after activation |

Primary launch beachhead recommendation: **agencies/freelancers + small business owners** who already export spreadsheets and need client/management dashboards.

## 6. Competitive positioning snapshot

```
                 HIGH SETUP / ENTERPRISE
                          ▲
        Power BI ●        ● Tableau       ● ThoughtSpot
        Zoho ●            ● Qlik/Domo
        Metabase ● (cloud/self-host)
                          │
   MANUAL ────────────────┼──────────────── AUTOMATIC / AI
                          │
   Data Studio ●          │        ★ Mosaix (target)
   Grafana ●              │        ● Julius / Powerdrill (chat-first, generic)
   Rows ● Quadratic ●     │        ● ChatGPT/Claude analysis (ephemeral)
                          ▼
                 LOW SETUP / SELF-SERVE
```

**Our quadrant: low setup + automatic + structured editable dashboard + shareable + affordable.**
