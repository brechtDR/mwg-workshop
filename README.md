# Aero Dispatch · Est. 1958 — Defying Gravity Workshop

The **Aero Dispatch** web application codebase and Antigravity agent kit for the **Defying Gravity** workshop: building modern, standards-first UI styled as **pure 1958 golden-age aviation print craft** (Pan Am / Sabena / TWA lithograph posters, scalloped tickets, Solari split-flaps, and die-cut luggage tags) using **Modern Web Guidance** and **Antigravity**.

---

## Quickstart (Zero-Dependency Local Server)

### 1. Create Your Copy

Click **[Use this template](https://github.com/brechtDR/mwg-workshop/generate)** (or **Fork**) to create your own copy on GitHub.

### 2. Clone & Launch Aero Dispatch

```bash
git clone https://github.com/<your-username>/mwg-workshop.git
cd mwg-workshop
npm start                # zero dependencies — serves http://localhost:8081
```

Open `http://localhost:8081` in Chrome and open the `mwg-workshop` folder in **Antigravity**.

### 3. Verify the Modern Web Guidance CLI

```bash
npx -y modern-web-guidance@latest search "customizable select"
```

---

## How the Workshop Flows

1. **Lab 01 (Boarding Pass Modernization):** `01-boarding-pass/` ships with a fragile legacy script (`getBoundingClientRect()` + `z-index: 99999`) trapped inside a scalloped ticket card. Inspect why it breaks, then rebuild it cleanly with Modern Web Guidance and native platform primitives.
2. **Labs 02–06 (Pure Forward Build Sprints):** From here on, no looking back — build the rest of **Aero Dispatch** with zero-JS native patterns (`appearance: base-select`, `:has()`, scroll-driven animations, `@container style()`), and practice Antigravity power moves (`@` mentions, screenshots, `/verify-exercise`).
3. **Lab 07 (Design Contract & Linting):** Rename `07-design-md/This_will_be_the_design_md_later.md` to root `DESIGN.md`, customize the 1958 Airline Graphic Standards Manual (or adapt from the shared library), and validate it with the `DESIGN.md` linter from [google-labs-code/design.md](https://github.com/google-labs-code/design.md):
   ```bash
   npx @google/design.md lint DESIGN.md
   ```

---

## Aero Dispatch Screens

| Folder | Phase | Screen | What You Build |
| :--- | :--- | :--- | :--- |
| **`01-boarding-pass`** | Baseline → Rebuild | Scalloped Boarding Pass (`AD-58`) | Replace the clipped legacy Gate B4 card script so the details panel stays visible outside the ticket stub and closes cleanly |
| **`02-select`** | Build Sprint 1 | Travel Agent Booking Counter | Style the native `<select>` for Paris, New York, Tokyo, and Rome beside a live zero-JS `:has()` beveled Luggage Tag preview |
| **`03-scroll`** | Build Sprint 2 | Transatlantic Flight Log | Connect the sticky riveted Cabin Porthole (`BRU ✈ IDL` progress bar, clouds, golden hour, and silver jetliner) + flight chapters to CSS scroll-driven animations |
| **`04-density`** | Build Sprint 3 | Solari Departure Board | Wire pure-CSS `:has()` density radios (`Compact / Standard / Lounge`) to `@container style(--density)` Solari cards while locking Gate Podium to Compact |
| **`07-design-md`** | Capstone | 1958 Airline Graphic Standards | Rename `This_will_be_the_design_md_later.md` → root `DESIGN.md`, customize tokens, and run `npx @google/design.md lint DESIGN.md` |
| **`05-carousel`** | Stretch Lab | Travel Agency Poster Wall | Snappy, keyboard-accessible horizontal wall of six 1958 collector posters with postage-stamp medallions and synced indicators |
| **`06-swipe`** | Stretch Lab | Pneumatic-Tube Crew Dispatches | Swipe-to-archive scalloped manila telegraph slips with angled "Filed" stamp, Undo toast, and keyboard Archive parity |

---

## The Transferable Antigravity Kit (`.agents/`)

This repository models a clean customization stack you can bring straight back to production:

| Layer | Location | Role |
| :--- | :--- | :--- |
| **Rules** | `.agents/rules/platform-first.md`<br>`.agents/rules/token-ladder.md` | Always-on platform-first & token guardrails (`trigger: always_on`) + explicit Browser Support Policy |
| **Skills** | `.agents/skills/token-ladder/SKILL.md`<br>`.agents/skills/motion-design/SKILL.md` | Deeper on-demand playbooks loaded via progressive disclosure only when needed |
| **Workflows** | `.agents/workflows/verify-exercise.md` | Reusable `/verify-exercise` slash command for static audits + live browser, keyboard, Light/Dark, and reduced-motion checks |
| **Graphic Standards Manual** | `07-design-md/This_will_be_the_design_md_later.md` | Ready to promote to root `DESIGN.md` and validate via `npx @google/design.md lint DESIGN.md` |

---

## Shared Architecture (`shared/`)

- **`shared/tokens.css`**: Explicit `@layer` ordering and the 3-tier token ladder (`--p-*` → `--s-*` → `--c-*`) tuned Light-first to **Sunlit Rag Poster Paper** (`#F3E9D2`), Pan Am Cerulean, TWA Vermilion Coral, Mid-Century Seafoam, Wing Brass Gold, Aviation Navy ink, and **Night Flight Dark**.
- **`shared/base.css`**: `Jost` + `Yellowtail` + `Courier Prime` typography, subtle SVG rag-paper grain + warm Ben-Day halftones, `corner-shape` print craft, 3-beat pure-CSS cross-document View Transitions, `interpolate-size: allow-keywords`, and `:focus-visible`.
- **`shared/workshop-bar.js`**: `Yellowtail` script **Aero Dispatch** wordmark, beveled `Est. 1958` brass stamp, and chunky beveled **Poster Paper / Night Flight / Auto Cabin** theme rocker.
- **`shared/art/`**: 8 bespoke 1958 vintage lithograph travel posters and true-alpha silver jetliner art.

---

## Prompting Cheat Sheet

Describe the **product outcome**, reference your context, and verify in Chrome:

1. **Outcome:** *"Style the route `<select>` in `@02-select/index.html` into a rich 1958 Aero Dispatch route picker with porthole poster thumbnails, cabin perks, and smooth open motion."*
2. **Constraints:** *"Follow our token ladder, 1958 `corner-shape` print craft, full keyboard navigation, and Poster Paper / Night Flight parity."*
3. **Verify:** Run `/verify-exercise` to inspect the live screen at `http://localhost:8081`.

---

> [!NOTE]
> This repository is a starter template. Build and experiment directly inside your personal template clone or fork!
