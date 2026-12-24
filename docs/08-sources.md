# 08 — Sources & Research Notes

_Research date for all sources: **2026-12-23** (prices/features may change — verify before quoting)._

## Method & limitations

- The built-in web-search API returned HTTP 402 (unavailable) during this session, and DuckDuckGo/Brave/Mojeek blocked automated searches. So research was done by **fetching vendor pricing/feature pages directly** (successful) plus existing knowledge.
- Market-size statistics and vendor claims (e.g., customer counts, performance claims) were **not independently verified** and are deliberately omitted or marked as unverified.
- Tableau's pricing page returned HTTP 403; its pricing is described qualitatively only.
- Zoho Analytics pricing page loaded tiers/features but the numeric per-plan prices were not present in the rendered text; only free-plan facts and feature limits are cited.
- Quadratic's pricing URL rendered the homepage; only its product features/capabilities are cited, not prices.

## Primary sources fetched (verbatim facts used in 01-market-research.md)

1. **Metabase Pricing** — https://www.metabase.com/pricing/
   - OSS AGPL free; Cloud Starter $100/mo (5 users, +$6/user/mo; $1,080/yr); Pro $575/mo (10 users, +$12/user; $6,210/yr); Enterprise from $20,000/yr; 14-day trial.
   - Metabot AI: BYOK free, managed $3.75/1M tokens after first 1M free.
   - Built-in storage add-on from $2/mo per 1M rows (1M stored rows free).
   - Basic transforms $0.01/successful run (1,000 free), advanced $0.02/run; self-hosted Pro add-on $0.01/run.
   - Embedding: guest embeds free (badge), modular/full-app embedding counts viewers as users (Pro/Enterprise).

2. **Microsoft Power BI pricing** — https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing
   - Free account; Power BI Pro $14.00/user/mo (paid yearly); Premium Per User $24.00/user/mo (paid yearly); Embedded variable.
   - Fabric/Copilot features referenced; Pro 8 refreshes/day, 1GB model; PPU 48/day, 100GB.

3. **Google Cloud Data Studio (Looker Studio)** — https://cloud.google.com/looker-studio
   - Free for creators and viewers; Data Studio Pro **$9 per user per project per month**.
   - 1,400+ connectors; drag-and-drop manual report editor; BigQuery conversational agents; embed reports.

4. **Zoho Analytics pricing** — https://www.zoho.com/analytics/pricing.html
   - Free plan: 2 users, 10K rows, 5 workspaces, unlimited reports/dashboards; 15-day trial.
   - Paid tiers Basic/Standard/Premium/Enterprise based on users (2→50) + rows (0.5M→50M) + AI credits (10K→100K/month); BYOK LLM supported.
   - 80+ visualizations; 50+ business app connectors; Ask Zia AI agents; Auto Analysis (auto-generate reports/dashboards) on paid plans; 14K customers / 150+ countries claims (vendor claim).

5. **ThoughtSpot pricing** — https://www.thoughtspot.com/pricing
   - Essentials from $25/user/mo billed annually (10–50 users, up to 25M rows); Pro from $50/user/mo (25–1,000 users, up to 250M rows, agents/MCP); Enterprise custom; 14-day free trial.
   - Spotter conversational analytics agent, dashboard/visualization agent; AgentSpot free (25 DO credits/week) / Fleet $1,650/mo.

6. **Grafana Cloud pricing** — https://grafana.com/pricing/
   - Free tier: 3 active users, 10k metrics series, 50GB logs, 50GB traces; Pro from $19/mo + usage; Grafana visualization $8/active user; Enterprise $25K/yr minimum commit.
   - Grafana Assistant AI: $20/active AI user (40M tokens) or $2/1M tokens; OSS self-host available.

7. **Julius AI pricing** — https://julius.ai/pricing
   - Free; Plus $20/mo (or $16/mo annual); Pro $45/mo ($37 annual); Business $450/mo ($375 annual, up to 50 members); Enterprise custom.
   - Credits 2,000 / 5,000 / 60,000 per month; 7-day file storage on lower tiers; analyze files, charts, presentations, reports/dashboards, websites, images, video.
   - Connectors (Snowflake, BigQuery, Postgres) on Pro/Business; SOC 2 Type II listed on higher tiers.

8. **Rows pricing** — https://rows.com/pricing
   - Rows has joined Superhuman.
   - Free: 5 AI tasks/mo, 1MB file import, 3 guests; Plus $8/user/mo monthly ($6 annual), 200 AI tasks, 5MB import; Pro $79/mo + $8/user ($59 + $6 annual), 100MB import; Enterprise custom.
   - Spreadsheet + AI + integrations + embeds.

9. **Quadratic** — https://www.quadratic.ai/ (pricing URL served homepage content)
   - Spreadsheet + docs + slides with AI agents; Python/SQL/formulas in cells; up to 100M rows; live DB connectors (Postgres, Snowflake, BigQuery, MySQL, SQL Server, etc.), Plaid, QuickBooks, Stripe, GA, Mixpanel, HubSpot; MCP; self-host; SOC 2 Type II & HIPAA claims; pricing not captured.

10. **Powerdrill Bloom pricing** — https://www.powerdrill.ai/pricing
    - Free: 1,000 daily credits, upload Excel/CSV/PDF/docs, insights/charts/summaries, 1 scheduled task.
    - Pro $16.58/mo (or $13.27 annual / $199/yr list); Plus $33.25 / $26.60 annual; Premium $165.83 / $132.67 annual; Team Pro per seat; credit packages.
    - SOC 2 Type II, ISO 27001/20000, GDPR badges (vendor claims).

11. **Tableau pricing** — https://www.tableau.com/pricing/teams-orgs → HTTP 403 (not captured).
12. **Apache Superset / Redash / Lightdash** — not fetched; described from general knowledge as open-source, SQL-driven tools.

## Recommended follow-up research (when search API works or via manual browsing)

- Current Tableau pricing & packaging; Qlik, Domo, Sisense, Mode, Preset (Superset Cloud) pricing.
- AI-native dashboard generators specifically: Vizly, Bricks, Vivid/Julius competitors, ChatGPT/Claude enterprise data analysis features.
- Market size reports (Gartner/IDC/Fortune Business Insights/Statista) for self-service BI and embedded analytics.
- Excel Copilot / Google Sheets Gemini capabilities and pricing (M365/Workspace add-ons).
- AppSumo/Product Hunt launches of "Excel/CSV to dashboard" micro-SaaS for direct pricing/positioning signals.
- India SMB SaaS payment preferences (Razorpay UPI vs cards) and DPDP Act compliance requirements for data deletion/consent.
- DuckDB Node/Python performance benchmarks for 100k–1M row Parquet aggregations and concurrent queries.
- LLM structured-output cost benchmarks for planner payload sizes (compare Claude Haiku/Sonnet, GPT mini/nano class, Gemini Flash class as of late 2026).
