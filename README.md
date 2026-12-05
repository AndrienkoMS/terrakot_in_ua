# terrakot.in.ua — сайт на Cloudflare Workers

Статичний сайт + форма зворотного зв'язку, яка надсилає повідомлення в Telegram-групу.
Роздається воркером `dry-limit-0d7c` і доступний на `https://terrakot.in.ua`.

## Структура

```
.
├── wrangler.jsonc        # конфіг деплою (name = dry-limit-0d7c)
├── src/
│   └── index.js          # обробка POST /api/contact -> Telegram
├── public/               # увесь статичний контент сайту
│   └── index.html
├── .dev.vars.example     # приклад локальних секретів
└── .gitignore
```

- `/api/*` → виконується код воркера (`src/index.js`).
- Усе інше → віддається як статика з `public`.

## Секрети (обов'язково)

Форма працює лише якщо задані два секрети:

| Name | Що це |
|---|---|
| `TELEGRAM_BOT_TOKEN` | токен бота від [@BotFather](https://t.me/BotFather) |
| `TELEGRAM_CHAT_ID` | id групи (від'ємний, напр. `-1001234567890`) |

Додати через дашборд: **Settings → Variables and Secrets → Add → Secret**.
Або через CLI:

```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
```

## Як дізнатися TELEGRAM_CHAT_ID

1. Додайте бота в групу.
2. Напишіть у групі `/start@ВашBotUsername`.
3. Відкрийте `https://api.telegram.org/bot<ТОКЕН>/getUpdates` і знайдіть `"chat":{"id":-100...}`.

## Перший запуск

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<ВАШ-ЛОГІН>/<РЕПО>.git
git push -u origin main
```

## Підключення до Cloudflare (один раз)

1. Workers & Pages → воркер `dry-limit-0d7c` → **Settings → Builds**.
2. **Connect** → авторизуйте GitHub → оберіть репозиторій, гілка `main`.
3. Build command — порожній. Deploy command — `npx wrangler deploy`.
4. **Save and Deploy**.

## Локальна розробка

```bash
cp .dev.vars.example .dev.vars   # заповніть реальними значеннями
npx wrangler dev
```

Сайт буде на `http://localhost:8787`.

## Оновлення контенту

```bash
# змініть файли в public/ або src/
git add .
git commit -m "Оновив сторінку"
git push
```

Cloudflare автоматично перебудує й задеплоїть сайт за ~1–2 хвилини.
Історія деплоїв і відкат — у вкладці **Deployments** воркера.

## Важливо

- `name` у `wrangler.jsonc` **мусить** дорівнювати `dry-limit-0d7c` — інакше білд впаде.
- Custom domain `terrakot.in.ua` уже прив'язаний до воркера; змінювати нічого не треба.
- Ніколи не комітьте `.dev.vars` — він у `.gitignore`.
- Секрети задаються в дашборді/через `wrangler secret put`, **не** у `wrangler.jsonc`.
