# Build Instructions — TerraKot Website Fixes (2026-12-13)

## Project Overview
Static business website + contact form for TerraKot (travel/visa consultation service).
Hosted on Cloudflare Workers/Pages with zero-cost hosting.

**No build step required** — vanilla HTML/CSS/JS served directly by Cloudflare Workers.

---

## Dependency Installation

```bash
# No npm dependencies for production (vanilla JS/CSS only)
# Dev dependencies for testing only:
npm install --save-dev jsdom@^24.0.0
```

---

## Environment Setup

### Local Development
```bash
cd terrakot_in_ua
cp .dev.vars.example .dev.vars   # Fill in real values
npx wrangler dev
# Site at http://localhost:8787
```

### Required Environment Variables (`.dev.vars`)
```
TELEGRAM_BOT_TOKEN=your_bot_token_from_BotFather
TELEGRAM_CHAT_ID=-1001234567890  # Negative group ID
```

### Production Secrets (Cloudflare Dashboard)
Set in **Settings → Variables and Secrets → Add → Secret**:
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

---

## Build Commands

**No compilation, bundling, or transpilation needed.**

Static assets are served directly:
- `public/` → Cloudflare Assets (HTML, CSS, JS, images)
- `src/index.js` → Cloudflare Worker (API routes)

### Verify Assets Exist
```bash
# Check all required files exist
ls public/index.html public/privacy.html public/terms.html public/404.html public/uk-visa-workshop.html
ls public/css/style.css
ls public/js/main.js public/js/uk-workshop.js
ls public/images/logo.svg public/images/telegram-icon.svg public/images/hero-variant-1.svg public/images/hero-variant-2.svg public/images/hero-variant-3.svg
```

### Validate HTML
```bash
# Optional: validate HTML structure
npx html-validate public/*.html
```

### Validate CSS
```bash
# Optional: lint CSS
npx stylelint public/css/style.css
```

### Validate Worker Syntax
```bash
# Check Worker JavaScript syntax
node --check src/index.js
node --check public/js/main.js
node --check public/js/uk-workshop.js
```

---

## Build Verification Steps

1. **All HTML files present** — 5 pages: index, privacy, terms, 404, uk-visa-workshop
2. **CSS loads without errors** — style.css referenced in all HTML
3. **JS loads without errors** — main.js, uk-workshop.js referenced correctly
4. **Images exist** — logo.svg, telegram-icon.svg, 3 hero variants
5. **Worker routes correctly** — `/api/*` → Worker, else → static assets
6. **Sitemap updated** — includes `/uk-visa-workshop`
6. **No bot token in client code** — grep for `TELEGRAM_BOT_TOKEN` in public/

---

## Troubleshooting Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Worker returns 404 for static assets | `wrangler.jsonc` asset binding misconfigured | Verify `assets: { binding: "ASSETS", directory: "public" }` |
| Form submits but no Telegram message | Bot token/chat ID not set | Set secrets in Cloudflare Dashboard |
| Dark mode not working | CSS custom properties missing | Check `:root` and `@media (prefers-color-scheme: dark)` in style.css |
| Accordion flags clipped | Emoji font stack missing | Add emoji fonts to `.accordion__trigger` font-family |
| Workshop page not indexable | `noindex` in meta robots | Remove `noindex` from uk-visa-workshop.html |
| Russian text visible | Audit incomplete | Re-run Russian audit on all 6 scanned files |

---

## Local Test Commands

```bash
# Run unit tests (Node.js + JSDOM)
npm test

# Watch mode
npm run test:watch

# Run specific test file
node --test test/theme-system.test.js
```

---

## Deployment

```bash
# Deploy via Wrangler (after git push triggers Cloudflare build)
npx wrangler deploy

# Or use deploy script
./deploy.bat "optional commit message"
```

Cloudflare auto-builds & deploys on push to main (~1-2 min).