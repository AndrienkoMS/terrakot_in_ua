# Requirements Analysis — Clarifying Questions

## Context
Project: **TerraKot website audit fixes** (express scope, minimal depth)
Input: 28 issues from reverse-engineering scan (14 automated + 14 manual review)
Goal: Fix all identified issues and deploy to production

---

### Q1: Prioritization — Fix all 28 issues in one release, or phase them?

The scan found 28 issues across 6 categories (4 Critical, 6 High, 9 Medium, 4 Low).
[Answer]: 
A. **All in one release** — Fix everything now, single deploy (Recommended for express scope)
B. **Phase 1: Critical + High only** (10 issues) — Deploy fast, Medium/Low in follow-up
C. **Phase by category** — Critical/High first, then Medium, then Low
D. **Custom selection** — I'll specify which issues to include
X. Other (please specify)

---

### Q2: Image strategy — Replace placeholder SVGs with real photos?

Issues #1, #2, #3, #17, #18: Hero image, team photos, apple-touch-icon, manifest icons are placeholder SVGs.
Manual review has real photos at `D:\Projects\Terrakot\inputs\img` and logo assets at `D:\Projects\Terrakot\inputs\logo`.
[Answer]: 
A. **Use real photos** — Add WebP/AVIF versions with srcset for hero + team; recolor logo from inputs/logo; convert icons to PNG
B. **Keep SVG, fix references only** — Change HTML `.jpg`→`.svg`, manifest `.png`→`.svg`; no new assets
C. **Hybrid** — Real photos for hero/team (WebP/AVIF), keep SVG for icons/logo
D. **Wait for client assets** — Don't add new images yet; just fix 404 references
X. Other (please specify)

---

### Q3: Contact form — Make `contact` field required on both client and server?

Issue #5: Server validates only `name` + `message`; client requires `contact` (phone/email). Issue #9 confirms this.
[Answer]: 
A. **Required everywhere** — Add server-side validation for `contact` (phone/email regex), keep client required (Recommended)
B. **Optional everywhere** — Remove client-side requirement, keep server optional
C. **Required client, optional server** — Keep current inconsistency (not recommended)
D. **Custom validation** — I'll specify exact phone/email validation rules
X. Other (please specify)

---

### Q4: Honeypot — Fix the broken spam protection?

Issue #15 (Critical): Honeypot logic appears correct in code but test shows it doesn't block — returns `ok: true` without sending to Telegram.
[Answer]: 
A. **Fix and verify** — Ensure honeypot blocks Telegram send, returns `ok: true` silently, add test (Recommended)
B. **Add Cloudflare Turnstile** — Replace honeypot with Turnstile (free, invisible)
C. **Both** — Honeypot + Turnstile for defense in depth
D. **Remove honeypot** — Rely on rate limiting + Turnstile only
X. Other (please specify)

---

### Q5: Cache-Control — Add proper caching headers via `_headers` file?

Issue #4: All static assets have `max-age=0, must-revalidate`. Should be `max-age=31536000, immutable` for versioned assets (CSS, JS, images), `max-age=0` only for HTML.
[Answer]: 
A. **Add _headers file** — Configure proper Cache-Control per asset type (Recommended)
B. **Keep current** — No caching changes (not recommended for performance)
C. **Use Cloudflare Page Rules** — Configure in dashboard instead of _headers
D. **Custom strategy** — I'll specify exact header rules
X. Other (please specify)

---

### Q6: Contact block — Apply all manual review changes?

Issue #20: Remove phone `+38 (050) 123-45-67`; email → `terrakot.ukraine@gmail.com`; Telegram → "TerraKot" with invite link `https://t.me/+8NzVRjpu8pw1NTJi`; update Telegram SVG icon from `inputs/logo/terrakot_bot_light.png`.
[Answer]: 
A. **Apply all changes** — Update contact block per manual review exactly (Recommended)
B. **Keep phone** — Remove phone from footer only, keep in contact section
C. **Custom contacts** — I'll specify exact contact info to use
D. **Defer contact changes** — Fix technical issues only, content changes later
X. Other (please specify)

---

### Q7: Footer — Fix white-on-white readability?

Issue #16 (Critical): Footer text is white on white background, content invisible.
[Answer]: 
A. **Fix contrast** — Adjust footer text/background colors per design system (Recommended)
B. **Redesign footer** — Full footer redesign with proper contrast
C. **Quick fix only** — Just change text color to readable contrast
X. Other (please specify)

---

### Q8: JSON-LD — Replace placeholder phone/email with real data?

Issue #8: LocalBusiness schema uses `telephone: "+380501234567"`, `email: "info@terrakot.in.ua"` placeholders.
[Answer]: 
A. **Use real contacts** — Update to `terrakot.ukraine@gmail.com` and actual phone if available (Recommended)
B. **Remove phone from JSON-LD** — Keep only email + website
C. **Keep placeholders** — Defer until real phone confirmed
X. Other (please specify)

---

### Q9: Analytics — Add tracking (GA4 / Plausible / Cloudflare Web Analytics)?

Issue #14: No analytics / error tracking configured. Original acceptance criteria mention Cloudflare Web Analytics / Plausible / GA4 decision needed.
[Answer]: 
A. **Cloudflare Web Analytics** — Free, privacy-friendly, no cookie banner needed (Recommended)
B. **Plausible** — Lightweight, privacy-first, paid
C. **GA4** — Full-featured, requires cookie consent banner
D. **None for now** — Add later when decision made
X. Other (please specify)

---

### Q10: Thank-you page — Create `/thank-you.html` for form success?

Issue #25: After form submit only toast message. For analytics, separate success page better.
[Answer]: 
A. **Create thank-you.html** — Simple page with success message, back link, analytics event (Recommended)
B. **Keep toast only** — No separate page
C. **Redirect to Telegram** — After submit, redirect to Telegram channel
X. Other (please specify)