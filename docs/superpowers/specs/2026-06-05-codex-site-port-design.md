# Codex Site Port — Design

**Date:** 2026-06-05
**Branch:** `redesign`
**Status:** Approved (brainstorming complete)

## Goal

Port the "Codex" personal-site design (currently a HTML/CSS/JS + React prototype in
`Personal Website (amcknight.ca)/design_handoff_personal_site/`) into a real, maintainable
static site that deploys via GitHub Pages at **amcknight.ca**, replacing the existing
placeholder `index.html` (the old mangort stub).

The prototype is treated as **reference intent, not gospel** — recreate the look/copy/behavior
faithfully where it serves, flag and skip anything that seems off, and build up incrementally.
Copy is ~90% final (expect edits); imagery is in flux and placeholder-only until launch.

## Decisions

- **Stack:** Plain HTML/CSS/JS at the repo root. No build step — GitHub Pages serves it
  directly. Chosen because it is a single-scroll content site, copy/images are in flux (editing
  one file is fastest), and the handoff explicitly recommends a light stack with `styles.css`
  ported verbatim and the CSS-variable architecture preserved.
- **Mobile:** Responsive reflow to start — same content and art direction, layout stacks to a
  calm single-column reading view, heavy decoration (edge figures, etc.) drops out. A distinct
  mobile treatment can come later as its own pass.
- **Git flow:** All work on the `redesign` branch. `master` (the live mangort stub) stays
  untouched until we deliberately merge. Preview locally before any deploy.
- **Audio:** Dropped entirely for v1. No `/audio/`, no `#music-toggle`, no background-score code.
- **Deferred / optional for v1:** dust motes and the full easter-egg set (Konami code, typing
  "mangort", coordinate toasts, whispers). Get a beautiful, correct, readable site standing
  first; layer playful extras later.

## Repo layout (everything at root — Pages serves the root)

```
/index.html        the page (replaces the old mangort stub)
/styles.css        ported from the prototype; CSS-variable architecture intact
/script.js         vanilla, progressive-enhancement only
/figures.json      edge-figure manifest (owner adds 1 line + an image to extend the rotation)
/images/           placeholders now; licensed assets before launch
/CNAME             keep (amcknight.ca)
/package.json       tiny — just a `dev` script for the local server
/.gitignore        ignore the reference folder, screenshots, .playwright-mcp, node_modules
/docs/…            this spec and the implementation plan
```

The `Personal Website (amcknight.ca)/` reference folder **stays on disk but untracked/gitignored**
— it carries unlicensed placeholder art and the React authoring panel we are not shipping. It is
our source-of-truth reference while building.

## Local dev pipeline

No build step, so dev is a static server with live-reload: `npx live-server .` (auto-refresh on
save), wrapped as `npm run dev` via a minimal `package.json`. Preview at `localhost:8080`.
Headless-browser screenshots at desktop + mobile widths used to verify as we go.

## What we drop from the prototype

- The React authoring layer: `app.jsx`, `tweaks-panel.jsx`, `image-slot.js`, and the
  in-browser Babel/React CDN scripts. Final Tweak values get baked into `:root`; project-card
  niches become plain `<img>`.
- All audio code and assets.
- (v1) dust motes and easter eggs — code structured so they can be added back cleanly later.

## Key build principles

- **Progressive enhancement.** Reveal-on-scroll, edge figures, glosses, etc. enhance a fully
  visible, readable base. Content must render with no JS, with reduced-motion, and in print —
  the prototype's reveal animation hides content by default, which we explicitly fix.
- **CSS-variable-driven.** Keep the token architecture so palette/texture/type iteration stays
  cheap. Bake chosen "mood"/knob values into `:root`.
- **Manifest-driven edge figures.** Move the inline manifest to a fetched `figures.json`.

## Milestones (incremental build order)

- **M0 · Scaffold + pipeline** — `redesign` branch (done), repo-root skeleton, port `styles.css`,
  minimal `index.html` (frontispiece + one section), `package.json` dev script, `.gitignore`,
  live server running. *Goal: see it at localhost.*
- **M1 · Structure + copy** — all rooms as semantic HTML with current (~90%) copy and real
  project data. No JS yet; everything visible by default.
- **M2 · Room engine + type polish** — painterly backgrounds, type scale, spacing matched to
  reference; final Tweak values baked into `:root`; React deps fully removed.
- **M3 · Progressive-enhancement JS** — reveal-on-scroll (visible base state), edge figures from
  `figures.json`, glosses. Then the optional/cuttable layer (nocturne + the deferred extras when
  we choose to add them).
- **M4 · Mobile reflow pass** — single-column calm reading view; heavy decoration drops out;
  verified at phone widths.
- **M5 · Assets + licensing** — replace placeholders with licensed art, add credit lines.
  **Hard gate before the site goes public.**
- **M6 · Deploy** — merge `redesign` → `master`, verify on amcknight.ca.

## Success criteria

- Site renders correctly at desktop and phone widths from a local `npm run dev` server.
- No build step required to deploy; `master` root is directly servable by GitHub Pages.
- Content readable with JS disabled and with reduced-motion preferred.
- No unlicensed assets or audio shipped; reference folder not committed.
- `master`/live site unchanged until an intentional merge.
