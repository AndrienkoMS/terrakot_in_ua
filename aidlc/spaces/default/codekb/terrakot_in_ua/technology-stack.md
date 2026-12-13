# Technology Stack — TerraKot

## Overview

TerraKot is a **zero-dependency, zero-build-step** static site + API worker deployed on Cloudflare Workers/Pages Free Plan. The stack prioritizes simplicity, performance, and zero operational cost.

---

## Core Technologies

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Runtime** | Cloudflare Workers | — | Edge compute for API (`/api/contact`) |
| **Hosting** | Cloudflare Pages | — | Static asset hosting (global CDN) |
| **Worker Language** | JavaScript (ES Modules) | ES2022+ | `src/index.js` — native modules, `async/await`, `fetch` |
| **Client Language** | Vanilla JavaScript | ES2022+ | `public/js/main.js` — IIFE module, no bundler |
| **Styling** | Vanilla CSS | CSS Custom Properties | `public/css/style.css` — design system, no preprocessor |
| **Markup** | HTML5 | — | Semantic, accessible, SEO-optimized |
| **Configuration** | JSONC (JSON with Comments) | — | `wrangler.jsonc` — Worker config |

---

## Cloudflare Platform Services

| Service | Plan | Usage |
|---------|------|-------|
| **Workers** | Free | 100k requests/day, 10ms CPU/request — API endpoint |
| **Pages** | Free | Unlimited static sites, global CDN — asset hosting |
| **KV (Asset Binding)** | Free | 1 GB — static asset storage via `env.ASSETS` |
| **Custom Domains** | Free | `terrakot.in.ua` attached to Worker |
| **Web Analytics** | Free | Privacy-first analytics (placeholder token in HTML) |
| **DNS** | Free | NS on Cloudflare, managed via dashboard |
| **SSL/TLS** | Free | Automatic, Universal SSL |

### Free Plan Limits (Sufficient for Expected Traffic)
- **Requests:** 100,000/day (expected: <100 visits/day → ~500 requests/day)
- **CPU Time:** 10ms/request (Worker does minimal work)
- **KV Storage:** 1 GB (assets ~5 MB total)
- **Bandwidth:** Unlimited on Free plan

---

## Deployment & DevOps

| Tool | Purpose |
|------|---------|
| **Wrangler CLI** | Local dev (`wrangler dev`), deploy (`wrangler deploy`), secrets management |
| **Git** | Source control (GitHub) |
| **GitHub Actions** | Not used — Cloudflare builds on push to `main` |
| **Cloudflare Dashboard** | Secrets management, deployments log, rollback, custom domain config |

### Deployment Pipeline
```
git push origin main
        │
        ▼
Cloudflare detects push → Builds (no build command) → Deploys Worker + Assets
        │
        ▼
Live at https://terrakot.in.ua (1-2 minutes)
```

### Build Configuration (wrangler.jsonc)
```jsonc
{
  "name": "terrakot-in-ua",                    // IMMUTABLE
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
- **Build command:** (empty — no build step)
- **Deploy command:** `npx wrangler deploy`

---

## Frontend Architecture

### No Framework / No Bundler
- **No React/Vue/Svelte** — Vanilla HTML/CSS/JS only
- **No Webpack/Vite/esbuild** — Files served as-authored
- **No TypeScript** — Plain JavaScript (JSDoc comments where helpful)
- **No package.json** — Zero npm dependencies

### CSS Approach
- **Design Tokens:** CSS Custom Properties (`:root`) for all colors, spacing, typography
- **Dark Mode:** `@media (prefers-color-scheme: dark)` overrides in same file
- **Responsive:** Mobile-first, fluid typography via `clamp()`, grid/flex layouts
- **Single File:** All styles in `public/css/style.css` (~389 lines)
- **No CSS-in-JS, no utility frameworks (Tailwind), no preprocessors (Sass/Less)**

### JavaScript Approach
- **Module Pattern:** IIFE `( () => { 'use strict'; ... } )();`
- **ES2022+ Features:** `const/let`, arrow functions, `async/await`, `fetch`, `IntersectionObserver`, `requestAnimationFrame`, template literals, destructuring
- **No Transpilation** — Targets modern browsers (ES2022+)
- **Single File:** All client logic in `public/js/main.js` (~384 lines)
- **Progressive Enhancement:** CSS-only fallbacks (mobile menu `:focus-within`, accordion works without JS)

---

## API & Integrations

### Telegram Bot API
- **Endpoint:** `https://api.telegram.org/bot{TOKEN}/sendMessage`
- **Method:** `POST` JSON
- **Auth:** Bot token in URL path (secret)
- **Payload:** `chat_id`, `text`, `disable_web_page_preview`
- **Timeout:** Default fetch timeout (30s on Workers)

### Cloudflare Web Analytics
- **Script:** `https://static.cloudflareinsights.com/beacon.min.js`
- **Token:** Placeholder `YOUR_CF_ANALYTICS_TOKEN` (to be configured)
- **Events:** `form_submit` tracked on success (client + thank-you page)
- **Privacy:** No cookies, GDPR-compliant, no personal data

---

## Development Tools

| Tool | Version | Purpose |
|------|---------|---------|
| **Node.js** | 18+ (LTS) | Required for Wrangler CLI |
| **Wrangler** | Latest (`npx wrangler`) | Local dev server, deploy, secrets |
| **Git** | 2.x | Version control |
| **VS Code** | — | Recommended editor (no project-specific config) |

### Local Development
```bash
cd terrakot_in_ua
cp .dev.vars.example .dev.vars   # Fill secrets
npx wrangler dev                 # Starts on http://localhost:8787
```

### Secrets Management
| Environment | Method |
|-------------|--------|
| **Local** | `.dev.vars` (gitignored, copied from `.dev.vars.example`) |
| **Production** | Cloudflare Dashboard → Settings → Variables and Secrets → Secret |
| **CLI Alternative** | `npx wrangler secret put TELEGRAM_BOT_TOKEN` |

**Required Secrets:**
- `TELEGRAM_BOT_TOKEN` — From @BotFather
- `TELEGRAM_CHAT_ID` — Group ID (negative, e.g., `-1001234567890`)

---

## Performance Optimizations (Built-In)

| Optimization | Implementation |
|--------------|----------------|
| **Global CDN** | Cloudflare edge network (200+ locations) |
| **HTTP/2 + HTTP/3** | Automatic on Cloudflare |
| **Brotli/Gzip Compression** | Automatic for text assets |
| **Immutable Asset Caching** | 1-year `Cache-Control` for `/css/*`, `/js/*`, `/images/*` via `_headers` |
| **HTML Revalidation** | `max-age=0, must-revalidate` for `*.html` |
| **Resource Hints** | `preconnect` + `dns-prefetch` for `api.telegram.org` |
| **Hero Image Preload** | Desktop-only `<link rel="preload">` injected by JS |
| **Modern Image Formats** | `<picture>` with AVIF → WebP → SVG fallback |
| **Explicit Dimensions** | All images have `width`/`height` → no CLS |
| **Lazy Loading** | `IntersectionObserver` for `img[data-src]` (50px rootMargin) |
| **Inline Critical SVG** | Icons inlined in HTML (no requests) |
| **Minimal JS** | Single 12KB file, deferred, no runtime framework |
| **CSS-First Interactions** | Mobile menu `:focus-within`, accordion `max-height` transition |

---

## Security Measures

| Measure | Implementation |
|---------|----------------|
| **HTTPS Enforcement** | Cloudflare Universal SSL, HSTS via `_headers` |
| **CSP** | Strict: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.telegram.org https://api.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://api.telegram.org;` |
| **X-Frame-Options** | `DENY` |
| **X-Content-Type-Options** | `nosniff` |
| **Referrer-Policy** | `strict-origin-when-cross-origin` |
| **Permissions-Policy** | `camera=(), microphone=(), geolocation=()` |
| **X-XSS-Protection** | `1; mode=block` |
| **Rate Limiting** | 5 req/min/IP (in-memory, per isolate) |
| **Honeypot** | Hidden `website` field — bots fill, humans don't |
| **Input Validation** | Server + client, length limits, format validation |
| **Secrets Isolation** | Never in code, never in client, only in Worker env |
| **No Cookies/Trackers** | v1 has zero cookies, no third-party scripts (except CF Analytics beacon) |

---

## Accessibility (WCAG 2.1 AA Target)

| Feature | Implementation |
|---------|----------------|
| **Semantic HTML** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>` |
| **ARIA Labels** | All icon-only buttons, menu dialog, form status, accordion regions |
| **Focus Management** | Visible focus rings (`focus-visible`), skip links not needed (simple structure) |
| **Color Contrast** | Design tokens tested for 4.5:1 (text) / 3:1 (UI) in both light/dark |
| **Form Accessibility** | `aria-describedby` → hints/errors, `aria-invalid`, `aria-live` status, `autocomplete` |
| **Keyboard Navigation** | All interactive elements reachable, Escape closes menu, Tab order logical |
| **Screen Reader Support** | `.sr-only` utility, proper heading hierarchy (h1→h2→h3), `role="status"/"alert"` |
| **Reduced Motion** | Not explicitly implemented (transitions are subtle) |

---

## SEO Features

| Feature | Implementation |
|---------|----------------|
| **Meta Tags** | Title, description, canonical, viewport, theme-color, robots |
| **Open Graph** | `og:type`, `og:title`, `og:description`, `og:image`, `og:url` |
| **Twitter Cards** | `summary_large_image` with title, description, image |
| **JSON-LD** | `LocalBusiness` + `@graph` of 4 `Service` objects |
| **Sitemap** | `sitemap.xml` with 7 URLs, hreflang, changefreq, priority |
| **Robots** | `robots.txt` with sitemap reference |
| **Structured Data** | Rich Results Test compatible |
| **Performance** | Lighthouse ≥90 target (mobile-first, minimal JS/CSS) |
| **PWA** | `manifest.json` (standalone, icons, theme color) |

---

## Browser Support

| Browser | Minimum Version | Notes |
|---------|----------------|-------|
| Chrome | 90+ | ES2022, CSS Custom Properties, `clamp()`, `IntersectionObserver` |
| Firefox | 88+ | Same |
| Safari | 15+ | Same |
| Edge | 90+ | Same |
| **Mobile** | iOS 15+, Android 10+ | Touch-friendly, viewport meta |

**No polyfills** — Uses only widely-supported modern APIs. Graceful degradation: CSS-only menu/accordion work without JS.

---

## Future Technology Considerations

| Area | Current | Potential v2 |
|------|---------|--------------|
| **Content Editing** | Manual HTML / GitHub UI | Decap CMS (Git-based, no backend) |
| **Analytics** | Placeholder | Cloudflare Web Analytics (enabled) |
| **Forms** | Honeypot + rate limit | Add Cloudflare Turnstile |
| **i18n** | Ukrainian only | English/Russian versions |
| **Email Fallback** | Telegram only | SendGrid/Resend for email copy |
| **Rate Limiting** | Per-isolate Map | Durable Objects for distributed |
| **Image Optimization** | Manual multi-format | Cloudflare Images / automatic resizing |
| **Type Safety** | JSDoc comments | TypeScript + build step (if complexity grows) |

---

## Zero-Dependency Guarantee

```
$ ls node_modules 2>/dev/null || echo "No node_modules"
No node_modules

$ cat package.json 2>/dev/null || echo "No package.json"
No package.json

$ grep -r "import.*from" src/ public/js/ | grep -v "^\." | head -5
(no external imports)
```

**All code is self-contained.** No supply chain risk, no dependency updates, no `npm install` needed, no `node_modules` bloat.