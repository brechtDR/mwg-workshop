---
name: token-ladder
description: How this workshop styles components with its 3-tier design tokens, modern CSS standards, and cascade layers. Load whenever writing or reviewing CSS in an exercise after Modern Web Guidance has identified the platform feature.
---

# Token Ladder Playbook

Modern Web Guidance tells you *which platform feature* to use. This skill shows *how to wire it cleanly* into `shared/tokens.css` and `shared/base.css`.

---

## 1. Available Semantic Tokens (`shared/tokens.css`)

Always consume `--s-*` tokens in exercises — never `--p-*` primitives or raw color values.

| Category | Tokens |
| :--- | :--- |
| **Surfaces** | `--s-color-surface`, `--s-color-surface-elevated`, `--s-color-surface-container`, `--s-color-surface-hover`, `--s-color-backdrop` |
| **Text** | `--s-color-text-primary`, `--s-color-text-secondary`, `--s-color-text-on-brand` |
| **Brand & Status** | `--s-color-brand-primary`, `--s-color-brand-primary-hover`, `--s-color-brand-accent`, `--s-color-brand-highlight`, `--s-color-status-success`, `--s-color-danger`, `--s-color-danger-surface` |
| **Borders & Depth** | `--s-color-border-subtle`, `--s-color-border-strong`, `--s-shadow-sm`, `--s-shadow-md`, `--s-shadow-lg` |
| **Spacing** | `--s-space-subtle` (4px), `--s-space-compact` (8px), `--s-space-tight` (12px), `--s-space-normal` (16px), `--s-space-comfortable` (24px), `--s-space-spacious` (32px), `--s-space-section` (48px) |
| **Radii** | `--s-radius-sm`, `--s-radius-md`, `--s-radius-lg`, `--s-radius-full` |
| **Typography** | `--s-font-heading`, `--s-font-body`, `--s-font-code` |
| **Motion** | `--s-motion-duration-fast`, `--s-motion-duration-moderate`, `--s-motion-duration-deliberate`, `--s-motion-ease-standard`, `--s-motion-ease-entrance`, `--s-motion-ease-exit`, `--s-motion-ease-spring` |

---

## 2. Clean Component Patterns

### Semantic First + Earned `--c-*` Overrides

```css
@layer molecules.badge {
  .badge {
    background-color: var(--c-badge-bg, var(--s-color-brand-primary));
    color: var(--c-badge-fg, var(--s-color-text-on-brand));
    padding-block: var(--s-space-subtle);
    padding-inline: var(--s-space-tight);
    border-radius: var(--s-radius-full);
  }
}
```

### Private Variables for Variants & Density Modes

```css
@layer molecules.card {
  .story-card {
    --_card-padding: var(--c-card-padding, var(--s-space-comfortable));
    --_card-surface: var(--c-card-bg, var(--s-color-surface-elevated));

    padding: var(--_card-padding);
    background-color: var(--_card-surface);
    border: 1px solid var(--s-color-border-subtle);
    border-radius: var(--s-radius-lg);
    box-shadow: var(--s-shadow-sm);
    transition:
      box-shadow var(--s-motion-duration-moderate) var(--s-motion-ease-standard),
      border-color var(--s-motion-duration-moderate) var(--s-motion-ease-standard);

    &:hover {
      box-shadow: var(--s-shadow-md);
      border-color: var(--s-color-border-strong);
    }
  }
}
```

### Safe `light-dark()` Shadows

`light-dark()` accepts `<color>` values only — never pass a full `box-shadow` shorthand into `light-dark()`. Define a semantic color token and compose the shadow around it:

```css
--s-shadow-color-md: light-dark(rgb(14 15 15 / 0.09), rgb(0 0 0 / 0.56));
--s-shadow-md: 0 4px 14px var(--s-shadow-color-md);
```

### Responsive Layout & Fluid Type

- Prefer container queries (`container-type: inline-size`, `@container`) for component reflows.
- Use intrinsic grids (`grid-template-columns: repeat(auto-fill, minmax(min(18rem, 100%), 1fr))`).
- Use `clamp()` with a `rem` base (`clamp(1.125rem, 0.95rem + 1cqi, 1.5rem)`) so zoom always works.

---

## 3. Self-Check Verification Checklist

- [ ] `grep -- "--p-" <exercise>/index.html` returns zero matches
- [ ] No raw hex, `rgb()`, `hsl()`, `oklch()`, or named color literals in component CSS
- [ ] Every CSS rule is inside a named `@layer` (`atoms`, `molecules`, `organisms`, `pages`)
- [ ] No `&__child` or `&--modifier` string-concatenation nesting
- [ ] Logical properties used (`inline-size`, `padding-inline`, `margin-block`, etc.)
- [ ] No `translate` or `scale` hover lifts on card containers
- [ ] Headings have `text-wrap: balance`; body text has `text-wrap: pretty`
- [ ] Interactive controls show clear `:focus-visible` outlines in both Light and Dark themes
