# API Documentation — TerraKot

## Overview

The TerraKot API is a single-endpoint REST API hosted on Cloudflare Workers. It handles contact form submissions with validation, rate limiting, and Telegram notification delivery.

**Base URL:** `https://terrakot.in.ua/api`
**Protocol:** HTTPS only
**Content-Type:** `application/json`
**Authentication:** None (public endpoint with honeypot + rate limiting)

## Endpoints

### POST /api/contact

Submit a contact form inquiry. Validates input, checks honeypot, enforces rate limits, and forwards to Telegram.

#### Request

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "name": "string (required, 2-100 chars)",
  "contact": "string (required, email or Ukrainian phone)",
  "message": "string (optional, max 2000 chars)",
  "website": "string (honeypot - must be empty)",
  "referrer": "string (auto-added by client)",
  "timestamp": "ISO8601 string (auto-added by client)",
  "page": "string (auto-added by client)"
}
```

**Field Details:**

| Field | Required | Type | Constraints | Validation |
|-------|----------|------|-------------|------------|
| `name` | Yes | string | 2-100 chars, trimmed | Min 2 chars, max 100 |
| `contact` | Yes | string | Email or UA phone, max 200 chars | Email regex OR Ukrainian phone patterns |
| `message` | No | string | Max 2000 chars | Length check only |
| `website` | No (honeypot) | string | Must be empty | If filled → silent 200 OK (bot trap) |
| `referrer` | Auto | string | `document.referrer` or `"direct"` | Pass-through |
| `timestamp` | Auto | string | `new Date().toISOString()` | Pass-through |
| `page` | Auto | string | `window.location.pathname` | Pass-through |

#### Ukrainian Phone Formats Accepted

| Format | Example | Regex |
|--------|---------|-------|
| International | `+380 50 123 45 67` | `^\+380\d{9}$` |
| Without + | `380501234567` | `^380\d{9}$` |
| National | `050 123 45 67` | `^0\d{9}$` |

*Spaces, dashes, parentheses are stripped before validation.*

#### Email Format

Standard RFC-compliant: `^[^\s@]+@[^\s@]+\.[^\s@]+$`

#### Responses

##### Success (200 OK)
```json
{
  "ok": true
}
```

**Headers:**
```
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 4
X-RateLimit-Reset: 1703000000
Content-Type: application/json
```

##### Validation Error (400 Bad Request)
```json
{
  "ok": false,
  "error: "Вкажіть ваше ім'я"
}
```

**Possible error messages (Ukrainian):**
- `"Вкажіть ваше ім'я"` — name missing
- `"Ім'я занадто коротке"` — name < 2 chars
- `"Вкажіть телефон або email"` — contact missing
- `"Невірний формат email"` — email regex failed
- `"Невірний формат телефону (наприклад: +380 50 123 45 67)"` — phone pattern failed
- `"Вкажіть повідомлення"` — message missing (server requires it despite client optional)
- `"Невірний формат запиту"` — invalid JSON

##### Rate Limited (429 Too Many Requests)
```json
{
  "ok": false,
  "error: "Забагато запитів. Спробуйте пізніше."
}
```

**Headers:**
```
Retry-After: 45
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1703000000
Content-Type: application/json
```

##### Server Error (500 Internal Server Error)
```json
{
  "ok": false,
  "error: "Форма тимчасово недоступна"
}
```
*Cause: Missing `TELEGRAM_BOT_TOKEN` or `TELEGRAM_CHAT_ID` secrets.*

##### Bad Gateway (502 Bad Gateway)
```json
{
  "ok": false,
  "error: "Не вдалося надіслати повідомлення"
}
```
*Cause: Telegram API returned non-2xx response.*

##### Method Not Allowed (405)
```
Method Not Allowed
```
*Non-POST requests to /api/contact.*

## Rate Limiting

**Algorithm:** Sliding window (1 minute), in-memory per Worker isolate
**Limit:** 5 requests per minute per IP
**Identification:** `CF-Connecting-IP` header (Cloudflare-provided real IP)
**Fallback:** `'unknown'` if header missing (all unknown IPs share bucket)

**Headers on all responses:**
| Header | Description |
|--------|-------------|
| `X-RateLimit-Limit` | Maximum requests per window (always `5`) |
| `X-RateLimit-Remaining` | Requests remaining in current window |
| `X-RateLimit-Reset` | Unix timestamp (seconds) when window resets |

**On 429:** Additional `Retry-After` header with seconds until reset.

**Limitations:**
- Per-isolate storage (not shared across Cloudflare edge nodes)
- Resets on isolate restart/deploy
- Sufficient for basic spam protection; not distributed

## Telegram Integration

### Message Format
```
📩 Нове повідомлення з terrakot.in.ua

👤 Ім'я: {name}
📞 Контакт: {contact}

💬 {message}
```

### Bot API Call
```
POST https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage
Content-Type: application/json

{
  "chat_id": "{TELEGRAM_CHAT_ID}",
  "text": "{formatted_message}",
  "disable_web_page_preview": true
}
```

### Required Secrets (Cloudflare Dashboard)
| Secret | Source | Format |
|--------|--------|--------|
| `TELEGRAM_BOT_TOKEN` | @BotFather | `123456789:AAH...` |
| `TELEGRAM_CHAT_ID` | Group ID | `-1001234567890` (negative) |

### Getting Chat ID
1. Add bot to target group
2. Send `/start@YourBotUsername` in group
3. Visit `https://api.telegram.org/bot<TOKEN>/getUpdates`
4. Find `"chat":{"id":-100...}`

## Client-Side Integration (public/js/main.js)

### Submission Flow
```javascript
const formData = new FormData(contactForm);
// Auto-add metadata
formData.set('referrer', document.referrer || 'direct');
formData.set('timestamp', new Date().toISOString());
formData.set('page', window.location.pathname);

// Phone normalization (client-side)
if (contact && !contact.includes('@')) {
  formData.set('contact', formatPhone(contact)); // +380XXXXXXXXX
}

const res = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(Object.fromEntries(formData.entries()))
});

const data = await res.json();

if (data.ok) {
  window.location.href = '/thank-you.html';  // Redirect on success
} else {
  showError(data.error);  // Inline error display
}
```

### Client-Side Validation (Mirror of Server)

**validateForm()** checks:
- name: required, 2-100 chars
- contact: required, email regex OR Ukrainian phone patterns
- message: optional, max 2000 chars

**Real-time UX:**
- `blur` event → validate single field, show inline error
- `input` event → clear error immediately on correction
- ARIA attributes: `aria-invalid`, `aria-describedby` pointing to error/hint
- Loading spinner on submit with disabled button

## Error Handling Strategy

### Server-Side (Worker)
| Scenario | HTTP Status | User Message | Logging |
|----------|-------------|--------------|---------|
| Invalid JSON | 400 | "Невірний формат запиту" | — |
| Honeypot filled | 200 | (silent success) | — |
| Name missing/short | 400 | Field-specific | — |
| Contact invalid | 400 | Field-specific | — |
| Message missing | 400 | "Вкажіть повідомлення" | — |
| Missing secrets | 500 | "Форма тимчасово недоступна" | `console.error` |
| Telegram API error | 502 | "Не вдалося надіслати повідомлення" | `console.error` + response body |
| Rate limited | 429 | "Забагато запитів. Спробуйте пізніше." | — |

### Client-Side (main.js)
- All errors displayed in `#form-status` (role="alert" for errors, role="status" for success)
- Field errors shown inline with `aria-live="polite"`
- Success → redirect to `/thank-you.html` (prevents resubmission on refresh)
- Network errors caught → friendly "Помилка мережі" message

## CORS Configuration

**From _headers:**
```
/api/*
  Access-Control-Allow-Origin: https://terrakot.in.ua
  Access-Control-Allow-Methods: POST, OPTIONS
  Access-Control-Allow-Headers: Content-Type
```

**Note:** Same-origin by design (form on same domain). CORS headers allow potential future cross-origin use.

## Security Considerations

1. **Honeypot** — Hidden `website` field traps bots (CSS `position: absolute; left: -9999px`)
2. **Rate limiting** — 5 req/min/IP mitigates spam/abuse
3. **Input sanitization** — `trim()`, `slice(maxLength)` on all fields
4. **No sensitive data in logs** — Only errors logged; form data not logged
5. **Secrets in environment** — Bot token & chat ID never in code or client
6. **CSP** — Restricts `connect-src` to `self` + `api.telegram.org` + `api.cloudflare.com`
7. **HTTPS only** — Cloudflare enforces TLS
8. **X-Frame-Options: DENY** — Prevents clickjacking

## Future API Extensions (Not Implemented)

| Endpoint | Purpose | Status |
|----------|---------|--------|
| `GET /api/health` | Health check for monitoring | Planned |
| `POST /api/contact` with Turnstile | Cloudflare Turnstile verification | Evaluating |
| `GET /api/services` | Machine-readable services list | Not needed (static) |
| Webhook endpoints | Telegram bot commands | Not needed |

## Testing the API

### Local Development
```bash
cd terrakot_in_ua
cp .dev.vars.example .dev.vars  # Fill real values
npx wrangler dev
# Test at http://localhost:8787/api/contact
```

### cURL Example
```bash
curl -X POST http://localhost:8787/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Тест Користувач",
    "contact": "+380501234567",
    "message": "Тестове повідомлення",
    "website": ""
  }'
```

### Expected Success Response
```json
{"ok":true}
```

### Production Test
```bash
curl -X POST https://terrakot.in.ua/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","contact":"test@example.com","message":"Test","website":""}'
```