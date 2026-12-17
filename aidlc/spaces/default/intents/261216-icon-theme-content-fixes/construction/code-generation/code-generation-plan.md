# Code Generation Plan — TerraKot Icon/Theme/Content Fixes

## Overview

This plan addresses 3 production issues for the TerraKot static site on Cloudflare Workers/Pages:
1. **FR1**: FontAwesome icons not displaying (self-host as inline SVG)
2. **FR2**: Dark theme toggle broken on workshop page (remove duplicate logic)
3. **FR3**: Workshop content updates from Iryna (exact text changes)
4. **FR4**: Cache-busting via versioned filenames
5. **FR6**: Telegram field accepts username or email (client + server validation)

**FR5** (header/footer injection) is **deferred** — not in this plan.

---

## Files to Modify

### 1. `public/index.html`
**Changes:**
- Remove FontAwesome CDN `<link>` (line 25)
- Replace `.contact__social` and `.footer__social` `<i class="fa-brands ...">` with inline SVG (Telegram + 2× LinkedIn)
- Update workshop banner text: "1 година" / "Google Meet (онлайн)" / "900 UAH"
- Update script/style references to versioned filenames: `/js/main.v2.js`, `/css/style.v2.css`
- Add Font Awesome attribution in footer: "Icons by Font Awesome — CC BY 4.0"

### 2. `public/uk-visa-workshop.html`
**Changes:**
- Remove FontAwesome CDN `<link>` (line 26)
- Replace `.contact__social` and `.footer__social` `<i class="fa-brands ...">` with inline SVG
- Update ALL workshop content per FR3.1–FR3.9:
  - Hero badges: duration "1 година", platform "Google Meet (онлайн)", price "900 UAH"
  - Biometrics bullet: exact text from FR3.2
  - Event details: "19:00–20:00", "60 хвилин", "Google Meet (онлайн), жива демонстрація екрана та відповіді на запитання", "900 UAH"
  - Registration steps: 5 exact steps from FR3.4
  - Telegram field label/hint: "Telegram username/email (необов'язково)"
  - Disclaimer: exact text from FR3.6
- Update `WORKSHOP` config in `uk-workshop.v2.js` reference (line 362)
- Update JSON-LD Event schema: `startDate`/`endDate` 19:00–20:00, `location.url` Google Meet, `offers.price` "900", `priceCurrency` "UAH"
- Update meta tags (description, og:description, twitter:description)
- Update script/style references to versioned filenames: `/js/main.v2.js`, `/js/uk-workshop.v2.js`, `/css/style.v2.css`
- Add Font Awesome attribution in footer

### 3. `public/privacy.html`
**Changes:**
- Remove FontAwesome CDN if present
- Replace `.footer__social` icons with inline SVG
- Update script/style references to versioned filenames
- Add Font Awesome attribution in footer

### 4. `public/terms.html`
**Changes:**
- Remove FontAwesome CDN if present
- Replace `.footer__social` icons with inline SVG
- Update script/style references to versioned filenames
- Add Font Awesome attribution in footer

### 5. `public/404.html`
**Changes:**
- Remove FontAwesome CDN if present
- Replace `.footer__social` icons with inline SVG
- Update script/style references to versioned filenames
- Add Font Awesome attribution in footer

### 6. `public/thank-you.html`
**Changes:**
- Remove FontAwesome CDN if present
- Replace `.footer__social` icons with inline SVG
- Update script/style references to versioned filenames
- Add Font Awesome attribution in footer

### 7. `public/js/main.js`
**Changes:**
- **NO CHANGES** — theme toggle logic is correct and used by all pages

### 8. `public/js/uk-workshop.js` → `public/js/uk-workshop.v2.js` (renamed)
**Changes:**
- **Remove duplicate theme toggle logic** (lines 7–51: `initTheme`, `updateThemeToggle`, `toggleTheme`, event listeners, `initTheme()` call)
- Update `WORKSHOP` config (lines 54–64):
  - `duration: '1 година'`
  - `format: 'Google Meet (онлайн)'`
  - `priceText: '900 UAH'`
  - `time: '19:00–20:00'`
- Update Telegram validation (`validators.telegram`, lines 93–99):
  - Accept username (`^@?[A-Za-z0-9_]{5,32}$`) OR email (`^[^@\s]+@[^@\s]+\.[^@\s]+$`)
  - Check email pattern first; `@` prefix → username
- Update `normalizeTelegramUsername` (lines 107–111): handle email pass-through
- Update `buildTelegramMessage` (lines 192–217): show "Telegram/Email: @username" or "Telegram/Email: user@domain.tld"; omit line if empty
- Update success message (line 257): remove Zoom reference
- Add email normalization helper

### 9. `public/css/style.css` → `public/css/style.v2.css` (renamed)
**Changes:**
- Remove FontAwesome-specific CSS (lines 595–597 approx: `.fa-telegram`, `.fa-linkedin` utility, `.contact__social-link i`, `.footer__social-link i`)
- Add minimal inline SVG styles:
  ```css
  .contact__social-link svg,
  .footer__social-link svg {
    width: 22px;
    height: 22px;
    stroke: currentColor;
  }
  ```
- Ensure dark mode visibility for inline SVG icons (already handled via `currentColor`)

### 10. `public/_headers`
**Changes:**
- Add versioned file cache rules:
  ```
  /js/*.v2.js
    Cache-Control: public, max-age=31536000, immutable
  /css/*.v2.css
    Cache-Control: public, max-age=31536000, immutable
  ```
- Keep existing rules for unversioned files (if any) at 1 hour max-age

### 11. `src/index.js`
**Changes:**
- In `handleWorkshopRegistration`:
  - Update Telegram validation: accept username (`^@?[A-Za-z0-9_]{5,32}$`) OR email (`^[^@\s]+@[^@\s]+\.[^@\s]+$`)
  - Max length 254 chars (RFC 5321)
  - Normalize: username without `@` → prepend `@`; email pass-through
  - HTML-escape user value if `parse_mode=HTML` (escape `<`, `>`, `&`)
  - Reject invalid with 400 `{error: "invalid_telegram_field"}`
  - Update message format: "Telegram/Email: @username" or "Telegram/Email: user@domain.tld"; omit if empty
  - Update workshop title/date/price in message to match new values

---

## File Renames (Cache-Busting)

| Old Path | New Path |
|----------|----------|
| `/js/main.js` | `/js/main.v2.js` |
| `/js/uk-workshop.js` | `/js/uk-workshop.v2.js` |
| `/css/style.css` | `/css/style.v2.css` |

All HTML files update their `<script src>` and `<link rel="stylesheet">` references.

---

## Test Plan (Minimal Strategy)

### New Test Files
1. `test/fontawesome-icons.test.js` — Verify inline SVG icons render in contact/footer social blocks on all 6 pages (light/dark)
2. `test/theme-toggle-workshop.test.js` — Verify theme toggle works once on workshop page (persistence, system preference, ARIA)
3. `test/workshop-content.test.js` — Verify exact workshop content strings (FR3.1–FR3.9)
4. `test/telegram-field-validation.test.js` — Client + server validation for username/email
5. `test/cache-busting.test.js` — Verify versioned filenames referenced in HTML

### Existing Tests to Update
- `test/theme-system.test.js` — Update references if needed
- `test/workshop-page.test.js` — Update for new content strings
- `test/telegram-icon.test.js` — Update for inline SVG approach
- Any test importing `main.js`, `uk-workshop.js`, `style.css` → update to `.v2` versions

---

## Implementation Order

1. **Inline SVG assets**: Extract Telegram + LinkedIn paths from Font Awesome Free 6.x
2. **HTML files** (6 pages): Replace CDN + `<i>` tags with inline SVG; update content; add attribution
3. **CSS**: Remove FontAwesome rules; add SVG styles
4. **uk-workshop.js** → `uk-workshop.v2.js`: Remove theme logic; update WORKSHOP config; update validation/message
5. **main.js** → `main.v2.js`: Rename only (no logic changes)
6. **style.css** → `style.v2.css`: Rename + CSS changes
7. **_headers**: Add versioned cache rules
8. **src/index.js**: Server-side Telegram validation + message format
9. **Tests**: New + updated tests
10. **Verify**: Run tests, manual check all 6 pages

---

## Risk Mitigation

- **CSP**: Inline SVG requires no CSP changes (current `script-src 'self'` allows inline SVG in HTML)
- **Cache-busting**: Versioned filenames ensure returning visitors get new assets
- **Theme toggle**: Single source in `main.js` eliminates double-fire bug
- **Telegram field**: Both client + server validation prevent bypass
- **Content sweep**: Automated grep in tests catches stale text

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "org",
  "ordering": "implement each applicable testable layer, then write and run that layer's tests.",
  "scope": "bugfix",
  "test_strategy": "minimal",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Include a targeted regression for the bug or vulnerability.",
      "Keep the existing test suite green."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:1a2acef8d1bf61e7b2941866d3aff9e24b4426a1a0fca2de857e95e676753b6a",
  "contract_sha256": "sha256:8f12f074fd574e7586cf3515ac7ab8995a5e02dbd3d9a466e5849fab3dd56743"
}
```
