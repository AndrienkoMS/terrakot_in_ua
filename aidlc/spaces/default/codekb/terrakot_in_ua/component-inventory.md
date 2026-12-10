# Component Inventory — terrakot_in_ua

## HTML Pages (`public/`)

| File | Type | Description | Key Components |
|------|------|-------------|----------------|
| `index.html` | Main SPA | Landing page with anchor navigation | Header, Hero, Services, About, Countries (accordion), Contact, Footer |
| `privacy.html` | Legal | Privacy policy | Header, Content article, Footer |
| `terms.html` | Legal | Terms of service | Header, Content article, Footer |
| `404.html` | Error | Custom 404 page | Header, Error code/title/description, CTA buttons, Footer |

## CSS (`public/css/style.css`)

### Design System Tokens (CSS Custom Properties)
| Category | Properties |
|----------|------------|
| **Colors** | `--brand-primary`, `--brand-primary-hover`, `--brand-primary-light`, `--brand-secondary`, `--brand-accent`, `--bg`, `--bg-alt`, `--surface`, `--surface-hover`, `--text`, `--text-secondary`, `--text-muted`, `--border`, `--border-focus`, `--success`, `--error`, `--warning`, `--info` |
| **Dark Mode** | All above overridden in `@media (prefers-color-scheme: dark)` |
| **Spacing** | `--space-xs` (4px) → `--space-3xl` (64px) |
| **Typography** | `--font-sans` (system-ui stack), `--font-mono`, `--text-xs` → `--text-4xl` (fluid clamp) |
| **Border Radius** | `--radius-sm` (6px) → `--radius-xl` (24px), `--radius-full` |
| **Shadows** | `--shadow-sm` → `--shadow-xl` |
| **Transitions** | `--transition-fast` (150ms), `--transition-base` (200ms), `--transition-slow` (300ms) |
| **Container** | `--container-max` (1200px), `--container-padding` (20px) |
| **Z-Index** | `--z-dropdown` (100) → `--z-toast` (500) |

### Components
| Component | Selector | Variants |
|-----------|----------|----------|
| **Button** | `.btn` | `--primary`, `--secondary`, `--outline`, `--lg`, `--sm`, `:disabled` |
| **Link Button** | `.link-btn` | — |
| **Header** | `.header` | Sticky, backdrop-blur, logo, nav, CTA, menu btn |
| **Mobile Menu** | `.mobile-menu` | Fixed, slide-in, `--open` state |
| **Hero** | `.hero` | Gradient bg, pattern, grid layout, badge, title, stats, image |
| **Section** | `.section` | `--alt` variant, header (tag, title, description) |
| **Service Card** | `.service-card` | Icon, title, description, price, features list, CTA button |
| **Accordion** | `.accordion__item` | Trigger (button), content (maxHeight animation), `--open` state |
| **Team Card** | `.team-card` | Image, name, role, bio |
| **Contact Form** | `.contact-form` | Form groups, labels, inputs, textarea, honeypot, status, submit |
| **Footer** | `.footer` | Grid: brand, nav (services), nav (countries), contact; bottom: copyright, legal links |

### Utilities
| Utility | Selector | Purpose |
|---------|----------|---------|
| Screen Reader Only | `.sr-only` | Accessibility |
| Container | `.container` | Max-width + centering |
| Focus Visible | `:focus-visible` | Keyboard navigation |

## JavaScript (`public/js/main.js`)

### Modules (IIFE, `'use strict'`)
| Module | Responsibility | Key APIs |
|--------|----------------|----------|
| **Mobile Menu** | Toggle, close on link/Escape/backdrop | `openMenu()`, `closeMenu()` |
| **Accordion** | Single-open, maxHeight animation | Click handler on `.accordion__trigger` |
| **Smooth Scroll** | Anchor links with header offset | `scrollTo({behavior: 'smooth'})` |
| **Active Nav** | Highlight current section on scroll | `requestAnimationFrame` + scroll listener |
| **Contact Form** | Validation, honeypot, fetch, toast | `validateForm()`, `showFieldError()`, `showSuccess()`, `showError()`, `setLoading()` |
| **Lazy Images** | IntersectionObserver for `data-src` | `rootMargin: '50px'` |
| **Preload Hero** | `<link rel="preload">` on desktop | `window.innerWidth >= 768` |

### Form Validation Rules
| Field | Client Rules | Server Rules |
|-------|--------------|--------------|
| `name` | Required, 2-100 chars | Required, 1-100 chars |
| `contact` | Required, phone (UA formats) OR email regex | Optional, phone/email if provided |
| `message` | Optional, max 2000 chars | Required, 1-2000 chars |
| `website` | Honeypot (hidden, tabindex=-1) | Honeypot — if filled, drop silently |

### Toast Messages
| Type | Class | Role |
|------|-------|------|
| Success | `.form-success--visible` | `role="status"` |
| Error | `.form-status.err` | `role="alert"` |

## Images (`public/images/`)

| File | Format | Dimensions | Used In | Notes |
|------|--------|------------|---------|-------|
| `logo-white.svg` | SVG | 44×44 | Header, Footer | Brand logo |
| `hero-consultation.svg` | SVG | 560×420 | Hero | **Referenced as `.jpg` in HTML (404!)** |
| `iryna.svg` | SVG | 280×280 | Team card Iryna | **Referenced as `.jpg` in HTML (404!)** |
| `anna.svg` | SVG | 280×280 | Team card Anna | **Referenced as `.jpg` in HTML (404!)** |
| `iryna-anna.svg` | SVG | 560×420 | About section | **Referenced as `.jpg` in HTML (404!)** |
| `og-home.svg` | SVG | — | OG/Twitter meta, preload | Works (SVG) |
| `icon-192.svg` | SVG | 192×192 | PWA manifest | **Manifest references `.png` (404!)** |
| `icon-512.svg` | SVG | 512×512 | PWA manifest | **Manifest references `.png` (404!)** |
| `apple-touch-icon.svg` | SVG | — | Apple touch icon | **HTML references `.png` (404!)** |

## PWA Manifest (`public/manifest.json`)

| Property | Value |
|----------|-------|
| `name` | TerraKot — Візи, подорожі, перетин кордону |
| `short_name` | TerraKot |
| `display` | standalone |
| `theme_color` | #0d9488 |
| `background_color` | #fafafa |
| `icons` | 192×192 (.png), 512×512 (.png) — **files are .svg** |
| `categories` | ["travel", "business"] |
| `lang` | uk |

## SEO / Meta (`public/index.html` `<head>`)

| Tag | Present | Value |
|-----|---------|-------|
| `<title>` | ✅ | TerraKot — Візи, подорожі, перетин кордону. Консультації та повний супровід |
| `<meta name="description">` | ✅ | Professional visa consultations... |
| `<meta name="viewport">` | ✅ | width=device-width, initial-scale=1 |
| `<meta name="theme-color">` | ✅ | #0d9488 |
| `<link rel="canonical">` | ✅ | https://terrakot.in.ua/ |
| `<meta property="og:*">` | ✅ | type, title, description, image, url |
| `<meta name="twitter:*">` | ✅ | card, title, description, image |
| `<link rel="preconnect">` | ✅ | https://api.telegram.org |
| `<link rel="dns-prefetch">` | ✅ | https://api.telegram.org |
| `<script type="application/ld+json">` | ✅ | LocalBusiness schema (placeholder data) |

## Security Headers (`public/_headers` + Worker)

| Header | Value |
|--------|-------|
| `Content-Security-Policy` | default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.telegram.org; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://api.telegram.org; |
| `X-Frame-Options` | DENY |
| `X-Content-Type-Options` | nosniff |
| `Referrer-Policy` | strict-origin-when-cross-origin |
| `Permissions-Policy` | camera=(), microphone=(), geolocation=() |

## Configuration Files

| File | Purpose |
|------|---------|
| `wrangler.jsonc` | Worker config, routes, assets, compatibility_date |
| `package.json` | npm config (wrangler dev dependency) |
| `.dev.vars.example` | Template for local secrets |
| `.dev.vars` | Local secrets (gitignored) |
| `.gitignore` | Excludes .dev.vars, .wrangler, node_modules |
| `README.md` | Setup/deploy documentation |
| `CONTENT_EDITING.md` | Content editing guide |
| `TELEGRAM_SETUP.md` | Telegram bot/chat setup guide |
| `AI_DLC_INCEPTION.md` | Business context from Telegram export |
| `CHANGES.md` | Changelog |

## Known Issues (from Audit)

| Issue | Location | Severity |
|-------|----------|----------|
| Hero image referenced as `.jpg` but file is `.svg` | `index.html:137` | Critical |
| Team images referenced as `.jpg` but files are `.svg` | `index.html:260,275,281` | Critical |
| Apple touch icon referenced as `.png` but file is `.svg` | `index.html:24` | High |
| PWA manifest references `.png` icons but files are `.svg` | `manifest.json:10-13` | High |
| Cache-Control: `max-age=0, must-revalidate` for all assets | `_headers` / Worker | High |
| CSP includes `'unsafe-inline'` for script/style | `_headers` | Medium |
| Form `contact` field not required on server | `src/index.js:35,44` | High |
| Honeypot logic correct but untested | `src/index.js:40-42` | Medium |
| JSON-LD uses placeholder phone/email | `index.html` LD+JSON | High |
| Sitemap missing anchor sections | `sitemap.xml` | Medium |
| Footer anchors don't work on legal pages | `privacy.html`, `terms.html`, `404.html` | Medium |