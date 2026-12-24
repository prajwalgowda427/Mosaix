# 07 — Roadmap, Costs, Risks & Validation

## 1. Solo-builder roadmap (8–10 weeks to public MVP)

Assume ~25–35 focused hours/week. Adjust proportionally. Each phase ends with a demo-able milestone.

| Week | Focus | Deliverable / demo | Checklist epics |
|---|---|---|---|
| **0 (prep, 2–3 days)** | Repo, stack, DB, auth, CI, docker-compose, sample files | Empty app with login + seeded sample datasets | Epic 0 |
| **1** | Upload → CSV/XLSX parse → header/type inference → Parquet | Upload messy sales Excel → sees detected columns/rows + sheet picker | Epic 1 |
| **2** | Profiling + quality + roles + fallback planner + LLM planner + validator | Upload → prints validated KPI/chart plan JSON (via fallback + LLM) | Epics 1–3 |
| **3** | SQL compiler + DuckDB execution + cache + API | Upload → JSON results for every widget | Epics 3–4 |
| **4** | Dashboard grid + KPI/charts/table + filters + insights | **First real auto-dashboard in browser** (target: "upload → dashboard < 60s") | Epics 5 |
| **5** | Manual edit panel + add/remove/reorder + undo + AI refine chat | Edit chart fields, "make it horizontal", undo | Epics 6–7 |
| **6** | Share link + PNG/PDF export + re-upload refresh + schema mapping | Share public link; upload new month file → same dashboard updates | Epics 8–9 |
| **7** | Plan limits, payments, landing page, pricing, sample gallery, privacy docs | Can sign up, pay (test mode), hit paywall; public landing live | Epics 10–11 |
| **8** | Security hardening, E2E tests, load check, 10 real-user tests, bug fixes | Launch candidate: real files processed reliably | Epics 12–13 |
| **9** | Launch week: Product Hunt/HN/LinkedIn, collect feedback, monitor metrics | Public launch + first 10–50 signups | Epic 13 |
| **10+** | Phase 2 by feedback (embeds/agency, schedules, more formats, templates) | Iterate on activation/retention | Epic 14 |

**Critical path risks to schedule early:** messy Excel parsing (week 1–2) and AI validator/fallback (week 2–3). Do not postpone real-file testing until week 8 — collect 20 messy files in week 1.

**If part-time (~12–15 hrs/week):** double the timeline to ~16–18 weeks; ship a private beta at week 8 instead of public.

## 2. Costs (monthly, low-usage MVP)

| Item | Option | Cost |
|---|---|---|
| Domain | .com/.in | ~$1–2/mo equivalent ($10–20/yr) |
| Hosting web (Next.js) | Vercel Hobby → Pro / Fly.io | $0–20 |
| Postgres | Neon Free / Launch | $0–19 |
| Redis / queue | Upstash Free or pg-boss on Postgres | $0–10 |
| Python worker | Fly.io/Railway/Render small machine | $5–20 |
| Object storage | Cloudflare R2 (10 GB free; $0.015/GB after; no egress) | ~$0–5 |
| LLM API | planner/refine/narrative; small model; ~2–6k tokens/generation | $10–40 during testing; scales with usage |
| Email | Resend/Postmark free tier | $0 |
| Analytics | PostHog free tier / Plausible | $0–9 |
| Error tracking | Sentry free tier | $0 |
| Payments | Stripe/Razorpay fees | ~2–3% per transaction |
| **Total** | | **~$25–100/mo** pre-revenue; down to ~$20–40/mo with free tiers |

**LLM unit economics (estimate):** plan call ≈ 3–6k input + 1–2k output tokens; with a cheap frontier-mini class model ≈ **$0.005–$0.03 per dashboard**. Refine call ≈ $0.002–$0.01. Target: Pro at $19/mo with 1,000 AI actions remains >85–90% gross margin. Cache by schema hash and use fallback planner to cut cost further.

**Export cost:** Playwright PDF export uses worker CPU ~5–10s — queue + limit on free tier; Pro includes N exports/month.

## 3. Pricing & unit economics targets

| Metric | Target (month 3–6) |
|---|---|
| Free → paid conversion | 3–5% |
| Blended ARPU | $12–18/mo |
| Gross margin | >85% |
| CAC (content/community-led) | <$30 |
| Payback | <3 months |
| Monthly churn (SMB) | <5–6% |
| LLM cost as % revenue | <5% |

## 4. Risks & mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **Messy real-world files break the parser** | High | High | Build messy-file corpus early; header/type heuristics + user overrides ("Fix column", "Ignore top rows"); never crash — show clear error + manual fix path; sheet picker |
| **LLM hallucinates columns/invalid charts** | High | High | Deterministic profiler + strict JSON schema validation + 1 repair + rule-based fallback; compile SQL only from validated specs; never let LLM compute numbers |
| **LLM cost explosion** | Medium | Medium | Small model for planner; schema-hash caching; plan limits on AI actions; rate limits; fast-path regex intents; monitor cost per active dashboard |
| **Incumbents add one-click "file → dashboard"** (Microsoft/Google) | High | Medium | Move faster; focus on file-first neutral UX, Indian/SMB formats, embeds/white-label, price, privacy mode; niche templates; distribution community |
| **Crowded AI-analysis market (Julius/Powerdrill)** | High | Medium | Differentiate on structured editable dashboards, sharing/refresh, no credit anxiety, SMB pricing; don't compete as a general research assistant |
| **Data privacy/security incident** | Low–Med | Very High | Tenant isolation tests, encryption, signed URLs, PII masking, no raw data to LLM, deletion/purge, CSP, rate limits; security review before larger sales; clear privacy policy |
| **Low activation (upload → dashboard not compelling)** | Medium | High | User-test with 10 real files weekly; judge by "would you send this to your boss/client?"; improve quality of auto-chart choices via eval corpus; show data notes/explainability |
| **Low retention / one-time use** | High | High | Refresh-by-reupload, scheduled reports/alerts (Phase 2), templates, agency client dashboards, folder/team features |
| **Payment friction in India vs global** | Medium | Medium | Razorpay (UPI/cards) + Stripe; PPP pricing; annual/lifetime deals |
| **Scope creep** | High | Medium | Freeze MVP scope in `02-product-strategy.md`; park everything in Epic 14; weekly milestone demo |
| **Performance/timeouts on large files** | Medium | Medium | Plan-based limits; DuckDB columnar; pre-aggregation; query timeout + row caps; upsell larger tiers |
| **Free-tier abuse** | Medium | Low–Med | Anonymous sandbox limits + 24h delete, email verification, rate limits, IP/abuse checks |
| **Accessibility/mobile issues** | Medium | Low | Responsive stacking, contrast palette, keyboard support, mobile view testing |
| **Compliance claims / legal** | Low | Medium | No fake SOC2/HIPAA claims; privacy policy + DPA; DPDP/GDPR deletion/export |

## 5. Validation plan (before/while building)

1. **Customer discovery (week 1, 10–15 chats):** agency owners, SMB owners, ops/sales managers, freelancers. Ask what they do now with monthly exports, how long reports take, what they'd pay. Don't pitch first.
2. **Concierge test (week 3–4, 5–10 files):** "Send me your spreadsheet, I'll make you a dashboard in 24h." Manually deliver (using scripts/prototype) → note what matters, what's confusing, what they ask next.
3. **Wizard-of-Oz landing test (week 2–4):** landing page with demo video + waitlist; measure signup rate and which segments sign up.
4. **Prototype usability (week 5–6, 5 users):** watch them upload own file, edit, share. Measure time-to-aha and edit/refine success.
5. **Paid pilot (week 7–8):** offer 10 founding spots at 50% off lifetime; validate actual payment, not surveys.
6. **Launch metrics (week 9+):** activation %, weekly active dashboards, share-link creation rate, refine usage, free→paid conversion.

**Kill/pivot signals:** <20% activation after 30 real files; real users don't re-open dashboards within 3 weeks; no one willing to pay even $5 after concierge tests. **Double-down signals:** users share dashboards externally, ask for refresh/embeds, pay after first use, agencies want white-label.

## 6. Key decisions to make early (and current default)

| Decision | Default chosen | Alternative |
|---|---|---|
| Target market first | Global English + India-friendly pricing/formats | India-only SMB pricing first |
| Primary launch segment | Agencies/freelancers + SMB owners | Students (volume but low pay) |
| Framework | Next.js + Python worker | All-TS (Next.js + DuckDB Node) — simpler ops, weaker Excel/PDF handling |
| Queue | pg-boss (Postgres) for MVP | BullMQ + Redis |
| LLM provider | Provider adapter, cheap structured-output model default | BYOK only (less cost, more friction) |
| Payment provider first | Razorpay if India-first, else Stripe/Lemon Squeezy MoR | Both from day 1 (more work) |
| Product name | **Mosaix** (chosen 2026-12-24) | Checked RDAP: .io/.co look available, .com/.ai/.in/.app registered; confirm at registrar + trademark search |
| Anonymous sandbox before signup | Yes (time-to-aha) | Signup-first (simpler abuse control, lower activation) |
| Hosting region | Singapore/Mumbai for India latency + Cloudflare CDN | US/EU first if targeting global |

## 7. Definition of MVP launch success

- 30+ real distinct user files processed successfully (excluding samples) with <10% ingest failure.
- Median upload → ready dashboard < 60s.
- ≥50% of new users edit, refine, or share their first dashboard.
- At least 5 users pay or verbally commit at planned price after concierge/pilot.
- Public share links work reliably and look good on mobile.
- No critical security bug in a self-review checklist.
