# Component Inventory — TerraKot

## Overview

This document catalogs all reusable UI components, modules, and building blocks in the TerraKot codebase. Components are organized by layer: **Design Tokens** (CSS custom properties), **Base Elements**, **Composite Components**, **Layout Components**, **Page Sections**, and **JavaScript Modules**.

---

## 1. Design Tokens (CSS Custom Properties)

Defined in `:root` in `public/css/style.css`. All components consume these tokens.

### Colors

| Token | Light Value | Dark Value | Usage |
|-------|-------------|------------|-------|
| `--brand-primary` | `#0d9488` (teal-600) | `#14b8a6` (teal-500) | Primary actions, links, accents |
| `--brand-primary-hover` | `#0f766e` (teal-700) | — | Hover states |
| `--brand-primary-light` | `#14b8a6` (teal-500) | — | Secondary accents |
| `--brand-secondary` | `#065f46` (emerald-900) | — | Dark brand variant |
| `--brand-accent` | `#f59e0b` (amber-500) | — | Warning/highlight |
| `--bg` | `#fafafa` | `#0f172a` | Page background |
| `--bg-alt` | `#f0fdfa` (teal-50) | `#111827` | Alternate section backgrounds |
| `--surface` | `#ffffff` | `#1e293b` | Card/component backgrounds |
| `--surface-hover` | `#f8fafc` | `#334155` | Hover states on surfaces |
| `--text` | `#1a1a2e` | `#f1f5f9` | Primary text |
| `--text-secondary` | `#475569` | `#cbd5e1` | Secondary text |
| `--text-muted` | `#94a3b8` | `#64748b` | Muted/placeholder text |
| `--border` | `#e2e8f0` | `#334155` | Borders, dividers |
| `--border-focus` | `#0d9488` | `#14b8a6` | Focus rings |
| `--success` | `#059669` | — | Success states, checkmarks |
| `--error` | `#dc2626` | — | Error states |
| `--warning` | `#d97706` | — | Warning states |
| `--info` | `#0284c7` | — | Info states |

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` | Tiny gaps, icon padding |
| `--space-sm` | `8px` | Small gaps, form field gaps |
| `--space-md` | `16px` | Standard gap, padding |
| `--space-lg` | `24px` | Medium sections, card padding |
| `--space-xl` | `32px` | Large sections |
| `--space-2xl` | `48px` | Section spacing |
| `--space-3xl` | `64px` | Major section spacing |

### Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-sans` | System UI stack | All body text |
| `--font-mono` | UI monospace stack | Code, technical |
| `--text-xs` | `0.75rem` | Fine print |
| `--text-sm` | `0.875rem` | Small text, labels |
| `--text-base` | `1rem` | Body text |
| `--text-lg` | `1.125rem` | Large body |
| `--text-xl` | `1.25rem` | Subheadings |
| `--text-2xl` | `1.5rem` | Card titles |
| `--text-3xl` | `clamp(1.875rem, 1.5rem + 2vw, 2.5rem)` | Section titles |
| `--text-4xl` | `clamp(2.25rem, 1.75rem + 3vw, 3.5rem)` | Hero title |

### Border Radius

| Token | Value |
|-------|-------|
| `--radius-sm` | `6px` |
| `--radius-md` | `10px` |
| `--radius-lg` | `16px` |
| `--radius-xl` | `24px` |
| `--radius-full` | `9999px` |

### Shadows

| Token | Value |
|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` |
| `--shadow-md` | `0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)` |
| `--shadow-lg` | `0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)` |
| `--shadow-xl` | `0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)` |

### Transitions

| Token | Value |
|-------|-------|
| `--transition-fast` | `150ms ease` |
| `--transition-base` | `200ms ease` |
| `--transition-slow` | `300ms ease` |

### Container & Z-Index

| Token | Value |
|-------|-------|
| `--container-max` | `1200px` |
| `--container-padding` | `20px` |
| `--z-dropdown` | `100` |
| `--z-sticky` | `200` |
| `--z-fixed` | `300` |
| `--z-modal` | `400` |
| `--z-toast` | `500` |

---

## 2. Base Elements

### Buttons (`.btn`)

| Variant | Class | Description |
|---------|-------|-------------|
| Primary | `.btn--primary` | Teal background, white text, hover darken + lift |
| Secondary | `.btn--secondary` | White surface, teal border/text, hover teal tint |
| Outline | `.btn--outline` | Transparent, border only, hover border darken |
| Large | `.btn--lg` | Increased padding + font-size |
| Small | `.btn--sm` | Reduced padding + font-size |
| Disabled | `.btn:disabled` | 50% opacity, not-allowed cursor |

**Base styles:** Inline-flex, centered, gap `var(--space-sm)`, padding `var(--space-md) var(--space-xl)`, 600 weight, `var(--radius-md)`, fast transition, focus-visible ring.

### Links

| Pattern | Selector | Behavior |
|---------|----------|----------|
| Standard | `a` | Brand color, hover darker, focus ring |
| Button-like | `.link-btn` | Inline-flex, gap, 600 weight, brand color |

### Form Controls

| Element | Classes | States |
|---------|---------|--------|
| Input | `.form-input` | hover (border muted), focus (brand border + shadow), error (error border + shadow) |
| Textarea | `.form-textarea` | Same as input, `min-height: 120px`, `resize: vertical` |
| Label | `.form-label` | Block, 500 weight, small size |
| Required mark | `.form-label__required` | Error color, inline |
| Hint | `.form-hint` | Muted color, small, below input |
| Error | `.form-error` | Hidden by default, error color, small, `aria-live="polite"` |
| Group error | `.form-group--error` | Shows error, error border on input |
| Success | `.form-success` | Hidden by default, success background/border/text |

### Typography Utilities

| Class | Purpose |
|-------|---------|
| `.sr-only` / `.visually-hidden` | Screen reader only (absolute, clipped) |
| `h1`–`h4` | Fluid sizes via tokens, 1.2 line-height, 700 weight |
| `p` | Margin-bottom `var(--space-md)` |

---

## 3. Composite Components

### Header (`.header`)

**Structure:**
```
.header
├── .header__inner (flex, space-between, 72px height)
│   ├── .header__logo (flex, gap-sm)
│   │   ├── .header__logo-img (44px, round, object-fit: cover)
│   │   └── .header__logo-text (xl, 700, -0.02em tracking)
│   ├── .header__nav (desktop only, flex, gap-xl)
│   │   └── .header__nav-link (500 weight, secondary color, animated underline)
│   ├── .header__cta (desktop only, .btn--primary)
│   └── .header__menu-btn (mobile only, 44px touch target)
```

**Behavior:**
- Sticky top, backdrop blur, semi-transparent background
- Dark mode: dark semi-transparent background
- Mobile menu button toggles `.mobile-menu`

### Mobile Menu (`.mobile-menu`)

**Structure:**
```
.mobile-menu (fixed, inset-0, z-modal, transform-X(100%))
├── .mobile-menu__close (absolute top-right, 44px)
├── .mobile-menu__nav (flex-col, gap-sm, mt-xl)
│   └── .mobile-menu__link (block, lg, 500 weight, padding-md, radius-md)
└── .mobile-menu__cta (flex-col, gap-md, mt-xl, .btn--primary--lg)
```

**States:**
- `.mobile-menu--open` → `transform: translateX(0)`
- CSS-only fallback: `:focus-within` opens menu (no-JS support)
- JS: click btn → open, click close/links/backdrop/Esc → close
- ARIA: `role="dialog"`, `aria-label`, `aria-expanded` on trigger

### Service Card (`.service-card`)

**Structure:**
```
.service-card (surface, border, radius-xl, p-xl, flex-col, hover: border brand-light + shadow-lg + translateY(-4px))
├── .service-card__icon (56px, radius-lg, bg-alt, flex-center, brand color, 28px SVG)
├── .service-card__title (text-lg, mb-sm)
├── .service-card__description (text-sm, text-secondary, flex-1, mb-md)
├── .service-card__price (text-2xl, 700, brand-primary, mb-md)
├── .service-card__features (flex-col, gap-xs, mb-lg)
│   └── .service-card__feature (flex, gap-sm, text-sm, text-secondary)
│       └── SVG checkmark (18px, success color)
└── .service-card__btn (.btn--primary, full width)
```

**Responsive:** 1-col (<640px), 2-col (640-1024px), 4-col (≥1024px)

### Team Card (`.team-card`)

**Structure:**
```
.team-card (text-center)
├── .team-card__image (100%, aspect-ratio: 1, radius-xl, object-fit: cover, shadow-md, mb-md)
├── .team-card__name (text-xl, mb-xs)
├── .team-card__role (brand-primary, 500 weight, mb-sm)
└── .team-card__bio (text-sm, text-secondary)
```

**Responsive:** 1-col (<640px), 2-col (≥640px)

### Accordion Item (`.accordion__item`)

**Structure:**
```
.accordion__item (surface, border, radius-md, overflow-hidden)
├── .accordion__trigger (btn, full-width, flex justify-between, p-md-lg, base weight 600)
│   ├── Text content
│   └── .accordion__icon (24px, text-muted, transition rotate)
└── .accordion__content (max-height: 0, transition max-height-base, will-change)
    └── .accordion__content-inner (p-0-lg-lg, text-secondary, line-height-1.7)
        ├── Paragraphs
        └── ul (grid 1-col <640px, 2-col ≥640px, gap-sm)
            └── li (flex, gap-sm, ::before checkmark success)
```

**Behavior:**
- Single-open: clicking one closes others
- Icon rotates 180deg on open
- `max-height` animated to `scrollHeight`

### Contact Method (`.contact-method`)

**Structure:**
```
.contact-method (flex, gap-md, p-md, surface, border, radius-lg, hover: border brand-light + shadow-md)
├── .contact-method__icon (48px, radius-md, bg-alt, flex-center, brand color, 24px SVG)
└── .contact-method__content (flex-col, gap-xs)
    ├── .contact-method__label (text-sm, text-muted)
    └── .contact-method__value (500 weight, text color, hover brand)
```

### Social Link (`.contact__social-link`, `.footer__social-link`)

**Variants:**
| Context | Size | Background | Hover |
|---------|------|------------|-------|
| Contact section | 48px | surface, border | brand bg, white icon, translateY(-2px) |
| Footer | 40px | rgba(255,255,255,0.1) | brand bg, white icon |

**Common:** radius-full, flex-center, transition-base

---

## 4. Layout Components

### Container (`.container`)
```css
width: 100%;
max-width: var(--container-max);  /* 1200px */
margin: 0 auto;
padding: 0 var(--container-padding);  /* 20px */
```

### Section (`.section`)
```css
padding: var(--space-3xl) 0;  /* 64px vertical */
```
- `.section--alt` → background: `var(--bg-alt)`

### Section Header (`.section__header`)
```css
text-align: center;
max-width: 700px;
margin: 0 auto var(--space-2xl);
```
Contains: `.section__tag` (badge), `.section__title` (h2), `.section__description` (lg, secondary)

### Grid Utilities
| Pattern | Classes | Breakpoints |
|---------|---------|-------------|
| Services | `.services` | 1-col <640, 2-col 640-1024, 4-col ≥1024 |
| Team | `.team` | 1-col <640, 2-col ≥640 |
| Footer | `.footer__grid` | 1-col <640, 2fr + 3×1fr ≥640 |
| Contact | `.contact` | 1-col <768, 2-col ≥768 |
| About | `.about` | 1-col <768, 2-col ≥768 |
| Hero | `.hero__content` | 1-col centered <768, 2-col 1fr 1fr ≥768 |

---

## 5. Page Sections (public/index.html)

### Hero (`.hero`)
```
.hero (relative, p-3xl, overflow-hidden)
├── .hero__bg (abs, inset-0, z--1, gradient bg-alt→bg)
├── .hero__bg-pattern (abs, inset-0, SVG pattern, opacity-0.5)
└── .hero__content (grid, gap-xl, text-center → 2-col left-align ≥768)
    ├── .hero__text (max-w-600)
    │   ├── .hero__badge (inline-flex, bg-alt, brand, radius-full, text-sm 600)
    │   ├── .hero__title (text-4xl, lh-1.1, span brand color)
    │   ├── .hero__description (text-lg, text-secondary, max-w-520)
    │   ├── .hero__actions (flex-col → row wrap ≥480, gap-md, center)
    │   │   ├── .btn--primary--lg (scroll to contact)
    │   │   └── .btn--secondary--lg (scroll to services)
    │   └── .hero__stats (grid 2-col <768, 4-col ≥768, gap-md, mt-xl, pt-xl, border-top)
    │       └── .stat (text-center)
    │           ├── .stat__value (text-3xl, 700, brand, lh-1)
    │           └── .stat__label (text-sm, text-muted, mt-xs)
    └── .hero__visual (relative)
        └── .hero__image (radius-xl, shadow-xl, picture: avif/webp/svg, eager load)
```

### Services (`#services`)
```
.section
└── .container
    ├── .section__header (tag, h2#services-title, description)
    └── .services (grid)
        └── 4× .service-card
```

### About (`#about`)
```
.section.section--alt
└── .container
    ├── .about (grid, gap-2xl, align-center → 2-col ≥768)
    │   ├── .about__content
    │   │   ├── .section__tag + h2#about-title + .about__text (lg, secondary)
    │   │   └── .about__credentials (flex-wrap, gap-md)
    │   │       └── 4× .credential (inline-flex, gap-sm, p-sm-md, bg-alt, radius-full, text-sm 500, secondary, icon brand)
    │   └── .about__image (relative, radius-xl, overflow-hidden, shadow-xl)
    │       ├── picture (avif/webp/svg, 100%, aspect-ratio: 4/3, cover)
    │       └── .about__experience (abs, bottom/left/right-lg, surface, p-lg, radius-lg, shadow-lg, flex, gap-md)
    │           ├── .about__experience-number (text-4xl, 700, brand, lh-1)
    │           └── .about__experience-text (text-secondary)
    └── .team (mt-3xl, grid)
        ├── .section__header (h3)
        └── 2× .team-card
```

### Countries/FAQ (`#countries`)
```
.section
└── .container
    ├── .section__header (tag, h2#countries-title, description)
    └── .accordion (max-w-800, mx-auto, flex-col, gap-md)
        └── 5× .accordion__item
            ├── UK (🇬🇧)
            ├── USA (🇺🇸)
            ├── Canada (🇨🇦)
            ├── Singapore (🇸🇬)
            └── Schengen/EU (🇪🇺)
```

### Contact (`#contact`)
```
.section.section--alt
└── .container
    ├── .section__header (tag, h2#contact-title, description, text-left, max-w-none)
    └── .contact (grid, gap-2xl → 2-col align-start ≥768)
        ├── .contact__info (grid, gap-lg)
        │   ├── .contact__title (text-3xl)
        │   ├── .contact__description (lg, secondary)
        │   ├── .contact__methods (flex-col, gap-md)
        │   │   ├── .contact-method (email)
        │   │   └── .contact-method (Telegram)
        │   └── .contact__social (flex, gap-md, mt-md)
        │       └── 3× .contact__social-link (Telegram, LinkedIn×2)
        └── .contact-form (surface, border, radius-xl, p-xl)
            ├── h3.contact-form__title (text-2xl, mb-lg)
            ├── .form-group[data-field="name"]
            │   ├── label (form-label + required)
            │   ├── input#name (form-input, required, autocomplete=name, maxlength=100, placeholder, aria-describedby=name-hint)
            │   ├── p#name-hint (form-hint)
            │   └── p#name-error (form-error, aria-live=polite)
            ├── .form-group[data-field="contact"]
            │   ├── label (form-label + required)
            │   ├── input#contact (form-input, required, autocomplete=tel, maxlength=200, placeholder, aria-describedby=contact-hint)
            │   ├── p#contact-hint (form-hint)
            │   └── p#contact-error (form-error, aria-live=polite)
            ├── .form-group[data-field="message"]
            │   ├── label (form-label, no required)
            │   ├── textarea#message (form-textarea, maxlength=2000, placeholder, aria-describedby=message-hint)
            │   ├── p#message-hint (form-hint)
            │   └── p#message-error (form-error, aria-live=polite)
            ├── .form-honeypot (abs, left:-9999px, 1px)
            │   └── label#website (tabindex=-1, autocomplete=off)
            ├── #form-status (role=status, aria-live=polite)
            └── .btn--primary--lg.form-submit (full width, mt-md)
```

---

## 6. JavaScript Modules (public/js/main.js)

All code wrapped in IIFE: `(() => { 'use strict'; ... })();`

### Module: Mobile Menu
| Function | Purpose |
|----------|---------|
| `openMenu()` | Adds `.mobile-menu--open`, locks body scroll, sets `aria-expanded=true` |
| `closeMenu()` | Removes class, unlocks scroll, sets `aria-expanded=false` |
| Event listeners | Button click, close click, link clicks, backdrop click, Escape key |

### Module: Accordion
| Function | Purpose |
|----------|---------|
| Click handler on `.accordion__trigger` | Single-open toggle, animates `max-height` to `scrollHeight` |

### Module: Smooth Scroll
| Function | Purpose |
|----------|---------|
| Anchor click handler | Prevents default, calculates target position minus header height, smooth scrolls |
| Hash on load handler | Waits 100ms for layout, then smooth scrolls to hash target |

### Module: Active Nav on Scroll
| Function | Purpose |
|----------|---------|
| `updateActiveNav()` | Checks scroll position vs section positions, toggles `.header__nav-link--active` / `.mobile-menu__link--active` |
| Scroll listener | RAF-throttled (`requestAnimationFrame` + `cancelAnimationFrame`) |

### Module: Contact Form
| Function | Purpose |
|----------|---------|
| `validatePhone(phone)` | Checks UA patterns (+380, 380, 0) after cleaning |
| `formatPhone(phone)` | Normalizes to `+380XXXXXXXXX` |
| `validateForm(formData)` | Returns error object {field: message} |
| `showFieldError(field, message)` | Adds `.form-group--error`, sets error text, `aria-invalid`, `aria-describedby` |
| `clearFieldError(field)` | Removes error class, restores `aria-describedby` to hint |
| `clearAllErrors()` | Clears name, contact, message |
| `showSuccess(message)` | Shows `.form-success--visible`, resets form |
| `showError(message)` | Shows error in `#form-status` (role=alert) |
| `setLoading(boolean)` | Disables button, shows spinner SVG + "Надсилаю...", injects keyframes style |
| `blur` listener | Validates single field on blur |
| `input` listener | Clears error immediately on typing |
| `submit` handler | Prevents default, validates, formats phone, adds metadata, fetches `/api/contact`, redirects to `/thank-you.html` on success |

### Module: Lazy Loading Images
| Function | Purpose |
|----------|---------|
| `IntersectionObserver` | Observes `img[data-src]`, sets `src`/`srcset` on intersect (50px rootMargin), unobserves |

### Module: Hero Preload
| Function | Purpose |
|----------|---------|
| Desktop only (≥768px) | Creates `<link rel="preload" as="image">` for hero image |

---

## 7. Page-Level Components (Other HTML Files)

### Privacy Page (`privacy.html`)
- Same header/footer as index
- Main: `.section` with max-w-800, legal content (h1, date, h2/h3 sections, ul lists)
- `noindex, follow` robots
- Cloudflare Analytics beacon

### Terms Page (`terms.html`)
- Identical structure to privacy.html
- Content: 10 sections (acceptance, services, pricing, liability, cancellation, IP, restrictions, changes, law, contacts)

### 404 Page (`404.html`)
- Same header/footer
- Main: `.error-page` (min-h-60vh, flex-center, text-center)
- `.error-page__code` (clamp 6rem-12rem, brand color)
- `.error-page__title` + `.error-page__description` + `.error-page__actions` (2 buttons)
- `noindex, nofollow`

### Thank You Page (`thank-you.html`)
- Same header/footer
- Main: `.thank-you` (min-h-60vh, flex-center, text-center)
- `.thank-you__card` with icon (80px, radius-full, bg-alt, success color, checkmark SVG)
- Title + message + actions (2 buttons) + contact methods (email + Telegram links)
- Inline script: Cloudflare Analytics `track('form_submit', {success: true})`
- `noindex`

---

## 8. Image Assets Inventory

| File | Purpose | Formats | Dimensions |
|------|---------|---------|------------|
| `logo-white.svg` | Primary logo (header, footer) | SVG | 44×44 (header), 40×40 (footer) |
| `logo-teal-192.png` | PWA icon (legacy) | PNG | 192×192 |
| `logo-teal-512.png` | PWA icon (legacy) | PNG | 512×512 |
| `apple-touch-icon.svg` | iOS home screen | SVG | — |
| `icon-192.svg` | PWA manifest icon | SVG | 192×192 |
| `icon-512.svg` | PWA manifest icon | SVG | 512×512 |
| `og-home.svg` | Open Graph social preview | SVG | 1200×630 (recommended) |
| `hero-consultation.*` | Hero illustration | SVG, WebP, AVIF, JPG | 560×420 |
| `iryna.*` | Team photo: Iryna | SVG, WebP, AVIF, JPG | 280×280 |
| `anna.*` | Team photo: Anna | SVG, WebP, AVIF, JPG | 280×280 |
| `iryna-anna.*` | Team duo photo | SVG, WebP, AVIF, JPG | 560×420 |

**Format Strategy:** `<picture>` with `source type="image/avif"`, `source type="image/webp"`, fallback `img src=".svg"`. All images have explicit `width`/`height` for CLS prevention.

---

## 9. Configuration Components

### `_headers` — Security & Caching Rules
- Global security headers (CSP, X-Frame-Options, etc.)
- Per-path caching rules (immutable for assets, no-cache for HTML/API)
- CORS for `/api/*`

### `manifest.json` — PWA Manifest
- Name, short_name, description
- Display: standalone
- Theme color: `--brand-primary`
- Icons: SVG maskable (192, 512)
- Categories: travel, business

### `sitemap.xml` — SEO Sitemap
- 7 URLs with hreflang="uk"
- changefreq: weekly/monthly/yearly
- priority: 1.0 → 0.2

### `robots.txt` — Crawler Directives
- Allow all
- Sitemap reference
- Commented disallows for /api/, /_headers, /_redirects

### `wrangler.jsonc` — Worker Config
- name: `terrakot-in-ua` (immutable)
- main: `./src/index.js`
- assets: `./public` with `run_worker_first: ["/api/*"]`
- route: `terrakot.in.ua` custom domain

---

## 10. Component Dependencies Graph

```
Design Tokens (:root)
    │
    ├── Base Elements (btn, form controls, links, typography)
    │       │
    │       ├── Composite Components
    │       │       ├── Header → uses btn, logo
    │       │       ├── Mobile Menu → uses btn, nav links
    │       │       ├── Service Card → uses btn, icon, typography
    │       │       ├── Team Card → uses typography, image
    │       │       ├── Accordion → uses typography, transitions
    │       │       ├── Contact Method → uses icon, typography
    │       │       └── Social Link → uses icon, transitions
    │       │
    │       ├── Layout Components
    │       │       ├── Container
    │       │       ├── Section
    │       │       ├── Section Header
    │       │       └── Grid Systems
    │       │
    │       └── Page Sections (compose layout + composites)
    │               ├── Hero → uses btn, stats, image
    │               ├── Services → uses Service Card grid
    │               ├── About → uses credentials, Team Card grid
    │               ├── Countries → uses Accordion
    │               └── Contact → uses Contact Method, Social Link, Form Controls
    │
    └── JavaScript Modules (enhance composites)
            ├── Mobile Menu → enhances .mobile-menu
            ├── Accordion → enhances .accordion__item
            ├── Smooth Scroll → enhances anchor links
            ├── Active Nav → enhances header/mobile nav links
            ├── Contact Form → enhances .contact-form
            ├── Lazy Loading → enhances img[data-src]
            └── Hero Preload → enhances .hero__image
```