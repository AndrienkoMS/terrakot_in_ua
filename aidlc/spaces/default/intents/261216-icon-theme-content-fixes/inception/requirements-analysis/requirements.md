# Requirements Analysis — Icon/Theme/Content Fixes

## Intent Analysis

**Goal**: Fix three production issues reported in review document `task/Review/2026_12_16/2026_12_16.md`:
1. FontAwesome icons not displaying in social link blocks
2. Dark theme toggle broken on workshop page
3. Content updates from Iryna for UK Visa Workshop

**Context**: TerraKot static site on Cloudflare Workers/Pages. Zero-cost hosting, no build step, vanilla JS/CSS. Workshop date: 2026-12-22 (6 days from fix deployment).

**Priority**: HIGH — Workshop registration is live; fixes needed before 2026-12-22.

---

## Functional Requirements

### FR1: FontAwesome Icons Display Correctly
**Priority**: Must Have
**Source**: Review item #1, CSP analysis, Q1 answer (self-host as inline SVG)

| Sub-requirement | Description |
|-----------------|-------------|
| FR1.1 | Self-host FontAwesome Free 6.x **brand icons** (Telegram, LinkedIn) as **inline SVG** embedded directly in the HTML (no separate SVG files needed). Use Font Awesome Free 6.x brand icons (CC BY 4.0 license — attribution in footer). Three social links per block: **Telegram** (`fa-telegram`), **LinkedIn — Iryna** (`fa-linkedin-in`), **LinkedIn — Anna** (`fa-linkedin-in`). |
| FR1.2 | Remove CDN `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">` from `index.html` and `uk-visa-workshop.html`. Replace `.contact__social` and `.footer__social` icon markup: change `<i class="fa-brands fa-telegram"></i>` / `<i class="fa-brands fa-linkedin-in"></i>` to inline `<svg aria-hidden="true">...</svg>` using the exact paths from Font Awesome Free 6.x. |
| FR1.3 | Verify CSP in `public/_headers` needs no change (current `img-src 'self' data: https:` allows inline SVG; the CDN was blocked by `style-src 'self'` — **confirmed CSP cause**; regional blocking is secondary/unverified). |
| FR1.4 | Update CSS in `style.css` (around lines 568-595): remove `.fa-brands` / FontAwesome-specific rules that target the old `<i>` markup; add minimal styles for inline SVG icons (size via `width`/`height`, color via `currentColor`). |
| FR1.5 | Verify icons render in `.contact__social` and `.footer__social` blocks on **all 6 pages** (index.html, uk-visa-workshop.html, privacy.html, terms.html, 404.html, thank-you.html) in both light and dark themes. |

**Acceptance Criteria (Given/When/Then)**:
- **Given** user opens any of the 6 pages
- **When** page loads
- **Then** **3 icons per block** (Telegram + 2× LinkedIn) visible in both `.contact__social` and `.footer__social`, in both light and dark themes
- **Given** page loads
- **When** network tab inspected
- **Then** no requests to `cdnjs.cloudflare.com` or `kit.fontawesome.com` for FontAwesome
- **Given** footer rendered
- **When** inspected
- **Then** footer contains attribution: "Icons by Font Awesome — CC BY 4.0"

---

### FR2: Dark Theme Toggle Works on Workshop Page
**Priority**: Must Have
**Source**: Review item #2, code analysis

| Sub-requirement | Description |
|-----------------|-------------|
| FR2.1 | Remove duplicate theme toggle logic from `public/js/uk-workshop.js` (the `initTheme`, `updateThemeToggle`, `toggleTheme` functions and their event listeners). |
| FR2.2 | Keep theme toggle logic only in `public/js/main.js` (loads on all pages via `defer`). |
| FR2.3 | Ensure `#theme-toggle` button exists in `uk-visa-workshop.html` header (already present). |
| FR2.4 | Theme persistence via localStorage works on workshop page (saved choice survives reload). |
| FR2.5 | System preference listener works on workshop page (respects `prefers-color-scheme` when no user choice saved). |
| FR2.6 | Theme toggle button ARIA attributes update correctly (`aria-pressed`, `title`). |

**Acceptance Criteria (Given/When/Then)**:
- **Given** user opens `uk-visa-workshop.html` in light theme (`data-theme="light"` or no attribute)
- **When** user clicks `#theme-toggle` button
- **Then** theme switches to dark **exactly once** (not twice), `data-theme="dark"` set on `<html>`, `aria-pressed="true"`, localStorage `theme` key = `"dark"`
- **Given** user has dark theme saved in localStorage
- **When** user reloads `uk-visa-workshop.html`
- **Then** page loads with `data-theme="dark"` and `aria-pressed="true"`
- **Given** user has no saved preference and system prefers dark (`prefers-color-scheme: dark`)
- **When** user opens `uk-visa-workshop.html` for the first time
- **Then** page loads with `data-theme="dark"` initially

---

### FR3: Workshop Content Updates Applied
**Priority**: Must Have
**Source**: Review item #3, Iryna's content corrections (`task/Review/2026_12_16/2026_12_16.md`)

| Sub-requirement | Description |
|-----------------|-------------|
| FR3.1 | Update `uk-visa-workshop.html` hero badges: duration "90 хвилин" → "1 година", platform "Zoom (онлайн)" → "Google Meet (онлайн)", price "$20 (в гривневому еквіваленті)" → "900 UAH" |
| FR3.2 | Update biometrics bullet: "оплата візового збору, запис на біометрію, що взяти з собою, як проходить процес у Києві/Львові." → "**Біометрія та Візовий центр:** оплата візового збору, запис на біометрію, що взяти з собою, як проходить процес у Києві/Львові. На що очікувати в візовому центрі" |
| FR3.3 | Update event details section: time "19:00–20:30" → "19:00–20:00", duration "90 хвилин" → "60 хвилин", format "Zoom (онлайн)" → "Google Meet (онлайн), жива демонстрація екрана та відповіді на запитання", price "$20 ..." → "900 UAH" (replace, not append). **Confirmed**: "включно з відповідями на запитання" phrase included per Iryna's review text. |
| FR3.4 | Update registration steps (5 steps, exact text):<br>1. Заповніть форму реєстрації<br>2. Отримайте посилання для оплати (Telegram/SMS)<br>3. Оплатіть участь та перешліть квитанцію про оплату нам у відповідь<br>4. Отримайте підтвердження реєстрації та подальші інструкції<br>5. За 1 год до вебінару Ви отримаєте посилання на Google Meet |
| FR3.5 | Update Telegram field label: "Telegram username (опціонально)" → "Telegram username/email (необов'язково)"; hint: "Ваш @username в Telegram для швидкого зв'язку (без @ — додамо автоматично)" → "Telegram username/email (необов'язково)". **Confirmed**: label and hint text are intentionally identical per review document (Iryna's exact text). |
| FR3.6 | Update disclaimer to exact text from review document: "**Важливо:** Цей воркшоп є інформаційно-навчальним заходом. Участь у ньому не гарантує отримання візи — рішення приймає виключно візовий центр / консульство Великої Британії (UK Visas and Immigration — UKVI). Матеріали воркшопу призначені для підвищення вашої обізнаності та якості підготовки документів." **Confirmed**: duplicated phrase "Великої Британії Служба віз та імміграції Великої Британії" in source resolved to single "Великої Британії (UK Visas and Immigration — UKVI)" per Iryna's review text. |
| FR3.7 | Update `WORKSHOP` config object in `uk-workshop.js`: `duration: '1 година'`, `format: 'Google Meet (онлайн)'`, `priceText: '900 UAH'`, `time: '19:00–20:00'` |
| FR3.8 | Update homepage workshop banner (`.uk-workshop-banner` in `index.html`) with new duration/platform/price |
| FR3.9 | **Sweep for stale text**: Remove all occurrences of "Zoom", "Зум", "$20", "90 хвилин", "20:30", "UTC+2" from `public/` (all HTML, meta tags, OG tags, JSON-LD) and `src/index.js` (Telegram message templates, thank-you page content). Replace with current values. **Allowed exceptions (explicit, no subjective review)**: (1) Any "Zoom" in third-party URLs (e.g., `zoom.us`), (2) Any time in unrelated context (e.g., business hours on a different page), (3) Any "20:30" in unrelated schedule. All other matches must be updated. |

**Acceptance Criteria (Given/When/Then)**:
- **Given** user opens `uk-visa-workshop.html`
- **When** page renders
- **Then** hero shows "1 година" / "Google Meet (онлайн)" / "900 UAH"
- **Given** user opens `uk-visa-workshop.html`
- **When** page renders
- **Then** biometrics bullet reads exactly: "**Біометрія та Візовий центр:** оплата візового збору, запис на біометрію, що взяти з собою, як проходить процес у Києві/Львові. На що очікувати в візовому центрі"
- **Given** user opens `uk-visa-workshop.html`
- **When** page renders
- **Then** event details show "19:00–20:00" / "60 хвилин" / "Google Meet (онлайн), жива демонстрація екрана та відповіді на запитання" / "900 UAH"
- **Given** user opens `uk-visa-workshop.html`
- **When** page renders
- **Then** registration steps 1–5 match exact text above (no "Zoom" in step 5)
- **Given** user opens `uk-visa-workshop.html`
- **When** page renders
- **Then** Telegram field label = "Telegram username/email (необов'язково)", hint = "Telegram username/email (необов'язково)"
- **Given** user opens `uk-visa-workshop.html`
- **When** page renders
- **Then** disclaimer matches exact text in FR3.6
- **Given** `uk-workshop.js` inspected
- **When** `WORKSHOP` config read
- **Then** `duration='1 година'`, `format='Google Meet (онлайн)'`, `priceText='900 UAH'`, `time='19:00–20:00'`
- **Given** user opens `index.html`
- **When** page renders
- **Then** `.uk-workshop-banner` shows updated duration/platform/price
- **Given** codebase searched for "Zoom", "Зум", "$20", "90 хвилин", "20:30", "UTC+2"
- **When** grep run across `public/` and `src/`
- **Then** zero stale occurrences found **other than the three explicit exceptions** listed in FR3.9

---

### FR4: Cache-Busting for Updated JS/CSS
**Priority**: Must Have
**Source**: Reviewer finding — `/js/*` and `/css/*` cached for 1 year (`max-age=31536000, immutable`)

| Sub-requirement | Description |
|-----------------|-------------|
| FR4.1 | Add cache-busting via versioned filenames: rename `main.js` → `main.v2.js`, `uk-workshop.js` → `uk-workshop.v2.js`, `style.css` → `style.v2.css`. **If FR5 is implemented**, also rename `shared-ui.js` → `shared-ui.v2.js`. Update all HTML `<script src>` and `<link rel="stylesheet">` references. **Also update all tests and code references** to the renamed assets (test imports, any internal JS/CSS references). |
| FR4.2 | Update `public/_headers`: <br>• Versioned files (`*.v2.js`, `*.v2.css`) keep `Cache-Control: public, max-age=31536000, immutable` <br>• Unversioned files (if any) get `Cache-Control: public, max-age=3600, must-revalidate` (1 hour) <br>• HTML pages stay `Cache-Control: public, max-age=0, must-revalidate` |
| FR4.3 | Verify post-deploy: returning visitor (non-incognito) sees updated icons, working theme toggle on workshop page, and new workshop content without manual cache clear. |

**Acceptance Criteria (Given/When/Then)**:
- **Given** user visited site before deploy (has `main.js`, `style.css` cached under 1-year immutable)
- **When** deploy completes and user reloads page
- **Then** browser requests `main.v2.js`, `uk-workshop.v2.js`, `style.v2.css` (and `shared-ui.v2.js` if FR5 implemented)
- **Given** page loads with new assets
- **When** inspected
- **Then** FontAwesome icons display, theme toggle works on workshop page, workshop content updated

---

### FR5: Header/Footer Single-Source via JS Injection
**Priority**: Should Have (deferred — deadline-critical fixes FR1-FR4, FR6 take priority per C5; FR5 may deploy in same or subsequent push)
**Source**: Q4 decision + reviewer finding (needs testable criteria)

| Sub-requirement | Description |
|-----------------|-------------|
| FR5.1 | Extract shared header (nav, theme toggle, mobile menu button) and footer (brand, description, social links) into `public/js/shared-ui.v2.js` as template strings (`HEADER_TEMPLATE`, `FOOTER_TEMPLATE`). |
| FR5.2 | Inject header/footer into all 6 pages (`index.html`, `uk-visa-workshop.html`, `privacy.html`, `terms.html`, `404.html`, `thank-you.html`) via `DOMContentLoaded` using `<template>` element + `cloneNode(true)` (no `document.write`). |
| FR5.3 | **No-JS fallback**: Each page retains **minimal static header/footer HTML** (site title, nav links, footer links) — enough for basic navigation. The static fallback is the **authoritative copy**; injected template must match it exactly (drift prevention: test compares injected vs static DOM on load). |
| FR5.4 | **SEO/crawler visibility**: Nav links and footer links present in static HTML (for crawlers); JS injection replaces/enhances but doesn't remove static links. |
| FR5.5 | **No visible layout shift (FOUC)**: Header/footer injected on `DOMContentLoaded` with critical CSS in `style.v2.css` (served with `Cache-Control: immutable`). Preload script: `<link rel="preload" as="script" href="/js/shared-ui.v2.js">` in `<head>`. CLS = 0 achievable because static HTML renders first, then JS enhances. |
| FR5.6 | Future content edits only change `shared-ui.v2.js` templates, not 6 HTML files (static fallback updated only when structure changes). |

**Acceptance Criteria (Given/When/Then)**:
- **Given** user loads any of the 6 pages with JS enabled
- **When** page renders
- **Then** header/footer from `shared-ui.v2.js` displays, no flash of missing content, nav links work, theme toggle works
- **Given** user loads any page with JS disabled
- **When** page renders
- **Then** minimal static header/footer displays, all nav and footer links functional
- **Given** crawler fetches any page (e.g., `curl` or Googlebot)
- **When** HTML parsed
- **Then** nav links (`href="/", "/uk-visa-workshop.html", etc.`) and footer links present in static HTML response
- **Given** page loads with JS enabled
- **When** Performance tab inspected (CLS metric for header/footer)
- **Then** Cumulative Layout Shift = 0 for header/footer regions (no shift after first paint)
- **Given** `shared-ui.v2.js` modified
- **When** deploy completes
- **Then** all 6 pages reflect change without editing HTML files
- **Given** static HTML and injected template compared on load
- **When** test runs
- **Then** zero drift between static and injected header/footer content

---

### FR6: Telegram Field Accepts Username or Email
**Priority**: Must Have
**Source**: Reviewer finding on FR3.5 — label changes to "Telegram username/email" but no handling specified

| Sub-requirement | Description |
|-----------------|-------------|
| FR6.1 | Client-side validation in `uk-workshop.js`: accept Telegram username (`@username` or `username`) OR email (`user@domain.tld`). Empty allowed (field optional). Reject invalid formats with inline error. **Patterns**: username = `^@?[A-Za-z0-9_]{5,32}$` (Telegram spec: 5-32 chars, alphanumeric + underscore, optional leading `@`); email = `^[^@\s]+@[^@\s]+\.[^@\s]+$` (basic RFC 5322 subset). **Order**: check email pattern first; a value starting with `@` is treated as username, not email. |
| FR6.2 | Normalization: if username provided without `@`, prepend `@`; if email provided, pass as-is. |
| FR6.3 | Worker (`src/index.js`): **server-side validation** mirrors client — same patterns, max length **254 chars** (RFC 5321 max email length; covers both username and email), reject with `400` and JSON error `{error: "invalid_telegram_field"}` if invalid. Accept both formats in workshop registration payload; include **normalized** value (per FR6.2) in Telegram message. **Escaping**: if Worker sends with `parse_mode=HTML`, HTML-escape `<`, `>`, `&` in user-supplied value; if plain text, send as-is. |
| FR6.4 | Telegram message format: show field as "Telegram/Email: @username" or "Telegram/Email: user@domain.tld" (label + normalized value). |

**Acceptance Criteria (Given/When/Then)**:
- **Given** user enters `@myuser` in Telegram field
- **When** form submitted
- **Then** client validation passes, Worker validation passes, Worker sends message with "Telegram/Email: @myuser"
- **Given** user enters `myuser` (no @)
- **When** form submitted
- **Then** client validation passes, Worker validation passes, Worker sends message with "Telegram/Email: @myuser"
- **Given** user enters `user@example.com`
- **When** form submitted
- **Then** client validation passes, Worker validation passes, Worker sends message with "Telegram/Email: user@example.com"
- **Given** user enters `abc` (too short)
- **When** form submitted
- **Then** client validation fails, inline error shown, no submission
- **Given** user enters `user@` (invalid email)
- **When** form submitted
- **Then** client validation fails, inline error shown, no submission
- **Given** user leaves field empty
- **When** form submitted
- **Then** validation passes (optional), Worker sends message **without** Telegram/Email line
- **Given** direct POST to `/api/contact` with `telegram: "<script>alert(1)</script>"`
- **When** Worker processes request
- **Then** Worker rejects with `400` and `{error: "invalid_telegram_field"}` (server-side validation blocks bypass)
- **Given** user enters `user@example.com` with HTML special chars (`<>&`)
- **When** form submitted
- **Then** Worker HTML-escapes value in Telegram message (no raw `<>&` sent)

---

## Non-Functional Requirements

### NFR1: Security — CSP Compliance
**Priority**: Must Have

| Target | Description |
|--------|-------------|
| NFR1.1 | CSP in `public/_headers` must not require external domains for fonts/styles after FontAwesome self-hosting (inline SVG needs no external resources). |
| NFR1.2 | No `unsafe-inline` or `unsafe-eval` added. |
| NFR1.3 | FontAwesome SVG icons embedded inline (no separate files served); if separate files ever added, `Cache-Control: public, max-age=31536000, immutable`. |
| NFR1.4 | Footer includes Font Awesome attribution: "Icons by Font Awesome — CC BY 4.0". |

---

### NFR2: Performance — No Regression
**Priority**: Should Have

| Target | Description |
|--------|-------------|
| NFR2.1 | Page load time not increased by FontAwesome self-hosting (inline SVG < 5KB total for both icons). |
| NFR2.2 | Theme toggle initialization < 50ms on workshop page (measured via `performance.now()` in Lighthouse mobile throttling: 4G, Moto G4 class device). |
| NFR2.3 | Header/footer injection adds < 100ms to first paint (measured via Lighthouse mobile throttling: 4G, Moto G4 class device). |

---

### NFR3: Maintainability — Single Source for Shared UI
**Priority**: Must Have (covered by FR5)

| Target | Description |
|--------|-------------|
| NFR3.1 | Header and footer defined in single JS module/template (FR5.1). |
| NFR3.2 | All 6 HTML pages load header/footer via JS injection (FR5.2). |
| NFR3.3 | Future content edits only need to change JS module, not 6 HTML files (FR5.6). |
| NFR3.4 | Works without build step (vanilla JS, runs at load time). |

---

### NFR4: Accessibility — No Regression
**Priority**: Must Have

| Target | Description |
|--------|-------------|
| NFR4.1 | Social link icons have `aria-label` (already present). |
| NFR4.2 | Theme toggle has `aria-pressed`, `aria-label`, `title` (already present). |
| NFR4.3 | Injected header/footer maintains semantic HTML and ARIA attributes. |
| NFR4.4 | Inline SVG icons have `aria-hidden="true"` (decorative) or proper labels. |

---

## Constraints

| ID | Constraint |
|----|------------|
| C1 | Zero-cost hosting on Cloudflare Workers/Pages — no server-side rendering, no build pipeline |
| C2 | No database — Telegram serves as notification backend |
| C3 | Secrets only in Cloudflare dashboard (never in code/git) |
| C4 | Vanilla JS/CSS only — no frameworks, no build step |
| C5 | Workshop date is 2026-12-22 — fixes (FR1-FR4, FR6) must deploy before this date; FR5 may slip |
| C6 | CSP already configured — changes must not weaken security posture |
| C7 | 6 existing HTML pages share duplicated header/footer — must be refactored to single source (FR5) |
| C8 | `/js/*` and `/css/*` cached for 1 year (`max-age=31536000, immutable`) — cache-busting required (FR4) |

---

## Assumptions

| ID | Assumption | Rationale |
|----|------------|-----------|
| A1 | Inline SVG is simplest approach under CSP — no font loading, no external requests | Only 2 brand icons needed; avoids font/CSP complexity |
| A2 | Font Awesome Free brand icons are CC BY 4.0 — attribution required in footer | License compliance |
| A3 | Header/footer injection via `<template>` + `cloneNode` avoids FOUC | Browser-native, no flash |
| A4 | CSP allows inline SVG as HTML content | Current CSP: `script-src 'self'` allows inline SVG in HTML (no separate image request); `img-src` not needed for inline SVG |
| A5 | Cloudflare auto-deploy on git push to `main` works for these changes | Proven in previous deployment |
| A6 | Review document `task/Review/2026_12_16/2026_12_16.md` is the authoritative source for content | User provided it |

---

## Out of Scope

| Item | Reason |
|------|--------|
| Full CMS/Decap CMS integration | Not needed for this bugfix; larger feature |
| CI/CD pipeline setup | Bugfix scope — deploy = git push |
| Lighthouse/performance audit | Not blocking; can be separate work |
| Cross-browser automated testing | Manual verification sufficient for bugfix |
| Russian language audit | Separate pre-existing test suite |
| Other page content updates (privacy, terms) | Only workshop content in scope |

---

## Open Questions (Resolved in Requirements)

| ID | Question | Resolution |
|----|----------|------------|
| OQ1 | Exact SVG source for Telegram/LinkedIn icons? | Font Awesome Free 6.x brand icons (CC BY 4.0), extract as inline SVG |
| OQ2 | Header/footer injection approach? | `<template>` element + `cloneNode(true)` + `DOMContentLoaded` (FR5.2) |
| OQ3 | Should 404.html and thank-you.html also get injected header/footer? | **Yes** — all 6 pages (FR5.2, NFR3.2, C7) |

---

## Traceability

| Requirement | Source |
|-------------|--------|
| FR1, FR1.1–FR1.5 | Review item #1 (FontAwesome icons), Q1 answer B |
| FR2, FR2.1–FR2.6 | Review item #2 (dark theme toggle), Q2 answer B |
| FR3, FR3.1–FR3.9 | Review item #3 (content updates), Q3 answer B |
| FR4, FR4.1–FR4.3 | Reviewer finding (cache-busting), Q4 |
| FR5, FR5.1–FR5.6 | Q4 answer B (JS injection) |
| FR6, FR6.1–FR6.4 | Reviewer finding on FR3.5 (Telegram field handling) |
| NFR1, NFR1.1–NFR1.4 | CSP compliance, FontAwesome license |
| NFR2, NFR2.1–NFR2.3 | Performance guardrails |
| NFR3, NFR3.1–NFR3.4 | FR5, C7 (single source) |
| NFR4, NFR4.1–NFR4.4 | Accessibility guardrails, FR1, FR5 |

**Full artifacts**: `task/Review/2026_12_16/2026_12_16.md`, reverse engineering in `aidlc/spaces/default/codekb/terrakot_in_ua/`, production smoke tests at `https://terrakot.in.ua`