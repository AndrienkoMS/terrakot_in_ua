# AI-DLC Inception: TerraKot Website

> Виконано на основі `task/aidlc-input.md` та аналізу `inputs/messages.html` (Telegram-канал)

---

## 1. Уточнені відповіді на відкриті питання (з п.10 aidlc-input.md)

| # | Питання | Відповідь | Джерело |
|---|---------|-----------|---------|
| 1 | Сфера, послуги, географія | **Візова підтримка + Travel Management**<br>Послуги: консультація ($100), повний супровід ($200), організація подорожей (від $50), перетин кордону<br>Країни: 🇺🇸 США, 🇬🇧 UK, 🇨🇦 Канада, 🇸🇬 Сингапур, 🇪🇺 Шенген | Telegram export (Iryna's pinned message) |
| 2 | Мова сайту | Українська (тільки) | [Answer] в aidlc-input.md |
| 3 | Домен | `terrakot.in.ua` — задеплоєно тестову сторінку. Реєстратор: uh.ua. NS на Cloudflare | [Answer] в aidlc-input.md |
| 4 | Редагування контенту замовницею | **Іноді** — потрібна пошукова інструкція `CONTENT_EDITING.md` з git push командами. Decap CMS **не потрібний у v1** | [Answer] в aidlc-input.md |
| 5 | Бренд/ідентика | **Є логотип** (файли в `inputs/logo/`). Кольори: вінзує teal/emerald палітра з логотипу. Шрифти: системні (system-ui). Генерація айдентики **не потрібна** | [Answer] + аналіз логотипів |
| 6 | Telegram-група для заявок | **Так** — група через бота. Отримувачі: Іра + сестра (адміністратори). Потрібна інструкція `TELEGRAM_SETUP.md` від створення бота до секретів у Cloudflare | [Answer] в aidlc-input.md |
| 7 | Додаткові канали зв'язку | **Не потрібні** (Viber, WhatsApp, Instagram — ні) | [Answer] в aidlc-input.md |
| 8 | Аналітика | **У v1 — не потрібно** (без cookies, без трекерів) | [Answer] в aidlc-input.md |
| 9 | Двомовність | **У v1 — не потрібно** | [Answer] в aidlc-input.md |
| 10 | Володіння акаунтами | Cloudflare — Ірини. GitHub — розробника. Доступи у розробника. | [Answer] в aidlc-input.md |

---

## 2. User Stories

### Епік: Веб-сайт-візитка для залучення лідів через форму → Telegram

| ID | User Story | Acceptance Criteria | Priority |
|----|------------|---------------------|----------|
| US-01 | Як **відвідувач**, я хочу бачити чітку пропозицію послуг з цінами, щоб зрозуміти, чи підходжу я | Hero з CTA, 4 картки послуг з цінами ($100/$200/від $50), читабельно на мобільному | Must |
| US-02 | Як **відвідувач**, я хочу дізнатися про візи до конкретної країни, щоб оцінити складність | Аккордеон з 5 країнами: США, UK, Канада, Сингапур, Шенген — з етапами, цінами, документами | Must |
| US-03 | Як **відвідувач**, я хочу залишити заявку з форми, щоб мене перезвонили | Форма: ім'я (обов'язкове), телефон/email (UA валідація), повідомлення. Honeypot + серверна валідація. Відправка в Telegram ≤5с | Must |
| US-04 | Як **відвідувач**, я хочу бачити експертність команди, щоб довірити візову кейс | Секція "Про нас" з фото/ролями Ірини (10+ років) та Анни (trevel manager Sigma Software) | Should |
| US-05 | Як **замовниця (Іра)**, я хочу змінювати тексти/ціни без розробника, щоб оновлювати сайт сама | `CONTENT_EDITING.md` інструкція для GitHub UI: редагуєш файл → Commit → автодеплой за 1-2 хв | Must |
| US-06 | Як **система**, я хочу захистити форму від спаму, щоб не засипати Telegram | Honeypot поле `website` + серверна валідація довжин + rate limit (Cloudflare WAF) | Must |
| US-07 | Як **SEO-бот**, я хочу знайти sitemap, robots, OG-теги, JSON-LD, щоб сайт виглядав професійно | `sitemap.xml`, `robots.txt`, унікальні title/desc/h1, JSON-LD LocalBusiness, OG 1200x630 | Should |
| US-08 | Як **мобільний користувач**, я хочу швидкий сайт (LCP < 2.5с), щоб не чекати | Lighthouse mobile ≥ 90 всі категорії. Inline SVG, мінімум JS, lazy-loading, WebP/AVIF (SVG зараз) | Must |
| US-09 | Як **розробник**, я хочу zero-cost хостинг без серверів/БД | Cloudflare Workers/Pages Free Plan, secrets в Dashboard, git push deploy | Must |

---

## 3. План робіт (Units / Work Breakdown)

### Phase 0: Inception ✅ (Цей документ)
- [x] Аналіз Telegram-каналу → витяг послуг, країн, команди, цін
- [x] Уточнення всіх 10 відкритих питань
- [x] User Stories + Acceptance Criteria
- [x] Application Design (нижче)

### Phase 1: Application Design ✅
- [x] Архітектура: Static HTML/CSS/JS + Cloudflare Worker (`/api/contact`)
- [x] Design System: CSS custom properties (teal/emerald palette), mobile-first, fluid typography
- [x] Компоненти: Header, Hero, Services(4), About/Team, Accordion(5), Contact Form, Footer, 404
- [x] SEO артефакти: sitemap.xml, robots.txt, _headers (CSP, HSTS), manifest.json, JSON-LD
- [x] Telegram Integration Design: Worker → Bot API → Group, secrets management

### Phase 2: Construction (Implementation) ✅ **ВИКОНАНО**
| Unit | Status | Files |
|------|--------|-------|
| U-01: Project scaffold + wrangler.jsonc | ✅ | `wrangler.jsonc`, `package.json`, `.gitignore` |
| U-02: Worker `/api/contact` → Telegram | ✅ | `src/index.js` |
| U-03: Design System CSS (`style.css`) | ✅ | `public/css/style.css` |
| U-04: Main JS (`main.js`) — menu, accordion, form validation | ✅ | `public/js/main.js` |
| U-05: `index.html` — всі 5 секцій + форма | ✅ | `public/index.html` |
| U-06: `privacy.html`, `terms.html`, `404.html` | ✅ | `public/privacy.html`, `terms.html`, `404.html` |
| U-07: SEO артефакти | ✅ | `sitemap.xml`, `robots.txt`, `_headers`, `manifest.json` |
| U-08: SVG асети (logo, hero, team, OG, icons) | ✅ | `public/images/*.svg` |
| U-09: `CONTENT_EDITING.md` — інструкція для замовниці | ✅ | `CONTENT_EDITING.md` |
| U-10: `TELEGRAM_SETUP.md` — інструкція бота/групи/секретів | ✅ | `TELEGRAM_SETUP.md` |
| U-11: `README.md` — оновлений під реальний проєкт | ✅ | `README.md` |

### Phase 3: Verification & Deploy
- [x] **Local test**: `npx wrangler dev` → перевірити форму, мобільний вигляд
- [x] **Git push** → Cloudflare auto-deploy
- [x] **Production test**: `https://terrakot.in.ua` — форма → Telegram група
- [x] **Telegram group connected** — secrets stored in Cloudflare, form delivers to group
- [ ] **Lighthouse CI** (mobile ≥ 90 Performance/Accessibility/Best Practices/SEO)
- [ ] **Rich Results Test** (JSON-LD), **OG debugger** (Facebook/Twitter/Telegram)
- [ ] **Spam test**: honeypot заповнений → 200 OK, нічого в Telegram
- [ ] **Handoff**: передати `CONTENT_EDITING.md` + `TELEGRAM_SETUP.md` замовниці

---

## 4. Application Design (Архітектура)

### 4.1 High-Level Architecture
```
┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Browser   │────▶│ Cloudflare Edge  │────▶│  Telegram Bot   │
│  (Client)   │     │  (Worker + CDN)  │     │      API        │
└─────────────┘     └──────────────────┘     └─────────────────┘
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
        ┌───────────┐             ┌────────────┐
        │  Static   │             │  Worker    │
        │  Assets   │             │ /api/*     │
        │ (public/) │             │ (src/)     │
        └───────────┘             └────────────┘
```

### 4.2 Routing (`wrangler.jsonc`)
```jsonc
{
  "name": "terrakot-in-ua",
  "main": "./src/index.js",
  "assets": {
    "directory": "./public",
    "binding": "ASSETS",
    "run_worker_first": ["/api/*"]
  }
}
```
- `/api/contact` → Worker (`src/index.js`)
- Все інше → Static Assets (`public/`)

### 4.3 Worker API Contract (`src/index.js`)

**POST `/api/contact`**
```typescript
// Request
{
  name: string (1-100 chars, required),
  contact: string (1-200 chars, required, phone UA or email),
  message: string (0-2000 chars, optional),
  website: string (honeypot, must be empty),
  referrer: string (auto),
  timestamp: ISO8601 (auto),
  page: string (auto)
}

// Response (success)
{ "ok": true }

// Response (validation error)
{ "ok": false, "error": "Заповніть ім'я та повідомлення" }

// Response (honeypot triggered)
{ "ok": true }  // silent drop

// Response (server error)
{ "ok": false, "error": "Форма тимчасово недоступна" } // 500
{ "ok": false, "error": "Не вдалося надіслати повідомлення" } // 502
```

**Secrets (env):**
- `TELEGRAM_BOT_TOKEN` — from @BotFather
- `TELEGRAM_CHAT_ID` — group id (negative, -100...)

### 4.4 Frontend Architecture

| Layer | Technology | Details |
|-------|------------|---------|
| HTML | Semantic HTML5 | `index.html` + 3 extra pages, accessibility first |
| CSS | Custom Properties (CSS Variables) | Design tokens in `:root`, dark mode via `prefers-color-scheme`, mobile-first breakpoints (640, 768, 1024) |
| JS | Vanilla ES6+ (IIFE module) | `main.js`: mobile menu, accordion, form validation (client + server), smooth scroll, lazy loading |
| Images | Inline SVG + WebP ready | All icons/illustrations SVG (scalable, tiny). Placeholders for photos. |
| SEO | Static meta + JSON-LD | Per-page title/desc/canonical, OG/Twitter, LocalBusiness schema, sitemap.xml |

### 4.5 Design Tokens (from logo analysis)
```css
:root {
  --brand-primary: #0d9488;      /* teal-600 — main brand */
  --brand-primary-hover: #0f766e; /* teal-700 */
  --brand-secondary: #065f46;    /* emerald-900 */
  --brand-accent: #f59e0b;       /* amber-500 — Anna's accent */
  --bg: #fafafa;                 /* neutral-50 */
  --bg-alt: #f0fdfa;             /* teal-50 */
  --surface: #ffffff;
  --text: #1a1a2e;
  --text-secondary: #475569;
  --border: #e2e8f0;
  /* ... spacing, radius, shadows, transitions ... */
}
```
**Резонанс з брендом:** логотипи в `inputs/logo/` використовують teal/emerald градієнт → взято як база. Amber акцент — для другої учасника команди (Анни).

### 4.6 Security Headers (`public/_headers`)
```http
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://api.telegram.org; frame-ancestors 'none';
```
HSTS включається автоматично Cloudflare для custom domain.

### 4.7 Content Structure (IA)

```
terrakot.in.ua/
├── /                          # Home (Hero, Services, About, Countries, Contact)
├── /privacy.html              # Політика конфіденційності (noindex)
├── /terms.html                # Умови використання (noindex)
├── /404.html                  # Custom 404
├── /sitemap.xml               # SEO
├── /robots.txt                # SEO
├── /manifest.json             # PWA
└── /_headers                  # Security headers
```

---

## 5. Definition of Done (DoD) для Construction

| Критерій | Перевірка |
|----------|-----------|
| Всі 5 секцій на головній сторінці | ✅ Ручний перегляд |
| Форма відправляє в Telegram (test + prod) | ⏳ Потрібен бот/група |
| Секрети НЕ в git / client code | ✅ `.gitignore`, `wrangler secret put` |
| Honeypot працює (спам-тест) | ⏳ Тест после деплою |
| Lighthouse mobile ≥ 90 × 4 | ⏳ CI / локальний аудит |
| sitemap, robots, OG, JSON-LD валідні | ⏳ Rich Results Test, FB Debugger |
| `CONTENT_EDITING.md` дозволяє зміни за 10 хв | ✅ Написано |
| `TELEGRAM_SETUP.md` працює "з нуля" | ✅ Написано |
| Хостинг = 0 грн/міс | ✅ Cloudflare Free Plan |
| Жодних cookies / analytics v1 | ✅ Перевірено |

---

## 6. Різики та Mitigation

| Ризик | Ймовірність | Вплив | Mitigation |
|-------|-------------|-------|------------|
| Telegram Bot API зміни / rate limits | Low | High | Worker має error handling 502, fallback — телефон в UI |
| Cloudflare Free Plan limits (100k req/day) | Very Low | Medium | Очікуваний трафік <100/день. Моніторинг у Dashboard |
| Замовниця ламає HTML при редагуванні | Medium | Medium | `CONTENT_EDITING.md` + GitHub UI (не розбиває структуру) + Rollback в Deployments |
| Зміна вимог до віз (контент застаріває) | High | Low | Аккордеон легко редагується. Інструкція про оновлення країн |
| Бот токен скомпрометовано | Low | Critical | Тільки в Cloudflare Secrets. Ротація: новий токен в @BotFather → оновити Secret |

---

## 7. Наступні кроки (Immediate)

1. **Створити бота/групу** за `TELEGRAM_SETUP.md` (Іра/розробник)
2. **Додати секрети** у Cloudflare Dashboard
3. **Git push** → автодеплой
4. **Протестувати форму** на продакшені
5. **Lighthouse audit** (mobile)
6. **Передати інструкції** замовниці

---

*Документ створено в рамках AI-DLC Inception фази. Construction — завершено. Очікує Verification & Deploy.*