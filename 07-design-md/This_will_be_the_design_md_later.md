---
version: alpha
name: Aero Dispatch 1958 — Airline Graphic Standards Manual
description: Pure 1950s golden-age international aviation print identity for Aero Dispatch (Brussels, New York, Tokyo, Rome). Sunlit Rag Poster Paper Light (default) & Night Flight Dark, Jost geometric display, Yellowtail brush-script kickers, Courier Prime ticket typewriter stamps, signature CSS corner-shape geometry (scoop, bevel, squircle), crisp 2px Aviation Navy ink outlines, and solid 5px 5px 0 offset-litho print shadows.

colors:
  primary: "oklch(46% 0.16 245)"
  primary-dark: "oklch(72% 0.15 235)"
  accent: "oklch(53% 0.21 28)"
  accent-dark: "oklch(70% 0.18 28)"
  seafoam: "oklch(52% 0.11 178)"
  seafoam-dark: "oklch(74% 0.11 178)"
  highlight: "oklch(76% 0.15 82)"
  highlight-text: "oklch(44% 0.13 70)"
  highlight-dark: "oklch(83% 0.14 82)"
  paper-0: "oklch(98.2% 0.012 85)"
  paper-50: "oklch(94.5% 0.024 85)"
  paper-100: "oklch(90.5% 0.028 84)"
  paper-200: "oklch(82% 0.03 82)"
  navy-600: "oklch(36% 0.036 248)"
  navy-700: "oklch(28% 0.034 248)"
  navy-800: "oklch(22% 0.034 248)"
  navy-900: "oklch(18% 0.036 248)"
  navy-950: "oklch(13% 0.03 248)"
  ivory-50: "oklch(95.5% 0.015 85)"
  ivory-200: "oklch(82% 0.02 85)"

typography:
  headline-display:
    fontFamily: "Jost, Futura, sans-serif"
    fontSize: 3.35rem
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: -0.02em
  script-kicker:
    fontFamily: "Yellowtail, Georgia, cursive"
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.2
  headline-md:
    fontFamily: "Jost, Futura, sans-serif"
    fontSize: 2rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.02em
  body-lg:
    fontFamily: "Jost, sans-serif"
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: "Jost, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.58
  ticket-stamp:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: 0.8125rem
    fontWeight: 700
    lineHeight: 1.2

geometry:
  ticket-scoop: "border-radius: 18px; corner-shape: scoop;"
  plaque-bevel: "border-radius: 14px; corner-shape: bevel;"
  porthole-squircle: "border-radius: 28px; corner-shape: squircle;"

spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "6": 24px
  "8": 32px
  "12": 48px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper-0}"
    typography: "{typography.body-md}"
    shape: "{geometry.plaque-bevel}"
    border: "2px solid {colors.navy-900}"
    shadow: "4px 4px 0 {colors.navy-900}"
    padding: 12px 24px
  kicker-script:
    textColor: "{colors.accent}"
    typography: "{typography.script-kicker}"
  badge-stamp:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.navy-900}"
    typography: "{typography.ticket-stamp}"
    shape: "{geometry.plaque-bevel}"
  card:
    backgroundColor: "{colors.paper-0}"
    textColor: "{colors.navy-600}"
    border: "2px solid {colors.navy-900}"
    shadow: "5px 5px 0 {colors.navy-900}"
    shape: "{geometry.plaque-bevel}"
    padding: 24px
  media-porthole:
    backgroundColor: "{colors.paper-100}"
    border: "2px solid {colors.navy-900}"
    shadow: "6px 6px 0 {colors.navy-900}"
    shape: "{geometry.porthole-squircle}"
---

# Aero Dispatch · 1958 Airline Graphic Standards Manual

This visual contract governs every printed ticket, departure board, travel poster, and digital screen for **Aero Dispatch (Est. 1958)** — inspired by golden-age Pan Am, Sabena, and TWA lithograph brochures and tactile mid-century stationery.

Agents: read this manual before writing UI, and map every value onto `shared/tokens.css` (`--p-*` → `--s-*` → `--c-*`) — never paste raw colors into components.

## 1. Color & Rag-Paper Print Palette

- **Sunlit Rag Poster Paper Light (Default):** Canvas sits on `{colors.paper-50}` (`#F3E9D2`) with subtle paper-fiber grain and warm Ben-Day halftone dots; elevated card stock on `{colors.paper-0}`; ink in deep Aviation Navy (`{colors.navy-900}`); secondary ink in Slate Cabin (`{colors.navy-600}`).
- **Night Flight Dark (`[data-theme="dark"]`):** Cockpit Navy canvas (`{colors.navy-950}`), elevated cards on `{colors.navy-900}`, Instrument Ivory text (`{colors.ivory-50}`).
- **Pan Am Cerulean (`{colors.primary}` / `{colors.primary-dark}`):** Bold color-blocked poster headers, primary booking CTAs, and oceanic route accents.
- **TWA Vermilion Coral (`{colors.accent}` / `{colors.accent-dark}`):** Brush-script kickers, angled rubber passport stamps, and Par-Avion airmail stripes.
- **Mid-Century Seafoam (`{colors.seafoam}` / `{colors.seafoam-dark}`):** Cabin status accents and secondary vintage swatches.
- **Wing Brass Gold (`{colors.highlight}` / `{colors.highlight-dark}`):** Brass luggage grommets, Est. 1958 stamps, and nonstop departure badges. Always use `{colors.highlight-text}` when brass appears as text on light paper.

Every pairing must pass WCAG 2.2 AA (`4.5:1` body text, `3:1` large display and UI borders) in both Poster Paper Light and Night Flight Dark.

## 2. Mid-Century Typography Trio

- **Display & Body (`Jost`):** Futura-inspired geometric sans (`800` weight for headlines, `-0.02em` tracking, `text-wrap: balance`; `400`/`500` for body copy with `text-wrap: pretty`).
- **Warm Kickers (`Yellowtail`):** Friendly 1950s brush script in **natural Title Case** above major headlines (e.g., *"Spring Clipper Schedule"*, *"Brussels · New York · Tokyo · Rome"*).
- **Ticket Typewriter (`Courier Prime`):** Crisp monospaced flight codes, boarding times, luggage tags, and angled rubber stamps.

## 3. Signature `corner-shape` Brand Geometry & Offset Print Shadows

Every surface carries deliberate mid-century die-cut geometry paired with **`2px solid` Aviation Navy ink outlines** and **solid `5px 5px 0` offset-litho print shadows** (never soft SaaS blurs):

- **Scalloped Ticket (`border-radius: 18px; corner-shape: scoop;`):** Boarding passes, inflight menus, and pneumatic-tube telegraph slips.
- **Beveled Plaque (`border-radius: 14px; corner-shape: bevel;`):** Route cards, luggage tags with punched brass grommets, chunky buttons, and mechanical Solari departure tiles.
- **Cabin Porthole (`border-radius: 28px; corner-shape: squircle;`):** Framed 1958 travel posters (`booking-hero-poster.png`, `dest-paris.png`, `dest-tokyo.png`) and airplane window views.

## 4. Layout & Texture Craft

- A 4px base scale (`spacing.1` to `spacing.12`). Sections breathe with `{spacing.12}` between major bands and `{spacing.6}` inside cards.
- Heroes use a two-column editorial grid driven by CSS container queries (`@container`), never rigid viewport guesses.
- Use subtle paper grain, Ben-Day halftone dot fades, dashed ticket perforations, Par-Avion diagonal trim, and atomic starburst accents (`✦`) with restraint.

## 5. Strict Anti-Slop Guardrails (Do's & Don'ts)

- **Do** use `Yellowtail` brush-script kickers, angled rubber stamps (`rotate: -3deg`), or die-cut luggage tags to introduce sections.
- **Do** frame cards with full `2px solid` Aviation Navy borders, `corner-shape` geometry, and solid offset-litho print shadows (`--s-shadow-md`).
- **Do** map every token through `shared/tokens.css` inside named `@layer` blocks, with visible `:focus-visible` outlines and `prefers-reduced-motion` support.
- **Don't** put top-colored borders on cards (`border-top: 3px solid ...` / `border-block-start: 4px solid ...`) — that reads as generic SaaS, never 1958 print.
- **Don't** put ALL-CAPS tracked pre-title eyebrows (`text-transform: uppercase; letter-spacing: 0.14em`) above headings — that is an AI-slop tell!
- **Don't** use blurry gray drop shadows, generic SaaS blue (`#2563eb`), Inter defaults, card hover lifts (`translateY(-4px)`), or more than one primary booking button per view.
