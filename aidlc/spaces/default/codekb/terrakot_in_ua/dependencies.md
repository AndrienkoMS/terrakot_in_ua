# Dependencies — TerraKot

## Summary

**Zero runtime dependencies.** The project has no `package.json`, no `node_modules`, and no external npm packages. All code is self-contained vanilla JavaScript, CSS, and HTML.

---

## Runtime Dependencies

### None (Zero)

| Category | Dependencies |
|----------|--------------|
| **npm packages** | None |
| **CDN scripts (runtime)** | Cloudflare Web Analytics beacon (optional, placeholder token) |
| **External APIs** | Telegram Bot API (`api.telegram.org`) — called server-side only |
| **Web APIs (browser)** | `fetch`, `IntersectionObserver`, `requestAnimationFrame`, `FormData`, `URL`, `Map` — all native |

### Cloudflare Web Analytics (Optional)
```html
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" 
        data-cf-beacon='{"token": "YOUR_CF_ANALYTICS_TOKEN"}'></script>
```
- **Status:** Placeholder token (`YOUR_CF_ANALYTICS_TOKEN`) — not yet configured
- **Load:** Deferred, async, non-blocking
- **Privacy:** No cookies, GDPR-compliant, no personal data collected
- **Fallback:** If token not configured, beacon loads but sends no data

---

## Development Dependencies

### Wrangler CLI (Global/NPX)
```bash
npx wrangler dev          # Local development server
npx wrangler deploy       # Deploy to Cloudflare
npx wrangler secret put   # Set production secrets
```

- **Installation:** `npm install -g wrangler` or use `npx` (no project install)
- **Version:** Latest compatible with `compatibility_date: "2024-12-01"`
- **Node.js Requirement:** Node 18+ (LTS recommended)
- **Not in project:** No `package.json`, no `devDependencies`

### Git
- **Required:** For version control and Cloudflare Pages integration
- **Version:** Git 2.x+

---

## Platform Dependencies (Cloudflare)

| Service | Dependency Type | Notes |
|---------|-----------------|-------|
| **Cloudflare Workers** | Runtime platform | Executes `src/index.js` at edge |
| **Cloudflare Pages / KV** | Asset hosting | Serves `public/` via `env.ASSETS` binding |
| **Cloudflare DNS** | Domain routing | `terrakot.in.ua` → Worker |
| **Cloudflare SSL/TLS** | Security | Universal SSL, automatic certificates |

---

## External Service Dependencies

### Telegram Bot API
| Aspect | Detail |
|--------|--------|
| **Endpoint** | `https://api.telegram.org/bot{TOKEN}/sendMessage` |
| **Protocol** | HTTPS, JSON over POST |
| **Authentication** | Bot token in URL path (secret) |
| **Required Secrets** | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` |
| **Reliability** | High (Telegram infrastructure) |
| **Rate Limits** | 30 messages/second per bot (far above expected usage) |
| **Fallback** | None in v1 — form shows error if Telegram unavailable |

---

## Browser API Dependencies (Client-Side)

| API | Used In | Fallback |
|-----|---------|----------|
| `fetch` | `main.js` form submit | None (modern browsers) |
| `FormData` | `main.js` form serialization | None |
| `URL` | `src/index.js` pathname parsing | None |
| `Map` | `src/index.js` rate limit store | None |
| `IntersectionObserver` | `main.js` lazy loading | None (images load eagerly if unsupported) |
| `requestAnimationFrame` | `main.js` scroll throttling | `setTimeout` fallback not implemented |
| `crypto.subtle` | Not used | — |
| `localStorage`/`sessionStorage` | Not used | — |
| `Cookies` | Not used | — |

**Minimum Browser Versions:** Chrome 90+, Firefox 88+, Safari 15+, Edge 90+

---

## Asset Dependencies (Self-Hosted)

All assets in `public/` are self-contained:

| Asset Type | Files | External References |
|------------|-------|---------------------|
| **Fonts** | None (system UI stack) | None |
| **Icons** | Inline SVG in HTML/CSS | None |
| **Images** | `public/images/*` (SVG, WebP, AVIF, JPG) | None |
| **CSS** | `public/css/style.css` | None |
| **JS** | `public/js/main.js` | None |

**No Google Fonts, no Font Awesome, no external CDN for assets.**

---

## Dependency Graph

```
┌─────────────────────────────────────────────────────────────┐
│                    TerraKot Application                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │  HTML Pages  │    │   CSS File   │    │   JS File    │  │
│  │  (public/*.  │    │  (style.css) │    │  (main.js)   │  │
│  │   html)      │    │              │    │              │  │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘  │
│         │                   │                   │          │
│         └───────────────────┼───────────────────┘          │
│                             ▼                               │
│                    ┌──────────────┐                         │
│                    │ Cloudflare   │                         │
│                    │ Workers/Pages│                         │
│                    │   Platform   │                         │
│                    └──────┬───────┘                         │
│                           │                                 │
│              ┌────────────┼────────────┐                    │
│              ▼            ▼            ▼                    │
│       ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│       │  KV/     │  │  Worker  │  │  DNS/SSL │             │
│       │  Assets  │  │  Runtime │  │  /CDN    │             │
│       └──────────┘  └────┬─────┘  └──────────┘             │
│                           │                                 │
│                    ┌──────┴──────┐                          │
│                    │ Telegram    │                          │
│                    │ Bot API     │                          │
│                    └─────────────┘                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Supply Chain Security

| Risk | Mitigation |
|------|------------|
| **Malicious npm package** | No npm packages used |
| **Dependency confusion** | No dependencies |
| **CDN compromise (analytics)** | Optional, deferred, placeholder token, subresource integrity not used but low risk |
| **Telegram API MITM** | HTTPS enforced, Cloudflare validates certs |
| **Worker code injection** | Only deployed from git main branch via Cloudflare |

---

## Version Pinning

No versions to pin — zero dependencies.

If Wrangler version matters for deployment:
```bash
# Pin Wrangler version in CI if needed
npx wrangler@3.x deploy
```
Current `compatibility_date: "2024-12-01"` in `wrangler.jsonc` locks Worker runtime behavior.

---

## License Compliance

All code is original or uses platform-native APIs. No third-party libraries with license obligations.

| Component | License |
|-----------|---------|
| `src/index.js` | Original (MIT-equivalent) |
| `public/css/style.css` | Original |
| `public/js/main.js` | Original |
| `public/*.html` | Original |
| `public/images/*` | Original / Client-provided |
| Cloudflare Workers | Platform ToS |
| Telegram Bot API | Platform ToS |

---

## Adding Dependencies (If Ever Needed)

**Strongly discouraged.** If absolutely necessary:

1. **Create `package.json`** with minimal deps
2. **Add build step** (esbuild/rollup) to bundle
3. **Update `wrangler.jsonc`** build command
4. **Document why** zero-dep constraint was broken
5. **Run `npm audit`** on every deploy

**Current stance:** The zero-dependency architecture is a feature, not a limitation. It ensures:
- Zero supply chain risk
- Zero build time
- Zero bundle size overhead
- Maximum portability
- Simplest possible mental model