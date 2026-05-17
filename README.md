# Touch Portal Wireframe Designer

> **Browser-based wireframe background generator for Touch Portal layouts.**

---

## ⚠️ Important Distinction

This tool creates **empty wireframe background images** for use inside Touch Portal.

It does **NOT** create functional Touch Portal pages, buttons, macros, or active dashboards.
The exported backgrounds are static image files. You place real Touch Portal buttons *on top of them* afterward.

---

## What This Is

**Touch Portal Wireframe Designer** is a browser-based web application that lets you visually design, customize, and export empty grid-based wireframe backgrounds compatible with Touch Portal's canvas dimensions.

The workflow is:

1. Open the designer in a browser
2. Configure your canvas size, grid, margins, gaps, and theme
3. Place and label named section containers (e.g. "Capture Inbox", "Today", "Tasks")
4. Export the result as a PNG background image
5. Import that PNG into Touch Portal as your page background
6. Place real Touch Portal buttons on top of the background — aligned to the wireframe grid

---

## Current Status

**📋 Phase 0 — Documentation Scaffold / Pre-MVP**

The project currently contains:
- `app.js` — A working React prototype of the canvas designer (self-contained, playground-ready)
- Root documentation files (this file and companions)

No build system, dependency installation, or framework setup has been completed yet.
The application is not yet runnable as a standalone local project.

---

## Seed Layout Reference

The canonical initial layout is the **Notion Command Center** wireframe, defined in `app.js` (as an inline template) and will be exported as:

```
tp-wireframe-layout.json
```

**Canvas:** 1920 × 1080 px · **Grid:** 15 columns × 7 rows · **Theme:** Dark

**15 starter sections:**

| Section | Position | Accent Color |
|---|---|---|
| Capture Inbox | col 0–2, row 0–1 | Violet |
| Today | col 3–6, row 0–1 | Blue |
| Tasks | col 7–9, row 0–1 | Emerald |
| Projects | col 10–12, row 0–1 | Sky |
| Areas | col 13–14, row 0–1 | Amber |
| Resources | col 0–3, row 2–3 | Teal |
| Databases | col 4–10, row 2–3 | Violet |
| Templates | col 11–14, row 2–3 | Yellow |
| Meetings | col 0–3, row 4–5 | Red |
| Content | col 4–7, row 4–5 | Blue |
| AI Tools | col 8–10, row 4–5 | Fuchsia |
| Automations | col 11–14, row 4–5 | Cyan |
| Archive | col 0–3, row 6 | Slate |
| Admin | col 4–7, row 6 | Rose |
| Search | col 8–14, row 6 | Blue |

---

## Planned Core Features

- [ ] Load and parse layout JSON files
- [ ] Interactive canvas with drag-to-position section blocks
- [ ] Real-time grid, margin, and gap controls
- [ ] Named, titled section containers with accent colors
- [ ] Multiple visual themes (Dark, Light, Blueprint)
- [ ] Export: PNG background (canvas-rendered, full resolution)
- [ ] Export: SVG layout file
- [ ] Export/Import: JSON layout files
- [ ] Template library with saved layouts
- [ ] Section icons (Phase 6+)
- [ ] Touch Portal canvas size presets

---

## Planned Tech Stack

> ⚠️ Not yet finalized. See `DECISIONS.md` for architectural decisions.

| Layer | Candidate |
|---|---|
| UI Framework | React (Vite) |
| Canvas Rendering | SVG (inline React) |
| Styling | Vanilla CSS or CSS Modules |
| Export (PNG) | HTML Canvas API |
| Export (SVG) | XMLSerializer |
| State | useState / useReducer (or Zustand) |
| Build Tool | Vite |

---

## Touch Portal Context

[Touch Portal](https://www.touch-portal.com/) is a macro control application that turns smartphones and tablets into customizable control surfaces.

Pages in Touch Portal have a fixed canvas size (e.g., 1920×1080). Users assign buttons to grid positions on those pages. This designer helps you plan your button layout *visually* before committing to placing real buttons in Touch Portal, by exporting a structured background image that acts as a visual planning guide.

---

## What the Exported Wireframe Contains

✅ Titled empty section containers  
✅ Accent color bars per section  
✅ Blank interiors with faint dashed placement guides  
✅ Grid cell outlines  
✅ Margin and gap spacing  

## What the Exported Wireframe Does NOT Contain

❌ Populated macro buttons  
❌ Fake task lists or project data  
❌ Fake calendar events  
❌ Fake database rows  
❌ Dashboard content of any kind  
❌ Placeholder paragraphs  

---

## Related Files

| File | Purpose |
|---|---|
| `app.js` | Working React prototype of the designer |
| `tp-wireframe-layout.json` | Seed layout export (to be generated) |
| `START_HERE.md` | Onboarding guide for new dev sessions |
| `ROADMAP.md` | Phased development plan |
| `DECISIONS.md` | Architectural decision log |
| `TODO.md` | Active task list |

---

*Last updated: 2026-05-17 · Phase 0 — Documentation Scaffold*
