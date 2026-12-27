# Mosaix — frontend

React + JavaScript (Vite) landing page. Part of the Mosaix repo (`landing-page` branch).

## Run locally

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # production build in dist/
npm run preview  # preview the build
```

## Stack

- Vite + React 19 (JSX, no TypeScript)
- Tailwind CSS v4 (tokens in `src/styles/index.css`, mirrored from `brand/BRAND.md`)
- Self-hosted fonts via Fontsource: Sora (display), DM Sans (body), IBM Plex Mono (numbers)

## Structure

```
src/
  App.jsx
  main.jsx
  styles/index.css        # Evergreen theme tokens + dot layer + animations
  components/
    TopBar.jsx            # logo, pill nav, Open Mosaix, mobile menu
    Hero.jsx              # headline + drop-zone CTA (client-side preview only)
    BeforeAfter.jsx       # messy spreadsheet -> reading rail -> mosaic panel
    SpreadsheetSheet.jsx  # "before" spreadsheet grid
    MosaicPanel.jsx       # "after" generated dashboard tiles
    Steps.jsx             # 3-step strip
    Footer.jsx
    Logo.jsx / Icons.jsx
public/favicon.svg        # Rising Bars mark
```

The header links, "Sign in", "Open Mosaix" and the file drop zone are placeholders until the
backend services (FastAPI microservices + MySQL) are added. Selecting or dropping a spreadsheet
only previews the file name locally — nothing is uploaded.
