# INDEX — Touch Portal Wireframe Designer

> **Complete map of every file in this project.** Update this file when adding, removing, or reorganizing files.

---

## Root Documentation Files

| File | Purpose | Status |
|---|---|---|
| `README.md` | Project overview, feature list, tech stack placeholder, Touch Portal context | ✅ Exists |
| `START_HERE.md` | Onboarding guide for dev sessions and AI agents | ✅ Exists |
| `INDEX.md` | This file — root map of all project files | ✅ Exists |
| `CHANGELOG.md` | Keep-a-Changelog style record of all changes | ✅ Exists |
| `ROADMAP.md` | Phased development plan (Phase 0–8) | ✅ Exists |
| `PROJECT_CONTEXT.md` | Deep product context, user problem, design principles | ✅ Exists |
| `DECISIONS.md` | Architectural decision log (ADR-style) | ✅ Exists |
| `TODO.md` | Practical task list (Now / Next / Later / Open Questions) | ✅ Exists |

---

## Application Source Files

| File | Purpose | Status |
|---|---|---|
| `app.js` | Original React prototype — preserved as reference; superseded by `src/App.jsx` | ✅ Exists |
| `src/App.jsx` | Migrated from `app.js` — identical logic, proper Vite module context | ✅ Exists |
| `src/main.jsx` | React 18 `createRoot` entry point | ✅ Exists |
| `src/index.css` | Tailwind CSS directives + global resets | ✅ Exists |

---

## Seed Layout Files

| File | Purpose | Status |
|---|---|---|
| `tp-wireframe-layout.json` | Canonical Notion Command Center seed layout (root — source of truth) | ✅ Exists |
| `public/tp-wireframe-layout.json` | Same seed layout served as a static asset at runtime via Vite | ✅ Exists |

---

## Planned: Source Folder Structure (Phase 1+)

> These paths do not exist yet. They represent the target folder structure after Phase 1 scaffolding.

```
src/
├── main.jsx              # Vite entry point
├── App.jsx               # Root application component
├── components/
│   ├── Canvas.jsx        # SVG canvas renderer
│   ├── SectionBlock.jsx  # Individual section block component
│   ├── GridOverlay.jsx   # Grid guide lines renderer
│   ├── Toolbar.jsx       # Top toolbar (export, import, theme)
│   ├── LeftSidebar.jsx   # Layers panel + template selector
│   └── RightSidebar.jsx  # Section properties + global settings
├── hooks/
│   ├── useLayout.js      # Layout state management
│   └── useExport.js      # Export logic (PNG, SVG, JSON)
├── lib/
│   ├── layoutSchema.js   # JSON schema / type definitions
│   ├── themes.js         # Theme definitions (dark, light, blueprint)
│   └── templates.js      # Built-in layout templates
├── types/
│   └── layout.ts         # TypeScript type definitions (Phase 2)
└── styles/
    └── index.css         # Global styles
```

---

## Planned: Public Folder (Phase 1+)

```
public/
├── favicon.ico
└── tp-wireframe-layout.json   # Seed layout accessible at runtime
```

---

## Planned: Exports Folder (Phase 6+)

```
exports/
├── touch-portal-wireframe.png   # Example PNG export output
├── touch-portal-wireframe.svg   # Example SVG export output
└── tp-wireframe-layout.json     # Example JSON layout export
```

---

## Config Files (Phase 1 — Complete)

| File | Purpose | Status |
|---|---|---|
| `package.json` | NPM dependencies and scripts (`dev`, `build`, `preview`) | ✅ Exists |
| `vite.config.js` | Vite build config with `@vitejs/plugin-react`, port 5173 | ✅ Exists |
| `tailwind.config.js` | Tailwind v3 config with content paths | ✅ Exists |
| `postcss.config.js` | PostCSS pipeline: Tailwind + Autoprefixer | ✅ Exists |
| `index.html` | Vite HTML entry point | ✅ Exists |
| `.gitignore` | Ignores node_modules, dist, .vite, logs, OS files | ✅ Exists |

---

## File Status Key

| Symbol | Meaning |
|---|---|
| ✅ Exists | File is present and active |
| 📋 Planned | Agreed upon but not yet created |
| 🔮 Future | Aspirational, not yet decided |
| ❌ Removed | Intentionally deleted (with reason) |

---

*Last updated: 2026-05-17 · Phase 0 — Documentation Scaffold*
