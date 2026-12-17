// Workshop page test - validates uk-visa-workshop.html complete content updates
// Tests FR3: All content updates from Iryna

import { describe, it, before } from 'node:test';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import assert from 'assert';

const testDir = path.resolve('./public');
const workshopHtml = fs.readFileSync(path.join(testDir, 'uk-visa-workshop.html'), 'utf8');

describe('Workshop page content updates (FR3)', () => {
  let dom;
  let doc;

  before(() => {
    dom = new JSDOM(workshopHtml);
    doc = dom.window.document;
  });

  describe('Meta tags', () => {
    it('title updated', () => {
      const title = doc.querySelector('title');
      assert.ok(title.textContent.includes('UK VISA: від анкети до подачі'));
      assert.ok(title.textContent.includes('22 грудня 2026'));
      assert.ok(title.textContent.includes('TerraKot'));
    });

    it('description updated', () => {
      const desc = doc.querySelector('meta[name="description"]');
      assert.ok(desc.getAttribute('content').includes('1 година'));
      assert.ok(desc.getAttribute('content').includes('Google Meet'));
      assert.ok(desc.getAttribute('content').includes('900 UAH'));
    });

    it('Open Graph tags updated', () => {
      const ogTitle = doc.querySelector('meta[property="og:title"]');
      assert.ok(ogTitle.getAttribute('content').includes('UK VISA: від анкети до подачі'));

      const ogDesc = doc.querySelector('meta[property="og:description"]');
      assert.ok(ogDesc.getAttribute('content').includes('1 година'));
      assert.ok(ogDesc.getAttribute('content').includes('Google Meet'));
      assert.ok(ogDesc.getAttribute('content').includes('900 UAH'));
    });

    it('Twitter Card tags updated', () => {
      const twitterTitle = doc.querySelector('meta[name="twitter:title"]');
      assert.ok(twitterTitle.getAttribute('content').includes('UK VISA: від анкети до подачі'));

      const twitterDesc = doc.querySelector('meta[name="twitter:description"]');
      assert.ok(twitterDesc.getAttribute('content').includes('1 година'));
    });
  });

  describe('Hero section', () => {
    it('badge shows updated info', () => {
      const badge = doc.querySelector('.uk-workshop-badge');
      assert.ok(badge.textContent.includes('22 грудня 2026'));
    });

    it('title and subtitle present', () => {
      const title = doc.querySelector('.uk-workshop-title');
      assert.ok(title);
      assert.ok(title.textContent.includes('UK VISA'));
      assert.ok(title.textContent.includes('від анкети до подачі'));

      const subtitle = doc.querySelector('.uk-workshop-subtitle');
      assert.ok(subtitle);
      assert.ok(subtitle.textContent.toLowerCase().includes('повний розбір'));
    });

    it('meta items have all 5 required fields', () => {
      const metaItems = doc.querySelectorAll('.uk-workshop-meta-item');
      const texts = Array.from(metaItems).map(el => el.textContent.trim());

      // Date
      assert.ok(texts.some(t => t.includes('22 грудня 2026')));
      // Time
      assert.ok(texts.some(t => t.includes('19:00')));
      // Duration
      assert.ok(texts.some(t => t.includes('1 година')));
      // Platform
      assert.ok(texts.some(t => t.includes('Google Meet')));
      // Price
      assert.ok(texts.some(t => t.includes('900 UAH')));
    });
  });

  describe('What you will learn section', () => {
    it('has biometrics bullet updated (FR3.7)', () => {
      const listItems = doc.querySelectorAll('.uk-workshop-list li');
      const texts = Array.from(listItems).map(el => el.textContent.trim());

      assert.ok(texts.some(t => t.includes('Біометрія та Візовий центр')));
      assert.ok(texts.some(t => t.includes('оплата візового збору')));
    });
  });

  describe('Event details section', () => {
    it('all details updated (FR3.6)', () => {
      const details = doc.querySelectorAll('.uk-workshop-detail');
      const texts = Array.from(details).map(el => el.textContent.trim());

      assert.ok(texts.some(t => t.includes('60 хвилин')));
      assert.ok(texts.some(t => t.includes('Google Meet')));
      assert.ok(texts.some(t => t.includes('900 UAH')));
      assert.ok(texts.some(t => t.includes('Ірина Котляренко')));
    });
  });

  describe('Registration steps (FR3.8)', () => {
    it('all 5 steps present and updated', () => {
      const steps = doc.querySelectorAll('.uk-workshop-info li');
      const texts = Array.from(steps).map(el => el.textContent.trim());

      // Step 1
      assert.ok(texts.some(t => t.includes('Заповніть форму реєстрації')));
      // Step 2
      assert.ok(texts.some(t => t.includes('Отримайте від нас посилання для оплати')));
      // Step 3
      assert.ok(texts.some(t => t.includes('Оплатіть участь (900 UAH)')));
      // Step 4
      assert.ok(texts.some(t => t.includes('Отримайте підтвердження та посилання на Google Meet')));
      // Step 5
      assert.ok(texts.some(t => t.includes('Приєднуйтеся 22 грудня')));
    });
  });

  describe('Registration form (FR3.9, FR6)', () => {
    it('Telegram field label updated', () => {
      const label = doc.querySelector('label[for="workshop-telegram"]');
      assert.ok(label);
      assert.ok(label.textContent.includes('Telegram username/email'));
    });

    it('Telegram field hint updated', () => {
      const hint = doc.getElementById('workshop-telegram-hint');
      assert.ok(hint);
      assert.ok(hint.textContent.includes('Telegram username/email'));
    });

    it('Telegram field accepts email format in placeholder', () => {
      const input = doc.getElementById('workshop-telegram');
      assert.ok(input);
      assert.ok(input.getAttribute('placeholder').includes('@username або email'));
    });

    it('Phone field is required', () => {
      const phoneInput = doc.getElementById('workshop-phone');
      assert.ok(phoneInput);
      assert.ok(phoneInput.hasAttribute('required'));
    });

    it('Name field is required', () => {
      const nameInput = doc.getElementById('workshop-name');
      assert.ok(nameInput);
      assert.ok(nameInput.hasAttribute('required'));
    });

    it('Consent checkbox is required', () => {
      const consentInput = doc.getElementById('workshop-consent');
      assert.ok(consentInput);
      assert.ok(consentInput.hasAttribute('required'));
    });
  });

  describe('Disclaimer (FR3.10)', () => {
    it('disclaimer text present', () => {
      const disclaimer = doc.querySelector('.uk-workshop-disclaimer');
      assert.ok(disclaimer);
      assert.ok(disclaimer.textContent.includes('інформаційно-навчальним заходом'));
      assert.ok(disclaimer.textContent.includes('не гарантує отримання візи'));
      assert.ok(disclaimer.textContent.includes('Оплата не повертається'));
    });
  });

  describe('JSON-LD Event Schema (FR3.10)', () => {
    it('schema present and valid', () => {
      const schemaScript = doc.querySelector('script[type="application/ld+json"]');
      assert.ok(schemaScript);

      const schema = JSON.parse(schemaScript.textContent);
      assert.strictEqual(schema['@context'], 'https://schema.org');
      assert.strictEqual(schema['@type'], 'Event');
      assert.strictEqual(schema.name, 'UK VISA: від анкети до подачі — онлайн-воркшоп');
      assert.strictEqual(schema.startDate, '2026-12-22T19:00:00+02:00');
      assert.strictEqual(schema.endDate, '2026-12-22T20:00:00+02:00');
      assert.strictEqual(schema.eventStatus, 'https://schema.org/EventScheduled');
      assert.strictEqual(schema.eventAttendanceMode, 'https://schema.org/OnlineEventAttendanceMode');
      assert.strictEqual(schema.location['@type'], 'VirtualLocation');
      assert.strictEqual(schema.location.url, 'https://meet.google.com/');
      assert.strictEqual(schema.offers['@type'], 'Offer');
      assert.strictEqual(schema.offers.price, '900');
      assert.strictEqual(schema.offers.priceCurrency, 'UAH');
      assert.strictEqual(schema.offers.availability, 'https://schema.org/InStock');
      assert.strictEqual(schema.organizer['@type'], 'Organization');
      assert.strictEqual(schema.organizer.name, 'TerraKot');
      assert.strictEqual(schema.organizer.url, 'https://terrakot.in.ua');
      assert.strictEqual(schema.performer['@type'], 'Person');
      assert.strictEqual(schema.performer.name, 'Ірина Котляренко');
    });
  });

  describe('Asset references', () => {
    it('uses versioned CSS', () => {
      const cssLink = doc.querySelector('link[rel="stylesheet"]');
      assert.strictEqual(cssLink.getAttribute('href'), '/css/style.v2.css');
    });

    it('uses versioned main JS', () => {
      const jsScript = doc.querySelector('script[src*="main"]');
      assert.strictEqual(jsScript.getAttribute('src'), '/js/main.v2.js');
    });

    it('uses versioned workshop JS', () => {
      const jsScript = doc.querySelector('script[src*="uk-workshop"]');
      assert.strictEqual(jsScript.getAttribute('src'), '/js/uk-workshop.v2.js');
    });
  });

  describe('No FontAwesome (FR1)', () => {
    it('has no FontAwesome CDN reference', () => {
      assert.ok(!workshopHtml.includes('fontawesome.com'));
      assert.ok(!workshopHtml.includes('font-awesome'));
    });

    it('has inline SVG Telegram icon in footer', () => {
      const footerTelegram = doc.querySelector('.footer__social-link[href*="t.me"] svg');
      assert.ok(footerTelegram);
      const pathEl = footerTelegram.querySelector('path');
      assert.ok(pathEl);
      assert.ok(pathEl.getAttribute('d').includes('M446.7 203.5'));
    });

    it('has Font Awesome attribution in footer', () => {
      const attribution = doc.querySelector('.footer__attribution');
      assert.ok(attribution);
      assert.ok(attribution.textContent.includes('Font Awesome'));
    });
  });

  describe('Theme toggle (FR2)', () => {
    it('has theme toggle button', () => {
      const themeToggle = doc.getElementById('theme-toggle');
      assert.ok(themeToggle);
    });
  });
});