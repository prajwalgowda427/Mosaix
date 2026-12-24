# 02 — Product Strategy

## 1. Vision

**"Any spreadsheet becomes a dashboard in under 60 seconds."**

A file-first web app where a non-technical person uploads a CSV/Excel export and immediately gets a clean, accurate, editable and shareable dashboard — with AI explaining what it chose and letting them refine it in plain English.

## 2. Positioning statement

> For small businesses, agencies and spreadsheet-heavy teams who need answers from their data without hiring an analyst or learning a BI tool, **Mosaix** turns any CSV or Excel file into a polished, editable, shareable dashboard in under a minute. Unlike Power BI, Tableau or Metabase, there is no data modeling or setup; unlike chat-based AI tools, the output is a structured dashboard you can edit, refresh and share.

**Tagline options:** "Upload. Understand. Share." / "From spreadsheet to story in 60 seconds." / "Dashboards that build themselves."

**Name:** **Mosaix** (chosen 2026-12-24). Domain snapshot: mosaix.io and mosaix.co appear available (RDAP not found); mosaix.com, mosaix.ai, mosaix.in, mosaix.app, getmosaix.com are registered. Verify at a registrar and run a trademark search before buying branding.

## 3. Differentiation — HOW we are different

### 3.1 Core differentiators (MVP → Phase 2)

| # | Differentiator | What it means in the product | Why competitors struggle to copy quickly |
|---|---|---|---|
| D1 | **Zero-setup, file-first** | Drag-drop CSV/XLSX (multi-sheet later) → finished dashboard. No DB connection, no data model, no login wall before the first "aha". | BI tools are architected around connections/models/desktops; changing to file-first auto-dashboard cannibalizes their core flow. |
| D2 | **Deterministic profiler + AI planner (trusted AI)** | Rules compute exact stats/types first; the LLM only chooses KPI/chart plan and narrative from a compact schema+profile. SQL is compiled from a validated spec, never from free-form LLM SQL. "Why this widget?" explains the choice. | Chat-first tools rely on free-form model output; enterprise tools use old rule-based auto-chart. Hybrid is both accurate and smart. |
| D3 | **Editable by design + natural-language refinement** | Every widget is a structured spec. Users can swap fields/chart types in UI, or say "show monthly revenue split by region" and the app returns a validated JSON patch (with undo). | Chat tools regenerate everything and lose layout; BI tools make simple edits slow; we patch precisely. |
| D4 | **Messy spreadsheet mastery** | Header-row detection, multi-sheet/multi-table handling, merged cells, Indian formats (DD/MM/YYYY, ₹, lakh/crore), percentages, currency, duplicates, blank rows, encoding detection. | Global enterprise tools handle clean warehouses, not real SMB Excel exports. Local-first focus = defensible niche. |
| D5 | **Data quality report included** | Before/with dashboard: rows, date range, missing values, duplicates, outliers, constant columns, suggested cleaning. | BI tools assume clean data; users trust dashboards more when quality issues are surfaced. |
| D6 | **Refresh by re-upload (same dashboard)** | Upload next month's export → schema auto-matches previous columns → dashboard updates, version diff shown. | Hard UX + schema-matching engineering most competitors relegate to "data source connectors". |
| D7 | **Privacy-first** | AI sees schema + stats + masked sample rows only; optional in-browser processing mode (DuckDB-WASM) for small sensitive files; one-click delete; clear data retention. | Cloud BI needs data uploaded to their servers; privacy is a sales objection we can weaponize. |
| D8 | **Share & report where users are** | Public/expiring/password links, embed snippet, branded PDF/PNG, scheduled email/WhatsApp snapshot (India-friendly). | Metabase embedding is paid/Pro; Power BI sharing needs Pro; we make it part of the cheap plan. |
| D9 | **Affordable flat pricing** | Free tier; Pro ~$19/mo (or ₹499–₹999/mo); no per-viewer tax on shared links. | Per-seat pricing is structurally hard for incumbents to drop. |

### 3.2 What we deliberately do NOT compete on (yet)

- Enterprise governance (SSO/SCIM, RLS, audit exports, SOC2) — later, Team/Enterprise tier.
- Live DB/warehouse connectors, complex joins/modeling — Phase 2/3.
- Being a full spreadsheet or doc/slide suite (Quadratic/Rows territory).
- Being a general research agent (Julius/Powerdrill territory).

**Positioning line for landing page:**
> *"Power BI asks you to become a data analyst. ChatGPT gives you a chart in a chat. Mosaix gives you a real dashboard — in one upload."*

## 4. Personas & jobs

| Persona | Context | Job to be done | Success looks like |
|---|---|---|---|
| **Riya — agency owner (marketing)** | 8 clients, weekly ad/SEO exports, sends reports to clients | "Turn client CSVs into a branded dashboard I can share" | Dashboard ready in minutes, client link, no per-seat cost |
| **Raj — small business owner (retail/D2C)** | Monthly sales/inventory export from billing software | "Tell me what's selling, where sales dropped, this month vs last" | Mobile-friendly dashboard, auto insights in plain English |
| **Meera — ops/sales manager** | CRM/attendance/payroll spreadsheets | "Weekly team dashboard without begging IT/BI" | Re-upload weekly and it updates |
| **Arjun — freelancer/consultant** | Client data, varied schemas | "Fast reports I can charge for" | Clean exports, embeds, white-label |
| **Sneha — student/researcher** | Survey/lab data | "Charts for my report in minutes" | Free tier, easy share |

## 5. MVP scope (v0.1) — what we implement first

**Goal:** prove "upload → aha dashboard < 60s → edit/share" with real messy files.

### In scope (must have)
1. **Auth**: email magic link or Google sign-in; single workspace per user.
2. **Upload**: CSV, XLSX (single or multi-sheet, choose sheet; single table MVP), max 25 MB / ~100k rows. Drag-drop. Sample dataset for first-time users.
3. **Ingestion & profiling**: encoding + delimiter detect, header-row detection, type inference (number/date/datetime/boolean/text/category/ID/currency/percent), stats (min/max/mean/median/sum/unique/missing/top values/date range), quality summary (missing %, duplicates, constant cols), column role classification (dimension/measure/date/id).
4. **AI planner**: generates 3–4 KPI cards + 4–6 charts + 1–2 auto insights + filters (date range + up to 2 category filters). Strict JSON schema, validation, deterministic fallback.
5. **Dashboard canvas**: responsive grid; widgets: **KPI, bar, line, area, pie/donut, table**; per-widget loading/empty/error states; tooltips; legend; number formatting (currency, Indian grouping, compact, %).
6. **Filters**: date-range picker and categorical multiselect that re-query all widgets.
7. **Manual editing**: rename widget, change chart type (compatible ones), swap dimension/measure/aggregation via side panel, remove widget, reorder (drag) — resize optional in v0.1.
8. **AI refine**: chat side panel; natural-language edit → validated JSON patch → apply with undo ("make this a line chart", "show top 10", "add profit KPI", "break down by region").
9. **Explainability**: "Why this chart?" popover showing chosen fields/aggregation + auto-generated insight text with exact numbers from data.
10. **Sharing/export**: public read-only link (optional expiry), PNG/PDF export; download data CSV per widget.
11. **Refresh**: upload new file version to same dashboard → schema match → updated dashboard; version label/date.
12. **Plans/paywall (simple)**: Free limits (e.g., 3 dashboards, 5 MB, 25k rows, limited AI actions); Pro via Stripe/Razorpay checkout with usage guardrails.
13. **Marketing shell**: landing page, 45-second demo video/embed, sample gallery, pricing, privacy policy, help/docs basics.
14. **Ops**: error tracking, analytics events, rate limits, backups, audit log basics.

### Out of scope for v0.1 (explicitly deferred)
- Live database/warehouse connectors, multi-table joins across files, SQL editor, API keys, MCP.
- Real-time collaboration, comments, mentions, team roles/permissions, SSO.
- Scheduled refresh/email/WhatsApp reports, embeds (Phase 2), custom domains.
- Forecasting, anomaly detection, advanced statistical models, Python cells, pivots.
- Mobile apps, offline mode, white-label.
- SOC 2 / HIPAA / ISO. (Don't claim compliance you don't have.)

### Phase 2 (post-traction)
- Google Sheets/MS Forms/JSON/PDF table imports; multi-file joins (lookup by key).
- Embeds (iframe SDK) + custom branding/white-label for agencies; client portals.
- Scheduled refresh & email/WhatsApp/Slack PDF snapshots; alerts on thresholds/anomalies.
- More visuals: stacked/grouped bars, combo, scatter, funnel, heatmap, gauge, map (country/state), pivot, cohort.
- AI forecasting/trend lines, anomaly detection, root-cause "why did sales drop?" narrative, auto-segmentation.
- Templates gallery by industry; dashboard recipes; team workspaces + roles; public API/MCP server; BYOK LLM.
- In-browser privacy processing mode for small sensitive files; self-hosted/enterprise option later.

## 6. Product principles

1. **Time-to-aha < 60 seconds** — no signup wall before upload demo (use anonymous sandbox → sign up to save).
2. **Never show a broken chart** — if AI output invalid, deterministic fallback; validate before render.
3. **Every number is traceable** — click a KPI/insight to see its spec and contributing rows/query.
4. **Edits are surgical** — NL refine patches specs, never silently rebuilds everything; undo/redo always available.
5. **Privacy by default** — schema/samples to LLM only; masking of PII-looking columns; delete actually deletes.
6. **Opinionated defaults, generous escape hatches** — auto picks great; manual editor + later SQL/connectors for power users.

## 7. Pricing & packaging (hypothesis to validate)

| Plan | Price (placeholder) | Includes |
|---|---|---|
| **Free** | $0 | 3 dashboards; 5 MB / 25k rows; CSV/XLSX; AI auto-dashboard; basic charts; 20 AI actions/mo; public link; Mosaix badge |
| **Pro** | **$19/mo** (annual $190) or **₹799/mo** India | 50 MB / 250k rows; unlimited AI refine; remove badge; embeds; refresh versions; PDF/PPT export; scheduled email report; priority processing |
| **Team** | **$49/mo** inclusive of 5 seats (placeholder) | Shared workspace, roles, client folders, white-label embeds, WhatsApp/Slack reports, more storage, audit log |
| **Usage add-ons** | pay-as-you-go | Extra AI credits, extra rows/storage, extra scheduled reports |
| **Enterprise** | Custom (later) | SSO/SCIM, RLS, dedicated infra, BYOK, DPA, SLA |

Rationale: underneath Metabase Cloud ($100/mo starter), Power BI Pro ($14/user → $70/mo for 5), Zoho/ThoughtSpot per-seat; premium over Rows Plus $8 but we do the work for them. In India, ₹799 feels low-friction vs per-user BI.

## 8. Go-to-market (first 90 days)

1. **Pre-launch (weeks 1–4)**: build in public on X/LinkedIn with 20–30s clips: "messy Excel → dashboard in 45s". Waitlist landing page. Create a free "Excel/CSV to dashboard" tool with demo files.
2. **Design partners (10–15)**: agency owners, SMBs, freelancers. Run live "send me your file, I'll build your dashboard" sessions → record objections and failures.
3. **Launch**: Product Hunt, Hacker News Show HN, r/excel, r/smallbusiness, r/analytics, LinkedIn India SMB groups, YouTube Shorts/Instagram reels demos, college tech groups.
4. **SEO/Programmatic**: "CSV to dashboard", "Excel dashboard generator", "sales dashboard from Excel", "free Power BI alternative for small business", template gallery pages ("inventory dashboard template", "agency client report template").
5. **Templates & embeds virality**: every public share link footer → "Made with Mosaix — make yours free". Embed widget for agencies branding "Powered by" removal on Pro.
6. **Pricing experiments**: India PPP pricing, founder lifetime deal for first 50 customers, agency referral.

## 9. Success metrics

- **North star**: weekly dashboards viewed or refreshed (active dashboards).
- Activation: % new users uploading a file; % reaching generated dashboard; time-to-first-dashboard (target median < 60s).
- Quality: % dashboards with zero query errors; % AI refine edits accepted; fallback rate.
- Retention: week-4 return, re-upload/refresh rate, dashboards shared.
- Revenue: free→paid conversion (target 3–5%), ARPU, churn.
- Trust: data-quality issues surfaced, delete requests fulfilled, AI cost per dashboard.
