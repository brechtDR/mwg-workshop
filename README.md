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

1. **Lab 01a (The Unguided Baseline):** `.agents/rules/platform-first.md` intentionally starts with `trigger: manual`. Build the Gate B4 boarding details card in `01-boarding-pass/` once *without* extra guidance to experience how agents typically solve floating UI by default.
2. **Flip the Switch:** Run `npm run enable-mwg` (or change `trigger: manual` → `trigger: always_on` in `.agents/rules/platform-first.md`), then rebuild `01-boarding-pass/` with Modern Web Guidance enabled.
3. **Labs 02–07 (Pure Forward Build Sprints):** From here on, no looking back — build the rest of **Aero Dispatch**, practice Antigravity power moves (`@` mentions, screenshots, `/verify-exercise`), and finish with the flagship booking page driven by our 1958 Airline Graphic Standards Manual (`DESIGN.md`).

*(Presenters resetting for a fresh workshop can run `npm run disable-mwg` to return `platform-first.md` to `trigger: manual`.)*

---

## Aero Dispatch Screens

| Folder | Phase | Screen | What You Build |
| :--- | :--- | :--- | :--- |
| **`01-boarding-pass`** | Baseline → Rebuild | Scalloped Boarding Pass (`AD-58`) | Expandable Gate B4 details panel that stays visible outside the ticket stub and closes cleanly |
| **`02-select`** | Build Sprint 1 | Travel Agent Route Desk | Rich native `<select>` for Paris, New York, Tokyo, and Rome with porthole poster thumbnails and cabin perks |
| **`03-scroll`** | Build Sprint 2 | Transatlantic Flight Log | Full 3,660-mile cabin porthole & scrollytelling crossing (`Brussels → New York`) with live flight progress bar and chapter reveals |
| **`04-density`** | Build Sprint 3 | Solari Departure Board | Mechanical split-flap flight cards (`AD-58`, `AD-19`, `AD-42`) adapting to container width and Compact / Standard / Lounge views |
| **`07-design-md`** | Capstone | Flagship Booking Page | Aero Dispatch homepage built strictly from `07-design-md/DESIGN.md` (1958 Graphic Standards Manual) |
| **`05-carousel`** | Stretch Lab | Travel Agency Poster Wall | Snappy, keyboard-accessible horizontal wall of six 1958 collector posters with postage-stamp medallions and synced indicators |
| **`06-swipe`** | Stretch Lab | Pneumatic-Tube Crew Dispatches | Swipe-to-archive scalloped manila telegraph slips with angled "Filed" stamp, Undo toast, and keyboard Archive parity |

---

## The Transferable Antigravity Kit (`.agents/`)

This repository models a clean customization stack you can bring straight back to production:

| Layer | Location | Role |
| :--- | :--- | :--- |
| **Rules** | `.agents/rules/platform-first.md`<br>`.agents/rules/token-ladder.md` | Short, high-signal guardrails (`always_on` vs `manual` triggers) + explicit Browser Support Policy |
| **Skills** | `.agents/skills/token-ladder/SKILL.md`<br>`.agents/skills/motion-design/SKILL.md` | Deeper on-demand playbooks loaded via progressive disclosure only when needed |
| **Workflows** | `.agents/workflows/verify-exercise.md` | Reusable `/verify-exercise` slash command for static audits + live browser, keyboard, Light/Dark, and reduced-motion checks |
| **Graphic Standards Manual** | `07-design-md/DESIGN.md` | Machine-readable 1958 print tokens (YAML) + `corner-shape` geometry + anti-slop guardrails (Markdown) |

---

## Shared Architecture (`shared/`)

- **`shared/tokens.css`**: Explicit `@layer` ordering and the 3-tier token ladder (`--p-*` → `--s-*` → `--c-*`) tuned Light-first to **Sunlit Rag Poster Paper** (`#F3E9D2`), Pan Am Cerulean, TWA Vermilion Coral, Mid-Century Seafoam, Wing Brass Gold, Aviation Navy ink, and **Night Flight Dark**.
- **`shared/base.css`**: `Jost` + `Yellowtail` + `Courier Prime` typography, subtle SVG rag-paper grain + warm Ben-Day halftones, `corner-shape` print craft, `interpolate-size: allow-keywords`, and `:focus-visible`.
- **`shared/workshop-bar.js`**: `Yellowtail` script **Aero Dispatch** wordmark, beveled `Est. 1958` brass stamp, and chunky beveled **Poster Paper / Night Flight / Auto** theme rocker.
- **`shared/art/`**: 8 bespoke 1958 vintage lithograph travel posters and silver jetliner art.

---

## Prompting Cheat Sheet

Describe the **product outcome**, reference your context, and verify in Chrome:

1. **Outcome:** *"Style the route `<select>` in `@02-select/index.html` into a rich 1958 Aero Dispatch route picker with porthole poster thumbnails, cabin perks, and smooth open motion."*
2. **Constraints:** *"Follow our token ladder, 1958 `corner-shape` print craft, full keyboard navigation, and Poster Paper / Night Flight parity."*
3. **Verify:** Run `/verify-exercise` to inspect the live screen at `http://localhost:8081`.

---

> [!NOTE]
> This repository is a starter template. Build and experiment directly inside your personal template clone or fork!
