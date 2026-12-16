# Component Inventory

## Backend Components (Worker)

| Component | File | Responsibility | Dependencies |
|-----------|------|----------------|--------------|
| **Worker Entry Point** | `src/index.js` | Request routing, exports `fetch` handler | Cloudflare Workers runtime |
| **Rate Limiter** | `src/index.js:22-48` | In-memory rate limiting (5 req/min/IP) | None (Map) |
| **Contact Validator** | `src/index.js:50-90` | Validates name, contact (email/phone), message | None |
| **Workshop Phone Validator** | `src/index.js:81-90` | Validates Ukrainian phone for workshop | None |
| **Contact Form Handler** | `src/index.js:140-217` | Processes contact form, sends to Telegram | `validateContact`, `env` secrets |
| **Workshop Handler** | `src/index.js:219-327` | Processes workshop registration, sends to Telegram | `validateWorkshopPhone`, `env` secrets |
| **Telegram Client** | `src/index.js:189-200, 299-310` | POST to `api.telegram.org/bot{token}/sendMessage` | `env.TELEGRAM_BOT_TOKEN`, `env.TELEGRAM_CHAT_ID` |

---

## Frontend Pages

| Page | File | Key Sections | Scripts |
|------|------|--------------|---------|
| **Homepage** | `public/index.html` | Hero, Services (4 cards), About, Countries Accordion (5), Contact Form, Footer | `main.js` |
| **Workshop** | `public/uk-visa-workshop.html` | Hero, Content (5 bullets), Details (6 items), Registration Form, Disclaimer, Footer | `main.js`, `uk-workshop.js` |
| **Privacy** | `public/privacy.html` | Legal content, Footer | `main.js` |
| **Terms** | `public/terms.html` | Legal content, Footer | `main.js` |
| **404** | `public/404.html` | Error illustration, CTA buttons, Footer | `main.js` |
| **Thank You** | `public/thank-you.html` | Success message, Contact methods, Footer | `main.js` (+ inline analytics) |

---

## Shared UI Components (CSS Classes)

### Layout & Structure
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Container | `.container` | All |
| Section | `.section`, `.section--alt` | All |
| Header | `.header`, `.header__inner`, `.header__logo`, `.header__nav`, `.header__cta`, `.header__menu-btn` | All |
| Mobile Menu | `.mobile-menu`, `.mobile-menu--open`, `.mobile-menu__nav`, `.mobile-menu__link`, `.mobile-menu__cta` | All |
| Footer | `.footer`, `.footer__grid`, `.footer__brand`, `.footer__nav`, `.footer__contact`, `.footer__bottom` | All |

### Navigation
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Nav Link | `.header__nav-link`, `.header__nav-link--active` | All |
| Mobile Nav Link | `.mobile-menu__link` | All |
| Footer Nav | `.footer__nav-list`, `.footer__nav-link` | All |

### Theme System
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Theme Toggle | `.theme-toggle`, `.theme-toggle__icon`, `.theme-toggle__icon--sun`, `.theme-toggle__icon--moon` | All |

### Hero Section (Homepage)
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Hero | `.hero`, `.hero__bg`, `.hero__content`, `.hero__text`, `.hero__visual` | `index.html` |
| Hero Badge | `.hero__badge` | `index.html` |
| Hero Title | `.hero__title` | `index.html` |
| Hero Stats | `.hero__stats`, `.stat`, `.stat__value`, `.stat__label` | `index.html` |
| Workshop Banner | `.uk-workshop-banner` | `index.html` |

### Services Section
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Service Card | `.service-card`, `.service-card__icon`, `.service-card__title`, `.service-card__description`, `.service-card__price`, `.service-card__features`, `.service-card__feature`, `.service-card__btn` | `index.html` |

### About Section
| Component | Classes | Pages Used |
|-----------|---------|------------|
| About | `.about`, `.about__content`, `.about__title`, `.about__text`, `.about__credentials`, `.credential` | `index.html` |
| About Image | `.about__image`, `.about__experience`, `.about__experience-number`, `.about__experience-text` | `index.html` |

### Countries/FAQ Accordion
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Accordion | `.accordion`, `.accordion__item`, `.accordion__item--open` | `index.html` |
| Accordion Trigger | `.accordion__trigger`, `.accordion__icon` | `index.html` |
| Accordion Content | `.accordion__content`, `.accordion__content-inner` | `index.html` |

### Contact Form
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Contact Section | `.contact`, `.contact__info`, `.contact__methods`, `.contact__social` | `index.html` |
| Contact Method | `.contact-method`, `.contact-method__icon`, `.contact-method__content`, `.contact-method__label`, `.contact-method__value` | `index.html` |
| Contact Social | `.contact__social-link` | `index.html` |
| Contact Form | `.contact-form`, `.contact-form__title` | `index.html` |
| Form Group | `.form-group`, `.form-group--error` | All forms |
| Form Label | `.form-label`, `.form-label__required` | All forms |
| Form Input | `.form-input`, `.form-textarea` | All forms |
| Form Error | `.form-error` | All forms |
| Form Success | `.form-success`, `.form-success--visible` | All forms |
| Form Hint | `.form-hint` | All forms |
| Form Honeypot | `.form-honeypot` | All forms |
| Form Submit | `.form-submit` | All forms |

### Workshop Page Specific
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Workshop Hero | `.uk-workshop-hero`, `.uk-workshop-badge`, `.uk-workshop-title`, `.uk-workshop-subtitle`, `.uk-workshop-meta`, `.uk-workshop-meta-item`, `.uk-workshop-actions` | `uk-visa-workshop.html` |
| Workshop Section | `.uk-workshop-section`, `.uk-workshop-section--alt`, `.uk-workshop-section-title` | `uk-visa-workshop.html` |
| Workshop List | `.uk-workshop-list` | `uk-visa-workshop.html` |
| Workshop Details | `.uk-workshop-details`, `.uk-workshop-detail`, `.uk-workshop-detail-icon`, `.uk-workshop-detail-text` | `uk-visa-workshop.html` |
| Workshop Form | `.uk-workshop-layout`, `.uk-workshop-form-wrapper`, `.uk-workshop-form-title` | `uk-visa-workshop.html` |
| Workshop Disclaimer | `.uk-workshop-disclaimer` | `uk-visa-workshop.html` |

### Footer Social
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Footer Social | `.footer__social`, `.footer__social-link` | All |
| Contact Social | `.contact__social-link` | `index.html`, `uk-visa-workshop.html` |

### Buttons
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Button Base | `.btn` | All |
| Button Variants | `.btn--primary`, `.btn--secondary`, `.btn--outline` | All |
| Button Sizes | `.btn--lg`, `.btn--sm` | All |

### Utility
| Component | Classes | Pages Used |
|-----------|---------|------------|
| Visually Hidden | `.visually-hidden`, `.sr-only` | All |
| Error Page | `.error-page`, `.error-page__code`, `.error-page__title`, `.error-page__description`, `.error-page__actions` | `404.html` |
| Thank You | `.thank-you`, `.thank-you__card`, `.thank-you__icon`, `.thank-you__title`, `.thank-you__message`, `.thank-you__actions`, `.thank-you__info`, `.thank-you__methods`, `.thank-you__method` | `thank-you.html` |

---

## Client-Side JavaScript Modules

### `public/js/main.js` (Shared)
| Function/Module | Responsibility | Exports |
|-----------------|----------------|---------|
| `initTheme()` | Load theme from localStorage/system | — |
| `updateThemeToggle()` | Update button ARIA/title | — |
| `toggleTheme()` | Switch theme, persist to localStorage | — |
| `openMenu()` / `closeMenu()` | Mobile menu toggle | — |
| Accordion handlers | Toggle accordion items, animate max-height | — |
| Smooth scroll | Anchor link smoothing, cross-page support | — |
| `updateActiveNav()` | Highlight active nav on scroll | — |
| Contact form validation | `validatePhone`, `formatPhone`, `validateForm` | — |
| Contact form submission | `fetch` to `/api/contact`, redirect on success | — |
| Lazy loading | IntersectionObserver for `img[data-src]` | — |
| Critical resource preload | Hero image preload on desktop | — |

### `public/js/uk-workshop.js` (Workshop Page)
| Function/Module | Responsibility | Exports |
|-----------------|----------------|---------|
| `WORKSHOP` config | Workshop metadata (title, date, price, etc.) | `window.WORKSHOP_CONFIG` |
| `validators` object | Field validation functions (name, phone, telegram, consent) | — |
| `normalizeTelegramUsername()` | Ensure `@` prefix | — |
| `formatPhoneForTelegram()` | Normalize to `+380XXXXXXXXX` | — |
| `setFieldError()` / `clearErrors()` | Error display helpers | — |
| `validateField()` / `validateForm()` | Per-field and full form validation | — |
| `buildTelegramMessage()` | Format HTML message for Telegram | — |
| `submitForm()` | `fetch` to `/api/contact` with `formType: "workshop"` | — |
| Real-time validation | Blur/input event handlers | — |
| Phone formatting | Input event strips non-digits | — |

---

## Design System Tokens (CSS Variables)

### Colors
| Token | Light Value | Dark Value | Usage |
|-------|-------------|------------|-------|
| `--brand-red` | `#CF0000` | — | Brand primary |
| `--brand-burgundy` | `#9D0109` | — | Brand hover |
| `--brand-primary` | `var(--brand-red)` | `#FF3333` | Primary actions |
| `--brand-primary-hover` | `var(--brand-burgundy)` | `#CC0000` | Primary hover |
| `--bg` | `#FFFFFF` | `#111111` | Page background |
| `--bg-alt` | `#F5F5F5` | `#1A1A1A` | Alternate sections |
| `--surface` | `#FFFFFF` | `#1A1A1A` | Cards, forms |
| `--text` | `#111111` | `#FFFFFF` | Primary text |
| `--text-secondary` | `#444444` | `#CCCCCC` | Secondary text |
| `--text-muted` | `#888888` | `#888888` | Muted text |
| `--border` | `#E8E8E8` | `#333333` | Borders |
| `--success` | `#059669` | — | Success states |
| `--error` | `#dc2626` | — | Error states |

### Spacing
`--space-xs: 4px` → `--space-3xl: 64px` (8 steps)

### Typography
`--font-sans`: System font stack
`--text-xs` (0.75rem) → `--text-4xl` (clamp 2.25-3.5rem)

### Border Radius
`--radius-sm: 6px` → `--radius-full: 9999px`

### Shadows
`--shadow-sm` → `--shadow-xl` (4 levels)

### Z-Index
`--z-dropdown: 100` → `--z-toast: 500`

---

## Test Components

| Test File | Coverage |
|-----------|----------|
| `theme-system.test.js` | CSS variables, dark mode blocks, hardcoded colors, footer contrast, transitions |
| `accordion-flags.test.js` | Flag emojis in triggers, emoji font stack, line-height, font-size, layout shift |
| `hero-variants.test.js` | 3 SVG variants exist, 560x420 viewBox, ≤50KB, brand colors, vector-only, referenced in HTML |
| `telegram-icon.test.js` | SVG exists, viewBox, `fill="currentColor"`, stroke-width, aria-labels, paper-plane paths |
| `workshop-page.test.js` | Page structure, meta tags, hero badges, sections, form fields, JS config, validation, banner, sitemap |
| `russian-audit.test.js` | No Russian user-visible text in 6 files |
| `logo-update.test.js` | Logo updates (not reviewed) |
| `team-removal.test.js` | Team member removal (not reviewed) |
| `experts-text.test.js` | Expert text content (not reviewed) |
| `privacy-fixes.test.js` | Privacy page fixes (not reviewed) |

---

## Asset Inventory

### Images (`public/images/`)
| File | Purpose | Formats |
|------|---------|---------|
| `logo.svg` | Main logo (header/footer) | SVG |
| `logo-white.svg` | White logo variant | SVG |
| `hero-variant-1/2/3.svg` | Hero illustration variants | SVG |
| `iryna.svg`, `anna.svg`, `iryna-anna.svg` | Team photos | SVG + AVIF/WebP/JPG |
| `icon-192.svg`, `icon-512.svg` | PWA icons | SVG |
| `telegram-icon.svg` | Telegram icon (footer/contact) | SVG |
| `og-home.png`, `og-workshop.png` | Open Graph images | PNG |
| `terrakot_white_80x80.jpg` | Favicon/Apple touch icon | JPG |

### Styles
| File | Purpose |
|------|---------|
| `public/css/style.css` | Complete design system (640+ lines) |

### Scripts
| File | Purpose |
|------|---------|
| `public/js/main.js` | Shared client logic |
| `public/js/uk-workshop.js` | Workshop page logic |

### Config
| File | Purpose |
|------|---------|
| `wrangler.jsonc` | Worker config |
| `package.json` | NPM config |
| `public/manifest.json` | PWA manifest |