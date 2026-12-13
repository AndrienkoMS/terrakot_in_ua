# Reverse Engineering Scan — TerraKot Website (terrakot_in_ua)

## Scan Metadata
- **Stage**: reverse-engineering
- **Agent**: aidlc-developer-agent
- **Date**: 2026-12-13
- **Project Type**: Brownfield (existing Cloudflare Workers/Pages project)
- **Scope**: express

## Summary

Performed a comprehensive scan of the TerraKot codebase — a static business website + contact form API hosted on Cloudflare Workers/Pages. The project is a vanilla JavaScript/HTML/CSS application with a Cloudflare Worker handling the contact form submission to Telegram.

## Key Findings

### Project Structure
```
terrakot_in_ua/
├── wrangler.jsonc              # Cloudflare Worker config (name: terrakot-in-ua)
├── src/
│   └── index.js                # Worker: POST /api/contact → Telegram Bot API
├── public/
│   ├── index.html              # Main landing page (SPA-style with anchor navigation)
│   ├── privacy.html            # Privacy policy
│   ├── terms.html              # Terms of service
│   ├── 404.html                # Custom 404 page
│   ├── css/style.css           # Design system + all styles (CSS custom properties)
│   ├── js/main.js              # Mobile menu, accordion, smooth scroll, contact form, lazy loading
│   ├── images/                 # SVG assets (logo, hero, team, icons, OG image)
│   ├── manifest.json           # PWA manifest
│   ├── robots.txt              # Crawler rules
│   ├── sitemap.xml             # 3 URLs (home, privacy, terms)
│   └── _headers                # Security headers (CSP, etc.)
├── .dev.vars.example           # Template for local secrets
├── .dev.vars                   # Local secrets (gitignored)
└── .gitignore
```

### Technology Stack
- **Hosting**: Cloudflare Workers/Pages (zero-cost)
- **Runtime**: Cloudflare Workers (V8 isolates)
- **Static Assets**: Cloudflare Pages Assets API (`env.ASSETS.fetch()`)
- **Language**: JavaScript (ES modules in Worker, IIFE in client)
- **Styling**: Vanilla CSS with custom properties (comprehensive design system), mobile-first
- **Icons**: Inline SVG
- **Form Handling**: Native fetch + FormData
- **Notifications**: Telegram Bot API
- **DNS/CDN**: Cloudflare (proxied)

### Architecture
- **Request Routing**: `/api/*` → Worker (`src/index.js`); `/*` → Static assets from `public/`
- **Contact Form Flow**: Client POSTs JSON → Worker validates (honeypot + required fields) → Sends to Telegram Bot API → Returns result
- **Security**: Secrets only in Cloudflare dashboard (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`), CSP headers, honeypot field, no client-side secrets

### Code Quality Assessment
- **Test Coverage**: 0% (no tests exist)
- **Linting**: Not configured (no ESLint, Prettier, stylelint)
- **CI/CD**: Basic (git push → Cloudflare auto-deploy only)
- **Documentation**: Good (README, CONTENT_EDITING.md, TELEGRAM_SETUP.md, AI_DLC_INCEPTION.md, CHANGES.md)
- **Technical Debt**: 13 audit findings identified (image extension mismatches, missing cache headers, form validation inconsistency, JSON-LD placeholders, CSP unsafe-inline, etc.)

### Critical Issues for This Work
Based on the task requirements, the following existing code areas need changes:
1. **CSS Custom Properties** — Already using comprehensive design system; need to add light/dark theme variables
2. **Accordion Component** — In `index.html` and `main.js`; country flag emojis not rendering on desktop
3. **Hero Image** — Currently `hero-consultation.svg`; need to generate 3 variants
4. **Logo** — Currently `logo-white.svg`; need to redraw per brand colors from `inputs/logo/`
5. **Experts Block** — Need to add "10+ years experience" text
6. **Telegram Icon** — Currently using stomach SVG; replace with proper Telegram icon
7. **Our Team Block** — Need to remove entirely
8. **Workshop Page** — New page needed per TZ at `task/Review/2026_12_13/uk-visa-workshop-tz.md`
9. **Privacy Page** — Fix Russian text ("базы даних" → "бази даних"), add confidentiality clause

## Generated CodeKB Files
All findings documented in `aidlc/spaces/default/codekb/terrakot_in_ua/`:
- `business-overview.md` — Product, audience, services, pricing, team, channels
- `architecture.md` — System overview, request routing, worker details, static assets, security, deployment
- `code-structure.md` — File tree, module breakdown, entry points
- `api-documentation.md` — Complete API spec for `/api/contact`
- `component-inventory.md` — UI components, pages, reusable modules
- `technology-stack.md` — Detailed stack table with versions
- `dependencies.md` — Runtime, dev, and implicit dependencies
- `code-quality-assessment.md` — Test coverage, linting, CI/CD, technical debt (13 items), maintainability scorecard
- `reverse-engineering-timestamp.md` — Scan timestamp

## Next Steps for This Intent
Proceed to **Requirements Analysis** stage to formalize the 9 task items into testable requirements with acceptance criteria.