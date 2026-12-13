# Code Generation Summary — TerraKot Website Fixes (2026-12-13)

## Intent
`261213-terra-kot-fixes-2026-12` — Express scope, zero-Unit DAG

## Scope
Implement 10 functional requirements (FR-01 through FR-10) covering theme system, accordion flags, hero variants, logo, experts text, Telegram icon, team removal, workshop page, privacy fixes, and Russian audit across 14 files.

## Files to Create/Modify

| File | Action | Requirements |
|------|--------|--------------|
| `public/css/style.css` | Modify | FR-01, FR-02, FR-05, FR-07, FR-08 |
| `public/index.html` | Modify | FR-01, FR-02, FR-03, FR-04, FR-05, FR-06, FR-07, FR-08, FR-10 |
| `public/privacy.html` | Modify | FR-01, FR-04, FR-06, FR-09, FR-10 |
| `public/terms.html` | Modify | FR-01, FR-04, FR-06, FR-10 |
| `public/404.html` | Modify | FR-01, FR-04, FR-06, FR-10 |
| `public/uk-visa-workshop.html` | **Create** | FR-01, FR-04, FR-06, FR-08 |
| `public/images/hero-variant-1.svg` | **Create** | FR-03 |
| `public/images/hero-variant-2.svg` | **Create** | FR-03 |
| `public/images/hero-variant-3.svg` | **Create** | FR-03 |
| `public/images/logo.svg` | **Create** | FR-04 |
| `public/images/telegram-icon.svg` | **Create** | FR-06 |
| `public/js/main.js` | Modify | FR-07, FR-08 |
| `public/js/uk-workshop.js` | **Create** | FR-08 |
| `public/sitemap.xml` | Modify | FR-08, FR-10 |
| `src/index.js` | Modify | FR-08 |

## Implementation Approach

### Theme System (FR-01)
- Extend existing CSS custom properties with 6 brand colors from Brand Guidelines §2
- Add dark mode via `@media (prefers-color-scheme: dark)` + `[data-theme="dark"]` fallback
- Replace all hardcoded HEX in components with variables
- Add smooth transitions, no manual toggle (per Q-01=A)

### Accordion Flags (FR-02)
- Ensure emoji font stack in accordion trigger styles
- Fix line-height/font-size to prevent clipping
- Test native rendering on target browsers

### Hero Variants (FR-03, Q-02=B)
- Create 3 professional consultation scene SVGs (560×420, ≤50KB)
- Use brand palette, diagonal geometric motifs
- Reference variant-1 in index.html as placeholder

### Logo Update (FR-04, Q-03=X)
- Examine `inputs/logo/` for source
- Create brand-adapted SVG preserving proportions
- Update all 5 HTML files

### Experts Text (FR-05, Q-07=X)
- Insert provided Ukrainian paragraph in about block
- Style with `.about__text` class

### Telegram Icon (FR-06, Q-08=X)
- Create paper-plane SVG matching LinkedIn style (20×20, currentColor)
- Add group indicator (3 dots) variant
- Replace in all 5 HTML files

### Team Removal (FR-07)
- Remove HTML section, CSS rules, any JS
- Verify no broken anchors, natural layout flow

### Workshop Page (FR-08, Q-04=A, Q-05=A)
- New page from privacy.html template
- All TZ sections: hero, what's included, details, form, disclaimer, footer
- Form: 4 fields + honeypot, client + server validation
- `uk-workshop-` prefixed classes, single `WORKSHOP` config object
- Homepage banner with auto-hide after 2026-12-22
- Worker handles `formType: "workshop"`
- Added to sitemap.xml

### Privacy Fixes (FR-09, Q-06=X)
- Fix "базы даних" → "бази даних"
- Add confidentiality clause after 2.1
- Add workshop data collection to 2.1
- Update last updated date

### Russian Audit (FR-10, Q-06=X)
- Scan all HTML + sitemap.xml + main.js
- Translate any Russian user-visible strings to Ukrainian
- Preserve technical identifiers

## Dependencies
- **No new npm dependencies** — vanilla JS/CSS only
- **No framework dependencies** — per NFR-04
- **Existing Worker** extended for workshop form type

## Quality Gates
- All 10 unit tests pass (Minimal strategy)
- Lighthouse mobile ≥ 90 all categories
- WCAG 2.1 AA contrast both themes
- No bot token in client code
- CSP headers maintained
- Workshop page indexable with proper SEO

## Estimated Effort
- CSS/theme system: ~2 hours
- Accordion fix: ~30 min
- Hero variants (3 SVGs): ~2 hours
- Logo adaptation: ~1 hour
- Experts text: ~15 min
- Telegram icon + replacement: ~45 min
- Team removal: ~30 min
- Workshop page (HTML + JS + Worker): ~3 hours
- Privacy fixes: ~45 min
- Russian audit: ~1 hour
- **Total: ~11-12 hours**