# Priyen Parekh — Portfolio v3

> **Spec Sheet / [P] v3.0**

A third-generation portfolio for **Priyen Parekh** — designed as a *brutalist engineering spec sheet*. Mono everywhere, electric cyan accent, hard 90° corners, visible grid, wireframe project visuals, crosshair cursor.

The name appears exactly **once** on the page (in the hero, big). No repetition anywhere else.

Built with **React 18 + Vite + Tailwind CSS + Framer Motion**.

---

## ✨ Design direction

**Engineering documentation aesthetic.** Not editorial, not celestial — pure technical brutalism.

- **Mono-first typography**: JetBrains Mono for both headlines and metadata. No serif anywhere.
- **Electric cyan accent** (`#00ffaa`) with acid yellow (`#fde047`) for tags and amber-status. Cold, fiber-optic, terminal-modern.
- **Hard edges everywhere**: no rounded corners, no soft shadows, no glow blurs.
- **Visible dot-grid backdrop** layered behind everything at 40% opacity.
- **Single horizontal scan beam** sweeps the screen every 9 seconds (replaces the previous particle constellation — less celestial, more oscilloscope).
- **Crosshair cursor**: two perpendicular hairlines spanning the viewport with a small dot at the intersection. Becomes brighter over interactive elements.
- **Wireframe schematic project visuals**:
  - RUMBLR → oscilloscope-style waveform with phase markers
  - Hydro Heard → geographic scatter with priority callouts
  - dAilygrInd → bipartite matching diagram with match-score overlay
  - Reno → agent loop diagram with tool nodes and marching-ant connectors
- **API-endpoint contact section**: `GET /email`, `GET /linkedin`, etc.
- **Status pills**: `[ACTIVE]`, `[SHIPPED]`, `[PRESENTED]`, `[FEATURED]` with bracket-style framing.
- **Spec sheet header** at the top of the hero: UNIT / REV / DOMAIN / LOC / STATUS in a 5-column strip.
- **Live status bar** at the top with real-time clock, version, location code, timezone.

---

## 🗂 Folder structure

```
priyen-portfolio-v3/
├── public/
│   ├── favicon.svg                   ← [P] mark
│   └── Priyen_Parekh_Resume.pdf      ← drop your résumé here
├── src/
│   ├── components/
│   │   ├── BackToTop.jsx
│   │   ├── Cursor.jsx                ← crosshair cursor
│   │   ├── Loader.jsx                ← boot sequence
│   │   ├── Magnetic.jsx              ← physics wrapper
│   │   ├── Navbar.jsx
│   │   ├── Reveal.jsx
│   │   ├── ScrollProgress.jsx        ← left-edge scroll indicator
│   │   ├── SectionHeader.jsx
│   │   ├── StatusBar.jsx             ← top bar w/ live clock
│   │   └── SystemLog.jsx             ← bottom-left ambient log
│   ├── sections/
│   │   ├── Hero.jsx                  ← ONE big name only
│   │   ├── About.jsx                 ← function overview
│   │   ├── Research.jsx              ← papers index
│   │   ├── Projects.jsx              ← artifacts w/ wireframe visuals
│   │   ├── Education.jsx             ← training log
│   │   ├── Skills.jsx                ← stack modules
│   │   └── Contact.jsx               ← endpoints + minimal footer
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   ├── useClock.js
│   │   └── useScramble.js
│   ├── data/
│   │   └── content.js                ← all content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## 🚀 Run locally

Requires Node 18+.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build
npm run preview      # preview the build
```

---

## ✏️ Customizing

Everything is in **`src/data/content.js`**:

- `profile` — name, designation, contact links, tagline, four-paragraph bio, interests, spec sheet metadata
- `education` — M.S. (SMU, GPA 3.5) + B.E. (GTU, GPA 3.8)
- `skillGroups` — seven stack groups loaded as numbered import-style lists
- `softSkills` — secondary chip strip
- `research` — two papers (L3CV + Multimodal Psychology). Set `paperUrl` to show a "READ PAPER" button.
- `projects` — four artifacts: RUMBLR, Hydro Heard, dAilygrInd, Reno
- `stats` — the four big animated metrics

### Adding a project

Copy any object in the `projects` array. The first two get featured treatment (larger visual area, full metrics panel). Each project automatically gets a wireframe schematic based on its `title` — to add a custom one, extend `SchematicVisual()` in `src/sections/Projects.jsx`.

### Changing the résumé

Drop your PDF into `public/` as `Priyen_Parekh_Resume.pdf`. To use a different filename, update `profile.resumeUrl` in `content.js`.

### Changing accent color

`tailwind.config.js`:

- `colors.volt.DEFAULT` — primary cyan-mint (`#00ffaa`)
- `colors.amber.DEFAULT` — secondary acid yellow (`#fde047`)
- `colors.wire.DEFAULT` — danger / hot pink (`#ff3860`) — currently unused but ready

Want to go full retro-terminal green instead? Change `volt.DEFAULT` to `#00ff66`. Pure cyan? `#00d4ff`. Phosphor amber? `#ffb000`.

---

## 📤 Deployment

### Vercel (recommended)

```bash
npm i -g vercel
vercel
```

Auto-detects Vite. Builds in ~30 seconds. Free tier covers personal portfolios easily.

Or use the GitHub-based flow (push to GitHub → connect at [vercel.com](https://vercel.com) → import).

---

## 🎨 What's different from v2

| | v2 | v3 |
|---|---|---|
| **Tone** | Personal archive, editorial-tech | Brutalist spec sheet |
| **Display font** | Instrument Serif (italic flourish) | JetBrains Mono (commit to mono) |
| **Accent** | Plasma coral `#ff5b3b` (warm) | Electric cyan `#00ffaa` (cold) |
| **Backdrop** | Particle constellation network | Dot grid + horizontal scan beam |
| **Cursor** | Soft ring | Full-screen crosshair |
| **Hero monogram** | Rotating astrological rotor | Removed; spec sheet panel instead |
| **Project visuals** | Soft organic SVG patterns | Wireframe technical schematics |
| **Name repetition** | Hero + manifest + footer (3×) | Hero only (1×) |
| **Headers shape** | Italic editorial serif | Hard mono uppercase |
| **Contact section** | "Channels" labeled rows | API endpoint–style `GET /email` |

---

## 📜 License

Code: free to adapt. Content (résumé, research, project descriptions) belongs to Priyen Parekh.
