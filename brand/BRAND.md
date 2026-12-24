# Mosaix — Brand Guide (v2.0 "Evergreen", Dec 2026)

> Palette changed on 2026-12-24 from indigo/teal/amber to the Evergreen palette because the local `E:\ApexFlow\theme\` uses `#4F46E5` primary + indigo→cyan gradient + `#0F172A` navy surfaces + Inter/JetBrains Mono — too close to Mosaix v1.

## Logo ("Rising Bars", chosen Dec 2026)
- **Primary mark:** rounded square tile (radius = 27% of size) with three bottom-aligned rounded vertical bars: Emerald (short), Honey (tall), Coral (medium). Bar width ≈ 16.4% of tile, gap ≈ 0.42× bar width, bar rx ≈ 0.36× bar width, bottom padding ≈ 21% of tile.
- **Wordmark:** "Mosaix" in Sora ExtraBold (800), tight tracking (-0.045em).
- **Light mode:** Pine Ink tile `#10201B`, bars `#10B981` · `#F59E0B` · `#F43F5E`, wordmark `#10201B` → `logo-light.svg` / `logo-mark-light.svg`.
- **Dark mode:** White tile `#FFFFFF`, bars `#059669` · `#D97706` · `#E11D48` (deeper for contrast on white), wordmark `#F7F9F4` → `logo-dark.svg` / `logo-mark-dark.svg`.
- **App icon / favicon:** use the mark SVG; legible down to 20px, favicon at 32px.
- **Clear space:** at least 0.25× tile size around the mark.
- **Don't:** recolor or reorder bars, rotate/stretch the mark, add outlines or gradients to the tile, or place the pine tile on a dark background.
- **Preview:** `logo-light-dark-preview.png` shows both modes at 150/72/48/32/20px.

## Color palette (Evergreen)

| Token | Hex | Use |
|---|---|---|
| Pine Ink | `#10201B` | Headings, body text, dark sections, logo tile |
| Deep Pine | `#1B2B25` | Secondary headings |
| Moss Grey | `#5F6F67` | Muted/secondary text, captions |
| Evergreen | `#047857` | Primary buttons, links, active states, focus ring |
| Evergreen Dark | `#065F46` | Primary button hover/pressed |
| Emerald Bright | `#10B981` | Dark-mode primary, chart series 1, short logo bar |
| Honey | `#F59E0B` | Secondary accent, tall logo bar, chart series 2 |
| Coral | `#F43F5E` | Highlight accent, the medium bar, chart series 3 |
| Paper | `#F7F9F4` | App/marketing background |
| White | `#FFFFFF` | Cards/surfaces |
| Border | `#DDE5DC` | Card borders, dividers |
| Success | `#10B981` | Positive deltas, success toasts |
| Sky | `#0EA5E9` | Chart series 4 |
| Plum | `#8B5CF6` | Chart series 5 |
| Lime | `#84CC16` | Chart series 6 |

### Dark mode surfaces
| Token | Hex |
|---|---|
| Background | `#0A1613` |
| Surface | `#12241E` |
| Surface 2 | `#182E27` |
| Border | `#1F3A31` |
| Text | `#F7F9F4` |
| Muted text | `#9DB0A7` |
| Primary | `#34D399` (text on primary `#052E22`) |

### Chart palette (in order)
`#047857` Evergreen · `#F59E0B` Honey · `#F43F5E` Coral · `#0EA5E9` Sky · `#8B5CF6` Plum · `#84CC16` Lime · `#10B981` Emerald
- Use category colors in this fixed order so the same series keeps the same color across widgets.
- Gridlines `#DDE5DC` at 60% opacity; axis labels `#5F6F67`; tooltips pine `#10201B` with white text.

## Typography
- **Display / headings / UI:** **Sora** — weights 500/600/700/800. Tracking -0.03em on large headings.
- **Body:** **DM Sans** — 400/500/600/700.
- **Numbers / code / data labels:** **IBM Plex Mono** — 500/600/700 (tabular figures for KPIs, currency, percentages).
- All three are free on Google Fonts (self-host via `next/font` in production).

Scale (desktop): Display 56–64px / 1.05 · H1 44px · H2 32px · H3 24px · KPI value 32–36px (IBM Plex Mono 600) · Body 16px/1.6 · Small 14px · Caption 12px.

## Shape, spacing, depth
- Radius: cards/panels **16px**, buttons/inputs **12px**, pills **999px**, logo tile **27%**.
- Spacing: 4px base (4/8/12/16/24/32/48/64); page max-width 1200px; generous whitespace.
- Shadows: card `0 1px 2px rgba(16,32,27,.04), 0 12px 32px -12px rgba(16,32,27,.12)`; hover lifts slightly.
- Buttons: primary Evergreen fill, white text, 12px radius, 44px height; secondary white fill with `#DDE5DC` border; ghost text.
- Focus ring: 2px `#047857` offset 2px.

## Voice
Plain-spoken, confident, helpful. Short sentences. Say "dashboard", "spreadsheet", "in 60 seconds". Avoid jargon (no "OLAP", "semantic layer" in UI copy). Examples:
- "Upload a spreadsheet. Get a dashboard in 60 seconds."
- "Drop your data. See the mosaic."
- "Every chart explains itself."

## Files
- `logo-light.svg` / `logo-dark.svg` — horizontal lockup for light / dark backgrounds
- `logo-mark-light.svg` / `logo-mark-dark.svg` — icon only for light / dark backgrounds
- `logo.svg` / `logo-mark.svg` — alias copies of the light versions
- `logo-light-dark-preview.png` — both modes + sizes 150→20px
- `logo-concepts.png` — concept sheet (02 Rising Bars marked chosen, new palette)
- `brand-board.png` — colors + type + UI on one board
- `website-mockup.png` — landing page concept
- `dashboard-ui-mockup.png` — in-app dashboard concept
- `*.html` — editable source for the PNGs (open in a browser)

## UI structure — intentionally different from ApexFlow
ApexFlow (`E:\ApexFlow`) uses a classic SaaS skeleton: full sidebar nav (Dashboard / Board / Projects / Settings) + sticky top bar + page container `max-w-7xl`, and a landing page built from Navbar / Hero (left copy, right browser-window screenshot, gradient headline, avatar trust row) / Features / Stats / HowItWorks / Testimonials / Pricing / CTA / Footer.

Mosaix uses a **document-first ("spreadsheet app")** structure instead:

- **App shell:** 66px icon rail (icon-only, no text labels, active indicator bar) — no 280px labeled sidebar. 58px document bar (file chip `sales_2026.xlsx`, version pill, Ready pill; search, Export, Share on the right). 42px **sheet tabs** (`Overview`, `Regions`, `Products`, `By month`, `+`) like a spreadsheet workbook. An **AI insights chip row** directly under the tabs.
- **Canvas:** 12-column bento "mosaic" grid mixing one dark hero KPI tile (span 4, 2 rows), three compact KPI tiles, a tinted "Top category" donut tile, a trend tile with driver cards, horizontal-bar region tile, and a product table tile.
- **AI input:** floating centered command bar at the bottom ("Ask AI to tweak this dashboard…") — not a chat sidebar.
- **Landing (`website-mockup.png`):** centered hero with the **drop zone itself as the CTA** (no left/right split, no screenshot card), followed by a **before → after stage** (messy spreadsheet grid with highlighted issues → reading rail → generated dark-pine mosaic panel) and a 3-step strip. No feature-card grid, stats band, testimonials or pricing cards on the first screen.
- **Dark surfaces** are pine green (`#0A1613`), not navy/slate; cards are 16–20px radius with soft pine shadows; numbers are IBM Plex Mono.

Keep these structural choices when building the real UI in Epic 5 — do not fall back to ApexFlow's sidebar + `max-w-7xl` page layout or its split marketing hero.

## Why we moved off the v1 palette
`E:\ApexFlow\theme\tokens.css` uses `--af-primary-rgb: 79 70 229` (`#4F46E5`), gradient `#6366F1 → #06B6D4`, dark surface `#0F172A`, bg `#F5F7FB`, Inter + JetBrains Mono. Mosaix v1 was Indigo `#4F46E5` + Teal `#14B8A6` + `#0F172A` navy + Inter/JetBrains Mono — visually the same family. Evergreen/Honey/Coral + Sora/DM Sans/IBM Plex Mono + pine surfaces is distinct.
