---
description: Non-negotiable 3-tier token ladder, cascade-layer, theming, typography, and hover rules for every workshop exercise.
trigger: always_on
---

# Token Ladder & Visual Guardrails

## 1. Strict 3-Tier Token Ladder (Never Skip Levels)
- Tokens flow one way: `--p-*` (primitives) -> `--s-*` (semantic) -> `--c-*` (component overrides).
- **Components must never reference `--p-*` directly.**
- **Semantic first:** consume `--s-*` directly by default; add `--c-*` only for intentional public overrides with a semantic fallback (`var(--c-card-bg, var(--s-color-surface-elevated))`).
- Use `--_{prop}` or `--{component}-{prop}` private variables for internal variant switching.
- **Zero raw colors:** no hex, `rgb()`, `hsl()`, `oklch()`, or named colors in component CSS. Add missing semantic tokens to `shared/tokens.css`.

## 2. Mandatory Cascade Layers
- Every component CSS rule must live inside a named `@layer` (`atoms`, `molecules`, `organisms`, `pages`), e.g. `@layer molecules.tooltip { ... }`.

## 3. Light & Dark Parity
- Root declares `color-scheme: light dark;` with `[data-theme="light"]` and `[data-theme="dark"]` overrides.
- Use `light-dark(lightVal, darkVal)` for semantic `<color>` tokens only. For shadows or non-colors, extract the `<color>` into a variable first (`--s-shadow-color-*`).

## 4. Interaction, Focus & Typography Discipline
- **No card hover lifts:** never put `translate` or `scale` hover lifts on card containers; use tokenized `box-shadow`, `background-color`, or `border-color` instead (subtle `scale` is allowed only on child buttons/links).
- Always use `:focus-visible` (never bare `:focus`) with tokenized outline + offset.
- Use `rem` (never fixed `px`) for `font-size`, fluid `clamp()` with a `rem` base for headings, `text-wrap: balance` on headings, `text-wrap: pretty` on body copy, and `letter-spacing: 0.08em+` on uppercase labels.
- Use tokenized motion (`--s-motion-duration-*`, `--s-motion-ease-*`) and honor `prefers-reduced-motion`.
