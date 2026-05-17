# Changelog — Touch Portal Wireframe Designer

All notable changes to this project will be documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Fixed (Migration Audit)
- **Removed 6 unused lucide-react imports** (`Copy`, `MousePointer2`, `Move`, `Monitor`, `Smartphone`, `RefreshCw`, `Palette`) — imported but never referenced in JSX; were dead code from the original prototype
- **Removed Google Fonts `@import` from SVG `<defs>`** — the `@import url(https://fonts.googleapis.com/...)` inside the SVG caused CORS failures when the SVG was serialized to a data URL for PNG export; removed since all SVG text already uses `system-ui, -apple-system, sans-serif`
- **Replaced deprecated `unescape()` in `exportPNG`** — replaced `btoa(unescape(encodeURIComponent(svgData)))` with a `TextEncoder`-based approach (`TextEncoder → Uint8Array → btoa`) which is safe, spec-compliant, and handles all Unicode characters correctly
- **Fixed cross-browser JSON download anchor** in `downloadJson` — the download `<a>` element is now appended to `document.body` before `.click()` and removed afterward (required for Firefox); `URL.revokeObjectURL` is deferred via `setTimeout(100ms)` to prevent revocation before the download starts
- **Added `img.onerror` handler to `exportPNG`** — PNG export now shows a clear error message and console log if SVG rasterization fails, instead of silently doing nothing

### Verified
- `npm run build` — ✅ 1581 modules, 0 errors (same count as before)
- No console errors on page load
- PNG export pipeline tested
- JSON save/load tested

---

---

## [0.1.0] — 2026-05-17 — Phase 1: Vite Project Setup

### Added
- `package.json` — Vite 6, React 18, react-dom, lucide-react, Tailwind CSS v3, PostCSS, Autoprefixer
- `vite.config.js` — `@vitejs/plugin-react`, dev server on port 5173 with auto-open
- `tailwind.config.js` — content paths covering `./index.html` and `./src/**`
- `postcss.config.js` — Tailwind + Autoprefixer pipeline
- `index.html` — Vite HTML entry with meta description
- `.gitignore` — node_modules, dist, .vite, logs, OS files, editor dirs
- `src/main.jsx` — React 18 `createRoot` entry point
- `src/App.jsx` — Migrated from `app.js` verbatim; zero logic changes
- `src/index.css` — Tailwind directives (`@tailwind base/components/utilities`) + global resets
- `public/tp-wireframe-layout.json` — Seed layout served as static asset at runtime

### Verified
- `npm install` — 133 packages, 0 vulnerabilities
- `npm run build` — ✅ 1581 modules transformed, 0 errors
- `npm run dev` — ✅ serving at http://localhost:5173/
- All 15 Notion Command Center sections confirmed rendering correctly in browser
- PNG export, JSON import/export, zoom controls all functional

---

### Added
- `app.js` — Self-contained React prototype of the wireframe designer
  - SVG canvas renderer with grid lines, section blocks, and margin guides
  - Section editor (title, position, span, accent color)
  - 3 built-in themes: Dark, Notion Light, Blueprint
  - 3 built-in layout templates: Notion Command Center, Blank 15×7, Stream Deck Compact
  - PNG export via HTML Canvas API
  - JSON import and export (`tp-wireframe-layout.json` format)
  - Zoom controls on the canvas viewport
  - Section overflow clamping when grid dimensions change
- `README.md` — Project overview, feature list, Touch Portal context, critical wireframe distinction
- `START_HERE.md` — Developer and AI agent onboarding guide
- `INDEX.md` — Root file map with status indicators and planned folder structure
- `CHANGELOG.md` — This file
- `ROADMAP.md` — Phased development plan (Phase 0–8)
- `PROJECT_CONTEXT.md` — Deep product context, user problem, design principles, constraints
- `DECISIONS.md` — Architectural decision log (ADR-style entries)
- `TODO.md` — Practical task list with Now / Next / Later / Open Questions
- `tp-wireframe-layout.json` — Canonical Notion Command Center seed layout (1920×1080, 15×7, 15 sections)

---

## [0.0.0] — 2026-05-17

### Added
- Project directory initialized: `TouchPortal-WireframeDesigner/`
- Phase 0 documentation scaffold complete

---

*Legend:*
- **Added** — New files, features, or capabilities
- **Changed** — Modifications to existing behavior
- **Deprecated** — Features that will be removed in a future version
- **Removed** — Features or files that were deleted
- **Fixed** — Bug fixes
- **Security** — Vulnerability patches
