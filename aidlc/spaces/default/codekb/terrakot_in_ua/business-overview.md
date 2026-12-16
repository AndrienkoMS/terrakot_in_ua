# Business Overview

## Domain & Purpose
**TerraKot** (terrakot.in.ua) — A travel/visa consultation service for Ukrainian travelers. Provides visa consultations (UK, USA, Canada, Singapore, Schengen), full visa case support, travel planning, and border crossing preparation. Founded by Iryna Kotliarenko (10+ years experience) with travel manager Anna Kotliarenko.

## Key Functionality
1. **Visa Consultation Services**
   - One-time consultation: $100 — analysis + step-by-step plan
   - Full support: $200 — from first consult to decision
   - Countries: USA (B1/B2), UK (Standard Visitor), Canada (Visitor Visa), Singapore, Schengen/EU

2. **Travel Organization**
   - Route planning, flight/train booking, accommodation, insurance
   - From $50 depending on complexity

3. **Border Crossing Preparation**
   - Document checklists, border interview tips, EES system info
   - Included with other services

4. **UK Visa Workshop** (time-limited event)
   - Online workshop: "UK VISA: від анкети до подачі"
   - Date: 22 December 2026, 19:00 Kyiv time, 90 min, Zoom
   - Price: $20 in UAH equivalent
   - Registration form with Telegram notification

5. **Contact Form**
   - General contact form (name, phone/email, message)
   - Workshop registration form (name, phone, optional Telegram, consent)
   - Both submit to Telegram group via Cloudflare Worker

## Target Audience
Ukrainian travelers needing visas, border crossing information, and travel logistics support. Primary language: Ukrainian.

## Business Constraints
- Zero-cost hosting on Cloudflare Workers/Pages
- No database — Telegram serves as notification backend
- Static site with minimal dynamic functionality (forms only)
- Secrets managed via Cloudflare dashboard (never in code)