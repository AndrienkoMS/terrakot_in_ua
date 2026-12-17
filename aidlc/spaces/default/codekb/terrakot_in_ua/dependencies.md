# Dependencies

## External Dependencies (npm)

### Dev Dependencies (package.json)
| Package | Version | Purpose | License |
|---------|---------|---------|---------|
| `wrangler` | ^4 | Cloudflare Workers CLI (deploy, dev, secrets, tail) | MIT |
| `jsdom` | ^24.0.0 | DOM implementation for Node.js tests | MIT |

**Total production dependencies: 0** — No runtime npm packages in production.

---

## External Services / APIs

| Service | Purpose | Authentication | Cost |
|---------|---------|----------------|------|
| **Cloudflare Workers/Pages** | Hosting, edge compute, static assets | Account login | Free tier |
| **Cloudflare DNS** | Custom domain `terrakot.in.ua` | Account login | Free |
| **Telegram Bot API** | Form submission notifications | Bot token (secret) | Free |
| **Cloudflare Web Analytics** | Optional page analytics | Token (placeholder) | Free |
| **FontAwesome (CDN)** | Social icons (Telegram, LinkedIn) | None (public CDN) | Free |
| **cdnjs.cloudflare.com** | FontAwesome CSS delivery | None | Free |

---

## Internal Cross-Package Dependencies

This is a **single-package monorepo** — no internal packages. All code lives in one repository.

### File-Level Dependencies

```
wrangler.jsonc
  ├── main: "./src/index.js"
  └── assets.directory: "./public"

src/index.js
  ├── env.TELEGRAM_BOT_TOKEN (secret)
  ├── env.TELEGRAM_CHAT_ID (secret)
  └── env.ASSETS (binding from wrangler.jsonc)

public/*.html
  ├── <link rel="stylesheet" href="/css/style.css">
  ├── <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  ├── <script defer src="/js/main.js">
  └── (workshop only) <script defer src="/js/uk-workshop.js">

public/js/main.js
  ├── DOM: #theme-toggle, .header__menu-btn, .mobile-menu, .accordion__trigger
  ├── DOM: #contact-form, #form-status, #submit-btn
  ├── localStorage: 'theme'
  ├── fetch: '/api/contact' (POST)
  └── window.cloudflareAnalytics (optional)

public/js/uk-workshop.js
  ├── DOM: #theme-toggle (duplicate logic)
  ├── DOM: #workshop-form, #workshop-form-status, #workshop-submit-btn
  ├── DOM: #workshop-name, #workshop-phone, #workshop-telegram, #workshop-consent, #workshop-website
  ├── localStorage: 'theme' (duplicate logic)
  ├── fetch: '/api/contact' (POST, formType: "workshop")
  └── window.WORKSHOP_CONFIG (debug export)

public/css/style.css
  ├── :root design tokens (colors, spacing, typography, shadows)
  ├── [data-theme="dark"] overrides
  ├── @media (prefers-color-scheme: dark) fallback
  └── All component styles (header, hero, services, accordion, forms, footer, etc.)
```

---

## Runtime Dependencies (Browser)

| API | Used By | Polyfill Needed |
|-----|---------|-----------------|
| `fetch` | `main.js`, `uk-workshop.js`, `src/index.js` | No (modern browsers + Workers) |
| `localStorage` | `main.js`, `uk-workshop.js` | No |
| `IntersectionObserver` | `main.js` (lazy loading) | No (IE not supported) |
| `matchMedia` | `main.js`, `uk-workshop.js` (theme) | No |
| `CSS Custom Properties` | `style.css` | No |
| `CSS Grid / Flexbox` | `style.css` | No |
| `requestAnimationFrame` | `main.js` (scroll handler) | No |
| `FormData` | `main.js`, `uk-workshop.js` | No |
| `URL / URLSearchParams` | `src/index.js` | No |

---

## Asset Dependencies

### Images Referenced in HTML/CSS
| Asset | Referenced By | Format |
|-------|---------------|--------|
| `/images/logo.svg` | All pages (header/footer logo) | SVG |
| `/images/hero-variant-1.svg` | `index.html` (hero image) | SVG |
| `/images/telegram-icon.svg` | Footer/contact social links (5 pages) | SVG |
| `/images/icon-192.svg` | `manifest.json` (PWA) | SVG |
| `/images/icon-512.svg` | `manifest.json` (PWA) | SVG |
| `/images/og-home.png` | `index.html` (og:image) | PNG |
| `/images/og-workshop.png` | `uk-visa-workshop.html` (og:image) | PNG |
| `images/terrakot_white_80x80.jpg` | Legal pages (favicon/apple-touch-icon) | JPG |
| `images/iryna-anna.svg` | `index.html` (about image) | SVG (+ AVIF/WebP/JPG sources) |

### Fonts
| Font | Source | Fallback |
|------|--------|----------|
| System UI stack | OS-native | `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` |
| Monospace | OS-native | `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace` |

---

## Development-Only Dependencies

| Tool | Purpose | Installation |
|------|---------|--------------|
| `node` | Test runner (`node --test`) | System |
| `npm` | Package manager | System |
| `wrangler` | Local dev (`wrangler dev`), deploy | `npm install` |
| `jsdom` | Test DOM simulation | `npm install` |
| `PowerShell` | Deploy script (`deploy.ps1`) | Windows built-in |

---

## Dependency Graph

```
┌─────────────────────────────────────────────────────────────────┐
│                        Production Runtime                        │
├─────────────────────────────────────────────────────────────────┤
│  Cloudflare Workers (V8 Isolates)                               │
│  ├── src/index.js (Worker)                                      │
│  │   ├── Telegram Bot API (HTTPS)                               │
│  │   └── env.ASSETS → public/* (static binding)                 │
│  │                                                               │
│  └── public/ (Static Assets)                                    │
│      ├── *.html                                                 │
│      │   ├── /css/style.css                                     │
│      │   ├── https://cdnjs.cloudflare.com/.../font-awesome.css  │
│      │   ├── /js/main.js                                        │
│      │   │   ├── localStorage                                   │
│      │   │   ├── fetch → /api/contact                           │
│      │   │   └── Browser APIs (IntersectionObserver, etc.)      │
│      │   └── /js/uk-workshop.js (workshop page only)            │
│      │       ├── localStorage                                   │
│      │       └── fetch → /api/contact                           │
│      ├── /images/*                                              │
│      └── /manifest.json                                         │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        Development Time                          │
├─────────────────────────────────────────────────────────────────┤
│  npm                                                            │
│  ├── wrangler^4  ──→  Cloudflare API (deploy, dev, secrets)     │
│  └── jsdom^24    ──→  Node.js test runner (node --test)         │
│                                                                  │
│  test/*.test.js                                                 │
│  ├── test-helpers.js (JSDOM, assertions, file utils)            │
│  └── Node.js built-in: test, assert, fs, path                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Vulnerability / Maintenance Notes

- **Zero production npm dependencies** → No supply chain risk for runtime
- **wrangler ^4** — Auto-updates on `npm install`; pin to specific version for reproducible deploys if needed
- **jsdom ^24** — Dev dependency only; test environment only
- **FontAwesome 6.5.1** — Pinned via integrity hash in HTML; CDN hosted
- **Telegram Bot API** — Stable, versioned via URL path; no SDK dependency
- **Cloudflare Workers runtime** — Managed by Cloudflare; compatibility_date pins behavior

---

## License Compliance

| Dependency | License | Compliant |
|------------|---------|-----------|
| wrangler | MIT | Yes |
| jsdom | MIT | Yes |
| FontAwesome 6.5.1 | Free (CC BY 4.0 / SIL OFL 1.1) | Yes (CDN, no modification) |
| Telegram Bot API | Proprietary (free tier) | Yes (standard usage) |
| Cloudflare Workers | Proprietary (free tier) | Yes (standard usage) |

**No copyleft licenses in dependency chain.**