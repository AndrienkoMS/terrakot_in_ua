# terrakot.in.ua — сайт на Cloudflare Workers

Статичний сайт + форма зворотного зв'язку, яка надсилає повідомлення в Telegram-групу.
Роздається воркером `terrakot-in-ua` і доступний на `https://terrakot.in.ua`.

## Структура проєкту

```
terrakot_in_ua/
├── wrangler.jsonc        # конфіг деплою (name = dry-limit-0d7c)
├── src/
│   └── index.js          # обробка POST /api/contact -> Telegram
├── public/               # увесь статичний контент сайту
│   ├── index.html        # головна сторінка (Hero, Послуги, Про нас, Країни, Контакти)
│   ├── privacy.html      # політика конфіденційності
│   ├── terms.html        # умови використання
│   ├── 404.html          # кастомна сторінка 404
│   ├── sitemap.xml       # карта сайту для SEO
│   ├── robots.txt        # інструкції для пошукових ботів
│   ├── _headers          # security headers (CSP, HSTS, etc.)
│   ├── manifest.json     # PWA manifest
│   ├── css/
│   │   └── style.css     # всі стилі (design system, mobile-first)
│   ├── js/
│   │   └── main.js       # логіка: меню, акордеон, форма, валідація
│   └── images/           # логотипи, ілюстрації, OG-зображення, іконки
├── .dev.vars.example     # приклад локальних секретів
├── .gitignore
├── CONTENT_EDITING.md    # інструкція для нетехнічної людини: як міняти контент
├── TELEGRAM_SETUP.md     # інструкція: налаштування бота та групи з нуля
└── README.md             # цей файл
```

- `/api/*` → виконується код воркера (`src/index.js`).
- Усе інше → віддається як статика з `public/`.

## Секрети (обов'язково) ✅ **Налаштовано**

Форма працює лише якщо задані два секрети в Cloudflare Dashboard:

| Name | Що це | Статус |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | токен бота від [@BotFather](https://t.me/BotFather) | ✅ Додано |
| `TELEGRAM_CHAT_ID` | id групи (від'ємний, напр. `-1001234567890`) | ✅ Додано |

> **Telegram-група підключена та працює.** Заявки з форми надходять у групу.

Додати через дашборд: **Settings → Variables and Secrets → Add → Secret**.
Або через CLI:
```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
```

Детальна інструкція: [`TELEGRAM_SETUP.md`](TELEGRAM_SETUP.md) — від створення бота до тестування форми.

## Як дізнатися TELEGRAM_CHAT_ID

1. Додайте бота в групу.
2. Напишіть у групі `/start@ВашBotUsername`.
3. Відкрийте `https://api.telegram.org/bot<ТОКЕН>/getUpdates` і знайдіть `"chat":{"id":-100...}`.

## Перший запуск (якщо репозиторій ще не існує)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<ВАШ-ЛОГІН>/terrakot_in_ua.git
git push -u origin main
```

## Підключення до Cloudflare (один раз)

1. Workers & Pages → воркер `terrakot-in-ua` → **Settings → Builds**.
2. **Connect** → авторизуйте GitHub → оберіть репозиторій `terrakot_in_ua`, гілка `main`.
3. Build command — порожній. Deploy command — `npx wrangler deploy`.
4. **Save and Deploy**.

## Локальна розробка

```bash
cd terrakot_in_ua
cp .dev.vars.example .dev.vars   # заповніть реальними значеннями
npx wrangler dev
```

Сайт буде на `http://localhost:8787`.

## Оновлення контенту

### Для нетехнічної людини (через GitHub UI)
Дивіться [`CONTENT_EDITING.md`](CONTENT_EDITING.md) — покрокова інструкція зі скріншотами.

### Для розробника (через git CLI)
```bash
# змініть файли в public/ або src/
git add .
git commit -m "Оновив сторінку: змінив ціни та контакти"
git push
```

Cloudflare автоматично перебудує й задеплоїть сайт за ~1–2 хвилини.
Історія деплоїв і відкат — у вкладці **Deployments** воркера `terrakot-in-ua`.

## Важливі обмеження

- `name` у `wrangler.jsonc` **мусить** дорівнювати `terrakot-in-ua` — інакше білд впаде.
- Custom domain `terrakot.in.ua` уже прив'язаний до воркера; змінювати нічого не треба.
- Ніколи не комітьте `.dev.vars` — він у `.gitignore`.
- Секрети задаються в дашборді/через `wrangler secret put`, **не** у `wrangler.jsonc`.

## Особливості реалізації

- **Mobile-first**, адаптивна верстка, Lighthouse ≥ 90
- **SEO**: унікальні title/description/h1, JSON-LD LocalBusiness, OG/Twitter cards, sitemap.xml, robots.txt
- **Форма**: honeypot + серверна валідація (ім'я, телефон UA формат, email), UX стани (loading/success/error)
- **Безпека**: CSP, HSTS, X-Content-Type-Options, Referrer-Policy через `_headers`
- **Продуктивність**: inline SVG іконки, мінімум JS (тільки `main.js`), lazy-loading зображень
- **Доступність**: семантика, контраст, focus-visible, aria-live для статусу форми
- **Жодних cookies / трекерів / analytics у v1**

## Файли для передачі замовниці

| Файл | Призначення |
|---|---|
| `CONTENT_EDITING.md` | Як змінювати тексти, ціни, фото через GitHub (без коду) |
| `TELEGRAM_SETUP.md` | Як створити бота, групу, отримати ключі, підключити до Cloudflare |

## Хостинг та вартість

- **Cloudflare Workers/Pages Free Plan** — 0 грн/міс
- Обмеження free plan: 100k запитів/день, 10ms CPU/запит — достатньо для очікуваного трафіку (<100 відвідувань/добу)
- Домен: `terrakot.in.ua` (реєстратор uh.ua, NS на Cloudflare)
- Опціонально: пошта на домені через Zoho Mail Free / Google Workspace