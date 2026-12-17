# Architecture

## System Overview
Static business website hosted on Cloudflare Workers/Pages with a single Worker endpoint for form submissions to Telegram. Zero-cost serverless architecture.

```
┌─────────────────────────────────────────────────────────────────┐
│                      Cloudflare Edge Network                     │
│  ┌──────────────────┐         ┌─────────────────────────────┐  │
│  │  Static Assets   │         │       Worker (src/index.js)  │  │
│  │  (public/*)      │         │  - POST /api/contact         │  │
│  │  - HTML/CSS/JS   │         │  - Rate limiting (5/min/IP)  │  │
│  │  - Images/SVG    │         │  - Validation + Honeypot     │  │
│  │  - manifest.json │         │  - Telegram Bot API          │  │
│  └──────────────────┘         └──────────────┬──────────────┘  │
│         │                                     │                │
│         └────────────────┬────────────────────┘                │
│                          ▼                                     │
│              ┌─────────────────────┐                           │
│              │  Telegram Bot API   │                           │
│              │  (https://api.      │                           │
│              │   telegram.org)     │                           │
│              └─────────────────────┘                           │
└─────────────────────────────────────────────────────────────────┘
```

## Routing (wrangler.jsonc)
- `/api/*` → Worker code (`src/index.js`)
- Everything else → Static assets from `public/` via `env.ASSETS.fetch()`

## Interaction Diagrams

### Contact Form Submission Flow
```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Worker as Cloudflare Worker
    participant Telegram as Telegram Bot API
    participant Chat as Telegram Group

    User->>Browser: Fills contact form
    Browser->>Worker: POST /api/contact (JSON)
    Worker->>Worker: Rate limit check (5/min/IP)
    alt Rate limited
        Worker-->>Browser: 429 Too Many Requests
    else OK
        Worker->>Worker: Validate (honeypot, required fields)
        alt Validation failed
            Worker-->>Browser: 400 Bad Request
        else Valid
            Worker->>Telegram: POST sendMessage (chat_id, text)
            Telegram-->>Worker: 200 OK / Error
            alt Telegram OK
                Worker-->>Browser: 200 {ok: true}
                Browser->>User: Redirect to /thank-you.html
            else Telegram Error
                Worker-->>Browser: 502 Bad Gateway
            end
        end
    end
```

### Workshop Registration Flow
```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Worker as Cloudflare Worker
    participant Telegram as Telegram Bot API

    User->>Browser: Fills workshop form (name, phone, telegram, consent)
    Browser->>Worker: POST /api/contact {formType: "workshop", ...}
    Worker->>Worker: Rate limit + honeypot check
    Worker->>Worker: Validate (name ≥2, phone format, consent=true)
    Worker->>Telegram: POST sendMessage (HTML formatted workshop registration)
    Telegram-->>Worker: 200 OK
    Worker-->>Browser: 200 {ok: true}
    Browser->>User: Show success message (stay on page)
```

### Static Asset Serving
```mermaid
sequenceDiagram
    participant Browser
    participant Worker as Cloudflare Worker
    participant Assets as Static Assets Binding

    Browser->>Worker: GET / (or /uk-visa-workshop.html, etc.)
    Worker->>Assets: env.ASSETS.fetch(request)
    Assets-->>Browser: HTML/CSS/JS/Images
    Note over Browser: Theme toggle, forms,<br/>accordion run client-side
```

## Component Relationships

```
┌─────────────────────────────────────────────────────────────┐
│                      Cloudflare Worker                       │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    fetch(request, env)                   │ │
│  │  ┌─────────────────────┐  ┌───────────────────────────┐  │ │
│  │  │   /api/contact      │  │   /* (static assets)      │  │ │
│  │  │   handleContact()   │  │   env.ASSETS.fetch()      │  │ │
│  │  │                     │  │                           │  │ │
│  │  │  - Rate limiting    │  │  Serves:                  │  │ │
│  │  │  - Honeypot check   │  │  - index.html             │  │ │
│  │  │  - Validation       │  │  - uk-visa-workshop.html  │  │ │
│  │  │  - Telegram API     │  │  - privacy.html           │  │ │
│  │  └─────────────────────┘  │  - terms.html             │  │ │
│  │         │                 │  - 404.html               │  │ │
│  │         ▼                 │  - thank-you.html         │  │ │
│  │  ┌─────────────────┐      │  - css/style.css          │  │ │
│  │  │ Telegram Bot    │      │  - js/main.js             │  │ │
│  │  │ API Client      │      │  - js/uk-workshop.js      │  │ │
│  │  └─────────────────┘      │  - images/*               │  │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

| Source | Destination | Protocol | Data |
|--------|-------------|----------|------|
| Browser | Worker | HTTPS POST /api/contact | JSON (name, contact, message, formType, honeypot) |
| Worker | Telegram Bot API | HTTPS POST | JSON (chat_id, text, parse_mode) |
| Browser | Worker | HTTPS GET /* | Static asset requests |
| Worker | Browser | HTTPS | HTML/CSS/JS/Images |

## Security Boundaries
- **Secrets**: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — Cloudflare dashboard only (never in code/git)
- **Rate limiting**: In-memory Map per isolate (5 requests/minute/IP)
- **Honeypot**: Hidden `website` field — bots fill it, humans don't
- **CSP**: Not explicitly set (relies on Cloudflare defaults)
- **HTTPS**: Enforced by Cloudflare (custom domain)

## Deployment Architecture
```
Git push → Cloudflare Pages/Workers auto-build → Deploy to terrakot.in.ua
                              │
                              ▼
                    ┌─────────────────┐
                    │  Build Command  │
                    │  (no build step │
                    │   for static)   │
                    └─────────────────┘
```

## Patterns Used
- **Edge-first**: Worker runs at Cloudflare edge locations
- **Static-first**: HTML/CSS/JS served as static assets
- **API as Worker**: Single `/api/contact` endpoint
- **External notification**: Telegram Bot API (no database)
- **Client-side interactivity**: Vanilla JS (theme, menu, accordion, forms)
- **Progressive enhancement**: CSS-only mobile menu fallback