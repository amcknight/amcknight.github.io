# Codex Site Port Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port the "Codex" personal-site prototype into a maintainable, no-build static site at the repo root that GitHub Pages serves at amcknight.ca, replacing the old mangort stub.

**Architecture:** Plain HTML/CSS/JS at the repo root — `index.html` + `styles.css` (ported verbatim from the prototype) + `script.js` (vanilla, progressive-enhancement only) + `figures.json`. No build step. Work happens on the `redesign` branch; `master`/live stays untouched until an intentional merge. The React authoring panel, audio, dust motes, and easter eggs are dropped/deferred for v1.

**Tech Stack:** HTML5, CSS (custom properties / oklch / CSS-variable architecture), vanilla ES, `live-server` for local preview.

**Verification note:** This is a static site with no unit-test framework, so each task is verified by *observation*: load the page from the local dev server, check that the expected content renders, the browser console is clean, and (where relevant) content stays visible with JavaScript disabled. The prototype at `Personal Website (amcknight.ca)/design_handoff_personal_site/` is the reference for exact markup and styling.

**Reference paths (the prototype, do not ship):**
- `Personal Website (amcknight.ca)/design_handoff_personal_site/index.html`
- `Personal Website (amcknight.ca)/design_handoff_personal_site/styles.css`
- `Personal Website (amcknight.ca)/design_handoff_personal_site/script.js`
- `Personal Website (amcknight.ca)/design_handoff_personal_site/images/`

Throughout, this reference folder is abbreviated **`PROTO/`**.

---

## File structure

| File | Responsibility |
|------|----------------|
| `index.html` | The whole page: all rooms/sections as semantic HTML. |
| `styles.css` | All design tokens, room engine, components, responsive rules. Ported verbatim, then trimmed of deferred-feature rules. |
| `script.js` | Progressive enhancement only: reveal-on-scroll, edge-figure cycling, nocturne open/close. |
| `figures.json` | Edge-figure manifest (owner extends by adding an image + one entry). |
| `images/` | Imagery (placeholder for now). |
| `package.json` | Minimal — a `dev` script running `live-server`. |
| `.gitignore` | Excludes the reference folder, screenshots, `.playwright-mcp/`, `node_modules/`. |

---

## M0 · Scaffold + pipeline

### Task 1: Repo hygiene and dev server

**Files:**
- Create: `.gitignore`
- Create: `package.json`

- [ ] **Step 1: Write `.gitignore`**

```gitignore
# local dev / tooling
node_modules/
.playwright-mcp/
*.jpeg
*.png.bak

# design reference — unlicensed placeholder art + React authoring panel, never shipped
Personal Website (amcknight.ca)/
```

(Note: `images/` contains real `.png`/`.jpg` we *do* want to track; the `*.jpeg` line only ignores stray screenshot exports at the repo root. If a real asset is a `.jpeg`, force-add it with `git add -f`.)

- [ ] **Step 2: Write `package.json`**

```json
{
  "name": "amcknight-ca",
  "private": true,
  "version": "1.0.0",
  "description": "amcknight.ca — the Codex personal site",
  "scripts": {
    "dev": "live-server --port=8080 --no-browser ."
  }
}
```

- [ ] **Step 3: Start the dev server**

Run: `npx --yes live-server --port=8080 --no-browser .`
Expected: server boots and logs `Serving "." at http://127.0.0.1:8080`. Leave it running in the background. (There is no `index.html` yet, so the page will 404 / show a directory listing — that is fine; the next task adds the page.)

- [ ] **Step 4: Commit**

```bash
git add .gitignore package.json
git commit -m "chore: add gitignore and dev-server scripts"
```

---

### Task 2: Port styles.css and stand up the frontispiece

This is the first visible milestone — porting the stylesheet and the masthead/frontispiece room so something renders at localhost.

**Files:**
- Create: `styles.css` (copied from `PROTO/styles.css`)
- Create: `index.html` (head + study room only, for now)

- [ ] **Step 1: Copy the stylesheet verbatim**

Copy `PROTO/styles.css` to `./styles.css` byte-for-byte. Do not edit it yet — deferred-feature rules (motes/music/image-slot) are trimmed later in Task 9. Verify the copy with: `git diff --no-index "Personal Website (amcknight.ca)/design_handoff_personal_site/styles.css" styles.css` → expected: no differences.

- [ ] **Step 2: Create `index.html` with the head and the study room**

Create `index.html` with exactly this content (this is the prototype's `<head>` + study room, with a tiny inline script added that marks the document as JS-capable for progressive enhancement):

```html
<!DOCTYPE html>
<html lang="en" data-mood="">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Andrew McKnight — amcknight.ca</title>
<meta name="description" content="Andrew McKnight — engineer of distributed systems and weird-science apparatus. Vancouver, BC." />
<link rel="stylesheet" href="styles.css" />
<script>document.documentElement.classList.add('js');</script>
</head>
<body>

<!-- ============ STUDY ROOM (masthead + frontispiece) ============ -->
<div class="room room--study" data-screen-label="frontispiece">
  <header class="masthead">
    <div class="masthead-bar mono">
      <span><a href="#top">Amcknight.ca</a></span>
      <span class="coords" id="coords" title="Vancouver, BC">49.2827&deg; N · 123.1207&deg; W</span>
      <span>Codex · MMXXVI</span>
    </div>
    <hr class="rule-double" style="margin-top:14px" />
  </header>

  <section class="front" id="top">
    <div class="front-lede">
      <div class="overline mono">Frontispiece · Fig. I</div>
      <h1>
        <span class="given">Andrew</span>
        McKnight
      </h1>
      <p class="subtitle">Engineer of distributed systems &amp; weird-science apparatus.</p>
      <p class="standfirst">
        I build <span class="gloss" data-gloss="Crawl infrastructure at 10M+ pages/day; Spark/Hadoop pipelines; warehouses that don't fall over.">infrastructure that moves a lot of data without complaint</span>,
        and — on my own time — strange instruments: an artificial chemistry that
        replicates itself, a formal grammar for utility and gambles, a memory-watcher
        that times Mario.
      </p>
    </div>

    <figure class="plate front-plate">
      <div class="plate-img" id="frontispiece-plate" title="Homo distributus">
        <img src="images/figure-star.jpg" alt="A star-headed figure, after Remedios Varo" />
      </div>
      <figcaption class="plate-cap mono">
        <span>Pl. I</span>
        <em>Homo distributus</em>
        <span>v.2026</span>
      </figcaption>
    </figure>
  </section>
</div>

</body>
</html>
```

- [ ] **Step 3: Copy the images the page references so far**

Copy the prototype `images/` folder to `./images/`. (All sections will reference these placeholders.) Verify `images/figure-star.jpg`, `images/figure-star-green.png`, `images/figure-star-violet.png`, `images/green-rings.jpg`, and `images/moon-flowers.jpg` exist at `./images/`.

- [ ] **Step 4: Verify in the browser**

Load `http://localhost:8080/` (dev server from Task 1). Expected:
- The deep terracotta-bronze study room renders with the masthead bar, the big "Andrew McKnight" display name (given name in accent italic), the tagline, the standfirst paragraph, and the gilt-framed star figure plate on the right.
- Browser console shows **no errors** (the favicon 404 is acceptable).

- [ ] **Step 5: Commit**

```bash
git add index.html styles.css images
git commit -m "feat: port stylesheet and frontispiece study room"
```

---

## M1 · Structure + copy (all rooms as static HTML)

Each task below appends one room/section to `index.html`, copied from the corresponding lines of `PROTO/index.html`. Do **not** copy the trailing `<script>` tags, the `<audio>`/`#music-toggle`/`#motes`/`#tweaks-root` elements, or the inline `figures-manifest` script — those are handled (or dropped) in later tasks.

### Task 3: Work section + plate-line divider

**Files:**
- Modify: `index.html` (insert before `</body>`)

- [ ] **Step 1: Add the `<main>` wrapper and Work section**

Insert this immediately after the closing `</div>` of the study room (copied verbatim from `PROTO/index.html` lines 52–109):

```html
<main>

  <!-- ============ I — ON THE WORK ============ -->
  <section class="section" id="work" data-screen-label="on-the-work">
    <div class="edge-figure edge-left" data-edge="left" aria-hidden="true"></div>
    <div class="section-head rise">
      <div class="num mono">№ I</div>
      <div>
        <h2>Work</h2>
      </div>
    </div>

    <div class="essay">
      <div class="aside-note mono rise">
        <p>Currently sole developer on a Phoenix/Elixir application replacing a legacy platform.</p>
        <p>Open to teams doing agent orchestration, scientific computing, or backend infrastructure.</p>
        <p>Vancouver, BC.</p>
      </div>
      <div class="body rise">
        <p>
          Most of my professional life has been spent moving data at scale and making sure
          it arrives intact: crawl systems metering ten million pages a day, batch analytics
          ground down from long brittle chains into a few solid queries, warehouses designed
          to be boring on purpose.
        </p>
        <p>
          The temperament underneath it is the part I'd rather be hired for. I profile things
          out of <span class="gloss" data-gloss="First month at STAT: profiled the HTML parsers, proposed targeted changes, lifted throughput ~80%, retired six servers.">curiosity</span>
          and they get faster. I invent small rituals — a standing meeting for deciding
          hard things <em>before</em> committing to them — and the team keeps them. I push for
          modular, testable code the way other people push for tidiness, because it is the
          same thing.
        </p>
        <p>
          Then there is the other half: a long stretch spent on independent technical work
          that no one asked for and I could not stop doing. Artificial chemistry. Decision
          theory in a proof assistant. The origins of life, read about at length. I'm looking
          for somewhere those two halves are the same person — engineering rigor and
          weird-science curiosity, used on the same desk.
        </p>
      </div>
    </div>
  </section>

  <!-- delicate plate-line divider -->
  <div class="plate-divider" aria-hidden="true">
    <svg viewBox="0 0 1200 120" preserveAspectRatio="xMidYMid meet">
      <path class="s s-green" d="M40,60 C300,24 460,24 600,60 S900,96 1160,60" />
      <path class="s s-gold"  d="M40,60 C300,96 460,96 600,60 S900,24 1160,60" />
      <path class="s s-red"   d="M40,60 C380,46 500,78 600,46 S820,78 1160,60" />
      <path class="s s-blue"  d="M40,60 C380,74 500,42 600,74 S820,42 1160,60" />
      <circle class="ring" cx="600" cy="60" r="12" />
      <circle class="node-gold" cx="600" cy="60" r="3" />
      <circle class="node" cx="40" cy="60" r="2.6" />
      <circle class="node" cx="1160" cy="60" r="2.6" />
      <text class="cap" x="600" y="98" text-anchor="middle">Fig. ii · crossing</text>
    </svg>
  </div>
```

- [ ] **Step 2: Verify**

Reload `http://localhost:8080/`. Expected: below the study room, a light "vellum" Work room with `№ I`, the "Work" heading, the mono aside-note column, the three-paragraph essay, and the colored "crossing" SVG divider. The dotted-underline glosses show a tooltip on hover. Console clean.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add Work section and plate-line divider"
```

---

### Task 4: Experience section

**Files:**
- Modify: `index.html` (insert after the plate-divider, still inside `<main>`)

- [ ] **Step 1: Add the Experience section**

Insert this after the plate-divider `</div>` (copied verbatim from `PROTO/index.html` lines 111–170, including the closing `</main>`):

```html
  <!-- ============ II — FIELD RECORD ============ -->
  <section class="section" id="record" data-screen-label="field-record">
    <div class="section-head rise">
      <div class="num mono">№ II</div>
      <div>
        <h2>Experience</h2>
        <p class="dek">Newest first.</p>
      </div>
    </div>

    <div class="edge-figure edge-right" data-edge="right" aria-hidden="true"></div>

    <div class="roles">
      <article class="role-card rise">
        <div class="rc-top"><span class="rc-year mono">2025 — present</span><span class="rc-where mono">Vancouver</span></div>
        <h3>ReallyTrusted</h3>
        <div class="rc-role">Senior Software Engineer · sole developer</div>
        <p class="rc-note">Building <span class="seal">“The Hub”</span>, a Phoenix LiveView application replacing the company's core platform. Domain modelling in Elixir/Ash, an OIDC bridge between old and new, and AI-assisted workflows throughout — every decision from data model to deployment.</p>
        <div class="rc-tags"><span>Elixir</span><span>Phoenix</span><span>Ash</span><span>OIDC</span></div>
      </article>
      <article class="role-card rise">
        <div class="rc-top"><span class="rc-year mono">2017 — 2020</span><span class="rc-where mono">Vancouver</span></div>
        <h3>STAT Search Analytics</h3>
        <div class="rc-role">Senior Data Services Engineer · acq. by Moz</div>
        <p class="rc-note">Distributed crawl &amp; analytics behind an SEO product — 10M+ pages a day. Replaced a multi-stage CTR pipeline with three solid SparkQL queries; built <span class="seal">“Juxtapose”</span>, catching crawl anomalies before clients did. Retired six servers by profiling parsers for fun.</p>
        <div class="rc-tags"><span>Scala</span><span>Spark</span><span>Hadoop</span><span>AWS</span></div>
      </article>
      <article class="role-card rise">
        <div class="rc-top"><span class="rc-year mono">2013 — 2014</span><span class="rc-where mono">Burnaby</span></div>
        <h3>Samsung</h3>
        <div class="rc-role">Big Data Engineer · Vancouver Cloud Lab</div>
        <p class="rc-note">R&amp;D at the enterprise cloud lab: an end-to-end internal data warehouse serving multiple teams, a Python workflow engine over RabbitMQ/SQS, and session-aggregation tooling for Android analytics.</p>
        <div class="rc-tags"><span>Redshift</span><span>Python</span><span>Pentaho</span></div>
      </article>
    </div>

    <div class="roles roles-earlier">
      <article class="role-card small rise">
        <div class="rc-top"><span class="rc-year mono">2011 — 12</span><span class="rc-where mono">Seattle</span></div>
        <h3>Medio Systems</h3>
        <p class="rc-note">Recommendation infrastructure in Hadoop/Hive/HBase; A/B testing &amp; custom MapReduce.</p>
      </article>
      <article class="role-card small rise">
        <div class="rc-top"><span class="rc-year mono">2009 — 11</span><span class="rc-where mono">Seattle</span></div>
        <h3>Big Fish Games</h3>
        <p class="rc-note">RESTful services in Java/Spring — the job that pulled me toward data.</p>
      </article>
      <article class="role-card small rise">
        <div class="rc-top"><span class="rc-year mono">2008</span><span class="rc-where mono">Vancouver</span></div>
        <h3>UBC — iCAPTURE</h3>
        <p class="rc-note">Semantic-web tooling for biological measurement; ontologies &amp; GFO philosophers.</p>
      </article>
      <article class="role-card small rise">
        <div class="rc-top"><span class="rc-year mono">B.Sc.</span><span class="rc-where mono">SFU</span></div>
        <h3>Computer Science</h3>
        <p class="rc-note">Databases &amp; AI concentration. Minor in philosophy.</p>
      </article>
    </div>
  </section>
</main>
```

- [ ] **Step 2: Verify**

Reload. Expected: an Experience vellum room with `№ II`, three large role cards (ReallyTrusted / STAT / Samsung) with tech-tag chips, and a row of four small role cards (Medio / Big Fish / UBC / SFU). Hovering a card lifts it slightly. Console clean.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add Experience section"
```

---

### Task 5: Projects (lab room) — niches as plain elements

The prototype uses a custom `<image-slot>` web component for the project figure niches. We replace each with a plain styled niche `<div>` (no per-project art yet — images are in flux) so the cards render without the React/web-component dependency.

**Files:**
- Modify: `index.html` (insert after `</main>`)
- Modify: `styles.css` (add a `.spec-img` rule)

- [ ] **Step 1: Add a niche style to `styles.css`**

The prototype styled `.spec-fig image-slot` at line 309. Add an equivalent rule for our plain niche. Insert immediately after the existing `.spec-fig image-slot { ... }` line:

```css
.spec-fig .spec-img { display: block; width: 100%; height: 132px; border-radius: calc(var(--radius) - 1px); background: oklch(0.24 0.03 100); }
```

- [ ] **Step 2: Add the lab room**

Insert after the closing `</main>` (this is `PROTO/index.html` lines 172–279, with each `<image-slot ...></image-slot>` replaced by `<div class="spec-img" aria-hidden="true"></div>` and the two `<span>drop image</span>` caption labels changed to `<span>figure — to come</span>`):

```html
<!-- ============ III — THE LAB (deep cabinet) ============ -->
<div class="room room--lab" data-screen-label="the-lab">
  <section class="section" id="lab">
    <div class="section-head rise">
      <div class="num mono">№ III</div>
      <div>
        <h2>Projects</h2>
        <p class="dek">Independent work, 2020–present.</p>
      </div>
    </div>

    <p class="lab-intro rise">
      Mostly ongoing; one of them shipped. Each carries an honest status and a link.
    </p>

    <div class="lab">
      <article class="spec rise">
        <figure class="spec-fig"><div class="spec-img" aria-hidden="true"></div><figcaption class="figcap mono"><span>Pl. II — figure</span><span>figure — to come</span></figcaption></figure>
        <div class="spec-top">
          <div><h3>jigglefab</h3><div class="latin">Artificial chemistry · universal constructor</div></div>
          <span class="lang mono">Rust</span>
        </div>
        <p>A universal constructor grown inside a custom artificial chemistry — structures that self-replicate under thermodynamic-like constraints. I designed the interaction rules, the spatial model, and the visualization.</p>
        <div class="status"><span class="dot"></span><span class="state">Active</span></div>
        <a class="repo mono" href="https://github.com/amcknight/jigglefab" target="_blank" rel="noopener">github.com/amcknight/jigglefab ↗</a>
      </article>

      <article class="spec rise">
        <figure class="spec-fig"><div class="spec-img" aria-hidden="true"></div><figcaption class="figcap mono"><span>Pl. III — figure</span><span>figure — to come</span></figcaption></figure>
        <div class="spec-top">
          <div><h3>qtility</h3><div class="latin">Decision theory, formalized in Agda</div></div>
          <span class="lang mono">Agda</span>
        </div>
        <p>Probability, preference, gambles and utility theory formalized in a dependently-typed proof assistant, with a detour into the basics of quantum computation.</p>
        <div class="status amber"><span class="dot"></span><span class="state">Paused</span></div>
        <a class="repo mono" href="https://github.com/amcknight/qtility" target="_blank" rel="noopener">github.com/amcknight/qtility ↗</a>
      </article>

      <article class="spec rise">
        <figure class="spec-fig"><div class="spec-img" aria-hidden="true"></div><figcaption class="figcap mono"><span>Pl. IV — figure</span><span>figure — to come</span></figcaption></figure>
        <div class="spec-top">
          <div><h3>Where's My Chicken, Man?</h3><div class="latin">Released game · community speedrun board</div></div>
          <span class="lang mono">Game · PC</span>
        </div>
        <p>A small game I designed and shipped. Other people now speedrun it — there's an <span class="seal" style="color:var(--accent)">egg%</span> category, a glitchless 100%, and a community leaderboard.</p>
        <div class="status teal"><span class="dot"></span><span class="state">Released</span></div>
        <a class="repo mono" href="https://www.speedrun.com/wheres_my_chicken_man" target="_blank" rel="noopener">speedrun.com/wheres_my_chicken_man ↗</a>
      </article>

      <article class="spec rise">
        <figure class="spec-fig"><div class="spec-img" aria-hidden="true"></div><figcaption class="figcap mono"><span>Pl. V — figure</span><span>figure — to come</span></figcaption></figure>
        <div class="spec-top">
          <div><h3>kaizosplits</h3><div class="latin">SMW speedrun autosplitter · LiveSplit</div></div>
          <span class="lang mono">C#</span>
        </div>
        <p>An autosplitter for Super Mario World romhack speedruns. Reverse-engineered game memory and built a custom <code>SMW.dll</code> for real-time watching, integrated with LiveSplit. Used by the community for years.</p>
        <div class="status teal"><span class="dot"></span><span class="state">Maintained</span></div>
        <a class="repo mono" href="https://github.com/amcknight/kaizosplits" target="_blank" rel="noopener">github.com/amcknight/kaizosplits ↗</a>
      </article>

      <article class="spec rise">
        <figure class="spec-fig"><div class="spec-img" aria-hidden="true"></div><figcaption class="figcap mono"><span>Pl. VI — figure</span><span>figure — to come</span></figcaption></figure>
        <div class="spec-top">
          <div><h3>spinlab</h3><div class="latin">SMW speedrun practice system</div></div>
          <span class="lang mono">Python</span>
        </div>
        <p>A practice system for SMW romhack speedruns — savestates, sectioning, and tooling for drilling hard sections. Sibling to kaizosplits.</p>
        <div class="status"><span class="dot"></span><span class="state">Active</span></div>
        <a class="repo mono" href="https://github.com/amcknight/spinlab" target="_blank" rel="noopener">github.com/amcknight/spinlab ↗</a>
      </article>

      <article class="spec rise">
        <figure class="spec-fig"><div class="spec-img" aria-hidden="true"></div><figcaption class="figcap mono"><span>Pl. VII — figure</span><span>figure — to come</span></figcaption></figure>
        <div class="spec-top">
          <div><h3>gort</h3><div class="latin">Twitch chatbot</div></div>
          <span class="lang mono">Python</span>
        </div>
        <p>The chatbot in the Twitch channel — and the reason the handle is <em>man·gort</em>.</p>
        <div class="status teal"><span class="dot"></span><span class="state">Running</span></div>
        <a class="repo mono" href="https://github.com/amcknight/gort" target="_blank" rel="noopener">github.com/amcknight/gort ↗</a>
      </article>
    </div>

    <p class="lab-intro rise" style="margin-top:clamp(28px,4vw,46px);max-width:62ch">
      Also: self-study in program synthesis (Haskell, Z3) and Bayesian modelling; two
      <span class="gloss" data-gloss="48-hour game jams. One co-built in Haskell with isovector (Sandy Maguire).">Ludum Dare</span>
      entries; part-time research writing for the Foundational Research Institute; and ongoing
      reading in molecular biology and origins-of-life.
    </p>
  </section>

  <div class="door-row">
    <button class="door" id="door" aria-label="Open the night plate">
      <span class="line"></span>
      <span class="moth glyph" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="0.8">
          <circle cx="10" cy="10" r="2.4" />
          <path d="M10 8 C5 2, 1 6, 4 10 C1 13, 6 18, 10 12" />
          <path d="M10 8 C15 2, 19 6, 16 10 C19 13, 14 18, 10 12" />
          <line x1="10" y1="6" x2="8.6" y2="3.4" />
          <line x1="10" y1="6" x2="11.4" y2="3.4" />
        </svg>
      </span>
      <span class="key">After dark, a different instrument</span>
      <span class="line"></span>
    </button>
  </div>
</div>
```

- [ ] **Step 2 (verify): Reload**

Expected: a deep forest-bronze "lab" room with `№ III`, six specimen cards each showing a dark niche, a `Pl. N — figure` caption, name, latin descriptor, language tag, body, a glowing status dot + word (green Active / amber Paused / teal Released-Maintained-Running), and a repo link. Below the grid: the "Also:" paragraph and the full-width "After dark, a different instrument" door button. Console clean (no "image-slot is not defined" — there is no longer any web component).

- [ ] **Step 3: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add Projects lab room with plain figure niches"
```

---

### Task 6: Nocturne section (static, hidden by default)

**Files:**
- Modify: `index.html` (insert after the lab room `</div>`)

- [ ] **Step 1: Add the Nocturne**

Insert this (copied verbatim from `PROTO/index.html` lines 281–333). It stays hidden (`display:none` via the `.nocturne` rule in `styles.css`) until opened by JS in Task 11. The "Switch on the breakcore" sentence stays in the markup for now and is removed in Task 7's copy pass — keep it verbatim here so the section matches the reference, *except* delete the one clause that references music. Specifically, replace the `<p class="noct-lede">…</p>` block with this audio-free version:

```html
<!-- ============ NOCTURNE (hidden world) ============ -->
<section class="nocturne room room--noct" id="nocturne" data-screen-label="nocturne">
  <div class="wrap">
    <div class="noct-bar mono">
      <span>Pl. ∞ — Nocturne · after hours</span>
      <button class="close" id="noct-close">✕ Close the plate</button>
    </div>

    <h2>By night, <b>mangort</b>.</h2>
    <p class="noct-lede">
      The same person, different apparatus. I stream hard games and race Super Mario World
      romhacks against the clock — the full streams, the speedrun board and the rest live at
      <a href="https://mangort.com" target="_blank" rel="noopener">mangort.com</a>.
    </p>

    <div class="noct-grid">
      <div class="live-card rise">
        <div class="live-top">
          <span class="pip" aria-hidden="true"></span>
          <span class="mono" style="color:var(--noct-ink-2)">Twitch · channel</span>
        </div>
        <p class="handle"><b>twitch.tv/</b>mangort</p>
        <p class="desc">Kaizo Mario, blind romhacks, and the occasional descent into a proof assistant on stream. Slow, talky, technical.</p>
        <div class="stat-row">
          <div class="stat"><span class="n">1k+</span><span class="l">Followers</span></div>
          <div class="stat"><span class="n">161</span><span class="l">Runs logged</span></div>
          <div class="stat"><span class="n">gort</span><span class="l">Resident bot</span></div>
        </div>
        <a class="cta" href="https://twitch.tv/mangort" target="_blank" rel="noopener">Visit the channel ↗</a>
      </div>

      <div class="teaser rise">
        <a class="teaser-img" href="https://mangort.com" target="_blank" rel="noopener">
          <img src="images/green-rings.jpg" alt="" />
          <span class="cap">mangort.com ↗</span>
        </a>
        <div class="teaser-line"><span class="g">JUMP · 100%</span><span class="t">5:19:45 ★</span></div>
        <div class="teaser-line"><span class="g">Nonsense · 119/70</span><span class="t">19:38:01</span></div>
        <div class="teaser-line"><span class="g">Where's My Chicken, Man? · egg%</span><span class="t">my game</span></div>
        <p>161 runs, dozens of first places, one nineteen-hour record. The full board lives next door.</p>
        <a class="noct-cta" href="https://mangort.com" target="_blank" rel="noopener">Enter mangort.com →</a>
      </div>
    </div>

    <div class="noct-foot mono">
      <a href="https://mangort.com" target="_blank" rel="noopener">↗ mangort.com</a>
      <a href="https://twitch.tv/mangort" target="_blank" rel="noopener">↗ twitch.tv/mangort</a>
      <a href="https://www.speedrun.com/users/mangort" target="_blank" rel="noopener">↗ speedrun.com/mangort</a>
      <a href="https://github.com/amcknight/gort" target="_blank" rel="noopener">↗ the gort bot</a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Verify**

Reload. Expected: **no visible change** — the Nocturne is `display:none` until opened. Confirm it is present but hidden: in DevTools, `document.getElementById('nocturne')` exists and its computed `display` is `none`. Console clean.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add hidden Nocturne (mangort teaser), audio-free"
```

---

### Task 7: Contact / colophon + Coda

**Files:**
- Modify: `index.html` (insert after the Nocturne `</section>`)

- [ ] **Step 1: Add the contact room and coda**

Insert this (copied verbatim from `PROTO/index.html` lines 335–363):

```html
<!-- ============ COLOPHON / CONTACT (deep dusk) ============ -->
<div class="room room--terra" data-screen-label="contact">
  <footer class="colophon" id="contact">
    <div class="contact-grid">
      <div class="rise">
        <div class="num mono">№ IV</div>
        <p class="big">Contact.<br /><a href="mailto:andrew@amcknight.ca">andrew@amcknight.ca</a></p>
      </div>

      <nav class="links rise" aria-label="Elsewhere">
        <a href="mailto:andrew@amcknight.ca"><span class="i mono">✉</span><span class="h">Email</span><span class="meta">andrew@amcknight.ca</span></a>
        <a href="https://github.com/amcknight" target="_blank" rel="noopener"><span class="i mono">⌥</span><span class="h">GitHub</span><span class="meta">@amcknight</span></a>
        <a href="https://www.linkedin.com/in/ajmcknight/" target="_blank" rel="noopener"><span class="i mono">in</span><span class="h">LinkedIn</span><span class="meta">/in/ajmcknight</span></a>
        <a href="#" id="link-twitch"><span class="i mono">▶</span><span class="h">Twitch</span><span class="meta">after dark…</span></a>
      </nav>
    </div>

    <div class="colophon-foot mono">
      <p>Set in Cormorant Garamond &amp; EB Garamond, with Spline Sans Mono in the margins. Colour after Remedios Varo. Built in Vancouver. <span style="opacity:.7">Imagery is placeholder — artists to be credited.</span></p>
      <span>© MMXXVI · amcknight.ca</span>
    </div>
  </footer>
</div>

<!-- ============ CODA (the real bottom) ============ -->
<section class="coda" data-screen-label="coda" aria-label="coda">
  <img src="images/moon-flowers.jpg" alt="Moonlit wildflowers against a deep sky" />
  <div class="coda-mark mono">✦ &nbsp; fin &nbsp;·&nbsp; amcknight.ca &nbsp;·&nbsp; MMXXVI</div>
</section>
```

- [ ] **Step 2: Verify**

Reload. Expected: a deep dusk-terracotta Contact room with `№ IV`, "Contact." + email, a links list with circular medallion icons (Email / GitHub / LinkedIn / Twitch), the colophon line, and below it the near-black Coda band with the moon-flowers image centered and shown in full (not cropped). Console clean.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add Contact colophon and Coda"
```

---

### Task 8: Verify content is visible without JavaScript

This is the progressive-enhancement gate — content must render with no JS. Right now nothing in `index.html` depends on JS for visibility *except* the `.rise` elements (still `opacity:0` until Task 9). Confirm everything else is solid first.

**Files:** none (verification only)

- [ ] **Step 1: Load with JS disabled**

In the browser, disable JavaScript (DevTools → Settings → Debugger → Disable JavaScript, or a no-JS profile) and reload `http://localhost:8080/`.

- [ ] **Step 2: Observe**

Expected with JS off: all rooms render and are readable **except** `.rise` elements (section heads, essay body, role cards, specimen cards, contact) which are invisible (`opacity:0`). This is the known gap Task 9 fixes. Note it and proceed — do not "fix" it here.

- [ ] **Step 3: Re-enable JavaScript.** No commit (verification task).

---

## M2 · Room engine + type polish / trim deferred features

### Task 9: Make reveal-on-scroll a progressive enhancement; trim deferred-feature CSS

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Gate `.rise` behind the `js` class**

The page's `<html>` gets `class="js"` from the inline head script (Task 2). Make `.rise` hidden **only** when JS is present, so no-JS users see content. In `styles.css`, find:

```css
.rise { opacity: 0; transform: translateY(22px); transition: opacity 0.9s cubic-bezier(.2,.7,.2,1), transform 0.9s cubic-bezier(.2,.7,.2,1); }
.rise.in { opacity: 1; transform: none; }
```

Replace with:

```css
.js .rise { opacity: 0; transform: translateY(22px); transition: opacity 0.9s cubic-bezier(.2,.7,.2,1), transform 0.9s cubic-bezier(.2,.7,.2,1); }
.js .rise.in { opacity: 1; transform: none; }
```

(The `prefers-reduced-motion` block at the bottom already forces `.rise { opacity: 1; transform: none; }` — leave it; it still wins for reduced-motion users.)

- [ ] **Step 2: Remove dust-mote and music CSS (deferred features, no longer in the markup)**

Delete these now-dead rule blocks from `styles.css`:
- `.motes { ... }` (the `position: fixed; inset: 0; z-index: 3;` rule)
- `.mote { ... }`
- `.whisper { ... }`
- the entire `#music-toggle { ... }` block and all its descendant/state rules (`.bars`, `.bars i`, `.playing`, `.invite`, and the `@media (prefers-reduced-motion: reduce) { #music-toggle … }` line)
- the `@keyframes drift`, `@keyframes whisper`, `@keyframes eq`, and `@keyframes invite` blocks (search for each `@keyframes` name; remove the ones for drift/whisper/eq/invite only — keep any others like status-dot pulse).

Leave the `.spec-fig image-slot { ... }` line in place (harmless) or delete it; our `.spec-img` rule from Task 5 is what styles the niches.

- [ ] **Step 3: Verify**

Reload with JS **on**: the site looks unchanged (rise elements animate in on scroll). Reload with JS **off**: all `.rise` content is now visible. Console clean, no missing-keyframe warnings.

- [ ] **Step 4: Commit**

```bash
git add styles.css
git commit -m "refactor: gate reveal on .js class; drop mote/music CSS"
```

---

## M3 · Progressive-enhancement JavaScript

### Task 10: Reveal-on-scroll + nocturne open/close

**Files:**
- Create: `script.js`
- Modify: `index.html` (add `<script src="script.js" defer></script>` before `</body>`)

- [ ] **Step 1: Write `script.js`**

This is the prototype's `script.js` reduced to the three behaviors we keep — reveal-on-scroll, the door→nocturne toggle, and the footer Twitch link — with all music, motes, easter-egg (konami/typed/coords/plate), and toast code removed. Create `script.js`:

```js
/* ============================================================
   CODEX — progressive enhancement: reveal-on-scroll + nocturne
   ============================================================ */
(function () {
  "use strict";
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */
  const rises = document.querySelectorAll('.rise');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    rises.forEach((el) => io.observe(el));
  } else {
    rises.forEach((el) => el.classList.add('in'));
  }

  /* ---------- the door -> nocturne ---------- */
  const nocturne = document.getElementById('nocturne');
  const door = document.getElementById('door');
  const noctClose = document.getElementById('noct-close');

  function openNight(scroll) {
    if (!nocturne.classList.contains('open')) nocturne.classList.add('open');
    nocturne.querySelectorAll('.rise').forEach((el) => el.classList.add('in'));
    if (scroll !== false) {
      requestAnimationFrame(() => window.scrollTo({ top: nocturne.offsetTop - 8, behavior: reduce ? 'auto' : 'smooth' }));
    }
  }
  function closeNight() {
    nocturne.classList.remove('open');
    window.scrollTo({ top: (door.getBoundingClientRect().top + window.scrollY) - 120, behavior: reduce ? 'auto' : 'smooth' });
  }
  door.addEventListener('click', () => { nocturne.classList.contains('open') ? closeNight() : openNight(true); });
  noctClose.addEventListener('click', closeNight);
  const linkTwitch = document.getElementById('link-twitch');
  if (linkTwitch) linkTwitch.addEventListener('click', (e) => { e.preventDefault(); openNight(true); });
})();
```

- [ ] **Step 2: Wire the script into the page**

In `index.html`, immediately before `</body>`, add:

```html
<script src="script.js" defer></script>
```

- [ ] **Step 3: Verify reveal-on-scroll**

Reload with JS on. Expected: as you scroll, section heads / essay / cards fade-and-rise into view. Console clean.

- [ ] **Step 4: Verify the nocturne**

Click the "After dark, a different instrument" door button. Expected: the hidden oxblood Nocturne reveals and the page smooth-scrolls to it; the mangort Twitch card, green-rings teaser tile, taster lines, and "Enter mangort.com →" button all show. Click "✕ Close the plate" → it hides and scrolls back. Click the footer "Twitch" link → opens the Nocturne too.

- [ ] **Step 5: Commit**

```bash
git add script.js index.html
git commit -m "feat: progressive reveal-on-scroll and nocturne open/close"
```

---

### Task 11: Edge figures from figures.json

The prototype reads an inline `<script type="application/json" id="figures-manifest">`. We move it to a fetched `figures.json` so the owner extends the rotation by adding an image + one JSON entry.

**Files:**
- Create: `figures.json`
- Modify: `script.js` (append the edge-figure initializer)

- [ ] **Step 1: Create `figures.json`**

```json
{
  "intervalMs": 6500,
  "figures": [
    { "src": "images/figure-star.jpg",       "alt": "Star-headed figure",           "credit": "artist — to be credited" },
    { "src": "images/figure-star-green.png",  "alt": "Star-headed figure, verdigris", "credit": "artist — to be credited" },
    { "src": "images/figure-star-violet.png", "alt": "Star-headed figure, dusk",      "credit": "artist — to be credited" }
  ]
}
```

- [ ] **Step 2: Append the edge-figure initializer to `script.js`**

Add this inside the IIFE, just before the closing `})();`. It is the prototype's `initEdgeFigures()` adapted to `fetch('figures.json')` instead of reading an inline `<script>` node:

```js
  /* ---------- edge figures: figures.json-driven, cross-fading ---------- */
  function buildEdgeFigures(manifest) {
    const figures = (manifest.figures || []).filter((f) => f && f.src);
    if (!figures.length) return;
    const interval = manifest.intervalMs || 6500;
    const containers = [...document.querySelectorAll('.edge-figure')];
    containers.forEach((cont, ci) => {
      cont.innerHTML = '';
      const a = document.createElement('img');
      const b = document.createElement('img');
      a.className = 'fig-layer'; b.className = 'fig-layer';
      a.alt = ''; b.alt = ''; a.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-hidden', 'true');
      a.loading = 'lazy'; b.loading = 'lazy';
      cont.appendChild(a); cont.appendChild(b);
      let idx = ci % figures.length;
      let frontIsA = true;
      a.src = figures[idx].src;
      a.classList.add('show');
      cont._tick = () => {
        if (figures.length < 2) return;
        idx = (idx + 1) % figures.length;
        const incoming = frontIsA ? b : a;
        const outgoing = frontIsA ? a : b;
        const go = () => { incoming.classList.add('show'); outgoing.classList.remove('show'); frontIsA = !frontIsA; };
        incoming.src = figures[idx].src;
        if (incoming.complete) go(); else incoming.onload = go;
      };
    });
    if (reduce || figures.length < 2) return;
    setInterval(() => {
      if (window.innerWidth < 1180) return;
      containers.forEach((c) => c._tick && c._tick());
    }, interval);
  }
  fetch('figures.json')
    .then((r) => r.ok ? r.json() : Promise.reject(new Error('figures.json ' + r.status)))
    .then(buildEdgeFigures)
    .catch(() => { /* no figures: page is fine without them */ });
```

- [ ] **Step 3: Verify at desktop width**

Reload at a viewport ≥1180px wide. Expected: a "Varo figure" bleeds into the left margin of the Work section and the right margin of the Experience section, and they cross-fade to the next figure on a timer. Network tab shows `figures.json` fetched 200. Console clean.

- [ ] **Step 4: Verify they hide on narrow viewports**

Resize the viewport below 1180px. Expected: the edge figures disappear (CSS `@media (max-width:1180px){ .edge-figure{display:none} }`). No layout shift in the reading column.

- [ ] **Step 5: Commit**

```bash
git add figures.json script.js
git commit -m "feat: edge figures cross-fade from figures.json"
```

---

### Task 12: Bake final tokens; final cleanup pass

**Files:**
- Modify: `styles.css` (only if a non-default mood/knob is chosen)
- Modify: `index.html` (sanity sweep)

- [ ] **Step 1: Confirm `:root` token defaults**

The prototype ships with the default Varo mood and default knobs (`--accent: gold`, `--grain-opacity: 0.075`, `--glow-strength: 0.62`, `--radius: 2px`, etc.) already baked into `styles.css :root`. No Tweaks panel ships. Confirm `index.html`'s `<html>` tag is `data-mood=""` (default Varo) and there are no `data-motes`, `data-moteDensity`, `data-edges`, or `data-tweaks` attributes. Leave defaults unless the owner has chosen otherwise.

- [ ] **Step 2: Sweep `index.html` for dropped-feature remnants**

Confirm `index.html` contains **none** of: `react`, `babel`, `unpkg`, `image-slot`, `tweaks`, `nocturne-audio`, `music-toggle`, `motes`, `figures-manifest`, `app.jsx`, `tweaks-panel.jsx`. (Search each term; expect zero hits.) The only `<script>` tags should be the inline `js`-class setter in `<head>` and `<script src="script.js" defer>` before `</body>`.

- [ ] **Step 3: Verify**

Reload. Full page renders correctly top to bottom, console clean, no 404s except an optional favicon.

- [ ] **Step 4: Commit (only if changes were made)**

```bash
git add index.html styles.css
git commit -m "chore: confirm baked tokens and remove prototype remnants"
```

---

## M4 · Mobile reflow pass

### Task 13: Verify and tune responsive reflow

The prototype already has breakpoints at 1180px (edge figures hide), 880px (essay/cards/grids stack, asides reorder), and 560px (role grids → 1 column). This task verifies them on real phone widths and tunes anything that breaks.

**Files:**
- Modify: `styles.css` (only if a defect is found)

- [ ] **Step 1: Check phone-width rendering**

Load the site and set the viewport to 390×844 (iPhone-class) and again to 360×800 (small Android). Walk top to bottom.

- [ ] **Step 2: Confirm the expected reflow**

Expected at ≤560px:
- Single calm reading column; edge figures absent.
- Frontispiece: name and plate stack, type scales down (hero `clamp` floor).
- Work essay: aside-note reorders below/above the body, not overlapping.
- Role cards and specimen cards: one column, full width, no overflow.
- Nocturne grid: stacks to one column when opened.
- Coda moon image: centered, fully visible, never cropped.
- No horizontal scrollbar at any width.

- [ ] **Step 3: Fix only real defects**

If something overflows or overlaps, add a minimal rule inside the appropriate existing `@media (max-width: 880px)` or `@media (max-width: 560px)` block. Do not restructure working rules. (If nothing is broken, make no change.)

- [ ] **Step 4: Verify and commit (if changed)**

Re-check the widths from Step 1. Then:

```bash
git add styles.css
git commit -m "fix: mobile reflow tuning"
```

(If no defect was found, skip the commit and note "mobile reflow verified, no changes needed.")

---

## M5 · Assets + licensing (hard gate before public launch)

### Task 14: Asset and licensing checklist

This task does not change layout — it swaps placeholder art for licensed art and adds credits. **The site must not go public until this passes.**

**Files:**
- Modify: `images/` (replace files)
- Modify: `figures.json` (real figures + real credits)
- Modify: `index.html` (the colophon credit line)

- [ ] **Step 1: Inventory placeholder assets**

The current placeholders (all unlicensed, mood-only): `images/figure-star.jpg`, `images/figure-star-green.png`, `images/figure-star-violet.png`, `images/green-rings.jpg`, `images/moon-flowers.jpg`. Remedios Varo's work is **not** public domain (until ~2033) — attribution is not a license.

- [ ] **Step 2: Replace with licensed/owned art**

Replace each placeholder with commissioned, licensed/stock, properly-credited CC, or self-made art at the same path (or update the paths in `index.html` / `figures.json`). Add per-project figures to the specimen niches if desired (swap each `<div class="spec-img">` for `<img class="spec-img" src="images/…" alt="…">`).

- [ ] **Step 3: Update credits**

Update `figures.json` `credit` fields to real credit lines, and edit the colophon line in `index.html` (currently "Imagery is placeholder — artists to be credited") to the real attributions.

- [ ] **Step 4: Verify and commit**

Reload; confirm every image is one the owner has the right to publish and credits are present. Then:

```bash
git add images figures.json index.html
git commit -m "assets: replace placeholders with licensed art and credits"
```

---

## M6 · Deploy

### Task 15: Merge to master and verify live

**Files:** none (git + verification)

- [ ] **Step 1: Final local verification on `redesign`**

With the dev server running, do a full top-to-bottom pass at desktop and phone widths, JS on and off, console clean. Confirm `git status` is clean (the `Personal Website (amcknight.ca)/` reference folder is gitignored and not staged).

- [ ] **Step 2: Merge to master**

```bash
git checkout master
git merge --no-ff redesign -m "Replace mangort stub with the Codex personal site"
git push origin master
```

- [ ] **Step 3: Verify the live site**

Wait for GitHub Pages to rebuild (~1 min), then load `https://amcknight.ca`. Expected: the Codex site, not the old mangort stub. Spot-check the Nocturne opens, edge figures cycle on desktop, and the coda image is uncropped. Confirm `CNAME` still resolves (it was untouched).

- [ ] **Step 4 (optional): Delete the merged branch**

```bash
git branch -d redesign
```

---

## Self-review notes

- **Spec coverage:** Repo layout (Task 1, 2), dev pipeline (Task 1), styles.css verbatim port (Task 2), all rooms (Tasks 2–7), drop React/audio/motes/easter-eggs (Tasks 5, 9, 10), progressive enhancement / visible-without-JS (Tasks 8, 9, 10), figures.json manifest (Task 11), baked tokens (Task 12), mobile reflow (Task 13), licensing gate (Task 14), branch-then-merge deploy (Task 15). All spec sections map to tasks.
- **Deferred features** (dust motes, easter eggs, audio) are intentionally absent from the shipped code; the structure (separate `script.js`, CSS removed cleanly) leaves them easy to re-add later.
- **Glosses** need no task of their own — they are pure CSS (`.gloss::after { content: attr(data-gloss) }`) and ride along with the verbatim `styles.css` port and the markup that already carries `data-gloss`.
