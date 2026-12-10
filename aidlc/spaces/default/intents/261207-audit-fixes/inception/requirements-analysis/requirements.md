# Requirements Analysis — TerraKot Website Audit Fixes

## Intent Analysis

**Goal**: Fix all 28 identified issues from the reverse-engineering scan (14 automated + 14 manual review) and deploy to production in a single release.

**Scope**: Brownfield project — existing production site on Cloudflare Workers/Pages at `terrakot.in.ua`. The site is a static business website + contact form API for a travel/visa consultation service (TerraKot).

**Business Context**: TerraKot provides visa consultations (UK, USA, Canada, Singapore, Schengen) and travel planning. Target audience: Ukrainian travelers. Two experts: Iryna (visa, 10+ years) and Anna (travel manager, Sigma Software).

**Success Criteria**:
- All 28 issues resolved
- Lighthouse mobile ≥ 90 all categories
- Form delivers to Telegram in test & prod
- Bot token absent from client code & git history
- Spam test: honeypot/Turnstile → rejection, nothing in Telegram
- sitemap.xml, robots.txt, OG tags, JSON-LD; Rich Results Test passes
- Hosting cost = 0 UAH/month

---

## Functional Requirements

### FR1: Fix Critical Image & Asset Issues
**Priority**: Critical | **Source**: Issues #1, #2, #3, #15 (scan), #16 (manual)

#### FR1.1: Fix image reference mismatches (HTML `.jpg` → actual `.svg` files)
- Update `public/index.html` hero image reference from `hero-consultation.jpg` to `hero-consultation.svg`
- Update team photo references: `iryna.jpg` → `iryna.svg`, `anna.jpg` → `anna.svg`, `iryna-anna.jpg` → `iryna-anna.svg`
- Update apple-touch-icon reference from `.png` to `.svg`

#### FR1.2: Fix PWA manifest icon references (`.png` → `.svg`)
- Update `public/manifest.json` icons from `icon-192.png`/`icon-512.png` to `icon-192.svg`/`icon-512.svg`

#### FR1.3: Fix footer white-on-white readability
- Adjust footer text/background colors in `public/css/style.css` for proper contrast per design system

### FR2: Add Real Photos for Hero & Team (Hybrid Approach)
**Priority**: High | **Source**: Issues #17, #18, #19 (manual)

#### FR2.1: Add WebP/AVIF hero photo with srcset
- Create hero photo from `D:\Projects\Terrakot\inputs\img` in WebP/AVIF formats
- Add `<picture>` element with `srcset`/`sizes` in `public/index.html` hero section
- Keep SVG as fallback

#### FR2.2: Add real staff photos for team section
- Create WebP/AVIF versions of Iryna and Anna photos from `inputs/img`
- Update team cards in `public/index.html` with `<picture>` + `srcset`
- Keep current SVGs as fallback

#### FR2.3: Recolor and deploy logo from source assets
- Use logo from `D:\Projects\Terrakot\inputs\logo`
- Recolor to match site color scheme (teal `#0d9488`)
- Deploy as SVG (primary) + PNG fallback for PWA icons

### FR3: Update Contact Block per Manual Review
**Priority**: High | **Source**: Issue #20 (manual)

#### FR3.1: Remove phone number entirely
- Remove `+38 (050) 123-45-67` from contact section and footer

#### FR3.2: Update email to `terrakot.ukraine@gmail.com`
- Update in contact section, footer, JSON-LD, and privacy/terms pages

#### FR3.3: Update Telegram link and label
- Change from `@terrakot_channel` to "TerraKot"
- Update href to invite link: `https://t.me/+8NzVRjpu8pw1NTJi`
- Update Telegram SVG icon styled to site colors (from `inputs/logo/terrakot_bot_light.png`)

#### FR3.4: Add LinkedIn profiles
- Iryna: `https://www.linkedin.com/in/irynakotliarenko/`
- Anna: `https://www.linkedin.com/in/anna-kotliarenko-627591275/`

### FR4: Fix Contact Form Validation & Honeypot
**Priority**: Critical/High | **Source**: Issues #5, #9, #15, #7 (scan + manual)

#### FR4.1: Make `contact` field required on server (Worker)
- Add server-side validation for `contact` field in `src/index.js`
- Validate phone (Ukrainian format) OR email regex
- Return 400 with clear error if missing or invalid

#### FR4.2: Keep `contact` required on client (JS)
- Maintain existing client-side validation in `public/js/main.js`
- Ensure error messages accessible via `aria-describedby`

#### FR4.3: Fix honeypot to actually block Telegram send
- Verify `website` honeypot field logic in `src/index.js`
- When honeypot filled: return `ok: true` WITHOUT calling Telegram API
- Add test to verify spam submissions don't reach Telegram

### FR5: Add Cache-Control Headers via Cloudflare Page Rules
**Priority**: High | **Source**: Issue #4 (scan), Q5 answer

#### FR5.1: Configure Page Rules in Cloudflare Dashboard
- HTML pages: `Cache-Control: public, max-age=0, must-revalidate`
- CSS/JS: `Cache-Control: public, max-age=31536000, immutable`
- Images (SVG, WebP, AVIF, PNG): `Cache-Control: public, max-age=31536000, immutable`
- Fonts: `Cache-Control: public, max-age=31536000, immutable`
- Manifest/sitemap/robots: `Cache-Control: public, max-age=86400`

### FR6: Fix JSON-LD Structured Data
**Priority**: High | **Source**: Issue #8 (scan), Q8 answer

#### FR6.1: Update LocalBusiness schema with real contacts
- `email`: `terrakot.ukraine@gmail.com`
- `telephone`: Remove or use real number if available
- `url`: `https://terrakot.in.ua`
- `logo`: `https://terrakot.in.ua/images/logo-white.svg`
- `image`: `https://terrakot.in.ua/images/og-home.svg`

#### FR6.2: Add Service schema for each visa direction
- Structured data for each service (UK, USA, Canada, SG, Schengen)
- Include price, description, areaServed

### FR7: Improve Accessibility
**Priority**: Medium | **Source**: Issues #12, #21, #22, #23 (scan + manual)

#### FR7.1: Fix heading hierarchy in About section
- Ensure consistent heading levels in `#about` section
- Use `<h2>` for section title, `<h3>` for subsections

#### FR7.2: Fix form `aria-describedby` timing
- Ensure `aria-describedby` points to hint text on load
- Update to error message ID only when error exists
- Clear error ID when field valid

#### FR7.3: Add mobile menu fallback (CSS-only or `inert`)
- Implement CSS-only hamburger menu using `:focus-within` or checkbox hack
- Or add `inert` attribute management for non-JS scenarios

#### FR7.4: Add `will-change` to accordion animation
- Add `will-change: max-height` to accordion content elements

#### FR7.5: Fix flag emoji spacing in Directions accordion
- Add proper spacing after flag emojis: `🇬🇧 Велика Британія (UK)` → `🇬🇧  Велика Британія (UK)`

#### FR7.6: Remove expert count from "Who we are" block
- Change "2 експерти" to just "Експерти" or remove count entirely

### FR8: Fix Footer Navigation on Legal Pages
**Priority**: Medium | **Source**: Issues #10, #17 (scan)

#### FR8.1: Make footer anchor links work on all pages
- Option A: Convert footer links to full URLs with hash (e.g., `https://terrakot.in.ua/#services`)
- Option B: Add JavaScript to handle cross-page anchor navigation
- Ensure privacy.html, terms.html, 404.html can navigate to main page sections

### FR9: Create Thank-You Page
**Priority**: Medium | **Source**: Issue #25 (scan), Q10 answer

#### FR9.1: Create `public/thank-you.html`
- Success message in Ukrainian
- Link back to homepage
- Cloudflare Web Analytics event trigger
- Consistent design with site (header, footer)

#### FR9.2: Update form submit handler
- On success: redirect to `/thank-you.html` (or fetch + replace content)
- Pass submission reference for analytics

### FR10: Add Cloudflare Web Analytics
**Priority**: Low | **Source**: Issue #14 (scan), Q9 answer

#### FR10.1: Enable Cloudflare Web Analytics
- Enable in Cloudflare Dashboard for `terrakot.in.ua`
- Add script tag to all HTML pages (or via Worker injection)
- No cookie banner required (privacy-friendly)

### FR11: Improve Security Headers (CSP)
**Priority**: Medium | **Source**: Issue #6 (scan)

#### FR11.1: Remove `'unsafe-inline'` from CSP
- Move inline scripts/styles to external files OR
- Add nonces/hashes for inline content
- Update `public/_headers` file

### FR12: Add Rate Limiting on `/api/contact`
**Priority**: Low | **Source**: Issue #13 (scan)

#### FR12.1: Implement rate limiting in Worker
- Limit: 5 requests/minute per IP
- Return 429 with retry-after header
- Use Cloudflare KV or in-memory map (per isolate)

### FR13: Fix Sitemap
**Priority**: Medium | **Source**: Issue #9 (scan)

#### FR13.1: Update `public/sitemap.xml`
- Add anchor sections as separate URLs with `lastmod`
- Or add `url` entries for main sections with proper priority
- Ensure valid XML, submit to Search Console

---

## Non-Functional Requirements

### NFR1: Performance
**Priority**: High
- **NFR1.1**: Lighthouse mobile score ≥ 90 in all categories (Performance, Accessibility, Best Practices, SEO)
- **NFR1.2**: LCP < 2.5s, FID < 100ms, CLS < 0.1 on 3G mobile
- **NFR1.3**: All images optimized (WebP/AVIF, proper dimensions, lazy loading)

### NFR2: Security
**Priority**: High
- **NFR2.1**: No secrets in client code or git history (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID only in Cloudflare secrets)
- **NFR2.2**: CSP without `'unsafe-inline'` (nonces/hashes only)
- **NFR2.3**: Honeypot blocks spam submissions (verified by test)
- **NFR2.4**: Rate limiting on `/api/contact` (5 req/min/IP)
- **NFR2.5**: All security headers present (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy)

### NFR3: Reliability
**Priority**: Medium
- **NFR3.1**: Form submission succeeds 99.9% of the time (excluding spam)
- **NFR3.2**: Telegram delivery confirmed for valid submissions
- **NFR3.3**: Graceful degradation if Telegram API unavailable (show user-friendly error)

### NFR4: Accessibility
**Priority**: Medium
- **NFR4.1**: WCAG 2.1 AA compliance (color contrast, keyboard navigation, ARIA)
- **NFR4.2**: Mobile menu usable without JavaScript
- **NFR4.3**: Form errors announced to screen readers

### NFR5: SEO
**Priority**: Medium
- **NFR5.1**: Rich Results Test passes for JSON-LD
- **NFR5.2**: Valid sitemap.xml with all indexable URLs
- **NFR5.3**: Proper OG/Twitter cards on all pages
- **NFR5.4**: Canonical URLs on all pages

### NFR6: Maintainability
**Priority**: Low
- **NFR6.1**: No build step required (vanilla JS/CSS/HTML)
- **NFR6.2**: Content editable via HTML/Markdown (no CMS needed per express scope)
- **NFR6.3**: Deploy via `git push` to main (zero-config Cloudflare)

---

## Constraints

| ID | Constraint | Type | Notes |
|----|------------|------|-------|
| C1 | Worker name must be `terrakot-in-ua` | Technical | Immutable — matches Cloudflare dashboard |
| C2 | Domain `terrakot.in.ua` attached to Worker | Technical | Cannot change |
| C3 | Zero-cost hosting (Cloudflare free tier) | Business | No paid services |
| C4 | No build step | Technical | Vanilla JS/CSS/HTML only |
| C5 | Secrets only in Cloudflare dashboard / `wrangler secret put` | Security | Never in code, git, or wrangler.jsonc |
| C6 | Express scope / Minimal depth | Process | No User Stories, no Practices Discovery |
| C7 | Single release for all 28 issues | Process | Per Q1 answer |

---

## Assumptions

| ID | Assumption | Rationale |
|----|------------|-----------|
| A1 | Real photos exist at `D:\Projects\Terrakot\inputs\img` | Manual review references them |
| A2 | Logo source files exist at `D:\Projects\Terrakot\inputs\logo` | Manual review references them |
| A3 | Telegram bot token and chat ID are configured in Cloudflare | Production currently working |
| A4 | Cloudflare Web Analytics can be enabled free | Included in Cloudflare free tier |
| A5 | No phone number to replace placeholder in JSON-LD | Manual review removes phone entirely |
| A6 | Client will not need Decap CMS in v1 | Express scope, no content editing stage |
| A7 | PWA icons can remain SVG (modern browsers support) | Per Q2 hybrid answer |

---

## Out of Scope

| ID | Item | Reason |
|----|------|--------|
| O1 | Service Worker / offline PWA support | Low priority, express scope |
| O2 | Minification / build step | No build step constraint |
| O3 | Decap CMS or content editing UI | Express scope, not requested |
| O4 | GA4 / Plausible analytics | Cloudflare Web Analytics chosen |
| O5 | Cloudflare Turnstile | Honeypot fix chosen instead |
| O6 | Multi-language support (EN/RU) | Ukrainian only per current site |

---

## Open Questions

| ID | Question | Blocking? |
|----|----------|-----------|
| OQ1 | What is the real phone number for JSON-LD (if any)? | No — can omit phone |
| OQ2 | Confirm Telegram invite link `https://t.me/+8NzVRjpu8pw1NTJi` is correct | No — per manual review |
| OQ3 | Verify `terrakot.ukraine@gmail.com` is the correct email for all uses | No — per manual review |

---

## Traceability Matrix (Summary)

| Requirement | Issues Addressed | Stage |
|-------------|------------------|-------|
| FR1 | #1, #2, #3, #15, #16 | Code Gen |
| FR2 | #17, #18, #19 | Code Gen |
| FR3 | #20, #28 | Code Gen |
| FR4 | #5, #9, #15, #7 | Code Gen |
| FR5 | #4 | Code Gen |
| FR6 | #8 | Code Gen |
| FR7 | #12, #21, #22, #23, #26, #27 | Code Gen |
| FR8 | #10, #17 | Code Gen |
| FR9 | #25 | Code Gen |
| FR10 | #14 | Code Gen |
| FR11 | #6 | Code Gen |
| FR12 | #13 | Code Gen |
| FR13 | #9 | Code Gen |
| NFR1 | Acceptance criteria | Build & Test |
| NFR2 | Acceptance criteria, #6, #15 | Build & Test |
| NFR3 | Acceptance criteria | Build & Test |
| NFR4 | #21, #22, #23 | Build & Test |
| NFR5 | #8, #9 | Build & Test |
| NFR6 | Constraints | Code Gen |