# Architecture — TerraKot

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Cloudflare Edge Network                     │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────┐    ┌─────────────────────────────────┐ │
│  │   Static Assets     │    │        Worker (terrakot-in-ua)   │ │
│  │   (public/ folder)  │    │        src/index.js              │ │
│  │                     │    │                                 │ │
│  │ • index.html        │    │ • POST /api/contact             │ │
│  │ • privacy.html      │    │   - Validation (honeypot +      │ │
│  │ • terms.html        │    │     required fields)            │ │
│  │ • 404.html          │    │   - Rate limiting (5 req/min)   │ │
│  │ • thank-you.html    │    │   - Telegram Bot API integration│ │
│  │ • css/style.css     │    │                                 │ │
│  │ • js/main.js        │    │ • Fallback: env.ASSETS.fetch()  │ │
│  │ • images/*          │    │                                 │ │
│  │ • sitemap.xml       │    │                                 │ │
│  │ • robots.txt        │    │                                 │ │
│  │ • manifest.json     │    │                                 │ │
│  │ • _headers          │    │                                 │ │
│  └─────────────────────┘    └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   Telegram Bot API    │
                    │   (https://api.telegram│
                    │    .org/bot<TOKEN>/    │
                    │    sendMessage)        │
                    └───────────────────────┘
```

## Request Routing (wrangler.jsonc)

```jsonc
"assets": {
  "directory": "./public",
  "binding": "ASSETS",
  "run_worker_first": ["/api/*"]
}
```

| Path Pattern | Handler | Description |
|-------------|---------|-------------|
| `/api/*` | Worker (`src/index.js`) | API endpoints — only `/api/contact` implemented |
| Everything else | Static Assets (`env.ASSETS.fetch()`) | Files from `public/` directory |

## Worker Architecture (src/index.js)

### Entry Point
```javascript
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request); // Static fallback
  }
}
```

### Core Components

#### 1. Rate Limiting (In-Memory, Per-Isolate)
```javascript
const rateLimitStore = new Map();
// 5 requests per minute per IP (CF-Connecting-IP header)
// Returns 429 with Retry-After header when exceeded
```

#### 2. Contact Validation (`validateContact`)
- **Email:** RFC-compliant regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- **Phone (Ukrainian formats):**
  - `+380XXXXXXXXX`
  - `380XXXXXXXXX`
  - `0XXXXXXXXX`
- Strips spaces, dashes, parentheses before validation

#### 3. Form Handler (`handleContact`)
**Input validation:**
- `name`: required, 2-100 chars, trimmed
- `contact`: required, validated via `validateContact()`, max 200 chars
- `message`: optional, max 2000 chars
- `website` (honeypot): if filled → silent success (bot detection)

**Error responses:**
- 400: Validation errors (field-specific messages in Ukrainian)
- 405: Method Not Allowed (non-POST)
- 429: Rate limited (with `Retry-After`, `X-RateLimit-*` headers)
- 500: Missing secrets (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`)
- 502: Telegram API failure

**Success response:** 200 JSON `{ ok: true }` with rate limit headers

#### 4. Telegram Integration
```javascript
const text = `📩 Нове повідомлення з terrakot.in.ua\n\n👤 Ім'я: ${name}\n📞 Контакт: ${contact}\n\n💬 ${message}`;

await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    chat_id: env.TELEGRAM_CHAT_ID,
    text,
    disable_web_page_preview: true
  })
});
```

## Static Asset Pipeline

### Asset Directory Structure
```
public/
├── index.html           # Main SPA-style page with sections
├── privacy.html         # Legal page
├── terms.html           # Legal page
├── 404.html             # Custom 404
├── thank-you.html       # Form success redirect target
├── _headers             # Security headers + caching rules
├── sitemap.xml          # SEO sitemap
├── robots.txt           # Crawler instructions
├── manifest.json        # PWA manifest
├── css/
│   └── style.css        # Complete design system
├── js/
│   └── main.js          # Client-side logic
└── images/              # Logos, hero, team photos, OG images
    ├── *.svg            # Vector icons/logos
    ├── *.webp           # Modern format
    ├── *.avif           # Next-gen format
    └── *.jpg            # Fallback
```

### Caching Strategy (_headers)
| Path Pattern | Cache-Control |
|-------------|---------------|
| `/css/*`, `/js/*`, `/images/*`, `/fonts/*` | `public, max-age=31536000, immutable` (1 year) |
| `/manifest.json`, `/sitemap.xml`, `/robots.txt` | `public, max-age=86400` (1 day) |
| `*.html` | `public, max-age=0, must-revalidate` |
| `/api/*` | `no-store, no-cache, must-revalidate, proxy-revalidate` |

## Security Architecture

### Security Headers (_headers)
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'self'; 
  script-src 'self'; 
  style-src 'self'; 
  img-src 'self' data: https:; 
  font-src 'self' data:; 
  connect-src 'self' https://api.telegram.org https://api.cloudflare.com; 
  frame-ancestors 'none'; 
  base-uri 'self'; 
  form-action 'self' https://api.telegram.org;
```

### Secrets Management
- **Never in code:** `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
- **Local dev:** `.dev.vars` (gitignored, copied from `.dev.vars.example`)
- **Production:** Cloudflare Dashboard → Settings → Variables and Secrets → Secret
- **Worker access:** `env.TELEGRAM_BOT_TOKEN`, `env.TELEGRAM_CHAT_ID`

## Data Flow: Contact Form Submission

```
User Browser
    │
    ▼
POST /api/contact (JSON: name, contact, message, website)
    │
    ▼
Cloudflare Worker (src/index.js)
    │
    ├─► Rate limit check (CF-Connecting-IP)
    │
    ├─► JSON parse + validation
    │     ├─ Honeypot (website) filled? → 200 OK (silent drop)
    │     ├─ Name < 2 chars? → 400
    │     ├─ Contact invalid? → 400
    │     └─ Message > 2000 chars? → 400
    │
    ├─► Secrets check (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID)
    │
    └─► Telegram Bot API (sendMessage)
          │
          ├─► Success (200) → 200 { ok: true } + rate limit headers
          └─► Failure → 502 + error logged
    │
    ▼
Client receives response
    │
    ├─► Success → Redirect to /thank-you.html
    └─► Error → Inline error display (aria-live)
```

## Client-Side Architecture (public/js/main.js)

### Module Pattern (IIFE)
```javascript
(() => {
  'use strict';
  // All logic encapsulated
})();
```

### Features
1. **Mobile Menu** — Toggle with ARIA, keyboard (Esc), backdrop click
2. **Accordion (FAQ)** — Single-open, `will-change` optimization, scrollHeight animation
3. **Smooth Scroll** — Anchor links with header offset, cross-page support
4. **Active Nav on Scroll** — IntersectionObserver-style with RAF throttling
5. **Contact Form** —
   - Real-time validation (blur + input events)
   - Phone formatting (+380 normalization)
   - Loading state with spinner
   - Accessible error handling (aria-invalid, aria-describedby)
   - Analytics event tracking (Cloudflare Web Analytics)
   - Redirect to `/thank-you.html` on success
6. **Lazy Loading** — IntersectionObserver for `img[data-src]`
7. **Performance** — Hero image preload on desktop

## SEO & Metadata Architecture

### Structured Data (JSON-LD)
- **LocalBusiness** — Organization info, address, hours, social links, services
- **Service[] (@graph)** — Four services with pricing, areas served, offers

### Meta Tags (per page)
- Title, description, canonical
- Open Graph (og:title, og:description, og:image, og:url, og:type)
- Twitter Cards (summary_large_image)
- robots (index/follow or noindex)
- hreflang (uk) via sitemap.xml

### Technical SEO Files
- `sitemap.xml` — 7 URLs with changefreq/priority
- `robots.txt` — Allow all, sitemap reference
- `manifest.json` — PWA config (standalone, icons, theme color)

## Deployment Architecture

```
Git Push (main branch)
        │
        ▼
Cloudflare Workers Build
        │
        ├─► wrangler deploy (build command empty, deploy command: npx wrangler deploy)
        │
        ├─► Assets uploaded to Cloudflare KV (asset binding)
        │
        ├─► Worker code deployed to edge
        │
        └─► Custom domain: terrakot.in.ua (already attached)
```

### Build Configuration
- **No build step** — Pure static assets + vanilla JS Worker
- **wrangler.jsonc** — Single source of truth for config
- **Compatibility date:** 2024-12-01
- **Worker name:** `terrakot-in-ua` (IMMUTABLE — must match Cloudflare dashboard)

## Scalability & Limits

### Cloudflare Free Plan Limits
- 100,000 requests/day
- 10ms CPU time/request
- 1 GB KV storage
- Sufficient for expected <100 visits/day

### Rate Limiting
- 5 requests/minute/IP (in-memory per isolate)
- Not persistent across isolates — acceptable for spam protection
- Could be enhanced with Durable Objects for distributed rate limiting

### Static Assets
- Served from Cloudflare's global CDN
- Automatic compression (Brotli/Gzip)
- HTTP/2 + HTTP/3
- Immutable caching for versioned assets

## Failure Modes & Resilience

| Component | Failure Mode | Mitigation |
|-----------|-------------|------------|
| Telegram API | Timeout / 5xx | 502 returned, error logged, user sees friendly message |
| Missing secrets | Config error | 500 with "Form temporarily unavailable" |
| Rate limit exceeded | 429 | Retry-After header, client shows "try later" |
| Static asset missing | 404 | Custom 404.html page served |
| Worker error | 500/1101 | Cloudflare returns generic error page |
| DNS/Network | Unreachable | Cloudflare edge caching serves static assets |

## Future Architecture Considerations

1. **Analytics** — Cloudflare Web Analytics token placeholder in HTML (`YOUR_CF_ANALYTICS_TOKEN`)
2. **CMS** — Decap CMS evaluation for non-technical content editing (v2)
3. **Email fallback** — SendGrid/Resend integration alongside Telegram
4. **i18n** — English/Russian versions (currently Ukrainian only)
5. **Rate limiting** — Durable Objects for cross-isolate persistence
6. **Contact form** — Cloudflare Turnstile for additional bot protection