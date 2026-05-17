# Roadmap — Touch Portal Wireframe Designer

> This roadmap is phased deliberately. **Do not skip phases.** Each phase depends on clean completion of the one before it. Phases are small by design to ensure clean change history and clear rollback points.

---

## Phase 0 — Root Documentation Scaffold
**Status: ✅ Complete**

Set up the project's documentation foundation before writing any production code.

- [x] `README.md` — Project overview
- [x] `START_HERE.md` — Developer onboarding
- [x] `INDEX.md` — File map
- [x] `CHANGELOG.md` — Change history
- [x] `ROADMAP.md` — This file
- [x] `PROJECT_CONTEXT.md` — Product context and constraints
- [x] `DECISIONS.md` — Architectural decision log
- [x] `TODO.md` — Task tracker
- [x] `tp-wireframe-layout.json` — Canonical seed layout file

---

## Phase 1 — Project Setup and Dependency Installation
**Status: 📋 Planned**

Convert the `app.js` prototype into a proper local Vite + React project.

- [ ] Initialize Vite project (`npm create vite@latest`)
- [ ] Install dependencies: `react`, `react-dom`, `lucide-react`
- [ ] Create `index.html` entry point
- [ ] Move `app.js` logic into `src/App.jsx`
- [ ] Confirm `npm run dev` starts successfully
- [ ] Move `tp-wireframe-layout.json` into `public/`
- [ ] Add `.gitignore`
- [ ] Initialize git repository

**Exit criteria:** `npm run dev` opens the working designer in a browser.

---

## Phase 2 — Type Definitions and Layout Schema Validation
**Status: 📋 Planned**

Add TypeScript types and a JSON schema validator so the layout format is documented and enforced.

- [ ] Create `src/types/layout.ts` with `LayoutConfig`, `Section`, and `WireframeLayout` types
- [ ] Create `src/lib/layoutSchema.js` with a schema validator
- [ ] Validate imported JSON files against schema before loading
- [ ] Add meaningful error messages for invalid JSON imports

**Exit criteria:** Importing a malformed JSON file shows a clear error. Valid files load correctly.

---

## Phase 3 — Static Canvas Renderer from JSON
**Status: 📋 Planned**

Ensure the canvas renders exactly what the JSON file describes — pixel-perfect, no state bugs.

- [ ] Refactor `app.js` SVG renderer into `src/components/Canvas.jsx`
- [ ] Refactor grid rendering into `src/components/GridOverlay.jsx`
- [ ] Refactor section block into `src/components/SectionBlock.jsx`
- [ ] Load `tp-wireframe-layout.json` on startup as initial state
- [ ] Confirm all 15 Notion Command Center sections render correctly
- [ ] Confirm grid lines, margins, and gaps match JSON config values

**Exit criteria:** Loading `tp-wireframe-layout.json` produces a pixel-accurate canvas render.

---

## Phase 4 — Editable Section System
**Status: 📋 Planned**

Make sections fully editable via the UI sidebar.

- [ ] Click-to-select a section on the canvas
- [ ] Edit section title inline
- [ ] Edit section grid position (col, row, colSpan, rowSpan) via sidebar
- [ ] Edit section accent color via sidebar
- [ ] Add new section with sane defaults
- [ ] Delete a section
- [ ] Validate section bounds (no overflow past grid edges)
- [ ] Keyboard shortcut: Delete key removes selected section

**Exit criteria:** All 15 sections of the seed layout can be renamed, repositioned, and recolored without bugs.

---

## Phase 5 — Style Presets and Theme Controls
**Status: 📋 Planned**

Add full theme control and style presets.

- [ ] Separate `THEMES` into `src/lib/themes.js`
- [ ] Dark theme (existing)
- [ ] Notion Light theme (existing)
- [ ] Blueprint theme (existing)
- [ ] Add at least one new theme: Terminal Green or Midnight Navy
- [ ] Allow custom background color override
- [ ] Allow custom grid line color override
- [ ] Allow custom section border color override
- [ ] Persist theme preference to localStorage

**Exit criteria:** All themes render correctly and persist between page reloads.

---

## Phase 6 — Export System (PNG, SVG, JSON)
**Status: 📋 Planned**

Complete, reliable export pipeline.

- [ ] **PNG Export** — Full-resolution canvas (1920×1080) via HTML Canvas API
  - [ ] Strip selection indicators before export
  - [ ] Export clean background only (no editor chrome)
  - [ ] Save as `touch-portal-wireframe.png`
- [ ] **SVG Export** — Clean SVG file via XMLSerializer
  - [ ] Save as `touch-portal-wireframe.svg`
- [ ] **JSON Export** — Full layout state as `tp-wireframe-layout.json`
- [ ] **JSON Import** — Load and validate any exported JSON file
- [ ] Export preview modal showing what the output will look like

**Exit criteria:** PNG exports are pixel-perfect, match canvas exactly, and are clean (no UI chrome).

---

## Phase 7 — Touch Portal Usability Polish
**Status: 🔮 Future**

Make the tool genuinely useful for daily Touch Portal layout planning.

- [ ] Canvas size presets: 1920×1080, 1280×800, 800×480 (Stream Deck), custom
- [ ] Snap-to-grid section placement
- [ ] Section duplication
- [ ] Undo / Redo history
- [ ] Grid cell size preview (show actual px dimensions per cell)
- [ ] Section count indicator
- [ ] Empty canvas placeholder CTA
- [ ] Keyboard shortcuts panel

**Exit criteria:** A non-technical user can design a full Touch Portal layout from scratch in under 10 minutes.

---

## Phase 8 — Template Library and Saved Layouts
**Status: 🔮 Future**

Persistent layout management.

- [ ] Save layout to localStorage with a name
- [ ] Load saved layouts from localStorage
- [ ] Delete saved layouts
- [ ] Duplicate layout with a new name
- [ ] Template gallery UI (grid of layout previews)
- [ ] Built-in templates:
  - Notion Command Center (15×7)
  - Stream Deck Compact (5×3)
  - Blank Grid (custom)
  - Productivity Hub (custom)
  - Media Control (custom)
- [ ] Export all saved layouts as a ZIP bundle
- [ ] Import a ZIP bundle of layouts

**Exit criteria:** User can maintain a personal library of saved wireframe layouts between sessions.

---

## Status Key

| Symbol | Meaning |
|---|---|
| ✅ Complete | Phase is done |
| 🔄 In Progress | Currently being worked on |
| 📋 Planned | Approved, not started |
| 🔮 Future | Aspirational, not yet committed |
| ❌ Dropped | Decided not to do |

---

*Last updated: 2026-05-17 · Phase 0 — Documentation Scaffold*
