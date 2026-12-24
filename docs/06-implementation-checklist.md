# 06 — Implementation Checklist

Legend: `[ ]` todo · **P0** = required for MVP launch · **P1** = should have before public launch · **P2** = after launch.

---

## EPIC 0 — Foundation (Week 1)
- [ ] P0 Monorepo init: `apps/web` (Next.js TS, App Router, Tailwind, shadcn/ui), `services/worker` (Python 3.12, FastAPI, uv/poetry), `packages/shared` (JSON schemas, types)
- [ ] P0 Local `docker-compose`: Postgres 16, Redis 7, MinIO, Mailpit, worker, web
- [ ] P0 Env/secret management + `.env.example`; config validation at boot
- [ ] P0 Postgres + Drizzle ORM setup; migration workflow; core tables from `05-data-model-and-api.md`
- [ ] P0 Object storage abstraction (R2/S3/MinIO) with signed PUT/GET
- [ ] P0 Auth: Google OAuth + email magic link (Better Auth / Auth.js); session cookies; protected `/app/*` routes
- [ ] P0 App shell: sidebar/topbar, workspace context, empty states, toast system, error boundary
- [ ] P0 Queue setup: `jobs` table + BullMQ or pg-boss; worker consumer skeleton with idempotency + retries
- [ ] P0 CI: lint, typecheck, pytest, build; preview deploy; Sentry on web + worker
- [ ] P0 Design tokens: color palette, typography, chart palette (colorblind-safe, consistent category order)
- [ ] P0 Seed script: demo user, 5 sample datasets (clean sales CSV, messy Indian Excel with title rows + DD/MM/YYYY + ₹ lakh strings, marketing export, inventory with duplicates, attendance)

## EPIC 1 — Upload, ingest & parsing (Week 1–2)
- [ ] P0 Landing-page dropzone → anonymous sandbox upload (rate-limited, 24h auto-delete)
- [ ] P0 Presign + direct-to-R2 upload with progress; client validation (ext, size) + server validation (magic bytes, size, plan limit)
- [ ] P0 CSV reader: encoding detect (UTF-8/BOM, UTF-16, cp1252, latin-1), delimiter sniff, quotes, blank-line skip
- [ ] P0 Excel reader (`python-calamine` + `openpyxl` fallback): list sheets, hidden sheets, preview 10 rows, sheet picker UI
- [ ] P0 Table region detection (largest contiguous block) + **header-row detection** with user override (first row headers toggle, ignore top N rows)
- [ ] P0 Merged-cell/header cleanup, multi-row header join
- [ ] P0 Column normalization: trim, unicode normalize, dedupe names, map to safe physical names
- [ ] P0 Type inference: int, decimal, currency, percent, date, datetime, boolean, text; identifier detection
- [ ] P0 Number parsing: thousand separators (Western + Indian), currency symbols (₹ $ € £ Rs INR), parentheses negatives, `%`, lakh/crore abbreviations
- [ ] P0 Date parsing: ISO, DD/MM/YYYY day-first (IN), MM/DD fallback, Excel serial dates; ambiguous → text + issue
- [ ] P0 Missing-token standardization (configurable), drop empty rows/cols, footer/total-row detection
- [ ] P0 Output typed Parquet + `dataset_columns` + `prep_log`
- [ ] P0 Job progress via SSE; friendly failure messages + retry (corrupt, password-protected, too big, empty)
- [ ] P1 "Fix column" UI: user changes type/date format/header choice → re-run ingest without re-upload
- [ ] P1 Zip-bomb/uncompressed-size guard, max sheets/columns caps
- [ ] P2 Multi-table sheet splitting, `.xls`, JSON, Google Sheets import, PDF table extraction

## EPIC 2 — Profiling & data quality (Week 2)
- [ ] P0 Per-column stats: count, null %, distinct, numeric min/max/mean/median/sum, date min/max, top 10 values, samples
- [ ] P0 Role classification: measure / dimension / date / id / high_card_text / geo (heuristics + keyword lists)
- [ ] P0 PII detection (email, phone, Aadhaar/PAN-like, names) → mask samples + `is_pii` flag + warning
- [ ] P0 Quality rules: missing %, duplicate rows, constant columns, ID-like numeric, mixed date formats, negative values in quantity-like columns
- [ ] P0 Quality issues persisted + "Data notes" panel UI
- [ ] P0 Handle: single numeric column, no numeric columns, wide files (cap auto-plan columns)
- [ ] P1 Suggested cleaning actions (one-click: drop empty columns, convert column type)
- [ ] P2 Outlier detection (IQR/z-score) surfaced in notes

## EPIC 3 — AI planner + deterministic fallback (Week 2–3)
- [ ] P0 Shared Zod/Pydantic schemas for planner input/output + widget specs (single source of truth in `packages/shared` + Python mirror)
- [ ] P0 Compact prompt payload builder (schema, stats, masked samples; token budget cap)
- [ ] P0 LLM provider adapter (one default + env switch); structured JSON output; timeout 25s; token/cost logging in `ai_runs`
- [ ] P0 Validator: columns exist, aggs valid for type, chart compatibility, limits/counts sane; detailed error paths
- [ ] P0 Repair retry (1x) then deterministic **fallback planner** (date+measure→line; dim+measure→bar top N; ≤6 cats→donut; KPIs for measures; filters)
- [ ] P0 Layout packer (12-col grid; KPIs 3×2, charts 6×5, table 12×5; avoid gaps)
- [ ] P0 Unit tests for validator + fallback with 5 sample datasets
- [ ] P0 Prompt-injection defense: data delimited as JSON, system instruction to ignore embedded instructions, output only validated JSON
- [ ] P0 Eval corpus: 20–30 real/anonymized messy files with golden assertions (valid plan, ≥1 KPI, ≥3 charts, <25s, fallback works)
- [ ] P1 Schema-hash caching of plans for identical schemas (cost saver)
- [ ] P2 Industry-aware planner hints (marketing, retail, HR/attendance, finance)

## EPIC 4 — Query engine (Week 3)
- [ ] P0 Spec → SQL compiler (pure functions): bar/line/area/pie/donut/kpi/table/histogram; time bucketing; filters; sort/limit
- [ ] P0 DuckDB runner: reads Parquet, parameterized filters, 5s timeout, row caps, memory limit
- [ ] P0 `widget_cache` keyed by `(dataset_version_id, spec_hash, filters_hash)`; store ok/error
- [ ] P0 KPI comparison (previous period) + sparkline query
- [ ] P0 Result normalizer → frontend payload shapes
- [ ] P0 API: `POST /api/dashboards/:id/query` with filter state
- [ ] P0 SQL safety tests (injection attempts via column values, weird column names, unicode)
- [ ] P1 CSV export per widget (formula-injection guard)
- [ ] P2 Rollup/pre-aggregation for large datasets

## EPIC 5 — Dashboard UI (Week 3–4)
- [ ] P0 Dashboard shell: title, dataset chip, updated date, actions (Share, Export, Ask AI, Add widget)
- [ ] P0 12-col responsive grid (react-grid-layout or dnd-kit); mobile stacking
- [ ] P0 KPI card: value, delta vs previous, sparkline, "how calculated" tooltip
- [ ] P0 Chart widget wrapper: title, menu, loading skeleton, empty state, error state + retry, height
- [ ] P0 ECharts configs: bar (grouped/stacked/horizontal), line, area, pie, donut, histogram, scatter (P1)
- [ ] P0 Table widget: sortable columns, formatted numbers, pagination/top-N, CSV download
- [ ] P0 Formatters: en-IN grouping (1,23,456.78), ₹ + lakh/crore compact (₹1.24 Cr), percent, compact numbers, dates
- [ ] P0 Tooltips, legends, axis labels, truncation, color palette
- [ ] P0 Filter bar: date range presets + custom, category multiselect; applies to all widgets
- [ ] P0 Insights card (computed facts → bullets)
- [ ] P0 "Why this chart?" popover (spec explanation + rationale)
- [ ] P0 Dashboard list page with cards, last updated, delete/duplicate
- [ ] P1 Full-dashboard PNG export (client) + individual chart download
- [ ] P1 Dark mode / dashboard theme options
- [ ] P2 More charts: combo, funnel, heatmap, gauge, map (country/state), pivot table

## EPIC 6 — Manual editing + undo (Week 4–5)
- [ ] P0 Widget edit side panel: title, chart type (compatible), dimension, time grain, measures/agg, sort/top N, horizontal/stacked, format
- [ ] P0 Add widget wizard (pick type + fields) + remove + duplicate
- [ ] P0 Drag reorder / resize layout with autosave (debounced PATCH)
- [ ] P0 Undo/redo stack (client snapshots + `dashboard_versions` persistence)
- [ ] P0 Optimistic updates + rollback on API error
- [ ] P1 Keyboard shortcuts, multi-select widgets, copy/paste widget
- [ ] P2 Comments / annotations

## EPIC 7 — AI refine chat (Week 5)
- [ ] P0 Side panel chat UI (messages, applied-changes chips, undo button, example prompts)
- [ ] P0 Fast-path intents (chart type switch, top N, horizontal, remove) without LLM
- [ ] P0 LLM refine prompt + patch schema (ops: update/add/remove widget, set title, add/remove filter)
- [ ] P0 Validator + dry-run query of affected widgets; rollback on failure; friendly errors
- [ ] P0 Persist `ai_runs` + dashboard snapshot; rate limit per plan (`usage_counters.ai_actions`)
- [ ] P0 "Why did revenue drop?" style questions → answer using computed aggregations (P1)
- [ ] P1 Multi-turn context, suggested follow-up chips
- [ ] P2 Proactive AI suggestions ("add profit margin KPI", anomaly alerts)

## EPIC 8 — Sharing & exports (Week 5–6)
- [ ] P0 Share modal: create/revoke link, expiry, optional password (argon2), allow-embed toggle
- [ ] P0 Public read-only page `/s/[token]`: filters work, no edit controls, footer branding, `noindex`
- [ ] P0 Public query API rate-limited + token-scoped
- [ ] P0 PNG export (per widget / full dashboard)
- [ ] P0 PDF export job (Playwright print view) with cover title, KPIs, charts, insights, data notes
- [ ] P1 Embed `/embed/[token]` + iframe snippet + domain allowlist
- [ ] P1 "Made with Mosaix" removal on paid plans
- [ ] P2 Scheduled email/WhatsApp reports, custom domain, client portals

## EPIC 9 — Refresh with new file version (Week 6)
- [ ] P0 "Update data" flow: presign + upload new file → ingest + profile
- [ ] P0 Schema matching (exact → normalized → fuzzy name + type check) + confidence
- [ ] P0 Mapping UI when `review_needed` (map old columns → new, skip new columns)
- [ ] P0 New `dataset_version`, recompile/re-query all widgets, per-widget error banners
- [ ] P0 Row count/date range diff preview before confirming
- [ ] P1 Version history list + restore previous version
- [ ] P2 Scheduled auto-refresh from connected sources

## EPIC 10 — Billing & plans (Week 6–7)
- [ ] P0 Plan limits enforced server-side (upload size/rows, dashboards count, AI actions, exports)
- [ ] P0 Usage counters + `/app/settings` usage meters
- [ ] P0 Checkout + webhook sync (pick one provider first: Razorpay for India or Stripe/Lemon Squeezy; add second later)
- [ ] P0 Paywall modal + upgrade CTA; free trial/credit
- [ ] P0 Billing portal link, cancel/downgrade handling (limits apply at period end)
- [ ] P1 Annual pricing, INR/PPP pricing, coupons/lifetime deals
- [ ] P1 Team plan seats + invite flow
- [ ] P2 Usage-based add-ons (extra AI credits/rows)

## EPIC 11 — Marketing site & onboarding (Week 7)
- [ ] P0 Landing page: hero with live upload demo, "how it works" 3 steps, sample gallery (before/after), pricing, FAQ, privacy note, footer
- [ ] P0 Sample datasets + one-click "Try a sample" without signup
- [ ] P0 Auth pages + post-login onboarding (upload CTA, sample)
- [ ] P0 Pricing page + plan comparison; checkout buttons
- [ ] P0 Privacy policy, Terms, Data processing note, cookie notice
- [ ] P1 Demo video (45s screen recording), template gallery pages, SEO meta/OG images
- [ ] P1 Docs/help center basics (how uploads are processed, formats supported, data deletion)
- [ ] P1 Referral/"made with" viral footer CTA
- [ ] P2 Blog/SEO content hub, affiliate program

## EPIC 12 — Security, reliability & ops (throughout, hardening Week 7–8)
- [ ] P0 Tenant isolation tests (cross-workspace access attempts on every route)
- [ ] P0 Rate limits: auth, upload, refine, public queries, exports
- [ ] P0 Share token entropy + hashing; password hashing; revoke works immediately
- [ ] P0 PII masking in LLM payloads; no raw content in logs; Sentry scrubbing
- [ ] P0 CSP/security headers, CSRF, secure cookies, XSS escaping of titles/insights
- [ ] P0 Upload guards: MIME sniff, zip-bomb, encrypted files, macros never executed
- [ ] P0 Delete flows purge R2 objects + DuckDB/Parquet + caches (+ scheduled purge worker)
- [ ] P0 Backups/PITR enabled; restore tested once
- [ ] P0 Job retries, dead-letter, Sentry alerts; uptime monitor; error budget basics
- [ ] P1 Audit log UI, data export (my data), DPA template
- [ ] P1 Load test (k6): 50 concurrent uploads, 200 concurrent dashboard queries
- [ ] P2 Pen test / security review before selling to larger customers; SOC2 readiness later

## EPIC 13 — QA & launch (Week 8)
- [ ] P0 E2E tests (Playwright): signup → upload sample → dashboard ready → edit widget → refine → share link → public view → refresh file
- [ ] P0 Golden corpus run in CI (parser + planner + SQL on 20–30 messy files; no crashes, bounded time)
- [ ] P0 Cross-browser (Chrome, Safari, Firefox, mobile Chrome) + responsive check
- [ ] P0 Accessibility: labels, focus states, keyboard navigation, contrast
- [ ] P0 Analytics funnel: landing_view → upload_started → upload_completed → dashboard_ready → widget_edited → refine_used → share_created → checkout
- [ ] P0 Performance check: time-to-dashboard p50 < 25s, p95 < 60s; cached load LCP < 2.5s
- [ ] P0 10 real-user tests (concierge): send me your file → watch them use it → log failures
- [ ] P0 Fix top 20 failures from real files
- [ ] P1 Launch checklist: Product Hunt assets, Show HN post, demo video, status page, support email
- [ ] P2 Launch on Product Hunt / communities; collect testimonials/case studies

## EPIC 14 — Phase 2 backlog (post-launch, prioritized later)
- [ ] Google Sheets / JSON / PDF imports; multi-file joins
- [ ] Embeds + white-label for agencies
- [ ] Scheduled email/WhatsApp/Slack reports + threshold alerts
- [ ] More charts + maps + pivot
- [ ] AI forecasting, anomaly detection, root-cause narratives
- [ ] In-browser privacy mode (DuckDB-WASM)
- [ ] Team workspaces, roles, SSO, RLS, audit exports
- [ ] Public API, MCP server, BYOK LLM
- [ ] Template marketplace / industry packs
- [ ] Self-hosted/enterprise edition

---

## Definition of Done (per feature)
- Works end-to-end in preview deploy; happy path + at least 2 edge cases tested.
- Validation on server (never trust client); typed contracts shared between TS/Python.
- Error states with user-safe messages; logged with context to Sentry.
- Unit tests for pure logic (parser, compiler, validator); E2E for user flows.
- Plan limits enforced if applicable; audit/analytics events added.
- No secrets in client bundle; workspace scoping verified.
- Mobile/responsive checked; loading skeletons; empty states.
