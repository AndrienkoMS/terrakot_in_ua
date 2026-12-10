# Dependencies — terrakot_in_ua

## External Dependencies (Production)

| Package | Version | Type | Purpose | License |
|---------|---------|------|---------|---------|
| *None* | — | — | No runtime dependencies — vanilla JS/CSS/HTML | — |

## External Dependencies (Development)

| Package | Version | Type | Purpose | License |
|---------|---------|------|---------|---------|
| `wrangler` | ^3.x | devDependency | Cloudflare CLI (dev, deploy, secrets, tail) | MIT |

## Cloudflare Platform Dependencies

| Service | Purpose | Configuration |
|---------|---------|---------------|
| **Cloudflare Workers** | Edge compute runtime (V8 isolates) | `compatibility_date: "2024-12-01"` |
| **Cloudflare Pages Assets** | Static asset serving via `env.ASSETS.fetch()` | `assets.directory: "public"` |
| **Cloudflare KV/R2/D1** | Available but not used | — |
| **Cloudflare DNS/CDN** | Domain `terrakot.in.ua`, SSL/TLS, proxy | Proxied, HSTS via dashboard |
| **Telegram Bot API** | Form submission notifications | `https://api.telegram.org/bot<TOKEN>/sendMessage` |

## Internal Cross-Module Dependencies

### Worker → Static Assets
```
src/index.js
  └─▶ env.ASSETS.fetch(request)  // Serves public/ for non-/api/* routes
```

### Client JS → Worker API
```
public/js/main.js (contact form module)
  └─▶ POST /api/contact (JSON)
        └─▶ src/index.js (handleContact)
              └─▶ Telegram Bot API
```

### HTML → Assets
```
public/index.html
  ├─▶ /css/style.css (stylesheet)
  ├─▶ /js/main.js (deferred module)
  ├─▶ /images/*.svg (hero, team, logo, OG)
  ├─▶ /manifest.json (PWA)
  ├─▶ /apple-touch-icon.svg (iOS)
  └─▶ Preconnect/DNS-prefetch: https://api.telegram.org
```

### CSS → Assets
```
public/css/style.css
  └─▶ References SVG via background-image / content (none — all inline or <img>)
```

### Shared Design Tokens
```
public/css/style.css (:root custom properties)
  ├─▶ Consumed by: All HTML components, all CSS components
  ├─▶ Dark mode overrides: @media (prefers-color-scheme: dark)
  └─▶ No JS access (tokens not exposed to client JS)
```

## Dependency Graph

```
┌─────────────────────┐
│   Cloudflare Edge   │
│  (Workers + Pages)  │
└──────────┬──────────┘
           │
    ┌──────┴──────┐
    ▼             ▼
┌─────────┐  ┌──────────────┐
│ Worker  │  │ Static Assets│
│ src/    │  │ public/      │
└────┬────┘  └──────┬───────┘
     │              │
     │    ┌─────────┴─────────┐
     │    ▼                   ▼
     │ ┌─────────┐       ┌──────────┐
     │ │ HTML    │       │ CSS      │
     │ │ index   │◀──────│ style    │
     │ │ +legal  │       │ tokens   │
     │ └────┬────┘       └──────────┘
     │      │
     │      │  ┌────────────┐
     │      └──│ JS (main)  │
     │         └─────┬──────┘
     │               │
     │         ┌─────┴─────┐
     │         ▼           ▼
     │    ┌────────┐  ┌──────────┐
     │    │ Form   │  │ UI/UX    │
     │    │ Submit │  │ Modules  │
     │    └────┬───┘  └──────────┘
     │         │
     ▼         ▼
┌─────────────────────┐
│  Telegram Bot API   │
└─────────────────────┘
```

## Version Constraints

| Constraint | Value | Source |
|------------|-------|--------|
| Node.js | ≥ 20 | `wrangler` requirement |
| npm | ≥ 10 | Node.js 20+ |
| Wrangler | ^3.x | `package.json` devDependency |
| Cloudflare Compatibility | 2024-12-01 | `wrangler.jsonc` |
| ES Modules | Supported | Worker + Client (deferred) |

## Vulnerability Status

| Scan | Status | Last Run |
|------|--------|----------|
| `npm audit` | No production deps — N/A | — |
| GitHub Dependabot | Not configured | — |
| Snyk | Not configured | — |

## Missing / Recommended

| Dependency | Reason | Priority |
|------------|--------|----------|
| `@cloudflare/workers-types` | TypeScript types for Worker env (if migrating to TS) | Low |
| `wrangler --minify` flag | Production minification (no separate dep) | Medium |
| CSP nonce generator | Replace `'unsafe-inline'` | Medium |
| Rate limiter (KV-based) | Protect `/api/contact` | Medium |
| Analytics (Cloudflare Web Analytics / Plausible) | Visitor insights | Low |
| Error tracking (Sentry / custom) | Production error visibility | Low |