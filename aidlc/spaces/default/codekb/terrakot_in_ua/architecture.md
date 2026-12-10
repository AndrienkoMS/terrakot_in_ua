# Architecture — terrakot_in_ua

## System Overview
Static business website + contact form API hosted on **Cloudflare Workers/Pages** with zero-cost hosting.

## High-Level Architecture
```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Browser       │────▶│  Cloudflare      │────▶│  Telegram Bot   │
│   (Client)      │     │  Worker          │     │  API (Group)    │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                              │
                              ▼
                       ┌──────────────────┐
                       │  Static Assets   │
                       │  (KV/R2)         │
                       └──────────────────┘
```

## Request Routing (wrangler.jsonc)
| Path | Handler |
|------|---------|
| `/api/*` | Worker code (`src/index.js`) |
| `/*` | Static assets from `public/` via `env.ASSETS.fetch()` |

## Worker (`src/index.js`)
- **POST /api/contact** — Validates form (honeypot + required fields), sends to Telegram via Bot API
- **All other paths** — Falls back to `env.ASSETS.fetch(request)` (static files)

### Contact Form Flow
1. Client submits JSON to `/api/contact`
2. Worker validates:
   - Honeypot field (`website`) must be empty
   - Required: `name`, `message`
   - Optional: `contact` (phone/email)
3. If honeypot filled → pretend success (`ok: true`), drop silently
4. If validation fails → `400` with error
5. If secrets missing → `500`
6. Send to Telegram Bot API → return result

## Static Assets (`public/`)
- `index.html` — Main landing page (SPA-style with anchor navigation)
- `privacy.html` — Privacy policy
- `terms.html` — Terms of service
- `404.html` — Custom 404 page
- `css/style.css` — Design system + all styles
- `js/main.js` — Mobile menu, accordion, smooth scroll, contact form, lazy loading
- `images/` — SVG assets (logo, hero, team, icons, OG image)
- `manifest.json` — PWA manifest
- `robots.txt` — Crawler rules
- `sitemap.xml` — 3 URLs (home, privacy, terms)
- `_headers` — Security headers (CSP, etc.)

## Technology Stack
| Layer | Technology |
|-------|------------|
| Hosting | Cloudflare Workers/Pages |
| Runtime | Cloudflare Workers (V8 isolates) |
| Static Assets | Cloudflare Pages Assets API |
| Language | JavaScript (ES modules) |
| Styling | Vanilla CSS (custom properties, mobile-first) |
| Icons | Inline SVG |
| Form Handling | Native fetch + FormData |
| Notifications | Telegram Bot API |
| DNS/CDN | Cloudflare (proxied) |

## Security
- **Secrets**: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — only in Cloudflare dashboard / `wrangler secret put`
- **CSP**: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://api.telegram.org; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://api.telegram.org;`
- **Headers**: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **Honeypot**: Hidden `website` field — bots fill it, humans don't
- **No client-side secrets** — Bot token never in frontend

## Deployment
- **Trigger**: `git push` to `main`
- **Build**: Cloudflare auto-detects Workers/Pages, runs `npm install` (if package.json), deploys
- **Domain**: `terrakot.in.ua` attached to Worker `terrakot-in-ua`
- **Time**: ~1-2 minutes

## Local Development
```bash
cd terrakot_in_ua
cp .dev.vars.example .dev.vars  # Fill in secrets
npx wrangler dev
# Site at http://localhost:8787
```

## Observability
- **Lighthouse CI** configured (target ≥ 90 all categories)
- **Rich Results Test** for JSON-LD
- **Cloudflare Web Analytics** (planned/optional)
- No custom logging/metrics yet