# 04 — Workflows

This file covers (A) the user journey step by step, (B) the internal job pipeline with states, (C) edge cases for messy files, and (D) key UI screens.

---

## A. End-to-end user journey

### Step 0 — Landing / first impression
- Hero: "Upload a spreadsheet. Get a dashboard in 60 seconds." Drag-drop demo box right on the landing page → anonymous **sandbox** (no signup) using a sample file or user's own file (anonymous uploads auto-deleted after 24h).
- Trust strip: "Your file stays private; AI sees only column names/stats" + sample gallery.

### Step 1 — Upload
1. User drags `sales_2026.xlsx` (or picks file / clicks "Try a sample").
2. Client validates extension/size locally; for anonymous users, limits enforced (e.g. 5 MB, CSV/XLSX only).
3. Progress bar → "Reading file…" → if multi-sheet Excel: **sheet picker** with preview (first 10 rows) → "Use this sheet".
4. Optional: "First row is headers" toggle + "Ignore top N rows" (auto-detected, user can override).
5. Anonymous users: after dashboard appears, banner "Save this dashboard → sign in" (OAuth/magic link), preserving the anonymous upload/dashboard.

### Step 2 — Processing (transparent progress)
Progress checklist UI (SSE or polling):
- ✔ Reading & cleaning data (rows × columns detected)
- ✔ Understanding columns & types
- ✔ Finding key metrics & charts (AI)
- ✔ Building your dashboard
Target: complete in < 30–60s; show a skeleton dashboard preview as widgets materialize.

### Step 3 — The "Aha" dashboard
Auto-generated layout (example for `sales_2026.xlsx` with date, region, product, revenue, units, profit):
- Header: editable dashboard title (AI suggests "Sales Overview — 2026"), dataset name, "Updated 23 Dec 2026", buttons: Share, Export, Ask AI, Add widget.
- Filter bar: date range (presets: This month/Last month/Last 90 days/All) + Region multiselect (+ optional top category filter).
- Row 1: 3–4 **KPI cards** — Total Revenue ₹1.24 Cr ▲ 12.4% vs prev period; Total Profit; Units Sold; Avg Order Value. Each with tiny sparkline if date exists and tooltip "How it's calculated".
- Row 2: **Line chart** Monthly Revenue trend (with area fill) | **Bar chart** Revenue by Region (top 8)
- Row 3: **Donut** Revenue share by Category | **Table** Top products with revenue, units, profit margin (+ CSV download)
- Insights card: 2–4 plain-English bullets with computed facts ("North region grew 18% MoM and contributes 34% of revenue"; "2 products account for 41% of sales").
- Data quality chip: "Data notes (2)" → missing values in `profit` for 12 rows; 3 duplicate order IDs. Never blocks the dashboard.

### Step 4 — Explore & edit
- **Filters** re-query widgets; loading skeletons per widget.
- **Widget menu**: Edit, Duplicate, Change chart type, Explain, Download CSV, Remove.
- **Side panel edit**: Dimension (select), Measure (select + agg sum/avg/median/count/min/max), time grain (day/week/month/quarter/year), sort (by value asc/desc), top N, legend, number format, colors.
- **Why this chart?** popover: "Date + sum(Revenue) is best shown as a line chart to see trend over time. [Learn more]"
- **Drag to reorder / resize** layout; add widget (+) → blank widget wizard or "Ask AI".
- Undo/redo (Ctrl+Z/Y), autosave indicator.

### Step 5 — AI refine ("Ask AI" side panel)
Examples:
- "Make revenue by region a horizontal bar chart" → updates that widget's type/options.
- "Show profit as a KPI" → adds KPI widget.
- "Filter to 2025 only" / "Show monthly sales by category" → adds dimension/breakdown or adjusts time grain.
- "Top 10 products by units" → updates table limit/sort/measure.
- "Add a chart of expenses by month" → new widget.
- "Why did revenue drop in March?" → analytical answer computed via SQL + LLM narrative (Phase 2; MVP answers using current widget data/aggregations only).
UI shows: applied changes summary, affected widgets highlighted, undo button; failures (e.g., ambiguous column) ask a clarifying question or refuse gracefully.

### Step 6 — Share / export
- Share → link settings: public read-only ON/OFF, expiry date, optional password, embed code (toggle allow); copy link.
- Viewers see read-only dashboard with filters; footer "Made with Mosaix".
- Export: PNG (per widget/full dashboard), PDF report (cover title + KPI + charts + insights + data notes), CSV of widget results.

### Step 7 — Refresh (next month)
- Dashboard → "Update data" → drop new file → auto schema match:
  - ✓ 7 columns matched automatically, 0 need attention, 1 new column `discount` (ignored, can add later)
  - Preview "New: 12,480 rows (was 11,200) · Range Jan–Nov 2026" → Confirm update
- Dashboard updates in place; old version accessible briefly ("Version history" Phase 2); broken/missing columns highlight the affected widgets with a mapping fix prompt.

### Step 8 — Return / pay
- Free limit hit → paywall modal with plan comparison + checkout (Razorpay/Stripe).
- Emails: signup magic link, "your dashboard is ready" (anonymous with link), weekly summary of active dashboards (opt-in), payment receipts.

---

## B. Internal job pipeline (state machine)

### Dataset version states
```
uploaded ──► ingesting ──► profiling ──► planning ──► materializing ──► ready
                │               │             │              │
                └───────────────┴─────────────┴──────────────┴──► failed (reason + user-safe message)
review_needed (sheet choice / header override / schema mapping on refresh)
```

| State | Worker job | Outputs |
|---|---|---|
| `uploaded` | — | `dataset_versions` row, storage object |
| `ingesting` | `ingest` | normalized Parquet, `dataset_columns`, `prep_log`, row/col counts |
| `profiling` | `profile` | per-column stats JSON, quality issues, roles |
| `planning` | `plan` | validated KPI/chart/filter plan JSON (or fallback), `ai_runs` row |
| `materializing` | `materialize` | dashboard + widget rows + layout; cached widget results |
| `ready` | — | Dashboard visible |
| `failed` | — | `error_code`, `error_message`, retry button |

Implementation: `jobs` table is source of truth for status; queue messages are `{job_id, type, dataset_version_id}`. Jobs are **idempotent** (safe retry), retries with backoff (max 3), dead-letter + Sentry. Progress published via SSE endpoint `/api/jobs/:id/stream` (or poll every 1s).

### Job: ingest
```
validate file meta → download from R2 to /tmp/{job} → sniff type
  → parse (CSV or Excel) → choose table + header
  → normalize columns → infer types → clean
  → write Parquet (R2) + dataset_columns rows + prep_log
  → update state profiling → enqueue profile
```

### Job: profile
```
load Parquet with Polars → per-column stats (sampled top values) 
  → quality rules → role classification → write dataset_profile
  → update state planning → enqueue plan
```

### Job: plan
```
build compact LLM input from columns/profile (mask samples)
  → call LLM (structured output, temp 0–0.2, JSON schema, timeout 25s)
  → validate (columns exist, agg valid, chart-type compatible, count limits)
  → if invalid: 1 repair attempt → else deterministic fallback planner
  → persist plan → materialize dashboard + widgets + layout
  → update state materializing → enqueue materialize
```

### Job: materialize
```
for each widget: compile SQL → run on DuckDB (timeout 5s) → store widget_cache result / error
  → generate insight bullets (compute facts first; optional LLM phrasing)
  → dashboard.status = ready; state=ready; notify SSE
```
If a single widget query fails: store widget-level `error` and keep dashboard ready (never fail whole dashboard for one widget unless plan is empty).

### Job: refine (on-demand)
```
load dashboard + columns → parse fast-path intents → else call LLM with patch schema
  → validate ops → apply to copy → compile/query affected widgets
  → if all good: persist new widget versions + log ai_run → return diff + reply
  → else: return friendly error + suggestions, no changes
```

### Job: refresh (new dataset version)
```
upload → ingest → profile → schema_match(old vs new columns)
  → if confident (all old logical columns mapped): auto proceed; else state review_needed (UI mapping)
  → create dataset_version; update dataset.current_version_id
  → recompile/query all widgets against new version (cache keyed by version → auto miss)
  → store per-widget success/error; dashboard.updated_at
```

### Job: export_pdf
```
worker opens /s/{token}?print=1 in Playwright (authenticated internal header/token)
  → wait network idle + charts rendered signal (window.__READY__)
  → page.pdf(A4 landscape) → upload R2 → return signed URL
```

---

## C. Edge cases & how we handle them

| Case | Handling |
|---|---|
| Header row not first (title/logo rows above) | Header-row detector; user override "Ignore first N rows" / toggle headers; preview in sheet picker |
| Merged cells in headers | Fill-forward merged top header + join with sub-header (`Region — North`) |
| Multi-sheet workbook | Sheet picker with previews; pick one table for MVP; warn if other sheets look like related tables |
| Multiple tables on one sheet | MVP: pick largest contiguous block, warn user; Phase 2: table splitter |
| Empty rows/columns, footer totals row | Drop empty; detect total/summary rows (keywords `total`, `grand total`, bold/summary position, blank dimension with measure) and exclude with note in data notes |
| Numbers stored as text (`"1,234.50"`, `"₹ 1,20,000"`, `"12%"`) | Parsing pipeline strips separators/currency/percent; if parse success ≥90% treat numeric, else keep text + flag |
| Dates as text, mixed formats, DD/MM vs MM/DD | Try ISO → day-first for IN locale → US; if ambiguous/conflicting, keep as text + quality flag; UI lets user fix format in "Fix column" (Phase 1.5) |
| Excel serial dates | Handled by calamine as datetimes; numeric-only dates flagged |
| Duplicate column names | Deduplicate internal names, keep display labels (`Revenue`, `Revenue (2)`) |
| Negative numbers in parentheses `(1,200)` | Parse as negative for finance exports (record in prep_log) |
| Currency mismatch / multiple currencies | Detect per-column; if mixed symbols, flag; KPI formatted with dominant currency + note |
| High-cardinality text (invoice no, email) | Role `id`/`high_card_text`; excluded from auto charts; still available for table/filter |
| Single numeric column only | KPI + histogram + box stats; message "upload more columns for richer dashboard" |
| No numeric columns | Show frequency tables / counts / date histogram; clear message |
| Very wide file (500+ columns) | Cap auto-plan to relevant columns (numeric + low-card dims + date); warn about ignored columns |
| Large file (> limit) | Clear plan-based upsell or suggest CSV/sample; never crash |
| Password-protected / corrupt Excel | User-friendly error "This file seems password-protected or corrupted" |
| CSV delimiter/encoding weird (semicolon, cp1252, UTF-16) | Sniff + chardet fallback |
| PII-looking columns (email, phone, Aadhaar/PAN, name) | Mask in LLM samples; warning badge; never printed in logs |
| Duplicate rows | Quality note; don't drop automatically (may be legitimate) |
| Zero variance column (constant) | Excluded from auto charts; listed in data notes |
| Timezone / date boundaries | Dates treated as date-only except explicit datetimes; month/quarter computed on local calendar values |
| New file missing a mapped column on refresh | Dashboard still loads; affected widgets show mapping prompt; others update |
| LLM returns garbage / times out | Schema validation + 1 repair → deterministic fallback planner; log `ai_fallback_rate` |
| AI refine ambiguous request | Ask clarifying question or reply with options; never guess destructively |
| Public link abuse / heavy queries | Rate limits per token/IP + query timeout; cached results |
| Localization | `en-IN` number grouping (1,23,456.78), ₹ formatting, lakh/crore compact (₹1.24 Cr); `en-US`/EU formats later; UI strings English first, i18n-ready |

---

## D. Screen map (MVP)

| Route | Purpose | Key components |
|---|---|---|
| `/` | Marketing landing + live demo upload | Hero dropzone, how-it-works, sample gallery, pricing teaser, FAQ |
| `/pricing`, `/templates`, `/privacy` | Marketing | Plan cards, sample dashboards |
| `/login` | Auth | Google + magic link |
| `/app` | Dashboard list | Cards with thumbnail, last updated, dataset name, new dashboard CTA |
| `/app/new` | Upload flow | Dropzone → sheet picker → progress checklist |
| `/app/dashboard/[id]` | Main dashboard (edit mode) | Filter bar, grid canvas, widget cards, refine panel, share/export menus |
| `/app/dashboard/[id]/data` | Dataset/data notes | Profile summary, quality issues, column list/edit, refresh upload |
| `/app/settings` | Account, plan, usage, delete data | Billing portal, usage meters, danger zone |
| `/s/[token]` | Public read-only share | Read-only dashboard, filters, minimal footer |
| `/embed/[token]` | Embed view (Phase 2) | Read-only without chrome |
