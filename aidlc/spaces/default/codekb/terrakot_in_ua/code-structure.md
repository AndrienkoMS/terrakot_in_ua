# Code Structure

## Repository Layout
```
terrakot_in_ua/                      # Project root (git repo)
├── public/                          # Static assets (served directly)
│   ├── index.html                   # Homepage
│   ├── uk-visa-workshop.html        # Workshop landing page
│   ├── privacy.html                 # Privacy policy
│   ├── terms.html                   # Terms of service
│   ├── 404.html                     # Not found page
│   ├── thank-you.html               # Form success page
│   ├── manifest.json                # PWA manifest
│   ├── css/
│   │   └── style.css                # Single stylesheet (design system)
│   ├── js/
│   │   ├── main.js                  # Shared logic (theme, menu, accordion, contact form)
│   │   └── uk-workshop.js           # Workshop page specific logic
│   └── images/                      # Logos, hero variants, OG images, icons
├── src/
│   └── index.js                     # Cloudflare Worker (API endpoint)
├── test/                            # Unit/integration tests (Node.js test runner)
│   ├── test-helpers.js              # Shared test utilities (JSDOM, assertions)
│   ├── theme-system.test.js         # CSS variable / dark mode tests
│   ├── accordion-flags.test.js      # Accordion flag emoji tests
│   ├── hero-variants.test.js        # Hero SVG variant tests
│   ├── telegram-icon.test.js        # Telegram SVG icon tests
│   ├── workshop-page.test.js        # Workshop page structure tests
│   ├── russian-audit.test.js        # Russian text detection tests
│   └── *.test.js                    # Other feature-specific tests
├── wrangler.jsonc                   # Cloudflare Worker config
├── package.json                     # NPM scripts, devDependencies
├── .dev.vars.example                # Template for local secrets
├── .dev.vars                        # Local secrets (gitignored)
├── .gitignore
├── README.md                        # Setup/deploy documentation
├── CHANGES.md                       # Change log
├── CONTENT_EDITING.md               # Content editing guide
├── TELEGRAM_SETUP.md                # Telegram bot setup guide
├── AI_DLC_INCEPTION.md              # AI-DLC inception document
└── aidlc/                           # AI-DLC workspace (excluded from scan)
```

## File Classification

| File | Type | Purpose |
|------|------|---------|
| `src/index.js` | Worker/Backend | API endpoint, validation, Telegram integration, rate limiting |
| `public/index.html` | Page/Entry | Homepage with hero, services, about, countries accordion, contact form |
| `public/uk-visa-workshop.html` | Page/Entry | Workshop landing page with registration form |
| `public/privacy.html` | Page/Static | Privacy policy (legal) |
| `public/terms.html` | Page/Static | Terms of service (legal) |
| `public/404.html` | Page/Static | Not found page |
| `public/thank-you.html` | Page/Static | Form submission success page |
| `public/css/style.css` | Stylesheet | Design system: variables, components, dark mode, responsive |
| `public/js/main.js` | Client Script | Theme toggle, mobile menu, accordion, contact form, smooth scroll |
| `public/js/uk-workshop.js` | Client Script | Workshop form validation, Telegram username normalization, submit |
| `public/manifest.json` | Config | PWA manifest |
| `wrangler.jsonc` | Config | Worker name, routes, assets binding, compatibility date |
| `package.json` | Config | NPM scripts (test, deploy), devDependencies |

## Code Patterns

### Worker (src/index.js)
- **Module format**: ES modules (`export default { async fetch() }`)
- **Request routing**: Single `/api/contact` endpoint, rest falls to `env.ASSETS.fetch()`
- **Validation**: Server-side (honeypot, required fields, phone/email formats)
- **Rate limiting**: In-memory `Map` per isolate (5 req/min/IP)
- **Telegram integration**: Direct `fetch` to Bot API (`sendMessage`)
- **Error handling**: Structured JSON responses with appropriate HTTP codes
- **Secrets**: Accessed via `env.TELEGRAM_BOT_TOKEN`, `env.TELEGRAM_CHAT_ID`

### Client JavaScript (public/js/*.js)
- **IIFE pattern**: `(function() { 'use strict'; ... })();` / `(() => { ... })();`
- **Module separation**: `main.js` (shared), `uk-workshop.js` (page-specific)
- **DOM ready**: Relies on `defer` attribute, no explicit `DOMContentLoaded`
- **State management**: localStorage for theme persistence
- **Form handling**: `FormData`, `fetch` to `/api/contact`, redirect on success
- **Validation**: Client-side mirrors server-side (phone, email, required)
- **Accessibility**: ARIA attributes, `aria-live` regions, focus management

### CSS (public/css/style.css)
- **Design tokens**: CSS custom properties in `:root` (colors, spacing, typography, shadows)
- **Dark mode**: `[data-theme="dark"]` + `@media (prefers-color-scheme: dark)` fallback
- **Responsive**: Mobile-first, breakpoints at 640px, 768px, 1024px
- **Component-based**: BEM-ish naming (`.block__element--modifier`)
- **Utility classes**: Minimal (`.sr-only`, `.visually-hidden`, `.text-center`)
- **Transitions**: Smooth theme transitions on `html`/`body`

### HTML Pages
- **Structure**: Semantic HTML5 (`header`, `main`, `footer`, `section`, `article`, `nav`)
- **SEO**: Meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- **Accessibility**: ARIA labels, roles, landmarks, focus styles
- **Performance**: `preconnect`, `dns-prefetch`, `loading="lazy"`, `fetchpriority`
- **Consistency**: Shared header/footer across all 5 pages (duplicated, not templated)

## Key Conventions

| Aspect | Convention |
|--------|------------|
| Language | Ukrainian (all user-facing text) |
| Encoding | UTF-8 |
| Line endings | LF |
| Indentation | 2 spaces (JS/CSS), 2 spaces (HTML) |
| Quotes | Single (JS), double (HTML attributes) |
| Naming | camelCase (JS), kebab-case (CSS classes, file names) |
| CSS Variables | `--category-property` (e.g., `--brand-primary`, `--space-md`) |
| Event handlers | `addEventListener` (no inline handlers) |
| Form submission | Prevent default, `fetch` JSON, handle response |
| Error display | Inline `.form-error` elements with `aria-live` |

## Technical Debt Signals
- **HTML duplication**: Header/footer repeated across 5 HTML files (no templating)
- **CSS size**: Single 640+ line stylesheet — could be split
- **JS duplication**: Theme toggle logic duplicated in `main.js` and `uk-workshop.js`
- **No build step**: No minification, bundling, or transpilation
- **Images**: Multiple formats (AVIF, WebP, JPG, SVG) but no automated optimization pipeline
- **Tests**: Run via `node --test` but no CI integration visible