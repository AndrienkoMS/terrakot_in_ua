# Code Generation Plan — TerraKot Website Fixes (2026-12-13)

## Summary

- **Builds**: Light/dark theme system, accordion flag fix, 3 hero image variants, logo update, experts block text, Telegram icon replacement, team block removal, UK Visa Workshop page with form, privacy page fixes, Russian content audit
- **Touches**: `public/css/style.css`, `public/index.html`, `public/privacy.html`, `public/terms.html`, `public/404.html`, `public/uk-visa-workshop.html` (new), `public/images/hero-variant-1.svg`, `public/images/hero-variant-2.svg`, `public/images/hero-variant-3.svg`, `public/images/logo.svg`, `public/js/main.js`, `public/js/uk-workshop.js` (new), `public/sitemap.xml`, `src/index.js`
- **Tests**: Minimal strategy — 1 requirement-driven unit test per requirement (10 total), happy-path floor per component; existing tests remain green (0 currently)

---

## Implementation Steps

### Theme System (FR-01, NFR-02, NFR-04)

- [ ] **Step 1.1**: Extend CSS custom properties in `public/css/style.css` `:root` with brand palette from Brand Guidelines §2
  - `--brand-red: #CF0000`, `--brand-burgundy: #9D0109`, `--brand-black: #111111`, `--brand-white: #FFFFFF`, `--brand-light-grey: #F5F5F5`, `--brand-border: #E8E8E8`
  - Map existing design tokens to brand variables (e.g., `--text` → `--brand-black`, `--brand-primary` → `--brand-red`)

- [ ] **Step 1.2**: Add dark theme variables in `@media (prefers-color-scheme: dark)` and `[data-theme="dark"]`
  - Invert backgrounds/text: `--bg-primary: #111111`, `--bg-secondary: #1A1A1A`, `--text-primary: #FFFFFF`, `--text-secondary: #CCCCCC`
  - Adjust brand red for dark mode contrast (may need lighter tint)
  - Ensure footer readability (currently white on white)

- [ ] **Step 1.3**: Replace all hardcoded HEX colors in `style.css` with CSS variables
  - Buttons, cards, borders, text, backgrounds, focus states
  - Verify all components use variables (no hardcoded `#CF0000`, `#111111`, etc.)

- [ ] **Step 1.4**: Add smooth theme transition (no flash) via `transition: background-color 0.3s, color 0.3s` on root elements
- [ ] **Step 1.5**: System preference only (no manual toggle per Q-01 answer A) — rely on `prefers-color-scheme`

### Accordion Flag Fix (FR-02)

- [ ] **Step 2.1**: Inspect `public/index.html` accordion triggers and `public/css/style.css` accordion styles
- [ ] **Step 2.2**: Ensure emoji font stack includes system emoji fonts (`"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Android Emoji", "EmojiPresentation"`)
- [ ] **Step 2.3**: Check `line-height`, `font-size`, `text-rendering` on `.accordion__trigger` and `.accordion__trigger span` — prevent clipping
- [ ] **Step 2.4**: Test on desktop Chrome/Edge/Firefox and mobile Safari/Chrome — all 5 flags (🇬🇧 🇺🇸 🇨🇦 🇸🇬 🇪🇺) visible

### Hero Image Variants (FR-03, Q-02=B)

- [ ] **Step 3.1**: Create `public/images/hero-variant-1.svg` — Professional consultation scene: stylized consultant + client at table with documents, brand red accents, diagonal geometric motif from business cards
- [ ] **Step 3.2**: Create `public/images/hero-variant-2.svg` — Variant with different composition: consultant pointing at screen/document, client listening, minimal background, brand palette
- [ ] **Step 3.3**: Create `public/images/hero-variant-3.svg` — Variant: split scene showing "before/after" or "problem/solution" with diagonal divider, brand red accent
- [ ] **Step 3.4**: All variants: 560×420 viewBox, SVG optimized ≤50KB, brand colors via CSS variables where possible, professional minimal style
- [ ] **Step 3.5**: Update `public/index.html` hero `<img>` to reference selected variant (placeholder: `hero-variant-1.svg`); client will choose final

### Logo Update (FR-04, Q-03=X)

- [ ] **Step 4.1**: Examine `D:\Projects\Terrakot\inputs\logo\` for SVG/PNG source files
- [ ] **Step 4.2**: Create `public/images/logo.svg` — Adapt source logo to brand palette (Primary Red `#CF0000`, Deep Burgundy `#9D0109`, Charcoal `#111111`, White `#FFFFFF`)
- [ ] **Step 4.3**: Preserve proportions, element relationships, no filters/shadows/effects (Brand Guidelines §6)
- [ ] **Step 4.4**: Ensure works on light and dark backgrounds (test both themes)
- [ ] **Step 4.5**: Update all references: `public/index.html` (header 44×44, footer 40×40), `public/privacy.html`, `public/terms.html`, `public/404.html`, `public/uk-visa-workshop.html`

### Experts Block Text (FR-05, Q-07=X)

- [ ] **Step 5.1**: Locate experts/about block in `public/index.html` (likely `#about` or similar section)
- [ ] **Step 5.2**: Add Ukrainian text after section heading:
  ```html
  <p class="about__text">TerraKot — це дві професіоналки з 10+ роками досвіду в міжнародних подорожах, travel management та візовій підтримці. Ми не просто заповнюємо анкети — ми будуємо стратегію успіху для кожного клієнта.</p>
  ```
- [ ] **Step 5.3**: Style `.about__text` consistently with design system (spacing, typography, responsive)

### Telegram Icon Replacement (FR-06, Q-08=X)

- [ ] **Step 6.1**: Create standard Telegram paper-plane SVG matching LinkedIn icon style (20×20, `fill="currentColor"`, stroke weight consistent)
- [ ] **Step 6.2**: Optionally add group indicator (3 dots) variant if feasible while matching LinkedIn weight
- [ ] **Step 6.3**: Replace stomach SVG in all files: `public/index.html`, `public/privacy.html`, `public/terms.html`, `public/404.html`, `public/uk-visa-workshop.html`
- [ ] **Step 6.4**: Preserve `aria-label="Telegram канал TerraKot"` and link to `https://t.me/+8NzVRjpu8pw1NTJi`

### Team Block Removal (FR-07)

- [ ] **Step 7.1**: Remove entire "Our Team" section from `public/index.html` (HTML markup)
- [ ] **Step 7.2**: Remove team-specific CSS from `public/css/style.css` (`.team`, `.team__card`, `.team__grid`, etc.)
- [ ] **Step 7.3**: Remove any team-related JS from `public/js/main.js` (if any)
- [ ] **Step 7.4**: Check footer/navigation for "Наша команда" links — remove or update
- [ ] **Step 7.5**: Verify layout flows naturally, no broken anchors, no orphaned styles

### UK Visa Workshop Page (FR-08, Q-04=A, Q-05=A)

- [ ] **Step 8.1**: Create `public/uk-visa-workshop.html` using `privacy.html` as template (head, header, footer, mobile menu, styles)
- [ ] **Step 8.2**: Configure `<head>`: title "UK VISA: від анкети до подачі — онлайн-воркшоп 22 грудня 2026 | TerraKot", meta description, canonical, Open Graph (no `noindex`)
- [ ] **Step 8.3**: Hero section: title "UK VISA: від анкети до подачі", subtitle, badges (📅 22 грудня 2026 · 🕖 19:00 Київ · ⏱ 90 хв · 💻 Zoom), CTA "Зареєструватися" → `#register`
- [ ] **Step 8.4**: "Що буде на воркшопі" section with 5 bullet points from TZ
- [ ] **Step 8.5**: "Деталі події" section with date, time, duration, format, price "$20 в гривневому еквіваленті"
- [ ] **Step 8.6**: Registration form (`id="register"`): Full name (required), Phone (required, hint "Номер для зв'язку в Telegram"), Telegram username (optional, normalize to `@username`), Checkbox consent (required, link to `/privacy`), Honeypot field
- [ ] **Step 8.7**: Disclaimer: informational/educational, no visa guarantee
- [ ] **Step 8.8**: Footer with "На головну" link
- [ ] **Step 8.9**: Create `public/js/uk-workshop.js` with `WORKSHOP` config object (title, dateISO, dateText, dateShort, time, duration, format, priceText)
- [ ] **Step 8.10**: Form validation: client-side (name trim, phone plausible intl format, telegram username normalize), submit button disabled + "Надсилаємо…" indicator, success only after endpoint response, duplicate protection, honeypot
- [ ] **Step 8.11**: Success message per TZ: "Дякуємо! Вашу заявку на UK VISA Workshop отримано..."
- [ ] **Step 8.12**: Homepage banner in `public/index.html` hero (first screen): "🎓 Онлайн-воркшоп: UK VISA від анкети до подачі · 22 грудня 2026 →" linking to `/uk-visa-workshop`, accent style from brand palette, touch target ≥44px, `uk-workshop-` prefixed classes, auto-hide after 2026-12-22 via JS date check
- [ ] **Step 8.13**: Update `src/index.js` Worker to handle `formType: "workshop"` — same Telegram group, workshop message format per TZ
- [ ] **Step 8.14**: Add `/uk-visa-workshop` to `public/sitemap.xml`
- [ ] **Step 8.15**: Desktop 2-column (info left, form right), mobile 1-column (form full width) via CSS

### Privacy Page Fixes (FR-09, FR-10, Q-06=X)

- [ ] **Step 9.1**: Fix `public/privacy.html` line 96: "базы даних" → "бази даних"
- [ ] **Step 9.2**: Add confidentiality clause after section 2.1:
  > "Усі фотографії, скан-копії та документи, надані вами під час заповнення анкети, є суворо конфіденційними. Ми використовуємо ці матеріали виключно для перевірки даних та надання вам відповідних послуг. Ваші файли надійно зберігаються та не передаються, не продаються і не розголошуються третім особам."
- [ ] **Step 9.3**: Add workshop data collection to section 2.1: "При реєстрації на воркшоп збираються ім'я, телефон і (необов'язково) Telegram username."
- [ ] **Step 9.4**: Update "Останнє оновлення" date to 2026-12-13
- [ ] **Step 9.5**: Scan and fix Russian content in: `public/index.html`, `public/privacy.html`, `public/terms.html`, `public/404.html`, `public/sitemap.xml` (per Q-06)
- [ ] **Step 9.6**: Verify no email field contradiction (workshop form doesn't collect email)

---

## Assumptions

- **A-01**: `inputs/logo/` contains usable SVG source — if only PNG, will trace/recreate
- **A-02**: Existing `/api/contact` Worker can handle `formType: "workshop"` with minimal changes
- **A-03**: Cloudflare Pages routing supports clean `/uk-visa-workshop` URL
- **A-04**: Brand Guidelines §6 means color adaptation only, not logo redesign
- **A-05**: Workshop banner auto-hide via JS date check (client-side)
- **A-06**: No email field for workshop form
- **A-07**: Current `css/style.css` is single source for component styles

---

## Test Plan (Minimal Strategy)

- [ ] **Test 1**: Theme system — verify CSS variables defined, dark mode renders correctly, footer readable, no hardcoded HEX in components
- [ ] **Test 2**: Accordion flags — verify 5 country flags display on desktop and mobile
- [ ] **Test 3**: Hero variants — 3 SVG files created, 560×420, ≤50KB each, brand colors used
- [ ] **Test 4**: Logo — SVG created, brand colors, works light/dark, all pages updated
- [ ] **Test 5**: Experts text — Ukrainian text appears in about block, styled correctly
- [ ] **Test 6**: Telegram icon — proper paper-plane icon in footer on all pages, matches LinkedIn style
- [ ] **Test 7**: Team block — removed from index.html, no broken links, no orphaned CSS/JS
- [ ] **Test 8**: Workshop page — page loads, form validates, submits to Worker, Telegram message format correct, banner on homepage, auto-hide logic works
- [ ] **Test 9**: Privacy fixes — Russian text fixed, confidentiality clause added, workshop data mentioned, date updated
- [ ] **Test 10**: Russian audit — no Russian user-visible strings in scanned files

---

## Quality Targets (NFRs)

- **Performance**: Lighthouse mobile ≥ 90 all categories
- **Accessibility**: WCAG 2.1 AA, visible focus states, sufficient contrast both themes, ARIA preserved, touch targets ≥44px
- **Security**: No bot token in client code, honeypot on workshop form, server validation, CSP maintained
- **Maintainability**: `uk-workshop-` prefixed classes, single `WORKSHOP` config object, brand colors via CSS variables
- **SEO**: Workshop page indexable, proper meta/OG, sitemap updated, canonical URLs correct

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "org",
  "ordering": "implement each applicable testable layer, then write and run that layer's tests.",
  "scope": "express",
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
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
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
  "input_sha256": "sha256:cff7d75ead70300a3346098ff62caa3129571437ff17d6c28091c2ae9e854e86",
  "contract_sha256": "sha256:8dc162b647d4a0393008077356256bc796702bc876b60dcef87cbd9e02362c9f"
}
```
