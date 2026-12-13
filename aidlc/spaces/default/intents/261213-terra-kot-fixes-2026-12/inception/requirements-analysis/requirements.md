# Requirements Analysis — TerraKot Website Fixes (2026-12-13)

## Source
- **Initial Request**: "Implement TerraKot website fixes: 1) Light/dark themes with brand colors via CSS variables, fix footer readability in dark mode 2) Fix country flag emojis not showing on desktop accordions 3) Generate 3 hero image variants for approval, redraw logo per brand colors 4) Add '10+ years experience' text to experts block 5) Replace stomach SVG with proper Telegram icon 6) Remove 'Our Team' block 7) Build Workshop page per TZ 8) Fix Russian text on privacy page + add confidentiality clause"
- **Brand Guidelines**: `task/Review/2026_12_13/terrakot_brand_colors_and_ui_guidelines.md`
- **Workshop TZ**: `task/Review/2026_12_13/uk-visa-workshop-tz.md`
- **CodeKB**: Reverse engineering scan of existing codebase

---

## Requirements

### FR-01: Light/Dark Theme System with Brand Colors
**Type**: Functional | **Priority**: Must Have | **Source**: Initial Request #1, Brand Guidelines §2-4

**Description**: Implement a complete light/dark theme system using CSS custom properties based on the TerraKot brand palette.

**Acceptance Criteria**:
- [ ] CSS custom properties defined in `:root` for all brand colors (Primary Red `#CF0000`, Deep Burgundy `#9D0109`, Charcoal Black `#111111`, Pure White `#FFFFFF`, Light Grey `#F5F5F5`, Soft Grey `#E8E8E8`)
- [ ] Dark theme variables defined in `[data-theme="dark"]` or `@media (prefers-color-scheme: dark)` with appropriate color inversions
- [ ] All existing components (buttons, cards, text, borders, backgrounds) use CSS variables instead of hardcoded HEX values
- [ ] Footer is readable in dark mode (currently white text on white background)
- [ ] Theme persists via `localStorage` and respects system preference
- [ ] Smooth transition between themes (no flash)
- [ ] Toggle control accessible in header (optional, for user override)

**Technical Notes**:
- Brand Guidelines §2: Define palette via CSS variables in main stylesheet
- Brand Guidelines §3: Follow color usage rules (white primary background, charcoal text, red for CTAs/accents)
- Current `css/style.css` already uses CSS custom properties — extend existing system

---

### FR-02: Fix Country Flag Emojis in Desktop Accordions
**Type**: Functional (Bug Fix) | **Priority**: Must Have | **Source**: Initial Request #2

**Description**: Country flag emojis (🇬🇧, 🇺🇸, 🇨🇦, 🇸🇬, 🇪🇺) in accordion triggers render on mobile but not on desktop.

**Acceptance Criteria**:
- [ ] All 5 country flags display correctly on desktop Chrome/Edge/Firefox
- [ ] All 5 country flags display correctly on mobile Safari/Chrome
- [ ] No layout shift when flags render
- [ ] Flags use native emoji (no image fallback needed)

**Technical Notes**:
- Current code in `index.html`: `<span>🇬🇧  Велика Британія (UK)</span>` inside `.accordion__trigger`
- Issue likely CSS-related (font-family, line-height, or `text-rendering` on desktop)
- Check `css/style.css` for accordion styles and font stack
- Ensure emoji font is available in font stack (system UI fonts)

---

### FR-03: Hero Image Variants for Approval
**Type**: Functional | **Priority**: Must Have | **Source**: Initial Request #3, Brand Guidelines §11

**Description**: Generate 3 hero image variants for the main page hero section, replacing current `hero-consultation.svg`.

**Acceptance Criteria**:
- [ ] 3 distinct SVG variants generated, each aligned with brand guidelines
- [ ] Variants use brand palette (Primary Red `#CF0000`, Deep Burgundy `#9D0109`, Charcoal `#111111`)
- [ ] Variants incorporate diagonal geometric motifs from business cards (Brand Guidelines §5)
- [ ] Variants are professional, minimal, travel/visa consultation themed
- [ ] Each variant fits existing hero layout (560×420, eager loading, high priority)
- [ ] Client selects one variant; selected variant replaces current image

**Technical Notes**:
- Current: `<img src="/images/hero-consultation.svg" alt="Ірина на консультації з клієнтом" class="hero__image" width="560" height="420" loading="eager" fetchpriority="high">`
- Brand Guidelines §5: Use diagonal red forms from business cards as decorative motifs
- Brand Guidelines §4: Minimalism, white space, clear typographic hierarchy, professional travel management brand feel
- No React/Vue/frameworks — vanilla SVG only

---

### FR-04: Logo Redraw per Brand Colors
**Type**: Functional | **Priority**: Must Have | **Source**: Initial Request #4, Brand Guidelines §6

**Description**: Redraw/replace current logo (`logo-white.svg`) using the actual TerraKot logo from `inputs/logo/` adapted to brand color scheme.

**Acceptance Criteria**:
- [ ] Logo from `D:\Projects\Terrakot\inputs\logo\` used as source
- [ ] Logo colors adapted to brand palette (Primary Red, Deep Burgundy, Charcoal, White)
- [ ] Logo proportions and element relationships preserved (Brand Guidelines §6)
- [ ] No filters, shadows, or effects that alter appearance (Brand Guidelines §6)
- [ ] Works on both light and dark backgrounds
- [ ] SVG format, optimized, 44×44 in header, 40×40 in footer

**Technical Notes**:
- Current: `<img src="/images/logo-white.svg" alt="" class="header__logo-img" width="44" height="44">` and footer `footer__logo-img` 40×40
- Brand Guidelines §6: Use existing logo without redrawing proportions/colors/arrangement; maintain visual consistency across website, business cards, Instagram
- Check `inputs/logo/` for source files

---

### FR-05: Add "10+ Years Experience" to Experts Block
**Type**: Functional | **Priority**: Must Have | **Source**: Initial Request #5

**Description**: Add text indicating the company was founded by specialists with 10+ years experience to the "Experts trusted by clients" block.

**Acceptance Criteria**:
- [ ] Text added: "Компанію засновано спеціалістами з досвідом 10+ років" (or similar Ukrainian phrasing)
- [ ] Text placed in experts block (near experts section)
- [ ] Styled consistently with existing design system
- [ ] Visible on all breakpoints

**Technical Notes**:
- Locate experts block in `index.html` (likely `#experts` or similar section)
- Add as subtitle or descriptive text below section heading

---

### FR-06: Replace Stomach SVG with Proper Telegram Icon
**Type**: Functional (Bug Fix) | **Priority**: Must Have | **Source**: Initial Request #6

**Description**: Footer Telegram link uses a stomach-shaped SVG path instead of proper Telegram icon.

**Acceptance Criteria**:
- [ ] Proper Telegram paper-plane icon SVG replaces current path
- [ ] Icon matches style of other footer social icons (20×20, `fill="currentColor"`)
- [ ] If Telegram group icon variant found, use that; otherwise standard Telegram icon
- [ ] `aria-label="Telegram канал TerraKot"` preserved

**Technical Notes**:
- Current: Complex stomach-like path in `footer__social-link` (lines 136-138 in privacy.html, similar in index.html)
- Replace with standard Telegram SVG: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.55v-1.78c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1.01.07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.57 9.57 0 0112 6.84c.85.004 1.7.115 2.5.337 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.69.92.69 1.85V21c0 .33.16.65.67.55C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/></svg>`
- Maintain 20×20 size, `fill="currentColor"`

---

### FR-07: Remove "Our Team" Block
**Type**: Functional | **Priority**: Must Have | **Source**: Initial Request #7

**Description**: Remove the entire "Our Team" section from the website as it shows only 2 people and looks insubstantial; expansion planned.

**Acceptance Criteria**:
- [ ] Entire "Our Team" section removed from `index.html`
- [ ] No broken anchor links (check footer nav, header nav for references)
- [ ] Layout flows naturally without the section
- [ ] No orphaned CSS/JS for team block

**Technical Notes**:
- Locate team section in `index.html` (likely `#team` or similar)
- Check footer navigation for "Наша команда" links
- Check `css/style.css` for team-specific styles (`.team`, `.team__card`, etc.) — remove or mark deprecated

---

### FR-08: Build UK Visa Workshop Page
**Type**: Functional | **Priority**: Must Have | **Source**: Initial Request #8, Workshop TZ

**Description**: Create a new page `uk-visa-workshop.html` for the "UK VISA: від анкети до подачі" workshop with registration form, plus a banner on the homepage hero.

**Acceptance Criteria**:

**Page (`uk-visa-workshop.html`)**:
- [ ] File created at `public/uk-visa-workshop.html`
- [ ] URL: `/uk-visa-workshop` (Cloudflare Workers/Pages routing)
- [ ] Uses `privacy.html` as template (head, header, footer, mobile menu, styles)
- [ ] `<title>`: "UK VISA: від анкети до подачі — онлайн-воркшоп 22 грудня 2026 | TerraKot"
- [ ] Meta description, canonical, viewport, Open Graph tags (no `noindex`)
- [ ] Hero: Title "UK VISA: від анкети до подачі", subtitle, badges (📅 22 грудня 2026 · 🕖 19:00 Київ · ⏱ 90 хв · 💻 Zoom), CTA button "Зареєструватися" → `#register`
- [ ] "Що буде на воркшопі" section with 5 bullet points
- [ ] "Деталі події" section with date, time, duration, format, price "$20 в гривневому еквіваленті"
- [ ] Registration form (`id="register"`) with fields: Full name (required), Phone (required, hint "Номер для зв'язку в Telegram"), Telegram username (optional, normalize to `@username`), Checkbox consent (required, link to `/privacy`)
- [ ] Disclaimer: informational/educational, no visa guarantee
- [ ] Footer with "На головну" link
- [ ] Workshop config object in JS: `WORKSHOP` with title, dateISO, dateText, dateShort, time, duration, format, priceText

**Homepage Banner**:
- [ ] Banner on first screen of `index.html` hero (desktop & mobile)
- [ ] Text: "🎓 Онлайн-воркшоп: UK VISA від анкети до подачі · 22 грудня 2026 →"
- [ ] Links to `/uk-visa-workshop`
- [ ] Accent style from brand palette, subtle shadow, visible but not ad-like
- [ ] Touch target ≥ 44px on mobile
- [ ] New classes prefixed `uk-workshop-`
- [ ] After 2026-12-22: hide or switch to "Запис воркшопу" (owner decision)

**Form Behavior**:
- [ ] Client-side validation with clear error messages
- [ ] Name: trim, normalize spaces
- [ ] Phone: required, plausible international format (digits, +, spaces, parentheses, dashes; ~7-15 digits), not restricted to +380
- [ ] Telegram username: optional, normalize to `@username` (5-32 chars, latin, digits, underscore)
- [ ] Submit: button disabled, "Надсилаємо…" indicator
- [ ] Success only after confirmed endpoint response
- [ ] Error: clear message, data preserved, retry allowed
- [ ] Duplicate protection: button disabled + "request in progress" flag
- [ ] Honeypot field (hidden), auto-reject if filled

**Telegram Integration**:
- [ ] Same private Telegram group as main contact form
- [ ] Same mechanism (Cloudflare Worker `/api/contact`)
- [ ] Message format:
```
🎓 НОВА РЕЄСТРАЦІЯ — UK VISA WORKSHOP

Подія: UK VISA: від анкети до подачі
Дата: 22.12.2026
Час: 19:00 (Київ)
Вартість: $20 в гривневому еквіваленті

Учасник:
Ім'я: [ім'я та прізвище]
Телефон: [номер телефону]
Telegram: [username або «не вказано»]

Статус: НОВА ЗАЯВКА — ОЧІКУЄ ОПЛАТИ
Час заявки: [дата й час]
```
- [ ] Bot token NOT in browser code
- [ ] Server-side validation: required fields, length, format, honeypot, basic rate limit
- [ ] No success shown if Telegram doesn't return `ok: true`

**Success Message**:
> **Дякуємо! Вашу заявку на UK VISA Workshop отримано. Ми зв'яжемося з вами в Telegram або за вказаним номером телефону та надішлемо посилання для оплати. Після підтвердження оплати ви отримаєте персональне посилання для входу в Zoom.**

**Technical Constraints** (Workshop TZ §10):
- [ ] Minimal changes to existing files: only `index.html` (banner), `privacy.html` (paragraph), shared CSS (new `uk-workshop-` prefixed classes)
- [ ] Form JS isolated (`uk-workshop.js` or separate function)
- [ ] No personal data in localStorage/sessionStorage/cookies
- [ ] No trackers/analytics
- [ ] Add to `sitemap.xml`
- [ ] Desktop: 2-column (info left, form right); Mobile: 1 column, form full width

---

### FR-09: Fix Russian Text on Privacy Page + Add Confidentiality Clause
**Type**: Functional (Bug Fix + Content) | **Priority**: Must Have | **Source**: Initial Request #9, Workshop TZ §8

**Description**: Fix Russian word "базы даних" → Ukrainian "бази даних" on privacy page, add confidentiality clause for form uploads, and update for workshop data collection.

**Acceptance Criteria**:
- [ ] Line 96 in `privacy.html`: "базы даних" → "бази даних"
- [ ] Full site scan for any other Russian content — fix all occurrences
- [ ] Add confidentiality clause after section 2.1 (Workshop TZ §8):
  > "Усі фотографії, скан-копії та документи, надані вами під час заповнення анкети, є суворо конфіденційними. Ми використовуємо ці матеріали виключно для перевірки даних та надання вам відповідних послуг. Ваші файли надійно зберігаються та не передаються, не продаються і не розголошуються третім особам."
- [ ] Add workshop data collection to section 2.1 (Workshop TZ §8):
  > "При реєстрації на воркшоп збираються ім'я, телефон і (необов'язково) Telegram username."
- [ ] Update "Останнє оновлення" date to current date
- [ ] Form collects no email — clarify if needed

**Technical Notes**:
- Current privacy.html line 96: "Дані з форми зберігаються в Telegram-групі та не експортуються в зовнішні **базы даних**."
- Search all HTML/JS/CSS files for Russian words: "базы", "данных", "политика", "конфиденциальности", etc.

---

### FR-10: Full Site Russian Content Audit
**Type**: Functional (Content Audit) | **Priority**: Should Have | **Source**: Initial Request #9 ("Відразу прогони весь сайт на наявність російськомовного контенту і виправ на українську, якщо знайдеш")

**Description**: Scan entire codebase for Russian language content and translate to Ukrainian.

**Acceptance Criteria**:
- [ ] All `.html`, `.js`, `.css`, `.json`, `.md` files scanned
- [ ] Any Russian text identified and translated to Ukrainian
- [ ] No Russian content remains in user-visible strings
- [ ] Technical identifiers (variable names, class names, IDs) unchanged

**Technical Notes**:
- Use search for common Russian words: "и", "в", "на", "с", "по", "для", "от", "до", "при", "как", "так", "также", "или", "но", "если", "то", "это", "данные", "база", "базы", "пользователь", "система", "сайт", "страница", "форма", "кнопка", "текст", "изображение", "файл", "папка", "проект", "код", "функция", "переменная", "класс", "объект", "массив", "строка", "число", "булево", "значение", "ключ", "ошибка", "успех", "загрузка", "сохранение", "удаление", "создание", "обновление", "чтение", "запись", "проверка", "валидация", "формат", "тип", "размер", "длина", "ширина", "высота", "цвет", "фон", "граница", "тень", "шрифт", "размер", "вес", "стиль", "выравнивание", "отступ", "поле", "рамка", "радиус", "переход", "анимация", "трансформация", "положение", "верх", "низ", "лево", "право", "центр", "блок", "элемент", "контейнер", "сетка", "флекс", "грид", "колонка", "ряд", "ячейка", "заголовок", "подзаголовок", "абзац", "список", "пункт", "ссылка", "изображение", "иконка", "логотип", "баннер", "герой", "подвал", "шапка", "меню", "навигация", "кнопка", "форма", "поле", "ввод", "выбор", "флажок", "переключатель", "радио", "селект", "опция", "группа", "лейбл", "плейсхолдер", "подсказка", "ошибка", "успех", "предупреждение", "информация", "подтверждение", "отмена", "сохранить", "удалить", "редактировать", "добавить", "создать", "загрузить", "скачать", "печать", "поделиться", "копировать", "вставить", "вырезать", "отменить", "повторить", "найти", "заменить", "выделить", "все", "ничего", "что-то", "кто-то", "где-то", "когда-то", "почему", "зачем", "как", "сколько", "который", "которая", "которое", "которые", "чей", "чья", "чье", "чьи", "мой", "твой", "свой", "наш", "ваш", "их", "его", "ее", "их", "себя", "себе", "собой", "себя", "себе", "собой"]

---

## Non-Functional Requirements

### NFR-01: Performance
- Lighthouse mobile ≥ 90 all categories (existing target)
- No new heavy libraries; vanilla JS/CSS only
- Hero image variants: SVG, optimized, ≤ 50KB each

### NFR-02: Accessibility
- WCAG 2.1 AA compliance maintained
- Visible focus states for all interactive elements
- Sufficient contrast in both light/dark themes
- ARIA labels preserved on all modified elements
- Touch targets ≥ 44px on mobile

### NFR-03: Security
- No bot token in client code (Workshop TZ §6)
- Honeypot on workshop form
- Server-side validation on `/api/contact`
- CSP headers maintained
- No personal data in localStorage/cookies

### NFR-04: Maintainability
- All new CSS classes prefixed `uk-workshop-`
- Workshop config in single JS object
- Brand colors via CSS variables (single source of truth)
- No framework dependencies added

### NFR-05: SEO
- Workshop page: indexable, proper meta tags, Open Graph
- Sitemap.xml updated with workshop URL
- Canonical URLs correct
- Structured data (JSON-LD) valid

---

## Traceability Matrix

| Requirement | Source | CodeKB Reference | Test Strategy |
|-------------|--------|------------------|---------------|
| FR-01 | Request #1, Brand Guidelines §2-4 | architecture.md (CSS system), technology-stack.md | Visual regression, theme toggle test, Lighthouse |
| FR-02 | Request #2 | component-inventory.md (accordion), code-structure.md | Cross-browser test (desktop/mobile) |
| FR-03 | Request #3, Brand Guidelines §5,11 | component-inventory.md (hero), architecture.md (assets) | Client approval gate, visual review |
| FR-04 | Request #4, Brand Guidelines §6 | component-inventory.md (logo), business-overview.md (brand) | Visual comparison with inputs/logo/ |
| FR-05 | Request #5 | component-inventory.md (experts block) | Content review |
| FR-06 | Request #6 | component-inventory.md (footer social), architecture.md | Visual review, icon comparison |
| FR-07 | Request #7 | component-inventory.md (team block), code-structure.md | Link check, layout flow test |
| FR-08 | Request #8, Workshop TZ | architecture.md (routing), api-documentation.md (Telegram), component-inventory.md (forms) | E2E test: banner click → page → form submit → Telegram |
| FR-09 | Request #9, Workshop TZ §8 | code-structure.md (privacy.html), business-overview.md | Content review, diff check |
| FR-10 | Request #9 | code-structure.md (all files) | Automated grep + manual review |

---

## Assumptions & Open Questions

### Assumptions
1. **A-01**: `inputs/logo/` contains usable logo source files (SVG/AI/PSD)
2. **A-02**: Existing `/api/contact` Worker can handle workshop form submissions with same Telegram group
3. **A-03**: Cloudflare Workers/Pages routing supports `/uk-visa-workshop` clean URL (no `.html`)
4. **A-04**: Brand Guidelines §6 "не перемальовування" means adapt colors only, not redesign logo
5. **A-05**: Workshop date 2026-12-22 is fixed; banner auto-hide logic optional per owner
6. **A-06**: No email field needed for workshop form (per TZ §5)
7. **A-07**: Current CSS design system in `css/style.css` is the single source for component styles

### Open Questions
1. **Q-01**: Should theme toggle be user-controllable (header button) or only system-preference based?
2. **Q-02**: For FR-03 hero variants — any specific imagery preferences (people, documents, abstract, landmarks)?
3. **Q-03**: For FR-04 logo — confirm `inputs/logo/` path and file format?
4. **Q-04**: Workshop form — should it reuse `/api/contact` endpoint with a `type: "workshop"` field, or separate endpoint?
5. **Q-05**: After 2026-12-22, should banner auto-hide via JS date check, or manual removal?
6. **Q-06**: Any other pages besides `privacy.html` need Russian content fixes (terms.html, 404.html, index.html)?

---

## Out of Scope
- New brand design (use existing guidelines)
- React/Vue/framework migration
- New Telegram bot or group
- Payment integration (manual monobank links per TZ §7)
- Zoom link automation (manual per TZ §7)
- Analytics/tracking addition
- Service Worker/PWA offline support
- Email collection for workshop
- Automated UAH currency conversion
- Multi-language support (Ukrainian only)