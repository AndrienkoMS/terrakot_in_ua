# Change Requests — TerraKot Website

> **Purpose:** Track change requests from client/stakeholders with progress updates.
> **Location:** Project root (committed to git)
> **Naming:** `CHANGES.md` for the first/primary file; subsequent files: `CHANGES-<slug>.md`

---

## File Structure Template

```markdown
# Change Request: <Short Title>

**ID:** CR-<YYYYMMDD>-<NN>          # e.g., CR-20241206-01
**Date:** 2024-12-06
**Author:** <Name / Role>            # e.g., "Iryna (client)"
**Status:** Open | In Progress | Done | Blocked | Deferred
**Priority:** High | Medium | Low
**Target:** v1.x | Next Sprint | Backlog

---

## Description

**What needs to change:**
<Clear description of the requested change>

**Why (business reason):**
<Context: user feedback, analytics, new requirement, etc.>

**Current behavior:**
<What happens now>

**Desired behavior:**
<What should happen after the change>

---

## Scope & Impact

| Area | Affected? | Notes |
|------|-----------|-------|
| Home page (`public/index.html`) | Yes/No | |
| Legal pages (`privacy.html`, `terms.html`) | Yes/No | |
| Contact form / Worker (`src/index.js`) | Yes/No | |
| Styles (`public/css/style.css`) | Yes/No | |
| JS (`public/js/main.js`) | Yes/No | |
| SEO (`sitemap.xml`, `robots.txt`, JSON-LD) | Yes/No | |
| Assets (SVGs, images) | Yes/No | |
| Config (`wrangler.jsonc`, `_headers`) | Yes/No | |
| Docs (`README.md`, `CONTENT_EDITING.md`) | Yes/No | |

**Breaking changes:** Yes/No — If yes, describe migration needed

---

## Acceptance Criteria

- [ ] <Criterion 1 — testable, verifiable>
- [ ] <Criterion 2>
- [ ] <Criterion 3>

---

## Progress Log

> **Convention:** Each entry starts with date and status emoji.
> **Author:** Human entries = plain text. AI entries = prefixed with `🤖`

### 2024-12-06 — 🟢 Open
**Human:** Request created. <Details...>

### 2024-12-06 — 🟡 In Progress
**🤖:** Started implementation. <What was done>

### 2024-12-06 — 🟢 Done
**🤖:** Completed. Deployed via git push. Verified at https://terrakot.in.ua
**Human:** ✅ Approved / ❌ Needs revision: <details>

### 2024-12-06 — 🔴 Blocked
**🤖:** Blocked on <dependency>. Waiting for <info/access/decision>.

### 2024-12-06 — ⏸ Deferred
**Human:** Moved to backlog. Reason: <reason>. Revisit: <date/condition>.

---

## Implementation Notes (AI-filled)

**Files changed:**
- `path/to/file1.ext` — <what changed>
- `path/to/file2.ext` — <what changed>

**Commits:**
- `<short-sha>` — <commit message>

**Deployment:**
- Preview: `https://<hash>.terrakot.pages.dev`
- Production: `https://terrakot.in.ua` (after merge to main)

**Testing done:**
- [ ] Local `npx wrangler dev`
- [ ] Production form → Telegram
- [ ] Mobile responsive check
- [ ] Lighthouse quick check
- [ ] No console errors

---

## Related
- **Depends on:** CR-<ID> / Issue #<num>
- **Blocks:** CR-<ID> / Issue #<num>
- **References:** <link to Telegram msg, email, Figma, etc.>

```

---

## Example — Filled Out

```markdown
# Change Request: Update consultation prices

**ID:** CR-20241206-01
**Date:** 2024-12-06
**Author:** Iryna (client)
**Status:** In Progress
**Priority:** High
**Target:** v1.1

---

## Description

**What needs to change:**
Update prices on home page and terms page:
- One-time consultation: $100 → $120
- Full support: $200 → $250

**Why (business reason):**
Price increase due to increased demand and updated service scope.

**Current behavior:**
Home page shows $100/$200 in Services section and FAQ. Terms page shows same prices.

**Desired behavior:**
All price mentions updated to $120/$250.

---

## Scope & Impact

| Area | Affected? | Notes |
|------|-----------|-------|
| Home page (`public/index.html`) | Yes | Services cards + Countries FAQ accordion |
| Legal pages (`privacy.html`, `terms.html`) | Yes | Terms page §3 Prices |
| Contact form / Worker | No | |
| Styles | No | |
| JS | No | |
| SEO | No | |
| Assets | No | |
| Config | No | |
| Docs | Yes | CONTENT_EDITING.md mentions current prices as example |

**Breaking changes:** No

---

## Acceptance Criteria

- [ ] Home page Services cards show $120 / $250
- [ ] Home page FAQ accordion shows updated prices
- [ ] Terms page §3 shows updated prices
- [ ] CONTENT_EDITING.md example prices updated
- [ ] No other price references missed (grep check)
- [ ] Deployed to production

---

## Progress Log

### 2024-12-06 — 🟢 Open
**Human:** Client requested price update via Telegram. Screenshots attached.

### 2024-12-06 — 🟡 In Progress
**🤖:** Found 4 price occurrences in index.html, 3 in terms.html, 1 in CONTENT_EDITING.md. Updating all.

### 2024-12-06 — 🟢 Done
**🤖:** Updated 8 occurrences across 3 files. Committed: `a1b2c3d`. Pushed to main. Cloudflare deploying.
**Human:** ✅ Approved — verified on production.

---

## Implementation Notes

**Files changed:**
- `public/index.html` — Services cards (2), FAQ accordion (2)
- `public/terms.html` — §3 Prices list (3)
- `CONTENT_EDITING.md` — Example prices in "Common edits" table

**Commits:**
- `a1b2c3d` — feat: update consultation prices to $120/$250

**Testing done:**
- [x] Local `npx wrangler dev`
- [x] Production form → Telegram
- [x] Mobile responsive check
- [x] No console errors
```

---

## Naming Convention for Multiple Files

| File | Use Case |
|------|----------|
| `CHANGES.md` | Primary/ongoing change log (this file) |
| `CHANGES-price-update.md` | One-off: price changes |
| `CHANGES-new-service.md` | One-off: add new service |
| `CHANGES-redesign-hero.md` | One-off: hero section redesign |
| `CHANGES-<slug>.md` | Any focused change request |

**Slug format:** lowercase, kebab-case, descriptive (max 3 words)

---

## Workflow

1. **Client requests change** → Create/append to `CHANGES.md` or new `CHANGES-<slug>.md`
2. **AI fills template** → Adds ID, scope, acceptance criteria
3. **AI implements** → Updates Progress Log at each step
4. **AI deploys** → Git push → Cloudflare auto-deploy
5. **Client verifies** → Marks ✅ Approved or ❌ Needs revision
6. **AI closes** → Status → Done, logs commit SHA

---

## Quick Commands for AI

```bash
# Search all change requests
grep -r "^# Change Request:" CHANGES*.md

# List open requests
grep -l "Status: Open\|Status: In Progress" CHANGES*.md

# Show progress for specific ID
grep -A 20 "CR-20241206-01" CHANGES*.md
```

---

## Location in Project

```
terrakot_in_ua/
├── CHANGES.md                    # Primary change log (this file)
├── CHANGES-<slug>.md             # Additional focused change files
├── wrangler.jsonc
├── src/
├── public/
├── aidlc/                        # AI-DLC artifacts
├── README.md
├── CONTENT_EDITING.md
├── TELEGRAM_SETUP.md
└── .gitignore
```

All `CHANGES*.md` files are **committed to git** — full history preserved.