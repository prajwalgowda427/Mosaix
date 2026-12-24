# 03 — Architecture

## 1. Architecture principles

1. **Boring, managed, solo-friendly** — one repo, one database, one queue; avoid microservices sprawl.
2. **AI does semantics, deterministic code does numbers** — LLM never computes values or writes raw SQL; it outputs validated JSON specs. SQL is compiled from specs.
3. **Validate → compile → cache → render** — every chart has a spec and a cached result.
4. **Tenant isolation everywhere** — every row and storage key scoped to `workspace_id`.
5. **Progressive scale** — DuckDB files per dataset version handle 100k–1M rows cheaply; move to Postgres/ClickHouse/warehouse only when needed.
6. **Privacy by default** — LLM sees schema, stats, masked samples; raw files stay in our storage.

## 2. High-level system diagram

```
                          ┌───────────────────────────────────────────┐
                          │        Browser (Next.js / React)          │
                          │ Landing • Upload • Dashboard • Editor     │
                          │ AI Refine panel • Share view              │
                          │ ECharts • TanStack Query • dnd-kit        │
                          └───────────────┬───────────────────────────┘
                                          │ HTTPS (REST/JSON + SSE for job status)
                          ┌───────────────▼───────────────────────────┐
                          │      Next.js App (API / BFF / Auth)       │
                          │  • Auth (Better Auth / NextAuth)          │
                          │  • CRUD: dashboards, widgets, shares      │
                          │  • Signed upload URLs, plan limits        │
                          │  • SSE job progress, Stripe/Razorpay      │
                          └───┬───────────┬───────────────┬───────────┘
                              │           │               │
                   enqueue    │           │ read/write    │ presigned upload
                              ▼           ▼               ▼
                     ┌─────────────┐ ┌───────────┐ ┌─────────────────┐
                     │ Job Queue   │ │ Postgres  │ │ Object Storage  │
                     │ Redis +     │ │ (Neon /   │ │ (Cloudflare R2  │
                     │ BullMQ      │ │ Supabase) │ │  / S3)          │
                     └──────┬──────┘ └───────────┘ │ raw uploads,    │
                            │                       │ parquet, duckdb,│
                            │                       │ exports         │
                    ┌───────▼────────────────┐      └────────▲────────┘
                    │  Python Worker(s)      │               │
                    │  FastAPI + RQ/Celery?  │───────────────┘
                    │  ─ ingest/parse        │
                    │  ─ normalize → Parquet │
                    │  ─ profile (Polars)    │
                    │  ─ DuckDB query engine │
                    │  ─ AI planner + refine │─────── HTTPS ───► LLM API
                    │  ─ narrative generator │      (OpenAI/Anthropic/
                    │  ─ export (Playwright?)│       Gemini; provider adapter)
                    └────────────────────────┘
```

> Simpler MVP variant: put ingest/profile/query inside a Node worker using DuckDB Node bindings + `xlsx`/`exceljs`. Recommended: **Python worker** — mature data stack (`polars`, `duckdb`, `openpyxl`, `python-calamine`, `chardet`) saves weeks on messy files.

## 3. Recommended tech stack

| Layer | Choice | Why / alternatives |
|---|---|---|
| Frontend | **Next.js (App Router) + TypeScript**, React Server Components where useful | Fast DX, SEO landing pages + app in one repo; Vercel or self-host on VPS |
| UI | **Tailwind CSS + shadcn/ui + lucide-react** | Polished fast; accessible primitives |
| Charts | **Apache ECharts** (`echarts-for-react`) | Rich, performant, good tooltips/export; alternative: Recharts (simpler), Plotly (heavier) |
| State/data | **TanStack Query** + Zustand (dashboard edit state + undo stack) | Cache, optimistic updates |
| Grid editor | **react-grid-layout** or **dnd-kit** custom | Resizable/draggable dashboard grid; keep layout deterministic (12-col grid) |
| App backend | **Next.js Route Handlers / Server Actions** (or Hono/Fastify if standalone) | Auth, webhooks, plan limits, SSE |
| Auth | **Better Auth** or **Auth.js (NextAuth v5)** with Google + email magic link | Later: org invites, roles |
| Database | **Postgres** (Neon serverless or Supabase) + **Drizzle ORM** (or Prisma) | JSONB for specs; Postgres for app metadata |
| Queue | **Redis + BullMQ** (Upstash Redis) or **pg-boss** (Postgres-only) for MVP | pg-boss = one less service; BullMQ = richer UI/retries |
| Worker | **Python 3.12 + FastAPI (internal only) + Polars + DuckDB + openpyxl/python-calamine + chardet + pandas (fallback)** | Parsing Excel mess, profiles, SQL execution; callable via HTTP from worker/queue |
| Query cache | Per-dataset-version **DuckDB file** in R2 + in-memory result cache keyed by `hash(spec + dataset_version + filters)` (Postgres JSONB or Redis) | Fast; 100k–1M rows easy; re-materialize on new version |
| File storage | **Cloudflare R2** (zero egress) or S3/B2; signed PUT/GET | Cheapest for exports/embeds |
| LLM | Provider adapter: default **Claude Haiku/Sonnet class or GPT-4.1-mini/Gemini Flash class** via structured JSON output; optional BYOK later | Store model, tokens, cost, prompt hash per run; cheap model for planner, stronger for narrative |
| PDF export | **Playwright** worker screenshot of shared dashboard route, or client-side `html2canvas` + jsPDF (lower fidelity) | Server-side Playwright for quality; queue job |
| Payments | **Razorpay** (India) + **Stripe** (global) or Lemon Squeezy (merchant of record) | Stripe + Razorpay via a thin adapter; start with one |
| Analytics | **PostHog** (events, funnels, session replay opt-in) or Plausible + custom events | Track activation funnel |
| Observability | **Sentry** (front + worker), structured logs (pino/loguru), uptime check | Alert on job failure rate |
| Email | **Resend / Postmark** | Magic links, share invites, scheduled reports |
| Deployment | Frontend+API on **Vercel/Fly.io**; Python worker as a **Docker** service on **Fly.io/Railway/Render** + queue; R2 + Neon | Keep worker as a container; scale workers independently |

### 3.1 Why DuckDB (not Postgres tables per user)
- Each uploaded dataset is stored as **Parquet** (typed/cleaned) and queryable via DuckDB **directly from Parquet** (httpfs or downloaded to worker) → no ETL into app DB.
- Fast analytical scans/aggregations over 100k–1M rows; supports dates, time bucketing, median/quantile, JSON.
- Per-dataset isolation: DuckDB database file or open DuckDB with `read_parquet('...')`; no risk of one user's SQL touching another table because SQL is **compiled by us**, parameters whitelisted, and file path scoped to the dataset version.
- Scale path: if datasets exceed ~5M rows/query concurrency, move hot data to ClickHouse/BigQuery or pre-aggregate rollups.

## 4. Data pipeline (deep dive)

### 4.1 Upload
- Client asks API for upload URL: `POST /api/uploads/presign {filename, size, contentType}` → validates plan limits → returns signed PUT URL + `file_id`.
- Client PUTs file to R2; calls `POST /api/files/:id/complete` → creates `dataset` + `dataset_version(status='uploaded')` + enqueues `ingest` job.
- Limits: size (plan), row/col caps, MIME sniffing (not just extension), reject macros? `.xlsm` parse values only (never execute), password-protected workbooks → clear error message.
- Security scan: ClamAV optional; at least block executables, zip-bomb guards (max uncompressed size, max sheets).

### 4.2 Ingest & parse (Python)
1. **Detect format**: CSV/TSV/XLSX/XLS (Phase 1 CSV+XLSX).
2. **CSV**: encoding detect (UTF-8/BOM, UTF-16, cp1252, latin-1), delimiter sniff (`, ; \t |`), quote handling, skip fully blank lines.
3. **Excel**: use `python-calamine` (fast, handles merged cells reasonably) with `openpyxl` fallback; list sheets with visible/hidden, dimensions, preview rows.
4. **Table & header detection**: for each sheet pick the largest contiguous non-empty block; find header row: score candidate rows (low numeric ratio, high unique text, followed by consistent types in next rows). Handle title rows/footers/merged headers (join cells, fill-forward merged labels). Detect multiple tables in a sheet (Phase 2; for MVP take first and warn).
5. **Normalize columns**: trim whitespace, normalize unicode, dedupe names (`col`, `col_2`), keep original display name + `snake_case` internal name; cap to e.g. 200 columns.
6. **Type inference** (per column, sampled then full pass):
   - integer, decimal, percent (string `%`), currency (₹ $ € £, `Rs.`, `INR`, parentheses negatives), date, datetime, boolean, text, category/lookup, ID-like, geo hints (country/state/city/pincode).
   - Date parsing: try ISO first, then locale patterns with **day-first preference for IN/UK** when ambiguous; handle Excel serial dates (from calamine they come as datetime); numeric `YYYYMMDD`; reject mixed formats gracefully (mark column as text + flag).
   - Number parsing: strip thousand separators (`1,23,456.78` Indian and `123,456.78` Western), currency symbols, `%`, trailing `Dr/Cr` if flagged later.
   - **Indian numbering**: detect lakh/crore strings (`1.2 L`, `₹3.4 Cr`) → numeric value in base units, remember display format.
   - IDs: high-cardinality integer columns like `invoice_no` should NOT be measures (flag by name + uniqueness + not monotone summable).
7. **Clean**: drop fully-empty rows/cols; trim text; standardize missing tokens (`NA`, `N/A`, `-`, `null`, blank) → NULL (configurable); do not silently alter values. Record every action in `prep_log` (shown in data quality panel).
8. **Output**: typed Parquet (`parquet/{workspace}/{dataset_version}.parquet`) + optional DuckDB file; column metadata JSON.

### 4.3 Profiling
For each column compute (Polars):
- count, nulls %, distinct count (+ approx for high-card), numeric: min/max/mean/median/std/sum/zeros/negatives, date: min/max/granularity guess, text: avg/max length, top 10 values + frequencies, sample values (masked if PII-like).
Dataset level: rows, cols, memory, duplicate full rows, duplicate keys, date coverage, data-quality issues list with severity + human message + suggested fix.
Classify roles deterministically:
- `date` if date/datetime; `measure` if numeric and not ID-like and name not in ID keywords and distinct ratio sane; `id` if name matches id/no./code/invoice/order/phone/pincode/zip or near-unique integers; `dimension` otherwise (low/medium cardinality text/bool/geo); `high_card_text` (excluded from auto charts except table/search).

### 4.4 AI planning (semantic layer)
- **Input to LLM**: dataset summary: file name, sheet name, columns [{name, display_name, role, logical_type, stats compact, top_values, sample_masked}], locale, max widgets. No raw full dataset, no more than ~6–12k tokens.
- **LLM task**: choose KPI cards (title, measure, aggregation, format, comparison period if date present), charts (type, dimension, time grain, measures, agg, sort, limit, title, short rationale), filters (date range + top 1–2 useful dimensions), 2–3 insight bullets **as templates with computed facts injected later** (or ask for observations only from provided profile; numeric values filled by code).
- **Output**: strict JSON per schema (`planner-output.schema.json`), validated with Zod/Pydantic: every referenced column must exist; aggregation allowed only on measures; chart type must be valid for data shape; limits sane. On failure: repair prompt (1 retry) → then **rule-based fallback planner** (template rules) so a dashboard always renders.
- **Rule-based fallback**: date+measure → line (time grain auto); dimension(low cardinality)+measure → bar top N; 2 measures → scatter/table; share-of-total with ≤6 categories → donut; always KPI cards for top measures (sum/mean based on role); filters = date + top dimension.
- **Layout**: planner returns ordered widget list; frontend packs into 12-col grid (KPIs 3 cols, charts 6 or 12, table 12).

### 4.5 Query compilation & materialization
- Spec → SQL compiler (Python, pure functions, unit-tested):
  - `SELECT date_trunc('month', "order_date") AS x, SUM("revenue") AS y FROM read_parquet($path) WHERE ... GROUP BY 1 ORDER BY 1 LIMIT ...`
  - Identifiers come from verified column metadata mapped to safe physical names in Parquet; filters parameterized; filter values validated against column type; no string interpolation of user input into SQL (use prepared params / escaped literals).
- Execute on DuckDB against the dataset-version Parquet; enforce timeout (e.g. 5s) and row limits; results cached in Postgres table `widget_cache` (or Redis) keyed `dataset_version_id + spec_hash + filters_hash` with TTL=infinity for that version.
- **Filters**: dashboard filter state included in spec hash; query per widget with filter WHERE clauses. For speed, each widget = 1 aggregated query (small results).
- **Table widget**: paginated LIMIT/OFFSET or server-side row window.

### 4.6 Frontend rendering
- Dashboard route loads dashboard + widgets + cached results (or requests computation for stale/missing cache → SSE/WebSocket `widget_updated` or simple refetch polling).
- ECharts config generated from spec + result (formatters for currency/INR compact/percent/date).
- Grid: 12 columns, row height 80px; each widget has layout `{x,y,w,h}`; responsive stacking on mobile.
- Optimistic UI for edits; undo/redo stack of dashboard JSON snapshots in Zustand (client) + persisted versions on save (debounced PATCH).

### 4.7 AI refine (natural-language edits)
- User message + current dashboard JSON (compact) + schema columns → LLM must return JSON `{ops:[{op:'update_widget'|'add_widget'|'remove_widget'|'set_filter'..., widget_id, patch:{...}}], reply:"..."}`.
- Validate ops against schema/columns/chart compatibility; apply to temp state; compile+query affected widgets; if any fails → reject with friendly message, no partial corruption.
- Save `ai_refine` log; show undo. Common intents can also bypass LLM with regex fast-paths ("top 10", chart type switches) for speed/cost.

### 4.8 Sharing, export, refresh
- **Share**: `shares` table token (random 22+ chars), scope dashboard, expires_at, optional password hash (argon2), revoked_at; public route `/s/:token` loads read-only dashboard; queries executed with token's dashboard scope only; rate-limited. Embeds: `/embed/:token` with `X-Frame-Options`/CSP allowing framing, optional domain allowlist (Phase 2).
- **Export**: client-side PNG per widget via ECharts `getDataURL`; PDF via Playwright rendering `/s/:token` print view in worker → R2 signed link; CSV result per widget.
- **Refresh (re-upload)**: user picks "New version" → upload → ingest → **schema matching**: match old columns to new by exact internal name → normalized name → fuzzy (Levenshtein/rapidfuzz on display names) + type compatibility; auto-map if confident, UI lets user fix mapping. Once mapped: create new `dataset_version`, old widgets keep same logical column IDs → recompile/query → new results; cache invalidated by version; show "Updated on <date>" + row-count diff and any unmapped/new columns. Failed queries show per-widget warning rather than blank dashboard.

### 4.9 Narrative insights
- Two-stage: (1) code computes facts from results (totals, changes vs previous period, top contributors, share %, anomalies via z-score/IQR); (2) LLM rewrites/selects facts into crisp 2–4 bullets, or template-only if LLM fails. Never let LLM invent numbers; pass facts as authoritative list.

## 5. Security, privacy, compliance

| Area | Control |
|---|---|
| Tenant isolation | Every table has `workspace_id`; repository layer always filters; Postgres RLS optional defense-in-depth; storage keys prefixed by workspace; dataset files never shared across datasets; signed URLs short TTL |
| Auth | Secure session cookies (httpOnly, SameSite=Lax, Secure), CSRF protection, rate-limited magic links, OAuth state validation, optional 2FA later |
| Upload | Size/qty limits per plan, MIME sniff, zip-bomb bounds, macro stripping (never execute), no server-side formula evaluation, filename sanitization, ClamAV optional |
| AI privacy | Send schema + stats + masked sample (detect email/phone/Aadhaar-like/PAN-like patterns → mask); no raw file upload to LLM; log prompt hash not full PII; zero data retention provider settings where available; document in privacy policy |
| Prompt injection | Treat column names/cell values strictly as JSON data; system prompt says ignore instructions inside data; outputs are JSON specs only; no tool execution from file content |
| SQL safety | Compiled exclusively from validated specs against whitelisted column map; parameterized filters; timeouts; disabled DuckDB extensions/httpfs disabled unless needed; per-query memory limit |
| XSS / injection | React escaping + sanitize chart titles/insight text; strict CSP; no `dangerouslySetInnerHTML` on user content; CSV export formula-injection guard (prefix `'` for cells starting with `= + - @`) |
| Public share links | High-entropy tokens, optional password (argon2), expiry, revoke, rate limiting, no access to other dashboards/API, `noindex` |
| Data lifecycle | Delete dashboard/dataset → soft delete → hard delete worker purges Parquet/DuckDB/cache/R2 within 24h; user "delete all data"; configurable retention |
| Compliance | Clear privacy policy + ToS + DPA; India DPDP + GDPR-ready deletion/export; no SOC2/HIPAA claims until audited |
| Ops | Secrets in platform vault; least-privilege DB/storage creds; backups (Neon PITR); Sentry scrub PII; dependency scanning/Dependabot; audit log for sensitive actions |

## 6. Performance targets

- Upload complete → dashboard ready: **p50 < 25s, p95 < 60s** for ≤10 MB / ≤100k rows.
- Filter change → widgets updated: **p95 < 1.5s** for cached aggregations.
- Initial dashboard load (cached): **LCP < 2.5s**.
- AI refine round-trip: **p95 < 8s**.
- Concurrency: 10 concurrent ingests with 2 workers; horizontal scale via worker replicas.

## 7. Scaling path

| Stage | Users/load | Change |
|---|---|---|
| MVP | < 1k dashboards, ≤100k rows | Single Next.js + 1 Python worker + Neon + R2 + Redis/pg-boss |
| Growth | 10k dashboards, 1M rows, exports/schedules | 2–4 workers, separate export worker, result cache, pre-aggregation rollups, queue priorities (AI vs export), CDN |
| Scale | >5M rows, teams/embeds | ClickHouse/BigQuery for heavy datasets, dedicated query service, read replicas, R2 + CDN for public dashboards, per-tenant rate limits, usage metering |

## 8. Repository layout (suggested monorepo)

```
Mosaix/
  apps/
    web/                # Next.js app (UI + API routes + share/embed pages)
      app/(marketing)/  # landing, pricing, templates, blog
      app/(app)/        # dashboard list, upload, dashboard/[id], settings
      app/s/[token]/    # public share
      app/api/          # route handlers
      components/       # ui (shadcn), charts, dashboard-grid, upload-dropzone, refine-panel
      lib/              # api client, auth, formatters, spec types (zod)
   services/
    worker/             # Python FastAPI internal service + queue consumer
      app/main.py       # internal HTTP endpoints (ingest/profile/query/plan/refine/export)
      app/ingest/       # csv_reader, excel_reader, header_detect, type_infer, clean
      app/profile/      # profiler, roles, quality
      app/sql/          # spec compiler, duckdb runner, cache helpers
      app/ai/           # prompts, schemas, provider adapter, validator, fallback planner
      app/export/       # playwright pdf, png
      tests/            # fixtures of messy files + golden expectations
  packages/
    shared/             # shared JSON schemas (widget spec, planner output), types
  docs/                 # this planning folder (or keep in E:\dashboard-builder)
  docker-compose.yml    # postgres, redis, worker, web for local dev
  .github/workflows/    # CI: typecheck, lint, pytest, playwright e2e
```

## 9. Local development

- `docker compose up` → Postgres 16, Redis 7, worker (Python), web (Next.js dev), MinIO (S3-compatible local storage), Mailpit (email).
- Seed script creates demo user + sample datasets (sales, marketing, inventory, attendance, messy Indian Excel).
- `.env.example`: DATABASE_URL, REDIS_URL, S3_*, LLM_API_KEY, LLM_MODEL, AUTH_SECRET, GOOGLE_CLIENT_ID/SECRET, STRIPE_*, RAZORPAY_*, R2_*, SENTRY_DSN.

## 10. Cost-aware choices for MVP

- Free/cheap tiers: Neon free/Launch ($19), R2 ~$0.015/GB-month, Upstash Redis free/$10, Fly.io/Railway worker ~$5–20, Vercel Hobby/Pro $0–20, Resend free 3k emails.
- Use **small/cheap LLM** for planner (structured output) and only escalate if validation fails; batch/caching by schema hash so identical schemas cost $0.
- Limit free plan rows/size/AI actions; queue exports to avoid Playwright cold costs on every request.
