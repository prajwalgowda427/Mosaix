# Mosaix — frontend

React + JavaScript (Vite) landing page. Part of the Mosaix repo (`landing-page` branch).

## Run with Docker (recommended)

From the repo root, with Docker Desktop running:

```bash
docker compose up --build -d                    # http://localhost:8080 (nginx serving the build)
docker compose -f docker-compose.dev.yml up     # http://localhost:5173 (Vite dev server, hot reload)
```

The production image is multi-stage (`frontend/Dockerfile`): `node:22-alpine` runs `npm ci && npm run
build`, then `nginx:1.27-alpine` serves `dist/` using `frontend/nginx.conf` (SPA fallback, gzip,
long-lived cache for hashed assets). `frontend/.dockerignore` keeps `node_modules/` and `dist/` out
of the build context, so nothing from the host is needed.

## Run without Docker (optional)

Needs Node.js 22+ on the host.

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

## Dark mode

- Toggle in the top bar (moon/sun icon); on narrow phones the same switch sits in the mobile menu.
- Theme is saved in `localStorage` (`mosaix-theme` = `light` | `dark`); with nothing saved it follows
  the OS `prefers-color-scheme` and reacts to live OS changes.
- An inline script in `index.html` applies `.dark` to `<html>` before first paint (no light flash).
- Colours come from CSS variables (`:root` light, `.dark` dark) mapped through Tailwind's
  `@theme inline`, plus `@custom-variant dark` for the few explicit `dark:` overrides. The Rising
  Bars logo swaps to the white-tile dark variant (`brand/logo-mark-dark.svg`).

## Structure

```
src/
  App.jsx
  main.jsx
  hooks/useTheme.js       # .dark class + localStorage + OS preference sync
  styles/index.css        # Evergreen light/dark tokens, @theme mapping, dot layer, animations
  components/
    TopBar.jsx            # logo, pill nav, theme toggle, Open Mosaix, mobile menu
    Hero.jsx              # headline + drop-zone CTA (client-side preview only)
    BeforeAfter.jsx       # messy spreadsheet -> reading rail -> mosaic panel
    SpreadsheetSheet.jsx  # "before" spreadsheet grid
    MosaicPanel.jsx       # "after" generated dashboard tiles
    Steps.jsx             # 3-step strip
    Footer.jsx
    Logo.jsx / Icons.jsx
public/favicon.svg        # Rising Bars mark
Dockerfile                # node:22-alpine build -> nginx:1.27-alpine runtime
nginx.conf                # SPA fallback, gzip, asset caching, security headers
.dockerignore
```

The header links, "Sign in", "Open Mosaix" and the file drop zone are placeholders until the
backend services (FastAPI microservices + MySQL) are added. Selecting or dropping a spreadsheet
only previews the file name locally — nothing is uploaded.
