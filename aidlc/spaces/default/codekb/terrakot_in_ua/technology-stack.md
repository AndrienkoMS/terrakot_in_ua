# Technology Stack — terrakot_in_ua

## Runtime & Hosting
| Layer | Technology | Version | Notes |
|-------|------------|---------|-------|
| **Platform** | Cloudflare Workers/Pages | — | V8 isolates, edge deployment |
| **Worker Runtime** | Cloudflare Workers | — | ES modules, `fetch` API, KV/R2/D1 available |
| **Static Assets** | Cloudflare Pages Assets | — | Served via `env.ASSETS.fetch()` |

## Languages
| Language | Version | Usage |
|----------|---------|-------|
| **JavaScript** | ES2022+ (ES modules) | Worker (`src/index.js`), Client (`public/js/main.js`) |
| **HTML** | HTML5 | All pages (`public/*.html`) |
| **CSS** | CSS3 (Custom Properties) | Design system (`public/css/style.css`) |

## Frontend (Client-Side)
| Category | Technology | Details |
|----------|------------|---------|
| **Styling** | Vanilla CSS | Custom properties, mobile-first, dark mode, no framework |
| **Icons** | Inline SVG | All icons embedded in HTML/CSS |
| **Fonts** | System UI stack | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` |
| **JS Modules** | IIFE + ES modules | Single file `main.js`, `'use strict'` |
| **API Calls** | `fetch` API | JSON to `/api/contact` |
| **Validation** | Custom JS | Client-side + server-side |
| **Animations** | CSS transitions | `maxHeight` for accordion, transform for buttons |
| **Lazy Loading** | `IntersectionObserver` | Images with `data-src` |
| **Smooth Scroll** | Native `scrollTo()` | Anchor links with header offset |

## Backend (Worker)
| Category | Technology | Details |
|----------|------------|---------|
| **Runtime** | Cloudflare Workers | V8 isolates, zero cold start |
| **Routing** | Manual URL parsing | `new URL(request.url)` |
| **JSON Parsing** | `request.json()` | Built-in |
| **Telegram API** | `fetch` to `api.telegram.org` | Bot API `sendMessage` |
| **Secrets** | Cloudflare Secrets | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` |
| **Validation** | Custom JS | Honeypot, required fields, length limits |

## Infrastructure & DevOps
| Category | Technology | Details |
|----------|------------|---------|
| **DNS/CDN** | Cloudflare | Proxied, SSL/TLS automatic |
| **Domain** | `terrakot.in.ua` | Attached to Worker `terrakot-in-ua` |
| **Deployment** | Git push → Cloudflare | Auto-build, ~1-2 min |
| **Local Dev** | `wrangler dev` | Requires `.dev.vars` |
| **Config** | `wrangler.jsonc` | JSON with comments |
| **Package Manager** | npm | `wrangler` as devDependency |

## Security
| Control | Implementation |
|---------|----------------|
| **CSP** | Via `_headers` + Worker response headers |
| **Security Headers** | `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` |
| **Secrets Management** | Cloudflare Dashboard / `wrangler secret put` (never in code/git) |
| **Honeypot** | Hidden `website` field in form |
| **Input Validation** | Client + Server (length limits, format checks) |
| **HTTPS** | Enforced by Cloudflare (HSTS via dashboard) |

## Observability & Analytics
| Tool | Status |
|------|--------|
| **Lighthouse CI** | Configured (target ≥ 90) |
| **Rich Results Test** | For JSON-LD validation |
| **Cloudflare Web Analytics** | Available, not yet enabled |
| **Custom Metrics** | None |
| **Error Tracking** | None (console.log in Worker) |

## PWA
| Feature | Implementation |
|---------|----------------|
| **Manifest** | `public/manifest.json` |
| **Service Worker** | Not implemented |
| **Offline Support** | Not implemented |
| **Install Prompt** | Native (manifest only) |
| **Icons** | SVG files (manifest references `.png` — mismatch) |

## Development Tools
| Tool | Purpose |
|------|---------|
| **wrangler** | Cloudflare CLI (dev, deploy, secrets, tail) |
| **Node.js** | Runtime for wrangler (v20+) |
| **npm** | Package manager |
| **Git** | Version control, deploy trigger |
| **VS Code** | IDE (`.idea/` present) |

## Dependencies
| Package | Type | Version | Purpose |
|---------|------|---------|---------|
| `wrangler` | devDependency | ^3.x | Cloudflare CLI |

## Browser Support
| Browser | Minimum Version |
|---------|-----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Mobile Safari | 14+ |
| Chrome Android | 90+ |

**Features Used:**
- CSS Custom Properties
- `IntersectionObserver`
- `fetch` API
- `scrollTo({behavior: 'smooth'})`
- `requestAnimationFrame`
- ES Modules (Worker only)
- `FormData` API

## Performance Budget (Target)
| Metric | Target |
|--------|--------|
| **LCP** | < 2.5s |
| **FID/INP** | < 100ms |
| **CLS** | < 0.1 |
| **Total JS** | < 50 KB (gzipped) |
| **Total CSS** | < 20 KB (gzipped) |
| **Images** | SVG (vector), hero < 100 KB |

## Known Gaps
| Area | Gap |
|------|-----|
| **Build Step** | None (vanilla) — consider minification for production |
| **Service Worker** | Not implemented — no offline support |
| **Image Optimization** | All SVG — hero/team should be WebP/AVIF with `srcset` |
| **Cache Headers** | `max-age=0` — needs long-term caching for static assets |
| **CSP** | `'unsafe-inline'` — should use nonces/hashes |
| **Rate Limiting** | Not implemented |
| **Analytics** | Not configured |
| **Error Tracking** | Not configured |