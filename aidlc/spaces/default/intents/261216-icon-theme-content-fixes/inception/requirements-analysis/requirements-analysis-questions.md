# Requirements Analysis Questions — Icon/Theme/Content Fixes

## Context
Three issues from review document `D:\Projects\Terrakot\task\Review\2026_12_16\2026_12_16.md`:
1. **FontAwesome icons not displaying** in `.contact__social` and `.footer__social` blocks
2. **Dark theme toggle broken** on `uk-visa-workshop.html` page
3. **Content updates from Iryna** (duration, platform, price, text corrections)

---

## Clarifying Questions

### Q1: FontAwesome Icons — Root Cause & Fix Strategy
**What is causing FontAwesome icons to not display, and what fix approach do you prefer?**
[Answer]: B. **Network/CDN blocked** — FontAwesome CDN (`cdnjs.cloudflare.com` or `kit.fontawesome.com`) may be blocked in some regions. Fix: Self-host FontAwesome subset (Telegram, LinkedIn icons only) as inline SVG. This avoids CSP/integrity issues entirely and is the chosen approach (see FR1).

---

### Q2: Dark Theme Toggle on Workshop Page — Root Cause & Fix Strategy
**Why is the dark theme toggle broken on `uk-visa-workshop.html` specifically, and how should it be fixed?**
[Answer]: B. **Conflicting listeners** — Both `main.js` and `uk-workshop.js` attach theme toggle listeners, causing conflicts. Fix: Consolidate theme logic into single module (`main.js`) and remove duplicate `initTheme`, `updateThemeToggle`, `toggleTheme` functions from `uk-workshop.js`. Ensure `#theme-toggle` button exists in `uk-visa-workshop.html` header.

---

### Q3: Content Updates — Scope of Changes
**Which specific content changes from Iryna's review need to be applied, and to which pages?**
[Answer]: B. **Workshop page + Homepage banner** — Update `uk-visa-workshop.html` with all text corrections (duration, platform, price, biometrics bullet, schedule, registration steps, Telegram field label/hint, disclaimer) AND update homepage workshop banner (`.uk-workshop-banner` in `index.html`). Also update `WORKSHOP` config in `uk-workshop.js`. Sweep all 6 pages + `src/index.js` for stale text (Zoom, $20, 90 хвилин, 20:30).

---

### Q4: Content Updates — Implementation Approach
**How should content updates be implemented given the current architecture (no templating, 5 HTML files share header/footer via duplication)?**
[Answer]: B. **Extract shared components** — Create JS-based header/footer injection via `shared-ui.v2.js` with template strings (`HEADER_TEMPLATE`, `FOOTER_TEMPLATE`), injected on `DOMContentLoaded` using `<template>` + `cloneNode(true)`. Keep minimal static header/footer as no-JS fallback on each page. This is Should Have for maintainability (NFR3), scheduled after FR1-FR4, FR6 per C5 deadline. Attempt in same deploy but not a blocker.

---

### Q5: Testing Requirements
**What testing is needed to verify these fixes work correctly?**
[Answer]: C. **New regression tests** — Add targeted tests for: FontAwesome inline SVG rendering (both light/dark), theme toggle on workshop page (single toggle, persistence, system preference), workshop content text presence (exact strings from FR3), Telegram field validation (username/email), cache-busting (versioned filenames). Update existing tests where affected.

---

### Q6: Deployment Timeline
**Is there a specific deadline for these fixes to be deployed?**
[Answer]: A. **ASAP** — Deploy immediately after fixes (before workshop date 2026-12-22). FR1-FR4 and FR6 are deadline-critical. FR5 (header/footer injection) may slip per C5 but should be attempted in same deploy.