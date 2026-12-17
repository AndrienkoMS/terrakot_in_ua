# API Documentation

## External APIs

### Telegram Bot API
**Base URL**: `https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/`

**Endpoints Used**:
- `POST /sendMessage` — Send form submissions to Telegram group

**Authentication**: Bot token in URL path (set via Cloudflare secret `TELEGRAM_BOT_TOKEN`)

**Request Format** (Contact Form):
```json
{
  "chat_id": "<TELEGRAM_CHAT_ID>",
  "text": "📩 Нове повідомлення з terrakot.in.ua\n\n👤 Ім'я: {name}\n📞 Контакт: {contact}\n\n💬 {message}",
  "disable_web_page_preview": true
}
```

**Request Format** (Workshop Registration):
```json
{
  "chat_id": "<TELEGRAM_CHAT_ID>",
  "text": "🇬🇧 <b>Реєстрація на воркшоп UK VISA</b>\n\n📋 <b>Воркшоп:</b> {title}\n📅 <b>Дата:</b> {date}\n🕖 <b>Час:</b> {time}\n💰 <b>Вартість:</b> {price}\n\n👤 <b>Ім'я:</b> {name}\n📞 <b>Телефон:</b> {phone}\n✈️ <b>Telegram:</b> {telegram}\n\n✅ <b>Згода на обробку даних:</b> Так\n\n#воркшоп #UK #віза #реєстрація",
  "parse_mode": "HTML",
  "disable_web_page_preview": true
}
```

**Response**:
```json
// Success
{ "ok": true, "result": { "message_id": 123, ... } }

// Error
{ "ok": false, "error_code": 400, "description": "Bad Request: chat not found" }
```

**Error Handling**: Worker logs error and returns 502 to client.

---

### Cloudflare Web Analytics (Optional)
**Script**: `https://static.cloudflareinsights.com/beacon.min.js`
**Token**: `YOUR_CF_ANALYTICS_TOKEN` (placeholder in HTML)
**Events Tracked**: `form_submit` (success)

---

## Internal API

### POST /api/contact
**Handler**: `src/index.js` → `handleContact()`

**Content-Type**: `application/json`

**Rate Limit**: 5 requests/minute per IP (CF-Connecting-IP header)
- Headers on all responses:
  - `X-RateLimit-Limit: 5`
  - `X-RateLimit-Remaining: <n>`
  - `X-RateLimit-Reset: <unix_timestamp>`
- On 429: `Retry-After: <seconds>`

---

#### Request: Contact Form (`formType: "contact"` or omitted)
```json
{
  "formType": "contact",
  "name": "Іван Петренко",
  "contact": "+380 50 123 45 67",
  "message": "Хочу отримати консультацію з візи до США",
  "website": "",                    // Honeypot (must be empty)
  "referrer": "https://google.com", // Added by client JS
  "timestamp": "2026-12-16T10:30:00.000Z",
  "page": "/"
}
```

**Validation Rules**:
| Field | Required | Rules |
|-------|----------|-------|
| `name` | Yes | 2-100 chars, trimmed |
| `contact` | Yes | Valid email OR Ukrainian phone (+380, 380, 0 formats) |
| `message` | No | Max 2000 chars |
| `website` | No | Must be empty (honeypot) |

**Phone Patterns Accepted**:
- `+380XXXXXXXXX` (12 digits with +)
- `380XXXXXXXXX` (11 digits)
- `0XXXXXXXXX` (10 digits)
- Spaces, dashes, parentheses ignored

---

#### Request: Workshop Registration (`formType: "workshop"`)
```json
{
  "formType": "workshop",
  "name": "Іван Петренко",
  "phone": "+380 50 123 45 67",
  "telegram": "@username",
  "consent": true,
  "workshopTitle": "UK VISA: від анкети до подачі",
  "workshopDate": "2026-12-22T19:00:00+02:00",
  "website": ""  // Honeypot
}
```

**Validation Rules**:
| Field | Required | Rules |
|-------|----------|-------|
| `name` | Yes | 2-100 chars, letters/spaces/apostrophes/hyphens only |
| `phone` | Yes | 10-12 digits after cleaning, Ukrainian format |
| `telegram` | No | `@?[\w.]{5,32}` (normalized to `@username`) |
| `consent` | Yes | Must be `true` |
| `website` | No | Must be empty (honeypot) |

---

#### Responses

**Success (200)**:
```json
{ "ok": true }
```
Plus rate limit headers.

**Client Behavior**: Redirects to `/thank-you.html` (contact) or shows inline success (workshop).

---

**Validation Error (400)**:
```json
{ "ok": false, "error": "Вкажіть ваше ім'я" }
```
Possible errors:
- `Вкажіть ваше ім'я` / `Ім'я занадто коротке`
- `Вкажіть телефон або email` / `Невірний формат email` / `Невірний формат телефону`
- `Вкажіть повідомлення`
- `Телефон обов'язковий` / `Введіть коректний український номер телефону`
- `Невірний формат Telegram username`
- `Необхідно погодитися з обробкою персональних даних`

---

**Rate Limited (429)**:
```json
{ "ok": false, "error": "Забагато запитів. Спробуйте пізніше." }
```
Headers: `Retry-After`, `X-RateLimit-Limit: 5`, `X-RateLimit-Remaining: 0`, `X-RateLimit-Reset`

---

**Server Error (500)**:
```json
{ "ok": false, "error": "Форма тимчасово недоступна" }
```
Cause: Missing `TELEGRAM_BOT_TOKEN` or `TELEGRAM_CHAT_ID` secrets.

---

**Telegram Error (502)**:
```json
{ "ok": false, "error": "Не вдалося надіслати повідомлення" }
```
Cause: Telegram API returned non-2xx.

---

**Method Not Allowed (405)**:
```
Method Not Allowed
```
Cause: Non-POST request to `/api/contact`.

---

**Bad Request (400)**:
```json
{ "ok": false, "error": "Невірний формат запиту" }
```
Cause: Invalid JSON body.

---

## Static Asset Routing
All non-`/api/*` paths served via `env.ASSETS.fetch(request)` from `./public/`:
- `GET /` → `public/index.html`
- `GET /uk-visa-workshop.html` → `public/uk-visa-workshop.html`
- `GET /css/style.css` → `public/css/style.css`
- `GET /js/main.js` → `public/js/main.js`
- `GET /images/*` → `public/images/*`
- etc.

**Headers**: Cloudflare sets cache headers automatically for static assets.

---

## Secrets Configuration
Set in Cloudflare Dashboard → Settings → Variables and Secrets:

| Secret | Description | Example |
|--------|-------------|---------|
| `TELEGRAM_BOT_TOKEN` | From @BotFather | `123456789:AAH...` |
| `TELEGRAM_CHAT_ID` | Group ID (negative) | `-1001234567890` |

**Never** commit to git or include in `wrangler.jsonc`.

---

## Local Development
```bash
cp .dev.vars.example .dev.vars
# Edit .dev.vars with real values
npx wrangler dev
# Site at http://localhost:8787
```