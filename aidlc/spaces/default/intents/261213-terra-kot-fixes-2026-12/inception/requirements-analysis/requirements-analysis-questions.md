# Requirements Analysis — Questions for Approval

**Stage**: requirements-analysis
**Intent**: 261213-terra-kot-fixes-2026-12
**Date**: 2026-12-13

---

## Questions Requiring Your Input

### Q-01: Theme Toggle Control
**Should the light/dark theme be user-controllable via a toggle button in the header, or only follow system preference (`prefers-color-scheme`)?**

- **A. System preference only** — No toggle; site respects OS/browser setting automatically
- **B. System preference + manual toggle** — Header button to override (persists in localStorage)
- **C. Manual toggle only** — User chooses; no auto-detection
- **X. Other** — Specify

[Answer]: A

---

### Q-02: Hero Image Variants — Imagery Direction
**For the 3 hero image variants (FR-03), what imagery direction do you prefer? The brand guidelines mention "professional travel management brand, not typical tourist site with excess photos."**

- **A. Abstract/Geometric** — Diagonal red motifs, minimal shapes, brand patterns from business cards
- **B. Professional Consultation Scene** — Stylized illustration of consultant + client (abstract, not photo)
- **C. Document/Process Focus** — Visa documents, checklist, passport, stamps — stylized
- **D. Mixed** — One of each above
- **X. Other** — Specify

[Answer]: B

---

### Q-03: Logo Source Confirmation
**Confirm the logo source files at `D:\Projects\Terrakot\inputs\logo\` — what format(s) are available?**

- **A. SVG** — Vector, ready to recolor
- **B. AI/PSD** — Editable source, need export
- **C. PNG only** — Raster, will need tracing/recreation
- **D. Multiple formats** — Will check
- **X. Other** — Specify path/format

[Answer]: X - SVG for quick changes and PNG for site usage. Put in some subfolder

---

### Q-04: Workshop Form Endpoint
**Should the workshop registration form reuse the existing `/api/contact` Worker endpoint with a `type: "workshop"` field, or use a separate endpoint?**

- **A. Reuse `/api/contact`** — Add `formType: "workshop"` field; Worker routes to same Telegram group with workshop message format
- **B. Separate endpoint** — `/api/workshop` (new Worker route); same Telegram group
- **C. Client-side only** — Direct Telegram Bot API from browser (NOT RECOMMENDED — exposes token)
- **X. Other** — Specify

[Answer]: A

---

### Q-05: Workshop Banner Post-Date Behavior
**After 2026-12-22, what should happen to the homepage banner?**

- **A. Auto-hide via JS date check** — Banner disappears automatically after date passes
- **B. Switch to "Запис воркшопу"** — Banner text changes to "Recording available" linking to workshop page
- **C. Manual removal** — Owner removes via code change when ready
- **X. Other** — Specify

[Answer]: A

---

### Q-06: Russian Content Scope
**Besides `privacy.html` (known "базы даних" → "бази даних"), should I scan and fix Russian content in these files too?**

- `index.html` — Main landing page
- `terms.html` — Terms of service
- `404.html` — Error page
- `js/main.js` — Client JavaScript (toasts, messages, validation text)
- `css/style.css` — CSS (unlikely but possible in content properties)
- `manifest.json` — PWA manifest
- `sitemap.xml` — Sitemap

- **A. Yes, scan all** — Full audit of all user-visible strings
- **B. Only privacy.html + terms.html** — Legal pages only
- **C. Only privacy.html** — Known issue only
- **X. Other** — Specify files

[Answer]: X - all html files + sitemap.xml

---

### Q-07: "10+ Years Experience" Text Placement
**Where exactly should the "10+ years experience" text go in the experts block?**

- **A. Below section heading** — As subtitle: "Компанію засновано спеціалістами з досвідом 10+ років"
- **B. In each expert card** — Small badge/line per expert
- **C. As separate line in footer brand** — Near "Професійні консультації з віз..."
- **X. Other** — Specify location and exact Ukrainian phrasing

[Answer]: X - локанічно додай в ось цей блок:
```
<p class="about__text">TerraKot — це дві професіоналки з 10+ роками досвіду в міжнародних подорожах, travel management та візовій підтримці. Ми не просто заповнюємо анкети — ми будуємо стратегію успіху для кожного клієнта.</p>
```

---

### Q-08: Telegram Icon Style
**For the footer Telegram icon replacement (FR-06), which style?**

- **A. Standard paper-plane** — Classic Telegram icon (as in LinkedIn icons nearby)
- **B. Group icon variant** — Paper-plane with 3 dots/group indicator (if exists in brand assets)
- **C. Match LinkedIn style** — Same weight/stroke as LinkedIn SVGs (20×20, fill="currentColor")
- **X. Other** — Specify or provide SVG

[Answer]: X - варіант "B", але при цьому щоб воно матчилось з LinkedIn

---

## How to Answer

**Options:**
1. **Guide me** — I'll walk through each question interactively here
2. **I'll edit the file** — You fill in `[Answer]:` tags directly in this file
3. **Chat** — Discuss freely; I'll extract decisions

**To proceed:** Reply with your preferred answer mode, then your answers (option letters or "X" with details).

---

## Answer Mode Selection

**How would you like to answer these questions?**

- **Guide me** — Walk through each question interactively here
- **I'll edit the file** — Fill in `[Answer]:` tags directly in this file
- **Chat** — Discuss freely; I'll extract decisions

[Answer Mode]: