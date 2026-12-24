# Mosaix - "Upload a file, get a dashboard"

**Type:** Web product (SaaS) — file-first AI dashboard builder
**Started:** 2026-12-23
**Status:** Planning / research complete, ready to build MVP · **Name chosen:** Mosaix (2026-12-24)

---

## One-liner

Upload a CSV or Excel file → get a clean, editable, shareable dashboard in under 60 seconds, with no BI skills, no data warehouse, and no setup.

## Why this idea

- Every small business, agency, freelancer and student lives in spreadsheets, but turning them into a dashboard today takes hours in Excel or days learning Power BI/Tableau.
- Existing tools are either **too heavy and expensive** (Power BI, Tableau, ThoughtSpot, Zoho), **too manual** (Google Data Studio, Looker Studio), **developer-oriented** (Metabase, Superset, Grafana), or **chat-first with dashboards as a by-product** (Julius, Powerdrill, ChatGPT).
- The wedge: **file-first + instant auto-generated dashboard + editable + shareable**, at SMB pricing.

## Read these in order

| File | What's inside |
|---|---|
| `01-market-research.md` | Market landscape, competitor profiles with real pricing/features, gaps and opportunity |
| `02-product-strategy.md` | Vision, positioning, differentiation, personas, MVP scope, non-goals, pricing, GTM |
| `03-architecture.md` | System architecture, tech stack, data pipeline, AI layer, security, scaling, costs |
| `04-workflow.md` | End-to-end user journey + internal job pipeline + edge cases |
| `05-data-model-and-api.md` | Database schema, widget JSON spec, API endpoints, AI prompt contracts |
| `06-implementation-checklist.md` | Full build checklist by epic/phase with acceptance criteria |
| `07-roadmap-costs-risks.md` | Week-by-week roadmap, running costs, unit economics, risks + mitigations, validation plan |
| `08-sources.md` | Sources fetched (date-stamped) and research notes/limitations |

## TL;DR of the plan

- **MVP in ~8 weeks solo**: CSV/XLSX upload, automatic profiling, AI-generated KPI cards + charts, editable dashboard, NL "refine" chat, share link, PDF/PNG export, re-upload to refresh.
- **Stack**: Next.js + TypeScript + Tailwind/shadcn + ECharts on the front end; Python worker (FastAPI + DuckDB + Polars/openpyxl) for ingestion/profiling/query; Postgres; Redis queue; S3-compatible storage (R2); one LLM with strict JSON schema + deterministic fallback.
- **Moat (build toward)**: best file-messiness handling, explainable AI choices, natural-language edits that patch a structured spec, instant refresh by re-upload, privacy-first processing, local/India-first formats, embeds.
- **Business**: Free (small files) → Pro ~$19/mo → Team ~$49/mo → usage add-ons. Brainstorm/positioning: "the 60-second dashboard from any spreadsheet".

> Working title and pricing are placeholders to validate. See `02-product-strategy.md` for alternatives.
