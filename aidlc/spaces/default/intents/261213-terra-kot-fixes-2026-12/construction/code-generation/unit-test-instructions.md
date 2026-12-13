# Unit Test Instructions — TerraKot Website Fixes (2026-12-13)

## Strategy: Minimal (Express Scope)

- **One requirement-driven unit test per functional requirement (10 total)**
- **Happy-path floor per component** — verify the component renders/behaves as specified
- **Existing tests remain green** — currently 0 tests, so no regression constraint
- **No integration/E2E tests required** — express scope
- **Tests run in Node.js (no browser)** — use JSDOM for DOM-dependent tests

---

## Test Mapping

| FR | Test ID | Target | What to Verify |
|---|---|---|---|
| FR-01 | test-theme-system | CSS variables + dark mode | Brand vars in `:root`, dark vars in media query, no hardcoded HEX in components, footer contrast |
| FR-02 | test-accordion-flags | Accordion component | 5 flag emojis render in desktop/mobile, no clipping |
| FR-03 | test-hero-variants | Hero SVG files | 3 files exist, 560×420 viewBox, ≤50KB, brand colors referenced |
| FR-04 | test-logo-update | Logo SVG | Exists, brand colors, works light/dark, correct dimensions |
| FR-05 | test-experts-text | About block HTML | Ukrainian text present, styled, visible all breakpoints |
| FR-06 | test-telegram-icon | Footer icons | Paper-plane SVG, 20×20, `fill="currentColor"`, matches LinkedIn weight, aria-label |
| FR-07 | test-team-removal | index.html + CSS + JS | Team section gone, no broken anchors, no orphaned team CSS/JS |
| FR-08 | test-workshop-page | Workshop page + form + Worker | Page loads, form validates, submits to `/api/contact` with `formType: "workshop"`, Telegram format, banner on homepage, auto-hide logic, sitemap |
| FR-09 | test-privacy-fixes | privacy.html | Russian fix, confidentiality clause, workshop data mention, date updated, no email contradiction |
| FR-10 | test-russian-audit | All scanned files | No Russian user-visible strings in index.html, privacy.html, terms.html, 404.html, sitemap.xml, main.js |

---

## Test Implementation Guidelines

### Test 1: Theme System (`test-theme-system`)
```javascript
// test/theme-system.test.js
// - Parse public/css/style.css as text
// - Assert :root contains all 6 brand variables
// - Assert @media (prefers-color-scheme: dark) or [data-theme="dark"] block exists with inverted bg/text
// - Assert no hardcoded #CF0000, #111111, #FFFFFF, #F5F5F5, #E8E8E8 in component rules (allow in :root only)
// - Assert footer selector has sufficient contrast in dark mode (text vs bg)
// - Assert transition property on root elements for smooth switch
```

### Test 2: Accordion Flags (`test-accordion-flags`)
```javascript
// test/accordion-flags.test.js
// - Load public/index.html in JSDOM
// - Find all .accordion__trigger elements
// - Assert each contains one of: 🇬🇧 🇺🇸 🇨🇦 🇸🇬 🇪🇺
// - Assert computed styles: line-height ≥ 1.2, font-size ≥ 1rem, font-family includes emoji fonts
// - No layout shift on open/close (simulate click, check dimensions)
```

### Test 3: Hero Variants (`test-hero-variants`)
```javascript
// test/hero-variants.test.js
// - For each variant file (hero-variant-1/2/3.svg):
//   - Assert file exists
//   - Parse SVG, assert viewBox="0 0 560 420" (or width/height equivalent)
//   - Assert file size ≤ 50KB
//   - Assert brand color references (currentColor or brand CSS vars, or #CF0000/#9D0109 literal in SVG)
//   - Assert professional style (no photo raster data, vector only)
```

### Test 4: Logo Update (`test-logo-update`)
```javascript
// test/logo-update.test.js
// - Assert public/images/logo.svg exists
// - Parse SVG: assert brand colors used, no filters/shadows/effects
// - Assert dimensions appropriate for 44×44 header and 40×40 footer (viewBox scales)
// - Check all HTML files reference logo.svg (not old logo-white.svg)
// - Visual: render in JSDOM with light/dark CSS, verify visibility
```

### Test 5: Experts Text (`test-experts-text`)
```javascript
// test/experts-text.test.js
// - Load public/index.html in JSDOM
// - Find about/experts section
// - Assert Ukrainian text present: "TerraKot — це дві професіоналки з 10+ роками досвіду..."
// - Assert .about__text class exists with proper styling (margin, font-size, responsive)
// - Assert visible at mobile (≤480px), tablet (768px), desktop (≥1024px)
```

### Test 6: Telegram Icon (`test-telegram-icon`)
```javascript
// test/telegram-icon.test.js
// - Load all HTML files in JSDOM
// - Find all footer Telegram links (href contains t.me)
// - Assert each has inline SVG with viewBox="0 0 24 24" (or 20×20)
// - Assert fill="currentColor" (no hardcoded fill)
// - Assert stroke-width matches LinkedIn icon (compare computed style)
// - Assert aria-label="Telegram канал TerraKot"
// - Assert group variant indicator (3 dots) present if feasible
```

### Test 7: Team Removal (`test-team-removal`)
```javascript
// test/team-removal.test.js
// - Load public/index.html: assert no section with id/class containing "team" (case-insensitive)
// - Assert no anchor links to #team or similar
// - Parse public/css/style.css: assert no .team, .team__*, .our-team selectors
// - Parse public/js/main.js: assert no team-related code
// - Assert layout flows: sections before/after where team was are adjacent
```

### Test 8: Workshop Page (`test-workshop-page`)
```javascript
// test/workshop-page.test.js
// Page structure:
// - Assert public/uk-visa-workshop.html exists
// - Assert <title> contains "UK VISA: від анкети до подачі — онлайн-воркшоп 22 грудня 2026 | TerraKot"
// - Assert meta description, canonical, OG tags present, no noindex
// - Assert hero: title, subtitle, badges (date, time, duration, format), CTA → #register
// - Assert "Що буде на воркшопі" section with 5 bullets
// - Assert "Деталі події" with date, time, duration, format, price
// - Assert form#register: name (required), phone (required), telegram (optional), checkbox (required), honeypot
// - Assert disclaimer text present
// - Assert footer "На головну" link

// JS config:
// - Assert public/js/uk-workshop.js exists with WORKSHOP object (title, dateISO, dateText, dateShort, time, duration, format, priceText)

// Form validation (simulate in JSDOM):
// - Valid submit: name trimmed, phone plausible, telegram normalized to @username
// - Submit button disabled + "Надсилаємо…" text during submit
// - Success only after mock fetch response
// - Duplicate protection (double-click ignored)
// - Honeypot filled → rejection

// Homepage banner:
// - Load public/index.html: assert banner with class uk-workshop-banner (or prefixed)
// - Assert text: "🎓 Онлайн-воркшоп: UK VISA від анкети до подачі · 22 грудня 2026 →"
// - Assert link to /uk-visa-workshop
// - Assert touch target ≥44px
// - Assert auto-hide: simulate date > 2026-12-22, banner hidden

// Worker integration:
// - Mock POST /api/contact with formType: "workshop"
// - Assert Worker sends Telegram message with workshop format per TZ
```

### Test 9: Privacy Fixes (`test-privacy-fixes`)
```javascript
// test/privacy-fixes.test.js
// - Load public/privacy.html
// - Assert "базы даних" NOT present; "бази даних" present
// - Assert confidentiality clause after section 2.1:
//   "Усі фотографії, скан-копії та документи... не розголошуються третім особам."
// - Assert workshop data collection in section 2.1: "При реєстрації на воркшоп збираються ім'я, телефон і (необов'язково) Telegram username."
// - Assert "Останнє оновлення" date is 2026-12-13
// - Assert no email field in workshop context (no contradiction)
```

### Test 10: Russian Audit (`test-russian-audit`)
```javascript
// test/russian-audit.test.js
// - Define Russian patterns: Cyrillic words common in RU but not UK (база, данные, пользователь, etc.)
// - Scan files: index.html, privacy.html, terms.html, 404.html, sitemap.xml, main.js
// - For each match: assert it's not user-visible (e.g., in comments, technical IDs, class names allowed)
// - Allow: technical identifiers, class names, comments, meta tags for search engines
// - Disallow: visible text content, alt text, aria-labels, placeholder text, validation messages, toast messages
```

---

## Test Runner Setup

```json
// package.json (add if not exists)
{
  "scripts": {
    "test": "node --test test/*.test.js",
    "test:watch": "node --test --watch test/*.test.js"
  },
  "devDependencies": {
    "jsdom": "^24.0.0"
  }
}
```

---

## CI Integration (Future)

- Add `npm test` to Cloudflare Pages build command
- Fail build if any test fails
- Run on every PR

---

## Coverage Floor

- **Minimal strategy**: 10 tests (1 per FR), no line coverage requirement
- **All tests must pass** before Code Generation stage completes
- **No test file for NFRs** — verified via Lighthouse/axe manually