# Code Structure — terrakot_in_ua

## Directory Tree
```
terrakot_in_ua/
├── wrangler.jsonc              # Cloudflare Worker config
├── package.json                # npm config (name, scripts, devDependencies)
├── .gitignore
├── .dev.vars.example           # Template for local secrets
├── .dev.vars                   # Local secrets (gitignored)
├── README.md                   # Setup/deploy docs
├── AI_DLC_INCEPTION.md         # Business context from Telegram export
├── CONTENT_EDITING.md          # Content editing guide
├── TELEGRAM_SETUP.md           # Telegram bot/chat setup guide
├── CHANGES.md                  # Changelog
├── src/
│   └── index.js                # Worker entry point
├── public/
│   ├── index.html              # Main page (anchors: #services, #about, #countries, #contact)
│   ├── privacy.html            # Privacy policy
│   ├── terms.html              # Terms of service
│   ├── 404.html                # Custom 404
│   ├── css/
│   │   └── style.css           # Design system + all styles
│   ├── js/
│   │   └── main.js             # All client-side JS
│   ├── images/
│   │   ├── logo-white.svg
│   │   ├── hero-consultation.svg
│   │   ├── iryna.svg
│   │   ├── anna.svg
│   │   ├── iryna-anna.svg
│   │   ├── og-home.svg
│   │   ├── icon-192.svg
│   │   ├── icon-512.svg
│   │   └── apple-touch-icon.svg
│   ├── manifest.json           # PWA manifest
│   ├── robots.txt
│   ├── sitemap.xml
│   └── _headers                # Security headers
└── inputs/                     # Source assets (not deployed)
    ├── logo/
    └── messages.html           # Telegram channel export
```

## Key Files

### `wrangler.jsonc`
```jsonc
{
  "name": "terrakot-in-ua",                    // MUST match Cloudflare dashboard
  "main": "src/index.js",
  "compatibility_date": "2024-12-01",
  "assets": { "directory": "public" },
  "routes": [
    { "pattern": "terrakot.in.ua/api/*", "zone_name": "terrakot.in.ua" },
    { "pattern": "terrakot.in.ua/*", "zone_name": "terrakot.in.ua" }
  ]
}
```

### `src/index.js` — Worker
- **Exports**: `default { async fetch(request, env) }`
- **Routes**: `/api/contact` → `handleContact()`, else `env.ASSETS.fetch(request)`
- **Secrets**: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (from env)
- **Validation**: honeypot (`website`), required (`name`, `message`), optional (`contact`)

### `public/index.html` — Main Page Structure
```html
<!DOCTYPE html>
<html lang="uk">
<head>...</head>
<body>
  <header class="header">          <!-- Sticky, logo, nav, CTA, mobile menu btn -->
  <div class="mobile-menu">        <!-- Slide-in panel -->
  <main id="main">
    <section class="hero">         <!-- H1, stats, CTA, hero image -->
    <section id="services">        <!-- 4 service cards -->
    <section id="about">           <!-- Team, credentials -->
    <section id="countries">       <!-- 5 accordion items (UK, USA, Canada, SG, EU) -->
    <section id="contact">         <!-- Contact info + form -->
  </main>
  <footer class="footer">          <!-- Links, contact, legal -->
  <script src="/js/main.js" defer></script>
</body>
```

### `public/css/style.css` — Design System
- **CSS Custom Properties**: Colors, spacing, typography, shadows, transitions, z-index
- **Dark Mode**: `@media (prefers-color-scheme: dark)` overrides
- **Mobile-First**: Breakpoints at 768px, 1024px
- **Components**: Buttons, forms, cards, accordion, header, hero, sections, footer
- **Utilities**: `.sr-only`, `.container`, focus-visible styles

### `public/js/main.js` — Client Logic
```javascript
// Modules (IIFE):
1. Mobile Menu          // Toggle, close on link/escape/backdrop
2. Accordion (FAQ)      // Single-open, maxHeight animation
3. Smooth Scroll        // Anchor links, header offset
4. Active Nav on Scroll // IntersectionObserver-ish scroll listener
5. Contact Form         // Validation (name, contact phone/email, message), honeypot, fetch to /api/contact, toast status
6. Lazy Images          // IntersectionObserver for data-src
7. Preload Hero Image   // On desktop (>=768px)
```

### `public/images/` — All SVG (vector)
| File | Used In | Purpose |
|------|---------|---------|
| `logo-white.svg` | Header, Footer | Brand logo |
| `hero-consultation.svg` | Hero section | Hero illustration |
| `iryna.svg` | Team card | Iryna photo |
| `anna.svg` | Team card | Anna photo |
| `iryna-anna.svg` | About section | Team together |
| `og-home.svg` | `<meta property="og:image">`, `<meta name="twitter:image">` | Social preview |
| `icon-192.svg` | PWA manifest | 192x192 icon |
| `icon-512.svg` | PWA manifest | 512x512 icon |
| `apple-touch-icon.svg` | `<link rel="apple-touch-icon">` | iOS home screen |

### `public/manifest.json` — PWA
```json
{
  "name": "TerraKot — Візи, подорожі, перетин кордону",
  "short_name": "TerraKot",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#0d9488",
  "icons": [
    { "src": "/images/icon-192.png", "sizes": "192x192", "purpose": "any maskable" },
    { "src": "/images/icon-512.png", "sizes": "512x512", "purpose": "any maskable" }
  ]
}
```

### `public/_headers` — Security Headers
```
# Applied by Cloudflare Pages
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.telegram.org; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://api.telegram.org;
```

### `public/robots.txt`
```
User-agent: *
Allow: /
Sitemap: https://terrakot.in.ua/sitemap.xml
# Disallow: /api/
# Disallow: /_headers
# Disallow: /_redirects
```

### `public/sitemap.xml`
```xml
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://terrakot.in.ua/</loc><priority>1.0</priority><changefreq>weekly</changefreq><lastmod>2024-12-06</lastmod></url>
  <url><loc>https://terrakot.in.ua/privacy.html</loc><priority>0.3</priority><changefreq>yearly</changefreq><lastmod>2024-12-06</lastmod></url>
  <url><loc>https://terrakot.in.ua/terms.html</loc><priority>0.3</priority><changefreq>yearly</changefreq><lastmod>2024-12-06</lastmod></url>
</urlset>
```

## Entry Points
| Type | File | Description |
|------|------|-------------|
| Worker | `src/index.js` | Cloudflare Worker entry |
| Main Page | `public/index.html` | SPA-style landing page |
| Privacy | `public/privacy.html` | Legal page |
| Terms | `public/terms.html` | Legal page |
| 404 | `public/404.html` | Error page |
| Styles | `public/css/style.css` | All styles |
| Scripts | `public/js/main.js` | All client JS |

## Build/Deploy
- **No build step** — vanilla JS/CSS/HTML
- **Deploy**: `git push` → Cloudflare auto-deploys Worker + Pages
- **Dev**: `npx wrangler dev` (requires `.dev.vars` with secrets)