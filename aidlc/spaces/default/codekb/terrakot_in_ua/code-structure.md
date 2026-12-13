# Code Structure — TerraKot

## Repository Layout

```
terrakot_in_ua/                          # Project root (git repository)
├── wrangler.jsonc                       # Cloudflare Worker configuration
├── src/
│   └── index.js                         # Worker entry point & API handler
├── public/                              # Static assets (served via ASSETS binding)
│   ├── index.html                       # Main landing page (SPA-style sections)
│   ├── privacy.html                     # Privacy policy
│   ├── terms.html                       # Terms of service
│   ├── 404.html                         # Custom 404 page
│   ├── thank-you.html                   # Form submission success page
│   ├── _headers                         # Security headers & caching rules
│   ├── sitemap.xml                      # SEO sitemap
│   ├── robots.txt                       # Crawler directives
│   ├── manifest.json                    # PWA manifest
│   ├── css/
│   │   └── style.css                    # Complete design system (single file)
│   ├── js/
│   │   └── main.js                      # Client-side application logic
│   └── images/                          # All visual assets
│       ├── logo-white.svg               # Primary logo (white on teal)
│       ├── logo-teal-192.png            # PWA icon 192px (teal background)
│       ├── logo-teal-512.png            # PWA icon 512px (teal background)
│       ├── apple-touch-icon.svg         # iOS home screen icon
│       ├── icon-192.svg                 # PWA icon 192px (SVG)
│       ├── icon-512.svg                 # PWA icon 512px (SVG)
│       ├── og-home.svg                  # Open Graph social preview
│       ├── hero-consultation.svg        # Hero illustration (SVG)
│       ├── hero-consultation.webp       # Hero illustration (WebP)
│       ├── hero-consultation.avif       # Hero illustration (AVIF)
│       ├── hero-consultation.jpg        # Hero illustration (JPG fallback)
│       ├── iryna.svg                    # Team photo: Iryna (SVG)
│       ├── iryna.webp                   # Team photo: Iryna (WebP)
│       ├── iryna.avif                   # Team photo: Iryna (AVIF)
│       ├── iryna.jpg                    # Team photo: Iryna (JPG)
│       ├── anna.svg                     # Team photo: Anna (SVG)
│       ├── anna.webp                    # Team photo: Anna (WebP)
│       ├── anna.avif                    # Team photo: Anna (AVIF)
│       ├── anna.jpg                     # Team photo: Anna (JPG)
│       ├── iryna-anna.svg               # Team duo photo (SVG)
│       ├── iryna-anna.webp              # Team duo photo (WebP)
│       ├── iryna-anna.avif              # Team duo photo (AVIF)
│       └── iryna-anna.jpg               # Team duo photo (JPG)
├── .dev.vars.example                    # Template for local secrets
├── .dev.vars                            # Local secrets (gitignored)
├── .gitignore                           # Git ignore rules
├── README.md                            # Project documentation
├── CONTENT_EDITING.md                   # Non-technical content editing guide
├── TELEGRAM_SETUP.md                    # Bot & group setup guide
└── aidlc/                               # AI-DLC workspace (this directory)
    └── spaces/default/codekb/terrakot_in_ua/
```

## Source Code Organization

### Worker (src/index.js) — ~195 lines

```
src/index.js
├── Module exports: default fetch handler
├── Rate limiting store (Map) — in-memory per isolate
├── checkRateLimit(ip) — 5 req/min sliding window
├── validateContact(contact) — email/phone validation
│   ├── Email regex validation
│   └── Ukrainian phone patterns (+380, 380, 0)
└── handleContact(request, env) — Main API handler
    ├── Method check (POST only)
    ├── Rate limit enforcement (429 with headers)
    ├── JSON parsing
    ├── Input extraction & sanitization (trim, slice)
    ├── Honeypot check (website field)
    ├── Server-side validation
    │   ├── name: required, 2-100 chars
    │   ├── contact: required, validateContact()
    │   └── message: required
    ├── Secrets validation (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID)
    ├── Telegram message formatting
    ├── Telegram Bot API call
    ├── Error handling (502 on Telegram failure)
    └── Success response (200 + rate limit headers)
```

### Styles (public/css/style.css) — ~389 lines

```
style.css
├── :root — Design tokens (CSS custom properties)
│   ├── Brand colors (teal/emerald/amber palette)
│   ├── Neutral palette (light/dark mode)
│   ├── Semantic colors (success/error/warning/info)
│   ├── Spacing scale (xs → 3xl)
│   ├── Typography (system fonts, fluid clamp sizes)
│   ├── Border radius scale
│   ├── Shadow scale
│   ├── Transitions
│   ├── Container constraints
│   └── Z-index layers
├── @media (prefers-color-scheme: dark) — Dark mode overrides
├── Reset & Base — Box-sizing, typography, links, lists
├── Container utility
├── Button system (.btn, .btn--primary, .btn--secondary, .btn--outline, .btn--lg, .btn--sm)
├── Header (.header, .header__inner, .header__logo, .header__nav, .header__cta, .header__menu-btn)
├── Mobile Menu (.mobile-menu, .mobile-menu--open, CSS-only :focus-within fallback)
├── Hero (.hero, .hero__bg, .hero__bg-pattern, .hero__content, .hero__stats)
├── Sections (.section, .section--alt, .section__header, .section__tag, .section__title)
├── Services Grid (.services, .service-card, .service-card__icon, features, price, button)
├── About (.about, .about__content, .about__credentials, .about__image, .about__experience)
├── Team (.team, .team-card)
├── Accordion/FAQ (.accordion, .accordion__item, .accordion__trigger, .accordion__content)
├── Contact Form (.contact, .contact__info, .contact-method, .contact-form, form controls, validation states)
├── Footer (.footer, .footer__grid, .footer__brand, .footer__nav, .footer__contact, .footer__bottom)
├── 404 Page (.error-page)
├── Thank You Page (.thank-you)
├── Utilities (.text-center, .mt-auto, .hidden, .visually-hidden, .form-hint)
└── Animations (@keyframes fadeIn)
```

### Client Script (public/js/main.js) — ~384 lines

```
main.js (IIFE module)
├── Mobile Menu
│   ├── openMenu() / closeMenu()
│   ├── Click handlers (btn, close, links, backdrop)
│   ├── Escape key handler
│   └── ARIA attributes management
├── Accordion (FAQ)
│   ├── Single-open behavior
│   ├── max-height animation with scrollHeight
│   └── will-change optimization
├── Smooth Scroll
│   ├── Anchor link interception
│   ├── Header height offset calculation
│   └── Cross-page hash navigation on load
├── Active Nav on Scroll
│   ├── Section position tracking
│   ├── RAF-throttled scroll handler
│   └── Nav link .--active class toggle
├── Contact Form
│   ├── validatePhone() / formatPhone() — Ukrainian formats
│   ├── validateForm() — client-side mirror of server validation
│   ├── showFieldError() / clearFieldError() — ARIA-accessible
│   ├── showSuccess() / showError() — status messages
│   ├── setLoading() — spinner + disabled state
│   ├── Real-time validation (blur + input events)
│   ├── submit handler
│   │   ├── Prevent default
│   │   ├── Validate
│   │   ├── Format phone
│   │   ├── Add metadata (referrer, timestamp, page)
│   │   ├── Fetch /api/contact
│   │   ├── Success → redirect to /thank-you.html
│   │   └── Error → inline display
│   └── Cloudflare Analytics event tracking
├── Lazy Loading Images
│   └── IntersectionObserver (50px rootMargin)
└── Performance: Hero image preload (desktop only)
```

### Main HTML (public/index.html) — ~620 lines

```
index.html
├── <head>
│   ├── Meta: charset, viewport, theme-color
│   ├── Title & description (Ukrainian)
│   ├── Canonical URL
│   ├── Open Graph tags (title, description, image, url, type)
│   ├── Twitter Card tags
│   ├── Resource hints: preconnect/dns-prefetch (api.telegram.org)
│   ├── Stylesheet: /css/style.css
│   ├── Favicons: SVG logo, apple-touch-icon, manifest.json
│   ├── Cloudflare Web Analytics beacon (placeholder token)
│   └── JSON-LD Structured Data
│       ├── LocalBusiness (org info, address, hours, social, services)
│       └── @graph of 4 Service objects (pricing, areas, offers)
├── <body>
│   ├── Header (.header)
│   │   ├── Logo (SVG + text)
│   │   ├── Desktop nav (4 links)
│   │   ├── CTA button (scroll to contact)
│   │   └── Mobile menu button (hamburger)
│   ├── Mobile Menu (.mobile-menu, role="dialog")
│   │   ├── Close button
│   │   ├── Navigation links
│   │   └── CTA button
│   ├── <main> — SPA-style sections
│   │   ├── Hero (#hero) — badge, h1, description, 2 CTAs, stats grid, illustration
│   │   ├── Services (#services) — 4 cards in responsive grid
│   │   ├── About (#about) — content + image, credentials, team cards (2)
│   │   ├── Countries/FAQ (#countries) — 5 accordion items (UK, USA, Canada, SG, EU)
│   │   └── Contact (#contact) — info panel + form
│   │       ├── Contact methods (email, Telegram links)
│   │       ├── Social links (Telegram, 2× LinkedIn)
│   │       └── Form (name, contact, message, honeypot, submit)
│   └── Footer (.footer)
│       ├── Brand + description + social
│       ├── Services nav
│       ├── Countries nav
│       ├── Contact info (email, location)
│       ├── Copyright + legal links (privacy, terms)
└── <script src="/js/main.js" defer>
```

### Supporting HTML Pages

| File | Purpose | Key Characteristics |
|------|---------|---------------------|
| `privacy.html` | GDPR/Privacy policy | noindex, same header/footer, legal content |
| `terms.html` | Terms of service | noindex, same header/footer, legal content |
| `404.html` | Custom 404 | noindex/nofollow, friendly message, CTAs to home/contact |
| `thank-you.html` | Form success | noindex, success icon, message, contact methods, analytics event |

### Configuration Files

#### wrangler.jsonc
```jsonc
{
  "$schema": "https://unpkg.com/wrangler/config-schema.json",
  "name": "terrakot-in-ua",                    // IMMUTABLE - must match CF dashboard
  "compatibility_date": "2024-12-01",
  "main": "./src/index.js",
  "routes": [{ "pattern": "terrakot.in.ua", "custom_domain": true }],
  "assets": {
    "directory": "./public",
    "binding": "ASSETS",
    "run_worker_first": ["/api/*"]
  }
}
```

#### .dev.vars.example
```
TELEGRAM_BOT_TOKEN=123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TELEGRAM_CHAT_ID=-1001234567890
```

#### _headers
```
# Security headers (global)
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-XSS-Protection: 1; mode=block
  Content-Security-Policy: [comprehensive policy]

# Asset caching (1 year immutable)
/css/*, /js/*, /images/*, /fonts/*
  Cache-Control: public, max-age=31536000, immutable

# Config caching (1 day)
/manifest.json, /sitemap.xml, /robots.txt
  Cache-Control: public, max-age=86400

# HTML no-cache
/*.html
  Cache-Control: public, max-age=0, must-revalidate

# API no-cache + CORS
/api/*
  Cache-Control: no-store, no-cache, must-revalidate, proxy-revalidate
  Access-Control-Allow-Origin: https://terrakot.in.ua
  Access-Control-Allow-Methods: POST, OPTIONS
  Access-Control-Allow-Headers: Content-Type
```

#### manifest.json
```json
{
  "name": "TerraKot — Візи, подорожі, перетин кордону",
  "short_name": "TerraKot",
  "description": "Професійні консультації з віз...",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#fafafa",
  "theme_color": "#0d9488",
  "icons": [
    { "src": "/images/icon-192.svg", "sizes": "192x192", "type": "image/svg+xml", "purpose": "any maskable" },
    { "src": "/images/icon-512.svg", "sizes": "512x512", "type": "image/svg+xml", "purpose": "any maskable" }
  ],
  "categories": ["travel", "business"],
  "lang": "uk",
  "dir": "ltr"
}
```

#### sitemap.xml
- 7 URLs: home, #services, #about, #countries, #contact, privacy.html, terms.html, thank-you.html
- All with hreflang="uk" alternate links
- changefreq: weekly (home), monthly (sections), yearly (legal)
- priority: 1.0 (home), 0.7-0.8 (sections), 0.2-0.3 (legal)

#### robots.txt
```
User-agent: *
Allow: /
Sitemap: https://terrakot.in.ua/sitemap.xml
# Disallow: /api/ (commented)
```

## Documentation Files

| File | Audience | Purpose |
|------|----------|---------|
| `README.md` | Developers/Deployers | Full setup, deploy, secrets, local dev, content updates |
| `CONTENT_EDITING.md` | Non-technical editors | GitHub UI workflow for content changes (text, prices, images) |
| `TELEGRAM_SETUP.md` | Admins | Bot creation, group setup, token/Chat ID retrieval, CF secrets config |

## AI-DLC Workspace (aidlc/)

```
aidlc/
├── active-memory/           # Symlinked to aidlc/spaces/default/memory/
│   ├── org.md
│   ├── team.md
│   ├── project.md
│   └── phases/
│       ├── ideation.md
│       ├── inception.md
│       ├── construction.md
│       └── operation.md
├── spaces/default/
│   ├── memory/              # Project rules (org/team/project/phases)
│   ├── knowledge/           # Team knowledge base
│   │   ├── aidlc-shared/
│   │   └── aidlc-developer-agent/
│   ├── intents/             # Work records
│   │   ├── 261207-audit-fixes/
│   │   └── 261213-terra-kot-fixes-2026-12/
│   └── codekb/terrakot_in_ua/  # THIS DIRECTORY - reverse engineering output
│       ├── business-overview.md
│       ├── architecture.md
│       ├── code-structure.md  ← THIS FILE
│       ├── api-documentation.md
│       ├── component-inventory.md
│       ├── technology-stack.md
│       ├── dependencies.md
│       ├── code-quality-assessment.md
│       └── reverse-engineering-timestamp.md
└── .claude/                 # Claude Code config (settings.json, hooks, agents, skills)
```

## File Size Summary

| File | Lines | Size | Purpose |
|------|-------|------|---------|
| `src/index.js` | ~195 | ~6 KB | Worker API handler |
| `public/css/style.css` | ~389 | ~14 KB | Complete design system |
| `public/js/main.js` | ~384 | ~12 KB | Client application logic |
| `public/index.html` | ~620 | ~28 KB | Main landing page |
| `wrangler.jsonc` | 22 | ~0.5 KB | Deployment config |
| `_headers` | 39 | ~1 KB | Security + caching |
| `manifest.json` | 27 | ~0.5 KB | PWA config |
| `sitemap.xml` | 60 | ~2 KB | SEO sitemap |
| `robots.txt` | 11 | ~0.3 KB | Crawler rules |

**Total application code:** ~1,300 lines across 4 core files (Worker, CSS, JS, HTML)
**Zero dependencies** — No package.json, no node_modules, no build step