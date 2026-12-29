# Mosaix

**Upload a spreadsheet. Get a dashboard in 60 seconds.**

Mosaix is a file-first AI dashboard builder: upload a CSV or Excel file and get a clean, editable, shareable dashboard — no data warehouse, no BI skills, no setup.

> Planning and research are complete. The MVP is being built — see the [roadmap](docs/07-roadmap-costs-risks.md) and [implementation checklist](docs/06-implementation-checklist.md).

## Why Mosaix

- Small businesses, agencies and teams live in spreadsheets, but turning them into dashboards today takes hours in Excel or days learning Power BI/Tableau.
- Existing tools are either too heavy/expensive (Power BI, Tableau, ThoughtSpot, Zoho), too manual (Google Data Studio), developer-oriented (Metabase, Superset), or chat-first with dashboards as a by-product (Julius, Powerdrill, ChatGPT).
- Mosaix owns the wedge: **file-first + instant auto-generated dashboard + editable + shareable**, at SMB pricing.

## Planning docs

| Doc | What's inside |
|---|---|
| [Market research](docs/01-market-research.md) | Competitor pricing/features, gaps, target segments |
| [Product strategy](docs/02-product-strategy.md) | Positioning, differentiation, personas, MVP scope, pricing, GTM |
| [Architecture](docs/03-architecture.md) | System design, tech stack, pipeline, security, scaling, costs |
| [Workflows](docs/04-workflow.md) | User journey, job states, edge cases, screens |
| [Data model & API](docs/05-data-model-and-api.md) | DB schema, widget JSON spec, AI contracts, REST API |
| [Implementation checklist](docs/06-implementation-checklist.md) | Full build checklist by epic (P0/P1/P2) |
| [Roadmap, costs & risks](docs/07-roadmap-costs-risks.md) | Week-by-week plan, costs, unit economics, validation |
| [Sources](docs/08-sources.md) | Sources fetched + research notes |
| [Docs index](docs/README.md) | Original overview / reading order |

## Planned MVP (v0.1)

- Auth (Google + email magic link), anonymous sandbox upload
- CSV / XLSX upload with messy-file parsing (header detection, type inference, Indian date/number formats)
- Automatic profiling + AI planner (validated JSON specs, deterministic fallback)
- Dashboard: KPI cards, bar/line/area/pie/donut/table, filters, auto insights
- Manual editing + natural-language "Ask AI" refinement with undo
- Public share links, PNG/PDF export, refresh by re-uploading a newer file
- Simple plans/paywall, marketing site

## Planned stack

- **Frontend:** React + JavaScript (Vite) + Tailwind CSS, Apache ECharts — landing page, dashboard app and public share pages
- **Backend:** Python microservices (FastAPI) — gateway, auth, datasets, planner, shares
- **Data:** MySQL for app metadata; Polars + DuckDB on Parquet for dataset analytics
- **AI:** optional LLM provider adapter with structured JSON output + deterministic fallback planner
- **Payments / cloud storage:** Razorpay or Stripe, Cloudflare R2 — added as features land

## Repository structure

```
frontend/          # React + JavaScript (Vite) — landing page first, then the app
services/          # Python microservices (FastAPI + MySQL) — added after the landing page
brand/             # Logo SVGs, brand guide, PNG mockups (see brand/BRAND.md)
docs/              # Research & planning docs
```

> Planning docs in `docs/` were written earlier with a Next.js + Postgres stack; where they differ,
> the stack above is the current decision.

## Run with Docker

Requires Docker Desktop (the daemon must be running).

```bash
# Production-style build: React build served by nginx -> http://localhost:8080
docker compose up --build -d
docker compose ps            # should show "healthy"
docker compose down          # stop

# Development: Vite dev server with hot reload -> http://localhost:5173
docker compose -f docker-compose.dev.yml up
```

| File | Purpose |
|---|---|
| `docker-compose.yml` | `frontend` service (`mosaix-frontend:local`), nginx on port `8080`; backend services + MySQL get added here later |
| `docker-compose.dev.yml` | Vite dev server in `node:22-alpine` on port `5173`, bind-mounts `frontend/` |
| `frontend/Dockerfile` | Multi-stage: `node:22-alpine` build → `nginx:1.27-alpine` runtime, with healthcheck |
| `frontend/nginx.conf` | SPA fallback, gzip, immutable cache for hashed `/assets`, security headers |

## Run without Docker (optional)

Needs Node.js 22+ on the host.

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## Status

- [x] Market research, product strategy, architecture, workflows, checklists
- [x] Brand v2.0 "Evergreen" + landing page (React + Vite + Tailwind, `frontend/`), light + dark mode
- [ ] Epic 0 — Foundation (FastAPI microservices, MySQL schema, auth)
- [ ] Epic 1 — Upload, ingest & parsing
- [ ] Epic 2 — Profiling & data quality
- [ ] Epic 3 — AI planner + fallback
- [ ] Epic 4 — Query engine
- [ ] Epic 5+ — Dashboard UI, editing, AI refine, sharing, refresh, billing, launch

## Naming / branding

Product name: **Mosaix**. Domain candidates checked (RDAP, Dec 2026): `mosaix.io`, `mosaix.co`, `trymosaix.com`, `usemosaix.com` appeared available; `mosaix.com`, `.ai`, `.in`, `.app` registered. Verify at a registrar and run a trademark search before buying branding.

Brand v2.0 **"Evergreen"** (Dec 2026) — logo **Rising Bars** (pine tile with emerald / honey / coral bars; white tile in dark mode), palette Pine Ink `#10201B`, Evergreen `#047857`, Emerald `#10B981`, Honey `#F59E0B`, Coral `#F43F5E`, Paper `#F7F9F4`; fonts Sora / DM Sans / IBM Plex Mono. Chosen to be visually and structurally distinct from the local ApexFlow project (indigo/cyan theme + classic sidebar SaaS layout). Full guide, logo files and UI mockups: [`brand/BRAND.md`](brand/BRAND.md).
