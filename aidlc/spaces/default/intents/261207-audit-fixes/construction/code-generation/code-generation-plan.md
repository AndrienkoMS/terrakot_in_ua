# Code Generation Plan — TerraKot Website Audit Fixes

## Intent
Fix all 28 identified issues from the reverse-engineering scan (14 automated + 14 manual review) and deploy to production in a single release.

## Scope
Brownfield project — existing production site on Cloudflare Workers/Pages at `terrakot.in.ua`.

## Execution Strategy
Single release implementing all 28 fixes across 13 functional requirement groups.

---

## Implementation Units

### Unit 1: Image & Asset Fixes (FR1)
**Files**: `public/index.html`, `public/manifest.json`, `public/css/style.css`
**Tasks**:
1. Update hero image reference in `index.html`: `hero-consultation.jpg` → `hero-consultation.svg` (already SVG)
2. Update team photo references: `iryna.jpg` → `iryna.svg`, `anna.jpg` → `anna.svg`, `iryna-anna.jpg` → `iryna-anna.svg` (already SVG)
3. Update apple-touch-icon: `.png` → `.svg` in `index.html`
4. Update PWA manifest icons: `icon-192.png`/`icon-512.png` → `icon-192.svg`/`icon-512.svg`
5. Fix footer white-on-white readability in `style.css` — ensure proper contrast

### Unit 2: Real Photos for Hero & Team (FR2)
**Files**: `public/index.html`, `public/css/style.css`, new image files in `public/images/`
**Tasks**:
1. Convert source photos from `inputs/img/` to WebP/AVIF formats
2. Add `<picture>` element with `srcset`/`sizes` for hero image in `index.html`
3. Add `<picture>` elements for team photos (Iryna, Anna, Iryna+Anna)
4. Recolor logo from `inputs/logo/` to match site color scheme (teal `#0d9488`)
5. Deploy logo as SVG (primary) + PNG fallback for PWA icons

### Unit 3: Contact Block Updates (FR3)
**Files**: `public/index.html`, `public/privacy.html`, `public/terms.html`, `public/404.html`
**Tasks**:
1. Remove phone number entirely from contact section and footer
2. Update email to `terrakot.ukraine@gmail.com` in all locations
3. Update Telegram link: `@terrakot_channel` → "TerraKot" with invite link `https://t.me/+8NzVRjpu8pw1NTJi`
4. Update Telegram SVG icon styled to site colors (from `inputs/logo/terrakot_bot_light.png`)
5. Add LinkedIn profiles for Iryna and Anna

### Unit 4: Contact Form Validation & Honeypot (FR4)
**Files**: `src/index.js`, `public/js/main.js`
**Tasks**:
1. Add server-side validation for `contact` field in Worker
2. Validate phone (Ukrainian format) OR email regex
3. Return 400 with clear error if missing or invalid
4. Fix honeypot to actually block Telegram send (return `ok: true` WITHOUT calling Telegram API when honeypot filled)
5. Ensure client-side validation maintains `aria-describedby` accessibility

### Unit 5: Cache-Control Headers (FR5)
**Files**: `public/_headers`, Cloudflare Dashboard (documented)
**Tasks**:
1. Configure `_headers` for proper Cache-Control per asset type
2. HTML: `public, max-age=0, must-revalidate`
3. CSS/JS: `public, max-age=31536000, immutable`
4. Images: `public, max-age=31536000, immutable`
5. Fonts: `public, max-age=31536000, immutable`
6. Manifest/sitemap/robots: `public, max-age=86400`

### Unit 6: JSON-LD Structured Data (FR6)
**Files**: `public/index.html`, `public/privacy.html`, `public/terms.html`, `public/404.html`
**Tasks**:
1. Update LocalBusiness schema with real contacts
2. Add Service schema for each visa direction (UK, USA, Canada, SG, Schengen)
3. Include price, description, areaServed

### Unit 7: Accessibility Improvements (FR7)
**Files**: `public/index.html`, `public/css/style.css`, `public/js/main.js`
**Tasks**:
1. Fix heading hierarchy in About section (h2 for section, h3 for subsections)
2. Fix form `aria-describedby` timing — point to hint text on load, error message ID only when error exists
3. Add mobile menu fallback (CSS-only using `:focus-within` or checkbox hack)
4. Add `will-change: max-height` to accordion animation
5. Fix flag emoji spacing in Directions accordion
6. Remove expert count from "Who we are" block

### Unit 8: Footer Navigation on Legal Pages (FR8)
**Files**: `public/privacy.html`, `public/terms.html`, `public/404.html`
**Tasks**:
1. Convert footer links to full URLs with hash (e.g., `https://terrakot.in.ua/#services`)
2. Ensure cross-page anchor navigation works

### Unit 9: Thank-You Page (FR9)
**Files**: New `public/thank-you.html`, `public/js/main.js`
**Tasks**:
1. Create `thank-you.html` with success message in Ukrainian
2. Link back to homepage
3. Cloudflare Web Analytics event trigger
4. Consistent design with site (header, footer)
5. Update form submit handler to redirect to `/thank-you.html` on success

### Unit 10: Cloudflare Web Analytics (FR10)
**Files**: All HTML pages
**Tasks**:
1. Add Cloudflare Web Analytics script tag to all HTML pages
2. No cookie banner required (privacy-friendly)

### Unit 11: Security Headers / CSP (FR11)
**Files**: `public/_headers`
**Tasks**:
1. Remove `'unsafe-inline'` from CSP
2. Move inline scripts/styles to external files OR add nonces/hashes
3. Update `_headers` file

### Unit 12: Rate Limiting (FR12)
**Files**: `src/index.js`
**Tasks**:
1. Implement rate limiting in Worker: 5 requests/minute per IP
2. Return 429 with retry-after header
3. Use in-memory map (per isolate)

### Unit 13: Sitemap Fix (FR13)
**Files**: `public/sitemap.xml`
**Tasks**:
1. Add anchor sections as separate URLs with `lastmod`
2. Or add `url` entries for main sections with proper priority
3. Ensure valid XML

---

## Non-Functional Requirements Implementation

### NFR1: Performance (Lighthouse ≥ 90)
- WebP/AVIF images with proper dimensions
- Lazy loading for below-fold images
- Preload hero image
- Optimized CSS/JS delivery

### NFR2: Security
- No secrets in client code or git history
- CSP without `'unsafe-inline'`
- Honeypot blocks spam
- Rate limiting (5 req/min/IP)
- All security headers present

### NFR3: Reliability
- Form submission 99.9% success
- Telegram delivery confirmed
- Graceful degradation if Telegram unavailable

### NFR4: Accessibility (WCAG 2.1 AA)
- Color contrast fixes
- Keyboard navigation
- ARIA attributes
- Mobile menu without JS

### NFR5: SEO
- Rich Results Test passes
- Valid sitemap.xml
- Proper OG/Twitter cards
- Canonical URLs

### NFR6: Maintainability
- No build step (vanilla JS/CSS/HTML)
- Content editable via HTML
- Deploy via `git push`

---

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

---

## Test Strategy (Minimal)
- Requirement-driven unit tests (one per requirement)
- Happy path + 2 error/edge cases per testable component
- Existing tests remain green

---

## Deliverables
1. Modified `public/index.html`
2. Modified `public/privacy.html`
3. Modified `public/terms.html`
4. Modified `public/404.html`
5. New `public/thank-you.html`
6. Modified `public/css/style.css`
7. Modified `public/js/main.js`
8. Modified `src/index.js`
9. Modified `public/manifest.json`
10. Modified `public/_headers`
11. Modified `public/sitemap.xml`
12. New image assets in `public/images/` (WebP/AVIF versions)
13. Updated `code-summary.md`
14. Updated `traceability.json`