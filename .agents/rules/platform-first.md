---
description: Look up how the modern web platform solves a UI pattern via Modern Web Guidance before writing any HTML, CSS, or client-side JavaScript.
# Workshop Lab 01a starts with `trigger: manual` so the first baseline runs unguided.
# Right before Lab 01b, flip `trigger: manual` -> `trigger: always_on` (or run `npm run enable-mwg`).
trigger: manual
---

# Platform-First Web Engineering

## 1. Search Modern Web Guidance First
Before writing UI code, search Modern Web Guidance for the platform pattern and retrieve the top guide(s):

```bash
npx -y modern-web-guidance@latest search "<pattern>"
npx -y modern-web-guidance@latest retrieve "<guide-id>"
```

## 2. Native Platform Primitives Over JS Rebuilds
- Prefer native capabilities (Popover API, CSS Anchor Positioning, `<dialog>`, customizable `<select>` with `appearance: base-select`, scroll-driven animations, CSS Container size & style queries, Scroll Snap) over JavaScript libraries or manual DOM math.
- **Zero JS positioning math:** no `getBoundingClientRect()`, no manual coordinate calculations, no scroll/resize placement listeners, no Popper/Floating UI.
- Styling comes from our `token-ladder` skill, `motion-design` skill, and `DESIGN.md` — never paste raw demo colors or layouts from guidance examples.

## 3. Browser Support Policy
- **Baseline Widely Available:** use directly without polyfills.
- **Newly Available / progressive features** (e.g., `appearance: base-select`, CSS Anchor Positioning, scroll-driven animations, `@container style()`): adopt with `@supports` and graceful native degradation. Only add lightweight custom fallback code when required (<= 20 lines, zero external packages).

## 4. Modern CSS Craft
- Use native `&` nesting only for pseudo-classes, pseudo-elements, attribute/state selectors, and nested `@media`/`@container` (never `&__child` or `&--mod` string concatenation).
- Use logical properties (`inline-size`, `block-size`, `margin-inline`, `padding-block`, `inset-block`) over physical ones.
- Use individual transforms (`translate`, `rotate`, `scale`) and `:has()` for parent-state styling.
- For top-layer entry/exit animations, use `@starting-style` + `transition-behavior: allow-discrete` and transition `display` + `overlay`.
