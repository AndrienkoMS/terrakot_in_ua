# Technology Stack

## Core Runtime

| Technology | Version | Purpose |
|------------|---------|---------|
| **Cloudflare Workers** | 2024-12-01 compatibility | Edge compute platform |
| **Wrangler** | ^4 (devDependency) | CLI for Workers/Pages deploy |
| **Node.js** | Latest LTS (local dev) | Test runner, local development |

## Languages

| Language | Version/Standard | Usage |
|----------|------------------|-------|
| **JavaScript** | ES2022+ (ES Modules) | Worker, client scripts |
| **HTML** | HTML5 | All pages |
| **CSS** | CSS Custom Properties, CSS Grid/Flexbox | Design system |
| **SVG** | SVG 1.1 | Icons, illustrations, logos |

## Frontend (Client-Side)

| Technology | Version | Purpose |
|------------|---------|---------|
| **Vanilla JavaScript** | ES Modules (`type="module"` via `defer`) | Theme toggle, mobile menu, accordion, form validation, form submission, lazy loading, smooth scroll |
| **FontAwesome** | 6.5.1 (CDN) | Social icons (Telegram, LinkedIn) in footer/contact |
| **Cloudflare Web Analytics** | Beacon script | Optional analytics (token placeholder) |

**No frameworks**: No React, Vue, Svelte, etc. Zero build step for frontend.

## Backend (Worker)

| Technology | Version | Purpose |
|------------|---------|---------|
| **Cloudflare Workers** | 2024-12-01 | Serverless compute at edge |
| **Fetch API** | Native | Telegram Bot API calls |
| **Web Crypto** | Native | Not used (no crypto needed) |

## Styling

| Technology | Approach |
|------------|----------|
| **CSS Custom Properties** | Design tokens (colors, spacing, typography, shadows) |
| **Mobile-first Responsive** | Breakpoints: 640px, 768px, 1024px |
| **Dark Mode** | `[data-theme="dark"]` + `@media (prefers-color-scheme: dark)` fallback |
| **BEM-ish Naming** | `.block__element--modifier` |
| **Smooth Transitions** | `transition: background-color 0.3s, color 0.3s` on theme change |

## Testing

| Tool | Version | Purpose |
|------|---------|---------|
| **Node.js Test Runner** | Built-in (`node --test`) | Unit/integration tests |
| **JSDOM** | ^24.0.0 | DOM simulation for HTML/CSS/JS tests |
| **Assert** | Built-in | Assertions |

**Test Files**: 10 test files in `test/` covering theme, accordion, hero variants, Telegram icon, workshop page, Russian audit, and others.

## Build & Deploy

| Step | Command | Notes |
|------|---------|-------|
| **Local Dev** | `npx wrangler dev` | Uses `.dev.vars` for secrets |
| **Deploy** | `npx wrangler deploy` | Or `git push` (Cloudflare auto-build) |
| **Build Script** | `echo 'No build step required'` | Static assets served directly |
| **Secrets** | `wrangler secret put <NAME>` | TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID |

## Hosting & Infrastructure

| Component | Provider | Cost |
|-----------|----------|------|
| **Static Hosting** | Cloudflare Pages | Free |
| **Worker Compute** | Cloudflare Workers | Free (100k req/day) |
| **DNS/Custom Domain** | Cloudflare | Free (domain registered elsewhere) |
| **Analytics** | Cloudflare Web Analytics | Free |
| **Notification Backend** | Telegram Bot API | Free |

## Dependencies (package.json)

```json
{
  "devDependencies": {
    "wrangler": "^4",
    "jsdom": "^24.0.0"
  }
}
```

- **wrangler**: ^4 — Cloudflare Workers CLI (deploy, dev, secrets)
- **jsdom**: ^24 — DOM implementation for Node.js tests

## Fonts & External Resources

| Resource | Source | Loading |
|----------|--------|---------|
| **System Font Stack** | OS-native | `font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto...` |
| **FontAwesome 6.5.1** | cdnjs.cloudflare.com | `<link rel="stylesheet">` with integrity/hash |
| **Telegram Bot API** | api.telegram.org | `fetch` from Worker |
| **Cloudflare Analytics** | static.cloudflareinsights.com | `<script defer>` with token |

## Performance Characteristics

| Metric | Target/Actual |
|--------|---------------|
| **Build Time** | ~0s (no build) |
| **Deploy Time** | ~1-2 min |
| **Worker Cold Start** | ~0ms (V8 isolates) |
| **Static Asset Cache** | Cloudflare edge cache (automatic) |
| **HTML Size** | ~15-25 KB per page |
| **CSS Size** | ~25 KB (unminified) |
| **JS Size** | ~12 KB (main.js) + ~8 KB (uk-workshop.js) |
| **Image Optimization** | Manual (AVIF/WebP/SVG provided) |

## Browser Support

- **Modern browsers** (last 2 versions): Chrome, Firefox, Safari, Edge
- **ES Modules**: Supported via `<script defer>` (module by default in Workers)
- **CSS Custom Properties**: Supported
- **IntersectionObserver**: Supported (lazy loading)
- **Fetch API**: Supported
- **localStorage**: Supported (theme persistence)

## Security

| Measure | Implementation |
|---------|----------------|
| **Secrets Management** | Cloudflare dashboard / `wrangler secret put` (never in code) |
| **Rate Limiting** | 5 req/min/IP in Worker (in-memory Map) |
| **Honeypot** | Hidden `website` field on forms |
| **Input Validation** | Client + server (phone, email, required fields) |
| **HTTPS** | Enforced by Cloudflare (custom domain) |
| **CSP** | Not explicitly configured (relies on Cloudflare defaults) |
| **CORS** | Worker only called from same origin |

## Development Tools

| Tool | Purpose |
|------|---------|
| **VS Code / WebStorm** | IDE (`.idea/` present) |
| **Git** | Version control |
| **PowerShell / Bash** | Shell scripts (deploy.ps1) |
| **Node.js** | Test runner |

## Version Constraints

- **Worker compatibility_date**: `2024-12-01` (locked in wrangler.jsonc)
- **Worker name**: `terrakot-in-ua` (immutable, must match Cloudflare dashboard)
- **Node.js**: Requires ES Modules support (`"type": "module"` in package.json)