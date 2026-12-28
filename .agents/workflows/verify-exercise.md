---
description: Verify a workshop exercise against the token ladder, modern web platform rules, keyboard accessibility, light/dark themes, and reduced motion in a real browser.
---

# Verify Exercise

Run this verification loop after building or updating any Aero Dispatch screen (e.g. `01-boarding-pass`, `02-select`, `07-design-md`).

## Step 1 — Static Architecture & Token Audit
Inspect the target exercise HTML/CSS and confirm:
1. **Zero primitive leaks:** no `--p-*` references outside `shared/tokens.css`.
2. **Zero raw colors:** no hex, `rgb()`, `hsl()`, `oklch()`, or named colors in component CSS.
3. **Cascade layers:** every CSS rule lives inside a named `@layer` (`atoms`, `molecules`, `organisms`, `pages`).
4. **Platform-first:** no JS positioning math (`getBoundingClientRect`, scroll/resize placement hacks) and no external UI libraries.
5. **Motion & typography craft:** tokenized `--s-motion-*` timings, logical properties, `rem` font sizes, no card hover lifts.

## Step 2 — Live Browser Inspection
Ensure the local server is running (`npm start` -> `http://localhost:8081`), then open `http://localhost:8081/<exercise>/` in the browser tool (or Chrome DevTools MCP):
1. Verify **zero console errors** and **zero 404 network requests**.
2. Exercise the core interaction (open/dismiss popover, choose option in select, scroll full article, switch density + resize viewport, advance carousel, swipe/remove + Undo, or inspect `DESIGN.md` layout).
3. Check for **overflow clipping, overlapping text, or broken contrast**.

## Step 3 — Accessibility, Theme & Motion Parity
1. **Keyboard check:** `Tab` through every interactive control, activate with `Enter`/`Space`, dismiss overlays with `Escape`, and verify visible `:focus-visible` outlines.
2. **Theme toggle check:** click the **Theme** button in the top workshop bar to verify both **Light** and **Dark** modes look intentional with legible contrast and clean shadows.
3. **Reduced motion check:** emulate `prefers-reduced-motion: reduce` and confirm state changes remain visible and functional without disorienting movement.

## Step 4 — Report & Fix
Summarize pass/fail per check in a short bulleted table. If any check fails, fix it cleanly and re-verify the failing check before finishing.
