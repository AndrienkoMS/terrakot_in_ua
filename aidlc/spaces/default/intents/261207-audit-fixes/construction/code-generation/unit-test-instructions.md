# Unit Test Instructions — TerraKot Website Audit Fixes

## Test Strategy: Minimal (Express Scope)
- One test per requirement (happy path + 2 edge cases)
- No CI execution required
- Run locally with Node.js

---

## Test Files to Create

### 1. Worker Contact Handler Tests (`src/index.test.js`)
Test the `/api/contact` endpoint logic.

**Requirements covered**: FR4.1, FR4.3, FR12.1, NFR2.3, NFR2.4, NFR3.2

**Test Cases**:
```javascript
// TC-01: Valid submission with all required fields
// Input: { name: "Іван", contact: "+380501234567", message: "Test" }
// Expected: 200, { ok: true }, Telegram API called

// TC-02: Missing name field
// Input: { contact: "+380501234567", message: "Test" }
// Expected: 400, { ok: false, error: "Заповніть ім'я та повідомлення" }

// TC-03: Missing contact field (server-side required)
// Input: { name: "Іван", message: "Test" }
// Expected: 400, { ok: false, error: "Вкажіть телефон або email" }

// TC-04: Invalid email format
// Input: { name: "Іван", contact: "invalid-email", message: "Test" }
// Expected: 400, { ok: false, error: "Невірний формат email" }

// TC-05: Invalid phone format
// Input: { name: "Іван", contact: "123", message: "Test" }
// Expected: 400, { ok: false, error: "Невірний формат телефону" }

// TC-06: Honeypot filled (spam detection)
// Input: { name: "Іван", contact: "+380501234567", message: "Test", website: "spam" }
// Expected: 200, { ok: true }, Telegram API NOT called

// TC-07: Missing message field
// Input: { name: "Іван", contact: "+380501234567" }
// Expected: 400, { ok: false, error: "Заповніть ім'я та повідомлення" }

// TC-08: Rate limiting - 6th request from same IP
// Input: 6 rapid requests from same IP
// Expected: First 5: 200, 6th: 429 with retry-after header

// TC-09: Telegram API failure handling
// Input: Valid data, but Telegram returns error
// Expected: 502, { ok: false, error: "Не вдалося надіслати повідомлення" }

// TC-10: Missing secrets (TELEGRAM_BOT_TOKEN/CHAT_ID)
// Input: Valid data, env missing secrets
// Expected: 500, { ok: false, error: "Форма тимчасово недоступна" }
```

### 2. Client-Side Validation Tests (`public/js/main.test.js`)
Test the form validation functions.

**Requirements covered**: FR4.2, FR7.2, NFR4.3

**Test Cases**:
```javascript
// TC-01: validatePhone - valid Ukrainian formats
// Inputs: "+380501234567", "380501234567", "0501234567", "+38 (050) 123-45-67"
// Expected: all return true

// TC-02: validatePhone - invalid formats
// Inputs: "123", "+1234567890", "abc", ""
// Expected: all return false

// TC-03: formatPhone - normalizes to +380XXXXXXXXX
// Inputs: "0501234567" → "+380501234567", "380501234567" → "+380501234567"

// TC-04: validateForm - all valid
// Input: { name: "Іван", contact: "+380501234567", message: "Test" }
// Expected: {}

// TC-05: validateForm - missing name
// Input: { contact: "+380501234567", message: "Test" }
// Expected: { name: "Вкажіть ваше ім'я" }

// TC-06: validateForm - name too short
// Input: { name: "И", contact: "+380501234567", message: "Test" }
// Expected: { name: "Ім'я занадто коротке" }

// TC-07: validateForm - name too long (>100)
// Input: { name: "a".repeat(101), contact: "+380501234567", message: "Test" }
// Expected: { name: "Ім'я занадто довге (макс. 100 символів)" }

// TC-08: validateForm - missing contact
// Input: { name: "Іван", message: "Test" }
// Expected: { contact: "Вкажіть телефон або email" }

// TC-09: validateForm - invalid email
// Input: { name: "Іван", contact: "invalid", message: "Test" }
// Expected: { contact: "Невірний формат email" }

// TC-10: validateForm - invalid phone
// Input: { name: "Іван", contact: "123", message: "Test" }
// Expected: { contact: "Невірний формат телефону" }

// TC-11: validateForm - message too long (>2000)
// Input: { name: "Іван", contact: "+380501234567", message: "a".repeat(2001) }
// Expected: { message: "Повідомлення занадто довге (макс. 2000 символів)" }

// TC-12: validateForm - valid email in contact
// Input: { name: "Іван", contact: "test@example.com", message: "Test" }
// Expected: {}

// TC-13: showFieldError - sets aria attributes correctly
// TC-14: clearFieldError - removes aria attributes correctly
```

### 3. Image Optimization Tests (Manual Verification)
**Requirements covered**: FR2.1, FR2.2, NFR1.3

**Checklist**:
- [ ] Hero image has WebP/AVIF sources in `<picture>` element
- [ ] Team photos have WebP/AVIF sources in `<picture>` elements
- [ ] SVG fallbacks present
- [ ] `srcset` and `sizes` attributes present
- [ ] Images have proper `width`/`height` attributes
- [ ] Lazy loading on below-fold images (`loading="lazy"`)
- [ ] Preload on hero image for desktop

### 4. Accessibility Tests (Manual + Automated)
**Requirements covered**: FR7.1-7.6, NFR4.1-4.3

**Checklist**:
- [ ] Heading hierarchy: h1 → h2 → h3 (no skipped levels)
- [ ] Form `aria-describedby` points to hint on load, error ID when error exists
- [ ] Mobile menu works without JavaScript (CSS-only fallback)
- [ ] Accordion has `will-change: max-height`
- [ ] Flag emojis have proper spacing
- [ ] Expert count removed from "Who we are"
- [ ] Color contrast ratios ≥ 4.5:1 (footer text)
- [ ] All interactive elements keyboard accessible
- [ ] Focus visible styles present

### 5. SEO/Structured Data Tests
**Requirements covered**: FR6.1, FR6.2, FR13.1, NFR5.1-5.4

**Checklist**:
- [ ] JSON-LD LocalBusiness has correct email (`terrakot.ukraine@gmail.com`)
- [ ] JSON-LD has no telephone or valid telephone
- [ ] JSON-LD logo URL correct
- [ ] JSON-LD image URL correct
- [ ] Service schema for each visa direction (5 services)
- [ ] Sitemap.xml valid XML with all sections
- [ ] OG tags on all pages
- [ ] Twitter cards on all pages
- [ ] Canonical URLs on all pages

### 6. Security Header Tests
**Requirements covered**: FR11.1, NFR2.2, NFR2.5

**Checklist**:
- [ ] CSP has no `'unsafe-inline'`
- [ ] CSP has nonces/hashes for inline content
- [ ] X-Frame-Options: DENY
- [ ] X-Content-Type-Options: nosniff
- [ ] Referrer-Policy: strict-origin-when-cross-origin
- [ ] Permissions-Policy present
- [ ] Security headers present on all pages

### 7. Cache-Control Tests
**Requirements covered**: FR5.1, NFR1.1

**Checklist**:
- [ ] HTML: `max-age=0, must-revalidate`
- [ ] CSS/JS: `max-age=31536000, immutable`
- [ ] Images: `max-age=31536000, immutable`
- [ ] Fonts: `max-age=31536000, immutable`
- [ ] Manifest/sitemap/robots: `max-age=86400`

### 8. Contact Block Tests
**Requirements covered**: FR3.1-3.4

**Checklist**:
- [ ] No phone number anywhere on site
- [ ] Email is `terrakot.ukraine@gmail.com` everywhere
- [ ] Telegram link is `https://t.me/+8NzVRjpu8pw1NTJi` with label "TerraKot"
- [ ] Telegram icon styled to site colors
- [ ] LinkedIn profiles for Iryna and Anna present

---

## Running Tests

### Worker Tests
```bash
cd terrakot_in_ua
node --test src/index.test.js
```

### Client Validation Tests
```bash
cd terrakot_in_ua
node --test public/js/main.test.js
```

### Manual Checklist
Open each HTML file in browser and verify:
- Lighthouse mobile audit ≥ 90 all categories
- Form submission works in dev (`wrangler dev`)
- Honeypot blocks spam (fill website field, submit, check Telegram)
- Rate limiting works (6 rapid requests)
- Thank-you page displays after successful submit
- Cross-page anchor navigation works (privacy.html → #services)

---

## Test Coverage Summary

| Requirement | Test Type | Coverage |
|-------------|-----------|----------|
| FR1 | Manual | Image references |
| FR2 | Manual | WebP/AVIF, picture elements |
| FR3 | Manual | Contact info updates |
| FR4 | Unit (Worker + Client) | Validation, honeypot |
| FR5 | Manual | _headers verification |
| FR6 | Manual | JSON-LD, Service schema |
| FR7 | Manual + Automated | Accessibility |
| FR8 | Manual | Cross-page anchors |
| FR9 | Manual | Thank-you page flow |
| FR10 | Manual | Analytics script present |
| FR11 | Manual | CSP verification |
| FR12 | Unit (Worker) | Rate limiting |
| FR13 | Manual | Sitemap validation |
| NFR1 | Lighthouse | Performance audit |
| NFR2 | Unit + Manual | Security |
| NFR3 | Manual | Reliability |
| NFR4 | Manual | Accessibility |
| NFR5 | Manual | SEO |
| NFR6 | Process | Deploy verification |