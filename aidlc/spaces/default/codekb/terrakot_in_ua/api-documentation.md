# API Documentation — terrakot_in_ua

## Base URL
```
Production: https://terrakot.in.ua/api
Local:      http://localhost:8787/api
```

## Endpoints

### POST /api/contact

Submit contact form to Telegram group.

#### Request
```http
POST /api/contact
Content-Type: application/json

{
  "name": "Іван Петренко",
  "contact": "+380501234567",
  "message": "Хочу отримати візу до США...",
  "website": "",                    // Honeypot — must be empty
  "referrer": "https://terrakot.in.ua/",  // Added by client JS
  "timestamp": "2024-12-07T12:34:56.789Z", // Added by client JS
  "page": "/"                       // Added by client JS
}
```

#### Request Fields
| Field | Type | Required | Validation | Notes |
|-------|------|----------|------------|-------|
| `name` | string | ✅ | 1-100 chars, trimmed | User's name |
| `contact` | string | ❌ | 0-200 chars, trimmed | Phone (UA formats) or email |
| `message` | string | ✅ | 1-2000 chars, trimmed | User's message |
| `website` | string | ❌ | Honeypot — must be empty | Hidden field, bots fill it |
| `referrer` | string | auto | Added by client JS | Document referrer |
| `timestamp` | string | auto | Added by client JS | ISO 8601 |
| `page` | string | auto | Added by client JS | Current pathname |

#### Phone Validation (Server)
Accepts Ukrainian formats:
- `+380XXXXXXXXX` (e.g., `+380501234567`)
- `380XXXXXXXXX` (e.g., `380501234567`)
- `0XXXXXXXXX` (e.g., `0501234567`)

Spaces, dashes, parentheses stripped before validation.

#### Email Validation (Server)
Basic regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

#### Responses

**Success (200)**
```json
{ "ok": true }
```
- Honeypot filled → returns `ok: true` but **drops silently** (no Telegram send)
- Valid form → sends to Telegram, returns `ok: true`

**Validation Error (400)**
```json
{ "ok": false, "error": "Заповніть ім'я та повідомлення" }
```
- Missing `name` or `message`

**Server Error (500)**
```json
{ "ok": false, "error": "Форма тимчасово недоступна" }
```
- Missing `TELEGRAM_BOT_TOKEN` or `TELEGRAM_CHAT_ID` secrets

**Bad Gateway (502)**
```json
{ "ok": false, "error": "Не вдалося надіслати повідомлення" }
```
- Telegram API returned error

**Method Not Allowed (405)**
```text
Method Not Allowed
```
- Non-POST request

#### Telegram Message Format
```
📩 Нове повідомлення з terrakot.in.ua

👤 Ім'я: Іван Петренко
📞 Контакт: +380501234567

💬 Хочу отримати візу до США...
```

#### Rate Limiting
- **None implemented** in Worker
- Relies on Cloudflare WAF / Turnstile (not configured)
- Consider adding: KV-based rate limit or Cloudflare WAF rule

#### CORS
- Not explicitly configured
- Cloudflare Worker defaults apply
- Form submits from same origin (`terrakot.in.ua`)

#### Client-Side Integration (`public/js/main.js`)
```javascript
// FormData collected from form
// Extra fields added:
formData.set('referrer', document.referrer || 'direct');
formData.set('timestamp', new Date().toISOString());
formData.set('page', window.location.pathname);

// POST to /api/contact with JSON body
// Handles: loading spinner, field errors, success/error toast
```

## Secrets (Environment Variables)
| Secret | Source | Description |
|--------|--------|-------------|
| `TELEGRAM_BOT_TOKEN` | Cloudflare Dashboard / `wrangler secret put` | From @BotFather |
| `TELEGRAM_CHAT_ID` | Cloudflare Dashboard / `wrangler secret put` | Group ID (negative, e.g., `-1001234567890`) |

## Local Development
```bash
cd terrakot_in_ua
cp .dev.vars.example .dev.vars
# Edit .dev.vars with real values
npx wrangler dev
# Test: curl -X POST http://localhost:8787/api/contact -H "Content-Type: application/json" -d '{"name":"Test","contact":"test@test.com","message":"Test"}'
```

## Deployment
- **Automatic** on `git push` to `main`
- Cloudflare builds & deploys Worker + Pages
- Secrets configured in Dashboard → Settings → Variables and Secrets