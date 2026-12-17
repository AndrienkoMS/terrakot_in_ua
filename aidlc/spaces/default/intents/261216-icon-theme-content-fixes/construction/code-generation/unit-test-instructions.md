# Unit Test Instructions — TerraKot Icon/Theme/Content Fixes

## Test Strategy: Minimal (bugfix scope)

Per AI-DLC Testing Posture for `bugfix` scope:
- **Methodology**: test-after
- **Ordering**: implement each applicable testable layer, then write and run that layer's tests
- **Coverage floor**: targeted regression for specific bugs; existing suite remains green
- **Test volume**: one test file per functional requirement (FR1, FR2, FR3, FR4, FR6)

---

## New Test Files

### 1. `test/fontawesome-icons.test.js`
**Tests FR1.1, FR1.2, FR1.4, FR1.5**

```javascript
// Test: Inline SVG icons render in .contact__social and .footer__social on all 6 pages
// Given: Each of the 6 HTML pages loaded in JSDOM
// When: Page renders
// Then: 3 icons per block (Telegram + 2× LinkedIn) present as <svg aria-hidden="true">
// Then: No <i class="fa-brands"> elements remain
// Then: Icons visible in both light and dark theme (data-theme="light" / "dark")

// Test: No external FontAwesome requests
// Given: Page loaded
// When: Network requests inspected (mock fetch)
// Then: No requests to cdnjs.cloudflare.com or kit.fontawesome.com

// Test: Font Awesome attribution in footer
// Given: Any page footer rendered
// When: Footer inspected
// Then: Text "Icons by Font Awesome — CC BY 4.0" present
```

### 2. `test/theme-toggle-workshop.test.js`
**Tests FR2.1–FR2.6**

```javascript
// Test: Theme toggle fires exactly once on workshop page
// Given: uk-visa-workshop.html loaded with main.v2.js (no uk-workshop theme logic)
// When: #theme-toggle clicked
// Then: data-theme toggles exactly once (not twice)
// Then: aria-pressed updates correctly
// Then: localStorage.theme set correctly

// Test: Theme persistence on reload
// Given: localStorage.theme = "dark"
// When: uk-visa-workshop.html reloads
// Then: data-theme="dark" on <html>
// Then: aria-pressed="true"

// Test: System preference respected when no saved preference
// Given: localStorage.theme not set, matchMedia prefers dark
// When: uk-visa-workshop.html loads
// Then: data-theme="dark" initially
// Then: aria-pressed="true"

// Test: System preference listener works
// Given: No saved preference, initial light
// When: matchMedia change event fires to dark
// Then: data-theme updates to "dark"
// Then: aria-pressed updates
```

### 3. `test/workshop-content.test.js`
**Tests FR3.1–FR3.9**

```javascript
// Test: Hero badges show updated values
// Given: uk-visa-workshop.html loaded
// When: Page renders
// Then: Duration shows "1 година"
// Then: Platform shows "Google Meet (онлайн)"
// Then: Price shows "900 UAH"

// Test: Biometrics bullet exact text
// Given: uk-visa-workshop.html loaded
// When: Page renders
// Then: Bullet text matches FR3.2 exactly

// Test: Event details show updated values
// Given: uk-visa-workshop.html loaded
// When: Page renders
// Then: Time "19:00–20:00"
// Then: Duration "60 хвилин"
// Then: Format "Google Meet (онлайн), жива демонстрація екрана та відповіді на запитання"
// Then: Price "900 UAH" (not "$20 ...")

// Test: Registration steps exact text
// Given: uk-visa-workshop.html loaded
// When: Page renders
// Then: 5 steps match FR3.4 exactly (no "Zoom" in step 5)

// Test: Telegram field label and hint
// Given: uk-visa-workshop.html loaded
// When: Page renders
// Then: Label = "Telegram username/email (необов'язково)"
// Then: Hint = "Telegram username/email (необов'язково)"

// Test: Disclaimer exact text
// Given: uk-visa-workshop.html loaded
// When: Page renders
// Then: Disclaimer matches FR3.6 exactly

// Test: WORKSHOP config in uk-workshop.v2.js
// Given: uk-workshop.v2.js loaded
// When: WORKSHOP object inspected
// Then: duration='1 година', format='Google Meet (онлайн)', priceText='900 UAH', time='19:00–20:00'

// Test: Homepage banner updated
// Given: index.html loaded
// When: Page renders
// Then: .uk-workshop-banner shows updated duration/platform/price

// Test: Stale text sweep — zero occurrences
// Given: All files in public/ and src/
// When: Grep for "Zoom", "Зум", "$20", "90 хвилин", "20:30", "UTC+2"
// Then: Zero matches other than 3 explicit exceptions:
//   (1) zoom.us URLs
//   (2) Times in unrelated context (business hours)
//   (3) "20:30" in unrelated schedule
```

### 4. `test/telegram-field-validation.test.js`
**Tests FR6.1–FR6.4**

```javascript
// Client-side validation (uk-workshop.v2.js)
// Test: Valid @username passes
// Test: Valid username (no @) passes, normalized to @username
// Test: Valid email passes
// Test: Invalid username (too short, invalid chars) fails
// Test: Invalid email fails
// Test: Empty value passes (optional)
// Test: 33-char username rejected
// Test: 254-char email accepted
// Test: 255-char email rejected

// Server-side validation (src/index.js)
// Test: Direct POST with valid @username → 200, message includes "Telegram/Email: @username"
// Test: Direct POST with valid username (no @) → 200, normalized to @username
// Test: Direct POST with valid email → 200, message includes "Telegram/Email: user@domain.tld"
// Test: Direct POST with invalid username (abc) → 400 {error: "invalid_telegram_field"}
// Test: Direct POST with invalid email (user@) → 400 {error: "invalid_telegram_field"}
// Test: Direct POST with empty telegram → 200, no Telegram/Email line in message
// Test: Direct POST with HTML special chars (<>&) → 200, HTML-escaped in message
// Test: Direct POST with 254-char email → 200
// Test: Direct POST with 255-char email → 400
```

### 5. `test/cache-busting.test.js`
**Tests FR4.1–FR4.3**

```javascript
// Test: All HTML files reference versioned assets
// Given: All 6 HTML files parsed
// When: Script/style references inspected
// Then: main.v2.js referenced (not main.js)
// Then: uk-workshop.v2.js referenced on workshop page
// Then: style.v2.css referenced
// Then: shared-ui.v2.js NOT referenced (FR5 deferred)

// Test: _headers has versioned cache rules
// Given: _headers parsed
// When: Cache rules inspected
// Then: /js/*.v2.js → max-age=31536000, immutable
// Then: /css/*.v2.css → max-age=31536000, immutable

// Test: Unversioned files (if any) get 1-hour cache
// Given: _headers parsed
// When: Non-versioned asset rules inspected
// Then: max-age=3600, must-revalidate
```

---

## Existing Tests to Update

### `test/theme-system.test.js`
- Update any references to `main.js` → `main.v2.js` (if imports used)
- Verify theme toggle tests still pass with single source

### `test/workshop-page.test.js`
- Update expected content strings to match FR3 values
- Update WORKSHOP config expectations

### `test/telegram-icon.test.js`
- Update for inline SVG approach (no FontAwesome classes)
- Verify SVG presence instead of `<i class="fa-brands">`

### Any test importing JS/CSS files
- Update import paths: `main.js` → `main.v2.js`, `uk-workshop.js` → `uk-workshop.v2.js`, `style.css` → `style.v2.css`

---

## Test Execution

```bash
npm test
```

All tests must pass. Existing test suite must remain green.

---

## Acceptance Criteria Mapping

| Requirement | Test File | Criteria |
|-------------|-----------|----------|
| FR1.1–FR1.5 | fontawesome-icons.test.js | 3 icons/block, no CDN requests, attribution |
| FR2.1–FR2.6 | theme-toggle-workshop.test.js | Single toggle, persistence, system pref, ARIA |
| FR3.1–FR3.9 | workshop-content.test.js | All exact strings, config, stale sweep |
| FR4.1–FR4.3 | cache-busting.test.js | Versioned refs, _headers rules |
| FR6.1–FR6.4 | telegram-field-validation.test.js | Client + server validation, normalization, escaping |