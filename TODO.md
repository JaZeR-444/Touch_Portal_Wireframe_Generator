# TODO — Touch Portal Wireframe Designer

> Update this file whenever tasks are started or completed. Tasks are ordered by priority within each section.

---

## ✅ Done

- [x] Create project directory `TouchPortal-WireframeDesigner/`
- [x] Write `app.js` prototype (React canvas designer, SVG renderer, PNG export, JSON I/O)
- [x] Create `README.md`
- [x] Create `START_HERE.md`
- [x] Create `INDEX.md`
- [x] Create `CHANGELOG.md`
- [x] Create `ROADMAP.md`
- [x] Create `PROJECT_CONTEXT.md`
- [x] Create `DECISIONS.md`
- [x] Create `TODO.md` (this file)
- [x] Create `tp-wireframe-layout.json` seed layout file
- [x] Create `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `.gitignore`
- [x] Create `src/main.jsx`, `src/App.jsx` (migrated from `app.js`), `src/index.css`
- [x] Create `public/tp-wireframe-layout.json`
- [x] Run `npm install` — 133 packages, 0 vulnerabilities
- [x] Run `npm run build` — ✅ 1581 modules, 0 errors
- [x] Run `npm run dev` — ✅ app running at http://localhost:5173/
- [x] Confirmed: all 15 Notion Command Center sections render correctly in browser

---

## ✅ Phase 1 Complete — Project Setup

- [x] Initialized Vite + React project (manual scaffold, directory had existing files)
- [x] `package.json` — `react@18`, `react-dom@18`, `lucide-react`, `tailwindcss@3`, `vite@6`
- [x] `vite.config.js` — `@vitejs/plugin-react`, port 5173, auto-open
- [x] `tailwind.config.js` + `postcss.config.js` — Tailwind v3 wired correctly
- [x] `index.html` — Vite entry point with correct meta description
- [x] `src/main.jsx` — React 18 createRoot entry
- [x] `src/App.jsx` — Migrated from `app.js` (zero logic changes)
- [x] `src/index.css` — Tailwind directives + global resets
- [x] `public/tp-wireframe-layout.json` — Seed layout accessible at runtime
- [x] `.gitignore` — node_modules, dist, logs, OS files
- [x] `npm install` — clean, 0 vulnerabilities
- [x] `npm run build` — ✅ passes (1581 modules)
- [x] `npm run dev` — ✅ serving at http://localhost:5173/
- [x] Migrate `app.js` logic into `src/App.jsx` (zero logic changes)
- [x] Create `index.html` with correct Vite entry point
- [x] Verify `npm run dev` opens the designer in browser without errors
- [x] Copy `tp-wireframe-layout.json` into `public/` folder
- [x] Add `.gitignore` (node_modules, dist, logs, OS files)
- [x] Run `git init` and make the first commit
- [x] Update `CHANGELOG.md` with Phase 1 completion entry
- [x] Update `INDEX.md` with new file paths after scaffold

---

## ✅ Phase 1.1 Complete — Migration Audit

- [x] Audit `src/App.jsx` for all post-migration issues
- [x] Remove 6 unused lucide-react imports (`Copy`, `MousePointer2`, `Move`, `Monitor`, `Smartphone`, `RefreshCw`, `Palette`)
- [x] Remove dead Google Fonts `@import` from SVG `<defs>` (CORS issue in PNG export)
- [x] Replace deprecated `unescape()` in `exportPNG` with `TextEncoder`-based base64 encoding
- [x] Fix `downloadJson` anchor: append to DOM before click, defer `revokeObjectURL` by 100ms (Firefox fix)
- [x] Add `img.onerror` handler to `exportPNG` for user-visible error feedback
- [x] `npm run build` passes after all fixes (1581 modules, 0 errors)

---

## 🔴 Now — Phase 2 & 3: Types + Static Renderer

Phase 1 exit criteria met. `npm run dev` works. Proceed.

- [ ] Create `src/types/layout.ts` with `LayoutConfig`, `Section`, `WireframeLayout` TypeScript interfaces
- [ ] Create `src/lib/layoutSchema.js` with a simple schema validator function
- [ ] Add JSON import validation: show user-friendly error for malformed files
- [ ] Refactor canvas rendering into `src/components/Canvas.jsx`
- [ ] Refactor grid lines into `src/components/GridOverlay.jsx`
- [ ] Refactor section block into `src/components/SectionBlock.jsx`
- [ ] Load `tp-wireframe-layout.json` on startup as default state
- [ ] Confirm all 15 Notion Command Center sections render correctly
- [ ] Confirm grid cell dimensions match JSON config math exactly

---

## 🔵 Later — Phase 4–8: Features

Do not start until Phases 1–3 are verified complete.

### Phase 4: Editable Sections
- [ ] Click-to-select sections on canvas
- [ ] Edit title, position, span, color via right sidebar
- [ ] Add new section with default values
- [ ] Delete section (with confirmation or undo)
- [ ] Validate section bounds on edit

### Phase 5: Themes
- [ ] Move themes into `src/lib/themes.js`
- [ ] Add Terminal Green or Midnight Navy theme
- [ ] Custom color overrides (background, grid, border)
- [ ] Persist theme to localStorage

### Phase 6: Export System
- [ ] PNG export — strip selection states before rasterizing
- [ ] PNG export — test at 1920×1080 for pixel accuracy
- [ ] SVG export — clean self-contained file
- [ ] JSON export — matches import schema exactly
- [ ] JSON import — validate before loading
- [ ] Export preview modal

### Phase 7: Touch Portal Polish
- [ ] Canvas size presets (1920×1080, 1280×800, 800×480)
- [ ] Snap-to-grid placement
- [ ] Section duplication
- [ ] Undo / Redo
- [ ] Keyboard shortcuts

### Phase 8: Template Library
- [ ] Save named layouts to localStorage
- [ ] Load, delete, and duplicate saved layouts
- [ ] Template gallery UI
- [ ] Export/import layout bundles

---

## ❓ Open Questions / Decisions Pending

These items need answers before the relevant phase begins.

| # | Question | Relevant Phase | Priority |
|---|---|---|---|
| Q1 | Should Vite use TypeScript template or JavaScript template? TypeScript adds schema safety but increases Phase 1 complexity. | Phase 1 | High |
| Q2 | Should `app.js` be split into multiple components immediately in Phase 1, or migrated as-is first and refactored in Phase 3? Splitting first is cleaner; migrating first is faster. | Phase 1 | High |
| Q3 | Should the seed layout be loaded from `public/tp-wireframe-layout.json` at startup via `fetch()`, or kept as a static import in `src/lib/templates.js`? The fetch approach is more "realistic"; the static import is simpler and offline-safe. | Phase 3 | Medium |
| Q4 | Is drag-and-drop section repositioning a hard requirement for Phase 4, or is sidebar-input positioning sufficient for the MVP? | Phase 4 | Medium |
| Q5 | Should section accent colors be limited to a fixed palette, or allow any CSS hex color (color picker)? Free color picker is more flexible but harder to keep consistent across themes. | Phase 4 | Low |
| Q6 | Does the app need to support multiple open layouts simultaneously, or is one layout at a time sufficient? | Phase 8 | Low |

---

## 🌟 Top 5 Recommended Next Additions

These are the five highest-value next steps after this documentation scaffold, ordered by priority:

### 1. 🏗️ Initialize Vite Project (Phase 1 — Highest Priority)
Run `npm create vite@latest` and convert `app.js` into a real runnable local application. This is the single blocker for all subsequent work. Without a working dev server, nothing else can be tested or iterated on.

### 2. 📄 Generate `tp-wireframe-layout.json` as a Static File
Export the Notion Command Center layout from the app (or write it by hand from the `app.js` TEMPLATES constant) and commit it as a static file in the repo. This becomes the canonical seed layout and source of truth for all testing.

### 3. 🧩 Componentize the Canvas Renderer (Phase 3)
Break `app.js`'s monolithic 662-line React component into focused, testable components: `Canvas.jsx`, `GridOverlay.jsx`, `SectionBlock.jsx`, `Toolbar.jsx`, `LeftSidebar.jsx`, `RightSidebar.jsx`. This makes every future feature addition much safer and faster.

### 4. 📐 Add TypeScript Types for the Layout Schema (Phase 2)
Define `LayoutConfig`, `Section`, and `WireframeLayout` interfaces in `src/types/layout.ts`. This enforces the JSON schema contract at the code level and prevents silent bugs when new fields are added or types are mismatched.

### 5. 🖼️ Harden the PNG Export Pipeline (Phase 6 — Early Validation)
Test the existing `exportPNG()` function from `app.js` at full 1920×1080 resolution in multiple browsers (Chrome, Firefox, Edge). Identify any rendering gaps (font issues, background fill gaps, selection state leaking into export) and fix them before they become systemic. Export quality is the whole product.

---

*Last updated: 2026-05-17 · Phase 0 — Documentation Scaffold*
