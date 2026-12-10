# Reverse Engineering Timestamp

## Run Record

- **Date**: 2026-12-07
- **Intent**: 261207-audit-fixes (express scope)
- **Commit**: e0151ff (latest on main)
- **Scanner**: aidlc-developer-agent (pipeline, developer-only)
- **Depth**: Minimal
- **Scan Type**: Full rescan (NO_STORE — first scan for this repo)

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: 261207-audit-fixes
fingerprint: unknown
analyzed:
  paths:
    - wrangler.jsonc
    - package.json
    - src/index.js
    - public/index.html
    - public/privacy.html
    - public/terms.html
    - public/404.html
    - public/css/style.css
    - public/js/main.js
    - public/images/logo-white.svg
    - public/images/hero-consultation.svg
    - public/images/iryna.svg
    - public/images/anna.svg
    - public/images/iryna-anna.svg
    - public/images/og-home.svg
    - public/images/icon-192.svg
    - public/images/icon-512.svg
    - public/images/apple-touch-icon.svg
    - public/manifest.json
    - public/_headers
    - public/robots.txt
    - public/sitemap.xml
    - .dev.vars.example
    - .gitignore
  components:
    - Worker: contact form handler (POST /api/contact)
    - Worker: static asset fallback (env.ASSETS.fetch)
    - Static: main landing page (SPA with anchors)
    - Static: privacy policy page
    - Static: terms of service page
    - Static: 404 error page
    - CSS: design system (tokens, components, utilities, dark mode)
    - JS: mobile menu module
    - JS: accordion (FAQ) module
    - JS: smooth scroll module
    - JS: active nav on scroll module
    - JS: contact form module (validation, honeypot, fetch, toast)
    - JS: lazy images module (IntersectionObserver)
    - JS: hero image preload module
    - PWA: manifest (standalone, icons, theme)
    - SEO: meta tags, OG, Twitter, JSON-LD LocalBusiness
    - Security: CSP, security headers, honeypot
shallow:
  paths:
    - README.md
    - CONTENT_EDITING.md
    - TELEGRAM_SETUP.md
    - AI_DLC_INCEPTION.md
    - CHANGES.md
    - inputs/logo/
    - inputs/messages.html
```